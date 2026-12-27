import{r as e,t}from"./flags-XmQFxuG-.js";import{t as n}from"./current-CsqC5KQ-.js";import{a as r,i,o as a,r as o,t as s}from"./math-CNYu5XaC.js";import{t as c}from"./current-BlzfrBmM.js";import{t as l}from"./dims-DYjUwsKq.js";import{t as u}from"./wind-shifts-Cb-tgrwa.js";import{a as d,i as f,n as p,o as m,r as h}from"./agent-CuIyy4HI.js";import{_ as g,g as _,m as v,p as y,r as b,v as x,y as S}from"./night-Bn8TCJQg.js";import{r as C}from"./exposure-DjIb99VE.js";import{a as w,c as T,i as E,o as D,s as O,t as k}from"./contact-DAoj6A3I.js";import{r as A}from"./decode-CmVIW8Eh.js";import{c as j,r as M}from"./water-spectrum-OysKleic.js";import{A as N,B as P,E as F,F as I,G as L,H as R,I as ee,J as z,K as B,M as te,N as V,O as H,P as U,Q as ne,R as re,S as ie,T as W,U as G,V as ae,W as K,X as oe,Y as se,Z as ce,_t as le,a as ue,b as de,c as fe,et as pe,i as me,j as he,k as ge,l as _e,m as ve,n as ye,nt as be,o as xe,q as Se,t as Ce,tt as we,u as Te,w as Ee}from"./sky-gQhDnwh9.js";import{t as De}from"./rng-CjMInbdP.js";import{Ct as Oe,E as ke,G as Ae,H as je,K as Me,St as Ne,T as Pe,U as Fe,V as q,W as Ie,_t as Le,a as Re,bt as ze,c as Be,et as Ve,gt as He,i as Ue,o as We,r as Ge,s as Ke,tt as qe,vt as Je,w as Ye,wt as Xe,xt as Ze,yt as Qe}from"./terrain-BdmzmllW.js";import{Ct as $e,St as et,_t as tt,at as nt,bt as rt,c as it,ct as at,dt as ot,ft as st,gt as ct,ht as lt,it as ut,lt as dt,mt as ft,o as pt,ot as mt,st as ht,ut as gt,vt as _t,wt as vt,yt}from"./bed-D7NnRkaF.js";import{n as bt,r as xt,t as St}from"./vhfFace-UHmzmPX3.js";import{l as J}from"./tourBoatMesh-DnkEvgH_.js";import{a as Ct,c as wt,d as Tt,l as Et,o as Dt,s as Ot,t as kt,u as At}from"./curious-CWTG8H8e.js";var jt=Object.freeze({a2Sun:2e-5,aaCap:.002}),Mt=`
const SPEC_A2_SUN = ${jt.a2Sun}; const SPEC_A2_AA = ${jt.aaCap};
// the normal's spread over the pixel (the second term)
fn specAAVar(n: vec3f) -> f32 {
  let dx = dpdx(n); let dy = dpdy(n);
  return min(0.5 * (dot(dx, dx) + dot(dy, dy)), SPEC_A2_AA);
}
fn specA2(rough: f32, n: vec3f) -> f32 { return max(rough * rough * rough * rough, SPEC_A2_SUN) + specAAVar(n); }
// the roughness the mirror's gloss loss reads: the material's, widened by the same spread (no sun-disc floor: a polished face's
// mirror stays whole where the face is flat)
fn specRough(rough: f32, n: vec3f) -> f32 { return sqrt(sqrt(rough * rough * rough * rough + specAAVar(n))); }
fn ggxA2(n: vec3f, v: vec3f, l: vec3f, a2: f32, f0: vec3f) -> vec3f {
  let h = normalize(v + l);
  let nh = max(dot(n, h), 0.0); let nv = max(dot(n, v), 1e-3); let nl = max(dot(n, l), 0.0); let vh = max(dot(v, h), 0.0);
  let d = a2 / (PI * pow(nh * nh * (a2 - 1.0) + 1.0, 2.0));
  let f = f0 + (1.0 - f0) * pow(1.0 - vh, 5.0);
  let vis = 0.5 / (nl * sqrt(nv * nv * (1.0 - a2) + a2) + nv * sqrt(nl * nl * (1.0 - a2) + a2) + 1e-5);
  return d * f * vis * nl;
}
fn ggxSpec(n: vec3f, v: vec3f, l: vec3f, rough: f32, f0: vec3f) -> vec3f { return ggxA2(n, v, l, specA2(rough, n), f0); }
`,Nt=[3,8],Pt=[12,17];function Ft({device:e,bytes:t,slots:n=3,onData:r,label:i=`readback`,mapMode:a=1}){let o=Array.from({length:n},(n,r)=>({buf:e.createBuffer({label:`${i}-${r}`,size:t,usage:9}),busy:!1,pending:null,meta:null})),s=0,c=null,l=0,u=0;function d(e){try{r(new Float32Array(e.buf.getMappedRange()),e.meta)}finally{e.buf.unmap()}e.busy=!1,e.pending=null,e.meta=null,l++}return{get reads(){return l},get skipped(){return u},get slots(){return n},get bytes(){return t},get inFlight(){return o.filter(e=>e.busy).length},get slot(){return s},copy(e,n,r=null){let i=o[s];return i.busy?(u++,c=null,!1):(e.copyBufferToBuffer(n,0,i.buf,0,t),i.meta=r,c=i,!0)},afterSubmit(){let e=c;c=null,e&&(e.busy=!0,e.pending=e.buf.mapAsync(a).then(()=>d(e),()=>{e.busy=!1,e.pending=null,e.meta=null}),s=(s+1)%n)},async drain(){await Promise.all(o.map(e=>e.pending).filter(Boolean))},destroy(){for(let e of o)e.buf.destroy()}}}var It=Object.freeze({shore:new URL(`https://cdn.jsdelivr.net/gh/lucid-lake/velia@1b529f5b7a6c5092804797aa32bbb6479c4b72bf/v2/assets/towns/shore.vsh.gz`),mask:new URL(`https://cdn.jsdelivr.net/gh/lucid-lake/velia@1b529f5b7a6c5092804797aa32bbb6479c4b72bf/v2/assets/towns/mask.vtm.gz`)}),Lt=new URL(`https://cdn.jsdelivr.net/gh/lucid-lake/velia@1b529f5b7a6c5092804797aa32bbb6479c4b72bf/v2/assets/towns/town-south.vtm.gz`),Rt=Object.freeze({shore:new URL(`https://cdn.jsdelivr.net/gh/lucid-lake/velia@1b529f5b7a6c5092804797aa32bbb6479c4b72bf/v2/assets/towns/shore-phone.vsh.gz`),mask:new URL(`https://cdn.jsdelivr.net/gh/lucid-lake/velia@1b529f5b7a6c5092804797aa32bbb6479c4b72bf/v2/assets/towns/mask-phone.vtm.gz`)}),zt=Object.freeze({south:new URL(`https://cdn.jsdelivr.net/gh/lucid-lake/velia@1b529f5b7a6c5092804797aa32bbb6479c4b72bf/v2/assets/towns/shore-south.vsh.gz`),zephyr:new URL(`https://cdn.jsdelivr.net/gh/lucid-lake/velia@1b529f5b7a6c5092804797aa32bbb6479c4b72bf/v2/assets/towns/shore-zephyr.vsh.gz`)}),Bt=Object.freeze({desktop:{[je.box]:16e3,[je.pile]:1500},phone:{[je.box]:9e3,[je.pile]:700}}),Vt=1<<20,Ht=Object.freeze({sky:1.5,env:2,sheen:2}),Ut=20,Wt=52,Gt=`const SKY_K = ${Ht.sky.toFixed(3)}; const ENV_K = ${Ht.env.toFixed(3)}; const SHEEN_K = ${Ht.sheen.toFixed(3)};
// three's DFGApprox (the split sum's scale and bias), its GGX (D_GGX, V_GGX_SmithCorrelated, Schlick), roughness ≥ 0.0525
fn dfgApprox(rough: f32, nv: f32) -> vec2f {
  let r = rough * vec4f(-1.0, -0.0275, -0.572, 0.022) + vec4f(1.0, 0.0425, 1.04, -0.04);
  let a004 = min(r.x * r.x, exp2(-9.28 * nv)) * r.x + r.y;
  return vec2f(-1.04, 1.04) * a004 + r.zw;
}
// the sky as v1's environment map sees it along d; a ray under the horizon reads the horizon's haze (v1's sky cube there
// is the air between the camera and the ground: bright near the horizon at the lake's altitude)
fn envAt(d: vec3f) -> vec3f { let u = normalize(d); return skyRadiance(normalize(vec3f(u.x, max(u.y, 0.03), u.z))); }
// the sky's radiance over a rough lobe round the reflected ray (v1's prefiltered sky cube): five taps on a cone that
// opens with the roughness
fn skyLobe(Rd: vec3f, rough: f32) -> vec3f {
  let a = normalize(select(vec3f(0.0, 1.0, 0.0), vec3f(1.0, 0.0, 0.0), abs(Rd.y) > 0.9));
  let t1 = normalize(cross(Rd, a)); let t2 = cross(Rd, t1);
  let k = rough * rough * 0.9;
  return 0.4 * envAt(Rd) + 0.15 * (envAt(Rd + t1 * k) + envAt(Rd - t1 * k) + envAt(Rd + t2 * k) + envAt(Rd - t2 * k));
}
// the sky's irradiance on a face (v1's image-based diffuse, its sky cube): π × a cosine-weighted mean of five taps, the
// normal and a ring 45° off it
fn skyIrr(n: vec3f) -> vec3f {
  let a = normalize(select(vec3f(0.0, 1.0, 0.0), vec3f(1.0, 0.0, 0.0), abs(n.y) > 0.9));
  let t1 = normalize(cross(n, a)); let t2 = cross(n, t1);
  return PI * 0.2 * (envAt(n) + envAt(n + t1) + envAt(n - t1) + envAt(n + t2) + envAt(n - t2));
}
fn shoreSpec(n: vec3f, V: vec3f, s: vec3f, A: vec3f, roughIn: f32, metal: f32, eSun: vec3f) -> vec3f {
  let rough = clamp(roughIn, 0.0525, 1.0);
  let F0 = mix(vec3f(0.04), A, metal);
  let nv = clamp(dot(n, V), 1e-4, 1.0);
  // the sun (eSun: its irradiance on the face, shadowed)
  let H = normalize(V + s); let nh = clamp(dot(n, H), 0.0, 1.0); let vh = clamp(dot(V, H), 0.0, 1.0); let nl = clamp(dot(n, s), 0.0, 1.0);
  let a2 = pow(rough, 4.0);
  let dd = nh * nh * (a2 - 1.0) + 1.0; let D = a2 / (PI * dd * dd);
  let Vis = 0.5 / max(nl * sqrt(a2 + (1.0 - a2) * nv * nv) + nv * sqrt(a2 + (1.0 - a2) * nl * nl), 1e-6);
  let Fs = F0 + (1.0 - F0) * exp2((-5.55473 * vh - 6.98316) * vh);
  // the sky: the reflected ray bent toward the normal by the roughness (three's getIBLRadiance)
  let Rd = normalize(mix(reflect(-V, n), n, rough * rough));
  let ab = dfgApprox(rough, nv);
  return eSun * SHEEN_K * Fs * (Vis * D) + skyLobe(Rd, rough) * ENV_K * (F0 * ab.x + ab.y);
}
`,Kt=e=>`diagnostic(off, derivative_uniformity);
${e}
@group(0) @binding(0) var<uniform> F: Frame;
${ye}
${xe}
${Ce}
@group(2) @binding(0) var tShadowT: texture_depth_2d;
@group(2) @binding(1) var sShadowT: sampler_comparison;
${qe}
@group(2) @binding(2) var<uniform> SH: Shadow;
${Be}
${Ve(`tShadowT`,`sShadowT`)}
fn srgbToLin(c: vec3f) -> vec3f { return c * (c * (c * 0.305306011 + 0.682171111) + 0.012522878); }
struct VI { @location(0) p: vec3f, @location(1) n: vec4f, @location(2) c: vec4f, @location(3) a: vec4f, @location(4) b: vec4f, @location(5) d: vec4f, @location(6) tint: vec4f }
struct VO { @builtin(position) pos: vec4f, @location(0) world: vec3f, @location(1) n: vec3f, @location(2) alb: vec3f, @location(3) mat: vec2f, @location(4) lc: vec3f, @location(5) @interpolate(flat) sz: vec3f, @location(6) @interpolate(flat) ax: vec3f }
// #41b: v1's material (format.js matByte): the instance's byte → (roughness, metalness)
fn matOf(inst: f32) -> vec2f {
  let b = u32(round(inst * 255.0));
  return vec2f(f32(b & 127u) / 100.0, select(0.0, 0.1, b >= 128u));
}
@vertex fn vs(v: VI) -> VO {
  let X = v.a.xyz; let Y = vec3f(v.a.w, v.b.x, v.b.y); let Z = vec3f(v.b.z, v.b.w, v.d.x); let O = v.d.yzw;
  let w = O + X * v.p.x + Y * v.p.y + Z * v.p.z;
  // the normal through the cofactor matrix (the inverse transpose up to a positive scale): right under any scale
  let n = cross(Y, Z) * v.n.x + cross(Z, X) * v.n.y + cross(X, Y) * v.n.z;
  var o: VO; o.pos = F.viewProj * vec4f(w, 1.0); o.world = w; o.n = n; o.alb = srgbToLin(v.c.rgb) * srgbToLin(v.tint.rgb); o.mat = matOf(v.tint.a);
  // the face's own metres (the instance's axes' lengths × the mesh's units) and its long axis on the ground: the decks' boards
  let sz = vec3f(length(X), length(Y), length(Z)); o.sz = sz; o.lc = v.p * sz;
  o.ax = select(vec3f(Z.x, 0.0, Z.z), vec3f(X.x, 0.0, X.z), sz.x >= sz.z) / max(max(sz.x, sz.z), 1e-3);
  return o;
}
${Gt}
fn tHash(p: vec2f) -> f32 { return fract(sin(dot(p, vec2f(127.1, 311.7))) * 43758.5453); }
fn tNoise(p: vec2f) -> f32 {
  let i = floor(p); let f = fract(p); let u = f * f * (3.0 - 2.0 * f);
  return mix(mix(tHash(i), tHash(i + vec2f(1.0, 0.0)), u.x), mix(tHash(i + vec2f(0.0, 1.0)), tHash(i + vec2f(1.0, 1.0)), u.x), u.y);
}
@fragment fn fs(v: VO) -> @location(0) vec4f {
  let p = v.world; let n = normalize(v.n); let s = normalize(F.sun.xyz);
  var A = v.alb; var specK = 1.0; var roughT = v.mat.x;
  // the decks and slabs above the water: weathered, never a flat grey box (each pattern filtered to its mean when small). A
  // flat top of a long deck: boards across its length; a wide slab (a breakwater's top): concrete with joints; the sides:
  // streaks and the wet, dark band over the waterline
  if (p.y > -0.05 && max(v.sz.x, v.sz.z) > 2.0) {
    specK = 0.45; roughT = max(roughT, 0.92);   // weathered: a matte face, its sky sheen mostly gone
    A *= (0.5 + 0.45 * smoothstep(0.15, 0.85, tNoise(p.xz * 0.11 + vec2f(p.y * 0.2, 0.0)))) * (0.8 + 0.25 * tNoise(p.xz * 2.1 + vec2f(0.0, p.y * 1.7)));   // aged: a value darker than new, mottled
    if (n.y > 0.95) {
      let along = dot(p, v.ax) * max(max(v.sz.x, v.sz.z), 1e-3);
      if (min(v.sz.x, v.sz.z) < 6.0) {
        let u = along / 0.16; let fw = max(fwidth(u), 1e-4); let sh = 1.0 - smoothstep(0.3, 0.8, fw);
        let seam = 1.0 - smoothstep(0.0, 0.18, fract(u)) ;
        A *= mix(0.96, (1.0 - 0.45 * seam) * (0.86 + 0.28 * tHash(vec2f(floor(u), 3.0))), sh);
        A = mix(A, A * vec3f(1.05, 0.95, 0.82), 0.5);   // weathered timber, warmer than the slab
      } else {
        let q = p.xz / 4.0; let fw = max(fwidth(q.x), 1e-4); let sh = 1.0 - smoothstep(0.1, 0.4, fw);
        let jt = max(smoothstep(0.94, 0.98, abs(fract(q.x) - 0.5) * 2.0), smoothstep(0.94, 0.98, abs(fract(q.y) - 0.5) * 2.0));
        A *= mix(0.97, (1.0 - 0.35 * jt) * (0.9 + 0.2 * tHash(floor(q))), sh);
        A *= 0.8 + 0.3 * smoothstep(0.2, 0.8, tNoise(p.xz * 0.12));   // stains and gull-white patches
      }
    } else if (abs(n.y) < 0.4) {
      let hz = dot(p.xz, vec2f(0.7071, 0.7071));
      A *= 0.8 + 0.3 * tNoise(vec2f(hz * 1.3, p.y * 0.25));   // streaks down the face
      let lift = p.y / 1.2; let lf = max(fwidth(lift), 1e-4);
      A *= mix(0.97, 1.0 - 0.25 * (1.0 - smoothstep(0.0, 0.06, fract(lift))), 1.0 - smoothstep(0.2, 0.6, lf));   // the pours' lift lines
      A = mix(A * vec3f(0.55, 0.62, 0.52), A, smoothstep(0.15, 0.7, p.y));   // the wet band and its weed
    }
  }
  let nl = max(dot(n, s), 0.0);
  var shadow = 0.0; if (nl > 0.001) { shadow = shadowAt(p, nl); }
  let eSky = LIGHT.sky.rgb + nightLand();
  var col: vec3f;
  if (p.y < 0.0) {
    // under the surface: the water column over the face, as the bed's and the boulders' (no seam at the waterline)
    let dep = -p.y;
    let V = normalize(F.cam.xyz - p);
    let sinT = sqrt(max(1.0 - V.y * V.y, 0.0)) / NW; let cosT = sqrt(max(1.0 - sinT * sinT, 0.0));
    let sinS = sqrt(max(1.0 - s.y * s.y, 0.0)) / NW; let cosS = sqrt(max(1.0 - sinS * sinS, 0.0));
    let T = exp(-WK * (dep / max(cosT, 0.05) + dep / max(cosS, 0.1)));
    let E = 0.98 * (LIGHT.sun.rgb * shadow + eSky);
    let lit = A * (0.35 + 0.65 * (0.75 * nl + 0.25 * (0.5 + 0.5 * n.y)));
    col = WUP * E / PI * (lit * T + RINF * (1.0 - T));
  } else {
    // #41b: v1's light (LOOK): the sun; the sky's image-based diffuse (v1's environment map) and the atmosphere light's
    // sky irradiance on the face ((1 + n·up) / 2 of the level ground's, as v1's AtmosphereLight); no bounce (v1 has
    // none: the warm bounce of 2026-11-13 read the walls brown where v1's are a sky-lit blue grey). Then v1's
    // MeshStandardMaterial's reflection: the sun's GGX lobe and the sky through the split sum, F0 0.04 (metalness 0.1 on
    // the towns' decks), with v1's roughness per instance (the pack's material byte)
    let eSun = sunLand(p, s) * nl * shadow;
    let E = eSun + (skyIrr(n) + eSky * (0.5 + 0.5 * n.y)) * SKY_K;
    let V = normalize(F.cam.xyz - p);
    col = A * (1.0 - v.mat.y) * E / PI + shoreSpec(n, V, s, A, roughT, v.mat.y, eSun) * specK;
  }
  var out = aerial(col, v.pos.xy, p);
  let toP = p - F.cam.xyz; let dist = length(toP);
  if (dist * 0.001 > cloudDistKm(toP / max(dist, 1e-3))) { let k = stormKeyOver(cloudAt(toP / max(dist, 1e-3)), toP / max(dist, 1e-3)); out = out * k.a + k.rgb; }
  return vec4f(out, 1.0);
}`,qt=e=>`${e}
@group(0) @binding(0) var<uniform> F: Frame;
${qe}
@group(1) @binding(0) var<uniform> SH: Shadow;
@vertex fn vs(@location(0) p: vec3f, @location(3) a: vec4f, @location(4) b: vec4f, @location(5) d: vec4f) -> @builtin(position) vec4f {
  let X = a.xyz; let Y = vec3f(a.w, b.x, b.y); let Z = vec3f(b.z, b.w, d.x); let O = d.yzw;
  return SH.vp * vec4f(O + X * p.x + Y * p.y + Z * p.z, 1.0);
}`,Jt=Object.freeze([je.box]);function Yt(e){let t=0,n=0;for(let r of e.meshes)t+=r.verts,n+=r.idx?r.idx.length:0;let r=new ArrayBuffer(t*Ut),i=new Float32Array(r),a=new Uint8Array(r),o=new Uint16Array(Math.ceil(n/2)*2),s=[],c=0,l=0;for(let t of e.meshes){for(let e=0;e<t.verts;e++){let n=(c+e)*Ut;i[n/4]=t.pos[3*e],i[n/4+1]=t.pos[3*e+1],i[n/4+2]=t.pos[3*e+2];for(let r=0;r<4;r++)a[n+12+r]=t.nrm[4*e+r]&255,a[n+16+r]=t.col[4*e+r]}t.idx&&o.set(t.idx,l);let e=Math.max(...t.lo.map(Math.abs),...t.hi.map(Math.abs))*Math.sqrt(3);s.push({baseVertex:c,verts:t.verts,firstIndex:l,indices:t.idx?t.idx.length:0,first:t.first,count:t.count,reach:e}),c+=t.verts,l+=t.idx?t.idx.length:0}let u=new ArrayBuffer(e.instances*Wt),d=new Float32Array(u),f=new Uint8Array(u);for(let t=0;t<e.instances;t++){for(let n=0;n<12;n++)d[t*13+n]=e.mats[t*12+n];for(let n=0;n<4;n++)f[t*Wt+48+n]=e.tints[t*4+n]}let p=s.map(t=>{let n=[];for(let r=t.first;r<t.first+t.count;r++){let i=e.mats.subarray(r*12,r*12+12),a=i[9],o=i[10],s=i[11],c=t.reach*Math.max(Math.hypot(i[0],i[1],i[2]),Math.hypot(i[3],i[4],i[5]),Math.hypot(i[6],i[7],i[8])),l=Math.floor(s/q)*1e5+Math.floor(a/q),u=n[n.length-1];u&&u.key===l||(u={key:l,first:r,count:0,box:[1/0,1/0,1/0,-1/0,-1/0,-1/0]},n.push(u)),u.count++;let d=u.box;d[0]=Math.min(d[0],a-c),d[1]=Math.min(d[1],o-c),d[2]=Math.min(d[2],s-c),d[3]=Math.max(d[3],a+c),d[4]=Math.max(d[4],o+c),d[5]=Math.max(d[5],s+c)}return n});return{V:new Uint8Array(r),I:o,inst:new Uint8Array(u),ranges:s,chunks:p}}function Xt(e,t,n,r,i=[]){return i.length=0,e.chunks.forEach((e,a)=>{let o=r[a]??0,s=null;for(let r of e){let e=r.box,c=Math.max(e[0]-t[0],0,t[0]-e[3]),l=Math.max(e[2]-t[2],0,t[2]-e[5]),u=Math.hypot(c,l)<o&&(!n||Ne(n,e[0],e[1],e[2],e[3],e[4],e[5]));u&&s&&s[1]+s[2]===r.first?s[2]+=r.count:u?(s=[a,r.first,r.count],i.push(s)):s=null}}),i}var Zt=Object.freeze({az:1024,bins:128,maxDeg:60,maxProxies:256,repackM:20,cand:32,sub:4,range:2500,pileRange:300,spread:.35,damp:.12}),Qt=1+Zt.az,$t=Qt+Zt.az*Zt.bins*2,en=16,tn=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4};function nn(e){let t=[],n=(e,n,r,i,a,o,s,c,l,u,d,f)=>t.push(e,n,r,0,i,a,o,Math.hypot(i,o),s[0],s[1],s[2],c,l,u,d,f),r=t=>[tn(e.tints[t*4]),tn(e.tints[t*4+1]),tn(e.tints[t*4+2])],i=e=>({rough:(e&127)/100,metal:e&128?.1:0}),a=(t,n)=>{let r=e.meshes[t];for(let t=r.first;t<r.first+r.count;t++)n(t,e.mats.subarray(t*12,t*12+12))},o=e=>{let t=Math.hypot(e[0],e[2])||1;return[e[0]/t,e[2]/t]},s=(e,t)=>Math.hypot(e[t],e[t+1],e[t+2]);return a(je.box,(t,a)=>{let[c,l]=o(a),{rough:u,metal:d}=i(e.tints[t*4+3]);n(a[9],a[10],a[11],s(a,0)/2,s(a,3)/2,s(a,6)/2,r(t),u,c,l,d,Zt.range)}),a(je.pile,(t,a)=>{let{rough:o}=i(e.tints[t*4+3]);n(a[9],a[10],a[11],.15,s(a,3)/2,.15,r(t),o,1,0,0,Zt.pileRange)}),new Float32Array(t)}function rn(e,t,n,r,i,a=Zt.maxProxies){let o=e.length/en,s=0;for(let r=0;r<o;r++){let i=r*en,a=Math.max(0,Math.hypot(e[i]-t[0],e[i+2]-t[2])-e[i+7]);a<e[i+15]&&(n[s++]=Math.floor(a*4)*1048576+r)}let c=n.subarray(0,s);c.sort();let l=Math.min(s,a);for(let t=0;t<l;t++){let n=c[t]%1048576;r.set(e.subarray(n*en,(n+1)*en),4+t*en)}return i[0]=l,l}var an=24;function on(e,t,n,r){if(!e||!e.n)return 0;let i=new Float32Array(e.inst.buffer,e.inst.byteOffset,e.inst.length),a=t[0],o=t[2],s=Math.max(0,Math.floor((a-105-e.x0)/e.tile)),c=Math.min(e.tw-1,Math.floor((a+105-e.x0)/e.tile)),l=Math.max(0,Math.floor((o-105-e.z0)/e.tile)),u=Math.min(e.th-1,Math.floor((o+105-e.z0)/e.tile)),d=0;for(let t=l;t<=u&&s<=c;t++){let r=e.start[t*e.tw+c+1];for(let c=e.start[t*e.tw+s];c<r;c++){let t=(e.inst[4*c+3]&1023)*.1,r=(i[4*c]-a)**2+(i[4*c+1]-o)**2;if(t<5||r>11025)continue;let s=d;for(;s>0&&n[s-1]>r;)s<an&&(n[s]=n[s-1],n[an+s]=n[an+s-1]),s--;s>=an||(n[s]=r,n[an+s]=c,d=Math.min(d+1,an))}}for(let t=0;t<d;t++){let a=n[an+t],o=e.inst[4*a+3],s=(o&1023)*.1,c=Math.max(.5,Math.min((o>>>10&255)*.1,s*.22));r.set([i[4*a],0,i[4*a+1],a+1,c,s/2,c,c,.036,.066,.033,.92,1,0,0,105],t*en)}return d}var sn=e=>`diagnostic(off, derivative_uniformity);
${e}
@group(0) @binding(0) var<uniform> F: Frame;
${ye}
${Re(1)}
${We}
@group(2) @binding(0) var tT: texture_2d<f32>;
@group(2) @binding(1) var tV: texture_2d<f32>;
@group(2) @binding(2) var sLin: sampler;
@group(2) @binding(3) var sView: sampler;
@group(2) @binding(4) var tShadowT: texture_depth_2d;
@group(2) @binding(5) var sShadowT: sampler_comparison;
${qe}
@group(2) @binding(6) var<uniform> SH: Shadow;
${fe}
struct Proxy { c: vec4f, h: vec4f, a: vec4f, m: vec4f }
struct Proxies { n: u32, p1: u32, p2: u32, p3: u32, p: array<Proxy, ${Zt.maxProxies}> }
@group(2) @binding(7) var<storage, read> PX: Proxies;
@group(2) @binding(8) var<storage, read_write> OUT: array<u32>;
${Te}
${ue}
fn skyRadiance(d: vec3f) -> vec3f {
  let eh = horizonElev(Rg + F.sky.z);
  return twilightSky(d, textureSampleLevel(tV, sView, skyViewUV(d, eh), 0.0).rgb * F.sky.x) + nightSky(d);
}
${Gt}
const AZ = ${Zt.az}u; const NB = ${Zt.bins}u; const NC = ${Zt.cand}u; const SUB = ${Zt.sub}u; const HEAD = ${Qt}u;
const EMAX = ${(Zt.maxDeg*Math.PI/180).toFixed(6)}; const TWO_PI = ${(2*Math.PI).toFixed(7)};
var<workgroup> cIdx: array<u32, ${Zt.cand}>;
var<workgroup> cAz: array<f32, ${Zt.cand}>;
var<workgroup> cCov: array<f32, ${Zt.cand}>;
@group(2) @binding(9) var<storage, read> bankTrees: array<vec4u>;
var<workgroup> cBase: array<f32, ${Zt.cand}>;
var<workgroup> nCand: atomic<u32>;
var<workgroup> topBin: atomic<u32>;
var<workgroup> eSkyW: vec3f;
fn wrapPi(a: f32) -> f32 { return a - TWO_PI * floor((a + PI) / TWO_PI); }
// the terrain's sun shadow at p (one tap, the level read: a compute stage has no derivatives)
fn shadowC(p: vec3f, nl: f32) -> f32 {
  if (SH.p.x < 0.5) { return 1.0; }
  let lp = SH.vp * vec4f(p, 1.0);
  let uv = lp.xy * vec2f(0.5, -0.5) + 0.5;
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0 || lp.z < 0.0 || lp.z > 1.0) { return 1.0; }
  let bias = SH.p.y * (1.0 + 3.0 * sqrt(max(1.0 - nl * nl, 0.0)) / max(nl, 0.25));
  return textureSampleCompareLevel(tShadowT, sShadowT, uv, lp.z - bias);
}
struct Hit { t0: f32, t1: f32, n: vec3f }
// a ray (o, d) against a proxy: the box's slabs in its own frame; the entry face's normal
fn hitProxy(q: Proxy, o: vec3f, d: vec3f) -> Hit {
  let ux = q.m.xy; let uz = vec2f(-ux.y, ux.x);
  let r = o - q.c.xyz;
  let lo = vec3f(dot(r.xz, ux), r.y, dot(r.xz, uz));
  let ld = vec3f(dot(d.xz, ux), d.y, dot(d.xz, uz));
  let bLo = -q.h.xyz;
  let bHi = q.h.xyz;
  let inv = 1.0 / select(ld, vec3f(1e-12), abs(ld) < vec3f(1e-12));
  let ta = (bLo - lo) * inv; let tb = (bHi - lo) * inv;
  let tn = min(ta, tb); let tf = max(ta, tb);
  let t0 = max(max(tn.x, tn.y), tn.z); let t1 = min(min(tf.x, tf.y), tf.z);
  var nl = vec3f(0.0, 0.0, -sign(ld.z));
  if (t0 == tn.x) { nl = vec3f(-sign(ld.x), 0.0, 0.0); } else if (t0 == tn.y) { nl = vec3f(0.0, -sign(ld.y), 0.0); }
  return Hit(t0, t1, vec3f(nl.x * ux.x + nl.z * uz.x, nl.y, nl.x * ux.y + nl.z * uz.y));
}
// the light a proxy's face sends back along −d to the water (the draw's material and light), hazed as the land's mirror
fn shadeHit(q: Proxy, p: vec3f, n: vec3f, d: vec3f, t: f32) -> vec3f {
  let s = normalize(F.sun.xyz);
  let rS = Rg + F.sky.z + p.y * 0.001 - F.cam.y * 0.001;
  let nl = max(dot(n, s), 0.0);
  var sh = 0.0; if (nl > 0.001) { sh = shadowC(p, nl); }
  let eSun = F.sky.x * transAt(rS, s.y) * step(0.0, raySphere(vec3f(0.0, rS, 0.0), s, Rg) * -1.0) * nl * sh;
  let E = eSun + (skyIrr(n) + (eSkyW + nightLand()) * (0.5 + 0.5 * n.y)) * SKY_K;
  var col = q.a.rgb * (1.0 - q.m.z) * E / PI + shoreSpec(n, -d, s, q.a.rgb, q.a.w, q.m.z, eSun);
  let rC = Rg + F.sky.z;
  let haze = skyRadiance(normalize(vec3f(d.x, 0.02, d.z)));
  let Tair = exp(-medium(rC).ext * t * 0.001);
  // fix(v2) frame look: the storm's mist on the mirrored shore as on the shore itself (render/sky.js stormFog)
  return mix(mix(col * Tair + haze * (1.0 - Tair), haze, 1.0 - exp(-t / ${we.toFixed(1)})), stormFogColour(), stormFog(p));
}
@compute @workgroup_size(${Zt.bins}) fn main(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_index) li: u32) {
  if (li == 0u) {
    atomicStore(&nCand, 0u); atomicStore(&topBin, 0u);
    // the level ground's sky irradiance (the aerial pass's LIGHT.sky: four 45° samples × π)
    eSkyW = PI * 0.25 * (skyRadiance(vec3f(0.7071, 0.7071, 0.0)) + skyRadiance(vec3f(-0.7071, 0.7071, 0.0)) + skyRadiance(vec3f(0.0, 0.7071, 0.7071)) + skyRadiance(vec3f(0.0, 0.7071, -0.7071)));
  }
  workgroupBarrier();
  let dAz = TWO_PI / f32(AZ);
  let az0 = (f32(wg.x) + 0.5) * dAz - PI;   // the water's u = atan2(R.z, R.x) / 2π + 0.5
  let eye = max(F.cam.y, 0.5);
  let C = vec3f(F.cam.x, -eye, F.cam.z);    // the mirror point
  let n = min(PX.n, ${Zt.maxProxies}u);
  // the column's boxes: each one's share of the column's azimuth and the azimuth inside it its rays take (a box thinner
  // than the column is still hit, at its share), unless the terrain stands over the line from the water to its top
  for (var i = li; i < n; i += NB) {
    let q = PX.p[i];
    var base = 0.0;
    if (q.c.w > 0.0) {
      let tree = bankTrees[u32(q.c.w) - 1u];
      if ((tree.w & (1u << 23u)) == 0u) { continue; }
      base = bitcast<f32>(tree.z);
    }
    let ux = q.m.xy; let uz = vec2f(-ux.y, ux.x);
    let rel = q.c.xz - C.xz;
    var cov = 0.0; var aRep = az0;
    if (abs(dot(rel, ux)) <= q.h.x && abs(dot(rel, uz)) <= q.h.z) { cov = 1.0; }
    else {
      let ac = atan2(rel.y, rel.x);
      var dmin = 1e9; var dmax = -1e9;
      for (var k = 0; k < 4; k++) {
        let sx = select(-1.0, 1.0, (k & 1) == 1); let sz = select(-1.0, 1.0, k >= 2);
        let pc = rel + ux * (sx * q.h.x) + uz * (sz * q.h.z);
        let dd = wrapPi(atan2(pc.y, pc.x) - ac); dmin = min(dmin, dd); dmax = max(dmax, dd);
      }
      let o = wrapPi(az0 - ac);
      let lo = max(dmin, o - 0.5 * dAz); let hi = min(dmax, o + 0.5 * dAz);
      if (hi > lo) { cov = (hi - lo) / dAz; aRep = ac + clamp(o, dmin, dmax); }
    }
    if (cov <= 0.0) { continue; }
    let dir = vec2f(cos(aRep), sin(aRep));
    let tc = length(rel); let top = select(q.c.y + q.h.y, base + q.h.y * 2.0, q.c.w > 0.0) + eye;
    let ts = eye * tc / max(top, 1e-3); let te = tc - max(q.h.x, q.h.z);
    var hidden = false;
    if (te > ts) {
      for (var k = 1; k < 4; k++) {
        let t = mix(ts, te, f32(k) * 0.25);
        let xz = C.xz + dir * t;
        if (terrainHeight(xz.x, xz.y) > -eye + top * t / tc + 0.5) { hidden = true; }
      }
    }
    if (hidden) { continue; }
    let slot = atomicAdd(&nCand, 1u);
    if (slot < NC) { cBase[slot] = base; cIdx[slot] = i; cAz[slot] = aRep; cCov[slot] = min(cov, 1.0); }
  }
  workgroupBarrier();
  let nc = min(atomicLoad(&nCand), NC);
  if (nc > 0u) {
    // this bin's span of elevation (the read's packing: texel b at e = EMAX (b / (NB − 1))²), SUB rays across it; each
    // ray's nearest 3 hits composited front to back by their boxes' azimuth shares
    let b = li;
    let e0 = EMAX * pow(max(f32(b) - 0.5, 0.0) / f32(NB - 1u), 2.0);
    let e1 = EMAX * pow((f32(b) + 0.5) / f32(NB - 1u), 2.0);
    var acc = vec4f(0.0);
    for (var j = 0u; j < SUB; j++) {
      let e = mix(e0, e1, (f32(j) + 0.5) / f32(SUB));
      let ce = cos(e); let se = sin(e);
      let ts = eye / max(se, 1e-5);   // where the ray leaves the water: only what stands over it shows
      var ht = array<f32, 3>(1e30, 1e30, 1e30); var hk = array<u32, 3>(0u, 0u, 0u); var hn = array<vec3f, 3>(vec3f(0.0), vec3f(0.0), vec3f(0.0));
      for (var k = 0u; k < nc; k++) {
        let a = cAz[k];
        let q = PX.p[cIdx[k]];
        let ray = vec3f(ce * cos(a), se, ce * sin(a));
        var h: Hit;
        if (q.c.w > 0.0) {
          // Narrow trunk below a tapered crown. Test the section at
          // closest approach, with the same elevation as the placed tree.
          let delta = q.c.xz - C.xz;
          let along = dot(delta, ray.xz) / max(ce * ce, 0.0001);
          let u = (C.y + along * se - cBase[k]) / (2.0 * q.h.y);
          if (u < 0.0 || u > 1.0 || along < ts) { continue; }
          let radial = ray.xz * along - delta;
          let reach = select(0.075, 1.18 * (1.0 - u), u > 0.25) * q.h.x;
          if (dot(radial, radial) > reach * reach) { continue; }
          let normal = normalize(vec3f(radial.x - ray.x, 0.35, radial.y - ray.z));
          h = Hit(along, along + 0.01, normal);
        } else { h = hitProxy(q, C, ray); }
        let t = max(h.t0, ts);
        if (h.t1 <= t || t > 1e29) { continue; }
        if (t < ht[2]) {
          if (t < ht[1]) {
            ht[2] = ht[1]; hk[2] = hk[1]; hn[2] = hn[1];
            if (t < ht[0]) { ht[1] = ht[0]; hk[1] = hk[0]; hn[1] = hn[0]; ht[0] = t; hk[0] = k; hn[0] = h.n; }
            else { ht[1] = t; hk[1] = k; hn[1] = h.n; }
          } else { ht[2] = t; hk[2] = k; hn[2] = h.n; }
        }
      }
      var c = vec3f(0.0); var al = 0.0;
      for (var m = 0; m < 3; m++) {
        if (ht[m] > 1e29 || al > 0.995) { break; }
        let k = hk[m]; let a = cAz[k];
        let d = vec3f(ce * cos(a), se, ce * sin(a));
        let tree = PX.p[cIdx[k]].c.w > 0.0;
        let cover = select(1.0, 0.63 * (1.0 - smoothstep(62.0, 100.0, ht[m])), tree);
        let w = (1.0 - al) * cCov[k] * cover;
        c += w * shadeHit(PX.p[cIdx[k]], C + d * ht[m], hn[m], d, ht[m]);
        al += w;
      }
      acc += vec4f(c, al);
    }
    acc /= f32(SUB);
    let o = HEAD + (b * AZ + wg.x) * 2u;
    OUT[o] = pack2x16float(acc.rg); OUT[o + 1u] = pack2x16float(acc.ba);
    if (acc.a > 0.002) { atomicMax(&topBin, b + 1u); }
  }
  workgroupBarrier();
  if (li == 0u) { OUT[1u + wg.x] = atomicLoad(&topBin); if (wg.x == 0u) { OUT[0] = n; } }
}`,cn=(e,t)=>`
@group(${e}) @binding(${t}) var<storage, read> SHM: array<u32>;
const SHM_AZ = ${Zt.az}; const SHM_NB = ${Zt.bins}u; const SHM_HEAD = ${Qt}u; const SHM_EMAX = ${(Zt.maxDeg*Math.PI/180).toFixed(6)};
fn shoreTexel(x: u32, b: u32, top: u32) -> vec4f {
  if (b >= top) { return vec4f(0.0); }
  let o = SHM_HEAD + (b * u32(SHM_AZ) + x) * 2u;
  return vec4f(unpack2x16float(SHM[o]), unpack2x16float(SHM[o + 1u]));
}
// the two columns round azimuth u (0–1) and their heads, once a pixel: every tap of the pixel shares them
struct ShoreCols { x0: u32, x1: u32, wx: f32, t0: u32, t1: u32 }
fn shoreCols(u: f32) -> ShoreCols {
  let fx = u * f32(SHM_AZ) - 0.5; let x0f = floor(fx);
  let x0 = u32((i32(x0f) + SHM_AZ) % SHM_AZ); let x1 = (x0 + 1u) % u32(SHM_AZ);
  return ShoreCols(x0, x1, fx - x0f, SHM[1u + x0], SHM[1u + x1]);
}
fn shoreAt(c: ShoreCols, e: f32) -> vec4f {
  if (e >= SHM_EMAX) { return vec4f(0.0); }
  let fb = sqrt(max(e, 0.0) / SHM_EMAX) * f32(SHM_NB - 1u);
  let b0 = u32(floor(fb)); let wb = fb - floor(fb);
  if (b0 >= max(c.t0, c.t1)) { return vec4f(0.0); }
  let b1 = min(b0 + 1u, SHM_NB - 1u);
  return mix(mix(shoreTexel(c.x0, b0, c.t0), shoreTexel(c.x1, b0, c.t1), c.wx), mix(shoreTexel(c.x0, b1, c.t0), shoreTexel(c.x1, b1, c.t1), c.wx), wb);
}`,ln=new Uint32Array(1);function un(e){return{buffer:e.createBuffer({label:`towns-mirror`,size:$t*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC})}}function dn({device:e,reg:t,graph:n,frameBGL:r,frameBG:i=null,U:a=null,frameStruct:o,sky:s,shadow:c,hdrTarget:l,msaa:u=1,depthFormat:d=`depth32float`,terrain:f,forest:p=null,mirror:m=null,phone:h=!1,far:g=!0,errors:_=[]}){let v=GPUShaderStage.VERTEX,y=GPUShaderStage.FRAGMENT,b=e.createBindGroupLayout({label:`towns-shore`,entries:[{binding:0,visibility:y,texture:{sampleType:`depth`}},{binding:1,visibility:y,sampler:{type:`comparison`}},{binding:2,visibility:y,buffer:{type:`uniform`}}]}),x=e.createBindGroup({layout:b,entries:[{binding:0,resource:c.view},{binding:1,resource:c.sampler},{binding:2,resource:{buffer:c.buffer}}]}),S=t.shader(`towns-shore`,Kt(o));t.add(`towns-shore`,{layout:e.createPipelineLayout({bindGroupLayouts:[r,s.skyBGL,b]}),vertex:{module:S,entryPoint:`vs`,buffers:[{arrayStride:Ut,attributes:[{shaderLocation:0,offset:0,format:`float32x3`},{shaderLocation:1,offset:12,format:`snorm8x4`},{shaderLocation:2,offset:16,format:`unorm8x4`}]},{arrayStride:Wt,stepMode:`instance`,attributes:[{shaderLocation:3,offset:0,format:`float32x4`},{shaderLocation:4,offset:16,format:`float32x4`},{shaderLocation:5,offset:32,format:`float32x4`},{shaderLocation:6,offset:48,format:`unorm8x4`}]}]},fragment:{module:S,entryPoint:`fs`,targets:[l]},primitive:{topology:`triangle-list`,cullMode:`back`,frontFace:`ccw`},depthStencil:{format:d,depthWriteEnabled:!0,depthCompare:`greater`},multisample:{count:u}});let C=e.createBindGroupLayout({label:`towns-shadow`,entries:[{binding:0,visibility:v,buffer:{type:`uniform`}}]}),w=e.createBindGroup({label:`towns-shadow`,layout:C,entries:[{binding:0,resource:{buffer:c.buffer}}]}),T=t.shader(`towns-shadow`,qt(o));t.add(`towns-shadow`,{layout:e.createPipelineLayout({bindGroupLayouts:[r,C]}),vertex:{module:T,entryPoint:`vs`,buffers:[{arrayStride:Ut,attributes:[{shaderLocation:0,offset:0,format:`float32x3`}]},{arrayStride:Wt,stepMode:`instance`,attributes:[{shaderLocation:3,offset:0,format:`float32x4`},{shaderLocation:4,offset:16,format:`float32x4`},{shaderLocation:5,offset:32,format:`float32x4`}]}]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:`depth32float`,depthWriteEnabled:!0,depthCompare:`less`}});let E=[],D=new Float64Array(20),O=GPUShaderStage.COMPUTE,k=!!(m&&i&&a),j=null,M=null,N=0,P=!0,F=new Float32Array(4+16*Zt.maxProxies),I=new Uint32Array(F.buffer),L=[NaN,0,NaN],R=[0],ee=null,z=null,B=h?null:p?.mirrorTrees,te=new Float64Array(48),V=new Float32Array(384),H,U={proxies:0,picked:0,repacks:0,trees:0};if(m&&i&&a){z=e.createBuffer({label:`towns-mirror-proxies`,size:F.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});let n=e.createBindGroupLayout({label:`towns-mirror`,entries:[{binding:0,visibility:O,texture:{}},{binding:1,visibility:O,texture:{}},{binding:2,visibility:O,sampler:{}},{binding:3,visibility:O,sampler:{}},{binding:4,visibility:O,texture:{sampleType:`depth`}},{binding:5,visibility:O,sampler:{type:`comparison`}},{binding:6,visibility:O,buffer:{type:`uniform`}},{binding:7,visibility:O,buffer:{type:`read-only-storage`}},{binding:8,visibility:O,buffer:{type:`storage`}},{binding:9,visibility:O,buffer:{type:`read-only-storage`}}]}),i=e.createSampler({magFilter:`linear`,minFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}),a=e.createSampler({magFilter:`linear`,minFilter:`linear`,addressModeU:`repeat`,addressModeV:`clamp-to-edge`});ee=e.createBindGroup({label:`towns-mirror`,layout:n,entries:[{binding:0,resource:s.textures.tT.createView()},{binding:1,resource:s.textures.tV.createView()},{binding:2,resource:i},{binding:3,resource:a},{binding:4,resource:c.view},{binding:5,resource:c.sampler},{binding:6,resource:{buffer:c.buffer}},{binding:7,resource:{buffer:z}},{binding:8,resource:{buffer:m.buffer}},{binding:9,resource:{buffer:B?.buffer??z}}]});let l=t.shader(`towns-mirror`,sn(o));t.add(`towns-mirror`,{layout:e.createPipelineLayout({bindGroupLayouts:[r,f.hbgl,n]}),compute:{module:l,entryPoint:`main`}})}let ne=!0,re=Object.fromEntries(Jt.map(e=>[e,1e9])),ie=h?Bt.phone:Bt.desktop,W={shadowDraws:0,bytes:0,shoreBytes:0,maskBytes:0,maskGpuBytes:0,land:!1,instances:0,verts:0,draws:0,drawn:0,triangles:0,ready:!1,maskReady:!1,loadMs:null,sets:[],log:[]},G=null,ae=null,K=null,oe=null,se=null,ce=null,le=0,ue=null,de=null,fe=[],pe=new Float64Array(20),me=null,he=performance.now();async function ge(e){let t=await fetch(e);if(!t.ok)throw Error(`towns: ${t.status} ${e}`);let n=new Uint8Array(await t.arrayBuffer());return W.bytes+=n.length,n}let _e=null,ve=[],ye=new Map,be=new Map;function xe(e){_e=Ie(e),Se()}function Se(){let t=ye.size?Me(_e,[...ye.values()]):_e;G=Yt(t);let n=(t,n,r)=>{let i=Math.max(16,Math.ceil(t.byteLength/4)*4),a=new Uint8Array(i);a.set(new Uint8Array(t.buffer,t.byteOffset,t.byteLength));let o=e.createBuffer({label:r,size:i,usage:n|GPUBufferUsage.COPY_DST});return e.queue.writeBuffer(o,0,a),o};ee&&(j=nn(t),M=new Float64Array(j.length/16),U.proxies=M.length,L[0]=NaN);for(let e of ve)e.destroy();ae=n(G.V,GPUBufferUsage.VERTEX,`towns-verts`),K=n(G.I,GPUBufferUsage.INDEX,`towns-index`),oe=n(G.inst,GPUBufferUsage.VERTEX,`towns-instances`),ve=[ae,K,oe],W.instances=t.instances,W.verts=G.V.byteLength/Ut,W.ready=!0}function Ce(t){ce=t,le=0,Ee!==se&&se?.destroy(),se=e.createBuffer({label:`towns-mask`,size:Math.ceil(t.byteLength/4)*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),W.maskGpuBytes=se.size}let we=e.createBuffer({label:`towns-mask-none`,size:16,usage:GPUBufferUsage.STORAGE}),Te=!0,Ee=null;function De(){W.maskReady=!0,ce=null;let e=Ee;Ee=se,Oe(Te),e&&e!==Ee&&setTimeout(()=>e.destroy(),1e3)}function Oe(e){if(Te=e,!Ee)return;let t=e?Ee:we;f.attach({towns:t}),p?.setTowns(t)}function ke(t=Vt){if(!ce)return 0;let n=Math.min(t,ce.byteLength-le),r=le+n>=ce.byteLength?Math.ceil(n/4)*4:n&-4,i=new Uint8Array(r);return i.set(ce.subarray(le,le+r)),e.queue.writeBuffer(se,le,i),le+=r,le>=ce.byteLength&&De(),r}n?.onBeforeSubmit(()=>{ce&&!f.queued&&ke()});function je(e=null){return me??=(async()=>{let t=g?It:Rt,[n,r]=await Promise.all([ge(t.shore.href),ge(t.mask.href)]);W.shoreBytes=n.length,W.maskBytes=r.length;let i=e=>e[0]===31&&e[1]===139?A(e):e,[a,o]=await Promise.all([i(n),i(r)]);(!e||await e)&&(xe(a),ue=o,Ce(o),W.loadMs=+(performance.now()-he).toFixed(1))})().catch(e=>{_.push(`towns: ${e?.message??e}`)})}let Ne=null,Pe=0;function q(){return g?de??=(async e=>{let[t]=await Promise.all([Ne??=ge(Lt.href),je()]);if(!ue||e!==Pe)return;let n=t[0]===31&&t[1]===139?await A(t):t;e===Pe&&(W.land=!0,Ce(Ae(ue,n)))})(Pe).catch(e=>{Ne=null,_.push(`towns land: ${e?.message??e}`)}):Promise.resolve()}function Le(){de&&(de=null,Pe++,W.land&&(W.land=!1,Ce(ue)))}function Re(e=[]){return Promise.all(e.filter(e=>Fe[e]&&zt[e]).map(e=>(be.has(e)||be.set(e,(async()=>{if(await je(),!_e)return;let t=await ge(zt[e].href);ye.set(e,Ie(await(e=>e[0]===31&&e[1]===139?A(e):e)(t))),Se(),W.sets=[...ye.keys()]})().catch(e=>{_.push(`towns: ${e?.message??e}`)})),be.get(e))))}return{stats:W,range:ie,get arrays(){return G},loadSets:Re,loadLand:q,dropLand:Le,get queued(){return!!ce},load:je,pump:ke,setMarks:Oe,setShadow(e){ne=!!e},mirrorStats:U,async readMirror(){if(!m)return null;let t=e.createBuffer({size:$t*4,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),n=e.createCommandEncoder();n.copyBufferToBuffer(m.buffer,0,t,0,$t*4),e.queue.submit([n.finish()]),await t.mapAsync(GPUMapMode.READ);let r=new Uint32Array(t.getMappedRange().slice(0));t.unmap(),t.destroy();let i=e=>{let t=e>>10&31,n=e&1023,r=e&32768?-1:1;return t===0?r*n*2**-24:t===31?NaN:r*(1+n/1024)*2**(t-15)};return{count:r[0],tops:r.slice(1,1+Zt.az),at:(e,t)=>{let n=Qt+(t*Zt.az+e)*2;return t>=r[1+e]?[0,0,0,0]:[i(r[n]&65535),i(r[n]>>>16),i(r[n+1]&65535),i(r[n+1]>>>16)]}}},setMirror(e){k=!!e&&!!ee},runMirror(n,r){k&&N>0&&G?(R[0]=a.byteOffset,n.setPipeline(t.get(`towns-mirror`)),n.setBindGroup(0,i,R),n.setBindGroup(1,f.heightsBindGroup),n.setBindGroup(2,ee),n.dispatchWorkgroups(Zt.az),r.dispatches++,P=!1):!P&&ee&&(e.queue.writeBuffer(m.buffer,0,ln),P=!0)},async prime(){for(await je();ce;)ke(1/0)},get maskBuffer(){return se},update(t,n){if(!G){W.draws=0;return}if(j&&(B?.source!==H||!(Math.hypot(t[0]-L[0],t[2]-L[2])<Zt.repackM))){L[0]=t[0],L[2]=t[2],H=B?.source;let n=on(H,t,te,V);N=rn(j,t,M,F,I,Zt.maxProxies-n),n&&F.set(V.subarray(0,n*en),4+N*en),N+=n,I[0]=N,U.trees=n,e.queue.writeBuffer(z,0,F.buffer,0,16+64*N),U.picked=N,U.repacks++}Xe(n,pe),Xt(G,t,pe,ie,fe);let r=0,i=0;for(let[e,,t]of fe){let n=G.ranges[e];r+=t,i+=t*(n.indices||n.verts)/3}W.draws=fe.length,W.drawn=r,W.triangles=Math.round(i)},shadowCaster:{draw(e,n){if(!G||!ne)W.shadowDraws=0;else if(Xe(c.matrix.vp,D),Xt(G,c.matrix.centre,D,re,E),W.shadowDraws=E.length,E.length){e.setBindGroup(1,w),e.setPipeline(t.get(`towns-shadow`)),e.setVertexBuffer(0,ae),e.setVertexBuffer(1,oe),e.setIndexBuffer(K,`uint16`);for(let[t,r,i]of E){let a=G.ranges[t];a.indices?e.drawIndexed(a.indices,i,a.firstIndex,a.baseVertex,r):e.draw(a.verts,i,a.baseVertex,r),n.calls++}}}},draw(e,n){if(G&&fe.length){e.setBindGroup(1,s.skyBG),e.setBindGroup(2,x),e.setPipeline(t.get(`towns-shore`)),e.setVertexBuffer(0,ae),e.setVertexBuffer(1,oe),e.setIndexBuffer(K,`uint16`);for(let[t,r,i]of fe){let a=G.ranges[t];a.indices?e.drawIndexed(a.indices,i,a.firstIndex,a.baseVertex,r):e.draw(a.verts,i,a.baseVertex,r),n.calls++}n.triangles+=W.triangles}}}}var fn=Object.freeze([600,85,12]),pn=Object.freeze([64,64,256]),mn=Object.freeze([0,4096,8192]),hn=Object.freeze([mn[2]+65536,mn[2]+65536+16384]),gn=(mn[2]+65536+32768)*4,_n=pn[0],vn=Object.freeze({a1:2.5,a2:1}),yn=Object.freeze([2*Math.PI/40,2*Math.PI/6,2*Math.PI/1]),bn=2*Math.PI/4,xn=(e,t,n=256,r=_n)=>r>=n?0:Math.floor(e/t*n)-r/2,Sn=Object.freeze({swell:Object.freeze([2,14]),chop:Object.freeze([-.4,2])}),Cn=.1;function wn({lengths:e=fn,n:t=256,wins:n=pn,offsets:r=mn,coarseOffsets:i=hn}={}){let a=e.length,o=[new Float32Array(gn),new Float32Array(gn)],s=[new Int32Array(a*2),new Int32Array(a*2)],c=[0,0],l=0,u=0,d=[0,0,0],f=e=>e-Math.floor(e);function p(r,i){l^=1;let d=o[l],f=s[l];d.set(r.subarray(0,d.length));let p=i?.cx??i?.[0]??0,m=i?.cz??i?.[1]??0;c[l]=i?.t??i?.[2]??0;for(let r=0;r<a;r++)f[r*2]=xn(p,e[r],t,n[r]),f[r*2+1]=xn(m,e[r],t,n[r]);u++}function m(a,c,u,d,p=l,m=!1){if(a>0){let e=vn.a1*Math.sin(.0419*u+.0113*c+1.3)+vn.a2*Math.sin(.113*c-.071*u+.7),t=vn.a1*Math.sin(.0377*c-.0097*u+.4)+vn.a2*Math.sin(.097*u+.083*c+2.1);c+=e,u+=t}let h=o[p],g=s[p];if(m&&a<2&&i){let n=e[a],r=t>>1,o=(c/n-Math.floor(c/n))*r-.25,s=(u/n-Math.floor(u/n))*r-.25,l=Math.floor(o),f=Math.floor(s),p=o-l,m=s-f,g=(l%r+r)%r,_=(g+1)%r,v=(f%r+r)%r,y=(v+1)%r,b=i[a]*4,x=b+(v*r+g)*4,S=b+(v*r+_)*4,C=b+(y*r+g)*4,w=b+(y*r+_)*4;for(let e=0;e<3;e++)d[e]=(h[x+e]*(1-p)+h[S+e]*p)*(1-m)+(h[C+e]*(1-p)+h[w+e]*p)*m;return!0}let _=e[a],v=n[a],y=f(c/_)*t-.5,b=f(u/_)*t-.5,x=Math.floor(y),S=Math.floor(b),C=y-x,w=b-S,T=g[a*2],E=g[a*2+1],D=((x-T)%t+t)%t,O=((x+1-T)%t+t)%t,k=((S-E)%t+t)%t,A=((S+1-E)%t+t)%t,j=D<v&&k<v,M=O<v&&k<v,N=D<v&&A<v,P=O<v&&A<v;if(!(j||P))return d[0]=d[1]=d[2]=0,!1;let F=r[a]*4,I=F+(A*v+O)*4,L=j?F+(k*v+D)*4:I,R=M?F+(k*v+O)*4:L,ee=N?F+(A*v+D)*4:L,z=P?I:L;for(let e=0;e<3;e++)d[e]=(h[L+e]*(1-C)+h[R+e]*C)*(1-w)+(h[ee+e]*(1-C)+h[z+e]*C)*w;return!0}let h=new Float64Array(a).fill(1),g=new Float64Array(a),_=new Float64Array(a);function v(e,t,n,r=h,i=l,o=!1){n[0]=n[1]=n[2]=0;for(let s=0;s<a;s++)r[s]>0&&(m(s,e,t,d,i,o),n[0]+=d[0]*r[s],n[1]+=d[1]*r[s],n[2]+=d[2]*r[s]);return n}let y=new Float64Array(a);function b(e){for(let t=0;t<a;t++)y[t]=e?.[t]??0}function x({depthM:e=0,filterM:t=0}={},n=g){for(let r=0;r<a;r++){let i=e>0?Math.exp(-yn[r]*e):1,a=r>=2?0:e>0?Math.exp(-bn*e):1;r===2&&(i*=0*Math.max(0,1-Math.max(0,t-.5)/1.5)),a*=Math.max(0,1-Math.max(0,t-.5)/6);let o=y[r];n[r]=o>0?Math.sqrt((1-o)*i*i+o*a*a):i}return n}let S=null;function C(e){S=typeof e==`function`?e:null}let w=[0,0,0],T=[0,0,0];function E(e,t,n){let r=!!n&&typeof n==`object`&&(n.depthM>0||n.filterM>0);if(!S)return r?x(n):h;if(S(e,t,_),r){x(n);for(let e=0;e<a;e++)_[e]*=g[e]}return _}function D(e,t,n,r,i=!1){let a=t,o=n;for(let s=0;s<3;s++)v(a,o,w,r,e,i),a=t-w[0],o=n-w[2];return v(a,o,w,r,e,i),w[1]}function O(e,t,n=null){let r=E(e,t,n),i=!!(n&&typeof n==`object`&&n.coarse),a=D(l,e,t,r,i),o=n&&typeof n==`object`?n.t:null;if(o==null||u<2)return a;let s=c[l]-c[l^1];if(!(s>.001))return a;let d=Math.max(-.1,Math.min(Cn,o-c[l]));return Math.abs(d)<1e-4?a:a+(a-D(l^1,e,t,r,i))/s*d}function k(e,t,n=null,r=[0,0]){if(r[0]=r[1]=0,u<2)return r;let i=c[l]-c[l^1];if(!(i>.001))return r;let a=E(e,t,n),o=e,s=t;for(let n=0;n<3;n++)v(o,s,w,a,l),o=e-w[0],s=t-w[2];return v(o,s,w,a,l),v(o,s,T,a,l^1),r[0]=(w[0]-T[0])/i,r[1]=(w[2]-T[2])/i,r}return{get field(){return o[l]},get origin(){return s[l]},lengths:e,wins:n,offsets:r,n:t,adopt:p,sampleDisp:m,displacementAt:v,heightAt:O,velocityAt:k,weightsFor:x,setBayShares:b,setGains:C,get t(){return c[l]},get tPrev(){return c[l^1]},get adopted(){return u}}}var Tn=9.81,En=Object.freeze({cx:4e3,cz:-15e3,extent:4e4,n:128,maskN:512,maxM:gt.fetchMaxM,rmax:20,turnRad:2*Math.PI/180}),Dn=Object.freeze({r:16,n:8,cellK:1.5,skipM:100}),On=Object.freeze(Array.from({length:Dn.n},(e,t)=>{let n=Math.sqrt((t+.5)/Dn.n),r=t*2.399963229728653;return Object.freeze([n*Math.cos(r),n*Math.sin(r)])}));function kn(e,t,n,r=e(t,n),i=Dn.r){if(r<=Sn.chop[0]||r>=Dn.skipM)return r;let a=Sn.swell[0],o=Sn.swell[1],s=0;for(let r of On)s+=Math.min(o,Math.max(a,e(t+r[0]*i,n+r[1]*i)));return s/On.length}function An(e,t=e,n=[0,0]){return n[1]=r(Sn.chop[0],Sn.chop[1],e),n[0]=r(Sn.swell[0],Sn.swell[1],t)*n[1],n}var jn=new Float32Array(1),Mn=new Uint32Array(jn.buffer);function Nn(e){jn[0]=e;let t=Mn[0],n=t>>>16&32768,r=t&8388607,i=(t>>>23&255)-112;if(i>=31)return n|31744;if(i<=0){if(i<-10)return n;let e=r|8388608,t=14-i;return n|e+(1<<t-1)>>t}let a=n|i<<10|r>>13;return r&4096&&a++,a}function Pn(e){let t=e&32768?-1:1,n=e>>10&31,r=e&1023;return n===0?t*r*2**-24:n===31?r?NaN:t*(1/0):t*(1+r/1024)*2**(n-15)}function Fn(e,t,n,i,a,o,s,c,l=at.v1){let u=gt.mouth,d=Math.max(e,.1),f=l.feel??dt,p=Math.min(Math.sqrt(Math.max(t,1)/Tn)*d*.0016,d*d*.21/Tn),m=s*((n-u.bx)*u.ax+(i-u.bz)*u.az<0?Math.exp(-Math.hypot(n-u.bx,i-u.bz)/u.decayM):1),h=Math.min(1.5,Math.sqrt(p*p+m*m)/Math.max(a,.001)),g=1-r(.35,.8,h),_=f[0]+(f[1]-f[0])*g,v=Math.min(1.4,p/Math.max(o,.001))*gt.bayGain;if(l.law){let e=Math.sqrt(1-g)*h*_,t=Math.sqrt(g)*h*Math.max(a,.001)/Math.max(o,.001)*_;return c[0]=e,c[1]=e,c[2]=e,c[3]=t,c}return c[0]=h*h*h*_,c[1]=h**1.6*(1-g)*_,c[2]=(1+.7*(1-Math.min(h,1)))*(1-g)*_,c[3]=g*v*_,c}function In({heightAt:e,field:t=En,st:n=at.v1}={}){let{cx:r,cz:i,extent:a,n:o,maskN:s,maxM:c}=t,l=new Uint8Array(s*s),u=new Float32Array(o*o),d=new Float32Array(o*o),f=new Uint16Array(o*o),p=new Float32Array(16),m=0,h=!1,g=!1,_=0,v=0,y=!1,b=null,x=0,S=0,C=a/s,w=(e,t)=>{let n=Math.floor(((e-r)/a+.5)*s),o=Math.floor(((t-i)/a+.5)*s);return n<0||o<0||n>=s||o>=s?1:l[o*s+n]};function T(e,t,n,r){if(w(e,t))return 0;for(let i=C;i<c;i+=C)if(w(e-n*i,t-r*i))return i;return c}let E=(e,t)=>(e+.5)/t*a-a/2;function D(n,a=1/0){let p=a;for(;!h&&p>0;){let t=i+E(m,s);for(let n=0;n<s;n++)l[m*s+n]=+(e(r+E(n,s),t)>=0);p-=s,++m>=s&&(h=!0,g=!1)}if(!h)return!1;let w=b==null||Math.abs(Math.atan2(Math.sin(n-b),Math.cos(n-b)))>=t.turnRad;if(!g&&w&&(g=!0,_=0,v=0,x=n),!g)return!1;let D=Math.cos(x),O=Math.sin(x),k=Math.max(1,c/C/4);for(;p>0&&_<o;){let e=i+E(_,o);for(;v<o&&p>0;v++,p-=k)d[_*o+v]=T(r+E(v,o),e,D,O);v>=o&&(v=0,_++)}if(_<o)return!1;for(let e=0;e<o*o;e++)f[e]=Nn(d[e]),u[e]=Pn(f[e]);return g=!1,y=!0,b=x,S++,!0}function O(){m=0,h=!1,g=!1,b=null}function k(e,t){let n=((e-r)/a+.5)*o-.5,s=((t-i)/a+.5)*o-.5,c=Math.max(0,Math.min(o-2,Math.floor(n))),l=Math.max(0,Math.min(o-2,Math.floor(s))),d=Math.max(0,Math.min(1,n-c)),f=Math.max(0,Math.min(1,s-l)),p=u[l*o+c],m=u[l*o+c+1],h=u[(l+1)*o+c],g=u[(l+1)*o+c+1];return(p*(1-d)+m*d)*(1-f)+(h*(1-d)+g*d)*f}let A=[0,0,0,0];function j({U:e,T:o,rL:s=1,rB:c=1,x:l,z:u}){let d=gt,f=ft(e,d.lakeFetchKm*1e3),m=ft(e,d.bayFetchKm*1e3),h=f*d.mouth.swell*Math.min(1,Math.max(0,(Math.max(e,.1)-9)/6)),g=rt(o),_=o.gL*s,v=o.gB*c;Fn(e,y?k(l,u):0,l,u,f,m,h,A,n),p[0]=e,p[1]=f,p[2]=m,p[3]=h;for(let e=0;e<3;e++){let t=g.L[e]*_*_,n=g.B[e]*v*v,r=Math.max(A[e]*A[e]*t+A[3]*A[3]*n,1e-30);p[4+e]=t/r,p[8+e]=n/r}return p[7]=+!!y,p[11]=t.rmax,p[12]=r,p[13]=i,p[14]=1/a,p[15]=+!!I.off,p}let M=[0,0,0,0],N=[0,0];function P(e,t,r,i,a=r){if(I.off)return i[0]=i[1]=i[2]=1,i.length>3&&(i[3]=1),i;An(r,a,N);let o=N[0],s=N[1],c=1,l=1,u=1;if(p[7]>.5){Fn(p[0],k(e,t),e,t,p[1],p[2],p[3],M,n);let r=M[3]*M[3],i=p[11];c=Math.min(Math.sqrt(M[0]*M[0]*p[4]+r*p[8]),i),l=Math.min(Math.sqrt(M[1]*M[1]*p[5]+r*p[9]),i),u=Math.min(Math.sqrt(M[2]*M[2]*p[6]+r*p[10]),i)}return i[0]=c*o,i[1]=l*s,i[2]=u*s,i.length>3&&(i[3]=s),i}function F(e,t,n,r){let i=e(t,n);return P(t,n,i,r,kn(e,t,n,i))}let I={field:t,mask:l,fetch:u,half:f,uniform:p,update:D,invalidate:O,fetchAt:k,setRef:j,gainsAt:P,gainsOver:F,land:w,off:!1,get ready(){return y},get version(){return S},get building(){return g||!h}};return I}var Ln=gt.mouth,Rn=(e,t=at.v1,n=t.feel??dt)=>`struct SeaField { a: vec4f, l: vec4f, b: vec4f, map: vec4f }
@group(2) @binding(${e}) var<uniform> SF: SeaField;
@group(2) @binding(${e+1}) var tFetch: texture_2d<f32>;
fn sfSmooth(a: f32, b: f32, x: f32) -> f32 { let t = clamp((x - a) / (b - a), 0.0, 1.0); return t * t * (3.0 - 2.0 * t); }
// v1's damping by depth (swell, chop): the long swell dies under 14 m of the bed it feels (sD: seaFeel in render/water.js,
// swellDepth's twin), the chop under 2 m of the point's depth (d), and the swell with it at the waterline (seaDampAt's twin)
fn seaDamp(d: f32, sD: f32) -> vec2f { let ch = sfSmooth(${Sn.chop[0].toFixed(1)}, ${Sn.chop[1].toFixed(1)}, d); return vec2f(sfSmooth(${Sn.swell[0].toFixed(1)}, ${Sn.swell[1].toFixed(1)}, sD) * ch, ch); }
fn seaGains(x: f32, z: f32, dmp: vec2f) -> vec4f { var s = vec3f(-1.0); return seaGainsShare(x, z, dmp, &s); }
// #56 M1: the same, and each displacement tile's share of the bay sim's energy here into *share (left as it was without a
// map): render/water.js draws the bay's slopes steeper (v1's BAY_SLOPE)
fn seaGainsShare(x: f32, z: f32, dmp: vec2f, share: ptr<function, vec3f>) -> vec4f {
  var r = vec3f(1.0);
  if (SF.l.w > 0.5) {
    let F = textureSampleLevel(tFetch, sRep, vec2f((x - SF.map.x) * SF.map.z + 0.5, (z - SF.map.y) * SF.map.z + 0.5), 0.0).r;
    let U = max(SF.a.x, 0.1);
    let loc = min(sqrt(max(F, 1.0) / ${Tn}) * U * 0.0016, U * U * ${(.21/Tn).toFixed(8)});
    let dm = vec2f(x - ${Ln.bx.toFixed(1)}, z - ${Ln.bz.toFixed(1)});
    var sw = SF.a.w; if (dm.x * ${Ln.ax} + dm.y * ${Ln.az} < 0.0) { sw *= exp(-length(dm) / ${Ln.decayM.toFixed(1)}); }
    let m = min(1.5, sqrt(loc * loc + sw * sw) / max(SF.a.y, 1e-3));
    let beta = 1.0 - sfSmooth(0.35, 0.8, m); let feel = ${n[0].toFixed(2)} + ${(n[1]-n[0]).toFixed(2)} * beta;
    let sB = min(1.4, loc / max(SF.a.z, 1e-3)) * ${gt.bayGain.toFixed(2)};
${t.law?`    let L = vec3f(sqrt(1.0 - beta) * m) * feel;   // the real sea: the fetch law's Hs here, split by energy (spectrum.js seaWeights)
    let Bw = sqrt(beta) * m * max(SF.a.y, 1e-3) / max(SF.a.z, 1e-3) * feel;`:`    let L = vec3f(m * m * m, pow(m, 1.6) * (1.0 - beta), (1.0 + 0.7 * (1.0 - min(m, 1.0))) * (1.0 - beta)) * feel;
    let Bw = beta * sB * feel;`}
    let eB = Bw * Bw * SF.b.xyz; let eT = L * L * SF.l.xyz + eB;
    r = min(sqrt(eT), vec3f(SF.b.w));
    *share = eB / max(eT, vec3f(1e-12));
  }
  return vec4f(r.x * dmp.x, r.y * dmp.y, r.z * dmp.y, dmp.y);
}`,Y=Object.freeze({onset:Pt,laneOnset:Nt,crest:[.3,.8],width:j.width,capOnset:j.onset,gain:.6,acrossM:2.2,alongM:30,warpM:70,warpAmp:6,warpRate:.004,evolve:.02,drift:.03,binDeg:10,binFade:[.35,.65],anchor:n.terrain.bayCentre,look:{extentM:256,ahead:.3,fade:[.78,.96]},albedo:.9,shade:[.8,.25],vis:{fp:[.3,.9],vy:[.025,.09]}});function zn(e,t,n,r){let i=Y.drift*Math.max(t,0)*Math.min(Math.max(r,0),1);return e[0]+=Math.cos(n)*i,e[1]+=Math.sin(n)*i,e}var Bn=e=>Number.isInteger(e)?`${e}.0`:String(e),Vn=`
fn spRot(x: u32, k: u32) -> u32 { return (x << k) | (x >> (32u - k)); }
fn spHash(x: i32, y: i32) -> u32 {
  let s = 0xdeadbeefu + (2u << 2u) + 13u;
  var a = s + bitcast<u32>(x); var b = s + bitcast<u32>(y); var c = s;
  c = (c ^ b) - spRot(b, 14u); a = (a ^ c) - spRot(c, 11u); b = (b ^ a) - spRot(a, 25u);
  c = (c ^ b) - spRot(b, 16u); a = (a ^ c) - spRot(c, 4u); b = (b ^ a) - spRot(a, 14u);
  c = (c ^ b) - spRot(b, 24u);
  return c;
}
fn spGrad(hh: u32, x: f32, y: f32) -> f32 {
  let h = hh & 7u; let u = select(y, x, h < 4u); let v = 2.0 * select(x, y, h < 4u);
  return select(u, -u, (h & 1u) != 0u) + select(v, -v, (h & 2u) != 0u);
}
fn spFade(t: f32) -> f32 { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
fn spNoise(p: vec2f) -> f32 {   // MaterialX's 2-D Perlin (v1's mx_noise_float)
  let fl = floor(p); let X = i32(fl.x); let Y = i32(fl.y); let fx = p.x - fl.x; let fy = p.y - fl.y;
  let u = spFade(fx); let v = spFade(fy);
  let a = spGrad(spHash(X, Y), fx, fy); let b = spGrad(spHash(X + 1, Y), fx - 1.0, fy);
  let c = spGrad(spHash(X, Y + 1), fx, fy - 1.0); let d = spGrad(spHash(X + 1, Y + 1), fx - 1.0, fy - 1.0);
  return 0.6616 * ((1.0 - v) * (a * (1.0 - u) + b * u) + v * (c * (1.0 - u) + d * u));
}
// v1's streakAt (src/wind-cues.js): the lanes along the wind, −1..1; drift: the lanes' drift so far (m, F.spume.zw). Two lane
// sets on fixed directions ${Y.binDeg}° apart, cross-faded by the local wind (laneAt above: no set turns, none sweeps)
fn spLaneBin(r: vec2f, a: f32, t: f32, drift: vec2f) -> f32 {
  let wd = vec2f(cos(a), sin(a));
  let q = r / ${Bn(Y.warpM)};
  let r2 = r + vec2f(spNoise(vec2f(q.x + t * ${Y.warpRate}, q.y)), spNoise(vec2f(q.y + 3.7, q.x - t * ${Y.warpRate}))) * ${Bn(Y.warpAmp)} - drift;
  let along = dot(r2, wd); let across = dot(r2, vec2f(-wd.y, wd.x));
  let ev = t * ${Y.evolve};
  let nA = spNoise(vec2f(across / ${Bn(Y.acrossM)} + ev, along / ${Bn(Y.alongM)}));
  let nB = spNoise(vec2f(across / ${Bn(Y.acrossM*.5)} + 7.3 - ev, along / ${Bn(Y.alongM*.5)} + 2.1));
  return nA * 1.5 + nB * 0.6;
}
fn spLane(xz: vec2f, U0: f32, travel: f32, t: f32, drift: vec2f) -> f32 {
  let U = max(U0, 0.1); let step = ${(Y.binDeg*Math.PI/180).toFixed(8)};
  let b = travel / step; let k = floor(b); let w1 = smoothstep(${Y.binFade[0]}, ${Y.binFade[1]}, b - k); let w0 = 1.0 - w1;
  let r = xz - vec2f(${Bn(Y.anchor[0])}, ${Bn(Y.anchor[1])});
  var v = 0.0;
  if (w0 > 0.0) { v += spLaneBin(r, k * step, t, drift) * w0; }
  if (w1 > 0.0) { v += spLaneBin(r, (k + 1.0) * step, t, drift) * w1; }
  v /= sqrt(w0 * w0 + w1 * w1);
  return clamp(v, -1.0, 1.0) * smoothstep(${Bn(Y.laneOnset[0])}, ${Bn(Y.laneOnset[1])}, U);
}
// v1's foam colour: albedo 0.9 under the sky's and the sun's light, shaded a little by the normal n against the sun s
fn spumeColour(n: vec3f, s: vec3f, eSky: vec3f, eSun: vec3f) -> vec3f {
  return ${Y.albedo} * (eSky + eSun) / PI * (${Y.shade[0]} + ${Y.shade[1]} * max(dot(n, s), 0.0));
}
// the footprint as v1 measures it (dist × the pixel's angle, 2 / (P11 × height), / √vy) and v1's laneVisibility × the look
// map's square (${Y.look.extentM} m round the point ${Y.look.ahead} × its side ahead of the camera; the view's forward is the reversed
// projection's w row of viewProj): 1 near, 0 where a lane would alias or past the map
fn v1Footprint(toEye: vec3f) -> f32 {
  let dist = length(toEye); let vy = toEye.y / max(dist, 1e-3);
  let p11 = length(vec3f(F.viewProj[0][1], F.viewProj[1][1], F.viewProj[2][1]));
  return dist * 2.0 / (p11 * F.res.y) / sqrt(max(vy, 0.02));
}
fn laneVisAt(rest: vec2f, toEye: vec3f, fpV: f32) -> f32 {
  let fw = vec2f(F.viewProj[0][3], F.viewProj[2][3]); let fl = max(length(fw), 1e-4);
  let d = rest - (F.cam.xz + fw / fl * ${Bn(Y.look.extentM*Y.look.ahead)});
  let rr = max(abs(d.x), abs(d.y)) / ${Bn(Y.look.extentM*.5)};
  let vy = toEye.y / max(length(toEye), 1e-3);
  return (1.0 - smoothstep(${Bn(Y.vis.fp[0])}, ${Bn(Y.vis.fp[1])}, fpV)) * smoothstep(${Y.vis.vy[0]}, ${Y.vis.vy[1]}, vy) * (1.0 - smoothstep(${Y.look.fade[0]}, ${Y.look.fade[1]}, rr));
}
// the spume: localU the local wind (m/s), crest v1's breaking 0..1, lane the lanes as drawn (signed); F.spume.y: on (the A/B)
fn spumeOf(localU: f32, crest: f32, lane: f32) -> f32 {
  return smoothstep(${Bn(Y.onset[0])}, ${Bn(Y.onset[1])}, localU) * F.spume.y * max(lane, 0.0) * smoothstep(${Bn(Y.crest[0])}, ${Bn(Y.crest[1])}, crest) * ${Bn(Y.gain)};
}`,Hn=Object.freeze({eye:Object.freeze([40,160]),patchM:1100,warpM:2600,warpAmp:600,alongM:650,acrossM:170,meander:220,lane:.3,patch:.7,graze:Object.freeze([.08,.4]),pawGraze:Object.freeze([.15,.5]),gain:1,slick:Object.freeze([.4,.85]),slickM:.5,fpLane:Object.freeze([30,80]),drop:Object.freeze([pt.shelfM,pt.deepM]),cover:.6,dropTint:Object.freeze([2.6,14,4.2]),deep:Object.freeze([60,300]),deepTint:Object.freeze([2,11,3.6]),tone:.2,sheen:.3,gustEdgeM:60}),Un=Hn,Wn=Y.binDeg*Math.PI/180,Gn=.85,Kn=e=>Number.isInteger(e)?`${e}.0`:String(e),qn=e=>`vec3f(${e.map(Kn).join(`, `)})`,Jn=e=>`
// the lake from above (render/waterAir.js): the eye's share, the wind's slicks and lanes, the body seen from above
fn awHash(x: i32, y: i32) -> f32 {
  var h = (bitcast<u32>(x) * 0x8da6b343u) ^ (bitcast<u32>(y) * 0xd8163841u);
  h = (h ^ (h >> 15u)) * 0x2c1b3c6du; h = h ^ (h >> 12u);
  return f32(h >> 8u) * ${(2/16777215).toPrecision(9)} - 1.0;
}
fn awNoise(p: vec2f) -> f32 {
  let fl = floor(p); let X = i32(fl.x); let Y = i32(fl.y); let t = p - fl;
  let u = t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
  return mix(mix(awHash(X, Y), awHash(X + 1, Y), u.x), mix(awHash(X, Y + 1), awHash(X + 1, Y + 1), u.x), u.y) * ${Kn(Gn)};
}
fn awEye() -> f32 { return select(0.0, smoothstep(${Kn(Un.eye[0])}, ${Kn(Un.eye[1])}, F.cam.y), suOn(${e}u)); }
fn awBin(q: vec2f, a: f32, mw: f32) -> f32 {
  let wd = vec2f(cos(a), sin(a));
  let along = dot(q, wd); let across = dot(q, vec2f(-wd.y, wd.x)) + mw * ${Kn(Un.meander)};
  return awNoise(vec2f(across / ${Kn(Un.acrossM)}, along / ${Kn(Un.alongM)})) * 1.6;
}
// the field: −1 slick .. 1 lane ('patch' is a WGSL keyword)
fn awField(xz: vec2f, travel: f32, drift: vec2f, fp: f32, vy: f32) -> f32 {
  let q = xz - vec2f(${Kn(Y.anchor[0])}, ${Kn(Y.anchor[1])}) - drift;
  let g = smoothstep(${Kn(Un.graze[0])}, ${Kn(Un.graze[1])}, vy);
  let lk = (1.0 - smoothstep(${Kn(Un.fpLane[0])}, ${Kn(Un.fpLane[1])}, fp)) * g;
  let pk = (1.0 - smoothstep(${Kn(4*Un.fpLane[0])}, ${Kn(4*Un.fpLane[1])}, fp)) * smoothstep(${Kn(Un.pawGraze[0])}, ${Kn(Un.pawGraze[1])}, vy);
  let mw = awNoise(q / ${Kn(Un.warpM)} + vec2f(0.0, 4.1));
  let paws = awNoise((q + vec2f(mw, -mw) * ${Kn(Un.warpAmp)}) / ${Kn(Un.patchM)} + vec2f(11.3, 5.9)) * 1.5;
  var lanes = 0.0;
  if (lk > 0.0) {
    let step = ${Wn.toFixed(8)};
    let b = travel / step; let k = floor(b); let w1 = smoothstep(${Y.binFade[0]}, ${Y.binFade[1]}, b - k); let w0 = 1.0 - w1;
    if (w0 > 0.0) { lanes += awBin(q, k * step, mw) * w0; }
    if (w1 > 0.0) { lanes += awBin(q, (k + 1.0) * step, mw) * w1; }
    lanes /= sqrt(w0 * w0 + w1 * w1);
  }
  return clamp(lanes * ${Kn(Un.lane)} * lk + paws * ${Kn(Un.patch)} * pk, -1.0, 1.0);
}
fn awRough(fl: f32) -> f32 { return exp2(${Kn(Un.gain)} * fl) * (1.0 - ${Kn(1-Un.slickM)} * smoothstep(${Kn(Un.slick[0])}, ${Kn(Un.slick[1])}, -fl)); }
fn awTint(d: f32) -> vec3f { return mix(${qn(Un.dropTint)}, ${qn(Un.deepTint)}, smoothstep(${Kn(Un.deep[0])}, ${Kn(Un.deep[1])}, d)); }
// the tone of a roughness multiplier m (the field's own and the wakes'): rough water darker from above, a slick silvery (airToneOf)
fn awToneOf(m: f32) -> f32 { return 1.0 - ${Kn(Un.tone)} * clamp(log2(m) / ${Kn(Un.gain)}, -1.0, 1.0); }
// the mirror over rough or glassy water: rough water's facets see a wide cone of the sky (toward its mean, eSky / π), glassy water's
// the mirror's own ray (away from the mean)
fn awSheen(sky: vec3f, eSky: vec3f, m: f32, k: f32) -> vec3f { let f = (m - 1.0) / (m + 1.0) * k * ${Kn(Un.sheen)}; return max(sky + (eSky / 3.14159265 - sky) * f, sky * 0.5); }
// the gust contour's widening from above (× the pixel's) at a footprint fp m: the edge eases over gustEdgeM m (airGustSoft)
fn awGustSoft(fp: f32) -> f32 { return max(${Kn(Un.gustEdgeM)} / max(fp, 0.05), 1.0); }
// the bed's own column tint at a depth (airBedTint), in the water's units (the bed's column takes the frame's keep past the shelf,
// the water's colour takes it at the end)
fn awBedTint(d: f32, keep: f32) -> vec3f { return mix(${qn(it.map(e=>+e.toFixed(4)))} / keep, vec3f(1.0), smoothstep(${Kn(pt.shelfM)}, ${Kn(pt.deepM)}, d)); }
// the light's path per metre of depth down the refracted sun and up the refracted view (render/bed.js: the bed's column, 1 − e^(−K path))
fn awPath(vy: f32, sy: f32) -> f32 {
  let n2 = ${Kn(+(vt*vt).toFixed(6))};
  return 1.0 / max(sqrt(1.0 - (1.0 - vy * vy) / n2), 0.05) + 1.0 / max(sqrt(1.0 - (1.0 - sy * sy) / n2), 0.1);
}
// the body's cover over the bed's column at a depth (laid over the drop-off)
fn awCover(d: f32) -> f32 { return ${Kn(Un.cover)} * smoothstep(${Kn(Un.drop[0])}, ${Kn(Un.drop[1])}, d); }
`;function Yn(e,t,n,r,i,a){if(r!==0||!ge(e))return`water`;let o=e.view,s=e.layout.offsets;if(!H(e,n))return`water`;let c=o[s.cam+1];return c<=Hn.eye[0]&&(t===Se||t===(Se&~B.air))?`water-day`:t!==Se||c<Hn.eye[1]||i||!Number.isFinite(c)?`water`:he(e)&&(!a||a.simple)?`water-noon`:`water-air`}function Xn(e,t,n){let r=e.group(`water-alt`),i=N(n).replace(/\b(NU\.p\.x|CL\.f\.w)\b/g,`0.0`).replaceAll(`u32(SU.hs.w)`,Se+`u`);for(let n of[`water-day`,`water-air`,`water-noon`]){let r=n!==`water-day`,a=i.replaceAll(`= awEye();`,r?`= 1.0;`:`= 0.0;`);n===`water-noon`&&(a=te(a).replace(/\bWAKEU\.(cr\.w|vs\.w|cr2\.w|lee\.x)\b/g,`0.0`));let o=e.shader(n,r?a.replaceAll(`SH[0] != 0u`,`false`):a);e.add(n,{...t,vertex:{...t.vertex,module:o},fragment:{...t.fragment,module:o}})}e.group(r)}var Zn=Object.freeze({boats:8,points:16,stepM:25,stepS:20,layBack:3,slickW:3,slickGrow:.06,slickLife:200,slickM:.45,slickV:Object.freeze([.4,4]),armK:.354,armW:2.5,armGrow:.12,armLife:35,armV:Object.freeze([.8,4]),armM:1.7,bowLife:6,bowV:Object.freeze([2,8]),bow:.75,washW:1.4,washGrow:.3,washLife:6,washV:Object.freeze([3,8]),wash:.85,washAft:Object.freeze([.3,1]),bowOut:Object.freeze([1,3]),breakM:40,breakK:Object.freeze([.6,.5]),crestM:Object.freeze([6,1.8]),crestA:Object.freeze([.5,.75]),crest:.65,foamEdge:.22,foamTop:.9,laceM:.8,lace:.3,breakAge:Object.freeze([10,90])}),X=Zn,Qn=1+X.boats+X.boats*X.points,$n=Qn*16,er=(e,t)=>Math.max(X.slickW+X.slickGrow*Math.min(e,3*X.slickLife),e<3*X.armLife?X.armK*t*e+X.armW+X.armGrow*e:0);function tr(e,t,n=new Float32Array(Qn*4)){n.fill(0);let r=Math.min(e.length,X.boats);n[0]=r;for(let i=0;i<r;i++){let{pts:r,n:a}=e[i],o=1/0,s=1/0,c=-1/0,l=-1/0;for(let e=0;e<X.points;e++){let u=(1+X.boats+i*X.points+e)*4;if(e>=a){n[u+2]=-1;continue}let d=r[4*e],f=r[4*e+1],p=Math.max(0,t-r[4*e+2]),m=r[4*e+3],h=er(p,m);n[u]=d,n[u+1]=f,n[u+2]=p,n[u+3]=m,o=Math.min(o,d-h),s=Math.min(s,f-h),c=Math.max(c,d+h),l=Math.max(l,f+h)}let u=(1+i)*4;n[u]=o,n[u+1]=s,n[u+2]=c,n[u+3]=l}return n}function nr(e){let t=e.createBuffer({label:`far-wake`,size:$n,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),n=new Float32Array(Qn*4),r=!1;return{buffer:t,put(i,a){tr(i,a,n),e.queue.writeBuffer(t,0,n),r=!0},off(){r&&=(n.fill(0),e.queue.writeBuffer(t,0,n,0,4),!1)}}}var Z=e=>Number.isInteger(e)?`${e}.0`:String(e),rr=(e,t)=>`
struct FarWake { r: array<vec4f, ${Qn}> }
@group(${e}) @binding(${t}) var<uniform> FWK: FarWake;
// the white at a strength c where the crests are n (foamOf)
fn fwFoamOf(c: f32, n: f32) -> f32 { return c * smoothstep(1.0 - n - ${Z(X.foamEdge)}, 1.0 - n + ${Z(X.foamEdge)}, ${Z(X.foamTop)} * c); }
// the boats' wakes at a rest point (render/farWake.js): the slick, the V's arms and the white water (0..1 each)
fn fwAt(xz: vec2f) -> vec3f {
  var o = vec3f(0.0); var broken = -1.0; var crest = 1.0; var cn = 1.0; var ln = 1.0;
  let n = i32(FWK.r[0].x);
  for (var i = 0; i < n; i++) {
    let bb = FWK.r[1 + i];
    if (xz.x < bb.x || xz.y < bb.y || xz.x > bb.z || xz.y > bb.w) { continue; }
    if (broken < 0.0) {
      broken = clamp(0.5 - awNoise(xz / ${Z(X.breakM)}) * 1.1, 0.0, 1.0);
      cn = clamp(0.5 + awNoise(xz / ${Z(X.crestM[0])} + vec2f(5.1, 2.3)) * ${Z(X.crestA[0])} + awNoise(xz / ${Z(X.crestM[1])} + vec2f(1.7, 8.2)) * ${Z(X.crestA[1])}, 0.0, 1.0);
      crest = 1.0 - ${Z(X.crest)} * (1.0 - cn);
      ln = clamp(cn + ${Z(X.lace)} * awNoise(xz / ${Z(X.laceM)} + vec2f(3.3, 6.1)), 0.0, 1.0);
    }
    var best = 1e9; var bt = 0.0; var bv = 0.0;
    let base = ${1+X.boats} + i * ${X.points};
    for (var k = 0; k < ${X.points-1}; k++) {
      let a = FWK.r[base + k]; let c = FWK.r[base + k + 1];
      if (c.z < 0.0) { break; }
      let ab = c.xy - a.xy; let p = xz - a.xy;
      let h = clamp(dot(p, ab) / max(dot(ab, ab), 1e-4), 0.0, 1.0);
      let d = length(p - ab * h);
      if (d < best) { best = d; bt = mix(a.z, c.z, h); bv = mix(a.w, c.w, h); }
    }
    let w = ${Z(X.slickW)} + ${Z(X.slickGrow)} * bt;
    let slick = smoothstep(${Z(X.slickV[0])}, ${Z(X.slickV[1])}, bv) * exp(-bt / ${Z(X.slickLife)}) * (1.0 - smoothstep(0.4 * w, w, best));
    let off = ${Z(X.armK)} * bv * bt; let band = 1.0 - smoothstep(0.0, ${Z(X.armW)} + ${Z(X.armGrow)} * bt, abs(best - off));
    let arms = smoothstep(${Z(X.armV[0])}, ${Z(X.armV[1])}, bv) * exp(-bt / ${Z(X.armLife)}) * band * crest;
    let bow = smoothstep(${Z(X.bowV[0])}, ${Z(X.bowV[1])}, bv) * exp(-bt / ${Z(X.bowLife)}) * pow(band, 4.0) * smoothstep(${Z(X.bowOut[0])}, ${Z(X.bowOut[1])}, off);
    let wash = exp(-bt / ${Z(X.washLife)}) * smoothstep(${Z(X.washV[0])}, ${Z(X.washV[1])}, bv) * smoothstep(${Z(X.washAft[0])}, ${Z(X.washAft[1])}, bt)
      * (1.0 - smoothstep(0.4, 1.0, best / (${Z(X.washW)} + ${Z(X.washGrow)} * bt)));
    let br = broken * smoothstep(${Z(X.breakAge[0])}, ${Z(X.breakAge[1])}, bt);
    let wh = max(fwFoamOf(bow, ln) * ${Z(X.bow)}, fwFoamOf(wash, ln) * ${Z(X.wash)});
    o = max(o, vec3f(slick * (1.0 - ${Z(X.breakK[0])} * br), arms * (1.0 - ${Z(X.breakK[1])} * br), wh));
  }
  return o;
}
// the roughness the wakes leave: the slick's calm, the arms' chop
fn fwRough(fw: vec3f) -> f32 { return mix(1.0, ${Z(X.slickM)}, fw.x) * (1.0 + ${Z(X.armM-1)} * fw.y); }
`,ir=Object.freeze({onset:[11,16],storm:.7,stormU:[5,9],gust:1.4,speed:.5,speed2:.72,scale:[1/34,1/5.5],scale2:[1/21,1/3.6],wisp:[.45,.8],lod:3,lace:.43,laceGain:4,mean:.22,far:[.4,2.5],crest:.55,tau:.2,slant:.3,max:.25,binDeg:10,binFade:[.35,.65],albedo:.85}),ar=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function or(e,t,n,r,i=ir){let a=Math.min(Math.max(r,0),1),o=i.speed*Math.max(t,0)*a;return e[0]+=Math.cos(n)*o,e[1]+=Math.sin(n)*o,e}function sr(e,t,n,r){return e>=12?0:ar(-5,1,t)*(1-ar(4,14,t))*(1-ar(3,10,n))*(1-r)}function cr({rung:e=1,reduced:t=!1,flag:n=null}={}){return n===!1||n===0||n===`0`?0:n===!0||n===1||n===`1`?1:t?0:Math.max(0,Math.min(1,e??0))}function lr(e,t){return e??t??`0`}var ur=e=>e.toFixed(6),dr=(e=!1)=>`
// --- the spray mist (v2/sim/mist.js MIST): wisps of the blurred lace stretched along the wind, drifting with it ---
const MI_ON = vec2f(${ur(ir.onset[0])}, ${ur(ir.onset[1])}); const MI_STORM = ${ur(ir.storm)}; const MI_SU = vec2f(${ur(ir.stormU[0])}, ${ur(ir.stormU[1])});
const MI_GUST = ${ur(ir.gust)}; const MI_BIN = ${ur(ir.binDeg*Math.PI/180)}; const MI_FADE = vec2f(${ur(ir.binFade[0])}, ${ur(ir.binFade[1])});
const MI_SC = vec2f(${ur(ir.scale[0])}, ${ur(ir.scale[1])}); const MI_SC2 = vec2f(${ur(ir.scale2[0])}, ${ur(ir.scale2[1])});
const MI_LOD = ${ur(ir.lod)}; const MI_LACE = ${ur(ir.lace)}; const MI_GAIN = ${ur(ir.laceGain)};   // the lace's level, its mean there, the contrast
const MI_RATE2 = ${ur(ir.speed2/ir.speed-1)};   // the second layer runs ahead of the first by this share of its drift
const MI_WISP = vec2f(${ur(ir.wisp[0])}, ${ur(ir.wisp[1])}); const MI_MEAN = ${ur(ir.mean)}; const MI_FAR = vec2f(${ur(ir.far[0])}, ${ur(ir.far[1])});
const MI_CREST = ${ur(ir.crest)}; const MI_TAU = ${ur(ir.tau)}; const MI_SLANT = ${ur(ir.slant)}; const MI_MAX = ${ur(ir.max)}; const MI_ALB = ${ur(ir.albedo)};
// the weight before the pattern (sim/mist.js mistWeight): the onset on the local wind, the outflow's share, the gust
fn mistWeight(U: f32, storm: f32, gust: f32) -> f32 {
  let k = max(smoothstep(MI_ON.x, MI_ON.y, U), storm * MI_STORM * smoothstep(MI_SU.x, MI_SU.y, U));
  return k * (1.0 + MI_GUST * clamp(gust - 1.0, 0.0, 1.0));
}
// one layer of wisps along the wind's travel ang (rad): the baked foam lace (the slope array's last layer) read at a coarse
// level of its mips, where its cells blur into soft blobs, stretched along the wind: one bilinear tap, no noise maths (v1's
// Perlin cost 1–1.5 ms at 2560 x 1600); far, the level follows the footprint (the mips average it: no sparkle); the two nearest
// fixed directions cross-faded (one tap inside a bin), so a shift never swings the far wisps sideways
fn mistLayer(p: vec2f, ang: f32, sc: vec2f, off: vec2f, fp: f32, salt: f32) -> f32 {
  let fb = ang / MI_BIN; let fk = floor(fb); let w1 = smoothstep(MI_FADE.x, MI_FADE.y, fb - fk); let w0 = 1.0 - w1;
  let lod = max(MI_LOD, log2(max(fp * sc.y * 256.0, 1e-6)));
  var st = 0.0;
  for (var j = 0; j < 2; j++) {
    let wj = select(w0, w1, j == 1);
    if (wj > 0.0) {
      let a = (fk + f32(j)) * MI_BIN; let wd = vec2f(cos(a), sin(a)); let u = p - off;
      let q = vec2f(dot(u, wd), dot(u, vec2f(-wd.y, wd.x))) * sc + salt;
      st += (textureSampleLevel(tSlope, sRep, q, FOAM_LAYER, lod).r - MI_LACE) * wj;
    }
  }
  return 0.5 + MI_GAIN * st / sqrt(w0 * w0 + w1 * w1);
}
// the share of the pixel the mist covers: p the water's rest frame (m), ang the local wind's travel, k the weight (mistWeight ×
// the level), crest 0..1 the big waves' crest here, fp the footprint (m), vy the view's height (|V.y|)
fn mistCover(p: vec2f, ang: f32, k: f32, crest: f32, fp: f32, vy: f32) -> f32 {
  ${e?`let pat = mistLayer(p, ang, MI_SC, F.mist.zw, fp, 0.0);`:`let pat = 0.6 * mistLayer(p, ang, MI_SC, F.mist.zw, fp, 0.0) + 0.4 * mistLayer(p, ang, MI_SC2, F.mist.zw * (1.0 + MI_RATE2), fp, 13.7);`}
  let wisp = mix(smoothstep(MI_WISP.x, MI_WISP.y, pat), MI_MEAN, smoothstep(MI_FAR.x, MI_FAR.y, fp));   // far: its mean (no sparkle)
  let dens = k * wisp * ((1.0 - MI_CREST) + MI_CREST * crest);
  return min(1.0 - exp(-dens * MI_TAU / (vy + MI_SLANT)), MI_MAX);
}
// the light the mist scatters: the sky's and a forward lobe of the sun (bright looking toward it), the overcast's grey in a storm
fn mistColour(eSky: vec3f, sunPerp: vec3f, s: vec3f, V: vec3f) -> vec3f {
  let fwd = pow(clamp(dot(s, -V), 0.0, 1.0), 6.0);
  let c = MI_ALB * (eSky + sunPerp * (0.25 + 1.6 * fwd)) / PI;
  return mix(c, stormMurkColour() * 0.8, F.storm.x * F.storm.z);
}
`,fr=Object.freeze({x0:-2304,z0:-1792,w:2816,h:1792,texel:2,tile:16,dLo:.35,dHi:2.5,dMin:.05,band:Object.freeze([-3.6,1.25]),tauStep:.016,tauOff:64,islet:64,rayL:50,rayStep:3,rayBand:300,kappaMax:1/25,sweeps:16,emit:Object.freeze({depth:[.12,1.1],beta:.22,fade:.5,every:1})}),pr=fr.tile*fr.tile,mr=9.81,hr=Object.freeze({dIn:3.5,landMax:1.2,ampK:.5,second:.45,gamma:.42,breakLo:.85,breakAmp:Object.freeze([.05,.1]),whiteWind:Object.freeze([3.2,5.2]),lee:.12,group:Object.freeze([.55,.45]),crest:Object.freeze([.09,.8]),steep:1,runup:Object.freeze([.02,.6]),dryS:5,wetDark:.42,spray:Object.freeze({windLo:8.5,windHi:12,amp:.09,range:160,maxTiles:32,perEmitter:4,maxInstances:12288}),range:1400,phone:Object.freeze({second:!1,lean:!1,spray:!1,lace:!1})});function gr(e,t){let n=Math.max(e,.5),r=mr*Math.max(t,100)/(n*n);return Math.min(8,Math.max(.9,n/(3.5*mr)*r**.33))}function _r(e,t=fr.dLo,n=fr.dHi){let r=1/Math.sqrt(mr*t),i=1/Math.sqrt(mr*n);return Math.min(1,Math.max(0,(e/mr-r)/(i-r)))}var vr=e=>e-Math.floor(e);function yr(e,t){let n=vr(e*.1031),r=vr(t*.1031),i=vr(e*.1031),a=n*(r+33.33)+r*(i+33.33)+i*(n+33.33);return n+=a,r+=a,i+=a,vr((n+r)*i)}var br=e=>Math.max(1,Math.round(Math.max(1,e)*2)/2);function xr({U:e,travelRad:t,shapeKm:n=6}){let i=gr(br(e),n*1e3),a=2*Math.PI/i,o=a*1.28;return t=Math.round(t*50)/50,{T:i,w0:a,w1:o,f0:_r(a),f1:_r(o),dirX:Math.cos(t),dirZ:Math.sin(t),spray:r(hr.spray.windLo,hr.spray.windHi,e),white:r(hr.whiteWind[0],hr.whiteWind[1],e)}}function Sr(e){let t=e.head,n=t.tile,r=[],i=new Uint32Array(t.nTiles),a=new Uint16Array(t.nTiles);for(let o=0;o<t.tilesZ;o++)for(let s=0;s<t.tilesX;s++){let c=e.index[o*t.tilesX+s];if(!c)continue;let l=(c-1)*pr;i[c-1]=r.length;for(let t=0;t<n;t++)for(let i=0;i<n;i++){if(!e.mask[l+t*n+i])continue;let a=s*n+i,c=o*n+t,u=(i+yr(a*1.7,c*2.3))/n,d=(t+yr(a*3.1+5,c*.7))/n;r.push((Math.min(65535,Math.round(u*65535))|Math.min(65535,Math.round(d*65535))<<16)>>>0)}a[c-1]=r.length-i[c-1]}return e.emitT=i,e.emitN=a,e.emit=Uint32Array.from(r),e.head.nEmit=r.length,e}function Cr(e,t,n,r){for(let i=0;i<t;i++)for(let t=0;t<n;t++)for(let a=0;a<n;a++){let o=i*n*n+t*n+a,s=a>0?e[o-1]:0,c=t>0?e[o-n]:0,l=a>0&&t>0?e[o-n-1]:0,u=a>0&&t>0?s+c-l:a>0?s:c;e[o]=e[o]+u&r}return e}function wr(e){let t=e instanceof Uint8Array?e:new Uint8Array(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength);if(n.getUint32(0,!0)!==826692438)throw Error(`shore: not a VSF1 file`);let r={x0:n.getFloat32(8,!0),z0:n.getFloat32(12,!0),texel:n.getFloat32(16,!0),tile:n.getUint32(20,!0),tilesX:n.getUint32(24,!0),tilesZ:n.getUint32(28,!0),nTiles:n.getUint32(32,!0),nEmit:n.getUint32(36,!0),dLo:n.getFloat32(40,!0),dHi:n.getFloat32(44,!0),tauStep:n.getFloat32(48,!0),tauOff:n.getFloat32(52,!0)},i=r.nTiles*pr,a=r.tile,o=64,s=new Uint16Array(r.tilesX*r.tilesZ);for(let e=0;e<s.length;e++)s[e]=n.getUint16(o,!0),o+=2;let c=[];for(let e=0;e<2;e++){let e=new Uint16Array(i);for(let n=0;n<i;n++)e[n]=t[o+n]|t[o+i+n]<<8;o+=2*i,c.push(Cr(e,r.nTiles,a,65535))}let l=()=>{let e=Cr(t.slice(o,o+i),r.nTiles,a,255);return o+=i,e},u=l(),d=l(),f=l(),p=l(),m=l();return Sr({head:r,index:s,tau0:c[0],tau1:c[1],angle:u,rt:d,beta:f,fade:p,mask:m})}function Tr(e){let t=e.tilesX*e.tilesZ,n=e.nTiles*pr,r=176+Math.ceil(t/2),i=r+2*n,a=i+2*e.nTiles;return{index:176,data:r,tileEmit:i,emit:a,words:a+e.nEmit}}function Er(e){let t=e.head,n=Tr(t),r=new Uint32Array(n.words),i=new Float32Array(r.buffer);i[160]=t.x0,i[161]=t.z0,i[162]=1/t.texel,i[163]=t.texel,r[164]=t.tilesX,r[165]=t.tilesZ,r[166]=n.index,r[167]=n.data,i[168]=t.tauStep,i[169]=t.tauOff,r[170]=n.tileEmit,r[171]=n.emit,r[172]=t.nTiles;for(let t=0;t<e.index.length;t++)r[n.index+(t>>1)]|=e.index[t]<<(t&1)*16;let a=t.nTiles*pr;for(let t=0;t<a;t++)r[n.data+2*t]=e.tau0[t]|e.tau1[t]<<16,r[n.data+2*t+1]=e.angle[t]|e.rt[t]<<8|e.beta[t]<<16|e.fade[t]<<24>>>0;for(let i=0;i<t.nTiles;i++)r[n.tileEmit+2*i]=e.emitT[i],r[n.tileEmit+2*i+1]=e.emitN[i];return r.set(e.emit,n.emit),r}function Dr(e){let t=e?.headers?.get?.(`content-encoding`),n=Number(e?.headers?.get?.(`content-length`));return!t&&n>0?n:null}async function Or(e,t=null,{everyMs:n=100,now:r=()=>performance.now()}={}){let i=Dr(e);if(!t||!e.body?.getReader){let n=new Uint8Array(await e.arrayBuffer());return t?.(n.length,i),n}let a=e.body.getReader(),o=[],s=0,c=-1/0;for(t(0,i);;){let{done:e,value:l}=await a.read();if(e)break;o.push(l),s+=l.length;let u=r();u-c>=n&&(c=u,t(s,i))}if(t(s,i),o.length===1)return o[0];let l=new Uint8Array(s),u=0;for(let e of o)l.set(e,u),u+=e.length;return l}var kr=new URL(`https://cdn.jsdelivr.net/gh/lucid-lake/velia@1b529f5b7a6c5092804797aa32bbb6479c4b72bf/v2/assets/shore/shore.vsf.gz`),Ar=Object.freeze({bay:kr,"south-lake":new URL(`https://cdn.jsdelivr.net/gh/lucid-lake/velia@1b529f5b7a6c5092804797aa32bbb6479c4b72bf/v2/assets/shore/shore-south.vsf.gz`),"tahoe-west":new URL(`https://cdn.jsdelivr.net/gh/lucid-lake/velia@1b529f5b7a6c5092804797aa32bbb6479c4b72bf/v2/assets/shore/shore-rubicon.vsf.gz`),"tahoe-city":new URL(`https://cdn.jsdelivr.net/gh/lucid-lake/velia@1b529f5b7a6c5092804797aa32bbb6479c4b72bf/v2/assets/shore/shore-tahoecity.vsf.gz`),"incline-village":new URL(`https://cdn.jsdelivr.net/gh/lucid-lake/velia@1b529f5b7a6c5092804797aa32bbb6479c4b72bf/v2/assets/shore/shore-incline.vsf.gz`),"sand-harbor":new URL(`https://cdn.jsdelivr.net/gh/lucid-lake/velia@1b529f5b7a6c5092804797aa32bbb6479c4b72bf/v2/assets/shore/shore-sandharbor.vsf.gz`),"zephyr-cove":new URL(`https://cdn.jsdelivr.net/gh/lucid-lake/velia@1b529f5b7a6c5092804797aa32bbb6479c4b72bf/v2/assets/shore/shore-zephyr.vsf.gz`)}),jr=e=>Ar[e]??kr,Mr=4<<20,Nr=Object.freeze({bay:Mr,"south-lake":8<<20}),Pr=e=>Nr[e]??4194304,Fr=Object.freeze({on:0,w0:1,w1:2,f0:3,f1:4,dirX:5,dirZ:6,spray:7,hsBay:8,parts:9,white:10,near:16,nearN:16,nearI:17,list:18}),Ir=Object.freeze({second:1,lean:2,lace:4}),Lr=(e,t=!1)=>`
@group(2) @binding(${e}) var<storage, read> SH: array<u32>;
const SH_H = 160u;
const SH_DIN = ${hr.dIn.toFixed(2)}; const SH_LAND = ${hr.landMax.toFixed(2)}; const SH_G = 9.81;
const SH_AMP = ${hr.ampK.toFixed(3)}; const SH_SECOND = ${hr.second.toFixed(3)}; const SH_GAMMA = ${hr.gamma.toFixed(3)};
const SH_BLO = ${hr.breakLo.toFixed(3)}; const SH_BA0 = ${hr.breakAmp[0].toFixed(4)}; const SH_BA1 = ${hr.breakAmp[1].toFixed(4)};
const SH_CRS = ${hr.crest[0].toFixed(3)}; const SH_CRK = ${hr.crest[1].toFixed(3)}; const SH_LEE = ${hr.lee.toFixed(3)}; const SH_GR0 = ${hr.group[0].toFixed(3)}; const SH_GR1 = ${hr.group[1].toFixed(3)};
const SH_STEEP = ${hr.steep.toFixed(3)}; const SH_R0 = ${hr.runup[0].toFixed(3)}; const SH_R1 = ${hr.runup[1].toFixed(3)};
const SH_DRY = ${hr.dryS.toFixed(2)}; const SH_DMIN = ${fr.dMin.toFixed(3)}; const SH_Q6 = 63.0;
fn shF(i: u32) -> f32 { return bitcast<f32>(SH[i]); }
fn shOn() -> bool { return SH[0] != 0u; }
fn shPart(bit: u32) -> bool { return (SH[${Fr.parts}u] & bit) != 0u; }
// Ultra's hash12 and value noise (sim/shoreField.js hash12, vnoise)
fn shHash(p: vec2f) -> f32 { var p3 = fract(vec3f(p.x, p.y, p.x) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
fn shNoise(p: vec2f) -> f32 {
  let i = floor(p); let f = p - i; let u = f * f * (3.0 - 2.0 * f);
  return mix(mix(shHash(i), shHash(i + vec2f(1.0, 0.0)), u.x), mix(shHash(i + vec2f(0.0, 1.0)), shHash(i + vec2f(1.0, 1.0)), u.x), u.y);
}
fn shPhase(xz: vec2f) -> f32 { return shNoise(xz * 0.011) * 7.0 + shNoise(xz * 0.031 + 7.0) * 2.2; }
fn shGroup(xz: vec2f, t: f32) -> f32 { return SH_GR0 + SH_GR1 * shNoise(vec2f(xz.x * 0.012 + t * 0.061, xz.y * 0.012 - t * 0.047)); }
fn shExpo(dir: vec2f) -> f32 { return SH_LEE + (1.0 - SH_LEE) * smoothstep(-0.2, 0.7, dot(dir, vec2f(shF(${Fr.dirX}u), shF(${Fr.dirZ}u)))); }
struct ShTex { t0: f32, t1: f32, dir: vec2f, rt: f32, beta: f32, fade: f32 }
// one texel of the field into o (weight w); w back if the texel's tile is kept, else 0
fn shTexel(i: i32, j: i32, o: ptr<function, ShTex>, w: f32) -> f32 {
  if (i < 0 || j < 0 || w <= 0.0) { return 0.0; }
  let ti = u32(i) >> 4u; let tj = u32(j) >> 4u;
  if (ti >= SH[SH_H + 4u] || tj >= SH[SH_H + 5u]) { return 0.0; }
  let cell = tj * SH[SH_H + 4u] + ti;
  let slot = (SH[SH[SH_H + 6u] + (cell >> 1u)] >> ((cell & 1u) * 16u)) & 0xffffu;
  if (slot == 0u) { return 0.0; }
  let k = SH[SH_H + 7u] + 2u * ((slot - 1u) * ${pr}u + (u32(j) & 15u) * 16u + (u32(i) & 15u));
  let a = SH[k]; let b = SH[k + 1u];
  let ang = f32(b & 255u) * ${(2*Math.PI/256).toFixed(8)};
  (*o).t0 += w * f32(a & 0xffffu); (*o).t1 += w * f32(a >> 16u);
  (*o).dir += w * vec2f(cos(ang), sin(ang));
  (*o).rt += w * f32((b >> 8u) & 255u); (*o).beta += w * f32((b >> 16u) & 255u); (*o).fade += w * f32(b >> 24u);
  return w;
}
// the field at xz, bilinear over the kept texels (sim/shoreField.js sampleShore); fade 0 where there is none
fn shoreTex(xz: vec2f) -> ShTex {
  var o: ShTex;
  let g = (xz - vec2f(shF(SH_H), shF(SH_H + 1u))) * shF(SH_H + 2u) - 0.5;
  let gi = floor(g); let f = g - gi; let i0 = vec2i(gi);
  var ws = shTexel(i0.x, i0.y, &o, (1.0 - f.x) * (1.0 - f.y));
  ws += shTexel(i0.x + 1, i0.y, &o, f.x * (1.0 - f.y));
  ws += shTexel(i0.x, i0.y + 1, &o, (1.0 - f.x) * f.y);
  ws += shTexel(i0.x + 1, i0.y + 1, &o, f.x * f.y);
  if (ws < 1e-3) { o.fade = 0.0; return o; }
  let iw = 1.0 / ws; let st = shF(SH_H + 8u); let off = shF(SH_H + 9u);
  o.t0 = o.t0 * iw * st - off; o.t1 = o.t1 * iw * st - off;
  o.dir = o.dir / max(length(o.dir), 1e-4);
  o.rt = 0.3 + o.rt * iw / SH_Q6 * 2.2; o.beta = o.beta * iw / SH_Q6 * 0.5; o.fade = o.fade * iw / 255.0 * min(ws, 1.0);
  return o;
}
struct ShW { disp: vec3f, slope: vec2f, foam: f32, breaking: f32, lip: f32, residual: f32, a0: f32, k0: f32, w0: f32, ph0: f32, dir: vec2f }
// the shore trains (sim/shoreField.js shoreWaves): xz the rest point, d the bed's depth (m), hs the sea's Hs here (m), t (s)
fn shoreWaves(xz: vec2f, d: f32, hs: f32, t: f32, tx: ShTex) -> ShW {
  var o: ShW;
  if (tx.fade <= 0.0 || d > SH_DIN) { return o; }
  let dir = tx.dir; o.dir = dir;
  let expo = shExpo(dir);
  // the trains feel the bed only shoreward of half the sea's deep-water wavelength (a light wind's short sea shoals in a narrow
  // band at the beach, never as rings across a wide shelf), and never past SH_DIN
  let wl = shF(${Fr.w0}u); let dOut = min(SH_DIN, PI * SH_G / max(wl * wl, 1e-3));
  let env = (1.0 - smoothstep(dOut * 0.45, dOut, d)) * smoothstep(-0.05, 0.08, d) * smoothstep(0.1, 0.45, tx.fade);
  if (env <= 0.0) { return o; }
  let group = shGroup(xz, t); let np = shPhase(xz);
  var pinch = 0.85;
  let nTr = ${t?`1u`:`select(1u, 2u, shPart(1u))`};
  for (var i = 0u; i < nTr; i++) {
    let w = select(shF(${Fr.w1}u), shF(${Fr.w0}u), i == 0u); let fm = select(shF(${Fr.f1}u), shF(${Fr.f0}u), i == 0u);
    let tau = mix(tx.t0, tx.t1, fm);
    let dCap = SH_G / (w * w);
    let cel = sqrt(SH_G * min(max(d, SH_DMIN), dCap));
    let k = w / cel;
    let L0 = 2.0 * PI * SH_G / (w * w);
    let green = min(1.6, max(1.0, pow(max(d, 0.05) / (0.06 * L0), -0.25)));
    let crest = 1.0 - SH_CRK * (1.0 - smoothstep(0.25, 0.7, shNoise(vec2f(xz.x * SH_CRS + t * 0.05, xz.y * SH_CRS + f32(i) * 13.0))));   // a wind sea's crests are short
    let aFree = SH_AMP * hs * select(SH_SECOND, 1.0, i == 0u) * env * expo * group * tx.rt * green * crest;
    let amax = SH_GAMMA * max(d, 0.0) * select(0.5, 1.0, i == 0u);
    let a = min(aFree, amax);
    let ph = w * (tau + t) + np * select(1.37, 1.0, i == 0u) + f32(i) * 2.1;
    let c = clamp(0.5 + 0.5 * cos(ph), 0.0, 1.0); let s = sin(ph);   // clamped: a GPU's cos may pass −1 at the trough, and pow() of a negative is NaN
    let cp = pow(c, 0.6);
    let gam = aFree / max(SH_GAMMA * max(d, 0.01), 1e-4);
    let cycle = floor((ph + PI) / (2.0 * PI));
    let early = shNoise(vec2f(xz.x * 0.06 + cycle * 7.3, xz.y * 0.06 + cycle * 3.1 + f32(i) * 31.0));
    let breaking = smoothstep(SH_BLO + 0.1 * early, 1.0 + 0.25 * early, gam) * smoothstep(SH_BA0, SH_BA1, a) * shF(${Fr.white}u);
    let xi = min(tx.beta, 0.5) / sqrt(max(2.0 * a, 1e-3) / L0);
    let plunge = smoothstep(0.35, 0.6, xi) * (1.0 - smoothstep(2.5, 3.5, xi));
    let surge = smoothstep(2.5, 4.0, xi);
    var pitch = 0.0;
    ${t?``:`if (i == 0u && shPart(2u)) { pitch = 2.0 * SH_STEEP * a * smoothstep(1.0, 1.25, gam) * (1.0 - smoothstep(1.6, 2.4, gam)) * plunge; }`}
    pitch = min(pitch, 0.35 / (1.08 * k));
    pinch -= 1.08 * pitch * k;
    let qak = min(pinch, SH_STEEP * a * k * 8.0); pinch -= qak;
    let c5 = c * c * c * c * c;
    o.disp.y += a * (2.0 * cp * c - 0.78);
    let push = (qak / k) * s + pitch * c5 * c;
    o.disp.x += dir.x * push; o.disp.z += dir.y * push;
    o.slope += dir * (a * k * 1.6 * cp * s / max(1.0 - qak * cos(ph) + 3.0 * pitch * k * c5 * s, 0.2));
    let psi = ph + PI - 2.0 * PI * floor((ph + PI) / (2.0 * PI)) - PI;
    o.foam += breaking * (1.0 - 0.8 * surge) * smoothstep(-0.45, 0.0, psi) * exp(-max(psi, 0.0) * 0.8);
    if (i == 0u) {
      o.a0 = a; o.k0 = k; o.w0 = w; o.ph0 = ph; o.breaking = breaking * (1.0 - surge);
      o.lip = o.breaking * c5 * (1.0 - smoothstep(-0.2, 0.6, psi)) * plunge;
      let ph2 = ph - 2.0 * PI * floor(ph / (2.0 * PI));
      o.residual = smoothstep(1.0, 1.8, gam) * smoothstep(SH_BA0, SH_BA1, a) * shF(${Fr.white}u) * (0.3 + 0.45 * exp(-ph2 * 0.4)) * (1.0 - surge);
    }
  }
  return o;
}
// the swash on the sand (sim/shoreField.js swash): g the ground over the lake (m); x the film (m), y the bore's edge, z the wet,
// w the run-up (m)
fn swashAt(xz: vec2f, g: f32, hs: f32, t: f32, tx: ShTex) -> vec4f {
  if (tx.fade <= 0.0 || g < -0.3 || g > SH_LAND) { return vec4f(0.0); }
  let w0 = shF(${Fr.w0}u);
  let H0 = 2.0 * SH_AMP * hs * shExpo(tx.dir) * shGroup(xz, t);
  let L0 = 2.0 * PI * SH_G / (w0 * w0); let b = clamp(tx.beta, 0.02, 0.3);
  let HL = sqrt(max(H0 * L0, 0.0));
  let R = min(SH_R1, 0.75 * (0.35 * b * HL + 0.5 * sqrt(H0 * L0 * (0.563 * b * b + 0.004)))) * smoothstep(0.1, 0.45, tx.fade);
  if (R < SH_R0) { return vec4f(0.0, 0.0, 0.0, R); }
  if (g > R) { return vec4f(0.0, 0.0, 0.5 * (1.0 - smoothstep(R, 1.5 * R, g)), R); }
  let s = fract((w0 * t + shPhase(xz)) / (2.0 * PI));
  let eta = R * select(cos((s - 0.3) / 0.7 * 1.5707963), sin(s / 0.3 * 1.5707963), s < 0.3);
  let th = eta - g;
  var edge = 0.0; if (s < 0.35) { edge = smoothstep(-0.01, 0.0, th) * (1.0 - smoothstep(0.0, 0.04, th)); }
  let sPass = 0.3 + 0.7 * acos(clamp(g / R, 0.0, 1.0)) / 1.5707963;
  let dry = select(s + 1.0 - sPass, s - sPass, s > sPass) * 2.0 * PI / w0;
  return vec4f(max(th, 0.0), edge, select(exp(-dry / SH_DRY), 1.0, th > 0.0), R);
}`,Rr=`
const SH_DIN = ${hr.dIn.toFixed(2)}; const SH_LAND = ${hr.landMax.toFixed(2)};
fn shOn() -> bool { return false; }
struct ShTex { t0: f32, t1: f32, dir: vec2f, rt: f32, beta: f32, fade: f32 }
fn shoreTex(xz: vec2f) -> ShTex { var o: ShTex; return o; }
struct ShW { disp: vec3f, slope: vec2f, foam: f32, breaking: f32, lip: f32, residual: f32, a0: f32, k0: f32, w0: f32, ph0: f32, dir: vec2f }
fn shoreWaves(xz: vec2f, d: f32, hs: f32, t: f32, tx: ShTex) -> ShW { var o: ShW; return o; }
fn swashAt(xz: vec2f, g: f32, hs: f32, t: f32, tx: ShTex) -> vec4f { return vec4f(0.0); }
fn shPart(bit: u32) -> bool { return false; }
fn shF(i: u32) -> f32 { return 0.0; }`,zr=e=>`${e}
@group(0) @binding(0) var<uniform> F: Frame;
${ye}
${xe}
${Ce}
${Re(3)}
${We}
${Lr(0)}
const PER = ${hr.spray.perEmitter}u;
struct PV { @builtin(position) pos: vec4f, @location(0) uv: vec2f, @location(1) alpha: f32, @location(2) light: vec3f, @location(3) seed: f32 }
@vertex fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> PV {
  var o: PV; o.pos = vec4f(2.0, 2.0, 2.0, 1.0); o.alpha = 0.0;
  let e = ii / PER; let j = ii % PER;
  // the near tile this emitter is in (the CPU's list: its place, first emitter, count, the instances before it)
  let n = SH[${Fr.nearN}u];
  var tIx = 0u; var found = false;
  for (var q = 0u; q < ${hr.spray.maxTiles}u; q++) {
    if (q >= n) { break; }
    let b = ${Fr.list}u + q * 4u;
    if (e >= SH[b + 3u] && e < SH[b + 3u] + SH[b + 2u]) { tIx = q; found = true; break; }
  }
  if (!found) { return o; }
  let b = ${Fr.list}u + tIx * 4u; let ij = SH[b]; let first = SH[b + 1u]; let local = e - SH[b + 3u];
  let w = SH[SH[SH_H + 11u] + first + local];   // the emitter: x, z in its tile (u16 of the tile's side each)
  let tw = shF(SH_H + 3u) * 16.0;
  let ex = vec2f(shF(SH_H), shF(SH_H + 1u)) + (vec2f(f32(ij & 0xffffu), f32(ij >> 16u)) + vec2f(f32(w & 0xffffu), f32(w >> 16u)) / 65535.0) * tw;
  let toE = ex - F.cam.xz;
  if (dot(toE, toE) > ${(hr.spray.range*hr.spray.range).toFixed(1)}) { return o; }
  let t = F.cam.w;
  let d = -terrainHeight(ex.x, ex.y);
  let tx = shoreTex(ex);
  let s = shoreWaves(ex, d, shF(${Fr.hsBay}u), t, tx);
  let a = s.a0; let k = max(s.k0, 1e-3); let wv = max(s.w0, 1e-3);
  let strength = s.breaking * smoothstep(${hr.spray.amp.toFixed(3)}, ${(hr.spray.amp*2.5).toFixed(3)}, a) * shF(${Fr.spray}u);
  if (strength <= 0.01) { return o; }
  let r1 = shHash(vec2f(f32(e) * 0.37 + f32(j) * 7.1, 3.3)); let r2 = shHash(vec2f(f32(j) * 1.9 + 2.0, f32(e) * 0.13));
  let psi = s.ph0 + PI - 2.0 * PI * floor((s.ph0 + PI) / (2.0 * PI)) - PI;
  let age = psi / wv - r1 * 0.3;
  let life = 0.6 + 1.0 * r2;
  if (age < 0.0 || age > life) { return o; }
  let KD = 1.9; let ex2 = (1.0 - exp(-KD * age)) / KD;
  let c = wv / k;
  let side = vec2f(-s.dir.y, s.dir.x) * (fract(r1 * 31.7) - 0.5) * 1.2;
  let xz = ex + side + s.dir * c * (0.25 + 0.45 * fract(r2 * 17.3)) * ex2;
  let vy = (1.0 + 2.6 * fract(r1 * 7.9)) * sqrt(a);
  let y = 1.1 * a + (vy + SH_G / KD) * ex2 - SH_G * age / KD;
  if (y < -0.2) { return o; }
  let size = (0.05 + 0.35 * age) * (0.6 + 0.8 * fract(r2 * 5.3)) * sqrt(a / 0.3);
  let p = vec3f(xz.x, y, xz.y);
  let toP = p - F.cam.xyz; let dist = length(toP); let vd = toP / max(dist, 1e-3);
  let right = normalize(cross(vd, vec3f(0.0, 1.0, 0.0)) + vec3f(1e-4, 0.0, 0.0)); let up = cross(right, vd);
  var cs = array<vec2f, 6>(vec2f(-1.0, -1.0), vec2f(1.0, -1.0), vec2f(-1.0, 1.0), vec2f(-1.0, 1.0), vec2f(1.0, -1.0), vec2f(1.0, 1.0));
  let q = cs[vi];
  o.pos = F.viewProj * vec4f(p + (right * q.x + up * q.y) * size, 1.0);
  o.uv = q;
  let mu = dot(vd, normalize(F.sun.xyz)); let g = 0.6;
  let phase = (1.0 - g * g) / (4.0 * PI * pow(1.0 + g * g - 2.0 * g * mu, 1.5));
  var Tair = vec3f(1.0); let inS = aerialParts(o.pos.xy, p, &Tair);
  o.light = 0.9 * (LIGHT.sun.rgb * (0.25 + 1.6 * phase) + LIGHT.sky.rgb * 1.1) / PI * Tair;
  o.seed = r1;
  o.alpha = strength * 0.55 * smoothstep(0.0, 0.1, age) * pow(1.0 - age / life, 1.5) * smoothstep(-0.2, 0.15, y)
          * (1.0 - smoothstep(${(hr.spray.range*.7).toFixed(1)}, ${hr.spray.range.toFixed(1)}, dist)) * smoothstep(2.5, 8.0, dist);
  return o;
}
@fragment fn fs(v: PV) -> @location(0) vec4f {
  let r = length(v.uv);
  let n = shNoise(v.uv * 2.3 + v.seed * 17.0) * 0.6 + shNoise(v.uv * 5.1 + v.seed * 5.0) * 0.4;
  let al = clamp((1.0 - smoothstep(0.35, 1.0, r)) * (0.55 + 0.6 * n), 0.0, 1.0) * v.alpha;
  return vec4f(v.light * al, al);
}`;function Br({device:e,reg:t,frameBGL:n,frameBG:r,U:i,frameStruct:a,sky:o,terrainBGL:s,hdrTarget:c,msaa:l=1,depthFormat:u=`depth32float`,on:d=!0,sea:f=ht,file:p=kr,cap:m=Mr}){let h=ct(f),g=!1,_=e.createBuffer({label:`shore-field`,size:m,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),v=new Uint32Array(160),y=new Float32Array(v.buffer),b={ready:!1,bytes:0,words:0,tiles:0,emitters:0,on:!1,near:0,sprayInstances:0,loadMs:null,inView:0,nearestM:null},x=null,S=null,C=null,w=null,T=d,E=new Float64Array(20),D=performance.now(),O=GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,k=e.createBindGroupLayout({label:`shore-spray`,entries:[{binding:0,visibility:O,buffer:{type:`read-only-storage`}}]}),j=e.createBindGroup({layout:k,entries:[{binding:0,resource:{buffer:_}}]}),M={color:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`},alpha:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`}};{let r=t.shader(`shore-spray`,zr(a));t.add(`shore-spray`,{layout:e.createPipelineLayout({bindGroupLayouts:[n,o.skyBGL,k,s]}),vertex:{module:r,entryPoint:`vs`},fragment:{module:r,entryPoint:`fs`,targets:[{...c,blend:M}]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:u,depthWriteEnabled:!1,depthCompare:`greater`},multisample:{count:l}})}e.queue.writeBuffer(_,0,v);function N(t){x=wr(t),Tr(x.head);let n=Er(x);if(n.byteLength>m)throw Error(`shore: ${n.byteLength} B over the buffer's ${m}`);e.queue.writeBuffer(_,640,n.buffer,640,n.byteLength-640);let r=x.head,i=r.texel*r.tile;S=new Uint16Array(r.nTiles*2),C=new Float32Array(r.nTiles*2);for(let e=0;e<r.tilesZ;e++)for(let t=0;t<r.tilesX;t++){let n=x.index[e*r.tilesX+t];n&&(S[2*(n-1)]=t,S[2*(n-1)+1]=e,C[2*(n-1)]=r.x0+(t+.5)*i,C[2*(n-1)+1]=r.z0+(e+.5)*i)}b.ready=!0,b.words=n.length,b.tiles=r.nTiles,b.emitters=r.nEmit,b.loadMs=+(performance.now()-D).toFixed(1)}let P=null;async function F(){return w??=(async()=>{let e=await fetch(p.href);if(!e.ok)throw Error(`shore: ${e.status}`);let t=await Or(e,(e,t)=>{P=[e,t]});b.bytes=t.length,N(t[0]===31&&t[1]===139?await A(t):t)})()}let I=new Float32Array(hr.spray.maxTiles),L=new Int32Array(hr.spray.maxTiles),R=e=>ft(e,gt.bayFetchKm*1e3)*h.bayHs;function ee({eye:t,viewProj:n,wind:r}){let i=T&&!!x,a=0,o=1/0,s=0;if(i){Xe(n,E);let e=x.head,r=e.texel*e.tile*.5,s=r*1.4143,c=hr.range*hr.range,l=hr.spray.range+s;for(let e=0;e<I.length;e++)I[e]=1/0,L[e]=-1;for(let n=0;n<e.nTiles;n++){let e=C[2*n],i=C[2*n+1],s=e-t[0],u=i-t[2],d=s*s+u*u;if(d>c||!Ne(E,e-r,-2,i-r,e+r,3,i+r))continue;a++;let f=Math.sqrt(d);if(f<o&&(o=f),f<l&&x.emitN[n]>0){let e=I.length-1;if(f>=I[e])continue;for(;e>0&&I[e-1]>f;)I[e]=I[e-1],L[e]=L[e-1],e--;I[e]=f,L[e]=n}}i=a>0}if(b.on=i,b.inView=a,b.nearestM=Number.isFinite(o)?+o.toFixed(1):null,v[Fr.on]=+!!i,i){let e=xr({U:r.speedMs,travelRad:r.travelRad,fetchM:r.fetchM??gt.bayFetchKm*1e3,shapeKm:h.bayShapeKm});y[Fr.w0]=e.w0,y[Fr.w1]=e.w1,y[Fr.f0]=e.f0,y[Fr.f1]=e.f1,y[Fr.dirX]=e.dirX,y[Fr.dirZ]=e.dirZ,y[Fr.spray]=g?0:e.spray,y[Fr.hsBay]=R(r.speedMs),y[Fr.white]=e.white,v[Fr.parts]=g?0:Ir.second|Ir.lean|Ir.lace;let t=0;if(y[Fr.spray]>0)for(let e=0;e<I.length;e++){let n=L[e];if(n<0)break;let r=Math.min(x.emitN[n],Math.floor(hr.spray.maxInstances/hr.spray.perEmitter)-t);if(r<=0)break;let i=Fr.list+s*4;v[i]=(S[2*n]|S[2*n+1]<<16)>>>0,v[i+1]=x.emitT[n],v[i+2]=r,v[i+3]=t,t+=r,s++}v[Fr.nearN]=s,v[Fr.nearI]=t*hr.spray.perEmitter}b.near=s,b.sprayInstances=i?v[Fr.nearI]:0,e.queue.writeBuffer(_,0,v)}return{buffer:_,stats:b,load:F,update:ee,land:N,progress:()=>P?.[1]>0?{done:P[0],total:P[1],unit:`bytes`}:null,get field(){return x},async prime(){await F()},get on(){return T},set on(e){T=!!e},setLite(e){g=!!e},layoutEntry:e=>({binding:e,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:`read-only-storage`}}),entry:e=>({binding:e,resource:{buffer:_}}),readWGSL:(e,t)=>Lr(e,t),drawSpray(e,n,a){g||!b.sprayInstances||t.has&&!t.has(`shore-spray`)||(e.setPipeline(t.get(`shore-spray`)),e.setBindGroup(0,r,[i.byteOffset]),e.setBindGroup(1,o.skyBG),e.setBindGroup(2,j),e.setBindGroup(3,a),e.draw(6,b.sprayInstances),n.calls++)}}}var Vr=Object.freeze({res:512,size:[128,1024],fade:[.3,.45],decay:.4,growth:1,freshDecay:1.6,drift:.03,cap:1.6,streak:[.035,.11],binDeg:10,binFade:[.35,.65],film:.35,gain:3}),Hr=Vr.res,Ur=e=>Number.isInteger(e)?`${e}.0`:String(e),Wr=e=>`${e}
struct FoamU { lv: array<vec4i, 2>, p: vec4f, d: vec4f }   // lv: each level's centre texel (x, z) and last frame's; p: dt, decay, growth, fresh decay; d: drift x, z (m/s), cap
@group(1) @binding(0) var tDisp: texture_2d_array<f32>;
@group(1) @binding(1) var sRep: sampler;
@group(1) @binding(2) var<uniform> SU: Surf;
@group(1) @binding(3) var<uniform> FU: FoamU;
@group(1) @binding(4) var<storage, read> prevB: array<u32>;
@group(1) @binding(5) var<storage, read_write> dstB: array<u32>;
const RES = ${Hr}; const SIZE0 = ${Ur(Vr.size[0])}; const SIZE1 = ${Ur(Vr.size[1])};
fn wrapI(i: i32) -> i32 { return ((i % RES) + RES) % RES; }
fn prevAt(l: u32, g: vec2i) -> vec2f { return unpack2x16float(prevB[l * u32(RES * RES) + u32(wrapI(g.y) * RES + wrapI(g.x))]); }
@compute @workgroup_size(8, 8, 1)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= u32(RES) || id.y >= u32(RES)) { return; }
  let l = id.z; let sn = FU.lv[l]; let ts = select(SIZE0, SIZE1, l == 1u) / f32(RES);
  let lo = sn.xy - vec2i(RES / 2);
  let g = vec2i(lo.x + wrapI(i32(id.x) - lo.x), lo.y + wrapI(i32(id.y) - lo.y));   // the world texel this slot holds now
  let p = (vec2f(g) + 0.5) * ts;
  // v2's whitecap density here (render/water.js fs: the 12 m tile's fold cells, steepened by the long tiles'), over the texel's footprint
  let w = warpOf(p.x, p.y);
  var jacL = 1.0;
  for (var c = 0u; c < 2u; c++) {
    let L = F.water[c]; var xz = p; if (c > 0u) { xz += w; }
    jacL = min(jacL, textureSampleLevel(tDisp, sRep, xz / L, i32(c), log2(max(ts * 256.0 / L, 1.0))).w);
  }
  let fc = foldCells(p + w, F.water[2], 2, vec2f(ts, 0.0), vec2f(0.0, ts), 1.0, F.cam.w);
  var inject = capDens(fc.x, fc.y, jacL, SU.share.w);   // the fs's own rule: the long folds steepen the 12 m cells', never cap alone
  // a storm's caps (render/water-surface.js stormCapDensity; the fs draws them from this memory alone): the 12 m folds read
  // through cells drawn out along the crests (across the drift: crestStretch), J0 raised, on the crests of the 85 and 12 m
  // waves only (η over their Hs: both tiles take the chop's depth calm, so the fs's per-point gains cancel in the ratio but for
  // the bay's share; the 600 m swell, damped apart under 14 m, is left out)
  let storm = F.storm.x * F.front.w;
  if (storm > 0.0) {
    let eta = textureSampleLevel(tDisp, sRep, (p + w) / F.water[1], 1, log2(max(ts * 256.0 / F.water[1], 1.0))).y
      + textureSampleLevel(tDisp, sRep, (p + w) / F.water[2], 2, log2(max(ts * 256.0 / F.water[2], 1.0))).y;
    let wd = select(vec2f(1.0, 0.0), normalize(FU.d.xy), length(FU.d.xy) > 1e-6);   // the drift's direction: the wind's
    let fs = foldCells(crestStretch(p + w, wd), F.water[2], 2, crestStretch(vec2f(ts, 0.0), wd), crestStretch(vec2f(0.0, ts), wd), 1.0, F.cam.w);
    inject = mix(inject, stormCapDens(fs.x, fs.y, jacL, SU.share.w, eta, length(SU.hs.yz)), storm);
  }
  // last frame's foam, carried downwind (semi-Lagrangian: read where this texel's water was a frame ago)
  let plo = sn.zw - vec2i(RES / 2);
  var prev = vec2f(0.0);
  let q = (p - FU.d.xy * FU.p.x) / ts - 0.5;
  let qi = vec2i(floor(q));
  if (all(qi >= plo) && all(qi + vec2i(1) < plo + vec2i(RES))) {
    let t = q - floor(q);
    prev = mix(mix(prevAt(l, qi), prevAt(l, qi + vec2i(1, 0)), t.x), mix(prevAt(l, qi + vec2i(0, 1)), prevAt(l, qi + vec2i(1, 1)), t.x), t.y);
  }
  let dt = FU.p.x;
  var fo = max(prev.x * exp(-dt * FU.p.y), inject);
  fo = min(fo + inject * dt * FU.p.z, FU.d.z);
  let fresh = max(prev.y * exp(-dt * FU.p.w), inject);
  dstB[l * u32(RES * RES) + id.y * u32(RES) + id.x] = pack2x16float(vec2f(fo, fresh));
}`,Gr=e=>`
struct FoamR { lv: array<vec4i, 2>, p: vec4f, d: vec4f }
@group(2) @binding(${e}) var<storage, read> fmB: array<u32>;
@group(2) @binding(${e+1}) var<uniform> FMU: FoamR;
const FM_RES = ${Hr}; const FM_S0 = ${Ur(Vr.size[0])}; const FM_S1 = ${Ur(Vr.size[1])};
const FM_F0 = ${Ur(Vr.fade[0])}; const FM_F1 = ${Ur(Vr.fade[1])};
const FM_GAIN = ${Ur(Vr.gain)}; const FM_FILM = ${Ur(Vr.film)};
const FM_STREAK = vec2f(${Ur(Vr.streak[0])}, ${Ur(Vr.streak[1])});
const FM_BIN = ${(Vr.binDeg*Math.PI/180).toFixed(8)};   // the streaks' fixed directions, this far apart (render/water.js)
const FM_FADE = vec2f(${Ur(Vr.binFade[0])}, ${Ur(Vr.binFade[1])});   // the cross-fade's span inside a bin
fn fmWrap(i: i32) -> i32 { return ((i % FM_RES) + FM_RES) % FM_RES; }
fn fmTexel(l: u32, g: vec2i) -> vec2f { return unpack2x16float(fmB[l * u32(FM_RES * FM_RES) + u32(fmWrap(g.y) * FM_RES + fmWrap(g.x))]); }
fn fmLevel(l: u32, xz: vec2f, ts: f32) -> vec2f {
  let q = xz / ts - 0.5; let i = vec2i(floor(q)); let t = q - floor(q);
  return mix(mix(fmTexel(l, i), fmTexel(l, i + vec2i(1, 0)), t.x), mix(fmTexel(l, i + vec2i(0, 1)), fmTexel(l, i + vec2i(1, 1)), t.x), t.y);
}
fn fmAt(xz: vec2f) -> vec2f {
  let t0 = FM_S0 / f32(FM_RES); let t1 = FM_S1 / f32(FM_RES);
  let c0 = (vec2f(FMU.lv[0].xy) + 0.5) * t0; let c1 = (vec2f(FMU.lv[1].xy) + 0.5) * t1;
  let d0 = abs(xz - c0); let d1 = abs(xz - c1);
  let w0 = 1.0 - smoothstep(FM_F0 * FM_S0, FM_F1 * FM_S0, max(d0.x, d0.y));
  let w1 = 1.0 - smoothstep(FM_F0 * FM_S1, FM_F1 * FM_S1, max(d1.x, d1.y));
  if (w1 <= 0.0) { return vec2f(0.0); }
  let a1 = fmLevel(1u, xz, t1);
  let a0 = select(a1, fmLevel(0u, xz, t0), w0 > 0.0);
  return mix(a1, a0, w0) * w1;
}`;function Kr({device:e,reg:t,frameBGL:n,dispView:r,sampler:i,surfBuf:a,headWgsl:o}){let s=GPUShaderStage.COMPUTE,c=GPUShaderStage.FRAGMENT,l=2*Hr*Hr*4,u=[0,1].map(t=>e.createBuffer({label:`water-foam-map-${t}`,size:l,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST})),d=e.createBuffer({label:`water-foam-map-u`,size:64,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),f=e.createBindGroupLayout({label:`water-foam-map`,entries:[{binding:0,visibility:s,texture:{viewDimension:`2d-array`}},{binding:1,visibility:s,sampler:{}},{binding:2,visibility:s,buffer:{type:`uniform`}},{binding:3,visibility:s,buffer:{type:`uniform`}},{binding:4,visibility:s,buffer:{type:`read-only-storage`}},{binding:5,visibility:s,buffer:{type:`storage`}}]}),p=[0,1].map(t=>e.createBindGroup({layout:f,entries:[{binding:0,resource:r},{binding:1,resource:i},{binding:2,resource:{buffer:a}},{binding:3,resource:{buffer:d}},{binding:4,resource:{buffer:u[t]}},{binding:5,resource:{buffer:u[1-t]}}]}));t.add(`water-foam-map`,{layout:e.createPipelineLayout({bindGroupLayouts:[n,f]}),compute:{module:t.shader(`water-foam-map`,Wr(o)),entryPoint:`main`}});let m=new ArrayBuffer(64),h=new Int32Array(m),g=new Float32Array(m),_=[null,null],v=0,y=null,b=!0;return{get parity(){return v},layoutEntries:e=>[{binding:e,visibility:c,buffer:{type:`read-only-storage`}},{binding:e+1,visibility:c,buffer:{type:`uniform`}}],entries:(e,t)=>[{binding:e,resource:{buffer:u[t]}},{binding:e+1,resource:{buffer:d}}],run(n,r,i,a,o,s,c,l){let u=y==null?0:s-y;u>=0&&u<=.1||(u=0),y=s;for(let e=0;e<2;e++){let t=Vr.size[e]/Hr,n=Math.floor(o.x/t),r=Math.floor(o.z/t),i=b||!_[e]?[n+1e5,r+1e5]:_[e];h[e*4]=n,h[e*4+1]=r,h[e*4+2]=i[0],h[e*4+3]=i[1],_[e]=[n,r]}b=!1;let f=Vr.drift*c;g[8]=u,g[9]=Vr.decay,g[10]=Vr.growth,g[11]=Vr.freshDecay,g[12]=Math.cos(l)*f,g[13]=Math.sin(l)*f,g[14]=Vr.cap,g[15]=0,e.queue.writeBuffer(d,0,m),n.setPipeline(t.get(`water-foam-map`)),n.setBindGroup(0,i,[a]),n.setBindGroup(1,p[v]),n.dispatchWorkgroups(Hr/8,Hr/8,2),r.dispatches++,v=1-v},reset(){b=!0,y=null}}}var qr=Object.freeze({halfB:1.25,endM:.15,heelShift:.45,stern:.85,fromT:.64}),Jr=(e=l)=>e.HULL.lwl/2-qr.endM,Yr=Object.freeze({lift:.02,flat:.15,out:1.24,dip:.04,dipD:Object.freeze([.6,1]),lip:Object.freeze([.015,.073]),reach:2.5});function Xr(e,t){let n=t.heading??0,r=qr.heelShift*Math.sin(t.heel??0);return e.x=t.x+Math.cos(n)*r,e.z=t.z+Math.sin(n)*r,e.heading=n,e}var Zr=e=>e.toFixed(4),Qr=(e=l)=>{let t=Yr,n=Jr(e),r=qr;return`
// her plan's half beam at t (0 the stem, 1 the transom: planHalfBeam × halfB)
fn heroW(t: f32) -> f32 { return ${Zr(r.halfB)} * mix(0.12, 1.0, sqrt(smoothstep(0.0, 0.6, t))) * mix(1.0, ${Zr(r.stern)}, smoothstep(${Zr(r.fromT)}, 1.0, t)); }
// her plan (render/boat/hullRim.js planDist): the signed m from her waterline's plan (< 0 under her) and its gradient in the world
// (x, z): her starboard axis (cos h, sin h), her aft axis (-sin h, cos h); along her sides (sign x, -dw/dz), the taper by a difference
fn heroPlanG(xz: vec2f) -> vec3f {
  let h = F.hero.z; let c = cos(h); let s = sin(h); let d = xz - F.hero.xy;
  let x = d.x * c + d.y * s; let z = d.y * c - d.x * s;
  let t = clamp((z / ${Zr(n)} + 1.0) * 0.5, 0.0, 1.0);
  let w = heroW(t);
  let ez = abs(z) - ${Zr(n)};
  var gx = sign(x); var gz = 0.0; var dd = abs(x) - w;
  if (ez > 0.0) {
    let q = vec2f(max(abs(x) - w, 0.0), ez); dd = max(length(q), 1e-5);
    gx = sign(x) * q.x / dd; gz = sign(z) * q.y / dd;
  } else {
    gz = -(heroW(min(t + 0.01, 1.0)) - heroW(max(t - 0.01, 0.0))) / ((min(t + 0.01, 1.0) - max(t - 0.01, 0.0)) * ${Zr(2*n)});
  }
  return vec3f(dd, gx * c - gz * s, gx * s + gz * c);
}
// Project freeboard onto the water along the sun ray using the
// plan gradient. A short penumbra softens the shadow on the ripples.
fn hullSun(d: f32, facing: f32, altitude: f32) -> f32 {
  let reach = clamp(-0.72 * facing / max(altitude, 0.22), 0.0, 1.92);
  let side = smoothstep(0.0, 0.18, -facing);
  return 1.0 - 0.81 * side * (1.0 - smoothstep(reach - 0.18, reach + 0.23, d));
}
fn heroPlanD(xz: vec2f) -> f32 { return heroPlanG(xz).x; }
// is xz within reach of her (the bound every read tests first; off: never)
fn heroNear(xz: vec2f) -> bool { return F.hero.w > 0.5 && dot(xz - F.hero.xy, xz - F.hero.xy) < ${Zr((n+t.reach)*(n+t.reach))}; }
// the water's lift at distance d from her plan (rimAt) and its slope along d (rimDer)
fn heroRimOf(d: f32) -> f32 {
  if (d >= 0.0) { return ${Zr(t.lift)} * (1.0 - smoothstep(${Zr(t.flat)}, ${Zr(t.out)}, d)); }
  return ${Zr(t.lift)} - ${Zr(t.lift+t.dip)} * smoothstep(${Zr(t.dipD[0])}, ${Zr(t.dipD[1])}, -d);
}
fn heroSsd(e0: f32, e1: f32, x: f32) -> f32 { let k = clamp((x - e0) / (e1 - e0), 0.0, 1.0); return 6.0 * k * (1.0 - k) / (e1 - e0); }
fn heroRimDer(d: f32) -> f32 {
  if (d >= 0.0) { return -${Zr(t.lift)} * heroSsd(${Zr(t.flat)}, ${Zr(t.out)}, d); }
  return ${Zr(t.lift+t.dip)} * heroSsd(${Zr(t.dipD[0])}, ${Zr(t.dipD[1])}, -d);
}
fn heroRim(xz: vec2f) -> f32 { if (!heroNear(xz)) { return 0.0; } return heroRimOf(heroPlanD(xz)); }
// the rim's and the narrow lip's slope (dh/dx, dh/dz) from heroPlanG's (d, gradient): (rimDer + lipSlope) along the gradient
fn heroRimSlope(g: vec3f) -> vec2f {
  let dl = select(0.0, -${Zr(t.lip[0]/t.lip[1])} * exp(-g.x / ${Zr(t.lip[1])}), g.x > 0.0);
  return g.yz * (heroRimDer(g.x) + dl);
}`},$r=Object.freeze({dark:.28,m:.45,lace:Object.freeze([0,.7]),windM:Object.freeze([1.5,6]),width:.35,grain:Object.freeze([6.5,17]),line:.055,edge:.6,brk:.58,albedo:.8}),ei=()=>{let e=$r;return`
// her contact band in the water's light (render/boat/hullRim.js bandAt, laceAt): the darkening and the lace at distance d
fn heroBand(d: f32) -> f32 { return ${Zr(e.dark)} * exp(-max(d, 0.0) / ${Zr(e.m)}); }
// a hash with no sin (Hoskins' hash without sine, render/boatLook.js blH3's): her lattice sits 1e5 cells out at the lake's world
// coordinates, where a GPU's sin is no hash (the lace never drew)
fn heroHash(p: vec3f) -> f32 { var q = fract(p * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
fn heroNoise(p: vec3f) -> f32 {
  let i = floor(p); let u = fract(p); let w = u * u * (3.0 - 2.0 * u);
  let a = mix(mix(heroHash(i), heroHash(i + vec3f(1.0, 0.0, 0.0)), w.x), mix(heroHash(i + vec3f(0.0, 1.0, 0.0)), heroHash(i + vec3f(1.0, 1.0, 0.0)), w.x), w.y);
  let b = mix(mix(heroHash(i + vec3f(0.0, 0.0, 1.0)), heroHash(i + vec3f(1.0, 0.0, 1.0)), w.x), mix(heroHash(i + vec3f(0.0, 1.0, 1.0)), heroHash(i + vec3f(1.0, 1.0, 1.0)), w.x), w.y);
  return mix(a, b, w.z);
}
fn heroLaceGate(w: f32) -> f32 { return ${Zr(e.lace[0])} + ${Zr(e.lace[1]-e.lace[0])} * smoothstep(${Zr(e.windM[0])}, ${Zr(e.windM[1])}, max(w, 0.0)); }
fn heroLace(xz: vec2f, d: f32, t: f32, g: f32, fp: f32) -> f32 {
  if (d < 0.0 || d >= ${Zr(1.6*e.width)}) { return 0.0; }
  let n1 = heroNoise(vec3f(xz * ${Zr(e.grain[0])}, t * 0.35));
  let n2 = heroNoise(vec3f(xz * ${Zr(e.grain[1])} + 7.3, t * 0.8));
  let wl = max(${Zr(e.line)} * (1.0 - d / ${Zr(1.6*e.width)}), 0.0001); let aa = ${Zr(.75*e.grain[0])} * max(fp, 0.0);
  return g * (1.0 - smoothstep(${Zr(e.edge)} * wl - 0.5 * aa, wl + aa, abs(n1 - 0.5))) * (wl * ${Zr(1+e.edge)} / (wl * ${Zr(1+e.edge)} + 0.5 * aa)) * smoothstep(${Zr(e.brk-.03)}, ${Zr(e.brk+.03)}, n2 + 0.1 - ${Zr(.25/e.width)} * d);
}`},ti=nt.length,ni=65536,ri=Object.freeze({k:.1,depth:Object.freeze([3,18])}),ii=Object.freeze({K:160,a:2.71,b:.06}),ai=2*ii.K+1,oi=[40,-Ze.floorCut],si=Object.freeze({f0:.15,body:.3,sky:.3,e0:0,e1:-8}),ci=Object.freeze({near:250,far:2500,k:.4,up:.05,floor:.08,duskLobe:8}),li=Object.freeze({k:.16,lobe:2.5,glitter:1,cap:.35,colour:[.86,.92,1]}),ui=.35,di=Object.freeze({onset:.45,full:.1,windLo:5,windHi:11,cover:.35}),fi=`fn warpOf(x: f32, z: f32) -> vec2f {
  return vec2f(2.5 * sin(0.0419 * z + 0.0113 * x + 1.3) + sin(0.113 * x - 0.071 * z + 0.7),
               2.5 * sin(0.0377 * x - 0.0097 * z + 0.4) + sin(0.097 * z + 0.083 * x + 2.1));
}`,pi=e=>`${e}
@group(0) @binding(0) var<uniform> F: Frame;
const C = ${ti}u; const CPU_C = 3u;`,mi=e=>`${pi(e)}
const N = 256u; const NN = 65536u; const HALF = 128u; const WIN = ${_n};
const PI = 3.14159265359; const G = 9.81; const ST = 7.4e-5; const LOOP = 300.0;
fn cmul(a: vec2f, b: vec2f) -> vec2f { return vec2f(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x); }
fn pack2(a: vec2f, b: vec2f) -> vec2f { return vec2f(a.x - b.y, a.y + b.x); }`,hi=e=>`${mi(e)}
@group(1) @binding(0) var<storage, read> h0: array<vec4f>;
@group(1) @binding(1) var<storage, read_write> p0: array<vec4f>;
@group(1) @binding(2) var<storage, read_write> p1: array<vec4f>;
// h(k, t) from h0 into the two packed complex fields: IFFT(A + iB) = a + ib gives two real fields per transform
@compute @workgroup_size(256) fn main(@builtin(global_invocation_id) g: vec3u) {
  let i = g.x; if (i >= C * NN) { return; }
  let cf = i / NN; let r = i % NN; let y = r / N; let x = r % N;
  let L = F.water[cf]; let dk = 2.0 * PI / L;
  let kx = (f32(x) - 128.0) * dk; let kz = (f32(y) - 128.0) * dk; let kl = sqrt(kx * kx + kz * kz);
  var ik = 0.0; if (kl > 1e-6) { ik = 1.0 / kl; }
  let om = sqrt(G * kl + ST * kl * kl * kl);
  let W0 = 2.0 * PI / LOOP;
  // ω quantised to multiples of 2π/LOOP so the sim loops at LOOP s and fp32 phase never degrades; reduced before sin/cos
  let ph = 2.0 * PI * fract(floor(om / W0) * (F.wind.w / LOOP));
  let e = vec2f(cos(ph), sin(ph)); let h0v = h0[i];
  let h = (cmul(h0v.xy, e) + cmul(h0v.zw, vec2f(e.x, -e.y))) * F.wind.z;
  let ih = vec2f(-h.y, h.x);
  let dx = ih * kx * ik; let dz = ih * kz * ik;
  let dxdx = -h * kx * kx * ik; let dzdz = -h * kz * kz * ik; let dxdz = -h * kx * kz * ik;
  p0[i] = vec4f(pack2(dx, dz), pack2(h, dxdz));
  p1[i] = vec4f(pack2(ih * kx, ih * kz), pack2(dxdx, dzdz));
}`,gi=`
const N = 256u; const NN = 65536u; const C = ${ti}u; const HALF = 128u; const PI = 3.14159265359;
fn cmul(a: vec2f, b: vec2f) -> vec2f { return vec2f(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x); }
struct Axis { vert: u32, pad0: u32, pad1: u32, pad2: u32 }
@group(0) @binding(0) var<storage, read> in0: array<vec4f>;
@group(0) @binding(1) var<storage, read> in1: array<vec4f>;
@group(0) @binding(2) var<storage, read_write> out0: array<vec4f>;
@group(0) @binding(3) var<storage, read_write> out1: array<vec4f>;
@group(1) @binding(0) var<uniform> S: Axis;
var<workgroup> w0: array<vec4f, 256>;
var<workgroup> w1: array<vec4f, 256>;
// the 8 Stockham radix-2 inverse stages (e^{+i}) of one line, along x (vert 0) or y (vert 1), in workgroup memory: one
// workgroup a line of a cascade, one thread a point (the speed pass: 16 dispatches of 8 MB round trips became 2). The same
// butterfly, twiddle and order as the old one-stage-a-dispatch kernel: stage s has sub = 2^s, hs = 2^(s-1)
@compute @workgroup_size(256) fn main(@builtin(local_invocation_index) il: u32, @builtin(workgroup_id) wg: vec3u) {
  let cf = wg.x / N; let line = wg.x % N; let base = cf * NN;
  var gi = base + line * N + il;                       // along x: the line is a row, the thread its column
  if (S.vert == 1u) { gi = base + il * N + line; }     // along y: the line is a column, the thread its row
  w0[il] = in0[gi]; w1[il] = in1[gi];
  workgroupBarrier();
  for (var st = 1u; st <= 8u; st++) {
    let sub = 1u << st; let hs = 1u << (st - 1u);
    let e = (il / sub) * hs + (il % hs);
    let a = 2.0 * PI * f32(il % sub) / f32(sub); let tw = vec2f(cos(a), sin(a));
    let e0 = w0[e]; let o0 = w0[e + HALF]; let e1 = w1[e]; let o1 = w1[e + HALF];
    workgroupBarrier();
    w0[il] = vec4f(e0.xy + cmul(tw, o0.xy), e0.zw + cmul(tw, o0.zw));
    w1[il] = vec4f(e1.xy + cmul(tw, o1.xy), e1.zw + cmul(tw, o1.zw));
    workgroupBarrier();
  }
  out0[gi] = w0[il]; out1[gi] = w1[il];
}`,_i=(e,t,n=mt.foamRecovery)=>`${mi(e)}
const DT = ${t}; const REC = ${n};   // #56 M1: the foam's memory (render/water-surface.js SURF.foamRec; m1 false: Ultra's 0.7)
@group(1) @binding(0) var<storage, read> p0: array<vec4f>;
@group(1) @binding(1) var<storage, read> p1: array<vec4f>;
@group(1) @binding(2) var<storage, read_write> turb: array<f32>;
@group(1) @binding(3) var<storage, read_write> win: array<vec4f>;
@group(1) @binding(4) var dispOut: texture_storage_2d_array<rgba16float, write>;
@group(1) @binding(5) var slopeOut: texture_storage_2d_array<rgba16float, write>;
@compute @workgroup_size(256) fn main(@builtin(global_invocation_id) g: vec3u) {
  let i = g.x; if (i >= C * NN) { return; }
  let cf = i / NN; let r = i % NN; let y = r / N; let x = r % N;
  let s = select(-1.0, 1.0, ((x + y) & 1u) == 0u);   // the centred-k frequency shift, undone
  let a = p0[i] * s; let b = p1[i] * s;               // a: Dx, Dz, Dy, Dxz;  b: Dyx, Dyz, Dxx, Dzz
  let lam = F.params.w;
  let dxx = lam * b.z; let dzz = lam * b.w; let dxz = lam * a.w;
  let jac = (1.0 + dxx) * (1.0 + dzz) - dxz * dxz;
  let sl = vec2f(b.x / max(1.0 + dxx, 0.2), b.y / max(1.0 + dzz, 0.2));
  let prev = turb[i];
  let tb = min(jac, prev + DT * REC / max(jac, 0.5));   // foam follows the jacobian down at once and recovers at a rate
  turb[i] = tb;
  let dv = vec4f(lam * a.x, a.z, lam * a.y, tb);
  textureStore(dispOut, vec2i(i32(x), i32(y)), i32(cf), dv);
  textureStore(slopeOut, vec2i(i32(x), i32(y)), i32(cf), vec4f(sl, sl * sl));
  // the CPU's window (f32): a 64-texel square round the grid's centre for the 600 and 85 m tiles, the whole 12 m tile
  // (its tile break warp is wider than a window); the same origin formula and layout as v2/sim/surface.js
  if (cf >= CPU_C) { return; }
  // the whole 600 and 85 m tiles at half resolution after the 12 m tile (every other texel: v2/sim/surface.js COARSE_OFFSETS), so the
  // CPU reads the sea anywhere on the lake (the rivals' hulls)
  if (cf < 2u && (x & 1u) == 0u && (y & 1u) == 0u) { win[${hn[0]}u + cf * 16384u + (y >> 1u) * 128u + (x >> 1u)] = dv; }
  let L = F.water[cf];
  let full = cf == 2u;
  let W = select(64, 256, full); let off = select(cf * 4096u, 8192u, full);
  var ox = 0; var oz = 0;
  if (!full) { ox = i32(floor(F.grid.x / L * 256.0)) - 32; oz = i32(floor(F.grid.y / L * 256.0)) - 32; }
  let wx = ((i32(x) - ox) % 256 + 256) % 256; let wz = ((i32(y) - oz) % 256 + 256) % 256;
  if (wx < W && wz < W) { win[off + u32(wz) * u32(W) + u32(wx)] = dv; }
}`,vi=`
@group(0) @binding(0) var src: texture_2d_array<f32>;
@group(0) @binding(1) var dst: texture_storage_2d_array<rgba16float, write>;
// one level down: the 2 × 2 box mean of every layer (the slope means and second moments stay means)
@compute @workgroup_size(8, 8, 1) fn main(@builtin(global_invocation_id) g: vec3u) {
  let sz = textureDimensions(dst); if (g.x >= sz.x || g.y >= sz.y) { return; }
  let p = vec2i(g.xy) * 2; let l = i32(g.z);
  let v = (textureLoad(src, p, l, 0) + textureLoad(src, p + vec2i(1, 0), l, 0) + textureLoad(src, p + vec2i(0, 1), l, 0) + textureLoad(src, p + vec2i(1, 1), l, 0)) * 0.25;
  textureStore(dst, vec2i(g.xy), l, v);
}`,yi=`
@group(0) @binding(0) var src: texture_2d_array<f32>;
@group(0) @binding(1) var d1: texture_storage_2d_array<rgba16float, write>;
@group(0) @binding(2) var d2: texture_storage_2d_array<rgba16float, write>;
@group(0) @binding(3) var d3: texture_storage_2d_array<rgba16float, write>;
@group(0) @binding(4) var d4: texture_storage_2d_array<rgba16float, write>;
var<workgroup> t1: array<vec4f, 64>;
var<workgroup> t2: array<vec4f, 16>;
var<workgroup> t3: array<vec4f, 4>;
fn h(v: vec4f) -> vec4f { return vec4f(unpack2x16float(pack2x16float(v.xy)), unpack2x16float(pack2x16float(v.zw))); }
@compute @workgroup_size(8, 8, 1) fn main(@builtin(local_invocation_id) li: vec3u, @builtin(workgroup_id) wg: vec3u) {
  let l = i32(wg.z); let x = li.x; let y = li.y;
  let n1 = textureDimensions(d1);
  let o1 = wg.xy * 8u + li.xy;
  var v1 = vec4f(0.0);
  if (o1.x < n1.x && o1.y < n1.y) {
    let p = vec2i(o1) * 2;
    v1 = h((textureLoad(src, p, l, 0) + textureLoad(src, p + vec2i(1, 0), l, 0) + textureLoad(src, p + vec2i(0, 1), l, 0) + textureLoad(src, p + vec2i(1, 1), l, 0)) * 0.25);
    textureStore(d1, vec2i(o1), l, v1);
  }
  t1[y * 8u + x] = v1;
  workgroupBarrier();
  if (x < 4u && y < 4u) {
    let i = (2u * y) * 8u + 2u * x;
    let v2 = h((t1[i] + t1[i + 1u] + t1[i + 8u] + t1[i + 9u]) * 0.25);
    t2[y * 4u + x] = v2;
    let o2 = wg.xy * 4u + li.xy; let n2 = textureDimensions(d2);
    if (o2.x < n2.x && o2.y < n2.y) { textureStore(d2, vec2i(o2), l, v2); }
  }
  workgroupBarrier();
  if (x < 2u && y < 2u) {
    let i = (2u * y) * 4u + 2u * x;
    let v3 = h((t2[i] + t2[i + 1u] + t2[i + 4u] + t2[i + 5u]) * 0.25);
    t3[y * 2u + x] = v3;
    let o3 = wg.xy * 2u + li.xy; let n3 = textureDimensions(d3);
    if (o3.x < n3.x && o3.y < n3.y) { textureStore(d3, vec2i(o3), l, v3); }
  }
  workgroupBarrier();
  if (x == 0u && y == 0u) {
    let v4 = h((t3[0] + t3[1] + t3[2] + t3[3]) * 0.25);
    let n4 = textureDimensions(d4);
    if (wg.x < n4.x && wg.y < n4.y) { textureStore(d4, vec2i(wg.xy), l, v4); }
  }
}`,bi=`
@group(0) @binding(0) var top: texture_2d_array<f32>;
@group(0) @binding(1) var dst: texture_storage_2d_array<rgba16float, write>;
@compute @workgroup_size(8, 8, 1) fn main(@builtin(global_invocation_id) g: vec3u) {
  let sz = textureDimensions(dst); if (g.x >= sz.x || g.y >= sz.y) { return; }
  let m = textureLoad(top, vec2i(0), 3, 0);
  textureStore(dst, vec2i(g.xy), 3, vec4f(0.0, 0.0, max(m.zw - m.xy * m.xy, vec2f(0.0))));
}`,xi=ti,Si=`struct WakeS { slope: vec2f, foam: f32, rough: f32, roll: f32, glow: f32 }
const WAKE_GLOW = vec3f(0.0);
fn wakeAt(xz: vec2f, fp: f32) -> WakeS { var o: WakeS; return o; }
fn wakeSlick(xz: vec2f, rough: f32, t: f32) -> f32 { return 0.0; }
fn wakeGain(c: u32, calm: f32) -> f32 { return 1.0; }
fn wakeFoamVisible(xz: vec2f, foam: f32, t: f32, churn: f32, fp: f32) -> f32 { return 0.0; }
fn wakeFoamColour(n: vec3f, s: vec3f, eSky: vec3f, eSun: vec3f) -> vec3f { return vec3f(0.0); }
fn wakeInHull(p: vec3f) -> bool { return false; }
const WAKE_CALM = 0.0;`,Ci=e=>e?e.readWGSL(8):Si,wi=Object.freeze({land:Object.freeze({offsets:[-1.2,0,1.2],weights:[.25,.5,.25]}),cloud:Object.freeze({offsets:[-.8,.8],weights:[.5,.5]})}),Ti=Object.freeze({bodyV1:15,foam:.6,capLit:.75,capKeep:.3,capMem:[1.2,.2],capDens:[.55,.85],capLace:.35,ageJ:[.65,.9],marble:[.028,.011],warp:1.4,cellM:[4.5,1.6],lineW:[.03,.24],core:[.8,.97],webA:.5,coreA:.65,webLit:.55,marbleFar:[.12,.45],sheen:.35}),Ei=Object.freeze({amp:[.15,1,1,.6],scale:[290,123],mix:[.65,.35],clamp:[.35,1.8],turn:27,far:[20,80]}),Di=Math.cos(Ei.turn*Math.PI/180),Oi=Math.sin(Ei.turn*Math.PI/180),ki=e=>Number.isInteger(e)?`${e}.0`:String(e);function Ai(e,t){let n=(Math.imul(e|0,2376512323)^Math.imul(t|0,3625334849))>>>0;return n=Math.imul(n^n>>>15,739982445)>>>0,n=Math.imul(n^n>>>12,695872825)>>>0,n=(n^n>>>15)>>>0,(n>>>8)/8388607.5-1}function ji(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=e=>e*e*e*(e*(e*6-15)+10),s=o(i),c=o(a),l=Ai(n,r)+(Ai(n+1,r)-Ai(n,r))*s;return l+(Ai(n,r+1)+(Ai(n+1,r+1)-Ai(n,r+1))*s-l)*c}function Mi(e,t){let n=ji(e/Ei.scale[0]+17.3,t/Ei.scale[0]+5.1),r=ji((.8*e-.6*t)/Ei.scale[1]+3.7,(.6*e+.8*t)/Ei.scale[1]+11.9),i=ji((.28*e+.96*t)/181+9.2,(-.96*e+.28*t)/181+2.4),[a,o]=Ei.mix;return[a*n+o*r,a*r+o*i,a*i+o*n,a*n-o*i].map((e,t)=>Math.min(Math.max(1+Ei.amp[t]*e*2,Ei.clamp[0]),Ei.clamp[1]))}var Ni=(()=>{let e=[0,0,0,0],t=[0,0,0,0],n=0;for(let r=0;r<270;r++)for(let i=0;i<270;i++){let a=Mi(r*74.1-1e4,i*74.3-1e4);for(let n=0;n<4;n++)e[n]+=a[n],t[n]+=a[n]*a[n];n++}return Object.freeze({g:Object.freeze(e.map(e=>+(e/n).toFixed(4))),g2:Object.freeze(t.map(e=>+(e/n).toFixed(4)))})})(),Pi=`
const W2_G = vec4f(${Ni.g.map(ki).join(`, `)}); const W2_G2 = vec4f(${Ni.g2.map(ki).join(`, `)});   // the gain's mean and mean square (W2_MEAN)
const W2_ROT = mat2x2f(${ki(+Di.toFixed(6))}, ${ki(+Oi.toFixed(6))}, ${ki(+(-Oi).toFixed(6))}, ${ki(+Di.toFixed(6))});
fn w2Hash(p: vec2i) -> f32 {
  var h = (bitcast<u32>(p.x) * 0x8da6b343u) ^ (bitcast<u32>(p.y) * 0xd8163841u);
  h = (h ^ (h >> 15u)) * 0x2c1b3c6du; h = (h ^ (h >> 12u)) * 0x297a2d39u; h = h ^ (h >> 15u);
  return f32(h >> 8u) / 8388607.5 - 1.0;
}
fn w2Noise(x: vec2f) -> f32 {
  let i = vec2i(floor(x)); let f = fract(x); let u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(w2Hash(i), w2Hash(i + vec2i(1, 0)), u.x), mix(w2Hash(i + vec2i(0, 1)), w2Hash(i + vec2i(1, 1)), u.x), u.y);
}
fn w2Gain(xz: vec2f) -> vec4f {
  // three aperiodic noises (290 m, 123 m and 181 m, each turned), shared by the cascades in different mixes
  let a = w2Noise(xz / ${ki(Ei.scale[0])} + vec2f(17.3, 5.1));
  let b = w2Noise(mat2x2f(0.8, 0.6, -0.6, 0.8) * xz / ${ki(Ei.scale[1])} + vec2f(3.7, 11.9));
  let c = w2Noise(mat2x2f(0.28, -0.96, 0.96, 0.28) * xz / 181.0 + vec2f(9.2, 2.4));
  let n = vec4f(${ki(Ei.mix[0])} * a + ${ki(Ei.mix[1])} * b, ${ki(Ei.mix[0])} * b + ${ki(Ei.mix[1])} * c, ${ki(Ei.mix[0])} * c + ${ki(Ei.mix[1])} * a, ${ki(Ei.mix[0])} * a - ${ki(Ei.mix[1])} * c);
  let amp = vec4f(${Ei.amp.map(ki).join(`, `)});
  return clamp(vec4f(1.0) + amp * n * 2.0, vec4f(${ki(Ei.clamp[0])}), vec4f(${ki(Ei.clamp[1])}));
}
// a turned tile's slopes back to the world: the mean exactly, the second moments without their cross term (not stored)
fn w2Back(t: vec4f) -> vec4f {
  let c = ${ki(+Di.toFixed(6))}; let s = ${ki(+Oi.toFixed(6))};
  return vec4f(c * t.x + s * t.y, -s * t.x + c * t.y, c * c * t.z + s * s * t.w, s * s * t.z + c * c * t.w);
}
`;function Fi(e,t){return Array.from({length:e},(e,n)=>`{ const c = ${n}u;${t}  }`).join(`
  `)}var Ii=(e,t=null,n=!1,r=null,i=!1,a=ct(),o=!0)=>`diagnostic(off, derivative_uniformity);
${i&&!n?Pi:``}
const STORM_BODY_V1 = ${Ti.bodyV1.toFixed(1)}; const STORM_FOAM = ${Ti.foam.toFixed(2)};   // #18: the body's sky light under the storm's dark (STORM_WATER)
${pi(e)}
${ye}
${xe}
${ve}
${Ce}
${Ke(3)}
${We}
@group(2) @binding(0) var tDisp: texture_2d_array<f32>;
@group(2) @binding(1) var tSlope: texture_2d_array<f32>;
@group(2) @binding(2) var sRep: sampler;
@group(2) @binding(3) var tRefl: texture_2d<f32>;
${de(2,4)}
${Ue}
${cn(2,12)}
${pe}
${Ci(t)}
${Rn(10,a)}
${se}${z}${R}
@group(2) @binding(13) var<uniform> SU: Surf;
const FOAM_LAYER = ${xi};
${Vn}
${n?``:Jn(B.air)+rr(2,19)}
${re(14)}
${ke(2,18)}
${i&&!n?Gr(16):``}
${r?r.readWGSL(15,n):Rr}
const SH_WET = ${hr.wetDark.toFixed(3)};   // #56 M3: the wet sand's darkening
// #56 M3: the shore trains' sea: the drawn sea's Hs at the point before the depth's calm (each displacement tile's Hs at the
// boat × the sea field's gain here), so a wave keeps its size from the open water onto the beach (the vertex stage)
fn shoreHs(x: f32, z: f32) -> f32 { return length(SU.hs.xyz * seaGains(x, z, vec2f(1.0)).xyz); }
const K = ${ii.K}; const SIDE = ${ai}u;
const NBINS = ${Ge.bins}.0; const EMAXR = ${(Ge.maxDeg*Math.PI/180).toFixed(6)};
// the mirror's texel at azimuth u (0–1) and elevation e (rad): REFLECT_READ's mapping (terrain.js), the elevation given
fn landAt(u: f32, e: f32) -> vec4f {
  let b = sqrt(max(e, 0.0) / EMAXR) * (NBINS - 1.0);
  let v = clamp((b + 0.5) / NBINS, 0.5 / NBINS, 1.0 - 0.5 / NBINS);
  return textureSampleLevel(tRefl, sRep, vec2f(u, v), 0.0);
}
// the mirror averaged over the facets the pixel cannot resolve: the land read at ${be.land.offsets.length} taps and the clouds' key at
// ${be.cloud.offsets.length} up and down the reflected elevation (dE the spread, rad; the sky's LUT is smooth: once, at the ray). One tap
// at one ray flashed a cloud edge, or land against sky, per pixel per frame at distance: the "white dots" of 2026-11-13
// fix(v2) the far water's shimmer (2026-11-13): each cloud tap reads the key's mip chain over its share of the spread
// (water-aa.js cloudTapGrad; render/clouds.js KEY_MIP_WGSL): five point taps of a key packed toward the horizon
// flickered past the middle distance, where the taps' spacing outgrew a row of the key
fn mirrorBlur(R: vec3f, dE: f32, landK: f32, Rs: vec3f) -> vec3f {
  let u = atan2(R.z, R.x) / (2.0 * PI) + 0.5; let e0 = asin(clamp(R.y, 0.0, 1.0));
  var cl = vec4f(0.0); var land = vec4f(0.0);
${(n?wi:be).land.offsets.map((e,t)=>`  land += ${(n?wi:be).land.weights[t]} * landAt(u, max(e0 + ${e.toFixed(2)} * dE, 0.0));`).join(`
`)}
${(n?wi:be).cloud.offsets.map((e,t)=>`  { let e = max(e0 + ${e.toFixed(2)} * dE, 0.0); cl += ${(n?wi:be).cloud.weights[t]} * cloudAtUEGrad(u, e, cloudTapGrad(e, ${n?`2.0 * dE`:`dE`})); }`).join(`
`)}
  // M5e: the Milky Way in the mirror (once, at the ray: the map is soft at the facets' spread), under the air and the clouds
  // fix(v2) frame look: at grazing angles the mirror holds v1's sky (render/grade.js SKY_MATCH: v1 mirrors its sky without the
  // polariser), toward the vertical v2's own (render/grade.js MIRROR_SKY: v1's near water reads navy, its far water bright)
  // and the deck without its camera gain (sim/clouds.js MIRROR_DECK: the match's gain over the light's own is the screen's)
  // feat/v2-night-clouds: by night the deck in the mirror keeps a long exposure's sheen, NIGHT.deckMirror × its own light (as the clear
  // sky's mirror takes airMirror of the airglow, not airSky): the deck went dark toward v1's, the water that mirrors it stays readable
  let deckNight = mix(1.0, ${b.deckMirror.toFixed(2)}, clamp(F.night.x, 0.0, 1.0));
  // Skip the atmospheric lookup too when the Milky Way is off.
  var stars = vec3f(0.0);
  if (NU.p.x > 0.0) { stars = milkyWay(R) * transAt(Rg + F.sky.z, max(R.y, 0.0)); }
  let sky = (mirrorSky(skyRadianceMirror(R), R.y) + stars) * cl.a + cl.rgb * mix(1.0, ${le.toFixed(4)}, max(F.look.w, 0.0)) * deckNight;
  let base = sky * (1.0 - land.a * landK) + land.rgb * landK;
  // #41c: the shore over the land at the land's taps (premultiplied), the same share on a rough sea; none near: one word
  if (SHM[0] == 0u) { return base; }
  let sc = shoreCols(atan2(Rs.z, Rs.x) / (2.0 * PI) + 0.5);
  if (max(sc.t0, sc.t1) == 0u) { return base; }
  let es = asin(clamp(Rs.y, 0.0, 1.0));
  var shore = vec4f(0.0);
${(n?wi:be).land.offsets.map((e,t)=>`  shore += ${(n?wi:be).land.weights[t]} * shoreAt(sc, max(es + ${(e*Zt.spread).toFixed(3)} * dE, 0.0));`).join(`
`)}
  return base * (1.0 - shore.a * landK) + shore.rgb * landK;
}
// --- M5e: the storm's terms on the water (v1's src/weather/uniforms.js waterRain, frontBand, waterSky), off at F.storm.x = 0 ---
fn hash2w(q: vec2f) -> f32 { return fract(sin(dot(q, vec2f(127.1, 311.7))) * 43758.5453); }
// storm round 4: Worley's F2 − F1 at p (cell units): 0 on the cells' borders (the foam's web), larger inside (its dark holes)
fn worleyEdgeW(p: vec2f) -> f32 {
  let i = floor(p); let f = p - i; var d1 = 9.0; var d2 = 9.0;
  for (var y = -1; y <= 1; y++) { for (var x = -1; x <= 1; x++) {
    let g = vec2f(f32(x), f32(y)); let c = i + g;
    let o = vec2f(hash2w(c), hash2w(c + vec2f(17.3, 41.9)));
    let d = length(g + o - f);
    if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) { d2 = d; }
  } }
  return d2 - d1;
}
// the rain's rings: each cell holds one drop every ≈ 0.9 s (its own phase), an expanding ring 0–0.35 m that fades as it grows; a slope
fn ringsAt(p: vec2f, t: f32, cellM: f32, salt: f32) -> vec2f {
  let g = p / cellM + salt; let id = floor(g); let f = fract(g) - 0.5;
  let h = hash2w(id + salt * 7.3); let h2 = hash2w(id + salt * 3.1 + 11.0);
  let ph = fract(t * 1.1 + h);
  let c = vec2f(h - 0.5, h2 - 0.5) * 0.5;
  let d = f - c; let r = length(d) * cellM;
  let R = ph * 0.35;
  let x = (r - R) * 40.0;
  let prof = cos(x * 3.0) * exp(-x * x) * (1.0 - ph) * (1.0 - ph);
  return d / max(length(d), 1e-4) * (prof * 0.07);
}
// the outflow line on the water (stormWind.js's ragged edge): 1 on the band, 0.4 behind it, 0 ahead
// the drift is the frame's track row (the cell's, on the one wind's steering flow: v2/sim/storm.js)
fn frontBand(xz: vec2f) -> f32 {
  let d0 = xz - F.front.xy; let DX = F.track.x; let DZ = F.track.y;
  let a = d0.x * DX + d0.y * DZ; let c = -d0.x * DZ + d0.y * DX;
  let dx = a - F.front.z + sin(c / 310.0 + 1.3) * 60.0 + sin(c / 130.0 - 0.4) * 35.0;
  let edge = exp(-(dx / 130.0) * (dx / 130.0));
  let behind = (1.0 - smoothstep(-40.0, 80.0, dx)) * 0.4;
  return max(edge, behind) * F.front.w;
}
// the rain and the line in the slope and the roughness: rings only where a ring spans many pixels (the near water), a matte hiss far, the band rough and dark
fn stormSlope(rest: vec2f, footprint: f32) -> vec3f {
  if (F.storm.x < 0.5) { return vec3f(0.0); }
  let near = 1.0 - smoothstep(0.008, 0.025, footprint);
  let sl = (ringsAt(rest, F.bow.w, 0.6, 0.0) + ringsAt(rest, F.bow.w + 0.47, 0.75, 0.37)) * near * F.rain.x;
  return vec3f(sl, F.rain.x * 0.05 * (1.0 - near * 0.5) + frontBand(rest) * 0.07);
}
// the mirror under the storm: a dark grey lid (the sky's LUT and the key are the fair sky's; the cell's dark base is overhead)
fn stormSky(sky: vec3f) -> vec3f {
  if (F.storm.x < 0.5) { return sky; }
  let l = dot(sky, vec3f(0.2126, 0.7152, 0.0722));
  // v1's lid (luminance × cool grey × 0.42, 0.85 of the way at full dark), eased in by sqrt(dark): v1's mirror reflects its own
  // per-pixel cell deck, which covers the sky over the eye well before the dark peaks; v2's mirror reads the fair sky's probe
  return mix(sky, vec3f(l) * vec3f(0.82, 0.9, 1.0) * 0.42, sqrt(F.storm.z) * 0.85);
}
// v1's approach (2026-11-18: the water stays real, just some colour change): under the storm's overcast the light that
// comes up out of the water is the grey overcast's, not the fair sky's blue: the body's colour toward its luminance in a cool
// grey by sqrt(dark), inside the water's own shading (its mirror, glint, foam and veil untouched); identity with no storm
fn stormSlate(c: vec3f) -> vec3f {
  if (F.storm.x < 0.5) { return c; }
  return mix(c, vec3f(dot(c, vec3f(0.2126, 0.7152, 0.0722))) * vec3f(0.85, 0.93, 1.05), sqrt(F.storm.z));
}
// #18: the storm's water term (v2 sky doc § The storm's water, undersides, shelf and curtains): the deck seals the sun's disc
// for the glint as it does in the sky (v1's cloudSeal: under 1.5 % of the light through the deck, none); 1 with no storm
fn stormGlint(s: vec3f) -> f32 {
  if (F.storm.x < 0.5) { return 1.0; }
  // r2: v1's low-sun rule (its shadowAt casts a low sun as if 15 degrees up, the 2026-11-05 ruling): the deck's light
  // toward the sun is read at least 15 degrees up, so a dusk sun under the deck's base stays behind the cell
  let T = cloudAt(normalize(vec3f(s.x, max(s.y, 0.268 * length(s.xz)), s.z))).a;
  return T * mix(1.0, smoothstep(0.015, 0.05, T), F.cell.w);
}
${dr(n)}
// the mist over the water's premultiplied colour: it covers m of the pixel with its own light (rgb, premultiplied by m)
fn mistOver(c: vec4f, m: f32, rgb: vec3f) -> vec4f { return vec4f(c.rgb * (1.0 - m) + rgb, c.a * (1.0 - m) + m); }
// a cloud nearer than the surface along the view ray lies over it, as over the land (terrain.js: the key's mean distance, one
// fetch): over the premultiplied colour the cloud's light counts c.a of the pixel, the bed under it (drawn first) carries the rest.
// Only a glider over the base sees one there (air mode's full-sphere key); Sail's key holds nothing under the horizon
fn cloudOver(c: vec4f, p: vec3f) -> vec4f {
  let toP = p - F.cam.xyz; let dist = length(toP); let d = toP / max(dist, 1e-3);
  if (dist * 0.001 <= cloudDistKm(d)) { return c; }
  let k = stormKeyOver(cloudAt(d), d);
  return vec4f(c.rgb * k.a + k.rgb * c.a, c.a);
}
const SHORE = ${ui};   // m of water over the bed in which the surface fades in (the soft shore)
const DEEP0 = ${oi[0].toFixed(1)}; const DEEP1 = ${oi[1].toFixed(1)};   // the water's own body takes over from the bed between these depths
${Be}
${Qr()}
${ei()}
struct WV { @builtin(position) pos: vec4f, @location(0) world: vec3f, @location(1) uv0: vec2f${n?`, @location(2) ground: f32`:``}, @location(3) gain: vec4f, @location(4) damp: vec2f, @location(5) hole: f32, @location(6) boost: vec2f, @location(7) shv: vec4f, @location(9) ridgeSun: f32${i&&!n?`, @location(8) vg: vec4f`:``} }   // #56 M3: shv.x the sea's Hs before the depth's calm where the shore field is (0 elsewhere)   // perf(v2) phone: the lite water's ground height per vertex; #56 M1: the 85 and 12 m tiles' slope gains (v1's BAY_SLOPE)
fn offsetOf(i: i32) -> f32 { return sign(f32(i)) * F.grid.z * (exp(F.grid.w * abs(f32(i))) - 1.0); }
fn cellOf(i: i32) -> f32 { return F.grid.z * F.grid.w * exp(F.grid.w * abs(f32(i))); }
${fi}
// the bed the long swell feels at (x, z) over d0 m of water (sim/seaField.js swellDepth, its CPU twin): the bed's mean over a
// disc of SWELL_FEEL.r m, grown to cellK cells where the mesh is coarser, so a vertex never samples a step in the bed alone
// (a coarse cell's vertices sliding over a step as the eye moves would switch the swell on and off across the whole cell)
fn seaFeel(x: f32, z: f32, d0: f32, cell: f32) -> f32 {
  if (d0 <= ${Sn.chop[0].toFixed(1)} || d0 >= ${Dn.skipM.toFixed(1)}) { return d0; }   // land (the waterline's damping zeroes the swell) or the abyss
  let r = max(${Dn.r.toFixed(1)}, ${Dn.cellK.toFixed(2)} * cell);
  var s = 0.0;
${On.map(e=>`  s += clamp(-terrainHeight(x + ${e[0].toFixed(6)} * r, z + ${e[1].toFixed(6)} * r), ${Sn.swell[0].toFixed(1)}, ${Sn.swell[1].toFixed(1)});`).join(`
`)}
  return s * ${(1/On.length).toFixed(8)};
}
// the mesh's centre: the eye snapped to the first cell (M3: F.grid.xy is the readback window's centre, the boat's)
const S0 = ${(ii.a*(Math.exp(ii.b)-1)).toFixed(9)};
@vertex fn vs(@builtin(vertex_index) vi: u32) -> WV {
  let ix = i32(vi % SIDE) - K; let iz = i32(vi / SIDE) - K;
  let cx = floor(F.cam.x / S0) * S0; let cz = floor(F.cam.z / S0) * S0;
  let x0 = cx + offsetOf(ix); let z0 = cz + offsetOf(iz);
  let cell = max(cellOf(ix), cellOf(iz));
  var p = vec3f(x0, 0.0, z0);
  // #21, #25: v1's per-point sea, each cascade's gain: the depth's calm (the swell under 14 m, the chop under 2 m) × the sea's
  // size here against the boat's own (the fetch map; 1 at the boat); the fragment's slopes take the same gains
  // The damping, shore and sightline all use the same undisplaced bed sample.
  let gd = terrainHeight(x0, z0);
  var dmp = vec2f(1.0); var gn = vec4f(1.0); var shr = SU.share.xyz;   // #56 M1: the bay's share of each tile (the boat's without the map)
  if (SF.map.w < 0.5) {   // the A/B's off switch (seaField.off): no depth damping
    dmp = seaDamp(-gd, ${n?`-gd`:`seaFeel(x0, z0, -gd, cell)`}); gn = seaGainsShare(x0, z0, dmp, &shr);   // the phone's lite water: the point's depth (its frame time first)
  }
  let w = warpOf(x0, z0);
  ${Fi(3,`   // the displacement cascades (the 2.1 m layer moves millimetres: slopes only)
    let L = F.water[c];
    var xz = vec2f(x0, z0); if (c > 0u) { xz += w; }
    let lod = log2(max(cell / (L / 256.0), 1.0));
    p += textureSampleLevel(tDisp, sRep, xz / L, i32(c), lod).xyz * gn[c];
`)}
  // #56 M3: the shore (render/shore.js): over the bed the trains' displacement (faded where a cell outgrows the wave: the
  // fragment's slopes carry it there); over the sand the swash's film, the vertex lifted onto the beach so the film and the
  // wet sand draw over it (eps over the ground for the depth test, growing with the cell)
  var shv = vec4f(0.0);
  if (shOn()) {
    if (gd > -SH_DIN && gd < SH_LAND) {
      let tx = shoreTex(vec2f(x0, z0));
      if (tx.fade > 0.0) {
        let hsU = shoreHs(x0, z0);
        shv.x = max(hsU, 1e-4);
        if (gd < 0.0) {
          let sw = shoreWaves(vec2f(x0, z0), -gd, hsU, F.cam.w, tx);
          let lam = 2.0 * PI / max(sw.k0, 1e-3);
          p += sw.disp * (1.0 - smoothstep(0.12 * lam, 0.35 * lam, cell));
        } else {
          let s = swashAt(vec2f(x0, z0), gd, hsU, F.cam.w, tx);
          if (gd < max(1.6 * s.w, 0.03)) { p.y = max(p.y, gd + s.x + 0.02 + 0.012 * cell); shv.y = 1.0; }
        }
      }
    }
  }
  p.y += heroRim(p.xz);   // the water's rim against the player's hull and its dip under her (render/boat/hullRim.js; 0 away from her)
  var o: WV; o.pos = F.viewProj * vec4f(p, 1.0); o.world = p; o.uv0 = vec2f(x0, z0); o.shv = shv;
  // The distant west crest can still occlude the last sun beyond the local depth map.
  o.ridgeSun = waterSunVisibility(p) * crestLit(p, normalize(F.sun.xyz));
  // past the coarsest held grid the ground ends (the quadtree draws no node there) and no lake lies: the grid's vertex goes
  // behind the far plane, so the water neither draws nor writes depth there and the sky shows where the land ends
  if (terrainHeld(x0, z0) < 0.5) { o.pos.z = -o.pos.w; }
  ${i&&!n?`o.vg = w2Gain(vec2f(x0, z0));   // waterDetail: the variation layer per vertex (its noise is 123 m and longer: interpolated, it is the same)`:``}
  o.gain = gn; o.damp = dmp;
  o.boost = select(vec2f(1.0), vec2f(slopeBoost(shr.y, SU.reach.z), slopeBoost(shr.z, SU.reach.w)), suOn(${B.boost}u));   // #56 M1: v1 draws the bay's slopes × 2
  // fix(v2) frame look: does the straight view ray through this vertex reach the floor cut (DEEP1 under the surface) without
  // meeting the bed? The scene is rasterised without refraction, so a grazing ray over a shallow sill shows the bed far
  // beyond, where the terrain draws no node (wholly under 60 m): there the water must be its own opaque body, or the
  // cleared background showed through (the black band across Emerald Bay's mouth from cam E). The ray is tested at depths
  // DEEP1 / 16, / 8, / 4, / 2, 3/4 and all of it (six height reads); hole = the share it passes the cut clear. Only where it
  // can matter: water over a bed shallower than DEEP1 seen at a grazing angle (the ray runs 3 × further than it sinks); over
  // the deep lake the body is opaque anyway, and over land or a steep view the bed below is the one drawn (one read)
  { let toE = F.cam.xyz - p; let hz = max(length(toE.xz), 1e-3); let dirH = -toE.xz / hz; let k = hz / max(toE.y, 0.05);
    var clear = 0.0;
    let d0 = -gd;
    if (d0 > 0.0 && d0 < DEEP1 && k > 3.0) {
      clear = 1.0;
      // A const table here crashes the Metal compiler in the underwater vertex program.
      var dd = array<f32, 6>(0.0625, 0.125, 0.25, 0.5, 0.75, 1.0);
      for (var j = 0; j < 6; j++) { let dj = DEEP1 * dd[j]; let q = vec2f(x0, z0) + dirH * min(dj * k, 4000.0);
        let g = terrainHeight(q.x, q.y); clear *= smoothstep(-6.0, 0.0, -(g + dj));
        if (clear == 0.0) { break; }   // fully blocked, later factors cannot restore visibility
      }
    }
    o.hole = clear; }
  ${n?`o.ground = gd;   // perf(v2) phone: the lite water reads the ground once a vertex, interpolated (the full water: once a pixel)`:``}
  return o;
}
// the sun's glint: a Beckmann highlight over the slope distribution (v1's; its tails fall off exponentially, where GGX's
// long tails washed the whole sea round the path), s2 the total mean-square slope, Schlick on the half vector, capped
fn glintOf(n: vec3f, v: vec3f, l: vec3f, s2: f32) -> f32 {
  let h = normalize(v + l);
  let nh = max(dot(n, h), 1e-3); let nh2 = nh * nh; let nv = max(dot(n, v), 0.1); let vh = max(dot(v, h), 0.0);
  let d = exp(-(1.0 - nh2) / (nh2 * s2)) / (PI * s2 * nh2 * nh2);
  let f = 0.02 + 0.98 * pow(1.0 - vh, 5.0);
  return min(d * f * 0.25 / nv, 40.0);
}
@fragment fn fs(v: WV) -> @location(0) vec4f {
  // K2: knocked down, no water inside the hull or the cockpit (render/hullMask.js; off upright): the premultiplied output × 0 there.
  // A multiply, not a discard: a discard in this stage moved the goldens' pixels (the compiler's code for the whole stage changed)
  let hullK = select(1.0, 0.0, wakeInHull(v.world));
  let toEye = F.cam.xyz - v.world; let dist = length(toEye); let V = toEye / max(dist, 1e-3);
  let w = warpOf(v.uv0.x, v.uv0.y);
  // the pixel's footprint on the water (its major axis, m): the anisotropic sample's level follows the minor axis (the
  // detail), so the slope's spread is read again at the level whose texel covers the whole footprint (water-aa.js)
  let xzw = v.uv0 + w;
  let fp = sqrt(max(max(dot(dpdx(xzw), dpdx(xzw)), dot(dpdy(xzw), dpdy(xzw))), 1e-12));
  // wake: the boat's maps here, and the slick's calm on the short cascades' ripples (v1's wakeCalm)
  let wk = wakeAt(v.uv0, fp);
  let calm = 1.0 - wakeSlick(v.uv0, wk.rough, F.cam.w) * WAKE_CALM;
  // the ground under the pixel (the soft shore's depth below; #56 M3: the shore's band)
  let gP = ${n?`v.ground`:`terrainHeight(v.uv0.x, v.uv0.y)`};
  // #56 M3: the shore here: the trains over the bed, the swash over the sand (none off the band or with no shore in view)
  var shAct = false; var shW: ShW; var shS = vec4f(0.0);
  if (shOn() && v.shv.x > 0.0 && gP > -SH_DIN && gP < SH_LAND) {
    let shTx = shoreTex(v.uv0);
    if (shTx.fade > 0.0) {
      shAct = true;
      if (gP < 0.0) { shW = shoreWaves(v.uv0, -gP, v.shv.x, F.cam.w, shTx); } else { shS = swashAt(v.uv0, gP, v.shv.x, F.cam.w, shTx); }
    }
  }
  // --- the wind on the water (render/windWater.js, audit W1–W3): the local wind, the lanes, the gust patch ---
  let wl = windLocal(v.world.xz); let wv = wl.xy; let localU = length(wv); let aroundU = wl.z;
  let fpV = v1Footprint(toEye);
  // the lake from above (render/waterAir.js): at an eye over AIR_WATER.eye[0] m the wind's slicks and lanes scale the short waves'
  // roughness (awM: the slope variance's multiplier; awTn its tone: rough water darker, a slick or a wake's slick silvery); 1 at a boat's eye, where none of it
  // is evaluated; and the boats' wakes from above (render/farWake.js): their slicks calm it, their V roughens it, their foam (fwFoam)
  let awK = ${n?`0.0`:`awEye()`}; var awM = 1.0; var fwFoam = 0.0; var awTn = 1.0;
  ${n?``:`if (awK > 0.0) {
    let fw = fwAt(v.uv0); let af = awField(v.uv0, atan2(wv.y, wv.x), F.spume.zw, fp, V.y);
    let m = awRough(af) * fwRough(fw); awTn = awToneOf(m); awM = mix(1.0, m, awK); fwFoam = fw.z * awK;
  }`}
  // off by default, 2026-11-26 (hook.setWindFx restores): the lane stripes and the aged-foam streaks below stay in the code (render/windWater.js lanesMode)
  var lane = 0.0;   // W3: v1's wind lanes as drawn (signed: rough lanes, smooth slicks), along the local wind
  var lanePos = 0.0;   // its positive part (the lanes' darkening, the roughening and the spume read it)
  if (localU > ${Nt[0]}.0) {
    let lv = laneVisAt(v.uv0, toEye, fpV);
    if (lv > 0.0) {
      if (wfxOn(${V.lanes}u)) { lane = spLane(v.uv0, localU, atan2(wv.y, wv.x), F.cam.w, F.spume.zw) * lv; lanePos = max(lane, 0.0); }
      else { lanePos = ${ee.meanPos} * smoothstep(${Y.laneOnset[0]}, ${Y.laneOnset[1]}, localU) * lv; }   // ?lanes=0: the stripes go, the mean stays (the signed lane's mean is 0, its positive part's 0.205)
    }
  }
  var gustW = 0.0;   // W1: the gust look's weight
  // filtered by the pixel (render/windWater.js): the contour as soft as the pixel; past GUST_BOX m of footprint, the mean over it.
  // From above (render/waterAir.js gustEdgeM) the contour eases over the metres a gust's edge really spans, not one pixel (a pixel
  // there is a fraction of a metre: a pixel-sharp contour read as a cut-out shape in the glitter), one read of the ratio (gustAir)
  let gAa = fwidth(localU / aroundU); let gdx = dpdx(v.world.xz); let gdy = dpdy(v.world.xz);
  if (wfxOn(${V.gust}u)) {
    if (awK < 1.0) {
      gustW = gustWeight(v.world.xz, wv, localU, aroundU, fp, gAa);
      let gb = smoothstep(${U[0].toFixed(1)}, ${U[1].toFixed(1)}, fp);
      if (gb > 0.0) { gustW = mix(gustW, gustBox(v.world.xz, select(gdy, gdx, dot(gdx, gdx) > dot(gdy, gdy)), fp, gAa), gb); }
    }
    ${n?``:`if (awK > 0.0) {
      // Break up broad contour lines from the air. The pilot's actual
      // gust cues below and the sailing view keep their full strength.
      let ratio = localU / max(aroundU, .30) + .039 * spNoise(v.uv0/18.5) + .021 * spNoise(v.uv0/5.4);
      let breeze = smoothstep(.86, 1.47, ratio);
      gustW = mix(gustW, .28 * breeze + .042 * gustAir(localU, aroundU, gAa * awGustSoft(fp)), awK);
    }`}
  }
  gustW = clamp(gustW + lanePos * ${ee.dark}, 0.0, 1.0);   // a lane darkens like a gust
  // the glider's gusts (render/gustDraw.js): the field the wing feels, as cat's paws; the wind texture's broad patches kept faint under
  // them, so the paws a pilot reads are the ones the wing meets
  if (gdOn()) { gustW = max(gustW * ${Pe.texKeep.toFixed(2)}, gdWater(v.world, fp)); }
  // 2026-12-02: over the clear shallows a gust's dark patch (it mirrors less) let the dim grazing bed through as a round dark disc on
  // the sand; there the patch keeps SHALLOW_GUST.k of its look, full again past the shelf (the gust still reads where a keel sails)
  gustW *= mix(${ri.k.toFixed(2)}, 1.0, smoothstep(${ri.depth[0].toFixed(1)}, ${ri.depth[1].toFixed(1)}, v.world.y - gP));
  let laneRip = 1.0 + lane * ${ee.rip};
  let rr = select(1.0, ripRel(localU), wfxOn(${V.gust}u));   // the short cascades follow the local wind
  var sl = vec2f(0.0); var slC = vec2f(0.0); var vr = vec2f(0.0); var jac = 1.0;
  var jacL = 1.0;   // the folds of the 600 and 85 m tiles alone (the whitecaps read the 12 m tile's through foldCells)
  var gn = v.gain;
  let on = SU.hs.w > 0.5;   // #56 M1 (water.m1 = false: the water before)
  // the displacement tiles first: the folds (the foam) and, #56 M1, the long waves' height here (v1's eta, the MTF's and the crest's)
  var eta = 0.0;
  ${Fi(3,`
    let L = F.water[c];
    var xz = v.uv0; if (c > 0u) { xz += w; }
    let d4 = textureSample(tDisp, sRep, xz / L, i32(c));
    let jc = mix(1.0, d4.w, select(v.damp.y, v.damp.x, c == 0u));   // v1: the folds fade with the depth's calm
    jac = min(jac, jc); if (c < 2u) { jacL = min(jacL, jc); }
    eta += d4.y * gn[c];
`)}
  let hsLoc = length(SU.hs.xyz * gn.xyz);   // the sea's Hs here (each tile's at the boat × its gain here)
  let mtf = select(1.0, mtfMod(eta, hsLoc), suOn(${B.mtf}u));   // #56 M1 (v1's MTF): the short waves pile on the long waves' crests
  // #56 M1: v1's slope gain on the 85 and 12 m tiles where the pixel resolves their waves (SURF.boostReach): by the footprint's
  // minor axis, the one the anisotropic sample resolves (at a low eye the waves across the view stay sharp far out)
  let fpMin = sqrt(max(min(dot(dpdx(xzw), dpdx(xzw)), dot(dpdy(xzw), dpdy(xzw))), 1e-12));
  let bst = vec2f(mix(1.0, v.boost.x, 1.0 - smoothstep(0.5 * SU.reach.x, SU.reach.x, fpMin)), mix(1.0, v.boost.y, 1.0 - smoothstep(0.5 * SU.reach.y, SU.reach.y, fpMin)));
  // waterDetail (features.js waterDetail): each cascade's slope gain from an aperiodic noise, filtered by the footprint (W2.far: the
  // lake's mean where a pixel spans its cells); vg on the slopes, vg2 on the second moments
  ${i&&!n?`let vgK = smoothstep(${ki(Ei.far[0])}, ${ki(Ei.far[1])}, fp); let vg = mix(v.vg, W2_G, vgK); let vg2 = mix(v.vg * v.vg, W2_G2, vgK);`:``}
  ${Fi(ti,`
    let L = F.water[c];
    var xz = v.uv0; if (c > 0u) { xz += w; }
    ${i&&!n?`if (c == 3u) { xz = W2_ROT * xz + vec2f(0.37, 1.13); }   // waterDetail: the 2.1 m layer turned off the other tiles' lattice
    var s4 = textureSample(tSlope, sRep, xz / L, i32(c));
    var m4 = textureSampleLevel(tSlope, sRep, xz / L, i32(c), footprintLod(fp, L));
    if (c == 3u) { s4 = w2Back(s4); m4 = w2Back(m4); }
    // Short wind chop crosses the dominant train. Sample the same evolving
    // 12 m spectrum obliquely so its speed and crest modulation track the
    // wind. Only the resolved surface needs the extra tap. Preserve the
    // slope power and combine independent variances, never raw moments.
    if (c == 2u && fp < 0.48 && awK < 1.0) {
      let oblique = 0.43 * smoothstep(0.018, 0.11, hsLoc) * (1.0 - smoothstep(0.08, 0.48, fp)) * (1.0 - awK);
      let primary = sqrt(1.0 - oblique * oblique);
      let uvCross = (W2_ROT * xz + vec2f(5.72, 3.41)) / L;
      let x4 = textureSampleLevel(tSlope, sRep, uvCross, i32(c), footprintLod(fp, L));
      let sec = w2Back(x4);
      let m = primary * m4.xy + oblique * sec.xy;
      let vv = max(m4.zw - m4.xy * m4.xy, vec2f(0.0));
      let xx = max(x4.zw - x4.xy * x4.xy, vec2f(0.0));
      let variance = mix(vv, w2Back(vec4f(0.0, 0.0, xx)).zw, oblique * oblique);
      s4 = vec4f(primary * s4.xy + oblique * sec.xy, s4.zw);
      m4 = vec4f(m, m * m + variance);
    }
    // The camera resolves a second capillary direction. The slope moments
    // and crest timing come from the same evolving short-wave spectrum.
    if (c == 3u && fp < .092 && awK < 1.) {
      let k = .56 * smoothstep(.015,.12,hsLoc) * (1.-smoothstep(.018,.092,fp)) * (1.-awK);
      let m = textureSampleLevel(tSlope,sRep,(v.uv0+w+vec2f(.59,-.93))/L,i32(c),footprintLod(fp,L));
      let prop = sqrt(1.-k*k);
      let mean = prop*m4.xy + k*m.xy;
      let var0 = max(vec2f(0.),m4.zw-m4.xy*m4.xy);
      let var1 = max(vec2f(0.),m.zw-m.xy*m.xy);
      s4 = vec4f(prop*s4.xy+k*m.xy,s4.zw);
      m4 = vec4f(mean,mean*mean+mix(var0,var1,k*k));
    }
    s4 = vec4f(s4.xy * vg[c], s4.zw * vg2[c]); m4 = vec4f(m4.xy * vg[c], m4.zw * vg2[c]);`:`let s4 = textureSample(tSlope, sRep, xz / L, i32(c));                               // the mean slope
    let m4 = textureSampleLevel(tSlope, sRep, xz / L, i32(c), footprintLod(fp, L));    // the moments over the footprint`}
    // wake: 1 outside the slick; #21, #25: the cascade's gain here; #56 M1: v1's slope gain on the 85 and 12 m tiles, its MTF on the 12 and 2.1 m
    // W1, W3: the local wind and the lanes; the lanes from above on all but the 600 m tile
    let g0 = wakeGain(c, calm) * gn[c] * select(1.0, mtf, c >= 2u) * mix(1.0, rr * laneRip, WIND_RESP[min(c, 3u)]) * mix(1.0, sqrt(awM), min(f32(c), 1.0));
    let gk = g0 * select(select(1.0, bst.y, c == 2u), bst.x, c == 1u);
    let gm = select(g0, gk, suOn(${B.boostMirror}u));   // the mirror's mean ray: the gain too only with its own bit
    ${i&&!n?`// Resolved capillary ripples split the reflection without changing long-wave energy.
    let ripple = 1. + select(0., .32, c == 3u) * smoothstep(.045,.16,hsLoc) * (1.-smoothstep(.02,.12,fp));`:`let ripple = 1.;`}
    let gs = gk * ripple;
    sl += s4.xy * gs; slC += m4.xy * gm * ripple; vr += max(m4.zw - m4.xy * m4.xy, vec2f(0.0)) * gs * gs;
`)}
  let st = stormSlope(v.uv0, fp);   // M5e: the rain's rings (near), its hiss and the outflow's band (roughness)
  sl += st.xy;
  // wake: the Kelvin crests bend the normal, the mirror's ray with it (v1's); from above the far wakes (render/farWake.js) draw the V
  // instead (the map's crests read as ruled dark lines there)
  let wkK = 1.0 - awK; sl += wk.slope * wkK; slC += wk.slope * wkK;
  // the player's hull (render/boat/hullRim.js): her plan's distance and gradient, read only near her (else far: no rim, band or lace)
  var hG = vec3f(9.0, 0.0, 0.0); if (heroNear(v.world.xz)) { hG = heroPlanG(v.world.xz); }
  let hRS = heroRimSlope(hG); sl += hRS; slC += hRS;   // the rim and the narrow lip bend the normal and the mirror's ray
  // #56 M3: the shore trains' slopes where the pixel resolves their wave; past it their slope is roughness (steady, no flicker)
  var shV = 0.0;
  if (shAct && shW.a0 > 0.0) {
    let lam = 2.0 * PI / max(shW.k0, 1e-3); let rs = 1.0 - smoothstep(0.15 * lam, 0.5 * lam, fp);
    sl += shW.slope * rs; slC += shW.slope * rs; shV = 0.5 * dot(shW.slope, shW.slope) * (1.0 - rs);
  }
  // W1: the gust's fine ripples (v1's D1: 13 and 8.3 cm, crossed, along the local wind, slope² 0.04 at full weight), as
  // roughness only (lostG, the rough Fresnel: a patch mirrors less and reads darker). v1 also bends the near normal with the
  // two cosines; on v2's smoother short cascades they drew a regular glinting lattice over the near water (v1's own note:
  // "the two fixed cosines made the regular stipple"), so they stay unresolved here (steady, never a flicker)
  var lostG = 0.0;
  if (gustW > 0.0) { let gs = sqrt(gustW * ${M.slope2} * gustFine(v.uv0, fp)) * calm * laneRip; lostG = gs * gs; }
  let n = normalize(vec3f(-sl.x, 1.0, -sl.y));
  // the unresolved slope variance: the footprint's (the mips) + the screen-space spread + a floor under the finest ripple
  // W3: the lanes roughen
  let sigma2 = 0.5 * (vr.x + vr.y) + screenVariance(dpdx(sl), dpdy(sl)) + AA_FLOOR * awM + st.z + lanePos * ${ee.slope2} + shV;
  let nv = max(dot(n, V), 1e-3);
  // Schlick, averaged over the facets the pixel cannot resolve (v1's rough Fresnel); #56 M1: × v1's Smith masking (the steeper
  // slopes' facets hide each other at grazing: the light goes to the next wave and the body, so troughs read dark)
  var fres = roughFresnel(nv, sigma2 + lostG) * select(1.0, smithMask(nv, 2.0 * sigma2), suOn(${B.mask}u)) * (1.0 - gustW * ${I.fres});   // W1: a gust patch mirrors less
  // the starlit night's Fresnel floor (v1's NIGHT_F0): 0 with the sun above e0, all of it under e1
  let nk = clamp((asin(clamp(normalize(F.sun.xyz).y, -1.0, 1.0)) * 57.29578 - ${si.e0.toFixed(1)}) / ${(si.e1-si.e0).toFixed(1)}, 0.0, 1.0);
  let nightF0 = ${si.f0.toFixed(3)} * nk * nk * (3.0 - 2.0 * nk);
  if (nightF0 > 0.0) { fres = fres + nightF0 * (1.0 - fres); }
  // the water over the bed here: the surface fades in over the first SHORE metres, so the shoreline is soft and the
  // waves' rise and fall moves it (the bed's own colour through the water column is the terrain pass's)
  let depth = v.world.y - gP;
  let soft = smoothstep(0.0, SHORE, depth);
  // the mirror's ray off the footprint's mean normal (its facets' spread is in the roughness, not in the ray: a ray off
  // the pixel's own normal re-rolled the mirror every frame; the glint keeps the pixel's normal, so the path glitters),
  // lifted by the roughness: a rough patch's lobe straddles the horizon and the half below it sees water, not sky, so
  // its mean reflection is the sky a little above the horizon (bluer and darker than the band at it)
  // #56 M1: where the footprint resolves the ripples (near the eye) the ray follows the pixel's own normal (v1's per-wave
  // mirror: dark troughs, bright faces); past SU_NEAR1 the footprint's mean, as before
  // (a facet tilted so far that its own ray dips under the horizon keeps the mean ray: the floor below would read the far
  // shore's waterline, a sand-coloured fleck, where the facet really sees the next wave)
  let nPix = vec3f(-sl.x, 1.0, -sl.y);
  let wPix = select(0.0, (1.0 - smoothstep(SU_NEAR0, SU_NEAR1, fp)) * smoothstep(0.02, 0.08, reflect(-V, normalize(nPix)).y), suOn(${B.near}u));
  let nC = normalize(mix(vec3f(-slC.x, 1.0, -slC.y), nPix, wPix));
  // M5d: the lift only within the horizon band (it fades to nothing by 3√σ² of elevation): above it the lobe clears the
  // horizon and a lifted ray missed the land a true mirror shows (the bay's walls stood 8° too low in the mirror at
  // cam I). Measured on the flicker metric against main at the same poses: with it 7.87 / 1.87 % and 16.6 / 3.38 %
  // (13:00 and 18:45, 1280 × 720), without it 9.0 / 2.78 % and 17.2 / 3.72 %
  var R = reflect(-V, nC);
  let sp = sqrt(sigma2);
  R = normalize(vec3f(R.x, max(R.y + 1.5 * sp * (1.0 - smoothstep(0.0, 3.0 * sp, R.y)), 0.015), R.z));
  // the sky, M5a's deck and the land (terrain.js REFLECT) in the mirror, averaged over the facets' spread in elevation
  // (a slope's tilt doubles in the mirror: 2√σ²); a rough sea scatters the land: past a slope variance of 0.004 its
  // share fades to 60 %, the sky between the facets
  // #41c: the shore's ray off the footprint's normal with its slope damped (MIRROR.damp, as v1's reflections damp the
  // waves' bend): a pier mirrors as one soft, steady shape that sways with the swell, never broken into
  // flecks that re-roll every frame
  let Rs0 = reflect(-V, normalize(vec3f(-slC.x * ${Zt.damp.toFixed(3)}, 1.0, -slC.y * ${Zt.damp.toFixed(3)})));
  let Rs = normalize(vec3f(Rs0.x, max(Rs0.y, 0.015), Rs0.z));
  var skyR = stormSky(mirrorBlur(R, 2.0 * sp, mix(1.0, 0.6, smoothstep(0.004, 0.03, sigma2)), Rs));
  // A rough facet sees a broader, dimmer patch of the illuminated base.
  if (F.rain.y > 0.0 && any(F.skyNoon.zw != vec2f(0.0))) {
    let lamp = vec3f(F.skyNoon.z, max(600.0, F.track.w), F.skyNoon.w);
    let delta = R - normalize(lamp - v.world);
    let spread = 0.045 + 3.0 * sigma2;
    skyR += vec3f(0.67, 0.78, 1.0) * (min(F.rain.y, 0.55) * 0.11 / (spread * max(F.params.x, 1e-6))) * exp(-dot(delta,delta) / spread);
  }
  if (gustW > 0.0) { skyR = gustSky(skyR, gustW, skyRadiance(normalize(vec3f(R.x, ${I.skyUp}, R.z)))); }   // W1: a patch's facets see the open sky above
  // the lake from above: a lane mirrors a wider cone of the sky, a slick the ray; rough water reads darker, a slick silvery
  ${n?``:`if (awK > 0.0) { skyR = awSheen(skyR, LIGHT.sky.rgb, awM, awK) * mix(1.0, awTn, awK); }`}
  // the light on the surface (the foam's): the sky's irradiance (four 45° samples × π) and the sun's
  let sunDir = normalize(F.sun.xyz);
  var hullLight = 1.0;
  if (hG.x < 2.2) {
    hullLight = hullSun(hG.x, dot(hG.yz, sunDir.xz), sunDir.y);
  }
  // A ridge can hide the sun at the reflecting facet even when the camera
  // is in sunlight. Preserve skylight, moon glitter and the reflected sky.
  let direct = hullLight * v.ridgeSun;
  // The lake body, spray, foam and glitter see one moving shadow.
  // Keep glitter attenuation after its soft cap so the peak fades too.
  let transmission = cloudSunAt(v.world, sunDir);
  let eSky = LIGHT.sky.rgb; let eSun = LIGHT.sun.rgb * direct * transmission;
  let eSkyB = eSky + vec3f(0.86, 0.92, 1.0) * dot(eSky, vec3f(0.2126, 0.7152, 0.0722)) * ((STORM_BODY_V1 - 1.0) * F.storm.x * F.storm.z);
  let s = sunDir;
  let rCam = Rg + F.sky.z;
  let openSun = direct * F.sky.x * transAt(rCam, s.y) * step(0.0, raySphere(vec3f(0.0, rCam, 0.0), s, Rg) * -1.0) * F.storm.y;   // M5e: the cell's shade on the glint
  let sunPerp = openSun * transmission;
  // the glint over a lobe never narrower than half the clean sea's for the wind (a glitter path stays broad from the
  // sub-pixel ripples), its light gathered into the sun's facets the pixel holds and each rolled off softly toward 4 × the sky's
  // luminance round the sun (rolled off as a mean, a broad low-sun path sat at the ceiling: one flat white sheet)
  // #56 M1: Ultra's GGX lobe and Smith term over the same slope variance (render/water-surface.js); m1 off: v1's Beckmann lobe
  let fwv = fwidth(v.uv0); let fwUV = max(fwv.x, fwv.y); let fgx = dpdx(v.uv0); let fgy = dpdy(v.uv0);   // outside the branches below
  var glintL = 0.0;
  if (suOn(${B.glint}u)) {
    let ga2 = glintSigma2(sigma2, F.wind.x) * clamp(awM, 0.5, 2.0); let gg = glintGGX(n, V, s, ga2); glintL = gg.x;
    // the sun's facets (render/water-surface.js sunSpark): the lobe's light gathered into the facets the pixel holds, so the
    // roll-off below acts on a facet (a near path a scatter of sparks on dark water, a far one a band); the phone's too. The
    // sparks follow the waves (sparkWave: a sharper lobe over the pixel's normal, its mean the broad one's), drawn out along the
    // view at a grazing look
    if (glintL > 0.002 && suOn(${B.glitter}u)) {
      let wv = sparkWave(gg.z, normalize(s + V).y, max(ga2, SU_GFLOOR * SU_GFLOOR), sigma2, F.wind.x);
      let vh2 = V.xz / max(length(V.xz), 1e-4);
      // from above (render/waterAir.js) the facets are far under a pixel and the facet gathering is off (awK 1: a uniform branch):
      // the texture is the resolved waves' own (the 12 and 2.1 m tiles' slopes at the pixel, sharpened by sparkWave over the lobe's
      // core: its D over its peak), with what the pixel cannot resolve in the lobe's width (LEAN, render/water-aa.js), so the path
      // moves only with the waves and away from the sun the open water keeps no speckle
      var gk = 1.0;
      if (awK < 1.0) { gk = wv * sunSpark(v.uv0, fwUV, suFacetsPer(gg.y, gg.z, gg.w) * wv, F.cam.w, vh2, 1.0 - smoothstep(0.05, 0.5, V.y)); }
      ${n?`glintL *= gk;`:`glintL *= mix(gk, mix(1.0, wv, smoothstep(0.02, 0.15, gg.y * PI * max(ga2, SU_GFLOOR * SU_GFLOOR))), awK);`}
    }
  } else { glintL = glintOf(n, V, s, glintSigma2(sigma2, F.wind.x)); }
  // #18: sealed by the deck; W1: a patch's rough facets scatter the glitter
  var glint = (1.0 - 0.48 * F.sky.y) * rollOff(openSun * glintL, AA_CAP_MUL * dot(skyRadiance(s), LUMA)) * stormGlint(s) * transmission * (1.0 - gustW * ${I.glint});
  // the moon's glitter path (look/v2-night-look): the sun's lobe off the moon, each facet cell on its own clock (the glint's
  // glitter, weighted MOON_GLINT.glitter: a broken path of sparkles, not a stripe); only with the moon up at night (a uniform
  // branch: no cost by day); its light the moon's share × MOON_GLINT.k, sealed by the deck and the storm as the sun's
  if (F.moon.y > 0.0 && F.night.x > 0.0) {
    let mDir = normalize(F.moon.xyz);
    let mPerp = ${li.k.toFixed(4)} * moonShare() * transAt(rCam, mDir.y) * F.storm.y;
    let gm4 = glintGGX(n, V, mDir, 2.0 * sigma2 * ${li.lobe.toFixed(2)}); var mL = gm4.x;   // the pixel's own slopes, no wide floor: each wave face catches the moon or not
    ${n?``:`if (mL > 0.01) { let gq = glitter(v.uv0 + 3.7, fwUV, gm4.y, gm4.z, gm4.w, F.cam.w); mL *= mix(1.0, gq * gq, ${li.glitter.toFixed(3)} * smoothstep(SU_GN0, SU_GN1, dist)); }   // squared: the far path a scatter of sparkles, each cell on its own clock`}
    glint += rollOff(vec3f(${li.colour.map(e=>e.toFixed(3)).join(`, `)}) * (mPerp * mL), ${li.cap.toFixed(4)}) * stormGlint(mDir) * (1.0 - gustW * ${I.glint});
  }
  // premultiplied over the bed (the terrain pass drew it through the water): the surface reflects F of the sky and
  // passes 1 − F of what is below; foam covers both; the air's transmittance and in-scatter (the aerial perspective)
  // apply to what the surface adds and, through the alpha, to the bed's share it lets through
  // wake: the strip as the eye sees it and the bow wave's roll (v1's: at most 0.95 and 0.85), over the whitecaps' foam
  let wakeF = max(min(wakeFoamVisible(v.uv0, wk.foam, F.cam.w, smoothstep(0.01, 0.12, length(sl)), fp), 0.95), min(wk.roll, 0.85)) * wkK;   // from above: the far wakes' white
  var capF = (1.0 - smoothstep(${di.full}, ${di.onset}, jac)) *   /* Safari: edges ordered (low < high), the phone pass */ smoothstep(${di.windLo}.0, ${di.windHi}.0, F.wind.x) * ${di.cover};
  var capCol = vec3f(0.55) * (eSky + eSun) / PI;
  // #56 M1: Ultra's whitecap foam (render/water-surface.js capCover) on v1's coverage: the fold's depth under J0 (the turbulence's
  // quantile at Monahan's share for the wind, SU.share.w) is the density, the baked pattern eroded by it (young foam solid,
  // ageing foam thinning to lace as the turbulence recovers), v1's wind onset the share drawn; the billows' bump and crease
  // shade, thin foam tinted by the water under it, the sun through thin foam, a sheen on the bubble tops
  if (suOn(${B.foam}u)) {
    capF = 0.0;
    // audit W2: the onset on the LOCAL wind (v1's whitecaps gate on it: gusts cap, lees do not); off (the A/B): the frame's wind
    // storm round 2 (2026-11-18): under the outflow the whitecaps and the spume read the storm's wind (STORM_WATER.foam: the local
    // wind × (1 + foam × the outflow's strength)), so they start at the storm's ~10 m/s, not only past 12, and fade as it clears
    let foamU = localU * (1.0 + STORM_FOAM * F.front.w * F.storm.x);
    let capWind = select(F.wind.x, foamU, wfxOn(${V.caps}u));
    var windF = smoothstep(SU_ON0, SU_ON1, capWind);
    // the 12 m tile's fold through world cells (render/water-surface.js foldCells; under the onset, no tap): its copies no
    // longer fold in step on a 12 m lattice (white dots flashing together at dusk, 2026-11-15)
    var dens = 0.0;
    let skB = F.storm.x * F.front.w;   // the storm's outflow here (0 fair)
    var fmFilm = 0.0;   // waterDetail: the remembered foam's thin film (web-ocean's translucent margin), over the eroded caps
    if (windF > 0.0) {
      let fc = foldCells(v.uv0 + w, F.water[2], 2, fgx, fgy, v.damp.y, F.cam.w);   // the cell's weight on the density: the foam erodes as it closes
      dens = capDens(fc.x, fc.y, jacL, SU.share.w);   // the long waves' folds steepen the 12 m cell's, never cap alone (SURF.longK)
      ${i&&!n?`// a storm's caps come from the foam map alone (render/web-ocean/foamMap.js: broken along the crests, remembered where
      // they broke): the bare folds live a fraction of a second each and flickered as glitter
      dens *= 1.0 - skB;`:`dens *= mix(1.0, ${Ti.capKeep.toFixed(2)} * smoothstep(0.1, 0.7, eta / max(hsLoc, 0.05)), skB);   // no foam map: the storm's caps few, on the big crests`}
      ${i&&!n?`// waterDetail, fix 2 (web-ocean's foam map, MIT): the caps' foam remembered where it broke, fading over seconds, drifting
      // downwind; aged foam (no freshness left) broken into wind-aligned streaks, fresh foam dense (its read); never more than
      // the density's own ceiling, so the caps' share and their shading stay v2's; the depth's calm as the caps'
      let fm = fmAt(v.uv0);
      if (fm.x > 0.002) {
        var st = 0.5;   // mean of the streak map when disabled
        if (wfxOn(${V.streaks}u)) {
          // the streaks on two fixed directions (spume.js SPUME.binDeg apart) cross-faded by the wind, riding the foam's drift
          // (F.spume.zw: the same 3 % of the wind as the map's): turned with the wind about the world's origin, they swept
          // sideways at the boat's distance from it × the turn's rate during a shift (the lanes' fault, render/spume.js laneAt)
          let fb = F.wind.y / FM_BIN; let fk = floor(fb); let fw1 = smoothstep(FM_FADE.x, FM_FADE.y, fb - fk); let fw0 = 1.0 - fw1;
          var streak = 0.0;
          for (var j = 0; j < 2; j++) {
            let wj = select(fw0, fw1, j == 1);
            if (wj > 0.0) {   // one tap inside a bin's middle, two only across its fade
              let a = (fk + f32(j)) * FM_BIN; let wd = vec2f(cos(a), sin(a)); let wp = vec2f(-wd.y, wd.x); let ux = v.uv0 - F.spume.zw;
              let su = vec2f(dot(ux, wd), dot(ux, wp)) * FM_STREAK;
              let sgx = vec2f(dot(fgx, wd), dot(fgx, wp)) * FM_STREAK; let sgy = vec2f(dot(fgy, wd), dot(fgy, wp)) * FM_STREAK;
              streak += (textureSampleGrad(tSlope, sRep, su, FOAM_LAYER, sgx, sgy).r - 0.5) * wj;
            }
          }
          st = 0.5 + streak / sqrt(fw0 * fw0 + fw1 * fw1);
        }
        let freshK = clamp(fm.y * 2.0, 0.0, 1.0);
        let aged = clamp(fm.x * FM_GAIN, 0.0, 1.0) * mix(smoothstep(0.25, 0.75, st) * 1.2, 1.0, freshK);
        // a storm's cap (STORM_WATER.capMem, capDens): densest while it breaks, then its density falls with the remembered foam
        // (half-life 1.7 s), so the lace erodes it from the edge in over seconds; its own lace replaces the film
        let capMem = smoothstep(${Ti.capMem[1].toFixed(2)}, 1.0, fm.x * ${Ti.capMem[0].toFixed(2)})
          * mix(${Ti.capDens[0].toFixed(2)}, ${Ti.capDens[1].toFixed(2)}, freshK);
        dens = max(dens, mix(aged, capMem, skB) * v.damp.y);
        fmFilm = aged * v.damp.y * (1.0 - freshK) * FM_FILM * (1.0 - skB);
      }`:``}
    }
    // storm round 4 (2026-11-18, the NOAA Beaufort 6 and 7 plates): the storm's foam is a persistent field, not flakes. The long
    // tiles' turbulence (jacL: the 600 and 85 m waves' Jacobian with Ultra's memory, render/water.js ASSEMBLE: it follows a fold
    // down at once and recovers at SURF.foamRec / s) is the foam's age where a big breaker collapsed: fresh, a bright core;
    // ageing, a marbled web (the baked Voronoi lace at two large scales, thresholded higher as it ages: thin foam lines round
    // dark holes) that dissolves over seconds. It sits in the surface's rest frame (v.uv0), so it rides with the water. Far
    // (the web past STORM_WATER.marbleFar m a pixel) it turns into an even sheen of its own mean (the mips, no flicker). The
    // short (12 m) folds stay the whitecaps, broken on the crests (the foam map, above). 0 with no storm
    var mF = 0.0; var mCol = vec3f(0.0);
    if (skB > 0.0) {
      let age = 1.0 - smoothstep(${Ti.ageJ[0].toFixed(2)}, ${Ti.ageJ[1].toFixed(2)}, jacL);
      if (age > 0.0) {
        // the marbling: a Worley cell network (F2 − F1: thin lines round dark holes) at two scales, its cells warped by the baked lace
        // so no line is straight; the lines thick while fresh (the patch nearly filled), thinning to a fine web as it ages
        let mk0 = ${Ti.marble[0].toFixed(4)};
        let warp = (textureSampleGrad(tSlope, sRep, v.uv0 * mk0 + 0.31, FOAM_LAYER, fgx * mk0, fgy * mk0).rg - 0.5) * ${Ti.warp.toFixed(2)};
        let e0 = worleyEdgeW(v.uv0 / ${Ti.cellM[0].toFixed(1)} + warp);
        let e1 = worleyEdgeW(v.uv0 / ${Ti.cellM[1].toFixed(1)} + warp * 1.7 + 7.3);
        let wid = mix(${Ti.lineW[0].toFixed(3)}, ${Ti.lineW[1].toFixed(3)}, age);   // the line's half width, cell units: old → fresh
        let px0 = fp / ${Ti.cellM[0].toFixed(1)}; let px1 = fp / ${Ti.cellM[1].toFixed(1)};   // a pixel in cell units (the lines' AA)
        let lines = max(1.0 - smoothstep(wid, wid + px0 + 0.02, e0), (1.0 - smoothstep(wid * 0.7, wid * 0.7 + px1 + 0.02, e1)) * 0.5);
        let core = smoothstep(${Ti.core[0].toFixed(2)}, ${Ti.core[1].toFixed(2)}, age);
        var cov = max(lines, core) * smoothstep(0.0, 0.12, age);
        let farK = smoothstep(${Ti.marbleFar[0].toFixed(2)}, ${Ti.marbleFar[1].toFixed(2)}, fp);
        cov = mix(cov, age * ${Ti.sheen.toFixed(2)}, farK);
        mF = cov * skB * mix(${Ti.webA.toFixed(2)}, ${Ti.coreA.toFixed(2)}, core);
        mCol = stormMurkColour() * mix(${Ti.webLit.toFixed(2)}, ${Ti.capLit.toFixed(2)}, core) * mix(1.0, 0.85, farK);
      }
    }
    if (dens > 0.0 && windF > 0.0) {
      // 2026-12-02: the caps torn into streaks along the wind (render/water-surface.js CAP_BREAK: mean 1, so their area holds),
      // their edge soft where the pattern has faded and thin foam (a low density) partly see-through: short streaky crests of foam, never hard-edged white slabs
      // a light breeze's caps (the frame's mean wind under SURF.lightCap's ramp) are small, thin spills on a short sea: their density
      // scaled down, so a gust over a light day shows a few short streaks, never a scatter of solid white specks on the deep water
      let lightK = mix(SU_LIGHT.z, 1.0, smoothstep(SU_LIGHT.x, SU_LIGHT.y, F.wind.x));
      let densB = min(dens * lightK * (${P.lo.toFixed(3)} + ${P.span.toFixed(3)} * capStreak(v.uv0, F.wind.y, fp)), 1.0);
      // 2026-12-01: the pattern drawn here (render/water-surface.js FOAM_PROC_WGSL: a sheet with holes and 15, 5 and 2 cm
      // bubbles, after web-ocean-3d, MIT), not read from the bake; its relief the pattern itself (the sheet high, the holes low and
      // shaded), its slope from the pixel's derivatives through the surface's (fgx, fgy), damped and capped: no glitter at the edges
      let pat = foamProc(v.uv0, ${n?`max(fp, 0.07)   /* the lite water: the sheets and the density only */`:`fp`});
      let fh = pat;
      let fdx = dpdx(pat); let fdy = dpdy(pat); let fdet = fgx.x * fgy.y - fgx.y * fgy.x;
      var fg = vec2f(fgy.y * fdx - fgx.y * fdy, fgx.x * fdy - fgy.x * fdx) / select(1e9, fdet, abs(fdet) > 1e-12) * 0.04;
      fg = fg * min(1.0, 1.5 / max(length(fg), 1e-6));
      let fN = normalize(n - vec3f(fg.x, 0.0, fg.y) * (0.03 + 0.12 * densB));
      let ao = mix(0.45, 1.0, smoothstep(0.15, 0.75, fh));
      let solid = smoothstep(0.2, 0.9, densB * (0.55 + 0.7 * fh));
      let alb = mix(SU_FTINT, vec3f(0.95), max(solid, smoothstep(0.3, 0.9, pat) * 0.6));
      let lit = sunPerp * ((0.15 + 0.85 * clamp(dot(fN, s) * 0.8 + 0.2, 0.0, 1.0)) * mix(ao, 1.0, 0.4) + pow(clamp(dot(s, -V), 0.0, 1.0), 4.0) * 0.4 * (1.0 - solid)) + eSky * 1.1 * ao;
      capCol = (SU_FBRIGHT * alb * lit + sunPerp * pow(max(dot(fN, normalize(V + s)), 0.0), 90.0) * 0.5 * smoothstep(0.55, 0.85, fh) * solid) / PI;
      var cover = capCoverSoft(densB, pat, fp);
      var stormLit = mix(0.7, 1.0, solid);
      ${i&&!n?`if (skB > 0.0) {
        // a storm cap erodes on the baked lace at metres' scale (the shore's white water's rule, below): its edge thins to lace
        // as its density falls, and far off the lace's mips keep it an even sheen, never specks. Its light: the lace's own
        // relief (its height)
        let kL = ${Ti.capLace.toFixed(2)};
        let lc = textureSampleGrad(tSlope, sRep, v.uv0 * kL + 0.17, FOAM_LAYER, fgx * kL, fgy * kL);
        cover = mix(cover, smoothstep(1.0 - densB * 1.1, 1.2 - densB * 1.1, lc.r * 0.6 + lc.g * 0.4) * sqrt(densB), skB);
        stormLit = mix(stormLit, mix(0.75, 1.0, smoothstep(0.2, 0.8, lc.g)), skB);
      }`:``}
      // storm round 4: the caps white as the overcast (STORM_WATER.capLit), never a glow (the bloom's knee stays above it)
      capCol = mix(capCol, stormMurkColour() * ${Ti.capLit.toFixed(2)} * stormLit, F.storm.x * F.storm.z);
      capF = cover * mix(0.8, 1.0, solid) * mix(0.5, 1.0, smoothstep(0.25, 0.9, densB)) * windF * mix(1.0, SU_FFARK, smoothstep(SU_FFAR0, SU_FFAR1, fp));   // the far specks at half
      capF = foamHoles(capF, pat, fp);   // the holes and bubbles show through even dense foam (their mean kept: no change of brightness with distance)
      // v1's spume (render/spume.js): past 12 m/s of local wind the folds' foam streaks along the lanes, added to the caps
      // (v1's clamp(cap + spume, 0, 1)), the fold's depth as v1's breaking measure
      if (wfxOn(${V.caps}u)) { capF = min(capF + spumeOf(foamU, dens, lanePos), 1.0); }
      ${i&&!n?`capF = max(capF, fmFilm * (0.55 + 0.45 * pat) * windF * mix(1.0, SU_FFARK, smoothstep(SU_FFAR0, SU_FFAR1, fp)));   // waterDetail: the film under the lace`:``}
    }
    if (mF > 0.0) { let tot = 1.0 - (1.0 - capF) * (1.0 - mF); capCol = (capCol * capF + mCol * mF * (1.0 - capF)) / max(tot, 1e-4); capF = tot; }
    ${i&&!n?`// In fair weather keep open-water foam on high, compressed crests.
    // Aged foam between crests made bands across the whole lake. Use the
    // simulated wave height and horizontal Jacobian together. Keep the
    // result independent of lens resolution, and leave hull contact alone.
    let peak = smoothstep(.14,.49,eta / max(hsLoc,.07));
    let folding = 1. - smoothstep(.55,.96,jac);
    let breaking = peak * folding;
    // Keep wind shifts readable from the helm. Strong gusts rip the
    // tops off waves even outside a storm, with spume above 12 m/s.
    let sprayK = smoothstep(5.,13.,capWind);
    let sparse = mix(.001 + .080 * breaking * breaking, .14 + .86 * breaking, sprayK);
    let overhead = smoothstep(6.,18.,F.cam.y);
    capF *= mix(1.,sparse,overhead * (1. - F.storm.x) * smoothstep(1.,4.,depth));`:``}
    // (the storm's wind streaks, round 3, are removed (2026-11-18): thin foam lines drawn along the wind that shook frame to frame
    // on the storm water; the caps, the marbled patches and v1's spume stay)
    // #56 M3: the shore's white water in M1's foam (Ultra's, render/shore.js): the breakers' whitewater riding shoreward with the
    // bore (a two-phase flow map), the lace left in the surf zone drifting in, the swash's bore line and the waterline's edge;
    // the pattern and shading are the whitecaps', so all the lake's foam matches
    if (shAct) {
      var sCov = 0.0; var sPat = 0.0; var sFh = 0.5; var sFg = vec2f(0.0); var sDen = 0.0;
      let shF0 = clamp(shW.foam, 0.0, 1.0);
      if (shF0 > 0.0) {
        let vel = shW.dir * shW.w0 / max(shW.k0, 1e-3); let sc = 0.3;
        let f0 = fract(F.cam.w / 2.5); let f1 = fract(F.cam.w / 2.5 + 0.5); let wb = abs(2.0 * f0 - 1.0);
        let b0 = textureSampleGrad(tSlope, sRep, (v.uv0 - vel * (f0 * 2.5)) * sc, FOAM_LAYER, fgx * sc, fgy * sc);
        let b1 = textureSampleGrad(tSlope, sRep, (v.uv0 - vel * (f1 * 2.5)) * sc + 0.43, FOAM_LAYER, fgx * sc, fgy * sc);
        let sh_ = mix(b0.g, b1.g, wb);
        let pt = mix(b0.r, b1.r, wb) * 0.3 + sh_ * 0.45 + textureSampleGrad(tSlope, sRep, v.uv0 * 0.06 + 0.5, FOAM_LAYER, fgx * 0.06, fgy * 0.06).r * 0.25;
        sCov = smoothstep(1.0 - shF0 * 1.1, 1.2 - shF0 * 1.1, pt) * sqrt(shF0);
        sPat = pt; sFh = sh_; sDen = shF0; sFg = (mix(b0.ba, b1.ba, wb) - 0.5) * 64.0 * sc;
      }
      ${n?``:`if (shW.residual > 0.0 && shPart(4u)) {
        let fq = fract(F.cam.w / 8.0); let drift = shW.dir * 1.5; let sc2 = 0.12;
        let r0 = textureSampleGrad(tSlope, sRep, (v.uv0 - drift * fq) * sc2, FOAM_LAYER, fgx * sc2, fgy * sc2).r;
        let r1 = textureSampleGrad(tSlope, sRep, (v.uv0 - drift * fract(fq + 0.5)) * sc2 + 0.5, FOAM_LAYER, fgx * sc2, fgy * sc2).r;
        let rp = mix(r0, r1, abs(2.0 * fq - 1.0));
        let rc = smoothstep(1.2 - shW.residual, 1.35 - shW.residual, rp) * shW.residual;
        if (rc >= sCov) { sPat = rp; sFh = 0.5; sFg = vec2f(0.0); sDen = shW.residual * 0.5; }
        sCov = max(sCov, rc);
      }`}
      // the swash's bore line and the edge where the water thins to nothing on the bed (the contact line moves with the waves)
      let filmFoam = smoothstep(0.0, 0.01, shS.x) * (1.0 - smoothstep(0.02, 0.12, shS.x)) * 0.55;   // the thin swash is bubbly (the bore's foam carried up and back)
      let eD = clamp(max(max(shS.y * 0.9, filmFoam), (1.0 - smoothstep(0.0, 0.12, depth)) * smoothstep(0.01, 0.04, shW.a0) * 0.8 * step(gP, 0.0)) * shF(10u), 0.0, 1.0);   // shF(10u): the whitewater's wind share (render/shore.js P.white)
      if (eD > 0.0) {
        let lc = textureSampleGrad(tSlope, sRep, v.uv0 * 0.35, FOAM_LAYER, fgx * 0.35, fgy * 0.35);
        let ec = smoothstep(1.0 - eD, 1.25 - eD, lc.r * 0.6 + lc.g * 0.4) * sqrt(eD);
        if (ec >= sCov) { sPat = lc.r; sFh = lc.g; sFg = (lc.ba - 0.5) * 64.0 * 0.35; sDen = eD; }
        sCov = max(sCov, ec);
      }
      // where the pixel's footprint outgrows the pattern (past ≈ 0.15–0.6 m), its mean in place of the thresholded lace: a far
      // beach's white line steady, never flecks that flip with a millimetre of camera (the no-flicker ruling)
      let sRes = 1.0 - smoothstep(0.15, 0.6, fp);
      sCov = mix(0.45 * max(clamp(shW.foam, 0.0, 1.0), max(shW.residual * 0.5, eD)), sCov, sRes);
      if (sCov > 0.0) {
        let fN = normalize(n - vec3f(sFg.x, 0.0, sFg.y) * (0.03 + 0.12 * sDen));
        let ao = mix(0.45, 1.0, smoothstep(0.15, 0.75, sFh));
        let solid = smoothstep(0.2, 0.9, sDen * (0.55 + 0.7 * sFh));
        let alb = mix(SU_FTINT, vec3f(0.95), max(solid, smoothstep(0.3, 0.9, sPat) * 0.6));
        let lit = sunPerp * ((0.15 + 0.85 * clamp(dot(fN, s) * 0.8 + 0.2, 0.0, 1.0)) * mix(ao, 1.0, 0.4) + pow(clamp(dot(s, -V), 0.0, 1.0), 4.0) * 0.4 * (1.0 - solid)) + eSky * 1.1 * ao;
        let sCol = (SU_FBRIGHT * alb * lit + sunPerp * pow(max(dot(fN, normalize(V + s)), 0.0), 90.0) * 0.5 * smoothstep(0.55, 0.85, sFh) * solid) / PI;
        let sF = sCov * mix(0.8, 1.0, solid);
        if (sF >= capF) { capCol = sCol; }
        capF = max(capF, sF);
      }
    }
  }
  // her contact band (render/boat/hullRim.js HULL_BAND): the lace by her side, in the water's own foam; white water in its own light,
  // as the whitecaps keep theirs (under the keep it read as tan flecks darker than the sky in the water beside it)
  let hD = hG.x;
  let hLace = ${o?`heroLace(v.world.xz, hD, F.cam.w, heroLaceGate(F.wind.x), fp)`:`0.0`};
  let foam = max(max(max(capF, wakeF), hLace), fwFoam);
  let laceCol = vec3f(${$r.albedo.toFixed(2)}) * (eSky + eSun) / PI; let laceTop = step(max(capF, wakeF), hLace) * step(1e-4, hLace);
  let foamCol = mix(mix(capCol, wakeFoamColour(n, s, eSky, eSun), wakeF / max(foam, 1e-4)), laceCol, laceTop);
  // past DEEP0 the bed fades out (the terrain stops drawing it below 60 m) and the water's own body, the bed's limit at
  // depth (the backscatter R∞ under the same light, terrain.js), takes its place
  var deep = max(smoothstep(DEEP0, DEEP1, depth), v.hole);   // fix(v2) frame look: the bed seen past a sill is not drawn (WV.hole)
  // the body is v2's own navy at every depth past the shelf (2026-11-13: round 4's mid-water tint removed)
  var colLift = vec3f(0.0);   // the lake from above: the bed's own column lit as the body (render/waterAir.js)
  // Lift the diffuse blue-green return separately from the sun glint.
  let summerBody = mix(vec3f(1.0), vec3f(1.8, 3.32, 2.44), F.sky.y);
  var body = stormSlate(summerBody * WUP * 0.98 * (eSun + eSkyB * mix(1.0, ${si.sky.toFixed(2)}, nk * nk * (3.0 - 2.0 * nk)) + nightLand() * ${si.body.toFixed(2)}) / PI * RINF);   // stormSlate: the storm overcast's grey (v1's approach); M5e: v1's night light on the lake's body (its hemisphere light lit the water by night)
${n?``:`  // the lake from above (render/waterAir.js): the column's cobalt, its tone moved by the roughness (awTn); the bed's share keeps its
  // column's light (render/bed.js: R∞ over 1 − e^(−K path), × the shelf's tint), lifted to the cobalt where it is darker (colLift), so the
  // shelf turns into the cobalt with no dark band at the drop-off
  if (awK > 0.0) {
    let tA = awTint(depth) * awTn; let tn = mix(vec3f(1.0), tA, awK);
    let tB = awBedTint(depth, select(1.0, F.look.x, F.look.x > 0.0));
    // Dry terrain can stand hundreds of metres above the grid. Negative path lengths overflow exp,
    // leaving NaNs even after multiplying by zero shoreline opacity.
    colLift = body * awK * max(tA - tB, vec3f(0.0)) * (1.0 - exp(-WK * max(depth, 0.0) * awPath(V.y, s.y))); body *= tn; deep = max(deep, awK * awCover(depth));
  }
  // feat/v2-look-ponlai: the far body takes the hue of the sky over the horizon ahead (WATER_FAR), its luminance kept
  // at a low sun only the path toward it takes the band's warm hue: the rest of the lake keeps its deep blue
  let sunPath = pow(max(dot(normalize(-V.xz + vec2f(1e-5, 0.0)), normalize(s.xz + vec2f(1e-5, 0.0))), 0.0), ${ci.duskLobe.toFixed(1)});
  let farSky = ${ci.k.toFixed(3)} * smoothstep(${ci.near.toFixed(1)}, ${ci.far.toFixed(1)}, dist) * (1.0 - F.storm.x) * mix(1.0, sunPath, duskW());
  if (farSky > 0.0) {
    let hzD = normalize(vec3f(-V.x, ${ci.up.toFixed(3)}, -V.z)); let hz = duskGlow(hzD, skyRadiance(hzD));   // the low sun's band in it (render/sky.js DUSK)
    body = mix(body, hz * max(dot(body, LUMA) / max(dot(hz, LUMA), 1e-6), ${ci.floor.toFixed(3)}), farSky);
  }
`}  // #56 M1: Ultra's crest subsurface (its k1): sun through a thin crest seen against the sun, the crest's height in Hs units
  // (a lake's crest is a tenth of Ultra's ocean's), thin folding crests more (v1's), in the body's own colour per unit light
  var sss = vec3f(0.0);
  // web-ocean-3d's crest light and wave body (render/water-surface.js SURF.crest, SURF.jelly; MIT, LICENSES/web-ocean-3d-MIT.txt).
  // Every input is smooth in space and time: the long tiles' height (eta) over the sea's Hs here, the footprint's mean normal
  // (the mirror's steady ray's, slC), the view and the sun; the pixel's own ripples never reach them, so the glow and the body
  // hold still (no twinkle). Nothing new is carried through the shader (a long-lived slope of its own cost 0.7 ms at 2560 x 1600)
  // The wind gates them (CR_W0..CR_W1 of the local wind): glassy water has no crests to light
  let nB = normalize(vec3f(-slC.x, 1.0, -slC.y));
  let windK = smoothstep(CR_W0, CR_W1, localU);
  let hRel = eta / max(hsLoc, CR_HSMIN);
  let hA = clamp(hRel, 0.0, 1.0);
  let awayS = clamp((CR_WRAP - dot(nB, s)) / (1.0 + CR_WRAP), 0.0, 1.0);   // the face turned from the sun, wrapped (no crawl along the crest)
  let acrossV = clamp(1.0 - abs(V.y), 0.0, 1.0);
  var crestB = 0.0; var crestC = vec3f(0.0);
  if (suOn(${B.jelly}u) && windK > 0.0) {
    // the column's light by the long waves' facing to the sun (centred on the sun's height) and by the wave's height
    body *= clamp(1.0 + JE_RELIEF * (dot(nB, s) - max(s.y, 0.0)), JE_RLO, JE_RHI) * (1.0 + JE_TROUGH * clamp(hRel, -1.0, 1.0) * windK);
    // the thin upper water carries skylight sideways (by height², more at grazing views and turned from the sun); it goes with the sky
    sss += JE_GLOW * windK * hA * hA * (0.4 + 0.6 * acrossV) * (0.4 + 0.6 * awayS) * CR_HUE * exp(-WK * CR_THIN) * eSkyB * 0.98 / PI;
    // the crest blend: a crest seen toward the light goes toward the scatter hue at the sky's brightness behind it, over the mirror too
    let lb = normalize(s.xz + vec2f(1e-5, 0.0)); let vb = normalize(-V.xz + vec2f(1e-5, 0.0));
    let tl = 0.5 + 0.5 * dot(vb, lb);
    let lobe = mix(JE_CROSS, 1.0, tl * tl * tl);
    let hue = CR_HUE * exp(-WK * CR_THIN);
    // at the brightness of the sky the surface already mirrors here (skyR: filtered, steady; no second sky read); at a low sun
    // (duskW) in the sky's own hue through the thin water: the day's teal under a rose or gold sky read as blue flecks
    let skyT = skyR * exp(-WK * CR_THIN);
    crestC = mix(hue / max(dot(hue, LUMA), 1e-4), skyT / max(dot(skyT, LUMA), 1e-6), duskW()) * dot(skyR, LUMA) * JE_LIFT;
    crestB = clamp(smoothstep(JE_P0, JE_P1, hRel) * lobe * (0.5 + 0.5 * awayS) * (0.4 + 0.6 * acrossV) * JE_BLEND * windK * (1.0 - nk), 0.0, JE_MAX);
  }
  if (suOn(${B.crest}u)) {
    if (windK > 0.0) {
      // the backlit glow: the HG lobe toward the sun × the face turned from it × Beer-Lambert through the water the light crossed
      // (thin at the crest, thick down the face) × the crest's share of the wave, thin folding crests more (v1's), in the sun's light
      let thick = mix(CR_THICK, CR_THIN, hA);
      sss += CR_K * windK * crestPhase(dot(-V, s)) * awayS * hA * (1.0 + SU_THIN * (1.0 - smoothstep(0.45, 0.95, jac))) * sunPerp * CR_HUE * exp(-WK * thick) / PI;
    }
  } else if (suOn(${B.sss}u)) {
    let k1 = SU_SSS * SU_CREST * clamp(eta / max(hsLoc, 0.03), 0.0, 1.5) * pow(clamp(dot(s, -V), 0.0, 1.0), 4.0) * pow(0.5 - 0.5 * dot(n, s), 3.0) * (1.0 + SU_THIN * (1.0 - smoothstep(0.45, 0.95, jac)));
    sss = k1 * sunPerp * WUP * 0.98 * RINF / PI;
  }
  // #56 M3: the breaking lip, sun through its thin water (Ultra's lip glow), strongest looking into the sun; the lake's blue-green
  if (shAct && shW.lip > 0.0) { sss += shW.lip * sunPerp * vec3f(0.012, 0.055, 0.065) * (0.3 + 2.5 * pow(clamp(dot(s, -V), 0.0, 1.0), 3.0)) / PI; }
  // the crest blend (SURF.jelly) makes that share of the surface the crest's colour, opaque: over the bed as over the mirror
  ${i&&!n?`// A partial polarizer on the elevated daylight camera. Use the
  // relative s/p Fresnel difference for air into water. At grazing
  // and at normal incidence the two terms coincide.
  let ci = clamp(nv,0.,1.);
  let ior = 1.333;
  let ct = sqrt(1.-(1.-ci*ci)/(ior*ior));
  let rs = (ci-ior*ct)/(ci+ior*ct);
  let rp = (ior*ci-ct)/(ior*ci+ct);
  let polarized = (rs*rs-rp*rp)/max(rs*rs+rp*rp,1e-6);
  let lens = 1.-.53*polarized*smoothstep(.06,.28,V.y)*smoothstep(.12,.52,F.sun.y);
  skyR *= lens;
  glint *= lens;`:``}
  let a0 = mix(fres + (1.0 - fres) * deep, 1.0, crestB);
  let r0 = mix(fres * skyR + (1.0 - fres) * (deep * body + (1.0 - deep) * colLift + sss), crestC, crestB) * (1.0 - heroBand(hD));   // her contact band: darker against her side
  let a = (a0 * (1.0 - foam) + foam) * soft;
  var Tair = vec3f(1.0);
  let inS = aerialParts(v.pos.xy, v.world, &Tair);
  // storm round 2: the spray mist (render/mist.js) off the crests in a strong local wind and under the outflow, denser in a gust
  // (the local wind over its surroundings, the gust patch); none under its onset and at F.mist.x = 0 (off: every pixel skips it)
  var mistA = 0.0; var mistRGB = vec3f(0.0);
  if (F.mist.x > 0.0) {
    let mk = mistWeight(localU * (1.0 + STORM_FOAM * F.front.w * F.storm.x), F.storm.x * F.front.w, localU / max(aroundU, 0.5) + gustW * 0.3) * F.mist.x;
    if (mk > 0.001) {
      mistA = mistCover(v.uv0, atan2(wv.y, wv.x), mk, smoothstep(0.0, 0.8, hRel), fp, abs(V.y)) * soft;
      mistRGB = (Tair * mistColour(eSky, sunPerp, s, V) + inS) * mistA;
    }
  }
  let col = (Tair * ((r0 + glint) * (1.0 - foam) + foamCol * foam) + inS * a / max(soft, 1e-4)) * soft;
  // v1's approach (2026-11-18): the water stays physical under a storm; its colour changes only through its inputs (the
  // mirror's dark grey lid, stormSky; the cell's shade on the sun and the glint; the rain's rings and roughness); its veil is the
  // height fog every draw shares (aerialParts), and the steel and the dark are the frame's grade (render/shaders.js stormGrade)
  // fix(v2) frame look: the navy kept. v1's camera exposes the day at EXPOSURE.v1Base (whites and greys as v1's under AgX's
  // shoulder); the water's surface (its mirror, body and foam over the bed) is never brighter than M2 drew it (sim/exposure.js waterKeep, F.look.x),
  // so the deep water reads its value before the change (the bed's column eases to the same past the shelf: render/bed.js)
  // #56 M1: the whitecaps' foam is white water, not the lake's surface: it keeps its own light (under the keep the old flat
  // foam read as tan smudges), and so does the lace by her side over them; the wake's foam keeps the keep (its look is the wake's)
  let keep = select(1.0, F.look.x, F.look.x > 0.0);
  let ownCol = mix(capCol, laceCol, laceTop);
  let capPart = select(vec3f(0.0), Tair * ownCol * (foam - min(wakeF, foam)) * soft, suOn(${B.foam}u));
  // #56 M3: the shore's own endings
  if (shAct) {
    if (gP >= 0.0) {
      // over the sand: the swash's thin film (its Fresnel share of the sky and the glint, the bore's foam) and the wet sand behind
      // it (the terrain drew the dry sand: the premultiplied alpha darkens it, glossy just after the backwash, drying in 5 s)
      let filmK = smoothstep(0.0, 0.008, shS.x);
      let wetA = SH_WET * max(shS.z, filmK);
      let fF = fres * filmK;
      let aB = 1.0 - (1.0 - fF) * (1.0 - wetA) * (1.0 - foam);
      let sheen = 0.35 * fres * smoothstep(0.55, 1.0, shS.z) * (1.0 - filmK);
      let colB = Tair * ((fF + sheen) * skyR + glint * filmK) * (1.0 - foam) + inS * aB;
      return cloudOver(mistOver(vec4f(colB * keep + Tair * capCol * foam, aB), mistA, mistRGB) * hullK, v.world);
    }
    // over the bed: the foam reaches the waterline (the surface's soft fade is the calm water's edge)
    let sfo = max(soft, smoothstep(0.0, 0.03, depth));
    let aS = a0 * (1.0 - foam) * soft + foam * sfo;
    let colS = Tair * (r0 + glint) * (1.0 - foam) * soft + Tair * foamCol * foam * sfo + inS * aS;
    let capS = select(vec3f(0.0), Tair * ownCol * (foam - min(wakeF, foam)) * sfo, suOn(${B.foam}u));
    return cloudOver(mistOver(vec4f(colS * keep + capS * (1.0 - keep), aS), mistA, mistRGB) * hullK, v.world);
  }
  // M3: Tessie's night wake glow (wake.js: 0 by day, on a phone and with no creature map; an emission over the water)
  return cloudOver(mistOver(vec4f(col * keep + capPart * (1.0 - keep) + WAKE_GLOW * wk.glow * Tair, a), mistA, mistRGB) * hullK, v.world);
}`,Li=()=>`
${Qe}
const UM_SUN0 = ${He.sunTight.toFixed(1)}; const UM_SUN1 = ${He.sunWide.toFixed(1)};
@fragment fn fsUnder(v: WV) -> @location(0) vec4f {
  let toEye = F.cam.xyz - v.world; let dist = length(toEye); let V = toEye / max(dist, 1e-3);
  let w = warpOf(v.uv0.x, v.uv0.y);
  let xzw = v.uv0 + w;
  let fp = sqrt(max(max(dot(dpdx(xzw), dpdx(xzw)), dot(dpdy(xzw), dpdy(xzw))), 1e-12));
  // the footprint's mean slope and its variance (the mips' moments), each cascade by its gain; the long tiles' folds (the whitecaps)
  var slC = vec2f(0.0); var vr = vec2f(0.0); var jac = 1.0;
  for (var c = 0u; c < C; c++) {
    let L = F.water[c];
    var xz = v.uv0; if (c > 0u) { xz += w; }
    let m4 = textureSampleLevel(tSlope, sRep, xz / L, i32(c), footprintLod(fp, L));
    let g = v.gain[min(c, 3u)];
    slC += m4.xy * g; vr += max(m4.zw - m4.xy * m4.xy, vec2f(0.0)) * g * g;
  }
  // Below the surface only whitecaps need the folds. Wind is uniform across the draw.
  if (F.wind.x > ${di.windLo}.0) {
    for (var c = 0u; c < CPU_C; c++) {
      let L = F.water[c]; var xz = v.uv0; if (c > 0u) { xz += w; }
      let d4 = textureSample(tDisp, sRep, xz / L, i32(c));
      jac = min(jac, mix(1.0, d4.w, select(v.damp.y, v.damp.x, c == 0u)));
    }
  }
  let wk = wakeAt(v.uv0, fp);
  slC += wk.slope;
  let sigma2 = 0.5 * (vr.x + vr.y) + 0.0004;
  let nUp = normalize(vec3f(-slC.x, 1.0, -slC.y));
  let nD = -nUp;                       // the surface's face toward the eye under it
  let I = -V;                          // the eye's ray, up toward the surface
  let ci = clamp(dot(V, nD), 0.0, 1.0);
  let k = 1.0 - NW * NW * (1.0 - ci * ci);
  let win = smoothstep(0.0, UM_EDGE, k);
  // total internal reflection: the water's own light along the reflected ray, from the surface down
  let Rd = reflect(I, nD);
  let below = umLinf(normalize(vec3f(Rd.x, min(Rd.y, -0.05), Rd.z)), 0.0) * 0.9;
  // inside the window: the air along the refracted ray (the sky, the clouds, the land's ridge, the sun)
  var inside = vec3f(0.0); var R = 1.0;
  if (k > 0.0) {
    let ct = sqrt(k);
    let Tv = normalize(refract(I, nD, NW) + vec3f(0.0, 1e-4, 0.0));
    var air = skyRadianceShown(Tv);
    let land = reflectedLand(vec3f(Tv.x, max(Tv.y, 0.0), Tv.z));
    air = mix(air, land.rgb, land.a * (1.0 - smoothstep(0.35, 0.6, Tv.y)));
    let cl = cloudAt(Tv); air = air * cl.a + cl.rgb;
    // the refracted sun: a tight core and a wider glow, widened by the slopes' spread (steady: the footprint's normal)
    let s = normalize(F.sun.xyz); let mu = max(dot(Tv, s), 0.0);
    let wide = UM_SUN1 / (1.0 + 400.0 * sigma2); let tight = UM_SUN0 / (1.0 + 4000.0 * sigma2);
    air += sunIrradiance() / max(s.y, 0.05) * (pow(mu, tight) * tight * 0.02 + pow(mu, wide) * wide * 0.004) / PI;
    R = UM_F0 + (1.0 - UM_F0) * pow(1.0 - ct, 5.0);
    inside = (1.0 - R) * NW * NW * air;   // the radiance gains n² entering the denser water (n² L / n² is kept along a ray)
  }
  var col = mix(below, inside + R * below, win);
  // the foam from below: the whitecaps' (the folds) and the wake's, white patches lit from above (thin foam lets light through)
  let capF = (1.0 - smoothstep(${di.full}, ${di.onset}, jac)) * smoothstep(${di.windLo}.0, ${di.windHi}.0, F.wind.x) * ${di.cover};
  let wakeF = min(wakeFoamVisible(v.uv0, wk.foam, F.cam.w, smoothstep(0.01, 0.12, length(slC)), fp), 0.95);
  let foam = max(capF, wakeF);
  col = mix(col, 0.98 * (LIGHT.sun.rgb * v.ridgeSun + LIGHT.sky.rgb) * 0.5 / PI, foam * 0.85);
  return vec4f(umFog(col, v.world), 1.0);
}`,Ri=Object.freeze({aniso:2});function zi(e){let t=e-1>>1,n=new Uint32Array(t*t*6);for(let r=0,i=0;r<t;r++)for(let a=0;a<t;a++){let t=2*r*e+2*a,o=t+2,s=t+2*e,c=s+2;n[i++]=t,n[i++]=s,n[i++]=o,n[i++]=o,n[i++]=s,n[i++]=c}return n}function Bi({liteFirst:e=!1,device:t,reg:n,graph:r,frameBGL:i,frameBG:a,U:o,frameStruct:s=ie(),sky:c,night:l,terrainBGL:u,reflectView:d,hdrTarget:f,msaa:p=1,depthFormat:m=`depth32float`,seed:h=1337,dt:g=1/120,wake:_=null,asyncSea:v=!1,groundAt:y=null,shoreMirror:b=null,m1:x=!0,crest:S=!0,jelly:C=!0,shore:w=null,detail:T=!1,under:E=!1,sea:D=ht,lace:O=!0,gust:k=null}){let A=ct(D),j=A.id,M=ti*ni,N=GPUBufferUsage.STORAGE,P=GPUBufferUsage.COPY_DST,F=GPUBufferUsage.COPY_SRC,I=(e,n,r,i=null)=>{let a=t.createBuffer({label:e,size:n,usage:r,mappedAtCreation:!!i});return i&&(new Float32Array(a.getMappedRange()).set(i),a.unmap()),a},R=I(`water-h0`,M*16,N|P),ee=[I(`water-p0`,M*16,N),I(`water-p1`,M*16,N)],te=[I(`water-q0`,M*16,N),I(`water-q1`,M*16,N)],V=I(`water-turb`,M*4,N|P,new Float32Array(M).fill(1)),H=I(`water-window`,gn*4,N|F),U=new Uint32Array(128);U[64]=1;let re=t.createBuffer({label:`water-stages`,size:U.byteLength,usage:GPUBufferUsage.UNIFORM|P});t.queue.writeBuffer(re,0,U);let W=(e,n=ti)=>t.createTexture({label:e,size:[256,256,n],format:`rgba16float`,mipLevelCount:9,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),le=W(`water-disp`),ue=W(`water-slope`,ti+1),de=(e,t)=>e.createView({dimension:`2d-array`,baseMipLevel:t,mipLevelCount:1}),fe=t.createSampler({label:`water-repeat`,addressModeU:`repeat`,addressModeV:`repeat`,magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`,maxAnisotropy:8}),pe=t.createSampler({label:`water-repeat-lo`,addressModeU:`repeat`,addressModeV:`repeat`,magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`,maxAnisotropy:Ri.aniso}),me=GPUShaderStage.COMPUTE,he=GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,ge={buffer:{type:`read-only-storage`}},_e={buffer:{type:`storage`}},ve={storageTexture:{access:`write-only`,format:`rgba16float`,viewDimension:`2d-array`}},ye={texture:{sampleType:`float`,viewDimension:`2d-array`}},be=t.createBindGroupLayout({label:`water-evolve`,entries:[{binding:0,visibility:me,...ge},{binding:1,visibility:me,..._e},{binding:2,visibility:me,..._e}]}),xe=t.createBindGroupLayout({label:`water-fft`,entries:[0,1].map(e=>({binding:e,visibility:me,...ge})).concat([2,3].map(e=>({binding:e,visibility:me,..._e})))}),Ce=t.createBindGroupLayout({label:`water-stage`,entries:[{binding:0,visibility:me,buffer:{type:`uniform`,hasDynamicOffset:!0,minBindingSize:16}}]}),we=t.createBindGroupLayout({label:`water-assemble`,entries:[{binding:0,visibility:me,...ge},{binding:1,visibility:me,...ge},{binding:2,visibility:me,..._e},{binding:3,visibility:me,..._e},{binding:4,visibility:me,...ve},{binding:5,visibility:me,...ve}]}),Te=t.createBindGroupLayout({label:`water-mip`,entries:[{binding:0,visibility:me,...ye},{binding:1,visibility:me,...ve}]}),De=t.createBindGroupLayout({label:`water-mip4`,entries:[{binding:0,visibility:me,...ye},...[1,2,3,4].map(e=>({binding:e,visibility:me,...ve}))]}),Oe=l.waterBind(4),ke=In({heightAt:y??(()=>-100),st:A}),Ae=t.createTexture({label:`water-sea-fetch`,size:[ke.field.n,ke.field.n],format:`r16float`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),je=t.createBuffer({label:`water-sea-field`,size:64,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});t.queue.writeBuffer(je,0,ke.uniform);let Me=[{binding:10,visibility:GPUShaderStage.VERTEX,buffer:{type:`uniform`}},{binding:11,visibility:GPUShaderStage.VERTEX,texture:{}}],Ne=[{binding:10,resource:{buffer:je}},{binding:11,resource:Ae.createView()}],Pe=t.createBuffer({label:`water-surface`,size:48,usage:GPUBufferUsage.UNIFORM|P}),Fe=Se&~(S?0:B.crest)&~(C?0:B.jelly),q=new Float32Array(12);q[3]=x?Fe:0,q[8]=K.boostReach[0],q[9]=K.boostReach[1],q[10]=K.tileSlope[0]**2-1,q[11]=K.tileSlope[1]**2-1;let Ie=new Uint32Array(G.bins),Le=1,Re=!1,ze=0,Be=0;t.queue.writeBuffer(Pe,0,q);let Ve=[{binding:13,visibility:he,buffer:{type:`uniform`}}],He=[{binding:13,resource:{buffer:Pe}}],Ue=t.createBindGroupLayout({label:`water-draw`,entries:[{binding:0,visibility:he,...ye},{binding:1,visibility:he,...ye},{binding:2,visibility:he,sampler:{}},{binding:3,visibility:GPUShaderStage.FRAGMENT,texture:{}},...Oe.layout,..._?_.layoutEntries(8):[],...Me,{binding:12,visibility:GPUShaderStage.FRAGMENT,buffer:{type:`read-only-storage`}},...Ve,{binding:14,visibility:GPUShaderStage.FRAGMENT,buffer:{type:`read-only-storage`}},{binding:18,visibility:GPUShaderStage.FRAGMENT,buffer:{type:`uniform`}},{binding:19,visibility:GPUShaderStage.FRAGMENT,buffer:{type:`uniform`}},...w?[w.layoutEntry(15)]:[],...T?[{binding:16,visibility:GPUShaderStage.FRAGMENT,buffer:{type:`read-only-storage`}},{binding:17,visibility:GPUShaderStage.FRAGMENT,buffer:{type:`uniform`}}]:[]]}),We=t.createBuffer({label:`water-wind`,size:524288,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),Ge=nr(t),Ke=k?.buffer??t.createBuffer({label:`water-gust-none`,size:Ye,usage:GPUBufferUsage.UNIFORM}),qe=b?.buffer??t.createBuffer({label:`water-shore-mirror-none`,size:16,usage:GPUBufferUsage.STORAGE}),Je=(e,n)=>t.createBindGroup({layout:e,entries:n.map((e,t)=>({binding:t,resource:e.buffer?e:e instanceof GPUBuffer?{buffer:e}:e}))}),Xe=Je(be,[R,ee[0],ee[1]]),Ze=Je(xe,[ee[0],ee[1],te[0],te[1]]),Qe=Je(xe,[te[0],te[1],ee[0],ee[1]]),$e=t.createBindGroup({layout:Ce,entries:[{binding:0,resource:{buffer:re,size:16}}]}),et=Je(we,[ee[0],ee[1],V,H,de(le,0),de(ue,0)]),rt=[le,ue].map(e=>Array.from({length:8},(t,n)=>Je(Te,[de(e,n),de(e,n+1)]))),it=[le,ue].map(e=>[0,4].map(t=>Je(De,[de(e,t),de(e,t+1),de(e,t+2),de(e,t+3),de(e,t+4)]))),at=Array.from({length:8},(e,t)=>Je(Te,[de(ue,8),de(ue,t)])),dt=t.createBindGroupLayout({label:`water-foam-bake`,entries:[{binding:0,visibility:me,...ve}]}),pt=Je(dt,[de(ue,0)]),vt=!1,bt=(e,n=0)=>t.createBindGroup({layout:Ue,entries:[...xt?xt.entries(16,n):[],{binding:0,resource:le.createView({dimension:`2d-array`})},{binding:1,resource:ue.createView({dimension:`2d-array`})},{binding:2,resource:e},{binding:3,resource:d},...Oe.entries,..._?_.entries(8):[],...Ne,{binding:12,resource:{buffer:qe}},...He,{binding:14,resource:{buffer:We}},{binding:18,resource:{buffer:Ke}},{binding:19,resource:{buffer:Ge.buffer}},...w?[w.entry(15)]:[]]}),xt=T?Kr({device:t,reg:n,frameBGL:i,dispView:le.createView({dimension:`2d-array`}),sampler:fe,surfBuf:Pe,headWgsl:`${pi(s)}\nconst PI = 3.14159265359;\n${se}${z}\n${fi}`}):null,St=[0,1].map(e=>[bt(fe,e),bt(pe,e)]),J={speedMs:0,travelRad:0},Ct=n.shader(`water-evolve`,hi(s)),wt=n.shader(`water-fft`,gi),Tt=n.shader(`water-assemble`,_i(s,g.toFixed(8),x?K.foamRec:mt.foamRecovery)),Et=Ii(s,_,!1,w,T,A,O),Dt=n.shader(`water-mip`,vi),Ot=n.shader(`water`,Et),kt=n.shader(`water-lite`,Ii(s,_,!0,w,!1,A,O)),At=(...e)=>t.createPipelineLayout({bindGroupLayouts:e});n.add(`water-evolve`,{layout:At(i,be),compute:{module:Ct,entryPoint:`main`}}),n.add(`water-fft`,{layout:At(xe,Ce),compute:{module:wt,entryPoint:`main`}}),n.add(`water-assemble`,{layout:At(i,we),compute:{module:Tt,entryPoint:`main`}}),n.add(`water-mip`,{layout:At(Te),compute:{module:Dt,entryPoint:`main`}}),n.add(`water-mip4`,{layout:At(De),compute:{module:n.shader(`water-mip4`,yi),entryPoint:`main`}}),n.add(`water-flat3`,{layout:At(Te),compute:{module:n.shader(`water-flat3`,bi),entryPoint:`main`}}),n.add(`water-foam-bake`,{layout:At(dt),compute:{module:n.shader(`water-foam-bake`,ae(xi)),entryPoint:`main`}});let jt={color:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`},alpha:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`}},Mt=At(i,c.skyBGL,Ue,u);for(let[t,r]of[[`water`,Ot],[`water-lite`,kt]]){let i=t===(e?`water`:`water-lite`)?n.group?.(`water-alt`):null,a={layout:Mt,vertex:{module:r,entryPoint:`vs`},fragment:{module:r,entryPoint:`fs`,targets:[{...f,blend:jt}]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:m,depthWriteEnabled:!0,depthCompare:`greater`},multisample:{count:p}};n.add(t,a),t===`water`&&c.highDeck!==void 0&&!e&&Xn(n,a,Et),i!=null&&n.group(i)}if(E){let e=n.group?.(`under`),t=n.shader(`water-under`,Ii(s,_,!1,w,T,A,O)+Li());n.add(`water-under`,{layout:Mt,vertex:{module:t,entryPoint:`vs`},fragment:{module:t,entryPoint:`fsUnder`,targets:[{...f,blend:jt}]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:m,depthWriteEnabled:!0,depthCompare:`greater`},multisample:{count:p}}),e!=null&&n.group(e)}let Nt=(ai-1)*(ai-1),Pt=new Uint32Array(Nt*6);for(let e=0,t=0;e<ai-1;e++)for(let n=0;n<ai-1;n++){let r=e*ai+n,i=r+1,a=r+ai,o=a+1;Pt[t++]=r,Pt[t++]=a,Pt[t++]=i,Pt[t++]=i,Pt[t++]=a,Pt[t++]=o}let It=t.createBuffer({label:`water-grid`,size:Pt.byteLength,usage:GPUBufferUsage.INDEX|P});t.queue.writeBuffer(It,0,Pt);let Lt=zi(ai),Rt=t.createBuffer({label:`water-grid-coarse`,size:Lt.byteLength,usage:GPUBufferUsage.INDEX|P});t.queue.writeBuffer(Rt,0,Lt);let zt={grid:`fine`,aniso:8,lite:!1,cascades:ti,fused:!1},Bt=wn(),Vt=(e,t)=>y?-y(e,t):100;Bt.setGains((e,t,n)=>zt.lite?ke.gainsAt(e,t,Vt(e,t),n):ke.gainsOver(Vt,e,t,n));let Ht=Array.from({length:3},()=>new Float64Array(3)),Ut=Ft({device:t,bytes:gn*4,slots:3,label:`water-window`,onData:(e,t)=>Bt.adopt(e,t),mapMode:GPUMapMode.READ}),Wt={x:0,z:0,t:0},Gt=!1,Kt=0,qt=0;r.onBeforeSubmit(e=>{if(!Gt)return;Gt=!1;let t=Ht[Ut.slot];t[0]=Wt.x,t[1]=Wt.z,t[2]=Kt,Ut.copy(e,H,t)}),r.onAfterSubmit(()=>Ut.afterSubmit()),r.onDrain(()=>Ut.drain());let Jt=``,Yt=null,Xt=0,Zt=null,Qt=null,$t=null,en=NaN,tn=NaN,nn=``,rn={lake:[0,0,0,0],bay:0},an={lake:[0,0,0,0],bay:0},on=[0,0,0],sn=[0,0,0],cn=null,ln=0,un=null,dn=null,fn=null,pn=(e,t,n)=>{if(!cn){try{cn=new Worker(new URL(new URL(`sea-worker-BR0bfxgI.js`,import.meta.url).href,``+import.meta.url),{type:`module`,name:`velia-sea`})}catch{cn=!1}cn&&(cn.onmessage=e=>{if(e.data.id===ln&&(fn=e.data.T),un=null,dn&&dn.key!==Jt){let e=dn;dn=null,pn(e.kU,e.travelRad,e.key)}})}return cn?un?(dn={kU:e,travelRad:t,key:n},!0):(un=n,ln++,cn.postMessage({id:ln,speedMs:e,travelRad:t,seed:h,fades:x?`v1`:`m5c`,sea:j}),!0):!1};Math.ceil(M/256);let hn=0,_n=ii.a*(Math.exp(ii.b)-1);return{disp:le,slope:ue,surface:Bt,ring:Ut,lengths:nt,grid:ii,triangles:Nt*2,indexCount:Pt.length,foamMap:xt,bindFrame:e=>e.setBindGroup(0,a,[o.byteOffset]),get look(){return{...zt}},setLook(e={}){if(e.grid&&(zt.grid=e.grid===`coarse`?`coarse`:`fine`),e.aniso&&(zt.aniso=e.aniso<=Ri.aniso?Ri.aniso:8),e.lite!=null&&(zt.lite=!!e.lite),e.fused!=null&&(zt.fused=!!e.fused),e.cascades){let t=e.cascades<=3?3:ti;t!==zt.cascades&&(zt.cascades=t,hn=0)}},get significantHeight(){return Xt},farWake:Ge,windTexture:We,get m1(){return q[3]>.5},set m1(e){q[3]=e?Fe:0,t.queue.writeBuffer(Pe,0,q)},get m1bits(){return q[3]},set m1bits(e){q[3]=e&L,t.queue.writeBuffer(Pe,0,q)},setAirParts(e){let n=q[3]>0?q[3]&~B.air|(e(`airwater`)?B.air:0):0;n!==q[3]&&(q[3]=n,t.queue.writeBuffer(Pe,0,q))},get m1reach(){return[q[8],q[9],Math.sqrt(q[10]+1),Math.sqrt(q[11]+1)]},set m1reach([e,n,r=Math.sqrt(q[10]+1),i=Math.sqrt(q[11]+1)]){q[8]=e,q[9]=n,q[10]=r*r-1,q[11]=i*i-1,t.queue.writeBuffer(Pe,0,q)},get gain(){return 1},get sea(){return $t},setWind({speedMs:e,travelRad:n,fetchM:r=gt.fetchMaxM,x:i=0,z:a=0,capK:o=1}){J.speedMs=e,J.travelRad=n;let s=Math.max(1,Math.round(Math.max(1,e)*2)/2);(s!==en||n!==tn)&&(en=s,tn=n,nn=lt(s,n,j));let c=nn,l=!1;fn&&(Yt=fn,Jt=Yt.key,fn=null,l=!0),c!==Jt&&(v&&Yt?un!==c&&dn?.key!==c&&pn(s,n,c):(Yt=_t({speedMs:s,travelRad:n,seed:h,fades:x?ut.v1:ut.m5c,sea:j}),Jt=c,l=!0));let u=yt({U:e,fetchM:r,x:i,z:a,st:A}),d=parseFloat(Jt),f=ft(e,gt.lakeFetchKm*1e3)/ft(d,gt.lakeFetchKm*1e3),p=ft(e,gt.bayFetchKm*1e3)/ft(d,gt.bayFetchKm*1e3),m=Qt===rn?an:rn;for(let e=0;e<4;e++)m.lake[e]=u.lake[e]*f;m.bay=u.bay*p,ke.update(n,v?8192:1/0)&&t.queue.writeTexture({texture:Ae},ke.half,{bytesPerRow:ke.field.n*2},[ke.field.n,ke.field.n]),ke.setRef({U:e,T:Yt,rL:f,rB:p,x:i,z:a}),t.queue.writeBuffer(je,0,ke.uniform),x&&Bt.adopted>=Le&&(Le=Bt.adopted+K.j0Every,ze=ne(Bt.field,mn[2]*4,65536,4,Math.min(.4,oe(e)*o),Ie),Re||(q[7]=ze,Re=!0,Be=Bt.adopted,t.queue.writeBuffer(Pe,0,q))),Re&&Bt.adopted!==Be&&(q[7]=ce(q[7],ze,Bt.adopted-Be),Be=Bt.adopted,t.queue.writeBuffer(Pe,0,q));let g=!Qt||m.lake.some((e,t)=>Math.abs(e-Qt.lake[t])>.01*Math.max(e,Qt.lake[t],.05))||Math.abs(m.bay-Qt.bay)>.01*Math.max(m.bay,Qt.bay,.05);if($t={...u,fetchM:r,speedMs:e},!l&&!g)return!1;Qt=m,Zt=st(Yt,m,Zt??void 0),Xt=tt(Zt,sn);let _=ot(Yt,m,on);Bt.setBayShares(_),t.queue.writeBuffer(R,0,Zt);for(let e=0;e<3;e++)q[e]=4*Math.sqrt(sn[e]),q[4+e]=_[e];return t.queue.writeBuffer(Pe,0,q),!0},centreFor(e,t,n){return Wt.x=Math.floor(e/_n)*_n,Wt.z=Math.floor(t/_n)*_n,Wt.t=n,Wt},run(e,t,r,i=!0){let s=i===!0?`full`:i===!1?`skip`:i;if(!vt){vt=!0,e.setPipeline(n.get(`water-foam-bake`)),e.setBindGroup(0,pt),e.dispatchWorkgroups(32,32,1),r.dispatches++,e.setPipeline(n.get(`water-mip`));for(let t=0;t<8;t++){let n=Math.ceil((256>>t+1)/8);e.setBindGroup(0,rt[1][t]),e.dispatchWorkgroups(n,n,ti+1),r.dispatches++}}if(s===`skip`){_?.run(e,r);return}s!==`b`&&(qt=Wt.t);let c=zt.cascades===ti||hn%64==0,l=c?ti:zt.cascades,u=Math.ceil(l*ni/256);if((s===`full`||s===`a`)&&(e.setPipeline(n.get(`water-evolve`)),e.setBindGroup(0,a,[o.byteOffset]),e.setBindGroup(1,Xe),e.dispatchWorkgroups(u),r.dispatches++,e.setPipeline(n.get(`water-fft`)),e.setBindGroup(0,Ze),e.setBindGroup(1,$e,[0]),e.dispatchWorkgroups(l*256),r.dispatches++),s===`full`||s===`b`){if(e.setPipeline(n.get(`water-fft`)),e.setBindGroup(0,Qe),e.setBindGroup(1,$e,[256]),e.dispatchWorkgroups(l*256),r.dispatches++,e.setPipeline(n.get(`water-assemble`)),e.setBindGroup(0,a,[o.byteOffset]),e.setBindGroup(1,et),e.dispatchWorkgroups(u),r.dispatches++,zt.fused){e.setPipeline(n.get(`water-mip4`));for(let t=0;t<2;t++)for(let n=0;n<2;n++){let i=256>>4*n+1,a=Math.ceil(i/8);e.setBindGroup(0,it[t][n]),e.dispatchWorkgroups(a,a,l),r.dispatches++}}else{e.setPipeline(n.get(`water-mip`));for(let t=0;t<8;t++){let n=256>>t+1,i=Math.ceil(n/8);for(let n=0;n<2;n++)e.setBindGroup(0,rt[n][t]),e.dispatchWorkgroups(i,i,l),r.dispatches++}}if(c&&zt.cascades<ti){e.setPipeline(n.get(`water-flat3`));for(let t=0;t<8;t++){let n=Math.ceil((256>>t)/8);e.setBindGroup(0,at[t]),e.dispatchWorkgroups(n,n,1),r.dispatches++}}xt&&xt.run(e,r,a,o.byteOffset,Wt,Wt.t,J.speedMs,J.travelRad),Gt=!0,Kt=s===`b`?qt:Wt.t,hn++}_?.run(e,r)},draw(t,r,i){t.setBindGroup(1,c.skyBG),t.setBindGroup(2,St[xt?xt.parity:0][zt.aniso===8?0:1]),t.setBindGroup(3,i);let a=zt.lite?n.has?.(`water-lite`)!==!1:n.has?.(`water`)===!1,s=Ee.on&&n.has?.(`water-under`)?`water-under`:a?`water-lite`:`water`;if(s===`water`&&c.highDeck!==void 0&&!e&&!Ee.split){let e=Yn(o,q[3],c.highDeck,l.stats.band,w?.stats.on,_);n.has(e)&&(s=e)}this.variant=s,t.setPipeline(n.get(s)),zt.grid===`coarse`?(t.setIndexBuffer(Rt,`uint32`),t.drawIndexed(Lt.length),r.triangles+=Lt.length/3):(t.setIndexBuffer(It,`uint32`),t.drawIndexed(Pt.length),r.triangles+=Nt*2),r.calls++},heightAt:(e,t,n)=>Bt.heightAt(e,t,n),velocityAt:(e,t,n,r)=>Bt.velocityAt(e,t,n,r),seaField:ke,resetFoam(){t.queue.writeBuffer(V,0,new Float32Array(M).fill(1)),xt?.reset()},detail:T}}var Vi=Object.freeze({wind:[di.windLo-2,di.windHi+1,1.6],rain:1.5,storm:1.2,big:.5,sway:[.035,.11],upwell:.25}),Hi=`
const UW_W0 = ${Vi.wind[0].toFixed(3)}; const UW_W1 = ${Vi.wind[1].toFixed(3)}; const UW_WK = ${Vi.wind[2].toFixed(3)};
const UW_RAIN = ${Vi.rain.toFixed(3)}; const UW_STORM = ${Vi.storm.toFixed(3)}; const UW_BIG = ${($e*Vi.big).toFixed(4)};
const UW_SWAY0 = ${Vi.sway[0].toFixed(3)}; const UW_SWAY1 = ${Vi.sway[1].toFixed(3)}; const UW_UPWELL = ${Vi.upwell.toFixed(3)};
const UW_DSHARE = ${et.toFixed(3)};
fn uwWindK() -> f32 { return smoothstep(UW_W0, UW_W1, F.wind.x); }
fn uwScatter() -> f32 { return UW_BIG + UW_WK * uwWindK() + UW_RAIN * max(F.rain.x, 0.0) + UW_STORM * max(F.storm.x, 0.0); }
// the refracted crossing's horizontal distance from the eye (crossing() in JS)
fn uwCrossing(H: f32, h: f32, d: f32) -> f32 {
  var lo = 0.0; var hi = h;
  for (var i = 0; i < 18; i++) {
    let s = 0.5 * (lo + hi);
    let f = s / sqrt(s * s + H * H) - NW * (h - s) / sqrt((h - s) * (h - s) + d * d);
    if (f > 0.0) { hi = s; } else { lo = s; }
  }
  return 0.5 * (lo + hi);
}
struct UwP { p: vec3f, air: vec3f }
// where a point under the surface is drawn, and its surface crossing (apparent() in JS)
fn uwApparent(wp: vec3f) -> UwP {
  var o: UwP; o.p = wp; o.air = wp;
  let H = F.cam.y; let d = -wp.y;
  if (d <= 0.0 || H <= 0.05) { return o; }
  let dv = wp.xz - F.cam.xz; let h = length(dv);
  if (h < 1e-6) { o.air = vec3f(F.cam.x, 0.0, F.cam.z); return o; }
  let s = uwCrossing(H, h, d); let u = dv / h;
  let q = F.cam.xz + u * s * (H + d) / H;
  o.p = vec3f(q.x, wp.y, q.y); o.air = vec3f(F.cam.x + u.x * s, 0.0, F.cam.z + u.y * s);
  return o;
}
fn uwSunDownY() -> f32 { let s = normalize(F.sun.xyz); return sqrt(max(1.0 - (1.0 - s.y * s.y) / (NW * NW), 0.01)); }
`,Ui=`// Cabin spill is local to the companionway. Approximate its centre from
// the actual navigation lamps so pitch and roll carry the pool of light.
// Reuse the ambient term for the sky, moon and twilight without dimming
// them. Other boats do not inherit the player's light.
fn deckIrradiance(n: vec3f, world: vec3f) -> vec3f {
  let sky = ambientAt(n);
  if (F.sun.y >= 0.0) { return sky; }
  let hatch = mix(SH.nav[0].xyz, SH.nav[1].xyz, 0.62);
  let offset = world - hatch;
  let d2 = dot(offset, offset);
  let pool = 1.0 / (1.0 + d2 * 0.24);
  let facing = clamp(0.55 - 0.45 * dot(n, offset) * inverseSqrt(0.16 + d2), 0.0, 1.0);
  let rail = smoothstep(-1.1, -0.25, offset.y);
  // A small diffuse return from the lit deck reaches rigging and canvas.
  let spill = (pool * (0.27 + facing) + 0.16 / (1.0 + 0.08 * abs(offset.y))) * mix(0.18, 1.0, rail);
  return max(sky - ownNightLight(n) * (1.0 - spill), vec3f(0.0));
}`,Wi=.5,Gi=()=>({band:null,from:null,k:1});function Ki(e,t,{dt:n=0,pick:r,lite:i=!1,cut:a=!1}){if(a||e.band==null)return e.band=r(t,null,{lite:i}),e.from=null,e.k=1,e;e.from&&(e.k+=Math.max(0,n)/Wi,e.k>=1&&(e.k=1,e.from=null));let o=r(t,e.band,{lite:i});return e.from?(o===e.from&&(e.from=e.band,e.band=o,e.k=1-e.k),e):(o!==e.band&&(e.from=e.band,e.band=o,e.k=0),e)}function qi(e,t){return e.from?t===e.band?2+e.k:t===e.from?e.k:-1:e.band===t?0:-1}function Ji(e,t){return e.band===t||e.from===t}var Yi=`
fn lodCut(px: vec2f, c: f32) -> bool {
  if (c <= 0.0) { return false; }
  let g = fract(52.9829189 * fract(dot(px, vec2f(0.06711056, 0.00583715))));
  return select((g < c), (g >= c - 2.0), (c >= 2.0));
}
`,Xi=Math.PI/180,Zi=()=>{let e=new Float32Array(16);return e[0]=e[5]=e[10]=e[15]=1,e};function Qi(e,t,n,r,i){let a=1/Math.tan(t/2);return e.fill(0),e[0]=a/n,e[5]=a,e[10]=r/(i-r),e[11]=-1,e[14]=r*i/(i-r),e}function $i(e,t,n,r=[0,1,0]){let i=n[0],a=n[1],o=n[2],s=a*r[2]-o*r[1],c=o*r[0]-i*r[2],l=i*r[1]-a*r[0],u=Math.hypot(s,c,l)||1;s/=u,c/=u,l/=u;let d=c*o-l*a,f=l*i-s*o,p=s*a-c*i;return e[0]=s,e[4]=c,e[8]=l,e[12]=-(s*t[0]+c*t[1]+l*t[2]),e[1]=d,e[5]=f,e[9]=p,e[13]=-(d*t[0]+f*t[1]+p*t[2]),e[2]=-i,e[6]=-a,e[10]=-o,e[14]=i*t[0]+a*t[1]+o*t[2],e[3]=0,e[7]=0,e[11]=0,e[15]=1,e}function ea(e,t,n){for(let r=0;r<4;r++)for(let i=0;i<4;i++){let a=0;for(let e=0;e<4;e++)a+=t[e*4+i]*n[r*4+e];e[r*4+i]=a}return e}function ta(e,t){let n=t[0],r=t[1],i=t[2],a=t[3],o=t[4],s=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],p=t[11],m=t[12],h=t[13],g=t[14],_=t[15],v=n*s-r*o,y=n*c-i*o,b=n*l-a*o,x=r*c-i*s,S=r*l-a*s,C=i*l-a*c,w=u*h-d*m,T=u*g-f*m,E=u*_-p*m,D=d*g-f*h,O=d*_-p*h,k=f*_-p*g,A=v*k-y*O+b*D+x*E-S*T+C*w;return A?(A=1/A,e[0]=(s*k-c*O+l*D)*A,e[1]=(i*O-r*k-a*D)*A,e[2]=(h*C-g*S+_*x)*A,e[3]=(f*S-d*C-p*x)*A,e[4]=(c*E-o*k-l*T)*A,e[5]=(n*k-i*E+a*T)*A,e[6]=(g*b-m*C-_*y)*A,e[7]=(u*C-f*b+p*y)*A,e[8]=(o*O-s*E+l*w)*A,e[9]=(r*E-n*O-a*w)*A,e[10]=(m*S-h*b+_*v)*A,e[11]=(d*b-u*S-p*v)*A,e[12]=(s*T-o*D-c*w)*A,e[13]=(n*D-r*T+i*w)*A,e[14]=(h*y-m*x-g*v)*A,e[15]=(u*x-d*y+f*v)*A,e):null}function na(e,t,n){let r=t*Xi,i=n*Xi,a=Math.cos(i);return e[0]=Math.sin(r)*a,e[1]=Math.sin(i),e[2]=-Math.cos(r)*a,e}var ra=Object.freeze({deg:[8,3,-3,-7],up:.06,rim:2.5,wrapPow:1,fill:1,back:2,backDeg:[-.5,1.5]}),ia=e=>Math.sin(e*Math.PI/180).toFixed(5),aa=`
// Deck and sailing kit see only a narrow band of bright horizon. Keep the
// ordinary sky fill and direct sun, including the boat's own shadows.
const SLOOP_RIM = 0.15;
var<private> rimGlow: f32 = 1.0;
fn duskRim(n: vec3f) -> vec3f {
  let s = normalize(F.sun.xyz);
  let w = (1.0 - smoothstep(${ia(ra.deg[1])}, ${ia(ra.deg[0])}, s.y)) * smoothstep(${ia(ra.deg[3])}, ${ia(ra.deg[2])}, s.y) * (1.0 - F.storm.x);
  if (w <= 0.0) { return vec3f(0.0); }
  let sh = normalize(vec3f(s.x, 0.0, s.z) + vec3f(1e-5, 0.0, 0.0)); let g = normalize(vec3f(sh.x, ${ra.up.toFixed(3)}, sh.z));
  let wrap = clamp(0.5 + 0.5 * dot(n, sh), 0.0, 1.0);
  return (duskGlow(g, skyRadiance(g)) * (${(Math.PI*ra.rim).toFixed(4)} * pow(wrap, ${ra.wrapPow.toFixed(2)}) + ${(Math.PI*ra.back).toFixed(4)} * smoothstep(${ia(ra.backDeg[0])}, ${ia(ra.backDeg[1])}, s.y)) * rimGlow + LIGHT.sky.rgb * ${ra.fill.toFixed(3)}) * w;
}`,oa=e=>e<0?0:e>1?1:e,sa=e=>e*e*(3-2*e);function ca(e=l){let{HULL:t}=e,n=t.loa,r=t.lwl,i=t.beam,a=t.freeboard,o=r/2+.66;return Object.freeze({LOA:n,LWL:r,BEAM:i,yStem:o,yTransom:o-n,beamSheer:i,beamWl:i*.86,yMaxBeam:-1,depth:.5,yForefoot:2,yWlBow:r/2,sheerMin:a-.02,ySheerMin:-.9,sheerBow:a+.12,sheerStern:a+.02,sternWidth:.92,transomRake:.3,camber:.05,bilgeN:2.5,planK:1.6,cockpit:[-t.transomZ+.2,-1.4],cockpitT:-1.95,wellAft:.66,wellFwd:.46,wellWall:.04,sole:.48,walkthrough:.2,walkSlope:.22,seatH:.4,trunk:[-1.4,2.6],trunkFront:.9,trunkH:.4,trunkS:[.4,.57],trunkCrown:1.8,aftFaceRun:.17,corner:.42,cornerIn:.2,bands:{boot:.11,tide:.16,stripes:[[.18,.202],[.238,.26]]},stations:56})}function la(e=l){let t=ca(e),n=e=>{if(e<t.ySheerMin){let n=(t.ySheerMin-e)/(t.ySheerMin-t.yTransom);return t.sheerMin+(t.sheerStern-t.sheerMin)*n*n}let n=(e-t.ySheerMin)/(t.yStem-t.ySheerMin);return t.sheerMin+(t.sheerBow-t.sheerMin)*n*n},r=e=>{let n=(t.yTransom+t.corner-e)/t.corner;return n<=0?0:t.cornerIn*(1-Math.sqrt(Math.max(0,1-Math.min(n,1)**2)))},i=e=>{let n=t.beamSheer/2,i=t.yMaxBeam;if(e>=i){let r=(e-i)/(t.yStem-i);return Math.max(.004,n*Math.max(0,1-r**t.planK)**.95)}let a=(i-e)/(i-t.yTransom);return n*(1-(1-t.sternWidth)*a*a)-r(e)},a=e=>{let n=t.beamWl/2,i=t.yMaxBeam+.25;if(e>=i){let r=(e-i)/(t.yWlBow-i);return n*Math.max(0,1-r**t.planK)**.9}let a=(i-e)/(i-t.yTransom);return n*(1-.3*a*a)-.8*r(e)},o=e=>{let r=t.depth,i=t.yForefoot,a=t.yStem,o=t.yWlBow;if(e>o)return n(a)*(e-o)/(a-o);if(e>i){let t=(e-i)/(o-i);return-r*Math.sqrt(Math.max(0,1-t*t))}let s=-.6,c=-t.LWL/2;if(e<s){let n=1.5,i=r/((s-c)/(s-t.yTransom))**n-r;return-r+(r+i)*((s-e)/(s-t.yTransom))**n}return-r+.03*((e-s)/(i-s))**2},s=(e,n)=>{let[[r,i],[a,o]]=t.bands.stripes,s=[e-o,e-a,e-i,e-r,e];return[...[t.bands.boot,t.bands.tide,.3,.5].filter(e=>n+.01<e&&e<s[0]-.02),...s]},c=(e,r=18)=>{let c=o(e),l=n(e),u=i(e),d=a(e),f=t.bilgeN,p=e=>d+(u-d)*(Math.max(e,0)/l)**.7;if(c<0&&d>.01){let e=s(l,0),t=r-e.length,n=[];for(let e=0;e<t;e++){let r=e/(t-1)*Math.PI/2;n.push([d*Math.sin(r)**(2/f),c*Math.cos(r)**(2/f)])}for(let t of e)n.push([p(t),t]);return n}let m=s(l,c).filter(e=>e>c+.02);m.length||(m=[l]);let h=r-m.length,g=[];for(let e=0;e<h;e++)g.push(c+(m[0]-c)*(e/h));let _=[];for(let e of[...g,...m]){let t=(1-oa((e-c)/Math.max(l-c,1e-4)))**(f/2),n=Math.acos(Math.min(1,t));_.push([u*Math.sin(n)**(2/f),e])}return _},u=e=>e<t.cockpitT?t.wellAft:t.wellFwd;return{P:t,sheer:n,halfBeamSheer:i,halfBeamWl:a,keel:o,section:c,deck:(e,r)=>{let a=i(e),o=n(e)+t.camber*(1-r*r)*a,[s,c]=t.cockpit,[l,d]=t.trunk;if(e<s){o=Math.min(o,t.sole+t.seatH);let e=oa((t.walkthrough+t.walkSlope-r)/t.walkSlope);return o+(t.sole-o)*sa(e)}if(e<c){let n=oa((u(e)+t.wellWall-r)/t.wellWall);return o+(t.sole-o)*n}let[f,p]=t.trunkS;if(e<=d){let i=oa((p-r)/(p-f)),s=sa(oa((d-e)/(d-t.trunkFront))),c=n(e)+t.trunkH+t.camber*t.trunkCrown*(r<f?1-(r/f)**2:0)*a;o+=(c-o)*i*s;let u=t.aftFaceRun;return e<l+u&&r<t.wellFwd+t.wellWall&&(o=t.sole+(o-t.sole)*(e-l)/u),o}return o},stations:(e=t.stations)=>{let n=.005,[r,i]=t.cockpit,[a,o]=t.trunk,s=new Set([t.yTransom,t.yStem,r-n,r,i-n,i,i+t.aftFaceRun/2,i+t.aftFaceRun,t.cockpitT-n,t.cockpitT,t.trunkFront,o,a+t.aftFaceRun]);for(let e of[.04,.12,.25,.45,.7])s.add(t.yTransom+t.corner*e);for(let n=0;n<e;n++){let r=n/(e-1);s.add(t.yTransom+(t.yStem-t.yTransom)*(.5-.5*Math.cos(Math.PI*r)))}let c=[];for(let e of[...s].sort((e,t)=>e-t))(!c.length||e-c[c.length-1]>.0015)&&c.push(e);return c},columns:()=>{let[e,n]=t.trunkS,r=t.wellWall,i=t.walkthrough,a=new Set([0,.08,i,...[.15,.32,.5,.68,.85,1].map(e=>i+t.walkSlope*e),.32,.4,t.wellFwd,t.wellFwd+r,e,e+.25*(n-e),e+.75*(n-e),n,.62,t.wellAft,t.wellAft+r,.76,.84,.9,.94,.97,1]),o=[];for(let e of[...a].sort((e,t)=>e-t))(!o.length||e-o[o.length-1]>.003)&&o.push(e);return o},raked:(e,r,i=.6)=>{let a=oa((t.yTransom+i-e)/i);return e-t.transomRake*Math.max(0,n(e)-r)*sa(a)},cornerInset:r}}var ua=e=>[e[0],e[2],-e[1]];function da(e=l,t=16){let n=la(e),r=n.P;return Array.from({length:t+1},(e,i)=>{let a=r.yTransom+(r.yStem-r.yTransom)*(1-i/t);return[ua([0,a,0])[2],Math.max(0,n.halfBeamWl(a)),n.sheer(a)]})}var fa=Object.freeze({plan:.5,n:16}),pa=e=>da(e,fa.n).map(([e,t])=>[e,t]),ma=e=>e.toFixed(4),ha=e=>`
const BP_N = ${e.length-1}u;
const BP_TAB = array<vec2f, ${e.length}>(${e.map(([e,t])=>`vec2f(${ma(e)}, ${ma(t)})`).join(`, `)});
fn bpOut(x: f32, z: f32) -> f32 {
  let z0 = BP_TAB[0].x; let z1 = BP_TAB[BP_N].x;
  let fi = clamp((clamp(z, z0, z1) - z0) / (z1 - z0) * f32(BP_N), 0.0, f32(BP_N) - 1e-3); let i = u32(fi); let t = fi - f32(i);
  let dx = abs(x) - mix(BP_TAB[i].y, BP_TAB[i + 1u].y, t); let dz = max(z0 - z, z - z1);
  return select(dx, length(vec2f(max(dx, 0.0), dz)), dz > 0.0);
}
fn umHull(air: vec3f) -> bool {
  let c = M.w[0];
  if (dot(c.zw, c.zw) < 0.5) { return false; }
  let r = air.xz - c.xy;
  return bpOut(dot(r, vec2f(-c.w, c.z)), dot(r, c.zw)) < ${ma(fa.plan)};
}`,ga=e=>`
${Qe}
${Je}
${ha(e)}
// the drawn surface's height under xz: the boat's water patch, else the surface at the eye
fn umSurf(xz: vec2f) -> f32 { return select(F.under.y, waterAt(xz), wpOn()); }
fn umPlace(wp: vec3f) -> UmP { return umPlaceSide(wp, umSurf(wp.xz)); }
fn underwaterU(lit: vec3f, alb: vec3f, n: vec3f, world: vec3f, air: vec3f, yl: f32) -> vec3f {
  if (umUp()) { return umThrough(lit, air); }
  let k = underWeight(world, yl);
  let d = max(waterAt(world.xz) - world.y, 0.0);
  let s = normalize(F.sun.xyz);
  let litU = umLit(alb, n, d, shadowAt(world, max(dot(n, s), 0.0)));
  return umFog(mix(lit, litU, k), world);
}`;function _a(e,t,n){let r=e;for(let[e,n]of t){if(!r.includes(e))throw Error(`underTwin: no "${e.slice(0,40)}"`);r=r.replace(e,n)}return r+ga(n)}var va=Object.freeze([[`@location(5) air: vec3f }`,`@location(5) air: vec3f, @location(6) up: f32 }`],[`let ap = uwPlace(w.xyz, o.yl);`,`let ap = umPlace(w.xyz); o.up = ap.up; if (!umUp()) { o.world = ap.p; }`],[`  let col = solidCol(v);
`,`  if (umDrop(v.up) || umAway(v.n, v.world, v.air) || (umUp() && umHull(v.air))) { discard; }
  let col = solidCol(v);
`],[`col = underwater(col, alb, n, v.world, v.air, v.yl);`,`col = underwaterU(col, alb, n, v.world, v.air, v.yl);`],[`  return vec4f(col * Tair + inS, 1.0);`,`  return vec4f(col + inS * 0.0 + Tair * 0.0, 1.0);`]]),ya=Object.freeze([[`@location(7) air: vec3f }`,`@location(7) air: vec3f, @location(8) up: f32 }`],[`let ap = uwPlace(o.world, o.yl);`,`let ap = umPlace(o.world); o.up = ap.up; if (!umUp()) { o.world = ap.p; }`],[`
  let mt = MATS[v.mat];
  var s = surfaceOf(`,`
  if (umDrop(v.up) || umAway(toWorld(v.nl), v.world, v.air) || (umUp() && umHull(v.air))) { discard; }
  let mt = MATS[v.mat];
  var s = surfaceOf(`],[`col = underwater(col, s.alb, nW, world, air, yl);`,`col = underwaterU(col, s.alb, nW, world, air, yl);`],[`  return col * Tair + inS;`,`  return col + (inS + Tair) * 0.0;`]]),ba=Object.freeze([[`@location(6) slope: f32 }`,`@location(6) slope: f32, @location(7) air: vec3f, @location(8) up: f32 }`],[`var o: V; o.pos = F.viewProj * wp; o.world = wp.xyz;`,`let ap = umPlace(wp.xyz); var o: V; o.pos = F.viewProj * vec4f(ap.p, 1.0); o.air = ap.air; o.up = ap.up; o.world = wp.xyz;`],[`  let c = clothCol(v, ff);
`,`  if (umDrop(v.up) || (v.up > 0.5 && umHull(v.air))) { discard; }
  let c = clothCol(v, ff);
`],[`  var Tair = vec3f(1.0);
  let inS = aerialParts(v.pos.xy, v.world, &Tair);
  return vec4f(c.rgb * Tair + inS, 1.0);`,`  return vec4f(select(umFog(c.rgb, v.world), umThrough(c.rgb, v.air), v.up > 0.5), 1.0);`]]),xa=Object.freeze({na:5,nb:3,along:2.4,across:2,blendM:.1,gate:Object.freeze([0,.3])});function Sa(e,t,n,r,i,a){let o=Math.hypot(r,i);o>1e-6?(r/=o,i/=o):(r=0,i=1),e[0]=t,e[1]=n,e[2]=r,e[3]=i;let s=typeof a==`number`?a:null;for(let o=0;o<xa.na;o++){let c=(o-(xa.na-1)/2)*xa.along;for(let l=0;l<xa.nb;l++){let u=(l-(xa.nb-1)/2)*xa.across;e[4+o*xa.nb+l]=s??a(t+c*r-u*i,n+c*i+u*r)}}return e[19]=1,e}function Ca(e,t){return e.fill(0),e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e}var wa=`${Qr()}
const WP_NA = ${xa.na}u; const WP_NB = ${xa.nb}u; const WP_A = ${xa.along.toFixed(4)}; const WP_B = ${xa.across.toFixed(4)};
const WP_BLEND = ${xa.blendM.toFixed(4)}; const WP_G0 = ${xa.gate[0].toFixed(4)}; const WP_G1 = ${xa.gate[1].toFixed(4)};
fn wpAt(i: u32) -> f32 { return M.w[1u + i / 4u][i % 4u]; }
fn wpOn() -> bool { return M.w[4].w > 0.5; }
// the drawn water's height at world xz (the boat's patch, render/boat/waterline.js patchHeight)
fn waterAt(xz: vec2f) -> f32 {
  let c = M.w[0]; let r = xz - c.xy;
  let fa = clamp(dot(r, c.zw) / WP_A + f32(WP_NA - 1u) * 0.5, 0.0, f32(WP_NA - 1u));
  let fb = clamp(dot(r, vec2f(-c.w, c.z)) / WP_B + f32(WP_NB - 1u) * 0.5, 0.0, f32(WP_NB - 1u));
  let ia = min(u32(fa), WP_NA - 2u); let ib = min(u32(fb), WP_NB - 2u);
  let ta = fa - f32(ia); let tb = fb - f32(ib);
  let i0 = ia * WP_NB + ib; let i1 = i0 + WP_NB;
  return mix(mix(wpAt(i0), wpAt(i0 + 1u), tb), mix(wpAt(i1), wpAt(i1 + 1u), tb), ta) + heroRim(xz);
}
fn wpGate(yl: f32) -> f32 { return 1.0 - smoothstep(WP_G0, WP_G1, yl); }
// 0 in the air … 1 under the water (underWeight)
fn underWeight(world: vec3f, yl: f32) -> f32 {
  if (!wpOn()) { return 0.0; }
  return smoothstep(0.0, WP_BLEND, waterAt(world.xz) - world.y) * wpGate(yl);
}`,Ta=Math.PI/180,Ea={follow:.6,centreDeg:[2,10],twist:3,lead:3,draft:3,draftMin:.15,MAIN_TWIST:8,JIB_TWIST:8,MAIN_MAX:72,stow:[.15,.85]};function Da(e,t,n,i,a=Ea){if(!(t>0))return e;let o=Math.abs(e),s=Math.max(0,t-n*Ta-o),c=r(a.centreDeg[0]*Ta,a.centreDeg[1]*Ta,o);return Math.sign(e)*Math.min(i*Ta,o+a.follow*s*c)}var Oa=(e=0,t=Ea)=>r(t.stow[0],t.stow[1],e??0);function ka(e,t={},n=Ea){for(let n in t)n in e||delete t[n];return Object.assign(t,e),t.boomAngle=Da(e.boomAngle??0,e.mainSheet,n.MAIN_TWIST,n.MAIN_MAX,n)*(1-Oa(e.furl,n)),!e.jibBacked&&!(e.furl>.5)&&(t.jibAngle=Da(e.jibAngle??0,e.jibSheet,n.JIB_TWIST,90,n)),t}function Aa(e,t=null,n=Ea){let r={...e.main},i={...e.jib};if(r.twistX&&(r.twistX*=n.twist),i.twistX&&(i.twistX*=n.twist),i.lead&&(i.lead*=n.lead),t!=null)for(let e of[r,i])e.draft=Math.max(n.draftMin,1-n.draft*(1-(e.draft??1)));return{main:r,jib:i}}function ja(e,t,n){let r=n.points*2;e.writeBuffer(t.pos,0,n.position,0,r*3),e.writeBuffer(t.oth,0,n.other,0,r*3),e.writeBuffer(t.diam,0,n.diam,0,r),e.writeBuffer(t.col,0,n.color,0,r*3),n.topologyChanged&&(e.writeBuffer(t.side,0,n.side,0,r),e.writeBuffer(t.idx,0,n.index,0,n.indices))}var Ma={default:`c`,variants:{a:{name:`rich navy`,canvas:`#2A4A86`,trim:`#16213A`},b:{name:`Pacific blue`,canvas:`#3A6C9A`,trim:`#1A2742`},c:{name:`toast`,canvas:`#B49C7E`,trim:`#27324A`}}};function Na(n=t){let r=e(n).canvas;return r&&Ma.variants[r]?r:Ma.default}function Pa(e=1,t=Na()){let n=parseInt(Ma.variants[t].canvas.slice(1),16);return[16,8,0].reduce((t,r)=>t|Math.round((n>>r&255)*e)<<r,0)}var Fa=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Ia=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],La=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Ra=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],za=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Ba=e=>Math.hypot(e[0],e[1],e[2]),Va=e=>La(e,1/(Ba(e)||1)),Ha=(e,t,n)=>Fa(e,La(Ia(t,e),n)),Ua=e=>[16,8,0].map(t=>{let n=(e>>t&255)/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4});function Wa(e,t,n,r,i,a,o=16,s){let c=Ia(n,t);ko(e,r.map(([e,r])=>({o:Ha(t,n,e),a:c,s:[Math.max(r,1e-4),Math.max(r,1e-4)]})),Ao(o),i,a,{capStart:!0,capEnd:!0,hint:s})}var Ga=(e,t,n,r,i,a,o,s=16)=>{let c=La(Va(n),i/2);Mo(e,Ia(t,c),Fa(t,c),r,r,a,o,s)};function Ka(e,t,n,r,i,a,o,s,c){let l=Va(n),u=Va(Ia(r,La(l,Ra(r,l))));No(e,Ia(t,La(u,i)),Fa(t,La(u,i)),o,2*a,s,c,l)}function qa(e,t,n,r,i,a,o,s=16,c=6){let[l,u,d]=Oo(n,Math.abs(n[1])>.9?[1,0,0]:[0,1,0]),f=e.vertexCount;for(let n=0;n<s;n++){let f=n/s*2*Math.PI,p=Fa(La(u,Math.cos(f)),La(d,Math.sin(f)));for(let n=0;n<c;n++){let s=n/c*2*Math.PI,u=Fa(La(p,Math.cos(s)),La(l,Math.sin(s)));e.vert(Fa(t,Fa(La(p,r),La(u,i))),u,a,o)}}for(let t=0;t<s;t++)for(let n=0;n<c;n++){let r=(e,t)=>f+(e+s)%s*c+(t+c)%c;e.tri(r(t,n),r(t+1,n),r(t+1,n+1)),e.tri(r(t,n),r(t+1,n+1),r(t,n+1))}}var Ja={c:Ua(1974306),mr:[0,.45]},Ya={c:Ua(11119792),mr:[1,.48]};function Xa(e,t){let n=t.S,r=n.mastTop,[i,a]=Co(n,r);ko(e,[r-.06,r+.02,r+.06].map((e,t)=>({o:[0,e,0],a:[0,1,0],s:[a+.006-(t===2?.012:0),i+.006-(t===2?.01:0)]})),jo(20,.85),Ya.c,Ya.mr,{capEnd:!0,hint:[0,0,1]});for(let t of[-1,1])Ka(e,[t*.032,r-.03,-a-.035],[1,0,0],[0,0,1],.05,.065,.006,Ya.c,Ya.mr);for(let t of[-.5,.5])Ga(e,[t*.03,r-.03,-a-.035],[1,0,0],.045,.012,Ja.c,Ja.mr,18);Ga(e,[0,r-.03,-a-.035],[1,0,0],.008,.082,Q.steel.c,Q.steel.mr,8),ko(e,[{o:[0,r+.03,a-.02],a:[0,0,1],s:[.022,.034]},{o:[0,r+.06,t.points.crane[2]+.01],a:[0,0,1],s:[.014,.018]}],jo(12,.8),Ya.c,Ya.mr,{capEnd:!0,hint:[0,1,0]}),Ga(e,[0,r+.035,a+.08],[1,0,0],.028,.012,Ja.c,Ja.mr,14),qa(e,Fa(t.points.crane,[0,-.012,0]),[1,0,0],.014,.004,Q.steel.c,Q.steel.mr,12,5);let o=t.points.houndsTang;for(let t of[-1,1])Ka(e,[t*.012,o[1]+.03,o[2]+.015],[1,0,0],[0,1,0],.05,.022,.005,Q.steel.c,Q.steel.mr);Ga(e,[0,o[1],o[2]-.004],[1,0,0],.007,.036,Q.steel.c,Q.steel.mr,8);for(let t of[-1,1]){let r=[t*(Co(n,n.capTang)[0]+.002),n.capTang,0];Ka(e,r,[t,0,0],[0,1,0],.06,.025,.004,Q.steel.c,Q.steel.mr),Ga(e,Fa(r,[t*.012,0,0]),[1,0,0],.014,.02,Q.steel.c,Q.steel.mr,10)}for(let[t,n]of[[0,-1],[0,1],[-1,0],[1,0]]){let o=t*(i+.002),s=n*(a+.002);No(e,[o,r-.1,s],[t?o+t*.012:o,r-.02,n?s+n*.012:s],.01,.006,Ya.c,Ya.mr,t?[0,0,1]:[1,0,0])}for(let t=0;t<8;t++){let n=t*Math.PI/4+Math.PI/8;Ga(e,[Math.sin(n)*(i+.007),r-.015,Math.cos(n)*(a+.007)],[Math.sin(n),0,Math.cos(n)],.0042,.003,Q.steel.c,Q.steel.mr,6)}for(let t of[-1,1])Ga(e,[t*.058,r-.03,-a-.035],[1,0,0],.0085,.006,Q.steel.c,Q.steel.mr,6),Ka(e,[t*.03,r-.075,-a-.04],[0,1,0],[1,0,0],.03,.012,.004,Ya.c,Ya.mr);for(let n of[-1,1])No(e,[n*.019,r+.035,a+.02],[n*.019,r+.045,t.points.crane[2]-.02],.002,.012,Ya.c,Ya.mr,[1,0,0]);Mo(e,[0,r+.06,0],[0,r+.1,0],.012,.012,Q.steel.c,Q.steel.mr,10),Ga(e,[0,r+.105,0],[0,1,0],.032,.012,Q.dark.c,Q.dark.mr,18);let s=[.045,r+.12,-.04];No(e,[i*.6,r+.04,-.04],[s[0]+.012,r+.04,-.04],.025,.004,Q.steel.c,Q.steel.mr,[0,1,0]),Mo(e,[s[0],r+.04,-.04],[s[0],r+.07,-.04],.01,.01,Q.steel.c,Q.steel.mr,8),Wa(e,[s[0],r+.07,-.04],[s[0],r+.13,-.04],[[0,.012],[.15,.014],[.85,.012],[1,.006]],Q.dark.c,Q.dark.mr,10)}var Za=45,Qa={alu:{c:Ua(11843515),mr:[1,.48]},steel:{c:[.62,.615,.6],mr:[1,.3]},bead:{c:[.62,.62,.62],mr:[1,.06]},red:{c:Ua(10631724),mr:[0,.38]},redFaded:{c:Ua(12148812),mr:[0,.42]},scuff:{c:Ua(11112326),mr:[0,.62]},tape:{c:[.58,.58,.55],mr:[0,.2]},red2:{c:Ua(10697267),mr:[0,.46]},green:{c:Ua(3107655),mr:[0,.46]}};function $a(){let e=new Do,t=Qa,n=[[1,1],[-1,1],[-1,-1],[1,-1]],r=(t,r,i,a,o,s=0)=>ko(e,[{o:[0,s,t],a:[0,0,1],s:i},{o:[0,s,r],a:[0,0,1],s:a}],n,o.c,o.mr,{capStart:!0,capEnd:!0,hint:[0,1,0]});return Wa(e,[0,0,-.2],[0,0,.26],[[0,.005],[.04,.0055],[.96,.0055],[1,.005]],t.alu.c,t.alu.mr,12),r(-.335,-.19,[7e-4,.002],[.003,.026],t.red),r(-.28,-.2,[.0012,.003],[.0032,.0262],t.redFaded,0),r(-.3,-.192,[9e-4,6e-4],[.0033,.0013],t.redFaded,.0135),r(-.25,-.192,[9e-4,4e-4],[.0033,9e-4],t.redFaded,-.0128),r(-.215,-.202,[.0034,.0032],[.0034,.004],t.scuff,-.004),Wa(e,[0,0,-.205],[0,0,-.185],[[0,.0085],[.5,.0095],[1,.0085]],t.red.c,t.red.mr,12),Wa(e,[0,0,-.35],[0,0,-.327],[[0,.002],[.45,.0085],[1,.007]],t.bead.c,t.bead.mr,14),[[.1,.152,.056],[.158,.21,.046],[.216,.268,.034]].forEach(([r,i,a],o)=>{let s=[];for(let e=0;e<=6;e++){let t=e/6,n=r+(i-r)*t,o=Math.min(1,.45+t*5),c=a/2*o*(1-.5*t**1.6),l=a/2*.12*t;s.push({o:[0,l,n],a:[0,0,1],s:[.0013*(1-.35*t),Math.max(c,.0012)]})}ko(e,s,n,t.red.c,t.red.mr,{capStart:!0,capEnd:!0,hint:[0,1,0]});let c=s.map(e=>({o:[0,e.o[1]+e.s[1]-.0035,e.o[2]],a:[0,0,1],s:[.0014,.0035]}));ko(e,c,n,t.redFaded.c,t.redFaded.mr,{capStart:!0,capEnd:!0,hint:[0,1,0]}),o===1&&Wa(e,[0,.004,r+.012],[0,.004,r+.016],[[0,.0016],[1,.0016]],t.alu.c,t.alu.mr,8)}),Wa(e,[0,-.012,0],[0,.012,0],[[0,.0105],[1,.0105]],t.steel.c,t.steel.mr,16),Wa(e,[0,-.02,0],[0,-.012,0],[[0,.007],[1,.01]],Q.dark.c,Q.dark.mr,12),Wa(e,[0,0,.25],[0,0,.292],[[0,.006],[.12,.0105],[.88,.0105],[1,.007]],t.steel.c,t.steel.mr,14),e}function eo(){let e=new Do,t=Qa,n=Math.sin(Za*Math.PI/180),r=Math.cos(Za*Math.PI/180),i=-.052;Ga(e,[0,-.09,0],[0,1,0],.036,.004,t.alu.c,t.alu.mr,20);for(let n=0;n<4;n++){let r=Math.PI/4+n*Math.PI/2;Ga(e,[Math.cos(r)*.027,-.0875,Math.sin(r)*.027],[0,1,0],.0042,.002,t.steel.c,t.steel.mr,8)}Mo(e,[0,-.088,0],[0,i,0],.0075,.0075,Q.dark.c,Q.dark.mr,10),Ga(e,[0,i,0],[0,1,0],.015,.012,t.alu.c,t.alu.mr,16);for(let i of[-1,1]){let a=[i*n,0,-r],o=La(a,.235),s=i<0?t.red2:t.green;Mo(e,La(a,.01),o,.0022,.0022,t.steel.c,t.steel.mr,8);let c=Fa(o,La(a,-.034)),l=Fa(o,La(a,.01));No(e,c,l,.003,.072,s.c,s.mr,[0,1,0]);for(let n of[-1,1]){let r=[a[2]*n,0,-a[0]*n];No(e,Fa(Fa(c,La(a,.004)),La(r,.0017)),Fa(Fa(l,La(a,-.004)),La(r,.0017)),4e-4,.012,t.tape.c,t.tape.mr,[0,1,0])}}return e}function to(e,t,n,r,i,a){let o=Va(Ia(a,i));Ka(e,Fa(i,La(o,-.006)),[n,0,0],[0,1,0],.07,.045,.006,Ya.c,Ya.mr),ko(e,[{o:i,a:o,s:[.04,.02]},{o:Fa(i,La(o,.09)),a:o,s:[.034,.014]}],jo(12,.8),Ya.c,Ya.mr,{capStart:!0,hint:[0,1,0]});let s=Fa(a,La(o,-.1)),c=Fa(a,La(o,.035));Wa(e,s,c,[[0,.02],[.08,.03],[.5,.034],[.9,.03],[1,.014]],Q.boot.c,Q.boot.mr,14,[0,1,0]);let l={c:Po(14078923),mr:[0,.45]};for(let t of[.05,.16])Wa(e,Ha(s,c,t-.04),Ha(s,c,t+.04),[[0,.031],[1,.031]],l.c,l.mr,14,[0,1,0])}var no=.24;function ro(e,t,n){let r=za(n,[0,0,1]),i=Ba(r)>.001?Va(r):[1,0,0];No(e,Fa(t,[0,-.012,0]),Fa(t,[0,.045,0]),.008,.04,Q.steel.c,Q.steel.mr,[0,0,1]),Ka(e,Fa(t,[0,-.01,0]),[0,1,0],[0,0,1],.06,.035,.004,Q.steel.c,Q.steel.mr);let a=e=>Fa(t,La(n,e));for(let t of[-1,1])No(e,Fa(a(.025),La(i,t*.01)),Fa(a(.06),La(i,t*.01)),.004,.026,Q.steel.c,Q.steel.mr,i);Ga(e,a(.035),i,.005,.032,Q.steel.c,Q.steel.mr,8),Wa(e,a(.055),a(.07),[[0,.012],[1,.01]],Q.steel.c,Q.steel.mr,10),Mo(e,a(.07),a(.1),.0055,.0055,Q.steel.c,Q.steel.mr,8),Wa(e,a(.095),a(.11),[[0,.011],[1,.011]],Q.steel.c,Q.steel.mr,12),Wa(e,a(.175),a(.19),[[0,.011],[1,.011]],Q.steel.c,Q.steel.mr,12);let[,o]=Oo(n,[0,0,1]);for(let t of[-1,1])Mo(e,Fa(a(.105),La(o,t*.01)),Fa(a(.18),La(o,t*.01)),.0035,.0035,Q.steel.c,Q.steel.mr,6);Mo(e,a(.185),a(.205),.0055,.0055,Q.steel.c,Q.steel.mr,8),Wa(e,a(.2),a(no),[[0,.0065],[.75,.006],[1,.004]],Q.steel.c,Q.steel.mr,10)}function io(e){let t=e.S,n=e.forestayAt,r=(t.drumTop-t.stem[1])/(n(1)[1]-n(0)[1]),i=n(0),a=n(r),o=Va(Ia(n(1),n(0))),s=Ba(Ia(a,i)),c=Ha(i,a,.45),l=new Do,u=e=>[0,e-s*.45,0];Wa(l,u(s*.18),u(s*.62),[[0,.07],[.06,.072],[.1,.04],[.9,.04],[.94,.072],[1,.07]],Q.dark.c,Q.dark.mr,24);let d={c:Po(3885662),mr:[0,.8]};for(let e=0;e<5;e++)qa(l,u(s*(.26+.07*e)),[0,1,0],.046,.0045,d.c,d.mr,20,5);return{drum:l,at:c,axis:o,L:s,p0:i,p1:a}}function ao(e,t,n){let{p0:r,p1:i,axis:a,L:o}=n,s=e=>Ha(r,i,e);for(let t of[-1,1])No(e,Fa(s(0),[t*.01,0,0]),Fa(s(.18),[t*.01,0,0]),.004,.03,Q.steel.c,Q.steel.mr,[1,0,0]);Ga(e,s(.04),[1,0,0],.006,.03,Q.steel.c,Q.steel.mr,8);let[,c,l]=Oo(a,[1,0,0]);for(let t of[.16,.64])qa(e,s(t),a,.085,.004,Q.steel.c,Q.steel.mr,24,5);for(let t=0;t<4;t++){let n=Fa(La(c,Math.cos((t+.5)*Math.PI/2)*.085),La(l,Math.sin((t+.5)*Math.PI/2)*.085));Mo(e,Fa(s(.16),n),Fa(s(.64),n),.004,.004,Q.steel.c,Q.steel.mr,6)}let u=s(.4),d=Fa(s(.4),[.12,-.01,.05]);return Mo(e,u,d,.005,.005,Q.steel.c,Q.steel.mr,6),qa(e,d,[.92,0,.38],.012,.004,Q.steel.c,Q.steel.mr,12,5),Wa(e,s(.64),s(1),[[0,.03],[.15,.024],[.85,.024],[1,.03]],Q.alu.c,Q.alu.mr,16),Wa(e,s(.96),Fa(s(1),La(a,.03)),[[0,.04],[1,.036]],Q.alu.c,Q.alu.mr,18),{guide:d}}function oo(e,t,{sheetAt:n,vangAt:r}){let i=t.S.boom,a=i.width/2,o=i.depth/2;ko(e,[-.02,.07].map(e=>({o:[0,0,e],a:[0,0,1],s:[a+.006,o+.006]})),jo(16,.7),Ya.c,Ya.mr,{capStart:!0,hint:[0,1,0]});for(let t of[-.035,.035])No(e,[0,t,-.11],[0,t,-.02],.05,.022,Ya.c,Ya.mr,[0,1,0]);Mo(e,[0,-.06,-.085],[0,.06,-.085],.009,.009,Q.steel.c,Q.steel.mr,8);for(let t of[-.02,0,.02])Ga(e,[t,-o-.004,.1],[1,0,0],.018,.006,Ja.c,Ja.mr,10);let s=i.length;ko(e,[{o:[0,0,s-.17],a:[0,0,1],s:[a+.003,o+.003]},{o:[0,0,s-.02],a:[0,0,1],s:[a+.003,o+.003]},{o:[0,0,s+.005],a:[0,0,1],s:[a*.82,o*.82]},{o:[0,0,s+.014],a:[0,0,1],s:[a*.45,o*.45]}],jo(16,.7),Ya.c,Ya.mr,{capEnd:!0,hint:[0,1,0]});for(let[t,n]of[[s-.115,.028],[s-.07,-.002],[s-.115,-.032]])for(let r of[-1,1])No(e,[r*(a+.0035),n,t-.026],[r*(a+.0035),n,t+.026],.002,.013,Ja.c,Ja.mr,[1,0,0]),Ga(e,[r*(a+.0045),n,t],[1,0,0],.0045,.002,Q.steel.c,Q.steel.mr,8);qa(e,[0,o+.022,s-.03],[1,0,0],.014,.004,Q.steel.c,Q.steel.mr,12,5),No(e,[0,o+.012,s-.34],[0,o+.012,s-.22],.05,.022,Q.dark.c,Q.dark.mr,[0,1,0]),qa(e,[0,o+.045,s-.28],[1,0,0],.016,.004,Q.steel.c,Q.steel.mr,12,5),Mo(e,[0,-o-.006,n-.04],[0,-o-.006,n+.04],.02,.01,Q.steel.c,Q.steel.mr,8),Mo(e,[0,-o-.012,n],[0,-o-.045,n],.008,.008,Q.steel.c,Q.steel.mr,8);for(let t of[-1,0,1])Ka(e,[t*.019,-o-.09,n],[1,0,0],[0,1,0],.045,.034,.004,Q.steel.c,Q.steel.mr);for(let t of[-.5,.5])Ga(e,[t*.019,-o-.09,n],[1,0,0],.03,.012,Ja.c,Ja.mr,16);Mo(e,[0,-o-.006,r-.04],[0,-o-.006,r+.04],.02,.01,Q.steel.c,Q.steel.mr,8)}var so={z0:.18,z1:-.25,jacks:[.95,1.95,2.8],hMax:.3,wMax:.19};function co(e,t){let n=t.S.boom,r=so.z0,i=n.length+so.z1,a=Q.canvas.c,o=Po(2568778),s=e=>a.map(t=>t*e);for(let t of[1,-1]){let a=[];for(let c=0;c<=36;c++){let l=r+(i-r)*(c/36),u=Math.sin(Math.PI*Math.min(1,c/36*1.25))**.5,d=Math.min(...so.jacks.map(e=>Math.abs(l-e))),f=.04*Math.min(1,d/.45)**1.5,p=.09+(so.hMax-.09)*u-f,m=.05+(so.wMax-.05)*u,h=[];for(let i=0;i<=5;i++){let a=i/5,c=.025*Math.sin(Math.PI*a)*u,d=[t*(n.width*.45+(m-n.width*.45)*a+c),n.depth/2+p*a,l],f=Va([t*p,-(m-n.width*.45)*1,0]),g=Math.abs((l-r)%.8-.4)>.385?.74:1,_=.86+.14*Math.min(1,a*2.2)*(.85+.15*u),v=i===5?o:s(g*_);h.push([e.vert(d,f,v,Q.canvas.mr),e.vert(d,La(f,-1),s(.55*_),Q.canvas.mr)])}a.push(h)}for(let n=0;n<36;n++)for(let r=0;r<5;r++){let[i,o]=a[n][r],[s,c]=a[n][r+1],[l,u]=a[n+1][r+1],[d,f]=a[n+1][r];t>0?(e.tri(i,s,l),e.tri(i,l,d),e.tri(o,u,c),e.tri(o,f,u)):(e.tri(i,l,s),e.tri(i,d,l),e.tri(o,c,u),e.tri(o,u,f))}}}function lo(e,t,n){let r=(n-e[1])/(t[1]-e[1]);return[0,n,e[2]+(t[2]-e[2])*r]}var uo=new WeakMap;function fo(e=l){let t=uo.get(e);if(t)return t;let{RIG:n,HULL:r}=e;return t={mastTop:n.mastTop,masthead:n.mastTop-n.forestayTang<.3,hounds:n.forestayTang,houndsZ:-r.mastFrontZ-.02,capTang:n.capTang,gooseneck:n.gooseneck,goosenZ:.12,luffZ:.085,section:{depth:2*r.mastFrontZ,width:.1,topDepth:2*r.mastFrontZ,topWidth:.1},boom:{length:n.boom+.15,depth:.14,width:.085},spreaders:n.spreaders.map(e=>({y:e.y,len:e.length,sweepDeg:e.sweepDeg??0})),chainplate:n.chainplate,lowerPlates:n.lowerChainplates,stem:lo(n.tack,[0,n.forestayTang,-r.mastFrontZ-.02],n.tack[1]-.1),backstayPlate:n.backstayPlate,drumTop:n.tack[1],wire:{forestay:.004,cap:.0035,inter:.003,lower:.003,backstay:.0035,antenna:.003},stackPack:!0},uo.set(e,t),t}var po=fo(l),mo=Math.PI/180,ho=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],go=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],_o=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],vo=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],yo=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],bo=e=>Math.hypot(e[0],e[1],e[2]),xo=e=>_o(e,1/(bo(e)||1)),So=(e,t,n)=>ho(e,_o(go(t,e),n));function Co(e,t){let n=e.section,r=Math.min(1,Math.max(0,(t-e.capTang)/(e.mastTop-e.capTang)));return[(n.width+(n.topWidth-n.width)*r)/2,(n.depth+(n.topDepth-n.depth)*r)/2]}function wo(e,t,n,r){let i=t.sweepDeg*mo,a=[n*Math.cos(i),0,Math.sin(i)];return ho([0,t.y,0],ho(_o(a,t.len*Math.cos(r)),[0,t.len*Math.sin(r),0]))}function To(e,t,n,r){let i=go(e,t),a=xo([i[0],0,i[2]]),o=[0,1,0],s=ho(xo(go(n,t)),xo(go(r,t))),c=Math.atan2(vo(s,o),vo(s,a)),l=Math.atan2(vo(i,o),vo(i,a));return Math.abs(c-l)/mo}function Eo(e=po){let t=[1,-1],n=(e,t)=>[e[0]*t,e[1],e[2]],r=e.spreaders.map(()=>3*mo),i=t=>[t*Co(e,e.capTang)[0],e.capTang,0];for(let t=0;t<40;t++)for(let t=0;t<e.spreaders.length;t++){let a=[n(e.chainplate,1),...e.spreaders.map((t,n)=>wo(e,t,1,r[n])),i(1)],o=a[t],s=a[t+2],c=-10*mo,l=25*mo;for(let n=0;n<60;n++){let n=c+(l-c)*.382,r=c+(l-c)*.618;To([0,e.spreaders[t].y,0],wo(e,e.spreaders[t],1,n),o,s)<To([0,e.spreaders[t].y,0],wo(e,e.spreaders[t],1,r),o,s)?l=r:c=n}r[t]=(c+l)/2}let a=t=>e.spreaders.map((n,i)=>wo(e,n,t,r[i])),o=e.wire,s=[];for(let r of t){let t=r>0?`stbd`:`port`,c=a(r);if(s.push({name:`cap_${t}`,pts:[n(e.chainplate,r),...c,i(r)],r:o.cap,kind:`steel`,plate:!0}),c.length>1){let i=e.spreaders[1].y-.12;s.push({name:`inter_${t}`,pts:[ho(n(e.chainplate,r),[-r*.03,0,0]),c[0],[r*Co(e,i)[0],i,0]],r:o.inter,kind:`steel`,plate:!0})}let l=e.spreaders[0].y-.12;e.lowerPlates.forEach((i,a)=>{s.push({name:`lower${a?a+1:``}_${t}`,pts:[n(i,r),[r*Co(e,l)[0],l,Math.sign(i[2])*.01]],r:o.lower,kind:`steel`,plate:!0})})}let c=[0,e.hounds,e.houndsZ];s.push({name:`forestay`,pts:[e.stem,c],r:o.forestay,kind:`steel`});let l=[0,e.mastTop+.07,e.masthead?.22:.3];return s.push({name:`backstay`,pts:[e.backstayPlate,l],r:o.backstay,kind:`steel`,plate:!0}),s.push({name:`antenna`,pts:[[.045,e.mastTop+.12,-.04],[.045,e.mastTop+1.02,-.04]],r:o.antenna,kind:`black`}),{S:e,wires:s,forestayAt:t=>So(e.stem,c,t),points:{houndsTang:c,crane:l,capTang:i(1),masthead:[0,e.mastTop,0],tips:a(1),spreaderElevDeg:r.map(e=>e/mo),gooseneck:[0,e.gooseneck,e.goosenZ],boomEnd:(t=0)=>{let n=t*mo;return[Math.sin(n)*e.boom.length,e.gooseneck,e.goosenZ+Math.cos(n)*e.boom.length]},bails:{mainsheet:1.32,vang:.95},burgee:[0,e.mastTop+.16,.1]},els:r}}var Do=class{constructor(){this.p=[],this.n=[],this.c=[],this.m=[],this.i=[]}get vertexCount(){return this.p.length/3}get triangleCount(){return this.i.length/3}vert(e,t,n,r){return this.p.push(...e),this.n.push(...t),this.c.push(...n),this.m.push(...r),this.vertexCount-1}tri(e,t,n){this.i.push(e,t,n)}arrays(){return{position:new Float32Array(this.p),normal:new Float32Array(this.n),color:new Float32Array(this.c),mr:new Float32Array(this.m),index:this.vertexCount>65535?new Uint32Array(this.i):new Uint16Array(this.i)}}};function Oo(e,t=[0,1,0]){let n=xo(e),r=yo(Math.abs(vo(n,t))>.95?[1,0,0]:t,n);return r=xo(r),[n,r,yo(n,r)]}function ko(e,t,n,r,i,{capStart:a=!1,capEnd:o=!1,hint:s}={}){let c=n.length,l=[];for(let a of t){let[,t,o]=Oo(a.a,s),c=e.vertexCount;for(let[s,c]of n){let n=ho(a.o,ho(_o(t,s*a.s[0]),_o(o,c*a.s[1]))),l=xo(ho(_o(t,s/a.s[0]),_o(o,c/a.s[1])));e.vert(n,l,r,i)}l.push(c)}for(let n=0;n+1<t.length;n++)for(let t=0;t<c;t++){let r=l[n]+t,i=l[n]+(t+1)%c,a=l[n+1]+(t+1)%c,o=l[n+1]+t;e.tri(r,i,a),e.tri(r,a,o)}let u=(t,a)=>{let[o,l,u]=Oo(t.a,s),d=_o(o,a?-1:1),f=e.vert(t.o,d,r,i),p=e.vertexCount;for(let[a,o]of n)e.vert(ho(t.o,ho(_o(l,a*t.s[0]),_o(u,o*t.s[1]))),d,r,i);for(let t=0;t<c;t++)a?e.tri(f,p+(t+1)%c,p+t):e.tri(f,p+t,p+(t+1)%c)};a&&u(t[0],!0),o&&u(t[t.length-1],!1)}var Ao=e=>Array.from({length:e},(t,n)=>[Math.cos(n/e*2*Math.PI),Math.sin(n/e*2*Math.PI)]),jo=(e,t)=>Array.from({length:e},(n,r)=>{let i=r/e*2*Math.PI,a=Math.cos(i),o=Math.sin(i);return[Math.sign(a)*Math.abs(a)**t,Math.sign(o)*Math.abs(o)**t]});function Mo(e,t,n,r,i,a,o,s=8,c){let l=go(n,t);ko(e,[{o:t,a:l,s:[r,i]},{o:n,a:l,s:[r,i]}],Ao(s),a,o,{capStart:!0,capEnd:!0,hint:c})}function No(e,t,n,r,i,a,o,s){let c=[[1,1],[-1,1],[-1,-1],[1,-1]],l=go(n,t);ko(e,[{o:t,a:l,s:[r/2,i/2]},{o:n,a:l,s:[r/2,i/2]}],c,a,o,{capStart:!0,capEnd:!0,hint:s})}var Po=e=>[16,8,0].map(t=>{let n=(e>>t&255)/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4}),Q={alu:{c:Po(12172480),mr:[1,.4]},dark:{c:Po(2303271),mr:[0,.55]},steel:{c:Po(13159116),mr:[1,.22]},boot:{c:Po(15000024),mr:[0,.6]},canvas:{c:Po(Pa()),mr:[0,.85]}};function Fo(e=Eo()){let t=e.S,n=new Do,r=new Do,i=Q.alu,a=Q.dark,o=Q.steel;ko(n,[0,.5,t.capTang-.3,t.capTang,t.capTang+.25,t.mastTop].map(e=>{let[n,r]=Co(t,e);return{o:[0,e,0],a:[0,1,0],s:[r,n]}}),jo(20,.85),i.c,i.mr,{capEnd:!0,hint:[0,0,1]}),No(n,[0,t.gooseneck,Co(t,1)[1]-.004],[0,t.mastTop-.4,Co(t,t.mastTop-.4)[1]-.004],.02,.012,a.c,a.mr,[0,0,1]),Mo(n,[0,-.02,0],[0,.07,0],.13,.11,a.c,a.mr,16,[0,0,1]),No(n,[0,t.gooseneck-.07,.07],[0,t.gooseneck+.07,.07],.07,.06,a.c,a.mr,[0,0,1]),No(n,[0,.08,.09],[0,.17,.09],.06,.05,a.c,a.mr,[0,0,1]),Xa(n,e);let s=[0,t.mastTop+.42,-.3];Mo(n,[0,t.mastTop+.06,-.07],s,.004,.004,a.c,a.mr,6);for(let r of[1,-1])for(let a=0;a<t.spreaders.length;a++){let o=t.spreaders[a],s=e.points.tips[a].map((e,t)=>t===0?e*r:e),c=[r*Co(t,o.y)[0]*.8,o.y,0],l=go(s,c);ko(n,[{o:c,a:l,s:[.032,.012]},{o:So(c,s,.96),a:l,s:[.022,.009]}],jo(10,.9),i.c,i.mr,{capEnd:!0,hint:[0,1,0]}),to(n,e,r,a,c,s)}for(let t of e.wires)t.plate&&ro(n,t.pts[0],xo(go(t.pts[1],t.pts[0])));let c=io(e);c.guide=ao(n,e,c).guide;{let t=e.forestayAt,r=bo(go(t(1),t(0)));ko(n,[{o:c.p1,a:go(t(1),t(0)),s:[.0155,.0155]},{o:t(1-.35/r),a:go(t(1),t(0)),s:[.0155,.0155]}],Ao(10),i.c,i.mr,{capEnd:!0}),Wa(n,t(.955),t(.968),[[0,.026],[.5,.03],[1,.026]],i.c,i.mr,14),qa(n,ho(t(.962),[0,-.01,.03]),[1,0,0],.012,.0035,o.c,o.mr,10,5)}let l=t.boom;ko(r,[.03,1,l.length-.06].map(e=>({o:[0,0,e],a:[0,0,1],s:[l.width/2,l.depth/2]})),jo(16,.7),i.c,i.mr,{hint:[0,1,0]}),oo(r,e,{sheetAt:e.points.bails.mainsheet,vangAt:e.points.bails.vang});{let n=[0,.125-t.gooseneck,.09-t.goosenZ],s=[0,-l.depth/2-.02,e.points.bails.vang];Wa(r,n,So(n,s,.62),[[0,.026],[.04,.024],[.96,.024],[1,.027]],i.c,i.mr,14),Mo(r,So(n,s,.55),s,.012,.012,o.c,o.mr,10),No(r,go(n,[0,.03,0]),ho(n,[0,.05,0]),.05,.05,a.c,a.mr),Wa(r,So(n,s,.93),s,[[0,.014],[1,.018]],a.c,a.mr,10),Mo(r,ho(s,[-.025,0,0]),ho(s,[.025,0,0]),.005,.005,o.c,o.mr,6)}t.stackPack&&co(r,e);let u=[];for(let t of e.wires)for(let e=0;e+1<t.pts.length;e++){let n=t.pts[e],r=t.pts[e+1];e===0&&t.plate&&(n=ho(n,_o(xo(go(r,n)),no))),u.push({a:n,b:r,r:t.r,kind:t.kind,name:t.name})}return{mast:n,boom:r,wires:u,rig:e,vane:$a(),vaneTabs:eo(),vaneAt:s,furler:c}}var{RIG:Io}=l,Lo=po.luffZ,Ro=[0,po.gooseneck,po.goosenZ],zo=po.stem,Bo=[0,po.hounds,po.houndsZ],Vo=e=>[0,e,zo[2]+(e-zo[1])*(Bo[2]-zo[2])/(Bo[1]-zo[1])],Ho=Vo(Io.tack[1]),Uo=Vo(Io.head[1]),Wo=[0,.3,.55],Go=Math.PI/180,Ko=(e,t)=>{let n=Math.max(0,Math.min(e.length-1,t)),r=Math.min(e.length-2,Math.floor(n));return e[r]+(e[r+1]-e[r])*(n-r)};function qo(e){let t=.42;return e<t?1-((t-e)/t)**2:1-((e-t)/.5800000000000001)**2}function Jo(e,t,n,i,a){if(i<=0||n===null)return 0;let o=Math.sin(2*Math.PI*(2.2*e-3.1*n)+5*t)*.6+Math.sin(2*Math.PI*(3.7*e-4.3*n)+2*t+1.3)*.4;return(i*(1-r(0,.35,e))*.6+r(.4,1,i)*(.3+.7*e))*.06*a*o}var Yo=Eo(po),Xo={clear:.025,flat:.12,fade:.9,spreaderBand:[.06,.3],endBand:1.5,reach:[.05,.35,.8]},Zo=Yo.wires.filter(e=>/^(cap|inter|lower)/.test(e.name)).flatMap(e=>e.pts.slice(1).map((t,n)=>({a:e.pts[n],b:t,r:e.r,wire:e.name.split(`_`)[0]}))),Qo=Yo.wires.filter(e=>/^(cap|inter|lower)/.test(e.name)).map(e=>{let t=e.pts.reduce((e,t)=>t[1]>e[1]?t:e),n=e.pts.reduce((e,t)=>t[1]<e[1]?t:e);return{p:t,sx:Math.sign(n[0]),r:e.r,wire:e.name.split(`_`)[0]}}),$o=po.spreaders.flatMap((e,t)=>[.4,.6,.8,1].map(n=>{let r=Yo.points.tips[t];return{x:r[0]*n,y:e.y+(r[1]-e.y)*n,z:r[2]*n,r:.016,wire:`cap`}})),es=Zo.length+Qo.length+$o.length,ts=new Float64Array(es),ns=new Float64Array(es),rs=new Float64Array(es),is=new Float64Array(es),as=new Uint8Array(es),os=Array(es).fill(``);function ss(e,t,n,r,i,a,o){return ts[e]=t,ns[e]=n,rs[e]=r,is[e]=i,os[e]=a,as[e]=+!!o,e+1}function cs(e,t){let n=0;for(let r=0;r<Zo.length;r++){let{a:i,b:a,r:o,wire:s}=Zo[r];if(i[0]*t<=0||(e-i[1])*(e-a[1])>0||i[1]===a[1])continue;let c=(e-i[1])/(a[1]-i[1]);n=ss(n,i[0]+(a[0]-i[0])*c,i[2]+(a[2]-i[2])*c,o,1,s,!1)}for(let i=0;i<Qo.length;i++){let a=Qo[i],o=e-a.p[1];a.sx!==t||o<=0||o>=Xo.endBand||(n=ss(n,a.p[0],a.p[2],a.r,1-r(0,Xo.endBand,o),a.wire,!1))}for(let i=0;i<$o.length;i++){let a=$o[i],o=1-r(Xo.spreaderBand[0],Xo.spreaderBand[1],Math.abs(e-a.y));o>0&&(n=ss(n,a.x*t,a.z,a.r,o,a.wire,!0))}return n}function ls(e,t,n,i,a,o,s=0){let c=(e[0]-t)*i,l=e[2]-n,u=Math.hypot(c,l);if(u<.02)return e;let d=Math.atan2(c,l),f=d,p=s>0?r(.02,s,u):1;for(let s=0,c=cs(e[1],i);s<c;s++){let e=(ts[s]-t)*i,c=ns[s]-n,l=Math.hypot(e,c),f=as[s]?0:Math.min(Xo.reach[2],Xo.reach[1]*a);if(l<.05||l>a+Xo.reach[0]+f)continue;let m=f>0?1-r(a+Xo.reach[0],a+Xo.reach[0]+f,l):1,h=o(os[s]),g=Math.atan2(e,c)+h*(rs[s]+Xo.clear)/l,_=(d-g)*-h;_<=0||(d+=h*_*is[s]*m*p*(1-r(Xo.flat,Xo.fade,Math.abs(u-l))))}return d!==f&&(e[0]=t+i*u*Math.sin(d),e[2]=n+u*Math.cos(d)),e}function us(e,t,n,r=0,i=[0,0,0]){let a=_s(t,n),o=a.side*a.depth*qo(e)+Jo(e,t,r,a.luff,a.chord),s=e*a.chord;return i[0]=a.sin*s+a.cos*o,i[1]=a.y,i[2]=Lo+a.cos*s-a.sin*o,ls(i,0,Lo,a.side,a.chord,ds)}var ds=()=>-1;function fs(e,t,n=.02){let r=Io.mainLuff*(1-Ko(Io.reefs,t.reef??0))*(1-.97*s(t.drop??0,0,1)),i=(e[1]-Io.gooseneck)/r;if(!(i>=0&&i<=1))return e;let a=_s(i,t),o=e[0],c=e[2]-Lo,l=o*a.sin+c*a.cos,u=(o*a.cos-c*a.sin)*a.side;if(l<0||l>a.chord)return e;let d=a.depth*qo(l/a.chord)-n;if(u>d){let t=d*a.side;e[0]=l*a.sin+t*a.cos,e[2]=Lo+l*a.cos-t*a.sin}return ls(e,0,Lo,a.side,a.chord,ds)}function ps(e){let[t,n]=e,r=Math.hypot(n[0]-t[0],n[1]-t[1],n[2]-t[2]);return[t,...[.02,.05,.12].filter(e=>e<r*.8).map(e=>[t[0]+(n[0]-t[0])*e/r,t[1]+(n[1]-t[1])*e/r,t[2]+(n[2]-t[2])*e/r]),...e.slice(1)]}var ms=NaN,hs=null,gs=null;function _s(e,t){if(e===ms&&t===hs)return gs;let n=Io.mainLuff*(1-Ko(Io.reefs,t.reef??0))*(1-.97*s(t.drop??0,0,1)),r=Io.boom*(1-e)+Io.mainHead*e+Io.roach*4*e*(1-e),i=Math.sign(t.boomRad)||1,a=t.boomRad+i*(Io.mainTwistDeg+Cs*(t.twistX??0))*(1-(1-e)**2)*Go,o=1-s(Ts(t,e),0,1),c=Io.mainDraft*s(t.draft??1,0,1)*(1-o)*r*(.75+.25*Math.sin(Math.PI*s(e*1.1,0,1)));return ms=e,hs=t,gs={chord:r,side:i,luff:o,depth:c,sin:Math.sin(a),cos:Math.cos(a),y:Io.gooseneck+e*n},gs}function vs(e,t,n,r=0,i=[0,0,0]){Ss(e,t,n,r,i);let a=Ho[2]+(Uo[2]-Ho[2])*t,o=(Io.jibLP*(1-t)+Io.jibHead*t)*(1-s(n.furl??0,0,1));return ls(i,0,a,Math.sign(n.sheetRad)||1,o,xs(n),.25)}var ys=new WeakMap,bs=[0,0,0];function xs(e){let t=ys.get(e);if(t)return t;let n=Math.sign(e.sheetRad)||1,r=Ss(1,0,e,null,bs),i=Math.atan2(r[0]*n,r[2]-Ho[2]),a={};for(let e=0,t=cs(r[1],n);e<t;e++)is[e]===1&&(a[os[e]]=i<Math.atan2(ts[e]*n,ns[e]-Ho[2])?-1:1);return t=e=>a[e]??-1,ys.set(e,t),t}function Ss(e,t,n,r,i){let a=Ho[1]+(Uo[1]-Ho[1])*t,o=Ho[2]+(Uo[2]-Ho[2])*t,c=s(n.furl??0,0,1),l=(Io.jibLP*(1-t)+Io.jibHead*t)*(1-c),u=s(n.backed??0,0,1),d=Math.sign(n.sheetRad)||1,f=d*(1-2*u),p=n.sheetRad+d*(Io.jibTwistDeg+Cs*(n.twistX??0))*t**1.2*Go,m=Math.sin(p),h=.15*(1-t),g=Math.cos(p),_=Math.hypot(m,h,g),v=1-s(Ts(n,t),0,1),y=f*(Io.jibDraft*s(n.draft??1,0,1)*(1-v)*l*(1-.3*(n.lead??0)*(1-t)**2))*qo(e)+Jo(e,t,r,v,l),b=e*l/_;return i[0]=0+m*b+Math.cos(p)*y,i[1]=a+h*b,i[2]=o+g*b-Math.sin(p)*y,i}var Cs=1.5,ws=[.3,.75];function Ts(e,t){return e.fillTop==null?e.fill??1:e.fillLow+(e.fillTop-e.fillLow)*r(ws[0],ws[1],t)}function Es(e){let t=e.reefing??e.reef??0;return{main:{boomRad:e.boomAngle??0,fill:e.mainFill??1,draft:e.mainDraft??1,reef:t,...e.furl>0?{drop:e.furl}:{},...Ds(e,`main`)},jib:{sheetRad:e.jibAngle??0,fill:e.jibFill??1,draft:e.jibDraft??1,furl:Math.max(Ko(Wo,t),e.furl??0,e.gk?.jibFurl??0),backed:+!!e.jibBacked,...Ds(e,`jib`)}}}function Ds(e,t){let n=e[`${t}LowFill`],r=e[`${t}TopFill`],i=e[`${t}TwistX`]??0,a=t===`jib`?e.jibLead??0:0,o={};return n!=null&&r!=null&&Math.abs(n-r)>.001&&(o.fillLow=n,o.fillTop=r),Math.abs(i)>.001&&(o.twistX=i),Math.abs(a)>.001&&(o.lead=a),t===`main`&&Math.abs(e.traveller??0)>.001&&(o.trav=e.traveller),o}var Os=(e,t)=>[Ro[0]+Math.sin(e)*t,Ro[1],Ro[2]+Math.cos(e)*t],ks=(e,t=0)=>vs(1,0,e,t),As=Object.freeze({full:[28,48],lite:[14,24]}),js=Object.freeze({tack:[0,Io.tack[1]+.22,Io.tack[2]-.55],head:[0,Io.head[1]-.05,Io.head[2]-.2],foot:5.5,clewRise:1.8,depth:.27,luffBow:1.3,leechBow:2,chordK:.75,sockW:.34,sockUp:.6});function Ms(e){let t=e?.gk;if(!t||!(t.deploy>.002))return null;let n={deploy:t.deploy,fill:o(t.fill,0,1),angle:t.angle??0,side:o(t.side??1,-1,1),bang:t.bang??0};return n.sock=Ns(t),n.lift=Ps(t),n.roll=o(t.roll??t.jibFurl??0,0,1),n}var Ns=e=>o(e.sock??(e.deploy??0)/js.sockUp,0,1),Ps=e=>o(e.lift??((e.deploy??0)-js.sockUp)/(1-js.sockUp),0,1),Fs=js.tack,Is=js.head;function Ls(e,t=[0,0,0]){let n=e.side,r=Math.sign(n)||1,a=js.chordK*Math.abs(e.angle),o=1-Math.abs(n),s=.45+.55*e.fill,c=js.foot*s;t[0]=Fs[0]+c*Math.sin(a)*n,t[1]=Fs[1]+js.clewRise*(.35+.65*e.fill),t[2]=Fs[2]+c*Math.cos(a)*(1-2.2*o)-.8*o,Number.isFinite(t[0])||(t[0]=r*.1);let l=Ps(e);return l<1&&(t[0]=i(Fs[0]+r*.05,t[0],l),t[1]=i(Fs[1]+.35,t[1],l),t[2]=i(Fs[2]+.05,t[2],l)),t}var Rs=[0,0,0];function zs(e,t,n,r,a=[0,0,0]){let s=Ns(n),c=Ps(n),l=Math.sign(n.side)||1,u=n.fill*c;Ls(n,Rs);let d=i(Fs[1]+.4,Is[1],s),f=i(Fs[2],Is[2],s),p=t,m=Fs[0],h=i(Fs[1],d,p),g=i(Fs[2],f,p),_=p>c+1e-6,v=Math.sin(Math.PI*p)*js.luffBow*(.25+.75*u)*(_?.25:1),y=o((Math.abs(n.angle)-80*Math.PI/180)/(20*Math.PI/180),0,1),b=m+l*v*(1-1.6*y),x=h,S=g-.5*v;if(_){let t=Math.PI*e,n=js.sockW*.5;return a[0]=b+l*n*Math.sin(t)*.9,a[1]=x,a[2]=S+n*(1-Math.cos(t)),a}let C=p**.9,w=i(Rs[0],Is[0],C),T=i(Rs[1],d,C),E=i(Rs[2],f,C),D=Math.sin(Math.PI*p)*js.leechBow*u;w+=l*D,E+=D*.4,T-=(1-u)*1.2*Math.sin(Math.PI*p)*c;let O=w-b,k=E-S,A=Math.hypot(O,k)||1e-6,j=k/A*l,M=-O/A*l,N=js.depth*Math.hypot(O,T-x,k)*(.08+.92*u)*(1+.1*n.bang)*qo(e);a[0]=i(b,w,e)+j*N;let P=.32*u*Math.sin(Math.PI*e)*(1-p)**5;return a[1]=i(x,T,e)+N*.15-P,a[2]=i(S,E,e)+M*N,a}var Bs={cockpit_glb:`models/boat/cockpit.glb`,wheel_glb:`models/boat/wheel.glb`,triangles:{cockpit:46438,cockpit_near_only:27816,cockpit_far_only:576,wheel:7292},draw_calls:{cockpit:39,cockpit_near_only:20,wheel:6},bytes:{cockpit:1519880,wheel:181044},wheel_axle_hull_frame:[0,1.2,2.59],wheel_diameter_m:.813,traveller_hull_frame:[0,1.593,.7],traveller_travel_m:1.16,traveller_track_hull:[[-.66,1.4061],[-.55,1.4834],[-.44,1.5227],[-.33,1.5532],[-.22,1.5751],[-.11,1.5882],[0,1.5925],[.11,1.5882],[.22,1.5751],[.33,1.5532],[.44,1.5227],[.55,1.4834],[.66,1.4061]],points_hull_frame:{engine_throttle:[.147,.9,2.45],engine_gear:[.137,.9,2.45],winch_primary_S:[1.33,1.299,2.65],winch_halyard_S:[.55,1.444,1.22],clutches_S:[[.43,1.435,.92],[.49,1.416,.92],[.55,1.393,.92]],organiser_S:[[.43,1.424,-.1],[.49,1.403,-.1],[.55,1.379,-.1]],mastblocks_S:[[.08,1.489,-.609],[.125,1.485,-.589],[.17,1.48,-.569]],winch_primary_P:[-1.33,1.299,2.65],winch_halyard_P:[-.55,1.444,1.22],clutches_P:[[-.43,1.435,.92],[-.49,1.416,.92],[-.55,1.393,.92]],organiser_P:[[-.43,1.424,-.1],[-.49,1.403,-.1],[-.55,1.379,-.1]],mastblocks_P:[[-.08,1.489,-.609],[-.125,1.485,-.589],[-.17,1.48,-.569]],dropboards_top:.79,companion:{half:.22,sill:.6,top:1.502,face_z:1.4,open_to:.84},seats:[[1.101,1.242,3.31,1.99],[.805,1.263,1.91,1.46],[-1.242,-1.101,3.31,1.99],[-1.263,-.805,1.91,1.46]],step_teak:[-.4,.4,4.218,4.665,.31],saloon_hatch:[-.223,.223,-.393,.053,1.514],drains:[[.89,.483,3.66],[-.89,.483,3.66]],engine_panel:[-1.011,.78,2.95]}},Vs=Bs.points_hull_frame??{},Hs=e=>e>0?`S`:`P`,Us=(e,t=l.HULL)=>[e[0],e[1]-t.mastStepY,e[2]-t.mastStepZ],Ws=Bs.traveller_track_hull??null;function Gs(e){if(!Ws)return null;if(e<=Ws[0][0])return Ws[0][1];for(let t=0;t+1<Ws.length;t++){let[n,r]=Ws[t],[i,a]=Ws[t+1];if(e<=i)return r+(a-r)*(e-n)/(i-n)}return Ws[Ws.length-1][1]}var Ks={traveller:Bs.traveller_hull_frame??[0,1.593,.7],winch:e=>Vs[`winch_primary_${Hs(e)}`]??[e*1.33,1.3,2.65],halyardWinch:e=>Vs[`winch_halyard_${Hs(e)}`]??[e*.55,1.44,1.22],clutches:e=>Vs[`clutches_${Hs(e)}`]??[0,1,2].map(t=>[e*(.43+.06*t),1.42,.92]),organiser:e=>Vs[`organiser_${Hs(e)}`]??[0,1,2].map(t=>[e*(.43+.06*t),1.4,-.1]),mastBlocks:e=>Vs[`mastblocks_${Hs(e)}`]??[0,1,2].map(t=>[e*(.08+.045*t),1.48,-.6]),points:Vs},qs=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,Js=e=>{let t=typeof e==`string`?parseInt(e.slice(1),16):e;return[qs((t>>16&255)/255),qs((t>>8&255)/255),qs((t&255)/255)]};Object.freeze({c:Object.freeze([1.34,.29,3.983]),R:.247,a:.058,b:.036,bandHalf:.04,lineR:.0065});var Ys=Object.freeze({plain:0,gelcoat:1,nonskid:2,antifouling:3,stainless:4,teak:5,cabin:6,glass:7,livery:8,name:9});Object.freeze({sheerSlack:.03,sideNy:.62,sternZ:3.5,counter:Object.freeze({z:3.3,y:Object.freeze([-.08,.5])})}),Object.freeze([`cabin`,`portal`,`always`,`detail`,`near`,`far`,`wheel`,`traveller`,`anchor`,`glass`]);var Xs=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n),Zs=[.62,.6,.56],Qs=e=>Xs(Js(e),Zs,.14);function $s(e){let t=(()=>{let t=Js(e.canvas),n=Math.max(...t);return Xs(t.map(e=>e/n),[1,1,1],.4).map(e=>e*.1)})();return{canvas:Qs(e.canvas),trim:Qs(e.trim),shade:t}}var ec=Object.freeze({nx:.55,y:[.9,2.22],z:[.16,1.3],opacity:.22});Object.freeze({name:`dodger_side_window`,kind:Ys.glass,base:[.18,.2,.21,1],metal:0,rough:.06,coat:0,coatRough:0,vcol:!1,scale:1,tex:{base:null,normal:null,mr:null},opacity:ec.opacity}),Object.freeze([`stainless_detail`,`anchor_chain`,`ladder_treads`,`hull_trim`]),Object.freeze({gold:Object.freeze([.95,.7,.24]),metal:.55,rough:.28,shadow:Object.freeze([.8,.77,.7])}),Object.freeze({R:.391,tube:.0205,half:6,hex:`#8E6A44`,rough:.85});var tc=Object.freeze({z0:.18,z1:-.25,jacks:Object.freeze([.95,1.95,2.8]),h:Object.freeze([[0,.17],[.12,.29],[.33,.34],[.62,.3],[.88,.21],[1,.11]]),w:Object.freeze([[0,.1],[.12,.155],[.4,.172],[.75,.16],[1,.105]]),ow:.19,oh:.3,sag:.014,osag:.036,end:.11,seams:Object.freeze([1.05,2.05]),patch:.075,nS:10}),nc=.07,rc=[.0475,.028],ic=(e,t,n)=>Math.min(n,Math.max(t,e)),ac=(e,t,n)=>{let r=ic((n-e)/(t-e),0,1);return r*r*(3-2*r)},oc=(e,t)=>{for(let n=1;n<e.length;n++)if(t<=e[n][0]){let[r,i]=e[n-1],[a,o]=e[n],s=ac(0,1,(t-r)/(a-r));return i+(o-i)*s}return e[e.length-1][1]},sc=e=>{let t=Math.imul(e|0,2654435761)^2246822507;return t=Math.imul(t^t>>>15,739982445),t^=t>>>12,(t>>>0)/4294967296},cc=(e,t,n)=>e+(t-e)*n,lc=Object.freeze({shut:.995,open:.88,mainHidden:.975}),uc=(e=0)=>1-ac(lc.open,lc.shut,e),dc=(()=>{let e=[],t=.42;for(let n=0;t<3.2;n++)e.push([t,.22+.5*sc(n+11)]),t+=.36+.34*sc(n+3);return e})(),fc=Object.freeze([[.5,.35,1.65],[.66,.7,2.15],[.8,1.05,2.55]]);function pc(e,t,n,r){let i=Math.sin(Math.PI*ic((t-.06)/.86,0,1))**.8,a=n>0?0:1.7,o=.018*Math.sin(e*2*Math.PI/.47+a+.9*Math.sin(e*1.3))+.01*Math.sin(e*2*Math.PI/.81+2*a+t*2.2);for(let[n,r]of dc){let i=(e-n)/.035;Math.abs(i)<3&&(o-=.018*r*Math.exp(-i*i)*(1-Math.abs(t-.5)))}for(let n of tc.jacks)for(let[r,i]of[[-1,.42],[-1,.95],[1,.42],[1,.95],[0,0]]){if(t>.9||t<.3)continue;let a=(e-(n+r*i*(.9-t)))/.022;Math.abs(a)<3&&(o-=.0055*Math.exp(-a*a)*ac(.3,.55,t)*(1-ac(.78,.9,t)*.5)*(r===0?.6:1))}for(let t of tc.seams){let n=(e-t)/.006;Math.abs(n)<3&&(o-=.003*Math.exp(-n*n)/Math.max(i,.05))}o+=.0022*Math.sin(e*2*Math.PI/.13+3.1*sc(Math.floor(e/.13)+(n>0?0:50)))*Math.sin(Math.PI*t);for(let[n,r,i]of fc){let a=ac(r,r+.08,e)*(1-ac(i-.08,i,e));o+=.008*a*Math.exp(-(((t-n)/.035)**2))}return o+=.004*Math.exp(-(((t-.86)/.03)**2))/Math.max(i,.05),o*i*(.35+.65*r)}function mc(e,t,n,r){let i=nc+oc(tc.h,e),a=oc(tc.w,e),o=ac(0,tc.end/3,e)*ac(0,tc.end/3,1-e),s=cc(rc[1]+.02,i,.15+.85*o)-n,c=cc(.055,a,.25+.75*o),l=[[rc[0],rc[1]],[c*1.42,rc[1]-.01],[c*1.06,s*.74],[.011,s]],u=ac(0,.14,e)*ac(0,.08,1-e),d=cc(.06,tc.ow,u),f=nc+cc(.09,tc.oh*(.62+.38*oc(tc.h,e)/.34),u)-n,p=[[rc[0],rc[1]],[rc[0]+(d-rc[0])*.25+.03,rc[1]+(f-rc[1])*.33],[rc[0]+(d-rc[0])*.7+.02,rc[1]+(f-rc[1])*.7],[d,f]],m=l.map((e,n)=>[cc(e[0],p[n][0],t),cc(e[1],p[n][1],t)]);for(let e=0;e<=tc.nS;e++){let t=e/tc.nS,n=1-t;r[e][0]=n*n*n*m[0][0]+3*n*n*t*m[1][0]+3*n*t*t*m[2][0]+t*t*t*m[3][0],r[e][1]=n*n*n*m[0][1]+3*n*n*t*m[1][1]+3*n*t*t*m[2][1]+t*t*t*m[3][1]}return r}function hc(e){let t=tc.z0,n=e+tc.z1,r=new Set;for(let e=0;e<=90;e++)r.add(+(t+(n-t)*e/90).toFixed(4));for(let e of tc.seams)for(let t of[-.016,-.006,.006,.016])r.add(+(e+t).toFixed(4));for(let e of tc.jacks)for(let t of[-tc.patch-.006,-tc.patch,tc.patch,tc.patch+.006])r.add(+(e+t).toFixed(4));return[...r].filter(e=>e>=t&&e<=n).sort((e,t)=>e-t)}var gc=(e,t)=>{let n=Math.min(...tc.jacks.map(t=>Math.abs(e-t)));return t*Math.min(1,n/.45)**1.5},_c=(e={})=>{let t=Ma.variants[e.canvas??Na()]??Ma.variants[Ma.default];if(e.colour===`navy`)return yc;let n=$s(t);return{canvas:n.canvas,trim:n.trim}},vc=4,yc=Object.freeze({canvas:Js(`#1F2A48`).map(e=>e+(.6-e)*.04),trim:Js(`#0E1015`)}),bc=`canvas`,xc=[0,.98],Sc=[0,.97],Cc=[0,.45];function wc(e=0,t={}){let n=t.length??3.43,r=hc(n),i=tc.nS,a=tc.z0,o=n+tc.z1,{canvas:s,trim:c}=_c(t),l=new Do,u=r.length,d=(e,t,n)=>{let r=(e-a)/(o-a),i=tc.jacks.some(t=>Math.abs(e-t)<=tc.patch+1e-4)&&t>=.68;if(t>=.97||t<=.05||i)return[c,Sc];let l=tc.seams.some(t=>Math.abs(e-t)<.0065)?.42:1,u=(.8+.2*ac(.05,.45,t))*(.88+.12*ac(0,.1,r)*ac(0,.1,1-r)),d=.075*ac(.45,.9,t),f=.97+.06*sc(Math.round(e*37)+(n>0?0:999)),p=ic(1+15*pc(e,t,n,1),.66,1.12);return[s.map(e=>(e+(.62-e)*d)*l*u*f*p),xc]},f={outer:[],inner:[]};for(let e of[`outer`,`inner`])for(let t of[1,-1]){let n=l.vertexCount;for(let n=0;n<u;n++)for(let a=0;a<=i;a++){let[o,c]=e===`outer`?d(r[n],a/i,t):[s.map(e=>e*.42),xc];l.vert([0,0,0],[0,1,0],o,c)}f[e].push(n)}let p=i+1,m=(e,t,n=0)=>{for(let r=0;r+1<u;r++)for(let a=n;a<i;a++){let n=e+r*p+a,i=n+1,o=n+p+1,s=n+p;t?(l.tri(n,o,i),l.tri(n,s,o)):(l.tri(n,i,o),l.tri(n,o,s))}};m(f.outer[0],!1),m(f.outer[1],!0);let h=l.i.length;m(f.inner[0],!0,vc),m(f.inner[1],!1,vc);let g=l.i.length-h,_=l.vertexCount,v=s.map(e=>e+(.62-e)*.09);for(let e=0;e<u;e++)for(let e=0;e<4;e++)l.vert([0,0,0],[0,1,0],e===0?v:e===1?c:s.map(e=>e*.5),xc);for(let e=0;e+1<u;e++){let t=_+e*4,n=t+4;l.tri(t,n,n+1),l.tri(t,n+1,t+1),l.tri(t+2,t+3,n+3),l.tri(t+2,n+3,n+2)}let y=l.vertexCount;for(let e=0;e<u;e++)for(let e=0;e<2;e++)l.vert([0,0,0],[0,1,0],[.01,.011,.013],Cc);for(let e=0;e+1<u;e++){let t=y+e*2,n=t+2;l.tri(t,n,n+1),l.tri(t,n+1,t+1)}let b=l.i.length,x=[],S=l.vertexCount;for(let e of tc.jacks)for(let t of[1,-1]){let n=l.vertexCount;qa(l,[0,0,0],[1,0,0],.016,.0028,Q.steel.c,Q.steel.mr,10,4),No(l,[0,-.03,0],[0,0,0],.003,.032,c,Sc,[0,0,1]),x.push({zj:e,side:t,v0:n,v1:l.vertexCount,local:null})}let C={...l.arrays(),Z:r,L:n,ringV:S,det:x,flap:_,zip:y,base:f,nS:i,triangles:l.triangleCount,ranges:{outer:[0,h],inner:[h,g],core:[0,b],detail:[b,l.i.length-b]}};for(let e of x)e.local={p:C.position.slice(e.v0*3,e.v1*3),n:C.normal.slice(e.v0*3,e.v1*3)};return Ec(C,e),C}var Tc=Array.from({length:64},()=>[0,0]);function Ec(e,t){let{Z:n,nS:r,position:i,normal:a}=e,o=n.length,s=r+1,c=tc.z0,l=e.L+tc.z1,u=1-t,d=cc(tc.sag,tc.osag,t),f=(e,t,n)=>{i[3*e]=t[0],i[3*e+1]=t[1],i[3*e+2]=t[2],a[3*e]=n[0],a[3*e+1]=n[1],a[3*e+2]=n[2]},p=[[],[]];for(let i=0;i<2;i++){let a=i===0?1:-1,m=[];for(let e=0;e<o;e++)mc((n[e]-c)/(l-c),t,gc(n[e],d),Tc),m.push(Tc.slice(0,s).map(e=>[e[0],e[1]]));let h=[];for(let e=0;e<o;e++){let t=[];for(let i=0;i<=r;i++){let o=m[e][Math.max(0,i-1)],s=m[e][Math.min(r,i+1)],c=s[1]-o[1],l=-(s[0]-o[0]),d=Math.hypot(c,l)||1;c/=d,l/=d;let f=pc(n[e],i/r,a,u);t.push([a*(m[e][i][0]+c*f),m[e][i][1]+l*f,n[e]])}h.push(t)}for(let t=0;t<o;t++)for(let n=0;n<=r;n++){let c=h[Math.min(o-1,t+1)][n],l=h[Math.max(0,t-1)][n],u=h[t][Math.min(r,n+1)],d=h[t][Math.max(0,n-1)],p=c[0]-l[0],m=c[1]-l[1],g=c[2]-l[2],_=u[0]-d[0],v=u[1]-d[1],y=u[2]-d[2],b=m*y-g*v,x=g*_-p*y,S=p*v-m*_,C=-a*(Math.hypot(b,x,S)||1);b/=C,x/=C,S/=C;let w=h[t][n];f(e.base.outer[i]+t*s+n,w,[b,x,S]),f(e.base.inner[i]+t*s+n,[w[0]-b*.003,w[1]-x*.003,w[2]-S*.003],[-b,-x,-S])}for(let e=0;e<o;e++)p[i].push(h[e][r])}for(let r=0;r<o;r++){let i=p[1][r],a=p[0][r],o=[i[0]-.004,i[1]+.004,n[r]],s=[a[0]-.003,a[1]+.004,n[r]],c=[i[0]-.012,i[1]-.034,n[r]],l=[cc(s[0],c[0],t),cc(s[1],c[1],t),n[r]],u=-(l[1]-o[1]),d=l[0]-o[0],m=Math.hypot(u,d)||1;u/=m,d/=m,d<0&&(u=-u,d=-d);let h=e.flap+r*4;f(h,o,[u,d,0]),f(h+1,l,[u,d,0]),f(h+2,[o[0]-u*.002,o[1]-d*.002,n[r]],[-u,-d,0]),f(h+3,[l[0]-u*.002,l[1]-d*.002,n[r]],[-u,-d,0]);let g=e.zip+r*2;f(g,[a[0]-.014,a[1]+.006,n[r]],[.1,.99,0]),f(g+1,[a[0]+.016,a[1]+.003,n[r]],[.3,.95,0])}for(let t of e.det){let e=t.side>0?0:1,r=Dc(n,t.zj),i=p[e][r],a=[i[0]+t.side*.004,i[1]+.014,t.zj];for(let e=t.v0,n=0;e<t.v1;e++,n++){let r=t.local.p,i=t.local.n;f(e,[a[0]+r[3*n],a[1]+r[3*n+1],a[2]+r[3*n+2]],[i[3*n],i[3*n+1],i[3*n+2]])}}return e.open=t,e}var Dc=(e,t)=>{let n=0;for(let r=1;r<e.length;r++)Math.abs(e[r]-t)<Math.abs(e[n]-t)&&(n=r);return n};function Oc(e,t,n=1,r=3.43){let i=tc.z0,a=r+tc.z1;mc(ic((e-i)/(a-i),0,1),n,gc(e,cc(tc.sag,tc.osag,n)),Tc);let o=Tc[tc.nS];return[t*(o[0]+.004),o[1]+.014,e]}var kc={c:[.4,.41,.43],mr:[1,.48]},Ac=Q.dark,jc=Q.steel;function Mc(e,t,n={}){let r=t.S.boom,i=r.width/2,a=r.depth/2,o=r.length,s=t.points.bails.mainsheet,c=t.points.bails.vang;for(let t of[1,-1])Mo(e,[t*(i+.004),.01,.05],[t*(i+.03),.045,.05],.0045,.0045,jc.c,jc.mr,8),Mo(e,[t*(i+.03),.045,.05],[t*(i+.03),.075,.035],.0042,.0042,jc.c,jc.mr,8),Wa(e,[t*(i+.03),.075,.035],[t*(i+.026),.085,.022],[[0,.0042],[1,.0025]],jc.c,jc.mr,8),Ga(e,[t*.026,0,-.085],[1,0,0],.0075,.004,jc.c,jc.mr,10);Ga(e,[0,.064,-.085],[0,1,0],.012,.006,jc.c,jc.mr,12),qa(e,[0,-.066,-.085],[1,0,0],.007,.0015,jc.c,jc.mr,10,4);for(let t of[1,-1])No(e,[t*(i+.0012),rc[1]-.004,tc.z0-.02],[t*(i+.0012),rc[1]-.004,o+tc.z1+.02],.003,.007,Ac.c,Ac.mr,[1,0,0]);for(let t of[-.021,0,.021])No(e,[t,-a-.003,.07],[t,-a-.003,.13],.004,.012,kc.c,kc.mr,[1,0,0]);for(let t of[.55,2.3,2.95])No(e,[0,-a-.002,t-.025],[0,-a-.002,t+.025],.03,.004,jc.c,jc.mr,[0,1,0]),qa(e,[0,-a-.009,t],[1,0,0],.007,.0018,jc.c,jc.mr,10,4);let l=s+.32;Mo(e,[0,-a-.006,l-.04],[0,-a-.006,l+.04],.02,.01,jc.c,jc.mr,8),Mo(e,[0,-a-.012,l],[0,-a-.042,l],.007,.007,jc.c,jc.mr,8);for(let t of[-1,0,1])No(e,[t*.019,-a-.11,l],[t*.019,-a-.05,l],.004,.068,Ac.c,Ac.mr,[0,0,1]);for(let t of[-.5,.5])Ga(e,[t*.019,-a-.08,l],[1,0,0],.028,.012,[.55,.56,.58],[1,.35],16);Ga(e,[0,-a-.08,l],[1,0,0],.006,.05,jc.c,jc.mr,8),qa(e,[0,-a-.122,l],[1,0,0],.01,.003,jc.c,jc.mr,10,4),Ga(e,[0,-a-.09,s],[1,0,0],.006,.05,jc.c,jc.mr,8);for(let t of[1,-1])No(e,[t*.016,-a-.005,c-.03],[t*.016,-a-.045,c+.005],.004,.05,kc.c,kc.mr,[1,0,0]);Ga(e,[.03,-a-.03,c-.012],[1,0,0],.008,.005,jc.c,jc.mr,10);for(let[t,n]of[[o-.115,.028],[o-.07,-.002],[o-.115,-.032]])for(let r of[1,-1])Ga(e,[r*(i+.0015),n,t],[1,0,0],.019,.003,[.12,.12,.13],[0,.5],14);return qa(e,[0,a+.05,o-.03],[0,0,1],.012,.0028,jc.c,jc.mr,10,4),Mo(e,[0,-a-.004,o-.1],[0,-a-.004,o-.04],.012,.007,jc.c,jc.mr,8),qa(e,[0,-a-.018,o-.07],[1,0,0],.01,.0025,jc.c,jc.mr,10,4),e}var Nc=Object.freeze({bottom:[.0137,.0232,.0409],boot:[.8,.77,.7],topsides:[.8,.785,.745],tide:[.74,.715,.655],stripe:[.024,.034,.109],deck:[.8,.79,.755],nonskid:[.672,.655,.61],window:[.0103,.0152,.0185],keel:[.0137,.0232,.0409]}),Pc={gelcoat:[0,.35],antifouling:[0,.7],deck:[0,.6],nonskid:[0,.85]};function Fc(e=l,{n:t=18,foils:n=!0}={}){let r=la(e),i=r.P,a=r.stations(),o=r.columns(),s=new Do,c=a.map(e=>r.section(e,t).map(([t,n])=>[t,r.raked(e,n),n])),u=a.length,d=c.map(e=>e.map(()=>[0,0,0])),f=(e,t,n)=>{let r=d[e][t];r[0]+=n[0],r[1]+=n[1],r[2]+=n[2]};for(let e=0;e+1<u;e++)for(let n=0;n+1<t;n++){let t=c[e][n],r=c[e][n+1],i=c[e+1][n+1],a=c[e+1][n],o=zc(t,r,i,a);f(e,n,o),f(e,n+1,o),f(e+1,n+1,o),f(e+1,n,o)}for(let e of d)for(let t of e){let e=-(Math.hypot(t[0],t[1],t[2])||1);t[0]/=e,t[1]/=e,t[2]/=e}for(let e=0;e<u;e++)d[e][0][0]=0;let p=(e,t,n)=>{let r=.5*(e+t),a=n-r;if(r<5e-4)return[`bottom`,Pc.antifouling];if(r<i.bands.boot)return[`boot`,Pc.gelcoat];if(r<i.bands.tide)return[`tide`,Pc.gelcoat];for(let[e,t]of i.bands.stripes)if(a>e-1e-4&&a<t+1e-4)return[`stripe`,Pc.gelcoat];return[`topsides`,Pc.gelcoat]};for(let e=0;e+1<u;e++)for(let n=0;n+1<t;n++){let t=Math.min(r.sheer(a[e]),r.sheer(a[e+1])),[i,o]=p(Math.min(c[e][n][2],c[e+1][n][2]),Math.max(c[e][n+1][2],c[e+1][n+1][2]),t),l=Nc[i];for(let t of[1,-1]){let r=(e,n)=>{let r=c[e][n],i=d[e][n];return s.vert(ua([t*r[0],r[1],r[2]]),ua([t*i[0],i[1],i[2]]),l,o)},i=r(e,n),a=r(e,n+1),u=r(e+1,n+1),f=r(e+1,n);t===1?(s.tri(i,u,a),s.tri(i,f,u)):(s.tri(i,a,u),s.tri(i,u,f))}}let m=s.triangleCount,[h,g]=i.trunkS,[_,v]=i.cockpit,y=a.map(e=>o.map(t=>[t*r.halfBeamSheer(e),r.raked(e,r.deck(e,t)),r.deck(e,t)])),b=y.map(e=>e.map(()=>[0,0,0])),x=(e,t,n)=>{let r=b[e][t];r[0]+=n[0],r[1]+=n[1],r[2]+=n[2]};for(let e=0;e+1<u;e++)for(let t=0;t+1<o.length;t++){let n=zc(y[e][t],y[e][t+1],y[e+1][t+1],y[e+1][t]);x(e,t,n),x(e,t+1,n),x(e+1,t+1,n),x(e+1,t,n)}for(let e of b)for(let t of e){let e=Math.hypot(t[0],t[1],t[2])||1;t[0]/=e,t[1]/=e,t[2]/=e}for(let e=0;e<u;e++)b[e][0][0]=0;let S=(e,t)=>{let n=e<v&&t<(e<i.cockpitT?i.wellAft:i.wellFwd)-.01,r=e>=v&&t>g+.03&&t<.93,a=e>i.trunk[1]&&t<.93;return n||r||a?[Nc.nonskid,Pc.nonskid]:[Nc.deck,Pc.deck]};for(let e=0;e+1<u;e++)for(let t=0;t+1<o.length;t++){let[n,r]=S(.5*(a[e]+a[e+1]),.5*(o[t]+o[t+1]));for(let i of[1,-1]){let a=(e,t)=>{let a=y[e][t],o=b[e][t];return s.vert(ua([i*a[0],a[1],a[2]]),ua([i*o[0],o[1],o[2]]),n,r)},o=a(e,t),c=a(e,t+1),l=a(e+1,t+1),u=a(e+1,t);i===1?(s.tri(o,c,l),s.tri(o,l,u)):(s.tri(o,l,c),s.tri(o,u,l))}}{let e=c[0],n=y[0],r=[];for(let n=0;n<t;n++)r.push([e[n][0],e[n][1],e[n][2]]);for(let e=o.length-2;e>=0;e--)r.push([n[e][0],n[e][1],n[e][2]]);for(let e=1;e<o.length;e++)r.push([-n[e][0],n[e][1],n[e][2]]);for(let n=t-1;n>=1;n--)r.push([-e[n][0],e[n][1],e[n][2]]);let a=[0,0,0];for(let e of r)a[0]+=e[0]/r.length,a[1]+=e[1]/r.length,a[2]+=e[2]/r.length;let l=ua([0,-1,.3]),u=Math.hypot(...l);l[0]/=u,l[1]/=u,l[2]/=u;let d=s.vert(ua(a),l,Nc.topsides,Pc.gelcoat),f=r.map(e=>s.vert(ua(e),l,e[2]<5e-4?Nc.bottom:e[2]<i.bands.boot?Nc.boot:Nc.topsides,Pc.gelcoat));for(let e=0;e<f.length;e++)s.tri(d,f[(e+1)%f.length],f[e])}let C=s.triangleCount-m;return n&&(Ic(s,e),Lc(s,e)),{...s.arrays(),triangles:s.triangleCount,parts:{hull:m,deck:C,foils:s.triangleCount-m-C}}}var Ic=(e,t)=>Bc(e,{x:0,zc:-.24,y0:-.42,y1:-t.HULL.draft,chord0:1.45,chord1:1.05,thick:.13,rake:.35},Nc.keel,Pc.antifouling),Lc=(e,t)=>Bc(e,{x:0,zc:t.HULL.rudderZ,y0:-.08,y1:-1.3,chord0:.46,chord1:.36,thick:.07,rake:.08},Nc.keel,Pc.antifouling);function Rc(e=l){let t=new Do;Ic(t,e);let n=new Do;return Lc(n,e),{keel:{...t.arrays(),triangles:t.triangleCount},rudder:{...n.arrays(),triangles:n.triangleCount}}}var zc=(e,t,n,r)=>{let i=n[0]-e[0],a=n[1]-e[1],o=n[2]-e[2],s=r[0]-t[0],c=r[1]-t[1],l=r[2]-t[2];return[a*l-o*c,o*s-i*l,i*c-a*s]};function Bc(e,{x:t,zc:n,y0:r,y1:i,chord0:a,chord1:o,thick:s,rake:c},l,u,d=14){let f=[];for(let e=0;e<d;e++){let t=e/d*2*Math.PI,n=.5-.5*Math.cos(t),r=Math.sin(t);f.push([n,r*.5*(.2969*Math.sqrt(n)-.126*n-.3516*n*n+.2843*n**3-.1015*n**4)/.1])}let p=[[r,a,0],[.5*(r+i),.5*(a+o),c*.5],[i,o,c]],m=[];for(let[r,i,a]of p){let o=e.vertexCount;for(let[o,c]of f){let d=t+c*s,f=n+a+(o-.5)*i,p=c>=0?1:-1;e.vert([d,r,f],[p*.9,0,(o-.5)*.4],l,u)}m.push(o)}for(let t=0;t+1<p.length;t++)for(let n=0;n<d;n++){let r=m[t]+n,i=m[t]+(n+1)%d,a=m[t+1]+(n+1)%d,o=m[t+1]+n;e.tri(r,i,a),e.tri(r,a,o)}let h=e.vert([t,i,n+c],[0,-1,0],l,u),g=m[p.length-1];for(let t=0;t<d;t++)e.tri(h,g+(t+1)%d,g+t)}function Vc(e=l){let t=Eo(fo(e)),n=Fo(t),r=Fo(Eo({...t.S,stackPack:!1})).boom,i=r.i.length;return Mc(r,t),{rig:t,mast:{...n.mast.arrays(),triangles:n.mast.triangleCount},boom:{...r.arrays(),triangles:r.triangleCount,coreCount:i},wires:n.wires,furler:n.furler}}var Hc=Object.freeze({c:Object.freeze([.028,.03,.034]),mr:Object.freeze([0,.3])});function Uc(e,t=Q.alu.c,n=Hc){for(let r of[e.mast,e.boom]){let e=r.color,i=r.mr;for(let r=0,a=0;r<e.length;r+=3,a+=2)Math.abs(e[r]-t[0])>1e-4||Math.abs(e[r+1]-t[1])>1e-4||Math.abs(e[r+2]-t[2])>1e-4||(e[r]=n.c[0],e[r+1]=n.c[1],e[r+2]=n.c[2],i[a]=n.mr[0],i[a+1]=n.mr[1])}return e}function Wc(e,t){let n=(e+1)*(t+1),r=new Float32Array(n*2);for(let n=0,i=0;n<=t;n++)for(let a=0;a<=e;a++,i++)r[2*i]=a/e,r[2*i+1]=n/t;let i=new Uint16Array(e*t*6);for(let n=0,r=0;n<t;n++)for(let t=0;t<e;t++){let a=n*(e+1)+t,o=a+1,s=a+e+1,c=s+1;i[r++]=a,i[r++]=o,i[r++]=c,i[r++]=a,i[r++]=c,i[r++]=s}return{nu:e,nv:t,n,uv:r,index:i,position:new Float32Array(n*3),normal:new Float32Array(n*3),metric:new Float32Array(n*2),flatN:new Float32Array(n*3),tanU:new Float32Array(n*3),triangles:e*t*2}}var Gc=[0,0,0],Kc=[0,0,0];function qc(e,t,n){let{nu:r,nv:i,position:a,metric:o,normal:s,flatN:c,tanU:l}=e,u=r+1,d=t(0,0,n,null,Gc),f=t(0,1,n,null,Kc),p=Math.hypot(f[0]-d[0],f[1]-d[1],f[2]-d[2]);for(let e=0,s=0;e<=i;e++){let c=e/i,l=0,u=0,d=0,f=0;for(let e=0;e<=r;e++,s++){let i=t(e/r,c,n,null,Gc);e>0&&(l+=Math.hypot(i[0]-u,i[1]-d,i[2]-f)),u=i[0],d=i[1],f=i[2],a[3*s]=i[0],a[3*s+1]=i[1],a[3*s+2]=i[2],o[2*s]=l,o[2*s+1]=c*p}}for(let e=0;e<=i;e++){let t=e*u*3,n=3*(e*u+r),o=3*(Math.min(e+1,i)*u),s=3*(Math.max(e-1,0)*u),l=a[n]-a[t],d=a[n+1]-a[t+1],f=a[n+2]-a[t+2],p=a[o]-a[s],m=a[o+1]-a[s+1],h=a[o+2]-a[s+2],g=d*h-f*m,_=f*p-l*h,v=l*m-d*p,y=Math.sqrt(g*g+_*_+v*v)||1;for(let t=0;t<=r;t++){let n=3*(e*u+t);c[n]=g/y,c[n+1]=_/y,c[n+2]=v/y}}for(let e=0;e<=i;e++)for(let t=0;t<=r;t++){let n=e*u+t,o=3*(e*u+Math.min(t+1,r)),c=3*(e*u+Math.max(t-1,0)),d=3*(Math.min(e+1,i)*u+t),f=3*(Math.max(e-1,0)*u+t),p=a[o]-a[c],m=a[o+1]-a[c+1],h=a[o+2]-a[c+2],g=a[d]-a[f],_=a[d+1]-a[f+1],v=a[d+2]-a[f+2],y=m*v-h*_,b=h*g-p*v,x=p*_-m*g,S=Math.sqrt(y*y+b*b+x*x)||1;s[3*n]=y/S,s[3*n+1]=b/S,s[3*n+2]=x/S;let C=Math.sqrt(p*p+m*m+h*h)||1;l&&(l[3*n]=p/C,l[3*n+1]=m/C,l[3*n+2]=h/C)}return p}var Jc=Object.freeze({main:[40,64],jib:[32,56]}),Yc=24,Xc=l.HULL,Zc=Io,Qc=0,$c=Xc.sideDeckY-Xc.mastStepY,el={traveller:e=>Us([e,Xc.mastStepY+.04+.1,Ks.traveller[2]]),jibCar:(e,t=0)=>[e*1.22,$c+.04,.55+.3*t],winch:e=>Us(Ks.winch(e)),halyardWinch:e=>Us(Ks.halyardWinch(e)),clutch:(e,t)=>Us(Ks.clutches(e)[t]),organiser:(e,t)=>Us(Ks.organiser(e)[t]),mastBlock:(e,t)=>Us(Ks.mastBlocks(e)[t])},tl=Eo(fo(l));function nl(e,t,n,r=Yc,i=$c+.02){let a=Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2])*Math.sqrt(3*Math.max(n,0)/8),o=[];for(let n=0;n<r;n++){let s=n/(r-1),c=e[1]+(t[1]-e[1])*s-4*a*s*(1-s);o.push([e[0]+(t[0]-e[0])*s,Math.max(c,i),e[2]+(t[2]-e[2])*s])}return o}var rl=(e,t,n)=>e.slice(1).flatMap((r,i)=>nl(e[i],r,t[i]??0,Math.max(4,Math.round(Yc/(e.length-1))),n).slice(+!!i)),il=(e,t=0)=>Math.max(-.58,Math.min(.58,Os(e,el.traveller(0)[2]-.12)[0]*.6-(Math.sign(e)||1)*.35*t)),al={sheet:Po(15262938),jibSheet:Po(2834283),mainHal:Po(11570764),jibHal:Po(2834283),jack:Po(3817285),reef2:Po(7043724),lazy:Po(14080218)};function ol(e,t,n={name:`jibsheet-tail`,points:[],diameterM:.01,color:null}){let r=Ks.winch(e),i=Us([r[0]-e*.05,r[1]+.1,r[2]]),a=Us(t),o=Us([t[0]+(t[0]>0?.08:-.08),.51,t[2]+.12]),s=nl(i,a,.012,14,-2),c=nl(a,o,.08,6,-2);n.points.length=0;for(let e of s)n.points.push(e);for(let e=1;e<c.length;e++)n.points.push(c[e]);return n.color=al.jibSheet,n}function sl(e,t=0){let n=Es(e),r=[],i=Os(n.main.boomRad,tl.points.bails.mainsheet);i[1]-=.16;let a=el.traveller(il(n.main.boomRad,n.main.trav??0)),o=15e-5+(.008+.012*Math.min(1,Math.abs(n.main.boomRad)/1.1))*(1-(n.main.fillLow??n.main.fill))**2,s=(1-(n.jib.fillLow??n.jib.fill))**2;for(let e=0;e<4;e++){let t=(e-1.5)*.018;r.push({name:`mainsheet-${e}`,points:nl([i[0]+t,i[1],i[2]],[a[0]+t,a[1],a[2]],o,10,Qc),diameterM:.01,color:al.sheet})}let c=ks(n.jib,t),l=Math.sign(n.jib.sheetRad)||-1;r.push({name:`jibsheet-working`,points:rl([c,el.jibCar(l,n.jib.lead??0),el.winch(l)],[2e-4+.015*s,3e-4+.01*s]),diameterM:.01,color:al.jibSheet});let u=rl([c,[0,.04,-.3],[-l*.45,.03,.4],el.jibCar(-l),el.winch(-l)],[.04,.02,.03,.02],Qc).map((e,t,n)=>t===0||t===n.length-1?e:[e[0],Math.max(e[1],Math.abs(e[0])>.9?$c+.02:.02),e[2]]);r.push({name:`jibsheet-lazy`,points:u,diameterM:.01,color:al.jibSheet});let d=us(0,1,n.main),f=(e,t,n,i,a)=>{let o=[n*.03,.32,Lo+.01],s=el.halyardWinch(n),c=[s[0]-n*.07,s[1]+.02,s[2]-.02];r.push({name:e,points:[...nl(t,o,5e-4,Yc,-.25),...rl([o,el.mastBlock(n,i),el.organiser(n,i),el.clutch(n,i),c],[.005,.004,.003,.004],-.25).slice(1)],diameterM:.009,color:a})};f(`main-halyard`,[.03,d[1]+.15,Lo+.01],1,0,al.mainHal),f(`jib-halyard`,[-.03,Zc.head[1]+.1,Lo+.01],-1,0,al.jibHal);let p=Ms(e);if(p&&p.deploy>.05){let e=Ls(p),t=Math.sign(p.side)||1,n=[t*1.42,$c+.12,3.95];r.push({name:`gennaker-sheet`,points:rl([e,n,el.winch(t)],[.004+.03*(1-p.fill),.01]),diameterM:.01,color:al.sheet}),r.push({name:`gennaker-tack`,points:nl(js.tack,[0,js.tack[1]-.2,js.tack[2]+.35],.002,6,-1),diameterM:.01,color:al.jack})}r.push({name:`topping-lift`,points:nl([0,Zc.mastTop-.05,Lo+.05],Os(n.main.boomRad,Zc.boom-.05),.004,Yc,Qc),diameterM:.006,color:al.jack});let m=uc(e.furl??0),h=e=>ps(e).map((e,t)=>t<1?e:fs(e.slice(),n.main,.03));for(let e of[1,-1]){let t=[e*.06,Zc.spreaders[0].y-.15,.04],i=[e*.06,Zc.spreaders[0].y-.65,.05],a=[.95,1.95,2.8].map(t=>{let r=Oc(t,e,m);return dl(n.main.boomRad,t,r[0],r[1])});r.push({name:`lazyjack-${e>0?`S`:`P`}-a`,points:h(rl([t,a[1],a[2]],[.002,.004],Qc)),diameterM:.008,color:al.lazy}),r.push({name:`lazyjack-${e>0?`S`:`P`}-c`,points:h(rl([i,a[0]],[.004],Qc)),diameterM:.008,color:al.lazy})}let g=(n.main.reef??0)>=1?Zc.reefs[Math.min(Zc.reefs.length-1,Math.floor(n.main.reef))]:Zc.reefs[1]*Math.max(0,n.main.reef??0);return[[1,-.032,al.jibHal],[2,.028,al.reef2]].forEach(([e,t,i],a)=>{let o=Math.max(0,(Zc.reefs[e]-g)/(1-g)),s=dl(n.main.boomRad,Zc.boom+.15-.115,(a?-1:1)*.05,t),c=us(1,o,n.main,null,[0,0,0]);r.push({name:`pennant-${e}`,points:nl(s,c,.006+.01*o,8,-1),diameterM:.008,color:i})}),r.push(...ll(n.main,m)),r}var cl=Object.freeze({from:.45,end:.9,base:.1,perReef:.05,tieEvery:.4,tie:.014,y:.27});function ll(e,t=1){let n=e.reef??0;if(n<=.02)return[];let r=cl,i=r.base+r.perReef*Math.min(2,n),a=e.boomRad??0,o=Zc.boom*r.end,s=e=>r.y+(Oc(e,1,0)[1]-.004-r.y)*(1-t)+i*.25;s((r.from+o)/2);let c=[-1,1].map(()=>[]),l=[];for(let e=r.from;e<=o+1e-6;e+=(o-r.from)/10)[-1,1].forEach((t,n)=>c[n].push(dl(a,e,t*i*.3,s(e))));let u=e=>{let t=s(e),n=t-i*.25-r.y;return[[-.02,t+i*.5],[-.12,r.y-.02+n],[-.2,.17],[-.07,-.05],[0,-.085],[.07,-.05],[.2,.17],[.12,r.y-.02+n],[.02,t+i*.5]]};for(let e=r.from+r.tieEvery/2,t=0;e<o;e+=r.tieEvery,t++){let n=u(e);l.push({name:`reef-tie-${t}`,points:[...n,n[0]].map(([t,n])=>dl(a,e,t,n)),diameterM:r.tie,color:al.sheet})}return[...c.map((e,t)=>({name:`reef-bundle-${t?`S`:`P`}`,points:e,diameterM:i*.8,color:ul})),...l]}var ul=Po(15328211),dl=(e,t,n,r)=>{let i=Os(e,t);return[i[0]+n*Math.cos(e),i[1]+r,i[2]-n*Math.sin(e)]};function fl(e){let t=e*2;return{lengths:[],topologyChanged:!0,max:e,position:new Float32Array(t*3),other:new Float32Array(t*3),side:new Float32Array(t),diam:new Float32Array(t),color:new Float32Array(t*3),index:new Uint32Array(e*6),points:0,indices:0}}function pl(e,t){let{position:n,other:r,side:i,diam:a,color:o,index:s}=e,c=0,l=0,u=0;e.topologyChanged=!1;for(let d of t){let t=d.points;if(c/2+t.length>e.max)break;e.lengths[u]!==t.length&&(e.topologyChanged=!0),e.lengths[u++]=t.length;for(let e=0;e<t.length;e++){let u=e===t.length-1,f=u?t[e-1]:t[e+1];for(let s of[1,-1])n[c*3]=t[e][0],n[c*3+1]=t[e][1],n[c*3+2]=t[e][2],r[c*3]=f[0],r[c*3+1]=f[1],r[c*3+2]=f[2],i[c]=u?-s:s,a[c]=d.diams?d.diams[e]:d.diameterM,o[c*3]=d.color[0],o[c*3+1]=d.color[1],o[c*3+2]=d.color[2],c++;if(e<t.length-1){let e=c-2,t=c-1,n=c,r=c+1;s[l++]=e,s[l++]=t,s[l++]=r,s[l++]=e,s[l++]=r,s[l++]=n}}}return e.lengths.length!==u&&(e.topologyChanged=!0),e.lengths.length=u,e.points=c/2,e.indices=l,l}function ml(e){let t={steel:Po(13159116),black:[.02,.02,.02]};return e.map(e=>({name:e.name,points:[e.a,e.b],diameterM:2*e.r,color:t[e.kind]??t.steel}))}var hl=Object.freeze({boxes:Object.freeze([Object.freeze([-6e3,-27e3,1e3,-21e3]),Object.freeze([11800,-7600,14400,-4300])]),share:Object.freeze([.45,1]),light:Object.freeze([.28,.62])}),gl=e=>{if(e.kind===`ball`)return 0;let t=hl.boxes.some(t=>e.x>t[0]&&e.x<t[2]&&e.z>t[1]&&e.z<t[3])?hl.share:hl.light;return+(t[0]+(t[1]-t[0])*e.phase).toFixed(3)},_l=Object.freeze([.5,.8]);function vl(e,{rental:t=!1}={}){let n=String(e?.id??``).split(``).reduce((e,t)=>e*31+t.charCodeAt(0)>>>0,7)%1e3/1e3;if(t)return+(_l[0]+(_l[1]-_l[0])*n).toFixed(3);let r=e?.route?.[0],i=Array.isArray(r)?r:r?.at??[0,0];return gl({x:i[0],z:i[1],phase:n,kind:e?.kind})}var yl=Object.freeze({gelcoat:`#ECEBE4`,gelcoatMax:Object.freeze([.74,.62]),ownWhite:.06,marks:Object.freeze({streak:.2,blot:.2,wax:.07,film:.55,filmInk:Object.freeze([.2,.19,.11]),mean:.076}),scumM:Object.freeze([.03,.05]),wetM:Object.freeze([.12,.2]),contactM:.05,contactPx:2.5,antifoul:Object.freeze([`#1C2340`,`#18191B`,`#6E1F1A`,`#24382A`]),canvas:Object.freeze([Object.freeze([`#1F2D4A`,.4]),Object.freeze([`#5A2228`,.15]),Object.freeze([`#3A3B3D`,.15]),Object.freeze([`#8C7A5E`,.15]),Object.freeze([`#7D8084`,.15])])}),bl=e=>{let t=parseInt(e.slice(1),16);return[t>>16&255,t>>8&255,t&255].map(e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4})},xl=e=>`vec3f(${bl(e).map(e=>e.toFixed(4)).join(`, `)})`,Sl=yl.marks,Cl=`
fn blH3(p: vec3f) -> f32 { var q = fract(p * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
fn blN3(p: vec3f) -> f32 { let i = floor(p); let u = fract(p); let s = u * u * (3.0 - 2.0 * u);
  return mix(mix(mix(blH3(i), blH3(i + vec3f(1.0, 0.0, 0.0)), s.x), mix(blH3(i + vec3f(0.0, 1.0, 0.0)), blH3(i + vec3f(1.0, 1.0, 0.0)), s.x), s.y),
             mix(mix(blH3(i + vec3f(0.0, 0.0, 1.0)), blH3(i + vec3f(1.0, 0.0, 1.0)), s.x), mix(blH3(i + vec3f(0.0, 1.0, 1.0)), blH3(i + vec3f(1.0, 1.0, 1.0)), s.x), s.y), s.z); }
struct BlS { alb: vec3f, rough: f32, spK: f32, metal: f32 }
// a boat's canvas colour by her own number (BOAT_LOOK.canvas, by the shares)
fn blCanvasOf(own: f32) -> vec3f {
  ${(()=>{let e=0;return yl.canvas.map(([t,n],r)=>(e+=n,r<yl.canvas.length-1?`if (own < ${e.toFixed(3)}) { return ${xl(t)}; }`:`return ${xl(t)};`)).join(` `)})()}
}
// gelcoat's clean colour by her wear, before any mark (alb0 the paint, band 1 on the stripe): chalked (duller, but no darker: chalk is
// a white powder, so an old hull still reflects about 0.6 and reads light grey in its own shade), a little yellowed, the stripe faded
// toward it; then never toy white (a new boat's no brighter than ${yl.gelcoatMax[0]} linear, an old one's ${yl.gelcoatMax[1]}); then each boat's own white,
// a warm cream, a cool grey or a sandy off-white a few per cent under the cap, so the fleet's whites differ boat to boat
fn blGelcoatTone(alb0: vec3f, wear: f32, own: f32, band: f32) -> vec3f {
  var alb = alb0;
  let lum = dot(alb, vec3f(0.2126, 0.7152, 0.0722));
  if (wear > 0.0) {
    alb = mix(alb, mix(vec3f(lum), vec3f(0.62, 0.6, 0.55), 0.45), wear * (0.22 + 0.3 * band));
    alb *= mix(vec3f(1.0), vec3f(0.98, 0.97, 0.94), wear * smoothstep(0.3, 0.6, lum));
  }
  let l = dot(alb, vec3f(0.2126, 0.7152, 0.0722)); let cap = mix(${yl.gelcoatMax[0].toFixed(3)}, ${yl.gelcoatMax[1].toFixed(3)}, wear);
  alb *= min(1.0, cap / max(l, 1e-4));
  if (wear > 0.0) {
    let hv = fract(wear * 131.7); let hue = mix(mix(vec3f(1.0, 0.97, 0.9), vec3f(0.93, 0.96, 1.0), step(0.33, hv)), vec3f(0.99, 0.955, 0.89), step(0.66, hv));
    let tint = hue / dot(hue, vec3f(0.2126, 0.7152, 0.0722)) * (${(1-yl.ownWhite).toFixed(3)} + ${yl.ownWhite.toFixed(3)} * fract(hv * 7.0 + own));
    alb *= mix(vec3f(1.0), tint, wear * smoothstep(0.3, 0.6, lum));
  }
  return alb;
}
// gelcoat: alb0 the paint (the hull's colour, its stripe band mixed in: band 1 on it), top0 the rub rail's height (m: where the runs of
// grime start); matte with a gentle sheen. Her clean colour (blGelcoatTone), then the marks of her years darken it under the cap:
// runs of grime down the topsides from the rub rail (narrow, each its own length), blots, the waxed patches, a brown-green film over the
// waterline (BOAT_LOOK.marks: each mark's share at wear 1)
fn blGelcoat(alb0: vec3f, wear: f32, own: f32, lp: vec3f, band: f32, top0: f32) -> BlS {
  var s: BlS; s.alb = blGelcoatTone(alb0, wear, own, band); s.rough = 0.38; s.spK = 0.75; s.metal = 0.0;
  if (wear > 0.0) {
    var alb = s.alb;
    let col = floor(lp.z * 5.0 + own * 40.0); let run = blH3(vec3f(col, own * 17.0, 3.0)); let off = (blH3(vec3f(col, own * 5.0, 9.0)) - 0.5) * 0.5;
    let top = top0 * (0.8 + 0.4 * run); let streak = step(0.7, run) * smoothstep(top - 0.9 * run, top, lp.y) * (1.0 - smoothstep(0.04, 0.16 + 0.2 * run, abs(fract(lp.z * 5.0 + own * 40.0) - 0.5 - off)));
    let blot = smoothstep(0.5, 0.85, blN3(lp * vec3f(1.3, 2.6, 1.3) + vec3f(own * 31.0)));
    // the gelcoat's sheen is still there, unevenly: chalked matte where the sun and the fenders have had it, a soft gloss in the
    // patches a hand has waxed or the dock never touches (orange peel breaks the highlight)
    let chalk = smoothstep(0.3, 0.75, blN3(lp * vec3f(0.9, 1.6, 0.9) + vec3f(own * 23.0)));
    let film = (1.0 - smoothstep(0.05, 0.16 + 0.08 * blN3(lp * vec3f(2.5, 0.5, 2.5) + vec3f(own * 5.0)), lp.y)) * wear;
    alb *= (1.0 - wear * (${Sl.streak.toFixed(3)} * streak + ${Sl.blot.toFixed(3)} * blot)) * (1.0 - ${Sl.wax.toFixed(3)} * wear * (1.0 - chalk));
    alb = mix(alb, vec3f(${Sl.filmInk.map(e=>e.toFixed(3)).join(`, `)}), ${Sl.film.toFixed(3)} * film);
    s.rough = mix(s.rough, mix(0.28, 0.5, chalk) + 0.05 * blN3(lp * 40.0), wear); s.spK = mix(s.spK, mix(0.8, 0.5, chalk), wear);
    s.alb = alb;
  }
  return s;
}
// the waterline, from the water up (aaY: a pixel in lp.y): under it the antifouling in her own paint (navy, black, red or green; matte,
// seen through the clear water), the wet band the ripples keep wet (wetM: 12-20 cm, ragged, so it stands over the drawn chop; dark
// and glossy), the scum line over it (3 cm on a new boat, 5 cm on an old one), and the contact tone: the shaded tuck where she meets the lake, at least contactPx pixels tall, so
// a hull at 60-200 m still sits in the water
fn blWaterline(s0: BlS, lp: vec3f, wear: f32, own: f32, aaY: f32) -> BlS {
  var s = s0;
  let k = fract(own * 3.7);
  let af = select(select(select(${xl(yl.antifoul[3])}, ${xl(yl.antifoul[2])}, k < 0.75), ${xl(yl.antifoul[1])}, k < 0.6), ${xl(yl.antifoul[0])}, k < 0.4);
  let under = 1.0 - smoothstep(-0.03 - aaY, -0.03 + aaY, lp.y);
  s.alb = mix(s.alb, af * (0.85 + 0.2 * blN3(lp * vec3f(3.0, 1.0, 3.0) + vec3f(own * 5.0))), under); s.rough = mix(s.rough, 0.7, under); s.spK = mix(s.spK, 0.3, under);
  let lap = ${yl.wetM[0].toFixed(3)} + ${(yl.wetM[1]-yl.wetM[0]).toFixed(3)} * blN3(vec3f(lp.z * 3.0, 0.0, own * 7.0));
  // a band, not a fade: wet to its ragged top (a little darker low down, where the lake never lets it dry), then dry gelcoat
  let wl = (1.0 - smoothstep(lap - 0.012 - aaY, lap + aaY, lp.y)) * mix(0.75, 1.0, 1.0 - clamp(lp.y / lap, 0.0, 1.0)) * (1.0 - under);
  let sw = 0.5 * mix(${yl.scumM[0].toFixed(3)}, ${yl.scumM[1].toFixed(3)}, wear);
  let scum = (1.0 - smoothstep(sw - aaY, sw + aaY, abs(lp.y - lap - 0.5 * sw))) * (0.6 + 0.4 * blN3(lp * vec3f(6.0, 1.0, 6.0) + vec3f(own * 3.0)));
  s.alb = mix(s.alb, vec3f(0.17, 0.14, 0.07), 0.75 * scum * (1.0 - under));
  s.alb = s.alb * (1.0 - 0.55 * wl); s.rough = mix(s.rough, 0.12, wl); s.spK = mix(s.spK, 1.0, wl);
  let ct = (1.0 - smoothstep(0.0, max(${yl.contactM.toFixed(3)}, ${yl.contactPx.toFixed(2)} * aaY), lp.y)) * (1.0 - under);
  s.alb *= 1.0 - 0.7 * ct; s.spK *= 1.0 - 0.6 * ct;
  return s;
}
// a pontoon's tube: brushed aluminium (a fine grain along it), dulled and oxidised by wear, an olive stain and the scum at the water
fn blTube(lp: vec3f, wear: f32, own: f32, aaY: f32) -> BlS {
  var s: BlS;
  s.alb = vec3f(0.52, 0.53, 0.54) * (0.9 + 0.1 * blN3(lp * vec3f(2.0, 60.0, 0.4))) * (1.0 - 0.15 * wear * blN3(lp * vec3f(1.0, 3.0, 0.6) + vec3f(own * 7.0)));
  s.rough = 0.34 + 0.18 * wear; s.metal = 0.85; s.spK = 0.75;
  let stain = (1.0 - smoothstep(0.02, 0.16 + 0.06 * blN3(vec3f(lp.z * 2.0, 0.0, own * 9.0)), lp.y)) * (0.4 + 0.5 * wear);
  s.alb = mix(s.alb, vec3f(0.16, 0.16, 0.09), stain); s.metal = mix(s.metal, 0.2, stain); s.rough = mix(s.rough, 0.6, stain);
  let ct = 1.0 - smoothstep(0.0, max(${yl.contactM.toFixed(3)}, ${yl.contactPx.toFixed(2)} * aaY), lp.y);
  s.alb *= 1.0 - 0.6 * ct;
  return s;
}
// the gelcoat's surface: a moulded hull's long waves in the reflections (the laminate printing through, 0.6 m) and the orange peel's
// fine pebble (2 cm) that breaks the sky and the sun in it; faded out where a pixel covers more than the pebble. Returns the bent
// normal (xyz) and the rough floor (w)
fn blPeel(n: vec3f, world: vec3f, lp: vec3f, own: f32, rough: f32) -> vec4f {
  let fp = max(fwidth(lp.y), max(fwidth(lp.x), fwidth(lp.z)));
  let hb = 0.0022 * blN3(lp * vec3f(1.2, 2.4, 1.6) + vec3f(own * 13.0)) + 0.00035 * blN3(lp * 48.0) * (1.0 - smoothstep(0.006, 0.02, fp));
  return vec4f(bumpN(n, world, hb), max(rough, 0.18 + 0.12 * smoothstep(0.006, 0.03, fp)));
}
// acrylic canvas in its colour: matte, a weave faded to its mean, the folds a little darker; on a worn boat bleached on top, stained in
// its hollows; covered: a cover sewn in panels (a seam down the ridge, one across every 1.3 m, each a doubled lap with its stitch
// shadow), the hem's webbing tabs and snaps every 0.32 m; bimini: the top sewn in panels across her every 0.62 m, the valance a shade
// darker (nv: the part's normal, normalised, unflipped)
fn blCanvas(colour: vec3f, wear: f32, own: f32, lp: vec3f, nv: vec3f, covered: bool, bimini: bool) -> BlS {
  var s: BlS; s.metal = 0.0;
  let wv = abs(fract(vec2f(lp.x, lp.z) * 60.0) - 0.5); let fw = max(fwidth(lp.x * 60.0), 1e-3);
  var alb = colour * (0.9 + 0.12 * blN3(lp * 6.0)) * (1.0 - 0.06 * (1.0 - smoothstep(0.3, 0.6, fw)) * step(min(wv.x, wv.y), 0.12)); s.rough = 0.9; s.spK = 0.15;
  if (wear > 0.0) {
    let lum = dot(alb, vec3f(0.2126, 0.7152, 0.0722)); let up = smoothstep(0.35, 0.8, nv.y);
    alb = mix(alb, vec3f(lum * 1.25 + 0.03) * vec3f(1.0, 0.98, 0.92), wear * (0.3 + 0.3 * up)) * (1.0 - 0.25 * wear * smoothstep(0.55, 0.85, blN3(lp * vec3f(1.5, 3.0, 1.5) + vec3f(own * 3.0))));
    if (covered) {
      let fz = max(fwidth(lp.z), 1e-4); let fx = max(fwidth(lp.x), 1e-4);
      let seamZ = 1.0 - smoothstep(0.012, 0.02 + fz, abs(fract(lp.z / 1.3 + own) - 0.5) * 1.3);
      let seamX = (1.0 - smoothstep(0.012, 0.02 + fx, abs(lp.x))) * up;
      alb *= 1.0 - 0.35 * max(seamZ, seamX) * (1.0 - smoothstep(0.02, 0.08, max(fz, fx)));
      let hem = 1.0 - up; let snap = (1.0 - smoothstep(0.012, 0.02 + fz, abs(fract(lp.z / 0.32) - 0.5) * 0.32)) * hem * (1.0 - smoothstep(0.01, 0.04, fz));
      alb = mix(alb * (1.0 - 0.18 * hem), vec3f(0.5, 0.5, 0.48), snap * 0.8);
    }
  }
  if (bimini) {
    let fz = max(fwidth(lp.z), 1e-4); let up = smoothstep(0.4, 0.8, abs(nv.y)); let fade = 1.0 - smoothstep(0.02, 0.07, fz);
    let lap = abs(fract(lp.z / 0.62 + 0.5 + own) - 0.5) * 0.62;
    let seam = (1.0 - smoothstep(0.01, 0.02 + fz, lap)) * fade; let stitch = (1.0 - smoothstep(0.0, 0.005 + fz, abs(lap - 0.026))) * fade;
    alb *= (1.0 - 0.32 * seam * up) * (1.0 - 0.2 * stitch * up);
    alb *= 1.0 - 0.14 * (1.0 - up);
  }
  s.alb = alb;
  return s;
}
// polished 316 stainless: the sky in it, a darker metal than a mirror (never silver); on a worn boat a film of water spots and the odd tea-stain of rust at a weld
fn blStainless(lp: vec3f, wear: f32, own: f32) -> BlS {
  var s: BlS; s.alb = vec3f(0.64, 0.65, 0.66); s.rough = 0.14; s.metal = 0.95; s.spK = 1.0;
  if (wear > 0.0) {
    let spot = smoothstep(0.55, 0.85, blN3(lp * 40.0 + vec3f(own * 9.0)));
    s.rough = 0.14 + 0.16 * spot + 0.06 * wear; s.alb = mix(s.alb, vec3f(0.55, 0.42, 0.3), 0.25 * wear * smoothstep(0.7, 0.95, blN3(lp * 11.0 + vec3f(own * 4.0))));
  }
  return s;
}
`,wl=Object.freeze({idle:.03,wind:.05,windM:Object.freeze([1,8]),bias:.35,waves:Object.freeze([Object.freeze([4.6,3.3,5.59,.5]),Object.freeze([-3.1,8.4,7.03,.32]),Object.freeze([11.5,-8,8.79,.18])]),beat:Object.freeze([.37,.4,-.3]),wet:Object.freeze([.05,.6]),rag:.6}),Tl=e=>e.toFixed(3),El=`
// the lap's half height (m) by the true wind (render/boat/meniscus.js lapAmp)
fn heroLapAmp(w: f32) -> f32 { return ${Tl(wl.idle)} + ${Tl(wl.wind)} * smoothstep(${Tl(wl.windM[0])}, ${Tl(wl.windM[1])}, max(w, 0.0)); }
// the live line over the drawn water (m) at world xz, time t (render/boat/meniscus.js lapAt)
fn heroLap(xz: vec2f, t: f32, amp: f32) -> f32 {
  var s = 0.0;
${wl.waves.map(([e,t,n,r])=>`  s += ${Tl(r)} * sin(dot(xz, vec2f(${Tl(e)}, ${Tl(t)})) - ${Tl(n)} * t);`).join(`
`)}
  return amp * (${Tl(wl.bias)} + s * (0.75 + 0.25 * sin(${Tl(wl.beat[0])} * t + dot(xz, vec2f(${Tl(wl.beat[1])}, ${Tl(wl.beat[2])})))));
}`,Dl=1<<20,Ol=Object.freeze([1024,512]),kl=Object.freeze({nearM:15,detailM:24,band:1,hyst:.05}),Al=Object.freeze([-3.5,-1.23,1.05,3.33,-.74]),jl=Object.freeze([.0012,.0035]),Ml=Object.freeze([.03,.12]),Nl=Object.freeze({wetM:yl.wetM,wet:.5,contactM:yl.contactM,contactPx:yl.contactPx,contact:.72,under:.03,soft:Object.freeze([.35,.09]),strip:.8,filmShade:.6}),Pl=`
struct Mat { base: vec4f, mr: vec4f, kind: vec4f, ex: vec4f }   // base rgba; (metal, rough, coat, coatRough); (kind, texBase, texNormal, texMR); (vcol, scale, opacity, 0)
@group(3) @binding(0) var<storage, read> MATS: array<Mat>;
@group(3) @binding(1) var texC: texture_2d_array<f32>;
@group(3) @binding(2) var texD: texture_2d_array<f32>;
@group(3) @binding(3) var sRep: sampler;
struct GV { @builtin(position) pos: vec4f, @location(0) world: vec3f, @location(1) nl: vec3f, @location(2) uv: vec2f, @location(3) col: vec4f, @location(4) lp: vec3f, @location(5) yl: f32, @location(6) @interpolate(flat) mat: u32, @location(7) air: vec3f }
fn gv(p: vec3f, n: vec3f, uv: vec2f, c: vec4f, m: u32) -> GV {
  let w = M.m * vec4f(p, 1.0);
  var o: GV; o.pos = F.viewProj * w; o.world = w.xyz; o.nl = n; o.uv = uv; o.col = c; o.lp = p; o.mat = m;
  o.yl = (M.q.w + p.y) * M.q.z + (1.0 - M.q.z) * 1.0; o.air = w.xyz;
  return o;
}
@vertex fn vs(@location(0) p: vec3f, @location(1) n: vec3f, @location(2) uv: vec2f, @location(3) c: vec4f, @location(4) m: u32) -> GV { return gv(p, n, uv, c, m); }
// the opaque hull's: what is under the drawn water is placed where the refracted eye ray finds it (render/boat.js uwPlace); the
// cabin and the portal keep vs (the companionway's trick needs the hull's own frame)
@vertex fn vsW(@location(0) p: vec3f, @location(1) n: vec3f, @location(2) uv: vec2f, @location(3) c: vec4f, @location(4) m: u32) -> GV {
  var o = gv(p, n, uv, c, m);
  let ap = uwPlace(o.world, o.yl); o.air = ap.air; o.pos = F.viewProj * vec4f(ap.p, 1.0);
  return o;
}
// value-free gradient noise (a Perlin-style lattice on an integer hash: no sin() precision loss at 70 cycles a metre)
fn hashu(x: u32) -> u32 { let v = x * 747796405u + 2891336453u; let w = ((v >> ((v >> 28u) + 4u)) ^ v) * 277803737u; return (w >> 22u) ^ w; }
fn gradAt(c: vec3i) -> vec3f {
  let h = hashu((bitcast<u32>(c.x) * 73856093u) ^ (bitcast<u32>(c.y) * 19349663u) ^ (bitcast<u32>(c.z) * 83492791u));
  return normalize(vec3f(f32(h & 1023u), f32((h >> 10u) & 1023u), f32((h >> 20u) & 1023u)) / 511.5 - 1.0 + 1e-4);
}
fn noise3(p: vec3f) -> f32 {
  let i = vec3i(floor(p)); let f = fract(p); let u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  let n000 = dot(gradAt(i), f); let n100 = dot(gradAt(i + vec3i(1, 0, 0)), f - vec3f(1.0, 0.0, 0.0));
  let n010 = dot(gradAt(i + vec3i(0, 1, 0)), f - vec3f(0.0, 1.0, 0.0)); let n110 = dot(gradAt(i + vec3i(1, 1, 0)), f - vec3f(1.0, 1.0, 0.0));
  let n001 = dot(gradAt(i + vec3i(0, 0, 1)), f - vec3f(0.0, 0.0, 1.0)); let n101 = dot(gradAt(i + vec3i(1, 0, 1)), f - vec3f(1.0, 0.0, 1.0));
  let n011 = dot(gradAt(i + vec3i(0, 1, 1)), f - vec3f(0.0, 1.0, 1.0)); let n111 = dot(gradAt(i + vec3i(1, 1, 1)), f - vec3f(1.0, 1.0, 1.0));
  return 1.6 * mix(mix(mix(n000, n100, u.x), mix(n010, n110, u.x), u.y), mix(mix(n001, n101, u.x), mix(n011, n111, u.x), u.y), u.z);
}
fn n01(p: vec3f) -> f32 { return noise3(p) * 0.5 + 0.5; }
// the screen-door dissolve of the swap (render/boat.js): interleaved gradient noise per pixel
fn ign(px: vec2f) -> f32 { return fract(52.9829189 * fract(dot(px, vec2f(0.06711056, 0.00583715)))); }
struct Surf { alb: vec3f, rough: f32, metal: f32, coat: f32, coatRough: f32, n: vec3f, coatN: vec3f, f0s: f32, lake: f32, film: f32 }   // lake: this face mirrors the lake below the horizon (the gloss topsides); film: the water's colour's share (the live waterline, livery)
${El}
`,Fl=`
const GEL_IVORY = vec3f(0.97, 0.925, 0.84); const ALBEDO_MAX = 0.72;
fn gelcoat(lp: vec3f, nl: vec3f, vc: vec3f, scale: f32, s: ptr<function, Surf>) {
  let p = lp; let y = p.y;
  let wear = smoothstep(0.25, 0.9, n01(p * 0.9));
  let up = smoothstep(0.72, 0.95, nl.y); let side = (1.0 - smoothstep(0.1, 0.45, abs(nl.y)));
  let drift = noise3(p * vec3f(0.55, 0.9, 0.42) + 3.1); let drift2 = noise3(p * vec3f(1.7, 2.2, 1.3) + 9.7);
  let chalk = up * smoothstep(-0.2, 0.7, drift2);
  let nearWater = (1.0 - smoothstep(0.18, 0.80, y)) * side; let nearStern = smoothstep(3.2, 4.2, p.z) * side;
  var base = vc * scale * mix(vec3f(1.0), vec3f(0.985, 0.975, 0.95), wear);
  base = base * GEL_IVORY * (1.0 + drift * 0.06);
  base = base * mix(vec3f(1.0), vec3f(0.96, 0.89, 0.70), max(nearWater * 0.55, nearStern * 0.38) * (drift2 * 0.25 + 0.8));
  base = mix(base, base * vec3f(0.93, 0.92, 0.89) + 0.012, chalk * 0.8);
  let sc = smoothstep(0.160, 0.185, y) * (1.0 - smoothstep(0.222, 0.272, y)) * side;
  let scn = n01(vec3f(p.z * 2.4, y * 26.0, p.x * 1.1));
  base = mix(base, vec3f(0.36, 0.29, 0.18) * 0.8, sc * smoothstep(0.1, 0.5, scn) * 0.7);
  var st = 0.0;
  ${Al.map(e=>`{ let d = abs(p.z - (${e.toFixed(3)})); st = max(st, exp(d * d * ${(-1/(.022*.022)).toFixed(3)})); }`).join(` `)}
  let stn = n01(vec3f(p.z * 40.0, y * 2.2, p.x));
  let streak = st * smoothstep(0.35, 0.8, stn + 0.25) * smoothstep(0.30, 0.62, y + stn * 0.3) * side;
  base = mix(base, vec3f(0.42, 0.32, 0.20), streak * 0.5);
  let sf = n01(vec3f(p.z * 2.6, y * 34.0, p.x * 1.3));
  let sparse = smoothstep(0.35, 0.65, n01(vec3f(p.z * 0.7, 0.0, p.x * 0.5) + 5.5));
  let fender = smoothstep(0.40, 0.50, y) * (1.0 - smoothstep(0.60, 0.70, y)) * side;
  let scuff = smoothstep(0.66, 0.80, sf) * sparse * fender;
  base = mix(base, vec3f(0.20), scuff * 0.7);
  let joint = smoothstep(0.80, 0.93, y) * side * (noise3(p * vec3f(3.5, 8.0, 3.5)) * 0.3 + 0.7);
  base = mix(base, base * vec3f(0.78, 0.79, 0.78), joint * 0.8);
  (*s).alb = min(base, vec3f(ALBEDO_MAX)); (*s).metal = 0.0; (*s).f0s = 1.1;   // ior 1.54
  // moulded gelcoat has no clear coat: a satin base (a broad soft sheen) and a thin, slightly rough gloss lobe for the polish, so a
  // rounded coaming or deck edge at a low sun shows a soft band, not a mirror line of the sun
  (*s).rough = mix(0.28, 0.4, wear) + chalk * 0.18 + scuff * 0.1;
  (*s).coat = 0.15 * (1.0 - chalk * 0.55); (*s).coatRough = 0.18;
  // the print-through: the clear coat's normal tilted by a faint long-wave ripple (≈ 0.018 rad over a metre)
  let q = p * vec3f(1.3, 2.6, 0.55);
  (*s).coatN = normalize(nl + vec3f(noise3(q), noise3(q + 17.3), noise3(q + 41.7)) * 0.018);
}
// the race livery (the look round of 2026-11-25) on the hull's own skin (boat/models.js hullSkin; KIND.livery): v1's gelcoat
// under it, then, on the side faces, a cream boot top over the antifouling, the topsides in the boat's colour (M.p.w: the
// player's navy, a rival's or a lake boat's tint; 0 keeps the white gelcoat: the Regatta's white fleet) at a race hull's gloss
// and without the cruiser's yellowing, streaks and scuffs, and two stripes under the sheer that follow it (d: the depth under the
// sheer line, baked in uv.x): a gold cove line and a thin cream pinstripe. All edges 6 mm soft: crisp at any distance
const LIV_BOOT0 = 0.028; const LIV_BOOT1 = 0.118; const LIV_COVE = 0.19; const LIV_COVE_W = 0.030; const LIV_PIN = 0.248; const LIV_PIN_W = 0.011; const LIV_E = 0.006;
// Keep the sun glint compact and share reflectance with the polish. Two near-mirror
// lobes stacked the same low sun twice and bleached the navy topsides.
const HULL_GLOSS = vec2f(0.18, 0.10);
const LIV_CREAM = vec3f(0.80, 0.77, 0.70); const LIV_GOLD = vec3f(0.62, 0.41, 0.12);
// side: a side face (the boot top and the stripes); the topsides' colour also takes the counter's downward faces under the transom
// (boat/models.js hullSkin), so the stern overhang reads navy, not a pale faceted wedge of the gelcoat under it
// hw: the height over the drawn water; lapH: the live line over it (render/boat/meniscus.js), amp its half height; nyT: the face's own
// normal's y, never flipped to the eye (the counter's downward faces seen from behind at her silhouette are hull skin, not the deck's
// gelcoat: flipped, they read up and left pale flecks along the counter's edge)
fn livery(lp: vec3f, nl: vec3f, vc: vec3f, scale: f32, d: f32, tint: f32, hw: f32, aaY: f32, lapH: f32, amp: f32, nyT: f32, s: ptr<function, Surf>) {
  gelcoat(lp, nl, vc, scale, s);
  let y = lp.y; let side = 1.0 - smoothstep(0.45, 0.7, abs(nl.y)); let notUp = 1.0 - smoothstep(0.45, 0.7, nyT);
  let boot = smoothstep(LIV_BOOT0 - LIV_E, LIV_BOOT0 + LIV_E, y) * (1.0 - smoothstep(LIV_BOOT1 - LIV_E, LIV_BOOT1 + LIV_E, y)) * side;
  let tops = smoothstep(LIV_BOOT1 - LIV_E, LIV_BOOT1 + LIV_E, y) * notUp;
  let cove = (1.0 - smoothstep(LIV_COVE_W * 0.5 - LIV_E, LIV_COVE_W * 0.5 + LIV_E, abs(d - LIV_COVE))) * tops;
  let pin = (1.0 - smoothstep(LIV_PIN_W * 0.5 - LIV_E, LIV_PIN_W * 0.5 + LIV_E, abs(d - LIV_PIN))) * tops;
  var a = (*s).alb;
  if (tint > 0.5) {
    let gloss = 1.0 + noise3(lp * vec3f(0.55, 0.9, 0.42) + 3.1) * 0.05;   // the coat's faint unevenness (gelcoat's drift)
    a = mix(a, tintOf(tint) * gloss, tops);
    (*s).f0s *= 1.0 - 0.18 * tops;   // the polished fraction already reflects at the outer surface
    (*s).rough = mix((*s).rough, HULL_GLOSS.x, tops); (*s).coat = mix((*s).coat, 0.18, tops); (*s).coatRough = mix((*s).coatRough, HULL_GLOSS.y, tops);
    (*s).lake = tops;   // the close chase camera (2026-11-27): a gloss navy hull seen from astern mirrors the water under the horizon, not a flat horizon sky
  }
  a = mix(a, LIV_CREAM, boot);
  a = mix(a, LIV_GOLD, cove);
  a = mix(a, LIV_CREAM, pin);
  // Sun-faded clear coat. Fender rub and rinse marks run vertically,
  // anchored to the hull. Filter fine detail before it goes sub-pixel.
  let polish = n01(lp * vec3f(1.7, 3.5, 1.27));
  let runs = smoothstep(0.46, 0.84, n01(lp * vec3f(13.0, 1.2, 11.0))) * (1.0 - smoothstep(0.018, 0.055, aaY));
  let wear = tops * (0.54 * polish + 0.46 * runs);
  (*s).alb = mix(a, vec3f(0.17, 0.164, 0.15), wear * 0.055);
  (*s).coatRough += 0.10 * wear;
  (*s).rough = mix((*s).rough, 0.21, max(boot, max(cove, pin))) + wear * 0.085;
  // the waterline (HULL_WATERLINE): the wet band to its ragged top, a little darker low down, glossy; then, on the live line (the
  // lap climbing and falling on her boot top), the contact tone, the dark water's shade and the wet strip, and the water's colour under it
  let lap = ${Nl.wetM[0].toFixed(3)} + ${(Nl.wetM[1]-Nl.wetM[0]).toFixed(3)} * n01(vec3f(lp.z * 3.0, 0.0, 1.7));
  let wl = (1.0 - smoothstep(lap - 0.012 - aaY, lap + aaY, y)) * mix(0.75, 1.0, 1.0 - clamp(y / lap, 0.0, 1.0)) * smoothstep(-0.03 - aaY, -0.03 + aaY, y);
  let un = smoothstep(-${Nl.under.toFixed(3)} - aaY, -0.005, hw);
  let hm = hw - lapH;   // the height over the live line
  let ct = (1.0 - smoothstep(0.0, max(${Nl.contactM.toFixed(3)}, ${Nl.contactPx.toFixed(2)} * aaY), hm)) * un;
  let sh = ${Nl.soft[0].toFixed(3)} * exp(-max(hm, 0.0) / ${Nl.soft[1].toFixed(3)}) * un;
  let top = (${wl.wet[0].toFixed(3)} + ${wl.wet[1].toFixed(3)} * amp) * (${(1-wl.rag).toFixed(3)} + ${(2*wl.rag).toFixed(3)} * (0.65 * n01(vec3f(lp.z * 2.2, F.cam.w * 0.15, 3.1)) + 0.35 * n01(vec3f(lp.z * 13.0, F.cam.w * 0.5, 7.3))));
  let ws = (1.0 - smoothstep(top * 0.6 - aaY, top + aaY, hm)) * un * step(1e-4, amp);
  (*s).alb *= (1.0 - ${Nl.wet.toFixed(3)} * wl) * (1.0 - ${Nl.contact.toFixed(3)} * ct) * (1.0 - sh) * (1.0 - ${Nl.strip.toFixed(3)} * ws);
  (*s).rough = mix(mix((*s).rough, 0.1, wl * (1.0 - tops)), 0.05, ws); (*s).coat = max((*s).coat * (1.0 - 0.6 * ct), 0.35 * ws); (*s).coatRough = mix((*s).coatRough, 0.03, ws);
  (*s).lake = max((*s).lake, ws);   // the wet strip mirrors the lake under the horizon, not the pale horizon sky
  (*s).film = (1.0 - smoothstep(-aaY, aaY + 0.004, hm)) * un * step(1e-4, amp) * (1.0 - smoothstep(0.3, 0.6, -nyT));   // not on the counter's overhang
}
const PITCH = 0.010;
fn nonskid(lp: vec3f, nl: vec3f, vc: vec3f, scale: f32, dpx: vec3f, dpy: vec3f, s: ptr<function, Surf>) {
  let k = 1.0 / PITCH; let kk = k * 0.7071;
  let p2 = vec2f(lp.x + lp.z, lp.x - lp.z) * kk;
  let f = fract(p2) - 0.5; let ax = abs(f.x); let ay = abs(f.y); let d = max(ax, ay);
  let h = (1.0 - smoothstep(0.30, 0.42, d));
  let slope = ((1.0 - smoothstep(0.30, 0.42, d - 0.02)) - (1.0 - smoothstep(0.30, 0.42, d + 0.02))) / 0.04;
  let xMajor = ax > ay;
  let gx = select(0.0, sign(f.x), xMajor); let gy = select(sign(f.y), 0.0, xMajor);
  let sl = -kk * slope;
  let cells = max(kk * (abs(dpx.x + dpx.z) + abs(dpy.x + dpy.z)), kk * (abs(dpx.x - dpx.z) + abs(dpy.x - dpy.z)));
  let fade = (1.0 - smoothstep(0.45, 0.85, cells));
  let amp = 0.0007 * fade;
  let dhdx = (gx + gy) * sl * amp; let dhdz = (gx - gy) * sl * amp;
  (*s).n = normalize(nl - (vec3f(dhdx, 0.0, dhdz) - nl * (nl.x * dhdx + nl.z * dhdz)));
  let grime = n01(lp * 2.1);
  let px = abs(lp.x); let pz = lp.z; let py = lp.y;
  let sideDeck = smoothstep(0.98, 1.10, px) * (1.0 - smoothstep(1.26, 1.40, px)) * smoothstep(-3.0, -2.4, pz) * (1.0 - smoothstep(1.2, 1.7, pz));
  let sole = (1.0 - smoothstep(0.50, 0.62, px)) * (1.0 - smoothstep(0.45, 0.58, py)) * smoothstep(0.9, 1.4, pz);
  let path = max(sideDeck, sole) * (noise3(lp * vec3f(2.3, 2.3, 1.1) + 2.2) * 0.25 + 0.8);
  let groove = 1.0 - h;
  let dirt = mix(vec3f(1.0), vec3f(0.70, 0.70, 0.67), groove * fade * (1.0 - path * 0.7) * 0.9);
  let trodden = mix(vec3f(1.0), vec3f(0.84, 0.81, 0.74), path * 0.9);
  (*s).alb = vc * mix(1.0, mix(0.90, 1.02, h), fade) * mix(1.0, 0.84, grime * grime) * (0.96 + noise3(lp * vec3f(0.7, 1.0, 0.5)) * 0.06) * dirt * trodden * scale;
  (*s).rough = mix(0.74, mix(0.80, 0.58, h), fade) - path * 0.1; (*s).metal = 0.0; (*s).coat = 0.0;
}
// fw: the pixel's footprint on the part (m): the tea stain's 70-cycle speckle (4 mm spots on a 14 mm lattice) fades to its mean
// once a pixel spans more than about a spot (the close chase camera, 2026-11-27: at 6 mm a pixel the pushpit's top rail read as a
// braided rope; the helm view at 1 mm a pixel keeps the stains)
// Rain smooths the upper faces of exposed rails. Keep a broad lobe on
// subpixel fittings and on the rough patches of tea-stained stainless.
fn railRoughness(dry: f32, rain: f32, up: f32, footprint: f32) -> f32 {
  let wet = smoothstep(0.02, 0.85, rain) * smoothstep(-0.25, 0.8, up);
  let detail = 1.0 - smoothstep(0.003, 0.018, footprint);
  return mix(dry, max(0.12, dry * 0.68), wet * detail);
}
fn stainless(lp: vec3f, fw: f32, s: ptr<function, Surf>) {
  let fine = 1.0 - smoothstep(${jl[0]}, ${jl[1]}, fw);
  let spot = mix(0.07, smoothstep(0.62, 0.78, n01(lp * 70.0)), fine) * smoothstep(-0.1, 0.5, noise3(lp * 4.0 + 8.0));
  let haze = n01(lp * 9.0);
  (*s).alb = mix(vec3f(0.58, 0.575, 0.56), vec3f(0.42, 0.33, 0.24), spot * 0.55);
  (*s).rough = mix(0.15, 0.27, haze) + spot * 0.2; (*s).metal = 1.0; (*s).coat = 0.0;
}
const TEAK_W = 0.055;
fn rndPlank(idx: f32, k: f32) -> f32 { return fract(sin(idx * 12.9898 + k * 78.233) * 43758.5453); }
fn teak(lp: vec3f, uv: vec2f, duvx: vec2f, duvy: vec2f, vc: vec3f, s: ptr<function, Surf>) {
  let u = uv.x; let v = uv.y; let idx = floor(u); let f = fract(u);
  let r1 = rndPlank(idx, 1.0); let r2 = rndPlank(idx, 2.0); let r3 = rndPlank(idx, 3.0);
  let S = 0.0035 / TEAK_W;
  let fu = max(abs(duvx.x) + abs(duvy.x), 1e-5); let fv = max(abs(duvx.y) + abs(duvy.y), 1e-5);
  let du = min(f, 1.0 - f);
  let seamU = smoothstep(S + fu, S - fu, du);
  let L = 2.2; let jv = fract((v + r2 * L) / L) * L; let dv = min(jv, L - jv);
  let seamV = smoothstep(fv + 0.0035, 0.0035 - fv, dv);
  let aaU = smoothstep(0.12, 0.45, fu); let aaV = smoothstep(0.004, 0.02, fv);
  let seam = max(mix(seamU, S * 2.0, aaU), mix(seamV, 0.0035 * 2.0 / 2.2, aaV));
  let g1 = n01(vec3f(f * TEAK_W * 160.0, v * 1.6, idx * 1.37)); let g2 = n01(vec3f(f * TEAK_W * 45.0, v * 0.5, idx * 2.11 + 7.0));
  // the grain's lines run across the plank 6 mm apart (g1; g2 at 22 mm): past a pixel that spans a third of a plank they alias into
  // a diagonal braid (the close chase camera, 2026-11-27: the stern perch pad read as a wrapped rope), so each fades to its mean
  let aaG1 = 1.0 - smoothstep(0.04, 0.12, fu); let aaG2 = 1.0 - smoothstep(0.15, 0.40, fu);
  let late = mix(0.21, smoothstep(0.55, 0.85, g1), aaG1) * 0.7 + mix(0.17, smoothstep(0.6, 0.9, g2), aaG2) * 0.4;
  var wood = mix(vec3f(0.125, 0.042, 0.008), vec3f(0.058, 0.018, 0.003), min(late, 1.0)) * (0.82 + r1 * 0.36);
  let bloom = 0.08 + r3 * 0.10 + noise3(lp * vec3f(1.4, 1.4, 0.8) + 4.4) * 0.10;
  let trod = (1.0 - smoothstep(0.45, 0.60, lp.y)) * (1.0 - smoothstep(0.25, 0.55, abs(lp.x))) * 0.12;
  wood = mix(wood, vec3f(0.13, 0.095, 0.060), min(bloom + trod, 0.6));
  (*s).alb = mix(wood, vec3f(0.022, 0.021, 0.020), seam) * vc;
  (*s).rough = mix(0.82 - late * 0.06, 0.6, seam); (*s).metal = 0.0; (*s).coat = 0.0; (*s).f0s = 0.45;   // dry oiled wood: a weak sheen
}
// K2 (2026-11-17: "the boat bottom should not be that clean"): the underbody a well-kept boat has a few months into the season, seen
// only when she is on her side (kw: the knockdown's large-angle switch, M.q.x; 0 upright: never called, the approved look bit for
// bit). In the hull frame (y up from the waterline, z aft): the antifouling matte and uneven (the roller's laps along the hull, faded
// chalky patches), a thin green-brown slime in the band under the waterline, light growth darker toward the keel and the rudder,
// faint streaks running down, and the keel's bottom and leading edge scuffed to the grey under the paint.
fn underbody(lp: vec3f, kw: f32, s: ptr<function, Surf>) {
  let p = lp; let deep = clamp(-p.y / 1.7, 0.0, 1.0);
  var a = (*s).alb;
  let roller = n01(vec3f(p.z * 1.1, p.y * 0.25, p.x * 3.0) + 1.7); a = a * mix(0.9, 1.08, roller);
  let chalk = smoothstep(0.5, 0.8, n01(p * vec3f(0.7, 1.4, 0.7) + 2.3)) * (1.0 - deep * 0.5);
  a = mix(a, mix(a, vec3f(dot(a, vec3f(0.33))), 0.6) * 1.9 + 0.035, chalk * 0.75);
  let streak = smoothstep(0.62, 0.9, n01(vec3f(p.z * 7.0, p.y * 0.35, p.x * 7.0) + 4.4)); a = a * (1.0 - 0.14 * streak);
  let film = smoothstep(-0.5, -0.08, p.y) * (1.0 - smoothstep(0.02, 0.1, p.y)) * (0.6 + 0.4 * n01(p * vec3f(2.2, 9.0, 2.2) + 8.1));
  a = mix(a, vec3f(0.16, 0.16, 0.07), film * 0.85);
  let grow = smoothstep(0.25, 0.95, deep) * smoothstep(0.32, 0.78, n01(p * vec3f(2.6, 3.4, 2.6) + 7.1));
  a = mix(a, vec3f(0.07, 0.08, 0.042), grow * 0.6);
  let keel = (1.0 - smoothstep(-0.85, -0.62, p.y)) * (1.0 - smoothstep(0.12, 0.3, abs(p.x)));
  let scr = smoothstep(0.8, 0.9, n01(vec3f(p.z * 13.0, p.y * 38.0, p.x * 13.0) + 0.6)) + smoothstep(0.86, 0.94, n01(vec3f(p.z * 3.0, p.y * 24.0, p.x * 30.0) + 5.2));
  a = mix(a, vec3f(0.30, 0.29, 0.27), keel * min(scr, 1.0) * 0.7);
  (*s).alb = mix((*s).alb, a, kw);
  (*s).rough = mix((*s).rough, 0.95 - film * 0.25, kw);   // the slime a little wet
}
// the boot stripe and the topsides just over the waterline stained by the scum line (only on her side, as above)
fn bootStain(lp: vec3f, nl: vec3f, kw: f32, s: ptr<function, Surf>) {
  let side = 1.0 - smoothstep(0.1, 0.45, abs(nl.y));
  let band = (1.0 - smoothstep(0.02, 0.22, lp.y)) * smoothstep(-0.05, 0.0, lp.y) * side;
  let st = band * (0.5 + 0.5 * n01(vec3f(lp.z * 3.5, lp.y * 30.0, lp.x * 2.0) + 3.3));
  (*s).alb = mix((*s).alb, (*s).alb * vec3f(0.66, 0.62, 0.44), st * 0.8 * kw);
}
// the cotangent frame (three's perturbNormal2Arb) from the world derivatives: a tangent-space normal map on n
fn perturb(n: vec3f, q0: vec3f, q1: vec3f, st0: vec2f, st1: vec2f, mapN: vec3f) -> vec3f {
  let q1p = cross(q1, n); let q0p = cross(n, q0);
  let T = q1p * st0.x + q0p * st1.x; let B = q1p * st0.y + q0p * st1.y;
  let det = max(dot(T, T), dot(B, B));
  let sc = select(inverseSqrt(det), 0.0, det == 0.0);
  return normalize(T * (mapN.x * sc) + B * (mapN.y * sc) + n * mapN.z);
}
// the textures' fade by the pixel's UV footprint (TEX_FADE_UV): 0 the texture, 1 its tile mean and a flat normal
fn texFar(duvx: vec2f, duvy: vec2f) -> f32 { return smoothstep(${Ml[0]}, ${Ml[1]}, max(length(duvx), length(duvy))); }
// the material record → the surface (in the HULL frame; the caller turns the normals to the world)
fn surfaceOf(v: GV, mt: Mat, ff: bool, dpx: vec3f, dpy: vec3f, duvx: vec2f, duvy: vec2f) -> Surf {
  var s: Surf;
  let nl0 = normalize(v.nl) * select(-1.0, 1.0, ff);   // two-sided: the normal on the camera's side
  s.n = nl0; s.coatN = nl0; s.f0s = 1.0; s.lake = 0.0; s.film = 0.0;
  let vc = select(vec3f(1.0), v.col.rgb, mt.ex.x > 0.5);
  let kind = i32(mt.kind.x + 0.5);
  if (kind == ${Ys.name} && M.r.w > 0.5) { discard; }   // a rival's blank transom (render/boat.js RIVAL_R: the player's name is hers alone)
  s.alb = mt.base.rgb * vc; s.metal = mt.mr.x; s.rough = mt.mr.y; s.coat = mt.mr.z; s.coatRough = mt.mr.w;
  let far = texFar(duvx, duvy);
  if (mt.kind.y >= 0.0) { let l = i32(mt.kind.y); s.alb *= mix(textureSampleGrad(texC, sRep, v.uv, l, duvx, duvy).rgb, textureSampleLevel(texC, sRep, v.uv, l, 16.0).rgb, far); }
  if (mt.kind.w >= 0.0) { let l = i32(mt.kind.w); let t = mix(textureSampleGrad(texD, sRep, v.uv, l, duvx, duvy), textureSampleLevel(texD, sRep, v.uv, l, 16.0), far); s.rough *= t.g; s.metal *= t.b; }
  if (kind == ${Ys.gelcoat}) { gelcoat(v.lp, nl0, vc, mt.ex.y, &s); if (M.q.x > 0.0) { bootStain(v.lp, nl0, clamp(M.q.x, 0.0, 1.0), &s); } }
  else if (kind == ${Ys.livery}) {
    let hw = v.world.y - select(M.q.y, waterAt(v.world.xz), wpOn());   // the height over the drawn water (the waterline's contact tone)
    let amp = heroLapAmp(F.wind.x);   // the live waterline (render/boat/meniscus.js)
    livery(v.lp, nl0, vc, mt.ex.y, v.uv.x, M.p.w, hw, max(abs(dpx.y) + abs(dpy.y), 1e-4), heroLap(v.world.xz, F.cam.w, amp), amp, normalize(v.nl).y, &s); if (M.q.x > 0.0) { bootStain(v.lp, nl0, clamp(M.q.x, 0.0, 1.0), &s); }
  }
  else if (kind == ${Ys.nonskid}) { nonskid(v.lp, nl0, vc, mt.ex.y, dpx, dpy, &s); }
  else if (kind == ${Ys.antifouling}) { s.alb = vc * mix(0.85, 1.12, n01(v.lp * vec3f(3.0, 6.0, 3.0))); s.rough = 0.9; s.metal = 0.0; if (M.q.x > 0.0) { underbody(v.lp, clamp(M.q.x, 0.0, 1.0), &s); } }
  else if (kind == ${Ys.stainless}) { stainless(v.lp, max(length(dpx), length(dpy)), &s); }
  else if (kind == ${Ys.teak}) { teak(v.lp, v.uv, duvx, duvy, vc, &s); }
  return s;
}
`,Il=`
// the sunlit water's light on the hull (fix/hull-gloss): the sun mirrored up off the lake (its Fresnel at the sun's height: strong at a
// low sun, near nothing at noon) onto the faces that look toward it, focused by the moving waves into rippled caustic bands that blur
// out within about a metre of the waterline. h: the face's height over the drawn water (m)
const SHIM_H = 0.6; const SHIM_K = 0.6;   // K: the bands keep about 0.35 of the mirrored light on average (the rest scattered by the waves)
fn hullShimmer(nW: vec3f, world: vec3f, h: f32, eSun: vec3f) -> vec3f {
  let s = normalize(F.sun.xyz);
  let up = vec3f(s.x, -s.y, s.z);   // toward the sun's image in the water
  let face = max(dot(nW, up), 0.0) * (1.0 - smoothstep(0.55, 0.85, nW.y));
  let fw = 0.02 + 0.98 * pow(1.0 - max(s.y, 0.0), 5.0);
  let near = smoothstep(-0.02, 0.03, h) * exp(-max(h, 0.0) / SHIM_H);
  if (face * near * fw <= 0.0) { return vec3f(0.0); }
  let tt = F.cam.w * (0.7 + 0.8 * uwWindK());
  let u = dot(world.xz, normalize(vec2f(s.z, -s.x)));   // along the hull, across the sun
  var q = vec2f(u * 1.8 + tt * 0.3, h * 4.5 - tt * 0.8);
  q += vec2f(mirNoise(q * 0.6 + vec2f(tt * 0.2, 3.1)), mirNoise(q * 0.6 + vec2f(7.7, -tt * 0.25))) * 1.6;   // the waves' warp: wandering lines
  let r1 = 1.0 - abs(2.0 * mirNoise(q) - 1.0); let r2 = 1.0 - abs(2.0 * mirNoise(q * vec2f(1.9, 1.4) + vec2f(5.2, 1.3)) - 1.0);
  let sharp = mix(5.0, 14.0, exp(-max(h, 0.0) / 0.35));   // crisp lines at the water, softer up the side
  let bands = pow(r1, sharp) * 4.0 + pow(r2, sharp) * 2.5;
  return eSun * fw * face * near * bands * SHIM_K;
}
// nW0, cW0: the surface's and the clear coat's normals; on the gloss topsides (s.lake) a normal that faces away from the eye (a smooth
// normal at her silhouette: the counter's edge) is bent back to grazing, or its Fresnel mirrored the bright sky as pale flecks
fn shadeSurf(s: Surf, nW0: vec3f, cW0: vec3f, world: vec3f, yl: f32, px: vec2f, air: vec3f) -> vec3f {
  let V = normalize(F.cam.xyz - world);
  let nW = select(nW0, normalize(nW0 + V * (0.05 - dot(nW0, V))), s.lake > 0.0 && dot(nW0, V) < 0.05);
  let cW = select(cW0, normalize(cW0 + V * (0.05 - dot(cW0, V))), s.lake > 0.0 && dot(cW0, V) < 0.05);
  let sd = normalize(F.sun.xyz);
  let nl = max(dot(nW, sd), 0.0);
  let crest = crestLit(world, sd) * cloudSunAt(world, sd);
  rimGlow = SLOOP_RIM * mix(0.20, 1.0, crest);
  let eSun = sunPerp() * crest * shadowAt(world, nl);
  let eSky = ambientAt(nW);
  var rough = clamp(s.rough, 0.04, 1.0); let metal = clamp(s.metal, 0.0, 1.0);
  var f0s = s.f0s; var coat = s.coat; var coatRough = s.coatRough;
  // K2 (knocked down, the bottom and side read very shiny and unreal, 2026-11-17): on its side the hull turns faces the
  // upright boat never shows to the eye. Past 34° of heel (M.q.x, render/boat.js) the hull is shaded as a real one: what a face
  // reflects below the horizon is the lake (the sky mirrored at the water's Fresnel, over the deep water's own light), not the
  // horizon sky the clamp gave; the antifouling is matte (a rough surface's Fresnel stays low at grazing angles, a low f0); the
  // gelcoat's clear coat is satin, not a mirror; a thin wet sheen only where the water just ran off (the band over the waterline).
  // Upright (q.x 0) nothing here runs: the approved look, bit for bit.
  let kdK = clamp(M.q.x, 0.0, 1.0);
  // the lake in the reflections (lk): the knocked-down hull's faces, and (2026-11-27) the gloss topsides upright too (s.lake): what a
  // face reflects below the horizon is the water (the sky at the water's Fresnel over the deep's own light)
  let lk = max(kdK, s.lake);
  var below = 0.0; var lakeR = vec3f(0.0); var lakeC = vec3f(0.0);
  if (kdK > 0.0) {
    let wet = (1.0 - smoothstep(0.0, 0.35, world.y - select(M.q.y, waterAt(world.xz), wpOn()))) * kdK;   // the band the water just ran off (the drawn water's height there)
    if (rough > 0.6) { rough = mix(rough, 0.97, kdK); f0s = mix(f0s, 0.5, kdK); }   // the antifouling (0.9): matte, a low sheen
    rough = mix(rough, rough * 0.55, wet);
    coatRough = mix(coatRough, mix(0.32, 0.12, wet), kdK); coat = mix(coat, coat * 0.6, kdK * (1.0 - wet));
  }
  if (lk > 0.0) {
    let Rr = reflect(-V, nW); below = (1.0 - smoothstep(-0.06, 0.0, Rr.y)) * lk;
    let Rm = normalize(vec3f(Rr.x, abs(Rr.y), Rr.z));
    let Rcr = reflect(-V, cW); let Rcm = normalize(vec3f(Rcr.x, abs(Rcr.y), Rcr.z));
    let deep = WUP * (LIGHT.sun.rgb + LIGHT.sky.rgb) / PI * RINF;
    lakeR = skyMirror(Rm) * (0.02 + 0.98 * pow(1.0 - Rm.y, 5.0)) + deep;
    lakeC = skyMirror(Rcm) * (0.02 + 0.98 * pow(1.0 - Rcm.y, 5.0)) + deep;
    below = max(below, 0.0); lakeC = mix(skyMirror(normalize(vec3f(Rcr.x, max(Rcr.y, 0.02), Rcr.z))), lakeC, (1.0 - smoothstep(-0.06, 0.0, Rcr.y)));
  }
  let f0 = mix(vec3f(0.04 * f0s), s.alb, metal);
  let diff = s.alb * (1.0 - metal) / PI * (eSun * nl + eSky + navLightAt(world, nW));   // fix(v2) boat night light: her own lights
  var R = reflect(-V, nW); R = normalize(vec3f(R.x, max(R.y, 0.02), R.z));
  let nv = max(dot(nW, V), 0.0);
  var fres = f0 + (1.0 - f0) * pow(1.0 - nv, 5.0);
  var envL = skyMirror(R);
  if (kdK > 0.0) { fres = mix(fres, f0 + (max(vec3f(1.0 - rough), f0) - f0) * pow(1.0 - nv, 5.0), kdK); }   // a rough face's Fresnel (Fdez-Agüera 2019)
  if (lk > 0.0) { envL = mix(envL, lakeR, below); }
  let env = envL * fres * (1.0 - 0.7 * specRough(rough, nW));
  let spec = ggxSpec(nW, V, sd, rough, f0) * eSun + moonSpecAt(nW, V, rough, f0);   // the moon's sheen on the gloss
  var col = diff + env + spec;
  if (s.coat > 0.0 && kdK <= 0.0) {   // the gelcoat near the water: the lake's light in moving bands (upright; a knockdown keeps its look)
    let h = world.y - select(M.q.y, waterAt(world.xz), wpOn());
    col += (s.alb * (1.0 - metal) + vec3f(0.02)) / PI * hullShimmer(nW, world, h, eSun);
  }
  if (coat > 0.0) {
    let fc = 0.04 + 0.96 * pow(1.0 - max(dot(cW, V), 0.0), 5.0);
    var Rc = reflect(-V, cW); Rc = normalize(vec3f(Rc.x, max(Rc.y, 0.02), Rc.z));
    var skyC = skyMirror(Rc);
    if (lk > 0.0) { skyC = mix(skyC, lakeC, lk); }
    let coatL = skyC * fc * (1.0 - 0.7 * specRough(coatRough, cW)) + ggxSpec(cW, V, sd, coatRough, vec3f(0.04)) * eSun + moonSpecAt(cW, V, coatRough, vec3f(0.04));
    col = col * (1.0 - coat * fc) + coatL * coat;
  }
  if (s.film > 0.0) {   // the live waterline: the lake's own colour up to it (the sky at the water's Fresnel over the deep's light, in her shade)
    let Rw = normalize(vec3f(-V.x, max(V.y, 0.02), -V.z));
    let lakeW = skyMirror(Rw) * (0.02 + 0.98 * pow(1.0 - max(V.y, 0.0), 5.0)) + WUP * (LIGHT.sun.rgb + LIGHT.sky.rgb) / PI * RINF;
    col = mix(col, lakeW * ${Nl.filmShade.toFixed(3)}, s.film);
  }
  col = underwater(col, s.alb, nW, world, air, yl);
  var Tair = vec3f(1.0);
  let inS = aerialParts(px, world, &Tair);
  return col * Tair + inS;
}
fn toWorld(n: vec3f) -> vec3f { return normalize((M.n * vec4f(n, 0.0)).xyz); }
`,Ll=Object.freeze([[/let amp = heroLapAmp\(F\.wind\.x\);/,`let amp = 0.0;`],[/heroLap\(v\.world\.xz, F\.cam\.w, amp\), amp,/,`0.0, amp,`],[/let top = \([^;]*\);/,`let top = 0.0;`]]),Rl=e=>Ll.reduce((e,[t,n])=>{if((e.match(new RegExp(t.source,`g`))||[]).length!==1)throw Error(`LIVE_OFF: ${t}`);return e.replace(t,n)},e),zl=(e,t,n=!0)=>`diagnostic(off, derivative_uniformity);
${e}
${Pl}
${n?Fl:Rl(Fl)}
${Il}
@fragment fn fs(v: GV, @builtin(front_facing) ff: bool) -> @location(0) vec4f {
  let dpx = dpdx(v.lp); let dpy = dpdy(v.lp); let duvx = dpdx(v.uv); let duvy = dpdy(v.uv);
  let wdx = dpdx(v.world); let wdy = dpdy(v.world);
  ${t===`opaque`?`if ((M.p.z < 1.0 && ign(v.pos.xy) >= M.p.z) || rivalCut(v.pos.xy)) { discard; }   // the swap's dissolve in; a near rival's crossfade with her middle boat (render/boat.js rivalCut)`:``}
  let mt = MATS[v.mat];
  var s = surfaceOf(v, mt, ff, dpx, dpy, duvx, duvy);
  var nW = toWorld(s.n);
  if (mt.kind.z >= 0.0) {
    let t = mix(textureSampleGrad(texD, sRep, v.uv, i32(mt.kind.z), duvx, duvy).xyz * 2.0 - 1.0, vec3f(0.0, 0.0, 1.0), texFar(duvx, duvy));
    nW = perturb(nW, wdx, wdy, duvx, duvy, t);
  }
  if (F.rain.x > 0.02 && i32(mt.kind.x + 0.5) == ${Ys.stainless}) {
    s.rough = railRoughness(s.rough, F.rain.x, nW.y, max(length(dpx), length(dpy)));
  }
  let cW = select(nW, toWorld(s.coatN), i32(mt.kind.x + 0.5) == ${Ys.gelcoat});
  ${t===`glass`?`let V = normalize(F.cam.xyz - v.world); let sd = normalize(F.sun.xyz);
  let a = mt.ex.z;
  let fres = 0.04 + 0.96 * pow(1.0 - abs(dot(nW, V)), 5.0);
  var R = reflect(-V, nW); R = normalize(vec3f(R.x, max(R.y, 0.02), R.z));
  let nl = abs(dot(nW, sd));
  let crest = crestLit(v.world, sd) * cloudSunAt(v.world, sd);
  rimGlow = SLOOP_RIM * mix(0.20, 1.0, crest);
  let lit = s.alb / PI * (sunPerp() * crest * shadowAt(v.world, nl) * nl + ambientAt(nW)) * a;
  let refl = skyMirror(R) * fres * (1.0 - 0.7 * specRough(s.rough, nW)) + ggxSpec(nW, V, sd, max(s.rough, 0.04), vec3f(0.04)) * sunPerp() * crest + moonSpecAt(nW, V, s.rough, vec3f(0.04));
  var Tair = vec3f(1.0); let inS = aerialParts(v.pos.xy, v.world, &Tair);
  let alpha = clamp(a + fres * (1.0 - a), 0.0, 1.0);
  return vec4f((lit + refl) * Tair + inS * alpha, alpha);`:`return vec4f(shadeSurf(s, nW, cW, v.world, v.yl, v.pos.xy, v.air), 1.0);`}
}`,Bl=.55/3.5,Vl=e=>`diagnostic(off, derivative_uniformity);
${e}
${Pl}
@fragment fn fs(v: GV) -> @location(0) vec4f {
  let duvx = dpdx(v.uv); let duvy = dpdy(v.uv);
  let mt = MATS[v.mat];
  var c = v.col.rgb;
  if (mt.kind.y >= 0.0) { c *= textureSampleGrad(texC, sRep, v.uv, i32(mt.kind.y), duvx, duvy).rgb; }
  var lit = (sunPerp() * max(normalize(F.sun.xyz).y, 0.0) * 0.7 + LIGHT.sky.rgb) / PI * ${Bl.toFixed(5)};
  // M5e: by night a red night light (v1's src/boat/nightLight.js NIGHT_FACE.cabin: 5 % of the day's level on screen, so its
  // value is divided by the frame's exposure factor), the brighter of the two
  lit = max(lit, vec3f(1.0, 0.36, 0.22) * (${Bl.toFixed(5)} * 0.05 * 0.3 / max(F.params.x, 1e-4)) * F.night.w);
  var Tair = vec3f(1.0); let inS = aerialParts(v.pos.xy, v.world, &Tair);
  return vec4f(c * lit * Tair + inS, 1.0);
}`,Hl=e=>`${e}
${Pl}
@fragment fn fs(v: GV) -> @location(0) vec4f { return vec4f(0.0); }`;function Ul({device:e,reg:t,layout:n,frameStruct:r,head:i,hdrTarget:a,msaa:o,depthFormat:s,glbBGL:c,errors:l=[],under:u=null,live:d=!0}){let f=e=>({arrayStride:12,attributes:[{shaderLocation:e,offset:0,format:`float32x3`}]}),p=[f(0),f(1),{arrayStride:8,attributes:[{shaderLocation:2,offset:0,format:`float32x2`}]},{arrayStride:4,attributes:[{shaderLocation:3,offset:0,format:`unorm8x4`}]},{arrayStride:4,attributes:[{shaderLocation:4,offset:0,format:`uint32`}]}],m={format:s,depthWriteEnabled:!0,depthCompare:`greater`},h={color:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`},alpha:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`}},g=t.shader(`boat-glb`,zl(i,`opaque`,d)),_=t.shader(`boat-glb-glass`,zl(i,`glass`,d)),v=t.shader(`boat-glb-cabin`,Vl(i)),y=t.shader(`boat-glb-portal`,Hl(i)),b={topology:`triangle-list`,cullMode:`none`};if(t.add(`boat-glb`,{layout:n,vertex:{module:g,entryPoint:`vsW`,buffers:p},fragment:{module:g,entryPoint:`fs`,targets:[a]},primitive:b,depthStencil:m,multisample:{count:o}}),u){let e=t.group?.(`under`),r=t.shader(`boat-glb-under`,u(zl(i,`opaque`,d)));t.add(`boat-glb-under`,{layout:n,vertex:{module:r,entryPoint:`vsW`,buffers:p},fragment:{module:r,entryPoint:`fs`,targets:[a]},primitive:b,depthStencil:m,multisample:{count:o}});let s={UM_SIDE:Le.over};t.add(`boat-glb-under-up`,{layout:n,vertex:{module:r,entryPoint:`vsW`,buffers:p,constants:s},fragment:{module:r,entryPoint:`fs`,targets:[a],constants:s},primitive:b,depthStencil:m,multisample:{count:o}}),e!=null&&t.group(e)}t.add(`boat-glb-glass`,{layout:n,vertex:{module:_,entryPoint:`vs`,buffers:p},fragment:{module:_,entryPoint:`fs`,targets:[{...a,blend:h}]},primitive:b,depthStencil:{format:s,depthWriteEnabled:!1,depthCompare:`greater`},multisample:{count:o}}),t.add(`boat-glb-cabin`,{layout:n,vertex:{module:v,entryPoint:`vs`,buffers:p},fragment:{module:v,entryPoint:`fs`,targets:[a]},primitive:b,depthStencil:m,multisample:{count:o}}),t.add(`boat-glb-portal`,{layout:n,vertex:{module:y,entryPoint:`vs`,buffers:p},fragment:{module:y,entryPoint:`fs`,targets:[{...a,writeMask:0}]},primitive:b,depthStencil:m,multisample:{count:o}});let x={phase:`idle`,bytes:0,wireBytes:0,files:0,queued:0,uploadMsMax:0,uploadFrames:0,buildMs:0,decodeMs:0,startMs:null,residentMs:null,error:null,triangles:null,materials:0,images:0},S=null,C=null,w=[],T=null,E=null,D={near:!0,detail:!0},O=()=>performance.now();function k(t,n){let r=GPUBufferUsage.COPY_DST,i=(t,n,i)=>e.createBuffer({label:t,size:Math.max(16,Math.ceil(n.byteLength/4)*4),usage:i|r});C={pos:i(`glb-pos`,t.position,GPUBufferUsage.VERTEX),nrm:i(`glb-nrm`,t.normal,GPUBufferUsage.VERTEX),uv:i(`glb-uv`,t.uv,GPUBufferUsage.VERTEX),col:i(`glb-col`,t.color,GPUBufferUsage.VERTEX),mat:i(`glb-mat`,t.mat,GPUBufferUsage.VERTEX),idx:i(`glb-idx`,t.index,GPUBufferUsage.INDEX),mats:i(`glb-mats`,t.materials,GPUBufferUsage.STORAGE)};let a=Math.max(1,t.images.filter(e=>e.array===`C`).length),o=Math.max(1,t.images.filter(e=>e.array===`D`).length),s=Math.floor(Math.log2(Math.max(...Ol)))+1;C.texC=e.createTexture({label:`glb-texC`,size:[Ol[0],Ol[1],a],format:`rgba8unorm-srgb`,mipLevelCount:s,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),C.texD=e.createTexture({label:`glb-texD`,size:[Ol[0],Ol[1],o],format:`rgba8unorm`,mipLevelCount:s,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),C.samp=e.createSampler({label:`glb-rep`,addressModeU:`repeat`,addressModeV:`repeat`,magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`,maxAnisotropy:8}),w=[];let c=(t,n)=>{let r=new Uint8Array(n.buffer,n.byteOffset,n.byteLength);for(let n=0;n<r.byteLength;n+=Dl){let i=Math.min(Dl,r.byteLength-n);w.push({bytes:i,run:()=>{let a=i+3&-4;if(a===i)e.queue.writeBuffer(t,n,r,n,i);else{let o=new Uint8Array(a);o.set(r.subarray(n,n+i)),e.queue.writeBuffer(t,n,o)}}})}};c(C.mats,t.materials),c(C.idx,t.index),c(C.pos,t.position),c(C.nrm,t.normal),c(C.uv,t.uv),c(C.col,t.color),c(C.mat,t.mat),t.images.forEach((t,r)=>{let i=n[r];w.push({bytes:Ol[0]*Ol[1]*4,run:()=>{let n=t.array===`C`?C.texC:C.texD;i.forEach((r,i)=>{e.queue.copyExternalImageToTexture({source:r,flipY:!1},{texture:n,mipLevel:i,origin:[0,0,t.layer],premultipliedAlpha:!1},[r.width,r.height,1]),r.close?.()})}})}),x.queued=w.length}function A(){T=e.createBindGroup({label:`glb`,layout:c,entries:[{binding:0,resource:{buffer:C.mats}},{binding:1,resource:C.texC.createView({dimension:`2d-array`})},{binding:2,resource:C.texD.createView({dimension:`2d-array`})},{binding:3,resource:C.samp}]}),x.phase=`resident`,x.residentMs=O()}function j(e){S=e.set,x.buildMs=e.buildMs,x.decodeMs=e.decodeMs,x.wireBytes=e.wireBytes,x.files=e.files,x.triangles=S.triangles,x.materials=S.materialNames.length,x.images=S.images.length,x.bytes=[`position`,`normal`,`uv`,`color`,`mat`,`index`,`materials`].reduce((e,t)=>e+S[t].byteLength,0),k(S,e.bitmaps),x.phase=`uploading`}let M=(e,t)=>new Promise((n,r)=>{E=new Worker(new URL(new URL(`worker-D9X2VeYU.js`,import.meta.url).href,``+import.meta.url),{type:`module`,name:`velia-boat`}),E.onmessage=e=>{E.terminate(),E=null,e.data.error?r(Error(e.data.error)):n(e.data)},E.onerror=e=>{E?.terminate(),E=null,r(Error(e.message??`boat worker`))},E.postMessage({urls:e,...t,texSize:Ol})}),N=!0,P={get ready(){return N&&x.phase===`resident`},get queued(){return w.length},get set(){return S},stats:x,lod:D,async start(e,t,n=null,r=!1){n&&!r&&await n,N=!n,x.phase=`fetching`,x.startMs=O();let i=M(e,t).then(j,e=>{x.phase=`failed`,x.error=String(e?.message??e),l.push(`boat models: ${x.error}`)}),[a]=await Promise.all([n??!0,i]);N=a},async loadAll(e,t){for(await P.start(e,t);w.length;)P.pump(1/0)},pump(e=Dl){if(!w.length)return;let t=O(),n=0;for(;w.length&&(n===0||n+w[0].bytes<=e);){let e=w.shift();e.run(),n+=e.bytes}x.uploadFrames++,x.uploadMsMax=Math.max(x.uploadMsMax,O()-t),x.queued=w.length,w.length||A()},updateLod(e){D.near=D.near?e<kl.nearM*(1+kl.hyst):e<kl.nearM*(1-kl.hyst),D.detail=D.detail?e<kl.detailM+kl.band:e<kl.detailM-kl.band},bindVB(e,t=!0){e.setVertexBuffer(0,C.pos),t&&(e.setVertexBuffer(1,C.nrm),e.setVertexBuffer(2,C.uv),e.setVertexBuffer(3,C.col),e.setVertexBuffer(4,C.mat)),e.setIndexBuffer(C.idx,`uint32`)},range(e){return S.ranges[e]},staticRanges(e){return e.length=0,e.push(`always`),D.detail&&e.push(`detail`),e.push(D.near?`near`:`far`),e},get bg(){return T}};return P}var Wl=Object.freeze({main:Object.freeze([6,12]),jib:Object.freeze([5,10])}),Gl=Object.freeze({main:(Wl.main[0]+1)*(Wl.main[1]+1),jib:(Wl.jib[0]+1)*(Wl.jib[1]+1)}),Kl=Gl.main+Gl.jib,ql=Object.freeze({fixed:5,boom:6,node:7}),Jl=Object.freeze({hull:0,cloth:1,spar:2,deck:4,canvas:6,glass:7,cockpit:8});function Yl(e,t,n){return t.boomRad=Math.round((e.boomAngle??0)/.02)*.02,t.fill=Math.round((e.mainFill??1)*10)/10,t.draft=Math.round((e.mainDraft??1)*10)/10,n.sheetRad=Math.round((e.jibAngle??0)/.02)*.02,n.fill=Math.round((e.jibFill??1)*10)/10,n.draft=Math.round((e.jibDraft??1)*10)/10,n.backed=+!!e.jibBacked,t}function Xl(e){let t=(e,t,n)=>Math.round((e??t)/n)+512;return(((((t(e.boomAngle,0,.02)*1024+t(e.jibAngle,0,.02))*32+t(e.mainFill,1,.1))*32+t(e.jibFill,1,.1))*32+t(e.mainDraft,1,.1))*32+t(e.jibDraft,1,.1))*2+ +!!e.jibBacked}var Zl=()=>({main:{boomRad:0,fill:1,draft:1,reef:0},jib:{sheetRad:0,fill:1,draft:1,furl:0,backed:0}});function Ql(e=l){let t=la(e),n=t.P,{HULL:r}=e,i=[],a={},o=0,s=(e,t,n,r)=>{i.push(e[0],e[1],e[2],t[0],t[1],t[2],n,r)},c=(e,t,n,r,i,a=null,c=null,l=null)=>{let u=null;if(!a){let r=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],i=[n[0]-e[0],n[1]-e[1],n[2]-e[2]];u=[r[1]*i[2]-r[2]*i[1],r[2]*i[0]-r[0]*i[2],r[0]*i[1]-r[1]*i[0]];let a=Math.hypot(...u)||1;u=u.map(e=>e/a)}s(e,a??u,r,i),s(t,c??u,r,i),s(n,l??u,r,i),o++},u=(e,t,n,r=!0,i=null)=>{let a=e.length,o=e[0].length,s=e.map(e=>e.map(()=>[0,0,0]));for(let t=0;t+1<a;t++)for(let n=0;n+1<o;n++){let r=e[t][n],i=e[t][n+1],a=e[t+1][n+1],o=e[t+1][n],c=[a[0]-r[0],a[1]-r[1],a[2]-r[2]],l=[o[0]-i[0],o[1]-i[1],o[2]-i[2]],u=[c[1]*l[2]-c[2]*l[1],c[2]*l[0]-c[0]*l[2],c[0]*l[1]-c[1]*l[0]];for(let[e,r]of[[t,n],[t,n+1],[t+1,n+1],[t+1,n]])s[e][r][0]+=u[0],s[e][r][1]+=u[1],s[e][r][2]+=u[2]}for(let e of s)for(let t of e){let e=Math.hypot(...t)||1;t[0]/=e,t[1]/=e,t[2]/=e}for(let l of r?[1,-1]:[1]){let r=e=>[l*e[0],e[1],e[2]];for(let l=0;l+1<a;l++)for(let a=0;a+1<o;a++){let o=r(e[l][a]),u=r(e[l][a+1]),d=r(e[l+1][a+1]),f=r(e[l+1][a]),p=r(s[l][a]),m=r(s[l][a+1]),h=r(s[l+1][a+1]),g=r(s[l+1][a]),_=i?i(l,a):t;c(o,u,d,_,n,p,m,h),c(o,d,f,_,n,p,h,g)}}},d=new Set([n.yTransom,n.yStem,n.cockpit[0],n.cockpit[1],n.cockpit[1]+n.aftFaceRun,n.trunkFront,n.trunk[1]]);for(let e=0;e<14;e++){let t=e/13;d.add(n.yTransom+(n.yStem-n.yTransom)*(.5-.5*Math.cos(Math.PI*t)))}let f=[...d].sort((e,t)=>e-t).filter((e,t,n)=>t===0||e-n[t-1]>.05),p=[.12,.45,.8,1],m=e=>{let r=t.keel(e),i=t.sheer(e),a=t.halfBeamSheer(e),o=t.halfBeamWl(e),s=n.bilgeN;if(r<0&&o>.01){let e=[0,.55,1].map(e=>{let t=e*Math.PI/2;return[o*Math.sin(t)**(2/s),r*Math.cos(t)**(2/s)]});for(let t of p){let n=t*i;e.push([o+(a-o)*(Math.max(n,0)/i)**.7,n])}return e}return[0,.08,.2,.4,.62,.84,1].map(e=>{let t=r+(i-r)*e,n=(1-e)**(s/2);return[a*Math.sin(Math.acos(Math.min(1,n)))**(2/s),t]})},h=f.map(e=>m(e).map(([n,r])=>ua([n,t.raked(e,r),r]))),g=o;u(h,Jl.hull,ql.fixed),a.hull=o-g;let _=[0,.2,.42,.57,.8,1],v=f.map(e=>_.map(n=>ua([n*t.halfBeamSheer(e),t.raked(e,t.deck(e,n)),t.deck(e,n)]))),y=(e,t)=>{let r=.5*(f[e]+f[e+1]),i=.5*(_[t]+_[t+1]);return r<n.cockpit[1]&&i<(r<n.cockpitT?n.wellAft:n.wellFwd)+n.wellWall},b=o;u(v,Jl.deck,ql.fixed,!0,(e,t)=>y(e,t)?Jl.cockpit:Jl.deck);{let e=h[0],t=v[0],n=[...e,...t.slice(0,-1).reverse(),...t.slice(1).map(e=>[-e[0],e[1],e[2]]),...e.slice(1).reverse().map(e=>[-e[0],e[1],e[2]])],r=n.reduce((e,t)=>[e[0]+t[0]/n.length,e[1]+t[1]/n.length,e[2]+t[2]/n.length],[0,0,0]);for(let e=0;e<n.length;e++)c(r,n[(e+1)%n.length],n[e],Jl.hull,ql.fixed)}a.deck=o-b;let x=o;u([[.63,2.2],[.82,2.26],[1,2.29],[1.38,2.31]].map(([e,t])=>[[-.95,2.12,e],[-.5,t-.02,e],[0,t,e],[.5,t-.02,e],[.95,2.12,e]]),Jl.canvas,ql.fixed,!1),a.cockpit=o-x;let S=Eo(fo(e)).S,C=[0,r.mastStepY,r.mastStepZ],w=o,T=(e,t,n,r,i,a=C)=>{let o=e=>Array.from({length:i},(t,o)=>{let s=o/i*2*Math.PI;return[a[0]+Math.cos(s)*n,a[1]+e,a[2]+Math.sin(s)*r]}),s=o(e),l=o(t);for(let e=0;e<i;e++){let t=(e+1)%i,n=e/i*2*Math.PI,r=t/i*2*Math.PI,a=[Math.cos(n),0,Math.sin(n)],o=[Math.cos(r),0,Math.sin(r)];c(s[e],s[t],l[t],Jl.spar,ql.fixed,a,o,o),c(s[e],l[t],l[e],Jl.spar,ql.fixed,a,o,a)}let u=[a[0],a[1]+t,a[2]];for(let e=0;e<i;e++)c(u,l[e],l[(e+1)%i],Jl.spar,ql.fixed)},E=(e,t,n,r)=>{let[i,a,o,s,l,u]=[e[0]-t[0]/2,e[0]+t[0]/2,e[1]-t[1]/2,e[1]+t[1]/2,e[2]-t[2]/2,e[2]+t[2]/2],d=(e,t,i,a)=>{c(e,t,i,n,r),c(e,i,a,n,r)};d([i,s,l],[i,s,u],[a,s,u],[a,s,l]),d([i,o,l],[a,o,l],[a,o,u],[i,o,u]),d([a,o,l],[a,s,l],[a,s,u],[a,o,u]),d([i,o,l],[i,o,u],[i,s,u],[i,s,l]),d([i,o,u],[a,o,u],[a,s,u],[i,s,u]),d([i,o,l],[i,s,l],[a,s,l],[a,o,l])};T(0,S.mastTop,.08,.05,6),E([C[0],C[1]+S.mastTop+.2,C[2]],[.06,.4,.06],Jl.spar,ql.fixed);for(let e of S.spreaders)E([C[0],C[1]+e.y,C[2]],[2*e.len,.035,.05],Jl.spar,ql.fixed);a.spars=o-w;let D=o;E([0,0,S.boom.length/2-.02],[S.boom.width,S.boom.depth,S.boom.length+.04],Jl.spar,ql.boom);{let e=S.boom.length-.25,t=.35;for(let[n,r,i]of[[.18,.53,.12],[.53,e-t,.2],[e-t,e,.12]])E([0,S.boom.depth/2+i/2,(n+r)/2],[.24,i,r-n],Jl.canvas,ql.boom)}a.boom=o-D;let O=o,k=0;for(let[e,t]of[Wl.main,Wl.jib]){let n=(n,r)=>[k+r*(e+1)+n,n/e,r/t];for(let r=0;r<t;r++)for(let t=0;t<e;t++){let e=n(t,r),i=n(t+1,r),a=n(t,r+1),c=n(t+1,r+1);for(let t of[e,i,c,e,c,a])s(t,[0,0,0],Jl.cloth,ql.node);o+=2}k+=(e+1)*(t+1)}return a.sails=o-O,{verts:new Float32Array(i),triangles:o,parts:a,pin:[0,S.gooseneck,S.goosenZ],step:C}}var $l=()=>({main:Wc(...Wl.main),jib:Wc(...Wl.jib),desc:Zl()});function eu(e,t,n,r){let i=t;for(let[t,a,o]of[[r.main,us,n.main],[r.jib,vs,n.jib]]){qc(t,a,o);for(let n=0;n<t.n;n++)e[i]=t.position[3*n],e[i+1]=t.position[3*n+1],e[i+2]=t.position[3*n+2],e[i+3]=t.metric[2*n],e[i+4]=t.normal[3*n],e[i+5]=t.normal[3*n+1],e[i+6]=t.normal[3*n+2],e[i+7]=t.metric[2*n+1],i+=8}return i}var tu=Math.PI/180,nu=e=>(e=(e+Math.PI)%(2*Math.PI),(e<0?e+2*Math.PI:e)-Math.PI),ru=e=>[16,8,0].map(t=>{let n=(e>>t&255)/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4}),iu=Object.freeze({lift:[1,6],lee:[13,21],curl:[14,21],jib:Object.freeze({u:.15,v:[.25,.5,.75],L:.42,diam:.045,off:.015}),leech:Object.freeze({v:Io.battens.slice(-3),L:.5,diam:.05}),vane:Object.freeze({head:.175,tail:.205,fin:.078,tabs:32,tabL:.12,omega:5,zeta:.55}),segs:6,screen:Object.freeze({yarnPx:30,yarnWPx:3.5,minWPx:3,cap:4.5,capW:5}),navy:ru(2244472),amber:ru(14260779),cream:ru(15722194),graphite:ru(2764081)}),au=.06,ou=(e,t,n)=>{let r=2*Math.PI;return Math.sin((e*2.2-n*3.1)*r+t*5)*.6+Math.sin((e*3.7-n*4.3)*r+t*2+1.3)*.4},su=(e,t)=>t*(1-r(0,.35,e))*.6+r(.4,1,t)*(e*.7+.3);function cu(e,t=!1){if(t)return{windward:.6,leeward:.6};let n=e/tu;return{windward:1-r(iu.lift[0],iu.lift[1],n),leeward:r(iu.lee[0],iu.lee[1],n)}}function lu(e,t=1){let n=e/tu,i=1-o(t,0,1);return{curl:r(iu.curl[0],iu.curl[1],n)*(1-r(.3,.9,i)),flap:r(.2,.9,i)}}function uu(e,t={jib:[{},{},{}],leech:[{},{},{}]}){let n=[e.jibLowAoA??e.jibAoA??0,e.jibAoA??0,e.jibTopAoA??e.jibAoA??0],r=[e.mainLowAoA??e.mainAoA??0,e.mainAoA??0,e.mainTopAoA??e.mainAoA??0],i=[e.mainLowFill??e.mainFill??1,e.mainFill??1,e.mainTopFill??e.mainFill??1];for(let a=0;a<3;a++){let o=cu(n[a],!!e.jibBacked),s=lu(r[a],i[a]);t.jib[a].windward=o.windward,t.jib[a].leeward=o.leeward,t.leech[a].curl=s.curl,t.leech[a].flap=s.flap}return t}var du=e=>e.apparentWind?.angle??0,fu=()=>[0,0,0],pu=(e,t,n,r=null)=>({points:Array.from({length:e},fu),diameterM:-t,d0:t,taper:r,color:n,...r?{diams:Array.from({length:e},(n,i)=>-t*(r[0]+(r[1]-r[0])*i/(e-1)))}:{}}),mu=(e,t)=>{let n=e.d0*t;if(e.diameterM=-n,e.diams){let t=e.diams.length,r=e.taper;for(let i=0;i<t;i++)e.diams[i]=-n*(r[0]+(r[1]-r[0])*i/(t-1))}},hu=(e,t,n,r)=>n>0?o(t/(e*n),1,r):1,gu=(e,t,n,r)=>(e[0]=t,e[1]=n,e[2]=r,e),_u=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return e[0]/=t,e[1]/=t,e[2]/=t,e},vu=(e,t,n)=>gu(e,t[1]*n[2]-t[2]*n[1],t[2]*n[0]-t[0]*n[2],t[0]*n[1]-t[1]*n[0]);function yu(e){let t=e.S,n=iu.segs+1,i=[],a=[];for(let e=0;e<3;e++)for(let t of[-1,1])i.push({...pu(n,iu.jib.diam,t<0?iu.navy:iu.amber,[1,.7]),face:t,h:e,phase:e*1.7+(t>0?.9:0)});for(let e=0;e<3;e++)a.push({...pu(n,iu.leech.diam,iu.amber,[1,.7]),h:e,phase:e*2.3+.4});let s=[0,t.mastTop+.42,-.3],c=pu(2,.004,iu.graphite),l=pu(2,.009,iu.graphite),u=pu(2,.04,iu.graphite,[.1,1]),d=pu(2,iu.vane.fin,iu.cream,[.45,1]),f=[pu(2,.007,iu.cream),pu(2,.007,iu.cream)],p=[c,l,u,d,f[0],f[1]],m=[],h=uu({}),g={angle:0,rate:0,t:null},_=0,v=1,y={yarn:1,yarnW:1,leech:1,leechW:1,vane:1},b=fu(),x=fu(),S=fu(),C=fu(),w=fu(),T=fu();function E(e,t,n,r,i,{lift:a=0,yaw:o=0,flap:s=.05,hang:c=0,f:l=2,phase:u=0,t:d=0}){vu(S,r,n);let f=e.points,p=2*Math.PI/(.6*i),m=i/(f.length-1),h=t[0],g=t[1],_=t[2];gu(f[0],h,g,_);for(let e=1;e<f.length;e++){let t=e/(f.length-1),v=a*t,y=o*t,b=Math.cos(v),x=Math.sin(v),T=Math.cos(y),E=Math.sin(y);C[0]=n[0]*b*T+r[0]*x+S[0]*b*E,C[1]=n[1]*b*T+r[1]*x+S[1]*b*E,C[2]=n[2]*b*T+r[2]*x+S[2]*b*E;let D=c*t;C[0]+=w[0]*D,C[1]+=w[1]*D,C[2]+=w[2]*D,_u(C),h+=C[0]*m,g+=C[1]*m,_+=C[2]*m;let O=Math.sin(p*t*i-2*Math.PI*l*d+u)*s*i*t;gu(f[e],h+r[0]*O,g+r[1]*O,_+r[2]*O)}}function D(e,t,n,i,a,o){let s=e.g,c=Math.round(t*s.nu),l=Math.round(n*s.nv),u=l*(s.nu+1)+c,d=c/s.nu,f=l/s.nv,p=e.luff+(e.luffTop-e.luff)*r(.3,.75,f),m=Math.max(s.metric[2*u]/Math.max(d,.001),.05);v=m;let h=su(d,p)*au*m*ou(d,f,i);gu(x,s.normal[3*u],s.normal[3*u+1],s.normal[3*u+2]);let g=a*(Math.sign(x[0])||1);return gu(T,s.position[3*u]+x[0]*(h+g*o),s.position[3*u+1]+x[1]*(h+g*o),s.position[3*u+2]+x[2]*(h+g*o)),x[0]*=g,x[1]*=g,x[2]*=g,gu(b,s.tanU[3*u],s.tanU[3*u+1],s.tanU[3*u+2]),T}return{lines:m,TELL:iu,vaneAt:s,get jibLines(){return _},get states(){return h},get vaneAngle(){return g.angle},get grow(){return y},update(e,t,n,{instant:S=!1,ppm:C=0,viewH:T=720}={}){let O=iu.screen,k=o(T/720,.75,1.5),A=Math.max(O.minWPx,O.yarnWPx*k);y.yarn=hu(iu.jib.L,O.yarnPx*k,C,O.cap),y.yarnW=Math.max(y.yarn,hu(iu.jib.diam,A,C,O.capW)),y.leech=hu(iu.leech.L,O.yarnPx*k,C,O.cap),y.leechW=Math.max(y.leech,hu(iu.leech.diam,A,C,O.capW)),uu(e,h);let j=e.kdWild>0?Math.min(1,e.kdWild):0;if(j>0)for(let e of[h.jib,h.leech])for(let t of e)`windward`in t&&(t.windward=Math.max(t.windward,j),t.leeward=Math.max(t.leeward,j)),`flap`in t&&(t.flap=Math.max(t.flap,j));m.length=0,_=0;let M=e.heel??0,N=e.pitch??0;gu(w,Math.sin(M)*Math.cos(N),-Math.cos(M)*Math.cos(N),Math.sin(N));let P=e.apparentWind?.speed??0,F=.9+.55*P,I=o(P/2.5,0,1),L=o(2.3/(P*P+2.3),0,1),R=Math.sign(e.jibAngle??0)||-Math.sign(e.apparentWind?.angle??1)||1;if(n.jib?.shown)for(let e of i){let i=h.jib[e.h],a=e.face!==R,o=D(n.jib,iu.jib.u,iu.jib.v[e.h],t,e.face,iu.jib.off),s=a?i.windward:i.leeward,c=Math.sin(2*Math.PI*.7*t+e.phase*3.1)*1.2+Math.sin(2*Math.PI*1.9*t+e.phase)*.6;mu(e,y.yarnW);let l=Math.min(iu.jib.L*y.yarn,Math.max(iu.jib.L,.6*(1-iu.jib.u)*v));E(e,o,b,x,l,a?{lift:s*1.5,yaw:s*c*.9,flap:.03+.14*s,hang:L*(1-s)*.8,f:F,phase:e.phase,t}:{lift:s*(.5+.9*r(.6,1,s)),yaw:s*c*1.1-s*.6,flap:.03+.1*s,hang:Math.max(L,.75*s),f:F*(1-.5*s),phase:e.phase,t}),m.push(e),_++}if(n.main?.shown)for(let e of a){let r=h.leech[e.h],i=D(n.main,1,iu.leech.v[e.h],t,R,.004),a=Math.sin(2*Math.PI*.8*t+e.phase*2.7)+.5*Math.sin(2*Math.PI*2.1*t+e.phase);mu(e,y.leechW),E(e,i,b,x,iu.leech.L*y.leech,{lift:r.curl*2.3,yaw:(r.curl*.5+r.flap*.9)*a,flap:.04+.08*r.curl+.12*r.flap,hang:L*(1-r.curl)*.8*I+(1-I)*.6,f:F,phase:e.phase,t}),m.push(e)}let ee=du(e)+(j>0?j*(1.4*Math.sin(2*Math.PI*.9*t)+.8*Math.sin(2*Math.PI*2.3*t+1.7)):0);if(S||g.t==null||!(t-g.t>=0)||t-g.t>.5)g.angle=ee,g.rate=0;else{let{omega:e,zeta:n}=iu.vane,r=t-g.t;for(;r>1e-6;){let t=Math.min(r,1/120);g.rate+=(e*e*nu(ee-g.angle)-2*n*e*g.rate)*t,g.angle=nu(g.angle+g.rate*t),r-=t}}g.t=t;let z=y.vane,B=Math.sin(g.angle),te=-Math.cos(g.angle),V=s,H=iu.vane.head*z,U=iu.vane.tail*z,ne=V[1]+.03*z;for(let e of p)mu(e,z);gu(c.points[0],V[0],V[1],V[2]),gu(c.points[1],V[0],ne+.005,V[2]),gu(l.points[0],V[0]+B*H,ne,V[2]+te*H),gu(l.points[1],V[0]-B*U,ne,V[2]-te*U),gu(u.points[0],V[0]+B*H,ne,V[2]+te*H),gu(u.points[1],V[0]+B*(H-.05*z),ne,V[2]+te*(H-.05*z)),gu(d.points[0],V[0]-B*(U-.1*z),ne+.025*z,V[2]-te*(U-.1*z)),gu(d.points[1],V[0]-B*U,ne+.025*z,V[2]-te*U);for(let e=0;e<2;e++){let t=(e?1:-1)*iu.vane.tabs*tu;gu(f[e].points[0],V[0],V[1]+.01*z,V[2]),gu(f[e].points[1],V[0]+Math.sin(t)*iu.vane.tabL*z,V[1]+.01*z,V[2]+Math.cos(t)*iu.vane.tabL*z)}return m.push(c,f[0],f[1],l,u,d),m}}}var bu=[0,.1,.2,.25,.35,.4,.45,.5,.55,.6,.65,.7,.75,.8],xu=[1.501,1.497,1.483,1.477,1.428,1.411,1.399,1.386,1.364,1.347,1.304,1.228,1.176,1.098],Su=(e,t,n)=>{if(n<=e[0])return t[0];for(let r=1;r<e.length;r++)if(n<=e[r])return t[r-1]+(t[r]-t[r-1])*(n-e[r-1])/(e[r]-e[r-1]);return t[t.length-1]},Cu=Object.freeze({sole:.4905,seat:.9885,stern:.8905,seatX:[1.1,1.245],seatZ:[1.99,3.31],soleX:e=>e<2?.7:.97,cabinTop:e=>Su(bu,xu,e)+.004,seatFront:e=>.99+.11*(Math.min(.98,Math.max(.48,e))-.48)/.5,aftFace:e=>Su([.48,.6,.8,1,1.14,1.4],[1.4,1.37,1.335,1.28,1.25,1.25],e),deckY(e,t){let n=Math.abs(e);return t>=1.4&&t<=3.6&&n<=this.soleX(t)?this.sole:t>=this.seatZ[0]&&t<=this.seatZ[1]&&n>=this.seatX[0]&&n<=this.seatX[1]?this.seat:t>=-.8&&t<=1.22&&n<=.8?this.cabinTop(n):t>=3.9&&t<=4.24&&n>=.66&&n<=1.12?this.stern:null}}),wu=Object.freeze({plain:0,white:1,red:2,blue:3,green:4,black:5,gold:6}),Tu=Object.freeze({jibSheet:Po(2503244),mainHal:Po(10125650),jibHal:Po(2635088),sheet:Po(14867920),whiteLine:Po(15131352),dock:Po(14275782),furl:Po(14210768),whipping:Po(1842464)}),Eu=Object.freeze({fender:.008,dock:.012,sheet:.012,halyard:.009,control:.008,mainsheet:.01,furl:.008}),Du=Object.freeze({sides:8,step:.02,bend:.009}),Ou=e=>{let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}};function ku(e,t=.016,n=.008){if(e.length<2)return e.map(e=>e.slice());let r=[e[0].map((t,n)=>2*t-e[1][n]),...e,e[e.length-1].map((t,n)=>2*t-e[e.length-2][n])],i=[];for(let e=1;e+2<r.length;e++){let t=r[e-1],n=r[e],a=r[e+1],o=r[e+2],s=(e,t)=>Math.max(1e-6,Math.sqrt(Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2]))),c=0+s(t,n),l=c+s(n,a),u=l+s(a,o),d=Math.max(2,Math.ceil(Math.hypot(a[0]-n[0],a[1]-n[1],a[2]-n[2])/.004));for(let r=e===1?0:1;r<=d;r++){let e=c+(l-c)*r/d,s=[0,0,0];for(let r=0;r<3;r++){let i=(c-e)/(c-0)*t[r]+(e-0)/(c-0)*n[r],d=(l-e)/(l-c)*n[r]+(e-c)/(l-c)*a[r],f=(u-e)/(u-l)*a[r]+(e-l)/(u-l)*o[r],p=(l-e)/(l-0)*i+(e-0)/(l-0)*d,m=(u-e)/(u-c)*d+(e-c)/(u-c)*f;s[r]=(l-e)/(l-c)*p+(e-c)/(l-c)*m}i.push(s)}}let a=[i[0]],o=0;for(let e=1;e<i.length;e++){let r=i[e-1],s=i[e],c=Math.hypot(s[0]-r[0],s[1]-r[1],s[2]-r[2]),l=0;if(e+1<i.length){let t=i[e+1],n=[s[0]-r[0],s[1]-r[1],s[2]-r[2]],a=[t[0]-s[0],t[1]-s[1],t[2]-s[2]],o=Math.hypot(...n)||1,u=Math.hypot(...a)||1;l=Math.acos(Math.max(-1,Math.min(1,(n[0]*a[0]+n[1]*a[1]+n[2]*a[2])/(o*u))))/Math.max(c,1e-4)}let u=Math.max(n,Math.min(t,.12/Math.max(l,.001)));o+=c,(o>=u||e===i.length-1)&&(a.push(s),o=0)}return a}function Au(e,t,n,r,i,a,o,{trail:s=null,trailL:c=.25,flip:l=.9,wide:u=4}={}){let d=Ou(e),f=.01,p=1/o,m=[[t[0],t[1]]],h=t[0],g=t[1],_=n,v=0,y=d()<.5?1:-1,b=0,x=0;for(let e=0;e<a;e+=f){if(e>=x){d()<l*.35&&(y=-y);let t=o*(1.3+(u-1.3)*d());b=y/t,x=e+.25+.55*d()}let t=(h-r[0])/i[0],n=(g-r[1])/i[1],a=Math.hypot(t,n),s=b;if(a>.5){let e=Math.atan2(r[1]-g,r[0]-h)-_;for(;e>Math.PI;)e-=2*Math.PI;for(;e<-Math.PI;)e+=2*Math.PI;s=b+Math.sign(e)*Math.min(1,Math.abs(e))*(a-.5)*8*p}if(s=Math.max(-p,Math.min(p,s)),v+=(s-v)*.25,_+=v*f,h+=Math.cos(_)*f,g+=Math.sin(_)*f,Math.hypot((h-r[0])/i[0],(g-r[1])/i[1])>1.25){let e=1.25/Math.hypot((h-r[0])/i[0],(g-r[1])/i[1]);h=r[0]+(h-r[0])*e,g=r[1]+(g-r[1])*e}Math.round(e/f)%2==0&&m.push([h,g])}for(let e=0;e<c;e+=.02){if(s){let e=Math.atan2(s[1]-g,s[0]-h)-_;for(;e>Math.PI;)e-=2*Math.PI;for(;e<-Math.PI;)e+=2*Math.PI;_+=Math.max(-p*.02,Math.min(p*.02,e*.3))}h+=Math.cos(_)*.02,g+=Math.sin(_)*.02,m.push([h,g])}return m}function ju(e,t,n,r,i,a,o,{bias:s=[0,0],trail:c=null,trailL:l=.3}={}){let u=Ou(e),d=.01,f=[[t[0],t[1]]],p=()=>{let e=0;for(let t=0;t<4;t++)e+=u();return(e-2)*1.732},m=t[0],h=t[1],g=n,_=0,v=u()<.5?1:-1,y=Math.log(o*2.2),b=0,x=s[0]*.04,S=s[1]*.04,C=Math.log(o*1.05),w=Math.log(Math.min(i[0],i[1])*.5),T=0;for(let e=0;e<a;e+=d){y+=(-(y-Math.log(o*2.4))*1.5+p()*1.6)*d,y=Math.max(C,Math.min(w,y)),u()<d*.55&&(v=-v),b<=0&&u()<d*.4&&(b=.08+.18*u());let t=b>0?0:v/Math.exp(y);b-=d,_+=(t-_)*.19999999999999998;let n=(m-r[0])/i[0],a=(h-r[1])/i[1],c=.5+2.5*Math.max(0,Math.hypot(n,a)-.6);x+=(p()*.06-n*c+s[0]*.02-x*.8)*d*3,S+=(p()*.06-a*c+s[1]*.02-S*.8)*d*3,g+=_*d,m+=(Math.cos(g)+x)*d,h+=(Math.sin(g)+S)*d;let l=Math.hypot((m-r[0])/i[0],(h-r[1])/i[1]);l>1.3&&(m=r[0]+(m-r[0])*1.3/l,h=r[1]+(h-r[1])*1.3/l,T++),Math.round(e/d)%2==0&&f.push([m,h])}f.guardHits=T;let E=0,D=1/o;for(let e=0;e<l;e+=.02){E+=(-E*4+p()*D*1.6)*.02;let e=E*.6;if(c){let t=Math.atan2(c[1]-h,c[0]-m)-g;for(;t>Math.PI;)t-=2*Math.PI;for(;t<-Math.PI;)t+=2*Math.PI;e+=t*4}_+=(Math.max(-D*.5,Math.min(D*.5,e))-_)*.4,g+=_*.02,m+=Math.cos(g)*.02,h+=Math.sin(g)*.02,f.push([m,h])}return f}function Mu(e,t,n,r,{trailDir:i=0,trailL:a=.3}={}){let o=Ou(e),s=[],c=o()*6.28;for(let e=0;e<r;e++){let e=n*(.9+.2*o()),r=(o()-.5)*.03,i=(o()-.5)*.03,a=.85+.15*o(),l=o()*6.28;for(let n=0;n<36;n++){c+=2*Math.PI/36;let n=e*(1+.06*Math.sin(2*c+l));s.push([t[0]+r+Math.cos(c)*n,t[1]+i+Math.sin(c)*n*a])}}let l=s[s.length-1];for(let e=.03;e<=a;e+=.03){let t=e/a;s.push([l[0]+Math.cos(i)*e+Math.sin(t*3)*.02,l[1]+Math.sin(i)*e])}return s}function Nu(e,t,n=[],{slope:r=.55,skip:i=null,maxLift:a=5*t}={}){let o=e.length,s=new Float64Array(o),c=e.map(e=>e.lay!==!1&&e.length<4);for(let t=0;t<o;t++)s[t]=e[t][1];let l=[],u=Math.ceil(5*t/.01);for(let r=0;r<o;r++){if(!c[r]){l.push([e[r][0],s[r],e[r][2],t]);continue}let o=s[r],d=(n,i)=>{let a=n[0]-e[r][0],s=n[2]-e[r][2],c=Math.hypot(a,s),l=t+i;c<l&&(o=Math.max(o,n[1]+Math.sqrt(l*l-c*c)*.96))};for(let e=0;e<l.length-(i??u);e++)d(l[e],t);for(let e of n)d(e,e[3]);s[r]=Math.min(o,s[r]+a),l.push([e[r][0],s[r],e[r][2],t])}for(let t=0;t<2;t++){for(let t=1;t<o;t++)if(c[t]){let n=Math.hypot(e[t][0]-e[t-1][0],e[t][2]-e[t-1][2]);s[t]=Math.max(s[t],s[t-1]-r*n)}for(let t=o-2;t>=0;t--)if(c[t]){let n=Math.hypot(e[t][0]-e[t+1][0],e[t][2]-e[t+1][2]);s[t]=Math.max(s[t],s[t+1]-r*n)}}return e.map((e,t)=>[e[0],s[t],e[2]])}var Pu=(e,t,n,r=Cu)=>{let i=r.deckY(e,t);if(i==null)throw Error(`deck ropes: no surface at ${e.toFixed(3)}, ${t.toFixed(3)}`);let a=[e,i+n,t];return a.lay=!0,a},Fu=(e,t,n)=>{let r=[e,t,n];return r.lay=!1,r};function Iu(e,{R:t,y0:n,y1:r,jawY:i,jawR:a,outR:o,turns:s,outDir:c}){let l=[],u=c-Math.PI/2;for(;u<s*2*Math.PI+.6*Math.PI;)u+=2*Math.PI;let d=s*2*Math.PI,f=Math.ceil(u/(Math.PI/10));l.push(Fu(e[0]+t,(n+r)/2-.004,e[2]-.18),Fu(e[0]+t,n+.002,e[2]-.06));for(let o=0;o<=f;o++){let s=u*o/f,c=Math.min(1,s/d),p=s>d?(s-d)/(u-d):0,m=s<=d?t:t+(a-t)*Math.min(1,p*2.5),h=s<=d?n+(r-n)*c:r+(i-r)*Math.min(1,p*2.5);l.push(Fu(e[0]+Math.cos(s)*m,h,e[2]+Math.sin(s)*m))}let p=e[0]+Math.cos(u)*o,m=e[2]+Math.sin(u)*o;return l.push(Fu(p+Math.cos(c)*.03,i+.004,m+Math.sin(c)*.03)),l}function Lu({fenders:e=[]}={}){let t=Cu,n=[],r=[],i=Du,a=(e,a,o,s,c,l={})=>{let u=o/2,d=ku(Nu(a,u,r,l),i.step,i.bend);for(let e of d){let n=t.deckY(e[0],e[2]);n!=null&&e[1]<n+u&&e[1]>n-.05&&(e[1]=n+u)}n.push({name:e,pts:d,d:o,col:s,kind:c});for(let e of d)r.push([e[0],e[1],e[2],u])};for(let e of[1,-1]){let n=e>0?`S`:`P`;{let r=Ks.winch(e),i=Eu.sheet/2,o=Iu(r,{R:.055+i,y0:1.262,y1:1.322,jawY:1.352,jawR:.066,outR:.104,turns:3,outDir:Math.atan2(.75,-e*.66)}),s=2.785+.015*e,c=[Fu(e*1.272,1.205+i+.008,s-.02),Fu(e*(1.262-i),1.1,s),Pu(e*1.215,s+.01,i),Pu(e*1.15,s+.02,i),Fu(e*(t.seatFront(.93)-i*1.4),.93,s+.025),Fu(e*(t.seatFront(.75)-i*1.2),.75,s+.03),Fu(e*(t.seatFront(.56)-i*1.2),.56,s+.04),Pu(e*.955,s+.095,i)],l=ju(e>0?11:23,[e*.93,s+.12],Math.atan2(.6,-e*.8),[e*.72,3.2],[.19,.27],5.6,4*Eu.sheet,{bias:[e*.6,-.5],trail:e>0?[-.05,3.5]:[e*.5,3.52],trailL:e>0?.62:.3}).slice(1).map(([e,t])=>Pu(Math.max(-.955,Math.min(.955,e)),Math.max(2.86,Math.min(3.58,t)),i));a(`jibsheet-tail-${n}`,[...o,...c,...l],Eu.sheet,Tu.jibSheet,wu.white)}{let n=Ks.halyardWinch(e),r=Eu.halyard/2,i=Iu(n,{R:.047+r,y0:1.413,y1:1.44,jawY:1.487,jawR:.062,outR:.088,turns:2,outDir:Math.atan2(1,e*.25)}),o=Uu(e>0?5:9,[n[0]+e*.03,1.49,n[2]+.07],e,6,r,t);a(`${e>0?`main`:`jib`}-halyard-coil`,[...i,...o],Eu.halyard,e>0?Tu.mainHal:Tu.jibHal,wu.white)}for(let r of[1,2]){let i=Ks.organiser(e)[r],o=Ks.clutches(e)[r],s=Eu.control/2,c=e>0?r===1?wu.red:wu.green:r===1?wu.blue:wu.black,l=[];for(let e=0;e<=6;e++){let n=e/6,r=i[0]+(o[0]-i[0])*n,a=i[2]+.05+(o[2]-.07-i[2]-.05)*n;l.push(Fu(r,t.cabinTop(Math.abs(r))+s+.012+.008*Math.sin(Math.PI*n),a))}l.push(Fu(o[0],t.cabinTop(Math.abs(o[0]))+.032,o[2]-.04),Fu(o[0],t.cabinTop(Math.abs(o[0]))+.03,o[2]+.06));let u=[Fu(o[0]-e*.01,t.cabinTop(Math.abs(o[0])-.01)+s+.01,o[2]+.1)],d={x:e>0?[.345,.47]:[-.47,-.345],z:[1.03,1.19]},f=Au((e>0?31:37)+r*7,[o[0]-e*.04,o[2]+.14],Math.atan2(1,-e*.4),[(d.x[0]+d.x[1])/2,(d.z[0]+d.z[1])/2],[(d.x[1]-d.x[0])/2*.85,(d.z[1]-d.z[0])/2*.85],.95,4*Eu.control,{wide:1.8,trailL:.04});a(`clutch-tail-${n}${r}`,[...l,...u,...f.slice(1).map(([e,t])=>Pu(e,t,s))],Eu.control,Tu.whiteLine,c)}}{let n=Eu.dock/2;for(let e of[1,-1]){let t=Mu(e>0?81:83,[e*.9,4.06],.11,6,{trailDir:e>0?-.4:Math.PI+.4,trailL:.14});a(`dockline-coil-${e>0?`S`:`P`}`,t.map(([e,t])=>Pu(e,t,n)),Eu.dock,Tu.dock,wu.blue,{skip:12})}let r=[-.95,1.497+n,4.285],i=Uu(87,r,-1,5,n,t,()=>4.262,.68);a(`pushpit-coil`,[Fu(r[0]+.06,r[1]+.004,r[2]-.004),...i],Eu.dock,Tu.dock,wu.blue);let o=Ru,s=(1.78-o.a[1])/(o.b[1]-o.a[1]),c=o.a[2]+(o.b[2]-o.a[2])*s,l=o.r+n,u=[];for(let e=0;e<=28;e++){let t=e/28*4*Math.PI;u.push(Fu(Math.cos(t)*l,1.792-e*9e-4,c+Math.sin(t)*l))}let d=Uu(89,[0,1.75,c-.006],1,5,n,t,()=>c-.012,.95);a(`backstay-coil`,[...u,...d],Eu.dock,Tu.dock,wu.red);for(let[t,n]of[[0,.8],[1,1.02]]){let r=[];for(let e=0;e<=20;e++){let t=e/20*4*Math.PI;r.push(Fu(n+(e/20-.5)*.03,1.4845000000000002+Math.cos(t)*.0165,4.3+Math.sin(t)*.0165))}let i=1.3845-.03*t;a(`fender-line-${t}`,[...r,Fu(n,1.447,4.26),Fu(n,i,zu.z),Fu(n+.01,i-.01,zu.z+.005)],Eu.fender,Tu.whiteLine,wu.blue),e.push([n,i-.02,zu.z])}}{let e=Eu.furl/2,t=Hu.map(([t,n,r])=>Fu(t,n+e+.007,r)),a=Au(53,[-1.22,1.3],Math.PI*1.1,[-1.12,1.16],[.12,.15],1.4,4*Eu.furl,{wide:2.6,trailL:.06}).slice(1).map(([t,n])=>{let r=Fu(t,Bu(t,n)+e,n);return r.lay=!0,r}),o=ku(Nu([...t,Fu(Vu[0],Vu[1]+.012,Vu[2]-.01),Fu(Vu[0]+.05,Vu[1]+.006,Vu[2]-.07),...a],e,r),i.step,i.bend);n.push({name:`furling-line`,pts:o,d:Eu.furl,col:Tu.furl,kind:wu.red})}return n}var Ru=Object.freeze({a:Object.freeze([0,1.103,3.99]),b:Object.freeze([0,12.291,-.519]),r:.0035}),zu=Object.freeze({L:.36,R:.055,z:4.215,col:Object.freeze(Po(2042440)),mr:Object.freeze([0,.45])}),Bu=(e,t)=>.005+Su([-.5,0,.5,1,1.4],[.952,.952,.955,.958,.96],t)+(Math.abs(e)-1.2)*-.07,Vu=Object.freeze([-1.3,1.195,1.5]),Hu=Object.freeze([[-.02,1.13,-3.24],[-.12,1.075,-3.14],[-.34,1.04,-2.95],[-.52,1.016,-2.7],[-.7,.996,-2.35],[-.82,.978,-2],[-.95,.972,-1.55],[-1.07,.962,-1.1],[-1.17,.957,-.6],[-1.24,.954,-.1],[-1.27,.957,.4],[-1.28,.959,.9],[-1.285,.962,1.25],[-1.29,1.08,1.43]]);function Uu(e,t,n,r,i,a,o=e=>a.aftFace(e),s=1){let c=Ou(e),l=[];for(let e=0;e<r;e++){let r=(.3+.05*c()+.012*e)*s,a=.075+.02*c(),u=(c()-.5)*.05;for(let s=0;s<=22;s++){let c=2*Math.PI*s/22,d=t[1]-r*(1-Math.cos(c))/2*(1+.05*Math.sin(3*c+e)),f=n*(a*Math.sin(c)*(.5+.5*(1-Math.cos(c))/2)+u*(1-Math.cos(c))/2),p=o(d),m=Math.max(p+i+.004+e%3*.011,t[2]+.006*e)+.004*Math.sin(c*2+e);l.push(Fu(t[0]+f,d,m))}}return l.push(Fu(t[0]+n*.012,t[1]-.04,t[2]+.05),Fu(t[0]+n*.02,t[1]-.22,o(t[1]-.22)+i+.03)),l}function Wu(e,t,n,{prior:r=null}={}){let{pts:i,d:a,col:o,kind:s}=t,c=a/2,l=i.length;if(l<2)return 0;let u=i.map((e,t)=>{let n=i[Math.max(0,t-1)],r=i[Math.min(l-1,t+1)],a=[r[0]-n[0],r[1]-n[1],r[2]-n[2]],o=Math.hypot(...a)||1;return[a[0]/o,a[1]/o,a[2]/o]}),d=Math.abs(u[0][1])<.9?[0,1,0]:[1,0,0],f=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],p=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]};d=p(f(f(u[0],d),u[0]));let m=0,h=e.p.length/3,g=0;for(let e=1;e<l;e++)g+=Math.hypot(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1],i[e][2]-i[e-1][2]);for(let t=0;t<l;t++){if(t>0){m+=Math.hypot(i[t][0]-i[t-1][0],i[t][1]-i[t-1][1],i[t][2]-i[t-1][2]);let e=u[t][0]*d[0]+u[t][1]*d[1]+u[t][2]*d[2];d=p([d[0]-u[t][0]*e,d[1]-u[t][1]*e,d[2]-u[t][2]*e])}let a=f(u[t],d),l=m<.012||g-m<.012,_=Math.min(1,m/.004,(g-m)/.004)*.25+.75;for(let u=0;u<=n;u++){let f=2*Math.PI*u/n,p=Math.cos(f),h=Math.sin(f),g=[d[0]*p+a[0]*h,d[1]*p+a[1]*h,d[2]*p+a[2]*h],v=[i[t][0]+g[0]*c*_,i[t][1]+g[1]*c*_,i[t][2]+g[2]*c*_],y=1;r&&(y=r(v,g,c));let b=l?Tu.whipping:o;e.p.push(...v),e.n.push(...g),e.c.push(b[0]*y,b[1]*y,b[2]*y),e.m.push(-(1+m),(l?wu.plain:s)+u/n*.9)}if(t>0){let r=h+(t-1)*(n+1),i=h+t*(n+1);for(let t=0;t<n;t++)e.i.push(r+t,i+t+1,i+t,r+t,r+t+1,i+t+1)}}for(let[t,r]of[[0,-1],[l-1,1]]){let a=e.p.length/3,o=i[t];e.p.push(o[0]+u[t][0]*r*8e-4,o[1]+u[t][1]*r*8e-4,o[2]+u[t][2]*r*8e-4),e.n.push(u[t][0]*r,u[t][1]*r,u[t][2]*r),e.c.push(...Tu.whipping),e.m.push(-(1+(t?m:0)),0);let s=h+t*(n+1);for(let t=0;t<n;t++)r<0?e.i.push(a,s+t,s+t+1):e.i.push(a,s+t+1,s+t)}return m}function Gu(e){let t=Cu,n=new Map,r=.03,i=(e,t)=>`${Math.floor(e/r)},${Math.floor(t/r)}`;for(let t of e)for(let e of t.pts){let r=i(e[0],e[2]);(n.get(r)??n.set(r,[]).get(r)).push([e[0],e[1],e[2],t.d/2])}return(e,i,a)=>{let o=0,s=Math.max(0,-i[1]),c=t.deckY(e[0],e[2]);c!=null&&e[1]-c<4*a&&(o=Math.max(o,s*(1-(e[1]-c)/(4*a))*.9));let l=Math.floor(e[0]/r),u=Math.floor(e[2]/r);for(let t=-1;t<=1;t++)for(let r=-1;r<=1;r++)for(let s of n.get(`${l+t},${u+r}`)??[]){let t=s[0]-e[0],n=s[1]-e[1],r=s[2]-e[2],c=Math.hypot(t,n,r);if(c<1e-5||c>a+s[3]*2.2||c<s[3]*.6)continue;let l=(t*i[0]+n*i[1]+r*i[2])/c;l>.15&&(o=Math.max(o,l*(1-(c-s[3])/(s[3]*2+a))*.95))}return 1-Math.min(.8,Math.max(0,o))}}function Ku(e,[t,n,r],i=zu){let a=[];for(let e=0;e<=4;e++){let t=e/4*Math.PI/2;a.push([i.R*(1-Math.cos(t))*.7,i.R*Math.sin(t)])}a.push([i.L*.5,i.R*1.02]);for(let e=4;e>=0;e--){let t=e/4*Math.PI/2;a.push([i.L-i.R*(1-Math.cos(t))*.7,i.R*Math.sin(t)])}let o=e.p.length/3;for(let[o,s]of a)for(let a=0;a<=14;a++){let c=2*Math.PI*a/14,l=Math.cos(c),u=Math.sin(c);e.p.push(t+l*s,n-o,r+u*s);let d=s<i.R*.98?(o<i.L/2?.7:-.7)*(1-s/i.R):0,f=Math.hypot(l,d,u);e.n.push(l/f,d/f,u/f),e.c.push(...i.col),e.m.push(...i.mr)}for(let t=0;t+1<a.length;t++)for(let n=0;n<14;n++){let r=o+t*15+n,i=r+14+1;e.i.push(r,r+1,i,r+1,i+1,i)}}function qu(e){let[t,n,r]=Vu,i=Po(2105636),a=[0,.55],o=(t,n,r,o,s,c)=>{let l=[[t,r,s],[n,r,s],[n,o,s],[t,o,s],[t,r,c],[n,r,c],[n,o,c],[t,o,c]];for(let[t,n,r,o,s]of[[0,3,2,1,[0,0,-1]],[4,5,6,7,[0,0,1]],[0,4,7,3,[-1,0,0]],[1,2,6,5,[1,0,0]],[3,7,6,2,[0,1,0]],[0,1,5,4,[0,-1,0]]]){let c=e.p.length/3;for(let c of[t,n,r,o])e.p.push(...l[c]),e.n.push(...s),e.c.push(...i),e.m.push(...a);e.i.push(c,c+1,c+2,c,c+2,c+3)}};o(t-.026,t+.026,n-.004,n+.006,r-.045,r+.035),o(t-.024,t-.008,n+.006,n+.024,r-.03,r+.025),o(t+.008,t+.024,n+.006,n+.024,r-.03,r+.025)}function Ju(){let e=Du,t=[],n=Lu({fenders:t}),r={p:[],n:[],c:[],m:[],i:[]},i=Gu(n),a=0;for(let t of n)a+=Wu(r,t,e.sides,{prior:i});qu(r);for(let e of t)Ku(r,e);let o=r.p.length/3;return{position:new Float32Array(r.p),normal:new Float32Array(r.n),color:new Float32Array(r.c),mr:new Float32Array(r.m),index:o>65535?new Uint32Array(r.i):new Uint16Array(r.i),triangles:r.i.length/3,vertices:o,lengthM:a,pieces:n.map(e=>e.name),ropes:n,extras:1,contact:Xu(n)}}var Yu=Object.freeze({halfW:.026,k:.62,lift:.0012,fadeR:3});function Xu(e,t=Cu,n=Yu){let r={p:[],n:[],c:[],m:[],i:[]},i=[-1,-.5,-.28,0,.28,.5,1],a=[0,.3,.75,1,.75,.3,0],o=i.length;for(let s of e){let e=s.d/2,c=s.pts,l=c.length,u=r=>{let i=t.deckY(r[0],r[2]);if(i==null)return[0,0];let a=r[1]-e-i;return[a<-.02?0:n.k*Math.max(0,1-Math.max(0,a)/(n.fadeR*e)),i]},d=-1;for(let t=0;t<l;t++){let[s,f]=u(c[t]);if(s<=0){d=-1;continue}let p=c[Math.max(0,t-1)],m=c[Math.min(l-1,t+1)],h=m[0]-p[0],g=m[2]-p[2],_=Math.hypot(h,g)||1;h/=_,g/=_;let v=n.halfW+e*.5,y=r.p.length/3;for(let e=0;e<o;e++){r.p.push(c[t][0]-g*v*i[e],f+n.lift,c[t][2]+h*v*i[e]),r.n.push(0,1,0);let o=1-s*a[e];r.c.push(o,o,o),r.m.push(0,1)}if(d>=0)for(let e=0;e<o-1;e++)r.i.push(d+e,y+e,d+e+1,d+e+1,y+e,y+e+1);d=y}}let s=r.p.length/3;return{position:new Float32Array(r.p),normal:new Float32Array(r.n),color:new Float32Array(r.c),mr:new Float32Array(r.m),index:s>65535?new Uint32Array(r.i):new Uint16Array(r.i),triangles:r.i.length/3,vertices:s}}var Zu=Object.freeze({pileStart:Object.freeze([.04,.9]),legN:14,box:Object.freeze({x:Object.freeze([-.2,.18]),z:Object.freeze([.93,1.17])})});function Qu(e){let t=Cu,n=Eu.mainsheet/2,r=Du,i=(Gs(e)??1.62)+.075,a=Ks.traveller[2]+.06,o=Zu.pileStart,s=[];for(let r=0;r<Zu.legN;r++){let c=r/(Zu.legN-1),l=e+(o[0]-e)*c,u=a+(o[1]-a)*c,d=t.cabinTop(Math.abs(l))+n,f=i+(d-i)*c-.05*Math.sin(Math.PI*c)*(1-c);s.push([l,Math.max(d,f),u])}return{leg:s,pile:ku(Nu(Au(71,o,Math.PI/2,[(Zu.box.x[0]+Zu.box.x[1])/2,(Zu.box.z[0]+Zu.box.z[1])/2],[.16,.1],1.9,4*Eu.mainsheet,{trailL:.04}).slice(1).map(([e,t])=>Pu(e,t,n)),n,[]),r.step,r.bend)}}function $u(e=0){let t=Du,{leg:n,pile:r}=Qu(e),i={pts:[...n,...r.slice(1)],d:Eu.mainsheet,col:Tu.sheet,kind:wu.black},a={p:[],n:[],c:[],m:[],i:[]};Wu(a,i,t.sides,{prior:Gu([i])});let o=a.p.length/3;return{position:new Float32Array(a.p),normal:new Float32Array(a.n),color:new Float32Array(a.c),mr:new Float32Array(a.m),index:o>65535?new Uint32Array(a.i):new Uint16Array(a.i),triangles:a.i.length/3,vertices:o,carX:e}}function ed(e,t){let n=$u(t);return n.position.length===e.position.length&&(e.position.set(n.position),e.normal.set(n.normal),e.mr.set(n.mr),e.color.set(n.color),e.carX=t,!0)}var td=Math.PI/180,nd=`#EFE6D2`,rd=`#0d131b`,id=Object.freeze({card:Object.freeze({at:Object.freeze([0,1.305,2.45]),r:.072}),lubber:Object.freeze({size:Object.freeze([.004,.003,.016]),dy:.002,rK:.96}),display:Object.freeze({at:Object.freeze([0,1.335,2.33]),w:.12,h:.06,tiltDeg:25,bezel:.016,depth:.022,faceZ:.0115}),hz:10,dampS:Object.freeze([1,2.5]),moveDeg:1.5,moveKn:.08,cardEmissive:Object.freeze([1,.36,.22]),cardEmissiveK:.1,cardRoughness:.85,bezelColor:1711910,bezelRoughness:.5,lubberColor:15722194,lubberRoughness:.6,texSize:Object.freeze({card:256,display:Object.freeze([256,128])})}),ad=.514444,od=`Jost, Helvetica Neue, sans-serif`;function sd(e,t){let n=t/2,r=n,i=n;e.clearRect(0,0,t,t),e.fillStyle=rd,e.beginPath(),e.arc(r,i,n,0,2*Math.PI),e.fill(),e.strokeStyle=nd,e.lineCap=`butt`;for(let a=0;a<360;a+=5){let o=a*td,s=a%30==0,c=a%10==0;e.lineWidth=s?t*.012:t*.006,e.globalAlpha=s?.95:c?.7:.4;let l=n*(s?.8:c?.86:.9),u=n*.97;e.beginPath(),e.moveTo(r+Math.sin(o)*l,i-Math.cos(o)*l),e.lineTo(r+Math.sin(o)*u,i-Math.cos(o)*u),e.stroke()}e.globalAlpha=1,e.fillStyle=nd,e.textAlign=`center`,e.textBaseline=`middle`;for(let a=0;a<360;a+=30){let o=a*td,s=n*.66,c=r+Math.sin(o)*s,l=i-Math.cos(o)*s,u={0:`N`,90:`E`,180:`S`,270:`W`}[a];e.font=`${u?400:300} ${Math.round(t*(u?.13:.095))}px ${od}`,e.save(),e.translate(c,l),e.rotate(o),e.fillText(u??String(a/10),0,0),e.restore()}}function cd(e,t,n,{awaDeg:r=0,kn:i=0,trend:a=null}={},o=_.day){e.clearRect(0,0,t,n),e.fillStyle=o.bg,e.fillRect(0,0,t,n);let s=n*.4,c=n*.5,l=n*.5;e.strokeStyle=o.dim,e.lineWidth=n*.018,e.beginPath(),e.arc(c,l,s,0,2*Math.PI),e.stroke();for(let t=0;t<360;t+=30){let r=t*td,i=t===45||t===315||t===0;e.lineWidth=n*(i?.03:.015),e.globalAlpha=i?.9:.5,e.beginPath(),e.moveTo(c+Math.sin(r)*s*(i?.74:.84),l-Math.cos(r)*s*(i?.74:.84)),e.lineTo(c+Math.sin(r)*s,l-Math.cos(r)*s),e.stroke()}e.globalAlpha=1,e.fillStyle=o.dim,e.beginPath(),e.moveTo(c,l-s*.42),e.quadraticCurveTo(c+s*.16,l,c+s*.12,l+s*.4),e.lineTo(c-s*.12,l+s*.4),e.quadraticCurveTo(c-s*.16,l,c,l-s*.42),e.fill();let u=r*td;if(e.strokeStyle=o.ink,e.lineWidth=n*.04,e.lineCap=`round`,e.beginPath(),e.moveTo(c+Math.sin(u)*s*.55,l-Math.cos(u)*s*.55),e.lineTo(c+Math.sin(u)*s*.97,l-Math.cos(u)*s*.97),e.stroke(),e.fillStyle=o.ink,e.textAlign=`right`,e.textBaseline=`alphabetic`,e.font=`300 ${Math.round(n*.62)}px ${od}`,e.fillText(i.toFixed(1),t*.8,n*.66),e.font=`300 ${Math.round(n*.2)}px ${od}`,e.globalAlpha=.6,e.fillText(`kn`,t*.95,n*.66),e.globalAlpha=1,a?.kind){let r=a.kind===`lift`,i=n*(.1+.07*(a.level??0)),s=t*.43,c=n*.83;e.strokeStyle=o.ink,e.lineWidth=n*.035,e.lineJoin=`round`,e.lineCap=`round`,e.globalAlpha=.55+.4*(a.level??0),e.beginPath(),e.moveTo(s-i,c+(r?i*.55:-i*.55)),e.lineTo(s,c+(r?-i*.55:i*.55)),e.lineTo(s+i,c+(r?i*.55:-i*.55)),e.stroke(),e.font=`300 ${Math.round(n*.16)}px ${od}`,e.textAlign=`left`,e.fillStyle=o.ink,e.fillText(r?`LIFT`:`HDR`,s+i*1.5,c+n*.055),e.globalAlpha=1}}function ld(e,t,n=id){let r=Math.cos(t),i=Math.sin(t),[a,o,s]=n.card.at;return e.set([r,0,-i,0,-i,0,-r,0,0,1,0,0,a,o,s,1]),e}function ud(e,t=id){let n=t.display.tiltDeg*td,r=Math.cos(n),i=Math.sin(n),[a,o,s]=t.display.at;return e.set([1,0,0,0,0,r,i,0,0,-i,r,0,a,o,s,1]),e}function dd({pro:e=!1}={}){let t=id,n=!1,r=1,i=0,a={awa:NaN,kn:NaN,trend:null},o=0,s=null,c=null,l=new u,d=null,f={cardAngle:0,redraw:!1,values:{awaDeg:0,kn:0,trend:null},palette:_.day},p={pro:e,get night(){return n},get gain(){return r},get cardEmissive(){return i},get trend(){return d},get kn(){return c},light(e={}){r=g(e);let s=S(e.elevDeg),c=s>=.5;return i=t.cardEmissiveK*s*Math.min(1,e.exposureComp??1),c!==n&&(n=c,a={awa:NaN,kn:NaN,trend:null},o=1e9),p},update(e,r=0){f.redraw=!1,f.cardAngle=e.heading??0;let i=s==null?1:Math.max(0,r-s);s=r,o+=i;let u=(e.sog??0)/ad,m=t.dampS[0]+(t.dampS[1]-t.dampS[0])*Math.min(1,Math.max(0,e.groove??0));if(c=c==null?u:c+(u-c)*(1-Math.exp(-Math.min(i,1)/m)),o<1/t.hz)return f;let h=o;o=0;let g=e.trueWind?.angle??0;d=l.update(Math.min(h,1),((e.heading??0)+g)/td,g);let _=(e.apparentWind?.angle??0)/td,v=c,y=p.pro&&d.kind?`${d.kind}${Math.round(d.level*4)}`:null;return Math.abs(_-a.awa)<t.moveDeg&&Math.abs(v-a.kn)<t.moveKn&&y===a.trend||(a={awa:_,kn:v,trend:y},f.redraw=!0,f.values={awaDeg:_,kn:v,trend:p.pro?d:null},f.palette=x(n)),f}};return p}var fd=2.2,pd=.92/.18*3/3.5/_e.illuminance,md=2,hd=id.texSize.card,gd=Math.log2(hd)+1,_d=e=>C(6,90)/C(6,e),vd=e=>`diagnostic(off, derivative_uniformity);
${e}
@group(3) @binding(0) var tInst: texture_2d_array<f32>;
@group(3) @binding(1) var sInst: sampler;
const FACE_UNIT = ${pd.toFixed(6)}; const EMI = vec3f(${id.cardEmissive.join(`, `)}); const ROUGH = ${id.cardRoughness};
struct V { @builtin(position) pos: vec4f, @location(0) world: vec3f, @location(1) n: vec3f, @location(2) uv: vec2f }
@vertex fn vs(@location(0) p: vec3f, @location(1) n: vec3f, @location(2) uv: vec2f) -> V {
  let w = M.m * vec4f(p, 1.0);
  var o: V; o.pos = F.viewProj * w; o.world = w.xyz; o.n = (M.n * vec4f(n, 0.0)).xyz; o.uv = uv; return o;
}
// M.p: (the face's gain, the card's emissive intensity, 0, 0: p.z stays 0, the solid pipeline's dissolve, for the bezel
// in the same slot)  M.q: (kind: 0 the card, 1 the pod's face; the layer; 0, 0: the solid's waterline rule off)
@fragment fn fs(v: V) -> @location(0) vec4f {
  let tex = textureSample(tInst, sInst, v.uv, i32(M.q.y + 0.5)).rgb;
  let unit = FACE_UNIT * F.sky.x;
  var Tair = vec3f(1.0);
  let inS = aerialParts(v.pos.xy, v.world, &Tair);
  if (M.q.x > 0.5) { return vec4f(tex * M.p.x * unit * Tair + inS, 1.0); }   // v1's MeshBasic face: the texture × the gain
  // v1's MeshStandard card: roughness 0.85, metal 0, the map as its colour; the red night light as its emissive
  let V = normalize(F.cam.xyz - v.world);
  let n = normalize(v.n);
  let s = normalize(F.sun.xyz);
  let nl = max(dot(n, s), 0.0);
  let eSun = sunPerp() * shadowAt(v.world, nl);
  let f0 = vec3f(0.04);
  var R = reflect(-V, n); R = normalize(vec3f(R.x, max(R.y, 0.02), R.z));
  let fres = f0 + (1.0 - f0) * pow(1.0 - max(dot(n, V), 0.0), 5.0);
  var col = tex / PI * (eSun * nl + ambientAt(n)) + skyMirror(R) * fres * (1.0 - 0.7 * ROUGH) + ggxSpec(n, V, s, ROUGH, f0) * eSun;
  col += EMI * tex * M.p.y * unit;
  return vec4f(col * Tair + inS, 1.0);
}`;function yd(e=id,t=48,n=St){let r=[],i=[],a=[],o=[],s=(e,t,n,o,s)=>(r.push(e,t,n),i.push(0,0,1),a.push(o,s),r.length/3-1),c=e.card.r,l=s(0,0,0,.5,.5);for(let e=0;e<=t;e++){let n=e/t*2*Math.PI,r=Math.cos(n)*c,i=Math.sin(n)*c;s(r,i,0,.5+r/(2*c),.5-i/(2*c))}for(let e=0;e<t;e++)o.push(l,l+1+e,l+2+e);let u={first:0,count:o.length},{w:d,h:f,faceZ:p}=e.display,m=[s(-d/2,-f/2,p,0,1),s(d/2,-f/2,p,1,1),s(d/2,f/2,p,1,0),s(-d/2,f/2,p,0,0)],h=o.length;o.push(m[0],m[1],m[2],m[0],m[2],m[3]);let g=n.w*.96,_=n.h*.92,v=6e-4,y=[s(-g/2,-_/2,v,0,1),s(g/2,-_/2,v,1,1),s(g/2,_/2,v,1,0),s(-g/2,_/2,v,0,0)],b=o.length;return o.push(y[0],y[1],y[2],y[0],y[2],y[3]),{position:new Float32Array(r),normal:new Float32Array(i),uv:new Float32Array(a),index:new Uint16Array(o),ranges:{card:u,face:{first:h,count:6},vhf:{first:b,count:6}}}}function bd(e,t,n,r,i,a=0){let[o,s,c]=t.map(e=>e/2),l=[[[1,0,0],[[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]]],[[-1,0,0],[[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]]],[[0,1,0],[[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1]]],[[0,-1,0],[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]]],[[0,0,1],[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]]],[[0,0,-1],[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]]]],u=e.idx.length;for(let[t,u]of l){let l=e.pos.length/3;for(let[l,d,f]of u)e.pos.push(n[0]+l*o,n[1]+d*s,n[2]+f*c),e.nrm.push(...t),e.col.push(...r),e.mr.push(a,i);e.idx.push(l,l+1,l+2,l,l+2,l+3)}return{first:u,count:e.idx.length-u}}function xd(e=id,t=St){let n={pos:[],nrm:[],col:[],mr:[],idx:[]},r=e.display,i=e.card,a=e.lubber,o=bd(n,[r.w+r.bezel,r.h+r.bezel,r.depth],[0,0,0],Js(e.bezelColor),e.bezelRoughness),s=bd(n,a.size,[i.at[0],i.at[1]+a.dy,i.at[2]+i.r*a.rK],Js(e.lubberColor),e.lubberRoughness),c=bd(n,[t.w,t.h,t.d],[0,0,-t.d/2],Js(Sd.body),Sd.bodyRough),l=bd(n,[t.w+.012,.008,t.d*.7],[0,-t.h/2-.004,-t.d/2],Js(Sd.strap),Sd.strapRough,Sd.strapMetal);return{position:new Float32Array(n.pos),normal:new Float32Array(n.nrm),color:new Float32Array(n.col),mr:new Float32Array(n.mr),index:new Uint16Array(n.idx),ranges:{bezel:o,lubber:s,vhfBody:c,vhfStrap:l},vhf:{first:c.first,count:l.first+l.count-c.first}}}var Sd=Object.freeze({body:1777186,bodyRough:.55,strap:10133670,strapRough:.35,strapMetal:.9});function Cd(e,t=St){let n=-t.tiltDeg*Math.PI/180,r=Math.cos(n),i=Math.sin(n);return e.fill(0),e[0]=1,e[5]=r,e[6]=i,e[9]=-i,e[10]=r,e[12]=t.at[0],e[13]=t.at[1],e[14]=t.at[2],e[15]=1,e}var wd=(e,t)=>{if(typeof document<`u`){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n}return new OffscreenCanvas(e,t)};function Td({device:e,reg:t,frameBGL:n,skyBGL:r,boatBGL:i,head:a,hdrTarget:o,msaa:s=1,depthFormat:c=`depth32float`}){let l=GPUBufferUsage.COPY_DST,u=(t,n,r)=>{let i=Math.max(16,Math.ceil(n.byteLength/4)*4),a=e.createBuffer({label:t,size:i,usage:r|l});if(n.byteLength%4){let t=new n.constructor(i/n.BYTES_PER_ELEMENT);t.set(n),e.queue.writeBuffer(a,0,t)}else e.queue.writeBuffer(a,0,n);return a},d=yd(),f=xd(),p={pos:u(`inst-face-pos`,d.position,GPUBufferUsage.VERTEX),nrm:u(`inst-face-nrm`,d.normal,GPUBufferUsage.VERTEX),uv:u(`inst-face-uv`,d.uv,GPUBufferUsage.VERTEX),idx:u(`inst-face-idx`,d.index,GPUBufferUsage.INDEX)},m={pos:u(`inst-solid-pos`,f.position,GPUBufferUsage.VERTEX),nrm:u(`inst-solid-nrm`,f.normal,GPUBufferUsage.VERTEX),col:u(`inst-solid-col`,f.color,GPUBufferUsage.VERTEX),mr:u(`inst-solid-mr`,f.mr,GPUBufferUsage.VERTEX),idx:u(`inst-solid-idx`,f.index,GPUBufferUsage.INDEX)},h=e.createTexture({label:`boat-instruments`,size:[hd,hd,md],mipLevelCount:gd,format:`rgba8unorm-srgb`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),g=e.createSampler({label:`boat-instruments`,magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`,maxAnisotropy:4}),_=e.createBindGroupLayout({label:`boat-instruments`,entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`float`,viewDimension:`2d-array`}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{type:`filtering`}}]}),v=e.createBindGroup({label:`boat-instruments`,layout:_,entries:[{binding:0,resource:h.createView({dimension:`2d-array`})},{binding:1,resource:g}]}),[y,b]=St.px,x=Math.floor(Math.log2(Math.max(y,b)))+1,S=e.createTexture({label:`boat-vhf`,size:[y,b,1],mipLevelCount:x,format:`rgba8unorm-srgb`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),C=e.createBindGroup({label:`boat-vhf`,layout:_,entries:[{binding:0,resource:S.createView({dimension:`2d-array`})},{binding:1,resource:g}]}),w=e.createPipelineLayout({bindGroupLayouts:[n,r,i,_]}),T=e=>({arrayStride:12,attributes:[{shaderLocation:e,offset:0,format:`float32x3`}]}),E=t.shader(`boat-instrument`,vd(a));t.add(`boat-instrument`,{layout:w,vertex:{module:E,entryPoint:`vs`,buffers:[T(0),T(1),{arrayStride:8,attributes:[{shaderLocation:2,offset:0,format:`float32x2`}]}]},fragment:{module:E,entryPoint:`fs`,targets:[o]},primitive:{topology:`triangle-list`,cullMode:`back`},depthStencil:{format:c,depthWriteEnabled:!0,depthCompare:`greater`},multisample:{count:s}});let D=[wd(hd,hd),wd(hd,hd)],O=[];for(let e=1,t=hd>>1;t>=1;e++,t>>=1)O.push(wd(t,t));let k=0,A=0,j=0,M=t=>{let n=performance.now();e.queue.copyExternalImageToTexture({source:D[t]},{texture:h,mipLevel:0,origin:[0,0,t]},[hd,hd]);let r=D[t];O.forEach((n,i)=>{let a=n.getContext(`2d`);a.imageSmoothingEnabled=!0,a.imageSmoothingQuality=`high`,a.clearRect(0,0,n.width,n.height),a.drawImage(r,0,0,n.width,n.height),r=n,e.queue.copyExternalImageToTexture({source:n},{texture:h,mipLevel:i+1,origin:[0,0,t]},[n.width,n.height])}),k++,j=performance.now()-n};sd(D[0].getContext(`2d`),hd),M(0);let[N,P]=id.texSize.display,F=(e,t)=>{let n=D[1].getContext(`2d`);n.setTransform(hd/N,0,0,hd/P,0,0),cd(n,N,P,e,t),n.setTransform(1,0,0,1,0,0),A++,M(1)};F({},void 0);let I=wd(y,b),L=[];for(let e=1;e<x;e++)L.push(wd(Math.max(1,y>>e),Math.max(1,b>>e)));let R=-1,ee=0,z=xt({}),B=!0,te=t=>{let n=performance.now();bt(I.getContext(`2d`),y,b,t),z=t,ee++,e.queue.copyExternalImageToTexture({source:I},{texture:S,mipLevel:0},[y,b]);let r=I;L.forEach((t,n)=>{let i=t.getContext(`2d`);i.imageSmoothingEnabled=!0,i.imageSmoothingQuality=`high`,i.clearRect(0,0,t.width,t.height),i.drawImage(r,0,0,t.width,t.height),r=t,e.queue.copyExternalImageToTexture({source:t},{texture:S,mipLevel:n+1},[t.width,t.height])}),k++,j=performance.now()-n};te(z);let V=dd(),H={card:[1,0,0,0],pod:[1,0,0,0],hull:[0,0,0,0],vhf:[1,0,0,0]};return{logic:V,P:H,Q:{card:[0,0,0,0],pod:[1,1,0,0],hull:[0,0,0,0],vhf:[1,0,0,0]},faceMesh:d,solidMesh:f,get vhfShown(){return B},set vhfShown(e){B=!!e},get stats(){return{uploads:k,redraws:A,uploadMs:+j.toFixed(2),night:V.night,kn:V.kn==null?null:+V.kn.toFixed(2),vhf:{draws:ee,big:z.big,tag:z.tag,line:z.line}}},update(e,{t=0,sunElevDeg:n=90,vhf:r=null}={}){V.light({elevDeg:n,exposureComp:_d(n)});let i=V.update(e,t);return i.redraw&&F(i.values,i.palette),H.pod[0]=H.card[0]=V.gain,H.vhf[0]=V.gain*fd,H.pod[1]=H.card[1]=V.cardEmissive,r&&r.n!==R&&(R=r.n,te(r.view)),i},draw(e,n,{bg:r,stride:i,slots:a}){e.setPipeline(t.get(`boat-instrument`)),e.setBindGroup(3,v),e.setVertexBuffer(0,p.pos),e.setVertexBuffer(1,p.nrm),e.setVertexBuffer(2,p.uv),e.setIndexBuffer(p.idx,`uint16`),e.setBindGroup(2,r,[a.card*i]),e.drawIndexed(d.ranges.card.count,1,d.ranges.card.first),e.setBindGroup(2,r,[a.pod*i]),e.drawIndexed(d.ranges.face.count,1,d.ranges.face.first),B&&(e.setBindGroup(3,C),e.setBindGroup(2,r,[a.vhf*i]),e.drawIndexed(d.ranges.vhf.count,1,d.ranges.vhf.first)),e.setPipeline(t.get(`boat-solid`)),e.setVertexBuffer(0,m.pos),e.setVertexBuffer(1,m.nrm),e.setVertexBuffer(2,m.col),e.setVertexBuffer(3,m.mr),e.setIndexBuffer(m.idx,`uint16`),e.setBindGroup(2,r,[a.pod*i]),e.drawIndexed(f.ranges.bezel.count,1,f.ranges.bezel.first),e.setBindGroup(2,r,[a.hull*i]),e.drawIndexed(f.ranges.lubber.count,1,f.ranges.lubber.first),B&&(e.setBindGroup(2,r,[a.vhf*i]),e.drawIndexed(f.vhf.count,1,f.vhf.first));let o=(d.index.length+f.index.length-(B?0:d.ranges.vhf.count+f.vhf.count))/3;return n.calls+=B?6:4,n.triangles+=o,o}}}var Ed=Object.freeze({size:2048,half:2500,ahead:700,depth:7e3,biasM:3}),Dd=Math.sin(-2*Math.PI/180),Od=e=>`${e}
@group(0) @binding(0) var<uniform> F: Frame;
${Re(1)}
${We}
${qe}
@group(2) @binding(0) var<uniform> SH: Shadow;
@group(2) @binding(1) var<storage, read> inst: array<vec4f>;
const ROOT = ${Ze.origin.toFixed(1)}; const M1 = ${ze+1}u; const RANGE0 = ${Ze.range0.toFixed(1)}; const MORPH = ${Ze.morph};
@vertex fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> @builtin(position) vec4f {
  let I = inst[ii];
  let g = vec2f(f32(vi % M1), f32(vi / M1));
  let cell = I.w;
  var xz = I.xy + g * cell;
  let d = distance(F.cam.xz, xz);
  let range = RANGE0 * exp2(I.z);
  let k = clamp((d - MORPH * range) / ((1.0 - MORPH) * range), 0.0, 1.0);
  let gi = g + (I.xy - vec2f(ROOT)) / cell;
  xz -= fract(gi * 0.5) * 2.0 * cell * k;
  return SH.vp * vec4f(xz.x, terrainHeight(xz.x, xz.y), xz.y, 1.0);
}`,kd=e=>(e.fill(0),e[0]=e[5]=e[10]=e[15]=1,e),Ad=(e,t,n,r)=>(kd(e),e[0]=1/t,e[5]=1/t,e[10]=-1/(r-n),e[14]=-n/(r-n),e);function jd(e,t,n){let r=Math.abs(n[1])>.95?[0,0,1]:[0,1,0],i=n[1]*r[2]-n[2]*r[1],a=n[2]*r[0]-n[0]*r[2],o=n[0]*r[1]-n[1]*r[0],s=Math.hypot(i,a,o)||1;i/=s,a/=s,o/=s;let c=a*n[2]-o*n[1],l=o*n[0]-i*n[2],u=i*n[1]-a*n[0];return e[0]=i,e[4]=a,e[8]=o,e[12]=-(i*t[0]+a*t[1]+o*t[2]),e[1]=c,e[5]=l,e[9]=u,e[13]=-(c*t[0]+l*t[1]+u*t[2]),e[2]=-n[0],e[6]=-n[1],e[10]=-n[2],e[14]=n[0]*t[0]+n[1]*t[1]+n[2]*t[2],e[3]=0,e[7]=0,e[11]=0,e[15]=1,[i,a,o,c,l,u]}function Md(e,t,n,r=Ed,i={vp:new Float32Array(16),view:new Float32Array(16),proj:new Float32Array(16),centre:[0,0,0],on:!1}){let a=Math.hypot(n[0],n[1],n[2])||1,o=[n[0]/a,n[1]/a,n[2]/a];i.on=o[1]>Dd;let s=Math.hypot(t[0],t[2])||1,c=[e[0]+t[0]/s*r.ahead,0,e[2]+t[2]/s*r.ahead],l=[c[0]+o[0]*r.depth/2,c[1]+o[1]*r.depth/2,c[2]+o[2]*r.depth/2],u=[-o[0],-o[1],-o[2]],[d,f,p,m,h,g]=jd(i.view,l,u),_=2*r.half/r.size,v=d*l[0]+f*l[1]+p*l[2],y=m*l[0]+h*l[1]+g*l[2],b=Math.round(v/_)*_-v,x=Math.round(y/_)*_-y;return l[0]+=d*b+m*x,l[1]+=f*b+h*x,l[2]+=p*b+g*x,jd(i.view,l,u),Ad(i.proj,r.half,0,r.depth),ea(i.vp,i.proj,i.view),i.centre[0]=c[0],i.centre[1]=c[1],i.centre[2]=c[2],i}function Nd({device:e,reg:t,frameBGL:n,frameBG:r,U:i,frameStruct:a,terrain:o,S:s=Ed,every:c=4}){let l=e.createTexture({label:`terrain-shadow-map`,size:[s.size,s.size],format:`depth32float`,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}).createView(),u=e.createSampler({label:`terrain-shadow-cmp`,compare:`less`,magFilter:`linear`,minFilter:`linear`}),d=new Float32Array(20),f=e.createBuffer({label:`terrain-shadow-u`,size:80,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),p=e.createBuffer({label:`terrain-shadow-instances`,size:Ze.maxInstances*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),m=GPUShaderStage.VERTEX,h=GPUShaderStage.FRAGMENT,g=GPUShaderStage.COMPUTE,_=e.createBindGroupLayout({label:`terrain-shadow`,entries:[{binding:0,visibility:m|h|g,buffer:{type:`uniform`}},{binding:1,visibility:m,buffer:{type:`read-only-storage`}}]}),v=e.createBindGroup({label:`terrain-shadow`,layout:_,entries:[{binding:0,resource:{buffer:f}},{binding:1,resource:{buffer:p}}]}),y=t.shader(`terrain-shadow`,Od(a));t.add(`terrain-shadow`,{layout:e.createPipelineLayout({bindGroupLayouts:[n,o.hbgl,_]}),vertex:{module:y,entryPoint:`vs`},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:`depth32float`,depthWriteEnabled:!0,depthCompare:`less`}});let b=Oe(o.bounds),x=new Float64Array(20),S={vp:new Float32Array(16),view:new Float32Array(16),proj:new Float32Array(16),centre:[0,0,0],on:!1},C=0,w=!1,T=0,E=0,D=-1,O={sun:[0,0,0],centre:[1e9,0,1e9],on:null},k=[];return{S:s,view:l,sampler:u,buffer:f,bgl:_,bg:v,selector:b,stats:{instances:0,on:!1,draws:0,frames:0},addCaster(e){k.push(e)},get every(){return c},setEvery(e){Number.isInteger(e)&&e>=0&&(c=e)},get matrix(){return S},update(t,n,r){Md(t,n,r,s,S),T++;let i=S.on?r[0]*O.sun[0]+r[1]*O.sun[1]+r[2]*O.sun[2]:1,a=Math.hypot(S.centre[0]-O.centre[0],S.centre[2]-O.centre[2]);w=E===0||O.on!==S.on||S.on&&(i<Math.cos(.1*Math.PI/180)||a>400||o.stats.swaps!==D||c>0&&T%c===0),C=0,w&&(d.set(S.vp,0),d[16]=+!!S.on,d[17]=s.biasM/s.depth,d[18]=1/s.size,d[19]=2*s.half/s.size,e.queue.writeBuffer(f,0,d),S.on&&(Xe(S.vp,x),C=b.select(t,x),C&&e.queue.writeBuffer(p,0,b.inst.buffer,0,C*16)),O.sun[0]=r[0],O.sun[1]=r[1],O.sun[2]=r[2],O.centre[0]=S.centre[0],O.centre[2]=S.centre[2],O.on=S.on,D=o.stats.swaps),this.stats.instances=C,this.stats.on=S.on,this.stats.frames=T},encode(e,n,a=void 0,s,c){if(!w)return!1;E++,this.stats.draws=E;let u=e.beginRenderPass({label:`terrain-shadow`,colorAttachments:[],depthStencilAttachment:{view:l,depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`store`},timestampWrites:a});if(S.on&&C){u.setBindGroup(0,r,[i.byteOffset]),u.setBindGroup(1,o.heightsBindGroup),u.setBindGroup(2,v),u.setPipeline(t.get(`terrain-shadow`)),u.setIndexBuffer(s,`uint16`),u.drawIndexed(c,C),n.calls++,n.triangles+=C*ze*ze*2;for(let e of k)e.draw(u,n)}u.end()}}}var Pd=(e,t)=>`
  let tapes = max(max(band(sx, 0.07), band(chordHere - sx, 0.045)), band(h, 0.05));
  let tack = 1.0 - smoothstep(0.55, 0.75, sqrt(sx * sx + h * h));
  let clew = 1.0 - smoothstep(0.65, 0.85, sqrt((chordFoot - sx) * (chordFoot - sx) + h * h));
  let head = 1.0 - smoothstep(0.4, 0.55, abs(hoist - h));
  var pockets = 0.0; var reefBand = 0.0; var reefPts = 0.0; var uvStrip = 0.0;
  if (isMain) {
    ${e.battens.map(e=>`pockets = max(pockets, band(abs(h - hoist * ${e}), 0.035) * smoothstep(0.0, 0.03, v.uv.x));`).join(` `)}
    ${e.reefs.slice(1).map(t=>`{ let dy = abs(h - ${(e.mainLuff*t).toFixed(4)}); reefBand = max(reefBand, band(dy, 0.03) * 0.6);
      let dx = abs(fract(sx / 0.30) - 0.5) * 0.30; let tie = 1.0 - smoothstep(0.012, 0.016, sqrt(dx * dx + dy * dy));
      let endD = min(sx, chordHere - sx); let cr = 1.0 - smoothstep(0.022, 0.028, abs(sqrt(endD * endD + dy * dy) - 0.07) + 0.02);
      reefPts = max(reefPts, max(tie, cr)); }`).join(` `)}
  } else if (!isGk) {
    uvStrip = max(band(chordHere - sx, ${t.leech}), band(h, ${t.foot}));   // the furling jib's UV strip on the leech and foot
  }
  // Staggered reinforcement plies. Resolve the cut edges only when the cloth
  // covers enough pixels. Keep the original average weight at a distance.
  let detail = select(1.0 - smoothstep(0.025, 0.085, fw), 0.0, isGk);
  let corner = max(max(tack, clew), head);
  let radius = min(min(length(vec2f(sx, h)) / 0.65, length(vec2f(chordFoot - sx, h)) / 0.75), abs(hoist - h) / 0.475);
  let plies = band(radius, 0.46) + band(radius, 0.74) + band(radius, 1.04);
  let layers = seam * 0.35 + tapes + mix(corner * 2.0, plies, detail) + pockets + reefBand;
`,Fd=Object.freeze({cream:0,white:1,tan:2,grey:3,black:4,silver:5}),Id=Object.freeze([[.8632,.7913,.6445],[.905,.896,.855],[.815,.716,.521],[.156,.165,.184],[.024,.026,.031],[.4,.425,.46]]),Ld=Object.freeze({navy:`#1C2340`,gold:`#C9A45A`,red:`#A3312B`,green:`#2F6B45`,blue:`#2F5E95`,white:`#F2F0EA`,paleNavy:`#3A4670`}),Rd=Object.freeze({roseX:.8,roseY:5.65,roseD:1.44,markW:.38,medallion:.36,numH:.375,numYS:4.35,numYP:3.9,fit:.84}),zd=Object.freeze({w:1024,h:512,mips:8,rose:[0,0,512],mark:[512,0,256,200],glyph:[512,256,64,128,7,24,.5]}),Bd=100,Vd=160,Hd=25,Ud=14,Wd=56,Gd=Object.freeze({U:10,S:11,A:12,V:13," ":14}),Kd={0:e=>{e.ellipse(50,80,37,67,0,0,Math.PI*2)},1:e=>{e.moveTo(28,36),e.lineTo(58,13),e.lineTo(58,147)},2:e=>{e.arc(50,49,36,Math.PI+.25,.55),e.lineTo(14,147),e.lineTo(88,147)},3:e=>{e.arc(50,46,33,Math.PI+.45,Math.PI/2),e.moveTo(50,79),e.arc(50,111,36,-Math.PI/2,Math.PI-.45)},4:e=>{e.moveTo(68,147),e.lineTo(68,13),e.lineTo(12,108),e.lineTo(90,108)},5:e=>{e.moveTo(84,13),e.lineTo(24,13),e.lineTo(18,74),e.arc(50,105,42,-Math.PI+.85,Math.PI-.6)},6:e=>{e.moveTo(78,16),e.quadraticCurveTo(14,52,12,108),e.moveTo(90,107),e.arc(51,107,39,0,Math.PI*2)},7:e=>{e.moveTo(12,13),e.lineTo(88,13),e.lineTo(38,147)},8:e=>{e.moveTo(82,44),e.arc(50,44,32,0,Math.PI*2),e.moveTo(87,112),e.arc(50,112,37,0,Math.PI*2)},9:e=>{e.moveTo(22,144),e.quadraticCurveTo(86,108,88,52),e.moveTo(88,53),e.arc(49,53,39,0,Math.PI*2)},U:e=>{e.moveTo(14,13),e.lineTo(14,104),e.arc(50,104,36,Math.PI,0,!0),e.lineTo(86,13)},S:e=>{e.arc(50,46,33,-.45,Math.PI/2,!0),e.arc(50,113,34,-Math.PI/2,Math.PI-.45)},A:e=>{e.moveTo(10,147),e.lineTo(50,13),e.lineTo(90,147),e.moveTo(25,104),e.lineTo(75,104)},V:e=>{e.moveTo(10,13),e.lineTo(50,147),e.lineTo(90,13)}},qd=[`0`,`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`U`,`S`,`A`,`V`],Jd={vb:[-10,-6,160,148],fills:[`M 78 2 L 78 100 L 140 100 Q 124 54 78 2 Z`,`M 70 22 L 8 100 L 58 100 Q 66 64 70 22 Z`,`M 0 108 H 140 L 134 124 H 24 Q 10 124 0 108 Z`],bar:[-4,130,148,5],stroke:6},Yd=Object.freeze({wren:`tan`,tern:`white`,kestrel:`white`,heron:`grey`,plover:`black`}),Xd=[[`tan`,`#1f2c4a`],[`white`,`#8a2a24`],[`white`,`#2f5a3c`],[`grey`,`#3d6f9e`],[`black`,`#b9842c`]],Zd=e=>e===`grey`||e===`black`;function Qd(e,t){if(!e)return{number:t??`USA 28`,cloth:`silver`,inkA:Ld.navy,inkB:Ld.gold,roseAlpha:.72};let[n,r]=Xd[(e-1)%Xd.length];return{number:t??`USA ${e}`,cloth:n,inkA:Zd(n)?Ld.white:Ld.navy,inkB:r,roseAlpha:.85}}function $d(e,t=1){let n=Yd[e.id]??Xd[(t-1)%Xd.length][0];return{number:`USA ${e.sail}`,cloth:n,inkA:Zd(n)?Ld.white:Ld.navy,inkB:e.hull??Ld.navy,roseAlpha:.85}}var ef=e=>1+(parseInt(e.replace(`#`,``),16)&16777215);function tf(e){let t=String(e).toUpperCase().slice(0,6),n=0;for(let e=0;e<6;e++){let r=t[e],i=r==null?15:Gd[r]??(r>=`0`&&r<=`9`?+r:14);n+=i*2**(4*e)}return n}var nf=e=>[Fd[e.cloth]+1+16*Math.round(e.roseAlpha*100),ef(e.inkA),ef(e.inkB),tf(e.number)];function rf(e){e.beginPath(),e.moveTo(0,-1),e.bezierCurveTo(.2,-.78,.2,-.5,0,-.3),e.bezierCurveTo(-.2,-.5,-.2,-.78,0,-1),e.closePath();for(let t of[1,-1])e.moveTo(.05*t,-.33),e.bezierCurveTo(.28*t,-.78,.66*t,-.66,.52*t,-.42),e.bezierCurveTo(.46*t,-.31,.32*t,-.33,.34*t,-.44),e.bezierCurveTo(.24*t,-.38,.16*t,-.29,.07*t,-.19),e.closePath();e.rect(-.27,-.25,.54,.08),e.moveTo(-.13,-.17),e.lineTo(.13,-.17),e.lineTo(.05,0),e.lineTo(-.05,0),e.closePath(),e.fill()}function af(e,t){let n=Math.PI*2;e.lineWidth=.022,e.lineCap=`round`,e.lineJoin=`round`;for(let t of[1,.965,.86,.83])e.beginPath(),e.arc(0,0,t,0,n),e.stroke();for(let t=0;t<72;t++){let r=t/72*n,i=t%2?.9:.965;e.beginPath(),e.moveTo(Math.sin(r)*.86,-Math.cos(r)*.86),e.lineTo(Math.sin(r)*i,-Math.cos(r)*i),e.stroke()}let r=(t,n,r)=>{let i=[Math.sin(t)*n,-Math.cos(t)*n],a=[Math.sin(t-Math.PI/2)*r,-Math.cos(t-Math.PI/2)*r],o=[-a[0],-a[1]];e.beginPath(),e.moveTo(0,0),e.lineTo(o[0],o[1]),e.lineTo(i[0],i[1]),e.closePath(),e.fill(),e.beginPath(),e.moveTo(0,0),e.lineTo(a[0],a[1]),e.lineTo(i[0],i[1]),e.closePath(),e.stroke()};for(let e=0;e<8;e++)r((e+.5)*n/8,.5,.06);for(let e=0;e<4;e++)r((e+.5)*n/4,.74,.1);for(let e=0;e<4;e++)r(e*n/4,.98,.14);e.save(),e.globalCompositeOperation=`destination-out`,e.beginPath(),e.arc(0,0,t,0,n),e.fill(),e.restore(),e.beginPath(),e.arc(0,0,t,0,n),e.stroke(),e.save(),e.translate(0,-1.02),e.scale(.42,.42),rf(e),e.restore()}function of(e){e.setTransform(1,0,0,1,0,0),e.fillStyle=`#000`,e.fillRect(0,0,zd.w,zd.h),e.fillStyle=`#fff`,e.strokeStyle=`#fff`;let[t,n,r]=zd.rose;e.save(),e.translate(t+r/2,n+r/2),e.scale(r/3,r/3),af(e,Rd.medallion),e.restore();let[i,a,o,s]=zd.mark,[c,l,u,d]=Jd.vb,f=s/u;e.save(),e.translate(i+o/2,a+o/2),e.scale(f,f),e.translate(-(c+u/2),-(l+d/2)),e.lineJoin=`round`,e.lineWidth=Jd.stroke;for(let t of Jd.fills){let n=new Path2D(t);e.fill(n),e.stroke(n)}let[p,m,h,g]=Jd.bar;e.beginPath(),e.roundRect(p,m,h,g,g/2),e.fill(),e.restore();let[_,v,y,b,x,S,C]=zd.glyph;qd.forEach((t,n)=>{e.save(),e.translate(_+n%8*y+x,v+(n>>3)*b+S),e.scale(C,C),e.lineWidth=Hd,e.lineCap=`round`,e.lineJoin=`round`,e.beginPath(),Kd[t](e),e.stroke(),e.restore()})}function sf(e,t,n){let r=Math.max(1,t>>1),i=Math.max(1,n>>1),a=new Uint8Array(r*i);for(let n=0;n<i;n++)for(let i=0;i<r;i++){let o=2*n*t+2*i;a[n*r+i]=e[o]+e[o+1]+e[o+t]+e[o+t+1]+2>>2}return{data:a,w:r,h:i}}function cf(){let e=(typeof OffscreenCanvas<`u`?new OffscreenCanvas(zd.w,zd.h):Object.assign(document.createElement(`canvas`),{width:zd.w,height:zd.h})).getContext(`2d`,{willReadFrequently:!0});of(e);let t=e.getImageData(0,0,zd.w,zd.h).data,n=new Uint8Array(zd.w*zd.h);for(let e=0;e<n.length;e++)n[e]=t[4*e];let r=[{data:n,w:zd.w,h:zd.h}];for(;r.length<zd.mips;){let e=r[r.length-1];r.push(sf(e.data,e.w,e.h))}return{mips:r,bytes:r.reduce((e,t)=>e+t.data.byteLength,0)}}var lf=new WeakMap;function uf(e){let t=lf.get(e);if(t)return t;let n=globalThis.GPUTextureUsage??{TEXTURE_BINDING:4,COPY_DST:2},r=typeof Path2D<`u`&&(typeof OffscreenCanvas<`u`||typeof document<`u`),i=performance.now(),a=r?cf():null,o=e.createTexture({label:`sail-art-atlas`,size:a?[zd.w,zd.h]:[1,1],format:`r8unorm`,mipLevelCount:a?a.mips.length:1,usage:n.TEXTURE_BINDING|n.COPY_DST});a&&a.mips.forEach((t,n)=>e.queue.writeTexture({texture:o,mipLevel:n},t.data,{bytesPerRow:t.w,rowsPerImage:t.h},[t.w,t.h]));let s=e.createSampler({label:`sail-art`,magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`,maxAnisotropy:4,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}),c={tex:o,view:o.createView(),sampler:s,bytes:a?.bytes??0,bakeMs:+(performance.now()-i).toFixed(1)};return lf.set(e,c),c}var df=e=>Number(e).toFixed(5),ff=`
const ART_ROSE = vec3f(${df(Rd.roseX)}, ${df(Rd.roseY)}, ${df(Rd.roseD*.5)});
const ART_MARK_K = ${df(zd.mark[3]/Rd.markW)};
const ART_NUM = vec4f(${df(Rd.numH)}, ${df(Rd.numYS)}, ${df(Rd.numYP)}, ${df(Rd.fit)});
const ART_AT = vec2f(${zd.w}.0, ${zd.h}.0);
fn artChord(y: f32) -> f32 { let v = clamp(y / ${df(Io.mainLuff)}, 0.0, 1.0); return ${df(Io.boom)} * (1.0 - v) + ${df(Io.mainHead)} * v + ${df(Io.roach*4)} * v * (1.0 - v); }
fn artTap(p: vec2f, dx: vec2f, dy: vec2f) -> f32 { return textureSampleGrad(tArt, sArt, p / ART_AT, dx / ART_AT, dy / ART_AT).r; }
fn artInkC(c: vec3f) -> vec3f { let u = u32(max(c.x - 1.0, 0.0) + 0.5); return pow(vec3f(f32((u >> 16u) & 255u), f32((u >> 8u) & 255u), f32(u & 255u)) / 255.0, vec3f(2.2)); }
// the ink at (sx, h) on one face: x the number and the mark (ink A), y the rose (ink B, before its opacity)
fn artInk(sx: f32, h: f32, stbd: bool, glyphs: f32, g: vec4f) -> vec2f {
  let mir = select(1.0, -1.0, stbd);
  var o = vec2f(0.0);
  let dX = vec2f(g.x * mir, -g.z); let dY = vec2f(g.y * mir, -g.w);   // d(local x, local y down)/d(screen x, y), per metre
  let lx = (sx - ART_ROSE.x) * mir; let ly = ART_ROSE.y - h;
  let rr = ART_ROSE.z; let rs = ${df(zd.rose[2]/3)};
  if (abs(lx) < 1.5 * rr && abs(ly) < 1.5 * rr) {
    let k = rs / rr;
    o.y = artTap(vec2f(${df(zd.rose[0]+zd.rose[2]/2)} + lx * k, ${df(zd.rose[1]+zd.rose[2]/2)} + ly * k), dX * k, dY * k);
    let mk = ART_MARK_K;
    if (abs(lx * mk) < ${df(zd.mark[2]/2)} && abs(ly * mk) < ${df(zd.mark[2]/2)}) {
      o.x = artTap(vec2f(${df(zd.mark[0]+zd.mark[2]/2)} + lx * mk, ${df(zd.mark[1]+zd.mark[2]/2)} + ly * mk), dX * mk, dY * mk);
    }
  }
  let y0 = select(ART_NUM.z, ART_NUM.y, stbd);
  if (h > y0 - 0.1 && h < y0 + ART_NUM.x + 0.1) {
    let gi = u32(glyphs + 0.5);
    var w = 0.0;
    for (var i = 0u; i < 6u; i++) { let c = (gi >> (4u * i)) & 15u; if (c == 15u) { break; } w += select(${Bd}.0, ${Wd}.0, c == 14u) + select(0.0, ${Ud}.0, i > 0u); }
    var k = ART_NUM.x / ${Vd}.0;
    let maxW = artChord(y0 + ART_NUM.x) * ART_NUM.w;
    if (w * k > maxW) { k = maxW / max(w, 1.0); }
    let cx = artChord(y0 + ART_NUM.x * 0.5) * 0.5;
    let ux = (sx - cx) * mir / k + w * 0.5; let uy = (y0 + ${Vd}.0 * k - h) / k;
    var x = 0.0;
    for (var i = 0u; i < 6u; i++) {
      let c = (gi >> (4u * i)) & 15u; if (c == 15u) { break; }
      if (i > 0u) { x += ${Ud}.0; }
      let adv = select(${Bd}.0, ${Wd}.0, c == 14u);
      if (c < 14u && ux >= x - ${Ud/2}.0 && ux < x + adv + ${Ud/2}.0 && uy > -40.0 && uy < 200.0) {
        let s = ${df(zd.glyph[6])} / k;
        let cell = vec2f(${zd.glyph[0]}.0 + f32(c % 8u) * ${zd.glyph[2]}.0 + ${zd.glyph[4]}.0, ${zd.glyph[1]}.0 + f32(c / 8u) * ${zd.glyph[3]}.0 + ${zd.glyph[5]}.0);
        o.x = max(o.x, artTap(cell + vec2f(ux - x, uy) * ${df(zd.glyph[6])}, dX * s, dY * s));
      }
      x += adv;
    }
  }
  return o;
}`,pf=Object.freeze({a:Object.freeze({navy:`#1F2E57`,lake:`#5E86AE`,cream:`#EFE6D2`,seam:`#55689A`,rough:.88,spec:.3,transmit:.3,seamW:.035,seamK:.6,headW:.05,seamLift:.26}),b:Object.freeze({bands:Object.freeze([`#EFE6D2`,`#D7DCD8`,`#A9BDCB`,`#7593B2`,`#4C6A93`,`#324C78`,`#24375F`,`#1C2A4C`,`#172241`]),rough:.88,spec:.3,transmit:.3,seamW:.035,seamK:.6})}),mf=e=>`vec3f(${Js(e).map(e=>e.toFixed(5)).join(`, `)})`,hf=`fn gkSeam(x: f32, period: f32, wm: f32) -> f32 { let fw = max(fwidth(x), 1e-5); let d = abs(fract(x / period + 0.5) - 0.5) * period; let we = max(wm, fw); return (wm / we) * (1.0 - smoothstep(we * 0.5 - fw * 0.5, we * 0.5 + fw * 0.5, d)); }`;function gf(e){let t=pf[e];if(!t)return`const GK_LOOK = 0; const GK_ROUGH = ROUGH; const GK_TAU = CTAU; const GK_SPEC = 1.0;`;let n=`const GK_LOOK = 1; const GK_ROUGH = ${t.rough}; const GK_TAU = ${t.transmit}; const GK_SPEC = ${t.spec};\n${hf}\n`;return e===`a`?`${n}const GKA_NAVY = ${mf(t.navy)}; const GKA_LAKE = ${mf(t.lake)}; const GKA_CREAM = ${mf(t.cream)}; const GKA_SEAM = ${mf(t.seam)};`:`${n}fn gkBand(i: f32) -> vec3f { ${t.bands.slice(0,-1).map((e,t)=>`if (i < ${t}.5) { return ${mf(e)}; }`).join(` `)} return ${mf(t.bands.at(-1))}; }`}function _f(e){let t=pf[e];if(!t)return``;let n=(t.seamK/.35).toFixed(4);return e===`a`?`
    let gu = v.uv.x; let gv = v.uv.y; let lh = h / max(gv, 1e-3); let lu = max(chordHere, 1e-3);   // the luff's length, the chord here (m)
    let wv = ${t.seamW} / max(lh, 1e-3); let wu = ${t.seamW} / lu;
    var gs = 0.0;
    if (gv > 0.62) { gs = gkSeam(gu, 1.0 / 7.0, ${t.headW} / lu); }                                                  // head radials
    else if (gv > 0.3) { gs = gkSeam(h, 1.1, ${t.seamW}); }                                              // the belly, horizontal
    else if (gu > 0.5) { gs = gkSeam(atan2(gv * lh, (1.0 - gu) * lu) / 1.5708, 1.0 / 6.0, wu * 1.5); }  // clew radials
    else { gs = gkSeam(atan2(gv * lh, gu * lu) / 1.5708, 1.0 / 5.0, wu * 1.5); }                        // tack radials
    gs = max(gs, max(gkSeam(gv - 0.62, 4.0, wv), max(gkSeam(gv - 0.3, 4.0, wv), gkSeam(gv - 0.37, 4.0, wv))));
    if (gv < 0.3) { gs = max(gs, gkSeam(gu - 0.5, 4.0, wu)); }
    seam = gs * ${n};
    let fwv = clamp(fwidth(gv), 1e-4, 0.02);
    let up = smoothstep(0.3 - fwv, 0.3 + fwv, gv);
    gkBase = mix(GKA_CREAM, mix(GKA_LAKE, GKA_NAVY, smoothstep(0.37 - fwv, 0.37 + fwv, gv)), up);
    // on the dark cloth a sewn seam reads lighter (the thread and the doubled nylon catch the light): lift it toward GKA_SEAM
    gkBase = mix(gkBase, GKA_SEAM, gs * ${t.seamLift} * smoothstep(0.37, 0.4, gv));`:`
    let gu = v.uv.x; let gv = v.uv.y; let lh = h / max(gv, 1e-3);
    seam = gkSeam(gv, 1.0 / 18.0, ${t.seamW} / max(lh, 1e-3)) * ${n};                                // horizontal panels, ~0.8 m
    let k = gv * 9.0; let i = min(floor(k), 8.0); let fk = clamp(fwidth(k), 1e-4, 0.5);
    gkBase = mix(gkBand(i), gkBand(min(i + 1.0, 8.0)), smoothstep(1.0 - fk, 1.0, k - i));                // the colour steps on a seam
    let dx = (gu - 0.40) * chordHere; let dy = (gv - 0.80) * lh; let rr = sqrt(dx * dx + dy * dy); let fr = clamp(fwidth(rr), 1e-4, 0.05);   // clamped: a silhouette's helper pixels give a huge fwidth (a cream fringe on the leech)
    let ring = smoothstep(0.40 - fr, 0.40 + fr, rr) * (1.0 - smoothstep(0.55 - fr, 0.55 + fr, rr)) + (1.0 - smoothstep(0.14 - fr, 0.14 + fr, rr));
    gkBase = mix(gkBase, ${mf(t.bands[0])}, ring * (1.0 - step(0.8, rr)));   // only near the mark: no stray cream at the silhouette`}var vf=`
  if (isGk && M.q.w <= 0.5) {
    let uv = saturate(v.uv);
    let span = max(0.08, chordHere);
    let lateral = min(uv.x, 1.0 - uv.x) * span;
    let cornerM = length(vec2f(lateral, h));
    let endM = min(cornerM, hoist - h);
    let hems = 1.0 - smoothstep(0.018, 0.045 + fw, min(lateral, h));
    let plies = (1.0 - smoothstep(0.38, 0.42 + fw, endM)) +
                (1.0 - smoothstep(0.71, 0.75 + fw, endM));
    let doubled = 0.50 * seam + 0.42 * hems + 0.22 * plies;
    let plyTransmission = exp(-doubled);

    // Vary the spacing down the seam. The shorter puckers die away first
    // as the boat recedes and the cloth becomes subpixel.
    let phase = M.p.y * 1.8 - 8.0 * uv.y;
    let angle = atan2(h, max(lateral, 0.001));
    let ray = angle * 32.0 + 1.3 * sin(7.0 * angle + cornerM) + 0.35 * sin(phase + 5.2 * angle) + 1.05 * sin(cornerM * 2.1 + angle * 3.6);
    let fan = (1.0 - smoothstep(1.4, 5.2, cornerM)) * smoothstep(0.04, 0.6, cornerM)
            * smoothstep(0.0, 0.13, abs(uv.x - 0.5));
    let pleat = uv.x * 44.0 + 1.2 * sin(11.0 * uv.x + 5.0 * uv.y) + 0.47 * sin(phase + 3.0 * uv.x);
    let head = smoothstep(0.31, 0.92, uv.y);
    let grain = (1.0 - smoothstep(0.45, 2.1, fwidth(pleat))) * (0.47 + 0.53 * head);
    let ripple = sin(ray) + 0.46 * sin(2.31 * ray + 0.3 * cornerM);
    let load = ripple * fan * (1.0 - smoothstep(0.45, 2.1, fwidth(ray)));
    let warp = (sin(pleat) + 0.49 * sin(2.38 * pleat + uv.y * 5.0)) * grain;
    let crimp = (crx + cry) * (1.0 - smoothstep(0.02, 0.085, fw));
    let side = select(-1.0, 1.0, dot(n0, V) > 0.0);
    let normal = side * normalize(n0 + tU * (0.13 * warp + 0.094 * load * sin(angle) + crimp * 0.03 - v.slope)
      + tV * (0.11 * load * cos(angle) + crimp * 0.04 + 0.035 * sin(phase + 8.0 * uv.x)));
    let grainLight = 1.0 + 0.065 * warp + 0.049 * load + 0.014 * crimp;
    let nylon = pow(base, vec3f(0.70)) * CALB * grainLight;
    let inc = dot(normal, s);
    let skySide = saturate(normal.y * 0.5 + 0.5);
    let grazing = 1.0 - saturate(dot(normal, V));
    let satin = 0.018 + 0.128 * grazing * grazing;
    let skyKey = normalize(vec3f(s.x, 0.42, s.z));
    let skyFacing = dot(normal, skyKey);
    let wrap = 0.42 + 0.50 * skySide + 0.44 * abs(skyFacing);
    let reflected = reflect(-V, normal);
    let gloss = pow(saturate(dot(reflected, skyKey)), 5.0);
    // Light from the deck falls away with distance up the rig.
    let deck = ownNightLight(normal);
    let env = max(vec3f(0.0), ambientAt(normal) - deck * (0.62 * h * h / (17.0 + h * h)))
            + navLightAt(v.world, normal);
    let farSky = nightLightAt(-normal) * (0.58 * plyTransmission);
    let through = max(-inc, 0.0) * plyTransmission * 0.54;
    let lit = eSun * (max(inc, 0.0) * sh + through) + env * wrap + farSky;
    let sheen = ((env + 0.42 * farSky) * (satin + gloss * 0.19) + eSun * gloss * sh * 0.066);
    let bag = (nylon * lit * (1.0 - 0.36 * doubled) + sheen * plyTransmission) / PI;
    return vec4f(bag, -1.0);
  }`,yf=iu.segs,bf=Object.freeze({size:2048,half:10.5,depth:60,bias:.0012}),xf=Object.freeze({k:.12,reach:6,edge:4,soft:.2}),Sf=Object.freeze([[`bow`,0],[`stern`,4],[`anchor`,8]]);function Cf(e,t,n,r,i,a){let o=v(n),s=y[r?`anchor`:`sailing`],c={bow:[i.navBow[0],i.navBow[1],i.navBow[2]-.05],stern:[i.navStern[0],i.navStern[1],i.navStern[2]+.05],anchor:a};for(let[n,r]of Sf){let i=c[n],a=20+r;e[a]=t[0]*i[0]+t[4]*i[1]+t[8]*i[2]+t[12],e[a+1]=t[1]*i[0]+t[5]*i[1]+t[9]*i[2]+t[13],e[a+2]=t[2]*i[0]+t[6]*i[1]+t[10]*i[2]+t[14],e[a+3]=s.includes(n)?o:0}let l=-t[8],u=-t[10],d=Math.hypot(l,u)||1;return e[32]=l/d,e[33]=0,e[34]=u/d,e[35]=1,e}var wf=Object.freeze({color:[.8632,.7913,.6445],albedo:.8,roughness:.72,transmit:.22,panelM:{main:1.05,jib:.95},flutter:.06,camberShade:.6}),Tf=Object.freeze({k:2.3,d:.45,back:Object.freeze({w:.95,p:1.25,sunY:.15})}),Ef=Object.freeze({navy:[.0194,.0395,.147],brass:[.584,.371,.102]}),Df=Object.freeze({leech:.16,foot:.12}),Of=Js(Pa(.78)),$=Object.freeze({hull:0,rig:1,boom:2,main:3,jib:4,glb:5,wheel:6,trav:7,rudder:8,keel:9,inst:10,card:11,pod:12,anchor:13,vhf:14,gk:15,rivals:16,N:56}),kf=Object.freeze({hull:0,keel:1,rudder:2,rig:3,boom:4,glb:5,main:6,jib:7,n:8}),Af=e=>{let t=typeof e==`string`?parseInt(e.replace(`#`,``),16):e??-1;return t>=0?1+(t&16777215):0},jf=`
fn tintOf(pw: f32) -> vec3f { let u = u32(pw - 1.0 + 0.5); let c = vec3f(f32((u >> 16u) & 255u), f32((u >> 8u) & 255u), f32(u & 255u)) / 255.0; return pow(c, vec3f(2.2)); }
fn topsides(yl: f32, ny: f32) -> f32 { return (1.0 - smoothstep(0.45, 0.7, abs(ny))) * smoothstep(0.112, 0.124, yl) * (1.0 - smoothstep(0.88, 0.92, yl)); }`,Mf=`#1E2A4D`,Nf={},Pf=null,Ff={name:`jibsheet-tail`,points:[],diameterM:.01,color:null},If={M:null,heel:0,pitch:0,boom:0,rudder:0,heave:0,u:0,yawRate:0,sheet:0,jibSheet:0,jibFill:1,furl:0,awa:0,aws:0,gustPunch:0,gust:null,boat:null,dock:null,lights:null},Lf=.5,Rf=256,zf=`struct Model { m: mat4x4f, n: mat4x4f, p: vec4f, q: vec4f, r: vec4f, w: array<vec4f, 5> }
// the level of detail's crossfade (render/lodCut.js): a near rival's screen door code (lodDither) in n[3].x (the normal matrix's
// unused translation; every n is read with w = 0); the middle boat takes the complement (render/raceProps.js), the same noise
${Yi}fn rivalCut(px: vec2f) -> bool { return lodCut(px, M.n[3].x); }
struct Shadow { vp: mat4x4f, dir: vec4f, nav: array<vec4f, 4> }   // nav: the lenses (world xyz, level: bow, stern, anchor) and the hull's forward (xyz)
@group(2) @binding(0) var<uniform> M: Model;
@group(2) @binding(1) var tShadow: texture_depth_2d;
@group(2) @binding(2) var sShadow: sampler_comparison;
@group(2) @binding(3) var<uniform> SH: Shadow;`,Bf=zf,Vf=Object.freeze({nightDeg:me.nightDeg,night:.5,moon:Object.freeze({wrap:.35,dir:1.3,spec:.22,minRough:.18,colour:Object.freeze([.86,.92,1])}),own:Object.freeze({level:.03,colour:[1,.86,.68],deg:[0,-18]})}),Hf=e=>Math.sin(e*Math.PI/180).toFixed(5),Uf=e=>`let k = 1.0 - smoothstep(${Hf(Vf.own.deg[1])}, ${Hf(Vf.own.deg[0])}, normalize(F.sun.xyz).y);
  return vec3f(${Vf.own.colour.map(e=>(e*Vf.own.level).toFixed(5)).join(`, `)}) * (k * (0.55 + 0.45 * (0.5 + 0.5 * clamp(n.y, -1.0, 1.0))))${e?` * ${e}`:``};`;function Wf({own:e=!1}={}){return`
const STORM_BOAT_SKY = ${5 .toFixed(2)};
// 1 by day, 0 by night: the land's own fade (render/sky.js landSky)
fn boatDay() -> f32 { return smoothstep(${Hf(Vf.nightDeg[0])}, ${Hf(Vf.nightDeg[1])}, normalize(F.sun.xyz).y); }
// the world's night light on a face of normal n (0 by day): NIGHT_LAND by the tilt, its moonlit share from the moon
fn nightLightAt(n: vec3f) -> vec3f {
  let ms = moonShare(); let m = MOON_SKY * ms / (1.0 + MOON_SKY * ms);
  let tilt = 0.5 + 0.5 * clamp(n.y, -1.0, 1.0);
  let moonLit = ${Vf.moon.wrap.toFixed(2)} * tilt + ${Vf.moon.dir.toFixed(2)} * max(dot(n, normalize(F.moon.xyz)), 0.0);
  return nightLand() * (${Vf.night.toFixed(3)} * mix(tilt, moonLit, m));
}
fn ambientAt(n: vec3f) -> vec3f {
  let up = clamp(n.y, -1.0, 1.0);
  let side = 1.0 - abs(up);
  let dir = normalize(vec3f(n.x, max(n.y, 0.06), n.z));
  let sky = LIGHT.sky.rgb * (0.5 + 0.5 * up) + skyRadiance(dir) * PI * 0.5 * side * boatDay();   // the night's horizon band goes as the land's
  let lake = (LIGHT.sky.rgb + LIGHT.sun.rgb) * 0.04 * (0.5 - 0.5 * up);
  // fix(v2) frame look, the storm: under the cell the sun is shaded (F.storm.y, down to 0.08) and the overcast deck scatters
  // its light down as sky light (the storm water's own reasoning: render/water.js STORM_WATER); the boat lacked it and read
  // dark grey where v1's sail and hull stay a light grey in the rain. × STORM_BOAT_SKY at the storm's full dark
  let amb = max(sky, vec3f(0.0)) + lake;   // the overcast's light is grey (the storm's steel, render/shaders.js stormGrade): its share neutral
  return amb + vec3f(0.86, 0.92, 1.0) * dot(amb, vec3f(0.2126, 0.7152, 0.0722)) * ((STORM_BOAT_SKY - 1.0) * F.storm.x * F.storm.z) + nightLightAt(n) + ownNightLight(n) + duskRim(n);
}${aa}
// the sky a glossy face mirrors: the water's (render/sky.js skyRadianceMirror)
fn skyMirror(d: vec3f) -> vec3f { return skyRadianceMirror(d); }
// the moon's highlight on a glossy face of normal n seen along v (BOAT_LIGHT.moon.spec): GGX, Schlick, a Kelemen visibility; 0 by
// day, with the moon down, under the deck and in a storm (the sun's own seals)
fn moonSpecAt(n: vec3f, v: vec3f, rough: f32, f0: vec3f) -> vec3f {
  let l = normalize(F.moon.xyz); let nl = dot(n, l);
  if (F.moon.y <= 0.0 || nl <= 0.0) { return vec3f(0.0); }
  let h = normalize(v + l); let nh = max(dot(n, h), 0.0); let vh = max(dot(v, h), 0.05);
  let r = max(rough, ${Vf.moon.minRough.toFixed(3)}); let a2 = r * r * r * r;
  let dd = nh * nh * (a2 - 1.0) + 1.0; let D = a2 / (PI * dd * dd);
  let Fr = f0 + (1.0 - f0) * pow(1.0 - vh, 5.0);
  let e = ${Vf.moon.spec.toFixed(4)} * moonShare() * transAt(Rg + F.sky.z, l.y) * F.storm.y * (1.0 - boatDay());
  return vec3f(${Vf.moon.colour.map(e=>e.toFixed(3)).join(`, `)}) * (D * Fr * (0.25 / (vh * vh)) * nl * e);
}
// the boat's own deck light (BOAT_LIGHT.own): the boat's shaders and the figures aboard her; others (the kayaks, the race props) take none
fn ownNightLight(n: vec3f) -> vec3f {
  ${e?Uf(typeof e==`string`?e:``):`return vec3f(0.0);`}
}`}var Gf=Wf(),Kf=Wf({own:!0}),qf=e=>`
const NAV_K = ${xf.k.toFixed(4)}; const NAV_REACH = ${xf.reach.toFixed(2)}; const NAV_EDGE = ${(xf.edge/2).toFixed(2)}; const NAV_SOFT2 = ${(xf.soft*xf.soft).toFixed(4)};
fn navCut(x: f32) -> f32 { return smoothstep(-NAV_EDGE, NAV_EDGE, x); }
fn navLightAt(p: vec3f, n: vec3f) -> vec3f {
  let f = ${e}.nav[3].xyz; let st = vec3f(-f.z, 0.0, f.x);
  var e = vec3f(0.0);
  for (var i = 0; i < 3; i++) {
    let L = ${e}.nav[i];
    if (L.w <= 0.0) { continue; }
    let d = p - L.xyz; let r2 = dot(d, d); let r = sqrt(r2);
    if (r > NAV_REACH || r < 1e-4) { continue; }
    let fall = L.w * NAV_K / (r2 + NAV_SOFT2) * (1.0 - smoothstep(0.6 * NAV_REACH, NAV_REACH, r)) * max(dot(n, -d / r), 0.0);
    let b = degrees(atan2(dot(d, st), dot(d, f)));   // the bearing from the bow, + to starboard
    var c = vec3f(1.0, 0.95, 0.85);
    if (i == 0) { c = vec3f(1.0, 0.22, 0.16) * navCut(-b) * navCut(112.5 + b) + vec3f(0.2, 1.0, 0.45) * navCut(b) * navCut(112.5 - b); }
    else if (i == 1) { c = c * navCut(abs(b) - 112.5); }
    e += c * fall;
  }
  return e;
}`,Jf=`
// the sun's irradiance across its rays at the camera's altitude (zero below the horizon), the sky's on level ground
fn sunPerp() -> vec3f { let rC = Rg + F.sky.z; let s = normalize(F.sun.xyz); return F.sky.x * transAt(rC, s.y) * step(0.0, raySphere(vec3f(0.0, rC, 0.0), s, Rg) * -1.0) * F.storm.y; }   // M5e: × the storm cell's shade at the eye
fn shadowAt(p: vec3f, nl: f32) -> f32 {
  let lp = SH.vp * vec4f(p, 1.0);
  let uv = lp.xy * vec2f(0.5, -0.5) + 0.5;
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0 || lp.z < 0.0 || lp.z > 1.0) { return 1.0; }
  let bias = ${bf.bias} * (1.0 + 2.0 * (1.0 - nl));
  let d = 1.0 / f32(textureDimensions(tShadow).x);   // perf(v2) phone: the map's own size (2048², 1024² at L2 and L3)
  var s = 0.0;
  s += textureSampleCompare(tShadow, sShadow, uv + vec2f(-0.5, -0.5) * d, lp.z - bias);
  s += textureSampleCompare(tShadow, sShadow, uv + vec2f(0.5, -0.5) * d, lp.z - bias);
  s += textureSampleCompare(tShadow, sShadow, uv + vec2f(-0.5, 0.5) * d, lp.z - bias);
  s += textureSampleCompare(tShadow, sShadow, uv + vec2f(0.5, 0.5) * d, lp.z - bias);
  return s * 0.25;
}${qf(`SH`)}
${Mt}
${Kf}${Ui}
// Under the water (fix/v2-keel-visible, 2026-11-18: the keel unseen in a knockdown; a dark fin through clear water is right as
// long as the physics holds, each water clarity its own). Below the drawn
// surface at its own world point (the boat's water patch, render/boat/waterline.js; not the hull frame's y < 0, which kept a
// raised keel hidden) a part is seen through the water as Tessie and the bed are (render/underwater.js): drawn where the
// refracted eye ray finds it (farther along the ray, so the surface is in front and its Fresnel blend covers it), lit by the
// light left at its depth (K down the refracted sun; the sky's light from above, Snell's window), and its image lost into the
// water's own body along the path up at K plus the image's scatter and the weather's (wind, rain, storm). A fin under clear
// shallow water reads as a softened dark shape; deeper, murkier, at night or in the storm it fades into the lake. Over the
// surface: drawn as before; a 10 cm blend under the waterline. The deck, the cockpit and the rig never take the water.
${Hi}
${wa}
// where a point under the water is drawn, and its surface crossing (uwApparent about the local water's height)
fn uwPlace(wp: vec3f, yl: f32) -> UwP {
  var o: UwP; o.p = wp; o.air = wp;
  if (!wpOn()) { return o; }
  let h = waterAt(wp.xz); let d = (h - wp.y) * wpGate(yl); let H = F.cam.y - h;
  if (d <= 0.0 || H <= 0.05) { return o; }
  let dv = wp.xz - F.cam.xz; let hz = length(dv);
  if (hz < 1e-6) { o.air = vec3f(F.cam.x, h, F.cam.z); return o; }
  let s = uwCrossing(H, hz, d); let u = dv / hz;
  let q = F.cam.xz + u * s * (H + d) / H;
  o.p = vec3f(q.x, wp.y, q.y); o.air = vec3f(F.cam.x + u.x * s, h, F.cam.z + u.y * s);
  return o;
}
// lit: the surface's colour in the air; alb its albedo, n its world normal; world the point, air its eye ray's crossing
fn underwater(lit: vec3f, alb: vec3f, n: vec3f, world: vec3f, air: vec3f, yl: f32) -> vec3f {
  let k = underWeight(world, yl);
  if (k <= 0.0) { return lit; }
  let d = max(waterAt(world.xz) - world.y, 0.0);
  let path = max(distance(world, air), d);
  let s = normalize(F.sun.xyz); let sdy = uwSunDownY();
  let sunU = normalize(vec3f(s.x / NW, sdy, s.z / NW));
  let eTop = 0.98 * (LIGHT.sun.rgb + LIGHT.sky.rgb);   // the light entering the water (the bed's E)
  let eSun = sunPerp() * shadowAt(world, max(dot(n, s), 0.0)) * exp(-WK * d / sdy) * 0.98;
  let fD = smoothstep(0.0, 0.35, s.y) * UW_DSHARE;
  let up01 = 0.5 + 0.5 * n.y; let skyDown = exp(-WK * d);
  let eSky = LIGHT.sky.rgb * 0.98 * skyDown * up01 * up01 + eTop * skyDown * RINF * (1.0 - up01) * UW_UPWELL * 4.0;
  let litU = alb / PI * (eSun * max(dot(n, sunU), 0.0) * mix(0.6, 1.0, fD) + eSky);
  let img = exp(-(WK + vec3f(uwScatter())) * path);
  let keep = select(1.0, F.look.x, F.look.x > 0.0);   // the water's and the bed's exposure keep (sim/exposure.js waterKeep)
  return mix(lit, WUP * keep * (litU * img + eTop * RINF / PI * (1.0 - img)), k);
}
// the boats' mirrors in the water (2026-11-19, after the glass boat's; render/tessie.js fsMirror's way): what stands above the
// water drawn flipped through it after the water, shaded where it really is, its Fresnel share, fading with height (fadeM: the sails
// are tall), broken by a moving shimmer and swayed by the waves (more with the wind), faint in a storm's rough water
fn mirSway(wp: vec3f) -> vec3f {
  var w = wp; let dd = min(-w.y, 12.0); let tt = F.cam.w; let sw = mix(UW_SWAY0, UW_SWAY1, uwWindK()) * 1.6;
  w.x += sw * dd * sin(w.z * 0.9 + tt * 1.7); w.z += sw * dd * sin(w.x * 0.8 - tt * 1.3); return w;
}
fn mirHash(p: vec2f) -> f32 { var q = fract(vec3f(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
fn mirNoise(p: vec2f) -> f32 { let i = floor(p); let f = fract(p); let u = f * f * (3.0 - 2.0 * f);
  return mix(mix(mirHash(i), mirHash(i + vec2f(1.0, 0.0)), u.x), mix(mirHash(i + vec2f(0.0, 1.0)), mirHash(i + vec2f(1.0, 1.0)), u.x), u.y); }
// the mirror's coverage at a flipped point (srcY: its height over the water) and its depth (the surface point along the view)
fn mirAlpha(world: vec3f, srcY: f32, fadeM: f32) -> f32 {
  let dir = world - F.cam.xyz; let cosV = abs(normalize(dir).y);
  let fres = 0.02 + 0.98 * pow(1.0 - cosV, 5.0);
  let tt = F.cam.w;
  let rip = 0.55 + 0.45 * mirNoise(vec2f(world.x * 0.9 + world.y * 2.0, world.z * 0.9 + tt * 0.8)) * mirNoise(vec2f(world.x * 3.1 + tt * 1.3, world.z * 3.1));
  let rough = (1.0 - 0.55 * uwWindK()) * (1.0 - 0.85 * F.storm.x);
  return fres * 0.6 * exp(-srcY / fadeM) * rip * rough;
}
fn mirDepth(world: vec3f) -> f32 {
  let eye = F.cam.xyz; let k = (eye.y - 0.12) / max(eye.y - world.y, 1e-3);
  let cp = F.viewProj * vec4f(eye + (world - eye) * k, 1.0); return cp.z / cp.w;
}
struct MirOut { @location(0) c: vec4f, @builtin(frag_depth) depth: f32 }`,Yf=e=>`${e}
@group(0) @binding(0) var<uniform> F: Frame;
${ye}
${xe}
${Ce}
${Be}
${zf}
${Jf}
${jf}`,Xf=e=>`diagnostic(off, derivative_uniformity);
${e}
@group(0) @binding(0) var<uniform> F: Frame;
${ye}
${xe}
${Ce}
${Be}
${zf}
${Jf}
${jf}
struct V { @builtin(position) pos: vec4f, @location(0) world: vec3f, @location(1) n: vec3f, @location(2) col: vec3f, @location(3) mr: vec2f, @location(4) yl: f32, @location(5) air: vec3f }
@vertex fn vs(@location(0) p: vec3f, @location(1) n: vec3f, @location(2) c: vec3f, @location(3) mr: vec2f) -> V {
  let w = M.m * vec4f(p, 1.0);
  var o: V; o.world = w.xyz; o.n = (M.n * vec4f(n, 0.0)).xyz; o.col = c; o.mr = mr; o.yl = (M.q.w + p.y) * M.q.z + (1.0 - M.q.z) * 1.0;
  let ap = uwPlace(w.xyz, o.yl); o.air = ap.air;   // under the water: where the refracted eye ray finds it
  o.pos = F.viewProj * vec4f(ap.p, 1.0);
  return o;
}
@vertex fn vsMirror(@location(0) p: vec3f, @location(1) n: vec3f, @location(2) c: vec3f, @location(3) mr: vec2f) -> V {
  let w = M.m * vec4f(p, 1.0); var o: V; o.yl = (M.q.w + p.y) * M.q.z + (1.0 - M.q.z) * 1.0;
  let src = w.xyz; var f = vec3f(src.x, -src.y, src.z); o.air = src; f = mirSway(f);
  o.world = f; let nn = (M.n * vec4f(n, 0.0)).xyz; o.n = vec3f(nn.x, -nn.y, nn.z); o.col = c; o.mr = mr; o.pos = F.viewProj * vec4f(f, 1.0); return o;
}
@fragment fn fsMirror(v: V) -> MirOut {
  let srcY = -v.world.y;
  if (srcY < 0.03 || rivalCut(v.pos.xy)) { discard; }
  if (dot(v.n, F.cam.xyz - v.world) < 0.0) { discard; }   // the faces the mirrored view sees
  var s = v; s.world = vec3f(v.air.x, srcY, v.air.z); s.n = vec3f(v.n.x, -v.n.y, v.n.z); s.yl = 1.0;
  let col = solidCol(s);
  var Tair = vec3f(1.0); let inS = aerialParts(v.pos.xy, v.world, &Tair);
  let a = mirAlpha(v.world, srcY, 6.0);
  var o: MirOut; o.c = vec4f((col * Tair + inS) * a, a); o.depth = mirDepth(v.world); return o;
}
@fragment fn fs(v: V) -> @location(0) vec4f {
  if (rivalCut(v.pos.xy)) { discard; }   // a near rival crossfading with her middle boat (regatta/lod.js)
  if (M.p.z > 0.0 && fract(52.9829189 * fract(dot(v.pos.xy, vec2f(0.06711056, 0.00583715)))) < M.p.z) { discard; }   // M3b: the M3 hull dissolving out as v1's models come in (boatModels.js ign)
  let col = solidCol(v);
  var Tair = vec3f(1.0);
  let inS = aerialParts(v.pos.xy, v.world, &Tair);
  return vec4f(col * Tair + inS, 1.0);
}
@fragment fn fsContact(v: V) -> @location(0) vec4f { if (rivalCut(v.pos.xy)) { discard; } return vec4f(v.col, 1.0); }   // the ropes' contact shade (multiplied)
fn solidCol(v: V) -> vec3f {
  let V = normalize(F.cam.xyz - v.world);
  var n = normalize(v.n);
  var alb = v.col;
  var metal = v.mr.x; var rough = clamp(v.mr.y, 0.05, 1.0); var cloth = smoothstep(0.93, 0.97, v.mr.y);   // a fabric (roughness 0.97 and over: the lazy bag's canvas, boat/boomBag.js) mirrors next to no sky at a grazing angle
  var fuzz = 0.0; var skyK = 1.0; var envK = 1.0; var specK = 1.0;
  if (v.mr.x < -0.5) {   // a rope (boat/deckRopes.js: mr = (−(1 + s), kind + 0.9 t)): the braided cover's colour and relief
    let rp = ropeLook(v, n, V); n = rp.n; alb = rp.alb * 0.88; metal = 0.0; rough = ROPE_ROUGH; cloth = 1.0; fuzz = 1.0;   // (alb × 0.88, round 3: duller in the sun: the cover's fibres scatter, a season's grime)
    skyK = mix(0.3, 1.0, smoothstep(0.55, 1.1, v.yl)); envK = 0.3 * skyK; specK = 0.3;   // (specK: a matte braid's sun sheen is faint: a broad GGX lobe at full strength greyed the navy to a pale blue); down in the cockpit well the walls and seats hide most of the sky (the models bake that into the sole; a rope there must not glow against it)   // fibres: next to no sky mirror (a thin tube is mostly grazing: a mirror there read as white wire)
  }
  let s = normalize(F.sun.xyz);
  let nl = max(dot(n, s), 0.0);
  let crest = crestLit(v.world, s) * cloudSunAt(v.world, s);
  rimGlow = SLOOP_RIM * mix(0.20, 1.0, crest);
  let eSun = sunPerp() * crest * shadowAt(v.world, nl);
  let eSky = deckIrradiance(n, v.world) * skyK;
  if (M.p.w > 0.5) { alb = mix(alb, tintOf(M.p.w), topsides(v.yl, n.y)); }   // R4: a rival's topsides colour (0 for the player: unchanged)
  let f0 = mix(vec3f(0.04), alb, metal);
  let diff = alb * (1.0 - metal) / PI * (eSun * nl + eSky + navLightAt(v.world, n));
  var R = reflect(-V, n); R = normalize(vec3f(R.x, max(R.y, 0.02), R.z));
  let fres = f0 + (1.0 - f0) * pow(1.0 - max(dot(n, V), 0.0), 5.0);
  let env = skyMirror(R) * fres * (1.0 - 0.7 * specRough(rough, n));   // the sky's mirror, dull on a rough surface (or one bending faster than a pixel)
  let spec = ggxSpec(n, V, s, rough, f0) * eSun + moonSpecAt(n, V, rough, f0);   // the moon's sheen with the sun's
  var col = diff + env * envK * (1.0 - 0.88 * cloth) + spec * specK * (1.0 - 0.6 * cloth);   // (envK: a rope's grazing Fresnel off loose fibres is no mirror: it outlined each tube in sky blue in the shaded well)
  // the rope's fibre fuzz: loose filaments at the silhouette catch the light (a soft rim, the cover's own colour, a little lighter)
  let rim = pow(1.0 - abs(dot(n, V)), 3.0);
  col += fuzz * skyK * rim * ROPE_FUZZ * mix(alb, vec3f(dot(alb, vec3f(0.33))), 0.4) / PI * (eSun * (0.35 + 0.65 * nl) + eSky);
  let wetEdge = (1.0 - smoothstep(0.01, 0.38, v.world.y)) * (1.0 - boatDay());
  col *= 1.0 - 0.36 * wetEdge;
  col = underwater(col, alb, n, v.world, v.air, v.yl);
  return col;
}
// --- the rope's cover (boat/deckRopes.js; a double-braid polyester: 16 carriers, 8 each way, in a 2-over-2 twill) ---
// t (0..1 round), s (m along): the carriers wind helically both ways (ROPE_LAY m a turn); in each crossing cell one direction is
// on top by the twill's rule; each strand a rounded bulge with a groove between; the fleck carriers (one each way) in the
// kind's colour. Under a pixel the relief and the strands fade to their mean (no shimmer at the chase camera)
const ROPE_ROUGH = 0.82; const ROPE_FUZZ = 0.12; const ROPE_LAY = 0.042; const ROPE_NC = 8.0; const ROPE_BUMP = 0.0006;
fn ropeFleck(kind: f32) -> vec3f {
  if (kind < 0.5) { return vec3f(-1.0); }
  if (kind < 1.5) { return vec3f(0.34, 0.34, 0.32); }     // white (a season of sun and grime: a fleck reads off-white, not paper)
  if (kind < 2.5) { return vec3f(0.55, 0.035, 0.03); }    // red
  if (kind < 3.5) { return vec3f(0.03, 0.10, 0.42); }     // blue
  if (kind < 4.5) { return vec3f(0.03, 0.26, 0.07); }     // green
  if (kind < 5.5) { return vec3f(0.025, 0.025, 0.03); }   // black
  return vec3f(0.62, 0.42, 0.12);                         // gold
}
fn rhash(x: f32) -> f32 { return fract(sin(x * 12.9898) * 43758.5453); }
fn rnoise(x: f32) -> f32 { let i = floor(x); let f = fract(x); let u = f * f * (3.0 - 2.0 * f); return mix(rhash(i), rhash(i + 1.0), u); }
struct RopeL { n: vec3f, alb: vec3f }
fn ropeLook(v: V, n0: vec3f, Vd: vec3f) -> RopeL {
  let sA = -v.mr.x - 1.0; let kind = floor(v.mr.y); let t = fract(v.mr.y) / 0.9;
  let a = (t + sA / ROPE_LAY) * ROPE_NC; let b = (t - sA / ROPE_LAY) * ROPE_NC;
  let ia = floor(a); let ib = floor(b); let fa = fract(a); let fb = fract(b);
  let topA = fract((ia + ib) * 0.25) < 0.49;   // the 2-over-2 twill: along a strand, over two, under two
  // the footprint: the strands fade to their mean once a strand spans about a pixel
  let fw = max(fwidth(a), fwidth(b));
  let sharp = 1.0 - smoothstep(0.6, 1.5, fw);
  let fTop = select(fb, fa, topA); let fUnder = select(fa, fb, topA);
  let prof = sin(PI * fTop);                                   // across the top strand: a rounded bulge
  let dip = 0.55 + 0.45 * sin(PI * fUnder);                    // along it: lower where it dives under the next pair
  let h = prof * dip * sharp;
  // the strands' own tones (each carrier a little different), the groove's shade, the flecks
  let carrier = select(ib, ia, topA);
  let tone = 0.9 + 0.2 * rhash(carrier + select(17.0, 3.0, topA));
  var alb = v.col;
  let fl = ropeFleck(kind);
  let flA = select(0.0, 1.0, fract(ia / ROPE_NC) < 0.01) * select(0.0, 1.0, topA);
  let flB = select(0.0, 1.0, abs(fract(ib / ROPE_NC) - 0.5) < 0.01) * select(1.0, 0.0, topA);
  let fdot = smoothstep(0.55, 0.85, prof) * step(0.35, fract(select(ib, ia, topA) * 0.37 + floor(select(fb, fa, topA) * 2.0) * 0.5 + sA * 3.1));   // round 3: a fleck is a short dash mid-strand, not the whole carrier
  if (fl.x >= 0.0) { alb = mix(alb, mix(alb, fl, 0.03), 1.0 - sharp); alb = mix(alb, fl, (flA + flB) * fdot * sharp); }   // (1 carrier in 8, on top half the time, a fleck thinner than its strand: about 7 % of the mean)
  alb = alb * mix(1.0, tone * (0.62 + 0.38 * prof * dip), sharp) * mix(1.0, 0.93, 1.0 - sharp);   // the groove's shade (its mean under a pixel)
  // the life it has had: sun fade (lighter, greyer) and handling dirt in long patches along it; a soft fibre speckle
  let dirt = smoothstep(0.35, 0.95, rnoise(sA * 2.3 + kind * 7.1)) * 0.7 + 0.3 * rnoise(sA * 11.0 + 3.0);
  let lum = dot(alb, vec3f(0.2126, 0.7152, 0.0722));
  alb = mix(alb, vec3f(lum) * vec3f(0.93, 0.9, 0.84), 0.18 * dirt);
  alb = alb * (1.0 - 0.16 * dirt);
  // the relief: Mikkelsen's surface gradient from the screen derivatives of h (metres), no tangent frame needed
  let dpx = dpdx(v.world); let dpy = dpdy(v.world);
  let r1 = cross(dpy, n0); let r2 = cross(n0, dpx); let det = dot(dpx, r1);
  let hx = dpdx(h) * ROPE_BUMP; let hy = dpdy(h) * ROPE_BUMP;
  let grad = sign(det) * (hx * r1 + hy * r2);
  var n = normalize(abs(det) * n0 - grad);
  if (!(abs(det) > 1e-14) || dot(n, n0) < 0.3) { n = n0; }
  var o: RopeL; o.n = n; o.alb = alb; return o;
}`,Zf=e=>e===`old`?``:pf[e]?e:`a`,Qf=(e,t=``)=>`diagnostic(off, derivative_uniformity);
${e}
@group(0) @binding(0) var<uniform> F: Frame;
${ye}
${xe}
${Ce}
${Be}
${Bf}
${Jf}
const CREAM = vec3f(${wf.color.join(`, `)}); const GK_NAVY = vec3f(${Ef.navy.join(`, `)}); const GK_BRASS = vec3f(${Ef.brass.join(`, `)}); const CALB = ${wf.albedo}; const ROUGH = ${wf.roughness}; const CTAU = ${wf.transmit}; const FLUTTER = ${wf.flutter};
const CLOTH_AMB_K = ${Tf.k}; const CLOTH_AMB_D = ${Tf.d}; const CLOTH_AMB_BW = ${Tf.back.w}; const CLOTH_AMB_BP = ${Tf.back.p}; const CLOTH_AMB_BS = ${Tf.back.sunY};
${gf(Zf(t))}
const UVSTRIP = vec3f(${Of.map(e=>e.toFixed(5)).join(`, `)}); const CAMBER = ${wf.camberShade};
// the mainsail's graphics (render/sailArt.js; Mix, 2026-11-18): the shared glyph atlas, composed per fragment in the cloth's metres
@group(2) @binding(4) var tArt: texture_2d<f32>;
@group(2) @binding(5) var sArt: sampler;
${ff}
struct V { @builtin(position) pos: vec4f, @location(0) world: vec3f, @location(1) n: vec3f, @location(2) uv: vec2f, @location(3) met: vec2f, @location(4) fn_: vec3f, @location(5) tu: vec3f, @location(6) slope: f32 }
fn wavePair(u: f32, v: f32, t: f32) -> vec2f {
  let TAU2 = 6.28318530718;
  let a1 = (u * 2.2 - t * 3.1) * TAU2 + v * 5.0; let a2 = (u * 3.7 - t * 4.3) * TAU2 + v * 2.0 + 1.3;
  return vec2f(sin(a1) * 0.6 + sin(a2) * 0.4, cos(a1) * 0.6 * 2.2 * TAU2 + cos(a2) * 0.4 * 3.7 * TAU2);
}
fn ampAt(u: f32, luff: f32) -> f32 { return luff * (1.0 - smoothstep(0.0, 0.35, u)) * 0.6 + smoothstep(0.4, 1.0, luff) * (u * 0.7 + 0.3); }
@vertex fn vs(@location(0) p: vec3f, @location(1) n: vec3f, @location(2) uv: vec2f, @location(3) met: vec2f, @location(4) fln: vec3f, @location(5) tu: vec3f) -> V { return clothVs(p, n, uv, met, fln, tu); }
fn clothVs(p: vec3f, n: vec3f, uv: vec2f, met: vec2f, fln: vec3f, tu: vec3f) -> V {
  // the luff flutter (rig.js flutter(), the same wave): along the normal, from the luff amount by height and the time
  let luff = mix(M.p.z, M.p.w, smoothstep(0.3, 0.75, uv.y));
  let chord = max(met.x / max(uv.x, 1e-3), 0.05);
  let w = wavePair(uv.x, uv.y, M.p.y);
  let a = ampAt(uv.x, luff);
  let pl = p + n * (a * FLUTTER * chord * w.x);
  let wp = M.m * vec4f(pl, 1.0);
  var o: V; o.pos = F.viewProj * wp; o.world = wp.xyz; o.n = (M.n * vec4f(n, 0.0)).xyz; o.uv = uv; o.met = met; o.fn_ = (M.n * vec4f(fln, 0.0)).xyz;
  o.tu = (M.n * vec4f(tu, 0.0)).xyz; o.slope = a * w.y * FLUTTER;   // v1: the normal tilted by the wave's slope along the chord
  return o;
}
fn band(x: f32, w: f32) -> f32 { return 1.0 - smoothstep(w, w + max(fwidth(x), 1e-4), x); }
fn line(x: f32, period: f32, width: f32) -> f32 { let d = abs(fract(x / period + 0.5) - 0.5) * period; let fw = max(fwidth(x), 1e-4); return 1.0 - smoothstep(width * 0.5, width * 0.5 + fw, d); }
// the cloth's sky light as v1 shows it: v1's terms (below), scaled by k and pulled toward neutral by d: v1's AgX tone map
// lifts and desaturates a sail's shade side that v2's ACES fit leaves dark and blue (measured on the 21 kn frame)
fn clothAmb(e: vec3f, k: f32, d: f32) -> vec3f { let l = dot(e, vec3f(0.2126, 0.7152, 0.0722)); return mix(e, vec3f(l), d) * k; }
@vertex fn vsMirror(@location(0) p: vec3f, @location(1) n: vec3f, @location(2) uv: vec2f, @location(3) met: vec2f, @location(4) fln: vec3f, @location(5) tu: vec3f) -> V {
  var o = clothVs(p, n, uv, met, fln, tu);
  let src = o.world; var f = mirSway(vec3f(src.x, -src.y, src.z));
  o.pos = F.viewProj * vec4f(f, 1.0); o.world = f;
  o.n = vec3f(o.n.x, -o.n.y, o.n.z); o.fn_ = vec3f(o.fn_.x, -o.fn_.y, o.fn_.z); o.tu = vec3f(o.tu.x, -o.tu.y, o.tu.z);
  return o;
}
@fragment fn fsMirror(v: V, @builtin(front_facing) ff: bool) -> MirOut {
  let srcY = -v.world.y;
  if (srcY < 0.3 || rivalCut(v.pos.xy)) { discard; }
  var s = v; s.world = vec3f(v.world.x, srcY, v.world.z); s.n = vec3f(v.n.x, -v.n.y, v.n.z); s.fn_ = vec3f(v.fn_.x, -v.fn_.y, v.fn_.z); s.tu = vec3f(v.tu.x, -v.tu.y, v.tu.z);
  let c = clothCol(s, !ff);
  var Tair = vec3f(1.0); let inS = aerialParts(v.pos.xy, v.world, &Tair);
  let a = mirAlpha(v.world, srcY, 9.0);
  var o: MirOut; o.c = vec4f((c.rgb * Tair + inS) * a, a); o.depth = mirDepth(v.world); return o;
}
@fragment fn fs(v: V, @builtin(front_facing) ff: bool) -> @location(0) vec4f {
  if (rivalCut(v.pos.xy)) { discard; }   // a near rival crossfading with her middle boat (regatta/lod.js)
  let c = clothCol(v, ff);
  if (c.w > 0.0) { return c; }   // a debug view (?boatdebug)
  var Tair = vec3f(1.0);
  let inS = aerialParts(v.pos.xy, v.world, &Tair);
  return vec4f(c.rgb * Tair + inS, 1.0);
}
fn clothCol(v: V, ff: bool) -> vec4f {
  let V = normalize(F.cam.xyz - v.world);
  let hoist = M.q.x; let chordFoot = M.q.y; let isGk = M.q.z > 1.5; let isMain = M.q.z > 0.5 && !isGk;   // q.z: 0 the jib, 1 the main, 2 the gennaker
  let sx = v.met.x; let h = v.met.y; let chordHere = sx / max(v.uv.x, 1e-3);
  let fw = max(fwidth(sx) + fwidth(h), 1e-5);
  // --- v1's sails.js clothMaterial, term for term ---
  // the layers: crosscut seams (0.35), the tapes (1), the corner patches (2), the battens' pockets (1), the reef bands (0.5)
  let tilt = select(0.32, 0.08, isMain); let panel = select(${wf.panelM.jib}, ${wf.panelM.main}, isMain);
  var seam = line(h - sx * tilt, panel, 0.025);
  var gkBase = GK_NAVY;
  if (isGk) {${_f(Zf(t))}
  }
  ${Pd(Io,Df)}
  let across = 0.92 + smoothstep(0.0, 0.45, v.uv.x) * 0.08 - smoothstep(0.8, 1.0, v.uv.x) * 0.04;
  // the cloth's colour: cream Dacron; the gennaker's nylon navy with a cream head and one brass stripe between
  var base = CREAM;
  if (isGk && GK_LOOK == 1) { base = gkBase; } else if (isGk) { let vv = v.uv.y; let fwv = max(fwidth(vv), 1e-4); base = mix(mix(GK_NAVY, GK_BRASS, smoothstep(0.735 - fwv, 0.735 + fwv, vv)), CREAM, smoothstep(0.765 - fwv, 0.765 + fwv, vv)); }
  let alb = mix(base * CALB * across * (1.0 - min(layers, 2.0) * 0.06) * (1.0 - pockets * 0.10), UVSTRIP, uvStrip) * (1.0 - reefPts * 0.45);
  // the shading normal (v1's normalNode): the camber amplified, a plain weave (1.6 mm, faded once a thread is under a
  // pixel) and soft crinkles (0.2–0.5 m), the flutter's slope along the chord; on the face's side (faceDirection)
  let fd = select(-1.0, 1.0, ff);
  let n0 = normalize(v.n);
  // Follow the same lower and upper fill as the flutter. Under tension
  // the belly reads in a longer highlight and small wrinkles pull smooth.
  let tension = detail * saturate(1.0 - mix(M.p.z, M.p.w, smoothstep(0.3, 0.75, v.uv.y)));
  let nc = n0 + (n0 - normalize(v.fn_)) * (CAMBER + tension * 0.22);
  let tU = normalize(v.tu); let tV = normalize(cross(nc, tU));
  let fine = 1.0 - smoothstep(0.0006, 0.0016, fw);
  let wx = sin(sx * ${(2*Math.PI/.0016).toFixed(3)}); let wy = sin(h * ${(2*Math.PI/.0016).toFixed(3)});
  let crx = sin(sx * 13.1 + sin(h * 4.3) * 2.0) * sin(h * 9.7 + sx * 2.1);
  let cry = sin(h * 15.7 + sin(sx * 5.9) * 1.7) * sin(sx * 7.3 - h * 1.3);
  let wrinkle = 0.035 - 0.019 * tension;
  let tl = tU * (wx * fine * 0.06 + crx * wrinkle) + tV * (wy * fine * 0.06 + cry * wrinkle);
  let n = normalize(nc + tl - tU * v.slope) * fd;
  let s = normalize(F.sun.xyz);
  let nl = max(dot(n, s), 0.0);
  let sh = shadowAt(v.world, nl);
  let crest = crestLit(v.world, s) * cloudSunAt(v.world, s);
  rimGlow = mix(0.20, 1.0, crest);
  let eSun = sunPerp() * crest;
  ${Zf(t)===`a`?vf:``}
  // Use the camera-facing cloth normal for transmission.
  let ng = n0 * fd; let ncam = select(ng, -ng, dot(ng, V) < 0.0);
  let back = max(dot(-ncam, s), 0.0);
  // Fade the daytime ambient lift as the sun shines through the cloth.
  let day = boatDay(); let amb = deckIrradiance(n, v.world);
  let eSky = clothAmb(mix(amb, LIGHT.sky.rgb * (0.5 + 0.5 * n.y) + amb + LIGHT.sky.rgb * 0.25 * (0.5 - 0.5 * n.y), day), mix(1.0, CLOTH_AMB_K * (1.0 - CLOTH_AMB_BW * crest * pow(max(back, 1e-6), CLOTH_AMB_BP) * smoothstep(0.0, CLOTH_AMB_BS, s.y)), day), CLOTH_AMB_D * day);
  // the night light through the cloth from its far side (the moon behind the sail: CTAU per layer, as the sun's below)
  let rgh = select(ROUGH, GK_ROUGH, isGk); let tau = select(CTAU, GK_TAU, isGk);   // the gennaker's nylon (GK_LOOKS; the default: the Dacron's)
  // coated ripstop nylon has a soft satin sheen, never a tight band: rough, and its specular weighted down (GK_SPEC; 1 for the Dacron)
  let spk = select(1.0, GK_SPEC, isGk);
  let thru = (1.0 - day) * tau * pow(0.45, layers) * (1.0 - uvStrip) * nightLightAt(-ncam);
  let F0 = vec3f(0.04);
  let fres = F0 + (1.0 - F0) * pow(1.0 - max(dot(n, V), 0.0), 5.0);
  var col = alb / PI * (eSun * sh * nl + eSky + navLightAt(v.world, n));   // three: Lambert, no (1 − F) on the diffuse
  col += (ggxSpec(n, V, s, rgh, F0) * eSun * sh + moonSpecAt(n, V, rgh, F0)) * spk;
  var R = reflect(-V, n); R = normalize(vec3f(R.x, max(R.y, 0.02), R.z));
  col += skyMirror(R) * fres * (1.0 - 0.7 * rgh) * spk;   // the environment's specular, blurred at 0.72
  // the sun through the cloth (back, above), each layer passing ≈ 0.45; the UV strip blocks it
  // The far face of thin cloth also transmits diffuse light. Keep the
  // warm return in the shade and let reinforcement layers block it.
  let bounce = groundReturn(leeFill(s.y, nl * sh));
  // Single cloth just inside the leech tape catches the backlight.
  let edgeLight = detail * (1.0 - smoothstep(0.0, 0.145, chordHere - sx - select(0.16, 0.045, isMain))) * (1.0 - tapes);
  let transmission = tau * pow(0.45, layers) * (1.0 - uvStrip) * (1.0 + 0.35 * edgeLight * back);
  col += (eSun * back + bounce) * transmission * base / PI;
  col += alb * bounce * (0.5 - 0.5 * n.y) / PI;
  col += thru / PI * base;
  // the mainsail's graphics (the main only; r: cloth code, ink A, ink B, the number's glyphs; render/sailArt.js packArt): the boat's
  // cloth and its print. The print is on the cloth: the near face's ink takes the cloth's own shading; the far face's shows through
  // the weave (mirrored, as a real sail's), faint when front-lit, a dark silhouette when the sun is behind; every print blocks the
  // light through the cloth
  // the race look (2026-11-25): the jib takes the boat's cloth as well (its record carries the same code; no print on it)
  if (!isGk && M.r.x > 0.5) {
    let code = u32(M.r.x + 0.5) - 1u; let ci = i32(code % 16u); let roseA = f32(code / 16u) * 0.01;
    var cc = CREAM; var ct = CTAU; var cr = ROUGH; var scr = 0.0;
    if (ci == 1) { cc = vec3f(0.905, 0.896, 0.855); ct = 0.24; cr = 0.70; }                   // white Dacron #F4F3EE
    else if (ci == 2) { cc = vec3f(0.815, 0.716, 0.521); ct = 0.21; cr = 0.72; }               // cream / tan Dacron #E9DCBF
    else if (ci == 3) { cc = vec3f(0.156, 0.165, 0.184); ct = 0.07; cr = 0.42; scr = 1.0; }    // grey laminate #6E7177
    else if (ci == 4) { cc = vec3f(0.024, 0.026, 0.031); ct = 0.02; cr = 0.38; scr = -1.0; }   // black laminate #2B2D31
    else if (ci == 5) { cc = vec3f(0.40, 0.425, 0.46); ct = 0.10; cr = 0.40; scr = 1.0; }      // silver laminate #A9ADB3 (the player's: a pale grey film over a dark scrim)
    let gr = vec4f(dpdx(sx), dpdy(sx), dpdx(h), dpdy(h));
    let nearS = !ff;   // the front face is the port face (the grid's winding: the normal to port with the boom amidships)
    var iN = vec2f(0.0); var iF = vec2f(0.0);
    if (isMain) {
      iN = artInk(sx, h, nearS, M.r.w, gr); iN.y *= roseA;
      iF = artInk(sx, h, !nearS, M.r.w, gr); iF.y *= roseA;   // phones too: the A/B showed no cost above noise
    }
    let inkA = artInkC(vec3f(M.r.y, 0.0, 0.0)); let inkB = artInkC(vec3f(M.r.z, 0.0, 0.0));
    // a laminate's scrim: diagonal threads every 9 cm (darker on grey, a lighter glint on black), gone once under a pixel
    let thr = max(line(sx + h * 0.6, 0.09, 0.006), line(sx - h * 0.6, 0.09, 0.006)) * (1.0 - smoothstep(0.004, 0.012, fw));
    // a laminate's tri-radial panels: seams fanning from the clew over the lower sail and from the head over the upper (a
    // 12 mm tape 3 m out), kept to a soft pixel line at the follow camera, gone past 5 cm a pixel
    var rad = 0.0;
    if (scr != 0.0) {
      let aC = atan2(h, max(chordFoot - sx, 0.01)); let aH = atan2(hoist - h, max(sx, 0.01));
      let wC = 1.0 - smoothstep(0.54, 0.66, h / max(hoist, 1e-3));
      rad = max(line(aC, 0.105, 0.004) * wC, line(aH, 0.115, 0.004) * (1.0 - wC)) * (1.0 - smoothstep(0.02, 0.05, fw));
    }
    var a2 = cc * CALB * across * (1.0 - min(layers, 2.0) * 0.06) * (1.0 - pockets * 0.10) * (1.0 - reefPts * 0.45);
    a2 = a2 * (1.0 - thr * max(scr, 0.0) * 0.18) + vec3f(0.05) * thr * max(-scr, 0.0);
    a2 = a2 * (1.0 - rad * 0.14);
    a2 = mix(a2, select(UVSTRIP, vec3f(0.035), scr != 0.0), uvStrip);   // the jib's UV strip: the canvas on Dacron, graphite on a laminate
    let lumA = dot(inkA, vec3f(0.2126, 0.7152, 0.0722)); let lumB = dot(inkB, vec3f(0.2126, 0.7152, 0.0722));
    let lumC = dot(cc, vec3f(0.2126, 0.7152, 0.0722));
    a2 = a2 * (1.0 - clamp(ct * 1.6 * (iF.x * max(lumC - lumA, 0.0) + iF.y * max(lumC - lumB, 0.0)) / max(lumC, 0.05), 0.0, 0.6));
    a2 = mix(a2, inkB * CALB * across, iN.y);
    a2 = mix(a2, inkA * CALB * across, iN.x);
    let fl = mix(vec3f(1.0), inkA * 0.25, iN.x) * mix(vec3f(1.0), inkA * 0.25, iF.x) * mix(vec3f(1.0), inkB * 0.3, iN.y) * mix(vec3f(1.0), inkB * 0.3, iF.y);
    col = a2 / PI * (eSun * sh * nl + eSky + navLightAt(v.world, n));   // fix(v2) boat night light: her own lights on the print too
    col += ggxSpec(n, V, s, cr, F0) * eSun * sh + moonSpecAt(n, V, cr, F0);
    col += skyMirror(R) * fres * (1.0 - 0.7 * cr);
    col += eSun / PI * ct * pow(0.45, layers) * (1.0 - uvStrip) * back * (1.0 + 0.35 * edgeLight * back) * cc * fl;
    col += (1.0 - day) * ct * pow(0.45, layers) * (1.0 - uvStrip) * nightLightAt(-ncam) / PI * cc * fl;   // the night light through the printed cloth (thru's, by its cloth)
  }
  if (M.q.w > 0.5) { let m = M.q.w; if (m < 1.5) { return vec4f(vec3f(nl), 1.0); } if (m < 2.5) { return vec4f(vec3f(back), 1.0); } if (m < 3.5) { return vec4f(eSun * 0.1, 1.0); } if (m < 4.5) { return vec4f(vec3f(layers / 3.0), 1.0); } return vec4f(vec3f(sh), 1.0); }   // ?boatdebug=1..5: nl, back, the sun, the layers, the shadow
  return vec4f(col, -1.0);
}`,$f=e=>`diagnostic(off, derivative_uniformity);
${e}
@group(0) @binding(0) var<uniform> F: Frame;
${ye}
${xe}
${Ce}
${Be}
${zf}
${Jf}
struct V { @builtin(position) pos: vec4f, @location(0) col: vec3f, @location(1) cover: f32, @location(2) side: f32, @location(3) world: vec3f }
@vertex fn vs(@location(0) p: vec3f, @location(1) o: vec3f, @location(2) side: f32, @location(3) diam: f32, @location(4) c: vec3f) -> V {
  let wp = M.m * vec4f(p, 1.0); let wo = M.m * vec4f(o, 1.0);
  let clip = F.viewProj * wp; let clipO = F.viewProj * wo;
  let aspect = F.res.x / F.res.y;
  // Homogeneous direction and width keep a rope crossing the eye plane from flipping or flaring.
  let along = clipO.xy * clip.w - clip.xy * clipO.w;
  let dir = normalize(along * vec2f(aspect, 1.0) + vec2f(1e-6, 0.0));
  let nrm = vec2f(-dir.y, dir.x) / vec2f(aspect, 1.0);
  // Negative diameters mark telltales with a 2.2 px minimum. Real ropes fade below one pixel.
  let det = diam < 0.0; let actual = abs(diam) * M.p.x;
  let width = max(actual, select(1.0, 2.2, det) * clip.w);
  let cover = clamp(actual / max(width, 1e-6), select(0., .9, det), 1.);
  let off = nrm * (width / F.res.y) * side;
  return V(vec4f(clip.xy + off, clip.zw), c, cover, side, wp.xyz);
}
@fragment fn fs(v: V) -> @location(0) vec4f {
  let round = sqrt(max(1.0 - v.side * v.side, 0.0)) * 0.45 + 0.55;
  let e = (sunPerp() * 0.5 * shadowAt(v.world, 0.5) + LIGHT.sky.rgb) / PI;
  var Tair = vec3f(1.0);
  let inS = aerialParts(v.pos.xy, v.world, &Tair);
  // A soft fibre rim reflects the colour of the incident light at grazing angles.
  let col = (v.col * round + vec3f(.055 * (1. - round))) * e * Tair + inS;
  return vec4f(col * v.cover, v.cover);   // premultiplied
}
// #20: a jib telltale behind the cloth (drawn where the depth says something is in front): its shadow through the sail, 42 %
@fragment fn fsGhost(v: V) -> @location(0) vec4f {
  let e = (sunPerp() * 0.5 + LIGHT.sky.rgb) / PI;
  let a = 0.42 * v.cover;
  return vec4f(v.col * 0.5 * e * a, a);
}`,ep=e=>`${e}
@group(0) @binding(0) var<uniform> F: Frame;
${zf}
@vertex fn vs(@location(0) p: vec3f) -> @builtin(position) vec4f { return SH.vp * (M.m * vec4f(p, 1.0)); }`,tp=e=>`${e}
@group(0) @binding(0) var<uniform> F: Frame;
${zf}
const FLUTTER = ${wf.flutter};
fn wave(u: f32, v: f32, t: f32) -> f32 { let T = 6.28318530718; return sin((u * 2.2 - t * 3.1) * T + v * 5.0) * 0.6 + sin((u * 3.7 - t * 4.3) * T + v * 2.0 + 1.3) * 0.4; }
fn ampAt(u: f32, luff: f32) -> f32 { return luff * (1.0 - smoothstep(0.0, 0.35, u)) * 0.6 + smoothstep(0.4, 1.0, luff) * (u * 0.7 + 0.3); }
@vertex fn vs(@location(0) p: vec3f, @location(1) n: vec3f, @location(2) uv: vec2f, @location(3) met: vec2f) -> @builtin(position) vec4f {
  let luff = mix(M.p.z, M.p.w, smoothstep(0.3, 0.75, uv.y));
  let chord = max(met.x / max(uv.x, 1e-3), 0.05);
  let pl = p + n * (ampAt(uv.x, luff) * FLUTTER * chord * wave(uv.x, uv.y, M.p.y));
  return SH.vp * (M.m * vec4f(pl, 1.0));
}`,np=e=>(e.fill(0),e[0]=e[5]=e[10]=e[15]=1,e),rp=(e,t,n,r)=>(np(e),e[12]=t,e[13]=n,e[14]=r,e),ip=(e,t)=>{np(e);let n=Math.cos(t),r=Math.sin(t);return e[0]=n,e[2]=-r,e[8]=r,e[10]=n,e},ap=(e,t)=>{np(e);let n=Math.cos(t),r=Math.sin(t);return e[5]=n,e[6]=r,e[9]=-r,e[10]=n,e},op=(e,t)=>{np(e);let n=Math.cos(t),r=Math.sin(t);return e[0]=n,e[1]=r,e[4]=-r,e[5]=n,e},sp=(e,t,n,r)=>(np(e),e[0]=1/t,e[5]=1/t,e[10]=-1/(r-n),e[14]=-n/(r-n),e);function cp(e,t,n){let r=Math.abs(n[1])>.95?[0,0,1]:[0,1,0],i=[n[0],n[1],n[2]],a=i[1]*r[2]-i[2]*r[1],o=i[2]*r[0]-i[0]*r[2],s=i[0]*r[1]-i[1]*r[0],c=Math.hypot(a,o,s)||1;a/=c,o/=c,s/=c;let l=o*i[2]-s*i[1],u=s*i[0]-a*i[2],d=a*i[1]-o*i[0];return e[0]=a,e[4]=o,e[8]=s,e[12]=-(a*t[0]+o*t[1]+s*t[2]),e[1]=l,e[5]=u,e[9]=d,e[13]=-(l*t[0]+u*t[1]+d*t[2]),e[2]=-i[0],e[6]=-i[1],e[10]=-i[2],e[14]=i[0]*t[0]+i[1]*t[1]+i[2]*t[2],e[3]=0,e[7]=0,e[11]=0,e[15]=1,e}function lp({device:e,reg:t,frameBGL:n,frameBG:r,U:i,frameStruct:a=ie(),sky:o,hdrTarget:s,msaa:u=1,depthFormat:d=`depth32float`,dims:f=l,vessel:p=c,timestamps:m=null,errors:h=[],shadowSize:g=bf.size,telltales:_=!0,waterAt:v=null,mirrors:y=!1,under:b=!1,gkGrid:x=`full`,boomDetail:S=!0,bagColour:C=bc,genn:w=``,ropes:T=`full`,tellFloor:E=!0,lap:D=!0}){let O=GPUBufferUsage.COPY_DST,k=GPUBufferUsage.VERTEX|O,A=GPUBufferUsage.INDEX|O,j=(t,n,r)=>{let i=Math.max(16,Math.ceil(n.byteLength/4)*4),a=e.createBuffer({label:t,size:i,usage:r});if(n.byteLength%4){let t=new n.constructor(i/n.BYTES_PER_ELEMENT);t.set(n),e.queue.writeBuffer(a,0,t)}else e.queue.writeBuffer(a,0,n);return a},M=performance.now(),N=Fc(f,{foils:!1}),P=Uc(Vc(f)),I=Rc(f),L=T===`full`?Ju():null,R=[{name:`hull`,slot:$.hull,mesh:N},{name:`keel`,slot:$.keel,mesh:I.keel},{name:`rudder`,slot:$.rudder,mesh:I.rudder},{name:`mast`,slot:$.rig,mesh:P.mast},{name:`boom`,slot:$.boom,mesh:P.boom},{name:`bag`,slot:$.boom,mesh:wc(1,{colour:C}),player:!0},{name:`bag-rival`,slot:$.boom,mesh:wc(1,{colour:C}),rival:!0,shut:!1},{name:`bag-rival-shut`,slot:$.boom,mesh:wc(0,{colour:C}),rival:!0,shut:!0},...L?[{name:`ropes`,slot:$.keel,mesh:L,player:!0,ropes:!0},{name:`rope-contact`,slot:$.keel,mesh:L.contact,player:!0,ropes:!0,contact:!0},{name:`ropes-live`,slot:$.keel,mesh:$u(0),player:!0,ropes:!0}]:[]].map(e=>({...e,pos:j(`boat-${e.name}-pos`,e.mesh.position,k),nrm:j(`boat-${e.name}-nrm`,e.mesh.normal,k),col:j(`boat-${e.name}-col`,e.mesh.color,k),mr:j(`boat-${e.name}-mr`,e.mesh.mr,k),idx:j(`boat-${e.name}-idx`,e.mesh.index,A),fmt:e.mesh.index instanceof Uint32Array?`uint32`:`uint16`,count:e.mesh.index.length})),ee=R.find(e=>e.name===`bag`),z={open:1,near:!0,refills:0},B=R.find(e=>e.name===`ropes-live`),te={near:!0,refills:0,carX:0},V=e=>e.ropes&&!te.near||e.contact,H=R.find(e=>e.contact),U=[[0,0],[0,0]],ne=(e,t,n=1)=>{let r=e.mesh,i=1;if(r.ranges){let e=r.ranges,a=e.inner[0]+e.inner[1],o=e.core[1]-a+(t?e.detail[1]:0);n>.001?(U[0][0]=0,U[0][1]=a+o):(U[0][0]=0,U[0][1]=e.outer[1],U[1][0]=a,U[1][1]=o,i=2)}else U[0][0]=0,U[0][1]=r.coreCount!=null&&!t?r.coreCount:e.count;return i},re=(e,t,n,r,i)=>{let a=0,o=ne(t,n,r);for(let t=0;t<o;t++)e.drawIndexed(U[t][1],1,U[t][0]),i.calls++,a+=U[t][1]/3;return i.triangles+=a,a},G=[[`main`,Jc.main,us,$.main],[`jib`,Jc.jib,vs,$.jib]].map(([e,[t,n],r,i])=>{let a=Wc(t,n);return{name:e,g:a,fn:r,slot:i,key:``,hoist:0,pos:j(`boat-${e}-pos`,a.position,k),nrm:j(`boat-${e}-nrm`,a.normal,k),uv:j(`boat-${e}-uv`,a.uv,k),met:j(`boat-${e}-met`,a.metric,k),fln:j(`boat-${e}-fln`,a.flatN,k),tan:j(`boat-${e}-tan`,a.tanU,k),idx:j(`boat-${e}-idx`,a.index,A)}}),ae=Wc(...As[x]??As.full),K={name:`gennaker`,g:ae,fn:zs,slot:$.gk,key:``,hoist:0,shown:!1,pos:j(`boat-gk-pos`,ae.position,k),nrm:j(`boat-gk-nrm`,ae.normal,k),uv:j(`boat-gk-uv`,ae.uv,k),met:j(`boat-gk-met`,ae.metric,k),fln:j(`boat-gk-fln`,ae.flatN,k),tan:j(`boat-gk-tan`,ae.tanU,k),idx:j(`boat-gk-idx`,ae.index,A)},oe=fl(1536),se={pos:j(`boat-rib-pos`,oe.position,k),oth:j(`boat-rib-oth`,oe.other,k),side:j(`boat-rib-side`,oe.side,k),diam:j(`boat-rib-diam`,oe.diam,k),col:j(`boat-rib-col`,oe.color,k),idx:j(`boat-rib-idx`,oe.index,A)},ce=ml(P.wires),le=yu(P.rig),ue=fl(192),de={pos:j(`boat-tell-pos`,ue.position,k),oth:j(`boat-tell-oth`,ue.other,k),side:j(`boat-tell-side`,ue.side,k),diam:j(`boat-tell-diam`,ue.diam,k),col:j(`boat-tell-col`,ue.color,k),idx:j(`boat-tell-idx`,ue.index,A)},fe=_!==!1,pe=0,me={jib:{g:null,luff:0,luffTop:0,shown:!1},main:{g:null,luff:0,luffTop:0,shown:!1}},he=performance.now()-M,ge=[];for(let e=0;e<5;e++){let t=G.map(t=>{let n=Wc(t.g.nu,t.g.nv),r=`boat-r${e}-${t.name}`;return{name:t.name,g:n,fn:t.fn,uv:t.uv,idx:t.idx,hoist:0,pos:j(`${r}-pos`,n.position,k),nrm:j(`${r}-nrm`,n.normal,k),met:j(`${r}-met`,n.metric,k),fln:j(`${r}-fln`,n.flatN,k),tan:j(`${r}-tan`,n.tanU,k)}});ge.push({base:$.rivals+e*kf.n,sails:t,key:-1,boat:null,fresh:!1,Mroot:Zi(),Mrig:Zi(),Mboom:Zi(),Mrud:Zi(),W:new Float32Array(20),WF:new Float32Array(20),pose:{x:0,heave:0,z:0,heading:0,heel:0,pitch:0,boomAngle:0,jibAngle:0,mainFill:1,jibFill:1,mainDraft:1,jibDraft:1,jibBacked:0,rudderAngle:0,tint:0,bare:0,art:0,dither:0},desc:{main:{boomRad:0,fill:1,draft:1,reef:0},jib:{sheetRad:0,fill:1,draft:1,furl:0,backed:0}}})}let _e=0,ve=0,ye=0,be=0,xe={calls:0,triangles:0,rivals:0},Se=[],Ce=[],we=new Uint8Array(5),Te=[0,0],Ee=()=>!0,De=[`always`,`far`],Oe=[0,0,0,0],ke=[0,0,0,0],Ae=new Float32Array(Rf/4*$.N),je=e.createBuffer({label:`boat-models`,size:Ae.byteLength,usage:GPUBufferUsage.UNIFORM|O}),Me=new Float32Array(36),Ne=1,Pe=0,Fe=!0,q=!1,Ie=-1,Re=null,ze=new Float32Array(16),Be=[0,0,0],Ve=new Float32Array(16),He=e.createBuffer({label:`boat-shadow`,size:144,usage:GPUBufferUsage.UNIFORM|O}),Ue=e.createTexture({label:`boat-shadow-map`,size:[g,g],format:`depth32float`,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}).createView(),We=e.createSampler({label:`boat-shadow-cmp`,compare:`less`,magFilter:`linear`,minFilter:`linear`}),Ge=GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,Ke=e.createBindGroupLayout({label:`boat`,entries:[{binding:0,visibility:Ge,buffer:{type:`uniform`,hasDynamicOffset:!0,minBindingSize:256}},{binding:1,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`depth`}},{binding:2,visibility:GPUShaderStage.FRAGMENT,sampler:{type:`comparison`}},{binding:3,visibility:Ge,buffer:{type:`uniform`}},{binding:4,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`float`,viewDimension:`2d`}},{binding:5,visibility:GPUShaderStage.FRAGMENT,sampler:{type:`filtering`}}]}),qe=uf(e),Je=qe.view,Ye=qe.sampler,Xe=[0,1,2,3,4,5].map(e=>nf(Qd(e,e?void 0:`USA 28`))),Ze=[0,0,0,0],Qe=[0,0,0,1],$e=Af(Mf),et=e.createBindGroup({label:`boat`,layout:Ke,entries:[{binding:0,resource:{buffer:je,size:Rf}},{binding:1,resource:Ue},{binding:2,resource:We},{binding:3,resource:{buffer:He}},{binding:4,resource:Je},{binding:5,resource:Ye}]}),tt=e.createTexture({label:`boat-shadow-none`,size:[1,1],format:`depth32float`,usage:GPUTextureUsage.TEXTURE_BINDING}),nt=e.createBindGroup({label:`boat-shadow-pass`,layout:Ke,entries:[{binding:0,resource:{buffer:je,size:Rf}},{binding:1,resource:tt.createView()},{binding:2,resource:We},{binding:3,resource:{buffer:He}},{binding:4,resource:Je},{binding:5,resource:Ye}]}),rt=e.createPipelineLayout({bindGroupLayouts:[n,o.skyBGL,Ke]}),it=e.createBindGroupLayout({label:`boat-glb`,entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,buffer:{type:`read-only-storage`}},{binding:1,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`float`,viewDimension:`2d-array`}},{binding:2,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`float`,viewDimension:`2d-array`}},{binding:3,visibility:GPUShaderStage.FRAGMENT,sampler:{type:`filtering`}}]}),at=e.createPipelineLayout({bindGroupLayouts:[n,o.skyBGL,Ke,it]}),ot=t.group?.(`boatModels`),st=pa(f),ct=Ul({device:e,reg:t,layout:at,frameStruct:a,head:Yf(a),hdrTarget:s,msaa:u,depthFormat:d,glbBGL:it,errors:h,under:b?e=>_a(e,ya,st):null,live:D}),lt=Td({device:e,reg:t,frameBGL:n,skyBGL:o.skyBGL,boatBGL:Ke,head:Yf(a),hdrTarget:s,msaa:u,depthFormat:d});ot!=null&&t.group(ot);let ut=(e,t=12)=>({arrayStride:t,attributes:[{shaderLocation:e,offset:0,format:`float32x3`}]}),dt=e=>({arrayStride:8,attributes:[{shaderLocation:e,offset:0,format:`float32x2`}]}),ft=e=>({arrayStride:4,attributes:[{shaderLocation:e,offset:0,format:`float32`}]}),pt={format:d,depthWriteEnabled:!0,depthCompare:`greater`},mt=t.shader(`boat-solid`,Xf(a)),ht=t.shader(`boat-cloth`,Qf(a,w)),gt=t.shader(`boat-ribbon`,$f(a));if(t.add(`boat-solid`,{layout:rt,vertex:{module:mt,entryPoint:`vs`,buffers:[ut(0),ut(1),ut(2),dt(3)]},fragment:{module:mt,entryPoint:`fs`,targets:[s]},primitive:{topology:`triangle-list`,cullMode:`back`},depthStencil:pt,multisample:{count:u}}),b){let e=t.group?.(`under`),n=t.shader(`boat-solid-under`,_a(Xf(a),va,st));t.add(`boat-solid-under`,{layout:rt,vertex:{module:n,entryPoint:`vs`,buffers:[ut(0),ut(1),ut(2),dt(3)]},fragment:{module:n,entryPoint:`fs`,targets:[s]},primitive:{topology:`triangle-list`,cullMode:`back`},depthStencil:pt,multisample:{count:u}});let r={UM_SIDE:Le.over};t.add(`boat-solid-under-up`,{layout:rt,vertex:{module:n,entryPoint:`vs`,buffers:[ut(0),ut(1),ut(2),dt(3)],constants:r},fragment:{module:n,entryPoint:`fs`,targets:[s],constants:r},primitive:{topology:`triangle-list`,cullMode:`back`},depthStencil:pt,multisample:{count:u}});let i=t.shader(`boat-cloth-under`,_a(Qf(a,w),ba,st)),o={UM_SIDE:Le.thin};t.add(`boat-cloth-under`,{layout:rt,vertex:{module:i,entryPoint:`vs`,buffers:[ut(0),ut(1),dt(2),dt(3),ut(4),ut(5)],constants:o},fragment:{module:i,entryPoint:`fs`,targets:[s],constants:o},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:pt,multisample:{count:u}}),e!=null&&t.group(e)}if(t.add(`boat-cloth`,{layout:rt,vertex:{module:ht,entryPoint:`vs`,buffers:[ut(0),ut(1),dt(2),dt(3),ut(4),ut(5)]},fragment:{module:ht,entryPoint:`fs`,targets:[s]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:pt,multisample:{count:u}}),y){let e={color:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`},alpha:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`}},n={format:d,depthWriteEnabled:!1,depthCompare:`greater-equal`};t.add(`boat-solid-mirror`,{layout:rt,vertex:{module:mt,entryPoint:`vsMirror`,buffers:[ut(0),ut(1),ut(2),dt(3)]},fragment:{module:mt,entryPoint:`fsMirror`,targets:[{...s,blend:e}]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:n,multisample:{count:u}}),t.add(`boat-cloth-mirror`,{layout:rt,vertex:{module:ht,entryPoint:`vsMirror`,buffers:[ut(0),ut(1),dt(2),dt(3),ut(4),ut(5)]},fragment:{module:ht,entryPoint:`fsMirror`,targets:[{...s,blend:e}]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:n,multisample:{count:u}})}let _t={color:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`},alpha:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`}};if(t.add(`boat-ribbon`,{layout:rt,vertex:{module:gt,entryPoint:`vs`,buffers:[ut(0),ut(1),ft(2),ft(3),ut(4)]},fragment:{module:gt,entryPoint:`fs`,targets:[{...s,blend:_t}]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:d,depthWriteEnabled:!1,depthCompare:`greater`},multisample:{count:u}}),T===`full`||T===`lite`){let e={color:{srcFactor:`zero`,dstFactor:`src`,operation:`add`},alpha:{srcFactor:`zero`,dstFactor:`one`,operation:`add`}};t.add(`boat-rope-contact`,{layout:rt,vertex:{module:mt,entryPoint:`vs`,buffers:[ut(0),ut(1),ut(2),dt(3)]},fragment:{module:mt,entryPoint:`fsContact`,targets:[{...s,blend:e}]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:d,depthWriteEnabled:!1,depthCompare:`greater`},multisample:{count:u}})}let vt=t.group?.(`boatDetail`);t.add(`boat-detail`,{layout:rt,vertex:{module:gt,entryPoint:`vs`,buffers:[ut(0),ut(1),ft(2),ft(3),ut(4)]},fragment:{module:gt,entryPoint:`fs`,targets:[{...s,blend:_t}]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:d,depthWriteEnabled:!0,depthCompare:`greater`},multisample:{count:u}}),t.add(`boat-ribbon-ghost`,{layout:rt,vertex:{module:gt,entryPoint:`vs`,buffers:[ut(0),ut(1),ft(2),ft(3),ut(4)]},fragment:{module:gt,entryPoint:`fsGhost`,targets:[{...s,blend:_t}]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:d,depthWriteEnabled:!1,depthCompare:`less`},multisample:{count:u}}),vt!=null&&t.group(vt);let yt=()=>!t.groupOf||t.ready(t.groupOf(`boat-detail`)),bt=t.shader(`boat-shadow-solid`,ep(a)),xt=t.shader(`boat-shadow-cloth`,tp(a)),St={format:`depth32float`,depthWriteEnabled:!0,depthCompare:`less`};t.add(`boat-shadow-solid`,{layout:rt,vertex:{module:bt,entryPoint:`vs`,buffers:[ut(0)]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:St}),t.add(`boat-shadow-cloth`,{layout:rt,vertex:{module:xt,entryPoint:`vs`,buffers:[ut(0),ut(1),dt(2),dt(3)]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:St});let J={a:Zi(),b:Zi(),c:Zi(),d:Zi()},Ct=Zi(),wt=Zi(),Tt=Zi(),Et=Zi(),Dt=Zi(),Ot=Zi(),kt=Zi(),At=Zi(),jt=Zi(),Mt=Zi(),Nt=Zi(),Pt=Zi(),Ft=p.sockets?.wheel??[0,1.2,2.59],It=0,Lt=null,Rt=!0,zt=[],{HULL:Bt}=f,Vt=[0,Bt.mastStepY+f.RIG.mastTop+.05,Bt.mastStepZ],Ht=[0,P.rig.S.gooseneck,P.rig.S.goosenZ],Ut=0,Wt=0,Gt=0,Kt=0,qt=[],Jt=(e,t,n,r,i=Ze,a=null)=>{let o=Rf/4*e;Ae.set(t,o),Et.set(t),Et[12]=Et[13]=Et[14]=0,Ae.set(Et,o+16),Ae[o+32]=n[0],Ae[o+33]=n[1],Ae[o+34]=n[2],Ae[o+35]=n[3],Ae[o+36]=r[0],Ae[o+37]=r[1],Ae[o+38]=r[2],Ae[o+39]=r[3],Ae[o+40]=i[0],Ae[o+41]=i[1],Ae[o+42]=i[2],Ae[o+43]=i[3],a?Ae.set(a,o+44):Ae.fill(0,o+44,o+44+20)},Yt=new Float32Array(20),Xt=new Float32Array(20),Zt={t:0},Qt={t:0,coarse:!0},$t=0,en=(e,t,n,r)=>{let i=performance.now();return Sa(e,t[12],t[14],t[8],t[10],v?(e,t)=>v(e,t,r):n),$t+=performance.now()-i,e},tn=[0,0,0,0],nn=[[`wheel`,$.wheel],[`traveller`,$.trav],[`anchor`,$.anchor]],rn=!0,an=[.024,.023,.02],on={name:`rode`,points:[],diameterM:-.022,color:an},sn=[],cn={name:`pennant`,points:[],diameterM:.016,color:[.686,.631,.509]},ln=[];function un(t,n){ye++;let r=!1;for(let i=0;i<_e;i++){let a=ge[Ce[(ye+i)%_e]],o=a.pose,s=a.base;rp(J.a,o.x,o.heave,o.z),ip(J.b,-o.heading),ea(J.c,J.a,J.b),ap(J.a,o.pitch),ea(J.d,J.c,J.a),op(J.b,-o.heel),ea(a.Mroot,J.d,J.b),rp(J.a,0,Bt.mastStepY,Bt.mastStepZ),ea(a.Mrig,a.Mroot,J.a),rp(J.a,Ht[0],Ht[1],Ht[2]),ea(J.c,a.Mrig,J.a),ip(J.b,o.boomAngle),ea(a.Mboom,J.c,J.b),rp(J.a,0,0,Bt.rudderZ),ea(J.c,a.Mroot,J.a),ip(J.b,-o.rudderAngle),ea(J.d,J.c,J.b),rp(J.a,0,0,-Bt.rudderZ),ea(a.Mrud,J.d,J.a),Oe[0]=n,Oe[1]=t,Oe[2]=0,Oe[3]=o.tint,ke[0]=0,ke[1]=0,ke[2]=1,ke[3]=0,Qt.t=t,en(a.W,a.Mroot,o.heave,Qt),Ca(a.WF,a.W),Jt(s+kf.hull,a.Mroot,Oe,ke,Ze,a.W),Oe[2]=1,Jt(s+kf.glb,a.Mroot,Oe,ke,Qe,a.W),Oe[2]=0,Oe[3]=0,Jt(s+kf.keel,a.Mroot,Oe,ke,Ze,a.W),Jt(s+kf.rudder,a.Mrud,Oe,ke,Ze,a.W),ke[3]=Bt.mastStepY,Jt(s+kf.rig,a.Mrig,Oe,ke,Ze,a.WF),ke[2]=0,ke[3]=0,Jt(s+kf.boom,a.Mboom,Oe,ke,Ze,a.WF);let c=Xl(o);if(!o.bare){if(c!==a.key&&(!r||a.fresh)){a.fresh||(r=!0),a.fresh=!1,a.key=c,ve++;let t=a.desc.main,n=a.desc.jib;Yl(o,t,n);for(let r of a.sails)r.hoist=qc(r.g,r.fn,r.name===`main`?t:n),e.queue.writeBuffer(r.pos,0,r.g.position),e.queue.writeBuffer(r.nrm,0,r.g.normal),e.queue.writeBuffer(r.met,0,r.g.metric),e.queue.writeBuffer(r.fln,0,r.g.flatN),e.queue.writeBuffer(r.tan,0,r.g.tanU)}for(let e of a.sails){let r=e.name===`main`,i=r?a.desc.main:a.desc.jib;Oe[0]=n,Oe[1]=t,Oe[2]=1-Math.min(1,Math.max(0,i.fill)),Oe[3]=Oe[2],ke[0]=e.hoist,ke[1]=r?Io.boom:Io.jibLP,ke[2]=+!!r,ke[3]=0,Jt(s+(r?kf.main:kf.jib),a.Mrig,Oe,ke,o.art>0?Xe[Math.min(Xe.length-1,o.art)]:Ze,a.WF)}}}for(let e=0;e<_e;e++){let t=ge[Ce[e]];if(t.pose.dither)for(let e=0;e<kf.n;e++)Ae[Rf/4*(t.base+e)+28]=t.pose.dither}}function dn(e,n,r=!1){let i=ct.ready,a=r?nt:et,o=!1;for(let s=0;s<_e;s++){let c=ge[Ce[s]];if(r&&Math.hypot(c.pose.x-Te[0],c.pose.z-Te[1])>20)continue;o=!0;let l=o=>{e.setPipeline(t.get(o));for(let t of R){if(t.slot===$.hull&&i||t.player||t.shut!=null&&t.shut!==!!c.pose.bare)continue;let o=c.base+(t.slot===$.hull?kf.hull:t.slot===$.keel?kf.keel:t.slot===$.rudder?kf.rudder:t.slot===$.rig?kf.rig:kf.boom);e.setBindGroup(2,a,[o*Rf]),e.setVertexBuffer(0,t.pos),r||(e.setVertexBuffer(1,t.nrm),e.setVertexBuffer(2,t.col),e.setVertexBuffer(3,t.mr)),e.setIndexBuffer(t.idx,t.fmt);let s=re(e,t,!1,+!t.shut,n);r||(Kt+=s)}},u=()=>{for(let t of De){let i=ct.range(t);i.count&&(e.drawIndexed(i.count,1,i.first),n.calls++,n.triangles+=i.count/3,r||(Kt+=i.count/3))}};l(r?`boat-shadow-solid`:W(t,`boat-solid`));let d=r||!Ee(c.pose.x,c.pose.z)?null:F(t,`boat-solid`);if(d&&l(d),i){if(r?ct.bindVB(e,!1):(e.setBindGroup(3,ct.bg),ct.bindVB(e),e.setPipeline(t.get(W(t,`boat-glb`)))),e.setBindGroup(2,a,[(c.base+kf.glb)*Rf]),!r){e.setPipeline(t.get(`boat-glb-cabin`));{let t=ct.range(`cabin`);t.count&&(e.drawIndexed(t.count,1,t.first),n.calls++,n.triangles+=t.count/3,Kt+=t.count/3)}e.setPipeline(t.get(`boat-glb-portal`));{let t=ct.range(`portal`);t.count&&(e.drawIndexed(t.count,1,t.first),n.calls++)}e.setPipeline(t.get(W(t,`boat-glb`)))}u();let i=d&&F(t,`boat-glb`);i&&(e.setPipeline(t.get(i)),u())}if(!c.pose.bare){e.setPipeline(t.get(r?`boat-shadow-cloth`:W(t,`boat-cloth`)));for(let t of c.sails)e.setBindGroup(2,a,[(c.base+(t.name===`main`?kf.main:kf.jib))*Rf]),e.setVertexBuffer(0,t.pos),e.setVertexBuffer(1,t.nrm),e.setVertexBuffer(2,t.uv),e.setVertexBuffer(3,t.met),r||(e.setVertexBuffer(4,t.fln),e.setVertexBuffer(5,t.tan)),e.setIndexBuffer(t.idx,`uint16`),e.drawIndexed(t.g.index.length),n.calls++,n.triangles+=t.g.triangles,r||(Kt+=t.g.triangles)}}r&&o&&be++}return{hull:N,parts:P,sails:G,wires:ce,buildMs:he,bgl:Ke,bg:et,shadowView:Ue,SLOT:$,shadowRead:{view:Ue,sampler:We,buffer:He},sailArt:{bytes:qe.bytes,bakeMs:qe.bakeMs},setRivalArt(e){e.forEach((e,t)=>{e&&(Xe[t+1]=nf(e))})},setRivals(e,t=null){_e=Math.max(0,Math.min(5,e|0)),we.fill(0),Ce.length=_e;for(let e=0;e<_e;e++){let n=t[e].key,r=n==null?e:ge.findIndex(e=>e.boat===n);r>=0&&we[r]&&(r=-1),Ce[e]=r,r>=0&&(we[r]=1)}for(let e=0;e<_e;e++)if(Ce[e]<0){let n=we.indexOf(0);Ce[e]=n,we[n]=1,ge[n].boat=t[e].key??null,ge[n].key=-1,ge[n].fresh=!0}for(let e=0;e<5;e++)we[e]||(ge[e].boat=null);for(let e=0;e<_e;e++){let n=t[e],r=ge[Ce[e]].pose;r.x=n.x,r.heave=n.heave??0,r.z=n.z,r.heading=n.heading??0,r.heel=n.heel??0,r.pitch=n.pitch??0,r.boomAngle=n.bare?0:n.boomAngle??0,r.jibAngle=n.jibAngle??0,r.mainFill=n.mainFill??1,r.jibFill=n.jibFill??1,r.mainDraft=n.mainDraft??1,r.jibDraft=n.jibDraft??1,r.jibBacked=+!!n.jibBacked,r.rudderAngle=n.rudderAngle??0,r.tint=n.tint??0,r.bare=+!!n.bare,r.art=n.art??0,r.dither=n.dither>0?n.dither:0}},get crewHulls(){Se.length=_e;for(let e=0;e<_e;e++)Se[e]=ge[Ce[e]];return Se},eachRival(e){for(let t=0;t<_e;t++){let n=ge[Ce[t]];e(n.pose,n.W,Ce[t])}},get rivals(){return{n:_e,fills:ve,shadows:be,max:5,slots:ge.map(e=>e.boat)}},get triangles(){return Kt},get crewFrame(){return Nf.x==null?null:(If.M=Ct,If.heel=Nf.heel??0,If.pitch=Nf.pitch??0,If.boom=Nf.boomAngle??0,If.rudder=Nf.rudderAngle??0,If.heave=Nf.heave??0,If.u=Nf.u??0,If.yawRate=Nf.yawRate??0,If.sheet=(Nf.mainSheet??0)+(Nf.jibSheet??0),If.jibSheet=Nf.jibSheet??0,If.jibFill=Nf.jibFill??1,If.furl=Nf.furl??0,If.awa=Nf.apparentWind?.angle??0,If.aws=Nf.apparentWind?.speed??0,If.lights=He,If)},setCrewTail(e){Pf=e&&e.end?e:null},get stats(){let e=ct.stats;return{instruments:lt.stats,lines:Ut,sailFills:Wt,cpuMs:+Gt.toFixed(3),waterPatchMs:+$t.toFixed(3),buildMs:+he.toFixed(1),hullTriangles:N.triangles,mastTriangles:P.mast.triangles,boomTriangles:P.boom.triangles,bag:{open:z.open,near:z.near,refills:z.refills,mainStowed:!!z.mainStowed,triangles:ee.mesh.triangles},ropes:B?{near:te.near,refills:te.refills,carX:+te.carX.toFixed(3),triangles:R.filter(e=>e.ropes&&!e.contact).reduce((e,t)=>e+t.mesh.triangles,0),contactTriangles:H?.mesh.triangles??0}:null,ribbonPoints:oe.points,models:{phase:e.phase,wireBytes:e.wireBytes,files:e.files,bytes:e.bytes,triangles:e.triangles,materials:e.materials,images:e.images,queued:e.queued,uploadFrames:e.uploadFrames,uploadMsMax:+e.uploadMsMax.toFixed(2),buildMs:+(e.buildMs??0).toFixed(1),decodeMs:+(e.decodeMs??0).toFixed(1),error:e.error,lodNear:ct.lod.near,lodDetail:ct.lod.detail},fade:+It.toFixed(3),gennaker:K.shown}},update(t,{t:n=0,gustPunch:r=0,focalPx:i=1e3,sun:a=[0,1,0],debug:o=0,eye:s=null,instant:c=!1,vhf:l=null,pxScale:u=1,viewH:d=720,kd:f=null}={}){let p=performance.now();If.gustPunch=r;let m=ka(t,Nf),h=f?.mix>0?f.mix:0,g=m.heave??0;if(m.kdWild=f?.wild>0?f.wild:0,ct.ready&&It<1&&(c?It=1:(Lt??=p,It=Math.min(1,(p-Lt)/1e3/Lf))),Rt=It<1,Ee=(e,t)=>!s||Math.hypot(s[0]-e,s[2]-t)<Le.nearM,s&&ct.ready&&ct.updateLod(Math.hypot(s[0]-m.x,s[1]-(m.heave??0),s[2]-m.z)),s){let e=Math.hypot(s[0]-m.x,s[1]-(m.heave??0),s[2]-m.z);z.near=S&&(z.near?e<kl.detailM+kl.band:e<kl.detailM-kl.band)}else z.near=S;if(B){if(s){let e=Math.hypot(s[0]-m.x,s[1]-(m.heave??0),s[2]-m.z);te.near=te.near?e<kl.detailM+kl.band:e<kl.detailM-kl.band}let t=(ct.ready?ct.set.traveller.x0:0)+il(m.boomAngle??0,m.traveller??0);te.near&&Math.abs(t-te.carX)>.01&&ed(B.mesh,t)&&(te.carX=t,te.refills++,e.queue.writeBuffer(B.pos,0,B.mesh.position),e.queue.writeBuffer(B.nrm,0,B.mesh.normal),e.queue.writeBuffer(B.col,0,B.mesh.color),e.queue.writeBuffer(B.mr,0,B.mesh.mr))}{let t=Math.round(uc(m.furl??0)*24)/24;t!==z.open&&(Ec(ee.mesh,t),z.open=t,z.refills++,e.queue.writeBuffer(ee.pos,0,ee.mesh.position),e.queue.writeBuffer(ee.nrm,0,ee.mesh.normal)),z.mainStowed=(m.furl??0)>lc.mainHidden}rp(J.a,m.x,m.heave??0,m.z),ip(J.b,-m.heading),ea(J.c,J.a,J.b),ap(J.a,m.pitch??0),ea(J.d,J.c,J.a),op(J.b,-(m.heel??0)),ea(Ct,J.d,J.b),rp(J.a,0,Bt.mastStepY,Bt.mastStepZ),ea(wt,Ct,J.a),rp(J.a,Ht[0],Ht[1],Ht[2]),ea(J.c,wt,J.a),ip(J.b,m.boomAngle??0),ea(Tt,J.c,J.b),tn[0]=i,tn[1]=n,tn[2]=0,tn[3]=0,$t=0,Zt.t=n,en(Yt,Ct,g,Zt),Ca(Xt,Yt);let _=t.hullTint??$e;tn[2]=It,tn[3]=_,Jt($.hull,Ct,tn,[h,g,1,0],Ze,Yt),tn[2]=0,tn[3]=0,Jt($.keel,Ct,tn,[h,g,1,0],Ze,Yt);let v=m.rudderAngle??0;if(rp(J.a,0,0,Bt.rudderZ),ea(J.c,Ct,J.a),ip(J.b,-v),ea(J.d,J.c,J.b),rp(J.a,0,0,-Bt.rudderZ),ea(kt,J.d,J.a),Jt($.rudder,kt,tn,[h,g,1,0],Ze,Yt),ct.ready){tn[2]=It,tn[3]=_,Jt($.glb,Ct,tn,[h,g,1,0],Ze,Yt),tn[3]=0,rp(J.a,Ft[0],Ft[1],Ft[2]),ea(J.c,Ct,J.a),op(J.b,-v*4),ea(Dt,J.c,J.b),Jt($.wheel,Dt,tn,[0,0,0,0],Ze,Xt);let e=ct.set.traveller,t=e.x0+il(m.boomAngle??0,m.traveller??0);rp(J.a,t,Gs(t)??e.y0,e.z0),ea(Ot,Ct,J.a),Jt($.trav,Ot,tn,[0,0,0,0],Ze,Xt);let r=m.anchorDrop??0;rn=m.anchorShown!==!1,rp(J.a,0,-r,0),ea(Nt,Ct,J.a),Jt($.anchor,Nt,tn,[h,g,1,-r],Ze,Yt),tn[2]=0;let i=Math.hypot(a[0],a[1],a[2])||1,o=lt.update(m,{t:n,sunElevDeg:Math.asin(Math.max(-1,Math.min(1,a[1]/i)))*180/Math.PI,vhf:l});ea(At,Ct,ld(J.a,o.cardAngle)),ea(jt,Ct,ud(J.a)),Jt($.inst,Ct,lt.P.hull,lt.Q.hull),Jt($.card,At,lt.P.card,lt.Q.card),Jt($.pod,jt,lt.P.pod,lt.Q.pod),ea(Mt,Ct,Cd(J.a)),Jt($.vhf,Mt,lt.P.vhf,lt.Q.vhf)}Jt($.rig,wt,tn,[h,g,1,Bt.mastStepY],Ze,Xt),Jt($.boom,Tt,tn,[0,0,0,0],Ze,Xt);let y=Aa(Es(m),m.proBackstay??null);for(let t of G){let r=t.name===`main`?y.main:y.jib,a=`${r.boomRad?.toFixed(3)??``}|${r.sheetRad?.toFixed(3)??``}|${r.fill.toFixed(2)}|${r.draft.toFixed(2)}|${r.reef??0}|${r.furl??0}|${r.backed??0}|${r.drop??0}|${(r.twistX??0).toFixed(2)}|${(r.lead??0).toFixed(2)}|${(r.fillLow??-1).toFixed(2)}|${(r.fillTop??-1).toFixed(2)}|${(r.trav??0).toFixed(2)}`;a!==t.key&&(t.key=a,t.hoist=qc(t.g,t.fn,r),Wt++,e.queue.writeBuffer(t.pos,0,t.g.position),e.queue.writeBuffer(t.nrm,0,t.g.normal),e.queue.writeBuffer(t.met,0,t.g.metric),e.queue.writeBuffer(t.fln,0,t.g.flatN),e.queue.writeBuffer(t.tan,0,t.g.tanU));let s=1-Math.min(1,Math.max(0,r.fillLow??r.fill)),c=1-Math.min(1,Math.max(0,r.fillTop??r.fill));f?.flog>0&&(s=Math.max(s,f.flog),c=Math.max(c,f.flog));let l=me[t.name];l.g=t.g,l.luff=s,l.luffTop=c,l.shown=t.name===`main`?(r.drop??0)<.3:(r.furl??0)<.6&&t.hoist>1,Jt(t.slot,wt,[i,n,s,c],[t.hoist,t.name===`main`?Io.boom:Io.jibLP*(1-(r.furl??0)),+(t.name===`main`),o||0],Xe[0],Xt)}let b=Ms(m);if(K.shown=!!b,b){let t=`${b.deploy.toFixed(3)}|${b.fill.toFixed(2)}|${b.angle.toFixed(3)}|${b.side.toFixed(2)}|${b.bang.toFixed(1)}`;t!==K.key&&(K.key=t,K.hoist=qc(K.g,K.fn,b),Wt++,e.queue.writeBuffer(K.pos,0,K.g.position),e.queue.writeBuffer(K.nrm,0,K.g.normal),e.queue.writeBuffer(K.met,0,K.g.metric),e.queue.writeBuffer(K.fln,0,K.g.flatN),e.queue.writeBuffer(K.tan,0,K.g.tanU));let r=b.lift>0?1-b.fill:0,a=Math.max(r,f?.flog??0);Jt($.gk,wt,[i,n,Math.max(r,f?.flog??0),a],[K.hoist,js.foot,2,o||0],Ze,Xt)}qt.length=0;for(let e of sl(m,n))qt.push(e);Pf&&!(m.furl>.5)&&qt.push(ol(Pf.side,Pf.end,Ff));for(let e of ce)qt.push(e);if(m.rode?.length>=2){ta(Pt,wt);let e=on.points;e.length=0,on.color=m.rodeColor??an,m.rode.forEach((t,n)=>{let r=sn[n]??(sn[n]=[0,0,0]);r[0]=Pt[0]*t[0]+Pt[4]*t[1]+Pt[8]*t[2]+Pt[12],r[1]=Pt[1]*t[0]+Pt[5]*t[1]+Pt[9]*t[2]+Pt[13],r[2]=Pt[2]*t[0]+Pt[6]*t[1]+Pt[10]*t[2]+Pt[14],e.push(r)}),qt.push(on)}if(m.pennant?.length>=2){ta(Pt,wt);let e=cn.points;e.length=0,m.pennant.forEach((t,n)=>{let r=ln[n]??(ln[n]=[0,0,0]);r[0]=Pt[0]*t[0]+Pt[4]*t[1]+Pt[8]*t[2]+Pt[12],r[1]=Pt[1]*t[0]+Pt[5]*t[1]+Pt[9]*t[2]+Pt[13],r[2]=Pt[2]*t[0]+Pt[6]*t[1]+Pt[10]*t[2]+Pt[14],e.push(r)}),qt.push(cn)}if(pl(oe,qt),Ut=qt.length,ja(e.queue,se,oe),fe){let t=s?Math.hypot(s[0]-m.x,s[1]-(m.heave??0)-5,s[2]-m.z):0,r=le.update(m,n,me,{instant:c,ppm:E&&t>.5?i/t/Math.max(u,.001):0,viewH:d});pl(ue,r),pe=le.jibLines*yf*6,ja(e.queue,de,ue)}_e&&un(n,i),Te[0]=m.x,Te[1]=m.z;let x=$.rivals;for(let e=0;e<_e;e++)x=Math.max(x,ge[Ce[e]].base+kf.n);e.queue.writeBuffer(je,0,Ae,0,Rf/4*x);let C=m.x,w=(m.heave??0)+5,T=m.z,D=[a[0],a[1],a[2]],O=Math.hypot(D[0],D[1],D[2])||1;D[0]/=O,D[1]/=O,D[2]/=O;let k=+(D[1]>Dd);if(Fe=Ne<=1||!q||k!==Ie||(Re?Re():Pe%Ne===1%Ne),Pe++,Fe){let e=[C+D[0]*bf.depth/2,w+D[1]*bf.depth/2,T+D[2]*bf.depth/2];cp(J.a,e,[-D[0],-D[1],-D[2]]),sp(J.b,bf.half,0,bf.depth),ea(J.c,J.b,J.a),Me.set(J.c,0),Me[16]=D[0],Me[17]=D[1],Me[18]=D[2],Me[19]=k,ze.set(J.c),Be[0]=C,Be[1]=w,Be[2]=T,Ie=k,q=!0}else{let e=C-Be[0],t=w-Be[1],n=T-Be[2];Ve.set(ze);for(let r=0;r<4;r++)Ve[12+r]=ze[12+r]-(ze[r]*e+ze[4+r]*t+ze[8+r]*n);Me.set(Ve,0)}Cf(Me,Ct,Math.asin(Math.max(-1,Math.min(1,D[1])))*180/Math.PI,!!t.anchorLight,Bt,Vt),e.queue.writeBuffer(He,0,Me),Gt=performance.now()-p},shadow(e,n,a=void 0){if(!Fe)return!1;let s=e.beginRenderPass({label:`boat-shadow`,colorAttachments:[],depthStencilAttachment:{view:Ue,depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`store`},timestampWrites:a});if(Me[19]>0){s.setBindGroup(0,r,[i.byteOffset]),s.setBindGroup(1,o.skyBG),s.setPipeline(t.get(`boat-shadow-solid`));for(let e of R)e.slot===$.hull&&!Rt||e.rival||V(e)||(s.setBindGroup(2,nt,[e.slot*Rf]),s.setVertexBuffer(0,e.pos),s.setIndexBuffer(e.idx,e.fmt),re(s,e,!1,z.open,n));if(ct.ready){ct.bindVB(s,!1),s.setBindGroup(2,nt,[$.glb*Rf]);for(let e of ct.staticRanges(zt)){let t=ct.range(e);t.count&&(s.drawIndexed(t.count,1,t.first),n.calls++,n.triangles+=t.count/3)}for(let[e,t]of nn){let r=ct.range(e);r.count&&(t!==$.anchor||rn)&&(s.setBindGroup(2,nt,[t*Rf]),s.drawIndexed(r.count,1,r.first),n.calls++,n.triangles+=r.count/3)}}_e&&dn(s,n,!0),s.setPipeline(t.get(`boat-shadow-cloth`));for(let e of K.shown?[...G,K]:G)e.name===`main`&&z.mainStowed||(s.setBindGroup(2,nt,[e.slot*Rf]),s.setVertexBuffer(0,e.pos),s.setVertexBuffer(1,e.nrm),s.setVertexBuffer(2,e.uv),s.setVertexBuffer(3,e.met),s.setIndexBuffer(e.idx,`uint16`),s.drawIndexed(e.g.index.length),n.calls++,n.triangles+=e.g.triangles)}return s.end(),!0},draw(e,n){Kt=0,e.setBindGroup(1,o.skyBG);let r=ct.ready,i=(t,r)=>{let i=ct.range(t);i.count&&(e.setBindGroup(2,et,[r*Rf]),e.drawIndexed(i.count,1,i.first),n.calls++,n.triangles+=i.count/3,Kt+=i.count/3)};r&&(e.setBindGroup(3,ct.bg),ct.bindVB(e),e.setPipeline(t.get(`boat-glb-cabin`)),i(`cabin`,$.glb),e.setPipeline(t.get(`boat-glb-portal`)),i(`portal`,$.glb));let a=r=>{e.setPipeline(t.get(r));for(let t of R)t.slot===$.hull&&!Rt||t.rival||V(t)||(e.setBindGroup(2,et,[t.slot*Rf]),e.setVertexBuffer(0,t.pos),e.setVertexBuffer(1,t.nrm),e.setVertexBuffer(2,t.col),e.setVertexBuffer(3,t.mr),e.setIndexBuffer(t.idx,t.fmt),Kt+=re(e,t,z.near,z.open,n))},s=n=>{e.setBindGroup(3,ct.bg),ct.bindVB(e),e.setPipeline(t.get(n));for(let e of ct.staticRanges(zt))i(e,$.glb);i(`wheel`,$.wheel),i(`traveller`,$.trav),rn&&i(`anchor`,$.anchor)};a(W(t,`boat-solid`));let c=Ee(Te[0],Te[1])?F(t,`boat-solid`):null,l=c&&r?F(t,`boat-glb`):null;if(c&&a(c),l&&s(l),r&&(s(W(t,`boat-glb`)),It>=1&&(Kt+=lt.draw(e,n,{bg:et,stride:Rf,slots:{hull:$.inst,card:$.card,pod:$.pod,vhf:$.vhf}}))),H&&te.near){let r=H;e.setPipeline(t.get(`boat-rope-contact`)),e.setBindGroup(2,et,[r.slot*Rf]),e.setVertexBuffer(0,r.pos),e.setVertexBuffer(1,r.nrm),e.setVertexBuffer(2,r.col),e.setVertexBuffer(3,r.mr),e.setIndexBuffer(r.idx,r.fmt),e.drawIndexed(r.count),n.calls++,n.triangles+=r.count/3,Kt+=r.count/3}e.setPipeline(t.get(W(t,`boat-cloth`)));for(let t of K.shown?[...G,K]:G)t.name===`main`&&z.mainStowed||(e.setBindGroup(2,et,[t.slot*Rf]),e.setVertexBuffer(0,t.pos),e.setVertexBuffer(1,t.nrm),e.setVertexBuffer(2,t.uv),e.setVertexBuffer(3,t.met),e.setVertexBuffer(4,t.fln),e.setVertexBuffer(5,t.tan),e.setIndexBuffer(t.idx,`uint16`),e.drawIndexed(t.g.index.length),n.calls++,n.triangles+=t.g.triangles,Kt+=t.g.triangles);oe.indices&&(e.setPipeline(t.get(B&&te.near&&yt()?`boat-detail`:`boat-ribbon`)),e.setBindGroup(2,et,[$.rig*Rf]),e.setVertexBuffer(0,se.pos),e.setVertexBuffer(1,se.oth),e.setVertexBuffer(2,se.side),e.setVertexBuffer(3,se.diam),e.setVertexBuffer(4,se.col),e.setIndexBuffer(se.idx,`uint32`),e.drawIndexed(oe.indices),n.calls++,n.triangles+=oe.indices/3,Kt+=oe.indices/3),fe&&ue.indices&&yt()&&(e.setPipeline(t.get(`boat-detail`)),e.setBindGroup(2,et,[$.rig*Rf]),e.setVertexBuffer(0,de.pos),e.setVertexBuffer(1,de.oth),e.setVertexBuffer(2,de.side),e.setVertexBuffer(3,de.diam),e.setVertexBuffer(4,de.col),e.setIndexBuffer(de.idx,`uint32`),e.drawIndexed(ue.indices),n.calls++,n.triangles+=ue.indices/3,Kt+=ue.indices/3,pe&&(e.setPipeline(t.get(`boat-ribbon-ghost`)),e.drawIndexed(pe),n.calls++,n.triangles+=pe/3,Kt+=pe/3)),_e&&dn(e,n)},drawMirror(e,n,{helm:r=!1,eye:i=null}={}){if(!y)return;let a=0,s=0;e.setBindGroup(1,o.skyBG),e.setPipeline(t.get(`boat-solid-mirror`));let c={calls:0,triangles:0},l=(t,n,r=1)=>{e.setBindGroup(2,et,[n*Rf]),e.setVertexBuffer(0,t.pos),e.setVertexBuffer(1,t.nrm),e.setVertexBuffer(2,t.col),e.setVertexBuffer(3,t.mr),e.setIndexBuffer(t.idx,t.fmt),c.calls=0,c.triangles=0,re(e,t,!1,r,c),a+=c.calls,s+=c.triangles};if(!r)for(let e of R)e.rival||e.ropes||e.contact||l(e,e.slot,z.open);let u=[];for(let e=0;e<_e;e++){let t=ge[Ce[e]];(!i||Math.hypot(t.pose.x-i[0],t.pose.z-i[2])<450)&&u.push(t)}for(let e of u)for(let t of R)t.player||t.shut!=null&&t.shut!==!!e.pose.bare||l(t,e.base+(t.slot===$.hull?kf.hull:t.slot===$.keel?kf.keel:t.slot===$.rudder?kf.rudder:t.slot===$.rig?kf.rig:kf.boom),+!t.shut);e.setPipeline(t.get(`boat-cloth-mirror`));let d=(t,n)=>{e.setBindGroup(2,et,[n*Rf]),e.setVertexBuffer(0,t.pos),e.setVertexBuffer(1,t.nrm),e.setVertexBuffer(2,t.uv),e.setVertexBuffer(3,t.met),e.setVertexBuffer(4,t.fln),e.setVertexBuffer(5,t.tan),e.setIndexBuffer(t.idx,`uint16`),e.drawIndexed(t.g.index.length),a++,s+=t.g.triangles};for(let e of G)e.name===`main`&&z.mainStowed||d(e,e.slot);K.shown&&d(K,K.slot);for(let e of u)if(!e.pose.bare)for(let t of e.sails)d(t,e.base+(t.name===`main`?kf.main:kf.jib));n.calls+=a,n.triangles+=s,xe.calls=a,xe.triangles=Math.round(s),xe.rivals=u.length},get mirrorStats(){return xe},setShadowEvery(e,t=null){let n=Math.max(1,e|0);Re=t,n!==Ne&&(Ne=n,q=!1)},get shadowEvery(){return Ne},drawGlass(e,n){if(!ct.ready)return;let r=ct.range(`glass`);r.count&&(e.setBindGroup(1,o.skyBG),e.setBindGroup(2,et,[$.glb*Rf]),e.setBindGroup(3,ct.bg),ct.bindVB(e),e.setPipeline(t.get(`boat-glb-glass`)),e.drawIndexed(r.count,1,r.first),n.calls++,n.triangles+=r.count/3,Kt+=r.count/3)},models:ct,instruments:lt,details:le,get detailsShown(){return fe},set detailsShown(e){fe=!!e},get fade(){return It}}}var up=Object.freeze({male:1.6986,female:1.6561}),dp=e=>`
  let eyeY = INS[I + 12u].w;
  if (eyeY > 1.5 && INS[I + 4u].w > 1.5) {
    rimGlow = SLOOP_RIM;
    let maleFit = eyeY > 1.68;
    let x = abs(v.bp.x);
    let y = v.bp.y;
    let face = vec2f(x - select(0.0345, 0.0338, maleFit), y - eyeY);
    if (v.cls == ${e.paddler_body}u) {
      // The cap shades the sockets. A warm cheek just below each eye.
      let front = smoothstep(0.01, 0.055, v.bp.z) * (1.0 - smoothstep(0.07, 0.095, x));
      let brow = smoothstep(-0.045, 0.015, face.y);
      let cheek = 1.0 - smoothstep(0.01, 0.043, length(face - vec2f(0.009, -0.036)));
      alb *= mix(vec3f(1.0), vec3f(1.10, 0.92, 0.90), front * cheek) * (1.0 - 0.23 * front * brow);

      // Contrast sleeve panel and bound cuff. The open fingertips extend
      // past a suede palm and a dark wrist strap.
      let wrist = x - select(0.641, 0.706, maleFit);
      let cuff = INS[I + 6u].w - x;
      let sleeve = smoothstep(0.0, 0.005, cuff) * (1.0 - smoothstep(0.045, 0.05, cuff)) * v.g.x;
      alb *= 1.0 - sleeve * 0.30;
      let glove = smoothstep(-0.034, -0.029, wrist) * (1.0 - smoothstep(0.112, 0.118, wrist));
      let strap = 1.0 - smoothstep(0.009, 0.015, wrist);
      let binding = 1.0 - smoothstep(0.002, 0.005, abs(wrist - 0.098));
      let leather = mix(vec3f(0.105, 0.078, 0.056), vec3f(0.021, 0.027, 0.036), strap);
      alb = mix(alb, leather + vec3f(0.12, 0.11, 0.08) * binding, glove);
      rough = mix(rough, 0.74, glove);
      fabric = mix(fabric, 0.35, glove);
      skinK *= 1.0 - glove;
    } else if (v.cls == ${e.paddler_eyes}u) {
      let r = length(face);
      let iris = 1.0 - smoothstep(0.005, 0.007, r);
      let pupil = 1.0 - smoothstep(0.002, 0.0035, r);
      alb = mix(alb, vec3f(0.068, 0.046, 0.028), iris) * (1.0 - 0.86 * pupil);
      rough = 0.33;
    } else if (v.cls == ${e.paddler_pfd}u) {
      // A pair of pale shoulder strips on the back and a buckle on
      // each side of the zip. Keep the existing side webbing clear.
      // Broad pressure folds in the jacket above the webbing.
      let clothFold = col.y * 43.0 + 2.1 * sin(col.x * 9.7) + col.x * 4.3;
      let tuck = (0.5 + 0.5 * cos(clothFold)) * (1.0 - smoothstep(0.3, 0.65, col.y));
      alb *= 0.94 - 0.18 * tuck * tuck;
      let centre = abs(col.x - 0.5);
      let strips = (1.0 - smoothstep(0.016, 0.022, abs(centre - 0.081))) *
        smoothstep(0.59, 0.62, col.y) * (1.0 - smoothstep(0.85, 0.88, col.y));
      let buckle = (1.0 - smoothstep(0.018, 0.024, abs(centre - 0.46))) *
        (1.0 - smoothstep(0.052, 0.066, abs(col.y - 0.31)));
      alb = mix(alb, vec3f(0.58, 0.64, 0.56), strips);
      alb = mix(alb, vec3f(0.064, 0.070, 0.074), buckle);
      rough = mix(rough, 0.48, max(strips, buckle));
    }
  }`;function fp(e){let t=J(),n=up[e],r=e===`female`,i=r?.101:.107;for(let e of[-1,1]){let r=[];for(let t=0;t<=16;t++){let a=Math.PI*2*t/16,o=e=>Math.sign(e)*Math.abs(e)**.76,s=.042+.032*o(Math.cos(a)),c=.021*o(Math.sin(a));r.push([e*s,n+c+.002+.045*(s-.042),i-.03*(s/.075)**2-c*c*4])}let a=[.042*e,n+.002,i-.006];for(let i=0;i<16;i++){let o=[a,r[i],r[i+1]];for(let r of e>0?o:o.reverse())t.push(r,t.norm([r[0]*9,(r[1]-n)*9,1]),31)}t.tube(r,.0021,4,32),t.tube([[.072*e,n+.012,i-.028],[.08*e,n+.012,.047],[.084*e,n+.006,-.005],[.078*e,n-.01,-.032]],.0036,5,32),t.cyl([.08*e,n+.012,.049],[.081*e,n+.011,.042],.0041,5,33)}if(t.tube([[-.014,n+.012,i],[0,n+.014,i+.003],[.014,n+.012,i]],.003,5,32),r){t.ball([0,n-.032,-.099],.036,34,7),t.cyl([0,n-.036,-.121],[0,n-.038,-.132],.026,8,35),t.ball([.002,n-.045,-.155],.039,34,9);for(let e=0;e<6;e++){let r=[];for(let t=0;t<=5;t++){let i=t*Math.PI/6,a=e*2.4+i*.51,o=(.037+.003*Math.sin(11*e))*Math.sin(i);r.push([.002+Math.cos(a)*o,n-.045+Math.sin(a)*o,-.155+.04*Math.cos(i)])}t.tube(r,.0026,4,34)}for(let e of[-1,1])for(let r=0;r<3;r++){let i=[];for(let t=0;t<=6;t++){let a=t/6;i.push([e*(.073*(1-a*a)+.001*r),n+.022-.006*r-.05*a-.014*Math.sin(a*Math.PI),-.036-.094*a])}t.tube(i,.0037,4,34)}}return t.v}var pp=e=>`
  // Daylight wardrobe detail. The bind-space masks move with the pose.
  let shirt = INS[I + 4u].w;
  let isCrew = eyeY > 1.5 && shirt > 1.5;
  if (isCrew || (shirt >= 0. && shirt < 1.5)) {
    let p = v.bp;
    if (v.cls >= 31u) {
      if (INS[I + 11u].w < .5) { discard; }
      if (v.cls == 31u) {
        let view = normalize(-v.rp);
        let r = reflect(-view, nS);
        let glass = mix(vec3f(.015, .049, .059), vec3f(.056, .106, .149), smoothstep(-.15, .22, r.y));
        return glass * ambientAt(vec3f(0., 1., 0.)) * .21 + .13 * skyMirror(r);
      }
      alb = vec3f(.012, .015, .021); rough = .44;
      if (v.cls == 33u) { alb = vec3f(.46, .26, .087); metal = .58; }
      if (v.cls == 35u) { alb = vec3f(.09, .18, .21); fabric = 1.; }
    }
    if (v.cls == 34u || v.cls == ${e.paddler_hair}u) {
      let streak = vnoise3(p * vec3f(410., 324., 62.));
      alb = select(INS[I + 10u].rgb, vec3f(.108, .046, .021), isCrew && eyeY < 1.68) * (.58 + .7 * streak);
      fabric = .19; rough = .84; sheen = .1;
    }
    if (v.cls == ${e.paddler_hat}u) {
      let cr = vec2f(p.x, p.z + .012);
      let seam = abs(sin(3. * atan2(cr.x, cr.y + .00001))) * length(cr);
      let join = (1. - smoothstep(.002, .006, seam)) * (1. - smoothstep(.089, .113, p.z));
      let twill = vnoise3(p * vec3f(178., 212., 168.));
      let capDye = select(vec3f(.014, .024, .046), vec3f(.41, .32, .206), eyeY < 1.68);
      alb = select(alb, capDye, isCrew) * (.78 + .38 * twill) * (1. - join * .38);
      let peak = smoothstep(.084, .105, p.z);
      if (isCrew) { alb *= 1. - .54 * peak; }
      sheen = .20;
    }
    if (v.cls == ${e.paddler_body}u) {
      // Neck occlusion, shade cast by the cap and warm reflected light.
      let eye = select(1.674, eyeY, isCrew);
      let head = smoothstep(1.47, 1.6, p.y);
      let shade = smoothstep(-.085, .006, p.y - eye) * smoothstep(-.045, .07, p.z);
      let neck = smoothstep(-.15, -.095, p.y - eye) * (1. - smoothstep(-.075, -.02, p.y - eye));
      let beard = smoothstep(-.034, .04, p.z) * (1. - smoothstep(-.069, -.030, p.y - eye)) * smoothstep(-.13, -.10, p.y - eye);
      let warmth = vec3f(.88, .71, .62) * (1. - .32 * neck) * mix(vec3f(1.), vec3f(.45, .54, .63), select(0., beard, eyeY > 1.68));
      alb *= mix(vec3f(1.), warmth, skinK);
      sunVis *= 1. - .82 * head * shade;
      if (isCrew) {
        // Bind the neckline to the body. A continuous ribbed collar covers
        // the jagged vertex-colour border between the neck and the sleeves.
        if (abs(p.x) < .228 && p.y > eye - .31 && p.y < eye - .108) {
          let rim = p.y - eye + .169 - .048 * smoothstep(.034, .154, abs(p.x)) + .033 * smoothstep(-.06, .074, p.z);
          let edging = smoothstep(-.023, -.018, rim) * (1. - smoothstep(-.005, -.002, rim));
          let cotton = (1. - smoothstep(-.003, .001, rim)) * smoothstep(-.305, -.275, p.y - eye);
          alb = mix(alb, INS[I + 6u].rgb * (1. - .38 * edging), cotton);
          skinK *= 1. - cotton;
          rough = mix(rough, .88, cotton);
          fabric = max(fabric, cotton);
        }
        let shoulder = smoothstep(.10, .22, abs(p.x)) * (1. - smoothstep(.29, .44, abs(p.x))) * smoothstep(1.24, 1.42, p.y);
        alb *= 1. - fabric * (.095 + .17 * shoulder);
      } else if (p.y > .79 && p.y < 1.208 && abs(p.x) < .27) {
        let waist = smoothstep(1.034, 1.037, p.y);
        let seam = 1. - smoothstep(.005, .018, abs(p.y - 1.03));
        alb = mix(INS[I + 7u].rgb, max(INS[I + 6u].rgb, vec3f(.045)), waist) * (.92 - .32 * seam);
        skinK = 0.; fabric = 1.; rough = .84;
      }
    }
    if (v.cls == ${e.paddler_pfd}u) {
      let across = abs(col.x - .5);
      let back = 1. - smoothstep(.185, .247, across);
      let panel = 1. - smoothstep(.002, .007, abs(across - .121));
      let bind = 1. - smoothstep(.013, .029, abs(across - .145));
      let thread = 1. - smoothstep(.002, .004, abs(abs(col.y - .31) - .033));
      let weave = vnoise3(p * vec3f(122., 141., 75.));
      alb *= .81 + .18 * weave - .31 * back * panel;
      alb = mix(alb, vec3f(.024, .032, .04), back * bind * smoothstep(.46, .51, col.y) * .92);
      alb += vec3f(.054, .043, .033) * thread;
      rough = .86; fabric = .93; sheen = .22;
    }
  }
`;Object.freeze([`rest`,`cruise`,`sprint`,`back`,`sweepR`,`sweepL`]);var mp=Object.freeze({hull:0,kayak_nylon:1,kayak_cord:2,kayak_holes:3,kayak_seatback:4,kayak_seat_frame:5,kayak_paddle_shaft:6,kayak_paddle_blades:7,kayak_paddle_rings:8,paddler_body:10,paddler_pfd:11,paddler_hair:12,paddler_brows:13,paddler_eyes:14,paddler_hat:15,paddler_shoe_l:16,paddler_shoe_r:16,mid_torso:20,mid_head:21,mid_paddle:22});async function hp(e){if(e.length<2||e[0]!==31||e[1]!==139)return e;let t=new Blob([e]).stream().pipeThrough(new DecompressionStream(`gzip`));return new Uint8Array(await new Response(t).arrayBuffer())}async function gp(e){let t=await hp(e instanceof Uint8Array?e:new Uint8Array(e));if(t.length<8||String.fromCharCode(t[0],t[1],t[2],t[3])!==`KYB1`)throw Error(`not a KYB1 kayak asset`);let n=new DataView(t.buffer,t.byteOffset,t.byteLength).getUint32(4,!0),r=JSON.parse(new TextDecoder().decode(t.subarray(8,8+n)));if(r.version!==1)throw Error(`KYB1 version ${r.version}`);let i=t.byteOffset+8+n+(4-(8+n)%4)%4,a=([e,n])=>t.buffer.slice(i+e,i+e+n),o=a(r.buffers.vertices),s=new Uint16Array(a(r.buffers.indices)),c=new Int16Array(a(r.buffers.clipFrames)),l=new Float32Array(a(r.buffers.clipRates)),u=new DataView(o),d=r.vertexStride,f=r.posRange;return{json:r,vertexBytes:o,indices:s,clipFrames:c,clipRates:l,vertices:{count:o.byteLength/d,vertex(e){let t=e*d;return{p:[0,1,2].map(e=>Math.max(-1,u.getInt16(t+e*2,!0)/32767)*f),n:[0,1,2].map(e=>Math.max(-1,u.getInt8(t+8+e)/127)),j:[0,1,2,3].map(e=>u.getUint8(t+12+e)),w:[0,1,2,3].map(e=>u.getUint8(t+16+e)/255),cls:u.getUint8(t+20),c:[1,2,3].map(e=>u.getUint8(t+20+e)/255)}}}}}function _p(){let e=J(),t=(e,t)=>Array.from({length:21},(n,r)=>{let i=r*Math.PI/10,a=Math.sin(i)*e;return[Math.cos(i)*e,t-.14*a,-1.287+a]});e.loft([t(.132,.389).slice(1),t(.127,.441).slice(1)],mp.kayak_nylon,{capEnd:!0}),e.tube(t(.117,.443),.007,4,mp.kayak_seat_frame),e.box(-.034,.44,-1.303,.034,.456,-1.271,mp.kayak_seat_frame);for(let t of[-1,1]){let n=t*.179;e.tube([[n,.164,.025],[n,.158,.29],[n,.212,.37],[n,.468,.445],[n*.8,.495,.451]],.012,5,mp.kayak_seat_frame),e.tube([[n,.434,.444],[t*.25,.364,.535],[t*.3,.316,.63]],.011,4,mp.kayak_nylon);let r=t*.256;e.tube([[r,.338,-.61],[r,.328,-.45],[r,.315,-.26]],.014,5,mp.kayak_seat_frame);for(let[t,n]of[[-.61,.338],[-.26,.315]])e.cyl([r,n-.027,t],[r,n+.017,t],.022,6,mp.kayak_nylon,{cap:!0})}return e.v}function vp({json:e,vertexBytes:t,indices:n},r=!1){let{vertexStride:i,posRange:a,identitySlot:o}=e,s={kayakNear:_p()};if(r)for(let e of[`male`,`female`])s[e]=fp(e);let c=Object.values(s).reduce((e,t)=>e+t.length/7,0),l=new Uint8Array(t.byteLength+c*i),u=new DataView(l.buffer),d=new Uint16Array(n.length+c),f=0,p=e.parts.map(r=>{let c=r.firstVertex+f,p=r.firstIndex+f;l.set(new Uint8Array(t,r.firstVertex*i,r.vertexCount*i),c*i),d.set(n.subarray(r.firstIndex,r.firstIndex+r.indexCount),p);let m={...r,firstVertex:c,firstIndex:p},h=s[r.name];if(!h)return m;let g=h.length/7,_=r.name===`kayakNear`,v=_?o:e.bones.indexOf(`Head`);if(i!==24||r.vertexCount+g>65536||v<0)throw Error(`Unsupported kayak detail layout`);for(let e=0;e<g;e++){let t=(c+r.vertexCount+e)*i,n=e*7;for(let e=0;e<3;e++)u.setInt16(t+2*e,Math.round(h[n+e]*32767/a),!0),u.setInt8(t+8+e,Math.round(h[n+3+e]*127));u.setUint8(t+12,v),u.setUint8(t+16,255),u.setUint8(t+20,h[n+6]),d[p+r.indexCount+e]=r.vertexCount+e}return f+=g,m.vertexCount+=g,_?m.indexCount+=g:m.dressedCount=r.indexCount+g,m});return{vertexBytes:l.buffer,indices:d,parts:p}}function yp(e){let{json:t,clipFrames:n,clipRates:r}=e,i=t.frames,a=t.slots,o=t.gaits.length,s=1/t.tScale,c=1/t.sScale,l=1/32767,u=Object.fromEntries(t.gaits.map((e,t)=>[e,t])),d=Object.fromEntries(t.sexes.map((e,t)=>[e,t])),f=t.sexes.length*o,p=a*8,m=new Float32Array(f*i*p),h=new Float32Array(f*i*p),g=new Float32Array(f*i*2),_=new Float32Array(f*i*2),v=Math.sqrt(3)-2,y=Float64Array.from({length:19},(e,t)=>v**Math.abs(t-9)/(2*Math.sqrt(3))),b=new Float64Array(i+18);function x(e,t,n,r,i){for(let t=0;t<i;t++)b[t+9]=6*(e[n+(t+1<i?t+1:0)*r]-2*e[n+t*r]+e[n+(t?t-1:i-1)*r]);for(let e=0;e<9;e++)b[e]=b[i+e],b[i+9+e]=b[9+e];for(let e=0;e<i;e++){let i=0;for(let t=0;t<=18;t++)i+=y[t]*b[e+t];t[n+e*r]=i}}for(let e=0;e<f;e++){let t=e*i*p;for(let e=0;e<i;e++)for(let r=0;r<a;r++){let i=t+(e*a+r)*8;if(m[i]=n[i]*l,m[i+1]=n[i+1]*l,m[i+2]=n[i+2]*l,m[i+3]=n[i+3]*l,m[i+4]=n[i+4]*s,m[i+5]=n[i+5]*s,m[i+6]=n[i+6]*s,m[i+7]=n[i+7]*c,e){let e=i-p;if(m[i]*m[e]+m[i+1]*m[e+1]+m[i+2]*m[e+2]+m[i+3]*m[e+3]<0)for(let e=0;e<4;e++)m[i+e]=-m[i+e]}}for(let e=0;e<p;e++)x(m,h,t+e,p,i);for(let t=0;t<i;t++)g[(e*i+t)*2]=r[(e*i+t)*2],g[(e*i+t)*2+1]=r[(e*i+t)*2+1];x(g,_,e*i*2,2,i),x(g,_,e*i*2+1,2,i)}let S=0;for(let e=0;e<f;e++)for(let t=0;t<a;t++){let n=(e*i*a+t)*8,r=(e*i*a+(i-1)*a+t)*8;m[n]*m[r]+m[n+1]*m[r+1]+m[n+2]*m[r+2]+m[n+3]*m[r+3]<0&&S++}if(S)throw Error(`kayak clips: ${S} slots turn through a full circle round their cycle`);let C={};for(let e of t.sexes){let n=t.figures?.[e];if(!n)continue;let r=e=>{let t=[],r=e=>{t.push(e),n.parents.forEach((t,n)=>{t===e&&r(n)})};return r(e),Int32Array.from(t)},i=e=>t.bones.indexOf(e),a=e=>({side:e===`l`?-1:1,up:i(`upperarm_${e}`),low:i(`lowerarm_${e}`),hand:r(i(`hand_${e}`)),chain:r(i(`upperarm_${e}`)),fore:r(i(`lowerarm_${e}`))});C[e]={joints:n.joints,upper:Int32Array.from([...r(i(`spine_02`)),t.paddleSlot]),neck:r(i(`neck_01`)),head:r(i(`Head`)),iSpine:i(`spine_02`),iNeck:i(`neck_01`),iHead:i(`Head`),iPelvis:i(`pelvis`),arms:[a(`l`),a(`r`)]}}let w=(e,t)=>((d[e]??0)*o+t)*i,T=0,E=0,D=0,O=0;function k(e){let t=(e%1+1)%1*i,n=Math.floor(t);T=n%i,E=(T+1)%i,O=t-n,D=1-O}let A=(e,t,n,r)=>D*e[n]+O*e[r]+((D*D*D-D)*t[n]+(O*O*O-O)*t[r])/6,j=[],M=0;function N(e){M=0;let t=0;for(let n in e){let r=e[n];r>1e-4&&u[n]!=null&&(j[M*2]=u[n],j[M*2+1]=r,M++,t+=r)}if(!M)j[0]=u.rest??0,j[1]=1,M=1;else for(let e=0;e<M;e++)j[e*2+1]/=t}let P=new Float64Array(a*8),F=new Float64Array(4),I=(e,t,n,r,i,a,o)=>{let s=t*o-n*a,c=n*i-e*o,l=e*a-t*i;L[0]=i+2*(r*s+t*l-n*c),L[1]=a+2*(r*c+n*s-e*l),L[2]=o+2*(r*l+e*c-t*s)},L=new Float64Array(3),R=[0,0,0];function ee(e,t){let n=t*8,r=C[e]?.joints[t]??R,i=0,a=0,o=0,s=0,c=0,l=0,u=0,d=0;for(let t=0;t<M;t++){let f=j[t*2],g=j[t*2+1],_=w(e,f)*p,v=_+T*p+n,y=_+E*p+n,b=A(m,h,v,y),x=A(m,h,v+1,y+1),S=A(m,h,v+2,y+2),C=A(m,h,v+3,y+3),D=Math.hypot(b,x,S,C)||1;b/=D,x/=D,S/=D,C/=D,t||(F[0]=b,F[1]=x,F[2]=S,F[3]=C);let O=b*F[0]+x*F[1]+S*F[2]+C*F[3]<0?-g:g;i+=O*b,a+=O*x,o+=O*S,s+=O*C;let k=A(m,h,v+7,y+7);M>1?(I(b,x,S,C,r[0],r[1],r[2]),c+=g*(k*L[0]+A(m,h,v+4,y+4)),l+=g*(k*L[1]+A(m,h,v+5,y+5)),u+=g*(k*L[2]+A(m,h,v+6,y+6))):(c+=A(m,h,v+4,y+4),l+=A(m,h,v+5,y+5),u+=A(m,h,v+6,y+6)),d+=g*k}let f=Math.hypot(i,a,o,s)||1;P[n]=i/f,P[n+1]=a/f,P[n+2]=o/f,P[n+3]=s/f,P[n+7]=d,M>1&&(I(P[n],P[n+1],P[n+2],P[n+3],r[0],r[1],r[2]),c-=d*L[0],l-=d*L[1],u-=d*L[2]),P[n+4]=c,P[n+5]=l,P[n+6]=u}function z(e,t,n){let r=e*8,i=P[r],a=P[r+1],o=P[r+2],s=P[r+3],c=P[r+7];t[n]=(1-2*(a*a+o*o))*c,t[n+1]=2*(i*a-o*s)*c,t[n+2]=2*(i*o+a*s)*c,t[n+3]=P[r+4],t[n+4]=2*(i*a+o*s)*c,t[n+5]=(1-2*(i*i+o*o))*c,t[n+6]=2*(a*o-i*s)*c,t[n+7]=P[r+5],t[n+8]=2*(i*o-a*s)*c,t[n+9]=2*(a*o+i*s)*c,t[n+10]=(1-2*(i*i+a*a))*c,t[n+11]=P[r+6]}function B(e,t,n){for(let r=0;r<3;r++){let i=e[r*4],a=e[r*4+1],o=e[r*4+2],s=e[r*4+3],c=i*t[n]+a*t[n+4]+o*t[n+8],l=i*t[n+1]+a*t[n+5]+o*t[n+9],u=i*t[n+2]+a*t[n+6]+o*t[n+10],d=i*t[n+3]+a*t[n+7]+o*t[n+11]+s;te[r*4]=c,te[r*4+1]=l,te[r*4+2]=u,te[r*4+3]=d}for(let e=0;e<12;e++)t[n+e]=te[e]}let te=new Float64Array(12),V=new Float64Array(12),H=new Float64Array(3),U=(e,t)=>Math.atan2(-e[t+8],e[t]);function ne(e,t,n,r){let i=e.joints[t],a=r+t*12;H[0]=n[a]*i[0]+n[a+1]*i[1]+n[a+2]*i[2]+n[a+3],H[1]=n[a+4]*i[0]+n[a+5]*i[1]+n[a+6]*i[2]+n[a+7],H[2]=n[a+8]*i[0]+n[a+9]*i[1]+n[a+10]*i[2]+n[a+11]}function re(e,t,n){let r=Math.cos(e),i=Math.sin(e),a=Math.cos(t),o=Math.sin(t),s=Math.cos(n),c=Math.sin(n),l=r,u=i,d=-i,f=r,p=l,m=u,h=-o*d,g=a,_=-o*f,v=a*d,y=o,b=a*f,x=s*p-c*h,S=s*0-c*g,C=s*m-c*_,w=c*p+s*h,T=c*0+s*g,E=c*m+s*_,D=H[0],O=H[1],k=H[2];V[0]=x,V[1]=S,V[2]=C,V[3]=D-(x*D+S*O+C*k),V[4]=w,V[5]=T,V[6]=E,V[7]=O-(w*D+T*O+E*k),V[8]=v,V[9]=y,V[10]=b,V[11]=k-(v*D+y*O+b*k)}function ie(e,n,r,i){let a=C[e];if(a&&n){if(n.twistK||n.lean){ne(a,a.iSpine,r,i),re((n.twistK??0)*U(r,i+t.paddleSlot*12),-(n.lean??0),0);for(let e of a.upper)B(V,r,i+e*12)}if(n.yaw||n.roll){ne(a,a.iNeck,r,i),re(-(n.yaw??0)*.4,0,n.roll??0);for(let e of a.neck)B(V,r,i+e*12);if(n.yaw){ne(a,a.iHead,r,i),re(-n.yaw*.6,0,0);for(let e of a.head)B(V,r,i+e*12)}}if(n.arms||n.wave){let e=n.arms??0,t=n.wave??0,o=Math.sin(n.scullPh??0);for(let s=0;s<2;s++){let c=a.arms[s],l=s?1:-1,u=s?t:0,d=c.chain;ne(a,c.up,r,i),re(-l*(e*(.5+.2*o)*(1-u)+u*1.25),0,l*(1.75*u+.75*e*(1-u)));for(let e of d)B(V,r,i+e*12);if(u>0){ne(a,c.low,r,i),re(0,0,u*.45*Math.sin(n.wavePh??0));for(let e of c.fore)B(V,r,i+e*12)}}}}}let W=new Float64Array(8),G=new Float64Array(8),ae=new Float64Array(8);new Float64Array(a*8);let K=new Float64Array(4);function oe(e,t,n,r){let i=w(e,t)*p,a=n*8,o=i+T*p+a,s=i+E*p+a;for(let e=0;e<8;e++)r[e]=A(m,h,o+e,s+e);let c=Math.hypot(r[0],r[1],r[2],r[3])||1;for(let e=0;e<4;e++)r[e]/=c}let se=(e,t,n,r,i,a)=>{let o=e[t],s=e[t+1],c=e[t+2],l=e[t+3],u=n[r],d=n[r+1],f=n[r+2],p=n[r+3];i[a]=l*u+o*p+s*f-c*d,i[a+1]=l*d-o*f+s*p+c*u,i[a+2]=l*f+o*d-s*u+c*p,i[a+3]=l*p-o*u-s*d-c*f},ce=(e,t,n,r,i,a)=>{let o=e[t],s=e[t+1],c=e[t+2],l=e[t+3],u=s*i-c*r,d=c*n-o*i,f=o*r-s*n;a[0]=n+2*(l*u+s*f-c*d),a[1]=r+2*(l*d+c*u-o*f),a[2]=i+2*(l*f+o*d-s*u)},le=new Float64Array(4),ue=new Float64Array(4),de=t.paddleSlot,fe=P.subarray(de*8,de*8+8);function pe(e,t){let n=C[e];if(n)for(let r of n.arms){if(M>1)for(let t of r.hand){let r=n.joints[t],i=0,a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0;for(let n=0;n<M;n++){let p=j[n*2],m=j[n*2+1];oe(e,p,de,G),oe(e,p,t,W),le[0]=-G[0],le[1]=-G[1],le[2]=-G[2],le[3]=G[3],se(le,0,W,0,ae,0),I(W[0],W[1],W[2],W[3],r[0],r[1],r[2]),ce(le,0,(W[7]*L[0]+W[4]-G[4])/G[7],(W[7]*L[1]+W[5]-G[5])/G[7],(W[7]*L[2]+W[6]-G[6])/G[7],L),n||(K[0]=ae[0],K[1]=ae[1],K[2]=ae[2],K[3]=ae[3]);let h=ae[0]*K[0]+ae[1]*K[1]+ae[2]*K[2]+ae[3]*K[3]<0?-m:m;a+=h*ae[0],o+=h*ae[1],s+=h*ae[2],c+=h*ae[3],l+=m*L[0],u+=m*L[1],d+=m*L[2],f+=m*W[7]/G[7],i+=m*Math.hypot(L[1],L[2])}{let e=Math.hypot(u,d);e>1e-6&&(u*=i/e,d*=i/e)}let p=Math.hypot(a,o,s,c)||1;ue[0]=a/p,ue[1]=o/p,ue[2]=s/p,ue[3]=c/p;let m=t*8;se(fe,0,ue,0,P,m),ce(fe,0,l,u,d,L);let h=fe[7]*L[0]+fe[4],g=fe[7]*L[1]+fe[5],_=fe[7]*L[2]+fe[6];P[m+7]=fe[7]*f,I(P[m],P[m+1],P[m+2],P[m+3],r[0],r[1],r[2]),P[m+4]=h-P[m+7]*L[0],P[m+5]=g-P[m+7]*L[1],P[m+6]=_-P[m+7]*L[2]}if(M>1)for(let e of r.hand)z(e,t,e*12);me(n.joints,r,t)}}function me(e,t,n){let r=e[t.up],i=e[t.low],a=e[t.hand[0]];Se(n,t.up,r,he),Se(n,t.up,i,be),Se(n,t.low,i,ge),Se(n,t.low,a,_e),Se(n,t.hand[0],a,ve);let o=xe(be,he),s=xe(_e,ge),c=ve[0]-he[0],l=ve[1]-he[1],u=ve[2]-he[2],d=Math.hypot(c,l,u)||1e-6,f=Math.min(o+s-1e-4,Math.max(Math.abs(o-s)+1e-4,d)),p=c/d,m=l/d,h=u/d,g=ge[0]-he[0],_=ge[1]-he[1],v=ge[2]-he[2],y=g*p+_*m+v*h;g-=y*p,_-=y*m,v-=y*h;let b=t.side*.8,x=-.6,S=p*b+m*x,C=S/Math.max(1-h,1e-5),w=b-p*C,T=x-m*C,E=S,D=Math.max(0,.065-(g*w+_*T+v*E));g+=w*D,_+=T*D,v+=E*D;let O=Math.hypot(g,_,v)||1;g/=O,_/=O,v/=O;let k=(o*o-s*s+f*f)/(2*f),A=Math.sqrt(Math.max(0,o*o-k*k));ye[0]=he[0]+p*k+g*A,ye[1]=he[1]+m*k+_*A,ye[2]=he[2]+h*k+v*A,Ce(n,t.up,he,be,he,ye),Ce(n,t.low,ge,_e,ye,ve)}let he=new Float64Array(3),ge=new Float64Array(3),_e=new Float64Array(3),ve=new Float64Array(3),ye=new Float64Array(3),be=new Float64Array(3);function xe(e,t){return Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2])}function Se(e,t,n,r){for(let i=0,a=t*12;i<3;i++,a+=4)r[i]=e[a]*n[0]+e[a+1]*n[1]+e[a+2]*n[2]+e[a+3]}function Ce(e,t,n,r,i,a){we(r[0]-n[0],r[1]-n[1],r[2]-n[2],a[0]-i[0],a[1]-i[1],a[2]-i[2],n);for(let e=0;e<3;e++)V[e*4+3]+=i[e]-n[e];B(V,e,t*12)}function we(e,t,n,r,i,a,o){let s=Math.hypot(e,t,n)||1,c=Math.hypot(r,i,a)||1;e/=s,t/=s,n/=s,r/=c,i/=c,a/=c;let l=t*a-n*i,u=n*r-e*a,d=e*i-t*r,f=1+e*r+t*i+n*a,p=Math.hypot(l,u,d,f)||1;l/=p,u/=p,d/=p,f/=p;let m=1-2*(u*u+d*d),h=2*(l*u-d*f),g=2*(l*d+u*f),_=2*(l*u+d*f),v=1-2*(l*l+d*d),y=2*(u*d-l*f),b=2*(l*d-u*f),x=2*(u*d+l*f),S=1-2*(l*l+u*u);V[0]=m,V[1]=h,V[2]=g,V[3]=o[0]-(m*o[0]+h*o[1]+g*o[2]),V[4]=_,V[5]=v,V[6]=y,V[7]=o[1]-(_*o[0]+v*o[1]+y*o[2]),V[8]=b,V[9]=x,V[10]=S,V[11]=o[2]-(b*o[0]+x*o[1]+S*o[2])}let Te=t.paddle?.blades??{stbd:{centre:.94,tip:1.15},port:{centre:-.94,tip:-1.15}},Ee=[Te.stbd.centre,Te.port.centre,Te.stbd.tip,Te.port.tip],De=new Float32Array(a*12);return{NF:i,NB:a,json:t,hasFigures:!!Object.keys(C).length,pose(e,t,n,r=new Float32Array(a*12),i=null){N(t),k(n);for(let t=0;t<a;t++)ee(e,t),z(t,r,t*12);return pe(e,r),ie(e,i,r,0),r},blade(e,n,r,i=null,a=new Float64Array(12)){N(n),k(r);let o=t.paddleSlot,s=C[e];ee(e,o),z(o,De,o*12),s&&i&&(i.twistK||i.lean)&&(ee(e,s.iSpine),z(s.iSpine,De,s.iSpine*12),ne(s,s.iSpine,De,0),re((i.twistK??0)*U(De,o*12),-(i.lean??0),0),B(V,De,o*12));let c=o*12;for(let e=0;e<4;e++){let t=Ee[e];a[e*3]=De[c]*t+De[c+3],a[e*3+1]=De[c+4]*t+De[c+7],a[e*3+2]=De[c+8]*t+De[c+11]}return a},rate(e,t,n){N(t),k(n);let r=0;for(let t=0;t<M;t++){let n=w(e,j[t*2])*2;r+=j[t*2+1]*A(g,_,n+T*2,n+E*2)}return r},advance(e,t,n,r){return((n+r*this.rate(e,t,n))%1+1)%1},surge(e,t,n){N(t),k(n);let r=0;for(let t=0;t<M;t++){let n=w(e,j[t*2])*2+1;r+=j[t*2+1]*A(g,_,n+T*2,n+E*2)}return r}}}function bp(e,t=new Float32Array(12),n=0,r=1){let i=Math.cos(e.pitch??0),a=Math.sin(e.pitch??0),o=Math.cos(e.yaw??0),s=Math.sin(e.yaw??0),c=Math.cos(e.roll??0),l=Math.sin(e.roll??0),u=o*c+s*a*l,d=-o*l+s*a*c,f=s*i,p=i*l,m=i*c,h=-a,g=-s*c+o*a*l,_=s*l+o*a*c,v=o*i;return t[n]=u*r,t[n+1]=d*r,t[n+2]=f*r,t[n+3]=e.x,t[n+4]=p*r,t[n+5]=m*r,t[n+6]=h*r,t[n+7]=e.y,t[n+8]=g*r,t[n+9]=_*r,t[n+10]=v*r,t[n+11]=e.z,t}var xp=new Float64Array(4),Sp=new Float64Array(4),Cp=new Float64Array(12);function wp(e,t,n,r=0,i=0,a=0){for(let n=0;n<3;n++){let a=e[r+n*4],o=e[r+n*4+1],s=e[r+n*4+2],c=e[r+n*4+3];Cp[n*4]=a*t[i]+o*t[i+4]+s*t[i+8],Cp[n*4+1]=a*t[i+1]+o*t[i+5]+s*t[i+9],Cp[n*4+2]=a*t[i+2]+o*t[i+6]+s*t[i+10],Cp[n*4+3]=a*t[i+3]+o*t[i+7]+s*t[i+11]+c}for(let e=0;e<12;e++)n[a+e]=Cp[e];return n}function Tp(e,t){let n=e[0]*e[0]+e[4]*e[4]+e[8]*e[8]||1;for(let t=0;t<3;t++)for(let r=0;r<3;r++)Cp[t*4+r]=e[r*4+t]/n;for(let t=0;t<3;t++)Cp[t*4+3]=-(Cp[t*4]*e[3]+Cp[t*4+1]*e[7]+Cp[t*4+2]*e[11]);for(let e=0;e<12;e++)t[e]=Cp[e];return t}function Ep(e,t){let n=Math.hypot(e[0],e[4],e[8])||1,r=e[0]/n,i=e[1]/n,a=e[2]/n,o=e[4]/n,s=e[5]/n,c=e[6]/n,l=e[8]/n,u=e[9]/n,d=e[10]/n,f=r+s+d;if(f>0){let e=.5/Math.sqrt(f+1);t[3]=.25/e,t[0]=(u-c)*e,t[1]=(a-l)*e,t[2]=(o-i)*e}else if(r>s&&r>d){let e=2*Math.sqrt(1+r-s-d);t[3]=(u-c)/e,t[0]=.25*e,t[1]=(i+o)/e,t[2]=(a+l)/e}else if(s>d){let e=2*Math.sqrt(1+s-r-d);t[3]=(a-l)/e,t[0]=(i+o)/e,t[1]=.25*e,t[2]=(c+u)/e}else{let e=2*Math.sqrt(1+d-r-s);t[3]=(o-i)/e,t[0]=(a+l)/e,t[1]=(c+u)/e,t[2]=.25*e}return n}function Dp(e,t,n,r){if(n<=0){for(let t=0;t<12;t++)r[t]=e[t];return r}if(n>=1){for(let e=0;e<12;e++)r[e]=t[e];return r}let i=Ep(e,xp),a=Ep(t,Sp),o=xp[0]*Sp[0]+xp[1]*Sp[1]+xp[2]*Sp[2]+xp[3]*Sp[3]<0?-1:1,s=xp[0]*(1-n)+o*Sp[0]*n,c=xp[1]*(1-n)+o*Sp[1]*n,l=xp[2]*(1-n)+o*Sp[2]*n,u=xp[3]*(1-n)+o*Sp[3]*n,d=Math.hypot(s,c,l,u)||1;s/=d,c/=d,l/=d,u/=d;let f=i*(1-n)+a*n,p=e[3]*(1-n)+t[3]*n,m=e[7]*(1-n)+t[7]*n,h=e[11]*(1-n)+t[11]*n;return r[0]=(1-2*(c*c+l*l))*f,r[1]=2*(s*c-l*u)*f,r[2]=2*(s*l+c*u)*f,r[3]=p,r[4]=2*(s*c+l*u)*f,r[5]=(1-2*(s*s+l*l))*f,r[6]=2*(c*l-s*u)*f,r[7]=m,r[8]=2*(s*l-c*u)*f,r[9]=2*(c*l+s*u)*f,r[10]=(1-2*(s*s+c*c))*f,r[11]=h,r}var Op=Math.PI*2,kp=Object.freeze({minDepth:2,maxDepth:60,margin:15,islandShoalDepth:1.5,islandShoalR:170,shore:[25,55],island:32,cove:26,bayR:.55,crossAt:[700,850,1e3,1150],crossOff:28});function Ap(e,t,n){let r=e.lake.island,i=kp;return Math.hypot(t-r.x,n-r.z)<i.islandShoalR?i.islandShoalDepth:i.minDepth}function jp(e,t,n,r=kp.margin){let i=-e.heightAt(t,n);return i>=Ap(e,t,n)&&i<=kp.maxDepth&&-e.shoreDistance(t,n)>=r}function Mp(e,t){let n=t?[]:[e[0]],r=e.length,i=t?r:r-1;for(let t=0;t<i;t++){let i=e[t],a=e[(t+1)%r];n.push([.75*i[0]+.25*a[0],.75*i[1]+.25*a[1]],[.25*i[0]+.75*a[0],.25*i[1]+.75*a[1]])}return t||n.push(e[r-1]),n}function Np(e,t=!0){let n=t?[...e,e[0]]:e.slice(),r=new Float64Array(n.length);for(let e=1;e<n.length;e++)r[e]=r[e-1]+Math.hypot(n[e][0]-n[e-1][0],n[e][1]-n[e-1][1]);let i=r[n.length-1],a=e=>t?(e%i+i)%i:o(e,0,i);function s(e){let t=0,i=n.length-1;for(;i-t>1;){let n=t+i>>1;r[n]<=e?t=n:i=n}return t}function c(e){let t=a(e),i=s(t),o=n[i],c=n[i+1]??n[i],l=(t-r[i])/Math.max(1e-9,r[i+1]-r[i]);return{x:o[0]+(c[0]-o[0])*l,z:o[1]+(c[1]-o[1])*l,heading:Math.atan2(c[0]-o[0],-(c[1]-o[1]))}}function l(e,t,i=null,c=60){let l=1/0,u=0,d=i=>{let a=n[i],s=n[i+1];if(!s)return;let c=s[0]-a[0],d=s[1]-a[1],f=c*c+d*d||1e-9,p=o(((e-a[0])*c+(t-a[1])*d)/f,0,1),m=(a[0]+c*p-e)**2+(a[1]+d*p-t)**2;m<l&&(l=m,u=r[i]+p*Math.sqrt(f))};if(i==null)for(let e=0;e<n.length-1;e++)d(e);else{let e=s(a(i-c)),t=s(a(i+c));if(e<=t)for(let n=e;n<=t;n++)d(n);else{for(let t=e;t<n.length-1;t++)d(t);for(let e=0;e<=t;e++)d(e)}}return{s:u,d:Math.sqrt(l)}}return{at:c,project:l,length:i,pts:n,closed:t,wrapS:a}}function Pp(e,t,{step:n=2,margin:r=kp.margin}={}){let i=null;for(let a=0;a<t.length;a+=n){let n=t.at(a);if(!jp(e,n.x,n.z,r)){i={s:a,x:n.x,z:n.z,depth:-e.heightAt(n.x,n.z),off:-e.shoreDistance(n.x,n.z)};break}}return i}function Fp(e,t,n,r,i,{step:a=5,closeAt:o=null,inside:s=null}={}){let c=(t,n)=>-e.shoreDistance(t,n),l=(e,t)=>[(c(e+2,t)-c(e-2,t))/4,(c(e,t+2)-c(e,t-2))/4],u=[],d=[t[0],t[1]],f=null,p=!1;for(let t=0;t<r/a;t++){let r=l(d[0],d[1]),m=Math.hypot(r[0],r[1])||1,h=c(d[0],d[1])-n;d=[d[0]-r[0]/m*h,d[1]-r[1]/m*h],r=l(d[0],d[1]);let g=Math.hypot(r[0],r[1])||1,_=[-i*r[1]/g,i*r[0]/g];if(f&&_[0]*f[0]+_[1]*f[1]<.5||(f=_,d=[d[0]+_[0]*a,d[1]+_[1]*a],Math.abs(c(d[0],d[1])-n)>12||!jp(e,d[0],d[1])||s&&!s(d[0],d[1])))break;if(u.push(d),o&&t*a>120&&Math.hypot(d[0]-o[0],d[1]-o[1])<a*1.5){p=!0;break}}return{pts:u,closed:p}}function Ip(e,t,n,r,i=null){let a=Fp(e,t,n,r/2,-1,{inside:i}).pts.reverse(),o=Fp(e,t,n,r/2,1,{inside:i}).pts,s=[...a,t,...o];if(s.length<30)return null;let c=(t,n)=>-e.shoreDistance(t,n),l=s.map(([e,t])=>{let n=(c(e+2,t)-c(e-2,t))/4,r=(c(e,t+2)-c(e,t-2))/4,i=Math.hypot(n,r)||1;return[e+n/i*12,t+r/i*12]}).reverse(),u=[...s.filter((e,t)=>t%2==0),...l.filter((e,t)=>t%2==0)];for(let e=0;e<3;e++)u=Mp(u,!0);return u}function Lp(e,t,n,{cell:r=12,margin:i=20,pad:a=250}={}){let o=Math.min(t[0],n[0])-a,s=Math.min(t[1],n[1])-a,c=Math.ceil((Math.abs(t[0]-n[0])+2*a)/r)+1,l=Math.ceil((Math.abs(t[1]-n[1])+2*a)/r)+1,u=c*l,d=new Uint8Array(u);for(let t=0;t<l;t++)for(let n=0;n<c;n++)d[t*c+n]=+!!jp(e,o+n*r,s+t*r,i);let f=e=>{let t=-1,n=1/0;for(let i=0;i<u;i++)if(d[i]){let a=(o+i%c*r-e[0])**2+(s+(i/c|0)*r-e[1])**2;a<n&&(n=a,t=i)}return t},p=f(t),m=f(n);if(p<0||m<0)return null;let h=new Float64Array(u).fill(1/0),g=new Int32Array(u).fill(-1),_=new Uint8Array(u),v=[],y=m%c,b=m/c|0,x=(e,t)=>{v.push([e,t]);let n=v.length-1;for(;n>0;){let e=n-1>>1;if(v[e][0]<=v[n][0])break;[v[e],v[n]]=[v[n],v[e]],n=e}},S=()=>{let e=v[0],t=v.pop();if(v.length){v[0]=t;let e=0;for(;;){let t=2*e+1,n=t+1,r=e;if(t<v.length&&v[t][0]<v[r][0]&&(r=t),n<v.length&&v[n][0]<v[r][0]&&(r=n),r===e)break;[v[r],v[e]]=[v[e],v[r]],e=r}}return e};for(h[p]=0,x(0,p);v.length;){let[,e]=S();if(_[e])continue;if(_[e]=1,e===m)break;let t=e%c,n=e/c|0;for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++){if(!i&&!r)continue;let a=t+i,o=n+r;if(a<0||o<0||a>=c||o>=l)continue;let s=o*c+a;if(!d[s]||_[s])continue;let u=h[e]+Math.hypot(i,r);u<h[s]&&(h[s]=u,g[s]=e,x(u+Math.hypot(a-y,o-b),s))}}if(g[m]<0)return null;let C=[];for(let e=m;e>=0&&(C.push([o+e%c*r,s+(e/c|0)*r]),e!==p);e=g[e]);C.reverse();let w=C.filter((e,t)=>t%3==0||t===C.length-1);for(let e=0;e<2;e++)w=Mp(w,!1);return w}function Rp(e,t,n,r=160){let i=null,a=1/0;for(let o=0;o<=r;o+=6)for(let r=0;r<Math.max(1,Math.round(o/3));r++){let s=r/Math.max(1,Math.round(o/3))*Op,c=t[0]+Math.cos(s)*o,l=t[1]+Math.sin(s)*o;if(Math.abs(-e.shoreDistance(c,l)-n)>3||!jp(e,c,l))continue;let u=o;u<a&&(a=u,i=[c,l])}return i}function zp(e,t,n){let r=0;for(let i=0;i<16;i++){let a=i/16*Op,o=Math.sin(a),s=-Math.cos(a);for(let i=20;i<=220;i+=20)if(e.heightAt(t+o*i,n+s*i)>=0){r++;break}}return r/16}var Bp=new WeakMap;function Vp(e){let t=Bp.get(e);if(t)return t;let n=kp,r=e.lake,i=r.bay,a=i.lengthM*n.bayR,s=[],c=(t,n,r=[],i={})=>{if(!n||n.length<8)return null;let a=Np(n,!0);if(a.length<150||Pp(e,a))return null;let o={id:`${t}-${s.filter(e=>e.kind===t).length}`,kind:t,path:a,rests:r,...i};return s.push(o),o},l=Math.ceil(2*a/20)+1,u=i.cx-a,d=i.cz-a,f=new Uint8Array(l*l),[p,m]=e.places().mouth,h=m.x-p.x,g=m.z-p.z,_=h*h+g*g,v=(e,t)=>{let n=o(((e-p.x)*h+(t-p.z)*g)/_,0,1);return Math.hypot(p.x+h*n-e,p.z+g*n-t)<30},y=(t,n)=>{let r=u+t*20,i=d+n*20;return e.heightAt(r,i)<0&&!v(r,i)};{let e=[[Math.round((i.cx-u)/20),Math.round((i.cz-d)/20)]];for(f[e[0][1]*l+e[0][0]]=1;e.length;){let[t,n]=e.pop();for(let[r,i]of[[1,0],[-1,0],[0,1],[0,-1]]){let a=t+r,o=n+i;a<0||o<0||a>=l||o>=l||f[o*l+a]||!y(a,o)||(f[o*l+a]=1,e.push([a,o]))}}}let b=(e,t)=>{let n=Math.round((e-u)/20),r=Math.round((t-d)/20);return n>=0&&r>=0&&n<l&&r<l&&f[r*l+n]===1},x=[];for(let t=i.cz-a;t<=i.cz+a;t+=40)for(let n=i.cx-a;n<=i.cx+a;n+=40){if(!b(n,t))continue;let i=-e.shoreDistance(n,t);i<22||i>60||!jp(e,n,t)||Math.hypot(n-r.island.x,t-r.island.z)<160||x.push([n,t,i])}let S=r.island,C=Math.atan2(r.beach.x-S.x,r.beach.z-S.z),w=null;for(let t of[n.island,n.island+8,n.island-6,n.island+16]){let n=null;for(let r=20;r<220&&!n;r+=2){let i=S.x+Math.sin(C+.6)*r,a=S.z+Math.cos(C+.6)*r;e.heightAt(i,a)<0&&-e.shoreDistance(i,a)>=t&&(n=[i,a])}if(!n)continue;let r=Fp(e,n,t,1600,1,{closeAt:n,step:4});if(!r.closed)continue;let i=Mp(Mp([n,...r.pts],!0),!0);if(c(`island`,i,[],{off:t})){w=i;break}}let T=Rp(e,[r.beach.x,r.beach.z],n.cove);if(T&&w){let t=0,n=1/0;w.forEach((e,r)=>{let i=Math.hypot(e[0]-T[0],e[1]-T[1]);i<n&&(n=i,t=r)});let r=Lp(e,T,w[t]);if(r){let e=[...w.slice(t),...w.slice(0,t)];c(`beach`,[...r,...e.slice(1),...r.slice().reverse().slice(1,-1)],[{s:0,dur:90}],{launch:T})}}let E=[];for(let[t,r]of x){let i=Rp(e,[t,r],n.cove,30);i&&E.push([i[0],i[1],zp(e,i[0],i[1])])}E.sort((e,t)=>t[2]-e[2]||e[0]-t[0]||e[1]-t[1]);let D=[];for(let t of E){if(t[2]<.5||D.length>=4)break;D.some(e=>Math.hypot(e[0]-t[0],e[1]-t[1])<350)||T&&Math.hypot(T[0]-t[0],T[1]-t[1])<250||c(`cove`,Ip(e,[t[0],t[1]],n.cove,420,b),[{s:0,dur:150}],{cove:[t[0],t[1]]})&&D.push(t)}let O=x.filter(([,,e])=>e>=n.shore[0]&&e<=n.shore[1]),k=[],A=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),j=O.reduce((e,t)=>!e||A(t,[r.beach.x,r.beach.z])<A(e,[r.beach.x,r.beach.z])?t:e,null);for(let t=0;j&&k.filter(e=>e.length===2).length<8&&t<40;t++){let[t,n,r]=j,i=700+k.length*137%400;c(`shore`,Ip(e,[t,n],r,i,b),[],{anchor:[t,n],off:r})?k.push([t,n]):k.push([t,n,`skip`]);let a=null,o=0;for(let e of O){let t=Math.min(...k.map(t=>A(e,t)));t>o&&(o=t,a=e)}j=o>=250?a:null}let M={x:(p.x+m.x)/2,z:(p.z+m.z)/2},N=r.beach.x-M.x,P=r.beach.z-M.z,F=Math.hypot(N,P),I=N/F,L=P/F,R=-L,ee=I,z=[];for(let t of n.crossAt){let r=(t,r)=>{let i=M.x+I*t,a=M.z+L*t,o=[];if(!jp(e,i,a,30)||!b(i,a))return null;for(let t=0;t<1500;t+=3){let s=i+R*r*t,c=a+ee*r*t;if(-e.shoreDistance(s,c)<n.crossOff||!jp(e,s,c))break;o.push([s,c])}return o[o.length-4]??null},i=r(t,-1),a=r(t,1),o=r(t+50,-1),s=r(t+50,1);if(!i||!a||!o||!s||Math.hypot(i[0]-a[0],i[1]-a[1])<200)continue;let l=(e,t)=>{let n=Math.max(2,Math.ceil(Math.hypot(t[0]-e[0],t[1]-e[1])/8));return Array.from({length:n},(r,i)=>[e[0]+(t[0]-e[0])*i/n,e[1]+(t[1]-e[1])*i/n])},u=[...l(i,a),...l(a,s),...l(s,o),...l(o,i)];for(let e=0;e<2;e++)u=Mp(u,!0);let d=c(`crossing`,u,[],{station:t,ends:[i,a]});d&&z.push(d)}let B=k.filter(e=>e.length===2);return t={routes:s,launch:T,coves:D.map(([e,t])=>[e,t]),tours:B,inside:b},Bp.set(e,t),t}function Hp(e,t=0,n=0){let r=Math.imul((e|0)^2654435769,2246822507)^Math.imul(t+1,3266489909)^Math.imul(n+7,668265263);return r^=r>>>15,r=Math.imul(r,739982445),r^=r>>>12,r=Math.imul(r,695872825),r^=r>>>15,(r>>>0)/4294967296}var Up=Object.freeze({first:6.5,peak:[7.5,11],last:20.5,calmMs:3,maxMs:8,peakCount:[3,6],max:6});function Wp(e){let t=(e%24+24)%24,n=Up;return t<n.first||t>=n.last?0:t<n.peak[0]?.34+.66*r(n.first,n.peak[0],t):t<=n.peak[1]?1:t<14?1-.5*r(n.peak[1],14,t):t<18?.5:.5-.33*r(18,n.last,t)}function Gp(e){let t=Up;return 1-r(t.calmMs,t.maxMs,e??0)}function Kp({hour:e,windMs:t=0,storm:n=!1,seed:r=1}={}){if(n)return 0;let i=Up,a=i.peakCount[0]+Math.floor(Hp(r,101)*(i.peakCount[1]-i.peakCount[0]+1)),o=Wp(e)*Gp(t);return o<=.04?0:Math.min(i.max,Math.max(1,Math.round(a*o)))}var qp=[[`shore`,.4],[`beach`,.2],[`island`,.15],[`cove`,.25]],Jp=Object.freeze({boatMs:3.3,kayakMs:1.28,window:[60,200],lead:[-9,-6],slots:2,firstLine:.15});function Yp(e,t,n,r){let i=[],a=Math.sin(r),o=-Math.cos(r),s=null;for(let r=0;r<=e.path.length;r+=2){let c=e.path.at(r),l=c.x-t,u=c.z-n,d=l*a+u*o,f=l*-o+u*a;s&&Math.sign(f)!==Math.sign(s.across)&&d>0&&i.push({s:r-1,d:(d+s.along)/2}),s={along:d,across:f}}return i}function Xp(e,t){let n=t.lake?.island;if(!n)return e.heading;let r=Math.atan2(n.x-e.x,-(n.z-e.z)),i=Math.atan2(Math.sin(r-e.heading),Math.cos(r-e.heading));return Math.abs(i)<Math.PI/3?r:e.heading}function Zp(e,t){let n=t.lake?.island;if(!n)return e.heading;let r=Math.atan2(n.x-e.x,-(n.z-e.z)),i=Math.atan2(Math.sin(r-e.heading),Math.cos(r-e.heading));return Math.abs(i)<Math.PI/3?e.heading+i/2:e.heading}var Qp=[`yellow`,`red`,`orange`],$p=[`red`,`orange`,`yellow`,`blue`],em=Object.freeze([`experienced`,`casual`,`distracted`]);function tm({seed:e=1,terrain:t,start:n=null}){let r=Vp(t),i=[],a=[];if(n){let i=Zp(n,t),o=r.routes.filter(e=>e.kind===`crossing`).map(e=>({r:e,xs:Yp(e,n.x,n.z,i).filter(e=>e.d/Jp.boatMs>=Jp.window[0]&&e.d/Jp.boatMs<=Jp.window[1])})).filter(e=>e.xs.length);o.sort((e,t)=>e.xs[0].d-t.xs[0].d);let s=Xp(n,t),c=Math.atan2(Math.sin(s-n.heading),Math.cos(s-n.heading)),l=[n.heading+Jp.firstLine*c,s];for(let[t,r]of o.slice(0,Jp.slots).entries()){let o=Yp(r.r,n.x,n.z,l[t]??i).filter(e=>e.d/Jp.boatMs>=Jp.window[0]&&e.d/Jp.boatMs<=Jp.window[1]*1.2),s=o.length?o:r.xs,c=s[Math.floor(Hp(e,202,t)*s.length)%s.length],u=Jp.lead[0]+(Jp.lead[1]-Jp.lead[0])*Hp(e,203,t),d=c.d/Jp.boatMs-u,f=r.r.path.length;a.push({route:r.r,s0:((c.s-d*Jp.kayakMs)%f+f)%f,at:c,t:c.d/Jp.boatMs})}}let o=e=>r.routes.filter(t=>t.kind===e);for(let t=0;t<Up.max;t++){let n=n=>Hp(e,t,n),s=a[t]??null,c=n(1),l=qp[qp.length-1][0];for(let[e,t]of qp){if(c<t){l=e;break}c-=t}if(!r.routes.length)break;let u=e=>e.filter(e=>!i.some(t=>t.route===e)),d=[u(o(l)),u(o(`shore`)),u(r.routes),r.routes].find(e=>e.length),f=s?s.route:d[Math.floor(n(2)*d.length)%d.length],p=s?s.s0:n(3)*f.path.length;for(let e=0;e<8&&!s&&i.some(e=>e.route===f&&Math.abs(e.s0-p)<80);e++)p=(p+f.path.length/3)%f.path.length;let m=f.rests[0],h=s?0:m&&n(4)<.35?(p=m.s,m.dur*(.2+.8*n(5))):n(6)<.15?20+60*n(7):0;i.push({id:`kayak-${t}`,slot:t,route:f,kind:f.kind,s0:p,restLeft:h,colour:Qp[Math.floor(n(8)*Qp.length)%Qp.length],sex:n(9)<.5?`male`:`female`,pfd:$p[Math.floor(n(10)*$p.length)%$p.length],personality:em[Math.floor(n(11)*3)%3],seed:1+Math.floor(n(12)*9973),wear:.2+.4*n(13),meet:s?{s:s.at.s,d:s.at.d,t:s.t}:null})}return i}var nm=Math.PI/180,rm=Object.freeze({experienced:{word:`cautious`,scan:[2,3],actM:22,actT:45,want:16,pause:[0,.4],pace:.5,look:2.4,bias:{astern:0,shore:.25,wait:.35}},casual:{word:`steady`,scan:[3,5],actM:5.5,actT:18,want:7,pause:[1,2],pace:.5,look:2,bias:{astern:.1,shore:.4,wait:0}},distracted:{word:`distracted`,scan:[4,8],actM:5,actT:14,want:11,pause:[0,.3],pace:1,look:1.4,bias:{astern:0,shore:.3,wait:.1}}}),im=Object.freeze({range:200,lookRange:150,busyAdd:[2,8],minHold:4,switchK:.7,horizon:50,aheadM:35,apart:8,pairApart:3,shoreKeep:14,shoreStop:22}),am=Object.freeze({r:15,s:3.5,path:8}),om=Object.freeze({rest:0,cruise:1.31,sprint:2.01,back:-1.11});function sm(e){let t=e.mind?{...rm[e.personality]??rm.casual,...e.mind}:rm[e.personality]??rm.casual,n=e.seed??1;return{P:t,seed:n,n:0,t:0,next:t.scan[0]+(t.scan[1]-t.scan[0])*Hp(n,900),action:`route`,plan:null,since:0,pause:0,lookT:0,look:null,cpa:null,seen:null,shore:null,shoreAt:-1e9,closeT:0,closeMode:null,closed:!1,braceT:0,deaf:!1,events:[]}}function cm(e,t){let n=e.x-t.x,r=e.z-t.z,i=e.vx-t.vx,a=e.vz-t.vz,o=i*i+a*a,s=o>1e-6?Math.max(0,-(n*i+r*a)/o):0,c=n+i*s,l=r+a*s,u=Math.hypot(t.vx,t.vz)||1;return{t:s,d:Math.hypot(c,l),ahead:(c*t.vx+l*t.vz)/u}}var lm=(e,t=e.v,n=e.heading)=>({x:e.x,z:e.z,vx:Math.sin(n)*t,vz:-Math.cos(n)*t});function um(e,t,n){let r=(t,n)=>-e.shoreDistance(t,n),i=(r(t+3,n)-r(t-3,n))/6,a=(r(t,n+3)-r(t,n-3))/6;return Math.atan2(-i,a)}function dm(e,t,n,r,i,s){let c=.5,l=Math.round(im.horizon/c),u=Math.hypot(t.vx,t.vz)||1,d=t.vx/u,f=t.vz/u,p=e.x,m=e.z,h=e.heading,g=e.v,_=1/0,v=0,y=0,b=null;for(let e=1;e<=l;e++){let r=e*c,s=n.speed;if(n.action===`shore`&&(b!=null||-i.shoreDistance(p,m)<im.shoreStop)&&(s=0,b??=r),n.heading!=null&&s>0){let e=a(n.heading-h),t=(Math.abs(e)>70*nm?9:10)*nm*c;h+=o(e,-t,t),Math.abs(e)>70*nm&&(s=Math.min(s,.6))}g+=(s-g)*(1-Math.exp(-.5/2.5)),p+=Math.sin(h)*g*c,m-=Math.cos(h)*g*c;let l=t.x+t.vx*r,u=t.z+t.vz*r,x=p-l,S=m-u,C=Math.hypot(x,S);C<_&&(_=C);let w=x*d+S*f,T=Math.abs(x*f-S*d);w>-6&&w<50&&T<7&&(v+=c),e%4==0&&!jp(i,p,m,10)&&y++}let x=Math.max(0,s-_)/s,S=Math.min(1,Math.max(0,_/s-1)*.5),C=10*x*x+1.2*v+20*y+(r.bias[n.action]??0)+n.effort+S;return{...n,cost:C,gap:_,inPath:v}}function fm(e,t,n){let{boat:r,terrain:i}=n,o=t.P,s=o.want,c=o.pace===1?om.sprint:om.cruise,l=pm(e),u=[{action:`hold`,heading:l,speed:e.restLeft>0?0:om.cruise,throttle:e.restLeft>0?0:.5,effort:0}];for(let e=1;e<=8;e++)for(let t of[-1,1]){let n=a(l+t*e*15*nm);u.push({action:`astern`,heading:n,speed:c,throttle:o.pace,effort:.25*e/8})}u.push({action:`shore`,heading:um(i,e.x,e.z),speed:c,throttle:o.pace,effort:.3}),u.push({action:`wait`,heading:null,speed:0,throttle:0,effort:.2});let d=u.map(t=>dm(e,r,t,o,i,s));for(let e of d)e.action===`astern`&&e.inPath>0&&(e.cost+=.5);return d.sort((e,t)=>e.cost-t.cost),d[0]}function pm(e){let t=e.path.at(e.s+12);return Math.atan2(t.x-e.x,-(t.z-e.z))}function mm(e,t,n,r){t.t+=n,t.since+=n;let i=t.P,s=r.boat,c=s?Math.hypot(e.x-s.x,e.z-s.z):1/0,l=s?Math.hypot(s.vx,s.vz):0;if(t.t>=t.next){t.n++;let n=Hp(t.seed,901,t.n),o=e.restLeft>0?im.busyAdd[0]+(im.busyAdd[1]-im.busyAdd[0])*Hp(t.seed,902,t.n):0;if(t.next=t.t+i.scan[0]+(i.scan[1]-i.scan[0])*n+o,s&&c<im.range){t.seen={x:s.x,z:s.z,vx:s.vx,vz:s.vz},t.cpa=cm(lm(e,t.action===`wait`||t.action===`route`&&e.restLeft>0?0:om.cruise,t.plan?.heading??pm(e)),s),c<im.lookRange&&(t.lookT=i.look);let n=t.cpa.ahead>0&&t.cpa.t<Math.max(i.actT,40)&&t.cpa.d<im.aheadM,o=!t.deaf&&l>.6&&(t.cpa.t<i.actT&&t.cpa.d<i.actM||n||c<i.want&&t.cpa.t>0);if(t.action===`route`||t.action===`hold`){if(o){let n=fm(e,t,r);n.action===`hold`?(t.action=`hold`,t.plan=null):(t.pause=t.action===`route`||t.action===`hold`?i.pause[0]+(i.pause[1]-i.pause[0])*Hp(t.seed,903,t.n):0,t.action=n.action,t.plan=n,t.since=0)}else t.action===`hold`&&(t.action=`route`)}else if(t.since>=im.minHold){let n=(e.x-s.x)*(s.vx-lm(e).vx)+(e.z-s.z)*(s.vz-lm(e).vz)<0;if(n&&c>i.want||!o&&n)t.action=`route`,t.plan=null;else{let n=fm(e,t,r),o=t.plan?dm(e,s,t.plan,i,r.terrain,i.want):null,c=!o||n.action!==t.action||n.heading!=null&&o.heading!=null&&Math.abs(a(n.heading-o.heading))>10*nm,l=!o||o.gap<.75*i.want||o.inPath>0,u=o&&o.gap>1.8*i.want&&n.action===`hold`&&n.gap>=.8*i.want&&n.inPath===0;c&&(!o||n.cost<im.switchK*o.cost||u)&&(n.action!==`hold`||l||u)&&(t.action=n.action,t.plan=n.action===`hold`?null:n,t.since=0)}}}else t.action!==`route`&&t.since>=im.minHold&&(t.action=`route`,t.plan=null)}if(t.lookT-=n,e.look=s&&(t.lookT>0||t.action!==`route`&&t.action!==`hold`&&c<im.lookRange)?o(a(Math.atan2(s.x-e.x,-(s.z-e.z))-e.heading)/nm,-100,100):null,s&&!t.deaf&&c<(i.closeR??am.r)&&!t.closed){let n=e.x-s.x,r=e.z-s.z;if(n*(s.vx-lm(e).vx)+r*(s.vz-lm(e).vz)>0){let e=Math.hypot(s.vx,s.vz)||1,i=(n*s.vx+r*s.vz)/e,a=Math.abs(n*s.vz-r*s.vx)/e;t.closed=!0,t.closeT=am.s,t.closeMode=i>0&&a<am.path?`back`:`sprint`,t.closeAway=Math.atan2(n,-r),t.events.push({type:`close`,d:c})}}if(t.braceT>0||t.closeT>0){let r;return t.braceT>0?(t.braceT-=n,r=e.intent={throttle:-.6,turn:0}):(t.closeT-=n,r=t.closeMode===`back`?e.intent={throttle:-.6,turn:0}:d(e,t.closeAway,1)),t.closeT<=0&&t.braceT<=0&&(t.action=`route`,t.plan=null),r}let u;return t.pause>0?(t.pause-=n,u={throttle:0,turn:0},e.intent=u):t.action===`wait`?(u={throttle:e.v>.2?-.6:0,turn:0},e.intent=u):u=t.action===`astern`||t.action===`shore`?t.action===`shore`&&-r.terrain.shoreDistance(e.x,e.z)<im.shoreStop?e.intent={throttle:0,turn:0}:d(e,_m(e,t.plan.heading,r,n,t),t.plan.throttle):f(e,n,{heading:i=>_m(e,i,r,n,t),throttle:gm(e,t,r.boat,c)}),u}var hm=Object.freeze({far:50,slack:1.5,early:4,trim:2,ahead:450,every:1,kayakMs:1.28});function gm(e,t,n,r,i=hm){if(!e.slot.meet||t.meetDone||!n||e.restLeft>0)return .5;if(r<i.far||t.action!==`route`)return t.meetDone=!0,.5;let a=Math.hypot(n.vx,n.vz);if(a<1)return .5;let o=Math.min(2,Math.max(.9,e.v));if(!t.paceAt||t.t-t.paceAt>=i.every){t.paceAt=t.t;let r=e.path.length,s=Yp(e.slot.route,n.x,n.z,Math.atan2(n.vx,-n.vz)).map(t=>({...t,ds:((t.s-e.s)%r+r)%r})).filter(e=>e.ds<i.ahead&&e.d/a<200).sort((e,t)=>e.ds-t.ds)[0];if(!s)t.pace=.5;else{let e=(t.P.want-hm.trim)/(a*Math.sin(Math.atan2(o,a))),n=s.ds/o-(s.d/a+e);t.pace=n>i.slack?1:n<-i.early?0:.5}}return t.pace??.5}function _m(e,t,n,r,i){let a=Math.sin(t),o=-Math.cos(t),s=0;for(let t of n.others??[]){if(t===e)continue;let n=e.slot?.group!=null&&e.slot.group===t.slot?.group?im.pairApart:im.apart,r=e.x-t.x,i=e.z-t.z,c=Math.hypot(r,i),l=2*n;if(c>=l||c<1e-6)continue;let u=4*((l-c)/(l-n*.5))**2;a+=r/c*u,o+=i/c*u,s++}if(i.t-i.shoreAt>.5){i.shoreAt=i.t;let t=-n.terrain.shoreDistance(e.x,e.z);i.shore=t<im.shoreKeep?{off:t,h:um(n.terrain,e.x,e.z)}:null}if(i.shore){let e=2*(1-i.shore.off/im.shoreKeep);a-=Math.sin(i.shore.h)*e,o+=Math.cos(i.shore.h)*e,s++}return s?Math.atan2(a,-o):t}var vm=Math.PI/180,ym=Object.freeze({R:[26,30,22,34,38],k:.6,kNarrow:.12,courseNarrow:[40,30,55],bearMax:9,side:-1,course:[65,45,85],abreast:2,back:-5,before:20,after:160,minAfter:60,loop:12,margin:15,ahead:6,persona:`experienced`,closeR:6,line:`Kayakers off the bow.`,lineAfter:1.5,lineFor:25,seeM:175});function bm(e,t=16/9){return{x:e.x-Math.sin(e.heading)*32,z:e.z+Math.cos(e.heading)*32,yaw:e.heading,hHalf:Math.atan(Math.tan(20*vm)*t)}}function xm(e,t,n,r){return-e.heightAt(t,n)>=Ap(e,t,n)&&-e.shoreDistance(t,n)>=r}function Sm(e,t,n,r,i,a,o){let s=0;for(;s<=a;s+=2)if(!xm(e,t+r*s,n+i*s,o))return Math.max(0,s-2);return a}function Cm(e,t,n,r,i,a,o,s,c){if(!xm(e,t,n,c.margin))return null;let l=Sm(e,t,n,-r,-i,c.before,c.margin*.8),u=Sm(e,t,n,r,i,c.after,c.margin);if(l<6||u<c.minAfter)return null;let d=[t-r*l,n-i*l],f=[t+r*u,n+i*u],p=[d[0]+a*c.loop,d[1]+o*c.loop],m=[f[0]+a*c.loop,f[1]+o*c.loop],h=[],g=(e,t)=>{let n=Math.max(1,Math.ceil(Math.hypot(t[0]-e[0],t[1]-e[1])/4));for(let r=0;r<n;r++)h.push([e[0]+(t[0]-e[0])*r/n,e[1]+(t[1]-e[1])*r/n])};return g(d,f),g(f,m),g(m,p),g(p,d),h.every(([t,n])=>xm(e,t,n,c.margin*.8))?{route:{id:s,kind:`first`,path:Np(h,!0),rests:[],station:null,ends:[d,f]},s0:l}:null}var wm=[`yellow`,`red`,`orange`],Tm=[`red`,`orange`,`yellow`,`blue`];function Em({seed:e=1,terrain:t,pose:n,view:r=null,F:i=ym}={}){if(!n||!Number.isFinite(n.x)||!t)return null;let a=r&&Number.isFinite(r.x)&&Math.hypot(r.x-n.x,r.z-n.z)<120?r:bm(n),o=Math.sin(n.heading),s=-Math.cos(n.heading),c=a.hHalf<15*vm;for(let r of[i.side,-i.side])for(let l of i.R)for(let u of c?[...i.courseNarrow,...i.course]:i.course){let d=a.yaw+r*Math.min((c?i.kNarrow:i.k)*a.hHalf,i.bearMax*vm),f=Math.sin(d),p=-Math.cos(d),m=n.x-a.x,h=n.z-a.z,g=m*f+h*p,_=m*p-h*f;if(l*l<=_*_)continue;let v=g+Math.sqrt(l*l-_*_),y=a.x+f*v,b=a.z+p*v;if((y-n.x)*o+(b-n.z)*s<i.ahead)continue;let x=n.heading+r*u*vm,S=Math.sin(x),C=-Math.cos(x),w=-C,T=S;w*(y-n.x)+T*(b-n.z)<0&&(w=-w,T=-T);let E=y+w*i.abreast-S*i.back,D=b+T*i.abreast-C*i.back,O=Cm(t,y,b,S,C,w,T,`first-0`,i),k=O&&Cm(t,E,D,S,C,w,T,`first-1`,i);if(!O||!k)continue;let A=Dm(e);return{slots:[O,k].map((e,t)=>({...A[t],slot:50+t,route:e.route,kind:`first`,group:`first`,s0:e.s0,restLeft:0,personality:i.persona,mind:{closeR:i.closeR},meet:null,place:{x:t?E:y,z:t?D:b,heading:x}})),side:r,R:l,course:u}}return null}function Dm(e=1){let t=(t,n)=>Hp(e,300+t,n),n=Math.floor(t(0,1)*3)%3,r=t(0,2)<.5;return[0,1].map(e=>({id:`kayak-first-${e}`,colour:wm[(n+e)%3],sex:e===0===r?`male`:`female`,pfd:Tm[Math.floor(t(e,3)*4)%4],seed:1+Math.floor(t(e,4)*9973),wear:.2+.4*t(e,5)}))}function Om({show:e,free:t=()=>!0,F:n=ym}={}){let r=null,i=!1,a=!1,o=null;return{tick(s,{seen:c=!1}={}){return i||a?!1:(r??=s,s-r>n.lineFor?(a=!0,!1):s-r<n.lineAfter||!c||!t()||e(n.line)===!1?!1:(i=!0,o=s,!0))},get said(){return i},get at(){return o},get dropped(){return a}}}var km=Object.freeze({L:3.4,B:.78,sway:1.5,e:.15,mu:.08,slop:.02,n:16}),Am=Math.PI/180;function jm(e,t=km){let n=[],r=Math.sin(e.heading),i=-Math.cos(e.heading),a=Math.cos(e.heading),o=Math.sin(e.heading);for(let s=0;s<t.n;s++){let c=s/t.n*Math.PI*2,l=Math.cos(c)*t.L/2,u=Math.sin(c)*t.B/2;n.push([e.x+r*l+a*u,e.z+i*l+o*u,l,u])}return n}function Mm(e,t,n,r=km){let i=t-e.x,a=n-e.z,o=i*Math.sin(e.heading)-a*Math.cos(e.heading),s=i*Math.cos(e.heading)+a*Math.sin(e.heading);return{e:(o/(r.L/2))**2+(s/(r.B/2))**2,lf:o,ls:s}}var Nm=(e,t,n)=>[e.x+t*Math.sin(e.heading)+n*Math.cos(e.heading),e.z-t*Math.cos(e.heading)+n*Math.sin(e.heading)],Pm=(e,t,n)=>[t*Math.sin(e)+n*Math.cos(e),-t*Math.cos(e)+n*Math.sin(e)];function Fm(e,t,n,r,i,a=km){let o=r*Math.sin(e.heading)-i*Math.cos(e.heading),s=r*Math.cos(e.heading)+i*Math.sin(e.heading),c=2/a.L,l=2/a.B,u=(o*c)**2+(s*l)**2,d=-2*(t*o*c*c+n*s*l*l),f=(t*c)**2+(n*l)**2-1;return(-d+Math.sqrt(Math.max(0,d*d-4*u*f)))/(2*u)}function Im(e,t,n){let r=Math.sin(e.heading),i=-Math.cos(e.heading),a=Math.cos(e.heading),o=Math.sin(e.heading),s=e.r??0;return[r*e.v+(e.pvx??0)+a*s*t-r*s*n,i*e.v+(e.pvz??0)+o*s*t-i*s*n]}function Lm(e,t,n,r,i,a=km){let o=t*Math.sin(e.heading)-n*Math.cos(e.heading),s=t*Math.cos(e.heading)+n*Math.sin(e.heading),c=r*s-i*o;return o*o/p.M+s*s/(p.M*a.sway)+c*c/p.I}function Rm(e,t,n,r,i,a=km){let o=Math.sin(e.heading),s=-Math.cos(e.heading),c=Math.cos(e.heading),l=Math.sin(e.heading),u=t*o+n*s,d=t*c+n*l;e.v+=u/p.M,e.pvx=(e.pvx??0)+c*d/(p.M*a.sway),e.pvz=(e.pvz??0)+l*d/(p.M*a.sway),e.r=(e.r??0)+(r*d-i*u)/p.I}function zm(e,t,n=km){if(Math.hypot(t.x-e.x,t.z-e.z)>9)return t.stemSide=void 0,null;let r=null;for(let i=0;i<8;i++){let a=null;for(let[r,i,o,s]of jm(t,n)){let[t,n]=T(e,r,i),c=w(t,n);if(c.d<0&&(!a||-c.d>a.pen)){let[t,n]=Pm(e.heading,c.nx,c.ny);a={pen:-c.d,wx:r,wz:i,nx:t,nz:n,lf:o,ls:s}}}for(let[r,i]of k){let[o,s]=Nm(e,r,i),c=Mm(t,o,s,n);if(c.e<1){let[,r]=T(e,t.x,t.z),l=t.stemSide??(r>=i?1:-1),u=c.lf/(n.L*n.L),d=c.ls/(n.B*n.B),f=Math.hypot(u,d)||1,p=(u*Math.sin(t.heading)+d*Math.cos(t.heading))/f,m=(-u*Math.cos(t.heading)+d*Math.sin(t.heading))/f,[h,g]=Pm(e.heading,0,l),_=-p+h,v=-m+g,y=Math.hypot(_,v)||1,b=_/y,x=v/y,S=Fm(t,c.lf,c.ls,b,x,n);(!a||S>a.pen)&&(t.stemSide=l,a={pen:S,wx:o,wz:s,nx:b,nz:x,lf:c.lf,ls:c.ls})}}if(!a){i===0&&(t.stemSide=void 0);break}let[o,s]=T(e,a.wx,a.wz),c=Pm(e.heading,e.u-e.yawRate*s,e.v+e.yawRate*o),[l,u]=Im(t,a.lf,a.ls),d=l-c[0],f=u-c[1],p=d*a.nx+f*a.nz,m=0,h=0;if(p<0){let r=Lm(t,a.nx,a.nz,a.lf,a.ls,n)+E(e,a.nx,a.nz,o,s);m=-(1+n.e)*p/r;let i=e.u;Rm(t,a.nx*m,a.nz*m,a.lf,a.ls,n),O(e,-a.nx*m,-a.nz*m,o,s);let c=d-p*a.nx,l=f-p*a.nz,u=Math.hypot(c,l);if(u>1e-4){let r=c/u,i=l/u,d=Math.min(n.mu*m,u/(Lm(t,r,i,a.lf,a.ls,n)+E(e,r,i,o,s)));Rm(t,-r*d,-i*d,a.lf,a.ls,n),O(e,r*d,i*d,o,s)}h=e.u-i}t.x+=a.nx*(a.pen+n.slop),t.z+=a.nz*(a.pen+n.slop),r={pen:Math.max(r?.pen??0,a.pen),j:(r?.j??0)+m,x:a.wx,z:a.wz,dvBoat:(r?.dvBoat??0)+h}}return r}function Bm(e,t){if(!e.pvx&&!e.pvz)return;e.x+=e.pvx*t,e.z+=e.pvz*t;let n=Math.exp(-t/1.2);e.pvx*=n,e.pvz*=n,Math.hypot(e.pvx,e.pvz)<.005&&(e.pvx=e.pvz=0)}var Vm=Object.freeze({maxDeg:8,speedRef:3.5,scale:9,rise:.4,fall:3,hz:1.1});function Hm(e,t,n,r=Vm){let i=Math.hypot(e.u??0,e.v??0),a=t.x-e.x,o=t.z-e.z,s=a*Math.sin(e.heading)-o*Math.cos(e.heading),c=Math.abs(a*Math.cos(e.heading)+o*Math.sin(e.heading)),l=0;if(s<5&&s>-80&&i>.5){let e=Math.max(0,-s+5)*Math.tan(19*Am),t=Math.abs(c-e);l=r.maxDeg*Am*Math.min(1,i/r.speedRef)*Math.exp(-t/r.scale)*Math.exp(-Math.hypot(s,c)/40)}let u=l>(t.rock??0)?1-Math.exp(-n/r.rise):1-Math.exp(-n/r.fall);return t.rock=(t.rock??0)+(l-(t.rock??0))*u,t.rockPh=((t.rockPh??(t.slot?.seed??1)*.37)+n*r.hz*Math.PI*2)%(Math.PI*2),t.rock*Math.sin(t.rockPh)}var Um=Object.freeze({full:150,far:600,band:.08,maxFull:3,every:[[50,1],[100,2],[1/0,3]],perFrame:1,minHz:10});function Wm(e,t,n=Um){let r=n.full,i=n.full*(1+n.band),a=n.far,o=n.far*(1-n.band);return e===`full`?t>i?t>a?`far`:`mid`:`full`:e===`far`?t<o?t<r?`full`:`mid`:`far`:t<r?`full`:t>a?`far`:`mid`}function Gm(e,t=Um){return e.filter(e=>e.tier===`full`).sort((e,t)=>e.d-t.d||(e.id<t.id?-1:1)).slice(t.maxFull).forEach(e=>{e.tier=`mid`}),e}var Km=Object.freeze({high:Object.freeze({maxFull:3,maxOut:6}),balanced:Object.freeze({maxFull:2,maxOut:6}),low:Object.freeze({maxFull:1,maxOut:3,full:90,every:[[50,2],[1/0,3]]})});function qm(e=null){let t=e?.phone?`low`:Km[e?.name]?e.name:`high`;return Object.freeze({...Um,...Km[t],tier:t})}var Jm=Object.freeze({length:3.4,beam:.78,beamAt:.53,plan:{bowP:2.4,bowQ:.6,sternP:3,sternQ:.48},sheerMid:.31,sheerBow:.14,sheerStern:.045,rocker:{bow:.095,stern:.055,bowStem:.13,sternStem:.085},rake:{bow:.16,stern:.06},deadrise:.035,keelStrip:{h:.018,w:.036},sponson:{h:.026,at:.58,w:.12},gunwaleR:.036,panel:{depth:.012,lo:.3,hi:.7},lip:{depth:.01,below:.055,w:.014},crown:{mid:.012,ends:.045},cockpit:{front:-1.04,back:.44,hwSeat:.235,hwFeet:.2,r:.1,wall:.026,seatFloor:.14,footFloor:.17,frontFloor:.2},seatZ:.2,footSteps:{z0:-.98,n:5,pitch:.105,h:.075,w:.05,inner:.1,pocket:.045},console:{front:-.6,back:-.2,hw:.08,r:.06,wall:.035,top:.215,hatchR:.076},tankWell:{front:.6,back:1.14,hwFront:.195,hwBack:.15,r:.07,wall:.024,depth:.105},bowWell:{front:-1.3,back:-1.1,hw:.105,r:.06,wall:.02,depth:.04,ribs:3},cup:{x:.315,z:-.08,r:.036,depth:.045},scupper:{r:.016,at:[[-.085,.3],[.085,.3],[-.075,-.7],[.075,-.7],[-.09,.86],[.09,.86]]},mass:{empty:24,paddle:1,paddler:80},paddle:{length:2.3,shaftD:.03,bladeL:.465,bladeW:.17,feather:60},rho:1e3});Object.freeze({"orange-white":{mode:`twotone`,a:`#E89404`,b:`#DAD8D0`},sunset:{mode:`swirl`,a:`#D6BA0C`,b:`#B8420F`},"blue-white":{mode:`twotone`,a:`#1C4F8C`,b:`#DAD8D0`}});var Ym=Object.freeze({yellow:`#D6BA0C`,red:`#B8420F`,orange:`#E89404`,lime:`#6A9620`,blue:`#1C4F8C`,teal:`#0F6E6E`}),Xm=Math.PI/180,Zm=Object.freeze({occ:Object.freeze({I:14,K:600,v:55*Xm,over:.15,c:22,q:2}),empty:Object.freeze({I:2.5,K:110,v:100*Xm,over:1,c:8,q:3}),hitH:.32,hitW:9,yc:.13,lift:.06,overDeg:95,edge:Object.freeze({braceDeg:10,braceM:120,fallM:200}),wave:Object.freeze({windMin:7,windFull:11,slopeMin:.05,slopeFull:.14,rate:1/200,L:95}),hang:1.3,sweepT:1,sweepM:430,exitT:.9,surfaceT:1.4,shakeT:1.6,waveT:1.8,grabT:1.2,rightM:75,rightT:2.2,climbT:3,climbW:840,settleT:1.6}),Qm=e=>e<0?0:e>1?1:e;function $m(e,t){let n=a(e),r=Math.cos(t.v),i=-t.K*Math.sin(n)*(Math.cos(n)-r)/(1-r);return Math.abs(n)>t.v?i*t.over:i}function eh(e,t,n,r,i=6,a=1){let o=e[t],s=e[t+`V`]??0,c=i*i*(n-o)-2*a*i*s;e[t+`V`]=s+c*r,e[t]=o+e[t+`V`]*r}function th({seed:e=1,skill:t=.3}={}){return{phi:0,w:0,mode:`up`,t:0,side:1,aboard:1,kind:Hp(e,4711)<t?`roll`:`swim`,tries:0,rng:De((Math.imul(e|0,2654435761)^27489)>>>0),events:[],ext:0,hold:0,capsizes:0,slaps:0,since:1e9,sw:{vis:0,side:1,off:0,offV:0,fz:.25,fzV:0,h:-.7,hV:0,tilt:.45,tiltV:0,yaw:0,yawV:0,arms:1,armsV:0,wave:0,waveV:0,shake:0,shakeV:0,hold:0,holdV:0,ph:0,climb:0,mix:0},pd:{x:0,z:-.1,vx:0,vz:0,yaw:0,r:0,free:0,freeV:0},get busy(){return this.mode!==`up`},get out(){return this.sw.vis>0}}}function nh(e,t=Zm){let n=a(e),r=Math.abs(n),i=t.occ.v;return r>=i&&r<=t.overDeg*Xm?Math.sign(n)*t.edge.fallM:r<i&&r>i-t.edge.braceDeg*Xm?-Math.sign(n)*t.edge.braceM:0}function rh(e){let t=e.aboard;return Zm.occ.I*t+Zm.empty.I*(1-t)}function ih(e,t){e.w=Math.max(-Zm.hitW,Math.min(Zm.hitW,e.w+t/rh(e)))}function ah(e,t){e.mode=t,e.t=0,e.events.push(t)}function oh(e,t,n={}){if(e.events.length=0,!(t>0))return e;let i=Zm,o=e.sw,s=e.pd;if(e.t+=t,e.since+=t,e.mode===`up`&&n.windMs>i.wave.windMin){let r=Qm((n.windMs-i.wave.windMin)/(i.wave.windFull-i.wave.windMin)),a=Qm((Math.abs(n.slope??0)-i.wave.slopeMin)/(i.wave.slopeFull-i.wave.slopeMin));r*a>0&&e.rng()<i.wave.rate*r*a*t&&(e.w+=Math.sign(n.slope||1)*-i.wave.L/rh(e),e.slaps++,e.events.push(`slap`))}let c=0,l=-e.side,u=Math.abs(a(e.phi));e.mode===`roll`&&e.t>i.hang&&e.t<i.hang+i.sweepT&&u>50*Xm&&(c=l*i.sweepM*Math.sin(Math.PI*(e.t-i.hang)/i.sweepT)),e.mode===`right`&&u>55*Xm&&e.t<i.rightT&&(c=l*i.rightM*r(0,.4,e.t)),e.mode===`climb`&&(c=-o.side*i.climbW*e.aboard*Math.abs(o.off)),e.ext=c;let d=Math.max(1,Math.ceil(t*120)),f=t/d,p=e.aboard,m=i.occ,h=i.empty,g=rh(e),_=m.c*p+h.c*(1-p),v=m.q*p+h.q*(1-p),y=e.mode===`up`;for(let t=0;t<d;t++){let t=$m(e.phi,m)*p+$m(e.phi,h)*(1-p);e.w+=(t+c+(y?nh(e.phi):0)-_*e.w-v*e.w*Math.abs(e.w))/g*f,e.phi+=e.w*f}e.phi=a(e.phi);let b=Math.abs(e.phi);switch(e.mode){case`up`:b>i.overDeg*Xm&&(e.side=Math.sign(e.phi),e.capsizes++,e.since=0,ah(e,`over`),e.events.push(`capsize`));break;case`over`:if(e.kind===`roll`&&e.tries<1){ah(e,`roll`),e.tries++;break}e.t>i.exitT&&(ah(e,`exit`),o.side=-e.side,Object.assign(o,{vis:1,off:o.side*.55,offV:0,fz:.25,fzV:0,h:-.75,hV:0,tilt:.3,tiltV:0,yaw:o.side*Math.PI/2,yawV:0,arms:1,wave:0,shake:0,hold:0,climb:0,mix:0}));break;case`roll`:e.t>i.hang+i.sweepT&&b<35*Xm?ah(e,`settle`):e.t>i.hang+i.sweepT+1.6&&(e.kind=`swim`,ah(e,`over`),e.t=i.exitT);break;case`exit`:e.t>.5&&(e.aboard=0),e.t>i.surfaceT&&ah(e,`shake`);break;case`shake`:e.t>i.shakeT&&ah(e,`wave`);break;case`wave`:e.t>i.waveT&&ah(e,`grab`);break;case`grab`:e.t>i.grabT&&!(e.hold>0)&&ah(e,`right`);break;case`right`:b<20*Xm&&Math.abs(e.w)<1.5?ah(e,`climb`):e.t>i.rightT+3&&ah(e,`right`);break;case`climb`:if(e.aboard=r(.25,.85,e.t/i.climbT),b>100*Xm){e.aboard=0,ah(e,`right`);break}e.t>i.climbT&&(e.aboard=1,o.vis=0,ah(e,`settle`));break;case`settle`:e.t>i.settleT&&(ah(e,`up`),e.events.push(`done`),e.tries=0)}if(e.mode===`exit`&&e.t<.5&&(e.aboard=1-e.t/.5),o.ph+=t,o.vis){let s=e.mode,c=n.boat,l=o.side*Math.PI/2,u=c??l,d=o.side*.75,f=.06,p=.45,m=l,h=1,g=0,_=0,v=0;if(s===`shake`&&(_=+(e.t<i.shakeT-.4)),s===`wave`&&(m=u,g=+(e.t<i.waveT-.45)),(s===`grab`||s===`right`)&&(h=0,v=1,d=o.side*.6),s===`right`&&(p=.15,f=.12),s===`climb`){let t=Qm(e.t/i.climbT);h=0,v=1,d=o.side*.6*(1-r(.12,.5,t)),f=.06+.62*r(.1,.7,t),p=.15-1*r(.1,.45,t)+1*r(.55,.95,t),m=l*(1-r(.45,.9,t)),o.mix=r(.82,1,t)}eh(o,`off`,d,t,s===`climb`?9:3),eh(o,`fz`,.25,t,3),eh(o,`h`,f,t,s===`exit`?5:s===`climb`?9:4,s===`exit`?.55:1),eh(o,`tilt`,p,t,s===`climb`?9:3),eh(o,`yaw`,o.yaw+a(m-o.yaw),t,s===`climb`?7:2.2),eh(o,`arms`,h,t,5),eh(o,`wave`,g,t,6),eh(o,`shake`,_,t,7),eh(o,`hold`,v,t,4)}if(e.kind===`swim`&&(e.mode===`over`||e.mode===`exit`||e.mode===`shake`||e.mode===`wave`)&&(s.free===0&&s.freeV===0&&(s.x=0,s.z=-.1,s.vx=-e.side*1.3,s.vz=-.2,s.yaw=0,s.r=e.side*.6,s.freeV=.001),eh(s,`free`,1,t,5)),s.free>0){s.x+=s.vx*t,s.z+=s.vz*t,s.yaw+=s.r*t;let n=Math.exp(-t/.8);s.vx*=n,s.vz*=n,s.r*=Math.exp(-t/1.5);let r=Math.hypot(s.x,s.z);r>1.6&&(s.x*=1.6/r,s.z*=1.6/r,s.vx*=.5,s.vz*=.5),(o.hold>.98||e.mode===`up`)&&(s.free=0,s.freeV=0)}return e}var sh=250,ch=400,lh=150,uh=Object.freeze({close:`Too close`,bump:`Bumped a kayak. Easy now`,capsize:`Oops — give the kayaks room.`}),dh=Object.freeze({skill:{experienced:.75,casual:.35,distracted:.15},waryS:45,bumpWaryS:20,neck:[0,.79,.33],lineAfterHitS:3}),fh=Object.freeze({throttle:0,turn:0}),ph=Object.freeze({watchM:40,backM:15,keepS:5,turnDeg:60,stopDeg:25,lookMax:100,spinW:7,holdS:Object.freeze([20,40]),reachM:15,awayS:30,spookBackS:3,spookAwayS:20}),mh=Math.PI/180,hh=Math.max(...k.map(e=>Math.abs(e[0]))),gh=Jm.length*.38,_h=Jm.beam*.4;function vh(e){let t=parseInt(e.slice(1),16);return[t>>16&255,t>>8&255,t&255].map(e=>e/255).map(e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4)}function yh({terrain:e,seed:t=1,start:n=null,boat:r=()=>null,heightAt:i=()=>0,hour:a=()=>13,wind:o=()=>0,storm:s=()=>!1,phone:c=!1,mode:l=`on`,clips:u=null,say:f=null,draft:g=.12,residents:_=[],dayOff:v=!1,residentHours:y=[8,20],launcher:b=null,launchOk:x=()=>!0,player:S=null,tessie:C=()=>null,popM:w=900,vesselSlope:E=null}){let O=qm(c?{phone:!0}:null),k=r(),A=n??(k&&Number.isFinite(k.x)?{x:k.x,z:k.z,heading:k.heading}:null),j=l===`off`||v?[]:tm({seed:t,terrain:e,start:A}),M=()=>{let e=a();return l===`off`||s()?[]:_.filter(t=>t.out?t.out(e):e>=y[0]&&e<y[1])},N=()=>{let e=a();return l!==`off`&&!s()&&e>=y[0]&&e<y[1]},P=e=>{if(!e.at)return e;let t=e.at(a());return e.s0=t.s0,e.restLeft=t.restLeft,e},F=new Map,I={x:0,z:0,fwdX:0,fwdZ:-1,hHalf:.6},L=null,R=0,ee=-1e9,z={slots:[],looks:Dm(t),laid:!1,at:null,line:null,lineT:0,rec:new Map,near:!0,place:null},B=[],te=[],V=[],H=[],U=!1,ne=-1e9,re=!1,ie=null,W=[],G=(e,t)=>Math.hypot(e-I.x,t-I.z),ae=e=>Dt(e.seed,{sex:e.sex,pfd:e.pfd});function K(){if(l===`off`)return[];let e=j.slice(0,Kp({hour:a(),windMs:L??0,storm:s(),seed:t}));return[...M(),...(z.near?[...z.slots,...e]:e).slice(0,O.maxOut)]}function oe(e,t=null){let n=h({slot:e,...t??{}});F.set(e.id,{a:n,m:sm(e),slot:e,tier:null,look:ae(e),d:G(n.x,n.z),ph:n.phase,R:th({seed:e.seed,skill:dh.skill[e.personality]??.3}),wary:0,baseP:null,hitT:-1e9,touchT:-1e9,swY:null,surfaced:!1,tz:null,bitten:!1,kindWas:null,fig:new Float32Array(12),hull:new Float32Array(12),figPose:{x:0,y:0,z:0,yaw:0,pitch:0,roll:0},swim:{yaw:0,roll:0,arms:0,wave:0,wavePh:0,scullPh:0},pad:{k:0,x:0,y:0,z:0,yaw:0}})}let se=e=>F.delete(e);for(let e of M())oe(e);function ce(e,t){let n=f?f(e,t):!1;return(n!==!1||t!==`spot`)&&V.push({t:+R.toFixed(2),kind:t,text:e,shown:n!==!1}),n}function le(n){if(z.laid)return z.place;z.laid=!0;let i=r();if(l===`off`||!i||!Number.isFinite(i.x))return null;let a=Em({seed:t,terrain:e,pose:{x:i.x,z:i.z,heading:i.heading},view:n});if(!a)return null;z.slots=a.slots,z.at=R,z.place={side:a.side,R:a.R,course:a.course};for(let e of a.slots)oe(e,e.place),z.rec.set(e.id,{id:e.id,startD:null,minD:1/0,at:null});return z.line=Om({show:e=>ce(e,`spot`)}),z.place}let ue=0;function de(n){let i=r();if(v||l===`off`||!z.laid||!i||!Number.isFinite(i.x))return null;let a=ue+1,o=Em({seed:t+7919*a|0,terrain:e,pose:{x:i.x,z:i.z,heading:i.heading},view:n});if(!o)return null;ue=a;let s=o.slots.map(e=>({...e,id:`${e.id}-p${a}`}));z.slots=s,z.at=R,z.place={side:o.side,R:o.R,course:o.course,n:a};for(let e of s)oe(e,e.place),z.rec.set(e.id,{id:e.id,startD:null,minD:1/0,at:null});return z.place}let fe=null,pe=null,me={vx:0,vz:0};function he(e){let t=r();if(!t||!Number.isFinite(t.x))return null;if(!fe){let e=t.sog??t.u??0;me.vx=Math.sin(t.heading)*e,me.vz=-Math.cos(t.heading)*e}else if(e>0){let n=1-Math.exp(-e/.5);me.vx+=((t.x-fe.x)/e-me.vx)*n,me.vz+=((t.z-fe.z)/e-me.vz)*n}return fe={x:t.x,z:t.z},{x:t.x,z:t.z,vx:me.vx,vz:me.vz}}let ge={full:[],mid:[],far:[]};function _e(e){let t=e.a,n=Math.cos(t.heading),r=Math.sin(t.heading),a=e.st,o=(e,a)=>i(t.x+n*e-r*a,t.z+r*e+n*a),s=o(0,0),c=o(0,-gh),l=o(0,gh),u=o(-_h,0),d=o(_h,0),f=(2*s+c+l+u+d)/6,p=a?.dip??0;return{x:t.x,y:f-g-p*.03,z:t.z,water:f,yaw:-t.heading,pitch:Math.atan2(c-l,2*gh)*.85-p*.01,roll:Math.atan2(d-u,2*_h)*.6+(t.roll??0)+(a?.roll??0)}}function ve(e,t){let n=e.R;return n.phi===0&&n.aboard===1&&!n.busy?(t.cut=null,t):(t.roll+=n.phi,bp(t,De),t.x+=Zm.yc*-De[1],t.y+=Zm.yc*(1-De[5])+(1-n.aboard)*Zm.lift,t.z+=Zm.yc*-De[9],t.cut=n.busy||Math.abs(n.phi)>.3?t.water:null,t)}function ye(e,t,n){let r=e.R,a=r.sw,o=e.a;if(t.fig=null,t.pad=null,!r.busy)return;let s=e.swim,c=R*Math.PI*2;if(s.yaw=0,s.arms=0,s.wave=0,r.mode===`settle`&&(s.yaw=.5*Math.sin(c*2.6)*Math.max(0,1-r.t/Zm.settleT)),a.vis){ke(e,Ee),e.swY=e.swY==null?Ee[1]:e.swY+(Ee[1]-e.swY)*(1-Math.exp(-n/.25));let r=e.figPose;r.yaw=-o.heading+a.yaw,r.pitch=a.tilt,bp(r,e.fig);let i=dh.neck,l=e.fig,u=e.swY+a.h;l[3]=Ee[0]-(l[0]*i[0]+l[1]*i[1]+l[2]*i[2]),l[7]=u-(l[4]*i[0]+l[5]*i[1]+l[6]*i[2]),l[11]=Ee[2]-(l[8]*i[0]+l[9]*i[1]+l[10]*i[2]),a.mix>0&&Dp(l,bp(t,e.hull),a.mix,l),t.fig=l,s.yaw+=a.shake*.55*Math.sin(c*2.4),s.arms=Math.max(0,Math.min(1,a.arms)),s.wave=Math.max(0,Math.min(1,a.wave)),s.wavePh=c*1.6,s.scullPh=c*.7}t.body=s;let l=r.pd;if(l.free>0){let n=Math.cos(o.heading),r=Math.sin(o.heading),s=e.pad;s.k=Math.max(0,Math.min(1,l.free))*(1-Math.max(0,Math.min(1,a.hold))),s.x=o.x+l.x*n-l.z*r,s.z=o.z+l.x*r+l.z*n,s.y=i(s.x,s.z)+.03,s.yaw=-o.heading+l.yaw,t.pad=s}}let be=new Float32Array(12),xe=(e,t)=>[be[0]*t[0]+be[1]*t[1]+be[2]*t[2]+be[3],be[4]*t[0]+be[5]*t[1]+be[6]*t[2]+be[7],be[8]*t[0]+be[9]*t[1]+be[10]*t[2]+be[11]],Se=[],Ce=new Map,we=[],Te=0,Ee=[0,0,0],De=new Float32Array(12);function Oe(e,t){if(!e.baseP){let t=e.m.P;e.baseP=t,e.m.P={...t,want:Math.max(t.want*2.5,28),actM:Math.max(t.actM,30),actT:Math.max(t.actT,45),scan:[1.5,2.5]}}e.wary=Math.max(e.wary,t)}function ke(e,t){let n=e.a,r=e.R.sw,a=Math.cos(n.heading),o=Math.sin(n.heading);return t[0]=n.x+r.off*a-r.fz*o,t[2]=n.z+r.off*o+r.fz*a,t[1]=i(t[0],t[2]),t}function Ae(e,t,n,r){for(let i=0;i<r;i++){let a=(i+.5)/r-.5,o=Math.cos(e.a.heading),s=Math.sin(e.a.heading);Se.push({type:`catch`,key:`${e.slot.id}:cap${i}`,at:[t[0]+s*a*1.6,t[1],t[2]-o*a*1.6],water:t[1],s:n})}}function je(e,t){let n=e.a,r=e.R;if(t===`capsize`){let t=Math.cos(n.heading),a=Math.sin(n.heading),o=-r.side*.45;Ee[0]=n.x+t*o,Ee[2]=n.z+a*o,Ee[1]=i(Ee[0],Ee[2]),Ae(e,Ee,2.2,6),W.push({type:`capsize`,x:n.x,z:n.z});let s=R-e.hitT<dh.lineAfterHitS;H.push({t:+R.toFixed(2),id:e.slot.id,kind:r.kind,byBoat:s,byTessie:e.bitten}),s&&(ie=null,re||(re=!0,ce(uh.capsize,`capsize`)))}else t===`settle`&&r.capsizes&&r.sw.vis===0&&r.kind===`roll`||t===`climb`?(Ee[0]=n.x,Ee[2]=n.z,Ee[1]=i(n.x,n.z),Ae(e,Ee,.9,2),W.push({type:`righted`,x:n.x,z:n.z})):t===`done`&&(Oe(e,dh.waryS),e.bitten&&(e.bitten=!1,e.kindWas&&(r.kind=e.kindWas),e.kindWas=null,e.tz={mode:`away`,t:ph.awayS,x:e.tzAt?.x??n.x,z:e.tzAt?.z??n.z}))}let Me=null,Ne=0;function Pe(e){if(!Me)return null;let t=null;for(let n of Me){let r=Math.hypot(n[0]-e.x,n[1]-e.z);(!t||r<t.d)&&(t={x:n[0],z:n[1],d:r})}return t}function Fe(e,t){let n=e.a,r=ph,i=Pe(n);i&&(e.tzAt={x:i.x,z:i.z}),i&&i.d<=r.backM&&e.tz?.mode!==`away`&&!e.tz?.still?e.tz={mode:`back`,t:r.keepS,x:i.x,z:i.z}:Ne>0&&i&&i.d<=Ne&&e.tz?.mode!==`back`?e.tz?.mode===`away`?(e.tz.t=Math.max(e.tz.t,r.keepS),e.tz.x=i.x,e.tz.z=i.z):e.tz={mode:`away`,t:r.keepS,x:i.x,z:i.z}:i&&i.d<=r.watchM&&(!e.tz||e.tz.mode===`watch`||e.tz.mode===`curious`)?e.tz={mode:`watch`,t:r.keepS,x:i.x,z:i.z}:i&&e.tz&&e.tz.mode!==`curious`&&(e.tz.x=i.x,e.tz.z=i.z);let a=e.tz;if(!a)return null;if(a.t-=t,a.t<=0)return a.mode===`back`&&a.then?(e.tz={mode:`away`,t:a.then,x:a.x,z:a.z},Fe(e,1e-6)):(e.tz=null,n.look=null,n.turning=0,null);let o=Math.atan2(a.x-n.x,-(a.z-n.z)),s=Math.atan2(Math.sin(o-n.heading),Math.cos(o-n.heading)),c=Math.abs(s)/mh;if(a.mode===`curious`){if(a.wait>0)return a.wait-=t,null;let e=Math.atan2(a.x-n.x,-(a.z-n.z)),i=Math.atan2(Math.sin(e-n.heading),Math.cos(e-n.heading));return n.look=Math.max(-r.lookMax,Math.min(r.lookMax,i/mh)),Math.hypot(a.x-n.x,a.z-n.z)>(a.arriveM??kt.kayakArriveM)?d(n,e,.5):n.intent={throttle:n.v>.3?-.6:0,turn:0}}return a.mode===`away`?(n.look=c<100?Math.max(-r.lookMax,Math.min(r.lookMax,s/mh)):null,d(n,o+Math.PI,.5)):(n.look=Math.max(-r.lookMax,Math.min(r.lookMax,s/mh)),a.mode===`watch`&&n.v>.5?(n.turning=0,n.intent={throttle:-.6,turn:0}):(a.still?n.turning=0:!n.turning&&c>r.turnDeg?n.turning=Math.sign(s):n.turning&&(c<r.stopDeg||Math.sign(s)!==n.turning)&&(n.turning=0),n.intent=n.turning?{throttle:0,turn:n.turning}:a.mode===`back`?{throttle:-1,turn:0}:{throttle:n.v>.3?-.6:0,turn:0}))}function q(e,t={}){let n=F.get(e);if(!n||n.R.busy||n.bitten)return!1;let r=n.a,a=n.R,o=Math.cos(r.heading),s=Math.sin(r.heading),c=t.x??r.x,l=t.z??r.z,u=(c-r.x)*o+(l-r.z)*s>=0?1:-1;n.kindWas??=a.kind,a.kind=`swim`,a.tries=1,n.bitten=!0;let d=ph;return a.hold=d.holdS[0]+(d.holdS[1]-d.holdS[0])*Hp(n.slot.seed,31+Te+Ie),a.w=u*d.spinW,n.tz=null,n.tzAt={x:c,z:l},Ee[0]=r.x+o*u*.5,Ee[2]=r.z+s*u*.5,Ee[1]=i(Ee[0],Ee[2]),Ae(n,Ee,1.8,4),Ie++,!0}let Ie=0,Le=new Map;L=o();for(let e of K())oe(e);function Re(t,n=null){if(!(t>0))return ge;t=Math.min(t,.1),R+=t,Se.length=0;for(let e of we.splice(0))for(let t of F.values()){let n=t.a;if(Math.hypot(n.x-e.x,n.z-e.z)>e.r||t.R.busy)continue;let r=Math.atan2(n.x-e.x,-(n.z-e.z)),a=i(n.x,n.z);Ee[0]=n.x-Math.sin(r)*.8,Ee[2]=n.z+Math.cos(r)*.8,Ee[1]=a,Ae(t,Ee,1.6,5),t.tz=Math.abs(Math.atan2(Math.sin(r+Math.PI-n.heading),Math.cos(r+Math.PI-n.heading)))<Math.PI/2?{mode:`back`,t:ph.spookBackS,then:ph.spookAwayS,x:e.x,z:e.z,still:!0}:{mode:`away`,t:ph.spookAwayS,x:e.x,z:e.z},Oe(t,dh.waryS),Te++}if(n&&Object.assign(I,n),R-ee>2){ee=R;let e=o();L=L==null?e:L+(e-L)*.1;let t=new Set(K().map(e=>e.id));for(let e of[..._,...j])if(t.has(e.id)&&!F.has(e.id)){P(e);let t=e.route.path.at(e.s0);G(t.x,t.z)>sh&&oe(e)}for(let[e,n]of F)!t.has(e)&&!Le.has(e)&&n.d>ch&&se(e);let n=N();for(let[e,t]of Le){let r=F.get(e);if(!r){Le.delete(e);continue}let i=r.a.x-I.x,a=r.a.z-I.z,o=Math.abs(Math.atan2(i*I.fwdZ-a*I.fwdX,i*I.fwdX+a*I.fwdZ)),s=F.get(t.group)??r;(s.a.lap>=1||s.a.s>=(s.slot.route.past??1/0)||!n)&&r.d>=w&&o>I.hHalf+.15&&!r.R.busy&&(se(e),Le.delete(e),t.left=R)}}if(b){let e=S?S():r(),n=b.tick(t,{player:e&&Number.isFinite(e.x)?e:null,cam:I,marks:Be(),allow:N()&&!!x()});if(n)for(let e of n)oe(e),Le.set(e.id,{region:e.region,group:e.group,at:R})}{let e=C();Me=e&&e.pts&&e.pts.length?e.pts:null}let a=[...F.values()];for(let e of a)e.d=G(e.a.x,e.a.z),e.want=Wm(e.tier,e.d,O);Gm(a.map(e=>({id:e.slot.id,d:e.d,tier:e.want,it:e})),O).forEach(e=>{e.it.want=e.tier});for(let e of a)e.slot.group===`first`&&e.d<lh&&(e.want=`full`);for(let e of a){let t=e.want===`full`&&!u?`mid`:e.want;t===`full`&&e.tier!==`full`&&(e.ph=e.a.phase,e.st&&(e.st.ph=e.a.phase,e.st.wet[0]=e.st.wet[1]=!1)),e.tier=t}let s={boat:pe=he(t),others:a.map(e=>e.a),terrain:e},l=r(),d=l&&Number.isFinite(l.x)?l:null;ge.full.length=0,ge.mid.length=0,ge.far.length=0,W.length=0;for(let e of a){let{a:n}=e,r=e.R.busy,i=r?n.intent=fh:Fe(e,t)??mm(n,e.m,t,s);if(r&&(e.m.braceT=0,e.m.closeT=0,n.look=null),e.R.hold>0){let r=Pe(n);(!r||r.d>ph.reachM)&&(e.R.hold=Math.max(0,e.R.hold-t))}if(n.roll=d?Hm(d,n,t):0,E&&!c&&e.tier===`full`&&!r){let r=E(n.x,n.z,Math.cos(n.heading),Math.sin(n.heading)),i=.085*Math.tanh(r*6),a=e.crossRoll??0,o=.9*t;e.crossRoll=a+Math.max(-o,Math.min(o,i-a)),n.roll+=e.crossRoll}else e.crossRoll=0;if(Bm(n,t),m(n,t,i),e.tier===`full`&&r)e.st&&(e.st.roll=0,e.st.dip=0,e.st.wet[0]=e.st.wet[1]=!1),e.ev=null,n.lookDeg=0;else if(e.tier===`full`){e.st??=wt({clips:u,sex:e.look.sex,seed:e.slot.seed,phase:e.ph}),n.lookDeg=Et(n,d);let r=Tt(e.st,n,t);n.v+=(r.F-At(n.w))/p.M*t,n.r+=r.M/p.I*t,e.ph=n.phase=e.st.ph,e.ev=r.events}}if(d)for(let e of a){let t=e.a;if(Math.hypot(t.x-d.x,t.z-d.z)>9)continue;let n=Math.cos(t.heading),r=Math.sin(t.heading),[i,a]=T(d,t.x,t.z),[o,s]=D(d,Math.max(-hh,Math.min(hh,i)),a),c=Math.sin(t.heading)*t.v+(t.pvx??0),l=-Math.cos(t.heading)*t.v+(t.pvz??0),u=(o-c)*n+(s-l)*r,f=zm(d,t);if(!f)continue;let m=Math.sign((f.x-t.x)*n+(f.z-t.z)*r)||-Math.sign(u),h=0;R-e.touchT>.5&&u*m<0&&!e.R.busy&&(h=1.15*p.M*1.5*u,ih(e.R,-h*Zm.hitH)),e.touchT=R,f.j>1&&(e.R.busy||Object.assign(e.m,{braceT:1,closed:!0,closeT:3,closeMode:`sprint`,closeAway:Math.atan2(t.x-d.x,-(t.z-d.z))}),e.hitT=R,Oe(e,dh.bumpWaryS),R-ne>6&&(B.push({t:+R.toFixed(2),id:e.slot.id,j:+f.j.toFixed(1),vBeam:+u.toFixed(2),dvBoat:+f.dvBoat.toFixed(4)}),ie??=R),ne=R)}for(let e of a){let n=e.a,r=e.R,a=Math.cos(n.heading),o=Math.sin(n.heading),s=Math.atan2(i(n.x+a*_h,n.z+o*_h)-i(n.x-a*_h,n.z-o*_h),2*_h),c=null;if(pe){let e=pe.x-n.x,t=pe.z-n.z,r=e*a+t*o,i=-(e*o-t*a);c=Math.atan2(-r,-i)}oh(r,t,{slope:s,windMs:L??0,boat:c});for(let t of r.events)je(e,t);e.wary>0&&!r.busy&&(e.wary-=t,e.wary<=0&&e.baseP&&(e.m.P=e.baseP,e.baseP=null)),r.sw.vis&&!e.surfaced&&r.sw.h>-.12&&r.sw.hV>0&&(e.surfaced=!0,Ae(e,ke(e,Ee),.7,1)),r.sw.vis||(e.surfaced=!1)}ie!=null&&R-ie>1.2&&(ie=null,ce(uh.bump,`bump`));for(let e of a)for(let t of e.m.events.splice(0))t.type===`close`&&(te.push({t:+R.toFixed(2),id:e.slot.id,d:+t.d.toFixed(1)}),U||(U=!0,ce(uh.close,`close`)));for(let e of a){let n=e.a;if(e.tier===`full`){let r=ve(e,_e(e)),i=e.st;i&&(i.body.roll=-Ot.headRoll*r.roll);let a={id:e.slot.id,d:e.d,...r,v:n.v,sex:e.look.sex,look:e.look,colour:e.slot.colour,w:n.w,phase:e.ph,body:i?.body??null,near:e.d<60,shell:e.d<90?`near`:`far`};if(ye(e,a,t),ge.full.push(a),i){bp(r,be);let t=Math.abs(n.v)*1.6;for(let t=0;t<2;t++)Ce.set(`${e.slot.id}:${t}`,xe(be,[i.blades[6+3*t],i.blades[7+3*t],i.blades[8+3*t]]));for(let n of e.ev??[])Se.push({type:n.type,key:`${e.slot.id}:${n.side}`,at:xe(be,n.at),water:r.water,s:n.type===`catch`?.4+t*.4:.5+t*.3});e.ev=null}}else{let t=i(n.x,n.z),r=t-g,a=ve(e,{id:e.slot.id,d:e.d,x:n.x,y:r,z:n.z,water:t,yaw:-n.heading,pitch:0,roll:n.roll??0,colour:e.slot.colour,pfd:e.slot.pfd,phase:n.phase,go:1-(n.w.rest??0),heading:n.heading,v:n.v});(e.tier===`mid`?ge.mid:ge.far).push(a)}}if(ge.full.sort((e,t)=>e.d-t.d),z.slots.length&&pe){let e=!1,n=1/0,r=I.hHalf*.85;for(let t of z.slots){let i=F.get(t.id);if(!i)continue;let a=Math.hypot(i.a.x-pe.x,i.a.z-pe.z),o=z.rec.get(t.id);o.startD??=a,a<o.minD&&(o.minD=a,o.at=R-z.at),n=Math.min(n,a);let s=i.a.x-I.x,c=i.a.z-I.z,l=Math.abs(Math.atan2(s*I.fwdZ-c*I.fwdX,s*I.fwdX+c*I.fwdZ));a<ym.seeM&&l<r&&(e=!0)}z.near=n<500||!Number.isFinite(n)&&R-z.at<5,z.line&&!z.line.said&&(z.lineT+=t,z.line.tick(z.lineT,{seen:e}))}return ge}function ze(){let e={full:0,mid:0,far:0};for(let t of F.values())t.tier&&e[t.tier]++;return{out:F.size,want:K().length,windMs:L==null?null:+L.toFixed(2),hour:+a().toFixed(2),tiers:e,lod:O.tier,maxFull:O.maxFull,maxOut:O.maxOut,figures:!!u,contacts:B,closeCalls:te,lines:V,capsizes:H,first:{laid:z.laid,at:z.at==null?null:+z.at.toFixed(2),out:z.slots.length,place:z.place,kayaks:[...z.rec.values()].map(e=>({id:e.id,startD:e.startD==null?null:+e.startD.toFixed(1),minD:Number.isFinite(e.minD)?+e.minD.toFixed(1):null,at:e.at==null?null:+e.at.toFixed(1)})),line:z.line?{said:z.line.said,at:z.line.at==null?null:+z.line.at.toFixed(1),dropped:z.line.dropped}:null},kayaks:[...F.values()].map(e=>({id:e.slot.id,route:e.slot.route.id,persona:e.slot.personality,tier:e.tier,d:Math.round(e.d),x:Math.round(e.a.x),z:Math.round(e.a.z),v:+e.a.v.toFixed(2),heading:+(e.a.heading*180/Math.PI).toFixed(1),resting:e.a.restLeft>0,action:e.m.action,roll:+(e.R.phi*180/Math.PI).toFixed(1),mode:e.R.mode,wary:e.wary>0,sex:e.look.sex,boatD:pe?Math.round(Math.hypot(e.a.x-pe.x,e.a.z-pe.z)):null}))}}return{step:Re,lay:le,again:de,stats:ze,draws:ge,live:F,slots:j,LOD:O,first:z,splash:Se,tips:Ce,sfx:W,bite:q,launched:Le,launcher:b,get bites(){return Ie},react(e){let t=F.get(e);return t?.tz?t.tz.mode:null},setClips(e){u=e},get laid(){return z.laid},spook(e,t,n=20){return we.push({x:e,z:t,r:n}),!0},berth(e=0){return Ne=Number.isFinite(+e)&&+e>0?+e:0,Ne},get berthM(){return Ne},lure(e,t,n=120,r=12,{arriveM:i=kt.kayakArriveM,wait:a=()=>0}={}){let o=[];for(let s of F.values()){let c=s.a;if(s.R.busy||s.bitten||s.wary>0||s.tz&&s.tz.mode!==`curious`||Math.hypot(c.x-e,c.z-t)>n)continue;let l=Math.max(0,+a(s.slot.id)||0);s.tz={mode:`curious`,t:r+l,wait:l,x:e,z:t,arriveM:i},o.push(s.slot.id)}return o},get spooked(){return Te},wary(e){let t=F.get(e);return!!t&&t.wary>0},marks:Be};function Be(){let e=[];for(let t of F.values())e.push({id:t.slot.id,x:t.a.x,z:t.a.z,heading:t.a.heading,launched:!!t.slot.launched,region:t.slot.region??null,group:t.slot.group??null,busy:t.R.busy});return e}}function bh(e){let t=e.look??{};return{hull:vh(Ym[e.colour]??`#D6BA0C`),pfd:vh(t.pfd??Ct[e.pfd]??`#B8420F`),top:vh(t.top??`#1D2433`),shorts:vh(t.shorts??`#18181A`),shoes:vh(t.shoes??`#202124`),skin:vh(t.skin??`#D9A47C`),hair:vh(t.hair??`#3B2A1E`),hat:vh(t.hatColour??`#E9E4D8`),blade:vh(`#1A66B4`)}}var xh=Object.freeze({shell:260,detail:120}),Sh=Object.freeze({sat:1.8,dark:.7}),Ch=284,wh=3,Th=(e,{aboard:t=!1}={})=>`diagnostic(off, derivative_uniformity);
${e}
@group(0) @binding(0) var<uniform> F: Frame;
${ye}
${xe}
${Ce}
${Be}
${qe}
@group(2) @binding(2) var tShadowK: texture_depth_2d;
@group(2) @binding(3) var sShadowK: sampler_comparison;
@group(2) @binding(4) var<uniform> SH: Shadow;
${Ve(`tShadowK`,`sShadowK`)}
// lit as the boat beside them, term for term (render/boat.js sunPerp, BOAT_LIGHT_WGSL): × the storm cell's shade at the eye as the
// boat's, × sunVis: the share of the sun this fragment sees (1 unless its shader sets it: the hang glider's wing and pilot in the
// terrain's shadow, the pilot in the wing's shade)
var<private> sunVis: f32 = 1.0;
// and for a shader that sets them (the hang glider's pilot: render/pilotLight.js): sunTint, the sun's colour through a sail; skyMul
// and skyAdd, the sky light a face sees scaled (the wing's cover, the body's occlusion) and added to (the sail's glow, the ground);
// skyDesat, the share of the land's sky desaturation (LAND_SKY.desat) the face takes (the pilot's shade keeps more of the sky's blue)
var<private> sunTint: vec3f = vec3f(1.0);
var<private> skyMul: f32 = 1.0;
var<private> skyAdd: vec3f = vec3f(0.0);
var<private> skyDesat: f32 = 1.0;
fn sunPerp() -> vec3f { let rC = Rg + F.sky.z; let s = normalize(F.sun.xyz); return F.sky.x * transAt(rC, s.y) * step(0.0, raySphere(vec3f(0.0, rC, 0.0), s, Rg) * -1.0) * F.storm.y * sunVis * sunTint; }
${Mt}
${t?`struct BoatLights { vp: mat4x4f, dir: vec4f, nav: array<vec4f, 4> }
@group(2) @binding(5) var<uniform> BL: BoatLights;
${qf(`BL`)}
fn aboardLightAt(p: vec3f, n: vec3f) -> vec3f { return navLightAt(p, n); }`:`fn aboardLightAt(p: vec3f, n: vec3f) -> vec3f { return vec3f(0.0); }`}
${Wf({own:t?`BL.nav[3].w`:!1})}
const KAYAK_SKY_DESAT = ${me.desat.toFixed(2)};
fn shade(world: vec3f, nIn: vec3f, alb: vec3f, rough: f32, metal: f32, sheen: f32) -> vec3f { return shadeM(world, nIn, alb, rough, metal, sheen, 0.0, 0.0); }
// fabric (0-1): cloth is matte: its sun highlight and sky mirror mostly go, a soft desaturated sheen at the grazing edge carries
// it (cotton and polyester knits, the buoyancy aid's nylon a little less). skin (0-1): soft wrap light past the terminator with a
// warm tint there (light scattered under the skin; a cheap stand-in for subsurface scattering), a weaker, broader highlight
fn shadeM(world: vec3f, nIn: vec3f, alb: vec3f, rough: f32, metal: f32, sheen: f32, fabric: f32, skin: f32) -> vec3f {
  let V = normalize(F.cam.xyz - world);
  var n = normalize(nIn);
  let s = normalize(F.sun.xyz);
  let nl = max(dot(n, s), 0.0);
  // no terrain shadow: the boat and the water beside them take none (a ridge's evening shadow over the bay left the pair
  // in shade beside a sunlit boat on sunlit water: 33 against the boat's 109 at 19:30); the shadow read stays bound (shadowAt)
  let eSun = sunPerp();
  // the sky light by day drawn toward its own grey as the land's (render/sky.js landSky, LAND_SKY.desat: the world's rule for the
  // blue sky light on coloured things); the warm hulls, PFDs and skin lost their colour and a third of their light under the
  // blue side light (v1's shade-side white balance did the same job by cutting the colour's green and blue: it is gone)
  // the low sun's rim and fill (render/duskRim.js) come in under a wing from the open horizon: neither its cover of the sky (skyMul)
  // nor the day's grey takes them, so a pilot into the sun keeps a warm rim and a lit suit, not a dark figure
  let rim = duskRim(n); let eSky0 = ambientAt(n) - rim;
  let eSky = mix(eSky0, vec3f(dot(eSky0, vec3f(0.2126, 0.7152, 0.0722))), KAYAK_SKY_DESAT * skyDesat * boatDay()) * skyMul + skyAdd + rim;
  let f0 = mix(vec3f(0.04), alb, metal) * (1.0 - 0.3 * skin);
  let wr = 0.45 * skin;
  let nlW = max((dot(n, s) + wr) / (1.0 + wr), 0.0);
  let sunD = nl + max(nlW - nl, 0.0) * vec3f(1.0, 0.52, 0.38);   // the wrap's extra light, warm (the terminator's red)
  // The cloth gives less white fill than the vinyl hull. A cool bounce
  // from the lake reaches the lower side of a jacket, strongest at noon.
  let upBounce = boatDay()*(.5-.5*n.y)*vec3f(.72,.86,.94);
  let textile = mix(vec3f(1.),vec3f(.71)+.22*upBounce,fabric);
  let diff = alb * (1.0 - metal) / PI * (eSun * sunD + eSky * textile + aboardLightAt(world, n));   // + the boat's lenses on a figure aboard (as her hull: render/boat.js)
  var R = reflect(-V, n); R = normalize(vec3f(R.x, max(R.y, 0.02), R.z));
  let fres = f0 + (1.0 - f0) * pow(1.0 - max(dot(n, V), 0.0), 5.0);
  let env = skyMirror(R) * fres * (1.0 - 0.8 * specRough(rough, n)) * (1.0 - 0.92 * fabric) * (1.0 - 0.5 * skin);
  let spec = ggxSpec(n, V, s, rough, f0) * eSun * (1.0 - 0.85 * fabric) * (1.0 - 0.4 * skin);
  // fabric's soft sheen at grazing view (v1's sheen on the knits and the PFD), lit by the sun and the sky; on cloth its colour
  // drawn toward a pale grey (the fibres' own scatter, not the dye's)
  let sc = mix(alb, vec3f(dot(alb, vec3f(0.2126, 0.7152, 0.0722)) * 1.3 + 0.025), 0.5 * fabric);
  let sh = sheen * pow(1.0 - max(dot(n, V), 0.0), mix(4.0, 3.0, fabric)) * sc * (eSun * nlW + eSky) / PI * 0.6;
  return diff + env + spec + sh;
}
// the cloth's bump (m): a height field h over the surface turned into a shading normal by its screen derivatives (the surface
// gradient method, Mikkelsen 2010, "Bump Mapping Unparametrized Surfaces on the GPU"): no tangents needed. pos must be small
// numbers (the eye's offset, not the lake's coordinates: there a float's step is millimetres, the derivatives go to zero and the
// normal to NaN, black and white specks); where they still vanish the surface keeps its own normal
fn bumpN(n: vec3f, pos: vec3f, h: f32) -> vec3f {
  let dpx = dpdx(pos); let dpy = dpdy(pos); let dhx = dpdx(h); let dhy = dpdy(h);
  let r1 = cross(dpy, n); let r2 = cross(n, dpx); let det = dot(dpx, r1);
  if (!(abs(det) > 1e-14)) { return n; }
  let grad = sign(det) * (dhx * r1 + dhy * r2);
  return normalize(abs(det) * n - grad);
}
// the mirrors in the water (2026-11-19; render/boat.js's helpers, the same terms)
fn uwWindK() -> f32 { return smoothstep(${Vi.wind[0].toFixed(3)}, ${Vi.wind[1].toFixed(3)}, F.wind.x); }
const UW_SWAY0 = ${Vi.sway[0].toFixed(3)}; const UW_SWAY1 = ${Vi.sway[1].toFixed(3)};
fn mirSway(wp: vec3f) -> vec3f {
  var w = wp; let dd = min(-w.y, 12.0); let tt = F.cam.w; let sw = mix(UW_SWAY0, UW_SWAY1, uwWindK()) * 1.6;
  w.x += sw * dd * sin(w.z * 0.9 + tt * 1.7); w.z += sw * dd * sin(w.x * 0.8 - tt * 1.3); return w;
}
fn mirHash(p: vec2f) -> f32 { var q = fract(vec3f(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
fn mirNoise(p: vec2f) -> f32 { let i = floor(p); let f = fract(p); let u = f * f * (3.0 - 2.0 * f);
  return mix(mix(mirHash(i), mirHash(i + vec2f(1.0, 0.0)), u.x), mix(mirHash(i + vec2f(0.0, 1.0)), mirHash(i + vec2f(1.0, 1.0)), u.x), u.y); }
fn mirAlpha(world: vec3f, srcY: f32, fadeM: f32) -> f32 {
  let dir = world - F.cam.xyz; let cosV = abs(normalize(dir).y);
  let fres = 0.02 + 0.98 * pow(1.0 - cosV, 5.0); let tt = F.cam.w;
  let rip = 0.55 + 0.45 * mirNoise(vec2f(world.x * 0.9 + world.y * 2.0, world.z * 0.9 + tt * 0.8)) * mirNoise(vec2f(world.x * 3.1 + tt * 1.3, world.z * 3.1));
  return fres * 0.6 * exp(-srcY / fadeM) * rip * (1.0 - 0.55 * uwWindK()) * (1.0 - 0.85 * F.storm.x);
}
fn mirDepth(world: vec3f) -> f32 { let eye = F.cam.xyz; let k = (eye.y - 0.12) / max(eye.y - world.y, 1e-3); let cp = F.viewProj * vec4f(eye + (world - eye) * k, 1.0); return cp.z / cp.w; }
struct MirOut { @location(0) c: vec4f, @builtin(frag_depth) depth: f32 }
fn finish(col: vec3f, px: vec2f, world: vec3f) -> vec4f {
  var Tair = vec3f(1.0);
  let inS = aerialParts(px, world, &Tair);
  var out = col * Tair + inS;
  let toP = world - F.cam.xyz; let dist = length(toP);
  if (dist * 0.001 > cloudDistKm(toP / max(dist, 1e-3))) { let k = stormKeyOver(cloudAt(toP / max(dist, 1e-3)), toP / max(dist, 1e-3)); out = out * k.a + k.rgb; }
  return vec4f(out, 1.0);
}`,Eh=Object.freeze({kayak:1,sailing:2,launch:3}),Dh=Object.freeze({sleeve:Object.freeze([7,8,9,31,32,33]),trouser:Object.freeze([55,56,60,61])}),Oh=Object.freeze({sleeve:Object.freeze([.006,.014]),blouse:.02,shorts:Object.freeze([.012,.03]),trousers:Object.freeze([.011,.026])}),kh=Object.freeze({seat:.032,spine:.012,front:.014}),Ah=`
const KIT_SLEEVE = vec2f(${Oh.sleeve.join(`, `)}); const KIT_BLOUSE = ${Oh.blouse};
const KIT_SHORTS = vec2f(${Oh.shorts.join(`, `)}); const KIT_TROUSERS = vec2f(${Oh.trousers.join(`, `)});
fn kitCut(ii: u32) -> vec4f { let o = ii * 13u; return vec4f(INS[o + 5u].w, INS[o + 6u].w, INS[o + 7u].w, INS[o + 8u].w); }
// x the sleeve, y the shirt's body below the vest, z the leg (shorts or trousers), each 0-1
fn kitMask(bp: vec3f, shoe: f32, g: vec2f, cut: vec4f) -> vec3f {
  let y = bp.y; let ax = abs(bp.x);
  let sleeve = g.x * (1.0 - smoothstep(cut.y - 0.003, cut.y + 0.003, ax));
  let shirt = step(cut.x, y) * (1.0 - smoothstep(1.2, 1.25, y));
  let leg = (1.0 - step(cut.x, y)) * smoothstep(cut.z - 0.003, cut.z + 0.003, y) * (1.0 - shoe);
  return vec3f(sleeve, shirt, leg);
}
fn kitPuff(bp: vec3f, shoe: f32, g: vec2f, cut: vec4f) -> f32 {
  let m = kitMask(bp, shoe, g, cut); let y = bp.y; let ax = abs(bp.x);
  var off = m.x * mix(KIT_SLEEVE.x, KIT_SLEEVE.y, smoothstep(cut.y - 0.25, cut.y, ax));
  off = max(off, step(cut.x, y) * (1.0 - smoothstep(cut.x + 0.04, cut.x + 0.09, y)) * KIT_BLOUSE * smoothstep(cut.x - 0.004, cut.x + 0.01, y) * step(ax, 0.3));
  let legOff = select(mix(KIT_SHORTS.x, KIT_SHORTS.y, smoothstep(cut.z + 0.25, cut.z, y)), mix(KIT_TROUSERS.x, KIT_TROUSERS.y, smoothstep(cut.w + 0.15, cut.w - 0.1, y)), cut.z < cut.w - 0.1);
  return max(off, m.z * legOff);
}
// x: the push along z (m), y: how far the normal turns to face straight back (-) or forward (+), so the filled hollow shades flat
fn kitBridge(bp: vec3f) -> vec2f {
  let mid = 1.0 - smoothstep(0.0, 0.07, abs(bp.x)); let y = bp.y; let backZ = 1.0 - smoothstep(-0.08, -0.03, bp.z);
  let seat = mid * backZ * smoothstep(0.82, 0.86, y) * (1.0 - smoothstep(0.98, 1.02, y));
  let spine = mid * backZ * smoothstep(0.98, 1.02, y) * (1.0 - smoothstep(1.09, 1.12, y));
  let front = mid * smoothstep(0.84, 0.88, y) * (1.0 - smoothstep(0.96, 1.0, y)) * smoothstep(0.02, 0.06, bp.z);
  return vec2f(${kh.front} * front - ${kh.seat} * seat - ${kh.spine} * spine, front - max(seat, spine));
}
fn kitOf(j: vec4u, w: vec4f) -> vec2f {
  var g = vec2f(0.0);
  for (var k = 0u; k < 4u; k++) {
    let s = j[k];
    if (${Dh.sleeve.map(e=>`s == ${e}u`).join(` || `)}) { g.x += w[k]; }
    else if (${Dh.trouser.map(e=>`s == ${e}u`).join(` || `)}) { g.y += w[k]; }
  }
  return min(g, vec2f(1.0));
}`,jh=(e,t=!1)=>`${Th(e,{aboard:!0})}
@group(2) @binding(0) var<storage, read> PAL: array<vec4f>;
@group(2) @binding(1) var<storage, read> INS: array<vec4f>;
struct KV { @builtin(position) pos: vec4f, @location(0) world: vec3f, @location(1) n: vec3f, @location(2) @interpolate(flat) cls: u32, @location(3) c: vec3f, @location(4) yl: f32, @location(5) @interpolate(flat) inst: u32, @location(6) lp: vec3f, @location(7) g: vec2f, @location(8) bp: vec3f, @location(9) rp: vec3f }
${Ah}
@vertex fn vs(@location(0) p: vec4f, @location(1) n: vec4f, @location(2) j: vec4u, @location(3) w: vec4f, @location(4) c: vec4u, @builtin(instance_index) ii: u32) -> KV { return skinVs(p, n, j, w, c, ii, false); }
@vertex fn vsMirror(@location(0) p: vec4f, @location(1) n: vec4f, @location(2) j: vec4u, @location(3) w: vec4f, @location(4) c: vec4u, @builtin(instance_index) ii: u32) -> KV { return skinVs(p, n, j, w, c, ii, true); }
fn skinVs(p: vec4f, n: vec4f, j: vec4u, w: vec4f, c: vec4u, ii: u32, flip: bool) -> KV {
  let base = bitcast<u32>(INS[ii * 13u + 3u].x);
  var b0 = p.xyz * ${2.5.toFixed(1)};
${t?`  // Rotate the peak up off the eyes, shorten it and curve the sides.
  if (c.x == ${mp.paddler_hat}u && INS[ii * 13u + 4u].w >= 0.) {
    let bill = smoothstep(.036,.140,b0.z);
    b0.y += .001 + bill*(.029-.004*pow(abs(b0.x)*10.,2.));
    let crewEye = INS[ii * 13u + 12u].w;
    if (crewEye>1.5) { b0.y -= .006*smoothstep(.121,.127,b0.y-crewEye); }
    b0.z -= .017*bill;
    b0.x *= 1.-.105*bill;
  }
`:``}  // the sailing kit's loose cut: the body's skin pushed out along its normal where a garment hangs off it (the bind frame,
  // so the volume rides the limb through the pose); nothing else moves
  let kitOn = INS[ii * 13u + 4u].w > 1.5;
  var gk = vec2f(0.0); var puff = 0.0; var bridge = vec2f(0.0);
  if (kitOn && c.x == ${mp.paddler_body}u) { gk = kitOf(j, w); puff = kitPuff(b0, f32(c.w) / 255.0, gk, kitCut(ii)); bridge = kitBridge(b0); }
  let p0 = vec4f(b0 + normalize(n.xyz + vec3f(1e-6)) * puff + vec3f(0.0, 0.0, bridge.x), 1.0);
  let n0 = vec4f(normalize(n.xyz + vec3f(0.0, 0.0, 2.0 * bridge.y) + vec3f(1e-6)), 0.0);
  var kp = vec3f(0.0); var kn = vec3f(0.0);
  for (var k = 0u; k < 4u; k++) {
    if (w[k] > 0.0) { let o = (base + j[k]) * 3u; let a = PAL[o]; let b = PAL[o + 1u]; let cc = PAL[o + 2u]; kp += w[k] * vec3f(dot(a, p0), dot(b, p0), dot(cc, p0)); kn += w[k] * vec3f(dot(a.xyz, n0.xyz), dot(b.xyz, n0.xyz), dot(cc.xyz, n0.xyz)); }
  }
  let r0 = INS[ii * 13u]; let r1 = INS[ii * 13u + 1u]; let r2 = INS[ii * 13u + 2u];
  let kp4 = vec4f(kp, 1.0); let kn4 = vec4f(kn, 0.0);
  var wp = vec3f(dot(r0, kp4), dot(r1, kp4), dot(r2, kp4)); var wn = vec3f(dot(r0, kn4), dot(r1, kn4), dot(r2, kn4));
  if (flip) { wp = mirSway(vec3f(wp.x, -wp.y, wp.z)); wn.y = -wn.y; }
  var o: KV; o.pos = F.viewProj * vec4f(wp, 1.0); o.world = wp; o.n = wn;
  // rp: the point from the eye, the rows' turn and their offset from the eye summed apart, so the cloth's bump reads small numbers
  o.rp = select(vec3f(dot(r0.xyz, kp), dot(r1.xyz, kp), dot(r2.xyz, kp)) + (vec3f(r0.w, r1.w, r2.w) - F.cam.xyz), wp - F.cam.xyz, flip);
  if (INS[ii * 13u + 4u].w > 2.5 && !flip) {
    let rel = F.viewProj * vec4f(o.rp,0.0);
    o.pos = vec4f(rel.xy,o.pos.z,rel.w);
  }
  // the waterline: the kayak's own (its frame's draft), or the world's water level (a capsize: the hull rolled far, the
  // paddler in the water; INS[3].z set, .w the level)
  let i3 = INS[ii * 13u + 3u];
  o.cls = c.x; o.c = vec3f(c.yzw) / 255.0; o.yl = select(kp.y - i3.y, wp.y - i3.w, i3.z > 0.5); o.inst = ii; o.lp = kp;
  // the sailing kit's garment weights and the bind-frame point (the folds are drawn there, so they ride the limb, not the pose)
  o.g = select(vec2f(0.0), kitOf(j, w), kitOn); o.bp = b0; return o;
}
fn hash3(p: vec3f) -> f32 { var q = fract(p * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
fn vnoise3(p: vec3f) -> f32 {
  let i = floor(p); let f = fract(p); let u = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash3(i), hash3(i + vec3f(1, 0, 0)), u.x), mix(hash3(i + vec3f(0, 1, 0)), hash3(i + vec3f(1, 1, 0)), u.x), u.y),
             mix(mix(hash3(i + vec3f(0, 0, 1)), hash3(i + vec3f(1, 0, 1)), u.x), mix(hash3(i + vec3f(0, 1, 1)), hash3(i + vec3f(1, 1, 1)), u.x), u.y), u.z);
}
// v1's sun-side compensation (src/props/kayak/materials.js, look.js compensated): the saturated colours keep their hue in
// sun and shade. In v2's ACES the sun side needs less than under v1's AgX (COMP below, not v1's 3.6 / 0.10). The shade side's
// partial white balance (v1's: the albedo × 1.22, 0.68, 0.45 off the sun) is now the sky light's own, drawn toward grey (shade)
fn compensate(base: vec3f, n: vec3f, strength: f32) -> vec3f {
  let s = normalize(F.sun.xyz); let sunK = smoothstep(0.0, 0.174, s.y);
  let lit = max(dot(n, s), 0.0) * sunK + (n.y * 0.5 + 0.5) * 0.35 * sunK;
  let tl = smoothstep(0.05, 0.80, lit) * strength;
  let lum0 = vec3f(dot(base, vec3f(0.2126, 0.7152, 0.0722)));
  let cmax = max(base.x, max(base.y, base.z)); let cmin = min(base.x, min(base.y, base.z));
  let chroma = clamp((cmax - cmin) / max(cmax, 1e-3), 0.0, 1.0);
  let rich = max(lum0 + (base - lum0) * mix(1.0, ${Sh.sat}, chroma), vec3f(-0.04)) * mix(1.0, ${Sh.dark}, chroma);
  return max(mix(base, rich, tl), vec3f(0.0));
}
@fragment fn fs(v: KV, @builtin(front_facing) ff: bool) -> @location(0) vec4f { return finish(skinLit(v, ff), v.pos.xy, v.world); }
// the kayak and its paddler in the water's mirror: above its waterline only, the faces the mirrored view sees, shaded where it is
@fragment fn fsMirror(v: KV, @builtin(front_facing) ff: bool) -> MirOut {
  if (v.yl < 0.02 || dot(v.n, F.cam.xyz - v.world) < 0.0) { discard; }
  var src = v; src.world = vec3f(v.world.x, -v.world.y, v.world.z); src.n = vec3f(v.n.x, -v.n.y, v.n.z);
  let col = finish(skinLit(src, !ff), v.pos.xy, v.world).rgb;
  let a = mirAlpha(v.world, -v.world.y, 2.5);
  var o: MirOut; o.c = vec4f(col * a, a); o.depth = mirDepth(v.world); return o;
}
fn skinLit(v: KV, ff: bool) -> vec3f {
  // below the kayak's own waterline nothing is drawn (v1's opaque water); the last 2 cm blend into the water column
  if (v.yl < -0.02) { discard; }
  let I = v.inst * 13u;
  let col = v.c;
  let nF = normalize(select(-v.n, v.n, ff));
  sunVis = 1.0;   // every paddler sees the whole sun (the hang glider's pilot's twin swaps this line: render/gliderPilot.js)
  if (INS[I + 3u].z < -0.5) {
    let sun = normalize(F.sun.xyz);
    let ray = INS[I].xyz*sun.x + INS[I+1u].xyz*sun.y + INS[I+2u].xyz*sun.z;
    let hit = v.lp + ray * ((INS[I+3u].w - v.lp.y) / max(0.01, ray.y));
    let roof = INS[I+12u].xyz;
    let gap = max(abs(hit.x)-roof.x, max(roof.y-hit.z, hit.z-roof.z));
    sunVis *= smoothstep(-0.04, 0.04, gap);
  }
  var nS = nF;   // the shading normal (the sailing kit creases it)
  var alb = vec3f(0.5); var rough = 0.6; var metal = 0.0; var sheen = 0.0; var fabric = 0.0; var skinK = 0.0;
  switch (v.cls) {
    case ${mp.hull}u: {
      // the polyethylene shell (v1's materials.js): the kayak's colour; the non-slip pad's grooves darker; grime in the
      // cavities; a faint sun-faded mottle
      alb = compensate(INS[I + 4u].rgb * (0.94 + 0.08 * vnoise3(v.lp * 7.0)), nF, 1.0) * (1.0 - 0.25 * col.y) * (1.0 - 0.35 * col.z);
      // rotomoulded polyethylene as it really is after a few seasons of rental (the objects bar): semi-matte, its colour a
      // little sun-chalked, fine scuffs and scratches along the sides (paler, duller), a film of lake scum and grime along the
      // waterline, and the hull wet and darker in the last few centimetres over the water, glossy there, with a dark contact line
      let lum = dot(alb, vec3f(0.2126, 0.7152, 0.0722));
      alb = mix(alb, vec3f(lum) * 1.05, 0.18);
      let scuff = smoothstep(0.62, 0.9, vnoise3(v.lp * vec3f(40.0, 6.0, 3.0))) * (1.0 - smoothstep(0.08, 0.3, v.yl));
      alb = mix(alb, mix(alb, vec3f(lum * 1.25 + 0.04), 0.5), scuff * 0.5);
      let wet = 1.0 - smoothstep(0.05, 0.13 + 0.04 * vnoise3(v.lp * 9.0), v.yl);
      let scum = smoothstep(0.08, 0.11, v.yl) * (1.0 - smoothstep(0.13, 0.18, v.yl));
      alb = mix(alb, alb * vec3f(0.7, 0.66, 0.5), scum * 0.6);
      alb = mix(alb, alb * 0.5, wet);
      alb *= mix(1.0, 0.35, 1.0 - smoothstep(-0.02, 0.01, v.yl));   // the contact line at the water
      rough = mix(mix(0.58, 0.75, col.y), 0.72, scuff);
      rough = mix(rough, 0.42, wet);
      // Co-moulded lower shell and a raised parting line following the
      // rocker. Keep the scuppers and inside of the cockpit unpainted.
      let side = smoothstep(0.085, 0.21, abs(v.lp.x) + abs(v.lp.z) * 0.058);
      let rail = v.lp.y - (0.237 + 0.044 * v.lp.z * v.lp.z - 0.024 * v.lp.z);
      let aa = max(fwidth(rail), 0.001);
      let lower = 1.0 - smoothstep(-aa, aa, rail);
      let seam = 1.0 - smoothstep(0.004, 0.008 + aa, abs(rail));
      alb = mix(alb, alb * vec3f(0.56, 0.46, 0.4), side * lower);
      alb = mix(alb, vec3f(0.032, 0.041, 0.052), side * seam * (1.0 - smoothstep(0.008, 0.04, aa)));
    }
    case ${mp.kayak_nylon}u, ${mp.kayak_paddle_rings}u: { alb = vec3f(0.032, 0.032, 0.034); rough = 0.6; }
    case ${mp.kayak_cord}u: { alb = vec3f(0.024, 0.024, 0.026); rough = 0.85; }
    case ${mp.kayak_holes}u: { alb = vec3f(0.0103, 0.0122, 0.0129); rough = 0.8; }
    case ${mp.kayak_seatback}u: { alb = vec3f(0.012, 0.013, 0.016); rough = 0.95; }
    case ${mp.kayak_seat_frame}u: { alb = vec3f(0.075, 0.078, 0.082); rough = 0.42; metal = 0.5; }
    case ${mp.kayak_paddle_shaft}u: { alb = vec3f(0.018, 0.018, 0.020); rough = 0.4; metal = 0.25; }
    case ${mp.kayak_paddle_blades}u: {
      let span = abs(v.bp.x);
      let tip = smoothstep(1.086, 1.115, span);
      let flash = 1.0 - smoothstep(0.009, 0.018, abs(span - 1.048));
      let wet = 1.0 - smoothstep(0.0, 0.19, v.yl);
      alb = mix(INS[I + 12u].rgb, vec3f(0.82, 0.78, 0.62), flash * 0.9);
      alb = mix(alb, vec3f(0.029, 0.038, 0.055), tip) * (1.0 - wet * 0.23);
      rough = mix(0.44, 0.20, wet);
    }
    case ${mp.paddler_body}u: {
      // v1's body: the skin tone (× 0.82, its diffuse under the swatch), the top, the shorts and the shoes painted by the
      // garment weights. Cloth is matte (rough 0.9, fabric 1: no sun highlight, a soft pale sheen at the grazing edge), the
      // dark cloths lifted off black (albedo ≥ 0.045, as real dyed cotton); the skin soft (wrap light, a broad weak highlight)
      var b = INS[I + 9u].rgb * 0.82;
      let kit = INS[I + 4u].w > 1.5;   // the sailing kit (KIT.sailing): a sun shirt, shorts or loose trousers, cut at the kit's edges
      var gx = col.x; var gy = col.y;
      var cutLine = 1.0;   // 0 at a garment's edge (the hem, the cuff), for the worn edge and the hem's shadow on the skin
      var bareLip = 0.0;   // the skin just under a hem or a cuff: the garment's lip shades it
      var tights = 0.0;
      if (kit) {
        let cut = vec4f(INS[I + 5u].w, INS[I + 6u].w, INS[I + 7u].w, INS[I + 8u].w);
        let m = kitMask(v.bp, col.z, v.g, cut);
        gx = max(col.x * step(cut.x, v.bp.y), max(m.x, m.y)); gy = m.z * (1.0 - gx);   // the waistband where the cut puts it, over the tee's own
        let dHem = select(1.0, abs(v.bp.y - cut.z), v.g.y > 0.5);
        let dCuff = select(1.0, abs(abs(v.bp.x) - cut.y), v.g.x > 0.5);
        let dShirt = abs(v.bp.y - cut.x);
        cutLine = smoothstep(0.0, 0.014, min(min(dHem, dCuff), dShirt));
        bareLip = (1.0 - max(gx, gy)) * (1.0 - smoothstep(0.0, 0.018, min(dHem, dCuff))) * (1.0 - col.z);
        // a base layer under the shorts (INS[10].w its hem near the ankle, INS[12] its colour; 1 or 0: none): a matte knit to the ankle
        let under = INS[I + 10u].w;
        tights = select(0.0, (1.0 - step(cut.z, v.bp.y)) * smoothstep(under - 0.003, under + 0.003, v.bp.y) * (1.0 - col.z) * (1.0 - gx), under > 0.01 && under < cut.z - 0.1);
        b = mix(b, INS[I + 12u].rgb, tights);
        b = mix(b, INS[I + 7u].rgb, gy); b = mix(b, INS[I + 6u].rgb, gx);
      } else { b = mix(b, INS[I + 6u].rgb, gx); b = mix(b, INS[I + 7u].rgb, gy); }
      b = mix(b, INS[I + 8u].rgb, col.z);
      let cloth = max(max(gx, gy), tights);
      let clothK = max(cloth, col.z * 0.6);
      // the weave: a fine mottle in the bind frame, gone once a pixel spans it
      let fp = length(fwidth(v.bp));
      let weave = (vnoise3(v.bp * 190.0) - 0.5) * (1.0 - smoothstep(0.0015, 0.005, fp));
      b = mix(b, max(b, vec3f(0.045)) * (1.0 + 0.09 * weave), cloth);
      alb = b; rough = mix(mix(0.55, 0.9, clothK), 0.85, tights); fabric = clothK; skinK = 1.0 - max(cloth, col.z); sheen = 0.55 * cloth;
      if (kit) {
        // the folds (m): a loose garment's long drape down the leg and the body, soft creases across the knee and the elbow,
        // a gather at the shirt's hem; a wrinkle of a few millimetres, gone at a distance (the derivatives alias past it)
        let cut = vec4f(INS[I + 5u].w, INS[I + 6u].w, INS[I + 7u].w, INS[I + 8u].w);
        let elbow = INS[I + 9u].w;
        let y = v.bp.y; let ax = abs(v.bp.x);
        let drape = vnoise3(v.bp * vec3f(34.0, 3.2, 34.0)) - 0.5;
        let wob = vnoise3(v.bp * 11.0 + 2.3);
        let knee = exp(-pow((y - cut.w) / 0.07, 2.0)) * gy;
        let elb = exp(-pow((ax - elbow) / 0.06, 2.0)) * v.g.x;
        let gather = exp(-pow((y - cut.x - 0.04) / 0.05, 2.0)) * gx * step(ax, 0.3);
        let crease = sin(y * 150.0 + wob * 7.0) * knee + sin(ax * 165.0 + wob * 7.0) * elb;
        let gath = sin(atan2(v.bp.z, v.bp.x) * 22.0 + wob * 5.0) * gather;
        let near = 1.0 - smoothstep(0.004, 0.012, fp);
        let h = (0.006 * drape * gy + 0.0025 * drape * gx + 0.0022 * crease + 0.002 * gath) * near;
        nS = bumpN(nF, v.rp, h);
        // the folds' valleys a shade darker, the ridges and the worn edges (a hem, a cuff) a little paler
        let ridge = clamp(h / 0.004, -1.0, 1.0);
        alb *= 1.0 + cloth * (0.07 * ridge + 0.1 * (1.0 - cutLine));
        alb *= 1.0 - 0.35 * bareLip;
      }
    }
    case ${mp.paddler_pfd}u: {
      // the PFD (v1's look.js): quilted channels, the dark front zip, the hem binding, black side straps
      let around = col.x; let up = col.y;
      let zip = (1.0 - smoothstep(0.004, 0.012, min(around, 1.0 - around)));
      let channels = (1.0 - smoothstep(0.02, 0.18, abs(sin(up * 3.14159265 * 6.0))));
      let hem = (1.0 - smoothstep(0.03, 0.06, up));
      var pc = compensate(INS[I + 5u].rgb * (1.0 - channels * 0.22), nF, 1.0);
      pc = mix(pc, vec3f(0.03, 0.03, 0.035), max(zip, hem * 0.9));
      pc = mix(pc, vec3f(0.025, 0.025, 0.03), smoothstep(0.75, 0.8, col.z));
      let belt = 1.0 - smoothstep(0.035, 0.052, abs(up - 0.31));
      // High continuous reflective tape across the yoke, clear of the zipper.
      let front = min(around, 1.0 - around);
      let yoke = smoothstep(0.014, 0.022, front) * (1.0 - smoothstep(0.181, 0.194, front));
      let tape = yoke * smoothstep(0.805, 0.825, up) * (1.0 - smoothstep(0.899, 0.919, up));
      pc = mix(pc, vec3f(0.019, 0.024, 0.029), belt);
      // The racers wear tone-on-tone binding on the front.
      let taped = select(vec3f(.68,.73,.62),pc*.78,INS[I+12u].w>1.5);
      pc = mix(pc, taped, tape);
      alb = max(pc, vec3f(0.03)); rough = 0.72 + channels * 0.1; sheen = 0.5; fabric = 0.6;   // a nylon shell: a touch more sheen than cotton, no hot spot
    }
    case ${mp.paddler_hair}u: { alb = INS[I + 10u].rgb; rough = 0.75; fabric = 0.6; sheen = 0.3; }
    case ${mp.paddler_brows}u: { alb = INS[I + 10u].rgb * 0.75; rough = 0.8; }
    case ${mp.paddler_eyes}u: { alb = vec3f(0.48, 0.45, 0.40) * 0.62; rough = 0.5; }
    case ${mp.paddler_hat}u: {   // a cotton twill cap; none where the colour's alpha is 0 (a hang glider's pilot: a helmet in its place)
      if (INS[I + 11u].w < 0.5) { discard; }
      alb = max(compensate(INS[I + 11u].rgb, nF, 0.7), vec3f(0.04)); rough = 0.9; sheen = 0.45; fabric = 1.0;
    }
    case ${mp.paddler_shoe_l}u: { alb = mix(INS[I + 8u].rgb * 0.6, vec3f(0.22, 0.22, 0.21), col.x); rough = 0.8; fabric = 0.5; }
    case ${mp.mid_torso}u: { alb = compensate(INS[I + 5u].rgb, nF, 1.0); rough = 0.8; }
    case ${mp.mid_head}u: { alb = vec3f(0.0232, 0.0194, 0.0159); rough = 0.85; }
    case ${mp.mid_paddle}u: { alb = vec3f(0.0168, 0.0319, 0.0685); rough = 0.5; }
    default: {}
  }
${dp(mp)}
${t?pp(mp):``}  var lit = shadeM(v.world, nS, alb, rough, metal, sheen, fabric, skinK);
  // Local light on tour passengers from the roof and on paddlers from
  // the strips at their feet. Keep the opposite face in shadow.
  let lamp = INS[I + 4u];
  if (lamp.w < 0.0) {
    let roof = INS[I + 3u].z < -0.5;
    let up = select(-1., 1., roof);
    let wrap = clamp(0.36 + 0.64 * up * nS.y, 0., 1.);
    let reach = select(1. / (1. + 2.8 * v.lp.y * v.lp.y), 1., roof);
    if (roof) {
      lit += lamp.rgb * alb * (0.14 + 0.86 * wrap) * reach;
    } else {
      // The folded lip masks direct LED rays. Low chroma bounce above the seat,
      // a cooler grazing sky and the pontoon's warm light on the lake-facing side.
      let y = max(0., v.lp.y);
      let lift = smoothstep(.06,.72,y);
      let led = max(lamp.r,max(lamp.g,lamp.b));
      let key = max(0.,dot(nS,normalize(vec3f(-.46,.69,-.58))));
      let edge = pow(max(0., 1.-abs(dot(nS,normalize(-v.rp)))),3.);
      let bounce = vec3f(1.,.78,.60) * (.038 + .116*key) + vec3f(.047,.063,.086) * max(0., .43+.57*nS.y+.56*edge);
      lit += alb * (led*bounce*(.43+.57*lift) + lamp.rgb * (.055 + .32*wrap)*reach*(1.-.93*lift));
    }
  }
  // A launch worker or balloon passenger. The cap, gunwale and burner
  // affect the figure in local metres. INS[12].xy are unused without tights.
  if (lamp.w > 2.5) {
    let heat = INS[I+12u].x;
    let rider = INS[I+12u].y > 0.5;
    let cap = smoothstep(1.48,1.62,v.lp.y)*(1.0-smoothstep(1.67,1.77,v.lp.y));
    let body = 0.54+0.46*smoothstep(0.04,0.36,v.lp.y);
    let cover = select(1.0,0.26+0.74*smoothstep(0.88,1.26,v.lp.y),rider);
    let cloth = 1.0+0.18*(vnoise3(v.bp*54.0)-0.5);
    lit *= body*cloth*cover*(1.0-0.38*cap)*0.83;
    let rim = pow(1.0-abs(dot(nS,normalize(F.cam.xyz-v.world))),3.0);
    let reflected = ambientAt(vec3f(0.0,1.0,0.0))*vec3f(0.15,0.18,0.22);
    lit += (alb*reflected*(1.0+rim)*0.39+alb*heat*vec3f(1.82,0.66,0.12)*max(0.0,nS.y))*cover;
  }
  // the last 2 cm under the waterline: into the water column's own colour (render/boat.js underwater)
  let d = max(-v.yl, 0.0); let T = exp(-WK * 2.4 * d) * 0.25;
  let column = WUP * (LIGHT.sun.rgb + LIGHT.sky.rgb) / PI * (alb * T + RINF * (1.0 - T));
  lit = mix(column, lit, smoothstep(-0.02, 0.0, v.yl));
  return lit;
}`,Mh=e=>`${Th(e)}
@group(2) @binding(0) var<storage, read> FAR: array<vec4f>;
struct FV { @builtin(position) pos: vec4f, @location(0) world: vec3f, @location(1) @interpolate(flat) col: vec3f }
@vertex fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> FV {
  let a = FAR[ii * ${wh}u]; let b = FAR[ii * ${wh}u + 1u]; let cc = FAR[ii * ${wh}u + 2u];
  let q = vi / 6u; let k = vi % 6u;
  let cx = select(-0.5, 0.5, k == 1u || k == 2u || k == 4u); let cy = select(0.0, 1.0, k == 2u || k == 4u || k == 5u);
  // q 0: the hull sliver (width a.w, 0.36 m tall from 0.12 m under the water); q 1: the figure (0.42 × 0.62 m from 0.2 m up)
  let w = select(0.42, a.w, q == 0u); let h = select(0.62, 0.36, q == 0u); let y0 = select(0.2, -0.12, q == 0u);
  let right = vec3f(cos(b.x), 0.0, -sin(b.x));
  let wp = vec3f(a.x, a.y + y0 + cy * h, a.z) + right * (cx * w);
  var o: FV; o.pos = F.viewProj * vec4f(wp, 1.0); o.world = wp; o.col = select(vec3f(0.0242, 0.0232, 0.0232), cc.rgb, q == 0u); return o;
}
@fragment fn fs(v: FV) -> @location(0) vec4f { return finish(shade(v.world, vec3f(0.0, 1.0, 0.0), v.col, 0.6, 0.0, 0.0), v.pos.xy, v.world); }`,Nh=Object.freeze([[`  lit = mix(column, lit, smoothstep(-0.02, 0.0, v.yl));`,`  lit = mix(umLit(alb, nF, max(-v.world.y, 0.0), 1.0) + column * 0.0, lit, smoothstep(-0.02, 0.0, v.yl));`]]),Ph=()=>`
@fragment fn fsUnder(v: KV, @builtin(front_facing) ff: bool) -> @location(0) vec4f { return vec4f(umFog(skinLit(v, ff), v.world), 1.0); }`;function Fh({device:e,reg:t,frameBGL:n,frameStruct:r,sky:i,shadow:a,hdrTarget:o,msaa:s=1,depthFormat:c=`depth32float`,errors:l=[],mirrors:u=!1,under:d=!1,wardrobe:f=!1}){let p=GPUShaderStage.VERTEX,m=GPUShaderStage.FRAGMENT,h=e.createBuffer({label:`kayak-palette`,size:Ch*48,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),g=e.createBuffer({label:`kayak-instances`,size:2496,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),_=e.createBuffer({label:`kayak-far`,size:384,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),v=new Float32Array(Ch*12),y=new Float32Array(624),b=new Uint32Array(y.buffer),x=new Float32Array(96),S=[{binding:2,visibility:m,texture:{sampleType:`depth`}},{binding:3,visibility:m,sampler:{type:`comparison`}},{binding:4,visibility:m,buffer:{type:`uniform`}}],C=[{binding:2,resource:a.view},{binding:3,resource:a.sampler},{binding:4,resource:{buffer:a.buffer}}],w=e.createBuffer({label:`kayak-afloat-lights`,size:144,usage:GPUBufferUsage.UNIFORM}),T=e.createBindGroupLayout({label:`kayak-skin`,entries:[{binding:0,visibility:p,buffer:{type:`read-only-storage`}},{binding:1,visibility:p|m,buffer:{type:`read-only-storage`}},...S,{binding:5,visibility:m,buffer:{type:`uniform`}}]}),E=e.createBindGroup({layout:T,entries:[{binding:0,resource:{buffer:h}},{binding:1,resource:{buffer:g}},...C,{binding:5,resource:{buffer:w}}]}),D=e.createBindGroupLayout({label:`kayak-far`,entries:[{binding:0,visibility:p,buffer:{type:`read-only-storage`}},...S]}),O=e.createBindGroup({layout:D,entries:[{binding:0,resource:{buffer:_}},...C]}),k=(...t)=>e.createPipelineLayout({bindGroupLayouts:t}),A=t.shader(`kayak-skin`,jh(r,f)),j={arrayStride:24,attributes:[{shaderLocation:0,offset:0,format:`snorm16x4`},{shaderLocation:1,offset:8,format:`snorm8x4`},{shaderLocation:2,offset:12,format:`uint8x4`},{shaderLocation:3,offset:16,format:`unorm8x4`},{shaderLocation:4,offset:20,format:`uint8x4`}]},M={format:c,depthWriteEnabled:!0,depthCompare:`greater`};if(t.add(`kayak-skin`,{layout:k(n,i.skyBGL,T),vertex:{module:A,entryPoint:`vs`,buffers:[j]},fragment:{module:A,entryPoint:`fs`,targets:[o]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:M,multisample:{count:s}}),d){let e=t.group?.(`under`),a=jh(r,f);for(let[e,t]of Nh){if(!a.includes(e))throw Error(`kayak under twin: `+e.slice(0,40));a=a.replace(e,t)}let c=t.shader(`kayak-skin-under`,a+Qe+Ph());t.add(`kayak-skin-under`,{layout:k(n,i.skyBGL,T),vertex:{module:c,entryPoint:`vs`,buffers:[j]},fragment:{module:c,entryPoint:`fsUnder`,targets:[o]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:M,multisample:{count:s}}),e!=null&&t.group(e)}if(u){let e={color:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`},alpha:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`}};t.add(`kayak-skin-mirror`,{layout:k(n,i.skyBGL,T),vertex:{module:A,entryPoint:`vsMirror`,buffers:[j]},fragment:{module:A,entryPoint:`fsMirror`,targets:[{...o,blend:e}]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:c,depthWriteEnabled:!1,depthCompare:`greater-equal`},multisample:{count:s}})}let N=t.shader(`kayak-far`,Mh(r));t.add(`kayak-far`,{layout:k(n,i.skyBGL,D),vertex:{module:N,entryPoint:`vs`},fragment:{module:N,entryPoint:`fs`,targets:[o]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:M,multisample:{count:s}});let P=null,F=null,I=null,L=null,R=null,ee=null,z={bytes:0,loadMs:null,full:0,mid:0,far:0,calls:0,triangles:0},B=new Map,te=e=>{let t=`${e.colour}|${e.look?.seed??e.pfd}|${e.sex??``}`,n=B.get(t);return n||B.set(t,n=bh(e)),n},V=0,H=0,U=0,ne=[],re=new Float32Array(12),ie=new Float32Array(12),G=new Float32Array(12),ae=new Float32Array(12),K=new Float32Array(12);function oe(e,t){if(Tp(re,ie),t.fig){wp(ie,t.fig,G);for(let t=0;t<66;t++){let n=(e+t)*12;wp(G,v,v,0,n,n)}}if(t.pad&&t.pad.k>0){let n=(e+P.json.paddleSlot)*12,r=t.pad,i=Math.cos(r.yaw),a=Math.sin(r.yaw);wp(re,v,ae,0,n,0);let o=Math.hypot(ae[0],ae[4],ae[8])||1;K[0]=i*o,K[1]=-a*o,K[2]=0,K[3]=r.x,K[4]=0,K[5]=0,K[6]=o,K[7]=r.y,K[8]=-a*o,K[9]=-i*o,K[10]=0,K[11]=r.z,Dp(ae,K,r.k,ae),wp(ie,ae,v,0,0,n)}}function se(e,t,n,r,i,a=null,o=y,s=b){let c=e*13*4;o.set(t,c),s[c+12]=n,o[c+13]=r,o[c+14]=a==null?0:1,o[c+15]=a??0;let l=[i.hull,i.pfd,i.top,i.shorts,i.shoes,i.skin,i.hair,i.hat,i.blade];for(let e=0;e<l.length;e++)o[c+16+e*4]=l[e][0],o[c+17+e*4]=l[e][1],o[c+18+e*4]=l[e][2],o[c+19+e*4]=1}return{stats:z,MAX_FULL:4,get share(){return P?{skinBGL:T,vb:I,ib:L,parts:R,writeInst:se,colours:te,afloat:w}:null},skinBGL:T,get clips(){return F},get ready(){return!!P},load(t){return ee??=(async()=>{let n=performance.now(),r=await fetch(t);if(!r.ok)throw Error(`${t}: ${r.status}`);let i=new Uint8Array(await r.arrayBuffer());z.bytes=i.length;let a=await gp(i),o=vp(a,f);return I=e.createBuffer({label:`kayak-vertices`,size:o.vertexBytes.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}),e.queue.writeBuffer(I,0,o.vertexBytes),L=e.createBuffer({label:`kayak-indices`,size:Math.ceil(o.indices.byteLength/4)*4,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST}),e.queue.writeBuffer(L,0,o.indices.buffer,o.indices.byteOffset,Math.ceil(o.indices.byteLength/4)*4),R=Object.fromEntries(o.parts.map(e=>[e.name,e])),P=a,F=yp(a),z.loadMs=+(performance.now()-n).toFixed(1),F})().catch(e=>{throw l.push(`kayaks: ${e?.message??e}`),ee=null,e}),ee},get json(){return P?.json??null},update(t,n=1e3){if(V=H=U=0,ne=[],P){let e=P.json.kayak.seatY,r=P.json.kayak.seatZ,i=P.json.kayak.draft;for(let e of t.full){if(V>=4)break;let t=V*67;F.pose(e.sex,e.w,e.phase,v.subarray(t*12,(t+67)*12),e.body),se(V,bp(e,re),t,i,te(e),e.cut),(e.fig||e.pad)&&oe(t,e);let r=3*n/Math.max(1,e.d);e.lod={shell:r>xh.shell?`near`:`far`,detail:r>xh.detail},ne.push(e),V++}for(let n of t.mid){if(H>=8)break;let t=268+H*2,a=t-65,o=n.go,s=n.phase*Math.PI*2;bp({x:0,y:e+.42-.12*(1-o),z:r-.4+.18*(1-o),yaw:o*.42*Math.cos(s),pitch:0,roll:o*.45*Math.sin(s)},v,t*12),v.set([1,0,0,0,0,1,0,0,0,0,1,0],(t+1)*12),se(4+H,bp({x:n.x,y:n.y,z:n.z,yaw:n.yaw,pitch:0,roll:n.roll},re),a,i,te(n),n.cut),H++}}for(let e of t.far){if(U>=8)break;let n=U*wh*4,r=t.camX??0,i=t.camZ??0,a=r-e.x,o=i-e.z,s=Math.hypot(a,o)||1,c=Math.max(.78,3*Math.abs(Math.sin(e.heading)*o/s+Math.cos(e.heading)*a/s)),l=te(e).hull;x.set([e.x,e.y+(P?.json.kayak.draft??.12),e.z,c,Math.atan2(a,o),0,0,0,l[0],l[1],l[2],1],n),U++}V+H&&(e.queue.writeBuffer(g,0,y,0,(4+H)*13*4),e.queue.writeBuffer(h,0,v,0,(268+H*2)*12)),U&&e.queue.writeBuffer(_,0,x,0,U*wh*4),z.full=V,z.mid=H,z.far=U},draw(e,n){let r=0,a=0;if(P&&V+H){e.setPipeline(t.get(W(t,`kayak-skin`))),e.setBindGroup(1,i.skyBG),e.setBindGroup(2,E),e.setVertexBuffer(0,I),e.setIndexBuffer(L,`uint16`);let n=(t,n,i,o=!0)=>{let s=o?t.indexCount:t.coreIndexCount??t.indexCount;e.drawIndexed(s,n,t.firstIndex,t.firstVertex,i),r++,a+=s/3*n};for(let e=0;e<V;e++){let t=ne[e];n(t.lod.shell===`near`?R.kayakNear:R.kayakFar,1,e,t.lod.detail),n(R[t.sex],1,e,t.lod.detail)}H&&n(R.mid,H,4)}U&&(e.setPipeline(t.get(`kayak-far`)),e.setBindGroup(1,i.skyBG),e.setBindGroup(2,O),e.draw(12,U),r++,a+=4*U),n.calls+=r,n.triangles+=a,z.calls=r,z.triangles=a},drawMirror(e,n){if(!u||!P||!(V+H))return;let r=0,a=0;e.setPipeline(t.get(`kayak-skin-mirror`)),e.setBindGroup(1,i.skyBG),e.setBindGroup(2,E),e.setVertexBuffer(0,I),e.setIndexBuffer(L,`uint16`);let o=(t,n,i)=>{let o=t.coreIndexCount??t.indexCount;e.drawIndexed(o,n,t.firstIndex,t.firstVertex,i),r++,a+=o/3*n};for(let e=0;e<V;e++){let t=ne[e];o(R.kayakFar,1,e),o(R[t.sex],1,e)}H&&o(R.mid,H,4),n.calls+=r,n.triangles+=a,z.mirrorCalls=r,z.mirrorTris=a}}}export{Xi as $,Ql as A,zn as At,Nc as B,uf as C,jr as Ct,Kl as D,sr as Dt,Gl as E,cr as Et,El as F,Mt as Ft,fo as G,Js as H,yl as I,Ma as J,Pa as K,Cl as L,$l as M,Gt as Mt,Xl as N,un as Nt,ql as O,Zn as Ot,Yl as P,dn as Pt,da as Q,gl as R,$d as S,Pr as St,Nd as T,lr as Tt,Q as U,Hc as V,Eo as W,la as X,Sa as Y,ua as Z,lp as _,Yr as _t,Fh as a,Qi as at,ff as b,Gr as bt,vh as c,qi as ct,bp as d,Gi as dt,na as et,up as f,Hi as ft,Tf as g,ei as gt,wf as h,qr as ht,jh as i,ea as it,eu as j,Sn as jt,Jl as k,Hn as kt,Jm as l,Ji as lt,Gf as m,Bi as mt,Mh as n,$i as nt,yh as o,Yi as ot,Yf as p,fi as pt,Na as q,Eh as r,Zi as rt,bh as s,Wi as st,Th as t,ta as tt,Np as u,Ki as ut,Af as v,Xr as vt,Ed as w,or as wt,nf as x,Br as xt,Id as y,Jr as yt,vl as z};