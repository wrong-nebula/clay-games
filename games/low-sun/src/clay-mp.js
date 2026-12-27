// Clay GameRoomDO real-time multiplayer for Low Sun (WebGL2 rival coupés + 3D projected callsigns + live crash/distance duel HUD + crash toasts)

const GAME_SLUG = 'low-sun';
const EXP_ID = 'low_sun';
const SEND_INTERVAL_MS = 60; // ~16.6 Hz
const PING_INTERVAL_MS = 20000;
const STALE_PEER_MS = 18000;

// Distinct linear-space metallic paints & racing stripes (contrasting with hero sea-green coupé)
const RIVAL_PAINTS = [
  { p1: [0.58, 0.07, 0.05], p2: [0.95, 0.86, 0.65], hex: '#ff6454' }, // Sunset Coral
  { p1: [0.68, 0.42, 0.03], p2: [0.10, 0.09, 0.10], hex: '#ffbe3b' }, // Golden Hour Amber
  { p1: [0.06, 0.18, 0.56], p2: [0.92, 0.94, 0.98], hex: '#5da6ff' }, // Cobalt GT
  { p1: [0.46, 0.06, 0.34], p2: [0.98, 0.78, 0.90], hex: '#ef6cd8' }, // Neon Magenta
  { p1: [0.56, 0.19, 0.03], p2: [0.96, 0.92, 0.80], hex: '#ff8a47' }, // Tangerine
  { p1: [0.22, 0.08, 0.52], p2: [0.76, 0.96, 0.92], hex: '#a47dff' }, // Dusk Violet
];

function sanitizeRoom(raw) {
  if (raw && /^[a-zA-Z0-9_-]{2,48}$/.test(raw)) return raw;
  return 'public';
}

function sanitizeHandle(raw) {
  const cleaned = String(raw || '').trim().replace(/[^a-zA-Z0-9_.-]/g, '').slice(0, 20);
  if (cleaned.length >= 2) return cleaned;
  try {
    const saved = localStorage.getItem('clay.mp.handle');
    if (saved && saved.trim().length >= 2) {
      return saved.trim().replace(/[^a-zA-Z0-9_.-]/g, '').slice(0, 20);
    }
  } catch { /* ignore */ }
  return `driver_${100 + Math.floor(Math.random() * 900)}`;
}

function resolveWsBase(params) {
  const override = params.get('ws');
  if (override && /^wss?:\/\//i.test(override)) return override.replace(/\/+$/, '');
  if (location.hostname === 'clay.now' || location.hostname.endsWith('.clay.now')) {
    return `wss://${location.host}`;
  }
  return 'wss://clay.now';
}

function randomRoomCode() {
  const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
  let out = 'sun-';
  for (let i = 0; i < 6; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

function hashIdx(id, len) {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h) % len;
}

function r2(n) { return Math.round(n * 100) / 100; }
function r3(n) { return Math.round(n * 1000) / 1000; }
function lerpAngle(a, b, t) {
  let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}
function fmtPts(n) { return Math.round(n || 0).toLocaleString('en-US'); }
function fmtKm(m) {
  const km = Math.max(0, (m || 0) / 1000);
  return km < 10 ? km.toFixed(2) + ' km' : km.toFixed(1) + ' km';
}

export function createLowSunMultiplayer({ world, crash, score, mondeId, onWarp, onSwitchWorld }) {
  const params = new URLSearchParams(location.search);
  let room = sanitizeRoom(params.get('room'));
  const wsBase = resolveWsBase(params);
  const handle = sanitizeHandle(params.get('handle'));
  const noTags = params.get('notags') === '1';
  const hideHud = params.get('hud') === '0';
  const peerId =
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID().slice(0, 12)
      : `d${Math.random().toString(36).slice(2, 12)}`;

  const peers = new Map();
  let ws = null;
  let bc = null;
  let connected = false;
  let reconnectDelay = 1000;
  let reconnectTimer = null;
  let pingTimer = null;
  let lastSendMs = 0;
  let wasCrashed = false;
  let lastAnnouncedScore = 0;
  let peakScore = 0;
  let lastDuelRender = 0;

  let barEl = null;
  let dotEl = null;
  let countEl = null;
  let roomEl = null;
  let joinBtn = null;
  let duelEl = null;
  let tagLayer = null;
  let toastLayer = null;

  function showToast(msg, accent = '#ffff00') {
    if (!toastLayer) return;
    const item = document.createElement('div');
    item.className = 'clay-mp-toast-item';
    item.style.borderLeftColor = accent;
    item.textContent = msg;
    toastLayer.appendChild(item);
    requestAnimationFrame(() => item.classList.add('show'));
    while (toastLayer.children.length > 4) toastLayer.firstElementChild?.remove();
    setTimeout(() => {
      item.classList.remove('show');
      setTimeout(() => item.remove(), 220);
    }, 3000);
  }

  function inviteUrl() {
    return `https://clay.now/?exp=${EXP_ID}&room=${encodeURIComponent(room)}`;
  }

  function copyInvite(msg = 'Invite link copied!') {
    const url = inviteUrl();
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url).then(
        () => showToast(msg, '#48e59b'),
        () => showToast(url, '#48e59b'),
      );
    } else {
      showToast(url, '#48e59b');
    }
  }

  function mountHud() {
    const style = document.createElement('style');
    style.textContent = `
      #clay-mp-bar {
        position: fixed;
        top: max(10px, env(safe-area-inset-top));
        left: max(12px, env(safe-area-inset-left));
        z-index: 30;
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 5px 8px 5px 10px;
        border-radius: 999px;
        background: rgba(12, 11, 14, 0.72);
        border: 1px solid rgba(255, 255, 255, 0.2);
        box-shadow: 0 4px 18px rgba(0, 0, 0, 0.45);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        color: #f6f4ee;
        font: 600 12px/1 Focal, system-ui, sans-serif;
        user-select: none;
        -webkit-user-select: none;
        touch-action: manipulation;
      }
      #clay-mp-bar .mp-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #ffb74d;
        box-shadow: 0 0 8px rgba(255, 183, 77, 0.75);
        flex: none;
      }
      #clay-mp-bar .mp-dot.live {
        background: #48e59b;
        box-shadow: 0 0 8px rgba(72, 229, 155, 0.8);
      }
      #clay-mp-bar .mp-count {
        font-variant-numeric: tabular-nums;
        font-weight: 700;
      }
      #clay-mp-bar .mp-room {
        padding: 3px 7px;
        border-radius: 999px;
        background: rgba(255, 255, 0, 0.12);
        color: #ffff88;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 11px;
        max-width: 102px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      #clay-mp-bar button {
        appearance: none;
        border: 1px solid rgba(255, 255, 255, 0.22);
        background: rgba(255, 255, 255, 0.08);
        color: #fff;
        padding: 5px 9px;
        border-radius: 999px;
        font: 600 11px/1 Focal, system-ui, sans-serif;
        cursor: pointer;
        transition: background 0.14s, border-color 0.14s;
        white-space: nowrap;
      }
      #clay-mp-bar button:hover {
        background: rgba(255, 255, 255, 0.18);
        border-color: rgba(255, 255, 0, 0.65);
      }
      #clay-mp-bar button.mp-join {
        background: rgba(255, 255, 0, 0.18);
        border-color: rgba(255, 255, 0, 0.55);
        color: #ffff7a;
      }
      #clay-mp-bar button.mp-join:hover {
        background: rgba(255, 255, 0, 0.3);
      }
      #clay-mp-duel {
        position: fixed;
        top: calc(max(10px, env(safe-area-inset-top)) + 42px);
        left: max(12px, env(safe-area-inset-left));
        z-index: 28;
        min-width: 196px;
        max-width: 248px;
        padding: 8px 10px;
        border-radius: 10px;
        background: rgba(10, 10, 14, 0.64);
        border: 1px solid rgba(255, 255, 255, 0.14);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        color: #f4f2ec;
        font: 500 11px/1.35 Focal, system-ui, sans-serif;
        font-variant-numeric: tabular-nums;
        pointer-events: none;
      }
      #clay-mp-duel .duel-hdr {
        font-size: 9.5px;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: rgba(255, 255, 255, 0.58);
        margin-bottom: 5px;
        display: flex;
        justify-content: space-between;
      }
      #clay-mp-duel .duel-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 2.5px 0;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
      }
      #clay-mp-duel .duel-row.me {
        color: #ffff88;
        font-weight: 600;
      }
      #clay-mp-duel .duel-name {
        display: flex;
        align-items: center;
        gap: 5px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        max-width: 118px;
      }
      #clay-mp-duel .duel-swatch {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        flex: none;
      }
      #clay-mp-duel .duel-stat {
        text-align: right;
        white-space: nowrap;
        opacity: 0.92;
      }
      #clay-mp-tags {
        position: fixed;
        inset: 0;
        z-index: 12;
        pointer-events: none;
        overflow: hidden;
      }
      .clay-mp-tag {
        position: absolute;
        left: 0;
        top: 0;
        transform: translate(-50%, -100%);
        padding: 4px 9px;
        border-radius: 999px;
        background: rgba(10, 10, 14, 0.78);
        border: 1px solid rgba(255, 255, 255, 0.35);
        color: #fff;
        font: 600 11px/1.15 Focal, system-ui, sans-serif;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.7);
        display: none;
        align-items: center;
        gap: 6px;
      }
      .clay-mp-tag .t-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
      }
      .clay-mp-tag .t-meta {
        color: rgba(255, 255, 255, 0.72);
        font-weight: 500;
        font-size: 10px;
      }
      .clay-mp-tag.crashed {
        border-color: #ff5b4d;
        background: rgba(64, 12, 12, 0.86);
      }
      #clay-mp-toasts {
        position: fixed;
        top: calc(max(10px, env(safe-area-inset-top)) + 54px);
        right: max(12px, env(safe-area-inset-right));
        z-index: 32;
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 6px;
        pointer-events: none;
      }
      .clay-mp-toast-item {
        padding: 7px 12px;
        border-radius: 8px;
        border-left: 3px solid #ffff00;
        background: rgba(10, 10, 14, 0.88);
        color: #f7f5f0;
        font: 600 12px/1.25 Focal, system-ui, sans-serif;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.45);
        opacity: 0;
        transform: translateX(10px);
        transition: opacity 0.2s, transform 0.2s;
      }
      .clay-mp-toast-item.show {
        opacity: 1;
        transform: translateX(0);
      }
      @media (max-width: 600px) {
        #clay-mp-bar .mp-room { display: none; }
        #clay-mp-bar { gap: 4px; padding: 4px 6px 4px 8px; }
        #clay-mp-duel { display: none !important; }
      }
    `;
    document.head.appendChild(style);

    const bar = document.createElement('div');
    bar.id = 'clay-mp-bar';
    bar.innerHTML = `
      <span class="mp-dot" title="Connecting..."></span>
      <span class="mp-count">1</span>
      <span class="mp-room">#${room}</span>
      <button type="button" class="mp-invite">Invite</button>
      <button type="button" class="mp-private">Private</button>
      <button type="button" class="mp-join" hidden>Join friend</button>
    `;
    const stop = (e) => e.stopPropagation();
    for (const ev of ['pointerdown', 'mousedown', 'touchstart', 'click', 'wheel', 'keydown', 'keyup']) {
      bar.addEventListener(ev, stop);
    }

    barEl = bar;
    dotEl = bar.querySelector('.mp-dot');
    countEl = bar.querySelector('.mp-count');
    roomEl = bar.querySelector('.mp-room');
    joinBtn = bar.querySelector('.mp-join');

    bar.querySelector('.mp-invite').addEventListener('click', (e) => {
      e.stopPropagation();
      e.currentTarget.blur();
      copyInvite();
    });
    bar.querySelector('.mp-private').addEventListener('click', (e) => {
      e.stopPropagation();
      e.currentTarget.blur();
      switchRoom(randomRoomCode());
      copyInvite('Private road room copied!');
    });
    joinBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      e.currentTarget.blur();
      warpToFriend();
    });

    duelEl = document.createElement('div');
    duelEl.id = 'clay-mp-duel';
    duelEl.hidden = true;

    tagLayer = document.createElement('div');
    tagLayer.id = 'clay-mp-tags';

    toastLayer = document.createElement('div');
    toastLayer.id = 'clay-mp-toasts';

    document.body.append(tagLayer, bar, duelEl, toastLayer);
    updateHud();
  }

  function updateHud() {
    if (!barEl) return;
    const total = 1 + peers.size;
    if (dotEl) {
      dotEl.classList.toggle('live', connected);
      dotEl.title = connected ? `Connected (${total} driving)` : 'Reconnecting...';
    }
    if (countEl) countEl.textContent = String(total);
    if (roomEl) roomEl.textContent = `#${room}`;
    if (joinBtn) {
      let hasPeer = false;
      for (const p of peers.values()) {
        if (p.hasState) { hasPeer = true; break; }
      }
      joinBtn.hidden = !hasPeer;
    }
    if (duelEl) duelEl.hidden = peers.size === 0;
  }

  function ensurePeer(id, peerHandle) {
    const existing = peers.get(id);
    if (existing) {
      existing.lastSeen = performance.now();
      return existing;
    }
    const cleanHandle = sanitizeHandle(peerHandle || `driver_${id.slice(0, 4)}`);
    const palette = RIVAL_PAINTS[hashIdx(id, RIVAL_PAINTS.length)];
    let tagEl = null;
    if (!noTags && tagLayer) {
      tagEl = document.createElement('div');
      tagEl.className = 'clay-mp-tag';
      tagEl.innerHTML = `<span class="t-dot" style="background:${palette.hex}"></span><span class="t-name">@${cleanHandle}</span><span class="t-meta"></span>`;
      tagLayer.appendChild(tagEl);
    }
    const peer = {
      id,
      handle: cleanHandle,
      palette,
      lastSeen: performance.now(),
      hasState: false,
      s: 0,
      targetS: 0,
      d: 0,
      targetD: 0,
      y: 0,
      targetY: 0,
      heading: 0,
      targetHeading: 0,
      roll: 0,
      pitch: 0,
      v: 0,
      steer: 0,
      brake: 0,
      wheel: 0,
      world: mondeId,
      crashed: false,
      score: 0,
      peak: 0,
      tagEl,
    };
    peers.set(id, peer);
    return peer;
  }

  function applyState(peer, st) {
    if (typeof st.s !== 'number' || typeof st.d !== 'number') return;
    peer.targetS = st.s;
    peer.targetD = st.d;
    peer.targetY = typeof st.y === 'number' ? st.y : 0;
    if (typeof st.h === 'number') peer.targetHeading = st.h;
    if (typeof st.r === 'number') peer.roll = st.r;
    if (typeof st.p === 'number') peer.pitch = st.p;
    if (typeof st.v === 'number') peer.v = st.v;
    if (typeof st.st === 'number') peer.steer = st.st;
    if (typeof st.br === 'number') peer.brake = st.br;
    if (typeof st.w === 'string') peer.world = st.w;
    peer.crashed = !!st.cr;
    if (typeof st.sc === 'number') peer.score = st.sc;
    if (typeof st.pk === 'number') peer.peak = st.pk;
    peer.lastSeen = performance.now();
    if (!peer.hasState) {
      peer.s = peer.targetS;
      peer.d = peer.targetD;
      peer.y = peer.targetY;
      peer.heading = peer.targetHeading;
      peer.hasState = true;
    }
  }

  function removePeer(id) {
    const p = peers.get(id);
    if (!p) return;
    p.tagEl?.remove();
    peers.delete(id);
    updateHud();
  }

  function clearPeers() {
    for (const id of [...peers.keys()]) removePeer(id);
  }

  function sendPayload(obj) {
    if (ws && ws.readyState === WebSocket.OPEN) {
      try { ws.send(JSON.stringify(obj)); } catch { /* ignore */ }
    }
    if (bc) {
      try { bc.postMessage({ ...obj, from: peerId, uid: peerId, handle }); } catch { /* ignore */ }
    }
  }

  function currentLiveScore() {
    const live = (score?.total || 0) + (score?.serie ? score.serie.pts || 0 : 0);
    if (live > peakScore) peakScore = live;
    return live;
  }

  function sendState(force = false) {
    const now = performance.now();
    if (!force && now - lastSendMs < SEND_INTERVAL_MS) return;
    lastSendMs = now;
    const p = world.p;
    const a = world.road.at(p.s);
    const liveScore = currentLiveScore();
    const crashed = !!crash.playerDyn;
    const pb = crash.pb;
    sendPayload({
      t: 'state',
      state: {
        s: r2(crashed && pb ? pb.s : p.s),
        d: r2(crashed && pb ? pb.d : p.d),
        y: r2(crashed && pb ? Math.max(0, pb.y - 0.5) : 0),
        h: r3(a.th + p.yaw + p.slip),
        r: r3(p.roll),
        p: r3(-p.pitch),
        v: r2(p.v),
        st: r2(p.steer),
        br: r2(p.brake),
        w: mondeId,
        cr: crashed ? 1 : 0,
        sc: Math.round(liveScore),
        pk: Math.round(peakScore),
      },
    });
  }

  function emitCrashEvent(name, payload) {
    sendPayload({ t: 'event', name, payload });
  }

  function handleMessage(msg) {
    if (!msg || typeof msg !== 'object') return;
    const t = msg.t;
    if (t === 'room_init') {
      const list = Array.isArray(msg.peers) ? msg.peers : [];
      for (const item of list) {
        if (!item || typeof item !== 'object') continue;
        const id = String(item.uid ?? item.id ?? '');
        if (!id || id === peerId) continue;
        const p = ensurePeer(id, item.handle);
        if (item.state && typeof item.state === 'object') applyState(p, item.state);
      }
      updateHud();
      return;
    }
    if (t === 'peer_join') {
      const id = String(msg.uid ?? msg.id ?? msg.from ?? '');
      if (!id || id === peerId) return;
      const p = ensurePeer(id, msg.handle);
      sendState(true);
      updateHud();
      showToast(`@${p.handle} hit the highway`, p.palette.hex);
      return;
    }
    if (t === 'peer_leave') {
      const id = String(msg.uid ?? msg.id ?? msg.from ?? '');
      if (id) removePeer(id);
      return;
    }
    if (t === 'state') {
      const id = String(msg.uid ?? msg.id ?? msg.from ?? '');
      if (!id || id === peerId) return;
      const p = ensurePeer(id, msg.handle);
      if (msg.state && typeof msg.state === 'object') applyState(p, msg.state);
      updateHud();
      return;
    }
    if (t === 'event') {
      const id = String(msg.uid ?? msg.id ?? msg.from ?? '');
      if (!id || id === peerId) return;
      const peer = peers.get(id);
      const who = peer?.handle || msg.handle || 'driver';
      const accent = peer?.palette.hex || '#ffff00';
      const pl = msg.payload || {};
      if (msg.name === 'crash_start') {
        const kmh = Math.round((pl.v || 0) * 3.6);
        showToast(`💥 @${who} WRECKED${kmh > 30 ? ` at ${kmh} km/h` : ''}!`, '#ff5b4d');
      } else if (msg.name === 'crash_score' && pl.pts > 0) {
        showToast(`🔥 @${who} banked ${fmtPts(pl.pts)} pts!`, accent);
      } else if (msg.name === 'warp') {
        showToast(`⚡ @${who} warped into your lane!`, accent);
      }
    }
  }

  function disconnect(announceLeave) {
    if (reconnectTimer) { clearTimeout(reconnectTimer); reconnectTimer = null; }
    if (pingTimer) { clearInterval(pingTimer); pingTimer = null; }
    if (announceLeave && bc) {
      try { bc.postMessage({ t: 'peer_leave', from: peerId, uid: peerId }); } catch { /* ignore */ }
    }
    if (bc) {
      try { bc.close(); } catch { /* ignore */ }
      bc = null;
    }
    if (ws) {
      const s = ws;
      ws = null;
      s.onopen = s.onmessage = s.onclose = s.onerror = null;
      try { s.close(); } catch { /* ignore */ }
    }
    connected = false;
  }

  function scheduleReconnect() {
    if (reconnectTimer) return;
    const delay = reconnectDelay;
    reconnectDelay = Math.min(15000, Math.round(reconnectDelay * 1.6));
    reconnectTimer = setTimeout(() => {
      reconnectTimer = null;
      connect();
    }, delay);
  }

  function connect() {
    disconnect(false);
    if (typeof BroadcastChannel !== 'undefined') {
      try {
        bc = new BroadcastChannel(`clay-game:${GAME_SLUG}:${room}`);
        bc.onmessage = (ev) => {
          const msg = ev.data;
          if (!msg || typeof msg !== 'object' || msg.from === peerId) return;
          handleMessage(msg);
        };
        bc.postMessage({ t: 'peer_join', from: peerId, uid: peerId, handle });
      } catch {
        bc = null;
      }
    }
    const wsUrl = `${wsBase}/ws/game/${GAME_SLUG}/${encodeURIComponent(room)}?mode=owner&uid=${encodeURIComponent(peerId)}&handle=${encodeURIComponent(handle)}`;
    try {
      const socket = new WebSocket(wsUrl);
      ws = socket;
      socket.onopen = () => {
        if (ws !== socket) return;
        connected = true;
        reconnectDelay = 1000;
        updateHud();
        sendState(true);
        if (pingTimer) clearInterval(pingTimer);
        pingTimer = setInterval(() => {
          if (ws && ws.readyState === WebSocket.OPEN) {
            try { ws.send(JSON.stringify({ t: 'ping' })); } catch { /* ignore */ }
          }
        }, PING_INTERVAL_MS);
      };
      socket.onmessage = (ev) => {
        if (ws !== socket) return;
        try { handleMessage(JSON.parse(String(ev.data))); } catch { /* ignore */ }
      };
      socket.onclose = () => {
        if (ws !== socket) return;
        connected = false;
        if (pingTimer) { clearInterval(pingTimer); pingTimer = null; }
        updateHud();
        scheduleReconnect();
      };
      socket.onerror = () => {};
    } catch {
      scheduleReconnect();
    }
  }

  function switchRoom(nextRoom) {
    room = sanitizeRoom(nextRoom);
    try {
      const url = new URL(location.href);
      url.searchParams.set('room', room);
      history.replaceState(null, '', url.toString());
    } catch { /* ignore */ }
    clearPeers();
    disconnect(false);
    reconnectDelay = 1000;
    connect();
    updateHud();
  }

  function warpToFriend() {
    let best = null;
    let bestScore = Infinity;
    for (const p of peers.values()) {
      if (!p.hasState) continue;
      // Prefer same-world peers first
      const penalty = p.world === mondeId ? 0 : 1e9;
      const dist = Math.abs(p.s - world.p.s) + penalty;
      if (dist < bestScore) { bestScore = dist; best = p; }
    }
    if (!best) return;
    if (best.world && best.world !== mondeId && onSwitchWorld) {
      showToast(`Switching to ${best.world.toUpperCase()} to join @${best.handle}...`, best.palette.hex);
      onSwitchWorld(best.world);
      return;
    }
    const targetS = Math.max(20, best.s - 18);
    const targetD = best.d > 0 ? -1.95 : 1.95;
    const targetV = Math.max(22, Math.min(62, best.v || 30));
    if (onWarp) onWarp(targetS, targetD, targetV);
    emitCrashEvent('warp', { target: best.id });
    sendState(true);
    showToast(`Warped beside @${best.handle}!`, best.palette.hex);
  }

  function updateDuelHud(now) {
    if (!duelEl || peers.size === 0 || now - lastDuelRender < 250) return;
    lastDuelRender = now;
    const rows = [
      {
        me: true,
        handle,
        color: '#2fd8c8',
        world: mondeId,
        s: world.p.s,
        score: currentLiveScore(),
      },
    ];
    for (const p of peers.values()) {
      if (!p.hasState) continue;
      rows.push({
        me: false,
        handle: p.handle,
        color: p.palette.hex,
        world: p.world,
        s: p.s,
        score: Math.max(p.score, p.peak),
      });
    }
    const anyScore = rows.some((r) => r.score > 0);
    rows.sort((a, b) => (anyScore ? b.score - a.score || b.s - a.s : b.s - a.s));
    const top = rows.slice(0, 6);
    duelEl.innerHTML =
      `<div class="duel-hdr"><span>${anyScore ? 'Crash Duel' : 'Highway Duel'}</span><span>${anyScore ? 'PTS · DIST' : 'DIST'}</span></div>` +
      top
        .map((r, i) => {
          const wTag = r.world !== mondeId ? ` [${r.world}]` : '';
          const stat = anyScore ? `${fmtPts(r.score)} · ${fmtKm(r.s)}` : fmtKm(r.s);
          return `<div class="duel-row${r.me ? ' me' : ''}">
            <span class="duel-name"><span class="duel-swatch" style="background:${r.color}"></span>${i + 1}. @${r.handle}${wTag}</span>
            <span class="duel-stat">${stat}</span>
          </div>`;
        })
        .join('');
  }

  const rivalsOut = [];
  function visibleRivals(tRoad) {
    rivalsOut.length = 0;
    const myS = world.p.s;
    for (const p of peers.values()) {
      if (!p.hasState || p.world !== mondeId) continue;
      if (Math.abs(p.s - myS) > 950) continue;
      const b = world.road.at(p.s, tRoad);
      rivalsOut.push({
        s: p.s,
        d: p.d,
        y: p.y,
        heading: p.heading,
        yawRel: p.heading - b.th,
        roll: p.roll,
        pitch: p.pitch,
        wheel: p.wheel,
        brake: p.brake,
        steer: p.steer,
        v: p.v,
        hero: 0,
        paint: p.palette.p1,
        paint2: p.palette.p2,
        stripes: 1,
        th: b.th,
        peer: p,
      });
    }
    return rivalsOut;
  }

  function step(dt, { project, canvas, tRoad }) {
    const now = performance.now();
    sendState(false);

    // Detect local crash transitions & big banked crash scores
    const crashedNow = !!crash.playerDyn;
    if (crashedNow && !wasCrashed) {
      emitCrashEvent('crash_start', { v: r2(world.p.v), world: mondeId });
    }
    wasCrashed = crashedNow;

    const totalNow = Math.round(score?.total || 0);
    if (totalNow > lastAnnouncedScore + 1500) {
      emitCrashEvent('crash_score', { pts: totalNow - lastAnnouncedScore, total: totalNow, world: mondeId });
      lastAnnouncedScore = totalNow;
    } else if (totalNow < lastAnnouncedScore) {
      lastAnnouncedScore = totalNow;
    }

    // Prune stale peers
    for (const [id, p] of peers) {
      if (now - p.lastSeen > STALE_PEER_MS) removePeer(id);
    }

    const alpha = 1 - Math.exp(-Math.max(0.001, dt) * 11);
    const ox = world.origin.x;
    const oz = world.origin.z;
    const vw = window.innerWidth || canvas.clientWidth || 1;
    const vh = window.innerHeight || canvas.clientHeight || 1;
    const myS = world.p.s;

    for (const p of peers.values()) {
      if (!p.hasState) continue;
      // Gently extrapolate along road using peer speed between packets
      const nextTargetS = p.targetS + (p.crashed ? 0 : p.v * Math.min(0.05, dt));
      p.targetS = nextTargetS;
      p.s += (p.targetS - p.s) * alpha;
      p.d += (p.targetD - p.d) * alpha;
      p.y += (p.targetY - p.y) * alpha;
      p.heading = lerpAngle(p.heading, p.targetHeading, alpha);
      p.wheel += p.v * dt / 0.34;

      if (p.tagEl) {
        if (p.world !== mondeId || Math.abs(p.s - myS) > 550) {
          p.tagEl.style.display = 'none';
          continue;
        }
        const b = world.road.at(p.s, tRoad);
        const rx = b.x + Math.cos(b.th) * p.d - ox;
        const rz = b.z - Math.sin(b.th) * p.d - oz;
        const ry = (p.y || 0) + 2.05;
        const [u, v, cw] = project(rx, ry, rz);
        if (cw > 1.5 && u >= -0.05 && u <= 1.05 && v >= -0.05 && v <= 1.05) {
          p.tagEl.style.display = 'inline-flex';
          p.tagEl.style.left = `${(u * vw).toFixed(1)}px`;
          p.tagEl.style.top = `${((1 - v) * vh).toFixed(1)}px`;
          p.tagEl.classList.toggle('crashed', p.crashed);
          const gap = Math.round(p.s - myS);
          const gapStr = gap >= 0 ? `+${gap}m` : `${gap}m`;
          const kmh = Math.round(Math.abs(p.v) * 3.6);
          const meta = p.crashed ? `WRECK · ${gapStr}` : `${kmh} km/h · ${gapStr}`;
          const metaEl = p.tagEl.querySelector('.t-meta');
          if (metaEl && metaEl.textContent !== meta) metaEl.textContent = meta;
        } else {
          p.tagEl.style.display = 'none';
        }
      }
    }

    updateDuelHud(now);
  }

  if (!hideHud) mountHud();
  connect();
  window.addEventListener('beforeunload', () => disconnect(true));

  return {
    step,
    visibleRivals,
    notifyCrashEvent(name) {
      if (name === 'carambolage' || name === 'choc_fort') {
        emitCrashEvent('crash_start', { v: r2(world.p.v), world: mondeId });
      }
    },
  };
}
