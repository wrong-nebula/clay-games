// js/clayMp.js: Optional real-time Clay multiplayer for Skybreak Protocol
// Relay: wss://clay.now/ws/game/skybreak-protocol/<room> + BroadcastChannel fallback.
// Syncs aircraft position, quaternion, speed, score, and gun fire tracer events.

import * as THREE from 'three';
import { buildPlaneMesh } from './plane.js';

const GAME_SLUG = 'skybreak-protocol';
const EXP_ID = 'skybreak_protocol';
const STATE_INTERVAL_MS = 55; // ~18 Hz
const FIRE_EVENT_MIN_MS = 110;
const STALE_MS = 18000;
const PING_MS = 20000;

const PALETTE = [
  '#38bdf8', '#f472b6', '#4ade80', '#facc15',
  '#c084fc', '#fb923c', '#2dd4bf', '#f87171',
];

function sanitizeRoom(raw) {
  if (!raw) return 'public';
  const s = String(raw).trim();
  return /^[a-zA-Z0-9_-]{2,48}$/.test(s) ? s : 'public';
}

function randomRoomCode() {
  const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
  let out = 'sky-';
  for (let i = 0; i < 5; i++) out += chars[(Math.random() * chars.length) | 0];
  return out;
}

function randomPeerId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return 'p_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

function pickHandle(params) {
  const q = params.get('handle');
  if (q && q.trim()) {
    const clean = q.trim().replace(/^@+/, '').slice(0, 24);
    try { localStorage.setItem('clay.mp.handle', clean); } catch {}
    return clean;
  }
  try {
    const saved = localStorage.getItem('clay.mp.handle');
    if (saved && saved.trim()) return saved.trim().replace(/^@+/, '').slice(0, 24);
  } catch {}
  const gen = 'pilot_' + (100 + ((Math.random() * 900) | 0));
  try { localStorage.setItem('clay.mp.handle', gen); } catch {}
  return gen;
}

function resolveWsBase(params) {
  const override = params.get('ws');
  if (override && /^wss?:\/\//i.test(override.trim())) {
    return override.trim().replace(/\/+$/, '');
  }
  if (typeof location !== 'undefined' &&
      (location.hostname === 'clay.now' || location.hostname.endsWith('.clay.now'))) {
    return 'wss://' + location.host;
  }
  return 'wss://clay.now';
}

function colorForId(id, provided) {
  if (provided && /^#[0-9a-fA-F]{6}$/.test(provided)) return provided;
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0;
  return PALETTE[Math.abs(h) % PALETTE.length];
}

function hexToInt(hex) {
  return parseInt(hex.replace('#', ''), 16) || 0x38bdf8;
}

function darkenHex(intCol, factor = 0.55) {
  const c = new THREE.Color(intCol);
  c.multiplyScalar(factor);
  return c.getHex();
}

function makeCallsignSprite(handle, colorHex, score = 0) {
  const canvas = document.createElement('canvas');
  canvas.width = 320;
  canvas.height = 72;
  const ctx = canvas.getContext('2d');
  const tex = new THREE.CanvasTexture(canvas);
  tex.minFilter = THREE.LinearFilter;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(46, 10.4, 1);
  sprite.position.set(0, 18, 0);
  sprite.renderOrder = 20;

  const draw = (label, sc) => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const text = sc > 0 ? `@${label} · ${sc}` : `@${label}`;
    ctx.font = '700 22px -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif';
    const w = Math.min(canvas.width - 16, Math.max(100, ctx.measureText(text).width + 30));
    const x = (canvas.width - w) / 2;
    const y = 12;
    const h = 44;
    const r = 22;
    ctx.fillStyle = 'rgba(8, 16, 24, 0.78)';
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = colorHex;
    ctx.stroke();

    ctx.fillStyle = '#f0f8ff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, canvas.width / 2, y + h / 2 + 1, w - 18);
    tex.needsUpdate = true;
  };

  draw(handle, score);
  return { sprite, tex, mat, draw, lastScore: score, lastHandle: handle };
}

function round1(n) { return Math.round(n * 10) / 10; }
function round3(n) { return Math.round(n * 1000) / 1000; }

export class ClayMP {
  constructor(opts) {
    this.scene = opts.scene;
    this.getPlane = opts.getPlane;
    this.getMode = opts.getMode;
    this.getScore = opts.getScore;
    this.onJoinFriend = opts.onJoinFriend;

    const params = new URLSearchParams(typeof location !== 'undefined' ? location.search : '');
    this.room = sanitizeRoom(params.get('room'));
    this.wsBase = resolveWsBase(params);
    this.handle = pickHandle(params);
    this.hideTags = params.get('notags') === '1';
    this.hideHud = params.get('hud') === '0';
    this.peerId = randomPeerId();
    this.myColor = colorForId(this.peerId);

    this.ws = null;
    this.bc = null;
    this.connected = false;
    this.reconnectMs = 1000;
    this.reconnectTimer = null;
    this.pingTimer = null;
    this.lastSendAt = 0;
    this.lastFireAt = 0;
    this.lastHudSync = 0;
    this.lastBarMode = '';
    this.toastTimer = null;

    this.peers = new Map(); // peerId -> peer record
    this.tracers = [];      // active 3D tracer meshes
    this._tracerGeo = new THREE.BoxGeometry(0.9, 0.9, 26);

    if (!this.hideHud && typeof document !== 'undefined') {
      this._mountBar();
    }
    this._connect();
  }

  _mountBar() {
    const style = document.createElement('style');
    style.textContent = `
      #clay-mp-bar{
        position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:80;
        display:flex;align-items:center;gap:7px;padding:6px 10px;border-radius:999px;
        background:rgba(8,16,24,.74);border:1px solid rgba(120,200,230,.28);
        backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);
        color:#e8f4ff;font:600 12px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif;
        box-shadow:0 6px 24px rgba(0,0,0,.35);pointer-events:auto;user-select:none;
        transition:top .18s ease;white-space:nowrap;
      }
      #clay-mp-bar.in-hangar{top:62px;}
      #clay-mp-bar .cmp-dot{
        width:8px;height:8px;border-radius:50%;background:#f59e0b;
        box-shadow:0 0 8px rgba(245,158,11,.7);flex-shrink:0;
      }
      #clay-mp-bar .cmp-dot.live{background:#34d399;box-shadow:0 0 8px rgba(52,211,153,.85);}
      #clay-mp-bar .cmp-count{font-variant-numeric:tabular-nums;color:#f0f8ff;}
      #clay-mp-bar .cmp-room{
        padding:3px 7px;border-radius:999px;background:rgba(102,255,204,.12);
        border:1px solid rgba(102,255,204,.3);color:#66ffcc;font-size:11px;
        font-family:ui-monospace,SFMono-Regular,Menlo,monospace;
      }
      #clay-mp-bar .cmp-score{
        padding:3px 7px;border-radius:999px;background:rgba(255,216,77,.14);
        border:1px solid rgba(255,216,77,.35);color:#ffd84d;font-size:11px;
        font-variant-numeric:tabular-nums;display:none;
      }
      #clay-mp-bar button{
        appearance:none;border:1px solid rgba(148,197,230,.3);background:rgba(255,255,255,.08);
        color:#e8f4ff;font:600 11.5px/1 inherit;padding:5px 9px;border-radius:999px;
        cursor:pointer;transition:background .15s,border-color .15s;
      }
      #clay-mp-bar button:hover{background:rgba(102,255,204,.18);border-color:rgba(102,255,204,.55);}
      #clay-mp-bar button.cmp-join{
        background:rgba(56,189,248,.18);border-color:rgba(56,189,248,.5);color:#bae6fd;display:none;
      }
      #clay-mp-bar .cmp-toast{
        position:absolute;left:50%;top:calc(100% + 8px);transform:translateX(-50%);
        padding:5px 10px;border-radius:8px;background:rgba(8,16,24,.92);
        border:1px solid rgba(102,255,204,.45);color:#66ffcc;font-size:11.5px;
        opacity:0;pointer-events:none;transition:opacity .18s;white-space:nowrap;
      }
      #clay-mp-bar .cmp-toast.show{opacity:1;}
      @media (max-width:720px){
        #clay-mp-bar{padding:5px 8px;gap:5px;font-size:11px;}
        #clay-mp-bar .cmp-room{display:none;}
      }
    `;
    document.head.appendChild(style);

    const bar = document.createElement('div');
    bar.id = 'clay-mp-bar';
    bar.innerHTML = `
      <span class="cmp-dot" id="cmpDot"></span>
      <span class="cmp-count" id="cmpCount">1 player</span>
      <span class="cmp-room" id="cmpRoom">#${this.room}</span>
      <span class="cmp-score" id="cmpScore"></span>
      <button type="button" id="cmpInvite">Invite</button>
      <button type="button" id="cmpPrivate">Private</button>
      <button type="button" id="cmpJoin" class="cmp-join">Join friend</button>
      <div class="cmp-toast" id="cmpToast"></div>
    `;
    const stop = (e) => e.stopPropagation();
    for (const ev of ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click', 'keydown', 'keyup', 'wheel', 'touchstart']) {
      bar.addEventListener(ev, stop);
    }

    const mountTarget = document.getElementById('app') || document.body;
    mountTarget.appendChild(bar);
    this.bar = bar;
    this.elDot = bar.querySelector('#cmpDot');
    this.elCount = bar.querySelector('#cmpCount');
    this.elRoom = bar.querySelector('#cmpRoom');
    this.elScore = bar.querySelector('#cmpScore');
    this.elJoin = bar.querySelector('#cmpJoin');
    this.elToast = bar.querySelector('#cmpToast');

    bar.querySelector('#cmpInvite').addEventListener('click', (e) => {
      e.stopPropagation();
      e.currentTarget.blur();
      this._copyInvite('Invite link copied!');
    });

    bar.querySelector('#cmpPrivate').addEventListener('click', (e) => {
      e.stopPropagation();
      e.currentTarget.blur();
      this._switchRoom(randomRoomCode());
      this._copyInvite(`Private room #${this.room} copied!`);
    });

    this.elJoin.addEventListener('click', (e) => {
      e.stopPropagation();
      e.currentTarget.blur();
      this._joinFriend();
    });

    this._refreshBar();
  }

  _toast(msg) {
    if (!this.elToast) return;
    this.elToast.textContent = msg;
    this.elToast.classList.add('show');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.elToast && this.elToast.classList.remove('show'), 2200);
  }

  _inviteUrl() {
    return `https://clay.now/?exp=${EXP_ID}&room=${encodeURIComponent(this.room)}`;
  }

  _copyInvite(msg) {
    const url = this._inviteUrl();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(() => this._toast(msg)).catch(() => this._toast(url));
    } else {
      this._toast(url);
    }
  }

  _switchRoom(newRoom) {
    this.room = sanitizeRoom(newRoom);
    if (typeof history !== 'undefined' && history.replaceState) {
      try {
        const u = new URL(location.href);
        u.searchParams.set('room', this.room);
        history.replaceState(null, '', u.pathname + u.search + u.hash);
      } catch {}
    }
    this._clearPeers();
    this._disconnect();
    this.reconnectMs = 1000;
    this._connect();
    this._refreshBar();
  }

  _disconnect() {
    clearTimeout(this.reconnectTimer);
    clearInterval(this.pingTimer);
    this.reconnectTimer = null;
    this.pingTimer = null;
    if (this.ws) {
      try { this.ws.onopen = this.ws.onmessage = this.ws.onclose = this.ws.onerror = null; this.ws.close(); } catch {}
      this.ws = null;
    }
    if (this.bc) {
      try { this.bc.close(); } catch {}
      this.bc = null;
    }
    this.connected = false;
  }

  _connect() {
    this._disconnect();
    // BroadcastChannel for instant local multi-tab testing/fallback
    if (typeof BroadcastChannel !== 'undefined') {
      try {
        this.bc = new BroadcastChannel(`clay-game:${GAME_SLUG}:${this.room}`);
        this.bc.onmessage = (ev) => {
          const msg = ev.data;
          if (!msg || msg.peerId === this.peerId) return;
          this._handleMessage(msg, true);
        };
        this.bc.postMessage({
          t: 'peer_join',
          peerId: this.peerId,
          player: { peerId: this.peerId, handle: this.handle, color: this.myColor },
        });
      } catch {}
    }

    if (typeof WebSocket === 'undefined') return;
    const wsUrl = `${this.wsBase}/ws/game/${GAME_SLUG}/${encodeURIComponent(this.room)}?mode=owner&uid=${encodeURIComponent(this.peerId)}&handle=${encodeURIComponent(this.handle)}`;
    try {
      const ws = new WebSocket(wsUrl);
      this.ws = ws;
      ws.onopen = () => {
        if (this.ws !== ws) return;
        this.connected = true;
        this.reconnectMs = 1000;
        this._refreshBar();
        clearInterval(this.pingTimer);
        this.pingTimer = setInterval(() => {
          if (this.ws && this.ws.readyState === WebSocket.OPEN) {
            try { this.ws.send(JSON.stringify({ t: 'ping' })); } catch {}
          }
        }, PING_MS);
      };
      ws.onmessage = (ev) => {
        if (this.ws !== ws) return;
        try {
          const msg = JSON.parse(ev.data);
          this._handleMessage(msg, false);
        } catch {}
      };
      ws.onerror = () => {};
      ws.onclose = () => {
        if (this.ws !== ws) return;
        this.connected = false;
        clearInterval(this.pingTimer);
        this.pingTimer = null;
        this._refreshBar();
        const delay = this.reconnectMs;
        this.reconnectMs = Math.min(15000, Math.round(this.reconnectMs * 1.7));
        clearTimeout(this.reconnectTimer);
        this.reconnectTimer = setTimeout(() => this._connect(), delay);
      };
    } catch {}
  }

  _send(obj) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      try { this.ws.send(JSON.stringify(obj)); } catch {}
    }
    if (this.bc) {
      try {
        if (obj.t === 'state') {
          this.bc.postMessage({
            t: 'state',
            peerId: this.peerId,
            handle: this.handle,
            color: this.myColor,
            state: obj.state,
          });
        } else if (obj.t === 'event') {
          this.bc.postMessage({
            t: 'event',
            from: this.peerId,
            peerId: this.peerId,
            name: obj.name,
            payload: obj.payload,
          });
        }
      } catch {}
    }
  }

  _ensurePeer(peerId, handle, color) {
    if (!peerId || peerId === this.peerId) return null;
    let p = this.peers.get(peerId);
    if (!p) {
      const colHex = colorForId(peerId, color);
      const colInt = hexToInt(colHex);
      const group = new THREE.Group();
      const body = buildPlaneMesh(colInt, darkenHex(colInt, 0.58));
      // glowing wingtip nav beacons + tail burner so peer stands out in dogfights
      const glowMat = new THREE.MeshBasicMaterial({ color: colInt });
      const burner = new THREE.Mesh(new THREE.ConeGeometry(2.0, 8, 6), glowMat);
      burner.rotation.x = Math.PI / 2;
      burner.position.z = 16;
      body.add(burner);
      const tipGeo = new THREE.SphereGeometry(1.1, 6, 6);
      const tipL = new THREE.Mesh(tipGeo, glowMat);
      tipL.position.set(-17, 0, -1);
      const tipR = new THREE.Mesh(tipGeo, glowMat);
      tipR.position.set(17, 0, -1);
      body.add(tipL, tipR);
      group.add(body);

      let tag = null;
      if (!this.hideTags) {
        tag = makeCallsignSprite(handle || peerId.slice(0, 8), colHex, 0);
        group.add(tag.sprite);
      }
      group.visible = false;
      this.scene.add(group);

      p = {
        peerId,
        handle: handle || peerId.slice(0, 8),
        color: colHex,
        colorInt: colInt,
        group,
        tag,
        pos: new THREE.Vector3(),
        targetPos: new THREE.Vector3(),
        quat: new THREE.Quaternion(),
        targetQuat: new THREE.Quaternion(),
        speed: 0,
        score: 0,
        mode: 'hangar',
        alive: false,
        hasPose: false,
        lastSeen: performance.now(),
      };
      this.peers.set(peerId, p);
      this._refreshBar();
    } else {
      if (handle && handle !== p.handle) {
        p.handle = handle;
        if (p.tag) p.tag.draw(p.handle, p.score);
      }
      p.lastSeen = performance.now();
    }
    return p;
  }

  _removePeer(peerId) {
    const p = this.peers.get(peerId);
    if (!p) return;
    this.scene.remove(p.group);
    if (p.tag) {
      p.tag.tex.dispose();
      p.tag.mat.dispose();
    }
    this.peers.delete(peerId);
    this._refreshBar();
  }

  _clearPeers() {
    for (const id of [...this.peers.keys()]) this._removePeer(id);
  }

  _applyPeerState(p, s) {
    if (!p || !s || typeof s !== 'object') return;
    p.lastSeen = performance.now();
    if (typeof s.mode === 'string') p.mode = s.mode;
    if (typeof s.alive === 'boolean') p.alive = s.alive;
    if (typeof s.spd === 'number' && Number.isFinite(s.spd)) p.speed = s.spd;
    if (typeof s.sc === 'number' && Number.isFinite(s.sc)) {
      if (s.sc !== p.score) {
        p.score = s.sc;
        if (p.tag && p.tag.lastScore !== p.score) {
          p.tag.lastScore = p.score;
          p.tag.draw(p.handle, p.score);
        }
      }
    }
    if (typeof s.x === 'number' && typeof s.y === 'number' && typeof s.z === 'number') {
      p.targetPos.set(s.x, s.y, s.z);
      if (typeof s.qx === 'number' && typeof s.qy === 'number' && typeof s.qz === 'number' && typeof s.qw === 'number') {
        p.targetQuat.set(s.qx, s.qy, s.qz, s.qw).normalize();
      }
      if (!p.hasPose) {
        p.pos.copy(p.targetPos);
        p.quat.copy(p.targetQuat);
        p.hasPose = true;
      }
    }
  }

  _spawnTracerBurst(peer, payload) {
    if (!payload || typeof payload.x !== 'number') return;
    const col = peer ? peer.colorInt : 0x66ffcc;
    const mat = new THREE.MeshBasicMaterial({ color: col });
    const dir = new THREE.Vector3(payload.dx || 0, payload.dy || 0, payload.dz || -1);
    if (dir.lengthSq() < 1e-4) dir.set(0, 0, -1);
    dir.normalize();
    const speed = (typeof payload.spd === 'number' ? payload.spd : 180) + 520;
    const base = new THREE.Vector3(payload.x, payload.y, payload.z);
    const side = new THREE.Vector3(0, 1, 0).cross(dir);
    if (side.lengthSq() < 1e-4) side.set(1, 0, 0);
    side.normalize();

    for (const offset of [-5, 5]) {
      const m = new THREE.Mesh(this._tracerGeo, mat);
      m.position.copy(base).addScaledVector(side, offset).addScaledVector(dir, 14);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, -1), dir);
      this.scene.add(m);
      this.tracers.push({ mesh: m, mat, vel: dir.clone().multiplyScalar(speed), life: 0.48 });
    }
    // Cap active tracers
    while (this.tracers.length > 48) {
      const old = this.tracers.shift();
      this.scene.remove(old.mesh);
      old.mat.dispose();
    }
  }

  _handleMessage(msg) {
    if (!msg || typeof msg !== 'object') return;
    if (msg.t === 'room_init' && msg.players && typeof msg.players === 'object') {
      for (const [id, info] of Object.entries(msg.players)) {
        if (id === this.peerId) continue;
        const p = this._ensurePeer(id, info && info.handle, info && info.color);
        if (p && info && info.state) this._applyPeerState(p, info.state);
      }
      this._refreshBar();
    } else if (msg.t === 'peer_join' && msg.player) {
      const pl = msg.player;
      if (pl.peerId && pl.peerId !== this.peerId) {
        this._ensurePeer(pl.peerId, pl.handle, pl.color);
        this._toast(`@${pl.handle || 'pilot'} joined #${this.room}`);
      }
    } else if (msg.t === 'peer_leave' && msg.peerId) {
      this._removePeer(msg.peerId);
    } else if (msg.t === 'state' && msg.peerId && msg.peerId !== this.peerId) {
      const p = this._ensurePeer(msg.peerId, msg.handle, msg.color);
      if (p) this._applyPeerState(p, msg.state);
    } else if (msg.t === 'event' && msg.from && msg.from !== this.peerId) {
      if (msg.name === 'fire') {
        const p = this.peers.get(msg.from);
        this._spawnTracerBurst(p, msg.payload);
      }
    }
  }

  notifyFire(plane) {
    const now = performance.now();
    if (now - this.lastFireAt < FIRE_EVENT_MIN_MS) return;
    this.lastFireAt = now;
    if (!plane || !plane.alive) return;
    const fwd = plane.forward();
    this._send({
      t: 'event',
      name: 'fire',
      payload: {
        x: round1(plane.pos.x),
        y: round1(plane.pos.y),
        z: round1(plane.pos.z),
        dx: round3(fwd.x),
        dy: round3(fwd.y),
        dz: round3(fwd.z),
        spd: round1(plane.speed),
      },
    });
  }

  _pickFlyingPeer() {
    let best = null;
    for (const p of this.peers.values()) {
      if (p.hasPose && p.mode === 'flight' && p.alive) {
        if (!best || p.lastSeen > best.lastSeen) best = p;
      }
    }
    return best;
  }

  _joinFriend() {
    const peer = this._pickFlyingPeer();
    if (!peer) {
      this._toast('No wingman airborne yet');
      return;
    }
    const mode = this.getMode();
    if (mode !== 'flight') {
      this._toast(`Start a sortie to join @${peer.handle}!`);
      return;
    }
    const plane = this.getPlane();
    if (!plane || !plane.alive) return;
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(peer.quat);
    const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(peer.quat);
    plane.pos.copy(peer.pos)
      .addScaledVector(right, 48)
      .addScaledVector(fwd, -35);
    plane.pos.y = Math.max(plane.pos.y, 120);
    plane.quat.copy(peer.quat);
    plane.speed = Math.max(plane.P.speedMin, Math.min(plane.P.speedMax, peer.speed || plane.P.speedBase));
    plane.syncMesh();
    if (this.onJoinFriend) this.onJoinFriend(peer);
    this._toast(`Formed up on @${peer.handle}`);
  }

  _refreshBar() {
    if (!this.bar) return;
    const total = 1 + this.peers.size;
    if (this.elDot) this.elDot.classList.toggle('live', this.connected);
    if (this.elCount) this.elCount.textContent = total === 1 ? '1 player' : `${total} players`;
    if (this.elRoom) this.elRoom.textContent = `#${this.room}`;

    // Room score badge: show top pilot score when 2+ players or anyone has points
    if (this.elScore) {
      const myScore = Math.max(0, Math.round(this.getScore() || 0));
      let topHandle = this.handle;
      let topScore = myScore;
      for (const p of this.peers.values()) {
        if (p.score > topScore) {
          topScore = p.score;
          topHandle = p.handle;
        }
      }
      if (this.peers.size > 0 || topScore > 0) {
        this.elScore.style.display = 'inline-block';
        this.elScore.textContent = `Top @${topHandle} ${topScore}`;
      } else {
        this.elScore.style.display = 'none';
      }
    }

    if (this.elJoin) {
      const flyingPeer = this._pickFlyingPeer();
      const canJoin = this.peers.size > 0 && (!!flyingPeer || this.getMode() === 'flight');
      this.elJoin.style.display = canJoin && flyingPeer ? 'inline-block' : 'none';
    }
  }

  update(dt) {
    const now = performance.now();
    const mode = this.getMode();
    const plane = this.getPlane();

    // Reposition bar cleanly between hangar and flight HUD
    if (this.bar && mode !== this.lastBarMode) {
      this.lastBarMode = mode;
      this.bar.classList.toggle('in-hangar', mode === 'hangar');
    }

    // Drop stale peers after 18s
    for (const [id, p] of this.peers) {
      if (now - p.lastSeen > STALE_MS) {
        this._removePeer(id);
      }
    }

    // Interpolate peer aircraft meshes
    const blend = Math.min(1, dt * 11);
    const inFlight = mode === 'flight';
    for (const p of this.peers.values()) {
      const show = inFlight && p.hasPose && p.mode === 'flight' && p.alive;
      p.group.visible = show;
      if (show) {
        if (p.pos.distanceToSquared(p.targetPos) > 900 * 900) {
          p.pos.copy(p.targetPos);
        } else {
          p.pos.lerp(p.targetPos, blend);
        }
        p.quat.slerp(p.targetQuat, blend);
        p.group.position.copy(p.pos);
        p.group.quaternion.copy(p.quat);
      }
    }

    // Update peer tracer bursts
    for (let i = this.tracers.length - 1; i >= 0; i--) {
      const tr = this.tracers[i];
      tr.life -= dt;
      if (tr.life <= 0) {
        this.scene.remove(tr.mesh);
        tr.mat.dispose();
        this.tracers.splice(i, 1);
      } else {
        tr.mesh.position.addScaledVector(tr.vel, dt);
      }
    }

    // Broadcast local state at ~18 Hz
    if (now - this.lastSendAt >= STATE_INTERVAL_MS) {
      this.lastSendAt = now;
      const sc = Math.max(0, Math.round(this.getScore() || 0));
      const state = {
        mode,
        alive: !!(plane && plane.alive),
        sc,
      };
      if (plane && mode === 'flight') {
        state.x = round1(plane.pos.x);
        state.y = round1(plane.pos.y);
        state.z = round1(plane.pos.z);
        state.qx = round3(plane.quat.x);
        state.qy = round3(plane.quat.y);
        state.qz = round3(plane.quat.z);
        state.qw = round3(plane.quat.w);
        state.spd = round1(plane.speed);
      }
      this._send({ t: 'state', state });
    }

    if (now - this.lastHudSync >= 500) {
      this.lastHudSync = now;
      this._refreshBar();
    }
  }
}
