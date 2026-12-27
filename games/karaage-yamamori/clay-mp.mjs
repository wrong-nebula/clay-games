// Optional real-time Clay multiplayer for 唐揚げ、山盛り！ (karaage-yamamori)
// Connects via wss://clay.now/ws/game/karaage-yamamori/<room> + BroadcastChannel fallback.

const GAME_SLUG = 'karaage-yamamori';
const EXP_ID = 'karaage_yamamori';
const ROOM_RE = /^[a-zA-Z0-9_-]{2,48}$/;
const STALE_MS = 18000;
const SEND_INTERVAL_MS = 66; // ~15 Hz
const PING_INTERVAL_MS = 20000;
const PALETTE = ['#ff6296', '#22d3ee', '#fbbf24', '#a78bfa', '#34d399', '#fb7185', '#60a5fa', '#f97316'];

// 1 world unit ≈ 6.5 cm (title pile 2.90u ≈ 18.9cm, single karaage ≈ 4.2cm)
export const CM_PER_UNIT = 6.5;

function hexToRgb01(hex) {
 const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || ''));
 if (!m) return [1, 0.38, 0.59];
 const n = parseInt(m[1], 16);
 return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function colorForId(id) {
 let h = 2166136261;
 const s = String(id || 'p');
 for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
 return PALETTE[(h >>> 0) % PALETTE.length];
}

function sanitizeRoom(raw) {
 const r = String(raw || '').trim();
 return ROOM_RE.test(r) ? r : 'public';
}

function makeRoomCode() {
 const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
 let out = 'krg-';
 for (let i = 0; i < 6; i++) out += chars[Math.floor(Math.random() * chars.length)];
 return out;
}

function getHandle(params) {
 const q = params.get('handle');
 if (q && q.trim()) {
  const clean = q.trim().slice(0, 20);
  try { localStorage.setItem('clay.mp.handle', clean); } catch {}
  return clean;
 }
 try {
  const saved = localStorage.getItem('clay.mp.handle');
  if (saved && saved.trim()) return saved.trim().slice(0, 20);
 } catch {}
 const gen = `karaage_${100 + Math.floor(Math.random() * 900)}`;
 try { localStorage.setItem('clay.mp.handle', gen); } catch {}
 return gen;
}

function getWsBase(params) {
 const override = params.get('ws');
 if (override && /^wss?:\/\//i.test(override)) return override.replace(/\/+$/, '');
 const loc = globalThis.location;
 const host = loc?.hostname || '';
 if (host === 'clay.now' || host.endsWith('.clay.now')) return `wss://${loc.host}`;
 return 'wss://clay.now';
}

function randomPeerId() {
 return 'p_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}

function stopEvents(el) {
 for (const ev of ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'click', 'keydown', 'keyup']) {
  el.addEventListener(ev, (e) => e.stopPropagation());
 }
}

function esc(s) {
 return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export class ClayKaraageMP {
 constructor({ stageEl, onJoinFriend }) {
  const hasDom = typeof document !== 'undefined' && typeof globalThis.location !== 'undefined';
  const params = new URLSearchParams(hasDom ? globalThis.location.search : '');
  this.params = params;
  this.hasDom = hasDom;
  this.room = sanitizeRoom(params.get('room'));
  this.wsBase = getWsBase(params);
  this.handle = getHandle(params);
  this.noTags = params.get('notags') === '1';
  this.hideHud = !hasDom || params.get('hud') === '0';
  this.peerId = randomPeerId();
  this.color = colorForId(this.peerId);
  this.stageEl = stageEl;
  this.onJoinFriend = onJoinFriend;

  this.peers = new Map(); // peerId -> { peerId, handle, color, rgb, state, lastSeen, flashUntil }
  this.ws = null;
  this.bc = null;
  this.connected = false;
  this.backoff = 1000;
  this.reconnectTimer = null;
  this.pingTimer = null;
  this.destroyed = false;

  this.lastSendAt = 0;
  this.lastLocalState = { h: 0, y: 0, n: 0, best: 0, bestN: 0, phase: 'title', misses: 0 };
  this.lastMilestoneCm = 0;
  this.tagEls = new Map();
  this.uiDirty = true;
  this.lastUiAt = 0;

  if (hasDom) {
   this._buildUI();
   this._connect();
   this._pruneTimer = setInterval(() => this._pruneStale(), 3000);
  }
 }

 _buildUI() {
  // 3D height tags layer & toasts & duel leaderboard inside #stage
  this.tagsLayer = document.createElement('div');
  this.tagsLayer.id = 'clay-mp-tags';
  this.tagsLayer.setAttribute('aria-hidden', 'true');
  this.stageEl.appendChild(this.tagsLayer);

  this.toastLayer = document.createElement('div');
  this.toastLayer.id = 'clay-mp-toasts';
  this.toastLayer.setAttribute('aria-live', 'polite');
  this.stageEl.appendChild(this.toastLayer);

  this.duelEl = document.createElement('aside');
  this.duelEl.id = 'clay-mp-duel';
  this.duelEl.hidden = true;
  this.stageEl.appendChild(this.duelEl);

  if (this.hideHud) return;

  document.body.classList.add('has-clay-mp');
  const bar = document.createElement('div');
  bar.id = 'clay-mp-bar';
  bar.innerHTML = `
   <span class="cmp-dot" title="接続状態"></span>
   <span class="cmp-count">1人</span>
   <span class="cmp-room">#${esc(this.room)}</span>
   <button type="button" class="cmp-btn cmp-invite" title="招待リンクをコピー">招待</button>
   <button type="button" class="cmp-btn cmp-private" title="プライベートルームを作成">プライベートルーム</button>
   <button type="button" class="cmp-btn cmp-join" hidden title="トップのライバルの高さを見る">ライバルを見る</button>
  `;
  stopEvents(bar);
  document.body.appendChild(bar);
  this.barEl = bar;
  this.dotEl = bar.querySelector('.cmp-dot');
  this.countEl = bar.querySelector('.cmp-count');
  this.roomEl = bar.querySelector('.cmp-room');
  this.inviteBtn = bar.querySelector('.cmp-invite');
  this.privateBtn = bar.querySelector('.cmp-private');
  this.joinBtn = bar.querySelector('.cmp-join');

  this.inviteBtn.addEventListener('click', (e) => {
   e.stopPropagation();
   this.inviteBtn.blur();
   this._copyInvite('招待リンクをコピーしました！');
  });

  this.privateBtn.addEventListener('click', (e) => {
   e.stopPropagation();
   this.privateBtn.blur();
   const nextRoom = makeRoomCode();
   this._switchRoom(nextRoom);
   this._copyInvite(`プライベートルーム #${nextRoom} を作成しました！`);
  });

  this.joinBtn.addEventListener('click', (e) => {
   e.stopPropagation();
   this.joinBtn.blur();
   const top = this._topPeer();
   if (top) {
    top.flashUntil = performance.now() + 1800;
    this.onJoinFriend?.(top);
    this.toast(`👀 @${top.handle} の高さ (${(top.state?.h || 0).toFixed(1)}cm) に注目！`);
   }
  });
 }

 _inviteUrl() {
  return `https://clay.now/?exp=${encodeURIComponent(EXP_ID)}&room=${encodeURIComponent(this.room)}`;
 }

 async _copyInvite(msg) {
  const url = this._inviteUrl();
  try {
   if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(url);
   else {
    const ta = document.createElement('textarea');
    ta.value = url;
    ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
   }
  } catch {}
  this.toast(`🔗 ${msg}`);
 }

 _switchRoom(newRoom) {
  this.room = sanitizeRoom(newRoom);
  try {
   const u = new URL(location.href);
   u.searchParams.set('room', this.room);
   history.replaceState(null, '', u.toString());
  } catch {}
  if (this.roomEl) this.roomEl.textContent = `#${this.room}`;
  this.peers.clear();
  this._clearAllTags();
  this.uiDirty = true;
  this._disconnect();
  this.backoff = 1000;
  this._connect();
 }

 _disconnect() {
  clearTimeout(this.reconnectTimer);
  clearInterval(this.pingTimer);
  this.reconnectTimer = null;
  this.pingTimer = null;
  if (this.ws) {
   try { this.ws.onopen = this.ws.onmessage = this.ws.onerror = this.ws.onclose = null; this.ws.close(); } catch {}
   this.ws = null;
  }
  if (this.bc) {
   try { this.bc.close(); } catch {}
   this.bc = null;
  }
  this.connected = false;
  this._refreshBar();
 }

 _connect() {
  if (this.destroyed) return;
  this._connectBC();
  this._connectWS();
 }

 _connectBC() {
  if (typeof BroadcastChannel === 'undefined') return;
  try {
   this.bc = new BroadcastChannel(`clay-game:${GAME_SLUG}:${this.room}`);
   this.bc.onmessage = (ev) => {
    const d = ev.data;
    if (!d || d.peerId === this.peerId) return;
    if (d.t === 'hello') {
     this._upsertPeer(d.peerId, d.handle, d.color, d.state);
     this._bcPost({ t: 'welcome', peerId: this.peerId, handle: this.handle, color: this.color, state: this.lastLocalState });
    } else if (d.t === 'welcome') {
     this._upsertPeer(d.peerId, d.handle, d.color, d.state);
    } else if (d.t === 'state') {
     this._upsertPeer(d.peerId, d.handle, d.color, d.state);
    } else if (d.t === 'event') {
     this._handleEvent(d.peerId, d.name, d.payload, d.handle);
    } else if (d.t === 'leave') {
     this._removePeer(d.peerId);
    }
   };
   this._bcPost({ t: 'hello', peerId: this.peerId, handle: this.handle, color: this.color, state: this.lastLocalState });
  } catch {}
 }

 _bcPost(obj) {
  try { this.bc?.postMessage(obj); } catch {}
 }

 _connectWS() {
  if (this.destroyed || typeof WebSocket === 'undefined') return;
  const url = `${this.wsBase}/ws/game/${GAME_SLUG}/${encodeURIComponent(this.room)}?mode=owner&uid=${encodeURIComponent(this.peerId)}&handle=${encodeURIComponent(this.handle)}`;
  let ws;
  try {
   ws = new WebSocket(url);
  } catch {
   this._scheduleReconnect();
   return;
  }
  this.ws = ws;
  ws.onopen = () => {
   if (this.ws !== ws) return;
   this.connected = true;
   this.backoff = 1000;
   this._refreshBar();
   this._wsSend({ t: 'state', state: this.lastLocalState });
   clearInterval(this.pingTimer);
   this.pingTimer = setInterval(() => {
    if (this.ws?.readyState === 1) this._wsSend({ t: 'ping' });
   }, PING_INTERVAL_MS);
  };
  ws.onmessage = (ev) => {
   let msg;
   try { msg = JSON.parse(ev.data); } catch { return; }
   if (!msg || typeof msg !== 'object') return;
   if (msg.t === 'room_init' && msg.players) {
    for (const [id, p] of Object.entries(msg.players)) {
     if (id === this.peerId) continue;
     this._upsertPeer(id, p?.handle, p?.color, p?.state);
    }
    this.uiDirty = true;
   } else if (msg.t === 'peer_join' && msg.player) {
    const p = msg.player;
    if (p.peerId && p.peerId !== this.peerId) {
     const isNew = !this.peers.has(p.peerId);
     this._upsertPeer(p.peerId, p.handle, p.color, p.state);
     if (isNew) this.toast(`🍗 @${p.handle || 'player'} が参加しました`);
    }
   } else if (msg.t === 'peer_leave' && msg.peerId) {
    this._removePeer(msg.peerId);
   } else if (msg.t === 'state' && msg.peerId && msg.peerId !== this.peerId) {
    this._upsertPeer(msg.peerId, null, null, msg.state);
   } else if (msg.t === 'event' && msg.from && msg.from !== this.peerId) {
    this._handleEvent(msg.from, msg.name, msg.payload);
   }
  };
  ws.onerror = () => {};
  ws.onclose = () => {
   if (this.ws !== ws) return;
   this.connected = false;
   clearInterval(this.pingTimer);
   this.pingTimer = null;
   this._refreshBar();
   this._scheduleReconnect();
  };
 }

 _scheduleReconnect() {
  if (this.destroyed || this.reconnectTimer) return;
  const delay = this.backoff;
  this.backoff = Math.min(15000, Math.round(this.backoff * 1.7));
  this.reconnectTimer = setTimeout(() => {
   this.reconnectTimer = null;
   this._connectWS();
  }, delay);
 }

 _wsSend(obj) {
  if (this.ws?.readyState === 1) {
   try { this.ws.send(JSON.stringify(obj)); } catch {}
  }
 }

 _upsertPeer(peerId, handle, color, state) {
  let p = this.peers.get(peerId);
  if (!p) {
   const col = color || colorForId(peerId);
   p = {
    peerId,
    handle: handle || peerId.slice(0, 10),
    color: col,
    rgb: hexToRgb01(col),
    state: { h: 0, y: 0, n: 0, best: 0, bestN: 0, phase: 'title', misses: 0 },
    lastSeen: performance.now(),
    flashUntil: 0,
   };
   this.peers.set(peerId, p);
  }
  if (handle) p.handle = handle;
  if (color && color !== p.color) {
   p.color = color;
   p.rgb = hexToRgb01(color);
  }
  if (state && typeof state === 'object') {
   p.state = { ...p.state, ...state };
  }
  p.lastSeen = performance.now();
  this.uiDirty = true;
 }

 _removePeer(peerId) {
  if (!this.peers.delete(peerId)) return;
  const el = this.tagEls.get(peerId);
  if (el) { el.remove(); this.tagEls.delete(peerId); }
  this.uiDirty = true;
 }

 _clearAllTags() {
  for (const el of this.tagEls.values()) el.remove();
  this.tagEls.clear();
 }

 _pruneStale() {
  const now = performance.now();
  for (const [id, p] of this.peers.entries()) {
   if (now - p.lastSeen > STALE_MS) this._removePeer(id);
  }
  if (this.uiDirty) this._refreshUI();
 }

 _handleEvent(peerId, name, payload, fallbackHandle) {
  const p = this.peers.get(peerId);
  const who = p?.handle || fallbackHandle || 'ライバル';
  if (p) p.lastSeen = performance.now();
  if (name === 'milestone' && payload) {
   const cm = Number(payload.h || 0).toFixed(1);
   if (p) p.flashUntil = performance.now() + 2000;
   this.toast(`🔥 @${who} が ${cm}cm に到達！`);
  } else if (name === 'collapse') {
   const hTxt = payload?.h ? ` (${Number(payload.h).toFixed(1)}cm)` : '';
   this.toast(`💥 @${who} の唐揚げタワーが崩壊！${hTxt}`);
  }
 }

 _topPeer() {
  let best = null;
  for (const p of this.peers.values()) {
   if (!best || (p.state?.h || 0) > (best.state?.h || 0)) best = p;
  }
  return best;
 }

 publishState({ maxY, placed, best, phase, misses }) {
  const y = Math.max(0, Number(maxY) || 0);
  const h = Math.round(y * CM_PER_UNIT * 10) / 10;
  const prevBest = this.lastLocalState.best || 0;
  const bestCm = Math.max(prevBest, h);
  this.lastLocalState = {
   h,
   y: Math.round(y * 1000) / 1000,
   n: placed | 0,
   best: Math.round(bestCm * 10) / 10,
   bestN: best | 0,
   phase,
   misses: misses | 0,
  };
  const now = performance.now();
  if (now - this.lastSendAt >= SEND_INTERVAL_MS) {
   this.lastSendAt = now;
   this._wsSend({ t: 'state', state: this.lastLocalState });
   this._bcPost({ t: 'state', peerId: this.peerId, handle: this.handle, color: this.color, state: this.lastLocalState });
   this.uiDirty = true;
  }
  if (this.uiDirty && now - this.lastUiAt >= 180) {
   this.lastUiAt = now;
   this._refreshUI();
  }
 }

 onReset() {
  this.lastMilestoneCm = 0;
 }

 onSettled({ maxY, placed }) {
  const h = Math.round(Math.max(0, Number(maxY) || 0) * CM_PER_UNIT * 10) / 10;
  // Trigger milestone at 5cm, 8cm, 10cm, 12cm, 15cm, 18cm, 20cm+ (every 3cm after 12cm)
  const nextStep = this.lastMilestoneCm < 5 ? 5 : this.lastMilestoneCm < 12 ? this.lastMilestoneCm + 3 : this.lastMilestoneCm + 2.5;
  if (h >= nextStep && placed >= 3) {
   this.lastMilestoneCm = h;
   this._sendEvent('milestone', { h, n: placed });
  }
 }

 onCollapse({ maxY, placed, lost, over }) {
  if (!over && lost < 2) return;
  const h = Math.round(Math.max(0, Number(maxY) || 0) * CM_PER_UNIT * 10) / 10;
  this._sendEvent('collapse', { h, n: placed, lost, over: !!over });
 }

 _sendEvent(name, payload) {
  this._wsSend({ t: 'event', name, payload });
  this._bcPost({ t: 'event', peerId: this.peerId, handle: this.handle, name, payload });
 }

 getRivalRings() {
  const now = performance.now();
  const list = [];
  for (const p of this.peers.values()) {
   const y = p.state?.y || 0;
   if (!(y > 0.05) || p.state?.phase === 'title') continue;
   const pulsing = p.flashUntil > now ? 0.28 * Math.sin(now * 0.018) : 0;
   list.push({
    peerId: p.peerId,
    handle: p.handle,
    y,
    h: p.state?.h || Math.round(y * CM_PER_UNIT * 10) / 10,
    n: p.state?.n || 0,
    hex: p.color,
    rgb: p.rgb,
    alpha: Math.min(0.95, 0.56 + Math.max(0, pulsing)),
   });
  }
  list.sort((a, b) => b.y - a.y);
  return list.slice(0, 4);
 }

 updateTags(view, az, show) {
  if (!this.tagsLayer) return;
  if (!show || this.noTags || this.peers.size === 0) {
   this.tagsLayer.hidden = true;
   return;
  }
  this.tagsLayer.hidden = false;
  const rings = this.getRivalRings();
  const activeIds = new Set();
  // Project right-hand edge of each rival ring relative to camera azimuth
  const rx = Math.cos(az) * 2.52;
  const rz = -Math.sin(az) * 2.52;
  for (const r of rings) {
   const p = view.project(rx, r.y + 0.06, rz);
   if (!p || p[0] < 0.02 || p[0] > 0.98 || p[1] < 0.04 || p[1] > 0.94) {
    const old = this.tagEls.get(r.peerId);
    if (old) old.hidden = true;
    continue;
   }
   activeIds.add(r.peerId);
   let el = this.tagEls.get(r.peerId);
   if (!el) {
    el = document.createElement('div');
    el.className = 'clay-mp-tag';
    this.tagsLayer.appendChild(el);
    this.tagEls.set(r.peerId, el);
   }
   el.hidden = false;
   el.style.left = `${(p[0] * 100).toFixed(2)}%`;
   el.style.top = `${(p[1] * 100).toFixed(2)}%`;
   el.style.setProperty('--peer-col', r.hex);
   const txt = `@${r.handle} ${r.h.toFixed(1)}cm`;
   if (el.textContent !== txt) el.textContent = txt;
  }
  for (const [id, el] of this.tagEls.entries()) {
   if (!activeIds.has(id)) el.hidden = true;
  }
 }

 _refreshBar() {
  if (!this.barEl) return;
  const total = this.peers.size + 1;
  this.dotEl.classList.toggle('on', this.connected || this.peers.size > 0);
  this.countEl.textContent = `${total}人`;
  this.joinBtn.hidden = this.peers.size === 0;
 }

 _refreshUI() {
  this.uiDirty = false;
  this._refreshBar();
  if (!this.duelEl || this.hideHud) return;
  if (this.peers.size === 0 || this.lastLocalState.phase === 'title') {
   this.duelEl.hidden = true;
   return;
  }
  const rows = [
   {
    me: true,
    handle: this.handle,
    color: this.color,
    h: this.lastLocalState.h || 0,
    n: this.lastLocalState.n || 0,
   },
   ...Array.from(this.peers.values()).map((p) => ({
    me: false,
    handle: p.handle,
    color: p.color,
    h: p.state?.h || 0,
    n: p.state?.n || 0,
   })),
  ].sort((a, b) => (b.h - a.h) || (b.n - a.n));

  const maxH = Math.max(8, rows[0]?.h || 8);
  this.duelEl.hidden = false;
  this.duelEl.innerHTML =
   `<div class="cmp-duel-hd"><span>山盛り対決</span><small>#${esc(this.room)}</small></div>` +
   rows.slice(0, 5).map((r, i) => {
    const pct = Math.min(100, Math.round((r.h / maxH) * 100));
    return `<div class="cmp-duel-row${r.me ? ' me' : ''}">` +
     `<span class="cmp-rk">${i + 1}</span>` +
     `<i class="cmp-sw" style="background:${esc(r.color)}"></i>` +
     `<span class="cmp-nm">${esc(r.handle)}</span>` +
     `<b class="cmp-val">${r.h.toFixed(1)}<small>cm</small></b>` +
     `<span class="cmp-cnt">${r.n}個</span>` +
     `<div class="cmp-bar"><i style="width:${pct}%;background:${esc(r.color)}"></i></div>` +
     `</div>`;
   }).join('');
 }

 toast(text) {
  if (!this.toastLayer) return;
  const el = document.createElement('div');
  el.className = 'clay-mp-toast';
  el.textContent = text;
  this.toastLayer.appendChild(el);
  while (this.toastLayer.children.length > 3) this.toastLayer.firstElementChild.remove();
  setTimeout(() => el.classList.add('out'), 3200);
  setTimeout(() => el.remove(), 3600);
 }
}
