(() => {
  const SLUG = 'spookyball';
  const EXP_ID = 'spookyball';
  const params = new URLSearchParams(location.search);

  let room = (params.get('room') || 'public').trim().slice(0, 32) || 'public';
  const customWs = params.get('ws') || '';

  const storeKeyUid = 'clay_mp_uid_v1';
  const storeKeyHandle = 'clay_mp_handle_v1';
  const genId = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
  const nouns = ['Phantom', 'Wisp', 'Raven', 'Specter', 'Banshee', 'Crypt', 'Ghoul', 'Lantern', 'Owl', 'Shade'];
  const genHandle = () => nouns[Math.floor(Math.random() * nouns.length)] + (10 + Math.floor(Math.random() * 89));

  let uid = params.get('uid') || localStorage.getItem(storeKeyUid) || genId();
  let handle = params.get('handle') || localStorage.getItem(storeKeyHandle) || genHandle();
  try {
    localStorage.setItem(storeKeyUid, uid);
    localStorage.setItem(storeKeyHandle, handle);
  } catch {}

  const peers = new Map();
  let ws = null;
  let bc = null;
  let connected = false;
  let reconnectTimer = null;
  let pingTimer = null;
  let duelOpen = true;

  const style = document.createElement('style');
  style.textContent = `
    #clay-mp-wrap {
      position: fixed;
      top: 12px;
      left: 12px;
      z-index: 60;
      display: flex;
      flex-direction: column;
      gap: 8px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      pointer-events: none;
      max-width: 310px;
    }
    #clay-mp-bar {
      pointer-events: auto;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 6px 10px;
      border-radius: 999px;
      background: rgba(14, 10, 26, 0.82);
      border: 1px solid rgba(152, 202, 255, 0.25);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: #eef4ff;
      font-size: 12px;
      line-height: 1;
      white-space: nowrap;
      box-shadow: 0 8px 24px rgba(0,0,0,0.45);
      user-select: none;
    }
    #clay-mp-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #f59e0b;
      box-shadow: 0 0 8px #f59e0b;
      flex-shrink: 0;
    }
    #clay-mp-dot.live {
      background: #34d399;
      box-shadow: 0 0 8px #34d399;
    }
    #clay-mp-room {
      padding: 2px 6px;
      border-radius: 999px;
      background: rgba(124, 92, 255, 0.24);
      color: #d6c8ff;
      font-weight: 600;
      font-size: 11px;
      max-width: 86px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .clay-mp-btn {
      appearance: none;
      border: 1px solid rgba(255,255,255,0.16);
      background: rgba(255,255,255,0.08);
      color: #f3f7ff;
      border-radius: 999px;
      padding: 4px 8px;
      font-size: 11px;
      font-weight: 600;
      cursor: pointer;
      transition: background 120ms ease, border-color 120ms ease;
    }
    .clay-mp-btn:hover {
      background: rgba(139, 92, 246, 0.34);
      border-color: rgba(196, 181, 253, 0.55);
    }
    #clay-duel-hud {
      pointer-events: auto;
      background: rgba(12, 9, 24, 0.78);
      border: 1px solid rgba(152, 202, 255, 0.2);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      border-radius: 14px;
      padding: 10px 12px;
      color: #e8efff;
      font-size: 12px;
      box-shadow: 0 10px 28px rgba(0,0,0,0.45);
      min-width: 228px;
    }
    #clay-duel-hud.hidden { display: none; }
    .clay-duel-hdr {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #a5b4fc;
      margin-bottom: 7px;
    }
    .clay-duel-rows {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    .clay-duel-row {
      display: grid;
      grid-template-columns: 18px 1fr auto auto;
      align-items: center;
      gap: 6px;
      padding: 4px 6px;
      border-radius: 8px;
      background: rgba(255,255,255,0.04);
      font-size: 12px;
    }
    .clay-duel-row.me {
      background: rgba(99, 102, 241, 0.22);
      border: 1px solid rgba(165, 180, 252, 0.35);
    }
    .clay-duel-rank { color: #94a3b8; font-weight: 700; font-size: 11px; }
    .clay-duel-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; }
    .clay-duel-meta { font-size: 11px; color: #93c5fd; white-space: nowrap; }
    .clay-duel-score { font-weight: 700; font-variant-numeric: tabular-nums; color: #fde68a; }
    .clay-combo-pill {
      display: inline-block;
      margin-left: 4px;
      padding: 1px 5px;
      border-radius: 999px;
      background: rgba(249, 115, 22, 0.28);
      color: #fdba74;
      font-size: 10px;
      font-weight: 700;
    }
    #clay-mp-toasts {
      position: fixed;
      top: 14px;
      right: 14px;
      z-index: 65;
      display: flex;
      flex-direction: column;
      gap: 6px;
      pointer-events: none;
    }
    .clay-mp-toast {
      background: rgba(18, 12, 34, 0.9);
      border: 1px solid rgba(196, 181, 253, 0.35);
      color: #f8fafc;
      padding: 8px 12px;
      border-radius: 10px;
      font: 600 12px/1.3 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      box-shadow: 0 8px 24px rgba(0,0,0,0.45);
      animation: clayToastIn 180ms ease-out;
    }
    @keyframes clayToastIn {
      from { opacity: 0; transform: translateY(-6px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `;
  document.head.appendChild(style);

  const wrap = document.createElement('div');
  wrap.id = 'clay-mp-wrap';
  wrap.innerHTML = `
    <div id="clay-mp-bar" data-clay-mp="spookyball">
      <span id="clay-mp-dot"></span>
      <span id="clay-mp-count">1 live</span>
      <span id="clay-mp-room">#${room}</span>
      <button class="clay-mp-btn" id="clay-btn-duel" type="button">Duel</button>
      <button class="clay-mp-btn" id="clay-btn-invite" type="button">Invite</button>
      <button class="clay-mp-btn" id="clay-btn-private" type="button">Private</button>
    </div>
    <div id="clay-duel-hud">
      <div class="clay-duel-hdr">
        <span>Spooky Duel Standings</span>
        <span id="clay-duel-sub">Live</span>
      </div>
      <div class="clay-duel-rows" id="clay-duel-rows"></div>
    </div>
  `;
  document.body.appendChild(wrap);

  const toastBox = document.createElement('div');
  toastBox.id = 'clay-mp-toasts';
  document.body.appendChild(toastBox);

  const stopAll = (e) => e.stopPropagation();
  for (const ev of ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click', 'touchstart', 'keydown', 'keyup']) {
    wrap.addEventListener(ev, stopAll);
  }

  const dotEl = wrap.querySelector('#clay-mp-dot');
  const countEl = wrap.querySelector('#clay-mp-count');
  const roomEl = wrap.querySelector('#clay-mp-room');
  const hudEl = wrap.querySelector('#clay-duel-hud');
  const rowsEl = wrap.querySelector('#clay-duel-rows');

  function showToast(msg) {
    const el = document.createElement('div');
    el.className = 'clay-mp-toast';
    el.textContent = msg;
    toastBox.appendChild(el);
    setTimeout(() => {
      el.style.transition = 'opacity 250ms ease';
      el.style.opacity = '0';
      setTimeout(() => el.remove(), 260);
    }, 3200);
  }

  function inviteUrl() {
    if (location.hostname.endsWith('clay.now') || location.hostname.endsWith('github.io')) {
      return `https://clay.now/?exp=${encodeURIComponent(EXP_ID)}&room=${encodeURIComponent(room)}`;
    }
    const u = new URL(location.href);
    u.searchParams.set('room', room);
    return u.toString();
  }

  async function copyInvite(prefix = 'Invite copied') {
    const link = inviteUrl();
    try {
      await navigator.clipboard.writeText(link);
      showToast(`${prefix}: #${room}`);
    } catch {
      showToast(`Room #${room} ready`);
    }
  }

  wrap.querySelector('#clay-btn-duel').addEventListener('click', () => {
    duelOpen = !duelOpen;
    hudEl.classList.toggle('hidden', !duelOpen);
  });

  wrap.querySelector('#clay-btn-invite').addEventListener('click', () => {
    copyInvite('Invite link copied');
  });

  wrap.querySelector('#clay-btn-private').addEventListener('click', () => {
    const code = 'crypt-' + Math.random().toString(36).slice(2, 6);
    switchRoom(code);
    copyInvite('Private room copied');
  });

  function getLocalState() {
    if (typeof window.__spookyState === 'function') {
      return window.__spookyState();
    }
    return { score: 0, level: 1, lives: 3, combo: 0, bestCombo: 0, alive: true };
  }

  function handleIncoming(msg) {
    if (!msg || typeof msg !== 'object') return;
    const now = Date.now();
    if (msg.t === 'peers' && Array.isArray(msg.peers)) {
      for (const p of msg.peers) {
        if (!p || !p.uid || p.uid === uid) continue;
        peers.set(p.uid, {
          uid: p.uid,
          handle: p.handle || 'Duelist',
          state: p.state || {},
          seenAt: now,
        });
      }
      renderHUD();
    } else if (msg.t === 'state' && msg.uid && msg.uid !== uid) {
      peers.set(msg.uid, {
        uid: msg.uid,
        handle: msg.handle || peers.get(msg.uid)?.handle || 'Duelist',
        state: msg.state || {},
        seenAt: now,
      });
      renderHUD();
    } else if ((msg.t === 'leave' || msg.t === 'bye') && msg.uid) {
      peers.delete(msg.uid);
      renderHUD();
    } else if (msg.t === 'event' && msg.uid !== uid) {
      const who = msg.handle || peers.get(msg.uid)?.handle || 'Rival';
      if (msg.kind === 'combo' && msg.combo >= 5) {
        showToast(`🔥 ${who} hit a ${msg.combo}x spooky combo!`);
      } else if (msg.kind === 'level') {
        showToast(`💀 ${who} cleared Level ${msg.level || 1}! (${msg.score || 0} pts)`);
      } else if (msg.kind === 'gameover') {
        showToast(`🪦 ${who} finished with ${msg.score || 0} pts`);
      }
    }
  }

  function broadcast(payload) {
    const out = { ...payload, uid, handle };
    if (ws && ws.readyState === WebSocket.OPEN) {
      try { ws.send(JSON.stringify(out)); } catch {}
    }
    if (bc) {
      try { bc.postMessage(out); } catch {}
    }
  }

  window.__claySpookyEvent = (kind, data = {}) => {
    broadcast({ t: 'event', kind, ...data });
    if (kind === 'combo' && data.combo >= 5) {
      showToast(`🔥 ${data.combo}x Combo Streak!`);
    } else if (kind === 'level') {
      showToast(`💀 Level ${data.level} Cleared!`);
    }
  };

  function connect() {
    if (reconnectTimer) { clearTimeout(reconnectTimer); reconnectTimer = null; }
    if (pingTimer) { clearInterval(pingTimer); pingTimer = null; }
    if (ws) { try { ws.close(); } catch {} ws = null; }
    if (bc) { try { bc.close(); } catch {} bc = null; }

    connected = false;
    dotEl.classList.remove('live');
    roomEl.textContent = '#' + room;

    try {
      bc = new BroadcastChannel(`clay-game:${SLUG}:${room}`);
      bc.onmessage = (ev) => handleIncoming(ev.data);
    } catch {}

    const wsUrl = customWs ||
      `wss://clay.now/ws/game/${SLUG}/${encodeURIComponent(room)}?mode=owner&uid=${encodeURIComponent(uid)}&handle=${encodeURIComponent(handle)}`;
    try {
      const sock = new WebSocket(wsUrl);
      ws = sock;
      sock.onopen = () => {
        if (ws !== sock) return;
        connected = true;
        dotEl.classList.add('live');
        broadcast({ t: 'state', state: getLocalState() });
        pingTimer = setInterval(() => {
          if (ws && ws.readyState === WebSocket.OPEN) {
            try { ws.send(JSON.stringify({ t: 'ping' })); } catch {}
          }
        }, 20000);
      };
      sock.onmessage = (ev) => {
        try { handleIncoming(JSON.parse(ev.data)); } catch {}
      };
      sock.onclose = () => {
        if (ws !== sock) return;
        connected = false;
        dotEl.classList.remove('live');
        if (pingTimer) { clearInterval(pingTimer); pingTimer = null; }
        reconnectTimer = setTimeout(connect, 4500);
      };
      sock.onerror = () => {};
    } catch {}
  }

  function switchRoom(newRoom) {
    broadcast({ t: 'bye' });
    peers.clear();
    room = newRoom;
    try {
      const u = new URL(location.href);
      u.searchParams.set('room', room);
      history.replaceState(null, '', u.toString());
    } catch {}
    connect();
    renderHUD();
  }

  function renderHUD() {
    const now = Date.now();
    for (const [id, p] of peers) {
      if (now - p.seenAt > 18000) peers.delete(id);
    }
    const local = getLocalState();
    const list = [
      { uid, handle: `${handle} (you)`, state: local, me: true },
      ...Array.from(peers.values()).map((p) => ({ ...p, me: false })),
    ];
    list.sort((a, b) => (b.state.score || 0) - (a.state.score || 0) || (b.state.level || 0) - (a.state.level || 0));

    const total = list.length;
    countEl.textContent = total === 1 ? '1 live' : `${total} duelists`;

    rowsEl.innerHTML = '';
    list.slice(0, 6).forEach((entry, idx) => {
      const row = document.createElement('div');
      row.className = 'clay-duel-row' + (entry.me ? ' me' : '');
      const st = entry.state || {};
      const comboBadge = st.combo >= 2
        ? `<span class="clay-combo-pill">🔥${st.combo}x</span>`
        : (st.bestCombo >= 3 ? `<span class="clay-combo-pill" style="opacity:0.75">max ${st.bestCombo}x</span>` : '');
      row.innerHTML = `
        <span class="clay-duel-rank">#${idx + 1}</span>
        <span class="clay-duel-name"></span>
        <span class="clay-duel-meta">Lv.${Math.max(1, st.level || 1)}${comboBadge}</span>
        <span class="clay-duel-score">${st.score || 0}</span>
      `;
      row.querySelector('.clay-duel-name').textContent = entry.handle;
      rowsEl.appendChild(row);
    });
  }

  setInterval(() => {
    broadcast({ t: 'state', state: getLocalState() });
    renderHUD();
  }, 80);

  window.addEventListener('beforeunload', () => {
    broadcast({ t: 'bye' });
  });

  connect();
  renderHUD();
})();
