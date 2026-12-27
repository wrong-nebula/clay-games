import"./flags-XmQFxuG-.js";import{a as e}from"./math-CNYu5XaC.js";import{Mt as t}from"./kayaks-IH-9bx_A.js";import{n,o as r,t as i}from"./sky-gQhDnwh9.js";import{et as a,tt as o}from"./terrain-BdmzmllW.js";import{i as s,n as c,r as l,t as u}from"./gltf-HJ6AJKE1.js";import{t as d}from"./wake-WuwLgaBs.js";var f=Object.freeze({everyS:1.5,minM:20,max:800});function p(e=f){let t=[],n=0;return{step(r,i,a){if(!Number.isFinite(i)||!Number.isFinite(a)||(n-=r,t.length&&n>0))return;n=e.everyS;let o=t[t.length-1];o&&Math.hypot(i-o.x,a-o.z)<e.minM||(t.push({x:i,z:a}),t.length>e.max&&t.shift())},clear(){t.length=0,n=0},get points(){return t}}}var m=Object.freeze({sailplane:new URL(`https://cdn.jsdelivr.net/gh/lucid-lake/velia@1b529f5b7a6c5092804797aa32bbb6479c4b72bf/v2/assets/gliders/sailplane.glb`),cockpit:new URL(`https://cdn.jsdelivr.net/gh/lucid-lake/velia@1b529f5b7a6c5092804797aa32bbb6479c4b72bf/v2/assets/gliders/sailplane-cockpit.glb`),hang:new URL(`https://cdn.jsdelivr.net/gh/lucid-lake/velia@1b529f5b7a6c5092804797aa32bbb6479c4b72bf/v2/assets/gliders/hang.glb`),para:new URL(`https://cdn.jsdelivr.net/gh/lucid-lake/velia@1b529f5b7a6c5092804797aa32bbb6479c4b72bf/v2/assets/gliders/para.glb`),kit:new URL(`https://cdn.jsdelivr.net/gh/lucid-lake/velia@1b529f5b7a6c5092804797aa32bbb6479c4b72bf/v2/assets/gliders/pilot-kit.bin`),launch:new URL(`https://cdn.jsdelivr.net/gh/lucid-lake/velia@1b529f5b7a6c5092804797aa32bbb6479c4b72bf/v2/assets/gliders/launch.glb`)}),h=Object.freeze([`sailplane`,`hang`,`para`,`kit`,`launch`]),g={},_=null;function v(e=globalThis.fetch){return _??=Promise.all(h.map(t=>e(m[t]).then(e=>{if(!e.ok)throw Error(`${t} model: ${e.status}`);return e.arrayBuffer()}).then(e=>{g[t]=e}))).catch(e=>{throw _=null,e}),_}function y(e){if(!g[e])throw Error(`the ${e} model is not loaded`);return g[e]}function b(e,t,n){let r=l(e),i={},a={},o=s(r),d=new Map(o.map(e=>[e.index,e])),f=e=>{for(;e.parent!=null;)e=d.get(e.parent);return e.name};for(let e of o){let o=r.json.nodes[e.index].extras;if(o?.axis&&(a[e.name]={pivot:[e.world[12],e.world[13],e.world[14]],axis:o.axis}),e.mesh==null)continue;let s=i[f(e)]??=[],l=e.world;for(let i of c(r,e.mesh)){let e=n[u(r,i.material).name];if(e==null)throw Error(`${t} model: no slot ${u(r,i.material).name}`);let a=i.attributes.POSITION.array,o=i.attributes.NORMAL.array,c=i.attributes.TEXCOORD_0.array,d=i.attributes.TEXCOORD_1?.array,f=i.indices?i.indices.array:Array.from({length:a.length/3},(e,t)=>t);for(let t of f){let n=a[t*3],r=a[t*3+1],i=a[t*3+2],u=o[t*3],f=o[t*3+1],p=o[t*3+2];s.push(l[0]*n+l[4]*r+l[8]*i+l[12],l[1]*n+l[5]*r+l[9]*i+l[13],l[2]*n+l[6]*r+l[10]*i+l[14],l[0]*u+l[4]*f+l[8]*p,l[1]*u+l[5]*f+l[9]*p,l[2]*u+l[6]*f+l[10]*p,e,c[t*2],c[t*2+1],d?d[t*2]:1)}}}return{groups:i,parts:a}}function x(e,t,n,r){let i={},a=0;for(let r of t){if(!e[r])throw Error(`${n} model: no ${r}`);a+=e[r].length}let o=new Float32Array(a),s=0;for(let n of t){let t=e[n];i[n]={first:s/r,count:t.length/r},o.set(t,s),s+=t.length}return{data:o,runs:i}}var S={holdL3:.25,dead:.12,trigDead:.06,holdY:.5,look:2.2,hintOn:.3,hintOff:.2},C={edgePx:24,helmFrac:.12,ropeFrac:.25,tapS:.3,tapPx:14};function w(e,t=S.dead){let n=Math.abs(e);if(!(n>t))return 0;let r=Math.min(1,(n-t)/(1-t));return Math.sign(e)*(.35*r+.65*r*r*r)}var T=Object.freeze({sampleHz:5,tauS:.6,limpMs:.6,fullMs:5.5,droopMax:78,segU:8,segV:2}),E=Math.PI/180;function D(e,t,n,r=[0,0]){let{L:i,H:a,shape:o}=e;if(o===`flag`)return r[0]=t*i,r[1]=n*a,r;let s=1-(1-(o===`burgee`?.12:.02))*t;return r[0]=t*i,r[1]=(.5+(n-.5)*s)*a,r}function O(t,n=2,r={fx:0,fz:0,speed:0,droop:0,amp:0,freq:0}){let i=Math.max(1e-6,t.speed??Math.hypot(t.vx,t.vz)),a=e(T.limpMs,T.fullMs,i);return r.fx=t.vx/i,r.fz=t.vz/i,r.speed=i,r.droop=(T.droopMax*(1-a)+4)*E,r.amp=.025+.085*e(.5,4,i)-.03*e(9,16,i),r.freq=Math.min(4,.55*i/n+.15),r}var k=[0,0];function A(e,t,n,r,i,a=0,o=[0,0,0]){let[s,c]=D(e,n,r,k),l=Math.cos(t.droop),u=Math.sin(t.droop),d=t.fx*l,f=-u,p=t.fz*l,m=-t.fz,h=t.fx,g=.85*e.L,_=t.amp*e.L*n**1.3*Math.sin(2*Math.PI*(s/g-t.freq*i)+a+.6*r),v=e.y+e.h-.05;return o[0]=e.x+d*s+m*_,o[1]=v-c+f*s,o[2]=e.z+p*s+h*_,o}function j({sites:e,wind:t,seed:n=1}){let r=T,i=r.segU+1,a=r.segV+1,o=i*a,s=e.map((e,t)=>({fl:null,target:{fx:0,fz:0,speed:0,droop:0,amp:0,freq:0},has:!1,next:-1,phase:(t*2.39+n*.7)%(2*Math.PI)})),c=[];for(let e=0;e<a-1;e++)for(let t=0;t<i-1;t++){let n=e*i+t,r=n+1,a=n+i,o=a+1;c.push(n,a,r,r,a,o)}let l=Uint16Array.from(e.flatMap((e,t)=>c.map(e=>e+t*o))),u=new Float32Array(e.length*o*3),d=new Float32Array(e.length*o*3),f=[0,0,0],p=null,m=0;function h(n,c=n){let h=p==null?1e3:Math.max(0,Math.min(1,n-p));p=n;let g=1-Math.exp(-h/r.tauS);for(let l=0;l<e.length;l++){let d=e[l],p=s[l];(!p.has||n>=p.next||n<p.next-2/r.sampleHz)&&(O(t.sample(d.x,d.z,n),d.L,p.target),p.has=!0,p.next=n+1/r.sampleHz+l*.031,m++);let h=p.target;if(!p.fl)p.fl={...h};else{let e=p.fl,t=e.fx+(h.fx-e.fx)*g,n=e.fz+(h.fz-e.fz)*g,r=Math.hypot(t,n)||1;t/=r,n/=r,e.fx=t,e.fz=n,e.speed+=(h.speed-e.speed)*g,e.droop+=(h.droop-e.droop)*g,e.amp+=(h.amp-e.amp)*g,e.freq+=(h.freq-e.freq)*g}for(let e=0;e<a;e++)for(let t=0;t<i;t++){A(d,p.fl,t/r.segU,e/r.segV,c,p.phase,f);let n=(l*o+e*i+t)*3;u[n]=f[0],u[n+1]=f[1],u[n+2]=f[2]}}d.fill(0);for(let e=0;e<l.length;e+=3){let t=l[e]*3,n=l[e+1]*3,r=l[e+2]*3,i=u[r]-u[n],a=u[r+1]-u[n+1],o=u[r+2]-u[n+2],s=u[t]-u[n],c=u[t+1]-u[n+1],f=u[t+2]-u[n+2],p=a*f-o*c,m=o*s-i*f,h=i*c-a*s;d[t]+=p,d[t+1]+=m,d[t+2]+=h,d[n]+=p,d[n+1]+=m,d[n+2]+=h,d[r]+=p,d[r+1]+=m,d[r+2]+=h}for(let e=0;e<d.length;e+=3){let t=Math.hypot(d[e],d[e+1],d[e+2])||1;d[e]/=t,d[e+1]/=t,d[e+2]/=t}return u}return{update:h,sites:e,positions:u,normals:d,index:l,per:o,flight:e=>s[e]?.fl??null,get samples(){return m}}}var M=`
fn valley(p: vec2f) -> vec3f {
  let q = p - vec2f(30200.,-5300.);
  let size = vec2f(540.,390.);
  let u = (q + vec2f(83.,-117.)) / size;
  let cell = floor(u);
  let border = abs(fract(u) - 0.5);
  let m = mxNoise(q * 0.005);
  let streak = mxNoise(q * vec2f(0.024,0.036) + m);
  let wash = mxNoise(q * vec2f(0.0016,0.0028) + 0.17*m);
  let fleck = mxNoise(q * 0.77);
  let grain = mxNoise(q * 0.38);
  let small = mxNoise(q * 0.095);
  let dust = vec3f(0.29,0.20,0.113);
  var soil = mix(vec3f(0.065,0.07,0.031), dust, smoothstep(-0.48,0.4,0.57*wash + 0.46*m + 0.3*streak + 0.4*small + 0.15));

  let allotment = mxNoise(cell*0.84 + 1.3);
  let edge = min((0.5-border.x)*size.x, (0.5-border.y)*size.y);
  let block = (cell + vec2f(0.5)) * size - vec2f(83.,-117.);
  let parcel = max(abs(block.x)/1150.,abs(block.y)/1570.);
  if (parcel > 1. && allotment < 0.26) {
    let green = mix(vec3f(0.038,0.085,0.013), vec3f(0.21,0.17,0.065), smoothstep(-0.4,0.5,allotment));
    let plow = 0.94 + 0.06*sin(q.x*0.6) + 0.12*small;
    let field = select(1.,1.-smoothstep(177.,180.,length((fract(u)-0.5)*size)),allotment < -0.37);
    soil = mix(soil,green*plow,field*smoothstep(2.,6.,edge)*0.93);
    soil = mix(soil,vec3f(0.27,0.22,0.16),1.-smoothstep(1.5,3.,edge));
    soil *= 0.6 + 0.4*smoothstep(3.,10.,edge + 6.*small);
  } else {
    let brush = 1.-smoothstep(-0.27,0.04,grain + 0.14*small);
    soil *= 1.0 - 0.38*brush;
    let path = abs(q.x - 320. - q.y * 0.36 - 80.*wash);
    soil = mix(soil, dust, 1.-smoothstep(1.,4.,path));
  }
  // Worn shoulders and access tracks between the paved strips.
  let diagonal = abs(dot(p-vec2f(29617.1,-5754.),vec2f(-0.702,0.712)));
  let runwayDist = min(abs(q.x + 8. - 0.0075*q.y),diagonal);
  let grading = 1. - smoothstep(24.,50.,runwayDist + 6.*small + 12.*m);
  let verge = max(abs(q.x)/990.,abs(q.y)/1250.);
  soil = mix(soil,dust*0.89,0.75*grading*(1.-smoothstep(0.91,1.,verge)));
  let track = abs(q.x-940.-q.y*0.11);
  soil = mix(soil,vec3f(0.11,0.096,0.084),1.-smoothstep(6.,8.,track));
  return soil * (1.0 + grain*0.24 + 0.17*small + 0.12*streak + 0.15*fleck);
}
`,N=new URL(`https://cdn.jsdelivr.net/gh/lucid-lake/velia@1b529f5b7a6c5092804797aa32bbb6479c4b72bf/v2/assets/towns/landmarks.json`),P=16,F=64,I=e=>[e>>16&255,e>>8&255,e&255].map(e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4}),L=`
fn mxHash3(x: i32, y: i32, z: i32) -> u32 {
  var a = 0xdeadbeefu + (3u << 2u) + 13u; var b = a; var c = a;
  a += bitcast<u32>(x); b += bitcast<u32>(y); c += bitcast<u32>(z);
  c ^= b; c -= mxRot(b, 14u); a ^= c; a -= mxRot(c, 11u); b ^= a; b -= mxRot(a, 25u);
  c ^= b; c -= mxRot(b, 16u); a ^= c; a -= mxRot(c, 4u); b ^= a; b -= mxRot(a, 14u); c ^= b; c -= mxRot(b, 24u);
  return c;
}
fn mxGrad3(h0: u32, x: f32, y: f32, z: f32) -> f32 {
  let h = h0 & 15u; let u = select(y, x, h < 8u); let v = select(select(z, x, h == 12u || h == 14u), y, h < 4u);
  return select(u, -u, (h & 1u) != 0u) + select(v, -v, (h & 2u) != 0u);
}
fn mxNoise3(p: vec3f) -> f32 {
  let fl = floor(p); let X = i32(fl.x); let Y = i32(fl.y); let Z = i32(fl.z); let f = p - fl;
  let u = mxFade(f.x); let v = mxFade(f.y); let w = mxFade(f.z);
  let a = mix(mix(mxGrad3(mxHash3(X, Y, Z), f.x, f.y, f.z), mxGrad3(mxHash3(X + 1, Y, Z), f.x - 1.0, f.y, f.z), u),
              mix(mxGrad3(mxHash3(X, Y + 1, Z), f.x, f.y - 1.0, f.z), mxGrad3(mxHash3(X + 1, Y + 1, Z), f.x - 1.0, f.y - 1.0, f.z), u), v);
  let b = mix(mix(mxGrad3(mxHash3(X, Y, Z + 1), f.x, f.y, f.z - 1.0), mxGrad3(mxHash3(X + 1, Y, Z + 1), f.x - 1.0, f.y, f.z - 1.0), u),
              mix(mxGrad3(mxHash3(X, Y + 1, Z + 1), f.x, f.y - 1.0, f.z - 1.0), mxGrad3(mxHash3(X + 1, Y + 1, Z + 1), f.x - 1.0, f.y - 1.0, f.z - 1.0), u), v);
  return 0.982 * mix(a, b, w);
}`,R=(e,{lite:t=!1}={})=>t?e.parts.filter(e=>!e.fine):e.parts,z=I(9078397),B=.38,V=.15,H=Object.freeze({kind:12,fall:Object.freeze([.25,1])}),U=Object.freeze({neutral:.85,tint:[1,1,.98]}),W=`if (kind == 3u) {   // the waterfall: streaks falling downhill (v runs from the foot to the top), scrolled by the scene's time
    let streak = mxNoise(vec2f(v.uv.x * 9.0, v.uv.y * 5.0 + LMU.x * 1.8));
    let edge = smoothstep(0.0, 0.25, v.uv.x) * (1.0 - smoothstep(0.75, 1.0, v.uv.x));   // Safari: no reversed edges
    A = mix(v.b.rgb, v.a.rgb, streak * 0.5 + 0.5);
    alpha = edge * (0.55 + 0.35 * streak);
  } else if (kind == 4u) {   // the plunge foam
    alpha = 0.6;
  } else if (kind == ${H.kind}u) {   // a prop's contact shadow (CONTACT): dark, soft to its rim
    alpha = v.b.w * (1.0 - smoothstep(${H.fall[0].toFixed(2)}, ${H.fall[1].toFixed(2)}, length(v.uv)));
  }`,G=`let a = clamp(alpha, 0.0, 1.0); return vec4f(col * a, a);`,K=(e,s)=>`diagnostic(off, derivative_uniformity);
${e}
@group(0) @binding(0) var<uniform> F: Frame;
${n}
${r}
${i}
@group(2) @binding(0) var tShadowT: texture_depth_2d;
@group(2) @binding(1) var sShadowT: sampler_comparison;
${o}
@group(2) @binding(2) var<uniform> SH: Shadow;
@group(2) @binding(3) var<uniform> LMU: vec4f;   // x: the scene's time (s, v1's uTime)
${a(`tShadowT`,`sShadowT`)}
${d}
${s?``:`${L}
const WEATHER_FAR = ${B.toFixed(3)};
const TEA_NIGHT = ${V.toFixed(3)}; const TEA_SKY_NEUTRAL = ${U.neutral.toFixed(3)}; const TEA_SKY_TINT = vec3f(${U.tint.map(e=>e.toFixed(3)).join(`, `)});`}
struct VI { @location(0) p: vec3f, @location(1) n: vec3f, @location(2) a: vec4f, @location(3) b: vec4f, @location(4) uv: vec2f }
struct VO { @builtin(position) pos: vec4f, @location(0) world: vec3f, @location(1) n: vec3f, @location(2) a: vec4f, @location(3) b: vec4f, @location(4) uv: vec2f }
@vertex fn vs(v: VI) -> VO {
  var o: VO; o.pos = F.viewProj * vec4f(v.p, 1.0); o.world = v.p; o.n = v.n; o.a = v.a; o.b = v.b; o.uv = v.uv; return o;
}
${t}
// v1's MeshStandardMaterial under v2's light (render/towns.js's shore, above the water), then the air and the clouds in front
fn lit(p: vec3f, nIn: vec3f, A: vec3f, rough: f32, px: vec2f) -> vec3f {
  let s = normalize(F.sun.xyz); let V = normalize(F.cam.xyz - p);
  let n = nIn;
  let nl = max(dot(n, s), 0.0);
  var shadow = 0.0; if (nl > 0.001) { shadow = shadowAt(p, nl); }
  let eSky = LIGHT.sky.rgb + nightLand();
  let eSun = sunLand(p, s) * nl * shadow;
  let E = eSun + (skyIrr(n) + eSky * (0.5 + 0.5 * n.y)) * SKY_K;
  var out = aerial(A * E / PI + shoreSpec(n, V, s, A, rough, 0.0, eSun), px, p);
  let toP = p - F.cam.xyz; let dist = length(toP);
  if (dist * 0.001 > cloudDistKm(toP / max(dist, 1e-3))) { let k = stormKeyOver(cloudAt(toP / max(dist, 1e-3)), toP / max(dist, 1e-3)); out = out * k.a + k.rgb; }
  return out;
}
`,q=`@fragment fn fs(v: VO, @builtin(front_facing) ff: bool) -> @location(0) vec4f {
  let p = v.world; let kind = u32(round(v.a.w));
  var n = normalize(v.n); if (!ff) { n = -n; }
  var A = v.a.rgb; var alpha = 1.0;
  ${W}
  var col = lit(p, n, A, v.b.w, v.pos.xy);
  if (kind == ${H.kind}u) { col = vec3f(0.0); }
  ${G}
}`,J=(e,t,n=!1)=>t&&n?K(e,!0)+q:K(e,!1)+`// the tea house's light (its kinds 5, 6): lit()'s, with the sky's share and its reflection turned toward neutral. In shade this
// light is the sky's alone, about 2.5 × bluer than red, and the pale granite turned blue; the photos show it a neutral grey in
// shade as in sun (a camera's white balance; the eye's too), so TEA_SKY_NEUTRAL of the sky's colour goes to its luminance, a
// touch warm; the sun's share, the air in front and the clouds stay as lit()'s
fn litTea(p: vec3f, n: vec3f, A: vec3f, rough: f32, px: vec2f) -> vec3f {
  let s = normalize(F.sun.xyz); let V = normalize(F.cam.xyz - p);
  let nl = max(dot(n, s), 0.0);
  var shadow = 0.0; if (nl > 0.001) { shadow = shadowAt(p, nl); }
  let eSky = LIGHT.sky.rgb + nightLand();
  let eSun = sunLand(p, s) * nl * shadow;
  let sky = (skyIrr(n) + eSky * (0.5 + 0.5 * n.y)) * SKY_K;
  let neutral = vec3f(dot(sky, vec3f(0.2126, 0.7152, 0.0722))) * TEA_SKY_TINT;
  let spec = shoreSpec(n, V, s, A, rough, 0.0, eSun);
  let specN = mix(spec, vec3f(dot(spec, vec3f(0.2126, 0.7152, 0.0722))), TEA_SKY_NEUTRAL);
  var out = aerial(A * (eSun + mix(sky, neutral, TEA_SKY_NEUTRAL)) / PI + specN, px, p);
  let toP = p - F.cam.xyz; let dist = length(toP);
  if (dist * 0.001 > cloudDistKm(toP / max(dist, 1e-3))) { let k = stormKeyOver(cloudAt(toP / max(dist, 1e-3)), toP / max(dist, 1e-3)); out = out * k.a + k.rgb; }
  return out;
}
// Vikingsholm's granite and shakes weathered (× their albedo): patches a few m across (damp, lichen, the stones' own runs) and
// streaks down from the eaves and sills, along: m across the face. Near (sharp 1) a light touch over the stones' and shakes' own
// tones; far off (sharp 0), where those average to one flat pale grey that stood out as the brightest thing on the shore, all
// of it round WEATHER_FAR of the albedo, as the photos from the water show the house: a grey under the trees' shade
fn weathered(p: vec3f, along: f32, sharp: f32) -> f32 {
  let blot = mxNoise3(p * 0.45);
  let streak = mxNoise(vec2f(along * 0.5, p.y * 0.22));
  let mottle = 0.32 * blot + 0.14 * streak;
  return mix(0.948 + 0.2 * mottle, WEATHER_FAR + mottle, 1.0 - sharp);
}
${M}
@fragment fn fs(v: VO, @builtin(front_facing) ff: bool) -> @location(0) vec4f {
  let p = v.world; let kind0 = u32(round(v.a.w));
  // the neutral-lit kinds (litTea, trimmed by night): the tea house's (render/teaHouse.js, a desktop's) and the Rubicon light's 5
  // stone (kind 1's, no courses), 6 plain (kind 0's); Vikingsholm's (tools/vikingsholm.mjs) 6 plain, 7 hewn logs, 8 granite
  // boulders in light mortar, 9 the turf, 10 the path's sand, 11 shakes in courses
  let tea = kind0 >= 5u; let kind = select(kind0, select(select(kind0, 0u, kind0 == 6u), 1u, kind0 == 5u), tea);
  var n = normalize(v.n); if (!ff) { n = -n; }   // v1's DoubleSide: the back face's normal turned to the viewer
  var A = v.a.rgb; var alpha = 1.0;
  if (kind == 13u) { A = valley(p.xz); } else if (kind == 1u) {          // v1's stoneMaterial: ≈ 0.4 m stones, the mortar's courses
    let blocks = mxNoise3(vec3f(p.x * 2.2, p.y * 3.5, p.z * 2.2));
    let mortar = select(smoothstep(0.55, 0.7, fract(p.y * 3.2) + blocks * 0.15), 0.0, tea);   // the tea house's stones are each a stone: no painted courses across them
    A = mix(mix(v.b.rgb, v.a.rgb, smoothstep(-0.4, 0.5, blocks)), vec3f(${z.map(e=>e.toFixed(6)).join(`, `)}), mortar * 0.35);
    // Broken granite at the island summit. The foot below the floor is darker and more weathered.
    if (kind0 == 5u && distance(p.xz, vec2f(2.0, 0.0)) < 5.0) {
      let fp = max(length(dpdx(p)), length(dpdy(p)));
      let chips = mxNoise3(p * 10.8) * (1.0 - smoothstep(0.04, 0.14, fp));
      let grain = mxNoise3(p * 44.0) * (1.0 - smoothstep(0.012, 0.038, fp));
      // Vertical stains and lichen on the sheltered lower courses.
      let vein = mxNoise3(p*2.35);
      let stain = mxNoise3(p*vec3f(4.9,.69,4.9));
      let lichen = smoothstep(-.24,.21, mxNoise3(p*.90)+.73*vein-.2);
      let exposure = smoothstep(26.24,29.35,p.y+.51*vein+.22*stain);
      A *= mix(vec3f(.79,.78,.72),vec3f(.42,.48,.31),lichen*(1.-.84*exposure))
         * (.35+.65*exposure) * max(.36,.99+.49*stain+.31*vein);
      A *= (0.93 + 0.24 * blocks + 0.28 * chips + 0.35 * grain);
      A = max(A, vec3f(0.002));
      n = normalize(n + vec3f(chips, grain, -chips) * 0.14);
    }
  } else if (kind == 8u) {   // granite boulders laid in light mortar: irregular stones about 0.5 m (cells on the wall's face), each its own tone
    var h = vec2f(p.x * n.z - p.z * n.x + p.x * abs(n.y), p.y + p.z * abs(n.y)) / 0.5;
    // Fieldstone fractures interrupt the long straight mortar joints.
    let chipped = vec2f(mxNoise(h*2.7), mxNoise(h.yx*3.2));
    h += 0.136 * chipped;
    let c0 = floor(h); var d1 = 9.0; var d2 = 9.0; var cid = vec2f(0.0);
    for (var j = -1; j <= 1; j++) { for (var i = -1; i <= 1; i++) {
      let c = c0 + vec2f(f32(i), f32(j));
      let o = fract(sin(vec2f(dot(c, vec2f(127.1, 311.7)), dot(c, vec2f(269.5, 183.3)))) * 43758.55);
      let d = length(c + 0.15 + 0.7 * o - h);
      if (d < d1) { d2 = d1; d1 = d; cid = c; } else if (d < d2) { d2 = d; }
    } }
    let fw = max(fwidth(h.x) + fwidth(h.y), 1e-4); let sharp = 1.0 - smoothstep(0.15, 0.5, fw);
    let tone = fract(sin(dot(cid, vec2f(12.9898, 78.233))) * 43758.55);
    let rust = smoothstep(0.86, 0.9, fract(tone * 7.31));   // a few rust-tan stones among the grey (the photos' iron-stained granite)
    let stone = mix(mix(v.b.rgb, v.a.rgb, tone), mix(v.b.rgb, v.a.rgb, tone) * vec3f(1.25, 1.02, 0.72), rust) * (0.9 + 0.15 * mxNoise3(p * 3.0));
    let joint = 1.0 - smoothstep(0.016, 0.1, d2 - d1);
    let edge = 1.0 - smoothstep(0.04, 0.24, d2 - d1);
    let tangent = vec3f(n.z,0.,-n.x);
    n = normalize(n + sharp * (tangent * (chipped.x*.38 + .14*(tone-.5)) + vec3f(0.,chipped.y*.45+.24*edge,0.)));
    A = mix(mix(v.b.rgb, v.a.rgb, 0.5), mix(stone, vec3f(${z.map(e=>e.toFixed(6)).join(`, `)}), joint * 0.26) * (1.0 - 0.36 * edge), sharp);
    A = mix(A, vec3f(${z.map(e=>e.toFixed(6)).join(`, `)}), 0.08 * (1.0 - sharp));   // far off: the joints' mean
    A *= weathered(p, p.x * n.z - p.z * n.x, sharp);
  } else if (kind == 7u) {   // hewn logs: courses about 0.26 m, each its own tone and grain, rounded to a dark groove between them
    let cy = p.y / 0.26; let row = floor(cy); let c = fract(cy);
    let fw = max(fwidth(cy), 1e-4); let sharp = 1.0 - smoothstep(0.25, 0.7, fw);
    let round = mix(0.78, sin(c * 3.14159) * 0.5 + 0.5, sharp);
    let tone = 0.82 + 0.3 * fract(sin(row * 12.9898) * 43758.55);
    let grain = mxNoise3(vec3f(p.x * 0.6, row * 7.0, p.z * 0.6)) * 0.12;
    A = mix(v.b.rgb, v.a.rgb, clamp(round * tone + grain, 0.0, 1.2));
  } else if (kind == 9u) {   // the turf: green grass (a) and dry straw (b) in patches a few m across, clumps, streaks down the slope, the blades near
    let q = vec2f(p.x + p.y * 0.7, p.z - p.y * 0.7);
    let fw = max(fwidth(q.x) + fwidth(q.y), 1e-4); let sharp = 1.0 - smoothstep(0.03, 0.2, fw); let mid = 1.0 - smoothstep(0.15, 0.8, fw);
    let lush = smoothstep(-0.75, 0.05, mxNoise(q * 0.3) + 0.4 * mxNoise(q * 1.3));
    let clump = mxNoise(q * 1.9) * 0.5 + 0.5;
    let streak = mxNoise(vec2f(dot(p.xz, n.xz) * 6.0, dot(p.xz, vec2f(-n.z, n.x)) * 0.9 + p.y * 3.0)) * 0.5 + 0.5;
    let blade = fract(sin(dot(floor(q * 14.0), vec2f(12.9898, 78.233))) * 43758.55);
    let g = 0.5 + mid * (clump - 0.5) * 0.9 + sharp * ((blade - 0.5) * 0.35 + (streak - 0.5) * 0.4);
    A = mix(v.b.rgb, v.a.rgb, lush) * (0.55 + 0.9 * g);
    A = mix(A, v.b.rgb * 0.9, (1.0 - lush) * smoothstep(0.62, 0.85, clump) * 0.6 * mid);   // the dry clumps' straw
    A *= 1.0 + 0.4 * mxNoise(q * 0.55 + 3.1);   // tussocks and hollows a metre or two across: the turf's grain from the water
  } else if (kind == 11u) {   // weathered shakes: courses about 0.3 m up the slope, each shake its own tone, a dark shadow line under each course
    let cy = p.y / 0.3; let row = floor(cy); let c = fract(cy);
    let along = (p.x * n.z - p.z * n.x) / max(length(n.xz), 0.2);   // along the course: level across the slope
    let cell = floor(along / 0.22 + row * 0.5);
    let fw = max(fwidth(cy), 1e-4); let sharp = 1.0 - smoothstep(0.25, 0.7, fw);
    let tone = fract(sin(cell * 12.9898 + row * 78.233) * 43758.55);
    let line = smoothstep(0.0, 0.18, c);
    A = mix(mix(v.b.rgb, v.a.rgb, 0.7), mix(v.b.rgb, v.a.rgb, (0.55 + 0.45 * tone) * line), sharp) * weathered(p, along, sharp);
  } else if (kind == 10u) {   // the path's packed granite sand: grain near, worn tracks along it
    let fw = max(fwidth(p.x) + fwidth(p.z), 1e-4); let sharp = 1.0 - smoothstep(0.05, 0.3, fw);
    let grain = fract(sin(dot(floor(p.xz * 30.0), vec2f(12.9898, 78.233))) * 43758.55);
    A = mix(v.b.rgb, v.a.rgb, clamp(0.6 + 0.4 * mxNoise(p.xz * 0.9) + 0.25 * (grain - 0.5) * sharp, 0.0, 1.0));
  } else ${W}
  // Vikingsholm. Tree-filtered skylight across the lake facade. Work in
  // metres so the silvered shakes and the stains stay fixed under a pan.
  let vikingsholm = tea && distance(p.xz, vec2f(-549.,217.)) < 54.;
  if (vikingsholm) {
    let across = dot(p.xz - vec2f(-549.,217.),vec2f(.4354,.9002));
    let wall = dot(p.xz - vec2f(-549.,217.),vec2f(.9002,-.4354));
    let q = vec2f(across, p.y + wall * .45);
    let dap = mxNoise(q*.31) + .58*mxNoise(q*.81) + .33*mxNoise(q*2.7);
    let canopyLight = smoothstep(-.22,.48,dap);
    let drip = mxNoise(q * vec2f(4.2,.24));
    let wear = mxNoise3(p*3.3);
    let base = smoothstep(3.5,6.35,p.y + .58*wear);
    let eaves = 1.-smoothstep(9.68,11.54,p.y+.28*drip);
    if (kind == 10u) {
      // The packed footpath crosses the same tree shade as the lawn.
      A *= .33 + .14 * mxNoise(p.xz*1.6);
    } else if (kind == 8u) {
      A *= mix(vec3f(.44,.49,.35),vec3f(1.23,1.18,1.09),base);
      A *= (0.59 + .41*eaves) * (1.0 + .32*drip + .32*wear);
    } else if (kind == 11u) {
      let grain = mxNoise(vec2f(across*6.,p.y*.89));
      A *= vec3f(1.56,1.50,1.39) * (1. + .46*grain + .41*wear);
      A *= .58 + .42 * smoothstep(10.9,12.6,p.y + .45*drip);
    } else if (kind == 7u || kind0 == 6u) {
      let glass = v.b.w > 0.49 && v.b.w < .51;
      if (glass) {
        A *= vec3f(.36,.45,.49) * (.76 + .6*wear);
      } else {
        let ash = dot(A,vec3f(.3,.6,.1));
        A = mix(A,vec3f(ash),.37) * (.62 + .28*drip + .22*wear);
      }
    }
    A *= (.74 + .48*canopyLight) * (1.0 + .19 * mxNoise3(p*13.));
  }
  var col: vec3f; if (tea) { col = litTea(p, n, A, v.b.w, v.pos.xy); } else { col = lit(p, n, A, v.b.w, v.pos.xy); }
  if (kind == ${H.kind}u) { col = vec3f(0.0); }   // a shadow only takes light away (the ground behind it keeps its own haze)
  // Soft pools along the facade at dusk, preserving the dark roof and glazing.
  if (vikingsholm && (kind==8u || kind==11u || kind==7u || kind0==6u)) {
    let x = dot(p.xz - vec2f(-549.,217.),vec2f(.4354,.9002));
    let wash = .58+.42*pow(.5+.5*cos(.79*x),2.);
    let window = v.b.w>.49 && v.b.w<.51 && (kind==7u || kind0==6u);
    let uplight = vec3f(1.,.71,.43)*wash*smoothstep(3.3,5.6,p.y)*(1.-smoothstep(7.6,12.2,p.y));
    let skyFill = vec3f(.46,.58,.78)*(.35+.65*max(n.y,0.));
    let dusk = 1.-smoothstep(-.08,.06,normalize(F.sun.xyz).y);
    col += A * (.078*uplight+.056*skyFill)*select(1.,.14,window)*dusk;
  }
  // the tea house by night: this shore light lifts a pale wall about ten times the terrain's own night (its sky term and the land
  // lift), so the pale granite glowed over the dark island; trimmed back to the day's ratio to the rock round it, under a sun
  // −7° to +1° (an ascending smoothstep: Safari)
  if (tea) { col *= mix(1.0, TEA_NIGHT, 1.0 - smoothstep(-0.12, 0.02, normalize(F.sun.xyz).y)); }
  ${t?G:`return vec4f(col, 1.0);`}
}`;function Y({device:e,reg:t,frameBGL:n,frameStruct:r,sky:i,shadow:a,hdrTarget:s,msaa:c=1,depthFormat:l=`depth32float`,errors:u=[],seed:d=1,lite:f=!1,onTrees:p=null}){let m=GPUShaderStage.FRAGMENT,h=GPUShaderStage.VERTEX,g=e.createBindGroupLayout({label:`landmarks`,entries:[{binding:0,visibility:m,texture:{sampleType:`depth`}},{binding:1,visibility:m,sampler:{type:`comparison`}},{binding:2,visibility:m,buffer:{type:`uniform`}},{binding:3,visibility:m|h,buffer:{type:`uniform`}}]}),_=new Float32Array(4),v=e.createBuffer({label:`landmarks-u`,size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),y=e.createBindGroup({label:`landmarks`,layout:g,entries:[{binding:0,resource:a.view},{binding:1,resource:a.sampler},{binding:2,resource:{buffer:a.buffer}},{binding:3,resource:{buffer:v}}]}),b=e.createPipelineLayout({bindGroupLayouts:[n,i.skyBGL,g]}),x=[{arrayStride:F,attributes:[{shaderLocation:0,offset:0,format:`float32x3`},{shaderLocation:1,offset:12,format:`float32x3`},{shaderLocation:2,offset:24,format:`float32x4`},{shaderLocation:3,offset:40,format:`float32x4`},{shaderLocation:4,offset:56,format:`float32x2`}]}],S=t.shader(`landmarks`,J(r,!1)),C=t.shader(`landmarks-blend`,J(r,!0,f));t.add(`landmarks`,{layout:b,vertex:{module:S,entryPoint:`vs`,buffers:x},fragment:{module:S,entryPoint:`fs`,targets:[s]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:l,depthWriteEnabled:!0,depthCompare:`greater`},multisample:{count:c}});let w={color:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`},alpha:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`}};t.add(`landmarks-blend`,{layout:b,vertex:{module:C,entryPoint:`vs`,buffers:x},fragment:{module:C,entryPoint:`fs`,targets:[{...s,blend:w}]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:l,depthWriteEnabled:!1,depthCompare:`greater`},multisample:{count:c}});let T=f?null:e.createBindGroupLayout({label:`landmarks-cast`,entries:[{binding:0,visibility:h,buffer:{type:`uniform`}}]});if(T){let i=t.shader(`landmarks-cast`,`${r}\n@group(0) @binding(0) var<uniform> F: Frame;\n${o}\n@group(1) @binding(0) var<uniform> SH: Shadow;\n@vertex fn vs(@location(0) p: vec3f) -> @builtin(position) vec4f { return SH.vp * vec4f(p, 1.0); }`);t.add(`landmarks-cast`,{layout:e.createPipelineLayout({bindGroupLayouts:[n,T]}),vertex:{module:i,entryPoint:`vs`,buffers:[{arrayStride:F,attributes:[{shaderLocation:0,offset:0,format:`float32x3`}]}]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:`depth32float`,depthWriteEnabled:!0,depthCompare:`less`}})}let E=null,D={ready:!1,bytes:0,verts:0,triangles:0,flags:0,samples:0,loadMs:null,drawn:0,parts:null,trees:0,lite:f},O=null,k=null,A=null,M=null,L=null,z=null,B=null,V=null,U=null,W=performance.now();function G(e,t=Uint16Array){let n=0,r=0;for(let t of Object.values(e))for(let e of t)n+=e.pos.length/3,r+=e.idx.length;let i=new Float32Array(n*P),a=new t(Math.ceil(r/2)*2),o={},s=0,c=0;for(let[t,n]of Object.entries(e)){let e=c;for(let e of n){let t=I(e.a),n=I(e.b??e.a),r=s;for(let r=0;r<e.pos.length/3;r++,s++){let a=s*P,o=e.ao?e.ao[r]:1;i[a]=e.pos[3*r],i[a+1]=e.pos[3*r+1],i[a+2]=e.pos[3*r+2],i[a+3]=e.nrm[3*r],i[a+4]=e.nrm[3*r+1],i[a+5]=e.nrm[3*r+2],i[a+6]=t[0]*o,i[a+7]=t[1]*o,i[a+8]=t[2]*o,i[a+9]=e.kind,i[a+10]=n[0]*o,i[a+11]=n[1]*o,i[a+12]=n[2]*o,i[a+13]=e.rough,i[a+14]=e.uv?e.uv[2*r]:0,i[a+15]=e.uv?e.uv[2*r+1]:0}for(let t of e.idx)a[c++]=r+t}o[t]={first:e,count:c-e}}return{V:i,I:a,nv:n,ni:r,ranges:o}}function K(t){let n=R(t,{lite:f}),r=n.filter(e=>e.kind!==3&&e.kind!==4),{V:i,I:a,nv:o,ni:s,ranges:c}=G({ruin:r.filter(e=>e.who===`ruin`),solid:r.filter(e=>e.who!==`ruin`),poles:t.poles,blend:n.filter(e=>e.kind===3||e.kind===4)});if(B=c,o>65535)throw Error(`landmarks: ${o} vertices`);O=e.createBuffer({label:`landmarks-verts`,size:i.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}),e.queue.writeBuffer(O,0,i),k=e.createBuffer({label:`landmarks-index`,size:a.byteLength,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST}),e.queue.writeBuffer(k,0,a),z=t.flags.sites,L=j({sites:z,wind:{sample:(e,t,n)=>U.sample(e,t,n)},seed:d}),M=new Float32Array(L.positions.length/3*P),z.forEach((e,t)=>{let n=I(e.col);for(let e=0;e<L.per;e++){let r=(t*L.per+e)*P;M[r+6]=n[0],M[r+7]=n[1],M[r+8]=n[2],M[r+9]=0,M[r+10]=n[0],M[r+11]=n[1],M[r+12]=n[2],M[r+13]=.9}}),A=e.createBuffer({label:`landmarks-cloth`,size:M.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});let l=new Uint16Array(Math.ceil(L.index.length/2)*2);if(l.set(L.index),B.cloth={count:L.index.length,ibuf:e.createBuffer({label:`landmarks-cloth-index`,size:l.byteLength,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST})},e.queue.writeBuffer(B.cloth.ibuf,0,l),p){let e=[...t.trees??[]];if(!f)for(let[t,n,r,i,a]of[[8,4,7.5,1.62,2],[10,2,4.5,1.32,0],[6,8,11,1.97,1],[-4,8,5.2,1.3,2],[-6,12,10,2.1,0],[-7,5,3.2,1.1,4],[11,-6,8.6,2,2],[15,-10,5.2,1.55,3],[7,-9,3.7,.98,0],[-10,-7,3.1,.94,2]])e.push({x:t,z:n,h:r,r:i,layer:a,fixed:!0});if(e.length){let t=e.map(e=>e.x),n=e.map(e=>e.z);p({x0:Math.min(...t)-30,z0:Math.min(...n)-30,x1:Math.max(...t)+30,z1:Math.max(...n)+30,recs:e}),D.trees=e.length}}Object.assign(D,{ready:!0,verts:o,triangles:s/3,flags:z.length,parts:Object.fromEntries(Object.entries(B).map(([e,t])=>[e,t.count/3])),loadMs:+(performance.now()-W).toFixed(1)})}function q(){return V??=(async()=>{let e=await fetch(N.href);if(!e.ok)throw Error(`landmarks: ${e.status}`);let t=await e.text();D.bytes=t.length,K(JSON.parse(t))})().catch(e=>{u.push(`landmarks: ${e?.message??e}`)})}let Y=new Map,X=!1;function Z(n,{hide:r=null,key:i=`tea`,live:o=!1,cast:s=!1,visible:c=null}={}){let{V:l,I:u,nv:d,ni:f,ranges:p}=G({extra:n.filter(e=>e.kind!==H.kind),blend:n.filter(e=>e.kind===H.kind)},Uint32Array),m=e.createBuffer({label:`landmarks-${i}-verts`,size:l.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});e.queue.writeBuffer(m,0,l);let h=e.createBuffer({label:`landmarks-${i}-index`,size:u.byteLength,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST});e.queue.writeBuffer(h,0,u);let g=Y.get(i);g?.vbuf.destroy(),g?.ibuf.destroy(),Y.set(i,{vbuf:m,ibuf:h,count:p.extra.count,blend:p.blend,visible:c,cast:s&&!!T}),s&&T&&!E&&(E=e.createBindGroup({label:`landmarks-cast`,layout:T,entries:[{binding:0,resource:{buffer:a.buffer}}]}),a.addCaster({draw(e,n){e.setPipeline(t.get(`landmarks-cast`)),e.setBindGroup(1,E);for(let t of Y.values())t.cast&&(!t.visible||t.visible())&&(e.setVertexBuffer(0,t.vbuf),e.setIndexBuffer(t.ibuf,`uint32`),e.drawIndexed(t.count),n.calls++)}})),r===`ruin`&&(X=!0);let _={verts:d,triangles:f/3,bytes:l.byteLength+u.byteLength,hides:r};return(D.extras??={})[i]=_,o?{..._,write:t=>{t(l,P),e.queue.writeBuffer(m,0,l)}}:_}let Q=!1;return{stats:D,load:q,prime:()=>q(),addParts:Z,get ruinHidden(){return X},hideRuin(e=!0){X=!!e},get flags(){return L},get sites(){return z},update({wind:t,windT:n,waveT:r,flagsOn:i=!0}){if(_[0]=r,e.queue.writeBuffer(v,0,_),Q=!!(L&&i&&t),!Q)return;U=t,L.update(n,r);let a=L.positions,o=L.normals;for(let e=0,t=a.length/3;e<t;e++){let t=e*P;M[t]=a[3*e],M[t+1]=a[3*e+1],M[t+2]=a[3*e+2],M[t+3]=o[3*e],M[t+4]=o[3*e+1],M[t+5]=o[3*e+2]}e.queue.writeBuffer(A,0,M),D.samples=L.samples},draw(e,n,{flags:r=!0}={}){if(!B)return;e.setBindGroup(1,i.skyBG),e.setBindGroup(2,y),e.setPipeline(t.get(`landmarks`)),e.setVertexBuffer(0,O),e.setIndexBuffer(k,`uint16`);let a=X?B.solid:B.ruin,o=X?B.solid.count:B.ruin.count+B.solid.count;e.drawIndexed(o,1,a.first),n.calls++,n.triangles+=o/3,r&&Q&&(e.drawIndexed(B.poles.count,1,B.poles.first),n.calls++,n.triangles+=B.poles.count/3,e.setVertexBuffer(0,A),e.setIndexBuffer(B.cloth.ibuf,`uint16`),e.drawIndexed(B.cloth.count),n.calls++,n.triangles+=B.cloth.count/3);for(let t of Y.values())(!t.visible||t.visible())&&(e.setVertexBuffer(0,t.vbuf),e.setIndexBuffer(t.ibuf,`uint32`),e.drawIndexed(t.count),n.calls++,n.triangles+=t.count/3)},drawBlend(e,n){if(B){e.setBindGroup(1,i.skyBG),e.setBindGroup(2,y),e.setPipeline(t.get(`landmarks-blend`)),B.blend.count&&(e.setVertexBuffer(0,O),e.setIndexBuffer(k,`uint16`),e.drawIndexed(B.blend.count,1,B.blend.first),n.calls++,n.triangles+=B.blend.count/3);for(let t of Y.values())t.blend.count&&(!t.visible||t.visible())&&(e.setVertexBuffer(0,t.vbuf),e.setIndexBuffer(t.ibuf,`uint32`),e.drawIndexed(t.blend.count,1,t.blend.first),n.calls++,n.triangles+=t.blend.count/3)}}}}export{C as a,y as c,b as d,p as f,S as i,v as l,L as n,w as o,Y as r,m as s,H as t,x as u};