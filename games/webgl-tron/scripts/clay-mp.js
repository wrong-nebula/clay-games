(function () {
  "use strict";

  var GAME_SLUG = "webgl-tron";
  var EXP_ID = "webgl_tron";
  var STALE_MS = 18000;
  var SEND_MS = 72; // ~14 Hz
  var PING_MS = 20000;

  var PALETTE = [
    0x00e5ff, 0xff2e93, 0x39ff14, 0xffb300,
    0xa855f7, 0x00ffa3, 0xff5722, 0x38bdf8
  ];

  var params = new URLSearchParams(window.location.search);
  function sanitizeRoom(raw) {
    if (!raw) return "public";
    var clean = String(raw).trim().replace(/[^a-zA-Z0-9_-]/g, "");
    return clean.length >= 2 && clean.length <= 48 ? clean : "public";
  }

  var room = sanitizeRoom(params.get("room"));
  var wsOverride = params.get("ws");
  var hideTags = params.get("notags") === "1";
  var hideHud = params.get("hud") === "0";

  var uid = params.get("uid") || (function () {
    try {
      var saved = sessionStorage.getItem("clay.mp.uid." + GAME_SLUG);
      if (saved) return saved;
      var gen = "tr_" + Math.random().toString(36).slice(2, 10);
      sessionStorage.setItem("clay.mp.uid." + GAME_SLUG, gen);
      return gen;
    } catch (_) {
      return "tr_" + Math.random().toString(36).slice(2, 10);
    }
  })();

  function getInitialHandle() {
    var qh = params.get("handle");
    if (qh && qh.trim()) return qh.trim().slice(0, 24);
    try {
      var stored = localStorage.getItem("clay.mp.handle");
      if (stored && stored.trim()) return stored.trim().slice(0, 24);
    } catch (_) {}
    return "rider_" + (100 + Math.floor(Math.random() * 900));
  }

  var handle = getInitialHandle();
  function hashColor(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return PALETTE[Math.abs(h) % PALETTE.length];
  }
  var myColor = hashColor(uid);

  function hexCss(num) {
    return "#" + ("000000" + (Number(num || 0x00e5ff) >>> 0).toString(16)).slice(-6);
  }

  function resolveWsBase() {
    if (wsOverride && /^wss?:\/\//i.test(wsOverride)) {
      return wsOverride.replace(/\/+$/, "");
    }
    if (location.hostname === "clay.now" || location.hostname.endsWith(".clay.now")) {
      return "wss://" + location.host;
    }
    return "wss://clay.now";
  }

  // State tracking
  var ws = null;
  var bc = null;
  var wsState = "connecting"; // connecting | open | offline
  var reconnectDelay = 1000;
  var reconnectTimer = null;
  var pingTimer = null;
  var lastPingSent = 0;
  var rttMs = null;

  var peers = Object.create(null); // uid -> peer record
  var survivalStart = performance.now();
  var localSurvival = 0;
  var localScore = 0;
  var bestScore = 0;
  var hudOpen = false;
  var toastTimer = null;

  // Build styles
  var style = document.createElement("style");
  style.textContent = [
    "#clay-mp-bar, #clay-mp-bar *, #clay-mp-hud, #clay-mp-hud *, #clay-mp-toast, .clay-peer-tag {",
    "  font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;",
    "  box-sizing: border-box;",
    "}",
    "#clay-mp-bar {",
    "  position: fixed; top: 14px; right: 14px; z-index: 90;",
    "  display: flex; align-items: center; gap: 7px; flex-wrap: nowrap;",
    "  padding: 6px 10px; border-radius: 999px;",
    "  background: rgba(5, 13, 28, 0.84); backdrop-filter: blur(10px);",
    "  border: 1px solid rgba(0, 229, 255, 0.38);",
    "  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.5), 0 0 14px rgba(0, 229, 255, 0.16);",
    "  color: #e6f7ff; font-size: 12px; line-height: 1; pointer-events: auto; user-select: none;",
    "}",
    "#clay-mp-bar .cmp-dot { width: 8px; height: 8px; border-radius: 50%; background: #f59e0b; box-shadow: 0 0 8px #f59e0b; flex-shrink: 0; }",
    "#clay-mp-bar .cmp-dot.live { background: #22c55e; box-shadow: 0 0 8px #22c55e; }",
    "#clay-mp-bar .cmp-brand { font-weight: 700; letter-spacing: 0.04em; color: #38e8ff; text-transform: uppercase; font-size: 11px; }",
    "#clay-mp-bar .cmp-room { padding: 2px 7px; border-radius: 999px; background: rgba(0, 229, 255, 0.12); color: #9beeff; font-weight: 600; font-size: 11px; }",
    "#clay-mp-bar .cmp-count { color: #cbd5e1; font-size: 11px; font-weight: 500; }",
    "#clay-mp-bar button {",
    "  appearance: none; border: 1px solid rgba(56, 232, 255, 0.35); background: rgba(14, 34, 62, 0.82);",
    "  color: #e6f7ff; border-radius: 999px; padding: 4px 9px; font-size: 11px; font-weight: 600;",
    "  cursor: pointer; transition: background 0.15s, border-color 0.15s;",
    "}",
    "#clay-mp-bar button:hover { background: rgba(0, 229, 255, 0.24); border-color: rgba(0, 229, 255, 0.8); }",
    "#clay-mp-bar button.cmp-join { border-color: rgba(57, 255, 20, 0.5); color: #b7ffaa; background: rgba(14, 52, 24, 0.72); }",
    "#clay-mp-bar button.cmp-join:hover { background: rgba(57, 255, 20, 0.22); }",
    "#clay-mp-hud {",
    "  position: fixed; top: 56px; right: 14px; z-index: 85; width: 256px;",
    "  padding: 10px 12px; border-radius: 12px;",
    "  background: rgba(5, 13, 28, 0.86); backdrop-filter: blur(10px);",
    "  border: 1px solid rgba(0, 229, 255, 0.3);",
    "  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.55);",
    "  color: #e6f7ff; font-size: 12px; pointer-events: auto;",
    "  display: none;",
    "}",
    "#clay-mp-hud.open { display: block; }",
    "#clay-mp-hud .cmp-hud-title { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.07em; color: #38e8ff; margin-bottom: 8px; display: flex; justify-content: space-between; }",
    "#clay-mp-hud .cmp-row { display: flex; align-items: center; justify-content: space-between; gap: 6px; padding: 4px 0; border-bottom: 1px solid rgba(255,255,255,0.06); font-size: 11px; }",
    "#clay-mp-hud .cmp-row:last-child { border-bottom: none; }",
    "#clay-mp-hud .cmp-name { display: flex; align-items: center; gap: 6px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 145px; }",
    "#clay-mp-hud .cmp-swatch { width: 8px; height: 8px; border-radius: 2px; flex-shrink: 0; }",
    "#clay-mp-hud .cmp-stat { color: #94a3b8; font-variant-numeric: tabular-nums; white-space: nowrap; }",
    "#clay-mp-hud .cmp-dead { opacity: 0.5; text-decoration: line-through; }",
    ".clay-peer-tag {",
    "  position: fixed; z-index: 35; pointer-events: none; transform: translate(-50%, -100%);",
    "  padding: 2px 7px; border-radius: 999px; font-size: 11px; font-weight: 700;",
    "  background: rgba(4, 10, 22, 0.78); border: 1px solid rgba(0, 229, 255, 0.65);",
    "  color: #fff; white-space: nowrap; text-shadow: 0 1px 4px #000;",
    "  box-shadow: 0 0 10px rgba(0, 229, 255, 0.35);",
    "}",
    "#clay-mp-toast {",
    "  position: fixed; top: 58px; left: 50%; transform: translateX(-50%); z-index: 95;",
    "  padding: 7px 14px; border-radius: 999px; font-size: 12px; font-weight: 600;",
    "  background: rgba(5, 18, 36, 0.92); border: 1px solid rgba(0, 229, 255, 0.55);",
    "  color: #e6f7ff; pointer-events: none; opacity: 0; transition: opacity 0.2s;",
    "}",
    "#clay-mp-toast.show { opacity: 1; }"
  ].join("\n");
  document.head.appendChild(style);

  // Create DOM
  var bar = document.createElement("div");
  bar.id = "clay-mp-bar";
  if (hideHud) bar.style.display = "none";

  var dotEl = document.createElement("span");
  dotEl.className = "cmp-dot";
  var brandEl = document.createElement("span");
  brandEl.className = "cmp-brand";
  brandEl.textContent = "Clay MP";
  var countEl = document.createElement("span");
  countEl.className = "cmp-count";
  countEl.textContent = "1 online";
  var roomEl = document.createElement("span");
  roomEl.className = "cmp-room";
  roomEl.textContent = "#" + room;

  var standingsBtn = document.createElement("button");
  standingsBtn.type = "button";
  standingsBtn.textContent = "Arena";
  standingsBtn.title = "Toggle Arena Survival/Score HUD";

  var joinBtn = document.createElement("button");
  joinBtn.type = "button";
  joinBtn.className = "cmp-join";
  joinBtn.textContent = "Join friend";
  joinBtn.style.display = "none";

  var inviteBtn = document.createElement("button");
  inviteBtn.type = "button";
  inviteBtn.textContent = "Invite";

  var privateBtn = document.createElement("button");
  privateBtn.type = "button";
  privateBtn.textContent = "Private";

  bar.appendChild(dotEl);
  bar.appendChild(brandEl);
  bar.appendChild(countEl);
  bar.appendChild(roomEl);
  bar.appendChild(standingsBtn);
  bar.appendChild(joinBtn);
  bar.appendChild(inviteBtn);
  bar.appendChild(privateBtn);

  var hudEl = document.createElement("div");
  hudEl.id = "clay-mp-hud";
  hudEl.innerHTML = '<div class="cmp-hud-title"><span>Arena Survival</span><span id="cmp-hud-meta">0s</span></div><div id="cmp-hud-list"></div>';

  var toastEl = document.createElement("div");
  toastEl.id = "clay-mp-toast";

  var peerTagLayer = document.createElement("div");
  peerTagLayer.id = "clay-peer-tags";

  document.body.appendChild(peerTagLayer);
  document.body.appendChild(bar);
  document.body.appendChild(hudEl);
  document.body.appendChild(toastEl);

  function stopEvents(el) {
    ["pointerdown", "pointerup", "mousedown", "mouseup", "click", "keydown", "keyup"].forEach(function (ev) {
      el.addEventListener(ev, function (e) { e.stopPropagation(); }, false);
    });
  }
  stopEvents(bar);
  stopEvents(hudEl);

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2200);
  }

  function copyInviteLink(targetRoom) {
    var link = "https://clay.now/?exp=" + EXP_ID + "&room=" + encodeURIComponent(targetRoom);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(link).then(function () {
        showToast("Invite copied: #" + targetRoom);
      }).catch(function () {
        showToast("Room #" + targetRoom);
      });
    } else {
      showToast("Room #" + targetRoom);
    }
  }

  inviteBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    inviteBtn.blur();
    copyInviteLink(room);
  });

  privateBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    privateBtn.blur();
    var newRoom = "grid-" + Math.random().toString(36).slice(2, 7);
    switchRoom(newRoom);
    copyInviteLink(newRoom);
  });

  standingsBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    standingsBtn.blur();
    hudOpen = !hudOpen;
    hudEl.classList.toggle("open", hudOpen);
    renderHud();
  });

  joinBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    joinBtn.blur();
    joinFriend();
  });

  // 3D Peer Lightcycle + Glowing Neon Trail Ribbon
  function createPeerTrail(colorHex) {
    var group = new THREE.Object3D();
    var ribbonMat = new THREE.MeshBasicMaterial({
      color: colorHex,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending
    });
    var topMat = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.95
    });
    group._ribbonMat = ribbonMat;
    group._topMat = topMat;
    group._ribbonMesh = null;
    group._topLine = null;
    if (typeof scene !== "undefined") scene.add(group);
    return group;
  }

  function rebuildPeerTrail(peer) {
    if (!peer.trailGroup || !peer.trailPts || peer.trailPts.length < 2) return;
    var pts = peer.trailPts;
    if (peer.trailGroup._ribbonMesh) {
      peer.trailGroup.remove(peer.trailGroup._ribbonMesh);
      if (peer.trailGroup._ribbonMesh.geometry) peer.trailGroup._ribbonMesh.geometry.dispose();
    }
    if (peer.trailGroup._topLine) {
      peer.trailGroup.remove(peer.trailGroup._topLine);
      if (peer.trailGroup._topLine.geometry) peer.trailGroup._topLine.geometry.dispose();
    }

    var segs = pts.length - 1;
    var positions = new Float32Array(segs * 6 * 3);
    var lineGeo = new THREE.Geometry();
    var h = 4.2;
    var idx = 0;

    for (var i = 0; i < segs; i++) {
      var a = pts[i];
      var b = pts[i + 1];
      // Two triangles per quad
      positions[idx++] = a[0]; positions[idx++] = 0.05; positions[idx++] = a[1];
      positions[idx++] = b[0]; positions[idx++] = 0.05; positions[idx++] = b[1];
      positions[idx++] = b[0]; positions[idx++] = h;    positions[idx++] = b[1];

      positions[idx++] = a[0]; positions[idx++] = 0.05; positions[idx++] = a[1];
      positions[idx++] = b[0]; positions[idx++] = h;    positions[idx++] = b[1];
      positions[idx++] = a[0]; positions[idx++] = h;    positions[idx++] = a[1];

      lineGeo.vertices.push(new THREE.Vector3(a[0], h, a[1]));
      if (i === segs - 1) lineGeo.vertices.push(new THREE.Vector3(b[0], h, b[1]));
    }

    var geo = new THREE.BufferGeometry();
    geo.addAttribute("position", new THREE.BufferAttribute(positions, 3));
    var mesh = new THREE.Mesh(geo, peer.trailGroup._ribbonMat);
    mesh.frustumCulled = false;
    peer.trailGroup.add(mesh);
    peer.trailGroup._ribbonMesh = mesh;

    var line = new THREE.Line(lineGeo, peer.trailGroup._topMat);
    line.frustumCulled = false;
    peer.trailGroup.add(line);
    peer.trailGroup._topLine = line;
  }

  function ensurePeer(peerId, info) {
    if (!peerId || peerId === uid) return null;
    var p = peers[peerId];
    if (!p) {
      var col = (info && typeof info.color === "number") ? info.color : hashColor(peerId);
      var obj = new THREE.Object3D();
      if (typeof cycleModel === "function") {
        obj.add(cycleModel(col));
      } else {
        obj.add(new THREE.Mesh(new THREE.BoxGeometry(5.5, 4, 2), new THREE.MeshBasicMaterial({ color: col })));
      }
      // Subtle neon halo ring underneath peer cycle
      var glowGeo = new THREE.RingGeometry(2.6, 3.8, 20);
      var glowMat = new THREE.MeshBasicMaterial({
        color: col,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.7,
        blending: THREE.AdditiveBlending
      });
      var halo = new THREE.Mesh(glowGeo, glowMat);
      halo.rotation.x = -Math.PI / 2;
      halo.position.y = -1.85;
      obj.add(halo);
      obj.position.set(0, 2, 0);
      obj.visible = false;
      if (typeof scene !== "undefined") scene.add(obj);

      var tag = document.createElement("div");
      tag.className = "clay-peer-tag";
      tag.style.display = "none";
      tag.style.borderColor = hexCss(col);
      peerTagLayer.appendChild(tag);

      p = {
        uid: peerId,
        handle: (info && info.handle) || peerId.slice(0, 12),
        color: col,
        obj: obj,
        trailGroup: createPeerTrail(col),
        trailPts: [],
        tag: tag,
        targetX: 0,
        targetZ: 0,
        targetRy: 0,
        speed: 0,
        alive: true,
        score: 0,
        surv: 0,
        hasState: false,
        lastSeen: Date.now()
      };
      peers[peerId] = p;
      updateCounts();
    } else {
      p.lastSeen = Date.now();
      if (info && info.handle) p.handle = info.handle;
    }
    return p;
  }

  function removePeer(peerId) {
    var p = peers[peerId];
    if (!p) return;
    if (typeof scene !== "undefined") {
      if (p.obj) scene.remove(p.obj);
      if (p.trailGroup) scene.remove(p.trailGroup);
    }
    if (p.tag && p.tag.parentNode) p.tag.parentNode.removeChild(p.tag);
    delete peers[peerId];
    updateCounts();
  }

  function clearAllPeers() {
    Object.keys(peers).forEach(removePeer);
  }

  function applyPeerState(peerId, st, meta) {
    if (!peerId || peerId === uid || !st) return;
    var p = ensurePeer(peerId, meta);
    if (!p) return;
    p.lastSeen = Date.now();
    if (typeof st.x === "number" && typeof st.z === "number") {
      if (!p.hasState) {
        p.obj.position.set(st.x, 2, st.z);
        p.obj.rotation.y = st.ry || 0;
      }
      p.targetX = st.x;
      p.targetZ = st.z;
      p.targetRy = typeof st.ry === "number" ? st.ry : p.targetRy;
      p.hasState = true;
    }
    p.speed = Number(st.speed || 0);
    p.alive = st.alive !== false;
    p.score = Number(st.score || 0);
    p.surv = Number(st.surv || 0);
    p.obj.visible = p.hasState && p.alive;
    if (p.trailGroup) p.trailGroup.visible = p.alive;

    if (Array.isArray(st.trail) && st.trail.length >= 2) {
      p.trailPts = st.trail;
      rebuildPeerTrail(p);
    } else if (p.hasState && p.alive) {
      var last = p.trailPts[p.trailPts.length - 1];
      if (!last || Math.hypot(last[0] - p.targetX, last[1] - p.targetZ) > 3.5) {
        p.trailPts.push([p.targetX, p.targetZ]);
        if (p.trailPts.length > 48) p.trailPts.shift();
        rebuildPeerTrail(p);
      }
    } else if (!p.alive) {
      p.trailPts = [];
    }
  }

  function handleMessage(msg) {
    if (!msg || typeof msg !== "object") return;
    var t = msg.t;
    if (t === "pong") {
      if (lastPingSent) {
        rttMs = Math.max(1, Math.round(performance.now() - lastPingSent));
        var pingEl = document.getElementById("ping");
        if (pingEl) pingEl.textContent = rttMs + "ms";
      }
      return;
    }
    if (t === "room_init" && msg.players) {
      Object.keys(msg.players).forEach(function (id) {
        var pl = msg.players[id];
        if (id === uid) return;
        ensurePeer(id, pl);
        if (pl && pl.state) applyPeerState(id, pl.state, pl);
      });
      updateCounts();
      return;
    }
    if (t === "peers" && msg.peers) {
      var list = Array.isArray(msg.peers) ? msg.peers : Object.keys(msg.peers).map(function (k) {
        var v = msg.peers[k] || {};
        v.uid = v.uid || v.peerId || k;
        return v;
      });
      list.forEach(function (pl) {
        var id = pl && (pl.uid || pl.peerId);
        if (!id || id === uid) return;
        ensurePeer(id, pl);
        if (pl.state) applyPeerState(id, pl.state, pl);
      });
      updateCounts();
      return;
    }
    if (t === "peer_join" || t === "join") {
      var plj = msg.player || msg;
      var jid = plj.peerId || plj.uid;
      if (jid && jid !== uid) {
        ensurePeer(jid, plj);
        showToast((plj.handle || "A rider") + " entered the Grid");
      }
      return;
    }
    if (t === "peer_leave" || t === "leave" || t === "bye") {
      var lid = msg.peerId || msg.uid;
      if (lid) removePeer(lid);
      return;
    }
    if (t === "state") {
      var sid = msg.uid || msg.peerId;
      if (sid && sid !== uid) {
        applyPeerState(sid, msg.state, { handle: msg.handle, color: msg.color });
      }
      return;
    }
    if (t === "event") {
      var eid = msg.uid || msg.from || msg.peerId;
      var kind = msg.kind || msg.name;
      if (eid && eid !== uid && kind === "crash" && peers[eid] && typeof ExplodeAnimation === "function" && typeof explosions !== "undefined") {
        var ep = peers[eid];
        if (ep.hasState) {
          ep.alive = false;
          ep.obj.visible = false;
          ep.trailPts = [];
          if (ep.trailGroup) ep.trailGroup.visible = false;
        }
      }
    }
  }

  function updateCounts() {
    var peerCount = Object.keys(peers).length;
    var total = peerCount + 1;
    countEl.textContent = total === 1 ? "1 online" : total + " online";
    joinBtn.style.display = peerCount > 0 ? "inline-block" : "none";
    var numUsersEl = document.getElementById("numUsers");
    if (numUsersEl) numUsersEl.textContent = String(total);
    if (hudOpen) renderHud();
  }

  function renderHud() {
    var listEl = document.getElementById("cmp-hud-list");
    var metaEl = document.getElementById("cmp-hud-meta");
    if (!listEl) return;

    var rows = [];
    var p1Alive = typeof player1 !== "undefined" && player1 && player1.alive && typeof paused !== "undefined" && !paused;
    rows.push({
      name: handle + " (You)",
      color: myColor,
      alive: p1Alive,
      score: Math.round(localScore),
      surv: Math.floor(localSurvival)
    });

    Object.keys(peers).forEach(function (id) {
      var p = peers[id];
      rows.push({
        name: p.handle,
        color: p.color,
        alive: p.alive,
        score: Math.round(p.score),
        surv: Math.floor(p.surv)
      });
    });

    if (typeof otherPlayers !== "undefined" && Array.isArray(otherPlayers)) {
      otherPlayers.forEach(function (bot) {
        if (!bot) return;
        rows.push({
          name: bot.name + " [AI]",
          color: bot.color || 0xff6600,
          alive: !!bot.alive,
          score: bot.walls ? Math.round(bot.walls.netLength || 0) : 0,
          surv: bot.alive ? Math.floor(localSurvival) : 0
        });
      });
    }

    rows.sort(function (a, b) {
      if (a.alive !== b.alive) return a.alive ? -1 : 1;
      return b.score - a.score;
    });

    if (metaEl) metaEl.textContent = "Best " + Math.round(bestScore) + "m";
    listEl.innerHTML = rows.slice(0, 8).map(function (r) {
      var cls = r.alive ? "" : " cmp-dead";
      return (
        '<div class="cmp-row">' +
          '<span class="cmp-name' + cls + '">' +
            '<span class="cmp-swatch" style="background:' + hexCss(r.color) + '"></span>' +
            escapeHtml(r.name) +
          '</span>' +
          '<span class="cmp-stat">' + r.score + 'm · ' + r.surv + 's</span>' +
        '</div>'
      );
    }).join("");
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }

  function joinFriend() {
    var ids = Object.keys(peers).filter(function (id) { return peers[id].hasState && peers[id].alive; });
    if (!ids.length) ids = Object.keys(peers);
    if (!ids.length) {
      showToast("No friends in #" + room + " yet");
      return;
    }
    var target = peers[ids[0]];
    if (typeof player1 !== "undefined" && player1 && typeof spawnCycle === "function") {
      if (typeof paused !== "undefined" && paused) {
        var inp = document.getElementById("usernameInput");
        if (inp && typeof startGame === "function") {
          if (!inp.value.trim()) inp.value = handle;
          startGame({ keyCode: 13 });
        }
      }
      var safeX = Math.max(-arenaSize + 30, Math.min(arenaSize - 30, (target.targetX || 0) - 28));
      var safeZ = Math.max(-arenaSize + 30, Math.min(arenaSize - 30, (target.targetZ || 0) + 18));
      if (player1.alive) {
        player1.position.set(safeX, 2, safeZ);
        if (typeof addWall === "function") addWall(player1);
      } else if (player1.respawnAvailable) {
        player1 = spawnCycle(player1, safeX, safeZ, 1, false);
      }
      showToast("Warped near " + target.handle);
    }
  }

  // Transport (WebSocket + BroadcastChannel)
  function sendRaw(obj) {
    if (ws && ws.readyState === 1) {
      try { ws.send(JSON.stringify(obj)); } catch (_) {}
    }
    if (bc) {
      try { bc.postMessage(obj); } catch (_) {}
    }
  }

  function connectTransport() {
    if (reconnectTimer) { clearTimeout(reconnectTimer); reconnectTimer = null; }
    if (pingTimer) { clearInterval(pingTimer); pingTimer = null; }
    if (ws) {
      try { ws.onclose = null; ws.close(); } catch (_) {}
      ws = null;
    }
    if (bc) {
      try { bc.close(); } catch (_) {}
      bc = null;
    }

    try {
      bc = new BroadcastChannel("clay-game:" + GAME_SLUG + ":" + room);
      bc.onmessage = function (ev) { handleMessage(ev.data); };
    } catch (_) {}

    var url = resolveWsBase() + "/ws/game/" + GAME_SLUG + "/" + encodeURIComponent(room) +
      "?mode=owner&uid=" + encodeURIComponent(uid) + "&handle=" + encodeURIComponent(handle);

    wsState = "connecting";
    dotEl.classList.remove("live");

    try {
      ws = new WebSocket(url);
      ws.onopen = function () {
        wsState = "open";
        reconnectDelay = 1000;
        dotEl.classList.add("live");
        pingTimer = setInterval(function () {
          if (ws && ws.readyState === 1) {
            lastPingSent = performance.now();
            try { ws.send(JSON.stringify({ t: "ping" })); } catch (_) {}
          }
        }, PING_MS);
      };
      ws.onmessage = function (ev) {
        try {
          var data = JSON.parse(ev.data);
          handleMessage(data);
        } catch (_) {}
      };
      ws.onerror = function () {};
      ws.onclose = function () {
        wsState = "offline";
        dotEl.classList.remove("live");
        if (pingTimer) { clearInterval(pingTimer); pingTimer = null; }
        reconnectTimer = setTimeout(connectTransport, reconnectDelay);
        reconnectDelay = Math.min(15000, Math.round(reconnectDelay * 1.6));
      };
    } catch (_) {
      wsState = "offline";
      dotEl.classList.remove("live");
    }
  }

  function switchRoom(newRoom) {
    room = sanitizeRoom(newRoom);
    roomEl.textContent = "#" + room;
    clearAllPeers();
    try {
      var u = new URL(window.location.href);
      u.searchParams.set("room", room);
      window.history.replaceState(null, "", u.toString());
    } catch (_) {}
    connectTransport();
  }

  // Extract local cycle trail points
  function collectLocalTrail() {
    if (typeof player1 === "undefined" || !player1 || !player1.walls) return [];
    var pts = [];
    var children = player1.walls.children || [];
    var start = Math.max(0, children.length - 38);
    for (var i = start; i < children.length; i++) {
      var wp = children[i].position;
      pts.push([Math.round(wp.x * 10) / 10, Math.round(wp.z * 10) / 10]);
    }
    pts.push([Math.round(player1.position.x * 10) / 10, Math.round(player1.position.z * 10) / 10]);
    return pts;
  }

  // Periodic state broadcast + stale cleanup
  var lastAlive = false;
  setInterval(function () {
    var now = Date.now();
    Object.keys(peers).forEach(function (id) {
      if (now - peers[id].lastSeen > STALE_MS) removePeer(id);
    });

    if (typeof player1 === "undefined" || !player1) return;
    var isRunning = typeof paused !== "undefined" && !paused;
    var isAlive = !!player1.alive && isRunning;

    if (isAlive && !lastAlive) {
      survivalStart = performance.now();
    }
    if (!isAlive && lastAlive) {
      sendRaw({ t: "event", uid: uid, kind: "crash", name: "crash", payload: { x: player1.position.x, z: player1.position.z } });
    }
    lastAlive = isAlive;

    if (isAlive) {
      localSurvival = (performance.now() - survivalStart) / 1000;
      localScore = player1.walls ? (player1.walls.netLength || 0) : 0;
      if (localScore > bestScore) bestScore = localScore;
    }

    var state = {
      x: Math.round(player1.position.x * 10) / 10,
      z: Math.round(player1.position.z * 10) / 10,
      ry: Math.round(player1.rotation.y * 1000) / 1000,
      speed: Math.round((player1.speed || 0) * 100) / 100,
      alive: isAlive,
      score: Math.round(localScore),
      surv: Math.round(localSurvival * 10) / 10,
      trail: isAlive ? collectLocalTrail() : []
    };

    sendRaw({
      t: "state",
      uid: uid,
      handle: handle,
      color: myColor,
      state: state
    });

    if (hudOpen) renderHud();
  }, SEND_MS);

  // Per-frame smooth interpolation + floating 3D tags
  function tickPeers() {
    requestAnimationFrame(tickPeers);
    if (typeof camera === "undefined" || typeof renderer === "undefined") return;

    Object.keys(peers).forEach(function (id) {
      var p = peers[id];
      if (!p.hasState || !p.alive) {
        p.tag.style.display = "none";
        return;
      }
      p.obj.position.x += (p.targetX - p.obj.position.x) * 0.28;
      p.obj.position.z += (p.targetZ - p.obj.position.z) * 0.28;
      // Shortest-angle lerp
      var diff = p.targetRy - p.obj.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      p.obj.rotation.y += diff * 0.3;

      if (hideTags || typeof toScreenPosition !== "function") {
        p.tag.style.display = "none";
        return;
      }
      var proj = toScreenPosition(p.obj, camera);
      if (!proj) {
        p.tag.style.display = "none";
      } else {
        p.tag.style.display = "block";
        p.tag.textContent = p.handle + " · " + Math.round(p.score) + "m";
        p.tag.style.left = proj.x + "px";
        p.tag.style.top = (proj.y - 28) + "px";
      }
    });
  }

  window.addEventListener("beforeunload", function () {
    sendRaw({ t: "bye", uid: uid });
  });

  // Expose helper for welcome screen handle sync
  window.ClayTronMP = {
    getHandle: function () { return handle; },
    setHandle: function (next) {
      if (next && next.trim()) {
        handle = next.trim().slice(0, 24);
        try { localStorage.setItem("clay.mp.handle", handle); } catch (_) {}
      }
    }
  };

  connectTransport();
  updateCounts();
  tickPeers();
})();
