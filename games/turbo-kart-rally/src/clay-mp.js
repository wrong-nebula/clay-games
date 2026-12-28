import * as THREE from 'three';

const SLUG = 'turbo-kart-rally';
const EXP_ID = 'turbo_kart_rally';
const STALE_MS = 18000;
const SEND_MS = 70;
const PING_MS = 20000;
const PALETTE = [0xff4757, 0x1e90ff, 0x2ed573, 0xffa502, 0xa55eea, 0x00d2d3];
const DRIFT_COLORS = [0x000000, 0x35e6ff, 0xff9f1a, 0xe056fd];

function hashColor(id) {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return PALETTE[Math.abs(h) % PALETTE.length];
}

function getUid(params) {
  const u = params.get('uid')?.trim();
  if (u) return u.slice(0, 32);
  try {
    const saved = localStorage.getItem('clay.mp.uid');
    if (saved) return saved;
    const fresh = 'rk_' + Math.random().toString(36).slice(2, 10);
    localStorage.setItem('clay.mp.uid', fresh);
    return fresh;
  } catch {
    return 'rk_' + Math.random().toString(36).slice(2, 10);
  }
}

function randomRoom() {
  const cs = 'abcdefghjkmnpqrstuvwxyz23456789';
  let out = '';
  for (let i = 0; i < 6; i++) out += cs[Math.floor(Math.random() * cs.length)];
  return out;
}

function angleDiff(a, b) {
  let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}

function ordinal(n) {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

function makeNameTagTex(handle, lap, totalLaps, place, accentHex) {
  const c = document.createElement('canvas');
  c.width = 360;
  c.height = 88;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, c.width, c.height);
  const accent = '#' + new THREE.Color(accentHex).getHexString();

  ctx.fillStyle = 'rgba(12, 16, 30, 0.86)';
  ctx.beginPath();
  ctx.roundRect(10, 12, 340, 64, 32);
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3.5;
  ctx.stroke();

  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.roundRect(22, 22, 62, 44, 22);
  ctx.fill();
  ctx.font = '900 22px Nunito, Arial, sans-serif';
  ctx.fillStyle = '#0c101e';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(ordinal(place || 1), 53, 45);

  ctx.font = '900 22px Nunito, Arial, sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'left';
  ctx.fillText(handle.slice(0, 11), 96, 45);

  ctx.font = '800 18px ui-monospace, Menlo, monospace';
  ctx.fillStyle = '#ffd23f';
  ctx.textAlign = 'right';
  ctx.fillText(`L${lap || 1}/${totalLaps || 3}`, 332, 45);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createPeerKart(uid, handle, init) {
  const root = new THREE.Group();
  root.name = `clay-kart-${uid}`;
  const accent = hashColor(uid);

  const bodyMat = new THREE.MeshStandardMaterial({ color: accent, roughness: 0.28, metalness: 0.35 });
  const stripeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x161b26, roughness: 0.75 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x11131a, roughness: 0.88 });
  const rimMat = new THREE.MeshStandardMaterial({ color: 0xffd23f, roughness: 0.3, metalness: 0.65 });
  const visorMat = new THREE.MeshStandardMaterial({ color: 0x182538, roughness: 0.15, metalness: 0.85 });

  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const base = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.42, 2.35), bodyMat);
  base.position.set(0, 0.42, 0);
  bodyGroup.add(base);

  const nose = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.3, 0.65), bodyMat);
  nose.position.set(0, 0.36, 1.32);
  bodyGroup.add(nose);

  const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.04, 2.7), stripeMat);
  stripe.position.set(0, 0.64, 0.15);
  bodyGroup.add(stripe);

  const spoilerWing = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.1, 0.36), bodyMat);
  spoilerWing.position.set(0, 0.92, -1.06);
  bodyGroup.add(spoilerWing);
  for (const sx of [-0.46, 0.46]) {
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.36, 0.16), darkMat);
    strut.position.set(sx, 0.72, -1.02);
    bodyGroup.add(strut);
  }

  const driverTorso = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.52, 0.48), darkMat);
  driverTorso.position.set(0, 0.86, -0.15);
  bodyGroup.add(driverTorso);

  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.34, 14, 10), bodyMat);
  helmet.position.set(0, 1.32, -0.12);
  bodyGroup.add(helmet);

  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.16, 0.24), visorMat);
  visor.position.set(0, 1.34, 0.12);
  bodyGroup.add(visor);

  for (const sx of [-0.34, 0.34]) {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.45, 8), darkMat);
    pipe.rotation.x = Math.PI / 2 - 0.25;
    pipe.position.set(sx, 0.56, -1.25);
    bodyGroup.add(pipe);
  }

  const flameMat = new THREE.MeshBasicMaterial({
    color: 0xffae00,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const flames = [];
  for (const sx of [-0.34, 0.34]) {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.18, 1.15, 8), flameMat);
    cone.rotation.x = -Math.PI / 2;
    cone.position.set(sx, 0.56, -1.9);
    cone.visible = false;
    bodyGroup.add(cone);
    flames.push(cone);
  }

  const driftMat = new THREE.MeshBasicMaterial({
    color: 0x35e6ff,
    transparent: true,
    opacity: 0.75,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const driftGlows = [];
  for (const sx of [-0.88, 0.88]) {
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.34, 10, 8), driftMat);
    orb.position.set(sx, 0.32, -0.92);
    orb.visible = false;
    bodyGroup.add(orb);
    driftGlows.push(orb);
  }

  const wheelGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.28, 12);
  wheelGeo.rotateZ(Math.PI / 2);
  const spokeGeo = new THREE.BoxGeometry(0.3, 0.42, 0.1);
  const wheels = [];
  const frontPivots = [];
  const wheelLayout = [
    [-0.86, 0.34, 0.86, true],
    [0.86, 0.34, 0.86, true],
    [-0.88, 0.34, -0.84, false],
    [0.88, 0.34, -0.84, false],
  ];
  for (const [wx, wy, wz, isFront] of wheelLayout) {
    const pivot = new THREE.Group();
    pivot.position.set(wx, wy, wz);
    const wheel = new THREE.Mesh(wheelGeo, tireMat);
    const spoke = new THREE.Mesh(spokeGeo, rimMat);
    wheel.add(spoke);
    pivot.add(wheel);
    bodyGroup.add(pivot);
    wheels.push(wheel);
    if (isFront) frontPivots.push(pivot);
  }

  const labelKey = `${handle}:${init.lap || 1}:${init.place || 1}`;
  const spriteMat = new THREE.SpriteMaterial({
    map: makeNameTagTex(handle, init.lap, init.totalLaps, init.place, accent),
    transparent: true,
    depthTest: false,
  });
  const labelSprite = new THREE.Sprite(spriteMat);
  labelSprite.scale.set(3.2, 0.78, 1);
  labelSprite.position.set(0, 2.35, 0);
  root.add(labelSprite);

  root.position.set(init.x, init.y, init.z);
  root.rotation.y = init.h || 0;

  return {
    uid,
    handle,
    accent,
    target: { ...init },
    curX: init.x,
    curY: init.y,
    curZ: init.z,
    curH: init.h || 0,
    wheelSpin: 0,
    lastSeen: Date.now(),
    root,
    bodyGroup,
    wheels,
    frontPivots,
    flames,
    flameMat,
    driftGlows,
    driftMat,
    labelSprite,
    labelKey,
  };
}

export class ClayMpRally {
  constructor({ startRace }) {
    this.startRace = startRace;
    const params = new URLSearchParams(window.location.search);
    this.uid = getUid(params);
    this.handle = (params.get('handle')?.trim() || `Kart-${this.uid.slice(-4).toUpperCase()}`).slice(0, 20);
    this.room = (params.get('room')?.trim() || 'public').slice(0, 32);
    this.customWs = params.get('ws')?.trim() || null;

    this.peersGroup = new THREE.Group();
    this.peersGroup.name = 'clay-mp-karts';
    this.attachedScene = null;
    this.peers = new Map();

    this.ws = null;
    this.bc = null;
    this.wsConnected = false;
    this.reconnectTimer = null;
    this.reconnectDelay = 2000;
    this.lastSend = 0;
    this.lastPing = 0;
    this.lastHudSync = 0;
    this.warpIndex = 0;
    this.boardOpen = false;
    this.lastWorld = null;
    this.lastState = 'boot';

    this._mountUI();
    this._connect();

    this._onUnload = () => {
      this._sendBye();
      this._disconnect();
    };
    window.addEventListener('pagehide', this._onUnload);
    window.addEventListener('beforeunload', this._onUnload);
  }

  _mountUI() {
    if (document.getElementById('clay-mp-bar')) return;
    const style = document.createElement('style');
    style.textContent = `
      #clay-mp-bar {
        position: fixed;
        top: 10px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 80;
        display: flex;
        align-items: center;
        gap: 7px;
        padding: 5px 10px 5px 12px;
        border-radius: 999px;
        background: rgba(12, 18, 36, 0.82);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        border: 1.5px solid rgba(255, 210, 63, 0.35);
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.42);
        color: #f4f7ff;
        font: 700 12px/1 Nunito, "Helvetica Neue", Arial, sans-serif;
        pointer-events: auto;
        user-select: none;
        white-space: nowrap;
      }
      #clay-mp-bar .cmp-dot {
        width: 8px; height: 8px; border-radius: 50%;
        background: #ffb340; box-shadow: 0 0 8px rgba(255,179,64,0.8);
      }
      #clay-mp-bar .cmp-dot.live {
        background: #2ed573; box-shadow: 0 0 8px rgba(46,213,115,0.9);
      }
      #clay-mp-bar .cmp-room {
        padding: 3px 7px; border-radius: 999px;
        background: rgba(255, 71, 87, 0.22);
        border: 1px solid rgba(255, 71, 87, 0.5);
        color: #ff9ba3;
        font: 700 11px/1 ui-monospace, Menlo, monospace;
      }
      #clay-mp-bar button {
        appearance: none;
        border: 1px solid rgba(255, 255, 255, 0.2);
        background: rgba(255, 255, 255, 0.1);
        color: #fff;
        padding: 4px 9px;
        border-radius: 999px;
        font: 700 11px/1.1 Nunito, Arial, sans-serif;
        cursor: pointer;
      }
      #clay-mp-bar button:hover {
        background: rgba(255, 210, 63, 0.28);
        border-color: rgba(255, 210, 63, 0.65);
      }
      #clay-mp-bar button.cmp-join {
        background: rgba(53, 230, 255, 0.18);
        border-color: rgba(53, 230, 255, 0.48);
        color: #9bf3ff;
      }
      #clay-mp-standings {
        position: fixed;
        top: 48px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 79;
        min-width: 260px;
        padding: 8px 12px;
        border-radius: 14px;
        background: rgba(12, 18, 36, 0.86);
        backdrop-filter: blur(8px);
        border: 1.5px solid rgba(255, 210, 63, 0.35);
        color: #f4f7ff;
        font: 700 11.5px/1.45 Nunito, ui-monospace, sans-serif;
        pointer-events: auto;
        display: none;
      }
      #clay-mp-standings.open { display: block; }
      #clay-mp-standings .hdr {
        display: flex; justify-content: space-between;
        color: #ffd23f; font-size: 10.5px; letter-spacing: 0.08em;
        border-bottom: 1px solid rgba(255,255,255,0.12);
        padding-bottom: 4px; margin-bottom: 5px;
      }
      #clay-mp-standings .row {
        display: flex; justify-content: space-between; gap: 12px;
        padding: 2px 0;
      }
      #clay-mp-standings .row.me { color: #74f2ff; }
      #clay-mp-toast {
        position: fixed;
        top: 50px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 81;
        padding: 5px 12px;
        border-radius: 999px;
        background: rgba(12, 18, 36, 0.95);
        border: 1px solid rgba(255, 210, 63, 0.55);
        color: #fff6d6;
        font: 700 12px/1.2 Nunito, Arial, sans-serif;
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.2s ease;
      }
      #clay-mp-toast.show { opacity: 1; }
    `;
    document.head.appendChild(style);

    const bar = document.createElement('div');
    bar.id = 'clay-mp-bar';
    bar.setAttribute('data-clay-mp', SLUG);

    this.dotEl = document.createElement('span');
    this.dotEl.className = 'cmp-dot';
    this.countEl = document.createElement('span');
    this.countEl.textContent = '1 online';
    this.roomEl = document.createElement('span');
    this.roomEl.className = 'cmp-room';
    this.roomEl.textContent = `#${this.room}`;

    const btnStandings = document.createElement('button');
    btnStandings.type = 'button';
    btnStandings.textContent = 'Standings';
    btnStandings.addEventListener('click', () => {
      this.boardOpen = !this.boardOpen;
      this.standingsEl.classList.toggle('open', this.boardOpen);
      this._renderStandings();
    });

    const btnInvite = document.createElement('button');
    btnInvite.type = 'button';
    btnInvite.textContent = 'Invite';
    btnInvite.addEventListener('click', () => this._copyInvite());

    const btnPrivate = document.createElement('button');
    btnPrivate.type = 'button';
    btnPrivate.textContent = 'Private';
    btnPrivate.addEventListener('click', () => this._switchPrivate());

    const btnJoin = document.createElement('button');
    btnJoin.type = 'button';
    btnJoin.className = 'cmp-join';
    btnJoin.textContent = 'Join friend';
    btnJoin.addEventListener('click', () => this._joinFriend());

    bar.append(this.dotEl, this.countEl, this.roomEl, btnStandings, btnInvite, btnPrivate, btnJoin);

    this.standingsEl = document.createElement('div');
    this.standingsEl.id = 'clay-mp-standings';

    this.toastEl = document.createElement('div');
    this.toastEl.id = 'clay-mp-toast';

    for (const el of [bar, this.standingsEl]) {
      for (const ev of ['mousedown', 'mouseup', 'pointerdown', 'pointerup', 'click', 'wheel', 'keydown', 'keyup']) {
        el.addEventListener(ev, (e) => e.stopPropagation());
      }
    }
    document.body.append(bar, this.standingsEl, this.toastEl);
  }

  _toast(msg) {
    if (!this.toastEl) return;
    this.toastEl.textContent = msg;
    this.toastEl.classList.add('show');
    if (this._toastT) clearTimeout(this._toastT);
    this._toastT = setTimeout(() => this.toastEl.classList.remove('show'), 2200);
  }

  _copyInvite() {
    const url = `https://clay.now/?exp=${EXP_ID}&room=${encodeURIComponent(this.room)}`;
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(url).catch(() => {});
    this._toast(`Copied invite for #${this.room}`);
  }

  _switchPrivate() {
    this._sendBye();
    this._disconnect();
    this._clearPeers();
    this.room = randomRoom();
    this.roomEl.textContent = `#${this.room}`;
    try {
      const u = new URL(window.location.href);
      u.searchParams.set('room', this.room);
      window.history.replaceState(null, '', u.toString());
    } catch {}
    this._connect();
    this._copyInvite();
    this._toast(`Private rally #${this.room} — invite copied`);
  }

  _joinFriend() {
    const list = Array.from(this.peers.values());
    if (!list.length) {
      this._toast('No racers in room yet — click Invite!');
      return;
    }
    const peer = list[this.warpIndex % list.length];
    this.warpIndex++;
    const w = this.lastWorld;
    if (w && w.mode === 'race' && w.player) {
      const side = 3.2;
      const nx = peer.curX + Math.cos(peer.curH) * side;
      const nz = peer.curZ - Math.sin(peer.curH) * side;
      w.player.position.set(nx, peer.curY + 0.2, nz);
      w.player.heading = peer.curH;
      w.player.speed = Math.max(w.player.speed || 0, peer.target.spd || 18);
      this._toast(`Drafting next to ${peer.handle}!`);
    } else if (this.startRace) {
      this.startRace();
      this._toast(`Joining race with ${peer.handle}!`);
    }
  }

  detachFromScene() {
    if (this.attachedScene) {
      this.attachedScene.remove(this.peersGroup);
      this.attachedScene = null;
    }
  }

  _connect() {
    this._disconnect();
    try {
      this.bc = new BroadcastChannel(`clay-game:${SLUG}:${this.room}`);
      this.bc.onmessage = (ev) => this._handleMessage(ev.data);
    } catch { this.bc = null; }

    const wsUrl = this.customWs || `wss://clay.now/ws/game/${SLUG}/${encodeURIComponent(this.room)}?mode=owner&uid=${encodeURIComponent(this.uid)}&handle=${encodeURIComponent(this.handle)}`;
    try {
      const ws = new WebSocket(wsUrl);
      this.ws = ws;
      ws.onopen = () => {
        if (this.ws !== ws) return;
        this.wsConnected = true;
        this.reconnectDelay = 2000;
        this._syncUi();
        this._sendState(true);
      };
      ws.onmessage = (ev) => {
        try { this._handleMessage(JSON.parse(ev.data)); } catch {}
      };
      ws.onerror = () => {};
      ws.onclose = () => {
        if (this.ws !== ws) return;
        this.wsConnected = false;
        this.ws = null;
        this._syncUi();
        this.reconnectTimer = setTimeout(() => this._connect(), this.reconnectDelay);
        this.reconnectDelay = Math.min(20000, Math.round(this.reconnectDelay * 1.5));
      };
    } catch { this.wsConnected = false; }
    this._syncUi();
  }

  _disconnect() {
    if (this.reconnectTimer) { clearTimeout(this.reconnectTimer); this.reconnectTimer = null; }
    if (this.ws) { try { this.ws.close(); } catch {} this.ws = null; }
    if (this.bc) { try { this.bc.close(); } catch {} this.bc = null; }
    this.wsConnected = false;
  }

  _sendBye() {
    try { this.bc?.postMessage({ t: 'bye', uid: this.uid }); } catch {}
  }

  _handleMessage(msg) {
    if (!msg || typeof msg !== 'object') return;
    if (msg.t === 'state' && typeof msg.uid === 'string' && msg.uid !== this.uid && msg.state) {
      const h = typeof msg.handle === 'string' && msg.handle ? msg.handle : `Kart-${msg.uid.slice(-4).toUpperCase()}`;
      this._upsertPeer(msg.uid, h, msg.state);
    } else if (msg.t === 'peers' && Array.isArray(msg.peers)) {
      for (const p of msg.peers) {
        if (!p || typeof p.uid !== 'string' || p.uid === this.uid || !p.state) continue;
        const h = typeof p.handle === 'string' && p.handle ? p.handle : `Kart-${p.uid.slice(-4).toUpperCase()}`;
        this._upsertPeer(p.uid, h, p.state);
      }
    } else if ((msg.t === 'leave' || msg.t === 'bye') && typeof msg.uid === 'string') {
      this._removePeer(msg.uid);
    }
  }

  _upsertPeer(uid, handle, raw) {
    const x = Number(raw.x), y = Number(raw.y), z = Number(raw.z);
    if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) return;
    const st = {
      x, y, z,
      h: Number.isFinite(Number(raw.h)) ? Number(raw.h) : 0,
      spd: Number.isFinite(Number(raw.spd)) ? Number(raw.spd) : 0,
      steer: Number.isFinite(Number(raw.steer)) ? Number(raw.steer) : 0,
      drift: Math.max(0, Math.min(3, Number(raw.drift) || 0)),
      driftDir: Number(raw.driftDir) || 0,
      boost: !!raw.boost,
      lap: Number(raw.lap) || 1,
      totalLaps: Number(raw.totalLaps) || 3,
      prog: Number.isFinite(Number(raw.prog)) ? Number(raw.prog) : 0,
      place: Number(raw.place) || 1,
    };

    const existing = this.peers.get(uid);
    if (!existing) {
      const rec = createPeerKart(uid, handle, st);
      this.peers.set(uid, rec);
      this.peersGroup.add(rec.root);
      if (this.peers.size > 0 && !this.boardOpen && this.lastWorld?.mode === 'race') {
        this.boardOpen = true;
        this.standingsEl.classList.add('open');
      }
      this._syncUi();
      return;
    }

    existing.lastSeen = Date.now();
    existing.target = st;
    existing.handle = handle;
    const nextKey = `${handle}:${st.lap}:${st.place}`;
    if (existing.labelKey !== nextKey) {
      existing.labelKey = nextKey;
      existing.labelSprite.material.map?.dispose();
      existing.labelSprite.material.map = makeNameTagTex(handle, st.lap, st.totalLaps, st.place, existing.accent);
      existing.labelSprite.material.needsUpdate = true;
    }
  }

  _removePeer(uid) {
    const rec = this.peers.get(uid);
    if (!rec) return;
    this.peersGroup.remove(rec.root);
    rec.labelSprite.material.map?.dispose();
    rec.labelSprite.material.dispose();
    this.peers.delete(uid);
    this._syncUi();
  }

  _clearPeers() {
    for (const id of Array.from(this.peers.keys())) this._removePeer(id);
  }

  _readLocalState() {
    const w = this.lastWorld;
    const k = w?.player || w?.karts?.[0] || null;
    if (!k || !k.position) {
      return { x: 0, y: 0, z: 0, h: 0, spd: 0, steer: 0, drift: 0, driftDir: 0, boost: false, lap: 1, totalLaps: 3, prog: 0, place: 1 };
    }
    return {
      x: +k.position.x.toFixed(2),
      y: +k.position.y.toFixed(2),
      z: +k.position.z.toFixed(2),
      h: +(k.heading || 0).toFixed(3),
      spd: +(k.speed || 0).toFixed(1),
      steer: +(k.input?.steer || 0).toFixed(2),
      drift: k.drifting ? Math.max(1, k.driftLevel || 1) : 0,
      driftDir: k.drifting ? (k.driftDir || 0) : 0,
      boost: !!k.boosting || (k.boostTimer || 0) > 0,
      lap: k.lap || 1,
      totalLaps: w?.laps || 3,
      prog: +(k.raceProgress || 0).toFixed(4),
      place: k.place || 1,
    };
  }

  _sendState(force = false) {
    const now = performance.now();
    if (!force && now - this.lastSend < SEND_MS) return;
    this.lastSend = now;
    const state = this._readLocalState();
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      try { this.ws.send(JSON.stringify({ t: 'state', state })); } catch {}
    }
    if (this.bc) {
      try { this.bc.postMessage({ t: 'state', uid: this.uid, handle: this.handle, state }); } catch {}
    }
  }

  _renderStandings() {
    if (!this.boardOpen || !this.standingsEl) return;
    const me = this._readLocalState();
    const rows = [
      { name: this.handle, lap: me.lap, totalLaps: me.totalLaps, prog: me.prog, boost: me.boost, me: true },
    ];
    for (const rec of this.peers.values()) {
      rows.push({
        name: rec.handle,
        lap: rec.target.lap,
        totalLaps: rec.target.totalLaps,
        prog: rec.target.prog,
        boost: rec.target.boost,
        me: false,
      });
    }
    rows.sort((a, b) => b.prog - a.prog);
    this.standingsEl.innerHTML =
      `<div class="hdr"><span>ROOM #${this.room.toUpperCase()} STANDINGS</span><span>${rows.length} RACER${rows.length > 1 ? 'S' : ''}</span></div>` +
      rows.slice(0, 6).map((r, i) =>
        `<div class="row${r.me ? ' me' : ''}"><span>${ordinal(i + 1)} ${r.name.slice(0, 12)}${r.boost ? ' ⚡' : ''}</span><span>LAP ${r.lap}/${r.totalLaps}</span></div>`
      ).join('');
  }

  _syncUi() {
    const online = 1 + this.peers.size;
    if (this.countEl) this.countEl.textContent = `${online} online`;
    if (this.dotEl) this.dotEl.classList.toggle('live', this.wsConnected || this.peers.size > 0);
    if (this.roomEl) this.roomEl.textContent = `#${this.room}`;
    this._renderStandings();
  }

  update(dt, world, gameState) {
    this.lastWorld = world;
    this.lastState = gameState;

    if (world && world.scene && this.attachedScene !== world.scene) {
      this.detachFromScene();
      world.scene.add(this.peersGroup);
      this.attachedScene = world.scene;
    }

    const now = Date.now();
    const pnow = performance.now();
    this._sendState(false);

    if (pnow - this.lastPing >= PING_MS) {
      this.lastPing = pnow;
      if (this.ws && this.ws.readyState === WebSocket.OPEN) {
        try { this.ws.send(JSON.stringify({ t: 'ping' })); } catch {}
      }
    }

    const alpha = Math.min(1, Math.max(0.06, dt * 12));
    for (const [id, rec] of this.peers) {
      if (now - rec.lastSeen > STALE_MS) {
        this._removePeer(id);
        continue;
      }
      const distSq = (rec.target.x - rec.curX) ** 2 + (rec.target.z - rec.curZ) ** 2;
      if (distSq > 2500) {
        rec.curX = rec.target.x;
        rec.curY = rec.target.y;
        rec.curZ = rec.target.z;
        rec.curH = rec.target.h;
      } else {
        rec.curX += (rec.target.x - rec.curX) * alpha;
        rec.curY += (rec.target.y - rec.curY) * alpha;
        rec.curZ += (rec.target.z - rec.curZ) * alpha;
        rec.curH += angleDiff(rec.curH, rec.target.h) * alpha;
      }

      rec.root.position.set(rec.curX, rec.curY, rec.curZ);
      rec.root.rotation.y = rec.curH;

      const wantDriftYaw = rec.target.drift > 0 ? rec.target.driftDir * 0.34 : 0;
      rec.bodyGroup.rotation.y += (wantDriftYaw - rec.bodyGroup.rotation.y) * alpha;

      rec.wheelSpin += (rec.target.spd * dt) / 0.34;
      for (const w of rec.wheels) w.rotation.x = rec.wheelSpin;
      for (const p of rec.frontPivots) p.rotation.y = -rec.target.steer * 0.42;

      const boostPulse = 0.85 + Math.sin(pnow * 0.03) * 0.25;
      for (const f of rec.flames) {
        f.visible = rec.target.boost;
        if (rec.target.boost) f.scale.set(1, boostPulse, 1);
      }

      const driftTier = rec.target.drift;
      if (driftTier > 0) {
        rec.driftMat.color.setHex(DRIFT_COLORS[driftTier] || 0x35e6ff);
        const dp = 0.8 + Math.sin(pnow * 0.025) * 0.3;
        for (const g of rec.driftGlows) {
          g.visible = true;
          g.scale.setScalar(dp * (0.7 + driftTier * 0.25));
        }
      } else {
        for (const g of rec.driftGlows) g.visible = false;
      }
    }

    if (pnow - this.lastHudSync > 350) {
      this.lastHudSync = pnow;
      this._syncUi();
    }
  }
}
