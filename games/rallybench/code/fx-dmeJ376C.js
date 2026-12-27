import{C as e,D as t,E as n,F as r,O as i,P as a,S as o,T as s,_ as c,a as l,h as u,j as d,k as f,l as p,m,v as h,w as g,y as _}from"./main-86VcwsEJ.js";import{F as v,N as y,j as b}from"./ui-Chc54dQj.js";var x=`// Part 2: births. A job is one wheel, one kind of water and 1/240 s. Drops do not leave the tyre evenly but in sheets and strings: speeds and angles follow a smooth noise of time and angle.
@group(1) @binding(1) var<storage, read> jobs: array<Job>;
@group(1) @binding(2) var<storage, read_write> drops: array<Drop>;
@group(1) @binding(3) var<storage, read_write> puffs: array<Puff>;

fn job_of(i: u32, base: u32, n: u32) -> u32 { var lo = 0u; var hi = n; while (hi - lo > 1u) { let m = (lo + hi) / 2u; if (jobs[base + m].first <= i) { lo = m; } else { hi = m; } } return base + lo; }

fn slot_at(J: Job, t: f32, c: vec3f) -> Slot { return Slot(c, t, J.f, J.v, J.water, J.slope, J.spin, 0, J.side, J.rear, 0, 0); }

@compute @workgroup_size(64) fn birth_drops(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= X.births.x) { return; }
  let J = jobs[job_of(id.x, 0u, X.jobs.x)]; let n = id.x - J.first; dice = hash_u(J.seed + n * 2654435761u);
  let u = (f32(n) + roll()) / f32(J.count); let t = mix(J.t0, J.t1, u); let c = mix(J.p0, J.p1, u); let f = vec3f(J.f, dot(J.f, J.slope)); let rt = vec3f(J.f.y, -J.f.x, dot(vec2f(J.f.y, -J.f.x), J.slope));
  let v = J.v; let hd = vec3f(J.head, dot(J.head, J.slope)); let ht = vec3f(J.head.y, -J.head.x, 0); let way = 37.7 * (J.side + 2.3 * J.rear); var d: Drop; d.t0 = t; d.p = c; var vel = vec3f(0); var r = .0005; d.glint = roll();
  if (J.kind == 1u) {
    // the film that sticks to the tread and is thrown off tangentially
    var la = roll() * 1.04 - .52; if (roll() < .75) { la = (floor(roll() * 5.99) - 2.5) / 5.4 + .025 * gauss(); }
    let ph = min(.035 - log(1 - roll() * .9999) * .166 * (1 + .5 * noise2(t * 45, la * 3 + way)), 1.2); let et = .86 + .14 * roll(); let U = J.spin;
    d.p += ht * (la * TREAD) - hd * (ROUND * sin(ph)); d.p.z += max(RADIUS - ROUND * cos(ph), 0) + .006;
    vel = (f * v - hd * (U * cos(ph) * et)) * .9 + ht * (max(v, abs(U)) * (la * .30 + J.side * .030 * (1 + noise2(t * 30, la * 2 + way)) + .016 * gauss() + .05 * noise2(t * 110, la * 5 + way))); vel.z += U * et * sin(ph) + .5 * roll(); r = .00050 * exp(.45 * gauss());
  } else if (J.kind == 2u) {
    // squeezed out sideways
    let sd = select(-1.0, 1.0, roll() < .68) * J.side; let be = pow(roll(), 1.5); let g3 = roll(); let g4 = roll(); let burst = noise2(t * 24, sd * 3 + way);
    let sp = v * (.10 + .20 * (1 - be) + .10 * noise2(t * 70, be * 2 + sd * 9 + way)) * (.30 + .85 * pow(g3, .55)) * (.72 + .36 * burst); let el = radians(5 + 44 * be + 9 * noise2(t * 120, be * 3 + sd * 9 + way) + 8 * g4 * g4 * g4 + 2 * gauss());
    d.p += rt * (sd * TREAD * .52) + f * (.10 * roll() - .05); d.p.z += .008; vel = rt * (sd * sp * cos(el)) + f * (v * (.03 + .20 * roll() + .12 * noise2(t * 50, be * 2 + sd * 9 + way))); vel.z += sp * sin(el); r = .00042 * exp(.45 * gauss());
  } else if (J.kind == 5u) {
    // a wheel that slides ploughs the film of water before it: a low, dense fan in the direction of the slide
    let sl = J.water; let be = pow(roll(), 1.6); let az = gauss() * .45; let el = radians(5 + 42 * be + 8 * noise2(t * 60, be * 3 + way)); let sp = sl * (.45 + .75 * roll()) * (.8 + .4 * noise2(t * 40, az * 2 + way)); let e = f * cos(az) + rt * sin(az);
    d.p += hd * ((roll() - .5) * .24) + e * .10; d.p.z += .010; vel = f * (v * .30) + e * (sp * cos(el)); vel.z += sp * sin(el); r = .00050 * exp(.5 * gauss());
  } else if (J.kind == 6u) {
    // mud and small stones off the tread
    let ph = min(.05 - log(1 - roll() * .9999) * .30, 1.3); let U = J.spin * (.80 + .2 * roll()); let la = roll() - .5;
    d.p += ht * (la * TREAD) - hd * (ROUND * sin(ph)); d.p.z += max(RADIUS - ROUND * cos(ph), 0) + .01; vel = (f * v - hd * (U * cos(ph))) * .92 + ht * (gauss() * (.6 + .05 * abs(U)) + J.side * .5) ; vel.z += abs(U) * sin(ph) * (.6 + .5 * roll()) + .4 * roll(); r = clamp(.0026 * exp(.62 * gauss()), .0011, .013);
  } else if (J.kind == 8u) {
    // leaves that the car whirls up from the road
    d.p += rt * (gauss() * .55) - f * (roll() * 1.2); d.p.z += .04 + .25 * roll(); vel = f * (v * (.12 + .38 * roll())) + rt * (gauss() * 1.7) + vec3f(0, 0, 1.2 + .085 * v * roll()); r = mix(.010, .021, roll());
  } else if (J.kind == 3u) {
    // drops around the sheets out of standing water
    let sd = select(-1.0, 1.0, roll() < .66) * J.side; let w = throw_side(slot_at(J, t, c), pow(roll(), 1.1) * 1.06, sd, floor(roll() * 2), gauss() * .9); d.p = w.p; vel = w.v * (1 + .05 * gauss()) + vec3f(gauss(), gauss(), gauss()) * (.012 * v); r = .00052 * exp(.45 * gauss());
  } else {
    let w = throw_bow(slot_at(J, t, c), roll(), floor(roll() * 2), gauss() * .9); d.p = w.p; vel = w.v * (1 + .04 * gauss()) + vec3f(gauss(), gauss(), gauss()) * (.012 * v); r = .0014 * exp(.55 * gauss()); d.air = J.f * (v * (.30 + .25 * roll())); vel -= vec3f(d.air, 0);
  }
  d.s0 = max(length(vel), .05); d.d = vel / d.s0; d.k = clamp(2.5e-4 / r, .06, 2.2); if (J.kind != 4u) { d.air = J.f * (v * (.10 + .14 * roll())); } if (J.kind == 4u) { d.k = .085 * exp(.6 * gauss()); } if (J.kind == 8u) { d.k = 3.2; } d.w = select(J.area * exp(.35 * gauss()), 3.1416 * r * r, J.kind >= 6u); d.r = r; d.kind = J.kind; d.life = 1.5 * (.55 + .45 * roll());
  // where does it come down: on the ground, on the car, on the flap behind the wheel
  let wheelY = select(1.23, -1.23, J.rear > .5); var last = 0.0; var a = .010; var before = vec3f(0); let car0 = F.carPos + X.carVel * (t - X.now);
  for (var i = 0; i < 20; i++) {
    let q = fly(d.p, d.d, d.s0, d.air, d.k, a).p; let h = q.z - (c.z + dot(q.xy - c.xy, J.slope)); let l = q - car0 - X.carVel * a; let o = vec3f(dot(l, F.carX), dot(l, F.carY), dot(l, F.carZ));
    if (h < 0) { var lo = last; var hi = a; for (var k = 0; k < 7; k++) { let m = (lo + hi) * .5; let p = fly(d.p, d.d, d.s0, d.air, d.k, m).p; if (p.z < c.z + dot(p.xy - c.xy, J.slope)) { hi = m; } else { lo = m; } } d.life = min(d.life, lo); break; }
    if (in_body(o)) { d.life = min(d.life, last); break; }
    let flap = wheelY - .43; if (i > 0 && (before.y - flap) * (o.y - flap) < 0) { let m = mix(before, o, (flap - before.y) / (o.y - before.y)); if (abs(abs(m.x) - .775) < .125 && m.z > select(.16, .115, J.rear > .5) && m.z < .5) { d.life = min(d.life, mix(last, a, .5)); break; } }
    before = o; last = a; if (a >= d.life) { break; } a = min(a * 1.35 + .004, d.life);
  }
  drops[(X.births.y + id.x) & (DROPS - 1u)] = d;
}

@compute @workgroup_size(64) fn birth_puffs(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= X.puffs.x) { return; }
  let J = jobs[job_of(id.x, X.jobs.z, X.jobs.y)]; let n = id.x - J.first; dice = hash_u(J.seed + n * 2654435761u);
  let u = (f32(n) + roll()) / f32(J.count); var p: Puff; p.t0 = mix(J.t0, J.t1, u); p.p = mix(J.p0, J.p1, u); let rt = vec3f(J.f.y, -J.f.x, 0); p.p += rt * ((roll() - .5) * TREAD); p.p.z += .03;
  p.f = J.f; p.v = J.v; p.side = J.side; p.rear = J.rear; p.w = J.area * exp(.4 * gauss()); p.kind = J.kind; p.life = 2.6;
  if (J.kind == 10u) { p.u = vec4f(min(-log(max(roll() * roll(), 1e-6)) * .235, 1.2), .52 + .36 * gauss(), .5 + .33 * gauss(), roll()); }
  else if (J.kind >= 13u) { // steam of a sliding or spinning wheel, exhaust: out of one place with a speed
    let e = vec3f(gauss(), gauss(), gauss()); p.p = mix(J.p0, J.p1, u); var vel = vec3f(J.head * J.v, 0); var k = 1.6;
    if (J.kind == 13u) { p.p += e * vec3f(.07, .07, .02); p.p.z = max(p.p.z, J.p0.z + .02); vel += vec3f(J.f * J.spin, .9 + 1.6 * roll()) + e * (.35 + .05 * J.spin); } else { p.p += e * .012; vel += vec3f(J.f * J.spin, 0) + e * (.10 + .06 * abs(J.spin)); k = 1.1; }
    p.u = vec4f(vel, k * exp(.35 * gauss())); p.life = select(2.4, 1.9, J.kind == 15u); }
  else { // torn off the sheets: starts like them and is stopped by the air
    let c = mix(J.p0, J.p1, u); var w: Throw; if (J.kind == 11u) { w = throw_side(slot_at(J, p.t0, c), pow(roll(), .9), select(-1.0, 1.0, roll() < .72) * J.side, floor(roll() * 2), gauss()); } else { w = throw_bow(slot_at(J, p.t0, c), roll(), floor(roll() * 2), gauss()); }
    let vel = w.v * (.92 + .10 * gauss()) + vec3f(gauss(), gauss(), gauss()) * (.02 * J.v); p.p = w.p; p.u = vec4f(vel, select(.9, .3, J.kind == 12u) * exp(.5 * gauss())); p.life = 2.0; }
  puffs[(X.puffs.y + id.x) & (PUFFS - 1u)] = p;
}
`,S=`// Part 3b: clouds after a blow. Nothing is remembered: where a parcel is follows from its number and its age, so a replay can run in any direction.
struct Cloud {
  at: vec3f, age: f32,                        // where it starts, seconds since then
  push: vec3f, spread: f32,                   // speed of the whole cloud, speed at which it opens
  tint: vec3f, area: f32,                     // colour in white light; area that one parcel covers, m2
  high: f32, wet: f32, every: f32, seed: u32, // height of the start over the ground, rain, half width of the start
  first: u32, count: u32, number: u32, spare: u32,   // parcels before this cloud, its own ones, how many of a hundred are spray
  n: vec3f, wall: f32,                        // away from the obstacle; 1 = that stands upright, 0 = the ground
}
@group(1) @binding(1) var<storage, read> clouds: array<Cloud>;

/** Way of something that starts with the speed v and is slowed down by the air, k per metre. */
fn braked(v: vec3f, k: f32, a: f32) -> vec3f { let s = max(length(v), .01); return v * (log(1 + k * s * a) / (k * s)); }

/** The blow presses the air out between car and obstacle, and with it whatever lies there. It comes to rest after a metre or two, hangs there, spreads and sinks. */
fn dust_at(start: vec3f, v: vec3f, k: f32, sink: f32, ground: f32, r: f32, a: f32) -> vec3f { var p = start + braked(v, k, a) + vec3f(F.wind.xy * (a * .5 * a / (a + .6)), -sink * a * a / (a + .5)); p.z = max(p.z, ground + .3 * r); return stir(p, a, ground, 0); }

@compute @workgroup_size(64) fn move_clouds(@builtin(global_invocation_id) id: vec3u) {
  var k = 0u; loop { if (k >= X.jobs.w) { return; } if (id.x < clouds[k].first + clouds[k].count) { break; } k++; } let c = clouds[k]; let j = id.x - c.first;
  dice = hash_u(c.seed + j * 2654435761u); let a = c.age - .06 * roll() * roll(); let water = roll() * 100 < f32(c.number); let life = select(1.9, 1.2, water) * (.55 + .45 * roll()); if (a <= 0 || a >= life) { return; }
  let ground = c.at.z - c.high; let up = vec3f(0, 0, 1); var out: vec3f; var start: vec3f; var fast = c.spread; var k1 = 1.5;
  if (c.wall > .5) {
    // a crown around the place of contact: up over the edge of the bonnet and out to both sides, some of it back over the bonnet
    let turn = 3.1415927 * (1.12 * roll() - .06); let flat = vec3f(-c.n.y, c.n.x, 0); let crown = flat * cos(turn) + up * sin(turn); out = crown + c.n * (.8 * roll() - .25); start = c.at + crown * (c.every * vec3f(1, 1, 1.2) * sqrt(roll())) + up * .08; let quick = roll(); fast *= .22 + 1.05 * quick * quick; if (water) { k1 = .9; }
  } else {
    let turn = 6.2831853 * roll(); let flat = vec3f(cos(turn), sin(turn), 0); fast *= .2 + roll(); out = flat * select(1.0, 1.4, water) + up * ((.08 + .5 * roll()) * select(1.0, .55, water)); start = c.at + flat * (c.every * sqrt(roll())) - up * (c.high * mix(.9 * roll(), .95, f32(water)));      // spray leaves the road low and flat
  }
  let v = c.push * (.5 + roll()) + out * fast; let sink = select(.05 + .22 * c.wet, .9, water); let r = select(.07 + .36 * sqrt(a), .05 + .26 * sqrt(a), water); let p = dust_at(start, v, k1, sink, ground, r, a); let vel = (p - dust_at(start, v, k1, sink, ground, r, max(a - .012, 0))) / .012;
  // at first it shoots out in rays, then it hangs in the air
  let w = c.area * exp(.5 * gauss()) * smoothstep(0, .03, a) * exp(-a / .6) * (1 - smoothstep(life * .5, life, a)); put_long(p, vel, vel * .022, r, w, vec2f(.4, 1.3), p.z - ground, select(c.tint * (.8 + .35 * roll()), mix(vec3f(.92), c.tint * .8, roll()), water), roll() + f32(water));
}
`,C=`// Water in the air around the car, part 1: data and flight. Everything flies on a path in closed form: where a drop is at any time follows from its birth alone.
struct FxFrame {
  prevVP: mat4x4f,                      // the picture before this one: position relative to its camera -> clip space
  camStep: vec3f, now: f32,             // way of the camera since then; clock of the car
  along: vec2f, back: f32, gain: f32,   // direction of the road at the car; seconds between the two pictures; exposure time / that
  size: vec4f,                          // picture: width, height, 1 / width, 1 / height
  inner: vec4f,                         // depth of the world: width, height; near plane of the world, of the bonnet
  carVel: vec3f, tail: f32,             // velocity of the car; heading in which its mist lies, rad
  births: vec4u,                        // drops: births in this picture, place of the first one in the ring, first living one, number of those
  puffs: vec4u,                         // mist: the same
  jobs: vec4u,                          // jobs for drops, for mist, first job for mist, clouds after a blow
  mist: vec4f,                          // size of the mist picture, 1 / size
  lens: vec4f,                          // radius of the opening of the lens, 1 / distance where it is sharp, log2 of the distance of the car; free
  flame: vec4f,                         // flames at the exhaust, puffs of smoke; free; how much detail there may be, 0 .. 1
  veil: vec4f,                          // mist behind the car that shows no parcels: area per metre of its way, bend of the way, speed, how far it reaches
  steam: vec4f,                         // the largest of the small pictures of the steam: width, height; pixels that a parcel is wide at least in the finest one that is in use; which one that is
  flames: array<vec4f, 6>,              // two for each flame (src/render/flames.ts): how far its tip and its end are behind the mouth, brightness, pattern; how far the tip is carried to the right and up, age 0 .. 1, width
  smokes: array<vec4f, 12>,             // two for the smoke of each bang: its middle seen from the mouth (right, behind, up), pattern; half length without its ends, half width, how dense, how bright its stuff is
}
@group(1) @binding(0) var<uniform> X: FxFrame;

const G9 = 9.81; const DROPS = 65536u; const PUFFS = 16384u; const STREAKS = 163840u; const TREAD = .205; const RADIUS = .325; const ROUND = .350;   // of a tyre: how high its middle is above the road; where water leaves it (outside of the blocks)
struct Job { p0: vec3f, t0: f32, p1: vec3f, t1: f32, f: vec2f, v: f32, side: f32, slope: vec2f, water: f32, area: f32, head: vec2f, spin: f32, rear: f32, seed: u32, first: u32, count: u32, kind: u32 }
/** p, t0 = birth; d, s0 = direction and speed; air = the air that the car drags along; k = drag per metre; life = until it meets road or car; w = area that it covers, m2; r = radius to be seen, m */
struct Drop { p: vec3f, t0: f32, d: vec3f, s0: f32, air: vec2f, k: f32, life: f32, w: f32, r: f32, glint: f32, kind: u32 }
/** A parcel of mist. */
struct Puff { p: vec3f, t0: f32, f: vec2f, v: f32, side: f32, u: vec4f, w: f32, rear: f32, life: f32, kind: u32 }
struct Flight { p: vec3f, v: vec3f }

/** Where a drop is a seconds after its birth, and how fast: drag, weight, air that is dragged along by the car (dies off with (1 + a / .34)^(-2/3)). */
fn fly(p: vec3f, dir: vec3f, s0: f32, air: vec2f, k: f32, a: f32) -> Flight {
  let q = 1 + k * s0 * a; let e = 1 + a / .34; let vt = sqrt(G9 / k); let g = min(G9 * a / vt, 12.0); let c = pow(e, .3333333); var o: Flight;
  o.p = p + dir * (log(q) / k) + vec3f(air * (1.02 * (c - 1)), -vt * vt / G9 * (g + log(1 + exp(-2 * g)) - .6931472)); o.v = dir * (s0 / q) + vec3f(air / (c * c), -vt * tanh(g)); return o;
}

// ---------------------------------------------------------------- chance
var<private> dice: u32;
fn roll() -> f32 { dice = dice * 747796405u + 2891336453u; let x = ((dice >> ((dice >> 28u) + 4u)) ^ dice) * 277803737u; return f32((x >> 22u) ^ x) * 2.3283064e-10; }
fn gauss() -> f32 { return sqrt(-2 * log(max(roll(), 1e-7))) * cos(6.2831853 * roll()); }
fn lattice(i: vec2i) -> f32 { return hash1((u32(i.x) * 1597334677u) ^ (u32(i.y) * 3812015801u)) * 2 - 1; }
/** Smooth noise, -1 .. 1. */
fn noise2(x: f32, y: f32) -> f32 { let p = vec2f(x, y); let i = vec2i(floor(p)); let f = fract(p); let u = f * f * (3 - 2 * f); return mix(mix(lattice(i), lattice(i + vec2i(1, 0)), u.x), mix(lattice(i + vec2i(0, 1)), lattice(i + vec2i(1, 1)), u.x), u.y); }
fn corner(i: vec3i) -> vec3f { let h = hash_u((u32(i.x) * 1597334677u) ^ (u32(i.y) * 3812015801u) ^ (u32(i.z) * 2798796415u)); return vec3f(f32(h & 1023u), f32((h >> 10u) & 1023u), f32((h >> 20u) & 1023u)) / 511.5 - 1; }
/** Three smooth noises at once. */
fn noise3(p: vec3f) -> vec3f {
  let i = vec3i(floor(p)); let f = fract(p); let u = f * f * (3 - 2 * f);
  let a = mix(corner(i), corner(i + vec3i(1, 0, 0)), u.x); let b = mix(corner(i + vec3i(0, 1, 0)), corner(i + vec3i(1, 1, 0)), u.x); let c = mix(corner(i + vec3i(0, 0, 1)), corner(i + vec3i(1, 0, 1)), u.x); let d = mix(corner(i + vec3i(0, 1, 1)), corner(i + vec3i(1, 1, 1)), u.x);
  return mix(mix(a, b, u.y), mix(c, d, u.y), u.z);
}

// ---------------------------------------------------------------- water that is thrown out of a puddle
/** Where the wheels were and how much water they met, every 1/120 s: the water of one moment is one line of a sheet. */
struct Slot { p: vec3f, t: f32, f: vec2f, v: f32, water: f32, slope: vec2f, spin: f32, amount: f32, side: f32, rear: f32, spare: f32, way: f32 }   // amount: m2 of drops per metre of road; way: along the road, m
struct Throw { p: vec3f, v: vec3f }
/** Sheet beside the wheel. be = 0 flat .. 1 steep, sd = -1 left, 1 right. Speeds and angles follow a smooth noise of time and angle, so the sheets have folds and fingers. */
fn throw_side(o: Slot, be: f32, sd: f32, layer: f32, fine: f32) -> Throw {
  let rt = vec3f(o.f.y, -o.f.x, dot(vec2f(o.f.y, -o.f.x), o.slope)); let f = vec3f(o.f, dot(o.f, o.slope)); let y = sd * 9 + 37.7 * (o.side + 2.3 * o.rear) + layer * 5.1; let t = o.t; let e = sqrt(clamp(o.water / .028, .30, 1.6));
  let lump = .40 + .55 * noise2(t * 7, be * 1.3 + y); let finger = noise2(t * 31, be * 2.3 + y) * .7 + noise2(t * 75, be * 5 + y) * .5; let sp = o.v * e * (.46 - .08 * be) * (1 + .26 * lump + .09 * finger + .06 * fine) * (1 - .16 * layer); let el = radians(9 + 57 * be * (1 + .20 * lump) + 3.0 * finger + 2 * fine);
  var r: Throw; r.p = o.p + rt * (sd * (TREAD * .5 + .012)) + f * (.08 * be - .02) + vec3f(0, 0, .012); r.v = rt * (sd * sp * cos(el)) + f * (o.v * (.04 + .24 * be + .08 * finger + .05 * lump)) + vec3f(0, 0, sp * sin(el)); return r;
}
/** Water that the shoulder of a front wheel pushes ahead: it goes up beside the bonnet, almost as fast as the car, until the air stops it. be = 0 low and forwards .. 1 steep and outwards. */
fn throw_bow(o: Slot, be: f32, layer: f32, fine: f32) -> Throw {
  let rt = vec3f(o.f.y, -o.f.x, dot(vec2f(o.f.y, -o.f.x), o.slope)) * o.side; let f = vec3f(o.f, dot(o.f, o.slope)); let y = 91.7 + 37.7 * o.side + layer * 5.1; let t = o.t; let e = sqrt(clamp(o.water / .028, .30, 1.6));
  let lump = noise2(t * 9, be * 1.6 + y); let finger = noise2(t * 30, be * 2.6 + y) * .7 + noise2(t * 90, be * 7 + y) * .5;
  var r: Throw; r.p = o.p + rt * (TREAD * .5 + .02 + .05 * be) + f * (.14 - .10 * be) + vec3f(0, 0, .015); r.v = f * (o.v * (1.02 - .22 * be + .08 * finger + .03 * fine)) + rt * (o.v * e * (.07 + .13 * be + .05 * lump + .02 * fine)) + vec3f(0, 0, o.v * e * max(.14 + .27 * be + .10 * lump + .07 * finger + .03 * fine, .03)); return r;
}
/** Is this place (car space) inside of the body? Box with bonnet, windscreen and open wheel arches. */
fn in_body(q: vec3f) -> bool {
  let ax = abs(q.x); if (ax > .86 || q.y < -1.84 || q.y > 2.02 || q.z < .235) { return false; }
  var top = 1.42; if (q.y > .75) { top = .93 - (q.y - .75) * .10; } else if (q.y > .0) { top = .95 + (.75 - q.y) * .62; } else if (q.y < -1.1) { top = 1.42 + (q.y + 1.1) * .62; }
  if (q.z > top) { return false; }
  let w = vec2f(min(abs(q.y - 1.23), abs(q.y + 1.23)), q.z - RADIUS); return !(ax > .60 && dot(w, w) < .385 * .385);
}
`,w=`// Part 4: drawing over the finished picture of the world. Mist goes into a small picture first: sums of optical depth, light, distance and its square, so the order does not matter and the mist fades softly behind and in front of things.
struct Streak { a: vec4f, b: vec4f, c: vec4f }
struct Blob { a: vec4f, b: vec4f, c: vec4f }
@group(1) @binding(1) var<storage, read> streaks: array<Streak>;
@group(1) @binding(2) var<storage, read> blobs: array<Blob>;
@group(1) @binding(3) var worldDepth: texture_depth_2d;
@group(1) @binding(4) var frontDepth: texture_depth_2d;
@group(1) @binding(5) var mistLight: texture_2d<f32>;                      // light * optical depth, optical depth
@group(1) @binding(6) var mistWhere: texture_2d<f32>;                      // log2 of the distance against that of the car * optical depth, the square of it * optical depth

/** Distance (along the view) of what stands in the picture at this place: world, or the bonnet in front of it. */
fn solid_at(uv: vec2f) -> f32 {
  let p = vec2i(clamp((uv + V.jitter.xy) * X.inner.xy, vec2f(0), X.inner.xy - 1)); var z = X.inner.z / max(textureLoad(worldDepth, p, 0), 1e-8);
  let n = textureDimensions(frontDepth); if (n.x > 1u) { z = min(z, X.inner.w / max(textureLoad(frontDepth, vec2i(uv * vec2f(n)), 0), 1e-8)); } return z;
}

// ---------------------------------------------------------------- mist
struct BlobOut { @builtin(position) pos: vec4f, @location(0) at: vec2f, @location(1) @interpolate(flat) c: vec4f, @location(2) @interpolate(flat) z: vec2f, @location(3) @interpolate(flat) seed: vec3f }
@vertex fn blob_vertex(@builtin(vertex_index) i: u32, @builtin(instance_index) k: u32) -> BlobOut {
  let b = blobs[k]; let q = (vec2f(f32(i & 1u), f32(i >> 1u)) * 2 - 1) * 2.6; var o: BlobOut; let hs = X.mist.xy * .5; let e = normalize(b.b.xy * hs + vec2f(1e-6, 0)); o.pos = vec4f(b.a.xy + b.b.xy * q.x + vec2f(-e.y, e.x) * (b.b.z * q.y) / hs, .5, 1); o.at = q; o.c = b.c; o.z = b.a.zw; o.seed = vec3f(fract(b.b.w * vec2f(1, 7.31)), floor(b.b.w)); return o;
}
struct BlobSum { @location(0) light: vec4f, @location(1) way: vec4f }
@fragment fn blob_fragment(i: BlobOut) -> BlobSum { var g = exp(-.5 * dot(i.at, i.at)) - .034; if (g <= 0) { discard; }
  // torn outline, so that no parcel can be seen as a ball
  let n = textureSampleLevel(pattern, wrap, i.at * .060 + i.seed.xy, 5).yz * .6 + textureSampleLevel(pattern, wrap, i.at * .17 + i.seed.yx, 4).yz * .4; g *= mix(sat((n.x - .30) * 2.4 + (n.y - .24) * 1.6) * 1.5, .8, i.seed.z * .4); let t = i.c.w * g; var o: BlobSum; o.light = vec4f(i.c.rgb * t, t); o.way = vec4f(i.z.x * t, (i.z.x * i.z.x + i.z.y * i.z.y) * t, 0, 0); return o; }

struct FsOut { @builtin(position) pos: vec4f, @location(0) uv: vec2f }
@vertex fn over_vertex(@builtin(vertex_index) i: u32) -> FsOut { let p = vec2f(f32((i << 1u) & 2u), f32(i & 2u)); var o: FsOut; o.pos = vec4f(p.x * 2 - 1, 1 - p.y * 2, 0, 1); o.uv = p; return o; }
/** Mist behind the car without any structure: a soft body in its wake, summed up along the ray. */
@fragment fn veil_fragment(i: FsOut) -> BlobSum {
  let d = V.forward + V.right * ((i.uv.x * 2 - 1) * V.tanX + 1e-5) + V.up * ((1 - i.uv.y * 2) * V.tanY + 1e-5); let a = vec2f(sin(X.tail), cos(X.tail)); let s = vec2f(-a.y, a.x);
  let c = V.cam - F.carPos; let p0 = vec3f(dot(c.xy, s), dot(c.xy, a), c.z); let pd = vec3f(dot(d.xy, s), dot(d.xy, a), d.z) + 1e-6;
  let lo = (vec3f(-4.6, 1.1, -.3) - p0) / pd; let hi = (vec3f(4.6, X.veil.w, 3.2) - p0) / pd; let n0 = min(lo, hi); let n1 = max(lo, hi); let t0 = max(max(n0.x, max(n0.y, n0.z)), .3); let t1 = min(n1.x, min(n1.y, n1.z)); if (t1 <= t0) { discard; }
  let dt = (t1 - t0) / 10; var sum = vec4f(0); var way = vec2f(0); var sun = 0.0;
  for (var k = 0; k < 10; k++) {
    let t = t0 + (f32(k) + .5) * dt; let q = p0 + pd * t; let y = q.y - 1.1; let w = vec2f(.78 + 1.15 * (1 - exp(-y / 9)), .38 + .85 * (1 - exp(-y / 4.5))); let e = vec2f(q.x - X.veil.y * .5 * q.y * q.y, q.z - .10) / w; let n = noise3((V.cam + d * t) / 1.9);
    let r = smoothstep(0, 2.4, y) * smoothstep(X.veil.w - 1.1, (X.veil.w - 1.1) * .5, y) * exp(-y / (.55 * max(X.veil.z, 6.0)) - .5 * dot(e, e)) / (w.x * w.y) * max(1 + .9 * n.x + .5 * n.y, 0); let l = log2(t) - X.lens.z; sum += vec4f(d * t, 1) * r; way += vec2f(l, l * l) * r; if (F.sun > 0) { sun += r * sun_visible_vertex(d * t); }
  }
  let m = X.veil.x * .31831 * dt * length(d); let tau = sum.w * m; if (tau < .0015) { discard; } let rel = sum.xyz / sum.w; let p = V.cam + rel; var o: BlobSum; o.light = vec4f(in_fog(air_lit(p, rel, max(p.z - F.carPos.z, .1), .55, sun / sum.w), p) * tau, tau); o.way = vec4f(way * m, 0, 0); return o;
}
/** Share of the mist that lies in front of the distance z (log2). */
fn before(z: f32, w: vec2f) -> f32 { let s = sqrt(max(w.y - w.x * w.x, 4e-4)); return 1 / (1 + exp(-1.7 * (z - w.x) / s)); }
@fragment fn mist_over(i: FsOut) -> @location(0) vec4f {
  let m = textureSampleLevel(mistLight, linearClamp, i.uv, 0); if (m.a < .0004) { discard; } let w = textureSampleLevel(mistWhere, linearClamp, i.uv, 0).xy / m.a;
  let t = exp(-m.a * before(log2(solid_at(i.uv)) - X.lens.z, w)); return vec4f(m.rgb / m.a * (1 - t), t);
}

// ---------------------------------------------------------------- drops
struct StreakOut { @builtin(position) pos: vec4f, @location(0) at: vec2f, @location(1) @interpolate(flat) size: vec3f, @location(2) @interpolate(flat) c: vec4f, @location(3) dist: f32 }
@vertex fn streak_vertex(@builtin(vertex_index) i: u32, @builtin(instance_index) k: u32) -> StreakOut {
  let s = streaks[k]; let hs = X.size.xy * .5; let a = s.a.xy * hs; let b = s.b.xy * hs; let way = a - b; let l = length(way); let e = select(vec2f(1, 0), way / max(l, 1e-4), l > .01); let hl = l * .5; let hw = s.a.w; let side = f32(i & 1u) * 2 - 1; let end = f32(i >> 1u) * 2 - 1;
  let rim = hw + s.c.w + .5; let at = vec2f(end * (hl + rim), side * rim); let p = (a + b) * .5 + e * at.x + vec2f(-e.y, e.x) * at.y; var o: StreakOut; o.pos = vec4f(p / hs, .5, 1); o.at = at; o.size = vec3f(hl, hw, s.c.w); o.dist = mix(s.b.z, s.a.z, end * .5 + .5);
  // mist in front of the drop
  let uv = vec2f(.5 + (a.x + b.x) / hs.x * .25, .5 - (a.y + b.y) / hs.y * .25); let m = textureSampleLevel(mistLight, linearClamp, uv, 0); var t = 1.0; if (m.a > .001) { let w = textureSampleLevel(mistWhere, linearClamp, uv, 0).xy / m.a; t = exp(-m.a * before(log2(s.a.z) - X.lens.z, w)); }
  o.c = vec4f(s.c.rgb, s.b.w * t); return o;
}
@fragment fn streak_fragment(i: StreakOut) -> @location(0) vec4f {
  let q = vec2f(max(abs(i.at.x) - i.size.x, 0), i.at.y); let r = length(q); var c = sat((i.size.y - r) / (2 * i.size.z) + .5); c = c * c * (3 - 2 * c); c *= smoothstep(0, .055 + .004 * i.dist, solid_at(i.pos.xy * X.size.zw) - i.dist); let a = c * i.c.a; if (a < .002) { discard; } return vec4f(i.c.rgb * a, a);
}
`,T=`// Part 2: light on water in the air, and the way of a point during the exposure.
/** How much light a small cloud sends on in a direction with this cosine to its way, per steradian. */
fn phase(c: f32, g: f32) -> f32 { let q = 1 + g * g - 2 * g * c; return (1 - g * g) / (12.566371 * q * sqrt(q)); }
/** Light that water in the air at p sends to the camera, for full coverage: sky and wood through it and from all sides, sun mostly from behind, tail lamps. g = how much it goes straight on. */
fn air_light(p: vec3f, rel: vec3f, height: f32, g: f32) -> vec3f { var sun = 0.0; if (F.sun > 0) { sun = sun_visible_vertex(rel); } return air_lit(p, rel, height, g, sun); }
fn air_lit(p: vec3f, rel: vec3f, height: f32, g: f32, sun: f32) -> vec3f {
  let dir = normalize(rel); let off = p - F.carPos; let sd = F.carSD + vec2f(dot(off.xy, X.along), dot(off.xy, vec2f(X.along.y, -X.along.x))); let amb = ambient_fetch(sd, max(height, .1));
  var c = ambient_mean(amb) * .5 + ambient_eval(amb, dir) * .5;
  if (F.sun > 0) { let cs = dot(dir, F.sunDir); c += F.sunColor * (F.sun * sun * (phase(cs, g) * select(.32, .55, g > .6) + phase(cs, .2) * .22)); }
  return (c + lamps_in_air(p, dir, g)) * vec3f(.985, .983, .975);
}
/** Lamps of one car. q = the place in its space, d = the direction in which it is looked at. */
fn lamps_of(q: vec3f, d: vec3f, lamps: vec4f, burns: u32, g: f32) -> vec3f {
  var c = vec3f(0);
  if (q.y < -1.7 && q.y > -9 && lamps.z + lamps.w > 0) { for (var k = 0u; k < 2; k++) { if (((burns >> (6 + k)) & 1u) == 0) { continue; } let to = q - vec3f(f32(k) * 1.24 - .62, -1.84, .74); let d2 = dot(to, to) + .45; let back = max(-to.y / sqrt(d2), 0.0); c += vec3f(1, .035, .012) * (((.040 * lamps.w + .10 * lamps.z) * select(1.0, .45, g > .6)) * back * (.3 + .7 * back) * .16 * (1 + dot(to, d) * -.6 / sqrt(d2)) / d2); } }
  if (q.y > 2.0 && lamps.x + lamps.y > 0) { let on = front_lamps(burns); let to = q - vec3f(clamp(q.x, on.z, on.w), 1.95, .62); let d2 = dot(to, to) + .3; let cone = to.y / sqrt(d2); c += vec3f(1, .86, .66) * ((lamps.x * on.x + 1.5 * lamps.y * on.y) * 5 * exp(-(1 - cone) * 60) / d2); }
  return c;
}
/** Light of a flame at the exhaust. q = the place in the space of its car. */
fn flame_in_air(q: vec3f, flame: vec2f) -> vec3f { let to = q - vec3f(.413, -1.8585 - flame.y, .33); let d2 = dot(to, to); let reach = max(1 - d2 / 2.25, 0.0); return vec3f(1, .36, .075) * (.09 * flame.x * reach * reach / (d2 + .10)); }
/** Lamps of the car and the flame at its exhaust, seen in the direction dir; in an online race those of the other car too: whoever drives behind lights up what the one in front throws. */
fn lamps_in_air(p: vec3f, dir: vec3f, g: f32) -> vec3f {
  let off = p - F.carPos; let q = vec3f(dot(off, F.carX), dot(off, F.carY), dot(off, F.carZ)); var c = lamps_of(q, vec3f(dot(dir, F.carX), dot(dir, F.carY), dot(dir, F.carZ)), F.lamps, F.burns, g);
  if (F.other > 0) { let o = p - F.otherPos; c += lamps_of(vec3f(dot(o, F.otherX), dot(o, F.otherY), dot(o, F.otherZ)), vec3f(dot(dir, F.otherX), dot(dir, F.otherY), dot(dir, F.otherZ)), F.otherLamps * vec4f(.38, .38, 1, 1), F.otherBurns, g); }
  if (F.flame.x > 0) { c += flame_in_air(q, F.flame); } if (F.otherFlame.x > 0) { let o = p - F.otherPos; c += flame_in_air(vec3f(dot(o, F.otherX), dot(o, F.otherY), dot(o, F.otherZ)), F.otherFlame); }
  return c;
}
fn in_fog(c: vec3f, p: vec3f) -> vec3f { let f = fog_between(V.cam, p); return mix(c, f.sky + f.sun, f.amount); }
struct Seen { now: vec4f, old: vec4f, ok: bool }
/** Both ends of the way during the exposure, in clip space. */
fn seen(rel: vec3f, vel: vec3f) -> Seen { var s: Seen; s.now = V.viewProjStill * vec4f(rel, 1); let was = X.prevVP * vec4f(rel - vel * X.back + X.camStep, 1); s.ok = s.now.w > .06 && was.w > .06; let n = s.now.xy / s.now.w; let o = was.xy / max(was.w, .06); s.now = vec4f(n, s.now.w, 0); s.old = vec4f(n + (o - n) * X.gain, s.now.z + (was.w - s.now.z) * X.gain, 0); s.ok = s.ok && s.old.z > .05; return s; }
`,E=`// The pattern in which a sheet of water breaks up, made once at the start (tiles in both directions). Four stages side by side: whole sheet with ripples, holes, threads, drops.
@group(0) @binding(0) var made: texture_storage_2d<rgba8unorm, write>;
@group(0) @binding(1) var finer: texture_2d<f32>;

fn mix_bits(v: u32) -> u32 { var x = v * 747796405u + 2891336453u; x = ((x >> ((x >> 28u) + 4u)) ^ x) * 277803737u; return (x >> 22u) ^ x; }
fn rnd(i: vec2i, n: i32, s: u32) -> vec3f { let q = vec2u(((i % n) + n) % n); let a = mix_bits(q.x + 7919u * q.y + s * 104729u); let b = mix_bits(a + 1u); return vec3f(f32(a & 0xffffffu), f32(b & 0xffffffu), f32(mix_bits(b + 1u) & 0xffffffu)) / 16777216.0; }
fn wave(p: vec2f, n: i32, s: u32) -> vec2f { let q = p * f32(n); let i = vec2i(floor(q)); let f = fract(q); let u = f * f * (3 - 2 * f); return mix(mix(rnd(i, n, s).xy, rnd(i + vec2i(1, 0), n, s).xy, u.x), mix(rnd(i + vec2i(0, 1), n, s).xy, rnd(i + vec2i(1, 1), n, s).xy, u.x), u.y) * 2 - 1; }
/** Cells: distance to the nearest centre, how much nearer it is than the second one, chance of the cell. */
fn cells(p: vec2f, n: i32, s: u32) -> vec3f {
  let q = p * f32(n); let i = vec2i(floor(q)); var a = 9.0; var b = 9.0; var id = 0.0;
  for (var y = -1; y <= 1; y++) { for (var x = -1; x <= 1; x++) { let c = i + vec2i(x, y); let r = rnd(c, n, s); let d = distance(q, vec2f(c) + .1 + .8 * r.xy); if (d < a) { b = a; a = d; id = r.z; } else if (d < b) { b = d; } } }
  return vec3f(a, b - a, id);
}
/** Drops of many sizes, few of them big. */
fn dots(p: vec2f, n: i32, s: u32, keep: f32, big: f32) -> f32 {
  let q = p * f32(n); let i = vec2i(floor(q)); var o = 0.0;
  for (var y = -1; y <= 1; y++) { for (var x = -1; x <= 1; x++) { let c = i + vec2i(x, y); let r = rnd(c, n, s); if (r.z > keep) { continue; } let k = r.z / keep; let size = big * (.30 + .70 * k * k * k); let d = (q - vec2f(c) - .15 - .7 * r.xy) * vec2f(1, .8 + .4 * r.x); o = max(o, smoothstep(size + .22, max(size - .22, 0), length(d)) * (.45 + .55 * r.y)); } }
  return o;
}

@compute @workgroup_size(8, 8) fn make(@builtin(global_invocation_id) id: vec3u) {
  let size = vec2f(textureDimensions(made)); let p = (vec2f(id.xy) + .5) / size; let w = p + wave(p, 6, 1u) * .035 + wave(p, 17, 2u) * .012 + wave(p, 48, 3u) * .0035;
  let a = cells(w, 11, 5u); let b = cells(w, 31, 6u); let c = cells(w + wave(p, 90, 4u) * .0015, 83, 7u); let lump = wave(p, 5, 8u).x * .5 + wave(p, 13, 9u).y * .5;
  let ripple = .80 + .13 * wave(w, 23, 10u).x + .09 * wave(w, 71, 11u).y + .06 * wave(w, 160, 12u).x;
  // holes grow from the middle of the cells, the water between them gathers in threads, the threads fall into drops
  let holes = smoothstep(.10, .24, a.x - .62 * a.z * a.z) * smoothstep(.10, .30, b.x - .46 * b.z) * (.78 + .22 * smoothstep(.0, .3, c.y));
  let ta = smoothstep(.13, .03, a.y) * smoothstep(-.7, .1, wave(p, 29, 13u).x); let tb = smoothstep(.26, .06, b.y) * smoothstep(-.35, .35, wave(p, 37, 14u).x + lump * .5); let tc = smoothstep(.42, .16, c.y) * smoothstep(.05, .5, wave(p, 41, 15u).y + lump);
  let threads = max(max(ta, tb * .85), tc * .6); let beads = max(dots(w, 190, 16u, .32 + .28 * lump, .55), max(dots(p, 97, 17u, .16 + .12 * lump, .50), dots(p, 330, 18u, .30 + .20 * lump, .60) * .8));
  textureStore(made, vec2i(id.xy), vec4f(ripple, holes * ripple, max(threads * (.75 + .25 * wave(p, 210, 19u).x), beads * .7), beads));
}

@compute @workgroup_size(8, 8) fn half(@builtin(global_invocation_id) id: vec3u) { let p = vec2i(id.xy) * 2; textureStore(made, vec2i(id.xy), (textureLoad(finer, p, 0) + textureLoad(finer, p + vec2i(1, 0), 0) + textureLoad(finer, p + vec2i(0, 1), 0) + textureLoad(finer, p + vec2i(1, 1), 0)) * .25); }

/** The same smeared along the road by a quarter of the tile, as a camera that moves with the car sees it. */
@compute @workgroup_size(8, 8) fn smear(@builtin(global_invocation_id) id: vec3u) {
  let n = vec2i(textureDimensions(finer)); let x = i32(id.x) * n.x / i32(textureDimensions(made).x); var c = vec4f(0); for (var k = 0; k < 128; k++) { c += textureLoad(finer, vec2i((x + k * 2 - 128 + n.x) % n.x, i32(id.y)), 0); } textureStore(made, vec2i(id.xy), c / 128);
}
`,D=`// Part 3, once per picture: where is everything now and one exposure earlier, which light does it get, is it in the picture. Result: two short lists for the drawing.
struct Streak { a: vec4f, b: vec4f, c: vec4f }                             // a: end now (clip x, y / w), distance, half width in pixels; b: the other end, distance, opacity; c: colour, softness of the edge in pixels
struct Blob { a: vec4f, b: vec4f, c: vec4f }                               // a: middle (clip), logarithm of the distance, its spread; b: long half axis (clip), short one in pixels, chance (+ 1: hardly torn); c: colour, optical depth in the middle
@group(1) @binding(2) var<storage, read_write> drops: array<Drop>;
@group(1) @binding(3) var<storage, read_write> puffs: array<Puff>;
@group(1) @binding(4) var<storage, read_write> streaks: array<Streak>;
@group(1) @binding(5) var<storage, read_write> blobs: array<Blob>;
@group(1) @binding(6) var<storage, read_write> args: array<atomic<u32>>;    // two indirect draws: 4 corners, number, 0, 0

/** A drop of the simulation stands for a string of real ones that fly close together and move apart: up to 14 of them are drawn. */
@compute @workgroup_size(64) fn move_drops(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= X.births.w) { return; } let slot = (X.births.z + id.x) & (DROPS - 1u); let d = drops[slot]; let a = X.now - d.t0; if (a < 0 || a >= d.life) { return; }
  let s = fly(d.p, d.d, d.s0, d.air, d.k, a); let rel = s.p - V.cam; let q = seen(rel, s.v); if (!q.ok) { return; }
  let far = log(1 + d.k * d.s0 * a) / d.k; let loose = .008 + far * .07; let hs = X.size.xy * .5; let per = vec2f(1 / V.tanX, 1 / V.tanY) / q.now.z; let reach = per * loose * 2.5;
  let lo = min(q.now.xy, q.old.xy) - reach; let hi = max(q.now.xy, q.old.xy) + reach; if (any(lo > vec2f(1.02)) || any(hi < vec2f(-1.02))) { return; }
  let px = hs.x * per.x; let way = length((q.now.xy - q.old.xy) * hs); let all = d.w * px * px; let near = smoothstep(.2, .8, q.now.z); if (all * near < .02) { return; }
  if (d.kind >= 6u) {
    // mud, stones, leaves: opaque, tumbling
    dice = hash_u(slot * 7u + 3u); let off = s.p - F.carPos; let sd = F.carSD + vec2f(dot(off.xy, X.along), dot(off.xy, vec2f(X.along.y, -X.along.x))); let amb = ambient_fetch(sd, max(s.p.z - d.p.z, .1)); var tint = vec3f(.055, .042, .030); var long = d.r * (.2 + 1.2 * roll()); var half = d.r; let turn = a * (12 + 30 * roll()) + 6.28 * roll(); let which = roll();
    if (d.kind == 8u) { tint = mix(vec3f(.40, .25, .05), vec3f(.24, .095, .03), roll()); if (which > .8) { tint = vec3f(.15, .15, .04); } long = d.r * 1.1; half *= .12 + .42 * abs(sin(turn * .7)); }
    let axis = normalize(vec3f(gauss(), gauss(), gauss())); let e = vec2f(dot(axis, V.right), dot(axis, V.up)) * cos(turn) + vec2f(dot(axis, V.up), -dot(axis, V.right)) * sin(turn); let o = e * long * per; let hw = max(half * px, .5); let way = length((q.now.xy + o - q.old.xy + o) * hs); let still = length(o * hs) * 2; let need = sat(half * px / hw) * min((still + 2 * hw) / (way + 2 * hw), 1.0);
    if (need < .01) { return; } let n = atomicAdd(&args[1], 1u); if (n >= STREAKS) { return; } let blur = X.lens.x * px * abs(1 - q.now.z * X.lens.y); let light = ambient_mean(amb) * .6 + ambient_eval(amb, vec3f(0, 0, 1)) * .4 + F.sunColor * (F.sun * sun_visible_vertex(rel) * .25);
    streaks[n] = Streak(vec4f(q.now.xy + o, q.now.z, hw + blur * .5), vec4f(q.old.xy - o, q.old.z, need * near * hw / (hw + blur)), vec4f(in_fog(light * tint, s.p), max(min(blur, 12.0), .5))); return;
  }
  // when a blow has stopped the car, the spray behind it goes on and lands on the tail: more than half of it is gone soon
  let ahead = smoothstep(2.0, 6.0, dot(s.v.xy + vec2f(sin(X.tail), cos(X.tail)) * X.veil.z, X.along)); if (hash1(slot * 17u + 9u) < .6 * ahead) { return; }
  let n = u32(clamp(all * 1.1 * X.flame.w, 1, 10)); let blur = X.lens.x * px * abs(1 - q.now.z * X.lens.y); let first = atomicAdd(&args[1], n); if (first + n > STREAKS) { return; }
  let c = air_light(s.p, rel, s.p.z - d.p.z, .72); let fog = fog_between(V.cam, s.p); let up = normalize(cross(d.d, vec3f(d.d.y, -d.d.x, .3))); let side = cross(d.d, up); dice = hash_u(slot * 13u + 5u);
  for (var k = 0u; k < n; k++) {
    var o = vec2f(0); if (k > 0u) { let r = d.d * (gauss() * far * .10 + .008 * gauss()) + up * (gauss() * far * .042) + side * (gauss() * far * .042); o = vec2f(dot(r, V.right), dot(r, V.up)) * per; }
    let big = exp(.35 * gauss()); var half = max(d.r * big * px, .5); let area = (way + half * 1.6) * half * 2; var need = all / f32(n) * big / area; let grown = clamp(need / .8, 1, 2.2); need = 1 - exp(-need / grown); let shine = roll();
    // a drop that hangs in the picture is a lens and not a streak: one sees through it, and only a few of them flash
    let hangs = max(1 - smoothstep(2.0, 12.0, way / half), ahead); need *= 1 - .6 * hangs;
    // out of focus: wider, softer, thinner
    half *= grown; let soft = min(blur, 24.0); need *= half / (half + soft); streaks[first + k] = Streak(vec4f(q.now.xy + o, q.now.z, half + soft * .5), vec4f(q.old.xy + o, q.old.z, need * near), vec4f(mix(c * mix(.5 + 1.2 * shine * shine, .22 + 1.5 * pow(shine, 6.0), hangs), fog.sky + fog.sun, fog.amount), max(soft, .5)));
  }
}

/** Eddies of the air behind the car, four sizes. */
fn stir(at: vec3f, a: f32, ground: f32, born: f32) -> vec3f { var p = at; p += noise3(p / 2.6 + vec3f(0, 0, born * .2)) * (.75 * (1 - exp(-a / .9))) + noise3(p / 1.15 + 7.3) * (.36 * (1 - exp(-a / .5))) + noise3(p / .5 + 3.1) * (.17 * (1 - exp(-a / .31))) + noise3(p / .22 + 1.7) * (.075 * (1 - exp(-a / .22))); p.z = max(p.z, ground + .04); return p; }
/** Place of a parcel of mist a seconds after its birth: rises behind the car, spreads, is dragged along and torn by eddies. */
fn drift(m: Puff, a: f32) -> vec3f {
  if (m.kind > 10u) { let s0 = max(length(m.u.xyz), .05); let k = m.u.w; let c = pow(1 + a / .34, .3333333) - 1; var p = m.p + m.u.xyz * (log(1 + k * s0 * a) / (k * s0)) + vec3f(m.f * (m.v * .24 * c) + F.wind.xy * (a * .5), select(-.75, .30, m.kind >= 13u) * (a - .25 * (1 - exp(-a * 4)))); return stir(p, a, m.p.z, m.t0); }
  let xi = m.v * a; let rt = vec2f(m.f.y, -m.f.x); let b0 = max(xi - mix(2.6, .35, m.rear), 0); let T = .42;
  let rise = 1.95 * (1 - exp(-pow(b0 / 4.2, 1.15))) * (.05 + .95 * pow(m.u.x, 1.7)) + .16 * max(m.u.z, 0) * (1 - exp(-xi / .5));
  let sd = m.side * (1.35 * (1 - exp(-max(xi - mix(2.9, .5, m.rear), 0) / 2.6)) * (m.u.y - .60) + .55 * (1 - exp(-xi / 9)) * m.u.y + .22 * (1 - exp(-a / .08)) * (m.u.z - .20));
  var p = m.p + vec3f(m.f * (m.v * (.16 + .26 * m.u.w) * 3 * T * (pow(1 + a / T, .3333333) - 1)) + rt * sd + F.wind.xy * (a * .6), rise);
  return stir(p, a, m.p.z, m.t0);
}

@compute @workgroup_size(64) fn move_puffs(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= X.puffs.w) { return; } let slot = (X.puffs.z + id.x) & (PUFFS - 1u); let m = puffs[slot]; let a = X.now - m.t0; if (a < 0 || a >= m.life) { return; }
  let p = drift(m, a); var r = .050 + .19 * sqrt(a); if (m.kind == 11u || m.kind == 12u) { r = .055 + .22 * sqrt(a); } else if (m.kind >= 15u) { r = .022 + .16 * sqrt(a); }
  put_blob(p, (p - drift(m, max(a - .012, 0))) / .012, r, m.w * exp(-a / 1.1) * smoothstep(0, .05, a) * (1 - smoothstep(m.life * .75, m.life, a)), vec2f(.5 + r, 2.8 + 2 * r), p.z - m.p.z, select(vec3f(1), vec3f(.10, .095, .09), m.kind == 16u), hash1(slot * 31u + 7u));
}
/** A parcel of mist for the drawing. r = its size, area = what its drops cover together, near = distances between which it fades in before the lens, chance = its own pattern, + 1: hardly torn. */
fn put_blob(p: vec3f, vel: vec3f, r: f32, area: f32, near: vec2f, height: f32, tint: vec3f, chance: f32) { put_long(p, vel, vec3f(0), r, area, near, height, tint, chance); }
/** The same, drawn out in the world: from p - reach to p + reach. */
fn put_long(p: vec3f, vel: vec3f, reach: vec3f, r: f32, area: f32, near: vec2f, height: f32, tint: vec3f, chance: f32) {
  let rel = p - V.cam; let q = seen(rel, vel); if (!q.ok) { return; } let px = X.mist.x * .5 / (V.tanX * q.now.z); let small = max(r * px, .8); let hs = X.mist.xy * .5; let way = (q.now.xy - q.old.xy) * hs; let mid = (q.now.xy + q.old.xy) * .5; var long = sqrt(small * small + dot(way, way) / 12); var thin = small; var e = select(vec2f(1, 0), normalize(way + 1e-9), dot(way, way) > 1e-4);
  let head = V.viewProjStill * vec4f(rel + reach, 1); let tail = V.viewProjStill * vec4f(rel - reach, 1); if (dot(reach, reach) > 1e-6 && min(head.w, tail.w) > .1) {
    // both ways together make an ellipse
    let run = (head.xy / head.w - tail.xy / tail.w) * hs; let xx = small * small + (way.x * way.x + run.x * run.x) / 12; let yy = small * small + (way.y * way.y + run.y * run.y) / 12; let xy = (way.x * way.y + run.x * run.y) / 12; let half = (xx + yy) * .5; let far = length(vec2f((xx - yy) * .5, xy)); let turn = .5 * atan2(2 * xy, xx - yy + 1e-6); long = sqrt(half + far); thin = sqrt(max(half - far, .64)); e = vec2f(cos(turn), sin(turn));
  }
  let rim = vec2f(long * 2.6 + 1) / hs; if (any(abs(mid) > 1 + rim)) { return; } let tau = area * smoothstep(near.x, near.y, q.now.z) * px * px / (6.2831853 * thin * long); if (tau < .0006) { return; }
  let n = atomicAdd(&args[5], 1u); if (n >= PUFFS) { return; } let c = in_fog(air_light(p, rel, height, .55) * tint, p); blobs[n] = Blob(vec4f(mid, log2(q.now.z) - X.lens.z, r / q.now.z * 1.4427), vec4f(e * long / hs, thin, chance), vec4f(c, tau));
}

/** Not more than there is room for. */
@compute @workgroup_size(1) fn settle() { atomicStore(&args[1], min(atomicLoad(&args[1]), STREAKS)); atomicStore(&args[5], min(atomicLoad(&args[5]), PUFFS)); }
`,O=`// Part 7: unburnt fuel that goes off behind the exhaust: a torn tongue of glowing gas and the smoke it leaves, both summed up along the ray in the full resolution of the picture. Their numbers: src/render/flames.ts. The flame is drawn over the finished picture and into the mirrored one of the wet road.
const MOUTH = vec3f(.4130, 1.8585, .3130);                                  // of the tail pipe in car space: to the right, behind, up
// noise3() of common.wgsl from a picture of its corners (Effects.whirls): the filter of the texture unit does the sums. A pixel in the flame asks for it some two hundred times
@group(2) @binding(0) var corners: texture_3d<f32>;
@group(2) @binding(1) var cornerWrap: sampler;
fn whirl(p: vec3f) -> vec3f { let i = floor(p); let f = p - i; return textureSampleLevel(corners, cornerWrap, (i + f * f * (3 - 2 * f) + .5) / 32, 0).xyz; }
struct FlameOut { @builtin(position) pos: vec4f, @location(0) at: vec2f, @location(1) @interpolate(flat) k: u32 }
/** A place seen from the mouth of the pipe: to the right, behind, up. */
fn from_mouth(p: vec3f) -> vec3f { return vec3f(dot(p, F.carX), -dot(p, F.carY), dot(p, F.carZ)) - MOUTH; }
/** The same the other way round, relative to the camera. */
fn at_mouth(q: vec3f) -> vec3f { let p = q + MOUTH; return F.carPos - V.cam + F.carX * p.x - F.carY * p.y + F.carZ * p.z; }
/** A place on the axis of flame k, u metres behind the mouth. The air that streams past the car bends it. */
fn flame_axis(k: u32, u: f32) -> vec3f { let b = X.flames[2 * k + 1]; let w = sq(u / max(X.flames[2 * k].x, .05)); return at_mouth(vec3f(b.x * w, u, b.y * w)); }
/** Half width of the jet u metres behind the mouth. */
fn flame_wide(k: u32, u: f32) -> f32 { let b = X.flames[2 * k + 1]; return (.030 + .235 * u / (1 + 1.1 * u)) * b.w * (1 + .35 * b.z); }
/** A box on the screen that holds the whole flame. */
@vertex fn flame_vertex(@builtin(vertex_index) i: u32, @builtin(instance_index) k: u32) -> FlameOut {
  var o: FlameOut; o.k = k; o.pos = vec4f(0, 0, -1, 1); var lo = vec2f(1e9); var hi = vec2f(-1e9); var z = 0.0; let a = X.flames[2 * k];
  for (var j = 0; j < 4; j++) { let u = mix(a.y, a.x, f32(j) / 3); let c = V.viewProjStill * vec4f(flame_axis(k, u), 1); if (c.w < .12) { return o; } let r = (flame_wide(k, u) * 1.7 + .04) / c.w * vec2f(1 / V.tanX, 1 / V.tanY); lo = min(lo, c.xy / c.w - r); hi = max(hi, c.xy / c.w + r); z += c.z / c.w * .25; }
  o.at = mix(lo, hi, vec2f(f32(i & 1u), f32(i >> 1u))); o.pos = vec4f(o.at, sat(z), 1); return o;
}
/** The gas at a place (from the mouth): how far inside the flame it lies (0 = its edge), folds of the glowing sheets, place along the pipe, (distance from the axis / half width)^2. fine = share of the smallest whirls. */
fn flame_field(k: u32, q0: vec3f, fine: f32) -> vec4f {
  let a = X.flames[2 * k]; let b = X.flames[2 * k + 1]; var u = q0.y; let long = max(a.x - a.y, .03); let s0 = (u - a.y) / long; if (u < -.03 || s0 < -.25 || s0 > 1.3) { return vec4f(-1, 0, u, 9); }
  let bend = sq(u / max(a.x, .05)); let R = flame_wide(k, max(u, 0)); var q = vec2f(q0.x - b.x * bend, q0.z - b.y * bend); if (dot(q, q) > 4.4 * R * R) { return vec4f(-1, 0, u, 9); }
  // whirls of three sizes, drawn out along the stream; each size is carried by the one before, so they curl. Near the pipe the jet is still smooth
  let free = smoothstep(0, .20, u) * (.70 + .60 * b.z); let run = a.w * 1.7 - a.x * 2.2; let n = whirl(vec3f(q.x * 11, u * 5.0 + run, q.y * 11) + vec3f(a.w, 0, a.w * 2.3)); q += n.xz * (.55 * R * free); u += n.y * .035 * free;
  let m = whirl(vec3f(q.x * 25, u * 12 + run * 2.6, q.y * 25) + vec3f(a.w * 3.1, 0, a.w)); q += m.xz * (.40 * R * free); u += m.y * .012 * free; var e = vec3f(0); if (fine > 0) { e = whirl(vec3f(q.x * 62, u * 27 + run * 6.1, q.y * 62) + vec3f(a.w, 0, a.w * 1.9)) * fine; q += e.xz * (.12 * R * free); }
  let r2 = dot(q, q) / (R * R); let s = (u - a.y) / long;
  // round head, an end that thins out once the pipe gives nothing more, holes that grow with the age
  let tail = select(0.0, sq(max(.45 - s, 0) / .45), a.y > .004); return vec4f(1 - r2 - sq(max(s - .55, 0) / .55) - tail + (n.y * .40 + m.y * .36 + e.y * .18) * (.20 + .80 * free) - .50 * b.z, (m.y + .5 * e.y) * sat(free * 1.2), q0.y, r2);
}
/** Its light per metre. */
fn flame_glow(k: u32, f: vec4f) -> vec3f {
  let g = smoothstep(-.05, 1.0, f.x); if (g <= 0) { return vec3f(0); } let old = X.flames[2 * k + 1].z;
  // the gas glows in folded sheets, not evenly
  let sheets = 1.4 - 1.05 * (1 - sq(1 - min(abs(f.y), 1))); let hot = g * sheets * (1.05 - .50 * old); let color = mix(vec3f(1, .115, .007), mix(vec3f(1, .285, .030), vec3f(1, .60, .19), smoothstep(.50, 1.05, hot)), smoothstep(.08, .55, hot));
  // where it leaves the pipe the mixture burns blue
  let root = exp(-f.z * f.z * 200 - f.w * 1.6) * (1 - smoothstep(.10, .45, old)); return (color * (g * g * (.30 + .70 * g) * sheets) + vec3f(.10, .22, 1) * (.24 * root)) * smoothstep(-.02, .004, f.z);
}
/** Everything along the ray to a place of the box, up to the distance \`wall\` along the view, in steps of about \`step\`. Between two steps the gas changes evenly, but its light does not: that is why it is asked for three times on the way, otherwise the edges would be grainy. */
fn flame_ray(i: FlameOut, wall: f32, step: f32, most: f32) -> vec3f {
  let ray = V.forward + V.right * (i.at.x * V.tanX) + V.up * (i.at.y * V.tanY); let far = length(ray); let d = ray / far; let a = X.flames[2 * i.k]; var t0 = 1e9; var t1 = -1e9;
  for (var j = 0; j < 4; j++) { let u = mix(a.y, a.x, f32(j) / 3); let r = flame_wide(i.k, u) * 1.6 + .02; let p = flame_axis(i.k, u); let t = dot(p, d); let h = r * r - dot(p, p) + t * t; let w = select(.25 * r, sqrt(max(h, 0)), h > 0); t0 = min(t0, t - w); t1 = max(t1, t + w); }
  t0 = max(t0, .02); t1 = min(t1, wall * far); if (t1 <= t0) { return vec3f(0); } let n = i32(clamp((t1 - t0) / step, 6, most)); let dt = (t1 - t0) / f32(n); let shift = noise4(i.pos.xy, F.frame).x; let q0 = from_mouth(V.cam - F.carPos); let qd = vec3f(dot(d, F.carX), -dot(d, F.carY), dot(d, F.carZ));
  let fine = smoothstep(.0085, .0035, t0 / V.size.x * 2 * V.tanX); var c = vec3f(0); var last = flame_field(i.k, q0 + qd * (t0 + (shift - 1) * dt), fine);
  for (var j = 0; j < n; j++) { let next = flame_field(i.k, q0 + qd * min(t0 + (f32(j) + shift) * dt, t1), fine); if (max(last.x, next.x) > -.05) { c += flame_glow(i.k, mix(last, next, 1.0 / 6)) + flame_glow(i.k, mix(last, next, .5)) + flame_glow(i.k, mix(last, next, 5.0 / 6)); } last = next; }
  return c * (dt * 10 * a.z);
}
@fragment fn flame_fragment(i: FlameOut) -> @location(0) vec4f { return vec4f(flame_ray(i, solid_at(vec2f(i.at.x * .5 + .5, .5 - i.at.y * .5)), .007, 96), 0); }
/** In the mirrored picture: the depth buffer hides what is behind the car. */
@fragment fn flame_mirrored(i: FlameOut) -> @location(0) vec4f { return vec4f(flame_ray(i, 1e4, .03, 20), 0); }
/** Its distance, where it is bright: the road blurs near things less than far ones. */
@fragment fn flame_mark(i: FlameOut) -> @location(0) vec4f { if (lum(flame_ray(i, 1e4, .06, 8)) < .4) { discard; } return vec4f(0); }

// ---- the smoke of a bang: a soft body that swells, thins out and stays behind
struct SmokeOut { @builtin(position) pos: vec4f, @location(0) at: vec2f, @location(1) @interpolate(flat) k: u32, @location(2) @interpolate(flat) day: vec3f }
@vertex fn smoke_vertex(@builtin(vertex_index) i: u32, @builtin(instance_index) k: u32) -> SmokeOut {
  var o: SmokeOut; o.k = k; o.pos = vec4f(0, 0, -1, 1); let a = X.smokes[2 * k]; let b = X.smokes[2 * k + 1]; let mid = at_mouth(a.xyz); var lo = vec2f(1e9); var hi = vec2f(-1e9); if (b.z <= .002) { return o; }
  for (var j = -1; j < 2; j++) { let c = V.viewProjStill * vec4f(mid - F.carY * (f32(j) * b.x), 1); if (c.w < .15) { return o; } let r = b.y * 1.25 / c.w * vec2f(1 / V.tanX, 1 / V.tanY); lo = min(lo, c.xy / c.w - r); hi = max(hi, c.xy / c.w + r); }
  let p = V.cam + mid; let off = p - F.carPos; let sd = F.carSD + vec2f(dot(off.xy, X.along), dot(off.xy, vec2f(X.along.y, -X.along.x))); let light = ambient_fetch(sd, max(p.z - F.carPos.z, .1)); o.day = ambient_mean(light) * .5 + ambient_eval(light, normalize(mid)) * .5; if (F.sun > 0) { o.day += F.sunColor * (F.sun * sun_visible_vertex(mid) * .08); }
  o.at = mix(max(lo, vec2f(-1)), min(hi, vec2f(1)), vec2f(f32(i & 1u), f32(i >> 1u))); o.pos = vec4f(o.at, .5, 1); return o;
}
@fragment fn smoke_fragment(i: SmokeOut) -> @location(0) vec4f {
  let a = X.smokes[2 * i.k]; let b = X.smokes[2 * i.k + 1]; let ray = V.forward + V.right * (i.at.x * V.tanX) + V.up * (i.at.y * V.tanY); let far = length(ray); let d = ray / far; let size = vec3f(b.y, b.x + b.y, b.y) * 1.2;
  // the part of the ray inside the body
  let o = (from_mouth(V.cam - F.carPos) - a.xyz) / size; let w = vec3f(dot(d, F.carX), -dot(d, F.carY), dot(d, F.carZ)) / size; let A = dot(w, w); let B = dot(o, w); let D = B * B - A * (dot(o, o) - 1); if (D <= 0) { discard; }
  let wall = solid_at(vec2f(i.at.x * .5 + .5, .5 - i.at.y * .5)) * far; let t0 = max((-B - sqrt(D)) / A, .1); let t1 = min((-B + sqrt(D)) / A, wall); if (t1 <= t0) { discard; } let n = 14; let dt = (t1 - t0) / f32(n); let shift = noise4(i.pos.xy, F.frame).y; var tau = 0.0; var glow = vec3f(0);
  for (var j = 0; j < n; j++) {
    let t = t0 + (f32(j) + shift) * dt; let q = o + w * t; let big = whirl(q * vec3f(2.1, 1.7, 2.1) + a.w); let small = whirl(q * vec3f(5.2, 4.1, 5.2) + big * .8 + a.w * 2.7); let c = 1 - dot(q, q) * 1.25 + big.x * .60 + small.y * .34 - .22; let g = smoothstep(0, .9, c) * sat((1 - dot(q, q)) * 4);
    if (g > 0) { let e = g * dt * b.z / b.y; tau += e; if (F.flame.x > 0) { glow += flame_in_air(q * size + a.xyz + MOUTH, F.flame) * e; } }
  }
  let near = smoothstep(.5, 1.6, t0); let hide = (1 - exp(-tau)) * near; if (hide < .002) { discard; } return vec4f(i.day * (b.w * hide) + glow * (near * .9), hide);
}
`,ee=`// Part 6: rain in the air around the camera. No memory: every drop has its place in a box that repeats itself, and falls through it.
struct RainOut { @builtin(position) pos: vec4f, @location(0) at: vec2f, @location(1) @interpolate(flat) size: vec2f, @location(2) @interpolate(flat) c: vec4f, @location(3) dist: f32 }
const RAIN_BOX = vec3f(17, 17, 9);
@vertex fn rain_vertex(@builtin(vertex_index) i: u32, @builtin(instance_index) k: u32) -> RainOut {
  var o: RainOut; o.pos = vec4f(0, 0, -1, 1); dice = hash_u(k * 2654435761u + 17u); let h = vec3f(roll(), roll(), roll()); let r = .00058 * exp(.38 * gauss()); let fall = 9.65 - 10.3 * exp(-1200 * r); let v = vec3f(F.wind.xy * .8 + vec2f(.25, .1) + vec2f(gauss(), gauss()) * .25, -fall);
  // near drops are many and seen one by one, so most of them live in a smaller box
  let box = RAIN_BOX * select(1.0, .42, (k & 3u) != 0u); let middle = V.cam + V.forward * box.x * .32; let rel = (fract(h + (v * F.time - middle) / box) - .5) * box + middle - V.cam; let p = rel + V.cam;
  let c = p - F.carPos; let q = vec3f(dot(c, F.carX), dot(c, F.carY), dot(c, F.carZ)); if (abs(q.x) < .92 && q.y > -2.0 && q.y < 2.05 && q.z < 1.50 && q.z > -.1 && (q.y < .8 || q.z < .95)) { return o; }
  let g = seen(rel, v); if (!g.ok) { return o; } let hs = X.size.xy * .5; let a = g.now.xy * hs; let b = g.old.xy * hs; let way = a - b; let l = length(way); let e = select(vec2f(0, 1), way / max(l, 1e-4), l > .01); let px = hs.x / (V.tanX * g.now.z); if (max(abs(g.now.x), abs(g.now.y)) > 1.6) { return o; }
  // out of focus and thin: what a drop hides is spread over its streak; shown stronger than it is, or nobody would see the rain
  let soft = .6 + X.lens.x * px * abs(1 - g.now.z * X.lens.y); let hw = max(r * px, .35) + soft * .5; let hide = (2 * r * px) * (2 * r * px + 1) / ((l + 2 * hw) * 2 * hw); let side = f32(i & 1u) * 2 - 1; let end = f32(i >> 1u) * 2 - 1; let hl = l * .5;
  let edge = smoothstep(.5, .36, max(abs(rel.x - (middle - V.cam).x) / box.x, abs(rel.y - (middle - V.cam).y) / box.y)); let dir = normalize(rel); let amb = ambient_fetch(F.carSD, 1.5); var light = ambient_eval(amb, dir) * .75 + ambient_mean(amb) * .35;
  if (F.sun > 0) { let cs = dot(dir, F.sunDir); light += F.sunColor * (F.sun * sun_visible_vertex(rel) * (phase(cs, .80) * .55 + phase(cs, .2) * .15)); } if (q.y > 2 && F.lamps.x > 0) { let on = front_lamps(F.burns); let to = q - vec3f(clamp(q.x, on.z, on.w), 1.95, .62); let d2 = dot(to, to) + .3; light += vec3f(1, .86, .66) * ((F.lamps.x * on.x + 1.5 * F.lamps.y * on.y) * 5 * exp(-(1 - to.y / sqrt(d2)) * 60) / d2); }
  let at = vec2f(end * (hl + hw + .5), side * (hw + .5)); let m = (a + b) * .5 + e * at.x + vec2f(-e.y, e.x) * at.y; o.pos = vec4f(m / hs, .5, 1); o.at = at; o.size = vec2f(hl, hw); o.dist = g.now.z; o.c = vec4f(light, min(hide * 6, .20) * sat(F.rain * 1.6) * edge * smoothstep(.35, 1.0, g.now.z)); return o;
}
@fragment fn rain_fragment(i: RainOut) -> @location(0) vec4f { let along = sat(1 - abs(i.at.x) / (i.size.x + i.size.y)); let across = sat(1 - abs(i.at.y) / i.size.y); let a = i.c.a * across * smoothstep(0, .35, along); if (a < .002 || solid_at(i.pos.xy * X.size.zw) < i.dist) { discard; } return vec4f(i.c.rgb * a, a); }
`,te=`// Part 5: sheets of water out of puddles. The water that a wheel throws away in one moment lies on one line; line after line makes a skin that flies outwards, tears, and falls into threads and drops.
@group(1) @binding(7) var pattern: texture_2d<f32>;                        // four stages of the tearing: make.wgsl
@group(1) @binding(8) var wrap: sampler;
@group(1) @binding(11) var smeared: texture_2d<f32>;                       // the same, smeared along the road
@group(1) @binding(9) var<storage, read> slots: array<Slot>;               // where the wheels were, every 1/120 s; the last four are the wheels right now
@group(1) @binding(10) var<storage, read> strips: array<u32>;              // piece between two moments: older slot, younger slot << 11, layer << 22

const ROWS = 24.0; const TILE = 1.25;
struct SheetOut { @builtin(position) pos: vec4f, @location(0) uv: vec2f, @location(1) way: vec2f, @location(2) c: vec3f, @location(3) water: vec3f, @location(4) dist: f32, @location(5) stage: vec2f, @location(6) @interpolate(flat) shift: f32, @location(7) @interpolate(flat) hurry: f32 }
fn water_at(o: Slot, be: f32, layer: f32) -> Flight { var w = throw_side(o, be, o.side, layer, 0); let air = o.f * (o.v * .12); w.v -= vec3f(air, 0); let s0 = max(length(w.v), .05); return fly(w.p, w.v / s0, s0, air, .27 + .08 * layer, max(X.now - o.t, 0)); }

@vertex fn sheet_vertex(@builtin(vertex_index) i: u32, @builtin(instance_index) k: u32) -> SheetOut {
  let s = strips[k]; let o = slots[select(s & 2047u, (s >> 11u) & 2047u, (i & 1u) == 1u)]; let layer = f32((s >> 22u) & 3u); let be = f32(i >> 1u) / ROWS * 1.12 - .03;
  var r: SheetOut; let age = max(X.now - o.t, 0); let q = water_at(o, be, layer); let rel = q.p - V.cam; let g = seen(rel, q.v); let hs = X.size.xy * .5;
  // neighbours along the road and along the line: how much is the skin stretched, how thick is the water that is left
  var n = o; let ds = 1 / 160.0; n.t += ds; n.p += vec3f(o.f, dot(o.f, o.slope)) * (o.v * ds); let a = (water_at(n, be, layer).p - q.p) / max(o.v * ds, .002); let b = (water_at(o, be + .02, layer).p - q.p) / .02;
  let fw = V.viewProjStill * vec4f(rel, 1); let w0 = max(fw.w, .05); let nn = cross(a, b); let open = max(length(nn), .004); let turned = dot(nn, normalize(rel));
  // how much water: less at both ends of the line, with a torn upper edge
  let y = o.side * 9 + 37.7 * (o.side + 2.3 * o.rear) + layer * 5.1; let top = .84 + .24 * noise2(o.t * 17, y) + .22 * noise2(o.t * 52, y + 9) + .12 * noise2(o.t * 110, y + 4); let low = .05 + .06 * noise2(o.t * 23, y + 20) + .06 * noise2(o.t * 70, y + 27); let hem = smoothstep(low - .08, low + .15, be) * smoothstep(top + .10, top - .50, be) * (1.25 - .5 * be);
  let c = q.p - F.carPos; let inside = in_body(vec3f(dot(c, F.carX), dot(c, F.carY), dot(c, F.carZ)));
  r.water = vec3f(o.amount * hem * select(1.0, 0.0, inside || !g.ok) * mix(1, .30, smoothstep(.05, .40, age)) * smoothstep(.85, .30, age) * smoothstep(0, .004, age) * smoothstep(.15, .8, w0), turned, open); r.stage = vec2f(age, length(b)); r.uv = vec2f(o.way, be); r.way = (g.now.xy - g.old.xy) * hs * vec2f(1, -1); r.dist = w0; r.shift = y; r.hurry = 1.7 * smoothstep(5, 17, abs(o.v));
  r.pos = vec4f(fw.xy, .5 * fw.w, fw.w); if (fw.w < .05) { r.pos = vec4f(0, 0, -1, 1); }
  let light = air_light(q.p, rel, q.p.z - o.p.z, .72); let fog = fog_between(V.cam, q.p); r.c = mix(light, fog.sky + fog.sun, fog.amount);
  let uv = vec2f(.5 + g.now.x * .5, .5 - g.now.y * .5); let m = textureSampleLevel(mistLight, linearClamp, uv, 0); if (m.a > .001) { let z = textureSampleLevel(mistWhere, linearClamp, uv, 0).xy / m.a; r.water.x *= exp(-m.a * before(log2(w0) - X.lens.z, z)); }
  return r;
}

const SMEAR = TILE * .25;
/** The torn water at a place of the skin: mean over the pixel and over the way that it moves during the exposure. */
fn torn(uv: vec2f, tall: f32, shift: f32, along: vec2f, across: vec2f) -> vec4f {
  // the pattern keeps its size in the world: while the skin grows, one piece of it becomes two
  let l = log2(max(tall, .02) / TILE); let k = floor(l); let f = smoothstep(.25, .75, l - k); let s0 = vec2f(1 / TILE, exp2(k)); let s1 = vec2f(1 / TILE, exp2(k + 1)); var c = vec4f(0);
  // most cameras move with the car: then the way goes along the road, and the smeared pattern has most of it already
  let bu = abs(along.x); let m = smoothstep(.6 * SMEAR, SMEAR, bu) * (1 - smoothstep(.25, .6, abs(along.y) * tall / max(bu, 1e-4)));
  if (m > 0) { let rest = along * sqrt(max(1 - SMEAR * SMEAR / (bu * bu + 1e-6), .02)); if (f < 1) { c += textureSampleGrad(smeared, wrap, uv * s0 + shift, rest * s0, across * s0) * (m * (1 - f)); } if (f > 0) { c += textureSampleGrad(smeared, wrap, uv * s1 + shift + .37, rest * s1, across * s1) * (m * f); } }
  if (m < 1) { if (f < 1) { c += textureSampleGrad(pattern, wrap, uv * s0 + shift, along * s0, across * s0) * ((1 - m) * (1 - f)); } if (f > 0) { c += textureSampleGrad(pattern, wrap, uv * s1 + shift + .37, along * s1, across * s1) * ((1 - m) * f); } }
  return c;
}

@fragment fn sheet_fragment(i: SheetOut) -> @location(0) vec4f {
  let dx = dpdx(i.uv); let dy = dpdy(i.uv); let f = abs(i.water.y) / i.water.z; let tau = i.water.x / (i.water.z * max(f, .3)); let fold = smoothstep(.10, .85, f); let clear = sat((solid_at(i.pos.xy * X.size.zw) - i.dist) / .06); if (tau * fold * clear < .003) { discard; } let l = length(i.way); let e = select(vec2f(1, 0), i.way / max(l, 1e-4), l > .01); let soft = 1 + X.lens.x * abs(1 / i.dist - X.lens.y) * X.size.x / 2 / V.tanX;
  let along = (dx * e.x + dy * e.y) * max(l, soft); let across = (dy * e.x - dx * e.y) * soft; let c = torn(i.uv, i.stage.y, i.shift * .173, along, across);
  // sheet -> holes -> threads -> drops
  let x = clamp(max(log2(max(i.stage.x, .004) / .018) / 1.15, i.hurry), 0, 3); let k = max(vec4f(0), 1 - abs(vec4f(0, 1, 2, 3) - x)); let mean = dot(k, vec4f(.80, .52, .24, .10));
  let q = dot(c, k) / mean; let t = tau * q * sqrt(q); var a = 1 - exp(-min(t, 6.0)); a *= mix(.72, 1, sat(x)) * fold * clear;
  return vec4f(i.c * (a * (.66 + .42 * min(q, 1.6))), a);
}
`,ne=`// Part 9: drawing the steam of part 8. All parcels go into small pictures of several sizes: sums of light, optical depth and distance, so the order does not matter. Then the finest one goes over the world, and every pixel of the large picture decides itself what stands in front.
@group(1) @binding(12) var steamSeen: texture_2d<f32>;                     // light * optical depth, optical depth: the next smaller picture, or the finished one
@group(1) @binding(13) var steamWay: texture_2d<f32>;                      // log2 of the distance against that of the car * optical depth, the square of it * optical depth
@group(1) @binding(5) var steamEnd: texture_2d<f32>;                       // the farthest solid thing that a pixel of the small pictures shows, in the same measure: one picture below the other
@group(2) @binding(0) var<storage, read> steamBlobs: array<SteamBlob>;
@group(2) @binding(1) var steamTorn: texture_3d<f32>;                      // steam_torn.wgsl
@group(2) @binding(2) var steamWrap: sampler;
/** a: middle (clip), log2 of the distance against that of the car, its spread; b: both half axes (clip); c: colour, optical depth in the middle; d: speed to the right and up */
struct SteamBlob { a: vec4f, b: vec4f, c: vec4f, d: vec4f }

const REACH = 2.2;
/** Line of steamEnd at which the picture of this level begins. */
fn end_line(level: u32) -> i32 { var y = 0; for (var k = 0u; k < level; k++) { y += max(i32(X.steam.y) >> k, 1); } return y; }
@fragment fn steam_end(i: FsOut) -> @location(0) vec4f {
  let e = vec2f(dpdx(i.uv.x), dpdy(i.uv.y)) * .33; var z = solid_at(i.uv); for (var k = 0; k < 4; k++) { z = max(z, solid_at(i.uv + e * vec2f(f32(k & 1) * 2 - 1, f32(k >> 1u) * 2 - 1))); } return vec4f(log2(z) - X.lens.z, 0, 0, 0);
}

struct PuffOut { @builtin(position) pos: vec4f, @location(0) at: vec2f, @location(1) @interpolate(flat) c: vec4f, @location(2) @interpolate(flat) z: vec4f, @location(3) @interpolate(flat) line: i32 }
/** An octagon around the ellipse: a strip from one side to the other. */
@vertex fn steam_vertex(@builtin(vertex_index) i: u32, @builtin(instance_index) k: u32) -> PuffOut {
  let b = steamBlobs[k]; let turn = (f32((i + 1u) >> 1u) * select(-1.0, 1.0, (i & 1u) == 1u) + .5) * .78539816; let q = vec2f(cos(turn), sin(turn)) * 1.0823922; var o: PuffOut; o.pos = vec4f(b.a.xy + (b.b.xy * q.x + b.b.zw * q.y) * REACH, .5, 1); o.at = q; o.c = b.c; o.z = vec4f(b.a.z, 1 / b.a.w, b.d.xy); o.line = end_line(k / 12288u + u32(X.steam.w)); return o;
}
@fragment fn steam_fragment(i: PuffOut) -> BlobSum {
  let g = 1 - dot(i.at, i.at); if (g <= 0) { discard; }
  // no steam behind the farthest solid thing that this pixel shows
  let t = i.c.w * g * g * sat(.5 + .42 * (textureLoad(steamEnd, vec2i(i.pos.xy) + vec2i(0, i.line), 0).r - i.z.x) * i.z.y); var o: BlobSum; o.light = vec4f(i.c.rgb * t, t); o.way = vec4f(i.z.x, i.z.x * i.z.x, i.z.zw) * t; return o;
}
/** Four places half a pixel of the small picture around. */
fn soft(t: texture_2d<f32>, at: vec2f, level: f32) -> vec4f { let e = .5 / vec2f(textureDimensions(t, u32(level))); return .25 * (textureSampleLevel(t, linearClamp, at - e, level) + textureSampleLevel(t, linearClamp, at + e, level) + textureSampleLevel(t, linearClamp, at + vec2f(e.x, -e.y), level) + textureSampleLevel(t, linearClamp, at + vec2f(-e.x, e.y), level)); }
@fragment fn steam_up(i: FsOut) -> BlobSum { var o: BlobSum; o.light = soft(steamSeen, i.uv, 0); if (o.light.a < 1e-5) { discard; } o.way = soft(steamWay, i.uv, 0); return o; }
/** Seconds that a wisp keeps its shape. */
const DRIFT = .5;
/** Wisps finer than the parcels, carried along with the steam: slope and density. p = place on a plane across the view, m in the world; v = speed of the steam there; size = length of the cube, px = size of a pixel, m. Two of them that begin and end in turns, each stands still in the steam while it is there. */
fn wisps(p: vec3f, v: vec3f, size: f32, px: f32) -> vec4f {
  let lod = log2(max(px * 64 / size, 1)); var o = vec4f(0); var s = 0.0;
  for (var j = 0; j < 2; j++) { let f = X.now / DRIFT + f32(j) * .5; let c = floor(f); let a = f - c; let w = 1 - abs(2 * a - 1); o += textureSampleLevel(steamTorn, steamWrap, (p - v * ((a - .5) * DRIFT)) / size + fract(vec3f(.371, .713, .137) * (c + f32(j) * .5)), lod) * w; s += w * w; } return o / sqrt(s);
}
@fragment fn steam_over(i: FsOut) -> @location(0) vec4f {
  let m = soft(steamSeen, i.uv, X.steam.w); if (m.a < .004) { discard; } let w = soft(steamWay, i.uv, X.steam.w) / m.a; let v = V.right * w.z + V.up * w.w;
  // the wisps lie on a plane across the view at the bonnet: on one that followed the distance of the steam they would slide whenever that changes
  let mid = F.carPos + F.carY * 1.3 + vec3f(0, 0, 1.0); let deep = max(dot(mid - V.cam, V.forward), 1.0); let p = V.cam + (V.forward + V.right * ((i.uv.x * 2 - 1) * V.tanX) + V.up * ((1 - i.uv.y * 2) * V.tanY)) * deep; let px = 2 * V.tanX * deep * X.size.z;
  // what moves farther during a picture than a wisp is long is only a smooth stream
  let way = length(v * X.back - X.camStep) * max(X.gain, 1); let calm = 1 / (1 + sq(way / .095));
  var n = wisps(p, v, .95, px); if (px < .010) { n += wisps(p.yzx, v.yzx, .28, px).zxyw * (.30 * (1 - px / .010)); }
  // thin steam is torn into wisps, thick steam is soft
  let wisp = mix(1.6, .5, sat(m.a / 1.4)) * calm; let more = exp(n.w * wisp - .06 * wisp * wisp); let shade = 1 - .24 * calm * dot(n.xyz, normalize(vec3f(0, 0, 1) + F.sunDir * (F.sun * 2)));
  let t = exp(-m.a * more * before(log2(solid_at(i.uv)) - X.lens.z, w.xy)); return vec4f(m.rgb / m.a * shade * (1 - t), 1 - t);
}
`,k=(e,t,n)=>e<t?t:e>n?n:e,A=(e,t,n)=>{let r=k((n-e)/(t-e),0,1);return r*r*(3-2*r)},j=(e,t)=>e<1/0&&e<=t,M=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],N=(e,t)=>[(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2],P=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],F=(e,t,n)=>{let r=Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791);return r=Math.imul(r^r>>>15,0x85ebca77),(((r=Math.imul(r^r>>>13,0xc2b2ae3d))^r>>>16)>>>8)/16777216};function I(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=e-r,s=t-i,c=n-a,l=o*o*(3-2*o),u=s*s*(3-2*s),d=c*c*(3-2*c),f=(e,t)=>{let n=F(r,e,t);return n+(F(r+1,e,t)-n)*l},p=e=>{let t=f(i,e);return t+(f(i+1,e)-t)*u},m=p(a);return(m+(p(a+1)-m)*d)*2-1}function re(e,t,n,r,i,a){let o=(e*i[0]+t*i[1]+n*i[2])/.19+I(e*2.3+3.7,t*2.9+3.7,n*2.6+3.7)*1.35,s=2*(o-Math.floor(o))-1,c=Math.max(Math.abs(s)-.7,0)/.3,l=.044*Math.sqrt(a)*a*(.55+.45*I(e*4.1+17,t*4.1+17,n*4.1+17))*(1-r*r),u=.7*I(3.7*(-.8*t-.6*n)+5.1,3.7*(.8*e+.36*t-.48*n)+5.1,3.7*(.6*e-.48*t+.64*n)+5.1)+.4*I(n*5.3+2.3,e*5.3+2.3,t*5.3+2.3);return l*(1-2*Math.sqrt(s*s+.008)+.3*c*c)+.046*a*(.8-2*Math.sqrt(u*u+.0016))+.0028*a*I(e*12.7+9.1,t*12.7+9.1,n*12.7+9.1)}var L=class{dents;constructor(t,n){this.dents=t.dents.filter(e=>e.t0<=n).map(t=>({D:t,deep:t.depth*e(t,n)})).filter(e=>e.deep>0)}push(e,t,n){let r=[0,0,0];for(let{D:i,deep:a}of this.dents){let o=g(i,a,e,t,n)-Math.max(0,r[0]*i.nx+r[1]*i.ny+r[2]*i.nz);o>0&&(r[0]+=i.nx*o,r[1]+=i.ny*o,r[2]+=i.nz*o)}return r}tent(e,t){let n=Math.max(-this.push(e*.92,1.9,.66)[1],0),r=t+.05*I(e*5,1.3,2.1);return .155*(1-Math.exp(-n/.13))*k(Math.min((r-.8)/.5,(1.93-r)/.62),0,1)*(1-.35*A(.45,.66,Math.abs(e)))}at([e,t,n,r],i=!1){if(!this.dents.length)return[e,t,n];let a=this.push(e,t,n);if(!a[0]&&!a[1]&&!a[2])return[e,t,i?n+this.tent(e,t):n];let o=(1+(Math.hypot(a[0],a[1],a[2])/r)**4)**-.25,c=[e+a[0]*o,t+a[1]*o,n+a[2]*o+(i?this.tent(e,t):0)],l=0,u=0,d=0,f=0;for(let{D:r,deep:i}of this.dents){let a=(e-r.x)*r.nx+(t-r.y)*r.ny+(n-r.z)*r.nz,o=r.sx*r.sx+r.sy*r.sy+r.sz*r.sz;o>1e-6&&(a-=k(((e-r.x)*r.sx+(t-r.y)*r.sy+(n-r.z)*r.sz)/o,0,1)*(r.sx*r.nx+r.sy*r.ny+r.sz*r.nz));let c=g(r,i,e-a*r.nx,t-a*r.ny,n-a*r.nz),p=s(e,n,r.nx,r.ny,r.nz),m=a<=0?c/.3:c/p*A(0,.25,1-a/p);l=Math.max(l,m),u+=r.nx*m,d+=r.ny*m,f+=r.nz*m}let p=(1-Math.exp(-3.4*l))*k(r/.04,0,1);if(p<=.01)return c;let m=1/Math.max(Math.hypot(u,d,f),1e-5),h=e-k(e,-.5,.5),_=t-k(t,-1.35,1.5),v=n-k(n,.42,.6),y=1/Math.max(Math.hypot(h,_,v),.05),b=[u*m,d*m,f*m],x=re(e,t,n,y*(h*b[0]+_*b[1]+v*b[2]),b,p)*y;return[c[0]+h*x,c[1]+_*x,c[2]+v*x]}},R=e=>1.938-.066*e*e-.094*e**4,z=e=>Math.min(.51,.51-.47*(Math.abs(e)-.32)),ie=e=>[e,R(e),.674,z(e)],ae=e=>[e,R(e)-.011,.678,z(e)],oe=e=>[e,R(e)+.004,.606,z(e)],B=.82,se=[.24,.167,.104,.057,.03,.027,.05,.094,.156,.23,.311],V=[.027,.04,.072,.064,.04,.038,.059,.103,.163,.237,.315],ce=(e,t)=>{let n=t/10,r=.654-.008*n-.01*n*n,i=.8345-.118*n-.0245*n*n;return[[e*r,B+n,i,se[t]],[e*(r+.006),B+n,i+.0145,V[t]]]},le=e=>[[e,.865-.165*e*e,.855,.28],[e,.863-.165*e*e,.853,.022]],ue=(e,t)=>[e,t,.985-.1415*t,.47-.97*(Math.abs(e)-.13)],de=(e,t)=>[e*.85,1.23-.385*Math.cos(t),.325+.385*Math.sin(t),.04],et=(e,t)=>Math.max(.004,e[2]-t[2]),tt={front:[.5,.15],grille:[.07,.02],louvre:[.17,.22],side:[.14,.24],rear:[.02,.15],arch:[.012,.07],bay:[.46,.6]};function nt(e,n){let r=new L(e,n),i=e.fate[t.bonnet],a=j(i.gone,n),s=[],c=Array.from({length:25},(e,t)=>-.6+1.2*t/24),l=(e,t,n,r,i,a,o,c=o)=>{let l=M(n,t),u=P(r,l)/Math.max(P(l,l),1e-9),d=[r[0]-u*l[0],r[1]-u*l[1],r[2]-u*l[2]],f=1/Math.hypot(d[0],d[1],d[2]);s.push({a:t,b:n,out:[d[0]*f,d[1]*f,d[2]*f],wide:i,stand:tt[a][0]*o,drive:tt[a][1]*c,what:e})},u=(e,t,n)=>[e,t].map(e=>[e[0]+n[0]/2,e[1]+n[1]/2,e[2]+n[2]/2]),d=(e,t,n)=>{let r=e[1]-t[1],i=t[0]-e[0],a=1/Math.max(Math.hypot(r,i),1e-9);return[r*a,i*a,n]},f=c.map(e=>r.at(ae(e))),m=c.map((e,t)=>Math.max(0,ae(e)[1]-f[t][1])),h=Math.max(...m),g=0,_=0;c.forEach((e,t)=>{let n=(m[t]/Math.max(h,.01))**8;g+=n,_+=e*n});let v=g>0?k(_/g,-.24,.24):0;if(a){let e=(e,t,n,i,a,o,s,c)=>l(c,r.at([e,n,i,.4]),r.at([t,n,i,.4]),[0,.12,1],a,`bay`,o,s);e(-.4,v,1.75,.66,.12,.29,.14,`open bay, radiator`),e(v,.4,1.75,.66,.12,.29,.14,`open bay, radiator`),e(-.38,.38,1.56,.715,.16,.24,.28,`open bay, front of the engine`),e(-.4,.4,1.32,.72,.2,.12,.26,`open bay, engine`),e(-.45,.45,1,.73,.14,.06,.18,`open bay, bulkhead`)}else{let a=new Float64Array(16),s=j(i.loose,n)&&p(t.bonnet,i,i.loose+99,{v:0,up:1,road:()=>0,bent:t=>o(e.dents,n,t),points:[]},a),h=e=>{let[t,n,i]=r.at(e,!0);return s?[a[0]*t+a[4]*n+a[8]*i+a[12],a[1]*t+a[5]*n+a[9]*i+a[13],a[2]*t+a[6]*n+a[10]*i+a[14]]:[t,n,i]},g=c.map(e=>h(ie(e))),_=g.map((e,t)=>[e[0],e[1],(e[2]+f[t][2])/2]),v=g.map((e,t)=>et(e,f[t])),y=v.map((e,t)=>e*(.015+m[t]**1.5)),b=[0];for(let e=0;e<24;e++)b.push(b[e]+(y[e]+y[e+1])/2);let x=b[24],S=v.reduce((e,t)=>e+t,0)/25,C=c.map((e,t)=>c.map((e,n)=>{let r=0,i=[0,0,0];if(n>t+1){let e=_[t],a=M(_[n],e),o=P(a,a);for(let s=t+1;s<n;s++){let t=M(_[s],e),n=P(t,a)/o,c=[t[0]-n*a[0],t[1]-n*a[1],t[2]-n*a[2]],l=Math.hypot(c[0],c[1],c[2]);l>r&&(r=l,i=c)}}return[r,i]})),w=9,T=[0,6,12,18,24];for(let e=2;e<19;e++)for(let t=e+2;t<21;t++)for(let n=t+2;n<23;n++){let r=Math.max(.024,C[0][e][0],C[e][t][0],C[t][n][0],C[n][24][0])+.02*Math.max(b[e],b[t]-b[e],b[n]-b[t],x-b[n])/x;r<w&&(w=r,T=[0,e,t,n,24])}for(let e=0;e<4;e++){let t=T[e],n=T[e+1],[r,i]=u(_[t],_[n],C[t][n][1]),a=0;for(let e=t;e<=n;e++)a+=v[e]/(n-t+1);l(`front edge of the bonnet`,r,i,d(r,i,.7),a,`front`,k(S/.045,.1,1.4)*(b[n]-b[t])/x)}for(let e of[-1,1]){let t=h(ue(e*.135,1.303)),n=h(ue(e*.33,1.303)),i=h(ue(e*.23,1.36)),a=h(ue(e*.23,1.245)),o=M(n,t),s=M(i,a),c=[e*(o[1]*s[2]-o[2]*s[1]),e*(o[2]*s[0]-o[0]*s[2]),e*(o[0]*s[1]-o[1]*s[0])],d=1/Math.hypot(c[0],c[1],c[2]);l(`louvre in the bonnet`,t,n,[c[0]*d,c[1]*d+.3,c[2]*d],.11,`louvre`,.5);let f=V.map((t,n)=>{let[i,a]=ce(e,n),o=h(i),s=r.at(a);return{at:N(o,s),open:et(o,s)}}),p=Math.max(...f.map(e=>e.open)),m=0,g=f.length-1;for(;m<g-3&&f[m].open<.4*p;)m++;for(;g>m+3&&f[g].open<.4*p;)g--;let _=0;for(let e=m;e<=g;e++)_+=f[e].open/(g-m+1);let v=f[m+g>>1].at,y=N(f[m].at,f[g].at),b=k(_/.015,0,1),[x,S]=u(f[m].at,f[g].at,M(v,y));l(`gap beside the bonnet`,x,S,[e*.8*b,0,1-.4*b],_,`side`,.5*k(_*(g-m)/10/.022,.1,1.6))}let[E,D,O]=[-.3,0,.3].map(e=>{let[t,n]=le(e),i=h(t),a=r.at(n);return{at:N(i,a),open:et(i,[a[0],a[1],a[2]+.008])}}),ee=(E.open+D.open+O.open)/3;l(`gap below the windscreen`,E.at,O.at,[0,-.6,.8],ee,`rear`,k(ee/.012,.15,1.5))}{let e=r.at(oe(v-.13)),t=r.at(oe(v+.13)),[n,i]=u(e,t,M(r.at(oe(v)),N(e,t)));l(`grille`,n,i,d(n,i,.12),.1,`grille`,1)}for(let e of[-1,1])l(`front wheel arch`,r.at(de(e,.5)),r.at(de(e,1.28)),[e*.95,-.2,.25],.07,`arch`,.5);let y=0,b=0;for(let e of s)y+=e.stand,b+=e.drive;for(let e of s)e.stand/=y,e.drive/=b;return s}var H={nx:25,ny:56,x0:-.96,y0:-2.16,step:.08},rt=`046046046046046045045044044046046046046433433434436438442444436432046046046046412412412413413414415416418410159044044507506502496487476462447438418330276243639637634628619607594590566542328299293764762758752743732718710692623327298292882881877870862850837828810626325296291945945945943939936927917897626324294289951951950948945942936928901605322293287956955955953950946941932906606320291286961960959959955951945937911605319290284965964963961959955949941914605317288282968968967965962959953945917605316284273972971970969966962957948921605304102054974974973971969965959951923605094010010976976975974971967962953925605343343343978978977975973969963955930605344344344980979978976974970964956914626345345345980979979976974970965956914626346346346979979978976974970964956914605347347347973973977975973969963955930605348348348973973975973971967961953925605347347347973973972970968964958950922605346346346970969968967964960954946919605345345345965965964962959955950941914605344344344959959958956953950944936910605343343343949948946946937933908894873605342342342869868865860852843831817803605339339339791790787781774764752738728635335335335710709706700692682670655646602331331331627625622616608597584569551529327327327540539535529520509496480461440321321321450448445438429418404387368359099016016363355351349347344343341349351307089049347354346345355348343342340351291072042`,it=`351351305089048342342326313302332332315310309322322305299298312311294289287301300283278277290289272267266277277261256255265264250245244253251240235233240239229222215228226217082215216214064082215202200080082215192162080082215`,at=`jjjjjjiihllllljgfepooolgdbasssokfb87wwupkfa64yyuokfa63yxsnje953yxsnid964yxtokfb85yyuqlheb8yywsolhfcyyyvsoligyyyyvsqnlyyyyywtrp`,ot=(e,t)=>.916-.0279*t-.0501*t*t+.0036*t**3-e*e*(.0154+.0714*t-.026*t*t)+.0613*e**4,U=(e,t,n)=>({cols:e,rows:t,spots:Array.from({length:e*t},(t,r)=>n(r%e,Math.floor(r/e)))}),st=(e,t)=>.5+Number(e.slice(3*t,3*t+3))/1e3,ct=e=>{let t=k((e-B)*10,0,10),n=Math.min(Math.floor(t),9);return V[n]+(V[n+1]-V[n])*(t-n)},lt=[2.012,2.012,2.011,2.006,2.002,1.996,1.991,1.981,1.966,1.946,1.916,1.785],W={cabin:U(25,35,(e,t)=>{let n=Math.abs(e-12),r=-1.84+.08*t,i=r<-1.8?.8:r<-1.72?.83:r<-1.64?.89:r<-.76?.905:r<-.68?.845:r<.68?.795:r<.76?.84:.905,a=Math.min(.08*n,i),o=t===34?Math.max(.8,.863-.165*a*a):Math.max(r,-1.83+.135*(a/.9)**6);return[Math.sign(e-12)*a,o,st(rt,t*13+n),n<9?.3+.07*A(1.45,1.7,-o):o>.68?ct(o):.05+.21*A(.1,.5,Math.abs(o+1.23))]}),wings:[-1,1].map(e=>U(6,15,(t,n)=>{let r=Math.max(t-1,0),i=.8+.08*n,a=Math.min(i,1.86)-B,o=Math.min(i,[1.89,1.885,1.765,1.68,1.61][r]);return[e*[.66-.008*a-.01*a*a-(t?0:.05),.72,.8,.88,.905][r],o,st(it,n*5+r)-(t?0:.03),ct(o)]})),bonnet:U(17,14,(e,t)=>{let n=Math.abs(e-8),r=.65*n/8,i=1;for(let e=0;e<3;e++){i=.865-.165*r*r,i+=(R(r)-i)*t/13;let e=i-B;r=(.654-.008*e-.01*e*e)*n/8}return[Math.sign(e-8)*r,i,ot(r,i)-(t===13?.01:0),.015*parseInt(at[t*9+n],36)]}),bay:U(17,13,(e,t)=>{let n=(e-8)*.0805,r=t<10?.87+.099*t:R(n)-[.045,.011,-.004][t-10],i=r<1.6?.7:.7-.05*A(1.6,1.72,r);return[n,r,t<10?Math.abs(n)>.44?Math.max(.64,.79-1.05*(r-1.22)**2):i:[.658,.678,.6][t-10],Math.abs(n)>.44?Math.max(.05,ct(r)):.4]}),bumper:U(23,3,(e,t)=>{let n=Math.abs(e-11),r=(e-11)*.08;return[r,t<2?R(r)-(t?.06:.2):lt[n],.538,z(r)]}),beam:U(15,3,(e,t)=>{let n=(e-7)*.08;return[n,t<2?R(n)-(t?.06:.2):1.953-.09*n*n,.526,z(n)]})};function ut(e,t,{cols:n,rows:r,spots:i},a=!1){let{nx:o,ny:s,x0:c,y0:l,step:u}=H,d=i.map(e=>{let[n,r,i]=t.at(e,a);return[(n-c)/u,(r-l)/u,i]}),f=.001,p=(t,n,r)=>{let i=n[0]-t[0],a=n[1]-t[1],c=r[0]-t[0],l=r[1]-t[1],u=i*l-a*c;if(Math.abs(u)<1e-6)return;let d=Math.max(0,Math.ceil(Math.min(t[0],n[0],r[0])-f)),p=Math.min(o-1,Math.floor(Math.max(t[0],n[0],r[0])+f)),m=Math.max(0,Math.ceil(Math.min(t[1],n[1],r[1])-f)),h=Math.min(s-1,Math.floor(Math.max(t[1],n[1],r[1])+f));for(let s=m;s<=h;s++)for(let f=d;f<=p;f++){let d=f-t[0],p=s-t[1],m=(d*l-p*c)/u,h=(i*p-a*d)/u;if(m<-.001||h<-.001||m+h>1.001)continue;let g=t[2]+m*(n[2]-t[2])+h*(r[2]-t[2]),_=s*o+f;g>e[_]&&(e[_]=g)}};for(let e=0;e+1<r;e++)for(let t=0;t+1<n;t++){let r=e*n+t;p(d[r],d[r+1],d[r+n+1]),p(d[r],d[r+n+1],d[r+n])}}function dt(e,n,r=new Float32Array(H.nx*H.ny)){let i=new L(e,n),a=t=>j(e.fate[t].gone,n);r.fill(0),ut(r,i,W.cabin);for(let e of W.wings)ut(r,i,e);return a(t.bonnet)?ut(r,i,W.bay):ut(r,i,W.bonnet,!0),ut(r,i,a(t.bumperF)?W.beam:W.bumper),r}var en=12288,G=95/3,tn=.05,K=[32,48,32],nn=36,rn=12,an=5.8,on=1/480,q=(e,t,n)=>e<t?t:e>n?n:e,J=(e,t,n)=>e+(t-e)*n;function sn(e,t){let n=e[0],r=e[5],i=e[10],a=n+r+i;if(a>0){let n=Math.sqrt(a+1)*2;t[3]=n/4,t[0]=(e[6]-e[9])/n,t[1]=(e[8]-e[2])/n,t[2]=(e[1]-e[4])/n}else if(n>r&&n>i){let a=Math.sqrt(1+n-r-i)*2;t[3]=(e[6]-e[9])/a,t[0]=a/4,t[1]=(e[4]+e[1])/a,t[2]=(e[8]+e[2])/a}else if(r>i){let a=Math.sqrt(1+r-n-i)*2;t[3]=(e[8]-e[2])/a,t[0]=(e[4]+e[1])/a,t[1]=a/4,t[2]=(e[9]+e[6])/a}else{let a=Math.sqrt(1+i-n-r)*2;t[3]=(e[1]-e[4])/a,t[0]=(e[8]+e[2])/a,t[1]=(e[9]+e[6])/a,t[2]=a/4}}function cn(e){let t=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),n=[];for(let r of e){let e=n[n.length-1],i=t(r.a,r.b),a=.6*r.stand+.4*r.drive;e&&e.leaks[0].what===r.what&&t(e.leaks[e.leaks.length-1].b,r.a)<.06?(e.leaks.push(r),e.long+=i,e.share+=a):n.push({leaks:[r],long:i,share:a,layers:1,columns:1})}for(let e of n){let t=Math.max(2,128*e.share);e.layers=t>=30?3:t>=8?2:1,e.columns=Math.max(2,Math.round(t/e.layers))}let r=()=>n.reduce((e,t)=>e+t.layers*t.columns,0);for(;r()>128;)n.reduce((e,t)=>t.columns>e.columns?t:e).columns--;for(let e=!0;e;){e=!1;for(let t of[...n].sort((e,t)=>t.long/t.columns-e.long/e.columns))if(r()+t.layers<=128){t.columns++,e=!0;break}}let i=new Float32Array(1536),a=0;return n.forEach((e,n)=>{let r=a,o=e=>Math.max(.1,1+Math.sin(e*13+1.9*Math.sin(e*5.3))),s=0;for(let r=0;r<e.layers;r++)for(let c=0;c<e.columns;c++){let l=(c+.5+(r%2?.25:-.25))/e.columns*e.long,u=0,d=l,f=e.leaks[0];for(;u<e.leaks.length-1&&d>t(f.a,f.b);)d-=t(f.a,f.b),f=e.leaks[++u];let p=Math.max(t(f.a,f.b),1e-4),m=q(d/p,0,1),h=[0,1,2].map(e=>(f.b[e]-f.a[e])/p),g=[h[1]*f.out[2]-h[2]*f.out[1],h[2]*f.out[0]-h[0]*f.out[2],h[0]*f.out[1]-h[1]*f.out[0]],_=f.wide*((r+.5)/e.layers-.5),v=e.long/e.columns/p/e.layers;for(let e=0;e<3;e++)i[a+e]=J(f.a[e],f.b[e],m)+g[e]*_,i[a+4+e]=f.out[e],i[a+8+e]=h[e];let y=o(i[a+11]=l+7*r+31*n);s+=y,i[a+3]=f.stand*v*y,i[a+7]=f.drive*v*y,a+=12}for(let t=r;t<a;t+=12)i[t+3]*=e.layers*e.columns/s,i[t+7]*=e.layers*e.columns/s}),i}var ln=class{f=new Float32Array(852);count=0;top=new Float32Array(H.nx*H.ny*4);shape=0;rect=[0,0,1,1];u=new Uint32Array(this.f.buffer);then=n();B=d.create();q=[0,0,0,1];now=0;from=0;end=0;hx=0;hy=0;known=null;version=-1;epochs=[];nozzles=new Float32Array(4608);sets=0;used=[];set(e,t,n,r,i,a,o=1){this.count=0;let s=e.damage,c=s.state,{f:l,u,q:d}=this,p=e.past,m=e.car,h=e.state;if(!(s.t-c.steam>.01)||!(o>0))return 0;let g=s.t;if(p&&p.seconds>0){let e=Math.min(g,p.seconds);p.at(e,this.then);let t=e+h.t-this.then.t+on;Math.abs(t-g)<4*on&&(g=t)}if(this.now=g,this.from=-1/0,this.end=p&&p.seconds>0?p.seconds:-1/0,p)for(let e of p.jumps){let t=p.timeOf(e)+1e-6;t<=g&&t>this.from&&(this.from=t)}let _=c.lean?.(s.t),v=Math.cos(h.yaw),y=Math.sin(h.yaw);this.hx=m[12]-(_?_[0]*v+_[1]*y:0),this.hy=m[13]-(_?_[1]*v-_[0]*y:0);let b=g-Math.max(c.steam,this.from);if(!(b>.004))return 0;let x=1;for(;o<=.5/x&&x<8;)x*=2;let S=q(2-2*o*x,0,1),C=Math.max(0,Math.ceil((g-Math.min(3,b))*G/x)*x),w=Math.min(96,Math.floor((g*G-C)/x)+1)*128;if(!(w>0))return 0;let T=Math.floor(g/tn)*tn,E=Math.max(g-T,1e-4),D=Math.min(68,3+Math.ceil(Math.min(3,b)/tn)),O=0,ee=0,te=0,ne=1;for(let t=0;t<68;t++){let n=nn+t*rn;if(t>=D){l.copyWithin(n,n-rn,n);continue}let r=this.then,i=m;t&&(this.car(e,T-(t-1)*tn),f(this.B,r.x,r.y,r.z,r.yaw,r.pitch,r.roll),i=this.B);let a=t?r:h;l[n]=i[12]-m[12],l[n+1]=i[13]-m[13],l[n+2]=i[14]-m[14],l[n+3]=a.yawRate,l[n+4]=a.vx,l[n+5]=a.vy,l[n+6]=a.vz,sn(i,d);let o=d[0]*O+d[1]*ee+d[2]*te+d[3]*ne<0?-1:1;l[n+8]=O=d[0]*o,l[n+9]=ee=d[1]*o,l[n+10]=te=d[2]*o,l[n+11]=ne=d[3]*o}(this.known!==c||this.version!==c.version)&&(this.known=c,this.version=c.version,this.epochs=this.list(c),this.bend(c));let k=this.epochs,A=k.length-1;if(A<0)return 0;for(;A>0&&k[A].from>g;)A--;let j=[k[Math.max(0,A-2)],k[Math.max(0,A-1)],k[A]];j.some((e,t)=>e!==this.used[t])&&(this.used=j,j.forEach((e,t)=>this.nozzles.set(e.nozzles,t*128*12)),this.sets++);let M=Math.hypot(h.vx,h.vy),N=4.2,P=Math.min(4.8+M*.35,12),F=4.4;return l[0]=m[12],l[1]=m[13],l[2]=m[14],l[3]=g*G-C,l[4]=t[0],l[5]=t[1],l[6]=t[2],l[7]=G,u[8]=C,u[9]=w,u[10]=x,l[11]=x/G,l[12]=tn,l[13]=E,l[14]=b,l[15]=g,l[16]=.5+.5*c.leak,l[17]=an/G*x,l[18]=+!!a,l[19]=S,l[20]=y,l[21]=v,l[22]=l[23]=0,l[24]=-2.1,l[25]=4.2-P,l[26]=.1,l[27]=N*P*F/(K[0]*K[1]*K[2]),l[28]=1/N,l[29]=1/P,l[30]=1/F,l[31]=0,l[32]=g-j[1].from,l[33]=g-j[2].from,l[34]=l[35]=0,this.frame(n,r,i,b),this.count=w}list(e){let n=e.fate[t.bonnet],r=[e.steam,...e.dents.filter(e=>e.y>.6).map(e=>e.t0),n.loose,n.gone].filter(e=>e<1/0).map(t=>Math.max(t,e.steam)).sort((e,t)=>e-t).filter((e,t,n)=>t===n.length-1||n[t+1]-e>.08),i=[];for(let t=0;t<r.length;t++){let n=nt(e,Math.min(t+1<r.length?r[t+1]-.001:1/0,r[t]+.3));n.length&&i.push({from:r[t],nozzles:cn(n)})}return i.length&&(i[0].from=-1e9),i}bend(e){let{nx:t,ny:n,step:r}=H,i=dt(e,1/0),a=this.top;for(let e=0;e<n;e++)for(let o=0;o<t;o++){let s=e*t+o,c=i[s],l=i[s-+(o>0)],u=i[s+ +(o<t-1)],d=i[s-(e>0?t:0)],f=i[s+(e<n-1?t:0)],p=4*s;a[p]=c,a[p+1]=c>.25?q((u-l)/(2*r),-3,3):0,a[p+2]=c>.25?q((f-d)/(2*r),-3,3):0}this.shape++}frame(e,t,n,r){let i=this.f,a=this.rect,o=i[20],s=i[21],c=[i[0]-e[12],i[1]-e[13],i[2]-e[14]],l=[0,0,0],u=[0,0,0],d=[(i[4]*s-i[5]*o)*1.5,(i[4]*o+i[5]*s)*1.5,0];for(let e=1;e<68;e+=2){let t=nn+e*rn;i[13]+(e-1)*.05-.05>Math.min(r,3/(1+Math.hypot(i[t+4],i[t+5])/14))||[i[t]*s-i[t+1]*o,i[t]*o+i[t+1]*s,i[t+2]].forEach((e,t)=>{l[t]=Math.min(l[t],e),u[t]=Math.max(u[t],e)})}[-1.6,-.8,.1].forEach((e,t)=>{l[t]+=e+Math.min(d[t],0)}),[1.7,3.9,5].forEach((e,t)=>{u[t]+=e+Math.max(d[t],0)});let f=1,p=1,m=0,h=0,g=!1;for(let r=0;r<8;r++){let i=r&1?u[0]:l[0],a=r&2?u[1]:l[1],d=r&4?u[2]:l[2],_=c[0]+i*s+a*o,v=c[1]-i*o+a*s,y=c[2]+d,b=-(e[8]*_+e[9]*v+e[10]*y);if(b<.3){g=!0;break}let x=.5+.5*(e[0]*_+e[1]*v+e[2]*y)/(b*t),S=.5-.5*(e[4]*_+e[5]*v+e[6]*y)/(b*n);f=Math.min(f,x),m=Math.max(m,x),p=Math.min(p,S),h=Math.max(h,S)}g&&(f=p=0,m=h=1),a[0]=q(f,0,1),a[1]=q(p,0,1),a[2]=q(m,0,1),a[3]=q(h,0,1)}car(e,t){let n=this.then,r=e.state,i=e.past,a=e.car,o=this.now,s=this.end+on;if(i&&this.end>0){if(t<=s||o<=s+1e-4)i.at(Math.max(t-on,this.from),n);else{i.at(this.end,n);let e=this.from>this.end?1:q((t-s)/(o-s),0,1),c=(r.yaw-n.yaw)%(2*Math.PI);c>Math.PI&&(c-=2*Math.PI),c<-Math.PI&&(c+=2*Math.PI),n.x=J(n.x,this.hx,e),n.y=J(n.y,this.hy,e),n.z=J(n.z,a[14],e),n.yaw+=c*e,n.pitch=J(n.pitch,r.pitch,e),n.roll=J(n.roll,r.roll,e),n.vx=J(n.vx,r.vx,e),n.vy=J(n.vy,r.vy,e),n.vz=J(n.vz,r.vz,e),n.yawRate=r.yawRate}}else{let e=o-t,i=r.yawRate,s=i*e/2,c=Math.cos(s),l=Math.sin(s),u=Math.abs(s)<1e-4?e:e*l/s;n.yaw=r.yaw-i*e,n.pitch=r.pitch,n.roll=r.roll,n.x=this.hx-(r.vx*c-r.vy*l)*u,n.y=this.hy-(r.vy*c+r.vx*l)*u,n.z=a[14]-r.vz*e,n.vx=r.vx*Math.cos(i*e)-r.vy*Math.sin(i*e),n.vy=r.vy*Math.cos(i*e)+r.vx*Math.sin(i*e),n.vz=r.vz,n.yawRate=i}let c=e.damage.state.lean?.(t);if(c){let e=Math.cos(n.yaw),t=Math.sin(n.yaw);n.x+=c[0]*e+c[1]*t,n.y+=c[1]*e-c[0]*t}}},un=`// Part 8: steam out of a broken engine. It leaves the openings of the bodywork (leaks.ts) as thin veils, and the air carries them: it flows around the car, warm steam rises in it, eddies fold it.
// A veil is a net of parcels: each of STRANDS nozzles along the openings sends one out every so often. Every parcel is a piece of the veil, as long and as wide as the way to its neighbours in the net, so it is stretched, folded and torn with it and never seen as a ball.
// Nothing is remembered from picture to picture: the way of a parcel is worked out anew from its birth, in steps that are always the same for it, with the car where it was then (Steam in steam.ts). So a replay can run in any direction.
// Three steps for each car: steam_move (where is everything, how much steam is in each cell of a coarse grid), steam_dense (the grid as a texture), steam_light (shape of the pieces, light through the steam around, list for the drawing).
const PARCELS = 12288u; const STRANDS = 128u; const PAST = 68; const CELLS = vec3i(32, 48, 32); const LEVELS = 6.0;
/** Seconds that a parcel lives at most; its n-th step ends n * n * STEP seconds after its birth. */
const LIFE = 3.0; const STEP = .0033;
struct Pose { p: vec3f, spin: f32, v: vec3f, spare: f32, q: vec4f }
/** One nozzle: place in an opening (car space), way out, along the opening; its share of the steam of a standing car and of a fast one; seed: metres along the opening, a number of its own for each veil. */
struct Nozzle { p: vec3f, stand: f32, out: vec3f, drive: f32, along: vec3f, seed: f32 }
struct Steam {
  at: vec3f, head: f32,                 // the car now, all places here are measured from it; rows of the net sent out up to now, counted from \`first\`
  air: vec3f, rate: f32,                // mean wind, the same for every picture: whoever took the gusts of the moment would shift all whirls by gust * clock; rows per second
  first: u32, count: u32, skip: u32, row: f32,        // number of the oldest row; parcels; every so-many-th row only; seconds between two of these
  every: f32, late: f32, born: f32, now: f32,         // seconds between two places of the past, between the last one and now; since it began to leak; clock
  force: f32, area: f32, seat: f32, between: f32,     // how much it leaks; m2 that the steam of one row covers; 1 = seen by the driver; how far every second row is on its way out, 0 .. 1
  ahead: vec2f, spare2: vec2f,                         // heading of the car
  box: vec3f, cell: f32,                // the grid: its corner (right, ahead, up of the car now), volume of a cell
  inv: vec3f, spare3: f32,              // 1 / its size
  epoch: vec4f,                         // which openings there were: since so many seconds before now the second set, the third
  past: array<Pose, PAST>,
}
/** p against K.at, r = how far it has spread by itself, area = m2 that it covers, reach = how long a piece of the veil can be, link = 1 the nozzle before it belongs to the same veil, 2 the next one, 3 both; rows = so many of them it stands for */
struct Parcel { p: vec3f, r: f32, v: vec3f, area: f32, reach: f32, link: u32, rows: f32, spare: f32 }
struct Blob { a: vec4f, b: vec4f, c: vec4f, d: vec4f }           // as steam_draw.wgsl reads it
@group(2) @binding(0) var<uniform> K: Steam;
@group(2) @binding(1) var<storage, read_write> parcels: array<Parcel>;
@group(2) @binding(2) var<storage, read_write> cells: array<atomic<u32>>;
@group(2) @binding(3) var<storage, read_write> blobs: array<Blob>;
@group(2) @binding(4) var<storage, read_write> draws: array<atomic<u32>>;
@group(2) @binding(5) var top: texture_2d<f32>;                           // the upper side of the car with its dents: height, how it rises to the right, how to the front
@group(2) @binding(6) var<storage, read> nozzles: array<Nozzle>;           // three sets of them
@group(3) @binding(0) var denseMade: texture_storage_3d<rgba16float, write>;
@group(3) @binding(1) var dense: texture_3d<f32>;

fn rot(q: vec4f, v: vec3f) -> vec3f { let t = 2 * cross(q.xyz, v); return v + q.w * t + cross(q.xyz, t); }
fn unrot(q: vec4f, v: vec3f) -> vec3f { return rot(vec4f(-q.xyz, q.w), v); }
struct Then { p: vec3f, v: vec3f, q: vec4f, spin: f32 }
/** The car so many seconds before now. */
fn car_at(ago: f32) -> Then {
  var i = 0; var f = 0.0; var T = K.late; if (ago < K.late) { f = max(ago, 0) / K.late; } else { let x = (ago - K.late) / K.every; let k = min(floor(x), f32(PAST - 3)); i = 1 + i32(k); f = min(x - k, 1); T = K.every; }
  let a = K.past[i]; let b = K.past[i + 1]; let g = f * f; let h = f * g; let k = 3 * g - 2 * h; var o: Then;
  o.p = a.p * (1 - k) + b.p * k - (a.v * (h - 2 * g + f) + b.v * (h - g)) * T; o.v = mix(a.v, b.v, f); o.q = normalize(mix(a.q, b.q, f)); o.spin = mix(a.spin, b.spin, f); return o;
}

/** Whirls of the air that neither gather nor thin out anything: the curl of a smooth noise. About 1 strong on average. */
fn whirl(p: vec3f) -> vec3f {
  let i = vec3i(floor(p)); let f = fract(p); let u = f * f * f * (f * (f * 6 - 15) + 10); let d = 30 * f * f * (f * (f - 2) + 1);
  let a0 = corner(i); let b0 = corner(i + vec3i(1, 0, 0)); let a1 = corner(i + vec3i(0, 1, 0)); let b1 = corner(i + vec3i(1, 1, 0)); let a2 = corner(i + vec3i(0, 0, 1)); let b2 = corner(i + vec3i(1, 0, 1)); let a3 = corner(i + vec3i(0, 1, 1)); let b3 = corner(i + vec3i(1, 1, 1));
  let x0 = mix(a0, b0, u.x); let x1 = mix(a1, b1, u.x); let x2 = mix(a2, b2, u.x); let x3 = mix(a3, b3, u.x);
  let dx = mix(mix(b0 - a0, b1 - a1, u.y), mix(b2 - a2, b3 - a3, u.y), u.z) * d.x; let dy = mix(x1 - x0, x3 - x2, u.z) * d.y; let dz = (mix(x2, x3, u.y) - mix(x0, x1, u.y)) * d.z;
  return vec3f(dy.z - dz.y, dz.x - dx.z, dx.y - dy.x) * .85;
}

/** The bodywork: which way its nearest side looks and how far outside of it a place is (car space). */
fn skin(q: vec3f) -> vec4f {
  let at = (q.xy - vec2f(-1.0, -2.2)) / vec2f(2.0, 4.48); if (any(at < vec2f(0)) || any(at > vec2f(1)) || q.z < .2) { return vec4f(0, 0, 1, 9); }
  let h = textureSampleLevel(top, linearClamp, at, 0).xyz; if (h.x < .25) { return vec4f(0, 0, 1, 9); } let n = normalize(vec3f(-h.yz, 1)); return vec4f(n, (q.z - h.x) * n.z);
}

/** 0 = inside of the cabin or the boot, 1 = clear of them (car space). */
fn outside(q: vec3f) -> f32 {
  let top = select(1.42 + min(q.y + 1.1, 0) * .62, .95 + (.75 - q.y) * .62, q.y > 0); return smoothstep(-.05, .05, max(max(abs(q.x) - .86, q.z - top), max(max(q.y - .72, -1.84 - q.y), .235 - q.z)));
}

fn grid_at(p: vec3f) -> vec3f { return (vec3f(p.x * K.ahead.y - p.y * K.ahead.x, p.x * K.ahead.x + p.y * K.ahead.y, p.z) - K.box) * K.inv; }

@compute @workgroup_size(64) fn steam_move(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= K.count) { return; } parcels[id.x].area = 0; parcels[id.x].r = 0; let strand = id.x % STRANDS; let row = f32(id.x / STRANDS * K.skip); let rows = select(1 + K.between, 1 - K.between, ((K.first / K.skip + id.x / STRANDS) & 1u) == 1u); if (rows <= 0) { return; } let age = (K.head - row - fract(f32(strand) * .618034)) / K.rate; if (age <= .002 || age > K.born) { return; }
  let c0 = car_at(age); let v0 = length(c0.v.xy); let birth = K.now - age; let kit = select(select(0u, STRANDS, age <= K.epoch.x), STRANDS * 2, age <= K.epoch.y); let N = nozzles[kit + strand]; let share = mix(N.stand, N.drive, smoothstep(3, 14, v0)); if (share <= 0) { return; } dice = hash_u((K.first + id.x / STRANDS * K.skip) * STRANDS + strand);
  // what rushes past faster than the eye can follow is a smooth stream: 0 .. 1
  let rush = v0 * v0 / (v0 * v0 + 30);
  // the engine breathes: it comes in puffs of all sizes, and never evenly along an opening. All chance is a smooth noise of the time and the place, or the veil would fall apart at once
  let s0 = N.seed; let push = .5 + .5 * noise2(birth * 1.7, s0 * 1.3) + .35 * (1 - rush) * noise2(birth * 4.3, s0 * 3.1 + 31); let puff = sq(max(push + .45 * (1 - rush) * noise2(birth * 10.5, s0 * 7 + 57), .12)) * (1 + .30 * noise2(birth * .8, 77));
  // it gushes for the first seconds, while the water boils off that was under pressure; then the hot engine makes some 40 g of steam a second out of the rest, and 8 litres last for minutes
  let since = K.born - age; let much = .62 + .20 * exp(-since / 90) + .30 * exp(-sq(since / 2.6)); let life = LIFE * mix(.40, 1, min(much, 1)) * (.72 + .28 * noise2(birth * 2.3, s0 * 2.7 + 13)) / (1 + v0 / 14); if (age >= life || puff < .01) { return; }
  let first = exp(-since / .35); let side = cross(N.along, N.out); let own = 1 - .7 * rush; let jet = (N.out + N.along * (.35 * noise2(birth * 3.1, s0 * 4 + 11) + .16 * own * gauss()) + side * (.30 * noise2(birth * 3.7, s0 * 4 + 47) + .13 * own * gauss())) * ((.60 + .20 * noise2(birth * 2.6, s0 * 3 + 5) + .20 * roll()) * (.55 + .45 * K.force) * (.70 + .60 * push) * (2.4 + 1.6 * first)); let deep = .055; let inside = deep / max(dot(jet, N.out), .12);
  var p = c0.p + rot(c0.q, N.p - N.out * deep); let arm = p - c0.p; var v = c0.v + vec3f(arm.y, -arm.x, 0) * c0.spin + rot(c0.q, jet);

  // the way through the air
  let heat = 1 + .28 * noise2(birth * 1.3, s0 * 2 + 91); let stirred = 1 / (1 + sq(v0 / 6)); let slip = .09 / (1 + v0 / 5); var a = 0.0; var c = c0; var i = 0.0; var spread = 0.0; var blur = 0.0;
  loop {
    i += 1; let next = min(STEP * i * i, age); let dt = next - a; let free = smoothstep(.8, 1.5, a / inside); let q = unrot(c.q, p - c.p); let b = skin(q); let near = exp(-max(b.w, 0) / .14); let n = rot(c.q, b.xyz);
    // the air flows around the car, close to it more slowly; behind it some of it goes along
    let clock = birth + a; var flow = K.air * ((1 + .45 * sin(clock * .83) * sin(clock * .31 + 1)) * smoothstep(-.3, 1.6, q.z)) - c.v; flow -= n * (min(dot(flow, n), 0) * near); flow *= 1 - .5 * near; let back = -1.7 - q.y; if (back > 0) { flow *= 1 - .55 * exp(-back / 5 - sq(q.x / 1.1) - sq((q.z - .7) / .9)); }
    // warm steam rises, less and less; it draws in the air around, so the streams grow together
    let out = max(a - inside, 0); let rise = 1.50 * heat * (1 - exp(-out / .22)) * pow(1 + out / 1.1, -.45) * stirred; let pull = rise * .24 * exp(-a / 1.1);
    let w0 = K.at + p - vec3f(K.air.xy * clock, clock * .85); let wild = (1 - exp(-out / .05)) * (1 + .20 * length(flow) * (near + .35 * select(0.0, 1.0, back > 0 || q.y < .8)));
    // seen from the car whirls of a size L pass by at flow / L a second. What is faster than the eye only blurs the stream
    let by = length(flow) * .05; let k = 1 / (1 + vec4f(by * by) / vec4f(.77, .152, .029, .0056)); var eddy = whirl(w0 / .88 + vec3f(0, clock * .10, 3.7)) * (.40 * k.x) + whirl(w0 / .39 + vec3f(clock * .16, 9.1, 0)) * (.39 * k.y); let k3 = k.z * (1 - a / 1.8); if (k3 > .03) { eddy += whirl(w0 / .17 + vec3f(5.3, 0, clock * .4)) * (.36 * k3); } let k4 = k.w * (1 - a / .9); if (k4 > .03) { eddy += whirl(w0 / .075 + vec3f(1.7, clock * .8, 0)) * (.28 * k4); }
    blur += dot(1 - k, vec4f(.24, .10, .04, .014)) * wild * (1 - .85 * near) * dt;
    let want = c.v + flow + eddy * wild + vec3f(0, 0, rise) - rot(c.q, vec3f(q.x * pull, 0, 0)); let lag = slip / max(free, .02); let hold = exp(-dt / lag); p += want * dt + (v - want) * (lag * (1 - hold)); v = want + (v - want) * hold; spread += length(flow) * dt * free; a = next;
    // not through the bodywork
    c = car_at(age - a); if (a > inside * 1.3) { let q1 = unrot(c.q, p - c.p); let b1 = skin(q1); let gap = .02 - b1.w; if (gap > 0) { p += rot(c.q, b1.xyz) * min(gap, dt * 2.5); let n1 = rot(c.q, b1.xyz); v -= n1 * min(dot(v - c.v, n1), 0); } let low = .04 - q1.z; if (low > 0) { p.z += low; } }
    if (a >= age) { break; }
  }
  let show = outside(unrot(c.q, p - c.p));

  // it spreads, and dry air eats it away
  let r = min(sqrt(sq(.007) + sq(.040 * pow(age, .80) + .045 * (1 - exp(-spread / 4))) + blur * .5), .6); let left = 1 - age / life; let strong = K.force * much * (1 + 1.4 * first) * (1 + .15 * v0);
  let area = K.area * rows * share * strong * puff * smoothstep(0, .04, age) * left * sqrt(left) * mix(.35 + 1.3 * roll(), 1, rush) * show; let before = strand > 0 && abs(nozzles[kit + strand - 1].seed - s0) < .3; let after = strand < STRANDS - 1 && abs(nozzles[kit + strand + 1].seed - s0) < .3;
  parcels[id.x] = Parcel(p, r, v, area, .07 + .05 * age + v0 * K.row * max(rows, 1), select(0u, 1u, before) | select(0u, 2u, after), max(rows, 1), 0); if (!(area > 0)) { return; }
  let g = grid_at(p) * vec3f(CELLS) - .5; let g0 = floor(g); let f = g - g0; let o = vec3i(g0); if (any(o < vec3i(0)) || any(o >= CELLS - 1)) { return; }
  for (var j = 0; j < 8; j++) { let s = vec3i(j & 1, (j >> 1u) & 1, j >> 2u); let t = mix(1 - f, f, vec3f(s)); let m = o + s; atomicAdd(&cells[(m.z * CELLS.y + m.y) * CELLS.x + m.x], u32(area * t.x * t.y * t.z * 1.6777216e7)); }
}

/** Share of the light that a metre of the steam swallows, per cell; the grid is empty again afterwards. */
@compute @workgroup_size(4, 4, 4) fn steam_dense(@builtin(global_invocation_id) id: vec3u) {
  let m = vec3i(id); let n = atomicExchange(&cells[(m.z * CELLS.y + m.y) * CELLS.x + m.x], 0u); let edge = any(m == vec3i(0)) || any(m == CELLS - 1); textureStore(denseMade, m, vec4f(select(f32(n) / 1.6777216e7 / K.cell, 0.0, edge), 0, 0, 0));
}

fn steam_there(p: vec3f) -> f32 { return textureSampleLevel(dense, linearClamp, grid_at(p), 0).r; }
/** Optical depth of the steam from p on in the direction d. */
fn steam_to(p: vec3f, d: vec3f) -> f32 { return steam_there(p + d * .11) * .20 + steam_there(p + d * .32) * .24 + steam_there(p + d * .62) * .36 + steam_there(p + d * 1.10) * .60; }

/** How far a piece reaches from its middle, against its half width; the same in steam_draw.wgsl. */
const REACH = 2.2;
/** From a parcel to its neighbours in the net, n = 1 beside it, STRANDS = before and after it. */
fn thread(i: u32, p: vec3f, n: u32, back: bool, forth: bool) -> vec3f {
  var a = p; var b = p; var k = 0.0; if (back && i >= n) { let m = parcels[i - n]; if (m.r > 0) { a = m.p; k += 1; } } if (forth && i + n < K.count) { let m = parcels[i + n]; if (m.r > 0) { b = m.p; k += 1; } } return (b - a) / max(k, 1);
}
/** A way in the world on the picture: half widths of it. */
fn flat_way(t: vec3f, now: vec4f) -> vec2f { let f = dot(t, V.forward); return vec2f(dot(t, V.right) / V.tanX - now.x * f, dot(t, V.up) / V.tanY - now.y * f) / now.z; }

@compute @workgroup_size(64) fn steam_light(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= K.count) { return; } let m = parcels[id.x]; if (!(m.area > 0)) { return; } let p = K.at + m.p; let rel = p - V.cam; let s = seen(rel, m.v); if (!s.ok) { return; } let was = X.prevVP * vec4f(rel - m.v * X.back + X.camStep, 1);
  let here = steam_there(m.p); let area = m.area * (here + .02) / (here + .16);                                  // a lonely wisp dissolves sooner than the middle of a cloud
  // its piece of the veil: half the way to the neighbours on every side, and what it has spread by itself; drawn out by its movement, at least by all of it from one picture to the next, or a fast stream would flicker
  var t0 = thread(id.x, m.p, STRANDS, true, true) * (.5 * m.rows); var t1 = thread(id.x, m.p, 1u, (m.link & 1u) != 0, (m.link & 2u) != 0) * .5; t0 *= min(1, m.reach / max(length(t0), 1e-4)); t1 *= min(1, m.reach / max(length(t1), 1e-4));
  let half0 = X.steam.xy * .5; let a0 = flat_way(t0, s.now) * half0; let a1 = flat_way(t1, s.now) * half0; let way = (s.now.xy - was.xy / max(was.w, .06)) * max(X.gain, 1.2); let a2 = way * half0 * .2887; let mid = s.now.xy - way * .5; let round = m.r * half0.x / (V.tanX * s.now.z);
  let xx = sq(round) + a0.x * a0.x + a1.x * a1.x + a2.x * a2.x; let yy = sq(round) + a0.y * a0.y + a1.y * a1.y + a2.y * a2.y; let xy = a0.x * a0.y + a1.x * a1.y + a2.x * a2.y; let half1 = (xx - yy) * .5; let far = sqrt(half1 * half1 + xy * xy); let most = (xx + yy) * .5 + far; let least = max((xx + yy) * .5 - far, 0);
  let e = normalize(select(vec2f(xy, far - half1), vec2f(half1 + far, xy), half1 >= 0) + vec2f(1e-9, 0));
  // into the small picture in which it is one or two pixels wide
  let level = clamp(floor(.5 * log2(max(least, 1e-6)) - .07), X.steam.w, min(X.steam.w + 2, LEVELS - 1)); let scale = exp2(-level); let hs = half0 * scale; let thin = select(.75, X.steam.z, level == X.steam.w); let small = max(sqrt(least) * scale, thin); let long = max(sqrt(most) * scale, thin); if (any(abs(mid) > 1 + (long * REACH + 1) / hs)) { return; }
  let px = hs.x / (V.tanX * s.now.z); let near = smoothstep(.15 + m.r, .75 + 2 * m.r, s.now.z) * (1 - .5 * K.seat); let tau = area * near * px * px * 3 / (3.14159265 * REACH * REACH * small * long); if (tau < .001) { return; }

  // light from the six sides, each through the steam that lies there; the sun; the lamps
  let dir = normalize(rel); let off = p - F.carPos; let amb = ambient_fetch(F.carSD + vec2f(dot(off.xy, X.along), dot(off.xy, vec2f(X.along.y, -X.along.x))), max(off.z, .2));
  let sides = vec4f(steam_to(m.p, vec3f(1, 0, 0)), steam_to(m.p, vec3f(-1, 0, 0)), steam_to(m.p, vec3f(0, 1, 0)), steam_to(m.p, vec3f(0, -1, 0))); let z = vec2f(steam_to(m.p, vec3f(0, 0, 1)), steam_to(m.p, vec3f(0, 0, -1)));
  let a = exp(-.9 * sides); let b = exp(-.9 * z); let open = dot(a, vec4f(1)) + b.x + b.y; let deep = open / 6;
  var c = (amb.xp * a.x + amb.xn * a.y + amb.yp * a.z + amb.yn * a.w + amb.zp * b.x + amb.zn * b.y) / max(open, 1e-3) * (.78 + .58 * sqrt(deep)); c = c * .80 + ambient_eval(amb, dir) * (.24 * (1 - exp(-1 / max(here, .3))));
  if (F.sun > 0) { let cs = dot(dir, F.sunDir); let o = steam_to(m.p, F.sunDir); c += F.sunColor * (F.sun * sun_visible_vertex(rel) * (phase(cs, .55) * .50 * exp(-o) + phase(cs, .15) * .72 * exp(-.45 * o) + .06 * exp(-.18 * o))); }
  c = (c + lamps_in_air(p, dir, .55)) * vec3f(.985, .99, 1.0); let l = u32(level - X.steam.w); let n = atomicAdd(&draws[l * 4u + 1u], 1u); blobs[l * PARCELS + n] = Blob(vec4f(mid, log2(s.now.z) - X.lens.z, m.r / s.now.z * 1.4427), vec4f(e * long, vec2f(-e.y, e.x) * small) / vec4f(hs, hs), vec4f(in_fog(c, p), tau), vec4f(dot(m.v, V.right), dot(m.v, V.up), 0, 0));
}
`,dn=`// The threads and folds of the steam that are finer than its parcels, made once at the start: a cube that tiles in all directions. Slope of the density and the density itself, 0 = the average, .33 = one standard deviation.
@group(0) @binding(0) var made: texture_storage_3d<rgba8snorm, write>;
@group(0) @binding(1) var rough: texture_storage_3d<r32float, write>;
@group(0) @binding(2) var finer: texture_3d<f32>;

fn mix_bits(v: u32) -> u32 { var x = v * 747796405u + 2891336453u; x = ((x >> ((x >> 28u) + 4u)) ^ x) * 277803737u; return (x >> 22u) ^ x; }
fn rnd(i: vec3i, n: i32, s: u32) -> vec3f { let q = vec3u(((i % n) + n) % n); let a = mix_bits(q.x + 7919u * q.y + 62233u * q.z + s * 104729u); let b = mix_bits(a + 1u); return vec3f(f32(a & 0xffffffu), f32(b & 0xffffffu), f32(mix_bits(b + 1u) & 0xffffffu)) / 16777216.0; }
/** Smooth noise with n waves in the cube: slope and height. */
fn swell(p: vec3f, n: i32, s: u32) -> vec4f {
  let x = p * f32(n); let i = vec3i(floor(x)); let w = fract(x); let u = w * w * w * (w * (w * 6 - 15) + 10); let d = 30 * w * w * (w * (w - 2) + 1); var g: array<vec3f, 8>; var v: array<f32, 8>;
  for (var k = 0; k < 8; k++) { let c = vec3i(k & 1, (k >> 1u) & 1, k >> 2u); g[k] = rnd(i + c, n, s) * 2 - 1; v[k] = dot(g[k], w - vec3f(c)); }
  let xy = v[0] - v[1] - v[2] + v[3]; let yz = v[0] - v[2] - v[4] + v[6]; let zx = v[0] - v[1] - v[4] + v[5]; let all = -v[0] + v[1] + v[2] - v[3] + v[4] - v[5] - v[6] + v[7];
  let slope = g[0] + u.x * (g[1] - g[0]) + u.y * (g[2] - g[0]) + u.z * (g[4] - g[0]) + u.x * u.y * (g[0] - g[1] - g[2] + g[3]) + u.y * u.z * (g[0] - g[2] - g[4] + g[6]) + u.z * u.x * (g[0] - g[1] - g[4] + g[5]) + u.x * u.y * u.z * (-g[0] + g[1] + g[2] - g[3] + g[4] - g[5] - g[6] + g[7])
    + d * (vec3f(v[1], v[2], v[4]) - v[0] + u.yzx * vec3f(xy, yz, zx) + u.zxy * vec3f(zx, xy, yz) + u.yzx * u.zxy * all);
  return vec4f(slope, v[0] + u.x * (v[1] - v[0]) + u.y * (v[2] - v[0]) + u.z * (v[4] - v[0]) + u.x * u.y * xy + u.y * u.z * yz + u.z * u.x * zx + u.x * u.y * u.z * all);
}
/** Whirls: a flow that neither gathers nor thins out. */
fn whirl(p: vec3f, n: i32, s: u32) -> vec3f { return cross(swell(p, n, s).xyz, swell(p, n, s + 1u).xyz); }
/** Clouds of all sizes that whirls have stirred: large ones first, then small ones, so they are drawn out into threads and rolled up. */
@compute @workgroup_size(4, 4, 4) fn stir(@builtin(global_invocation_id) id: vec3u) {
  var p = (vec3f(id) + .5) / vec3f(textureDimensions(rough)); for (var k = 0; k < 6; k++) { p -= whirl(p, 3, 41u) * .014; } for (var k = 0; k < 5; k++) { p -= whirl(p, 7, 43u) * .0040; }
  let h = swell(p, 2, 45u).w * .8 + swell(p, 5, 46u).w + swell(p, 11, 47u).w * .72 + swell(p, 21, 48u).w * .40; textureStore(rough, id, vec4f(h, 0, 0, 0));
}
@compute @workgroup_size(4, 4, 4) fn slopes(@builtin(global_invocation_id) id: vec3u) {
  let n = vec3i(textureDimensions(finer)); let i = vec3i(id); var g = vec3f(0); for (var a = 0; a < 3; a++) { var e = vec3i(0); e[a] = 1; g[a] = textureLoad(finer, (i + e) % n, 0).r - textureLoad(finer, (i - e + n) % n, 0).r; } textureStore(made, id, vec4f(g * 1.6, textureLoad(finer, i, 0).r) * .9);
}
@compute @workgroup_size(4, 4, 4) fn smaller(@builtin(global_invocation_id) id: vec3u) { let p = vec3i(id) * 2; var c = vec4f(0); for (var k = 0; k < 8; k++) { c += textureLoad(finer, p + vec3i(k & 1, (k >> 1u) & 1, k >> 2u), 0); } textureStore(made, id, c / 8); }
`,er=6,tr=3,nr=.013,rr=64,ir=3.4,ar=e=>{let t=new Uint32Array(e.buffer,e.byteOffset,e.length),n=new Uint16Array(e.length);for(let r=0;r<e.length;r++){let e=(t[r]>>>23&255)-112;n[r]=t[r]>>>16&32768|(e<=0?0:e>30?31743:e<<10|t[r]>>>13&1023)}return n},or=class{R;count=0;size=[1,1,1,0];light=null;way=null;listLayout;plumes=[];me={};broken=[];rect=[0,0,1,1];end;ending;lines=[];levels=[];views=[];bound=[];zero=new Uint32Array(12).map((e,t)=>t%4==0?8:t%4==3?(t>>2)*en:0);workLayout;madeLayout;readLayout;move;dense;lit;draw;up;far;cover;torn;constructor(e){this.R=e;let{uni:t,sto:n,rw:r,tex:i}=h;this.workLayout=_(e.gpu,`fx steam, work`,[t(0,!1,4),r(1),r(2),r(3),r(4),i(5,`float`,`2d`,4),n(6,4)]),this.madeLayout=_(e.gpu,`fx steam, grid`,[{binding:0,visibility:4,storageTexture:{access:`write-only`,format:u,viewDimension:`3d`}}]),this.readLayout=_(e.gpu,`fx steam, light`,[i(1,`float`,`3d`,4)]),this.listLayout=_(e.gpu,`fx steam, list`,[n(0,1)])}async load(e,t,n,r){let i=this.R,o=i.gpu.device,s=a(o,e+un,`fx steam`),c=(e,...n)=>o.createComputePipelineAsync({label:e,layout:o.createPipelineLayout({bindGroupLayouts:[i.frameLayout,t,this.workLayout,...n]}),compute:{module:s,entryPoint:e}}),l={srcFactor:`one`,dstFactor:`one`},d=[u,u].map(e=>({format:e,blend:{color:l,alpha:l}})),f=_(i.gpu,`fx steam, wisps`,[h.tex(1,`float`,`3d`,2),h.smp(2)]);[this.move,this.dense,this.lit,this.draw,this.up,this.far,this.cover]=await Promise.all([c(`steam_move`),c(`steam_dense`,this.madeLayout),c(`steam_light`,this.readLayout),n(`steam_vertex`,`steam_fragment`,d,`triangle-strip`,this.listLayout),n(`over_vertex`,`steam_up`,d,`triangle-list`),n(`over_vertex`,`steam_end`,[{format:`r16float`}],`triangle-list`),n(`over_vertex`,`steam_over`,[r],`triangle-list`,f),this.tear(f)])}async tear(e){let t=this.R.gpu.device,n=a(t,dn,`fx steam, wisps`),r=(e,n,r)=>t.createTexture({label:e,size:[rr,rr,rr],dimension:`3d`,format:n,mipLevelCount:r,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),i=r(`fx steam, wisps, rough`,`r32float`,1),o=r(`fx steam, wisps`,`rgba8snorm`,5),s=(e,t)=>e.createView({baseMipLevel:t,mipLevelCount:1}),[c,l,u]=await Promise.all([`stir`,`slopes`,`smaller`].map(e=>t.createComputePipelineAsync({label:`fx steam ${e}`,layout:`auto`,compute:{module:n,entryPoint:e}}))),d=t.createCommandEncoder({label:`fx steam, wisps`}),f=(e,n,r,i,a)=>{let o=d.beginComputePass();o.setPipeline(e),o.setBindGroup(0,t.createBindGroup({layout:e.getBindGroupLayout(0),entries:[{binding:n,resource:r},...a?[{binding:2,resource:a}]:[]]})),o.dispatchWorkgroups(Math.ceil(i/4),Math.ceil(i/4),Math.ceil(i/4)),o.end()};f(c,1,s(i,0),rr),f(l,0,s(o,0),rr,s(i,0));for(let e=1;e<5;e++)f(u,0,s(o,e),rr>>e,s(o,e-1));t.queue.submit([d.finish()]),i.destroy(),this.torn=t.createBindGroup({label:`fx steam, wisps`,layout:e,entries:[{binding:1,resource:o.createView()},{binding:2,resource:t.createSampler({label:`fx steam, wisps`,addressModeU:`repeat`,addressModeV:`repeat`,addressModeW:`repeat`,magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`})}]})}plume(){let e=this.R.gpu.device,t=GPUBufferUsage,n=(t,n,r)=>e.createBuffer({label:`fx steam`+t,size:n,usage:r}),r=(e,t)=>({binding:e,resource:{buffer:t}}),i=(t,n,r)=>e.createBindGroup({label:`fx steam`+t,layout:n,entries:r}),a=n(``,3408,t.UNIFORM|t.COPY_DST),o=n(`, draws`,48,t.STORAGE|t.INDIRECT|t.COPY_DST),s=n(`, list`,en*tr*64,t.STORAGE),c=n(`, nozzles`,18432,t.STORAGE|t.COPY_DST),l=e.createTexture({label:`fx steam, grid`,size:[...K],dimension:`3d`,format:u,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}).createView(),d=e.createTexture({label:`fx steam, bodywork`,size:[H.nx,H.ny],format:u,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});return{his:!1,top:d,shape:-1,nozzles:c,sets:-1,steam:new ln,block:a,draws:o,work:i(``,this.workLayout,[r(0,a),r(1,n(`, parcels`,en*48,t.STORAGE)),r(2,n(`, cells`,K[0]*K[1]*K[2]*4,t.STORAGE)),r(3,s),r(4,o),{binding:5,resource:d.createView()},r(6,c)]),made:i(`, grid`,this.madeLayout,[{binding:0,resource:l}]),read:i(`, light`,this.readLayout,[{binding:1,resource:l}]),list:i(`, list`,this.listLayout,[r(0,s)])}}list(e,t){let n=this.R.gpu.queue,r=this.broken,i=this.me,a=this.rect;this.count=r.length=0,e.damage&&e.state&&(i.car=e.car,i.state=e.state,i.damage=e.damage,i.past=e.past,r.push(i)),e.others&&r.push(...e.others);let o=t=>Math.hypot(t.car[12]-e.camera[12],t.car[13]-e.camera[13],t.car[14]-e.camera[14]);r.length>1&&r.sort((e,t)=>o(t)-o(e)),a[0]=a[1]=1,a[2]=a[3]=0;let s=1e9;for(let c of r){if(!(c.damage.t>c.damage.state.steam))continue;let r=this.plumes[this.count]??=this.plume(),l=r.steam;l.set(c,e.breeze??e.wind,e.camera,e.tanX,e.tanY,e.cockpit&&c===i,t*Math.min(1,ir/Math.max(o(c),1)))&&(r.shape!==l.shape&&(r.shape=l.shape,n.writeTexture({texture:r.top},ar(l.top),{bytesPerRow:H.nx*8},[H.nx,H.ny])),r.sets!==l.sets&&(r.sets=l.sets,n.writeBuffer(r.nozzles,0,l.nozzles)),n.writeBuffer(r.block,0,l.f),n.writeBuffer(r.draws,0,this.zero),r.his=c!==i,this.count++,s=Math.min(s,Math.max(o(c)-2,.8)),a[0]=Math.min(a[0],l.rect[0]),a[1]=Math.min(a[1],l.rect[1]),a[2]=Math.max(a[2],l.rect[2]),a[3]=Math.max(a[3],l.rect[3]))}let c=nr*this.size[0]*.5/(e.tanX*s);return this.size[3]=Math.max(0,Math.min(3,Math.floor(Math.log2(c)))),this.size[2]=Math.max(.75,c/2**this.size[3]),this.count}get his(){return this.plumes[this.count-1]?.his??!1}compute(e,t,n,r){for(let i=0;i<this.count;i++){let a=this.plumes[i],o=a.his?r.find(e=>e.his)??n:n,s=Math.ceil(a.steam.count/64);e.setBindGroup(0,o.frame,t),e.setBindGroup(1,o.air),e.setBindGroup(2,a.work),e.setPipeline(this.move),e.dispatchWorkgroups(s),e.setBindGroup(3,a.made),e.setPipeline(this.dense),e.dispatchWorkgroups(K[0]/4,K[1]/4,K[2]/4),e.setBindGroup(3,a.read),e.setPipeline(this.lit),e.dispatchWorkgroups(s)}}fit(e,t,n,i){if(!this.count&&!this.light)return;let a=this.R,o=a.gpu.device,s=Math.ceil(e.width/2),c=Math.ceil(e.height/2),l=a.t.depth;if(this.light?.width!==s||this.light.height!==c){this.light&&i.push(this.light,this.way,this.end);let e=0;this.lines=Array.from({length:er},(t,n)=>{let r=e;return e+=Math.max(1,c>>n),r}),this.end=r(o,{w:s,h:e,format:`r16float`,label:`fx steam, behind`}),this.light=r(o,{w:s,h:c,format:u,mips:er,label:`fx steam`}),this.way=r(o,{w:s,h:c,format:u,mips:er,label:`fx steam, distance`}),this.size[0]=s,this.size[1]=c}let d=[this.light,n,l];if(d.every((e,t)=>e===this.bound[t]))return;this.bound=d;let f=(e,t)=>e.createView({baseMipLevel:t,mipLevelCount:1});this.views=Array.from({length:er},(e,t)=>[f(this.light,t),f(this.way,t)]),this.ending=t.bind(a.white,a.white,l,n),this.levels=this.views.map((e,r)=>t.bind(this.end,a.white,l,n,...r+1<er?this.views[r+1]:[]))}scissor(e,t,n,r,i=0){let[a,o,s,c]=this.rect,l=Math.max(0,Math.floor(a*t)-r),u=Math.max(0,Math.floor(o*n)-r);e.setScissorRect(l,u+i,Math.max(0,Math.min(t,Math.ceil(s*t)+r)-l),Math.max(0,Math.min(n,Math.ceil(c*n)+r)-u))}pictures(e,t){let n=this.R,r=this.size[3],i=Math.min(r+tr,er)-1,a=e=>Math.max(1,this.size[0]>>e),o=e=>Math.max(1,this.size[1]>>e),s=e.beginRenderPass({label:`fx steam, behind`,colorAttachments:[{view:this.end.createView(),loadOp:`clear`,storeOp:`store`,clearValue:[0,0,0,0]}],timestampWrites:n.timer.pass(`fx steam`)});s.setBindGroup(0,n.group,t),s.setBindGroup(1,this.ending),s.setPipeline(this.far);for(let e=r;e<=i;e++)s.setViewport(0,this.lines[e],a(e),o(e),0,1),this.scissor(s,a(e),o(e),2,this.lines[e]),s.draw(3);s.end();for(let s=i;s>=r;s--){let c=e.beginRenderPass({label:`fx steam`,colorAttachments:this.views[s].map(e=>({view:e,loadOp:`clear`,storeOp:`store`,clearValue:[0,0,0,0]})),timestampWrites:n.timer.pass(`fx steam`)});this.scissor(c,a(s),o(s),2),c.setBindGroup(0,n.group,t),c.setBindGroup(1,this.levels[s]),s<i&&(c.setPipeline(this.up),c.draw(3)),c.setPipeline(this.draw);for(let e=0;e<this.count;e++){let t=this.plumes[e];c.setBindGroup(2,t.list),c.drawIndirect(t.draws,(s-r)*16)}c.end()}}over(e,t,n){this.scissor(e,t,n,0),e.setPipeline(this.cover),e.setBindGroup(2,this.torn),e.draw(3),e.setScissorRect(0,0,t,n)}},Y=1/240,X={tread:1,side:2,sheet:3,bow:4,plough:5,mud:6,leaf:8,mist:10,skin:11,front:12,steam:13,haze:15,soot:16},sr=1028,cr=2048,lr=.85,Z=(e,t=0,n=1)=>e<t?t:e>n?n:e,ur=(e,t)=>{let n=Math.imul(e^Math.imul(t,0x9e3779b1),0x85ebca6b);return((n=Math.imul(n^n>>>13,0xc2b2ae35))^n>>>16)>>>0},dr=17,ei=68,ti=71,ni=[.413,-1.865,.313],ri=[0,-1.75,.1],Q={tread:3,side:3,sheet:.9,bow:5,mist:.85,veil:.45,skin:.3,skinMist:4.2,frontMist:2.2,plough:1.6,steam:1,haze:2.6,soot:1},ii=class{f=new Float32Array(23040);u=new Uint32Array(this.f.buffer);dropJobs=0;puffJobs=0;drops=0;puffs=0;now=0;fresh=!0;slots=new Float32Array(sr*16);fresh0=0;fresh1=0;strips=new Uint32Array(cr);stripCount=0;moment=0;a=new Float64Array(80);b=new Float64Array(80);last=NaN;sd=[0,0,0,0].map(()=>({s:NaN,d:0}));ground=v();n={x:0,y:0,z:1};film=1;haze=0;veil=0;wake=[0,0,0];room=1;way=[0,0,0,0];salt;constructor(e=0){this.salt=e}reset(){this.last=NaN;for(let e of this.sd)e.s=NaN}look(e,t){let n=e.state,r=e.car,a=b.last,o=Math.hypot(n.vx,n.vy),s=n.wheels.every(e=>e.x===0&&e.y===0);for(let e=0;e<4;e++){let o=n.wheels[e],c=e*dr,l=n.yaw+o.steer,{x:u,y:d,z:f,water:p,dirt:m,soft:h}=o,g=o.contact;if(s){let t=e&1?i.trackHalf:-i.trackHalf,n=e<2?i.yFront:i.yRear;u=r[0]*t+r[4]*n+r[12],d=r[1]*t+r[5]*n+r[13],f=o.z,g=!0}let _=0,v=0;if(a){let t=this.sd[e];a.project(u,d,Number.isFinite(t.s)?t.s:n.s,t);let r=a.normal(t.s,t.d,this.n,.35);if(_=-r.x/r.z,v=-r.y/r.z,s){let e=a.surface(t.s,t.d,this.ground);p=e.water,m=e.dirt,h=e.soft}}let y=Math.sin(l),b=Math.cos(l),x=u-n.x,S=d-n.y,C=n.vx+(s?0:n.yawRate*S),w=n.vy-(s?0:n.yawRate*x),T=Math.hypot(C,w),E=T>2.5,D=C*y+w*b<0?-1:1,O=E?C/T:y*D,ee=E?w/T:b*D;t[c+13]=y,t[c+14]=b,t[c+15]=o.slipLong,t[c+16]=o.slipLat,t[c]=u,t[c+1]=d,t[c+2]=f,t[c+3]=O,t[c+4]=ee,t[c+5]=T,t[c+6]=o.spinVel*i.tyreR,t[c+7]=p,t[c+8]=m,t[c+9]=h,t[c+10]=+!!g,t[c+11]=_,t[c+12]=v}t[ei]=n.vx,t[69]=n.vy,t[70]=n.vz;for(let e=0;e<3;e++)t[ti+e]=r[e]*ni[0]+r[4+e]*ni[1]+r[8+e]*ni[2]+r[12+e],t[74+e]=r[e]*ri[0]+r[4+e]*ri[1]+r[8+e]*ri[2]+r[12+e],t[77+e]=r[4+e];return o}step(e,t=e.state?.t??0){this.dropJobs=this.puffJobs=this.drops=this.puffs=0,this.fresh0=this.fresh1=this.moment;let n=e.state;if(!n)return;if(this.now=t,this.fresh=!1,!(t>=this.last&&t-this.last<.4)){this.fresh=!0;for(let e of this.sd)e.s=NaN;this.look(e,this.a),this.last=t,this.dry(t),this.trail(n,1e9);return}if(t===this.last)return;this.look(e,this.b);let r=this.a,i=this.b,a=t-this.last;if(Math.hypot(i[0]-r[0],i[1]-r[1])>25){this.fresh=!0,r.set(i),this.last=t,this.dry(t),this.trail(n,1e9);return}this.film=.55+.45*Z(e.rain*1.6);let o=Math.floor(t/Y),s=Math.floor(this.last/Y);for(let t=s+1;t<=o;t++){let n=(t*Y-this.last)/a,s=n-Y/a;for(let e=0;e<4;e++)t>o-24&&this.wheel(t,e,Math.max(s,0),n,r,i),t&1||this.slot(t/2%256*4+e,e,t*Y,n,r,i);t&1||(this.moment=t/2),t>o-24&&this.car(t,e,Math.max(s,0),n,r,i),this.veil+=(this.haze-this.veil)*Y/.22,this.haze=0}this.fresh1=this.moment;for(let e=0;e<4;e++)this.slot(1024+e,e,t,1,r,i);this.sheets(t),this.last=t,this.a=i,this.b=r,this.trail(n,a)}trail(e,t){let n=this.wake,r=e.vx-n[0],i=e.vy-n[1],a=Math.min(1,16*t/Math.max(Math.hypot(r,i),1e-9));n[0]+=r*a,n[1]+=i*a,n[2]+=Z(e.yawRate-n[2],-8*t,8*t)}soft(e,t){let[n,r,i]=this.wake,a=Math.hypot(n,r),o=Z((a-1.5)/2.5),s=o*o*(3-2*o),c=s/Math.max(a,.01),l=(1-s)/Math.max(Math.hypot(e,t),1e-6),u=-n*c-e*l,d=-r*c-t*l,f=Math.max(a,6);return[Math.atan2(u,d),this.veil*Math.min(1,Math.hypot(u,d))/f,Z(i/f,-.05,.05),a,1.1+Math.min(f*1.1,26)]}dry(e){this.veil=0,this.slots.fill(0),this.stripCount=0,this.moment=this.fresh0=this.fresh1=Math.floor(e/Y/2)}slot(e,t,n,r,i,a){let o=this.slots,s=e*16,c=t*dr,l=e=>i[c+e]+(a[c+e]-i[c+e])*r,u=l(3),d=l(4),f=1/(Math.hypot(u,d)||1),p=l(5),m=l(7),h=e>=1024,g=(this.moment%256*4+t)*16,_=Z((m-.002)/.024,0,1.6)*Z((Math.abs(p)-2)/9)*(l(10)<.5?0:1)*(1-.8*l(9)),v=p*(n-o[g+3]),y=o[g+15]+(v>-2&&v<8?v:0);o[s]=l(0),o[s+1]=l(1),o[s+2]=l(2),o[s+3]=n,o[s+4]=u*f,o[s+5]=d*f,o[s+6]=p,o[s+7]=m,o[s+8]=l(11),o[s+9]=l(12),o[s+10]=l(6),o[s+11]=_*Q.skin*(t>1?1.1:1),o[s+12]=t&1?1:-1,o[s+13]=+(t>1),o[s+14]=0,o[s+15]=h?y:y%1e3}sheets(e){let t=this.slots,n=this.strips,r=Math.max(this.moment-Math.floor(lr/Y/2),0),i=0;for(let a=0;a<4;a++)for(let o=r;o<=this.moment;o++){let r=o%256*4+a,s=o===this.moment?1024+a:(o+1)%256*4+a;if(!(!(t[r*16+11]>0||t[s*16+11]>0)||e-t[r*16+3]>lr))for(let e=0;e<(a<2?2:1)&&i<2048;e++)n[i++]=r|s<<11|e<<22}this.stripCount=i}wheel(e,t,n,r,i,a){let o=t*dr,s=e=>i[o+e]+(a[o+e]-i[o+e])*r;if(s(10)<.5)return;let c=s(5),l=s(6),u=Math.max(Math.abs(c),Math.abs(l)*.7),d=s(7),f=s(9),p=this.film*(1-.85*f),m=+(t>1);if(u<1.5)return;let h=Math.min(u/30,1.5)**1.6,g=Z((d-.0025)/.024,0,1.8),_=((.0011+d)/.0011)**.4,v=(o,s,c,l)=>this.job(o,e,t,s*Y,c*Y,n,r,i,a,l),y=Math.abs(s(15)),b=Math.abs(s(16)),x=Math.hypot(y,b),S=s(8);v(X.tread,.3*(m?1.3:1)*h*_*p*Q.tread,2300*Math.min(h,1.2)*(1+.15*_)),v(X.side,.44*h*p*Q.side,2e3*Math.min(h,1.2)),g>0&&v(X.sheet,(m?5.1:8.9)*h*g*Q.sheet,(m?6e3:1e4)*Math.min(h,1.2)*Math.min(g,1.2)),g>.12&&!m&&v(X.bow,.5*h*g*Q.bow,12e3*Math.min(h,1.2)*Math.min(g,1.2)),g>0&&v(X.skin,(m?.6:1)*h*g*Q.skinMist,(m?900:1600)*Math.min(h*1.3,1)*Math.min(g,1)),g>.12&&!m&&v(X.front,h*g*Q.frontMist,300*Math.min(h*1.3,1)*Math.min(g,1));let C=3.9*h*(m?1.25:.75)*(1+2.2*Z(d/.025,0,1.3))*p;this.haze+=C*Q.veil,v(X.mist,C*Q.mist,1300*Math.min(h*1.3,1)*(1+.5*Math.min(g,1)));let w=Z((b-1.2)/9),T=Z((x-1.5)/13,0,1.3);if(w>0&&v(X.plough,1.5*w*p*Q.plough,5200*w*p,{water:Math.min(b,16)}),T>0&&f<.8){let e=s(3)*c-s(13)*l,t=s(4)*c-s(14)*l,n=Math.hypot(e,t)||1;v(X.steam,2.6*T*(1-f)*Q.steam,420*Math.min(T,1),{fx:e/n,fy:t/n,spin:.3*Math.min(n,18),hx:s(3),hy:s(4),v:c*.38})}let E=Z(S+f*1.2)+.05*p;v(X.mud,.01,900*E*Math.min(1.4,.25+u/26+x/9)*(.55+.9*ur(e>>4,t+this.salt)/4294967296)),f>.25&&v(X.leaf,.01,26*f*Math.min(1,u/14))}gas=0;car(e,t,n,r,i,a){let o=t.state,s=(e,t)=>i[e]+(a[e]-i[e])*t,c=Math.hypot(o.vx,o.vy),l=c>.5?o.vx/c:0,u=c>.5?o.vy/c:1,d=-s(77,r),f=-s(78,r),p=o.throttle,m=[0,1,2].map(e=>s(ti+e,n)).concat([0,1,2].map(e=>s(ti+e,r))),h=Math.max(0,p-this.gas);this.gas+=(p-this.gas)*Y*9;let g={p:m,fx:d,fy:f,spin:1.6+5*p*Z(o.rpm/6e3),hx:l,hy:u,v:c*.85};if(this.job(X.haze,e,4,(.1+.2*p)*Y*Q.haze,(46+90*p)*Y,n,r,i,a,g),h>.25&&o.rpm>1500&&this.job(X.soot,e,4,1.1*h*Y*Q.soot,150*h*Y,n,r,i,a,g),c>9){let t=[3,4,5].map(e=>s(ti+e,n)).concat([3,4,5].map(e=>s(ti+e,r)));this.job(X.leaf,e,4,.01*Y,11*Z((c-9)/14)*Y,n,r,i,a,{p:t,fx:l,fy:u,v:c})}}job(e,t,n,r,i,a,o,s,c,l){let u=n<4,d=e>=10,f=ur(t*4+n,e+this.salt),p=Math.floor(i*this.room+f/4294967296);if(p<1||(d?this.puffJobs>=320:this.dropJobs>=640))return;let m=this.f,h=(d?640+this.puffJobs++:this.dropJobs++)*24,g=(u?n:0)*dr,_=(e,t)=>s[g+e]+(c[g+e]-s[g+e])*t;m[h]=_(0,a),m[h+1]=_(1,a),m[h+2]=_(2,a),m[h+3]=(t-1)*Y,m[h+4]=_(0,o),m[h+5]=_(1,o),m[h+6]=_(2,o),m[h+7]=t*Y;let v=_(3,o),y=_(4,o),b=1/(Math.hypot(v,y)||1);if(m[h+8]=v*b,m[h+9]=y*b,m[h+10]=_(5,o),m[h+11]=n&1?1:-1,m[h+12]=_(11,o),m[h+13]=_(12,o),m[h+14]=_(7,o),m[h+15]=r/Math.max(i*this.room,.25),m[h+16]=l?.hx??_(13,o),m[h+17]=l?.hy??_(14,o),m[h+18]=l?.spin??_(6,o),l){if(l.p)for(let e=0;e<3;e++)m[h+e]=l.p[e],m[h+4+e]=l.p[3+e];l.fx!==void 0&&(m[h+8]=l.fx,m[h+9]=l.fy),l.v!==void 0&&(m[h+10]=l.v),l.water!==void 0&&(m[h+14]=l.water)}m[h+19]=+(n>1),this.u[h+20]=f,this.u[h+21]=d?this.puffs:this.drops,this.u[h+22]=p,this.u[h+23]=e,d?this.puffs+=p:this.drops+=p}},ai=2,oi=500,si=20,ci=90,li=(e,t,n)=>e<t?t:e>n?n:e,ui=(e,t,n)=>e+(t-e)*n,di=[1,.94,.82],ea=[.95,.93,.89],ta=[.8,.69,.54],na=[1,.98,.93],ra=[.9,.8,.64],ia=class{f=new Float32Array(576);u=new Uint32Array(this.f.buffer);length=0;parcels=0;time=new Float64Array(oi);blows=new Float32Array(oi*si);count=0;done=0;last=null;track;at={s:0,d:0};hint=NaN;ground=v();constructor(e){this.track=e}follow(e){let t=e.bursts;for((t.length<this.done||this.done&&t[this.done-1]!==this.last)&&(this.done=this.count=0,this.last=null);this.done<t.length;){let e=this.last=t[this.done++];e.kind===`touch`&&e.force>1.2&&this.blow(e)}}blow(e){let t=this.track;t.project(e.x,e.y,this.hint,this.at),this.hint=this.at.s;let{soft:n,dirt:r}=t.surface(this.at.s,this.at.d,this.ground),i=1-li(n*1.6+r*.8,0,1),a=e.force-1,o=e.made===`stone`?na:e.made===`wood`?ra:ta,s=li(e.z-e.floor,.05,1.2),c=Math.hypot(e.nx,e.ny)>.7,l=(t,n,r,a,o,s,c,l,u,d,f,p)=>{let m=this.count;if(m>=oi)return;let h=m*si;this.blows.set([t,n,r,a,e.vx*o+e.nx*s,e.vy*o+e.ny*s,0,c,d[0],d[1],d[2],u,l,e.seed,f,i,e.nx,e.ny,e.nz,+!!p],h),this.time[m]=e.t,this.count++},u=[0,1,2].map(e=>ui(ui(di[e],ta[e],n),ea[e],i)),d=[0,1,2].map(e=>ui(o[e],u[e],.5)),f=Math.min(a,14);c?l(e.x,e.y,e.z,s,.1,.04*e.force,1.6+1.9*Math.sqrt(e.force),.3,.75*a,d,14+5*f,!0):l(e.x,e.y,e.z,s,.16,.5+.1*e.force,1.1+.26*e.force,.16,.5*a,d,12+2.5*f,!1),a>2&&l(e.x+e.nx*.7,e.y+e.ny*.7,e.floor+.16,.12,.1,0,.9+.16*e.force,.6,.3*a,u,12+2.5*f,!1)}list(e,t,n){this.length=this.parcels=0;let r=e.state,i=this.f,a=this.u;if(!r.bursts.length)return;this.follow(r);let o=li(t*1.4,0,1);for(let t=this.count-1;t>=0&&this.length<24;t--){let r=e.t-this.time[t],s=t*si,c=this.blows;if(r<=0)continue;if(r>ai)break;if(Math.abs(c[s]-n[12])>ci||Math.abs(c[s+1]-n[13])>ci)continue;let l=this.length++*24,u=Math.round(c[s+14]),d=1-.18*o,f=c[s+15];i[l]=c[s],i[l+1]=c[s+1],i[l+2]=c[s+2],i[l+3]=r;for(let e=4;e<8;e++)i[l+e]=c[s+e];for(let e=8;e<11;e++)i[l+e]=c[s+e]*d;i[l+11]=c[s+11]*(1-f*(.48+.24*o))/u,i[l+12]=c[s+3],i[l+13]=o,i[l+14]=c[s+12],a[l+15]=Math.floor(c[s+13]*0xffffffff)^Math.imul(t,0x9e3779b1),a[l+16]=this.parcels,a[l+17]=u,a[l+18]=Math.round(o*(45+35*f)),a[l+19]=0;for(let e=0;e<4;e++)i[l+20+e]=c[s+16+e];this.parcels+=u}}},aa=65536,oa=16384,sa=163840,ca=`rg16float`,la=class{size;life;total=0;t=[];n=[];constructor(e,t){this.size=e,this.life=t}clear(){this.t.length=this.n.length=0}add(e,t){let n=this.total;for(t&&(this.t.push(e),this.n.push(n),this.total+=t);this.t.length&&this.t[0]<e-this.life;)this.t.shift(),this.n.shift();let r=Math.max(this.t.length?this.n[0]:this.total,this.total-this.size);return[n%this.size,r%this.size,this.total-r]}},ua=class{R;kit;his;emit;i;drops=[0,0,0];puffs=[0,0,0];dust=0;f=new Float32Array(140);u=new Uint32Array(this.f.buffer);ringD=new la(aa,1.6);ringP=new la(oa,2.7);clouds=null;at=y();bound=[];args;birth;compute;air;uniform;jobs;streaks;blobs;slots;strips;cloudList;light=null;where=null;small;over;constructor(e,t,n=!1){this.R=e,this.kit=t,this.his=n;let r=e.gpu.device,i=GPUBufferUsage,a=n?`fx 2`:`fx`,o=(e,t,n)=>r.createBuffer({label:a+e,size:t,usage:n}),s=this.emit=new ii(n?64:0);this.uniform=o(``,this.f.byteLength,i.UNIFORM|i.COPY_DST),this.jobs=o(` jobs`,s.f.byteLength,i.STORAGE|i.COPY_DST),this.args=o(` draws`,32,i.STORAGE|i.INDIRECT|i.COPY_DST);let c=o(` drops`,aa*64,i.STORAGE),l=o(` mist`,oa*64,i.STORAGE);this.streaks=o(` streaks`,sa*48,i.STORAGE),this.blobs=o(` blobs`,oa*48,i.STORAGE),this.slots=o(` wheels`,sr*16*4,i.STORAGE|i.COPY_DST),this.strips=o(` sheets`,cr*4,i.STORAGE|i.COPY_DST),this.cloudList=o(` clouds`,2304,i.STORAGE|i.COPY_DST);let u=(e,t)=>({binding:e,resource:{buffer:t}});this.birth=r.createBindGroup({label:a+` birth`,layout:t.birth,entries:[u(0,this.uniform),u(1,this.jobs),u(2,c),u(3,l)]}),this.air=r.createBindGroup({label:a+` air`,layout:t.air,entries:[u(0,this.uniform)]}),this.compute=r.createBindGroup({label:a+` move`,layout:t.move,entries:[u(0,this.uniform),u(1,this.cloudList),u(2,c),u(3,l),u(4,this.streaks),u(5,this.blobs),u(6,this.args)]})}get flames(){return this.his?this.R.flames2:this.R.flames}get frame(){return this.his?this.R.rival:this.R.group}reset(){this.emit.reset(),this.ringD.clear(),this.ringP.clear()}step(e,t,n,r){let i=this.emit,a=i.now;return this.i=e,i.room=n,i.step(e,t),i.fresh&&!(this.his&&t>=a&&t-a<.4)&&(this.ringD.clear(),this.ringP.clear()),this.drops=this.ringD.add(i.now,i.drops),this.puffs=this.ringP.add(i.now,i.puffs),this.dust=r?this.smoke(e):0,this.drops[2]>0||this.puffs[2]>0||i.stripCount>0||this.dust>0}smoke(e){let t=e.damage;if(!t||!t.state.bursts.length||!b.last)return 0;let n=this.clouds??=new ia(b.last);return n.list(t,e.rain,e.camera),n.length&&this.R.gpu.queue.writeBuffer(this.cloudList,0,n.f,0,n.length*24),n.parcels}send(){let e=this.R.gpu.queue,t=this.emit;if(t.dropJobs&&e.writeBuffer(this.jobs,0,t.f,0,t.dropJobs*24),t.puffJobs&&e.writeBuffer(this.jobs,61440,t.f,15360,t.puffJobs*24),e.writeBuffer(this.args,0,new Uint32Array([4,0,0,0,4,0,0,0])),t.stripCount&&e.writeBuffer(this.strips,0,t.strips,0,t.stripCount),t.fresh1-t.fresh0>=256||t.fresh)e.writeBuffer(this.slots,0,t.slots);else{let n=(t.fresh0+1)%256,r=t.fresh1-t.fresh0,i=Math.min(r,256-n);i>0&&e.writeBuffer(this.slots,n*64*4,t.slots,n*64,i*64),r>i&&e.writeBuffer(this.slots,0,t.slots,0,(r-i)*64),e.writeBuffer(this.slots,65536,t.slots,16384,64)}}bind(e,t,n,r,i=this.R.white.createView(),a=this.R.white.createView()){let o=this.kit;return this.R.gpu.device.createBindGroup({label:`fx draw`,layout:o.draw,entries:[{binding:0,resource:{buffer:this.uniform}},{binding:1,resource:{buffer:this.streaks}},{binding:2,resource:{buffer:this.blobs}},{binding:3,resource:n.createView()},{binding:4,resource:r.createView()},{binding:5,resource:e.createView()},{binding:6,resource:t.createView()},{binding:7,resource:o.pattern.createView()},{binding:8,resource:o.wrap},{binding:9,resource:{buffer:this.slots}},{binding:10,resource:{buffer:this.strips}},{binding:11,resource:o.smeared.createView()},{binding:12,resource:i},{binding:13,resource:a}]})}fit(e,t,n,i,a){let o=this.R,s=o.gpu.device,c=Math.ceil(e.width/6),l=Math.ceil(e.height/6),d=[e,t,o.t.depth,e.width,e.height,n];this.light&&d.every((e,t)=>e===this.bound[t])||(this.bound=d,this.light&&this.light.width===c&&this.light.height===l||(this.light&&a.push(this.light,this.where),this.light=r(s,{w:c,h:l,format:u,label:`fx mist`}),this.where=r(s,{w:c,h:l,format:ca,label:`fx mist, distance`})),this.small=this.bind(o.white,o.white,this.kit.none,this.kit.none),this.over=this.bind(this.light,this.where,o.t.depth,t??this.kit.none,n?.createView(),i?.createView()))}write(e,t,n,r,i){let a=this.i,o=this.R,s=this.f,c=this.u,l=o.main.data,u=a.state,d=this.emit,f=a.car,p=this.drops,m=this.puffs,h=t.width,g=t.height,_=a.camera,v=e=>Math.hypot(_[12]-e[12],_[13]-e[13],_[14]-e[14]),y=d.soft(f[4],f[5]);e.dt>0&&!l.jumped&&!e.cut?(s.set(l.f.subarray(32,48),0),s.set(l.f.subarray(68,71),16)):(s.set(l.f.subarray(16,32),0),s[16]=s[17]=s[18]=0),s[19]=d.now;let x=b.last,S=x?x.sample(a.sd[0],this.at).heading:u.yaw,C=Math.sin(S),w=Math.cos(S);s[20]=C,s[21]=w,s[22]=n,s[23]=r,s.set([h,g,1/h,1/g,o.t.depth.width,o.t.depth.height,a.near??.08,.04,u.vx,u.vy,u.vz,y[0]],24),c.set([d.drops,p[0],p[1],p[2],d.puffs,m[0],m[1],m[2],d.dropJobs,d.puffJobs,640,this.clouds?.length??0],36);let T=this.light.width,E=this.light.height;s.set([T,E,1/T,1/E],48);let D=e.cockpit?30:Math.max(v(e.car)-1,2),O=Math.max(v(f),1);s.set([.0024/a.tanX,1/D,a.cockpit?2.3:Math.log2(O),0,this.flames.count,this.flames.smokes,0,d.room],52),s.set(y.slice(1),60),s.set(i,64),s.set(this.flames.f,68),o.gpu.queue.writeBuffer(this.uniform,0,s)}},$=1024,da=9e3,eo=14,to=170,no=class{R;skip=0;own;his=null;sprays=[];kit;busy=!1;rain=0;old=[];pipe;blobPipe;mistPipe;streakPipe;sheetPipe;rainPipe;flamePipe;smokePipe;flameWet;whirls;veilPipe;steam;steaming=0;bits;constructor(e){this.R=e}async load(e){let t=this.R;this.bits=t.parts.find(e=>e.name===`bits`);let n=t.gpu.device,{tex:i,uni:o,sto:s,rw:d}=h,f=_(t.gpu,`fx birth`,[o(0,!1,4),s(1,4),d(2),d(3)]),p=_(t.gpu,`fx move`,[o(0,!1,4),s(1,4),d(2),d(3),d(4),d(5),d(6)]),g=_(t.gpu,`fx draw`,[o(0,!1,3),s(1,1),s(2,1),i(3,`depth`,`2d`,2),i(4,`depth`,`2d`,2),i(5,`float`,`2d`,3),i(6,`float`,`2d`,3),i(7,`float`,`2d`,2),h.smp(8),s(9,1),s(10,1),i(11,`float`,`2d`,2),i(12,`float`,`2d`,2),i(13,`float`,`2d`,2)]),v=_(t.gpu,`fx air`,[o(0)]),y=_(t.gpu,`fx whirls`,[i(0,`float`,`3d`,2),h.smp(1)]),b=this.steam=new or(t),E=`${l}
${C}
`,k=a(n,E+x,`fx birth`),A=a(n,`${E}${T}
${D}
${S}`,`fx move`),j=a(n,`${E}${T}
${w}
${te}
${ee}
${O}
${ne}`,`fx draw`),M=(...e)=>n.createPipelineLayout({bindGroupLayouts:[t.frameLayout,...e]}),N=(e,t,...r)=>n.createComputePipelineAsync({label:t,layout:M(...r),compute:{module:e,entryPoint:t}}),P=e=>({srcFactor:`one`,dstFactor:e}),F=(e,t,r,i,...a)=>n.createRenderPipelineAsync({label:t,layout:M(g,...a),vertex:{module:j,entryPoint:e},fragment:{module:j,entryPoint:t,targets:r},primitive:{topology:i}}),I={color:P(`one`),alpha:P(`one`)},re=(e,t,r)=>n.createRenderPipelineAsync({label:e,layout:M(v,y),vertex:{module:j,entryPoint:`flame_vertex`},fragment:{module:j,entryPoint:e,targets:[t]},primitive:{topology:`triangle-strip`},depthStencil:c(r)}),L=e=>({format:u,writeMask:7,blend:{color:P(e),alpha:P(`one`)}}),[R,z,ie,ae,oe,B,se,V,ce,le,ue,de,et,tt]=await Promise.all([N(k,`birth_drops`,f),N(k,`birth_puffs`,f),N(A,`move_drops`,p),N(A,`move_puffs`,p),N(A,`move_clouds`,p),N(A,`settle`,p),F(`blob_vertex`,`blob_fragment`,[{format:u,blend:I},{format:ca,blend:I}],`triangle-strip`),F(`over_vertex`,`mist_over`,[L(`src-alpha`)],`triangle-list`),F(`streak_vertex`,`streak_fragment`,[L(`one-minus-src-alpha`)],`triangle-strip`),F(`sheet_vertex`,`sheet_fragment`,[L(`one-minus-src-alpha`)],`triangle-strip`),F(`rain_vertex`,`rain_fragment`,[L(`one-minus-src-alpha`)],`triangle-strip`),F(`flame_vertex`,`flame_fragment`,[L(`one`)],`triangle-strip`,y),F(`over_vertex`,`veil_fragment`,[{format:u,blend:I},{format:ca,blend:I}],`triangle-list`),this.tear(),b.load(`${E}${T}
`,v,F,L(`one-minus-src-alpha`))]);[this.smokePipe,...this.flameWet]=await Promise.all([F(`smoke_vertex`,`smoke_fragment`,[L(`one-minus-src-alpha`)],`triangle-strip`,y),re(`flame_mirrored`,L(`one`),!1),re(`flame_mark`,{format:u,writeMask:0},!0)]),this.whirls=this.corners(y),t.parts.push({name:`flames`,draw(){},late:(e,t)=>this.wet(e,t)}),this.pipe={birthDrops:R,birthPuffs:z,moveDrops:ie,movePuffs:ae,moveClouds:oe,settle:B},this.blobPipe=se,this.mistPipe=V,this.streakPipe=ce,this.sheetPipe=le,this.rainPipe=ue,this.flamePipe=de,this.veilPipe=et,this.kit={birth:f,move:p,air:v,draw:g,none:r(n,{w:1,h:1,format:m,label:`fx no bonnet`}),...tt},this.own=new ua(t,this.kit),this.hook()}corners(e){let t=this.R.gpu.device,n=t.createTexture({label:`whirls`,dimension:`3d`,size:[32,32,32],format:`rgba8snorm`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),r=new Int8Array(32**3*4),i=49734321;for(let e=0;e<r.length;e++)i^=i<<13,i^=i>>>17,i^=i<<5,r[e]=(i>>>8)%255-127;t.queue.writeTexture({texture:n},r,{bytesPerRow:128,rowsPerImage:32},[32,32,32]);let a=t.createSampler({label:`whirls`,magFilter:`linear`,minFilter:`linear`,addressModeU:`repeat`,addressModeV:`repeat`,addressModeW:`repeat`});return t.createBindGroup({layout:e,entries:[{binding:0,resource:n.createView()},{binding:1,resource:a}]})}async tear(){let e=this.R.gpu.device,t=a(e,E,`fx pattern`),n=(t,n,r=$)=>e.createTexture({label:n,size:[t,r],format:`rgba8unorm`,mipLevelCount:8,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),r=(e,t)=>e.createView({baseMipLevel:t,mipLevelCount:1}),i=n($,`fx pattern`),o=n($/4,`fx pattern, smeared`),s=e.createSampler({label:`fx wrap`,addressModeU:`repeat`,addressModeV:`repeat`,magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`,maxAnisotropy:12}),c=await Promise.all([`make`,`smear`,`half`].map(n=>e.createComputePipelineAsync({label:`fx ${n}`,layout:`auto`,compute:{module:t,entryPoint:n}}))),l=e.createCommandEncoder({label:`fx pattern`}),u=(t,n,r,i,a)=>{let o=l.beginComputePass();o.setPipeline(t),o.setBindGroup(0,e.createBindGroup({layout:t.getBindGroupLayout(0),entries:[{binding:0,resource:n},...a?[{binding:1,resource:a}]:[]]})),o.dispatchWorkgroups(Math.ceil(r/8),Math.ceil(i/8)),o.end()};u(c[0],r(i,0),$,$),u(c[1],r(o,0),$/4,$,r(i,0));for(let e of[i,o])for(let t=1;t<8;t++)u(c[2],r(e,t),e.width>>t,e.height>>t,r(e,t-1));return e.queue.submit([l.finish()]),{pattern:i,smeared:o,wrap:s}}hook(){this.R.before.push((e,t)=>this.early(e,t));let e=this.bits;e&&(e.held=!0),this.R.over.push((t,n,r,i)=>{this.late(t,n,r,i)||e?.over(t,r,i)})}wet(e,t){if(t.target!==`mirror`||this.skip&64)return;let n=this.R,r=[t.slot*512];for(let[t,i]of[[this.own,n.input?.cockpit?0:n.flames.count],[this.his,n.flames2.count]])if(t&&i){e.setBindGroup(0,t.frame,r),e.setBindGroup(1,t.air),e.setBindGroup(2,this.whirls);for(let t of this.flameWet)e.setPipeline(t),e.draw(4,i)}}reset(){this.own.reset(),this.his?.reset()}early(e,t){let n=this.R,r=this.sprays,i=this.own,a=n.his,o=[n.main.slot*512],s=n.timer,c=this.skip;this.busy=!1,r.length=0;for(let e of this.old.splice(0))e.destroy();if(!t.state)return;let l=t.camera,u=e=>Math.hypot(e[12]-l[12],e[13]-l[13],e[14]-l[14]),d=Math.min(1,(t.lodScale||1)**-1.5),f=!(c&256),p=t.state.t,m=i.step(t,p,d,f);if(r.push(i),a&&t.rival&&!(c&1024)){let e=t.rival,i=u(e.car),o=this.his??=new ua(n,this.kit,!0);if(e.jumped&&o.emit.reset(),i<to&&e.show>.5){let e=o.step(a,p,d*Math.max(.1,Math.min(1,eo/i)),f);o.send(),(e||n.flames2.smokes||n.flames2.count)&&(i>u(t.car)?r.unshift(o):r.push(o))}}let h=this.rain=c&4?0:Math.round(da*d*Math.min(1,t.rain*1.25)),g=this.steaming=c&512?0:this.steam.list(t,d);if(!m&&r.length<2&&!h&&!g&&!n.flames.smokes&&!n.flames.count)return;this.busy=!0,i.send();let _=e.beginComputePass({label:`fx move`,timestampWrites:s.pass(`fx move`)}),v=(e,t)=>{t&&!(c&16)&&(_.setPipeline(e),_.dispatchWorkgroups(Math.ceil(t/64)))},y=this.pipe;for(let e of r)_.setBindGroup(0,e.frame,o),_.setBindGroup(1,e.birth),v(y.birthDrops,e.emit.drops),v(y.birthPuffs,e.emit.puffs),_.setBindGroup(1,e.compute),v(y.moveDrops,c&1?0:e.drops[2]),v(y.movePuffs,c&2?0:e.puffs[2]),v(y.moveClouds,e.dust),v(y.settle,1);if(g&&!(c&16)&&this.steam.compute(_,o,i,r),_.setBindGroup(0,n.group,o),this.bits?.move(_),_.end(),!(c&32)){for(let t of r)if(t.light){let n=e.beginRenderPass({label:`fx mist`,colorAttachments:[t.light,t.where].map(e=>({view:e.createView(),loadOp:`clear`,storeOp:`store`,clearValue:[0,0,0,0]})),timestampWrites:s.pass(`fx mist`)});n.setBindGroup(0,t.frame,o),n.setBindGroup(1,t.small),n.setPipeline(this.blobPipe),n.drawIndirect(t.args,16),t.emit.veil>.05&&!t.i.cockpit&&!(c&2)&&(n.setPipeline(this.veilPipe),n.draw(3)),n.end()}}}late(e,t,n,r){if(!this.busy||this.skip&64)return!1;let i=this.R,a=this.sprays,o=this.own,s=this.rain,c=[i.main.slot*512],l=i.timer,u=this.steaming,d=n.width,f=n.height,p=this.steam;p.fit(n,o,r??this.kit.none,this.old);for(let e of a)e.fit(n,r,p.light,p.way,this.old);let m=t.dt>0&&!i.main.data.jumped&&!t.cut,h=m?t.dt:Math.max(t.shutter,1e-4),g=m?t.shutter/Math.max(t.dt,1/240):+(t.shutter>0);for(let e of a)e.write(t,n,h,g,p.size);u&&p.pictures(e,c);let _=e.beginRenderPass({label:`fx over`,colorAttachments:[{view:n.createView({baseMipLevel:0,mipLevelCount:1}),loadOp:`load`,storeOp:`store`}],timestampWrites:l.pass(`fx over`)}),v=u?a.find(e=>e.his===p.his)??a[a.length-1]:null;for(let e of a){if(_.setBindGroup(0,e.frame,c),_.setBindGroup(1,e.over),!e.i.cockpit){let{count:t,smokes:n}=e.flames;(n||t)&&_.setBindGroup(2,this.whirls),n&&(_.setPipeline(this.smokePipe),_.draw(4,n)),t&&(_.setPipeline(this.flamePipe),_.draw(4,t))}this.skip&128||(_.setPipeline(this.mistPipe),_.draw(3)),e===v&&p.over(_,d,f),e.emit.stripCount&&!(this.skip&8)&&(_.setPipeline(this.sheetPipe),_.draw(50,e.emit.stripCount)),_.setPipeline(this.streakPipe),_.drawIndirect(e.args,0)}return a.length>1&&(_.setBindGroup(0,i.group,c),_.setBindGroup(1,o.over)),s&&(_.setPipeline(this.rainPipe),_.draw(4,s)),this.bits?.fly(_,r,[o.light,o.where]),_.end(),!0}};export{no as Effects};