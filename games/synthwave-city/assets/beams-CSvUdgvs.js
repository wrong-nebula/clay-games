import{l as D,m as N,C as P,w as q,T as H,n as x,a as Q,L as ee,g as te,O as G,Z as ae,o as oe,p as _,M as ne,q as se,I as Z,B as C,R as j}from"./index-cAHaPUDp.js";import{S as B,a as K}from"./glsl-D42mjVMz.js";const L={searchlight:0,pillar:1,laser:2},M=Math.PI/180,w=Math.PI*2,I={searchlight:{length:[600,1500],endRadius:[10,64],tilt:[20*M,60*M],beams:[1,3]},pillar:{length:[1500,3e3],radius:[3,11]},laser:{length:[1200,2600],beams:[5,9]}},y={origin:3,shape:4,look:4,tilt:4,azim:4,fan:4,roll:4},ie={searchlight:640,plazaPillar:240,laser:650};function re(e,a){return ie[e]/Math.sqrt(x(a,.05,1))}const W=()=>({origin:[],shape:[],look:[],tilt:[],azim:[],fan:[],roll:[]});function $(e){return{count:e.origin.length/y.origin,origin:new Float32Array(e.origin),shape:new Float32Array(e.shape),look:new Float32Array(e.look),tilt:new Float32Array(e.tilt),azim:new Float32Array(e.azim),fan:new Float32Array(e.fan),roll:new Float32Array(e.roll)}}function m(e){return Math.max(1,Math.round(ee/e))}const T=e=>e.chance(.5)?1:-1;function z(e,a,l){return D(N(e,Math.floor(a.seed*4294967296),l))}const E=e=>Math.floor(e/P);function X(e){return e.y<5}function Y(e){return e.y>5}function R(e,a){const[l,o]=I.searchlight.tilt,t=e.range(33,47)*M,h=Math.min(t-l,o-t)-.5*M,i=e.range(.45,1)*h;return{tiltMid:t,tiltAmp:i,tiltCycles:m(e.range(16,44)),tiltPhase:e.range(0,w),turns:e.chance(a)?T(e)*m(e.range(55,150)):0}}function le(e,a,l){const o=I.searchlight,t=z(l,a,1),h=x(a.w,o.length[0],o.length[1]),i=(n,f,r,p,d,b,g)=>{const k=t.range(1.4,2.2),v=t.range(.022,.04),A=x(k+h*v,o.endRadius[0],o.endRadius[1]);e.origin.push(a.x,a.y,a.z),e.shape.push(h,k,A,L.searchlight),e.look.push(a.color,t.next(),g*t.range(.85,1.15),0),e.tilt.push(n.tiltMid,n.tiltAmp,n.tiltCycles,n.tiltPhase+b),e.azim.push(f,n.turns,r,p),e.fan.push(0,0,0,0),e.roll.push(0,0,d,1)};if(X(a)){const n=E(a.x),f=E(a.z),r=D(N(l,n,f,77)),p=R(r,1),d=(n+.5)*P,b=(f+.5)*P,g=Math.atan2(a.z-b,a.x-d);i(p,g,.22,m(r.range(20,40)),g,g*.35,1);return}const s=x(Math.round(a.h),o.beams[0],o.beams[1]),c=a.yaw;if(s===1){const n=R(t,.5),f=n.turns===0?t.range(.6,1.3):t.range(.1,.3);i(n,c,f,m(t.range(26,60)),t.range(0,w),0,1)}else if(s===2){const n=R(t,.35),f=m(t.range(22,48)),r=t.range(0,w);if(t.chance(.6)){const p=t.range(.55,1.1);i(n,c,p,f,r,0,.85),i(n,c,-p,f,r,.4,.85)}else{const p=n.turns===0?{...n,turns:T(t)*m(t.range(60,130))}:n;i(p,c,.12,f,r,0,.85),i(p,c+Math.PI,.12,f,r,0,.85)}}else{const n=R(t,1),f=m(t.range(24,50)),r=t.range(0,w);for(let p=0;p<3;p++)i(n,c+p*w/3,.1,f,r,p*.7,.75)}}function ce(e,a,l){const o=I.pillar,t=z(l,a,2),h=x(a.w,o.radius[0],o.radius[1]),i=Y(a);e.origin.push(a.x,a.y,a.z),e.shape.push(x(a.h,o.length[0],o.length[1]),h,h,L.pillar),e.look.push(a.color,t.next(),i?1.3:.65,0),e.tilt.push(0,0,0,0),e.azim.push(0,0,0,0),e.fan.push(0,0,0,0),e.roll.push(0,0,0,1)}function he(e,a,l){const o=I.laser,t=z(l,a,3),h=x(Math.round(a.h),o.beams[0],o.beams[1]),i=x(a.w,o.length[0],o.length[1]),s=t.range(24,35)*M,c=t.range(4,10)*M,n=m(t.range(28,70)),f=t.range(0,w),r=T(t)*m(t.range(80,200)),p=t.range(.5,.75),d=Math.min(t.range(.25,.45),p-.12),b=m(t.range(9,22)),g=t.range(0,w),k=t.range(0,w),v=t.chance(.7)?T(t)*m(t.range(90,240)):0,A=t.range(.15,.24),O=t.range(.85,1.1);for(let u=0;u<h;u++)e.origin.push(a.x,a.y,a.z),e.shape.push(i,A,A,L.laser),e.look.push(a.color,t.next(),O,u/(h-1)-.5),e.tilt.push(s,c,n,f),e.azim.push(a.yaw,r,0,0),e.fan.push(p,d,b,g),e.roll.push(k,v,0,1/h)}function fe(e,a,l){const o=new Array(e.length).fill(!1),t={searchlight:[],plazaPillar:[],laser:[]},h=new Map;for(let i=0;i<e.length;i++){const s=e[i];if(s.kind==="pillar")Y(s)?o[i]=!0:t.plazaPillar.push({x:s.x,z:s.z,rank:z(l,s,0).next(),members:[i]});else if(s.kind==="laser")t.laser.push({x:s.x,z:s.z,rank:z(l,s,0).next(),members:[i]});else if(s.kind==="searchlight"){if(!X(s)){t.searchlight.push({x:s.x,z:s.z,rank:.5+.5*z(l,s,0).next(),members:[i]});continue}const c=E(s.x),n=E(s.z),f=n*Q+c;let r=h.get(f);r||(r={x:(c+.5)*P,z:(n+.5)*P,rank:.5*D(N(l,c,n,78)).next(),members:[]},h.set(f,r),t.searchlight.push(r)),r.members.push(i)}}for(const i of Object.keys(t)){const s=re(i,a),c=[];for(const n of t[i].sort((f,r)=>f.rank-r.rank))if(c.every(r=>Math.hypot(q(n.x,r.x,H),q(n.z,r.z,H))>=s)){c.push(n);for(const r of n.members)o[r]=!0}}return o}function pe(e,a,l){const o=W(),t=W(),h={searchlight:0,pillar:0,laser:0},i=fe(e,a,l);for(let s=0;s<e.length;s++){const c=e[s];i[s]&&(c.kind==="searchlight"?(le(o,c,l),h.searchlight++):c.kind==="pillar"?(ce(t,c,l),h.pillar++):c.kind==="laser"&&(he(o,c,l),h.laser++))}return{sky:$(o),pillars:$(t),sites:h}}const de=8,me=4,F=`
#define BM_SEARCHLIGHT ${L.searchlight}.0
#define BM_PILLAR ${L.pillar}.0
#define BM_LASER ${L.laser}.0
#define BM_PILLAR_HALO ${de}.0
#define BM_LASER_GLOW ${me}.0
`,J=`
attribute vec3 aOrigin;
attribute vec4 aShape;
attribute vec4 aLook;
attribute vec4 aTilt;
attribute vec4 aAzim;
attribute vec4 aFan;
attribute vec4 aRoll;

float bm_wave(float cyclesPerLoop, float phase) {
  return sin(SC_TAU * fract(cyclesPerLoop * uLoop) + phase);
}
vec3 bm_dir() {
  float th = aTilt.x + aTilt.y * bm_wave(aTilt.z, aTilt.w);
  float ph = aAzim.x + SC_TAU * fract(aAzim.y * uLoop) + aAzim.z * bm_wave(aAzim.w, aRoll.z);
  float st = sin(th), ct = cos(th), sp = sin(ph), cp = cos(ph);
  vec3 c = vec3(st * cp, ct, st * sp);
  // Two unit vectors across c; neither degenerates when c is vertical.
  vec3 e1 = vec3(-sp, 0.0, cp);
  vec3 e2 = vec3(ct * cp, -st, ct * sp);
  float a = aLook.w * (aFan.x + aFan.y * bm_wave(aFan.z, aFan.w));
  float ro = aRoll.x + SC_TAU * fract(aRoll.y * uLoop);
  vec3 u = cos(ro) * e1 + sin(ro) * e2;
  return cos(a) * c + sin(a) * u;
}
`,ge=B+K+F+J+`
// position.x: -1..1 across the ribbon. position.y: 0..1 along it.
varying vec3 vP;
varying vec4 vCoord;     // x across, y along, z thin-line compensation, w view gain
flat varying vec4 vShape;
flat varying vec4 vLook;

void main() {
  float kind = aShape.w;
  float t = position.y;
  vec3 dir = bm_dir();
  // The anchor is the emitter, so the whole beam wraps and sinks as one object.
  vec3 p0 = sc_place(aOrigin, vec3(0.0));
  vec3 p1 = sc_place(aOrigin, dir * aShape.x);
  vec3 d = p1 - p0;
  float dl = length(d);
  vec3 axis = dl > 1e-3 ? d / dl : vec3(0.0, 1.0, 0.0);
  vec3 pt = mix(p0, p1, t);

  float r = mix(aShape.y, aShape.z, t);
  float w = r * (kind == BM_PILLAR ? BM_PILLAR_HALO : kind == BM_LASER ? BM_LASER_GLOW : 1.0);
  // Never thinner than a pixel or so: widen the ribbon and dim it by the same factor instead.
  float wPix = sc_minSize(pt, w, kind == BM_LASER ? 1.3 : 1.25);
  vec3 p = sc_axisBillboard(pt, axis, position.x, wPix);

  // Seen nearly end-on the ribbon degenerates, so it fades there and the flare takes over. A
  // little before that, the longer path through the beam makes it brighter.
  vec3 toCam = normalize(vec3(0.0, cameraPosition.y, 0.0) - pt);
  float sinA = length(cross(axis, toCam));
  float gain = sc_axisFacing(pt, axis) * (1.0 + 0.5 * (1.0 - smoothstep(0.3, 0.95, sinA)));

  vP = p;
  vCoord = vec4(position.x, t, w / wPix, gain);
  vShape = aShape;
  vLook = aLook;
  gl_Position = sc_project(p);
}
`,ue=B+F+`
varying vec3 vP;
varying vec4 vCoord;
flat varying vec4 vShape;
flat varying vec4 vLook;

// Rare bright motes drifting along the beam: a few cells of a grid in beam space hold a twinkling
// dot. They fade out before a dot gets smaller than a couple of pixels, where they would only be
// grain.
float bm_motes(float s, float x, float seed, float cell, float lanes, float speed, float rarity, float fs) {
  vec2 g = vec2(s / cell - uTime * speed, (x * 0.5 + 0.5) * lanes);
  vec2 id = floor(g);
  vec2 f = fract(g) - 0.5;
  vec3 h = sc_hash33(vec3(id, seed));
  vec2 c = (h.yz - 0.5) * 0.5;
  float on = step(rarity, h.x);
  float tw = 0.5 + 0.5 * sin(uTime * (2.0 + 9.0 * h.y) + h.z * SC_TAU);
  vec2 q = f - c;
  return on * exp(-dot(q, q) * 70.0) * tw * tw * sc_detail(cell * 0.2, fs);
}

void main() {
  float len = vShape.x;
  float kind = vShape.w;
  // With multisampling a varying is extrapolated to sample points outside its triangle, and on a
  // ribbon seen nearly end-on that can be far outside: clamp, or r below goes negative and pow
  // returns NaN, which bloom then smears into a black block.
  float x = clamp(vCoord.x, -1.0, 1.0);
  float t = clamp(vCoord.y, 0.0, 1.0);
  float s = t * len;
  // Derivatives first, before anything branches on per-pixel data.
  float fs = fwidth(s);

  float seed = floor(vLook.y * 4096.0);
  vec3 tint = sc_neon(vLook.x);
  float edge = max(1.0 - x * x, 0.0);
  float r = mix(vShape.y, vShape.z, t);
  vec3 col;

  if (kind == BM_PILLAR) {
    // A column: a hot thread down the middle, a core about a radius wide, a glow a few radii wide
    // and a faint halo; bands of brightness rising slowly, a pulse climbing it once a bar, and a
    // swell on every beat. The thread keeps it reading as a shaft when the viewer is close.
    float u = x * BM_PILLAR_HALO;
    float core = exp(-u * u * 0.4);
    float hot = exp(-u * u * 6.0);
    float mid = exp(-u * u * 0.06);
    float halo = edge * edge * edge;
    float along = exp(-1.3 * t) * (1.0 - smoothstep(0.5, 1.0, t)) * smoothstep(0.0, 0.004, t);
    float bands = 0.74 + 0.26 * sin(SC_TAU * (s / 230.0 - uTime * 0.105));
    bands *= 0.86 + 0.14 * sin(SC_TAU * (s / 61.0 - uTime * 0.41 + fract(seed * 0.618)));
    bands = mix(0.74, bands, sc_detail(61.0, fs));
    // The second coordinate also creeps along the beam, so the lattice of the noise never lines up
    // with it and the haze does not read as evenly spaced beads.
    float haze = sc_fbm(vec2(s / 90.0 - uTime * 0.9, s / 370.0 + u * 0.3 + seed));
    float rays = sc_noise(vec2(u * 1.2 + seed * 0.61, uTime * 0.45 + s * 0.002));
    float shimmer = (0.45 + 1.1 * haze) * (0.75 + 0.5 * rays);
    float dPulse = (t - uBeat.y) * 14.0;
    float pulse = exp(-dPulse * dPulse) * 0.6 * uMotion;
    float beat = 1.0 + 0.3 * uBeat.x * uMotion;
    float motes = bm_motes(s, x, seed, 14.0, 9.0, 1.6, 0.95, fs) * edge;
    float body = (1.5 * hot + 1.5 * core + 0.6 * mid * edge + 0.1 * halo) * bands * shimmer * beat;
    body += (core + 0.3 * mid * edge) * pulse + motes * 2.2;
    col = mix(tint, vec3(1.0), 0.2 * core + 0.3 * hot) * body * along;
  } else if (kind == BM_LASER) {
    // A hair line: a narrow gaussian across the ribbon, nearly constant along it, with a faint
    // sparkle running outwards.
    float core = exp(-x * x * 5.5) * edge;
    float along = mix(1.0, 0.5, t) * (1.0 - smoothstep(0.6, 1.0, t)) * smoothstep(0.0, 0.002, t);
    float run = s / 3.0 - uTime * 26.0;
    float spark = sc_noise(vec2(run, seed));
    spark = spark * spark * spark * spark * 4.0 * sc_detail(3.0, fs);
    float flick = 1.0 - 0.18 * uMotion * sc_noise(vec2(uTime * 6.0, seed));
    float body = core * (1.5 + 1.6 * spark) * flick;
    col = mix(tint, vec3(1.0), 0.25 * core) * body * along;
  } else {
    // A searchlight: the chord through a soft cone, plus a tighter core. It thins out as it
    // widens. Long rays waver across it and haze drifts up it, which is the shimmer.
    float body = edge * sqrt(edge);
    float core = exp(-x * x * 9.0);
    float along = pow(vShape.y / r, 0.6) * exp(-1.9 * t) * (1.0 - smoothstep(0.55, 1.0, t)) * smoothstep(0.0, 0.003, t);
    float rays = 0.6 * sc_noise(vec2(x * 3.0 + seed, uTime * 0.35 + s * 0.0025))
               + 0.4 * sc_noise(vec2(x * 7.0 - seed, uTime * 0.8 - s * 0.006));
    float puffs = sc_fbm(vec2(s / 70.0 - uTime * 0.6, s / 290.0 + x * 0.9 + seed * 0.37));
    float shimmer = (0.35 + 1.3 * rays) * (0.15 + 1.7 * puffs);
    float motes = bm_motes(s, x, seed, 10.0, 4.0, 1.0, 0.9, fs) * edge;
    float light = (0.9 * body + 0.9 * core) * shimmer + motes * 6.0;
    col = mix(tint, vec3(1.0), 0.35 * core) * light * along;
  }

  // Close to the camera a ribbon is no longer a fair stand-in for a volume (and it twists hard to
  // keep facing the viewer), so a beam fades out as the viewer flies into it.
  float dist = length(vP - vec3(0.0, cameraPosition.y, 0.0));
  float nearFade = smoothstep(1.5 * r, 6.0 * r + 15.0, dist);

  col *= vLook.z * clamp(vCoord.z, 0.0, 1.0) * clamp(vCoord.w, 0.0, 1.5) * nearFade * uGlow;
  col *= 1.0 - sc_fogAmount(vP);
  gl_FragColor = vec4(col, 1.0);
}
`,ve=B+K+F+J+`
// position.xy: the corner of a camera-facing sprite, -1..1.
varying vec2 vCorner;
varying vec3 vP;
flat varying vec4 vLook;     // palette index, seed, intensity, kind
flat varying vec2 vGain;     // x: brightness, y: glint (the beam is pointing at the viewer)

void main() {
  float kind = aShape.w;
  vec3 dir = bm_dir();
  vec2 rel = sc_wrap(aOrigin.xz);
  float alive = sc_farFade(rel);
  vec3 centre = sc_place(aOrigin, vec3(0.0));
  vec3 toCam = vec3(0.0, cameraPosition.y, 0.0) - centre;
  float dist = max(length(toCam), 1e-3);
  toCam /= dist;

  // How squarely the beam points at the viewer: a searchlight glints as it sweeps past.
  float glint = kind == BM_PILLAR ? 0.0 : pow(max(dot(dir, toCam), 0.0), kind == BM_LASER ? 220.0 : 28.0);

  float size = kind == BM_PILLAR ? aShape.y * 13.0 : kind == BM_LASER ? 3.5 : 7.0 + 14.0 * glint;
  float sizePix = sc_minSize(centre, size, kind == BM_PILLAR ? 6.0 : 3.0);
  // Lift the sprite towards the viewer so the roof it stands on does not slice it in half.
  centre += toCam * min(min(sizePix, 8.0), dist * 0.5);
  vec3 p = sc_sprite(centre, position.xy, sizePix * alive);

  float thin = size / sizePix;
  vCorner = position.xy;
  vP = p;
  vLook = vec4(aLook.x, aLook.y, aLook.z, kind);
  vGain = vec2(thin * thin * alive * aRoll.w, glint);
  gl_Position = sc_project(p);
}
`,ye=B+F+`
varying vec2 vCorner;
varying vec3 vP;
flat varying vec4 vLook;
flat varying vec2 vGain;

void main() {
  float kind = vLook.w;
  float seed = floor(vLook.y * 4096.0);
  vec3 tint = sc_neon(vLook.x);
  float d = length(vCorner);
  float rim = max(1.0 - d, 0.0);
  float glow = rim * rim * rim;
  // A thin horizontal streak, the anamorphic flare of the era. Never thinner than a pixel.
  float sw = max(0.033, fwidth(vCorner.y));
  float sy = vCorner.y / sw;
  float streak = exp(-sy * sy) * (0.033 / sw) * rim * rim;
  float flick = 1.0 - 0.2 * uMotion * sc_noise(vec2(uTime * 5.0, seed));
  vec3 col;
  if (kind == BM_PILLAR) {
    float core = exp(-d * d * 150.0);
    float beat = 1.0 + 0.35 * uBeat.x * uMotion;
    col = mix(tint, vec3(1.0), 0.5) * core * 7.0 + tint * (glow * 0.34 + streak * 0.5) * beat;
  } else if (kind == BM_LASER) {
    float core = exp(-d * d * 30.0);
    col = mix(tint, vec3(1.0), 0.4) * core * (4.0 + 20.0 * vGain.y) + tint * glow * 0.5;
  } else {
    float core = exp(-d * d * 45.0);
    col = mix(tint, vec3(1.0), 0.5) * core * (4.5 + 5.0 * vGain.y) + tint * (glow * 0.35 + streak * (0.3 + 1.5 * vGain.y));
  }
  col *= vLook.z * vGain.x * flick * uGlow;
  col *= 1.0 - sc_fogAmount(vP);
  gl_FragColor = vec4(col, 1.0);
}
`,S=16;function we(){const e=new Z,a=new Float32Array((S+1)*2*3),l=new Uint16Array(S*6);for(let o=0;o<=S;o++){const t=o/S,h=t*(.4+.6*t);a.set([-1,h,0,1,h,0],o*6)}for(let o=0;o<S;o++){const t=o*2;l.set([t,t+1,t+2,t+2,t+1,t+3],o*6)}return e.setAttribute("position",new C(a,3)),e.setIndex(new C(l,1)),e}function xe(){const e=new Z;return e.setAttribute("position",new C(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),e.setIndex(new C(new Uint16Array([0,1,2,2,1,3]),1)),e}function be(e){return{aOrigin:new _(e.origin,y.origin),aShape:new _(e.shape,y.shape),aLook:new _(e.look,y.look),aTilt:new _(e.tilt,y.tilt),aAzim:new _(e.azim,y.azim),aFan:new _(e.fan,y.fan),aRoll:new _(e.roll,y.roll)}}function V(e,a,l){return new te({vertexShader:e,fragmentShader:a,uniforms:{...l},transparent:!0,depthTest:!0,depthWrite:!1,blending:oe,blendSrc:G,blendDst:G,blendSrcAlpha:ae,blendDstAlpha:G})}function Ae(){let e=null;return{id:"beams",init(a){const{scene:l,uniforms:o,plan:t,quality:h,seed:i}=a,s=pe(t.sites,h.density,i),c=[],n=[],f=V(ge,ue,o),r=V(ve,ye,o);c.push(f,r);const p=(d,b)=>{if(d.count===0)return;const g=be(d),k=(v,A,O)=>{for(const U of Object.keys(g))v.setAttribute(U,g[U]);v.instanceCount=d.count;const u=new ne(v,A);u.frustumCulled=!1,u.matrixAutoUpdate=!1,u.renderOrder=O,b||u.layers.set(se),l.add(u),n.push(u),c.push(v)};k(we(),f,j.beams),k(xe(),r,j.sprites)};p(s.sky,!1),p(s.pillars,!0),e=()=>{for(const d of n)l.remove(d);for(const d of c)d.dispose()}},update(a){},dispose(){e?.(),e=null}}}export{Ae as createLayer};
