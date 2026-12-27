import{A as e,B as t,C as n,D as r,E as i,Ft as a,H as o,K as s,M as c,N as l,O as u,P as d,U as f,V as p,b as m,g as h,h as g,j as ee,m as _,ot as te,y as v}from"./kayaks-IH-9bx_A.js";import{n as y,o as b,t as x}from"./sky-gQhDnwh9.js";import{S,h as C,n as ne,p as w,s as re,t as ie}from"./smallCraft-BnpjFRRL.js";var T=C.cruiser,E=w.y+.08,D=Object.freeze({x:.6,z:-w.z,foot:E,top:E+2.4,yard:E+2,deck:Object.freeze({x:-.6,y:E+.12}),bow:Object.freeze([0,S(T,.02).ys+.04,T.L/2-.15])}),O=Object.freeze({offM:3,aftM:.7});function k(e){return e>T.L/2||e<-T.L/2-O.aftM?0:S(T,Math.min(1,(T.L/2-e)/T.L)).hb}var A=(e,t,n,r)=>{let i=Math.sin(t),a=Math.cos(t),o=n-e[0],s=r-e[1];return[o*a+s*i,o*i-s*a]},j=(e,t,n,r)=>{let i=Math.sin(t),a=Math.cos(t);return[e[0]+n*a+r*i,e[1]+n*i-r*a]};function M(e,t,n=0,r=O.offM){let i=Math.hypot(t[0]-e[0],t[1]-e[1]);if(!(i>0))return[e[0],e[1]];let[a,o]=A([0,0],n,(t[0]-e[0])/i,(t[1]-e[1])/i),s=Math.min(i,T.L/2+O.aftM+r+1),c=0;for(;c<s;c+=.05){let e=a*c,t=o*c;if([t-r,t,t+r].every(t=>Math.abs(e)>=k(t)+r)||t>T.L/2+r||t<-T.L/2-O.aftM-r)break}return j(e,n,a*c,o*c)}var N=48,ae=24,oe=16,P=Object.freeze([`sloop`,`committee`,`pin`,`markW`,`markI`,`far`,`finishFlag`]),se=`#1d3557`,F=e=>{let t=parseInt(String(e).replace(`#`,``),16);return(4278190080|(t&255)<<16|t&65280|t>>16&255)>>>0},ce=Object.freeze({markW:`raceCyl`,markI:`raceTetra`,pin:`danBuoy`}),le=Object.freeze({markW:F(`#f2c21b`),markI:F(`#f2601a`),pin:F(`#f05a14`)}),I=globalThis.GPUBufferUsage??{COPY_DST:8,UNIFORM:64,STORAGE:128,VERTEX:32},L=globalThis.GPUShaderStage??{VERTEX:1,FRAGMENT:2,COMPUTE:4},R=8;function ue(){let e={};for(let t of P){let n=[],r=(e,t,r,i,a=0,o=!1)=>{let s=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],c=[r[0]-e[0],r[1]-e[1],r[2]-e[2]],l=[s[1]*c[2]-s[2]*c[1],s[2]*c[0]-s[0]*c[2],s[0]*c[1]-s[1]*c[0]],u=Math.hypot(...l)||1;l=l.map(e=>e/u);for(let o of[e,t,r])n.push(o[0],o[1],o[2],l[0],l[1],l[2],i,a);if(o)for(let o of[e,r,t])n.push(o[0],o[1],o[2],-l[0],-l[1],-l[2],i,a)},i=(e,t,n,i,a,o=0)=>{r(e,t,n,a,o),r(e,n,i,a,o)},a=(e,t,n,r,a,o,s,c=0)=>{let l=e-r/2,u=e+r/2,d=t-a/2,f=t+a/2,p=n-o/2,m=n+o/2;i([l,f,p],[l,f,m],[u,f,m],[u,f,p],s,c),i([l,d,p],[u,d,p],[u,d,m],[l,d,m],s,c),i([u,d,p],[u,f,p],[u,f,m],[u,d,m],s,c),i([l,d,p],[l,d,m],[l,f,m],[l,f,p],s,c),i([l,d,m],[u,d,m],[u,f,m],[l,f,m],s,c),i([l,d,p],[l,f,p],[u,f,p],[u,d,p],s,c)},o=(e,t,n,r)=>{let a=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],o=Math.hypot(...a)||1,s=a.map(e=>e/o),c=Math.abs(s[1])<.9?[0,1,0]:[1,0,0],l=[s[1]*c[2]-s[2]*c[1],s[2]*c[0]-s[0]*c[2],s[0]*c[1]-s[1]*c[0]],u=Math.hypot(...l),d=l.map(e=>e/u*n),f=[s[1]*d[2]-s[2]*d[1],s[2]*d[0]-s[0]*d[2],s[0]*d[1]-s[1]*d[0]],p=[[1,0],[0,1],[-1,0],[0,-1]].map(([e,t])=>[e*d[0]+t*f[0],e*d[1]+t*f[1],e*d[2]+t*f[2]]),m=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]];for(let n=0;n<4;n++){let a=p[n],o=p[(n+1)%4];i(m(e,a),m(t,a),m(t,o),m(e,o),r)}},s=(e,t,r,i,a,o=null)=>{let s=r.map((e,t)=>{let n=r[Math.max(0,t-1)],i=r[Math.min(r.length-1,t+1)],a=i[0]-n[0],o=i[1]-n[1],s=Math.hypot(a,o)||1;return[o/s,-a/s]});for(let c=0;c<i;c++){let l=c/i*2*Math.PI,u=(c+1)/i*2*Math.PI;for(let i=0;i+1<r.length;i++){let c=(n,i)=>[e+Math.cos(n)*r[i][0],r[i][1],t+Math.sin(n)*r[i][0]],d=(e,t)=>[Math.cos(e)*s[t][0],s[t][1],Math.sin(e)*s[t][0]],f=o&&(r[i][1]+r[i+1][1])/2>o[0]&&(r[i][1]+r[i+1][1])/2<o[1]?o[2]:a,p=[[l,i],[l,i+1],[u,i+1],[u,i]];for(let[e,t,r]of[[0,1,2],[0,2,3]])for(let i of[e,t,r]){let e=c(p[i][0],p[i][1]),t=d(p[i][0],p[i][1]);n.push(e[0],e[1],e[2],t[0],t[1],t[2],f,0)}}}},c=(e,t,n,i,a,o)=>r([e,t,n],[e,t-a,n],[e,t-a/2,n-i],o,3,!0);if(t===`sloop`)e[t]=z.verts;else{if(t===`committee`){let e=D;a(e.x,e.foot+.01,e.z,.12,.02,.12,4),s(e.x,e.z,[[.03,e.foot],[.022,e.top],[0,e.top+.02]],8,4),a(e.x,e.yard,e.z,1.5,.035,.035,4),c(e.x+.68,e.yard-.03,e.z,.9,.6,3),c(e.x-.68,e.yard-.03,e.z,.9,.6,6),c(e.x,e.top-.04,e.z,.8,.5,3),o(e.bow,[0,-.6,e.bow[2]+4.2],.012,2)}else if(t===`far`){let e=.9,t=-.3,n=1.3;i([n,e,-4.3],[0,e,4.3],[0,t,4],[n*.6,t,-4],0),i([-1.3,e,-4.3],[-.78,t,-4],[0,t,4],[0,e,4.3],0),i([n,e,-4.3],[n*.6,t,-4],[-.78,t,-4],[-1.3,e,-4.3],0),r([n,e,-4.3],[-1.3,e,-4.3],[0,e,4.3],4),r([0,1.6,.85],[0,11.7,.85],[0,1.6,-2.3],1,1,!0),r([0,1.15,4.1],[0,10.4,.95],[0,1.25,1.2],1,2,!0)}else if(t===`pin`){let e=[];for(let t=0;t<=10;t++){let n=-Math.PI/2+t/10*Math.PI;e.push([Math.max(0,Math.cos(n)*.62),.25+Math.sin(n)*.55])}e[0][0]=0,e[10][0]=0,s(0,0,e,24,3,[.05,.3,5]),s(0,0,[[.07,.75],[.06,3.8],[0,3.85]],8,2),c(0,3.8,0,1.1,.75,3)}else if(t===`finishFlag`){let e=D,t=e.top+1.65,n=.3,i=1.8;s(e.x,e.z,[[.02,e.top],[.016,e.top+1.7],[0,e.top+1.72]],6,4);for(let a=0;a<4;a++){let o=t-a*n,s=o-n,c=a%2?8:7;r([e.x,o,e.z],[e.x,s,e.z],[e.x,s,e.z-i],c,3,!0),r([e.x,o,e.z],[e.x,s,e.z-i],[e.x,o,e.z-i],c,3,!0)}}else if(t===`markW`){let e=.72,t=.22,n=[[0,-.45],[e*.9,-.42],[e,-.3],[e,1.73]];for(let e=1;e<=6;e++){let r=e/6*Math.PI/2;n.push([.5+Math.cos(r)*t,1.73+Math.sin(r)*t])}n.push([0,1.95]),s(0,0,n.flatMap((t,n)=>n===3?[[e,1.05],[e,1.15],[e,1.4],[e,1.5],t]:[t]),32,3,[1.15,1.4,7])}else if(t===`markI`){let e=[[0,-.4],[.95,-.35],[1,-.1],[.98,.1]];for(let t=1;t<=8;t++){let n=t/8;e.push([.98*(1-n)+.08*n,.1+2*n])}e.push([.04,2.23],[0,2.25]),s(0,0,e,32,9)}e[t]=new Float32Array(n)}}return e}var z=e(),B=Object.freeze({gelcoat:[.48,.47,.44],deck:[.42,.42,.4],cockpit:[.14,.12,.1],glass:[.1,.11,.12],clothAcross:.95}),V=o(s(.78)),H=f.canvas.c.map((e,t)=>.5*e+.5*B.deck[t]),de=Object.freeze([.22,.24,.21,.07,.02,.1]),fe=e=>`diagnostic(off, derivative_uniformity);
${e}
@group(0) @binding(0) var<uniform> F: Frame;
${y}
${b}
${x}
// per instance: (x, y, z, yaw), (heel, boom, pitch, dither), (rgba8 bits, sail block, flags, tint), the main's print (render/sailArt.js
// packArt; 0: none). dither: render/lodCut.js lodDither (0 whole). flags: 1 a sailboat (the boats' light and air), 2 bare poles (at
// anchor). tint: render/boat.js packTint (0: the white gelcoat)
@group(2) @binding(0) var<storage, read> I: array<vec4f>;
// the mainsail's graphics on the middle and far boats (2026-11-18): the near boats' print, the same atlas and composer, read at its small mips
@group(2) @binding(1) var tArt: texture_2d<f32>;
@group(2) @binding(2) var sArt: sampler;
// the middle boats' sails (render/boat/midSloop.js fillMidSails): MID_NODE_N nodes a block, two vec4 a node
@group(2) @binding(3) var<storage, read> SN: array<vec4f>;
${m}
fn sunPerp() -> vec3f { let rC = Rg + F.sky.z; let s = normalize(F.sun.xyz); return F.sky.x * transAt(rC, s.y) * step(0.0, raySphere(vec3f(0.0, rC, 0.0), s, Rg) * -1.0) * F.storm.y; }
${a}
${_}
const CLOTHS = array<vec3f, 6>(${v.map(e=>`vec3f(${e.join(`, `)})`).join(`, `)});
const CLOTH_T = array<f32, 6>(${de.join(`, `)});
const CALB = ${g.albedo}; const CTAU = ${g.transmit};
const CLOTH_AMB_K = ${h.k}; const CLOTH_AMB_D = ${h.d}; const CLOTH_AMB_BW = ${h.back.w}; const CLOTH_AMB_BP = ${h.back.p}; const CLOTH_AMB_BS = ${h.back.sunY};
const MID_STEP = vec3f(${z.step.join(`, `)}); const MID_PIN = vec3f(${z.pin.join(`, `)});
const MID_NODES = ${r}u; const MID_MAIN = ${i.main}u;
const GELCOAT = vec3f(${B.gelcoat.join(`, `)}); const BOOT = vec3f(${t.boot.join(`, `)}); const BOTTOM = vec3f(${t.bottom.join(`, `)});
const DECK = vec3f(${B.deck.join(`, `)}); const CARBON = vec3f(${p.c.join(`, `)}); const CANVAS = vec3f(${H.map(e=>e.toFixed(4)).join(`, `)});
const COCKPIT = vec3f(${B.cockpit.join(`, `)}); const GLASS = vec3f(${B.glass.join(`, `)}); const UVSTRIP = vec3f(${V.map(e=>e.toFixed(5)).join(`, `)});
struct PV { @builtin(position) pos: vec4f, @location(0) n: vec3f, @location(1) @interpolate(flat) col: vec3f, @location(2) @interpolate(flat) cloth: f32, @location(3) wp: vec3f, @location(4) yl: f32, @location(5) @interpolate(flat) hull: f32, @location(6) sm: vec2f, @location(7) @interpolate(flat) art: vec4f, @location(8) @interpolate(flat) pn: vec3f, @location(9) @interpolate(flat) boat: vec4f, @location(10) uvs: vec2f }
fn unpackCol(u: u32) -> vec3f { return vec3f(f32(u & 255u), f32((u >> 8u) & 255u), f32((u >> 16u) & 255u)) / 255.0; }
fn tintOf(pw: f32) -> vec3f { let u = u32(pw - 1.0 + 0.5); let c = vec3f(f32((u >> 16u) & 255u), f32((u >> 8u) & 255u), f32(u & 255u)) / 255.0; return pow(c, vec3f(2.2)); }
fn spin(p: vec3f, a: f32, pivotZ: f32) -> vec3f { let q = vec3f(p.x, p.y, p.z - pivotZ); let c = cos(a); let s = sin(a); return vec3f(q.x * c + q.z * s, q.y, -q.x * s + q.z * c + pivotZ); }
// render/boat.js's pose of a HULL-frame point (z aft): T(x, heave, z) · Ry(−heading) · Rx(pitch) · Rz(−heel)
fn hullPose(p: vec3f, heel: f32, pitch: f32, heading: f32) -> vec3f {
  let ch = cos(heel); let sh = sin(heel); let cp = cos(pitch); let sp = sin(pitch); let cy = cos(heading); let sy = sin(heading);
  let q = vec3f(p.x * ch + p.y * sh, -p.x * sh + p.y * ch, p.z);
  let r = vec3f(q.x, q.y * cp - q.z * sp, q.y * sp + q.z * cp);
  return vec3f(r.x * cy - r.z * sy, r.y, r.x * sy + r.z * cy);
}
@vertex fn vs(@location(0) p0: vec3f, @location(1) n0: vec3f, @location(2) slot: f32, @location(3) part: f32, @builtin(instance_index) ii: u32) -> PV {
  var o: PV;
  let a = I[4u * ii]; let b = I[4u * ii + 1u]; let c = I[4u * ii + 2u];
  let flags = u32(c.z + 0.5); let bare = (flags & 2u) != 0u;
  o.boat = vec4f(f32(flags & 1u), b.w, c.w, 0.0);
  o.uvs = vec2f(0.5);
  var col = unpackCol(bitcast<u32>(c.x));
  o.art = vec4f(0.0); o.sm = vec2f(0.0); o.pn = vec3f(-1.0, 0.0, 0.0);
  if (part > ${u.fixed-.5}) {
    // the middle boat (render/boat/midSloop.js): HULL-frame parts posed as the near boat; the boom about the gooseneck, the sails from
    // her block (the near boat's surfaces at her trim)
    var ph = p0; var nh = n0; var isMain = false;
    if (part < ${u.boom-.5}) { }
    else if (part < ${u.node-.5}) {
      let cb = cos(b.y); let sb = sin(b.y);   // render/boat.js rotY(boom): x' = c x + s z, z' = −s x + c z
      ph = vec3f(cb * p0.x + sb * p0.z, p0.y, -sb * p0.x + cb * p0.z) + MID_PIN + MID_STEP; nh = vec3f(cb * n0.x + sb * n0.z, n0.y, -sb * n0.x + cb * n0.z);
    } else {
      let k = u32(p0.x + 0.5); let at = (u32(c.y + 0.5) * MID_NODES + k) * 2u;
      let q = SN[at]; let r = SN[at + 1u];
      ph = q.xyz + MID_STEP; nh = r.xyz; o.sm = vec2f(q.w, r.w); o.uvs = p0.yz;
      isMain = k < MID_MAIN; o.boat.w = select(10.0, 1.0, isMain);   // 1 the main, 10 the jib (its UV strip)
      o.pn = hullPose(r.xyz, b.x, b.z, a.w);   // the cloth's port normal (the grid's winding), for the print's side
    }
    o.yl = ph.y;
    let w = hullPose(ph, b.x, b.z, a.w) + a.xyz;
    o.n = hullPose(nh, b.x, b.z, a.w);
    o.wp = w; o.pos = F.viewProj * vec4f(w, 1.0);
    if (bare && part > ${u.node-.5}) { o.pos = vec4f(0.0, 0.0, 2.0, 1.0); }   // at anchor: no sails (a degenerate triangle)
    o.hull = select(0.0, 1.0, slot < 0.5);
    o.cloth = select(0.0, 1.0, slot > 0.5 && slot < 1.5);
    if (part > ${u.node-.5}) { o.art = select(vec4f(I[4u * ii + 3u].x, 0.0, 0.0, 0.0), I[4u * ii + 3u], isMain); }   // the jib takes her cloth, the main her print
    if (slot > 0.5 && slot < 1.5) { col = CLOTHS[0]; } else if (slot > 1.5 && slot < 2.5) { col = CARBON; } else if (slot > 3.5 && slot < 4.5) { col = DECK; }
    else if (slot > 5.5 && slot < 6.5) { col = CANVAS; } else if (slot > 6.5 && slot < 7.5) { col = GLASS; } else if (slot > 7.5) { col = COCKPIT; }
    if (part < ${u.node-.5}) { o.boat.w = slot; }   // the solid's slot (its gloss)
    o.col = col;
    return o;
  }
  var pn = vec3f(-1.0, 0.0, 0.0);   // the main's port normal (the side seen picks the face's print; both coincident faces agree)
  var p = p0; var n = n0;
  if (part > 0.5 && part < 1.5) { p = spin(p, b.y, 0.85); n = spin(n, b.y, 0.0); pn = spin(pn, b.y, 0.0); }
  else if (part > 1.5 && part < 2.5) { p = spin(p, b.y * 0.8, 4.1); n = spin(n, b.y * 0.8, 0.0); }
  // the heel: a roll about the bow-stern axis (+: the starboard side goes down)
  let ch = cos(b.x); let sh = sin(b.x);
  p = vec3f(p.x * ch + p.y * sh, -p.x * sh + p.y * ch, p.z); n = vec3f(n.x * ch + n.y * sh, -n.x * sh + n.y * ch, n.z); pn = vec3f(pn.x * ch + pn.y * sh, -pn.x * sh + pn.y * ch, pn.z);
  // the pitch after the heel (render/boat.js: Ry(-heading) Rx(pitch) Rz(-heel)): + the bow (local +z) up
  let cp = cos(b.z); let sp = sin(b.z);
  p = vec3f(p.x, p.y * cp + p.z * sp, -p.y * sp + p.z * cp); n = vec3f(n.x, n.y * cp + n.z * sp, -n.y * sp + n.z * cp); pn = vec3f(pn.x, pn.y * cp + pn.z * sp, -pn.y * sp + pn.z * cp);
  // the heading: local +z to (sin h, −cos h), local +x to (cos h, sin h)
  let cy = cos(a.w); let sy = sin(a.w);
  let w = vec3f(p.x * cy + p.z * sy, p.y, p.x * sy - p.z * cy) + a.xyz;
  o.n = vec3f(n.x * cy + n.z * sy, n.y, n.x * sy - n.z * cy);
  o.pn = vec3f(pn.x * cy + pn.z * sy, pn.y, pn.x * sy - pn.z * cy);
  // the main's own metres (the near boats' frame: along the chord from the luff, up the luff), its 10.1 m luff on the near sail's 9.45 m
  let isMain = part > 0.5 && part < 1.5 && slot > 0.5 && slot < 1.5;
  o.sm = vec2f(0.85 - p0.z, (p0.y - 1.6) * ${(9.4488/10.1).toFixed(5)});
  o.art = select(vec4f(0.0), I[4u * ii + 3u], isMain);
  o.pos = F.viewProj * vec4f(w, 1.0);
  if (bare && part > 0.5 && part < 2.5) { o.pos = vec4f(0.0, 0.0, 2.0, 1.0); }   // at anchor: no sails
  o.wp = w; o.yl = p0.y; o.hull = select(0.0, 1.0, slot < 0.5);
  if (slot > 0.5 && slot < 1.5) { col = vec3f(0.86, 0.85, 0.80); }        // sail cloth
  else if (slot > 1.5 && slot < 2.5) { col = vec3f(0.18, 0.18, 0.20); }   // spars
  else if (slot > 2.5 && slot < 3.5) { col = vec3f(0.95, 0.30, 0.03); }   // v1's orange (the marks, the pin, the flag)
  else if (slot > 3.5 && slot < 4.5) { col = vec3f(0.72, 0.70, 0.66); }   // the far boat's deck, the signal mast's stainless
  else if (slot > 4.5 && slot < 5.5) { col = vec3f(0.035, 0.045, 0.06); }  // the pin's dark collar
  else if (slot > 5.5 && slot < 6.5) { col = vec3f(0.06, 0.22, 0.62); }    // R4: the blue flag
  else if (slot > 6.5 && slot < 7.5) { col = vec3f(0.93, 0.88, 0.74); }    // the finish flag's cream
  else if (slot > 7.5 && slot < 8.5) { col = vec3f(0.035, 0.055, 0.16); }  // the finish flag's navy
  else if (slot > 8.5) { col = vec3f(0.98, 0.72, 0.04); }                   // 2026-11-18: the yellow inflatable mark
  if (o.boat.x > 0.5) { if (slot > 0.5 && slot < 1.5) { col = CLOTHS[0]; } else if (slot > 3.5 && slot < 4.5) { col = DECK; } }   // the far boat: the middle boat's cloth and deck
  o.col = col;
  o.cloth = select(0.0, 1.0, (slot > 0.5 && slot < 1.5) || part > 2.5);   // the sails and the flags (part 3)
  return o;
}
// the level of detail's crossfade (render/lodCut.js), the near boat's screen door complemented (render/boat.js rivalCut)
${te}@fragment fn fs(v: PV) -> @location(0) vec4f {
  if (lodCut(v.pos.xy, v.boat.y)) { discard; }
  // the side seen (2026-11-18): the normal turned toward the eye (front_facing's winding read the decks, the sails' backs and the
  // buoys' tops from above as their undersides: black)
  var n = normalize(v.n); if (dot(n, F.cam.xyz - v.wp) < 0.0) { n = -n; }
  var col = v.col;
  // the mainsail's graphics: the cloth, the near face's print (one face: at this size the show-through is under a pixel)
  let gr = vec4f(dpdx(v.sm.x), dpdy(v.sm.x), dpdx(v.sm.y), dpdy(v.sm.y));
  var tau = CTAU;
  if (v.art.x > 0.5) {
    let code = u32(v.art.x + 0.5) - 1u;
    col = CLOTHS[min(code % 16u, 5u)]; tau = CLOTH_T[min(code % 16u, 5u)];
    if (v.art.w > 0.0) {
      var ink = artInk(v.sm.x, v.sm.y, dot(v.pn, F.cam.xyz - v.wp) < 0.0, v.art.w, gr);
      ink.y *= f32(code / 16u) * 0.01;
      col = mix(col, artInkC(vec3f(v.art.z, 0.0, 0.0)), ink.y);
      col = mix(col, artInkC(vec3f(v.art.y, 0.0, 0.0)), ink.x);
    }
  }
  if (v.boat.x > 0.5) { return vec4f(boatCol(v, n, col, tau), 1.0); }
  // a hull's colour on its topsides only (the near boats' tint band, render/boat.js topsides): the colour stays with the boat
  if (v.hull > 0.5) { col = mix(vec3f(0.80, 0.77, 0.70), v.col, smoothstep(0.112, 0.124, v.yl)); }
  let d = dot(n, normalize(F.sun.xyz));
  // R4: the cloth lets the sun through from behind (v1's sails: the panel is bright, not black, on its shade side) and takes the sky on
  // both faces
  // 2026-11-18: the solids' shade side keeps a soft wrap of the sun and more of the sky (with the normal turned to the eye, a backlit
  // hull or a buoy's far half read black under plain Lambert)
  let sun = mix((max(d + 0.35, 0.0)) / 1.35, max(d, 0.0) + 0.9 * max(-d, 0.0), v.cloth);
  let sky = mix(0.72 + 0.28 * n.y, 1.1, v.cloth);
  let light = LIGHT.sky.rgb * sky + LIGHT.sun.rgb * sun;
  return vec4f(col * light / PI, 1.0);
}
// a sailboat's light (the middle and the far boats; 2026-11-28): the near boat's terms at the size it is seen (render/boat.js clothCol
// and the solids: the sun, the sky by the normal, the cloth's v1 lift and the sun through it, a gloss), then the air (aerialParts), so
// the two models read the same when the dither hands one to the other
fn boatCol(v: PV, n: vec3f, alb0: vec3f, tau: f32) -> vec3f {
  let V = normalize(F.cam.xyz - v.wp);
  let s = normalize(F.sun.xyz);
  let nl = max(dot(n, s), 0.0);
  let eSun = sunPerp(); let day = boatDay(); let amb = ambientAt(n);
  let F0 = vec3f(0.04);
  let fres = F0 + (1.0 - F0) * pow(1.0 - max(dot(n, V), 0.0), 5.0);
  var R = reflect(-V, n); R = normalize(vec3f(R.x, max(R.y, 0.02), R.z));
  var col = vec3f(0.0);
  if (v.cloth > 0.5) {
    var a0 = alb0; var tu = tau;
    // the furling jib's UV strip on its leech and foot (render/boat.js clothCol: canvas on Dacron, graphite on a laminate), a pixel soft
    if (v.boat.w > 5.0) {
      let sx = v.sm.x; let h = v.sm.y; let chord = sx / max(v.uvs.x, 1e-3);
      let strip = max(1.0 - smoothstep(0.16, 0.16 + max(fwidth(chord - sx), 1e-4), chord - sx), 1.0 - smoothstep(0.12, 0.12 + max(fwidth(h), 1e-4), h));
      a0 = mix(a0, select(UVSTRIP, vec3f(0.035), tau < 0.15), strip);
      tu = tau * (1.0 - strip);
    }
    let back = max(dot(-n, s), 0.0);
    let eSky = clothAmb(mix(amb, LIGHT.sky.rgb * (0.5 + 0.5 * n.y) + amb + LIGHT.sky.rgb * 0.25 * (0.5 - 0.5 * n.y), day), mix(1.0, CLOTH_AMB_K * (1.0 - CLOTH_AMB_BW * pow(max(back, 1e-6), CLOTH_AMB_BP) * smoothstep(0.0, CLOTH_AMB_BS, s.y)), day), CLOTH_AMB_D * day);
    let alb = a0 * CALB * ${B.clothAcross};
    col = alb / PI * (eSun * nl + eSky) + ggxSpec(n, V, s, ${g.roughness}, F0) * eSun + skyMirror(R) * fres * (1.0 - 0.7 * ${g.roughness});
    col += eSun / PI * tu * back * a0;
  } else {
    var alb = alb0; var rough = 0.35;
    if (v.hull > 0.5) {   // the hull's bands (render/boatModels.js livery): the antifouling to 3 cm, the cream boot top, the topsides (her tint, or the gelcoat)
      if (v.yl < -0.02) { discard; }   // below her own waterline nothing is drawn (render/boat.js: the water covers it)
      let top = select(GELCOAT, tintOf(v.boat.z), v.boat.z > 0.5);
      alb = mix(BOTTOM, mix(BOOT, top, smoothstep(0.112, 0.124, v.yl)), smoothstep(0.024, 0.036, v.yl));
      rough = select(0.30, 0.10, v.boat.z > 0.5);
    } else if (v.boat.w > 1.5 && v.boat.w < 2.5) { rough = 0.30; }   // the carbon spars
    else if (v.boat.w > 5.5 && v.boat.w < 6.5) { rough = 0.85; }      // canvas: the dodger, the lazy bag
    else if (v.boat.w > 6.5 && v.boat.w < 7.5) { rough = 0.08; }      // the dodger's windows
    else { rough = 0.6; }                                             // the deck, the well
    col = alb / PI * (eSun * nl + amb) + ggxSpec(n, V, s, rough, F0) * eSun + skyMirror(R) * fres * (1.0 - 0.7 * specRough(rough, n));
  }
  var Tair = vec3f(1.0);
  let inS = aerialParts(v.pos.xy, v.wp, &Tair);
  return col * Tair + inS;
}
fn clothAmb(e: vec3f, k: f32, d: f32) -> vec3f { let l = dot(e, vec3f(0.2126, 0.7152, 0.0722)); return mix(e, vec3f(l), d) * k; }`;function U({device:e,reg:t,frameBGL:i,frameBG:a,U:o,frameStruct:s,sky:u,shadow:f,hdrTarget:p,msaa:m=1,depthFormat:h=`depth32float`,water:g=null,kayakRender:_=null,tier:te=`full`}){let v=ue(),y=g?(e,t)=>g.heightAt(e,t):null,b=ie({device:e,reg:t,frameBGL:i,frameStruct:s,sky:u,shadow:f,hdrTarget:p,msaa:m,depthFormat:h,tier:te===`full`?`full`:`lite`,name:`race-craft`,kayakRender:_,kits:[`cruiser`],jetski:!1,max:2}),x=[0,1].map(e=>({id:`committee-${e}`,kind:`power`,row:{kit:`cruiser`,hull:`#f4f0ec`,stripe:se},x:0,z:0,heading:0,v:0,plane:0,trim:0,heel:0,docked:!0,committee:!!_,pose:{water:0,y:0,pitch:0,roll:0}})),S=[],C={},w=0;for(let e of P)C[e]={first:w,count:v[e].length/R},w+=v[e].length/R;let T=new Float32Array(w*R);for(let e of P)T.set(v[e],C[e].first*R);let E=e.createBuffer({label:`race-props-mesh`,size:T.byteLength,usage:I.VERTEX|I.COPY_DST});e.queue.writeBuffer(E,0,T);let D=new Float32Array(768),O=new Uint32Array(D.buffer),k=n(e),A=[],j=e.createBuffer({label:`race-props`,size:D.byteLength,usage:I.STORAGE|I.COPY_DST}),M=r*8,N=new Float32Array(16*M),ae=e.createBuffer({label:`race-props-sails`,size:N.byteLength,usage:I.STORAGE|I.COPY_DST}),oe=Array(16).fill(null),F=new Float64Array(16).fill(-1),B=new Float64Array(16).fill(-1e9),V=c(),H=e.createBindGroupLayout({label:`race-props`,entries:[{binding:0,visibility:L.VERTEX,buffer:{type:`read-only-storage`}},{binding:1,visibility:L.FRAGMENT,texture:{sampleType:`float`,viewDimension:`2d`}},{binding:2,visibility:L.FRAGMENT,sampler:{type:`filtering`}},{binding:3,visibility:L.VERTEX,buffer:{type:`read-only-storage`}}]}),de=e.createBindGroup({layout:H,entries:[{binding:0,resource:{buffer:j}},{binding:1,resource:k.view},{binding:2,resource:k.sampler},{binding:3,resource:{buffer:ae}}]}),U=t.shader(`race-props`,fe(s));t.add(`race-props`,{layout:e.createPipelineLayout({bindGroupLayouts:[i,u.skyBGL,H]}),vertex:{module:U,entryPoint:`vs`,buffers:[{arrayStride:32,attributes:[{shaderLocation:0,offset:0,format:`float32x3`},{shaderLocation:1,offset:12,format:`float32x3`},{shaderLocation:2,offset:24,format:`float32`},{shaderLocation:3,offset:28,format:`float32`}]}]},fragment:{module:U,entryPoint:`fs`,targets:[p]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:h,depthWriteEnabled:!0,depthCompare:`greater`},multisample:{count:m}});let pe=Object.fromEntries(P.map(e=>[e,{first:0,n:0}])),W=new Float32Array(864),me=new Uint8Array(72),he=new Uint32Array(72),G=new Float32Array(288),K=0,q=0,J=null,Y=0,X={active:!1,lake:0,instances:0,total:0,draws:0,lakeDraws:0,uploads:0,committee:0,craft:b.stats,vertices:w,meshBytes:T.byteLength,instBytes:D.byteLength,midTriangles:z.triangles,sailFills:0,sailSlots:0},Z={x:0,heave:0,z:0,heading:0,heel:0,pitch:0,boomAngle:0,jibAngle:0,mainFill:1,jibFill:1,mainDraft:1,jibDraft:1,jibBacked:0,bare:0,key:null};function ge(t){let n=t.key??null,r=n==null?-1:oe.indexOf(n);if(r<0){let e=Y-3;for(let t=0;t<16;t++)B[t]<e&&(e=B[t],r=t);if(r<0)return-1;oe[r]=n,F[r]=-1}B[r]=Y;let i=l(t);return i!==F[r]&&(F[r]=i,X.sailFills++,d(t,V.desc.main,V.desc.jib),ee(N,r*M,V.desc,V),e.queue.writeBuffer(ae,r*M*4,N.buffer,r*M*4,M*4)),r}function Q(e,t,n,r,i,a,o){let s=!!n.bare,c=t===`sloop`&&!s?ge(n):0;return c<0?!1:$(e,t,n.x,n.heave??0,n.z,n.heading??0,n.heel??0,n.boomAngle??0,r,n.pitch??0,i,a>0?a:0,c,1|(s?2:0),o??0)}return{stats:X,meshes:v,runs:C,get active(){return X.active},setActive(e){X.active=!!e,e||(K=0,S.length=0,b.update([]),J?.raceClear(),_e())},setMarkSink(e){J=e??null},get markSink(){return J},setArt(e){A.length=0;for(let t of e??[])A.push(t)},begin(){K=0,S.length=0,Y++,J?.raceBegin()},put(e,t,n,r,i=0,a=0,o=0,s=4294967295,c=0,l=0,u=0){if(J&&ce[e])return X.active&&J.racePut(ce[e],t,n,r,i,a,o,s===4294967295?le[e]:s,c,l);if(K>=48)return!1;let d=(e===`sloop`||e===`far`)&&c>0?A[c-1]:null;if(e===`committee`){if(S.length>=x.length)return!1;let a=x[S.length];a.rgba!==s&&(a.rgba=s,a.row={...a.row,hull:`#${[0,8,16].map(e=>(s>>>e&255).toString(16).padStart(2,`0`)).join(``)}`}),a.x=t,a.z=r,a.heading=i;let o=y?ne(a,re.cruiser,y,a.pose):Object.assign(a.pose,{water:n,y:n,pitch:0,roll:0});return S.push(a),$(K++,e,t,o.y,r,i,-o.roll,0,s,o.pitch)}if(e===`finishFlag`){let n=S.find(e=>e.x===t&&e.z===r);if(n)return $(K++,e,t,n.pose.y,r,i,-n.pose.roll,0,s,n.pose.pitch)}return e===`sloop`||e===`far`?(Object.assign(Z,{x:t,heave:n,z:r,heading:i,heel:a,pitch:u,boomAngle:o,jibAngle:o*.8,mainFill:1,jibFill:1,mainDraft:1,jibDraft:1,jibBacked:0,bare:0,key:`put${K}`}),Q(K++,e,Z,s,d,0,0)||(K--,!1)):$(K++,e,t,n,r,i,a,o,s,u,d)},putBoat(e,t,n=4294967295,r=0,i=0,a=0){if(K>=48)return!1;let o=Q(K,e,t,n,r>0?A[r-1]:null,i,a);return o&&K++,o},lakeBegin(){q=0,Y++},lakePut(e,t,n,r,i=0,a=0,o=0,s=4294967295,c=0,l=null){if(q>=24)return!1;Object.assign(Z,{x:t,heave:n,z:r,heading:i,heel:a,pitch:c,boomAngle:o,jibAngle:o*.8,mainFill:1,jibFill:1,mainDraft:1,jibDraft:1,jibBacked:0,bare:0,key:`lake${q}`});let u=Q(48+q,e,Z,s,l,0,0);return u&&q++,u},lakePutBoat(e,t,n=4294967295,r=null,i=0,a=0){if(q>=24)return!1;let o=Q(48+q,e,t,n,r,i,a);return o&&q++,o},lakeEnd(){X.lake=q,_e()},end(){X.active&&(J?.raceEnd(),_e())},fillCraft(e,t=1e3){b.update(X.active?S:[],{eye:e,focal:t}),X.committee=b.stats.shown},drawContact(e,t){X.active&&b.drawContact(e,t)},draw(e,n){if(X.active&&b.draw(e,n),(X.active||X.lake)&&X.total){e.setPipeline(t.get(`race-props`)),e.setBindGroup(0,a,[o.byteOffset]),e.setBindGroup(1,u.skyBG),e.setBindGroup(2,de),e.setVertexBuffer(0,E);for(let t of P){let r=pe[t];r.n&&(e.draw(C[t].count,r.n,C[t].first,r.first),n.calls++,n.triangles+=C[t].count/3*r.n)}X.active?X.draws++:X.lakeDraws++}}};function $(e,t,n,r,i,a,o,s,c,l,u=null,d=0,f=0,p=0,m=0){let h=e*12;W[h]=n,W[h+1]=r,W[h+2]=i,W[h+3]=a,W[h+4]=o,W[h+5]=s,W[h+6]=l,W[h+7]=d,W[h+8]=f,W[h+9]=p,W[h+10]=m,me[e]=P.indexOf(t),he[e]=c>>>0;for(let t=0;t<4;t++)G[e*4+t]=u?u[t]:0;return!0}function _e(){let t=0,n=X.active?K:0,r=0;for(let e=0;e<P.length;e++){let i=pe[P[e]];i.first=t,i.n=0;for(let a=0;a<n+q;a++){let o=a<n?a:48+(a-n);if(me[o]!==e||t>=48)continue;let s=o*12,c=t*16;D[c]=W[s],D[c+1]=W[s+1],D[c+2]=W[s+2],D[c+3]=W[s+3],D[c+4]=W[s+4],D[c+5]=W[s+5],D[c+6]=W[s+6],D[c+7]=W[s+7],O[c+8]=he[o],D[c+9]=W[s+8],D[c+10]=W[s+9],D[c+11]=W[s+10],D[c+12]=G[o*4],D[c+13]=G[o*4+1],D[c+14]=G[o*4+2],D[c+15]=G[o*4+3],t++,i.n++,a<n&&r++}}t&&e.queue.writeBuffer(j,0,D.buffer,0,t*64);let i=0;for(let e=0;e<16;e++)B[e]>=Y-2&&i++;X.instances=r,X.total=t,X.uploads++,X.sailSlots=i}}export{oe as a,ue as c,D as d,M as f,B as i,U as l,ae as n,P as o,N as r,fe as s,le as t,F as u};