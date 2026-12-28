import { THREE } from './vendor/three-deps.js';

const GAME_SLUG = 'online-squishy';
const EXP_ID = 'online_squishy';
const PEER_COLORS = ['#ff6b9d', '#7c6cf6', '#38bdf8', '#fb923c', '#34d399', '#f472b6', '#eab308', '#a78bfa'];

function sanitizeRoom(raw) {
  const s = String(raw || '').trim();
  return /^[a-zA-Z0-9_-]{2,48}$/.test(s) ? s : 'public';
}

function getOrCreateHandle(qs) {
  const fromQ = (qs.get('handle') || '').trim().slice(0, 24);
  if (fromQ) return fromQ;
  try {
    const saved = localStorage.getItem('clay.mp.handle');
    if (saved && saved.trim()) return saved.trim().slice(0, 24);
  } catch (_) {}
  const h = `squish_${100 + Math.floor(Math.random() * 900)}`;
  try { localStorage.setItem('clay.mp.handle', h); } catch (_) {}
  return h;
}

function getOrCreateUid(qs) {
  const fromQ = (qs.get('uid') || '').trim().slice(0, 48);
  if (fromQ) return fromQ;
  return `u_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36).slice(-4)}`;
}

function colorForId(id) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0;
  return PEER_COLORS[Math.abs(h) % PEER_COLORS.length];
}

function makeNameSprite(label, color) {
  const cv = document.createElement('canvas');
  cv.width = 256;
  cv.height = 64;
  const ctx = cv.getContext('2d');
  ctx.font = '700 22px system-ui, sans-serif';
  const text = label.slice(0, 16);
  const tw = Math.min(220, ctx.measureText(text).width + 30);
  const x = (256 - tw) / 2;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.beginPath();
  ctx.roundRect(x, 14, tw, 36, 18);
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#5b4660';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 128, 32);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(1.1, 0.275, 1);
  sprite.position.set(0, 0.34, 0);
  sprite.renderOrder = 30;
  return { sprite, tex, mat };
}

export function initOnlineSquishyMP(api) {
  const { scene, getState, switchToyRemote, switchFeelRemote, onRemoteSquish } = api;
  const qs = new URLSearchParams(location.search);
  let room = sanitizeRoom(qs.get('room'));
  const wsParam = qs.get('ws');
  const wsBase = (wsParam && /^wss?:\/\//i.test(wsParam))
    ? wsParam.replace(/\/+$/, '')
    : (location.hostname === 'clay.now' || location.hostname.endsWith('.clay.now')
      ? `wss://${location.host}`
      : 'wss://clay.now');
  const uid = getOrCreateUid(qs);
  const handle = getOrCreateHandle(qs);
  const hideTags = qs.get('notags') === '1';
  const hideHud = qs.get('hud') === '0';

  const peers = new Map();
  const ripples = [];
  let ws = null;
  let bc = null;
  let connected = false;
  let reconnectMs = 1000;
  let reconnectTimer = null;
  let pingTimer = null;
  let lastSend = 0;
  let peerSquishTotal = 0;
  let localSquishTotal = 0;
  let peerCycle = 0;
  let toastTimer = null;

  // ---- Floating Pill (#clay-mp-bar)
  const bar = document.createElement('div');
  bar.id = 'clay-mp-bar';
  bar.dataset.clayMp = '1';
  bar.style.cssText = [
    'position:fixed',
    'top:14px',
    'left:50%',
    'transform:translateX(-50%)',
    'z-index:80',
    'display:' + (hideHud ? 'none' : 'flex'),
    'align-items:center',
    'gap:7px',
    'padding:6px 12px',
    'border-radius:999px',
    'background:rgba(255,255,255,0.78)',
    'border:1.5px solid rgba(255,255,255,0.95)',
    'box-shadow:0 8px 24px rgba(150,110,170,0.22)',
    'backdrop-filter:blur(14px)',
    '-webkit-backdrop-filter:blur(14px)',
    'color:#5b4660',
    'font:700 12px/1 system-ui,sans-serif',
    'pointer-events:auto',
    'user-select:none',
    'white-space:nowrap',
  ].join(';');

  const btnStyle = [
    'border:1px solid rgba(255,143,171,0.45)',
    'border-radius:999px',
    'padding:5px 10px',
    'font:700 11px/1 system-ui,sans-serif',
    'cursor:pointer',
    'background:rgba(255,255,255,0.92)',
    'color:#5b4660',
    'box-shadow:0 2px 6px rgba(150,110,170,0.14)',
  ].join(';');

  bar.innerHTML = `
    <span id="clay-mp-dot" style="width:8px;height:8px;border-radius:50%;background:#f59e0b;display:inline-block;flex-shrink:0"></span>
    <span>Clay MP</span>
    <span id="clay-mp-count" style="opacity:0.8">1 online</span>
    <span id="clay-mp-room" style="background:rgba(255,143,171,0.2);color:#c93d68;padding:3px 7px;border-radius:999px;font-size:11px">#${room}</span>
    <span id="clay-mp-squishes" title="Shared Squish Counter" style="background:rgba(124,108,246,0.16);color:#5a49c6;padding:3px 8px;border-radius:999px;font-size:11px">🫧 0 squishes</span>
    <button id="clay-mp-invite" type="button" style="${btnStyle}">Invite</button>
    <button id="clay-mp-private" type="button" style="${btnStyle}">Private</button>
    <button id="clay-mp-join" type="button" style="${btnStyle};display:none;background:#ff8fab;color:#fff;border-color:#ff8fab">Join friend</button>
  `;
  document.body.appendChild(bar);

  const toastEl = document.createElement('div');
  toastEl.style.cssText = [
    'position:fixed',
    'top:58px',
    'left:50%',
    'transform:translateX(-50%)',
    'z-index:81',
    'padding:6px 14px',
    'border-radius:999px',
    'background:rgba(91,70,96,0.86)',
    'color:#fff',
    'font:600 12px/1.2 system-ui,sans-serif',
    'pointer-events:none',
    'opacity:0',
    'transition:opacity 0.25s',
    'white-space:nowrap',
  ].join(';');
  document.body.appendChild(toastEl);

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.style.opacity = '1';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.style.opacity = '0'; }, 2200);
  }

  for (const evt of ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click', 'wheel', 'keydown', 'keyup']) {
    bar.addEventListener(evt, (e) => e.stopPropagation());
  }

  const dotEl = bar.querySelector('#clay-mp-dot');
  const countEl = bar.querySelector('#clay-mp-count');
  const roomEl = bar.querySelector('#clay-mp-room');
  const squishEl = bar.querySelector('#clay-mp-squishes');
  const inviteBtn = bar.querySelector('#clay-mp-invite');
  const privateBtn = bar.querySelector('#clay-mp-private');
  const joinBtn = bar.querySelector('#clay-mp-join');

  function updateBar() {
    const total = peers.size + 1;
    dotEl.style.background = connected ? '#22c55e' : '#f59e0b';
    countEl.textContent = `${total} online`;
    roomEl.textContent = `#${room}`;
    const totalSquishes = localSquishTotal + peerSquishTotal;
    squishEl.textContent = `🫧 ${totalSquishes} ${totalSquishes === 1 ? 'squish' : 'squishes'}`;
    joinBtn.style.display = peers.size > 0 ? 'inline-block' : 'none';
  }

  function copyInvite(msg) {
    const link = `https://clay.now/?exp=${EXP_ID}&room=${encodeURIComponent(room)}`;
    try { navigator.clipboard?.writeText(link); } catch (_) {}
    showToast(msg || `🔗 Invite copied (#${room})`);
  }

  inviteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    inviteBtn.blur();
    copyInvite(`🔗 Invite copied (#${room})`);
  });

  privateBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    privateBtn.blur();
    room = `squish-${Math.random().toString(36).slice(2, 7)}`;
    try {
      const u = new URL(location.href);
      u.searchParams.set('room', room);
      history.replaceState(null, '', u.toString());
    } catch (_) {}
    clearAllPeers();
    connect();
    copyInvite(`🔒 Private table #${room} copied`);
  });

  joinBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    joinBtn.blur();
    const list = [...peers.values()];
    if (!list.length) return;
    const p = list[peerCycle % list.length];
    peerCycle++;
    if (p.toy) switchToyRemote(p.toy);
    if (p.feel) switchFeelRemote(p.feel);
    showToast(`✨ Synced table with ${p.handle}`);
  });

  // ---- 3D Peer Cursors & Squish Ripples
  const cursorGeo = new THREE.SphereGeometry(0.11, 20, 16);
  const ringGeo = new THREE.RingGeometry(0.14, 0.21, 28);

  function createPeer(id, pHandle, pColor) {
    const color = pColor || colorForId(id);
    const group = new THREE.Group();
    const orb = new THREE.Mesh(
      cursorGeo,
      new THREE.MeshPhysicalMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.35,
        roughness: 0.25,
        transparent: true,
        opacity: 0.88,
      })
    );
    const halo = new THREE.Mesh(
      ringGeo,
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.65, side: THREE.DoubleSide, depthWrite: false })
    );
    halo.rotation.x = -Math.PI / 2;
    group.add(orb, halo);

    let tag = null;
    if (!hideTags) {
      tag = makeNameSprite(pHandle || id.slice(0, 8), color);
      group.add(tag.sprite);
    }

    group.visible = false;
    scene.add(group);

    const peer = {
      id,
      handle: pHandle || id.slice(0, 10),
      color,
      group,
      orb,
      halo,
      tag,
      targetPos: new THREE.Vector3(0, 0.9, 0),
      active: false,
      toy: null,
      feel: null,
      playing: false,
      lastSeen: performance.now(),
    };
    peers.set(id, peer);
    updateBar();
    return peer;
  }

  function removePeer(id) {
    const p = peers.get(id);
    if (!p) return;
    scene.remove(p.group);
    p.orb.material.dispose();
    p.halo.material.dispose();
    if (p.tag) { p.tag.tex.dispose(); p.tag.mat.dispose(); }
    peers.delete(id);
    updateBar();
  }

  function clearAllPeers() {
    for (const id of [...peers.keys()]) removePeer(id);
  }

  function spawnRipple(x, y, z, color = '#ff8fab') {
    for (let k = 0; k < 2; k++) {
      const mat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.85 - k * 0.25,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(new THREE.RingGeometry(0.08, 0.16, 32), mat);
      mesh.position.set(x, y + 0.04, z);
      mesh.rotation.x = -Math.PI / 2;
      mesh.renderOrder = 25;
      scene.add(mesh);
      ripples.push({ mesh, age: -k * 0.12, life: 1.05 });
    }
  }

  function applyPeerState(p, s) {
    p.lastSeen = performance.now();
    if (typeof s.toy === 'string') p.toy = s.toy;
    if (typeof s.feel === 'string') p.feel = s.feel;
    if (typeof s.playing === 'boolean') p.playing = s.playing;
    if (typeof s.active === 'boolean') p.active = s.active;
    if (Number.isFinite(s.x) && Number.isFinite(s.y) && Number.isFinite(s.z)) {
      p.targetPos.set(s.x, s.y, s.z);
    }
  }

  function handleIncoming(msg) {
    if (!msg || typeof msg !== 'object') return;
    if (msg.t === 'room_init' && msg.players) {
      for (const [id, info] of Object.entries(msg.players)) {
        if (!id || id === uid) continue;
        const p = peers.get(id) || createPeer(id, info.handle, info.color);
        if (info.state) applyPeerState(p, info.state);
      }
      return;
    }
    if (msg.t === 'peers' && Array.isArray(msg.peers)) {
      for (const info of msg.peers) {
        const id = info.uid || info.peerId || info.id;
        if (!id || id === uid) continue;
        const p = peers.get(id) || createPeer(id, info.handle, info.color);
        if (info.state) applyPeerState(p, info.state);
      }
      return;
    }
    if (msg.t === 'peer_join' && msg.player) {
      const id = msg.player.peerId || msg.player.uid;
      if (id && id !== uid && !peers.has(id)) {
        createPeer(id, msg.player.handle, msg.player.color);
      }
      return;
    }
    if (msg.t === 'peer_leave' || msg.t === 'leave' || msg.t === 'bye') {
      const id = msg.peerId || msg.uid;
      if (id) removePeer(id);
      return;
    }
    if (msg.t === 'state') {
      const id = msg.peerId || msg.uid;
      if (!id || id === uid) return;
      const p = peers.get(id) || createPeer(id, msg.handle, msg.color);
      if (msg.state) applyPeerState(p, msg.state);
      return;
    }
    if (msg.t === 'event') {
      const from = msg.from || msg.uid || msg.peerId;
      if (from === uid) return;
      const kind = msg.kind || msg.name;
      const payload = msg.payload || msg;
      const peer = from ? peers.get(from) : null;
      const who = peer?.handle || msg.handle || 'Friend';
      const color = peer?.color || '#ff8fab';
      const st = getState();

      if (kind === 'squish') {
        peerSquishTotal++;
        updateBar();
        if (st.playing && (!payload.toy || payload.toy === st.toy)) {
          const x = Number(payload.x || 0), y = Number(payload.y || 0.8), z = Number(payload.z || 0);
          spawnRipple(x, y, z, color);
          onRemoteSquish?.(x, y, z);
        }
      } else if (kind === 'toy' && payload.toy) {
        if (peer) peer.toy = payload.toy;
        if (st.playing && st.toy !== payload.toy) {
          switchToyRemote(payload.toy);
          showToast(`🧸 ${who} switched to ${payload.label || payload.toy}`);
        }
      } else if (kind === 'feel' && payload.feel) {
        if (peer) peer.feel = payload.feel;
        if (st.playing && st.feel !== payload.feel) {
          switchFeelRemote(payload.feel);
          showToast(`✨ ${who} switched material: ${payload.feel}`);
        }
      }
    }
  }

  function sendPacket(packet) {
    if (ws && ws.readyState === WebSocket.OPEN) {
      try { ws.send(JSON.stringify(packet)); } catch (_) {}
    }
    if (bc) {
      try { bc.postMessage({ ...packet, uid, peerId: uid, handle }); } catch (_) {}
    }
  }

  function connect() {
    clearTimeout(reconnectTimer);
    clearInterval(pingTimer);
    if (ws) { try { ws.onclose = null; ws.close(); } catch (_) {} ws = null; }
    if (bc) { try { bc.close(); } catch (_) {} bc = null; }

    try {
      bc = new BroadcastChannel(`clay-game:${GAME_SLUG}:${room}`);
      bc.onmessage = (e) => handleIncoming(e.data);
    } catch (_) {}

    const url = `${wsBase}/ws/game/${GAME_SLUG}/${encodeURIComponent(room)}?mode=owner&uid=${encodeURIComponent(uid)}&handle=${encodeURIComponent(handle)}`;
    try {
      ws = new WebSocket(url);
      ws.onopen = () => {
        connected = true;
        reconnectMs = 1000;
        updateBar();
        pingTimer = setInterval(() => {
          if (ws && ws.readyState === WebSocket.OPEN) {
            try { ws.send(JSON.stringify({ t: 'ping' })); } catch (_) {}
          }
        }, 20000);
      };
      ws.onmessage = (e) => {
        try { handleIncoming(JSON.parse(e.data)); } catch (_) {}
      };
      ws.onclose = () => {
        connected = false;
        updateBar();
        clearInterval(pingTimer);
        reconnectTimer = setTimeout(connect, reconnectMs);
        reconnectMs = Math.min(15000, reconnectMs * 1.6);
      };
      ws.onerror = () => {};
    } catch (_) {
      connected = false;
      updateBar();
    }
  }

  window.addEventListener('beforeunload', () => {
    if (bc) { try { bc.postMessage({ t: 'bye', uid, peerId: uid }); } catch (_) {} }
  });

  connect();
  updateBar();

  return {
    notifySquish(pt, toy, tool) {
      localSquishTotal++;
      updateBar();
      const x = Math.round((pt?.x || 0) * 100) / 100;
      const y = Math.round((pt?.y || 0.8) * 100) / 100;
      const z = Math.round((pt?.z || 0) * 100) / 100;
      spawnRipple(x, y, z, '#ff8fab');
      sendPacket({ t: 'event', name: 'squish', kind: 'squish', payload: { x, y, z, toy, tool } });
    },
    notifyToy(toy, label) {
      sendPacket({ t: 'event', name: 'toy', kind: 'toy', payload: { toy, label } });
    },
    notifyFeel(feel) {
      sendPacket({ t: 'event', name: 'feel', kind: 'feel', payload: { feel } });
    },
    update(dt, t) {
      const now = performance.now();
      const st = getState();
      if (now - lastSend > 66) {
        lastSend = now;
        sendPacket({
          t: 'state',
          state: {
            toy: st.toy,
            feel: st.feel,
            tool: st.tool,
            playing: st.playing,
            active: st.active,
            x: Math.round((st.x || 0) * 100) / 100,
            y: Math.round((st.y || 0.8) * 100) / 100,
            z: Math.round((st.z || 0) * 100) / 100,
          },
        });
      }

      for (const [id, p] of peers) {
        if (now - p.lastSeen > 18000) {
          removePeer(id);
          continue;
        }
        const sameToy = st.playing && p.playing && (!p.toy || p.toy === st.toy);
        p.group.visible = sameToy;
        if (!sameToy) continue;
        p.group.position.lerp(p.targetPos, 1 - Math.exp(-dt * 14));
        const s = p.active ? 1.35 + Math.sin(t * 14) * 0.12 : 0.9;
        p.orb.scale.setScalar(s);
        p.halo.scale.setScalar(p.active ? 1.5 + Math.sin(t * 10) * 0.2 : 1.0);
        p.halo.rotation.z = t * 1.6;
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.age += dt;
        if (r.age < 0) continue;
        const f = r.age / r.life;
        if (f >= 1) {
          scene.remove(r.mesh);
          r.mesh.geometry.dispose();
          r.mesh.material.dispose();
          ripples.splice(i, 1);
        } else {
          r.mesh.scale.setScalar(1 + f * 6.5);
          r.mesh.material.opacity = (1 - f) * 0.78;
        }
      }
    },
  };
}
