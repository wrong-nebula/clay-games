/**
 * Clay real-time co-op multiplayer for Zombie Survival FPS (apoorvdarshan/zombie-game, MIT).
 * Connects to Clay's GameRoomDO (/ws/game/zombie-fps/<room>) + BroadcastChannel.
 * Renders co-op squad survivors with tactical armor, held rifle/machinegun, walk animation,
 * live muzzle flashes, glowing bullet tracers, and co-op zombie assist damage.
 */
(function () {
  const EXP_ID = 'zombie_fps';
  const GAME_SLUG = 'zombie-fps';
  const ROOM_RE = /^[a-zA-Z0-9_-]{2,48}$/;
  const DEFAULT_COLORS = [
    '#FF6B4A', '#38BDF8', '#34D399', '#FBBF24',
    '#A78BFA', '#F472B6', '#22D3EE', '#FB7185',
  ];

  function sanitizeRoom(raw) {
    const clean = String(raw || '').trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 48);
    return ROOM_RE.test(clean) ? clean : 'public';
  }
  function randomRoomCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let out = 'ZMB';
    for (let i = 0; i < 4; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return out;
  }
  function getOrCreatePeerId() {
    try {
      const existing = sessionStorage.getItem('clay.mp.peer');
      if (existing && /^[a-zA-Z0-9_-]{6,64}$/.test(existing)) return existing;
      const fresh = 'p_' + (crypto.randomUUID
        ? crypto.randomUUID().replace(/-/g, '').slice(0, 12)
        : Math.random().toString(36).slice(2, 14));
      sessionStorage.setItem('clay.mp.peer', fresh);
      return fresh;
    } catch {
      return 'p_' + Math.random().toString(36).slice(2, 12);
    }
  }
  function resolveHandle(params) {
    const q = params.get('handle');
    if (q && q.trim()) return q.trim().replace(/^@/, '').slice(0, 24);
    try {
      const s = localStorage.getItem('clay.mp.handle');
      if (s && s.trim()) return s.trim().slice(0, 24);
    } catch {}
    return 'squad_' + Math.floor(100 + Math.random() * 900);
  }
  function resolveWsBase(params) {
    const o = params.get('ws');
    if (o && /^wss?:\/\//i.test(o.trim())) return o.trim().replace(/\/+$/, '');
    if (location.hostname === 'clay.now' || location.hostname.endsWith('.clay.now')) {
      return 'wss://' + location.host;
    }
    return 'wss://clay.now';
  }

  function makeTagTexture(handle, color, sub) {
    const cv = document.createElement('canvas');
    cv.width = 256;
    cv.height = sub ? 72 : 56;
    const ctx = cv.getContext('2d');
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = 'rgba(10, 14, 22, 0.86)';
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(6, 6, cv.width - 12, cv.height - 12, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(24, sub ? 27 : 28, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 20px system-ui, -apple-system, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText(('@' + handle).slice(0, 15), 38, sub ? 27 : 28);

    if (sub) {
      ctx.fillStyle = '#fca5a5';
      ctx.font = '600 14px ui-monospace, SFMono-Regular, monospace';
      ctx.fillText(sub, 38, 50);
    }

    const tex = new THREE.CanvasTexture(cv);
    return tex;
  }

  function injectStyles() {
    if (document.getElementById('clay-mp-style')) return;
    const style = document.createElement('style');
    style.id = 'clay-mp-style';
    style.textContent = `
      #clay-mp-bar {
        position: fixed; top: 12px; left: 50%; transform: translateX(-50%); z-index: 2000;
        display: inline-flex; align-items: center; gap: 6px; white-space: nowrap;
        padding: 5px 8px 5px 10px; border-radius: 999px;
        background: rgba(12, 16, 24, 0.86); color: #f8fafc;
        border: 1px solid rgba(255,255,255,0.18);
        backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
        font: 500 12px/1.2 system-ui, -apple-system, sans-serif;
        box-shadow: 0 4px 18px rgba(0,0,0,0.45);
        user-select: none;
      }
      #clay-mp-bar button[hidden] { display: none; }
      #clay-mp-bar .dot { width: 8px; height: 8px; border-radius: 50%; background: #94a3b8; flex-shrink: 0; }
      #clay-mp-bar .dot.live { background: #34d399; box-shadow: 0 0 8px #34d399; }
      #clay-mp-bar .dot.local { background: #fbbf24; box-shadow: 0 0 8px #fbbf24; }
      #clay-mp-bar .room-code {
        font: 600 11px ui-monospace, SFMono-Regular, monospace;
        color: #fca5a5; padding: 2px 6px; border-radius: 999px;
        background: rgba(239, 68, 68, 0.22);
      }
      #clay-mp-bar button {
        border: 0; border-radius: 999px; padding: 4px 9px;
        background: rgba(255,255,255,0.12); color: #f8fafc;
        font: 600 11px system-ui, -apple-system, sans-serif;
        cursor: pointer; transition: background 0.15s;
      }
      #clay-mp-bar button:hover { background: rgba(255,255,255,0.24); }
      #clay-mp-bar button.primary { background: #e8a44a; color: #111318; }
      #clay-mp-bar button.primary:hover { background: #f2b766; }
      #clay-mp-toast {
        position: fixed; top: 54px; left: 50%; transform: translateX(-50%); z-index: 2000;
        display: flex; flex-direction: column; gap: 6px; align-items: center;
        pointer-events: none;
      }
      .clay-mp-toast-item {
        padding: 6px 12px; border-radius: 10px;
        background: rgba(12, 16, 24, 0.9); color: #f8fafc;
        border: 1px solid rgba(255,255,255,0.16);
        font: 500 12px/1.35 system-ui, -apple-system, sans-serif;
        box-shadow: 0 6px 18px rgba(0,0,0,0.45);
      }
    `;
    document.head.appendChild(style);
  }

  function createClayZombieMultiplayer() {
    injectStyles();
    const params = new URLSearchParams(location.search);
    const peerId = getOrCreatePeerId();
    const handle = resolveHandle(params);
    const wsBase = resolveWsBase(params);
    const hideTags = params.get('notags') === '1';
    let roomCode = sanitizeRoom(params.get('room'));

    let activeScene = null;
    const peers = new Map();
    const tracers = [];
    let ws = null;
    let bc = null;
    let wsOpen = false;
    let pingTimer = 0;
    let retryTimer = 0;
    let retries = 0;
    let sendAccum = 0;

    const bar = document.createElement('div');
    bar.id = 'clay-mp-bar';
    bar.innerHTML = `
      <span class="dot" id="clay-mp-dot"></span>
      <span id="clay-mp-count">1 survivor</span>
      <span class="room-code" id="clay-mp-room">#${roomCode}</span>
      <button type="button" class="primary" id="clay-mp-invite" title="Copy Clay co-op invite link">Invite</button>
      <button type="button" id="clay-mp-new" title="Create private squad room">Private</button>
      <button type="button" id="clay-mp-tp" hidden title="Spawn beside your squad">Join squad</button>
    `;
    bar.addEventListener('mousedown', (e) => e.stopPropagation());
    bar.addEventListener('pointerdown', (e) => e.stopPropagation());
    bar.addEventListener('click', (e) => e.stopPropagation());
    document.body.appendChild(bar);

    const toastBox = document.createElement('div');
    toastBox.id = 'clay-mp-toast';
    document.body.appendChild(toastBox);

    const dotEl = bar.querySelector('#clay-mp-dot');
    const countEl = bar.querySelector('#clay-mp-count');
    const roomEl = bar.querySelector('#clay-mp-room');
    const tpBtn = bar.querySelector('#clay-mp-tp');
    let latestCtrl = null;
    let autoJoined = false;
    let elapsed = 0;
    let prevPosX = null;
    let prevPosZ = null;

    function toast(text) {
      const item = document.createElement('div');
      item.className = 'clay-mp-toast-item';
      item.textContent = text;
      toastBox.appendChild(item);
      setTimeout(() => item.remove(), 4000);
    }

    function updateHud() {
      const total = peers.size + 1;
      countEl.textContent = total === 1 ? '1 survivor' : `${total} survivors`;
      roomEl.textContent = `#${roomCode}`;
      dotEl.className = wsOpen ? 'dot live' : 'dot local';
      tpBtn.hidden = peers.size === 0;
    }

    function teleportToSquad() {
      if (!latestCtrl) return false;
      for (const p of peers.values()) {
        if (!p.hasPose) continue;
        const obj = latestCtrl.getObject();
        const sx = p.targetX + Math.cos(p.targetYaw) * 2.4;
        const sz = p.targetZ - Math.sin(p.targetYaw) * 2.4;
        obj.position.set(sx, obj.position.y, sz);
        toast(`Joined @${p.handle}'s squad`);
        return true;
      }
      return false;
    }

    tpBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      e.currentTarget.blur();
      teleportToSquad();
    });

    async function copyInvite(msg) {
      const url = `https://clay.now/?exp=${EXP_ID}&room=${encodeURIComponent(roomCode)}`;
      try {
        await navigator.clipboard.writeText(url);
        toast(`${msg || 'Squad invite copied!'} (#${roomCode})`);
      } catch {
        window.prompt('Share this co-op link:', url);
      }
    }

    bar.querySelector('#clay-mp-invite').addEventListener('click', (e) => {
      e.stopPropagation();
      e.currentTarget.blur();
      copyInvite('Squad invite link copied!');
    });

    bar.querySelector('#clay-mp-new').addEventListener('click', (e) => {
      e.stopPropagation();
      e.currentTarget.blur();
      roomCode = randomRoomCode();
      const u = new URL(location.href);
      u.searchParams.set('room', roomCode);
      history.replaceState(null, '', u.toString());
      connect();
      copyInvite('Private squad room created!');
    });

    function buildSurvivorMesh(pHandle, color) {
      const root = new THREE.Group();
      const body = new THREE.Group();
      root.add(body);

      const suitMat = new THREE.MeshStandardMaterial({ color: 0x262d38, roughness: 0.78, metalness: 0.15 });
      const armorMat = new THREE.MeshStandardMaterial({ color: 0x1b2029, roughness: 0.65, metalness: 0.35 });
      const accentMat = new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.3, roughness: 0.45 });
      const gunMat = new THREE.MeshStandardMaterial({ color: 0x15181e, roughness: 0.4, metalness: 0.7 });
      const skinMat = new THREE.MeshStandardMaterial({ color: 0xd9b89c, roughness: 0.75 });

      const makeLeg = (sx) => {
        const hip = new THREE.Object3D();
        hip.position.set(sx * 0.16, 0.92, 0);
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.08, 0.86, 8), suitMat);
        leg.position.y = -0.43;
        const boot = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.32), armorMat);
        boot.position.set(0, -0.86, -0.06);
        hip.add(leg, boot);
        body.add(hip);
        return hip;
      };
      const legL = makeLeg(-1);
      const legR = makeLeg(1);

      const torso = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.72, 0.32), armorMat);
      torso.position.set(0, 1.28, 0);
      body.add(torso);

      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.11, 0.34), accentMat);
      stripe.position.set(0, 1.44, 0);
      body.add(stripe);

      // Head + tactical helmet + glowing visor
      const head = new THREE.Group();
      head.position.set(0, 1.78, 0);
      const skull = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 10), skinMat);
      const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.20, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.6), armorMat);
      helmet.position.y = 0.03;
      const visor = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.08, 0.12), accentMat);
      visor.position.set(0, 0.02, -0.14);
      head.add(skull, helmet, visor);
      body.add(head);

      // Weapon arm pivot (tracks aim pitch)
      const gunPivot = new THREE.Group();
      gunPivot.position.set(0.28, 1.42, -0.14);
      const armR = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.52, 8), suitMat);
      armR.rotation.x = Math.PI / 2;
      armR.position.set(0, -0.02, -0.2);
      const receiver = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.14, 0.65), gunMat);
      receiver.position.set(0, 0.02, -0.42);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.52, 8), gunMat);
      barrel.rotation.x = Math.PI / 2;
      barrel.position.set(0, 0.04, -0.82);
      const muzzleFlash = new THREE.Mesh(
        new THREE.SphereGeometry(0.14, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xffc845 }),
      );
      muzzleFlash.position.set(0, 0.04, -1.12);
      muzzleFlash.visible = false;
      gunPivot.add(armR, receiver, barrel, muzzleFlash);
      body.add(gunPivot);

      // Support left arm
      const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.54, 8), suitMat);
      armL.position.set(-0.24, 1.38, -0.22);
      armL.rotation.set(Math.PI / 2.2, 0, -0.35);
      body.add(armL);

      const labelTex = makeTagTexture(pHandle, color);
      const labelMat = new THREE.SpriteMaterial({ map: labelTex, transparent: true, depthTest: false, depthWrite: false });
      const label = new THREE.Sprite(labelMat);
      label.position.set(0, 2.35, 0);
      label.scale.set(1.5, 0.34, 1);
      label.renderOrder = 25;
      label.visible = !hideTags;
      root.add(label);

      root.visible = false;
      if (activeScene) activeScene.add(root);

      return {
        root,
        body,
        head,
        legL,
        legR,
        gunPivot,
        muzzleFlash,
        flashTimer: 0,
        label,
        labelTex,
        handle: pHandle,
        color,
        targetX: 0,
        targetZ: 0,
        targetYaw: 0,
        targetPitch: 0,
        walkPhase: 0,
        hasPose: false,
        lastSeen: performance.now(),
        dispose() {
          if (root.parent) root.parent.remove(root);
          labelTex.dispose();
          labelMat.dispose();
        },
      };
    }

    function ensurePeer(id, pHandle, color) {
      if (!id || id === peerId) return null;
      let p = peers.get(id);
      if (!p) {
        const c = color || DEFAULT_COLORS[peers.size % DEFAULT_COLORS.length];
        p = buildSurvivorMesh(pHandle || 'survivor', c);
        peers.set(id, p);
        updateHud();
      } else if (activeScene && !p.root.parent) {
        activeScene.add(p.root);
      }
      p.lastSeen = performance.now();
      return p;
    }

    function removePeer(id) {
      const p = peers.get(id);
      if (!p) return;
      p.dispose();
      peers.delete(id);
      updateHud();
    }

    function spawnRemoteShot(peer, ox, oy, oz, dx, dy, dz) {
      if (peer) {
        peer.flashTimer = 0.08;
        peer.muzzleFlash.visible = true;
      }
      if (!activeScene) return;
      const start = new THREE.Vector3(ox, oy, oz);
      const dir = new THREE.Vector3(dx, dy, dz).normalize();
      const end = start.clone().addScaledVector(dir, 36);
      const geo = new THREE.BufferGeometry().setFromPoints([start, end]);
      const mat = new THREE.LineBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0.9 });
      const line = new THREE.Line(geo, mat);
      activeScene.add(line);
      tracers.push({ line, geo, mat, life: 0.09 });

      // Co-op assist: if teammate's shot ray passes close to a local zombie, damage it!
      if (typeof zombies !== 'undefined' && Array.isArray(zombies)) {
        const ray = new THREE.Ray(start, dir);
        const tmp = new THREE.Vector3();
        for (let i = zombies.length - 1; i >= 0; i--) {
          const z = zombies[i];
          if (!z || !z.position || z.userData?.isDead) continue;
          tmp.copy(z.position);
          tmp.y += 1.2;
          if (ray.distanceToPoint(tmp) < 1.15 && start.distanceTo(tmp) < 42) {
            if (z.userData && typeof z.userData.health === 'number') {
              z.userData.health -= 1;
              if (z.userData.health <= 0 && typeof killZombie === 'function') {
                try { killZombie(z, i); } catch {}
              }
            }
            break;
          }
        }
      }
    }

    function applyState(id, st, pHandle, color) {
      const p = ensurePeer(id, pHandle, color);
      if (!p || typeof st.x !== 'number' || typeof st.z !== 'number') return;
      p.targetX = st.x;
      p.targetZ = st.z;
      p.vx = typeof st.vx === 'number' ? st.vx : 0;
      p.vz = typeof st.vz === 'number' ? st.vz : 0;
      p.targetYaw = typeof st.yaw === 'number' ? st.yaw : p.targetYaw;
      p.targetPitch = typeof st.pitch === 'number' ? st.pitch : 0;
      p.hp = typeof st.hp === 'number' ? st.hp : 100;
      p.kills = typeof st.k === 'number' ? st.k : 0;
      p.weapon = typeof st.w === 'string' ? st.w : 'rifle';
      p.packetElapsed = elapsed;
      if (!p.hasPose) {
        p.root.position.set(p.targetX, 0, p.targetZ);
        p.root.rotation.y = p.targetYaw;
        p.hasPose = true;
        if (!autoJoined && params.get('room') && latestCtrl) {
          autoJoined = true;
          teleportToSquad();
        }
      }
      p.lastSeen = performance.now();
    }

    function sendRaw(obj) {
      const str = JSON.stringify(obj);
      if (ws && ws.readyState === WebSocket.OPEN) {
        try { ws.send(str); } catch {}
      }
      if (bc) {
        try { bc.postMessage({ ...obj, _from: peerId, _handle: handle }); } catch {}
      }
    }

    function connect() {
      clearTimeout(retryTimer);
      clearInterval(pingTimer);
      if (ws) { try { ws.close(); } catch {} ws = null; }
      if (bc) { try { bc.close(); } catch {} bc = null; }
      for (const id of [...peers.keys()]) removePeer(id);
      wsOpen = false;
      updateHud();

      if (typeof BroadcastChannel !== 'undefined') {
        bc = new BroadcastChannel(`clay-game:${GAME_SLUG}:${roomCode}`);
        bc.onmessage = (ev) => {
          const d = ev.data;
          if (!d || d._from === peerId) return;
          if (d.t === 'state' && d.state) applyState(String(d._from), d.state, String(d._handle || 'survivor'));
          else if (d.t === 'event' && d.name === 'shoot' && d.payload) {
            const o = d.payload.o, dir = d.payload.d;
            if (Array.isArray(o) && Array.isArray(dir)) {
              spawnRemoteShot(peers.get(String(d._from)), o[0], o[1], o[2], dir[0], dir[1], dir[2]);
            }
          } else if (d.t === 'bye') removePeer(String(d._from));
        };
      }

      const wsUrl = `${wsBase}/ws/game/${GAME_SLUG}/${encodeURIComponent(roomCode)}?mode=owner&uid=${encodeURIComponent(peerId)}&handle=${encodeURIComponent(handle)}`;
      try {
        const sock = new WebSocket(wsUrl);
        ws = sock;
        sock.onopen = () => {
          if (ws !== sock) return;
          wsOpen = true;
          retries = 0;
          updateHud();
          pingTimer = setInterval(() => {
            if (sock.readyState === WebSocket.OPEN) {
              try { sock.send(JSON.stringify({ t: 'ping' })); } catch {}
            }
          }, 20000);
        };
        sock.onmessage = (ev) => {
          if (ws !== sock || typeof ev.data !== 'string') return;
          let msg;
          try { msg = JSON.parse(ev.data); } catch { return; }
          if (msg.t === 'room_init' && msg.players) {
            for (const [id, raw] of Object.entries(msg.players)) {
              if (id === peerId) continue;
              ensurePeer(id, raw.handle, raw.color);
              if (raw.state) applyState(id, raw.state, raw.handle, raw.color);
            }
            updateHud();
          } else if (msg.t === 'peer_join' && msg.player) {
            ensurePeer(msg.player.peerId, msg.player.handle, msg.player.color);
            toast(`🔫 @${msg.player.handle} joined the squad`);
          } else if (msg.t === 'peer_leave' && msg.peerId) {
            const left = peers.get(msg.peerId);
            if (left) toast(`@${left.handle} left the squad`);
            removePeer(msg.peerId);
          } else if (msg.t === 'state' && msg.peerId && msg.state) {
            applyState(msg.peerId, msg.state);
          } else if (msg.t === 'event' && msg.from && msg.from !== peerId && msg.name === 'shoot' && msg.payload) {
            const o = msg.payload.o, dir = msg.payload.d;
            if (Array.isArray(o) && Array.isArray(dir)) {
              spawnRemoteShot(peers.get(msg.from), o[0], o[1], o[2], dir[0], dir[1], dir[2]);
            }
          }
        };
        sock.onclose = () => {
          if (ws !== sock) return;
          wsOpen = false;
          clearInterval(pingTimer);
          updateHud();
          const delay = Math.min(15000, 1000 * Math.pow(1.6, Math.min(retries++, 6)));
          retryTimer = setTimeout(connect, delay);
        };
        sock.onerror = () => {};
      } catch {
        wsOpen = false;
        updateHud();
      }
    }

    connect();
    window.addEventListener('beforeunload', () => {
      if (bc) { try { bc.postMessage({ t: 'bye', _from: peerId }); } catch {} }
    });

    let lastUpdate = performance.now();
    const _dir = new THREE.Vector3();

    return {
      attachScene(sc) {
        activeScene = sc;
        for (const p of peers.values()) {
          if (!p.root.parent) activeScene.add(p.root);
        }
      },
      notifyShoot(pos, dir, weapon) {
        sendRaw({
          t: 'event',
          name: 'shoot',
          payload: {
            o: [Math.round(pos.x * 100) / 100, Math.round(pos.y * 100) / 100, Math.round(pos.z * 100) / 100],
            d: [Math.round(dir.x * 1000) / 1000, Math.round(dir.y * 1000) / 1000, Math.round(dir.z * 1000) / 1000],
            w: weapon || 'rifle',
          },
        });
      },
      update(sc, cam, ctrl, stateName, weaponName) {
        if (sc && activeScene !== sc) this.attachScene(sc);
        if (ctrl) latestCtrl = ctrl;
        const now = performance.now();
        const dt = Math.min(0.1, Math.max(0.001, (now - lastUpdate) / 1000));
        lastUpdate = now;
        elapsed += dt;

        if (ctrl && cam && stateName === 'playing') {
          sendAccum += dt;
          if (sendAccum >= 0.05) {
            const sendDt = sendAccum;
            sendAccum = 0;
            const pos = ctrl.getObject().position;
            const vx = prevPosX === null ? 0 : (pos.x - prevPosX) / sendDt;
            const vz = prevPosZ === null ? 0 : (pos.z - prevPosZ) / sendDt;
            prevPosX = pos.x;
            prevPosZ = pos.z;
            cam.getWorldDirection(_dir);
            const yaw = Math.atan2(-_dir.x, -_dir.z);
            const pitch = Math.asin(Math.max(-1, Math.min(1, _dir.y)));
            const hp = typeof playerHealth === 'number' ? Math.round(playerHealth) : 100;
            const kills = typeof zombiesKilled === 'number' ? zombiesKilled : 0;
            sendRaw({
              t: 'state',
              state: {
                x: Math.round(pos.x * 100) / 100,
                z: Math.round(pos.z * 100) / 100,
                vx: Math.round(vx * 100) / 100,
                vz: Math.round(vz * 100) / 100,
                yaw: Math.round(yaw * 1000) / 1000,
                pitch: Math.round(pitch * 1000) / 1000,
                w: weaponName || 'rifle',
                hp,
                k: kills,
              },
            });
          }
        }

        const k = 1 - Math.exp(-dt * 14);
        for (const [id, peer] of peers) {
          if (now - peer.lastSeen > 18000) {
            removePeer(id);
            continue;
          }
          peer.root.visible = peer.hasPose;
          if (!peer.hasPose) continue;

          const px = peer.root.position.x;
          const pz = peer.root.position.z;
          const age = Math.max(0, Math.min(0.22, elapsed - (peer.packetElapsed || 0)));
          const predX = peer.targetX + (peer.vx || 0) * age;
          const predZ = peer.targetZ + (peer.vz || 0) * age;
          peer.root.position.x += (peer.vx || 0) * dt * 0.6;
          peer.root.position.z += (peer.vz || 0) * dt * 0.6;
          peer.root.position.x += (predX - peer.root.position.x) * k;
          peer.root.position.z += (predZ - peer.root.position.z) * k;

          let dyaw = peer.targetYaw - peer.root.rotation.y;
          while (dyaw > Math.PI) dyaw -= Math.PI * 2;
          while (dyaw < -Math.PI) dyaw += Math.PI * 2;
          peer.root.rotation.y += dyaw * k;

          const speed = Math.hypot(peer.root.position.x - px, peer.root.position.z - pz) / dt;
          if (speed > 0.25) {
            peer.walkPhase += dt * Math.min(14, speed * 2.4);
            const swing = Math.sin(peer.walkPhase) * 0.55;
            peer.legL.rotation.x = swing;
            peer.legR.rotation.x = -swing;
          } else {
            peer.legL.rotation.x *= 1 - k;
            peer.legR.rotation.x *= 1 - k;
          }

          peer.head.rotation.x += (peer.targetPitch * 0.6 - peer.head.rotation.x) * k;
          peer.gunPivot.rotation.x += (peer.targetPitch - peer.gunPivot.rotation.x) * k;
          peer.gunPivot.scale.z = peer.weapon === 'machinegun' ? 1.35 : 1.0;

          if (peer.flashTimer > 0) {
            peer.flashTimer -= dt;
            if (peer.flashTimer <= 0) peer.muzzleFlash.visible = false;
          }
          const sub = `${peer.hp ?? 100} HP · ${peer.kills ?? 0} kills`;
          if (sub !== peer.lastSub) {
            peer.lastSub = sub;
            const nextTex = makeTagTexture(peer.handle, peer.color, sub);
            peer.label.material.map = nextTex;
            peer.label.material.needsUpdate = true;
            peer.labelTex.dispose();
            peer.labelTex = nextTex;
            peer.label.scale.set(1.5, 0.42, 1);
          }
          peer.label.visible = !hideTags;
        }

        for (let i = tracers.length - 1; i >= 0; i--) {
          const tr = tracers[i];
          tr.life -= dt;
          if (tr.life <= 0) {
            if (tr.line.parent) tr.line.parent.remove(tr.line);
            tr.geo.dispose();
            tr.mat.dispose();
            tracers.splice(i, 1);
          }
        }
      },
    };
  }

  window.__clayMp = createClayZombieMultiplayer();
})();
