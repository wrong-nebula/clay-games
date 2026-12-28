import * as THREE from 'three';

const SLUG = 'moon-rover';
const EXP_ID = 'moon_rover';
const STALE_MS = 18000;
const SEND_MS = 75;
const PING_MS = 20000;
const PALETTE = [0xf0b65c, 0x52d1ff, 0x7be08a, 0xff7b6b, 0xc996ff, 0xffe066];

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
    const fresh = 'mu_' + Math.random().toString(36).slice(2, 10);
    localStorage.setItem('clay.mp.uid', fresh);
    return fresh;
  } catch {
    return 'mu_' + Math.random().toString(36).slice(2, 10);
  }
}

function randomRoom() {
  const cs = 'abcdefghjkmnpqrstuvwxyz23456789';
  let out = '';
  for (let i = 0; i < 6; i++) out += cs[Math.floor(Math.random() * cs.length)];
  return out;
}

function makeNameTagTex(handle, odo, samples, accentHex) {
  const c = document.createElement('canvas');
  c.width = 360;
  c.height = 88;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, c.width, c.height);
  const accent = '#' + new THREE.Color(accentHex).getHexString();

  ctx.fillStyle = 'rgba(6, 8, 14, 0.86)';
  ctx.beginPath();
  ctx.roundRect(10, 12, 340, 64, 14);
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.font = '700 22px ui-monospace, Menlo, Consolas, monospace';
  ctx.fillStyle = '#f3efe6';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText(handle.slice(0, 11), 24, 44);

  ctx.font = '700 17px ui-monospace, Menlo, Consolas, monospace';
  ctx.fillStyle = accent;
  ctx.textAlign = 'right';
  ctx.fillText(`${Math.round(odo || 0)}m · ${samples || 0} SMP`, 334, 44);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createPeerRover(uid, handle, init) {
  const root = new THREE.Group();
  root.name = `clay-rover-${uid}`;
  const accent = hashColor(uid);

  const foilMat = new THREE.MeshStandardMaterial({ color: 0xd9a84e, roughness: 0.32, metalness: 0.78 });
  const accentMat = new THREE.MeshStandardMaterial({ color: accent, roughness: 0.4, metalness: 0.4 });
  const frameMat = new THREE.MeshStandardMaterial({ color: 0xd5dce4, roughness: 0.5, metalness: 0.5 });
  const solarMat = new THREE.MeshStandardMaterial({ color: 0x162c5e, roughness: 0.25, metalness: 0.6 });
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x2b303a, roughness: 0.85, metalness: 0.35 });
  const rimMat = new THREE.MeshStandardMaterial({ color: 0xbec7d4, roughness: 0.4, metalness: 0.65 });
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xfff5d6 });

  const hull = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.56, 2.05), foilMat);
  hull.position.set(0, 0.25, 0);
  root.add(hull);

  const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.12, 1.4), accentMat);
  stripe.position.set(0, 0.36, -0.05);
  root.add(stripe);

  for (const sx of [-0.95, 0.95]) {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.04, 1.45), solarMat);
    wing.position.set(sx, 0.54, -0.1);
    wing.rotation.z = sx > 0 ? -0.14 : 0.14;
    root.add(wing);
  }

  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.88, 8), frameMat);
  mast.position.set(0.28, 0.92, 0.55);
  root.add(mast);

  const camHead = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.16, 0.2), frameMat);
  camHead.position.set(0.28, 1.38, 0.58);
  root.add(camHead);

  const dishPost = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.5, 6), frameMat);
  dishPost.position.set(-0.34, 0.74, -0.6);
  root.add(dishPost);
  const dish = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.14, 12, 1, true), frameMat);
  dish.position.set(-0.34, 1.04, -0.6);
  dish.rotation.x = Math.PI * 0.75;
  root.add(dish);

  const lamps = [];
  for (const sx of [-0.38, 0.38]) {
    const l = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, 0.06), lampMat);
    l.position.set(sx, 0.38, 1.04);
    root.add(l);
    lamps.push(l);
  }

  const beaconMat = new THREE.MeshBasicMaterial({ color: accent });
  const beaconOrb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), beaconMat);
  beaconOrb.position.set(0.28, 1.62, 0.58);
  root.add(beaconOrb);

  const pillarMat = new THREE.MeshBasicMaterial({
    color: accent,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
  const beaconPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.26, 26, 8, 1, true), pillarMat);
  beaconPillar.position.set(0.28, 14.5, 0.58);
  root.add(beaconPillar);

  const wheelGeo = new THREE.CylinderGeometry(0.335, 0.335, 0.28, 12);
  wheelGeo.rotateZ(Math.PI / 2);
  const hubGeo = new THREE.BoxGeometry(0.3, 0.42, 0.08);
  const wheels = [];
  for (const wz of [1.24, 0, -1.2]) {
    for (const wx of [-0.82, 0.82]) {
      const wheel = new THREE.Mesh(wheelGeo, wheelMat);
      wheel.position.set(wx, -0.34, wz);
      wheel.add(new THREE.Mesh(hubGeo, rimMat));
      root.add(wheel);
      wheels.push(wheel);
    }
  }

  const labelKey = `${handle}:${Math.round((init.odo || 0) / 10)}:${init.samples || 0}`;
  const spriteMat = new THREE.SpriteMaterial({
    map: makeNameTagTex(handle, init.odo, init.samples, accent),
    transparent: true,
    depthTest: false,
  });
  const labelSprite = new THREE.Sprite(spriteMat);
  labelSprite.scale.set(3.4, 0.84, 1);
  labelSprite.position.set(0, 2.5, 0);
  root.add(labelSprite);

  root.position.set(init.x, init.y, init.z);
  const q = new THREE.Quaternion(init.qx || 0, init.qy || 0, init.qz || 0, init.qw ?? 1);
  if (q.lengthSq() > 0.001) q.normalize();
  root.quaternion.copy(q);

  return {
    uid,
    handle,
    accent,
    target: { ...init },
    curPos: new THREE.Vector3(init.x, init.y, init.z),
    curQuat: q.clone(),
    targetQuat: q.clone(),
    wheelSpin: 0,
    lastSeen: Date.now(),
    root,
    wheels,
    lamps,
    beaconOrb,
    beaconPillar,
    labelSprite,
    labelKey,
  };
}

export class ClayMpRover {
  constructor(app, { startFreeRoam }) {
    this.app = app;
    this.startFreeRoam = startFreeRoam;
    const params = new URLSearchParams(window.location.search);
    this.uid = getUid(params);
    this.handle = (params.get('handle')?.trim() || `MU-${this.uid.slice(-4).toUpperCase()}`).slice(0, 20);
    this.room = (params.get('room')?.trim() || 'public').slice(0, 32);
    this.customWs = params.get('ws')?.trim() || null;

    this.peersGroup = new THREE.Group();
    this.peersGroup.name = 'clay-mp-rovers';
    this.app.engine.scene.add(this.peersGroup);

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
    this._tmpTargetPos = new THREE.Vector3();
    this._tmpFwd = new THREE.Vector3();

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
      .z-compass { margin-top: 34px; }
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
        background: rgba(6, 9, 16, 0.82);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        border: 1px solid rgba(240, 182, 92, 0.34);
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.5);
        color: #ebe6dc;
        font: 600 11.5px/1 ui-monospace, Menlo, Consolas, monospace;
        pointer-events: auto;
        user-select: none;
        white-space: nowrap;
      }
      #clay-mp-bar .cmp-dot {
        width: 8px; height: 8px; border-radius: 50%;
        background: #f0b65c; box-shadow: 0 0 8px rgba(240,182,92,0.85);
      }
      #clay-mp-bar .cmp-dot.live {
        background: #7be08a; box-shadow: 0 0 8px rgba(123,224,138,0.9);
      }
      #clay-mp-bar .cmp-room {
        padding: 3px 7px; border-radius: 999px;
        background: rgba(240, 182, 92, 0.14);
        border: 1px solid rgba(240, 182, 92, 0.38);
        color: #f6cf8a;
        font-size: 10.5px;
      }
      #clay-mp-bar button {
        appearance: none;
        border: 1px solid rgba(235, 230, 220, 0.22);
        background: rgba(235, 230, 220, 0.08);
        color: #f3efe6;
        padding: 4px 8px;
        border-radius: 999px;
        font: 600 10.5px/1.1 ui-monospace, Menlo, monospace;
        cursor: pointer;
      }
      #clay-mp-bar button:hover {
        background: rgba(240, 182, 92, 0.24);
        border-color: rgba(240, 182, 92, 0.58);
      }
      #clay-mp-bar button.cmp-join {
        background: rgba(82, 209, 255, 0.16);
        border-color: rgba(82, 209, 255, 0.45);
        color: #a8e8ff;
      }
      #clay-mp-survey {
        position: fixed;
        top: 48px;
        right: 16px;
        z-index: 79;
        min-width: 264px;
        padding: 8px 11px;
        border-radius: 10px;
        background: rgba(6, 9, 16, 0.86);
        backdrop-filter: blur(8px);
        border: 1px solid rgba(240, 182, 92, 0.3);
        color: #ebe6dc;
        font: 600 11px/1.45 ui-monospace, Menlo, monospace;
        pointer-events: auto;
        display: none;
      }
      #clay-mp-survey.open { display: block; }
      #clay-mp-survey .hdr {
        display: flex; justify-content: space-between;
        color: #f0b65c; font-size: 10px; letter-spacing: 0.1em;
        border-bottom: 1px solid rgba(255,255,255,0.12);
        padding-bottom: 4px; margin-bottom: 5px;
      }
      #clay-mp-survey .row {
        display: flex; justify-content: space-between; gap: 10px;
        padding: 2px 0;
      }
      #clay-mp-survey .row.me { color: #8fe3ff; }
      #clay-mp-toast {
        position: fixed;
        top: 50px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 81;
        padding: 5px 12px;
        border-radius: 999px;
        background: rgba(8, 12, 20, 0.95);
        border: 1px solid rgba(82, 209, 255, 0.5);
        color: #dff6ff;
        font: 600 11.5px/1.2 ui-monospace, Menlo, monospace;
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

    const btnSurvey = document.createElement('button');
    btnSurvey.type = 'button';
    btnSurvey.textContent = 'Survey';
    btnSurvey.addEventListener('click', () => {
      this.boardOpen = !this.boardOpen;
      this.boardEl.classList.toggle('open', this.boardOpen);
      this._renderBoard();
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

    bar.append(this.dotEl, this.countEl, this.roomEl, btnSurvey, btnInvite, btnPrivate, btnJoin);

    this.boardEl = document.createElement('div');
    this.boardEl.id = 'clay-mp-survey';

    this.toastEl = document.createElement('div');
    this.toastEl.id = 'clay-mp-toast';

    for (const el of [bar, this.boardEl]) {
      for (const ev of ['mousedown', 'mouseup', 'pointerdown', 'pointerup', 'click', 'wheel', 'keydown', 'keyup']) {
        el.addEventListener(ev, (e) => e.stopPropagation());
      }
    }
    document.body.append(bar, this.boardEl, this.toastEl);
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
    this._toast(`Copied telemetry link for #${this.room}`);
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
    this._toast(`Private channel #${this.room} — invite copied`);
  }

  _joinFriend() {
    const list = Array.from(this.peers.values());
    if (!list.length) {
      this._toast('No rovers on channel — click Invite!');
      return;
    }
    const peer = list[this.warpIndex % list.length];
    this.warpIndex++;

    if (this.app.state !== 2 && this.startFreeRoam) {
      this.startFreeRoam();
    }
    if (this.app.rover) {
      this._tmpFwd.set(0, 0, 1).applyQuaternion(peer.curQuat);
      const yaw = Math.atan2(this._tmpFwd.x, this._tmpFwd.z);
      const nx = peer.curPos.x + Math.cos(yaw) * 4.5;
      const nz = peer.curPos.z - Math.sin(yaw) * 4.5;
      this.app.rover.placeAt(nx, nz, yaw);
      this._toast(`Relayed to ${peer.handle} (${Math.round(peer.target.odo || 0)}m)`);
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
      const h = typeof msg.handle === 'string' && msg.handle ? msg.handle : `MU-${msg.uid.slice(-4).toUpperCase()}`;
      this._upsertPeer(msg.uid, h, msg.state);
    } else if (msg.t === 'peers' && Array.isArray(msg.peers)) {
      for (const p of msg.peers) {
        if (!p || typeof p.uid !== 'string' || p.uid === this.uid || !p.state) continue;
        const h = typeof p.handle === 'string' && p.handle ? p.handle : `MU-${p.uid.slice(-4).toUpperCase()}`;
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
      qx: Number.isFinite(Number(raw.qx)) ? Number(raw.qx) : 0,
      qy: Number.isFinite(Number(raw.qy)) ? Number(raw.qy) : 0,
      qz: Number.isFinite(Number(raw.qz)) ? Number(raw.qz) : 0,
      qw: Number.isFinite(Number(raw.qw)) ? Number(raw.qw) : 1,
      spd: Number.isFinite(Number(raw.spd)) ? Number(raw.spd) : 0,
      odo: Number.isFinite(Number(raw.odo)) ? Number(raw.odo) : 0,
      samples: Number(raw.samples) || 0,
      relays: Number(raw.relays) || 0,
      found: Number(raw.found) || 0,
      lamps: !!raw.lamps,
    };

    const existing = this.peers.get(uid);
    if (!existing) {
      const rec = createPeerRover(uid, handle, st);
      this.peers.set(uid, rec);
      this.peersGroup.add(rec.root);
      if (this.peers.size > 0 && !this.boardOpen && this.app.state === 2) {
        this.boardOpen = true;
        this.boardEl.classList.add('open');
      }
      this._syncUi();
      return;
    }

    existing.lastSeen = Date.now();
    existing.target = st;
    existing.handle = handle;
    existing.targetQuat.set(st.qx, st.qy, st.qz, st.qw);
    if (existing.targetQuat.lengthSq() > 0.001) existing.targetQuat.normalize();

    const nextKey = `${handle}:${Math.round(st.odo / 10)}:${st.samples}`;
    if (existing.labelKey !== nextKey) {
      existing.labelKey = nextKey;
      existing.labelSprite.material.map?.dispose();
      existing.labelSprite.material.map = makeNameTagTex(handle, st.odo, st.samples, existing.accent);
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
    const r = this.app.rover;
    const g = this.app.game;
    const found = g?.anoms ? g.anoms.reduce((n, a) => n + (a.found ? 1 : 0), 0) : 0;
    return {
      x: +(r?.pos?.x || 0).toFixed(2),
      y: +(r?.pos?.y || 0).toFixed(2),
      z: +(r?.pos?.z || 0).toFixed(2),
      qx: +(r?.quat?.x || 0).toFixed(4),
      qy: +(r?.quat?.y || 0).toFixed(4),
      qz: +(r?.quat?.z || 0).toFixed(4),
      qw: +(r?.quat?.w ?? 1).toFixed(4),
      spd: +(r?.speed || 0).toFixed(2),
      odo: +(r?.odo || 0).toFixed(1),
      samples: g?.bay?.length || 0,
      relays: g?.relaysPlaced || 0,
      found,
      lamps: !!r?.headlights,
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

  _renderBoard() {
    if (!this.boardOpen || !this.boardEl) return;
    const me = this._readLocalState();
    const myPos = this.app.rover?.pos;
    const rows = [
      {
        name: this.handle,
        odo: me.odo,
        samples: me.samples,
        relays: me.relays,
        score: me.samples * 100 + me.relays * 50 + Math.round(me.odo),
        dist: 0,
        me: true,
      },
    ];
    for (const rec of this.peers.values()) {
      const d = myPos ? Math.hypot(rec.curPos.x - myPos.x, rec.curPos.z - myPos.z) : 0;
      rows.push({
        name: rec.handle,
        odo: rec.target.odo,
        samples: rec.target.samples,
        relays: rec.target.relays,
        score: rec.target.samples * 100 + rec.target.relays * 50 + Math.round(rec.target.odo),
        dist: d,
        me: false,
      });
    }
    rows.sort((a, b) => b.score - a.score);
    this.boardEl.innerHTML =
      `<div class="hdr"><span>SURVEY #${this.room.toUpperCase()}</span><span>DIST · SMP</span></div>` +
      rows.slice(0, 6).map((r, i) =>
        `<div class="row${r.me ? ' me' : ''}"><span>${i + 1}. ${r.name.slice(0, 10)}${!r.me ? ` (${Math.round(r.dist)}m)` : ''}</span><span>${Math.round(r.odo)}m · ${r.samples}</span></div>`
      ).join('');
  }

  _syncUi() {
    const online = 1 + this.peers.size;
    if (this.countEl) this.countEl.textContent = `${online} online`;
    if (this.dotEl) this.dotEl.classList.toggle('live', this.wsConnected || this.peers.size > 0);
    if (this.roomEl) this.roomEl.textContent = `#${this.room}`;
    this._renderBoard();
  }

  update(dt) {
    const now = Date.now();
    const pnow = performance.now();
    this._sendState(false);

    if (pnow - this.lastPing >= PING_MS) {
      this.lastPing = pnow;
      if (this.ws && this.ws.readyState === WebSocket.OPEN) {
        try { this.ws.send(JSON.stringify({ t: 'ping' })); } catch {}
      }
    }

    const alpha = Math.min(1, Math.max(0.06, dt * 10));
    const pulse = 0.5 + 0.5 * Math.sin(pnow * 0.006);

    for (const [id, rec] of this.peers) {
      if (now - rec.lastSeen > STALE_MS) {
        this._removePeer(id);
        continue;
      }
      this._tmpTargetPos.set(rec.target.x, rec.target.y, rec.target.z);
      if (rec.curPos.distanceToSquared(this._tmpTargetPos) > 2500) {
        rec.curPos.copy(this._tmpTargetPos);
        rec.curQuat.copy(rec.targetQuat);
      } else {
        rec.curPos.lerp(this._tmpTargetPos, alpha);
        rec.curQuat.slerp(rec.targetQuat, alpha);
      }

      rec.root.position.copy(rec.curPos);
      rec.root.quaternion.copy(rec.curQuat);

      rec.wheelSpin += (rec.target.spd * dt) / 0.335;
      for (const w of rec.wheels) w.rotation.x = rec.wheelSpin;
      for (const l of rec.lamps) l.visible = rec.target.lamps;

      rec.beaconOrb.scale.setScalar(0.8 + pulse * 0.45);
      rec.beaconPillar.material.opacity = 0.14 + pulse * 0.14;
    }

    if (pnow - this.lastHudSync > 350) {
      this.lastHudSync = pnow;
      this._syncUi();
    }
  }
}
