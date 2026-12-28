// Optional real-time Clay GameRoomDO + BroadcastChannel multiplayer for Voxel Musou.
// Renders live 3D voxel co-op warriors wielding spears with swing animations, glowing slash arc
// flashes, projected name tags, live Room KO Leaderboard HUD, and Join friend warp.
import * as THREE from 'three';
import { clampWalk, ground } from './world/map.js';
import { on } from './core/events.js';

const SLUG = 'voxel-musou';
const EXP_ID = 'voxel_musou';
const STALE_MS = 18_000;
const SEND_HZ = 14;
const PING_MS = 20_000;

const PALETTE = [
  { hex: 0x38bdf8, css: '#38bdf8', armor: 0x1e3a5f },
  { hex: 0xf59e0b, css: '#f59e0b', armor: 0x5c3a10 },
  { hex: 0x34d399, css: '#34d399', armor: 0x144736 },
  { hex: 0xf472b6, css: '#f472b6', armor: 0x591c3d },
  { hex: 0xa78bfa, css: '#a78bfa', armor: 0x352563 },
  { hex: 0xfb7185, css: '#fb7185', armor: 0x5e1925 },
];

function hashPalette(uid) {
  let h = 2166136261;
  for (let i = 0; i < uid.length; i++) h = Math.imul(h ^ uid.charCodeAt(i), 16777619);
  return PALETTE[Math.abs(h) % PALETTE.length];
}

function getUid(q) {
  const f = q.get('uid')?.trim();
  if (f) return f;
  try {
    const s = localStorage.getItem('clay.mp.uid');
    if (s) return s;
    const id = 'vm-' + Math.random().toString(36).slice(2, 10);
    localStorage.setItem('clay.mp.uid', id);
    return id;
  } catch {
    return 'vm-' + Math.random().toString(36).slice(2, 10);
  }
}

function getHandle(q) {
  const f = q.get('handle')?.trim();
  if (f) return f.slice(0, 20);
  try {
    const s = localStorage.getItem('clay.mp.handle');
    if (s) return s;
  } catch {}
  const pre = ['Dragon', 'Silver', 'Iron', 'Jade', 'Crimson', 'Cloud', 'Tiger', 'Phoenix'];
  const suf = ['Spear', 'General', 'Vanguard', 'Blade', 'Rider', 'Guard', 'Hero', 'Marshal'];
  const name = `${pre[Math.floor(Math.random() * pre.length)]}${suf[Math.floor(Math.random() * suf.length)]}${Math.floor(10 + Math.random() * 89)}`;
  try { localStorage.setItem('clay.mp.handle', name); } catch {}
  return name;
}

function randomRoom() {
  const w = ['changban', 'chibi', 'hulao', 'guandu', 'yiling', 'hefei', 'xuchang'];
  return `${w[Math.floor(Math.random() * w.length)]}-${Math.floor(1000 + Math.random() * 9000)}`;
}

function stopEvents(el) {
  for (const ev of ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click', 'wheel', 'keydown', 'keyup']) {
    el.addEventListener(ev, (e) => e.stopPropagation());
  }
}

function box(w, h, d, color, emissive = 0x000000, emissiveIntensity = 0) {
  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.62,
    metalness: 0.18,
    emissive,
    emissiveIntensity,
  });
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function buildVoxelWarrior(pal) {
  const root = new THREE.Group();

  const leftLeg = box(0.22, 0.56, 0.24, 0x262934);
  leftLeg.position.set(-0.14, 0.28, 0);
  const rightLeg = box(0.22, 0.56, 0.24, 0x262934);
  rightLeg.position.set(0.14, 0.28, 0);
  root.add(leftLeg, rightLeg);

  const torso = box(0.56, 0.64, 0.34, pal.armor);
  torso.position.set(0, 0.88, 0);
  const chestPlate = box(0.46, 0.44, 0.38, 0xd8dee9);
  chestPlate.position.set(0, 0.92, 0);
  const sash = box(0.6, 0.14, 0.39, pal.hex, pal.hex, 0.35);
  sash.position.set(0, 0.62, 0);
  const pauldronL = box(0.26, 0.22, 0.34, 0xd9a441);
  pauldronL.position.set(-0.38, 1.14, 0);
  const pauldronR = box(0.26, 0.22, 0.34, 0xd9a441);
  pauldronR.position.set(0.38, 1.14, 0);
  const cape = box(0.52, 0.78, 0.08, pal.hex, pal.hex, 0.18);
  cape.position.set(0, 0.82, -0.22);
  cape.rotation.x = 0.14;
  root.add(torso, chestPlate, sash, pauldronL, pauldronR, cape);

  const head = box(0.36, 0.36, 0.36, 0xf2c9a0);
  head.position.set(0, 1.38, 0);
  const helm = box(0.42, 0.22, 0.42, 0xd8dee9);
  helm.position.set(0, 1.54, 0);
  const crest = box(0.1, 0.18, 0.14, 0xf2c14e);
  crest.position.set(0, 1.68, 0.14);
  const plume = box(0.12, 0.14, 0.46, pal.hex, pal.hex, 0.5);
  plume.position.set(0, 1.66, -0.18);
  root.add(head, helm, crest, plume);

  const leftArm = box(0.18, 0.52, 0.18, pal.armor);
  leftArm.position.set(-0.38, 0.86, 0.04);
  root.add(leftArm);

  const spearPivot = new THREE.Group();
  spearPivot.position.set(0.36, 1.02, 0.06);
  const rightArm = box(0.18, 0.52, 0.18, pal.armor);
  rightArm.position.set(0.02, -0.16, 0);
  spearPivot.add(rightArm);

  const shaft = box(0.06, 0.06, 2.75, 0x5c3c22);
  shaft.position.set(0.04, -0.26, 0.75);
  const tassel = box(0.14, 0.18, 0.16, pal.hex, pal.hex, 0.6);
  tassel.position.set(0.04, -0.32, 1.92);
  const blade = box(0.08, 0.14, 0.56, 0xf1f5f9, pal.hex, 0.35);
  blade.position.set(0.04, -0.26, 2.34);
  spearPivot.add(shaft, tassel, blade);
  root.add(spearPivot);

  const auraGeo = new THREE.RingGeometry(0.55, 0.72, 24);
  auraGeo.rotateX(-Math.PI / 2);
  const auraMat = new THREE.MeshBasicMaterial({
    color: pal.hex,
    transparent: true,
    opacity: 0.65,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const aura = new THREE.Mesh(auraGeo, auraMat);
  aura.position.y = 0.06;
  root.add(aura);

  return { root, leftLeg, rightLeg, leftArm, cape, spearPivot, aura };
}

function createSlashArc(colorHex, musou) {
  const geo = new THREE.RingGeometry(musou ? 1.0 : 0.85, musou ? 3.4 : 2.35, 24, 1, -Math.PI * 0.65, Math.PI * 1.3);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.MeshBasicMaterial({
    color: musou ? 0xfef08a : colorHex,
    transparent: true,
    opacity: 0.9,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(geo, mat);
  return { mesh, age: 0, maxAge: musou ? 0.42 : 0.24, musou };
}

export function createClayMp({ scene, game, camRig, getState, startFreeBattle }) {
  const query = new URLSearchParams(location.search);
  const uid = getUid(query);
  const handle = getHandle(query);
  const customWs = query.get('ws')?.trim() || null;
  let room = (query.get('room')?.trim() || 'public').slice(0, 32);

  let ws = null;
  let bc = null;
  let wsOpen = false;
  let reconnectTimer = 0;
  let friendIndex = 0;
  let boardOpen = false;

  const peerRoot = new THREE.Group();
  scene.add(peerRoot);
  const peers = new Map();
  const slashes = [];
  const proj = new THREE.Vector3();

  if (!document.getElementById('clay-mp-style')) {
    const style = document.createElement('style');
    style.id = 'clay-mp-style';
    style.textContent = `
      #clay-mp-bar {
        position: fixed;
        top: 12px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 90;
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 5px 10px;
        border-radius: 999px;
        background: rgba(16, 12, 10, 0.78);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        border: 1px solid rgba(242, 193, 78, 0.34);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
        color: #f6efe2;
        font: 500 12px/1 system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        pointer-events: auto;
        user-select: none;
        white-space: nowrap;
      }
      #clay-mp-bar .cmp-dot {
        width: 8px; height: 8px; border-radius: 50%;
        background: #f59e0b; box-shadow: 0 0 8px rgba(245, 158, 11, 0.75);
      }
      #clay-mp-bar .cmp-dot.online {
        background: #34d399; box-shadow: 0 0 8px rgba(52, 211, 153, 0.85);
      }
      #clay-mp-bar .cmp-count { font-weight: 700; font-variant-numeric: tabular-nums; }
      #clay-mp-bar .cmp-room {
        padding: 2px 7px; border-radius: 999px;
        background: rgba(242, 193, 78, 0.16); color: #f7dfa0; font-size: 11px;
      }
      #clay-mp-bar .cmp-btn {
        appearance: none;
        border: 1px solid rgba(242, 193, 78, 0.26);
        background: rgba(255, 255, 255, 0.08);
        color: #faf3e6;
        border-radius: 999px;
        padding: 4px 9px;
        font: 500 11.5px/1 system-ui, -apple-system, sans-serif;
        cursor: pointer;
        transition: background 0.14s ease, border-color 0.14s ease, opacity 0.14s ease;
      }
      #clay-mp-bar .cmp-btn:hover { background: rgba(242, 193, 78, 0.24); border-color: rgba(242, 193, 78, 0.55); }
      #clay-mp-bar .cmp-btn.active { background: rgba(242, 193, 78, 0.3); border-color: #f2c14e; color: #fff; }
      #clay-mp-bar .cmp-btn.dim { opacity: 0.55; }
      #clay-mp-toast {
        position: fixed; top: 52px; left: 50%; transform: translateX(-50%) translateY(-6px);
        z-index: 95; padding: 6px 12px; border-radius: 999px;
        background: rgba(16, 12, 10, 0.9); border: 1px solid rgba(242, 193, 78, 0.4);
        color: #fbf3e4; font: 500 12px/1.2 system-ui, -apple-system, sans-serif;
        opacity: 0; pointer-events: none; transition: opacity 0.18s ease, transform 0.18s ease;
      }
      #clay-mp-toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }
      #clay-mp-board {
        position: fixed; top: 52px; right: 16px; z-index: 88;
        min-width: 210px; max-width: 260px; padding: 10px 12px;
        border-radius: 10px;
        background: rgba(16, 12, 10, 0.82);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(242, 193, 78, 0.34);
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.45);
        color: #f6efe2;
        font: 500 12px/1.35 system-ui, -apple-system, sans-serif;
        pointer-events: auto;
        display: none;
      }
      #clay-mp-board.open { display: block; }
      #clay-mp-board .cmp-bh {
        display: flex; justify-content: space-between; align-items: center;
        font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
        color: #f2c14e; padding-bottom: 6px; margin-bottom: 6px;
        border-bottom: 1px solid rgba(242, 193, 78, 0.25);
      }
      #clay-mp-board .cmp-row {
        display: flex; align-items: center; justify-content: space-between; gap: 8px;
        padding: 3px 0; font-size: 12px;
      }
      #clay-mp-board .cmp-row.me { color: #fde68a; font-weight: 700; }
      #clay-mp-board .cmp-left { display: flex; align-items: center; gap: 6px; overflow: hidden; }
      #clay-mp-board .cmp-sw { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
      #clay-mp-board .cmp-nm { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 125px; }
      #clay-mp-board .cmp-ko { font-variant-numeric: tabular-nums; font-weight: 700; color: #f2c14e; }
      #clay-mp-tags { position: fixed; inset: 0; z-index: 55; pointer-events: none; overflow: hidden; }
      .cmp-tag {
        position: absolute; left: 0; top: 0; transform: translate(-50%, -100%);
        display: none; align-items: center; gap: 5px; padding: 3px 8px; border-radius: 999px;
        background: rgba(16, 12, 10, 0.78); border: 1px solid rgba(242, 193, 78, 0.45);
        color: #faf3e6; font: 600 11px/1.2 system-ui, -apple-system, sans-serif; white-space: nowrap;
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.4);
      }
      .cmp-tag-dot { width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0; }
      .cmp-tag-ko { color: #f2c14e; font-weight: 700; }
    `;
    document.head.appendChild(style);
  }

  const tagsRoot = document.createElement('div');
  tagsRoot.id = 'clay-mp-tags';
  document.body.appendChild(tagsRoot);

  const bar = document.createElement('div');
  bar.id = 'clay-mp-bar';
  bar.setAttribute('data-clay-mp', SLUG);
  bar.innerHTML = `
    <span class="cmp-dot" title="Room connection status"></span>
    <span class="cmp-count">1</span>
    <span class="cmp-room"></span>
    <button type="button" class="cmp-btn" data-act="board" title="Toggle live Room KO Leaderboard">KO Board</button>
    <button type="button" class="cmp-btn" data-act="join" title="Warp next to an online co-op warrior">Join friend</button>
    <button type="button" class="cmp-btn" data-act="invite" title="Copy room invite link">Invite</button>
    <button type="button" class="cmp-btn" data-act="private" title="Switch to a private room & copy invite">Private</button>
  `;
  stopEvents(bar);
  document.body.appendChild(bar);

  const boardEl = document.createElement('div');
  boardEl.id = 'clay-mp-board';
  stopEvents(boardEl);
  document.body.appendChild(boardEl);

  const toastEl = document.createElement('div');
  toastEl.id = 'clay-mp-toast';
  document.body.appendChild(toastEl);

  const dotEl = bar.querySelector('.cmp-dot');
  const countEl = bar.querySelector('.cmp-count');
  const roomEl = bar.querySelector('.cmp-room');
  const boardBtn = bar.querySelector('[data-act="board"]');
  const joinBtn = bar.querySelector('[data-act="join"]');
  roomEl.textContent = `#${room}`;

  let toastTimer = 0;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove('show'), 2500);
  }

  function inviteUrl() {
    if (location.hostname.includes('clay.now') || location.hostname.includes('github.io')) {
      return `https://clay.now/?exp=${EXP_ID}&room=${encodeURIComponent(room)}`;
    }
    const u = new URL(location.href);
    u.searchParams.set('room', room);
    return u.toString();
  }

  function copyInvite(msg) {
    const u = inviteUrl();
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(u).then(() => toast(msg)).catch(() => toast(u));
    } else {
      toast(u);
    }
  }

  function sendWs(payload) {
    if (ws && ws.readyState === WebSocket.OPEN) {
      try { ws.send(JSON.stringify(payload)); } catch {}
    }
  }

  function sendAll(payload) {
    sendWs(payload);
    try { bc?.postMessage(payload); } catch {}
  }

  function refreshBar() {
    dotEl.classList.toggle('online', wsOpen);
    countEl.textContent = String(1 + peers.size);
    joinBtn.classList.toggle('dim', peers.size === 0);
    renderBoard();
  }

  function renderBoard() {
    if (!boardOpen) return;
    const rows = [
      { uid, handle, kos: game.hero?.kos || 0, combo: game.hero?.combo || 0, color: '#f2c14e', me: true },
      ...[...peers.values()].map((p) => ({
        uid: p.uid,
        handle: p.handle,
        kos: p.state.kos || 0,
        combo: p.state.combo || 0,
        color: p.pal.css,
        me: false,
      })),
    ].sort((a, b) => b.kos - a.kos || b.combo - a.combo);

    boardEl.innerHTML = `<div class="cmp-bh"><span>Room KO Board</span><span>#${room}</span></div>` + rows.map((r, idx) => `
      <div class="cmp-row${r.me ? ' me' : ''}">
        <span class="cmp-left"><span class="cmp-sw" style="background:${r.color}"></span><span class="cmp-nm">${idx + 1}. ${r.handle.replace(/</g, '&lt;')}</span></span>
        <span class="cmp-ko">${r.kos} KO</span>
      </div>
    `).join('');
  }

  function spawnSlash(x, y, z, yaw, colorHex, musou) {
    const s = createSlashArc(colorHex, musou);
    s.mesh.position.set(x, y + 1.15, z);
    s.mesh.rotation.y = yaw;
    peerRoot.add(s.mesh);
    slashes.push(s);
  }

  function upsertPeer(puid, phandle, st) {
    if (!puid || puid === uid || !st || typeof st.x !== 'number') return;
    const now = Date.now();
    let entry = peers.get(puid);
    if (!entry) {
      const pal = hashPalette(puid);
      const rig = buildVoxelWarrior(pal);
      rig.root.position.set(st.x, st.y ?? 0, st.z);
      peerRoot.add(rig.root);

      const tagEl = document.createElement('div');
      tagEl.className = 'cmp-tag';
      tagEl.innerHTML = `<span class="cmp-tag-dot" style="background:${pal.css}"></span><span class="cmp-tag-nm"></span><span class="cmp-tag-ko"></span>`;
      tagsRoot.appendChild(tagEl);

      entry = {
        uid: puid,
        handle: (phandle || 'Warrior').slice(0, 20),
        pal, rig, tagEl, state: st, lastSeen: now,
        sx: st.x, sy: st.y ?? 0, sz: st.z, syaw: st.yaw ?? 0,
        swingT: 0, strideT: 0, lastMoveSeq: st.moveSeq ?? 0,
      };
      peers.set(puid, entry);
    } else {
      entry.handle = (phandle || entry.handle).slice(0, 20);
      if ((st.moveSeq ?? 0) !== entry.lastMoveSeq && (st.state === 'attack' || st.state === 'musou')) {
        entry.swingT = 0.34;
        entry.lastMoveSeq = st.moveSeq ?? 0;
        spawnSlash(entry.sx, entry.sy, entry.sz, entry.syaw, entry.pal.hex, st.state === 'musou');
      }
      entry.state = st;
      entry.lastSeen = now;
    }
    const nm = entry.tagEl.querySelector('.cmp-tag-nm');
    const ko = entry.tagEl.querySelector('.cmp-tag-ko');
    if (nm) nm.textContent = entry.handle;
    if (ko) ko.textContent = `${st.kos || 0} KO`;
    refreshBar();
  }

  function removePeer(puid) {
    const e = peers.get(puid);
    if (!e) return;
    peerRoot.remove(e.rig.root);
    e.tagEl.remove();
    peers.delete(puid);
    refreshBar();
  }

  function clearPeers() {
    for (const puid of [...peers.keys()]) removePeer(puid);
  }

  function handleMessage(msg) {
    if (!msg || typeof msg !== 'object') return;
    if (msg.t === 'state') {
      upsertPeer(String(msg.uid || ''), String(msg.handle || 'Warrior'), msg.state);
    } else if (msg.t === 'peers' && Array.isArray(msg.peers)) {
      for (const p of msg.peers) {
        if (p && typeof p === 'object') upsertPeer(String(p.uid || ''), String(p.handle || 'Warrior'), p.state);
      }
    } else if (msg.t === 'leave' || msg.t === 'bye') {
      removePeer(String(msg.uid || ''));
    } else if (msg.t === 'event' && msg.kind === 'slash') {
      const puid = String(msg.uid || '');
      if (puid === uid) return;
      const entry = peers.get(puid);
      if (entry) {
        entry.swingT = msg.musou ? 0.5 : 0.32;
        spawnSlash(msg.x ?? entry.sx, msg.y ?? entry.sy, msg.z ?? entry.sz, msg.yaw ?? entry.syaw, entry.pal.hex, !!msg.musou);
      }
    }
  }

  function connect() {
    clearTimeout(reconnectTimer);
    if (ws) { try { ws.close(); } catch {} ws = null; }
    if (bc) { try { bc.close(); } catch {} bc = null; }
    wsOpen = false;
    refreshBar();

    try {
      bc = new BroadcastChannel(`clay-game:${SLUG}:${room}`);
      bc.onmessage = (ev) => handleMessage(ev.data);
    } catch {}

    const wsUrl = customWs || `wss://clay.now/ws/game/${SLUG}/${encodeURIComponent(room)}?mode=owner&uid=${encodeURIComponent(uid)}&handle=${encodeURIComponent(handle)}`;
    try {
      const sock = new WebSocket(wsUrl);
      ws = sock;
      sock.onopen = () => {
        if (ws !== sock) return;
        wsOpen = true;
        refreshBar();
        broadcastState();
      };
      sock.onmessage = (ev) => {
        if (ws !== sock) return;
        try { handleMessage(JSON.parse(String(ev.data))); } catch {}
      };
      sock.onclose = () => {
        if (ws !== sock) return;
        wsOpen = false;
        refreshBar();
        reconnectTimer = window.setTimeout(connect, 5000);
      };
      sock.onerror = () => {};
    } catch {}
  }

  function broadcastState() {
    const h = game.hero;
    if (!h) return;
    sendAll({
      t: 'state',
      uid,
      handle,
      state: {
        x: +h.x.toFixed(2),
        y: +h.y.toFixed(2),
        z: +h.z.toFixed(2),
        yaw: +h.yaw.toFixed(3),
        state: h.state,
        speed: +(h.speed || 0).toFixed(2),
        kos: h.kos || 0,
        combo: h.combo || 0,
        moveSeq: h.moveSeq || 0,
        inBattle: getState() === 'battle',
      },
    });
  }

  on('attack:swing', () => {
    const h = game.hero;
    if (!h) return;
    sendAll({
      t: 'event',
      kind: 'slash',
      uid,
      x: +h.x.toFixed(2),
      y: +h.y.toFixed(2),
      z: +h.z.toFixed(2),
      yaw: +h.yaw.toFixed(3),
      musou: h.state === 'musou',
    });
  });

  boardBtn.addEventListener('click', () => {
    boardOpen = !boardOpen;
    boardEl.classList.toggle('open', boardOpen);
    boardBtn.classList.toggle('active', boardOpen);
    renderBoard();
  });

  joinBtn.addEventListener('click', () => {
    const list = [...peers.values()];
    if (!list.length) {
      toast('No other warriors in room yet — share Invite!');
      return;
    }
    const target = list[friendIndex % list.length];
    friendIndex++;
    const doWarp = () => {
      const h = game.hero;
      const ox = target.sx - Math.sin(target.syaw) * 2.4;
      const oz = target.sz - Math.cos(target.syaw) * 2.4;
      const [cx, cz] = clampWalk(ox, oz);
      h.x = cx; h.z = cz; h.y = ground(cx, cz);
      h.vx = 0; h.vy = 0; h.vz = 0;
      h.yaw = target.syaw;
      if (game.cam) game.cam.yaw = target.syaw;
      toast(`Warped beside ${target.handle}!`);
    };
    if (getState() !== 'battle') {
      startFreeBattle().then(doWarp).catch(doWarp);
    } else {
      doWarp();
    }
  });

  bar.querySelector('[data-act="invite"]').addEventListener('click', () => copyInvite('Invite link copied!'));
  bar.querySelector('[data-act="private"]').addEventListener('click', () => {
    sendAll({ t: 'leave', uid });
    room = randomRoom();
    roomEl.textContent = `#${room}`;
    const u = new URL(location.href);
    u.searchParams.set('room', room);
    try { history.replaceState(null, '', u.toString()); } catch {}
    clearPeers();
    connect();
    copyInvite(`Private room #${room} copied!`);
  });

  connect();
  window.setInterval(broadcastState, Math.round(1000 / SEND_HZ));
  window.setInterval(() => {
    sendWs({ t: 'ping' });
    const cutoff = Date.now() - STALE_MS;
    for (const [puid, p] of peers) {
      if (p.lastSeen < cutoff) removePeer(puid);
    }
    if (boardOpen) renderBoard();
  }, PING_MS);
  window.addEventListener('beforeunload', () => sendAll({ t: 'leave', uid }));

  let boardTick = 0;
  function update(dt) {
    const inBattle = getState() === 'battle';
    peerRoot.visible = inBattle;
    const now = Date.now();
    const alpha = Math.min(1, dt * 12);
    const cam = camRig.camera;
    const w = window.innerWidth;
    const h = window.innerHeight;

    boardTick += dt;
    if (boardOpen && boardTick > 0.5) {
      boardTick = 0;
      renderBoard();
    }

    for (const [puid, p] of peers) {
      if (now - p.lastSeen > STALE_MS) {
        removePeer(puid);
        continue;
      }
      p.sx += (p.state.x - p.sx) * alpha;
      p.sy += ((p.state.y ?? 0) - p.sy) * alpha;
      p.sz += (p.state.z - p.sz) * alpha;
      let dy = (p.state.yaw ?? 0) - p.syaw;
      while (dy > Math.PI) dy -= Math.PI * 2;
      while (dy < -Math.PI) dy += Math.PI * 2;
      p.syaw += dy * alpha;

      const gy = Math.max(p.sy, ground(p.sx, p.sz));
      p.rig.root.position.set(p.sx, gy, p.sz);
      p.rig.root.rotation.y = p.syaw;

      const moving = (p.state.speed || 0) > 0.25 || p.state.state === 'run';
      p.strideT += dt * (moving ? 12 : 2.5);
      const legAmp = moving ? 0.62 : 0.04;
      p.rig.leftLeg.rotation.x = Math.sin(p.strideT) * legAmp;
      p.rig.rightLeg.rotation.x = -Math.sin(p.strideT) * legAmp;
      p.rig.leftArm.rotation.x = -Math.sin(p.strideT) * legAmp * 0.8;
      p.rig.cape.rotation.x = 0.14 + (moving ? 0.34 + 0.1 * Math.sin(p.strideT * 1.4) : 0.05 * Math.sin(p.strideT));

      if (p.state.state === 'attack' || p.state.state === 'musou' || p.swingT > 0) {
        p.swingT = Math.max(0, p.swingT - dt);
        const phase = p.state.state === 'musou' ? now * 0.024 : (1 - p.swingT / 0.34) * Math.PI * 1.4;
        p.rig.spearPivot.rotation.y = Math.sin(phase) * 1.35;
        p.rig.spearPivot.rotation.x = -0.35 + Math.cos(phase) * 0.55;
      } else {
        p.rig.spearPivot.rotation.y += (0.15 - p.rig.spearPivot.rotation.y) * Math.min(1, dt * 10);
        p.rig.spearPivot.rotation.x += ((moving ? 0.22 : 0.05) - p.rig.spearPivot.rotation.x) * Math.min(1, dt * 10);
      }

      if (inBattle && cam) {
        proj.set(p.sx, gy + 2.25, p.sz).project(cam);
        const sx = (proj.x * 0.5 + 0.5) * w;
        const sy = (-proj.y * 0.5 + 0.5) * h;
        if (proj.z >= -1 && proj.z <= 1 && sx > -80 && sx < w + 80 && sy > -40 && sy < h + 40) {
          p.tagEl.style.display = 'flex';
          p.tagEl.style.left = `${sx.toFixed(1)}px`;
          p.tagEl.style.top = `${sy.toFixed(1)}px`;
        } else {
          p.tagEl.style.display = 'none';
        }
      } else {
        p.tagEl.style.display = 'none';
      }
    }

    for (let i = slashes.length - 1; i >= 0; i--) {
      const s = slashes[i];
      s.age += dt;
      if (s.age >= s.maxAge) {
        peerRoot.remove(s.mesh);
        s.mesh.geometry.dispose();
        s.mesh.material.dispose();
        slashes.splice(i, 1);
      } else {
        const t = s.age / s.maxAge;
        const scale = 0.75 + t * (s.musou ? 1.45 : 0.85);
        s.mesh.scale.setScalar(scale);
        s.mesh.rotation.y += dt * (s.musou ? 12 : 8);
        s.mesh.material.opacity = (1 - t) * 0.9;
      }
    }
  }

  return { update };
}
