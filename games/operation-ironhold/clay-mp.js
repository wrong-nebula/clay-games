(() => {
  const SLUG = 'operation-ironhold';
  const EXP_ID = 'operation_ironhold';
  const STALE_MS = 18000;
  const SEND_MS = 75;
  const PING_MS = 20000;
  const PALETTE = [0xffb340, 0x35e6ff, 0x7ee081, 0xff6b6b, 0xc084fc, 0xfacc15];
  const WEAPON_NAMES = ['M4', 'KS-12', 'P-9', 'SR-7'];

  const params = new URLSearchParams(window.location.search);
  const uid = (() => {
    const u = params.get('uid')?.trim();
    if (u) return u.slice(0, 32);
    try {
      const s = localStorage.getItem('clay.mp.uid');
      if (s) return s;
      const f = 'op_' + Math.random().toString(36).slice(2, 10);
      localStorage.setItem('clay.mp.uid', f);
      return f;
    } catch {
      return 'op_' + Math.random().toString(36).slice(2, 10);
    }
  })();
  const handle = (params.get('handle')?.trim() || `Ops-${uid.slice(-4).toUpperCase()}`).slice(0, 20);
  let room = (params.get('room')?.trim() || 'public').slice(0, 32);
  const customWs = params.get('ws')?.trim() || null;

  function hashColor(id) {
    let h = 2166136261;
    for (let i = 0; i < id.length; i++) {
      h ^= id.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return PALETTE[Math.abs(h) % PALETTE.length];
  }

  function randomRoom() {
    const cs = 'abcdefghjkmnpqrstuvwxyz23456789';
    let s = '';
    for (let i = 0; i < 6; i++) s += cs[Math.floor(Math.random() * cs.length)];
    return s;
  }

  function angleDiff(a, b) {
    let d = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
    if (d < -Math.PI) d += Math.PI * 2;
    return d;
  }

  const bridge = window.__IRONHOLD;
  if (!bridge || typeof THREE === 'undefined') return;
  const { scene, player, G, startGame, updateVitalsUI } = bridge;

  const peersGroup = new THREE.Group();
  peersGroup.name = 'clay-mp-soldiers';
  scene.add(peersGroup);

  const peers = new Map();
  let ws = null;
  let bc = null;
  let wsConnected = false;
  let reconnectTimer = null;
  let reconnectDelay = 2000;
  let lastSend = 0;
  let lastPing = 0;
  let lastHudSync = 0;
  let warpIndex = 0;
  let hudOpen = false;
  let localWave = 1;
  let totalScoreBonus = 0;

  const style = document.createElement('style');
  style.textContent = `
    #clay-mp-bar {
      position: fixed;
      top: 10px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 60;
      display: flex;
      align-items: center;
      gap: 7px;
      padding: 5px 10px 5px 12px;
      border-radius: 999px;
      background: rgba(8, 11, 16, 0.82);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 179, 64, 0.28);
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.5);
      color: #dfe6ec;
      font: 600 11.5px/1 "Segoe UI", Roboto, sans-serif;
      pointer-events: auto;
      user-select: none;
      white-space: nowrap;
    }
    #clay-mp-bar .cmp-dot {
      width: 8px; height: 8px; border-radius: 50%;
      background: #ffb340; box-shadow: 0 0 8px rgba(255,179,64,0.8);
    }
    #clay-mp-bar .cmp-dot.live {
      background: #7ee081; box-shadow: 0 0 8px rgba(126,224,129,0.9);
    }
    #clay-mp-bar .cmp-room {
      padding: 3px 7px; border-radius: 999px;
      background: rgba(255, 179, 64, 0.14);
      border: 1px solid rgba(255, 179, 64, 0.36);
      color: #ffcf82;
      font: 700 10.5px/1 ui-monospace, Menlo, monospace;
    }
    #clay-mp-bar .cmp-stat {
      padding: 3px 7px; border-radius: 999px;
      background: rgba(255,255,255,0.06);
      color: #c5d2de;
      font: 700 10.5px/1 ui-monospace, Menlo, monospace;
    }
    #clay-mp-bar button {
      appearance: none;
      border: 1px solid rgba(223, 230, 236, 0.2);
      background: rgba(223, 230, 236, 0.08);
      color: #eef3f7;
      padding: 4px 8px;
      border-radius: 999px;
      font: 600 11px/1.1 "Segoe UI", Roboto, sans-serif;
      cursor: pointer;
    }
    #clay-mp-bar button:hover {
      background: rgba(255, 179, 64, 0.22);
      border-color: rgba(255, 179, 64, 0.55);
    }
    #clay-mp-bar button.cmp-join {
      background: rgba(255, 179, 64, 0.16);
      border-color: rgba(255, 179, 64, 0.45);
      color: #ffd794;
    }
    #clay-mp-board {
      position: fixed;
      top: 48px;
      right: 16px;
      z-index: 59;
      min-width: 230px;
      padding: 8px 10px;
      border-radius: 10px;
      background: rgba(7, 10, 15, 0.84);
      backdrop-filter: blur(8px);
      border: 1px solid rgba(255, 179, 64, 0.26);
      color: #dfe6ec;
      font: 600 11px/1.4 ui-monospace, Menlo, monospace;
      pointer-events: auto;
      display: none;
    }
    #clay-mp-board.open { display: block; }
    #clay-mp-board .hdr {
      display: flex; justify-content: space-between;
      color: #ffb340; font-size: 10px; letter-spacing: 0.12em;
      border-bottom: 1px solid rgba(255,255,255,0.1);
      padding-bottom: 4px; margin-bottom: 5px;
    }
    #clay-mp-board .row {
      display: flex; justify-content: space-between; gap: 10px;
      padding: 2px 0;
    }
    #clay-mp-board .row.me { color: #ffcf82; }
    #clay-mp-toast {
      position: fixed;
      top: 48px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 61;
      padding: 5px 12px;
      border-radius: 999px;
      background: rgba(10, 14, 20, 0.94);
      border: 1px solid rgba(255, 179, 64, 0.5);
      color: #fff2d6;
      font: 600 11.5px/1.2 "Segoe UI", Roboto, sans-serif;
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

  const dotEl = document.createElement('span');
  dotEl.className = 'cmp-dot';
  const countEl = document.createElement('span');
  countEl.textContent = '1 online';
  const roomEl = document.createElement('span');
  roomEl.className = 'cmp-room';
  roomEl.textContent = `#${room}`;
  const statEl = document.createElement('span');
  statEl.className = 'cmp-stat';
  statEl.textContent = 'W1 · 0 PTS';

  const btnSquad = document.createElement('button');
  btnSquad.type = 'button';
  btnSquad.textContent = 'Squad';
  btnSquad.addEventListener('click', () => {
    hudOpen = !hudOpen;
    boardEl.classList.toggle('open', hudOpen);
    renderBoard();
  });

  const btnInvite = document.createElement('button');
  btnInvite.type = 'button';
  btnInvite.textContent = 'Invite';
  btnInvite.addEventListener('click', () => copyInvite());

  const btnPrivate = document.createElement('button');
  btnPrivate.type = 'button';
  btnPrivate.textContent = 'Private';
  btnPrivate.addEventListener('click', () => switchToPrivate());

  const btnJoin = document.createElement('button');
  btnJoin.type = 'button';
  btnJoin.className = 'cmp-join';
  btnJoin.textContent = 'Join friend';
  btnJoin.addEventListener('click', () => joinFriend());

  bar.append(dotEl, countEl, roomEl, statEl, btnSquad, btnInvite, btnPrivate, btnJoin);

  const boardEl = document.createElement('div');
  boardEl.id = 'clay-mp-board';

  const toastEl = document.createElement('div');
  toastEl.id = 'clay-mp-toast';

  for (const el of [bar, boardEl]) {
    for (const ev of ['mousedown', 'mouseup', 'pointerdown', 'pointerup', 'click', 'wheel', 'keydown', 'keyup']) {
      el.addEventListener(ev, (e) => e.stopPropagation());
    }
  }
  document.body.append(bar, boardEl, toastEl);

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  function inviteUrl() {
    return `https://clay.now/?exp=${EXP_ID}&room=${encodeURIComponent(room)}`;
  }

  function copyInvite() {
    const url = inviteUrl();
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(url).catch(() => {});
    showToast(`Copied invite for #${room}`);
  }

  function switchToPrivate() {
    sendBye();
    disconnect();
    clearPeers();
    room = randomRoom();
    roomEl.textContent = `#${room}`;
    try {
      const u = new URL(window.location.href);
      u.searchParams.set('room', room);
      window.history.replaceState(null, '', u.toString());
    } catch {}
    connect();
    copyInvite();
    showToast(`Private squad #${room} — invite copied`);
  }

  function joinFriend() {
    const list = Array.from(peers.values());
    if (!list.length) {
      showToast('No squadmates in room yet — click Invite!');
      return;
    }
    const peer = list[warpIndex % list.length];
    warpIndex++;
    if (!G.started || G.over) {
      try { startGame(); } catch {}
    }
    if (player.dead || player.hp <= 0) {
      player.dead = false;
      player.hp = 100;
      player.armor = 50;
      updateVitalsUI();
    }
    const side = 1.8;
    player.pos.set(
      peer.curX + Math.cos(peer.curYaw) * side,
      peer.curY,
      peer.curZ - Math.sin(peer.curYaw) * side
    );
    player.vel.set(0, 0, 0);
    player.yaw = peer.curYaw;
    showToast(`Deployed next to ${peer.handle}`);
  }

  function makeNameTagTex(name, kills, hp, accentHex) {
    const c = document.createElement('canvas');
    c.width = 320; c.height = 84;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, c.width, c.height);
    const accent = '#' + new THREE.Color(accentHex).getHexString();

    ctx.fillStyle = 'rgba(8, 12, 18, 0.85)';
    ctx.beginPath();
    ctx.roundRect(10, 10, 300, 64, 14);
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.font = '700 22px "Segoe UI", Arial, sans-serif';
    ctx.fillStyle = '#f4f7fb';
    ctx.textBaseline = 'middle';
    ctx.fillText(name.slice(0, 12), 24, 34);

    ctx.font = '700 17px ui-monospace, Menlo, monospace';
    ctx.fillStyle = '#ffb340';
    ctx.textAlign = 'right';
    ctx.fillText(`${kills}/10`, 296, 34);
    ctx.textAlign = 'left';

    const hpFrac = Math.max(0, Math.min(1, (hp ?? 100) / 100));
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.fillRect(24, 54, 272, 8);
    ctx.fillStyle = hpFrac > 0.35 ? '#7ee081' : '#ff3b30';
    ctx.fillRect(24, 54, Math.round(272 * hpFrac), 8);

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.needsUpdate = true;
    return tex;
  }

  function createWeaponMeshes(gunMat, metalMat) {
    const list = [];
    const m4 = new THREE.Group();
    const m4Body = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.13, 0.56), gunMat);
    const m4Barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.36, 6), metalMat);
    m4Barrel.rotation.x = Math.PI / 2;
    m4Barrel.position.set(0, 0.02, -0.44);
    const m4Mag = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.18, 0.08), metalMat);
    m4Mag.position.set(0, -0.11, -0.05);
    m4.add(m4Body, m4Barrel, m4Mag);
    list.push({ group: m4, muzzleZ: -0.64 });

    const sg = new THREE.Group();
    const sgBody = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.12, 0.72), gunMat);
    const sgTube = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.42, 6), metalMat);
    sgTube.rotation.x = Math.PI / 2;
    sgTube.position.set(0, 0.02, -0.45);
    sg.add(sgBody, sgTube);
    list.push({ group: sg, muzzleZ: -0.68 });

    const p9 = new THREE.Group();
    const p9Slide = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.08, 0.28), metalMat);
    const p9Grip = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.13, 0.08), gunMat);
    p9Grip.position.set(0, -0.08, 0.08);
    p9.add(p9Slide, p9Grip);
    list.push({ group: p9, muzzleZ: -0.2 });

    const sr = new THREE.Group();
    const srBody = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.13, 0.68), gunMat);
    const srBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.02, 0.62, 6), metalMat);
    srBarrel.rotation.x = Math.PI / 2;
    srBarrel.position.set(0, 0.02, -0.62);
    const srScope = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.28, 6), metalMat);
    srScope.rotation.x = Math.PI / 2;
    srScope.position.set(0, 0.11, -0.05);
    sr.add(srBody, srBarrel, srScope);
    list.push({ group: sr, muzzleZ: -0.95 });

    return list;
  }

  function createPeer(peerUid, peerHandle, init) {
    const root = new THREE.Group();
    const accent = hashColor(peerUid);

    const rigMat = new THREE.MeshStandardMaterial({ color: accent, roughness: 0.6, metalness: 0.25 });
    const armorMat = new THREE.MeshStandardMaterial({ color: 0x1b222c, roughness: 0.75, metalness: 0.2 });
    const gearMat = new THREE.MeshStandardMaterial({ color: 0x2f3947, roughness: 0.8 });
    const visorMat = new THREE.MeshBasicMaterial({ color: accent });
    const gunMat = new THREE.MeshStandardMaterial({ color: 0x12151a, roughness: 0.5, metalness: 0.6 });
    const metalMat = new THREE.MeshStandardMaterial({ color: 0x454d58, roughness: 0.35, metalness: 0.75 });

    const bodyGroup = new THREE.Group();
    root.add(bodyGroup);

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.62, 0.28), armorMat);
    torso.position.set(0, 1.15, 0);
    bodyGroup.add(torso);

    const vestStripe = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.16, 0.3), rigMat);
    vestStripe.position.set(0, 1.24, 0);
    bodyGroup.add(vestStripe);

    const helmet = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.27, 0.3), armorMat);
    helmet.position.set(0, 1.62, 0);
    bodyGroup.add(helmet);

    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.07, 0.05), visorMat);
    visor.position.set(0, 1.63, -0.15);
    bodyGroup.add(visor);

    const legGeo = new THREE.BoxGeometry(0.16, 0.8, 0.18);
    legGeo.translate(0, -0.4, 0);
    const leftLeg = new THREE.Mesh(legGeo, gearMat);
    leftLeg.position.set(-0.13, 0.84, 0);
    const rightLeg = new THREE.Mesh(legGeo, gearMat);
    rightLeg.position.set(0.13, 0.84, 0);
    bodyGroup.add(leftLeg, rightLeg);

    const aimPivot = new THREE.Group();
    aimPivot.position.set(0.26, 1.32, -0.14);
    bodyGroup.add(aimPivot);

    const weapons = createWeaponMeshes(gunMat, metalMat);
    weapons.forEach((w, i) => {
      w.group.visible = i === (init.weapon || 0);
      aimPivot.add(w.group);
    });

    const flashGroup = new THREE.Group();
    const flashMat = new THREE.MeshBasicMaterial({
      color: 0xffd26a,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const f1 = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 0.45), flashMat);
    const f2 = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 0.45), flashMat);
    f2.rotation.y = Math.PI / 2;
    const f3 = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), flashMat);
    flashGroup.add(f1, f2, f3);
    flashGroup.visible = false;
    aimPivot.add(flashGroup);

    const flashLight = new THREE.PointLight(0xffb84d, 0, 7);
    flashLight.position.set(0, 0, -0.65);
    aimPivot.add(flashLight);

    const labelKey = `${peerHandle}:${init.kills || 0}:${Math.round((init.hp ?? 100) / 10)}`;
    const spriteMat = new THREE.SpriteMaterial({
      map: makeNameTagTex(peerHandle, init.kills || 0, init.hp ?? 100, accent),
      transparent: true,
      depthTest: false,
    });
    const labelSprite = new THREE.Sprite(spriteMat);
    labelSprite.scale.set(1.65, 0.44, 1);
    labelSprite.position.set(0, 2.15, 0);
    root.add(labelSprite);

    root.position.set(init.x, init.y, init.z);
    root.rotation.y = init.yaw || 0;

    return {
      uid: peerUid,
      handle: peerHandle,
      accent,
      target: { ...init },
      curX: init.x,
      curY: init.y,
      curZ: init.z,
      curYaw: init.yaw || 0,
      curPitch: init.pitch || 0,
      walkPhase: 0,
      flashT: 0,
      recoilT: 0,
      lastShots: init.shots || 0,
      lastSeen: Date.now(),
      root,
      bodyGroup,
      aimPivot,
      leftLeg,
      rightLeg,
      weapons,
      flashGroup,
      flashLight,
      labelSprite,
      labelKey,
    };
  }

  function triggerPeerFlash(rec) {
    rec.flashT = 0.095;
    rec.recoilT = 0.12;
    const wIdx = Math.max(0, Math.min(rec.weapons.length - 1, rec.target.weapon || 0));
    const mz = rec.weapons[wIdx].muzzleZ;
    rec.flashGroup.position.set(0, 0.02, mz);
    rec.flashLight.position.set(0, 0.02, mz - 0.1);
    rec.flashGroup.rotation.z = Math.random() * Math.PI;
    rec.flashGroup.visible = true;
    rec.flashLight.intensity = 4.5;
  }

  function upsertPeer(peerUid, peerHandle, raw) {
    const x = Number(raw.x), y = Number(raw.y), z = Number(raw.z);
    if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) return;
    const st = {
      x, y, z,
      yaw: Number.isFinite(Number(raw.yaw)) ? Number(raw.yaw) : 0,
      pitch: Number.isFinite(Number(raw.pitch)) ? Number(raw.pitch) : 0,
      spd: Number.isFinite(Number(raw.spd)) ? Number(raw.spd) : 0,
      crouch: !!raw.crouch,
      weapon: Math.max(0, Math.min(3, Number(raw.weapon) || 0)),
      kills: Number(raw.kills) || 0,
      score: Number(raw.score) || 0,
      wave: Number(raw.wave) || 1,
      hp: Number.isFinite(Number(raw.hp)) ? Number(raw.hp) : 100,
      shots: Number(raw.shots) || 0,
    };

    const existing = peers.get(peerUid);
    if (!existing) {
      const rec = createPeer(peerUid, peerHandle, st);
      peers.set(peerUid, rec);
      peersGroup.add(rec.root);
      if (peers.size > 0 && !hudOpen) {
        hudOpen = true;
        boardEl.classList.add('open');
      }
      syncUi();
      return;
    }

    if (st.shots > existing.lastShots) {
      triggerPeerFlash(existing);
    }
    existing.lastShots = st.shots;
    existing.lastSeen = Date.now();
    existing.target = st;
    existing.handle = peerHandle;

    existing.weapons.forEach((w, i) => { w.group.visible = i === st.weapon; });

    const nextKey = `${peerHandle}:${st.kills}:${Math.round(st.hp / 10)}`;
    if (existing.labelKey !== nextKey) {
      existing.labelKey = nextKey;
      existing.labelSprite.material.map?.dispose();
      existing.labelSprite.material.map = makeNameTagTex(peerHandle, st.kills, st.hp, existing.accent);
      existing.labelSprite.material.needsUpdate = true;
    }
  }

  function removePeer(peerUid) {
    const rec = peers.get(peerUid);
    if (!rec) return;
    peersGroup.remove(rec.root);
    rec.labelSprite.material.map?.dispose();
    rec.labelSprite.material.dispose();
    peers.delete(peerUid);
    syncUi();
  }

  function clearPeers() {
    for (const id of Array.from(peers.keys())) removePeer(id);
  }

  function handleMessage(msg) {
    if (!msg || typeof msg !== 'object') return;
    if (msg.t === 'state' && typeof msg.uid === 'string' && msg.uid !== uid && msg.state) {
      const h = typeof msg.handle === 'string' && msg.handle ? msg.handle : `Ops-${msg.uid.slice(-4).toUpperCase()}`;
      upsertPeer(msg.uid, h, msg.state);
    } else if (msg.t === 'peers' && Array.isArray(msg.peers)) {
      for (const p of msg.peers) {
        if (!p || typeof p.uid !== 'string' || p.uid === uid || !p.state) continue;
        const h = typeof p.handle === 'string' && p.handle ? p.handle : `Ops-${p.uid.slice(-4).toUpperCase()}`;
        upsertPeer(p.uid, h, p.state);
      }
    } else if (msg.t === 'event' && msg.kind === 'fire' && typeof msg.uid === 'string' && msg.uid !== uid) {
      const rec = peers.get(msg.uid);
      if (rec) triggerPeerFlash(rec);
    } else if ((msg.t === 'leave' || msg.t === 'bye') && typeof msg.uid === 'string') {
      removePeer(msg.uid);
    }
  }

  function connect() {
    disconnect();
    try {
      bc = new BroadcastChannel(`clay-game:${SLUG}:${room}`);
      bc.onmessage = (ev) => handleMessage(ev.data);
    } catch { bc = null; }

    const wsUrl = customWs || `wss://clay.now/ws/game/${SLUG}/${encodeURIComponent(room)}?mode=owner&uid=${encodeURIComponent(uid)}&handle=${encodeURIComponent(handle)}`;
    try {
      const sock = new WebSocket(wsUrl);
      ws = sock;
      sock.onopen = () => {
        if (ws !== sock) return;
        wsConnected = true;
        reconnectDelay = 2000;
        syncUi();
        sendState(true);
      };
      sock.onmessage = (ev) => {
        try { handleMessage(JSON.parse(ev.data)); } catch {}
      };
      sock.onerror = () => {};
      sock.onclose = () => {
        if (ws !== sock) return;
        wsConnected = false;
        ws = null;
        syncUi();
        reconnectTimer = setTimeout(connect, reconnectDelay);
        reconnectDelay = Math.min(20000, Math.round(reconnectDelay * 1.5));
      };
    } catch { wsConnected = false; }
    syncUi();
  }

  function disconnect() {
    if (reconnectTimer) { clearTimeout(reconnectTimer); reconnectTimer = null; }
    if (ws) { try { ws.close(); } catch {} ws = null; }
    if (bc) { try { bc.close(); } catch {} bc = null; }
    wsConnected = false;
  }

  function sendBye() {
    try { bc?.postMessage({ t: 'bye', uid }); } catch {}
  }

  function localScore() {
    return G.kills * 100 + G.headshots * 50 + totalScoreBonus;
  }

  function readLocalState() {
    localWave = G.kills >= 10 ? 2 : 1;
    return {
      x: +player.pos.x.toFixed(2),
      y: +player.pos.y.toFixed(2),
      z: +player.pos.z.toFixed(2),
      yaw: +player.yaw.toFixed(3),
      pitch: +player.pitch.toFixed(3),
      spd: +Math.hypot(player.vel.x, player.vel.z).toFixed(2),
      crouch: !!player.crouch,
      weapon: player.weapon || 0,
      kills: G.kills || 0,
      score: localScore(),
      wave: localWave,
      hp: Math.max(0, Math.round(player.hp)),
      shots: G.shots || 0,
    };
  }

  function sendState(force = false) {
    const now = performance.now();
    if (!force && now - lastSend < SEND_MS) return;
    lastSend = now;
    const state = readLocalState();
    if (ws && ws.readyState === WebSocket.OPEN) {
      try { ws.send(JSON.stringify({ t: 'state', state })); } catch {}
    }
    if (bc) {
      try { bc.postMessage({ t: 'state', uid, handle, state }); } catch {}
    }
  }

  function emitFire() {
    const payload = { t: 'event', kind: 'fire', uid, weapon: player.weapon || 0 };
    if (ws && ws.readyState === WebSocket.OPEN) {
      try { ws.send(JSON.stringify(payload)); } catch {}
    }
    if (bc) {
      try { bc.postMessage(payload); } catch {}
    }
  }

  function renderBoard() {
    if (!hudOpen) return;
    const rows = [
      { name: handle, kills: G.kills || 0, score: localScore(), wave: localWave, weapon: WEAPON_NAMES[player.weapon || 0], me: true },
    ];
    for (const rec of peers.values()) {
      rows.push({
        name: rec.handle,
        kills: rec.target.kills || 0,
        score: rec.target.score || 0,
        wave: rec.target.wave || 1,
        weapon: WEAPON_NAMES[rec.target.weapon || 0],
        me: false,
      });
    }
    rows.sort((a, b) => b.score - a.score || b.kills - a.kills);
    const totalRoomScore = rows.reduce((s, r) => s + r.score, 0);
    const maxWave = rows.reduce((m, r) => Math.max(m, r.wave), 1);

    boardEl.innerHTML =
      `<div class="hdr"><span>SQUAD #${room.toUpperCase()}</span><span>W${maxWave} · ${totalRoomScore} PTS</span></div>` +
      rows.slice(0, 6).map((r, i) =>
        `<div class="row${r.me ? ' me' : ''}"><span>${i + 1}. ${r.name.slice(0, 11)} [${r.weapon}]</span><span>${r.kills}/10 · ${r.score}</span></div>`
      ).join('');
  }

  function syncUi() {
    const online = 1 + peers.size;
    countEl.textContent = `${online} online`;
    dotEl.classList.toggle('live', wsConnected || peers.size > 0);
    roomEl.textContent = `#${room}`;
    const roomScore = localScore() + Array.from(peers.values()).reduce((s, r) => s + (r.target.score || 0), 0);
    statEl.textContent = `W${localWave} · ${roomScore} PTS`;
    renderBoard();
  }

  function tick(dt) {
    const now = Date.now();
    const pnow = performance.now();
    sendState(false);

    if (pnow - lastPing >= PING_MS) {
      lastPing = pnow;
      if (ws && ws.readyState === WebSocket.OPEN) {
        try { ws.send(JSON.stringify({ t: 'ping' })); } catch {}
      }
    }

    const alpha = Math.min(1, Math.max(0.06, dt * 12));
    for (const [id, rec] of peers) {
      if (now - rec.lastSeen > STALE_MS) {
        removePeer(id);
        continue;
      }
      rec.curX += (rec.target.x - rec.curX) * alpha;
      rec.curY += (rec.target.y - rec.curY) * alpha;
      rec.curZ += (rec.target.z - rec.curZ) * alpha;
      rec.curYaw += angleDiff(rec.curYaw, rec.target.yaw) * alpha;
      rec.curPitch += (rec.target.pitch - rec.curPitch) * alpha;

      rec.root.position.set(rec.curX, rec.curY, rec.curZ);
      rec.root.rotation.y = rec.curYaw;

      const crouchScale = rec.target.crouch ? 0.72 : 1.0;
      rec.bodyGroup.scale.y += (crouchScale - rec.bodyGroup.scale.y) * alpha;
      rec.labelSprite.position.y = rec.target.crouch ? 1.68 : 2.15;

      const amp = Math.min(1, Math.abs(rec.target.spd) / 4.0);
      rec.walkPhase += dt * (4 + amp * 8);
      const swing = Math.sin(rec.walkPhase) * 0.55 * amp;
      rec.leftLeg.rotation.x = swing;
      rec.rightLeg.rotation.x = -swing;

      if (rec.recoilT > 0) rec.recoilT = Math.max(0, rec.recoilT - dt);
      rec.aimPivot.rotation.x = Math.max(-0.8, Math.min(0.8, rec.curPitch)) + rec.recoilT * 1.1;

      if (rec.flashT > 0) {
        rec.flashT = Math.max(0, rec.flashT - dt);
        const k = rec.flashT / 0.095;
        rec.flashGroup.scale.setScalar(0.6 + k * 0.7);
        rec.flashLight.intensity = k * 4.5;
        if (rec.flashT <= 0) {
          rec.flashGroup.visible = false;
          rec.flashLight.intensity = 0;
        }
      }
    }

    if (pnow - lastHudSync > 350) {
      lastHudSync = pnow;
      syncUi();
    }
  }

  window.__clayMpEmitFire = emitFire;
  window.__clayMpTick = tick;
  window.addEventListener('pagehide', () => { sendBye(); disconnect(); });
  window.addEventListener('beforeunload', () => { sendBye(); disconnect(); });

  connect();
})();
