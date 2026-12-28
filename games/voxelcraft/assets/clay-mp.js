(() => {
  'use strict';
  const SLUG = 'voxelcraft';
  const PALETTE = [0x38bdf8, 0xf472b6, 0xfacc15, 0x4ade80, 0xc084fc, 0xfb923c, 0x2dd4bf, 0xf87171];

  function hashColor(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
    return PALETTE[Math.abs(h) % PALETTE.length];
  }

  function makeTagSprite(label, colorHex) {
    const c = document.createElement('canvas');
    c.width = 360;
    c.height = 72;
    const ctx = c.getContext('2d');
    ctx.fillStyle = 'rgba(15, 20, 28, 0.82)';
    ctx.strokeStyle = '#' + colorHex.toString(16).padStart(6, '0');
    ctx.lineWidth = 3;
    ctx.fillRect(6, 8, c.width - 12, c.height - 16);
    ctx.strokeRect(6, 8, c.width - 12, c.height - 16);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 26px ui-monospace, Menlo, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, c.width / 2, c.height / 2 + 1);
    const tex = new THREE.CanvasTexture(c);
    tex.minFilter = THREE.LinearFilter;
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
    const sp = new THREE.Sprite(mat);
    sp.scale.set(2.2, 0.44, 1);
    sp.position.set(0, 2.25, 0);
    return { sprite: sp, tex };
  }

  function buildBlockyAvatar(colorHex, label) {
    const root = new THREE.Group();

    const skinMat = new THREE.MeshLambertMaterial({ color: 0xf1c27d });
    const shirtMat = new THREE.MeshLambertMaterial({ color: colorHex });
    const pantsMat = new THREE.MeshLambertMaterial({ color: 0x2b3952 });
    const hairMat = new THREE.MeshLambertMaterial({ color: 0x2a1f1b });
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x111827 });

    // Legs (pivoted at hip y = 0.72)
    const legGeo = new THREE.BoxGeometry(0.24, 0.72, 0.24);
    legGeo.translate(0, -0.36, 0);
    const legL = new THREE.Mesh(legGeo, pantsMat);
    legL.position.set(-0.13, 0.72, 0);
    const legR = new THREE.Mesh(legGeo, pantsMat);
    legR.position.set(0.13, 0.72, 0);
    root.add(legL, legR);

    // Torso
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.68, 0.26), shirtMat);
    body.position.set(0, 1.06, 0);
    root.add(body);

    // Arms (pivoted at shoulder y = 1.34)
    const armGeo = new THREE.BoxGeometry(0.2, 0.64, 0.22);
    armGeo.translate(0, -0.26, 0);
    const armL = new THREE.Mesh(armGeo, shirtMat);
    armL.position.set(-0.37, 1.34, 0);
    const armR = new THREE.Mesh(armGeo, shirtMat);
    armR.position.set(0.37, 1.34, 0);
    root.add(armL, armR);

    // Head group (pivoted at neck y = 1.42)
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.42, 0);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.46, 0.46), skinMat);
    head.position.set(0, 0.23, 0);
    headGroup.add(head);

    const hair = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.14, 0.48), hairMat);
    hair.position.set(0, 0.43, 0);
    headGroup.add(hair);

    // Eyes facing -Z (VoxelCraft forward is -Z)
    const eyeGeo = new THREE.BoxGeometry(0.08, 0.07, 0.02);
    const eyeL = new THREE.Mesh(eyeGeo, eyeMat);
    eyeL.position.set(-0.1, 0.24, -0.235);
    const eyeR = new THREE.Mesh(eyeGeo, eyeMat);
    eyeR.position.set(0.1, 0.24, -0.235);
    headGroup.add(eyeL, eyeR);
    root.add(headGroup);

    const tag = makeTagSprite(label, colorHex);
    root.add(tag.sprite);

    return { root, headGroup, armL, armR, legL, legR, tag };
  }

  const qs = new URLSearchParams(location.search);
  let room = (qs.get('room') || 'public').trim().slice(0, 32) || 'public';
  const uid = qs.get('uid') || ('vc-' + Math.random().toString(36).slice(2, 10));
  const handle = (qs.get('handle') || ('Crafter-' + uid.slice(-4).toUpperCase())).slice(0, 18);
  const wsOverride = qs.get('ws') || '';

  const peers = new Map();
  const pendingBlocks = new Map();
  let sceneRef = null;
  let ws = null;
  let bc = null;
  let wsOpen = false;
  let reconnectTimer = null;
  let pingTimer = null;
  let lastSend = 0;
  let rosterOpen = false;
  let toastTimer = null;
  let applyingRemote = false;
  let blockHooked = false;
  let lastPos = null;
  let pendingTeleport = null;

  const style = document.createElement('style');
  style.textContent = `
    #clay-mp-bar {
      position: fixed;
      right: 12px;
      top: 12px;
      z-index: 60;
      pointer-events: auto;
      display: flex;
      align-items: center;
      gap: 7px;
      flex-wrap: wrap;
      padding: 6px 10px;
      border-radius: 999px;
      background: rgba(20, 24, 30, 0.88);
      border: 2px solid rgba(110, 231, 183, 0.5);
      backdrop-filter: blur(6px);
      color: #f3f4f6;
      font: 700 11px/1 ui-monospace, Menlo, monospace;
      letter-spacing: 0.05em;
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.45);
    }
    #clay-mp-bar .mp-dot {
      width: 8px; height: 8px; border-radius: 50%;
      background: #fbbf24; box-shadow: 0 0 8px #fbbf24; flex-shrink: 0;
    }
    #clay-mp-bar .mp-dot.live { background: #34d399; box-shadow: 0 0 8px #34d399; }
    #clay-mp-bar .mp-dot.local { background: #38bdf8; box-shadow: 0 0 8px #38bdf8; }
    #clay-mp-bar .mp-label { color: #6ee7b7; text-transform: uppercase; }
    #clay-mp-bar .mp-room { color: #fde047; }
    #clay-mp-bar button {
      all: unset;
      cursor: pointer;
      padding: 4px 8px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);
      color: #fff;
      font: 700 10.5px/1 ui-monospace, Menlo, monospace;
      text-transform: uppercase;
      transition: background 0.15s, color 0.15s;
    }
    #clay-mp-bar button:hover { background: #6ee7b7; color: #0b1416; }
    #clay-mp-bar button.accent {
      background: rgba(52, 211, 153, 0.25);
      border-color: rgba(52, 211, 153, 0.75);
      color: #d1fae5;
    }
    #clay-mp-bar button.accent:hover { background: #34d399; color: #0b1416; }
    #clay-mp-roster {
      position: fixed;
      right: 12px;
      top: 52px;
      z-index: 59;
      pointer-events: auto;
      min-width: 240px;
      padding: 10px 12px;
      border-radius: 8px;
      background: rgba(20, 24, 30, 0.92);
      border: 1px solid rgba(110, 231, 183, 0.4);
      color: #f3f4f6;
      font: 600 11px/1.45 ui-monospace, Menlo, monospace;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
    }
    #clay-mp-roster[hidden] { display: none !important; }
    #clay-mp-roster .hdr {
      display: flex; justify-content: space-between;
      color: #6ee7b7; font-weight: 800; text-transform: uppercase;
      border-bottom: 1px solid rgba(110, 231, 183, 0.25);
      padding-bottom: 4px; margin-bottom: 6px;
    }
    #clay-mp-roster .row-p {
      display: grid; grid-template-columns: 1fr auto; gap: 8px; padding: 2px 0;
    }
    #clay-mp-roster .me { color: #fde047; }
    #clay-mp-toast {
      position: fixed;
      right: 12px;
      top: 52px;
      z-index: 61;
      pointer-events: none;
      padding: 6px 12px;
      border-radius: 8px;
      background: rgba(52, 211, 153, 0.95);
      color: #061812;
      font: 800 11px/1.2 ui-monospace, Menlo, monospace;
      text-transform: uppercase;
      opacity: 0;
      transition: opacity 0.2s;
    }
    #clay-mp-toast.show { opacity: 1; }
  `;
  document.head.appendChild(style);

  const bar = document.createElement('div');
  bar.id = 'clay-mp-bar';
  bar.innerHTML = `
    <span class="mp-dot" id="mp-dot"></span>
    <span class="mp-label">Clay Co-op</span>
    <span id="mp-count">1 online</span>
    <span class="mp-room" id="mp-room">#${room}</span>
    <button type="button" id="mp-invite">Invite</button>
    <button type="button" id="mp-private">Private</button>
    <button type="button" id="mp-roster-btn">Players</button>
    <button type="button" class="accent" id="mp-join-btn">Join friend</button>
  `;
  document.body.appendChild(bar);

  const rosterEl = document.createElement('div');
  rosterEl.id = 'clay-mp-roster';
  rosterEl.hidden = true;
  document.body.appendChild(rosterEl);

  const toastEl = document.createElement('div');
  toastEl.id = 'clay-mp-toast';
  document.body.appendChild(toastEl);

  for (const el of [bar, rosterEl]) {
    for (const ev of ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click', 'keydown', 'keyup', 'wheel']) {
      el.addEventListener(ev, (e) => e.stopPropagation());
    }
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.style.top = rosterOpen ? '190px' : '52px';
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  function renderRoster() {
    const entries = [];
    if (typeof player !== 'undefined') {
      entries.push({
        handle: handle + ' (You)',
        pos: `${Math.round(player.x)}, ${Math.round(player.y)}, ${Math.round(player.z)}`,
        me: true,
      });
    }
    for (const p of peers.values()) {
      const st = p.target || {};
      entries.push({
        handle: p.handle,
        pos: typeof st.x === 'number' ? `${Math.round(st.x)}, ${Math.round(st.y)}, ${Math.round(st.z)}` : 'lobby',
        me: false,
      });
    }
    rosterEl.innerHTML = `
      <div class="hdr"><span>World Crafters</span><span>#${room.replace(/</g, '&lt;')}</span></div>
      ${entries.map((e) => `<div class="row-p ${e.me ? 'me' : ''}"><span>${e.handle.replace(/</g, '&lt;')}</span><span>${e.pos}</span></div>`).join('')}
    `;
  }

  function updateBarUI() {
    const dot = bar.querySelector('#mp-dot');
    dot.className = 'mp-dot ' + (wsOpen ? 'live' : 'local');
    bar.querySelector('#mp-count').textContent = (1 + peers.size) + ' online';
    bar.querySelector('#mp-room').textContent = '#' + room;
    bar.querySelector('#mp-private').textContent = room === 'public' ? 'Private' : 'Public';
    if (rosterOpen) renderRoster();
  }

  function createPeer(pUid, pHandle) {
    const color = hashColor(pUid);
    const av = buildBlockyAvatar(color, pHandle);
    if (sceneRef) sceneRef.add(av.root);
    return {
      uid: pUid,
      handle: pHandle,
      color,
      av,
      x: 0, y: 70, z: 0, yaw: 0, pitch: 0,
      walkPhase: 0,
      hasPose: false,
      target: null,
      lastSeen: performance.now(),
    };
  }

  function removePeer(pUid) {
    const p = peers.get(pUid);
    if (!p) return;
    if (sceneRef) sceneRef.remove(p.av.root);
    p.av.tag.tex.dispose();
    peers.delete(pUid);
    updateBarUI();
  }

  function upsertPeer(pUid, pHandle, state) {
    if (!pUid || pUid === uid) return;
    let p = peers.get(pUid);
    if (!p) {
      p = createPeer(pUid, (pHandle || 'Crafter').slice(0, 18));
      peers.set(pUid, p);
      updateBarUI();
    }
    if (pHandle) p.handle = pHandle.slice(0, 18);
    p.lastSeen = performance.now();
    if (state && typeof state.x === 'number') {
      p.target = state;
      if (!p.hasPose) {
        p.x = state.x; p.y = state.y; p.z = state.z;
        p.yaw = state.yaw || 0; p.pitch = state.pitch || 0;
        p.hasPose = true;
      }
    }
  }

  function applyRemoteBlock(x, y, z, id, meta) {
    if (typeof world === 'undefined' || typeof Game === 'undefined' || !Game.running) {
      pendingBlocks.set(`${x},${y},${z}`, { x, y, z, id, meta: meta || 0 });
      return;
    }
    if (!world.isLoaded(x, z)) {
      pendingBlocks.set(`${x},${y},${z}`, { x, y, z, id, meta: meta || 0 });
      return;
    }
    applyingRemote = true;
    try {
      world.setBlock(x, y, z, id, meta || 0);
    } finally {
      applyingRemote = false;
    }
  }

  function handleMessage(msg) {
    if (!msg || typeof msg !== 'object') return;
    if (msg.t === 'state') {
      upsertPeer(msg.uid, msg.handle, msg.state);
    } else if (msg.t === 'peers' && Array.isArray(msg.peers)) {
      for (const peer of msg.peers) {
        if (peer && peer.uid && peer.uid !== uid) upsertPeer(peer.uid, peer.handle, peer.state);
      }
      updateBarUI();
    } else if (msg.t === 'leave' || msg.t === 'bye') {
      if (msg.uid) removePeer(msg.uid);
    } else if (msg.t === 'event' && msg.uid && msg.uid !== uid) {
      if (msg.kind === 'block' && typeof msg.x === 'number') {
        applyRemoteBlock(msg.x | 0, msg.y | 0, msg.z | 0, msg.id | 0, msg.meta | 0);
      }
    }
  }

  function broadcast(payload) {
    const raw = JSON.stringify(payload);
    if (ws && ws.readyState === 1) {
      try { ws.send(raw); } catch {}
    }
    if (bc) {
      try { bc.postMessage({ ...payload, uid, handle }); } catch {}
    }
  }

  function disconnect() {
    clearTimeout(reconnectTimer);
    clearInterval(pingTimer);
    if (ws) {
      try { ws.onclose = null; ws.close(); } catch {}
      ws = null;
    }
    wsOpen = false;
    if (bc) {
      try { bc.postMessage({ t: 'leave', uid }); bc.close(); } catch {}
      bc = null;
    }
    for (const k of Array.from(peers.keys())) removePeer(k);
  }

  function connect() {
    disconnect();
    try {
      bc = new BroadcastChannel(`clay-game:${SLUG}:${room}`);
      bc.onmessage = (e) => handleMessage(e.data);
    } catch {}
    const baseWs = wsOverride || `wss://clay.now/ws/game/${SLUG}/${encodeURIComponent(room)}`;
    const sep = baseWs.includes('?') ? '&' : '?';
    const url = `${baseWs}${sep}mode=owner&uid=${encodeURIComponent(uid)}&handle=${encodeURIComponent(handle)}`;
    try {
      ws = new WebSocket(url);
      ws.onopen = () => { wsOpen = true; updateBarUI(); };
      ws.onmessage = (e) => { try { handleMessage(JSON.parse(e.data)); } catch {} };
      ws.onclose = () => {
        wsOpen = false;
        updateBarUI();
        reconnectTimer = setTimeout(connect, 4000);
      };
      ws.onerror = () => {};
    } catch {}
    pingTimer = setInterval(() => {
      if (ws && ws.readyState === 1) {
        try { ws.send(JSON.stringify({ t: 'ping' })); } catch {}
      }
    }, 20000);
    updateBarUI();
  }

  bar.querySelector('#mp-invite').onclick = () => {
    const u = new URL(location.href);
    u.searchParams.set('room', room);
    navigator.clipboard?.writeText(u.toString()).catch(() => {});
    showToast(`Invite link copied (#${room})`);
  };

  bar.querySelector('#mp-private').onclick = () => {
    room = room === 'public' ? ('p-' + Math.random().toString(36).slice(2, 8)) : 'public';
    const u = new URL(location.href);
    if (room === 'public') u.searchParams.delete('room');
    else u.searchParams.set('room', room);
    history.replaceState(null, '', u.toString());
    connect();
    navigator.clipboard?.writeText(u.toString()).catch(() => {});
    showToast(room === 'public' ? 'Joined #public world' : `Private room #${room} copied`);
  };

  bar.querySelector('#mp-roster-btn').onclick = () => {
    rosterOpen = !rosterOpen;
    rosterEl.hidden = !rosterOpen;
    if (rosterOpen) renderRoster();
  };

  bar.querySelector('#mp-join-btn').onclick = () => {
    const peer = Array.from(peers.values()).find((p) => p.hasPose);
    if (!peer) {
      showToast('No crafters online yet — share Invite!');
      return;
    }
    const target = { x: peer.x + 1.5, y: peer.y + 0.5, z: peer.z + 1.5, handle: peer.handle, seed: peer.target?.seed };
    if (typeof Game !== 'undefined' && !Game.running) {
      pendingTeleport = target;
      Game.start(target.seed || ('clay-' + room), null);
      showToast(`Joining ${peer.handle}...`);
    } else if (typeof player !== 'undefined') {
      player.x = target.x;
      player.y = target.y;
      player.z = target.z;
      player.vy = 0;
      player.fallStart = target.y;
      if (typeof Game !== 'undefined' && Game.paused) Game.resume();
      showToast(`Teleported to ${peer.handle}!`);
    }
  };

  addEventListener('beforeunload', () => {
    if (bc) {
      try { bc.postMessage({ t: 'leave', uid }); } catch {}
    }
  });

  connect();

  window.ClayMP = {
    get room() { return room; },
    init(scene) {
      sceneRef = scene;
      for (const p of peers.values()) sceneRef.add(p.av.root);
      if (!blockHooked && typeof Events !== 'undefined') {
        blockHooked = true;
        Events.on('blockChanged', (x, y, z, oldId, id, oldMeta, meta) => {
          if (applyingRemote || typeof Game === 'undefined' || !Game.running || !Game.ready) return;
          broadcast({ t: 'event', kind: 'block', x, y, z, id, meta });
        });
      }
    },
    update(dt) {
      const now = performance.now();
      if (typeof Game !== 'undefined' && Game.running && Game.ready && typeof player !== 'undefined') {
        if (pendingTeleport) {
          player.x = pendingTeleport.x;
          player.y = pendingTeleport.y;
          player.z = pendingTeleport.z;
          player.vy = 0;
          player.fallStart = pendingTeleport.y;
          showToast(`Teleported to ${pendingTeleport.handle}!`);
          pendingTeleport = null;
        }
        // Flush any remote block edits whose chunks are now loaded
        if (pendingBlocks.size > 0 && typeof world !== 'undefined') {
          for (const [key, b] of pendingBlocks.entries()) {
            if (world.isLoaded(b.x, b.z)) {
              applyingRemote = true;
              try { world.setBlock(b.x, b.y, b.z, b.id, b.meta); } finally { applyingRemote = false; }
              pendingBlocks.delete(key);
            }
          }
        }
        // Broadcast local state at ~15 Hz
        if (now - lastSend > 66) {
          lastSend = now;
          let spd = 0;
          if (lastPos) {
            spd = Math.hypot(player.x - lastPos.x, player.z - lastPos.z) / 0.066;
          }
          lastPos = { x: player.x, z: player.z };
          broadcast({
            t: 'state',
            state: {
              x: Number(player.x.toFixed(2)),
              y: Number(player.y.toFixed(2)),
              z: Number(player.z.toFixed(2)),
              yaw: Number((player.yaw || 0).toFixed(3)),
              pitch: Number((player.pitch || 0).toFixed(3)),
              sneak: !!player.sneaking,
              speed: Number(spd.toFixed(2)),
              seed: Game.seed,
            },
          });
          if (rosterOpen) renderRoster();
        }
      }

      const alpha = 1 - Math.exp(-Math.min(0.1, dt || 0.016) * 14);
      for (const [pUid, p] of peers.entries()) {
        if (now - p.lastSeen > 18000) {
          removePeer(pUid);
          continue;
        }
        const st = p.target;
        if (!st || typeof st.x !== 'number') {
          p.av.root.visible = false;
          continue;
        }
        p.av.root.visible = true;
        const dx = st.x - p.x;
        const dz = st.z - p.z;
        const dist = Math.hypot(dx, dz);
        if (dist > 60) {
          p.x = st.x; p.y = st.y; p.z = st.z;
        } else {
          p.x += dx * alpha;
          p.y += (st.y - p.y) * alpha;
          p.z += dz * alpha;
        }
        let dyaw = (st.yaw || 0) - p.yaw;
        while (dyaw > Math.PI) dyaw -= Math.PI * 2;
        while (dyaw < -Math.PI) dyaw += Math.PI * 2;
        p.yaw += dyaw * alpha;
        p.pitch += ((st.pitch || 0) - p.pitch) * alpha;

        const moveSpd = Math.min(8, Math.max(st.speed || 0, dist * 8));
        if (moveSpd > 0.25) p.walkPhase += (dt || 0.016) * (4 + moveSpd * 1.4);
        const swing = Math.sin(p.walkPhase) * Math.min(0.75, moveSpd * 0.16);

        p.av.root.position.set(p.x, p.y - (st.sneak ? 0.15 : 0), p.z);
        p.av.root.rotation.y = p.yaw;
        p.av.headGroup.rotation.x = p.pitch * 0.8;
        p.av.legL.rotation.x = swing;
        p.av.legR.rotation.x = -swing;
        p.av.armL.rotation.x = -swing * 0.9;
        p.av.armR.rotation.x = swing * 0.9;
      }
    },
  };
})();
