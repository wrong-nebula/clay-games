// Both players count from their own first point toward home. The bar
// precedes point 0 and moving beyond point 23 bears a checker off.
export const opposite = (p, long) => (long ? (p + 12) % 24 : 23 - p)
export function newBoard(long = false) {
  const make = () => {
    const row = Array(24).fill(0)
    if (long) row[0] = 15
    else {
      row[0] = 2
      row[11] = 5
      row[16] = 3
      row[18] = 5
    }
    return { row, off: 0, bar: 0, first: true }
  }
  return { long, sides: [make(), make()] }
}
export const pips = (s) => s.row.reduce((a, n, i) => a + n * (24 - i), s.bar * 25)
export function play(b, who, { from, to }) {
  const sides = b.sides.map((s) => ({ ...s, row: s.row.slice() }))
  const a = sides[who],
    r = sides[1 - who]
  if (from < 0) a.bar--
  else a.row[from]--
  if (to === 24) a.off++
  else {
    a.row[to]++
    const k = opposite(to, b.long)
    if (r.row[k]) {
      r.row[k]--
      r.bar++
    }
  }
  return { long: b.long, sides }
}
function wall(b, who) {
  // Count in the direction the *opponent* travels, including the split at 12.
  const a = b.sides[who],
    r = b.sides[1 - who]
  if (r.off) return false
  let streak = 0
  for (let i = 23; i >= 0; i--) {
    if (r.row[i]) return false
    streak = a.row[opposite(i, true)] ? streak + 1 : 0
    if (streak === 6) return true
  }
  return false
}
function* singles(b, who, die, head) {
  const a = b.sides[who],
    r = b.sides[1 - who]
  const first = a.bar ? -1 : a.row.findIndex((n) => n > 0)
  if (first < 0 && !a.bar) return
  for (let from = first; from < (a.bar ? 0 : 24); from++) {
    if ((from >= 0 && !a.row[from]) || (from === 0 && b.long && !head)) continue
    const dest = from + die
    if (dest >= 24) {
      if (first < 18 || (dest > 24 && from !== first)) continue
    } else if (r.row[opposite(dest, b.long)] >= (b.long ? 1 : 2)) continue
    const move = { from, to: Math.min(24, dest), die }
    const next = play(b, who, move)
    if (b.long && !a.row[dest] && wall(next, who)) continue
    yield { move, next }
  }
}
export function turns(b, who, [a, c]) {
  let sequences = [],
    most = 0
  const doubles = a === c
  const heads = b.sides[who].first && doubles && [3, 4, 6].includes(a) ? 2 : 1
  function search(state, path, dice, left) {
    let moved = false
    for (let i = 0; i < dice.length; i++) {
      if (i && dice[i] === dice[i - 1]) continue
      for (const { move, next } of singles(state, who, dice[i], left)) {
        moved = true
        search(
          next,
          [...path, move],
          dice.filter((_, j) => i !== j),
          left - (move.from === 0 ? 1 : 0),
        )
      }
    }
    if (!moved && path.length >= most) {
      if (path.length > most) {
        most = path.length
        sequences = []
      }
      sequences.push(path)
    }
  }
  search(b, [], doubles ? [a, a, a, a] : [a, c], heads)
  if (!most) return []
  if (most === 1 && sequences.some((s) => s[0].die === Math.max(a, c)))
    return sequences.filter((s) => s[0].die === Math.max(a, c))
  return sequences
}
// Only follow continuations of a legal full turn. Never jump a block,
// change checkers, or skip an intermediate hit by treating the sum as a die.
export function moveOptions(paths, moves = []) {
  const options = new Map()
  for (const path of paths) {
    if (moves.length >= path.length) continue
    if (!moves.every((m, i) => m.from === path[i].from && m.to === path[i].to && m.die === path[i].die))
      continue
    const start = moves.length
    const from = path[start].from
    if (!options.has(from)) options.set(from, new Map())
    const targets = options.get(from)
    for (let i = start; i < path.length; i++) {
      const { from: point, to } = path[i]
      if (i > start && path[i - 1].to !== point) break
      // Prefer a direct bear-off. For equal-length routes use roll order.
      // Selecting an intermediate point still lets the player choose the other order.
      if (!targets.has(to) || targets.get(to).length > i - start + 1) targets.set(to, path.slice(start, i + 1))
    }
  }
  return options
}
function value(b, who, strong) {
  const a = b.sides[who],
    r = b.sides[1 - who]
  if (a.off === 15) return 1e6
  let score = pips(r) - pips(a) + a.off * 3,
    chain = 0
  for (let i = 0; i < 24; i++) {
    const n = a.row[i],
      closed = n >= (b.long ? 1 : 2)
    chain = closed ? chain + 1 : 0
    if (closed) score += (b.long ? 1 : 2) + (strong ? Math.min(chain, 5) * 1.65 : 0)
    if (!n || !strong) continue
    if (i >= 18 && !b.long && closed) score += r.bar * 4
    if (!b.long && n === 1) {
      const t = 23 - i
      let risk = 0
      for (let k = 1; k <= 12; k++) if (t - k === -1 ? r.bar : r.row[t - k]) risk += k <= 6 ? 1 : 0.23
      score -= (Math.min(3, risk) * (i + 7)) / 7
    }
    if (b.long && i < 12 && n > 1) score -= 0.35 * (n - 1)
    if (b.long && i >= 12 && i < 18) score += 1
  }
  return score
}
export function choose(b, who, paths, level, random = Math.random) {
  if (!paths.length) return []
  if (level === 1) return paths[Math.floor(random() * paths.length)]
  let best,
    high = -Infinity
  for (const path of paths) {
    const f = path.reduce((s, m) => play(s, who, m), b)
    const score = value(f, who, level === 3) + random() * (level === 2 ? 7 : 0.08)
    if (score > high) {
      best = path
      high = score
    }
  }
  return best
}

const css = `
#yardGame{position:fixed;inset:0;display:grid;place-items:center;background:#071019b0;z-index:10000;overflow:auto;padding:12px;color:#faeacb;font:500 clamp(13px,1.8vmin,17px) Inter,system-ui,sans-serif}
#yardGame *{box-sizing:border-box}
#yardGame section{width:min(calc(100vw - 24px),113vh,1010px);padding:clamp(10px,2vmin,21px);background:linear-gradient(130deg,#192938,#101c26);border-radius:18px;border:1px solid #b897603e;box-shadow:0 20px 60px #06060798}
#yardGame h2{margin:0;color:white;font:800 clamp(19px,3.15vmin,34px) Georgia,serif;letter-spacing:-.01em}
#yardGame .row{display:flex;align-items:center;gap:.55em;justify-content:space-between;flex-wrap:wrap}
#yardGame button{appearance:none;min-width:0;min-height:0;border:1px solid #f0d3a02b;cursor:pointer;border-radius:.6em;padding:.6em .82em;background:#ffffff0c;color:inherit;font:inherit;font-weight:700;line-height:1.15;box-shadow:none}
#yardGame button:hover:not(:disabled){border-color:#ffd273;filter:brightness(1.1)}
#yardGame button:disabled{opacity:.42;cursor:default}
#yardGame button:focus-visible{outline:3px solid #90e5d7;outline-offset:2px;z-index:5}
#yardGame .active{color:#181612;background:#ffd067}
#yardGame .field{position:relative;user-select:none;touch-action:none;isolation:isolate;display:grid;grid-template-columns:repeat(6,1fr) .8fr repeat(6,1fr) 1.15fr;grid-template-rows:1fr 1fr;gap:0 .23%;aspect-ratio:1.98;margin:.36em 0 .75em;border:clamp(4px,1vmin,10px) solid #6c3722;border-radius:7px;background:repeating-linear-gradient(3deg,#71341005 0 2px,#58281012 3px 4px,transparent 5px 8px),linear-gradient(90deg,#bf8549,#ecc58b 45%,#c68a4f 50%,#f2ca87 70%,#b17746);box-shadow:inset 0 0 18px #37190bd0,0 3px 0 #37160e,0 0 0 1px #d9a259}
#yardGame .field:before{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(#4e210c47,transparent 6% 94%,#4e210c47),repeating-linear-gradient(177deg,#7c3d0f15 0 1px,transparent 1px 6px);box-shadow:inset 0 0 0 2px #fde0a25e}
#yardGame button.spot:disabled{opacity:1}
#yardGame .spot{position:relative;background:none;color:#2b160c;padding:0;border:0;border-radius:0;display:flex;justify-content:center;align-items:center;opacity:1}
#yardGame .point:before{content:"";position:absolute;inset:0 6% 15%;background:linear-gradient(90deg,#642b1b,#934229,#642b1b);clip-path:polygon(0 0,100% 0,50% 100%)}
#yardGame .point.dark:before{background:linear-gradient(90deg,#144647,#266769,#123438)}
#yardGame .south:before{transform:rotate(180deg);inset:15% 6% 0}
#yardGame .rail{background:linear-gradient(90deg,#3b2015,#623526,#432015);color:#ffefc5;flex-direction:column;font-size:clamp(9px,min(2vw,1.65vmin),14px);line-height:1.55}
#yardGame .spot[data-source]{cursor:grab}
#yardGame .spot[data-source] .chip:last-of-type{outline:2px solid #fff8ac;outline-offset:1px}
#yardGame .spot.chosen .chip:last-of-type{outline-color:#1bffff}
#yardGame .spot.hover{background:#abfff6a8;box-shadow:inset 0 0 0 3px white}
#yardGame .chip.drag{position:fixed;pointer-events:none;z-index:10;transform:translate(-50%,-58%);box-shadow:0 7px 13px #200c0077,0 2px 0 1px #694724}
#yardGame .playable{background:#fff3b027;box-shadow:inset 0 0 0 2px #ffe092}
#yardGame .chosen,#yardGame .land{background:#49fff665;box-shadow:inset 0 0 0 3px #91fff7}
#yardGame .combo b{position:absolute;pointer-events:none;z-index:2;top:50%;left:50%;transform:translate(-50%,-50%);color:#123332;background:#94fff4;font-size:clamp(9px,min(2.32vw,1.65vmin),16px);font-weight:800;padding:.19em .33em;border-radius:.42em;box-shadow:0 1px 4px #132322aa;white-space:nowrap}
#yardGame .rail.combo b{top:78%}
#yardGame .last{background:#ffe5687a}
#yardGame .chip{position:absolute;display:grid;place-items:center;width:84%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 38% 30%,#fffbe0,#e8c682 57%,#ab8042 63%,#f7ebc3 72%);color:#4e3620;box-shadow:0 2px 0 1px #694724,0 3px 4px #33190099;font-size:clamp(11px,2vmin,19px);z-index:1}
#yardGame .brown{background:radial-gradient(circle at 38% 30%,#674139,#2d1818 58%,#170d0b 64%,#90583e 74%);color:white;box-shadow:0 2px 0 1px #210f0b,0 3px 4px #33190099}
#yardGame .spot small{font-size:clamp(9px,1.56vmin,14px);font-weight:800;letter-spacing:0;color:#321a0a;position:absolute;top:89%;line-height:1;z-index:1}
#yardGame .south small{top:auto;bottom:89%}
#yardGame .score{position:relative;min-height:clamp(28px,5.3vmin,52px);margin-top:4px}
#yardGame .dice{display:flex;gap:4px;background:#301808;position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);pointer-events:none;border-radius:7px;padding:4px;z-index:2;box-shadow:0 3px 6px #40190877}
#yardGame .dice span{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);place-items:center;width:clamp(17px,min(3.8vmin,3.6vw),40px);aspect-ratio:1;background:linear-gradient(135deg,#fffdf6,#f7dcad);box-shadow:0 2px 0 #997752;border-radius:16%;padding:clamp(1px,.35vmin,4px)}
#yardGame .dice i{width:77%;aspect-ratio:1;background:#271814;border-radius:100%}
#yardGame .dice .one{background:#a43127}
#yardGame .used{opacity:.42}
#yardGame .hint{color:#fff;flex:1;min-width:12em}
#yardGame .options{display:grid;grid-template-columns:1fr 1fr;gap:.6em;margin:.8em 0}
#yardGame .options.rivals{grid-template-columns:repeat(3,1fr)}
#yardGame .rivals button{padding:.83em .22em;display:grid;gap:.32em;align-content:center}
#yardGame .rivals small{color:#a5ccce;font:600 .82em/1.25 system-ui;letter-spacing:0}
#yardGame .options .active{background:#60d1bd12;color:#acfff0;border-color:#78d5c4;box-shadow:inset 0 0 0 1px #78d5c4}
#yardGame .options .active small{color:#bcf4e8}
#yardGame p{line-height:1.5;margin:.8em 0 1.3em;color:#d7e5ec}
#yardGame .setup{max-width:570px;padding:clamp(17px,3.6vmin,34px)}
#yardGame .setup h2{font-size:clamp(23px,4vmin,37px)}
#yardGame .sub{font-size:.8em;color:#9cd7c9;letter-spacing:.07em;font-weight:750}
#yardGame .setup .sub{color:#ffc750;margin-bottom:.6em}
#yardGame .start{width:100%;padding:1em;margin-top:.5em}
#yardGame .round{border-top:1px solid #fff2;padding-top:1.05em}
#yardGame .round .sub{margin:0}
#yardGame .round span{font-weight:600;font-size:.88em;color:#d7e5ec}
#yardGame .win{font-size:1.1em;font-weight:750;color:#ffd771}
#yardGame .turn{min-height:2.7em}
#yardGame .turn button{white-space:nowrap}
@media(max-width:640px) and (orientation:portrait){#yardGame .field{aspect-ratio:1.2}#yardGame .hint{min-width:100%}#yardGame .rivals button{font-size:clamp(10px,3vw,14px)}#yardGame .combo b{padding:.3em .12em;font-size:9px}#yardGame .dice{gap:2px;padding:3px}#yardGame .spot small{font-size:9px}#yardGame .score{font-size:clamp(9px,2.5vw,12px);letter-spacing:0}}
@media(max-height:510px){#yardGame{padding:3px;font-size:11px}#yardGame section{width:min(94vw,114vh);padding:5px}#yardGame .score{margin:0;min-height:26px}#yardGame .field{margin:4px 0}#yardGame h2{font-size:16px}#yardGame .setup{max-width:580px;width:92vw;padding:10px 18px}#yardGame .setup .options,#yardGame .setup p{margin:.45em 0}#yardGame .round{padding-top:.45em}#yardGame .setup button{padding:.58em}#yardGame .setup .sub{margin:0}#yardGame .field{aspect-ratio:2.16}}
`
const names = ['Areg', 'Lilit', 'Grandpa Vahan']
const die = () => 1 + Math.floor(Math.random() * 6)
export function sit(host, leave, sound) {
  const panel = document.createElement('section'),
    style = document.createElement('style')
  style.textContent = css
  host.replaceChildren(style, panel)
  let long = false,
    level = 2,
    state,
    who,
    mode,
    rolled = [],
    paths = [],
    moves = [],
    undo = [],
    selected,
    original,
    last,
    delay = 0,
    robot = [],
    pass,
    message = '',
    best = 0,
    closed = false
  const button = (label, fn, cls = '', disabled = false, parent = panel) => {
    const b = document.createElement('button')
    b.className = cls
    b.textContent = label
    b.disabled = disabled
    b.onclick = fn
    parent.append(b)
    return b
  }
  const row = (c = 'row') => {
    const q = document.createElement('div')
    q.className = c
    panel.append(q)
    return q
  }
  function exit() {
    if (!closed) {
      closed = true
      leave(best > 0, best)
    }
  }
  // Capture on the panel, which survives redraws. A short tap still uses
  // the same click handler as a keyboard or assistive-technology activation.
  let held
  panel.onpointerdown = (e) => {
    const el = e.target.closest('[data-source]')
    if (held || !el || !e.isPrimary || e.button !== 0) return
    e.preventDefault()
    panel.setPointerCapture(e.pointerId)
    held = { id: e.pointerId, el, x: e.clientX, y: e.clientY, previous: selected }
  }
  function target(e) {
    const el = document.elementFromPoint(e.clientX, e.clientY)?.closest('.land')
    return el && panel.contains(el) ? el : null
  }
  panel.onpointermove = (e) => {
    if (!held || e.pointerId !== held.id) return
    if (!held.ghost) {
      if (Math.hypot(e.clientX - held.x, e.clientY - held.y) < 6) return
      const ghost = document.createElement('span')
      ghost.className = 'chip drag'
      ghost.style.width = Math.max(24, held.el.getBoundingClientRect().width * 0.84) + 'px'
      ghost.setAttribute('aria-hidden', 'true')
      held.ghost = ghost
      host.append(ghost)
      selected = Number(held.el.dataset.source)
      draw()
    }
    held.ghost.style.left = e.clientX + 'px'
    held.ghost.style.top = e.clientY + 'px'
    const over = target(e)
    if (held.over !== over) {
      held.over?.classList.remove('hover')
      held.over = over
      over?.classList.add('hover')
    }
  }
  function release(e) {
    if (!held || (e && held.id !== e.pointerId)) return
    const drag = held
    held = null
    if (panel.hasPointerCapture(drag.id)) panel.releasePointerCapture(drag.id)
    drag.ghost?.remove()
    const drop = e?.type === 'pointerup' && (drag.ghost ? target(e) : drag.el)
    if (drop) drop.click()
    else if (drag.ghost) {
      selected = drag.previous
      draw()
    }
  }
  panel.onpointerup = panel.onpointercancel = panel.onlostpointercapture = release
  function header(title) {
    const r = row()
    r.innerHTML = '<h2>' + title + '</h2>'
    button('Leave ×', () => exit(), 'leave', false, r)
  }
  function setup() {
    mode = 'setup'
    panel.className = 'setup'
    panel.innerHTML = '<div class="sub">ՆԱՐԴԻ　/　MUSEUM COURTYARD</div>'
    header('Pull up a chair')
    const variants = row('options')
    function option(parent, label, on, select) {
      const b = button(
        label,
        () => {
          select()
          setup()
        },
        on ? 'active' : '',
        false,
        parent,
      )
      b.setAttribute('aria-pressed', on)
      return b
    }
    option(variants, 'Short nardi', !long, () => (long = false))
    option(variants, 'Long nardi', long, () => (long = true))
    const help = document.createElement('p')
    help.textContent =
      'You play ivory. Move from 24 to 1 and take all 15 off. ' +
      (long
        ? 'Move one checker off the head per turn, or two on opening 3s, 4s or 6s. No hitting or trapping everyone behind six points.'
        : 'Land on a lone rival to send it to the bar. Re-enter from the bar first.') +
      ' Doubles give you four moves.'
    panel.append(help)
    const heading = row('row round')
    heading.innerHTML = '<div class="sub">OPPONENT</div><span>Win to earn stars</span>'
    const levels = row('options rivals')
    names.forEach((name, i) => {
      const b = option(levels, name, i + 1 === level, () => (level = i + 1))
      const rank = document.createElement('small')
      rank.textContent = ['Easy', 'Medium', 'Hard'][i] + '  ·  ' + '★'.repeat(i + 1)
      b.append(rank)
    })
    button('Roll for first move', open, 'active start')
  }
  function open() {
    state = newBoard(long)
    last = null
    let a = die(),
      c = die()
    while (a === c) c = die()
    who = a > c ? 0 : 1
    message = 'You rolled ' + a + ' · ' + names[level - 1] + ' rolled ' + c + '. '
    roll(long ? [die(), die()] : [a, c])
  }
  function roll(pair = [die(), die()]) {
    rolled = pair
    mode = 'move'
    original = state
    undo = []
    selected = null
    moves = []
    sound('roll')
    paths = turns(state, who, pair)
    pass = !paths.length
    if (who) {
      robot = choose(state, 1, paths, level)
      delay = 0.72
    }
    draw()
  }
  function advance(route) {
    if (!who) undo.push(moves.length)
    const before = state.sides[1 - who].bar
    for (const m of route) {
      state = play(state, who, m)
      moves.push(m)
      last = m.to === 24 ? null : who ? opposite(m.to, long) : m.to
    }
    selected = null
    const hits = state.sides[1 - who].bar - before
    message = hits
      ? who
        ? 'Hit! Back to the bar. '
        : hits === 1
          ? 'One to the bar! '
          : hits + ' to the bar! '
      : ''
    if (state.sides[who].off === 15) {
      mode = 'win'
      if (!who) best = Math.max(best, level)
    }
    sound(mode === 'win' && !who ? 'win' : 'move', route.length)
    draw()
    // Trace the actual intermediate landings without delaying the next move.
    if (last != null && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const point = (i) => panel.querySelector('[data-point="' + i + '"]')
      const chip = point(last)?.querySelector('.chip:last-of-type')
      if (!chip) return
      const end = chip.getBoundingClientRect()
      const frames = route.map(({ from }) => {
        const el =
          from === -1
            ? panel.querySelector(who ? '.rail:not(.south)' : '.rail.south')
            : point(who ? opposite(from, long) : from)
        const box = (el.querySelector('.chip:last-of-type') ?? el).getBoundingClientRect()
        const x = box.x + box.width / 2 - end.x - end.width / 2
        const y = box.y + box.height / 2 - end.y - end.height / 2
        return { transform: 'translate(' + x + 'px,' + y + 'px)', zIndex: 4 }
      })
      frames.push({ transform: 'translate(0,0)', zIndex: 4 })
      chip.animate(frames, { duration: 120 * route.length, easing: 'ease-out' })
    }
  }
  function end() {
    state.sides[who].first = false
    who = 1 - who
    mode = 'roll'
    message = ''
    rolled = []
    moves = []
    selected = null
    if (who) delay = 0.48
    draw()
  }
  function draw() {
    panel.className = ''
    panel.replaceChildren()
    const name = names[level - 1]
    header((long ? 'Long' : 'Short') + ' nardi　·　' + name)
    const info = row('row sub score')
    info.innerHTML =
      '<span>IVORY　' +
      pips(state.sides[0]) +
      ' pips</span><span>WALNUT　' +
      pips(state.sides[1]) +
      ' pips</span>'
    const field = row('field')
    field.setAttribute('aria-label', 'Nardi board')
    const options = who || mode !== 'move' ? new Map() : moveOptions(paths, moves)
    const targets = options.get(selected)
    function spot(i, south, k = null) {
      const rail = k !== null
      const v = rail
        ? state.sides[k][i === 24 ? 'off' : 'bar']
        : state.sides[0].row[i] || state.sides[1].row[opposite(i, long)]
      const dark = rail ? k : !state.sides[0].row[i]
      const own = !rail || k === 0
      const source = own && options.has(i)
      const land = own && targets?.get(i)
      const combo = land?.length > 1
      const b = button(
        '',
        () => {
          if (land) advance(land)
          else {
            selected = selected === i ? null : i
            draw()
          }
        },
        'spot ' +
          (rail ? 'rail' : 'point') +
          (south ? ' south' : '') +
          (i % 2 ? ' dark' : '') +
          (land
            ? combo
              ? ' land combo'
              : ' land'
            : source
              ? selected === i
                ? ' chosen'
                : ' playable'
              : !rail && last === i
                ? ' last'
                : ''),
        !source && !land,
        field,
      )
      if (!rail) b.dataset.point = i
      if (source) b.dataset.source = i
      const label = rail ? (i === 24 ? 'Off' : 'Bar') : 24 - i
      let description =
        (rail ? (k ? 'Walnut ' : 'Ivory ') : '') + label + ' · ' + v + (v ? (dark ? ' walnut' : ' ivory') : '')
      if (rail) b.innerHTML = long && i === -1 ? '◆' : label + '<br>' + v
      else {
        b.innerHTML = '<small>' + label + '</small>'
        for (let j = 0; j < Math.min(v, 4); j++) {
          const c = document.createElement('span')
          c.className = 'chip' + (dark ? ' brown' : '')
          c.style[south ? 'bottom' : 'top'] = 1 + j * 19 + '%'
          if (j === 3 && v > 4) c.textContent = v
          b.append(c)
        }
      }
      if (combo) {
        const badge = document.createElement('b')
        const dice = land.map((m) => m.die).join('+')
        badge.textContent = land.length > 2 ? land.length + '×' + land[0].die : dice
        b.append(badge)
        const via = land
          .slice(0, -1)
          .map((m) => 24 - m.to)
          .join(' → ')
        b.title = 'Play ' + dice + ' via ' + via
        description += ' · ' + b.title
      }
      b.setAttribute('aria-label', description)
    }
    for (const south of [false, true]) {
      for (let j = 0; j < 12; j++) {
        if (j === 6) spot(-1, south, south ? 0 : 1)
        spot(south ? 12 + j : 11 - j, south)
      }
      spot(24, south, south ? 0 : 1)
    }
    if (rolled.length) {
      let dice = rolled[0] === rolled[1] ? [...rolled, ...rolled] : rolled.slice()
      const d = document.createElement('div')
      d.className = 'dice'
      for (const m of moves) dice.splice(dice.indexOf(m.die), 1)
      const values = [...moves.map((m) => m.die), ...dice]
      d.setAttribute('role', 'img')
      d.setAttribute(
        'aria-label',
        'Rolled ' + rolled.join(' and ') + '. Remaining ' + (dice.join(', ') || 'none'),
      )
      const dots = [[], [5], [1, 9], [1, 5, 9], [1, 3, 7, 9], [1, 3, 5, 7, 9], [1, 3, 4, 6, 7, 9]]
      for (const [index, value] of values.entries()) {
        const face = document.createElement('span')
        if (index < moves.length) face.className = 'used'
        face.dataset.die = value
        for (const dot of dots[value]) {
          const pip = document.createElement('i')
          pip.style.gridArea = Math.ceil(dot / 3) + '/' + (((dot - 1) % 3) + 1)
          if (value === 1) pip.className = 'one'
          face.append(pip)
        }
        d.append(face)
      }
      info.append(d)
    }
    const actions = row('row turn'),
      hint = document.createElement('span')
    hint.className = 'hint'
    hint.setAttribute('aria-live', 'polite')
    actions.append(hint)
    const action = (label, fn, cls = 'active') => button(label, fn, cls, false, actions)
    if (mode === 'win') {
      const quote = who
        ? ['Coffee’s on you, jan!', 'Next time, meet me at the fountains.', 'Same chair tomorrow?']
        : [
            'I owe you a coffee at Kondi Hayat.',
            'Fine, you win. See you at Vardavar!',
            'Ապրե՛ս։ Now teach my grandson.',
          ]
      hint.classList.add('win')
      hint.textContent =
        (who ? name + ' wins.' : 'You won! ' + '★'.repeat(level)) + '  “' + quote[level - 1] + '”'
      action('Rematch', open, who ? 'active' : '')
      if (who) action('Change game', setup, '')
      if (best) action('Collect stars', exit)
    } else if (who)
      hint.textContent =
        message +
        (mode === 'roll'
          ? name + ' is rolling…'
          : pass
            ? 'No legal move. Your turn next.'
            : name + ' is playing…')
    else if (mode === 'roll') {
      hint.textContent = 'Your turn · Ivory'
      action('Roll dice', () => roll())
    } else {
      hint.textContent =
        message +
        (pass
          ? 'Blocked. Pass this turn.'
          : options.size
            ? selected === null
              ? state.sides[0].bar
                ? 'Enter from the bar first.'
                : 'Drag an ivory checker or tap it.'
              : [...targets.values()].some((route) => route.length > 1)
                ? 'Choose a sum for one move, or play a single die.'
                : 'Move to a highlighted point.'
            : 'Pass the dice to ' + name + '.')
      if (moves.length)
        action(
          'Undo',
          () => {
            message = ''
            moves.length = undo.pop()
            selected = null
            state = moves.reduce((s, m) => play(s, 0, m), original)
            last = null
            draw()
          },
          '',
        )
      if (!options.size) action(pass ? 'Pass' : 'End turn', end)
    }
  }
  setup()
  return {
    blur: () => release(),
    press(k) {
      if (k === 'Escape') return exit()
      if (closed || held) return
      if (k === 'Space' || k === 'Enter') {
        const focused = document.activeElement
        if (panel.contains(focused) && focused.matches('button:enabled')) focused.click()
        else panel.querySelector('.start,.turn button.active')?.click()
      } else if (k === 'Tab' || k.startsWith('Arrow')) {
        const list = [...panel.querySelectorAll('button:enabled')]
        const here = list.indexOf(document.activeElement)
        const step = k === 'ArrowLeft' || k === 'ArrowUp' ? -1 : 1
        const first = panel.querySelector('.land, .playable, .options button.active, .turn button.active')
        const next = here === -1 ? (first ?? list[0]) : list[(here + step + list.length) % list.length]
        next?.focus()
      }
    },
    tick(dt) {
      if (closed || !who || mode === 'setup' || mode === 'win') return
      delay -= dt
      if (delay > 0) return
      if (mode === 'roll') roll()
      else if (robot.length) {
        advance([robot.shift()])
        delay = 0.38
      } else end()
    },
  }
}
