import{F as e,L as t,_t as n,gt as r,ht as i,t as a}from"./kayaks-IH-9bx_A.js";var o=Object.freeze({reach:3,floorPx:4,line:.62,lineM:.1,px:2,ao:.42,aoM:.7,wet:0,wetM:.05,wetPx:1.5,ring:.26,ringM:Object.freeze([.18,.6]),lace:.8,laceM:1,bow:.95,spread:.354,bowS:1.6,armL:2,armW:.12,roll:1.3,rollM:.2,waves:0,wash:.6,washM:3,washS:1.4,full:5,plane:1,lift:.1,sunFloor:.35,view:null,endM:0}),s=Object.freeze({paddle:Object.freeze({...o,reach:4,line:.66,lineM:.16,ao:.5,aoM:1.6,wet:.25,wetM:.05,wetPx:1.2,ring:.14,ringM:Object.freeze([.3,1.1]),lace:1.45,laceM:1.7,plane:0,full:3.15,wash:.38,washM:6,washS:5.7,bow:1.24,rollM:.36,wheel:!0}),sloop:Object.freeze({...o,displacement:!0,line:.68,ao:.5,aoM:1,ring:0,lace:.53,bow:.72,wash:.32,washM:2.5,washS:1.2,plane:0}),small:Object.freeze({...o,reach:1,line:.75,lineM:.05,px:2.5,ao:.45,aoM:.35,ring:.3,ringM:Object.freeze([.04,.25]),lace:0,bow:.52,spread:.781,bowS:.6,armL:.48,armW:.055,roll:.25,rollM:.05,waves:1.7,wash:0,full:1.3,plane:0,lift:.04,view:Object.freeze([8,18]),endM:.06}),logs:Object.freeze({...o,reach:1.6,line:.6,lineM:.05,ao:.4,aoM:.4,ring:.2,ringM:Object.freeze([.06,.3]),lace:.8,laceM:.7,plane:0})}),c=i.fromT,l=e=>e?4:2,u=e=>e.toFixed(3),d=24,f=(i,s=1,f=null,p=o,m=l(f))=>`${a(i)}
${t}${f?e:``}${!f&&p.lace>0?r():``}
@group(2) @binding(0) var<storage, read> BR: array<vec4f>;
struct TV { @builtin(position) pos: vec4f, @location(0) world: vec3f, @location(1) @interpolate(flat) ii: u32, @location(2) sheet: vec3f }
// her frame: the bow ahead (f), starboard (r); a point's (across, aft) from her centre
fn axes(h: f32) -> mat2x2f { return mat2x2f(vec2f(cos(h), sin(h)), vec2f(sin(h), -cos(h))); }
// the quad's reach (m out from her plan): the look's, or floorPx pixels of the water outward at her centre (a far hull's
// line keeps its pixels: a fixed reach was under a pixel past 100 m and the line had no quad to draw on)
fn reachOf(pxm: f32) -> f32 { return max(${u(p.reach)}, min(${u(p.floorPx)} / max(pxm, 1e-4), 60.0)); }   // pxm: pixels per metre of the water there
fn quadReach(c: vec3f) -> f32 {
  let e = c.xz - F.cam.xz; let el = length(e);
  let c0 = F.viewProj * vec4f(c, 1.0); let c1 = F.viewProj * vec4f(c + vec3f(e.x, 0.0, e.y) / max(el, 1e-3), 1.0);
  if (c0.w < 0.1 || c1.w < 0.1 || el < 1e-3) { return ${u(p.reach)}; }
  return reachOf(length((c1.xy / c1.w - c0.xy / c0.w) * F.res.xy * 0.5));
}
@vertex fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> TV {
  var o: TV; o.ii = ii;
  let a = BR[ii * ${m}u]; let b = BR[ii * ${m}u + 1u];
  let k = clamp(b.z / ${u(p.full)}, 0.0, 1.0); let rc = quadReach(a.xyz);
  let side = b.y + rc + ${u(p.spread)} * b.z * ${u(p.bowS)} * k;
  let aft = b.x + rc + (${u(p.washM)} + b.z * ${u(p.washS)}) * k;
  var cs = array<vec2f, 6>(vec2f(-1.0, -1.0), vec2f(1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, 1.0));
  let c = cs[vi % 6u];
  o.sheet = vec3f(0.0);
${!f&&p.plane>0?`  if (vi >= 6u) {
    if (b.w <= 0.) { o.pos = vec4f(0.,0.,0.,1.); o.world = a.xyz; return o; }
    let cell = (vi - 6u) / 6u;
    let sideSign = select(-1.,1.,cell >= 48u);
    let u = (f32(cell/2u % ${d}u) + .5 + c.x*.5) / ${u(d)};
    let h = .5*(f32(cell%2u) + .5 + .5*c.y);
    let s = (u * 2.25 - .34) * b.x;
    let w = smoothstep(0., .32, u) * (1. - smoothstep(.46,1.,u));
    let spread = (.35 + .84*w)*b.w;
    let x = sideSign * (b.y*(.48 + .36*smoothstep(.0,.38,u)) + h*spread);
    let y = -.11 + (.21 + .54*w)*b.w*h + .035*h;
    let A = axes(a.w);
    let p = a.xz + A[0]*x - A[1]*(s - b.x + h*.42);
    o.world = vec3f(p.x, a.y + y, p.y);
    o.sheet = vec3f(u, h, sideSign);
    o.pos = F.viewProj * vec4f(o.world,1.);
    return o;
  }`:``}
  let l = vec2f(c.x * side, select(-(b.x + rc), aft, c.y > 0.0));   // (across, aft)
  let A = axes(a.w); let r = A[0]; let fw = A[1];
  // From overhead, crests can cut flat holes in the lighter boats' prop wash.
  // Raise the back edge of its carrier as the lens lifts. The fragment still
  // projects each ray onto the actual waterline, preserving the wash footprint.
  let wp = vec3f(a.x + r.x * l.x - fw.x * l.y, a.y + ${u(p.lift)}${!f&&p.plane>0?` + (0.042 + 0.075 * (1. - smoothstep(.62, 1., b.w))) * b.w + (.19 + .5 * step(0.,l.y)) * smoothstep(4.9,7.1,F.cam.y-a.y) * smoothstep(.1,.55,b.w) * (1. - smoothstep(.62,.93,b.w))`:``}, a.z + r.y * l.x - fw.y * l.y);
  o.pos = F.viewProj * vec4f(wp, 1.0); o.world = wp; return o;
}
@fragment fn fs(v: TV) -> @location(0) vec4f {
  let a = BR[v.ii * ${m}u]; let b = BR[v.ii * ${m}u + 1u];
  // the eye's ray onto the plane of her waterline (the quad rides lift m over it, over the drawn chop's crests, which hid most of a
  // quad laid at the mean surface: the bow wave read faint and patchy)
  let D = normalize(v.world - F.cam.xyz); if (D.y > -1e-3) { discard; }
  let P = F.cam.xyz + D * ((a.y${f?` + ${u(n.lift)}`:``} - F.cam.y) / D.y);   // the hero: the water's rim against her side (render/boat/hullRim.js)
  let A = axes(a.w); let d = P.xz - a.xz;
  let x = dot(d, A[0]); let z = -dot(d, A[1]);   // across, aft (the bow at z = -half length)
  let hl = b.x; let hb = b.y; let sp = b.z; let k = smoothstep(0.4, ${u(p.full)}, sp);
  // her plan: full beam aft, drawn in to a point at the stem (the moored fleet's bed shade's plan)
  let t = clamp((z / hl + 1.0) * 0.5, 0.0, 1.0); let w = hb * mix(0.12, 1.0, sqrt(smoothstep(0.0, 0.6, t)))${s<1?` * mix(1.0, ${u(s)}, smoothstep(${u(c)}, 1.0, t))`:``};
  let dz = abs(z) - hl; var dist = abs(x) - w; if (dz > 0.0) { dist = length(vec2f(max(abs(x) - w, 0.0), dz)); }
${!f&&p.plane>0?`  // The plan is wider than a ski's raised chines. Feather underneath
  // them so the wake cannot cut a rectangular hole around the transom.
  let overlap = smoothstep(-0.52 * hb, 0.0, max(dist, dz));
  dist = max(0.0, dist);`:`  if (dist < 0.0) { discard; }   // under her (her hull is drawn there)`}
  let fw = max(fwidth(dist), 1e-4); let tt = F.cam.w;
  // the dark line where she meets the water (never under ${p.px} pixels), the flare's shade beside her
${f?`  // her live waterline (render/boat/meniscus.js): the line widens where the lap climbs her, narrows where it falls; her shade is
  // deeper on her side away from a low sun, lighter on the sun's side
  let la = heroLapAmp(F.wind.x); let lw = 0.7 + 0.6 * clamp((heroLap(P.xz, tt, la) / la - ${u(.25)}) * 0.5 + 0.5, 0.0, 1.0);
  let sdh = F.sun.xz; let sl = length(sdh); let away = -sign(x) * dot(A[0], sdh / max(sl, 1e-4)) * smoothstep(0.1, 0.6, sl / max(length(F.sun.xyz), 1e-4));
  let line = (1.0 - smoothstep(0.0, max(0.1 * lw, ${u(p.px)} * fw), dist)) * ${u(f.line)};
  let ao = ${u(f.ao)} * (1.0 + ${u(f.sunSide)} * away) * exp(-dist / ${u(f.aoM)});`:`  // planing (plane > 0): the soft band beside her chines deepens and widens with her speed (her hull runs on a sheet of disturbed
  // water); the line keeps its width (a wider dark line drew her wetted plan's corners as a hard outline)
  let kp = ${u(p.plane)} * k;${p.endM>0?`
  let endK = exp(-max(dz, 0.0) / ${u(p.endM)});`:``}
  let line = (1.0 - smoothstep(0.0, max(${u(p.lineM)}, ${u(p.px)} * fw), dist)) * ${u(p.line)}${p.endM>0?` * endK`:``};
  let ao = ${u(p.ao)} * (1.0 + 0.5 * kp) * exp(-dist / (${u(p.aoM)} * (1.0 + 0.8 * kp)))${p.endM>0?` * endK`:``};`}
  let aD = line + ao * (1.0 - line);
  // foam: at rest a ring that breathes with the ripples, broken (never a solid band); under way the bow wave along her forward sides
  // and out in two arms at the Kelvin angle, the quarter wash churned off her transom
  let n = blN3(vec3f(P.x * 2.6, tt * 0.5, P.z * 2.6));
${f?`  // the hero: no soft rest ring (its 0.4 m blobs read as pale-grey smudges 0.2-0.6 m off her side); the water's own crisp lace is
  // hers (render/boat/hullRim.js heroLace), her rings her motion's
  let ring = 0.0;`:`  let ring = smoothstep(0.0, ${u(p.ringM[0])}, dist) * (1.0 - smoothstep(${u(p.ringM[0])}, ${u(p.ringM[1])}, dist))
    * smoothstep(0.4, 0.8, n) * (0.55 + 0.45 * sin(tt * 1.1 + n * 6.2832)) * ${u(p.ring)} * (1.0 - k);`}
${!f&&p.lace>0?`  // the lace against her side in a breeze (render/boat/hullRim.js heroLace, its band and its pieces scaled by laceM): crisp, thin and broken, none
  // on a glassy lake, giving way to the bow wave as she gathers way
  let lace = heroLace(P.xz / ${u(p.laceM)}, dist / ${u(p.laceM)}, tt, heroLaceGate(F.wind.x), fw / ${u(p.laceM)})
    * ${u(p.lace)} * (1.0 - k);`:`  let lace = 0.0;`}
${!f&&p.wet>0?`  // the wet line at her foot: the sky in the meniscus and the film on her boot top, thin, lit as the foam is (on dark paint and dark
  // water the dark line alone is lost), the dark tuck just outside it
  let wW = max(${u(p.wetM)}, ${u(p.wetPx)} * fw);
  let wet = (1.0 - smoothstep(0.5 * wW, wW, dist)) * (0.45 + 0.55 * smoothstep(0.25, 0.75, n)) * ${u(p.wet)};`:`  let wet = 0.0;`}
  let s = z + hl; let sf = max(s, 0.0);   // m aft of her stem
  // two grains: the wave's long folds, and the crest's broken white (so foam reads as torn lace on the lake, never one pale sheet)
${!f&&p.plane>0?`  // Across the transom, dist and s both vary only lengthwise. Anchor
  // the foam to the lake and widen its transverse grain behind the drive.
  let jetU = x / (1.0 + 0.085 * max(z - hl, 0.0));
  let coarse = vec3f(jetU * 3.3, P.x * 1.35 + P.z * 0.65, P.z * 1.6 - tt * 0.85);
  let fine = vec3f(jetU * 9.2, P.z * 4.2 + P.x * 1.3, P.x * 5.6 + tt * 1.5);
  let grain = 0.6 * blN3(coarse) + 0.5 * blN3(fine);`:`  let n2 = blN3(vec3f(P.x * 1.7, P.z * 1.7, dist * 5.0 + tt * 0.2));
  let n3 = blN3(vec3f(P.x * 5.3, P.z * 5.3, dist * 9.0 + tt * 1.3));
  let grain = 0.6 * n2 + 0.5 * n3;`}
  // the foam ends inside her quad (the look's reach), never on its straight edge: a long arm cut there read as a slab's hard, stepped
  // far side
  let kq = clamp(sp / ${u(p.full)}, 0.0, 1.0);
  let sideQ = hb + ${u(p.reach)} + ${u(p.spread)} * sp * ${u(p.bowS)} * kq; let aftQ = hl + ${u(p.reach)} + (${u(p.washM)} + sp * ${u(p.washS)}) * kq;
  let edge = (1.0 - smoothstep(0.6 * sideQ, 0.95 * sideQ, abs(x))) * (1.0 - smoothstep(0.6 * aftQ, 0.95 * aftQ, z));
  // the bow wave: a white roll hugging her forward sections (a hand ahead of the stem at most, the cushion), and its two arms out at
  // the Kelvin angle, thin crests that thin and fade aft
  let bowAlong = ${u(p.roll)} * exp(-dist / (${u(p.rollM)} + 0.05 * sp)) * exp(min(s, 0.0) / 0.25) * (1.0 - smoothstep(0.2 * hl, 0.4 * hl + 0.3 * sp, sf));
  let arm = exp(-abs(dist - ${u(p.spread)} * sf) / (${u(p.armW)} + 0.03 * sf)) * exp(-sf / (${u(p.armL)} + ${u(p.bowS)} * sp)) * step(0.0, s);${p.waves>0?`
  // a small hull's arms as short wavelets (v1's bow ripple: a slow hull's diverging waves, never one even streak): crests set across
  // the arm in echelon (each one tipped back off the arm's line), apart, and torn by a fine grain of their own
  let crest = pow(max(cos(${u(2*Math.PI*p.waves)} * (sf - 2.0 * (dist - ${u(p.spread)} * sf))), 0.0), 3.0);
  // Break each long, foreshortened crest with ripples anchored to
  // the lake. The bow roll stays attached even in gaps in the ripple.
  let fleck = blN3(vec3f(P.x * 23.0, P.z * 19.0, tt * 1.8));
  let brk = smoothstep(0.31, 0.71, fleck) * (1.0 - smoothstep(0.3, 1.25, sf));
  let armW = arm * crest * brk;`:`
  let armW = arm;`}
${!f&&p.plane>0?`  // planing: the roll tears into a spray sheet streaming aft along her chines (long streaks, fine across them), never one smooth smear;
  // it leaves her side a hand out (the sheet lifts off the chine), so no white rules her wetted plan's edge
  // Break long chine streaks into short torn sheets. Offset each side
  // independently and carry the edge with the same grain as the stern.
  // Boat-relative strands break over lake-relative folds. Instantaneous
  // speed times the clock would jerk the texture with every throttle change.
  let spray = vec3f(s * 2.6 - tt * 2.3, x * 6.8 + grain * 1.7, tt * 1.7 + P.z * 1.4);
  let st = blN3(spray);
  let rollG = mix(smoothstep(0.15, 0.6, grain), smoothstep(0.35, 0.75, st) * smoothstep(0.26, 0.68, grain) * smoothstep(0.0, 0.25, dist), kp * kp);`:`  let rollG = smoothstep(0.15, 0.6, grain);`}
  let bow = max(bowAlong * rollG, armW * ${!f&&p.plane>0?`mix(0.16,0.7,smoothstep(.07,.19,fw)) * smoothstep(0.38, 0.82, grain)`:`0.7 * smoothstep(0.3, 0.8, grain)`}) * ${u(p.bow)} * k * edge${!f&&p.plane>0?` * (0.42 + 0.58 * smoothstep(0.2, 0.73, n))`:``};
  let za = z - hl;   // m aft of her transom
  let washL = ${u(p.washM)} + ${u(p.washS)} * sp;
${!f&&p.plane>0?`  // Fold and entrain the prop wash. The wide eddies travel down the wake,
  // carrying smaller bubbles with them. Resolve the fine scales only up close.
  // An eddy stays in the water when the boat turns. The planet-fixed
  // axes avoid rotating large lake coordinates by a changing heading.
  let jet = vec2f(0.8 * P.x - 0.6 * P.z, 0.6 * P.x + 0.8 * P.z);
  let foamPx = max(fwidth(jet.x), fwidth(jet.y));
  var grainWash = smoothstep(.40, .83, grain);
  if (b.w > 0. && foamPx < .068 && za > -hb && abs(x) < hb * 1.3 + .12 * za) {
    let twist = blN3(vec3f(jet * vec2f(3.2,1.7), tt*.62)) - .5;
    let curl = jet + vec2f(.21*twist, grain*.20);
    let eddy = blN3(vec3f(curl*vec2f(11.,6.), tt*.84));
    let ripple = blN3(vec3f(curl*vec2f(26.,17.) + 2.8*eddy, tt*1.6));
    let bubble = mix(.5, blN3(vec3f(curl*vec2f(58.,47.) + 2.1*ripple, tt*2.2)), 1.-smoothstep(.008,.035,foamPx));
    let web = smoothstep(.30,.68,.32*eddy + .41*ripple + .27*bubble + .24*twist);
    let stream = .27 * exp(-abs(jetU + .23*twist)*1.85) * exp(-max(0.,za)*.32);
    let density = clamp(.53*grain + .24*eddy + .23*ripple + stream,0.,1.);
    let propFoam = (.11+.96*web)*smoothstep(.38,.80,density) * (1.-smoothstep(.009,.075,foamPx));
    grainWash = mix(grainWash, propFoam, b.w*(1.-smoothstep(.015,.068,foamPx)));
  }`:``}
${p.displacement?`  // The sloop sheds two ragged seams off its quarters. Across the flat
  // transom both dist and z are constant. Use the lake coordinates instead
  // so a patch stays behind as the stern moves on.
  let age = max(za, 0.0) / washL;
  let fold = blN3(vec3f(P.xz * 1.45, tt * .43));
  let fine = blN3(vec3f(P.xz * 5.7 + vec2f(fold, -fold) * 1.5, tt * 1.1));
  let width = (.22 + age * .52) * hb;
  let seam = abs(abs(x + (fold - .5) * .55) - (.53 + age * .57) * hb);
  let crest = 1.0 - smoothstep(.0, width, seam);
  let bubbles = smoothstep(.31, .83, .39 * fold + .42 * fine + .19 * n);
  let wash = smoothstep(.0, .37, za + .22 * (fold - .5))
    * (1.0 - smoothstep(.04, .98, age)) * (1.0 - smoothstep(.58 * hb, hb * 1.32 + .11 * za, abs(x)))
    * (.18 + .82 * crest) * (.13 + .87 * bubbles) * ${u(p.wash)} * k * edge;`:`  let wash = ${!f&&p.plane>0?`smoothstep(-0.2 * hb, 0.34 * hb, za + (grain - 0.5) * 0.32)`:`step(0.0, za)`}
    * (1.0 - smoothstep(0.2 * washL, washL, za)) * (1.0 - smoothstep(0.55 * hb, hb * 1.3 + 0.12 * za, abs(x)))
    * ${!f&&p.plane>0?`grainWash * mix(0.86, 0.24, smoothstep(0.08, 0.75, za / washL))`:`smoothstep(0.3, 0.75, grain)`} * ${u(p.wash)} * k * edge;`}
  // sub-pixel foam fades to its mean, not to sparkle
${p.view?`  // a small craft's foam fades in with the eye's height over it (v1's bow ripple: seen low across the water a flat V reads as bars)
  let el = degrees(atan2(F.cam.y - a.y, max(length(F.cam.xz - P.xz), 1e-3)));
  let vf = smoothstep(${u(p.view[0])}, ${u(p.view[1])}, el);`:`  let vf = 1.0;`}
${p.wheel?`  // The paddle bites behind the transom. Advection keeps each pulse
  // in the water as the wheel walks forward. Smaller wheel on the north boat.
  let scale = select(.58,1.,hl>14.);
  let trail = za/scale - 3.8;
  let flow = trail - tt*sp/scale;
  let fold = blN3(vec3f(x*.96,flow*.57,tt*.46));
  let fleck = blN3(vec3f(x*6.7,flow*4.8,tt*.85));
  let width = 3.43 + .13*max(trail,0.) + .86*(fold-.5);
  let paddle = smoothstep(-2.4,-.42,trail)*(1.-smoothstep(1.,washL*.73,trail))*
    (1.-smoothstep(width*.71,width,abs(x)/scale))*k;
  let rib = .09*cos(6.4*flow+5.*fold);
  let churn = paddle*smoothstep(.22,.72,.55*fold+.45*fleck+rib)*.95;`:`  let churn = 0.;`}

  ${!f&&p.plane>0?`let strand = blN3(vec3f(P.xz*vec2f(8.2,12.1),tt*.71+2.2*grain));
  let streaks = smoothstep(.30,.68,.53*strand+.47*grain);
  let scatter = mix(.14+.83*streaks,.54,smoothstep(.024,.092,fw));
  // When individual filaments become subpixel, carry the integrated wake.
  let fineWake = bow * (.34+.48*scatter) + wash * (.13+.66*scatter);
  let wakeMean = mix(fineWake, bow + wash, smoothstep(.065,.18,fw));
  let foam = clamp(churn + ring + lace + wet + wakeMean * vf, 0.0, 0.85)`:`let foam = clamp(churn + ring + lace + wet + (bow + wash) * vf, 0.0, 0.85)`} * mix(1.0, 0.45, smoothstep(0.05, 0.4, fw));
  // foam is a bubbly volume, not a flat sheet: it scatters a low sun from the wave's own standing faces too, so its sun term keeps a
  // floor (sunFoor) over the flat surface's cosine while the sun is up; at dusk the arms still read white on the darkening lake
  let up = vec3f(0.0, 1.0, 0.0); let sd = normalize(F.sun.xyz);
  let col = (sunPerp() * (${u(p.sunFloor)} + (1.0 - ${u(p.sunFloor)}) * max(sd.y, 0.0)) * smoothstep(-0.02, 0.05, sd.y) * 0.85 + ambientAt(up)) / PI * 0.8;
${f?`  // her rings (render/heroContact.js RINGS): each event a front leaving her side, dark on its crest and a faint sky light just
  // outside it (a ripple's two faces), broken by the noise, fading as it spreads; on calm water her only motion cue past the line
  let e0 = BR[v.ii * ${m}u + 2u]; let e1 = BR[v.ii * ${m}u + 3u];
  let ev = array<vec2f, 4>(e0.xy, e0.zw, e1.xy, e1.zw);
  var rD = 0.0; var rL = 0.0;
  for (var i = 0u; i < 4u; i++) {
    let ag = ev[i].x; let st = ev[i].y;
    if (st <= 0.0 || ag >= ${u(f.rings.life)}) { continue; }
    let fr = ${u(f.rings.speed)} * ag; let wr = ${u(f.rings.width[0])} + ${u(f.rings.width[1])} * ag;
    let fd = st * (1.0 - smoothstep(${u(.4*f.rings.life)}, ${u(f.rings.life)}, ag)) * smoothstep(0.0, 0.3, ag) * exp(-fr / ${u(f.rings.fallM)});
    let q0 = (dist - fr) / wr; let q1 = (dist - fr - 1.6 * wr) / wr;
    rD += fd * exp(-q0 * q0); rL += fd * exp(-q1 * q1);
  }
  let rb = 0.55 + 0.45 * smoothstep(0.25, 0.75, n);
  let ringD = clamp(rD * rb * ${u(f.rings.dark)}, 0.0, 0.5); let ringL = clamp(rL * rb * ${u(f.rings.light)}, 0.0, 0.3);
  let aR = aD + ringD * (1.0 - aD);
  return vec4f(col * foam + ambientAt(up) / PI * ringL * (1.0 - foam), foam + aR * (1.0 - foam));
}`:`${p.plane>0?`  if (abs(v.sheet.z) > .5) {
    // Broken white water near the hull thins and stretches downwind.
    let uv = v.sheet.xy;
    let g = vec3f(dot(v.world.xz,A[1]),uv.y,v.sheet.z*19.+tt);
    let fold = blN3(g*vec3f(2.7,5.,2.1));
    let froth = blN3(g*vec3f(17.,23.,5.5)+fold*1.8);
    let mist = blN3(g*vec3f(36.,60.,11.));
    let a0 = smoothstep(.0,.22,uv.x)*(1.-smoothstep(.42,.99,uv.x));
    let lip = .19 + .46*fold + .28*froth + .11*mist;
    let a1 = smoothstep(.0,.20,uv.y)*(1.-smoothstep(lip-.23,lip+.12,uv.y));
    let alpha = a0*a1*b.w*smoothstep(.10,.69,.43*fold+.41*froth+.29*mist);
    return vec4f(col * (1.03 + .36*mist) * alpha, alpha);
  }`:``}
  return vec4f(col * foam, foam + aD * (1.0 - foam))${p.plane>0?` * overlap`:``};
}`}`;function p({device:e,reg:t,frameBGL:n,frameStruct:r,sky:i,hdrTarget:a,msaa:s=1,depthFormat:c=`depth32float`,name:u,max:d=24,stern:p=1,look:m=o,hero:h=null}){let g=GPUShaderStage.VERTEX,_=GPUShaderStage.FRAGMENT,v=l(h),y=new Float32Array(v*4*d),b=e.createBuffer({label:`${u}-contact`,size:y.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),x=e.createBindGroupLayout({label:`${u}-contact`,entries:[{binding:0,visibility:g|_,buffer:{type:`read-only-storage`}}]}),S=e.createBindGroup({layout:x,entries:[{binding:0,resource:{buffer:b}}]}),C=t.shader(`${u}-contact`,f(r,p,h,m)),w=`${u}-contact`;t.add(w,{layout:e.createPipelineLayout({bindGroupLayouts:[n,i.skyBGL,x]}),vertex:{module:C,entryPoint:`vs`},fragment:{module:C,entryPoint:`fs`,targets:[{format:a.format,blend:{color:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`},alpha:{srcFactor:`zero`,dstFactor:`one`,operation:`add`}}}]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:c,depthWriteEnabled:!1,depthCompare:`greater`},multisample:{count:s}});let T={shown:0,calls:0},E=0,D=!1;return{stats:T,max:d,set(e,t){if(e>=d)return;let n=e*v*4;if(y[n]=t.x,y[n+1]=t.y,y[n+2]=t.z,y[n+3]=t.heading,y[n+4]=t.halfL,y[n+5]=t.halfB,y[n+6]=Math.max(0,t.v??0),y[n+7]=t.spray??0,e===0&&(D=!1),y[n+7]>0&&(D=!0),v>2)for(let e=0;e<8;e++)y[n+8+e]=t.rings?.[e]??0},commit(t){E=Math.min(t,d),E&&e.queue.writeBuffer(b,0,y,0,E*v*4),T.shown=E},draw(e,n){if(T.calls=0,!E)return;e.setPipeline(t.get(w)),e.setBindGroup(1,i.skyBG),e.setBindGroup(2,S);let r=D?582:6;e.draw(r,E,0,0),n.calls++,n.triangles+=r/3*E,T.calls=1}}}export{p as n,s as t};