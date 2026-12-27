// Clay GameRoomDO Multiplayer for FriesCraft (expId: "friescraft", slug: "friescraft")
import * as THREE from 'three';

const GAME_SLUG = 'friescraft';
const EXP_ID = 'friescraft';
const PEER_STALE_MS = 18000;
const SEND_INTERVAL_MS = 62; // ~16 Hz
const PING_INTERVAL_MS = 20000;

const PALETTE = [
  '#E63946', '#2A9D8F', '#3A86FF', '#FF9F1C',
  '#8338EC', '#FB5607', '#06D6A0', '#EF476F',
];

function hashColor(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return PALETTE[Math.abs(h) % PALETTE.length];
}

function sanitizeRoom(raw) {
  if (!raw) return 'public';
  const cleaned = String(raw).trim().replace(/[^a-zA-Z0-9_-]/g, '');
  return /^[a-zA-Z0-9_-]{2,48}$/.test(cleaned) ? cleaned : 'public';
}

function randomRoomCode() {
  const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
  let out = 'fry-';
  for (let i = 0; i < 6; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

function randomId(prefix) {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

function loadHandle(params) {
  const fromQuery = params.get('handle');
  if (fromQuery && fromQuery.trim()) {
    const clean = fromQuery.trim().slice(0, 24);
    try { localStorage.setItem('clay.mp.handle', clean); } catch (_) {}
    return clean;
  }
  try {
    const saved = localStorage.getItem('clay.mp.handle');
    if (saved && saved.trim()) return saved.trim().slice(0, 24);
  } catch (_) {}
  const gen = `fry_${100 + Math.floor(Math.random() * 900)}`;
  try { localStorage.setItem('clay.mp.handle', gen); } catch (_) {}
  return gen;
}

function resolveWsBase(params) {
  const override = params.get('ws');
  if (override && /^wss?:\/\//i.test(override)) return override.replace(/\/+$/, '');
  if (location.hostname === 'clay.now' || location.hostname.endsWith('.clay.now')) {
    return `wss://${location.host}`;
  }
  return 'wss://clay.now';
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function makeTagTexture(handle, height, pieces, color) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 112;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Rounded dark translucent pill with colored left accent
  const r = 24;
  ctx.fillStyle = 'rgba(26, 22, 18, 0.88)';
  ctx.beginPath();
  ctx.roundRect(12, 12, canvas.width - 24, canvas.height - 24, r);
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = color;
  ctx.stroke();

  // Dot
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(44, 56, 11, 0, Math.PI * 2);
  ctx.fill();

  // Text
  ctx.fillStyle = '#FFF9EE';
  ctx.font = '700 30px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
  ctx.textBaseline = 'middle';
  const label = `@${handle.slice(0, 14)}`;
  ctx.fillText(label, 68, 56);

  ctx.fillStyle = '#FFC72C';
  ctx.font = '800 30px -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(`${height.toFixed(2)}m · ${pieces}🍟`, canvas.width - 34, 56);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function initClayMultiplayer(hooks) {
  const { scene, getLocalState, onToast, getLang } = hooks;
  const params = new URLSearchParams(location.search);
  let room = sanitizeRoom(params.get('room'));
  const wsBase = resolveWsBase(params);
  const handle = loadHandle(params);
  const noTags = params.get('notags') === '1';
  const hideHud = params.get('hud') === '0';
  const peerId = randomId('fc');
  const myColor = hashColor(peerId);

  let ws = null;
  let bc = null;
  let connected = false;
  let reconnectDelay = 1000;
  let reconnectTimer = null;
  let pingTimer = null;
  let lastSendAt = 0;
  let lastHudRenderAt = 0;

  // Map<peerId, PeerEntry>
  const peers = new Map();

  // 3D group for rival height rings
  const ringGroup = new THREE.Group();
  ringGroup.name = 'clay-mp-rival-rings';
  scene.add(ringGroup);

  const ringGeo = new THREE.TorusGeometry(0.97, 0.013, 12, 72);
  ringGeo.rotateX(Math.PI / 2);
  const bandGeo = new THREE.CylinderGeometry(0.975, 0.975, 0.04, 64, 1, true);

  function createPeerVisual(id, peerHandle, colorHex) {
    const color = new THREE.Color(colorHex);
    const group = new THREE.Group();
    const ringMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.78,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    const bandMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const band = new THREE.Mesh(bandGeo, bandMat);
    group.add(ring, band);

    let sprite = null;
    if (!noTags) {
      const tex = makeTagTexture(peerHandle, 0, 0, colorHex);
      const spMat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
      sprite = new THREE.Sprite(spMat);
      sprite.scale.set(0.86, 0.19, 1);
      sprite.renderOrder = 20;
      group.add(sprite);
    }

    group.visible = false;
    ringGroup.add(group);
    return {
      group,
      ring,
      ringMat,
      band,
      bandMat,
      sprite,
      baseColor: color,
      colorHex,
      displayY: 0,
      flashColor: null,
      flashUntil: 0,
      lastTagKey: '',
    };
  }

  function disposePeerVisual(vis) {
    if (!vis) return;
    ringGroup.remove(vis.group);
    vis.ringMat.dispose();
    vis.bandMat.dispose();
    if (vis.sprite) {
      if (vis.sprite.material.map) vis.sprite.material.map.dispose();
      vis.sprite.material.dispose();
    }
  }

  function ensurePeer(id, meta = {}) {
    if (!id || id === peerId) return null;
    let p = peers.get(id);
    if (!p) {
      const pHandle = (meta.handle || id).slice(0, 24);
      const pColor = meta.color || hashColor(id);
      p = {
        peerId: id,
        handle: pHandle,
        color: pColor,
        state: { height: 0, pieces: 0, fries: 0, bestHeight: 0, mode: 'gallery', level: 0, stable: 100, wind: false },
        lastSeen: Date.now(),
        visual: createPeerVisual(id, pHandle, pColor),
      };
      peers.set(id, p);
      renderBar();
      renderLeaderboard(true);
    } else {
      if (meta.handle) p.handle = meta.handle.slice(0, 24);
      if (meta.color) p.color = meta.color;
      p.lastSeen = Date.now();
    }
    return p;
  }

  function removePeer(id) {
    const p = peers.get(id);
    if (!p) return;
    disposePeerVisual(p.visual);
    peers.delete(id);
    renderBar();
    renderLeaderboard(true);
  }

  function clearAllPeers() {
    for (const id of [...peers.keys()]) removePeer(id);
  }

  function handlePeerEvent(fromId, name, payload = {}) {
    const p = ensurePeer(fromId, { handle: payload.handle });
    const who = p ? `@${p.handle}` : `@${(payload.handle || fromId || 'rival').slice(0, 16)}`;
    const zh = getLang && getLang() === 'zh';
    const now = performance.now();

    if (name === 'wind_pass') {
      if (p?.visual) {
        p.visual.flashColor = new THREE.Color(0x6FBF73);
        p.visual.flashUntil = now + 1800;
      }
      const h = Number(payload.height || 0).toFixed(2);
      const isClear = !!payload.cleared;
      if (isClear) {
        const fries = Number(payload.fries || 0);
        const lvl = payload.level || 'challenge';
        onToast(zh
          ? `🏆 ${who} 通关高塔挑战（${h}m · ${fries}根）！`
          : `🏆 ${who} cleared ${lvl} tower (${h}m · ${fries} fries)!`);
      } else {
        onToast(zh
          ? `💨 ${who} 顶住了阵风（${h}m）！`
          : `💨 ${who} survived a wind gust at ${h}m!`);
      }
    } else if (name === 'collapse') {
      if (p?.visual) {
        p.visual.flashColor = new THREE.Color(0xDA291C);
        p.visual.flashUntil = now + 1800;
      }
      const fromH = Number(payload.from || 0).toFixed(2);
      const byWind = !!payload.wind;
      onToast(zh
        ? `💥 ${who} 的 ${fromH}m 薯条塔${byWind ? '被妖风吹塌了' : '塌了'}！`
        : `💥 ${who}'s ${fromH}m fry tower collapsed${byWind ? ' in the wind' : ''}!`);
    }
    renderLeaderboard(true);
  }

  function handleMessage(msg) {
    if (!msg || typeof msg !== 'object') return;
    if (msg.t === 'room_init' && msg.players && typeof msg.players === 'object') {
      for (const [id, info] of Object.entries(msg.players)) {
        if (id === peerId) continue;
        const p = ensurePeer(id, info || {});
        if (p && info && info.state) {
          Object.assign(p.state, info.state);
          p.lastSeen = Date.now();
        }
      }
      renderBar();
      renderLeaderboard(true);
    } else if (msg.t === 'peer_join' && msg.player) {
      ensurePeer(msg.player.peerId, msg.player);
    } else if (msg.t === 'peer_leave' && msg.peerId) {
      removePeer(msg.peerId);
    } else if (msg.t === 'state' && msg.peerId && msg.peerId !== peerId) {
      const p = ensurePeer(msg.peerId, { handle: msg.handle, color: msg.color });
      if (p && msg.state && typeof msg.state === 'object') {
        Object.assign(p.state, msg.state);
        p.lastSeen = Date.now();
      }
    } else if (msg.t === 'event' && msg.from && msg.from !== peerId) {
      handlePeerEvent(msg.from, msg.name, msg.payload || {});
    }
  }

  function sendPacket(packet) {
    if (ws && ws.readyState === WebSocket.OPEN) {
      try { ws.send(JSON.stringify(packet)); } catch (_) {}
    }
    if (bc) {
      try {
        if (packet.t === 'state') {
          bc.postMessage({ t: 'state', peerId, handle, color: myColor, state: packet.state });
        } else if (packet.t === 'event') {
          bc.postMessage({ t: 'event', from: peerId, name: packet.name, payload: { ...(packet.payload || {}), handle } });
        }
      } catch (_) {}
    }
  }

  function openChannel() {
    if (bc) { try { bc.close(); } catch (_) {} bc = null; }
    if (typeof BroadcastChannel !== 'undefined') {
      try {
        bc = new BroadcastChannel(`clay-game:${GAME_SLUG}:${room}`);
        bc.onmessage = (ev) => handleMessage(ev.data);
      } catch (_) {}
    }
  }

  function connectWs() {
    clearTimeout(reconnectTimer);
    clearInterval(pingTimer);
    if (ws) {
      try { ws.onclose = ws.onerror = ws.onmessage = ws.onopen = null; ws.close(); } catch (_) {}
      ws = null;
    }
    connected = false;
    renderBar();

    const url = `${wsBase}/ws/game/${GAME_SLUG}/${encodeURIComponent(room)}?mode=owner&uid=${encodeURIComponent(peerId)}&handle=${encodeURIComponent(handle)}`;
    try {
      ws = new WebSocket(url);
    } catch (_) {
      scheduleReconnect();
      return;
    }

    ws.onopen = () => {
      connected = true;
      reconnectDelay = 1000;
      renderBar();
      pingTimer = setInterval(() => {
        if (ws && ws.readyState === WebSocket.OPEN) {
          try { ws.send(JSON.stringify({ t: 'ping' })); } catch (_) {}
        }
      }, PING_INTERVAL_MS);
    };

    ws.onmessage = (ev) => {
      try { handleMessage(JSON.parse(ev.data)); } catch (_) {}
    };

    ws.onclose = () => {
      connected = false;
      clearInterval(pingTimer);
      renderBar();
      scheduleReconnect();
    };

    ws.onerror = () => {
      // onclose handles reconnect
    };
  }

  function scheduleReconnect() {
    clearTimeout(reconnectTimer);
    reconnectTimer = setTimeout(() => {
      reconnectDelay = Math.min(15000, Math.round(reconnectDelay * 1.6));
      connectWs();
    }, reconnectDelay);
  }

  function inviteUrl() {
    return `https://clay.now/?exp=${EXP_ID}&room=${encodeURIComponent(room)}`;
  }

  function copyInvite(prefixMsg) {
    const url = inviteUrl();
    const zh = getLang && getLang() === 'zh';
    const done = () => onToast(prefixMsg || (zh ? `已复制联机邀请链接 (#${room})` : `Copied invite link (#${room})`));
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done).catch(() => {
        prompt(zh ? '复制联机链接：' : 'Copy invite link:', url);
      });
    } else {
      prompt(zh ? '复制联机链接：' : 'Copy invite link:', url);
    }
  }

  function switchToPrivateRoom() {
    room = randomRoomCode();
    const nextUrl = new URL(location.href);
    nextUrl.searchParams.set('room', room);
    try { history.replaceState(null, '', nextUrl.toString()); } catch (_) {}
    clearAllPeers();
    openChannel();
    connectWs();
    renderBar();
    renderLeaderboard(true);
    const zh = getLang && getLang() === 'zh';
    copyInvite(zh ? `已创建私密房间 #${room}，链接已复制` : `Private room #${room} ready — invite copied!`);
  }

  /* ================= UI: #clay-mp-bar + #clay-duel-hud ================= */
  let barEl = null;
  let dotEl = null;
  let countEl = null;
  let roomEl = null;
  let duelEl = null;
  let duelBodyEl = null;

  function stopBubble(el) {
    for (const ev of ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'keydown', 'keyup']) {
      el.addEventListener(ev, e => e.stopPropagation());
    }
  }

  function buildUI() {
    if (hideHud) return;
    const style = document.createElement('style');
    style.textContent = `
      #clay-mp-bar{
        position:fixed;top:14px;right:14px;z-index:80;
        display:flex;align-items:center;gap:7px;
        padding:6px 10px;border-radius:999px;
        background:rgba(28,23,19,.82);color:#FFF9EE;
        backdrop-filter:blur(12px) saturate(1.3);-webkit-backdrop-filter:blur(12px) saturate(1.3);
        border:1px solid rgba(255,255,255,.14);
        box-shadow:0 8px 24px rgba(34,30,25,.22);
        font-size:12px;font-weight:600;line-height:1;user-select:none;
      }
      #clay-mp-bar .mp-dot{width:8px;height:8px;border-radius:50%;background:#F59E0B;flex:none;transition:background .2s;}
      #clay-mp-bar .mp-dot.live{background:#34D399;box-shadow:0 0 8px rgba(52,211,153,.7);}
      #clay-mp-bar .mp-room{
        background:rgba(255,199,44,.16);color:#FFD666;
        padding:3px 7px;border-radius:999px;font-size:11px;font-weight:700;letter-spacing:.02em;
      }
      #clay-mp-bar .mp-btn{
        height:24px;padding:0 9px;border-radius:999px;border:1px solid rgba(255,255,255,.18);
        background:rgba(255,255,255,.10);color:#FFF9EE;font-size:11px;font-weight:700;
        cursor:pointer;box-shadow:none;transition:background .15s;
      }
      #clay-mp-bar .mp-btn:hover{background:rgba(255,255,255,.2);border-color:rgba(255,199,44,.55);}
      #clay-mp-bar .mp-btn.accent{background:linear-gradient(180deg,#DA291C,#B8210F);border-color:transparent;color:#fff;}

      #clay-duel-hud{
        position:fixed;top:56px;right:14px;z-index:75;width:238px;
        background:rgba(255,255,255,.86);color:#221E19;
        backdrop-filter:blur(14px) saturate(1.3);-webkit-backdrop-filter:blur(14px) saturate(1.3);
        border:1px solid rgba(34,30,25,.14);border-radius:14px;
        padding:10px 12px;box-shadow:0 12px 32px rgba(34,30,25,.14);
        font-size:11.5px;pointer-events:auto;user-select:none;
      }
      #clay-duel-hud .dh-head{
        display:flex;align-items:center;justify-content:space-between;
        font-size:11px;font-weight:800;letter-spacing:.04em;color:#6B6257;
        margin-bottom:7px;padding-bottom:6px;border-bottom:1px solid rgba(34,30,25,.08);
      }
      #clay-duel-hud .dh-head strong{color:#DA291C;}
      #clay-duel-hud .dh-row{
        display:grid;grid-template-columns:16px 1fr auto;align-items:center;gap:6px;
        padding:4px 5px;border-radius:8px;margin-bottom:2px;
      }
      #clay-duel-hud .dh-row.me{background:rgba(255,199,44,.22);}
      #clay-duel-hud .dh-rank{font-weight:800;color:#A59C8F;font-size:11px;text-align:center;}
      #clay-duel-hud .dh-name{display:flex;align-items:center;gap:5px;min-width:0;}
      #clay-duel-hud .dh-swatch{width:7px;height:7px;border-radius:50%;flex:none;}
      #clay-duel-hud .dh-handle{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:700;color:#221E19;}
      #clay-duel-hud .dh-meta{font-variant-numeric:tabular-nums;text-align:right;white-space:nowrap;}
      #clay-duel-hud .dh-h{font-weight:800;color:#221E19;font-size:12px;}
      #clay-duel-hud .dh-sub{font-size:10px;color:#6B6257;display:block;line-height:1.1;}
      @media (max-width:768px){
        #clay-mp-bar{top:12px;right:10px;gap:5px;padding:5px 8px;font-size:11px;}
        #clay-duel-hud{top:52px;right:10px;width:202px;padding:8px 10px;}
      }
    `;
    document.head.appendChild(style);

    barEl = document.createElement('div');
    barEl.id = 'clay-mp-bar';
    barEl.innerHTML = `
      <span class="mp-dot" title="Relay status"></span>
      <span class="mp-count">1 player</span>
      <span class="mp-room">#${escapeHtml(room)}</span>
      <button type="button" class="mp-btn accent" data-act="invite">Invite</button>
      <button type="button" class="mp-btn" data-act="private">Private</button>
    `;
    stopBubble(barEl);
    document.body.appendChild(barEl);

    dotEl = barEl.querySelector('.mp-dot');
    countEl = barEl.querySelector('.mp-count');
    roomEl = barEl.querySelector('.mp-room');

    barEl.querySelector('[data-act="invite"]').addEventListener('click', (e) => {
      e.stopPropagation();
      e.currentTarget.blur();
      copyInvite();
    });
    barEl.querySelector('[data-act="private"]').addEventListener('click', (e) => {
      e.stopPropagation();
      e.currentTarget.blur();
      switchToPrivateRoom();
    });

    duelEl = document.createElement('div');
    duelEl.id = 'clay-duel-hud';
    duelEl.innerHTML = `
      <div class="dh-head"><span>🍟 <strong>Fries Tower Duel</strong></span><span class="dh-sub-hd">LIVE</span></div>
      <div class="dh-body"></div>
    `;
    stopBubble(duelEl);
    document.body.appendChild(duelEl);
    duelBodyEl = duelEl.querySelector('.dh-body');
  }

  function renderBar() {
    if (!barEl) return;
    const total = 1 + peers.size;
    dotEl.classList.toggle('live', connected);
    countEl.textContent = total === 1 ? '1 player' : `${total} players`;
    roomEl.textContent = `#${room}`;
  }

  function renderLeaderboard(force = false) {
    if (!duelEl || !duelBodyEl) return;
    const now = performance.now();
    if (!force && now - lastHudRenderAt < 250) return;
    lastHudRenderAt = now;

    const local = getLocalState();
    const show = peers.size > 0 || local.mode !== 'gallery';
    duelEl.style.display = show ? 'block' : 'none';
    if (!show) return;

    const rows = [
      {
        id: peerId,
        me: true,
        handle,
        color: myColor,
        height: local.height || 0,
        pieces: local.pieces || 0,
        bestHeight: local.bestHeight || 0,
        wind: !!local.wind,
      },
      ...[...peers.values()].map(p => ({
        id: p.peerId,
        me: false,
        handle: p.handle,
        color: p.color,
        height: Number(p.state.height || 0),
        pieces: Number(p.state.pieces || 0),
        bestHeight: Number(p.state.bestHeight || 0),
        wind: !!p.state.wind,
      })),
    ];

    rows.sort((a, b) => (b.height - a.height) || (b.bestHeight - a.bestHeight));
    const top = rows.slice(0, 6);
    duelBodyEl.innerHTML = top.map((r, i) => `
      <div class="dh-row${r.me ? ' me' : ''}">
        <span class="dh-rank">${i + 1}</span>
        <span class="dh-name">
          <span class="dh-swatch" style="background:${escapeHtml(r.color)}"></span>
          <span class="dh-handle">${escapeHtml(r.handle)}${r.me ? ' (you)' : ''}${r.wind ? ' 💨' : ''}</span>
        </span>
        <span class="dh-meta">
          <span class="dh-h">${r.height.toFixed(2)}m</span>
          <span class="dh-sub">${r.pieces}🍟 · best ${r.bestHeight.toFixed(2)}m</span>
        </span>
      </div>
    `).join('');
  }

  function update(dt) {
    const nowMs = Date.now();
    const nowPerf = performance.now();

    // Prune stale peers (> 18s)
    for (const [id, p] of peers) {
      if (nowMs - p.lastSeen > PEER_STALE_MS) removePeer(id);
    }

    // Update 3D rival height rings
    let idx = 0;
    for (const p of peers.values()) {
      const h = Number(p.state.height || 0);
      const pieces = Number(p.state.pieces || 0);
      const vis = p.visual;
      if (h > 0.04) {
        vis.group.visible = true;
        vis.displayY += (h - vis.displayY) * Math.min(1, dt * 10);
        vis.group.position.y = Math.max(0.02, vis.displayY);

        // Flash override on pass/collapse
        const activeColor = (vis.flashColor && nowPerf < vis.flashUntil) ? vis.flashColor : vis.baseColor;
        vis.ringMat.color.copy(activeColor);
        vis.bandMat.color.copy(activeColor);
        vis.ringMat.opacity = (vis.flashColor && nowPerf < vis.flashUntil)
          ? 0.95
          : 0.58 + 0.16 * Math.sin(nowPerf * 0.004 + idx);

        if (vis.sprite) {
          const angle = (idx * 2.1) + 0.55;
          vis.sprite.position.set(Math.cos(angle) * 1.05, 0.09, Math.sin(angle) * 1.05);
          const tagKey = `${p.handle}|${h.toFixed(2)}|${pieces}`;
          if (tagKey !== vis.lastTagKey) {
            vis.lastTagKey = tagKey;
            const nextTex = makeTagTexture(p.handle, h, pieces, p.color);
            if (vis.sprite.material.map) vis.sprite.material.map.dispose();
            vis.sprite.material.map = nextTex;
            vis.sprite.material.needsUpdate = true;
          }
        }
      } else {
        vis.group.visible = false;
      }
      idx++;
    }

    // Send local state at ~16 Hz
    if (nowPerf - lastSendAt >= SEND_INTERVAL_MS) {
      lastSendAt = nowPerf;
      const local = getLocalState();
      sendPacket({
        t: 'state',
        state: {
          height: Math.round((local.height || 0) * 1000) / 1000,
          pieces: Math.round(local.pieces || 0),
          fries: Math.round(local.fries || 0),
          bestHeight: Math.round((local.bestHeight || 0) * 1000) / 1000,
          mode: local.mode || 'gallery',
          level: local.level || 0,
          stable: Math.round(local.stable || 0),
          wind: !!local.wind,
        },
      });
    }

    renderLeaderboard(false);
  }

  function emitEvent(name, payload = {}) {
    sendPacket({ t: 'event', name, payload });
  }

  buildUI();
  renderBar();
  openChannel();
  connectWs();

  return { update, emitEvent };
}
