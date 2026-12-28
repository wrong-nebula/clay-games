// Clay GameRoomDO + BroadcastChannel Multiplayer for Fieldwork (Grove 3D Island Painter)
const GAME_SLUG = 'fieldwork';
const EXP_ID = 'fieldwork';
const PEER_COLORS = [
  '#4ade80', '#38bdf8', '#f472b6', '#facc15',
  '#a78bfa', '#fb923c', '#2dd4bf', '#f87171',
];

function sanitizeRoom(raw) {
  const cleaned = String(raw || '').trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 48);
  return cleaned.length >= 2 ? cleaned : 'public';
}

function colorForId(id) {
  let h = 2166136261;
  const s = String(id || 'p');
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return PEER_COLORS[(h >>> 0) % PEER_COLORS.length];
}

function getOrCreateUid(params) {
  const fromUrl = params.get('uid');
  if (fromUrl && /^[a-zA-Z0-9_-]{3,48}$/.test(fromUrl)) return fromUrl;
  try {
    const saved = sessionStorage.getItem('clay.mp.uid.' + GAME_SLUG);
    if (saved) return saved;
  } catch {}
  const id = 'fw_' + Math.random().toString(36).slice(2, 10);
  try { sessionStorage.setItem('clay.mp.uid.' + GAME_SLUG, id); } catch {}
  return id;
}

function getOrCreateHandle(params) {
  const fromUrl = params.get('handle');
  if (fromUrl && fromUrl.trim()) return fromUrl.trim().slice(0, 24);
  try {
    const saved = localStorage.getItem('clay.mp.handle');
    if (saved && saved.trim()) return saved.trim().slice(0, 24);
  } catch {}
  const generated = 'painter_' + (100 + Math.floor(Math.random() * 900));
  try { localStorage.setItem('clay.mp.handle', generated); } catch {}
  return generated;
}

function resolveWsBase(params) {
  const override = params.get('ws');
  if (override && /^wss?:\/\//i.test(override)) return override.replace(/\/+$/, '');
  if (location.hostname === 'clay.now' || location.hostname.endsWith('.clay.now')) {
    return 'wss://' + location.host;
  }
  return 'wss://clay.now';
}

function makeNameplateSprite(T, text, subtext, colorHex) {
  const c = document.createElement('canvas');
  c.width = 320;
  c.height = 96;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, c.width, c.height);

  // Pill background
  ctx.fillStyle = 'rgba(20, 22, 20, 0.82)';
  ctx.strokeStyle = colorHex;
  ctx.lineWidth = 4;
  const x = 10, y = 14, w = 300, h = 68, r = 34;
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Color dot
  ctx.fillStyle = colorHex;
  ctx.beginPath();
  ctx.arc(44, 48, 10, 0, Math.PI * 2);
  ctx.fill();

  // Handle + tool
  ctx.fillStyle = '#faf8f3';
  ctx.font = '700 24px "DM Sans", system-ui, -apple-system, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(text || 'painter').slice(0, 16), 66, 39);

  ctx.fillStyle = 'rgba(246, 245, 240, 0.72)';
  ctx.font = '600 16px ui-monospace, Menlo, monospace';
  ctx.fillText(String(subtext || 'orbit').slice(0, 22), 66, 63);

  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  tex.needsUpdate = true;
  const mat = new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false });
  const sprite = new T.Sprite(mat);
  sprite.scale.set(3.2, 0.96, 1);
  sprite.renderOrder = 999;
  return { sprite, tex, mat };
}

export function createFieldworkMultiplayer(ctx) {
  const { T, scene, cameraState, getState, getTerrainY, onSyncIsland, onRemoteBrush, toast } = ctx;
  const params = new URLSearchParams(location.search);
  let room = sanitizeRoom(params.get('room'));
  const uid = getOrCreateUid(params);
  const handle = getOrCreateHandle(params);
  const myColor = colorForId(uid);
  const hideTags = params.get('notags') === '1';
  const hideHud = params.get('hud') === '0';
  const wsBase = resolveWsBase(params);

  const mpGroup = new T.Group();
  mpGroup.name = 'ClayMultiplayerPeers';
  scene.add(mpGroup);

  const rippleGroup = new T.Group();
  rippleGroup.name = 'ClayMultiplayerRipples';
  scene.add(rippleGroup);

  const orbGeo = new T.SphereGeometry(0.32, 20, 16);
  const auraGeo = new T.SphereGeometry(0.52, 18, 14);
  const haloGeo = new T.TorusGeometry(0.62, 0.045, 10, 32);
  const pinGeo = new T.CylinderGeometry(0.03, 0.03, 1.0, 8);
  const rippleGeo = new T.RingGeometry(0.72, 1.0, 36);
  rippleGeo.rotateX(-Math.PI / 2);

  const peers = new Map();
  const ripples = [];
  let ws = null;
  let wsOpen = false;
  let reconnectTimer = null;
  let pingTimer = null;
  let reconnectMs = 1000;
  let bc = null;
  let lastStateSent = 0;
  let lastBrushSent = 0;
  let joinIndex = 0;
  let pendingSyncOffer = null;

  // --- UI Bar (#clay-mp-bar) ---
  const bar = document.createElement('div');
  bar.id = 'clay-mp-bar';
  bar.setAttribute('data-clay-mp', GAME_SLUG);
  if (hideHud) bar.style.display = 'none';

  const style = document.createElement('style');
  style.textContent = `
    #clay-mp-bar {
      position: fixed;
      top: 14px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 80;
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 5px 9px;
      border-radius: 999px;
      background: rgba(24, 23, 20, 0.84);
      border: 1px solid rgba(255, 255, 255, 0.16);
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.24);
      color: #f6f4ee;
      font: 600 11.5px/1 "DM Sans", system-ui, -apple-system, sans-serif;
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      pointer-events: auto;
      user-select: none;
      max-width: calc(100vw - 24px);
      white-space: nowrap;
    }
    #clay-mp-bar .cmp-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #f59e0b;
      box-shadow: 0 0 8px rgba(245, 158, 11, 0.75);
      flex: 0 0 auto;
    }
    #clay-mp-bar .cmp-dot.live {
      background: #4ade80;
      box-shadow: 0 0 9px rgba(74, 222, 128, 0.85);
    }
    #clay-mp-bar .cmp-count {
      color: #f6f4ee;
      font-variant-numeric: tabular-nums;
    }
    #clay-mp-bar .cmp-room {
      padding: 3px 7px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.1);
      color: rgba(246, 244, 238, 0.85);
      font: 600 10.5px/1 ui-monospace, Menlo, monospace;
      max-width: 110px;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    #clay-mp-bar button {
      appearance: none;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(255, 255, 255, 0.08);
      color: #faf8f3;
      border-radius: 999px;
      padding: 5px 9px;
      font: 600 11px/1 "DM Sans", system-ui, sans-serif;
      cursor: pointer;
      box-shadow: none;
      transition: background 0.15s ease, border-color 0.15s ease;
    }
    #clay-mp-bar button:hover {
      background: rgba(255, 255, 255, 0.2);
      border-color: rgba(255, 255, 255, 0.34);
    }
    #clay-mp-bar button.cmp-accent {
      background: rgba(74, 222, 128, 0.2);
      border-color: rgba(74, 222, 128, 0.52);
      color: #dcfce7;
    }
    #clay-mp-bar button.cmp-accent:hover {
      background: rgba(74, 222, 128, 0.32);
    }
    #clay-mp-bar button.cmp-pulse {
      background: rgba(250, 204, 21, 0.22);
      border-color: rgba(250, 204, 21, 0.65);
      color: #fef9c3;
    }
    @media (max-width: 920px) {
      #clay-mp-bar {
        top: auto;
        bottom: 12px;
        left: 50%;
        padding: 4px 7px;
        gap: 4px;
      }
    }
  `;
  document.head.appendChild(style);

  bar.innerHTML = `
    <span class="cmp-dot" id="cmp-dot"></span>
    <span class="cmp-count" id="cmp-count">1 online</span>
    <span class="cmp-room" id="cmp-room">#${room}</span>
    <button type="button" id="cmp-invite" title="Copy multiplayer invite link">Invite</button>
    <button type="button" id="cmp-private" title="Create a private co-op room">Private</button>
    <button type="button" id="cmp-sync" title="Sync island seed & biome with friends">Sync</button>
    <button type="button" id="cmp-join" class="cmp-accent" style="display:none" title="Focus camera on a friend">Join friend</button>
  `;
  document.body.appendChild(bar);

  for (const ev of ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'wheel', 'keydown', 'keyup']) {
    bar.addEventListener(ev, (e) => e.stopPropagation());
  }

  const dotEl = bar.querySelector('#cmp-dot');
  const countEl = bar.querySelector('#cmp-count');
  const roomEl = bar.querySelector('#cmp-room');
  const inviteBtn = bar.querySelector('#cmp-invite');
  const privateBtn = bar.querySelector('#cmp-private');
  const syncBtn = bar.querySelector('#cmp-sync');
  const joinBtn = bar.querySelector('#cmp-join');

  function inviteUrl() {
    return `https://clay.now/?exp=${encodeURIComponent(EXP_ID)}&room=${encodeURIComponent(room)}`;
  }

  async function copyInvite(msg) {
    const url = inviteUrl();
    try {
      await navigator.clipboard.writeText(url);
      toast(msg || 'Invite link copied · #' + room);
    } catch {
      toast('Room #' + room + ' ready');
    }
  }

  function updateBarUI() {
    const total = 1 + peers.size;
    dotEl.classList.toggle('live', wsOpen || peers.size > 0);
    countEl.textContent = total === 1 ? '1 online' : `${total} online`;
    roomEl.textContent = '#' + room;
    joinBtn.style.display = peers.size > 0 ? '' : 'none';

    const local = getState();
    let diffPeer = null;
    for (const p of peers.values()) {
      if (p.state && (p.state.seed !== local.seed || p.state.biome !== local.biome)) {
        diffPeer = p;
        break;
      }
    }
    const hasOffer = Boolean(pendingSyncOffer && (pendingSyncOffer.seed !== local.seed || pendingSyncOffer.biome !== local.biome));
    if (hasOffer || diffPeer) {
      syncBtn.classList.add('cmp-pulse');
      const targetSeed = hasOffer ? pendingSyncOffer.seed : diffPeer.state.seed;
      const targetBiome = hasOffer ? pendingSyncOffer.biome : diffPeer.state.biome;
      syncBtn.textContent = 'Sync';
      syncBtn.title = `Adopt friend's island (seed ${targetSeed} · ${targetBiome})`;
    } else {
      syncBtn.classList.remove('cmp-pulse');
      syncBtn.textContent = 'Sync';
      syncBtn.title = 'Share your island seed & biome with the room';
    }
  }

  inviteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    inviteBtn.blur();
    copyInvite('Invite link copied · #' + room);
  });

  privateBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    privateBtn.blur();
    const nextRoom = 'grove-' + Math.random().toString(36).slice(2, 7);
    switchRoom(nextRoom);
    copyInvite('Private room #' + nextRoom + ' copied');
  });

  syncBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    syncBtn.blur();
    const local = getState();
    let target = null;
    if (pendingSyncOffer && (pendingSyncOffer.seed !== local.seed || pendingSyncOffer.biome !== local.biome)) {
      target = pendingSyncOffer;
      pendingSyncOffer = null;
    } else {
      for (const p of peers.values()) {
        if (p.state && (p.state.seed !== local.seed || p.state.biome !== local.biome)) {
          target = { seed: p.state.seed, biome: p.state.biome, weather: p.state.weather };
          break;
        }
      }
    }
    if (target) {
      onSyncIsland(target);
      toast(`Synced island · seed ${target.seed} (${target.biome || 'plains'})`);
    } else {
      sendEvent('sync_island', {
        seed: local.seed,
        biome: local.biome,
        weather: local.weather,
      });
      toast(`Shared island · seed ${local.seed} (${local.biome})`);
    }
    updateBarUI();
  });

  joinBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    joinBtn.blur();
    const list = [...peers.values()];
    if (!list.length) return;
    const peer = list[joinIndex % list.length];
    joinIndex++;
    const x = Number.isFinite(peer.cur.x) ? peer.cur.x : 0;
    const y = Number.isFinite(peer.cur.y) ? peer.cur.y : 0.6;
    const z = Number.isFinite(peer.cur.z) ? peer.cur.z : 0;
    cameraState.desired.tx = x;
    cameraState.desired.ty = Math.max(0.2, y - 0.6);
    cameraState.desired.tz = z;
    cameraState.desired.dist = Math.min(cameraState.desired.dist, 22);
    toast('Focused on ' + peer.handle);
  });

  // --- 3D Peer Orb & Brush Ripple Management ---
  function createPeerVisual(id, peerHandle, colorHex) {
    const group = new T.Group();
    const col = new T.Color(colorHex);

    const orbMat = new T.MeshStandardMaterial({
      color: col,
      emissive: col,
      emissiveIntensity: 0.72,
      roughness: 0.2,
      metalness: 0.1,
    });
    const orb = new T.Mesh(orbGeo, orbMat);
    group.add(orb);

    const auraMat = new T.MeshBasicMaterial({
      color: col,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
    });
    const aura = new T.Mesh(auraGeo, auraMat);
    group.add(aura);

    const haloMat = new T.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    });
    const halo = new T.Mesh(haloGeo, haloMat);
    halo.rotation.x = Math.PI * 0.42;
    group.add(halo);

    const pinMat = new T.MeshBasicMaterial({
      color: col,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    });
    const pin = new T.Mesh(pinGeo, pinMat);
    pin.position.y = -0.8;
    group.add(pin);

    const label = makeNameplateSprite(T, peerHandle, 'orbit', colorHex);
    label.sprite.position.set(0, 1.35, 0);
    label.sprite.visible = !hideTags;
    group.add(label.sprite);

    mpGroup.add(group);
    return {
      group, orb, aura, halo, pin, label,
      orbMat, auraMat, haloMat, pinMat,
      labelKey: peerHandle + '|orbit',
    };
  }

  function disposePeer(peer) {
    mpGroup.remove(peer.vis.group);
    peer.vis.orbMat.dispose();
    peer.vis.auraMat.dispose();
    peer.vis.haloMat.dispose();
    peer.vis.pinMat.dispose();
    peer.vis.label.tex.dispose();
    peer.vis.label.mat.dispose();
  }

  function upsertPeer(id, info = {}) {
    if (!id || id === uid) return null;
    let peer = peers.get(id);
    const peerHandle = (info.handle && String(info.handle).trim()) || (peer ? peer.handle : 'painter');
    const colorHex = info.color || (peer ? peer.color : colorForId(id));
    if (!peer) {
      const vis = createPeerVisual(id, peerHandle, colorHex);
      peer = {
        id,
        handle: peerHandle,
        color: colorHex,
        vis,
        target: new T.Vector3(0, 2.0, 0),
        cur: new T.Vector3(0, 2.0, 0),
        state: {},
        pulse: 0,
        lastSeen: performance.now(),
      };
      peers.set(id, peer);
    } else {
      peer.handle = peerHandle;
      peer.lastSeen = performance.now();
    }
    if (info.state && typeof info.state === 'object') {
      peer.state = { ...peer.state, ...info.state };
      const st = peer.state;
      const sx = Number(st.x);
      const sz = Number(st.z);
      const groundY = Number.isFinite(Number(st.y))
        ? Number(st.y)
        : (Number.isFinite(sx) && Number.isFinite(sz) ? getTerrainY(sx, sz) : 0.4);
      if (Number.isFinite(sx) && Number.isFinite(sz)) {
        peer.target.set(sx, Math.max(0.2, groundY) + 1.45, sz);
      }
      if (st.painting) peer.pulse = Math.max(peer.pulse, 0.55);
      const toolLabel = st.tool ? String(st.tool) : 'orbit';
      const nextKey = peer.handle + '|' + toolLabel;
      if (nextKey !== peer.vis.labelKey) {
        peer.vis.group.remove(peer.vis.label.sprite);
        peer.vis.label.tex.dispose();
        peer.vis.label.mat.dispose();
        const fresh = makeNameplateSprite(T, peer.handle, toolLabel, peer.color);
        fresh.sprite.position.set(0, 1.35, 0);
        fresh.sprite.visible = !hideTags;
        peer.vis.group.add(fresh.sprite);
        peer.vis.label = fresh;
        peer.vis.labelKey = nextKey;
      }
    }
    updateBarUI();
    return peer;
  }

  function removePeer(id) {
    const peer = peers.get(id);
    if (!peer) return;
    disposePeer(peer);
    peers.delete(id);
    updateBarUI();
  }

  function spawnBrushRipple(x, y, z, radius, colorHex) {
    if (!Number.isFinite(x) || !Number.isFinite(z)) return;
    const col = new T.Color(colorHex || '#4ade80');
    const mat = new T.MeshBasicMaterial({
      color: col,
      transparent: true,
      opacity: 0.9,
      side: T.DoubleSide,
      depthWrite: false,
    });
    const mesh = new T.Mesh(rippleGeo, mat);
    const ground = Number.isFinite(y) ? y : getTerrainY(x, z);
    mesh.position.set(x, Math.max(0.06, ground + 0.12), z);
    const maxRadius = Math.max(0.8, Math.min(8.5, Number(radius) || 2.2));
    mesh.scale.setScalar(0.25);
    rippleGroup.add(mesh);
    ripples.push({ mesh, mat, age: 0, life: 0.95, maxRadius });
  }

  // --- Transport (WebSocket + BroadcastChannel) ---
  function sendRaw(msg) {
    const json = JSON.stringify(msg);
    if (ws && ws.readyState === WebSocket.OPEN) {
      try { ws.send(json); } catch {}
    }
    if (bc) {
      try { bc.postMessage({ ...msg, uid, handle, color: myColor }); } catch {}
    }
  }

  function sendEvent(kind, payload = {}) {
    sendRaw({
      t: 'event',
      kind,
      name: kind,
      ...payload,
      payload,
    });
  }

  function handleMessage(msg) {
    if (!msg || typeof msg !== 'object') return;
    const t = msg.t;
    if (t === 'pong') return;

    if (t === 'peers' && Array.isArray(msg.peers)) {
      for (const p of msg.peers) {
        const pid = p.uid || p.peerId || p.id;
        if (pid && pid !== uid) upsertPeer(pid, p);
      }
      return;
    }

    if (t === 'room_init' && msg.players && typeof msg.players === 'object') {
      for (const [pid, p] of Object.entries(msg.players)) {
        if (pid !== uid) upsertPeer(pid, p);
      }
      return;
    }

    if (t === 'peer_join' && msg.player) {
      const pid = msg.player.peerId || msg.player.uid || msg.player.id;
      if (pid && pid !== uid) upsertPeer(pid, msg.player);
      return;
    }

    if (t === 'leave' || t === 'bye' || t === 'peer_leave') {
      const pid = msg.uid || msg.peerId || msg.id;
      if (pid) removePeer(pid);
      return;
    }

    if (t === 'state') {
      const pid = msg.uid || msg.peerId || msg.from;
      if (!pid || pid === uid) return;
      upsertPeer(pid, {
        handle: msg.handle,
        color: msg.color,
        state: msg.state,
      });
      return;
    }

    if (t === 'event') {
      const pid = msg.uid || msg.peerId || msg.from;
      if (pid === uid) return;
      const kind = msg.kind || msg.name;
      const data = (msg.payload && typeof msg.payload === 'object') ? { ...msg, ...msg.payload } : msg;
      const peer = pid ? upsertPeer(pid, { handle: msg.handle, color: msg.color }) : null;

      if (kind === 'brush') {
        const bx = Number(data.x);
        const bz = Number(data.z);
        const by = Number(data.y);
        const rad = Number(data.radius) || 2.2;
        const col = peer ? peer.color : colorForId(pid || 'b');
        spawnBrushRipple(bx, by, bz, rad, col);
        if (peer && Number.isFinite(bx) && Number.isFinite(bz)) {
          peer.target.set(bx, Math.max(0.2, Number.isFinite(by) ? by : getTerrainY(bx, bz)) + 1.45, bz);
          peer.pulse = 1.0;
        }
        if (onRemoteBrush) onRemoteBrush(data);
      } else if (kind === 'sync_island') {
        const local = getState();
        if (Number.isFinite(Number(data.seed))) {
          pendingSyncOffer = {
            seed: Number(data.seed),
            biome: data.biome || local.biome,
            weather: data.weather || local.weather,
          };
          updateBarUI();
          if (pendingSyncOffer.seed !== local.seed || pendingSyncOffer.biome !== local.biome) {
            toast(`${peer ? peer.handle : 'A friend'} shared seed ${pendingSyncOffer.seed} — click Sync`);
          }
        }
      }
    }
  }

  function closeTransport() {
    if (reconnectTimer) { clearTimeout(reconnectTimer); reconnectTimer = null; }
    if (pingTimer) { clearInterval(pingTimer); pingTimer = null; }
    if (ws) {
      try { ws.onclose = ws.onerror = ws.onmessage = ws.onopen = null; ws.close(); } catch {}
      ws = null;
    }
    wsOpen = false;
    if (bc) {
      try { bc.postMessage({ t: 'leave', uid }); bc.close(); } catch {}
      bc = null;
    }
  }

  function connect() {
    closeTransport();
    if (typeof BroadcastChannel !== 'undefined') {
      try {
        bc = new BroadcastChannel(`clay-game:${GAME_SLUG}:${room}`);
        bc.onmessage = (ev) => handleMessage(ev.data);
      } catch {}
    }
    const url = `${wsBase}/ws/game/${GAME_SLUG}/${encodeURIComponent(room)}?mode=owner&uid=${encodeURIComponent(uid)}&handle=${encodeURIComponent(handle)}`;
    try {
      const sock = new WebSocket(url);
      ws = sock;
      sock.onopen = () => {
        if (ws !== sock) return;
        wsOpen = true;
        reconnectMs = 1000;
        updateBarUI();
        pingTimer = setInterval(() => {
          if (ws && ws.readyState === WebSocket.OPEN) {
            try { ws.send(JSON.stringify({ t: 'ping' })); } catch {}
          }
        }, 20000);
      };
      sock.onmessage = (ev) => {
        try { handleMessage(JSON.parse(ev.data)); } catch {}
      };
      sock.onerror = () => {};
      sock.onclose = () => {
        if (ws !== sock) return;
        wsOpen = false;
        if (pingTimer) { clearInterval(pingTimer); pingTimer = null; }
        updateBarUI();
        reconnectTimer = setTimeout(() => {
          reconnectMs = Math.min(15000, Math.round(reconnectMs * 1.6));
          connect();
        }, reconnectMs);
      };
    } catch {
      wsOpen = false;
      updateBarUI();
    }
  }

  function switchRoom(nextRoom) {
    const clean = sanitizeRoom(nextRoom);
    for (const id of [...peers.keys()]) removePeer(id);
    pendingSyncOffer = null;
    room = clean;
    try {
      const u = new URL(location.href);
      u.searchParams.set('room', room);
      history.replaceState(null, '', u.toString());
    } catch {}
    updateBarUI();
    connect();
  }

  window.addEventListener('beforeunload', () => {
    if (bc) { try { bc.postMessage({ t: 'leave', uid }); } catch {} }
  });

  connect();
  updateBarUI();

  return {
    notifyBrush(info) {
      const now = performance.now();
      if (now - lastBrushSent < 85) return;
      lastBrushSent = now;
      if (!info || !Number.isFinite(info.x) || !Number.isFinite(info.z)) return;
      const rx = Math.round(info.x * 100) / 100;
      const ry = Math.round((info.y || 0) * 100) / 100;
      const rz = Math.round(info.z * 100) / 100;
      sendEvent('brush', {
        x: rx,
        y: ry,
        z: rz,
        tool: info.tool || 'raise',
        radius: Math.round((info.radius || 2.2) * 10) / 10,
        biome: info.biome || 'plains',
        seed: info.seed,
      });
    },
    tick(nowMs, dt, cursorPos, isPainting) {
      // Broadcast local state at ~14 Hz
      if (nowMs - lastStateSent >= 70) {
        lastStateSent = nowMs;
        const local = getState();
        const cx = cursorPos && Number.isFinite(cursorPos.x) ? cursorPos.x : cameraState.target.x;
        const cz = cursorPos && Number.isFinite(cursorPos.z) ? cursorPos.z : cameraState.target.z;
        const cy = cursorPos && Number.isFinite(cursorPos.y) ? cursorPos.y : getTerrainY(cx, cz);
        sendRaw({
          t: 'state',
          state: {
            x: Math.round(cx * 100) / 100,
            y: Math.round(cy * 100) / 100,
            z: Math.round(cz * 100) / 100,
            tool: local.tool,
            painting: Boolean(isPainting),
            radius: Math.round(local.radius * 10) / 10,
            seed: local.seed,
            biome: local.biome,
            weather: local.weather,
          },
        });
      }

      // Expire stale peers (18s) & animate 3D orbs
      const k = 1 - Math.exp(-Math.min(0.05, Math.max(0.001, dt)) * 10);
      const tSec = nowMs * 0.001;
      for (const [id, peer] of [...peers.entries()]) {
        if (nowMs - peer.lastSeen > 18000) {
          removePeer(id);
          continue;
        }
        peer.cur.lerp(peer.target, k);
        const bob = Math.sin(tSec * 2.6 + peer.cur.x * 0.4) * 0.14;
        peer.vis.group.position.set(peer.cur.x, peer.cur.y + bob, peer.cur.z);
        peer.pulse = Math.max(0, peer.pulse - dt * 1.8);
        const s = 1 + peer.pulse * 0.35;
        peer.vis.orb.scale.setScalar(s);
        peer.vis.aura.scale.setScalar(1 + peer.pulse * 0.7 + Math.sin(tSec * 4) * 0.06);
        peer.vis.halo.rotation.z += dt * (1.8 + peer.pulse * 4.5);
        const groundY = getTerrainY(peer.cur.x, peer.cur.z);
        const heightAbove = Math.max(0.2, (peer.cur.y + bob) - groundY);
        peer.vis.pin.scale.set(1, heightAbove, 1);
        peer.vis.pin.position.y = -heightAbove * 0.5;
      }

      // Animate brush pulse ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.age += dt;
        const p = r.age / r.life;
        if (p >= 1) {
          rippleGroup.remove(r.mesh);
          r.mat.dispose();
          ripples.splice(i, 1);
          continue;
        }
        const ease = 1 - Math.pow(1 - p, 2.4);
        r.mesh.scale.setScalar(0.25 + ease * r.maxRadius);
        r.mat.opacity = (1 - p) * 0.85;
      }
    },
  };
}
