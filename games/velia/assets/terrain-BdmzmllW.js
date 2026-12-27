const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./format-vJOLm9hG.js","./format-Cwo_ztcD.js"])))=>i.map(i=>d[i]);
import{t as e}from"./current-CsqC5KQ-.js";import{a as t,i as n,r}from"./math-CNYu5XaC.js";import{t as i}from"./preload-helper-CRzLMJPS.js";import{s as a}from"./loadMarks-DFbCyEBW.js";import{r as o}from"./night-Bn8TCJQg.js";import{n as s,t as c}from"./levels-7pJvPWaT.js";import"./format-Cwo_ztcD.js";import{o as l,s as u}from"./water-spectrum-OysKleic.js";import{D as d,S as f,T as p,a as m,c as h,i as g,k as _,n as v,o as y,r as b,t as x,tt as S,u as C,w}from"./sky-gQhDnwh9.js";import{A as ee,Ct as T,I as E,K as D,N as O,S as te,St as ne,T as k,W as re,p as A,u as ie,wt as ae}from"./bed-D7NnRkaF.js";import{o as oe}from"./regions-C8xDcBcy.js";import{t as se}from"./flightCourses-DHhYmbd3.js";var ce=Object.freeze({origin:-65536,size:131072,levels:11,leaf:128,N:64,cell:256,cells:512,range0:256,morph:.86,maxInstances:4096,floorCut:-60}),le=ce.N/2,j=e=>ce.leaf*2**e,ue=e=>j(e)/ce.N,de=(e,t=ce.range0)=>t*2**e;function fe(e=ce){let t=e.cells,n=Math.log2(t)+1,r=new Float32Array(t*t*2);for(let e=0;e<t*t;e++)r[2*e]=1/0,r[2*e+1]=-1/0;let i=Array.from({length:n},(e,n)=>{let r=t>>n,i=new Float32Array(r*r*2);for(let e=0;e<r*r;e++)i[2*e]=1/0,i[2*e+1]=-1/0;return i});function a({cx0:e,cz0:a,cw:o,ch:s,mm:c}){let l=t,u=t,d=-1,f=-1;for(let n=0;n<s;n++)for(let i=0;i<o;i++){let s=e+i,p=a+n;if(s<0||p<0||s>=t||p>=t)continue;let m=2*(n*o+i),h=2*(p*t+s);c[m]<=c[m+1]&&(c[m]<r[h]&&(r[h]=c[m]),c[m+1]>r[h+1]&&(r[h+1]=c[m+1]),s<l&&(l=s),p<u&&(u=p),s>d&&(d=s),p>f&&(f=p))}if(d<0)return;let p=Math.max(0,l-1),m=Math.max(0,u-1),h=Math.min(t-1,d+1),g=Math.min(t-1,f+1),_=i[0];for(let e=m;e<=g;e++)for(let n=p;n<=h;n++){let i=1/0,a=-1/0;for(let o=-1;o<=1;o++)for(let s=-1;s<=1;s++){let c=n+s,l=e+o;if(c<0||l<0||c>=t||l>=t)continue;let u=2*(l*t+c);r[u]<i&&(i=r[u]),r[u+1]>a&&(a=r[u+1])}let o=2*(e*t+n);_[o]=i,_[o+1]=a}let v=p,y=m,b=h,x=g;for(let e=1;e<n;e++){let n=t>>e,r=i[e-1],a=i[e],o=n*2;v>>=1,y>>=1,b>>=1,x>>=1;for(let e=y;e<=x;e++)for(let t=v;t<=b;t++){let i=1/0,s=-1/0;for(let n=0;n<2;n++)for(let a=0;a<2;a++){let c=2*((2*e+n)*o+2*t+a);r[c]<i&&(i=r[c]),r[c+1]>s&&(s=r[c+1])}let c=2*(e*n+t);a[c]=i,a[c+1]=s}}}function o(e,n,r,a){let o=e-1,s=n,c=r;e===0&&(o=0,s=n>>1,c=r>>1);let l=t>>o,u=2*(c*l+s),d=i[o];return a[0]=d[u],a[1]=d[u+1],a}return{merge:a,node:o,pyramid:i,raw:r}}function pe(e,t=new Float64Array(20)){let n=(t,n)=>e[n*4+t],r=(e,r,i,a)=>{let o=n(3,0)+r*n(i,0),s=n(3,1)+r*n(i,1),c=n(3,2)+r*n(i,2),l=n(3,3)+r*n(i,3),u=Math.hypot(o,s,c)||1;t[e*4]=o/u,t[e*4+1]=s/u,t[e*4+2]=c/u,t[e*4+3]=l/u};return r(0,1,0),r(1,-1,0),r(2,1,1),r(3,-1,1),r(4,-1,2),t}function me(e,t,n,r,i,a,o){for(let s=0;s<5;s++){let c=e[s*4],l=e[s*4+1],u=e[s*4+2],d=e[s*4+3];if(c*(c>0?i:t)+l*(l>0?a:n)+u*(u>0?o:r)+d<0)return!1}return!0}function he(e,{T:t=ce,range0:n=t.range0,maxInstances:r=t.maxInstances,floorCut:i=t.floorCut}={}){let a=new Float32Array(r*4),o=new Float64Array(t.levels);for(let e=0;e<t.levels;e++)o[e]=de(e,n)**2;let s=new Int32Array(t.levels),c=new Float64Array(2),l=new Float64Array(2),u=0,d=0,f=0,p=0,m=null,h=(e,t,n,r)=>{let i=f<e?e-f:f>n?f-n:0,a=p<t?t-p:p>r?p-r:0;return i*i+a*a};function g(n,o,c,f,p){let h=j(n),g=h/2,_=t.origin+o*h+f*g,v=t.origin+c*h+p*g,y,b;if(n>0?(e.node(n-1,2*o+f,2*c+p,l),y=l[0],b=l[1]):(e.node(0,o,c,l),y=l[0],b=l[1]),!(y<=b)||b<i||!me(m,_,y,v,_+g,b,v+g))return;if(u>=r){d++;return}let x=u*4;a[x]=_,a[x+1]=v,a[x+2]=n,a[x+3]=ue(n),u++,s[n]++}function _(e,t,n){for(let r=0;r<2;r++)for(let i=0;i<2;i++)g(e,t,n,i,r)}function v(n,r,a){e.node(n,r,a,c);let s=c[0],l=c[1];if(!(s<=l)||l<i)return!0;let u=j(n),d=t.origin+r*u,f=t.origin+a*u,p=h(d,f,d+u,f+u);if(p>o[n])return!1;if(!me(m,d,s,f,d+u,l,f+u))return!0;if(n===0||p>o[n-1])return _(n,r,a),!0;for(let e=0;e<2;e++)for(let t=0;t<2;t++)v(n-1,2*r+t,2*a+e)||g(n,r,a,t,e);return!0}return{inst:a,get count(){return u},get overflow(){return d},perLevel:s,select(e,n){u=0,d=0,s.fill(0),f=e[0],e[1],p=e[2],m=n;let r=t.levels-1;return v(r,0,0)||_(r,0,0),u}}}function ge(e={offset:-600,step:.05}){let t=s.length,n=new Float64Array(t),r=new Float64Array(t),i=new Float64Array(t),a=new Float64Array(t),o=new Int32Array(t),c=new Int32Array(t),l=Array(t).fill(null),u=Array(t).fill(null),d=-1;function f(e,t,n,r,i){r<0?r=0:r>t-1&&(r=t-1),i<0?i=0:i>n-1&&(i=n-1);let a=r|0,o=i|0;a>t-2&&(a=t-2),o>n-2&&(o=n-2);let s=r-a,c=i-o,l=o*t+a,u=e[l],d=e[l+1],f=e[l+t],p=e[l+t+1];return u+(d-u)*s+(f-u)*c+(u-d-f+p)*s*c}return{setSlot(e,s,f){n[e]=s.x0,r[e]=s.z0,i[e]=s.step,a[e]=1/s.step,o[e]=s.w,c[e]=s.h,l[e]=f,u[e]=s.variant??null,d=-1;for(let e=t-1;e>=0;e--)if(l[e]){d=e;break}},slot:e=>l[e]?{x0:n[e],z0:r[e],step:i[e],w:o[e],h:c[e],variant:u[e]}:null,get ready(){return d>=0},height(t,i){let s=0,u=1;for(let p=0;p<=d;p++){if(!l[p])continue;let m=(t-n[p])*a[p],h=(i-r[p])*a[p],g=o[p],_=c[p],v=Math.min(m,h,g-1-m,_-1-h);if(v<=0&&p<d)continue;let y=e.offset+e.step*f(l[p],g,_,m,h);if(v>=12||p===d)return s+u*y;let b=v/12,x=b*b*(3-2*b);s+=u*x*y,u*=1-x}return s},spacing(e,t){for(let s=0;s<=d;s++){if(!l[s])continue;let u=(e-n[s])*a[s],d=(t-r[s])*a[s];if(Math.min(u,d,o[s]-1-u,c[s]-1-d)>1)return i[s]}return d>=0?i[d]:1}}}Object.freeze({K:u});var _e=Object.freeze({wind:Object.freeze([3,12,1.6]),rain:1.5,storm:1.2}),M=Object.freeze({bubbles:Object.freeze([5,14]),gain:.54,gainTop:5,gainM:16,clear:Object.freeze([.16,.58,.9]),clearM:12,imgTop:.06,imgM:Object.freeze([2,15]),lobe0:1.22,lobe4:.3,bedAlb:Object.freeze([.42,.4,.33]),bedGlow:.6,up:.8,lobe:.3,layer:Object.freeze([1,3]),silt:.25,edge:.22,f0:.02,sunTight:900,sunWide:60,thru:Object.freeze([.3,.02,8])});Math.asin(1/ae)*180/Math.PI;var ve=`
const UM_W0 = ${M.bubbles[0].toFixed(3)}; const UM_W1 = ${M.bubbles[1].toFixed(3)}; const UM_WK = ${_e.wind[2].toFixed(3)};
const UM_RAIN = ${_e.rain.toFixed(3)}; const UM_STORM = ${_e.storm.toFixed(3)}; const UM_IMG = ${T.toFixed(4)};
const UM_L0 = ${M.layer[0].toFixed(2)}; const UM_L1 = ${M.layer[1].toFixed(2)}; const UM_SILT = ${M.silt.toFixed(3)};
const UM_NIGHT_BED = ${o.bedLight.toFixed(3)};
const UM_IMG0 = ${M.imgTop.toFixed(4)}; const UM_IMG_D0 = ${M.imgM[0].toFixed(1)}; const UM_IMG_D1 = ${M.imgM[1].toFixed(1)}; const UM_LOBE0 = ${M.lobe0.toFixed(3)}; const UM_LOBE4 = ${M.lobe4.toFixed(3)};
const UM_GAIN = ${M.gain.toFixed(3)}; const UM_GAIN0 = ${M.gainTop.toFixed(3)}; const UM_GAIN_M = ${M.gainM.toFixed(1)}; const UM_BED_ALB = vec3f(${M.bedAlb.map(e=>e.toFixed(3)).join(`, `)}); const UM_BED_GLOW = ${M.bedGlow.toFixed(3)}; const UM_CLEAR = vec3f(${M.clear.map(e=>e.toFixed(3)).join(`, `)}); const UM_CLEAR_M = ${M.clearM.toFixed(1)}; const UM_UP = ${M.up.toFixed(3)}; const UM_LOBE = ${M.lobe.toFixed(3)}; const UM_DSHARE = ${ne.toFixed(3)};
const UM_EDGE = ${M.edge.toFixed(3)}; const UM_F0 = ${M.f0.toFixed(3)}; const UM_THRU = vec3f(${M.thru.map(e=>e.toFixed(3)).join(`, `)});
// the eye's depth under the local surface (m; F.under.x), the scene drawn as from under the water (F.underK.x)
fn umEyeD() -> f32 { return max(F.under.x, 0.0); }
fn umSunDY() -> f32 { let s = normalize(F.sun.xyz); return sqrt(max(1.0 - (1.0 - s.y * s.y) / (NW * NW), 0.01)); }
fn umSunU() -> vec3f { let s = normalize(F.sun.xyz); return normalize(vec3f(s.x / NW, umSunDY(), s.z / NW)); }
// the sky's light entering the water, the night's own lift with it, by night at the bed's share (render/terrain.js: the shallows no brighter than the beach)
fn umSkyE() -> vec3f { return (LIGHT.sky.rgb + nightLand()) * mix(1.0, UM_NIGHT_BED, min(F.night.x, 1.0)); }
// Gradual daylight adaptation once the lens is submerged. Leave the
// waterline and night unchanged, including eyes looking in from above.
fn umKeep() -> f32 {
  let adapt = smoothstep(0.7, 16.0, -F.cam.y) * smoothstep(0.02, 0.32, F.sun.y);
  return select(1.0, F.look.x, F.look.x > 0.0) * (1.0 + 2.2 * adapt);
}
// the extinction per channel at depth d: K, the image's scatter, the weather's layer (bubbles to 1–3 m, the storm's silt deeper)
fn umSigma(d: f32) -> vec3f {
  let wr = UM_WK * smoothstep(UM_W0, UM_W1, F.wind.x) + UM_RAIN * max(F.rain.x, 0.0);
  let st = UM_STORM * max(F.storm.x, 0.0);
  let k = 1.0 - smoothstep(UM_L0, UM_L1, d);
  return WK + vec3f(mix(UM_IMG0, UM_IMG, smoothstep(UM_IMG_D0, UM_IMG_D1, d)) + (wr + st) * k + st * UM_SILT * (1.0 - k));
}
// the light left at depth d: the sun down the refracted ray, the sky's diffuse light, the night's own (the photographer's lens: never black)
fn umEd(d: f32) -> vec3f {
  return 0.98 * (LIGHT.sun.rgb * exp(-WK * d / umSunDY()) + umSkyE() * exp(-WK * d * 1.2));
}
// the water's own light along dir at depth d (what an image fades into): E R∞ / π, brighter looking up and toward the refracted sun
fn umLinf(dir: vec3f, d: f32) -> vec3f {
  let up = smoothstep(-0.35, 1.0, dir.y);
  let mu = max(dot(dir, umSunU()), 0.0);
  let lobe = 1.0 + UM_UP * up * up + (UM_LOBE4 / UM_LOBE0) * mu * mu * mu * mu * smoothstep(0.0, 0.35, normalize(F.sun.xyz).y);   // Abyssal Garden's forward lobe (1.22 + 0.3 μ⁴)
  let gain = mix(UM_GAIN0, UM_GAIN, smoothstep(0.0, UM_GAIN_M, d));
  var L = umEd(d) * RINF / PI * lobe * gain;
  // the sunlit top metres read clear light blue (the asymptote R∞'s deep blue only with depth): the colour eased toward UM_CLEAR, the light kept
  let sK = 1.0 - smoothstep(0.0, UM_CLEAR_M, d);
  let lum = dot(L, vec3f(0.2126, 0.7152, 0.0722));
  L = mix(L, UM_CLEAR * (lum / dot(UM_CLEAR, vec3f(0.2126, 0.7152, 0.0722))), sK * 0.8);
  // the bed's light back up through the water (F.underK.w: the water's depth at the eye; looking down and level more of it)
  let bedD = F.underK.w;
  if (bedD > d + 0.5) {
    let below = bedD - d;
    let glow = umEd(bedD) * UM_BED_ALB / PI * exp(-umSigma(0.5 * (d + bedD)) * below) * (0.35 + 0.65 * (1.0 - smoothstep(-0.8, 0.4, dir.y)));
    L += glow * UM_BED_GLOW;
  }
  return L * umKeep();
}
// what the eye under the water sees of radiance col at wp along the straight path: its image fading by σ into the water's own light,
// that light growing as the ray climbs toward the surface (the closed form)
fn umFog(col: vec3f, wp: vec3f) -> vec3f {
  let v = wp - F.cam.xyz; let t = length(v); let dir = v / max(t, 1e-4);
  let d0 = umEyeD(); let d1 = max(-wp.y, 0.0);
  let sig = umSigma(0.5 * (d0 + d1));
  let a = max(sig - WK * dir.y, vec3f(0.01));
  return col * exp(-sig * t) + umLinf(dir, d0) * sig / a * (1.0 - exp(-a * t));
}
// the background where nothing is drawn: an endless path along dir (to the surface when it climbs: the window draws the rest)
fn umBack(dir: vec3f) -> vec3f {
  let d0 = umEyeD();
  let sig = umSigma(d0);
  let a = max(sig - WK * dir.y, vec3f(0.01));
  let t = select(1e4, d0 / max(dir.y, 1e-3), dir.y > 0.0);
  let transmission = exp(-a*t);
  var light = umLinf(dir, d0) * sig / a * (1.0 - transmission);
  // The near plane can clip away a wave between the eye and the lens.
  // At grazing incidence that boundary totally reflects the deeper water.
  // Integrating only the short upward water path leaves a black wedge.
  if (F.underK.y > .5 && dir.y > 0. && dir.y < .68) {
    let reflected = vec3f(dir.x,-dir.y,dir.z);
    let farSig = umSigma(d0);
    let reflectedWater = umLinf(reflected,d0)*farSig/(farSig-WK*reflected.y);
    light += transmission * reflectedWater * (1. - smoothstep(.56,.68,dir.y));
  }
  return light;
}
// the light on a surface of albedo alb and normal n at depth d (sunVis: its share of the sun, the shadow): the sun down the refracted
// ray on its own normal, the sky's light from above (Snell's window: a flank or a belly gets little), the upwelling from below
fn umLit(alb: vec3f, n: vec3f, d: f32, sunVis: f32) -> vec3f {
  let s = normalize(F.sun.xyz);
  let fD = smoothstep(0.0, 0.35, s.y) * UM_DSHARE;
  let eSun = 0.98 * LIGHT.sun.rgb / max(s.y, 0.05) * exp(-WK * d / umSunDY()) * sunVis;
  let up01 = 0.5 + 0.5 * n.y;
  let eTop = umEd(0.0);
  let eSky = umSkyE() * 0.98 * exp(-WK * d * 1.2) * up01 * up01 + eTop * exp(-WK * d) * RINF * (1.0 - up01);
  return alb / PI * (eSun * max(dot(n, umSunU()), 0.0) * mix(0.6, 1.0, fD) + eSky) * umKeep();
}
// a point over the surface seen from the eye under it (seenFromUnder in JS): the crossing's horizontal distance from the eye H m down,
// the point a m up and r m away (n sin θw = sin θa)
fn umCross(H: f32, r: f32, a: f32) -> f32 {
  var lo = 0.0; var hi = r;
  for (var i = 0; i < 18; i++) {
    let s = 0.5 * (lo + hi);
    if (NW * s / sqrt(s * s + H * H) - (r - s) / sqrt((r - s) * (r - s) + a * a) > 0.0) { hi = s; } else { lo = s; }
  }
  return 0.5 * (lo + hi);
}
struct UmP { p: vec3f, air: vec3f, up: f32 }
// p: where wp (over the surface at height h) is drawn, along the eye's ray through the crossing, short of it by UM_THRU's law (thruShort in
// JS); air: the crossing; up 1 (else wp itself, air wp, up 0)
fn umRefract(wp: vec3f, h: f32) -> UmP {
  var o: UmP; o.p = wp; o.air = wp; o.up = 0.0;
  let H = h - F.cam.y; let a = wp.y - h;
  if (a <= 0.0 || H <= 0.05) { return o; }
  let dv = wp.xz - F.cam.xz; let r = length(dv);
  var c = vec3f(F.cam.x, h, F.cam.z);
  if (r > 1e-4) { let s = umCross(H, r, a); c = vec3f(F.cam.x + dv.x / r * s, h, F.cam.z + dv.y / r * s); }
  let e = c - F.cam.xyz; let L = length(e);
  let t = distance(wp, c); let short = UM_THRU.x + (UM_THRU.y - UM_THRU.x) * t / (t + UM_THRU.z);
  o.air = c; o.p = F.cam.xyz + e * (max(L - short, 0.5 * L) / L); o.up = 1.0;
  return o;
}

// the radiance col of a point over the surface as the eye under it sees it through its crossing air: the window's share (Fresnel on the
// transmitted cosine, the n² gain entering the water) over the mirror's light at its rim, as the surface from below (render/water.js
// fsUnder), then the path to the eye
fn umThrough(col: vec3f, air: vec3f) -> vec3f {
  let I = normalize(air - F.cam.xyz);
  let k = 1.0 - NW * NW * (1.0 - I.y * I.y);
  let below = umLinf(normalize(vec3f(I.x, -max(I.y, 0.05), I.z)), 0.0) * 0.9;
  var inside = vec3f(0.0); var R = 1.0;
  if (k > 0.0) { R = UM_F0 + (1.0 - UM_F0) * pow(1.0 - sqrt(k), 5.0); inside = (1.0 - R) * NW * NW * col; }
  return umFog(mix(below, inside + R * below, smoothstep(0.0, UM_EDGE, k)), air);
}
`,ye=`
override UM_SIDE: f32 = 0.0;
fn umPlaceSide(wp: vec3f, h: f32) -> UmP {
  if (UM_SIDE < 0.5) { var o: UmP; o.p = wp; o.air = wp; o.up = 0.0; if (wp.y > h) { o.p.y = h; o.air = o.p; o.up = -1.0; } return o; }
  var r = umRefract(wp, h);
  if (UM_SIDE < 1.5 && r.up < 0.5) { r.up = 2.0; }
  return r;
}
// over the surface, through the window (the pass that refracts)
fn umUp() -> bool { return UM_SIDE > 0.5; }
// a fragment of a dropped triangle; n its face's normal (the closed parts' pass 1 only: a face turned away from its crossing)
fn umDrop(up: f32) -> bool { return up < -0.999 || (up > 0.001 && up < 0.999) || up > 1.001; }
fn umAway(n: vec3f, world: vec3f, air: vec3f) -> bool { return UM_SIDE > 0.5 && UM_SIDE < 1.5 && dot(n, world - air) > 0.0; }
`,be=Object.freeze({under:0,over:1,thin:2,nearM:300}),xe=1e3,Se=Object.freeze({house:0,low:1,high:2,lodge:3,mid:4,boathouse:5,hull:6,part:7}),Ce=Object.freeze({ground:0,abs:1,foot:2}),we=Object.freeze({motel:8,hotel:9,condo:10}),Te=e=>(e&15)>=1&&(e&15)<=4,Ee=e=>e.kind===Se.high||e.kind===Se.mid?e.facade>>4&15:0,De=Object.freeze({windows:0,solid:1,crown:2,balcony:3}),Oe=Object.freeze({dir:Object.freeze([-.86,-.51]),min:.35}),N=e=>Object.freeze(e),P=Object.freeze([null,N({wall:1778219,band:2830649,glass:725787,curtain:1,colM:1.5,pane:[.08,.92,.2,.95],pier:0,strip:0,facet:.1,crownM:1.4,crown:7172728,crownN:[.85,.92,1],crownGain:40,sign:[22,6,1.6],signDay:12172479,signN:[.95,.97,1],signGain:150,wash:[0,0,0],washGain:0}),N({wall:4404522,band:5719608,glass:1053461,curtain:0,colM:3,pane:[.3,.7,.12,.88],pier:.22,strip:0,facet:0,crownM:2,crown:6245694,crownN:[1,.7,.45],crownGain:0,sign:[30,6,.8],signDay:11051674,signN:[1,.08,.05],signGain:160,wash:[0,0,0],washGain:0}),N({wall:6969934,band:11049604,glass:1516344,curtain:0,colM:6.2,pane:[.2,.8,.16,.88],pier:.1,strip:0,facet:0,crownM:2,crown:8023136,crownN:[1,.6,.18],crownGain:50,sign:[16,6,1.2],signDay:3813671,signN:[1,.66,.24],signGain:150,wash:[0,0,0],washGain:0}),N({wall:10260084,band:11049598,glass:2499103,curtain:0,colM:4.2,pane:[.34,.66,0,1],pier:0,strip:1,facet:0,crownM:2.4,crown:11575940,crownN:[.2,.42,1],crownGain:60,sign:[18,5,1.5],signDay:12895942,signN:[.92,.95,1],signGain:140,wash:[.12,.3,1],washGain:6})]),ke=Object.freeze({far:0,near:1}),Ae=Object.freeze({[ke.far]:16e3,[ke.near]:4e3}),je=Object.freeze({lake:Object.freeze({id:`lake`,file:`buildings-lake.vbd.gz`,always:!0}),south:Object.freeze({id:`south`,file:`buildings-south.vbd.gz`,box:Object.freeze([6e3,19e3,-6e3,4500]),also:Object.freeze([Object.freeze([1e4,15600,-8400,-4400])])}),north:Object.freeze({id:`north`,file:`buildings-north.vbd.gz`,box:Object.freeze([-8e3,18e3,-36e3,-17e3])}),towers:Object.freeze({id:`towers`,file:`buildings-towers.vbd.gz`,always:!0}),tahoecity:Object.freeze({id:`tahoecity`,file:`buildings-tahoecity.vbd.gz`,box:Object.freeze([-7e3,1500,-27500,-20500])}),zephyr:Object.freeze({id:`zephyr`,file:`buildings-zephyr.vbd.gz`,box:Object.freeze([1e4,15600,-8400,-4400])})});Object.freeze([-3330,-3020,-24260,-24030]),Object.freeze({face:Object.freeze([Object.freeze([-2957.693,-24292.317]),Object.freeze([-2980.473,-24268.042])]),root:Object.freeze([-3026.1,-24359]),reach:2.5,finger:11});var Me=(e,t,n)=>t>=e[0]&&t<=e[1]&&n>=e[2]&&n<=e[3];function Ne(e,t){return Object.values(je).filter(n=>n.always||n.box&&Number.isFinite(e)&&Number.isFinite(t)&&(Me(n.box,e,t)||(n.also??[]).some(n=>Me(n,e,t)))).map(e=>e.id)}var Pe=Object.freeze([5919286,7033908,4995624,6045228,5915440,4869168,7231542,3425071,5585707,8084287,6187608,6965810]),Fe=Object.freeze([3025447,3813159,3095087,4210493,4863014,2501420,3620922,8223348,8615523,4153928,7813419]),Ie=Object.freeze([7232578,6508604,5920318,6243892,5523510]),Le=4539199,Re=Object.freeze([0,4608591,3881525,8020042,11774356]),ze=Object.freeze([3882560,15263455,1974306,10107696,1914199,3104080,8003359,9073752,14209732,11051413,5985096]),F=Object.freeze({steel:0,white:1,cable:2,cabin:3,navy:4,green:5,maroon:6,teak:7,canvas:8,dock:9,skirt:10}),Be=e=>e===Se.low||e===Se.high||e===Se.mid,Ve=(e,t)=>{let n=Math.imul(e^2654435769,2654435761)^Math.imul(t+1663821227,1442695041);return n=Math.imul(n^n>>>15,2246822507),n=Math.imul(n^n>>>13,3266489909),((n^n>>>16)>>>0)/4294967296};function He(e,t){let n=(e,n)=>{let r=n<0?1:.85+.3*Ve(t,n);return[e>>16&255,e>>8&255,e&255].map(e=>Math.min(255,Math.round(e*r)))},r=e.tint&15,i=e.tint>>4;if(e.kind===Se.hull||e.kind===Se.part)return{wall:n(ze[r%ze.length],5),roof:n(ze[i%ze.length],6)};let a=Ee(e),o=a&&P[a]?P[a].wall:Te(e.facade)?Re[e.facade&15]:Be(e.kind)?Ie[r%Ie.length]:Pe[r%Pe.length];return{wall:a?n(o,-1):n(o,5),roof:n(Be(e.kind)&&i<7?Le:Fe[i%Fe.length],6)}}function Ue(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength);if(String.fromCharCode(e[0],e[1],e[2],e[3])!==`VBD1`)throw Error(`buildings: not a VBD1 file`);let n=t.getUint32(4,!0),r=t.getUint32(8,!0),i=16+r*16;if(e.byteLength<i+n*20)throw Error(`buildings: short file`);let a=[];for(let n=0;n<r;n++){let r=16+n*16,i=t.getInt16(r,!0),o=t.getInt16(r+2,!0);a.push({cx:i,cz:o,first:t.getUint32(r+4,!0),count:t.getUint16(r+8,!0),cls:e[r+10],box:[i*xe,t.getInt16(r+12,!0),o*xe,(i+1)*xe,t.getInt16(r+14,!0),(o+1)*xe]})}for(let e of a){let n=0;for(let r=e.first;r<e.first+e.count;r++){let e=i+r*20;n=Math.max(n,Math.hypot(t.getUint16(e+4,!0),t.getUint16(e+6,!0))/200)}e.box[0]-=n,e.box[2]-=n,e.box[3]+=n,e.box[5]+=n}let o=new Int32Array(n);a.forEach((e,t)=>o.fill(t,e.first,e.first+e.count));function s(n){let r=i+n*20,s=a[o[n]],c=e[r+16];return{x:s.cx*xe+t.getUint16(r,!0)/64,z:s.cz*xe+t.getUint16(r+2,!0)/64,len:t.getUint16(r+4,!0)/100,wid:t.getUint16(r+6,!0)/100,h:t.getUint16(r+8,!0)/100,y:t.getUint16(r+10,!0)/10-100,shear:t.getInt16(r+12,!0)/20,yaw:e[r+14]/256*2*Math.PI,roof:e[r+15]/10,kind:c&15,mode:c>>4,tint:e[r+17],facade:e[r+18],lit:e[r+19]/255,cls:s.cls}}return{count:n,chunks:a,rec:s}}function We(e,t=0){let n=new ArrayBuffer(e.count*16*4),r=new Float32Array(n),i=new Uint32Array(n);for(let n=0;n<e.count;n++){let a=e.rec(n),o=n*16,{wall:s,roof:c}=He(a,t+n);r[o]=a.x,r[o+1]=a.y,r[o+2]=a.z,r[o+3]=a.yaw,r[o+4]=a.len,r[o+5]=a.wid,r[o+6]=a.h,r[o+7]=a.roof,r[o+8]=a.shear,r[o+9]=a.kind|a.mode<<4|a.facade<<8,r[o+10]=a.lit,r[o+11]=a.kind===Se.part?a.tint:0,i[o+12]=s[0]|s[1]<<8|s[2]<<16,i[o+13]=c[0]|c[1]<<8|c[2]<<16}return new Uint8Array(n)}var Ge=Object.freeze({sinkMax:6,under:.5,uphill:4,uphillFree:3,footSink:1});function Ke(e,t,n,r,i,a=Ae){i.length=0;let o=0;for(let s=0;s<e.length;s++){let c=e[s],l=c.box,u=Math.max(l[0]-t[0],0,t[0]-l[3]),d=Math.max(l[2]-t[2],0,t[2]-l[5]);u*u+d*d>=a[c.cls]*a[c.cls]||(!n||r(n,l[0],l[1],l[2],l[3],l[4],l[5]))&&(i.push(s),o+=c.count)}return o}var qe=`struct Shadow { vp: mat4x4f, p: vec4f }`,Je=(e,t,n=`SH`)=>`
fn shadowAt(p: vec3f, nl: f32) -> f32 {
  if (${n}.p.x < 0.5) { return 1.0; }
  let lp = ${n}.vp * vec4f(p, 1.0);
  let uv = lp.xy * vec2f(0.5, -0.5) + 0.5;
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0 || lp.z < 0.0 || lp.z > 1.0) { return 1.0; }
  let bias = ${n}.p.y * (1.0 + 3.0 * sqrt(max(1.0 - nl * nl, 0.0)) / max(nl, 0.25));
  let d = ${n}.p.z;
  var s = 0.0;
  s += textureSampleCompare(${e}, ${t}, uv + vec2f(-0.5, -0.5) * d, lp.z - bias);
  s += textureSampleCompare(${e}, ${t}, uv + vec2f(0.5, -0.5) * d, lp.z - bias);
  s += textureSampleCompare(${e}, ${t}, uv + vec2f(-0.5, 0.5) * d, lp.z - bias);
  s += textureSampleCompare(${e}, ${t}, uv + vec2f(0.5, 0.5) * d, lp.z - bias);
  return s * 0.25;
}
// one tap (the bed: the water blurs the shadow anyway)
fn shadowAt1(p: vec3f) -> f32 {
  if (${n}.p.x < 0.5) { return 1.0; }
  let lp = ${n}.vp * vec4f(p, 1.0);
  let uv = lp.xy * vec2f(0.5, -0.5) + 0.5;
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0 || lp.z < 0.0 || lp.z > 1.0) { return 1.0; }
  return textureSampleCompare(${e}, ${t}, uv, lp.z - ${n}.p.y * 2.0);
}`,I=Object.freeze({x:-32768,z:-49152,step:128,side:512,fp:16}),Ye=I.side*I.side/32;function Xe(e,t,n){let{x:r,z:i,step:a,side:o,fp:s}=I,{x0:c,z0:l,cell:u,w:d,h:f,ch:p,offs:m}=n,h=2*Math.max(u,2*s)+1,g=new Uint32Array(t.buffer,t.byteOffset+m[0],Math.ceil(d*f*p/4)),_=4/p;for(let t=0;t<f;t++){let n=Math.max(0,Math.floor((l+t*u-h-i)/a)),s=Math.min(o-1,Math.floor((l+(t+1)*u+h-i)/a)),f=Math.ceil((t+1)*d/_);for(let i=Math.floor(t*d/_);i<f;i+=8){let l=Math.min(i+8,f),p=i;for(;p<l&&!g[p];)p++;if(p===l)continue;let m=Math.max(0,Math.floor((c+(i*_-t*d)*u-h-r)/a)),v=Math.min(o-1,Math.floor((c+(l*_-t*d)*u+h-r)/a));for(let t=n;t<=s;t++)for(let n=m;n<=v;n++)e[t*o+n>>>5]|=1<<(n&31)}}}var L=Object.freeze({runS:3,rampM:10,deckDeg:12,liftM:.6,calmMs:1,clearR:60,aheadM:90,backM:14}),Ze=Math.PI/180,Qe=e=>[Math.sin(e*Ze),-Math.cos(e*Ze)];function $e(e,t,n,r){let i=null,a=r;for(let r of e??[])for(let e of r.ramps??[]){let o=Math.hypot(e.at[0]-t,e.at[1]-n);o<=a&&(a=o,i=r)}return i}function et(e,t){if(!(Math.hypot(t?.vx??0,t?.vz??0)>=L.calmMs))return e.ramps[0];let n=Math.atan2(-t.vx,t.vz),r=e.ramps[0],i=-1/0;for(let t of e.ramps){let e=Math.cos(t.facingDeg*Ze-n);e>i&&(i=e,r=t)}return r}var tt=(e,t,n)=>Math.max(0,t(e.at[0],e.at[1]))-n*Math.tan(L.deckDeg*Ze);function nt(e,t,n,r={}){let i=Math.min(1,Math.max(0,t/L.runS)),a=L.rampM*i*i,[o,s]=Qe(e.facingDeg);return r.x=e.at[0]+o*a,r.z=e.at[1]+s*a,r.y=tt(e,n,a),r.heading=e.facingDeg*Ze,r.speed=2*L.rampM*i/L.runS,r.k=i,r}function rt(e,t){let[n,r]=Qe(e.facingDeg);return{feet:{x:e.at[0]+n*L.rampM,y:tt(e,t,L.rampM)+L.liftM,z:e.at[1]+r*L.rampM},heading:e.facingDeg*Ze}}function it(e){let[t,n]=Qe(e.facingDeg);return{a:[e.road[0],e.road[1]],b:[e.at[0]+t*(L.rampM+L.aheadM),e.at[1]+n*(L.rampM+L.aheadM)],r:L.clearR}}var at=Object.freeze({inM:70,padM:3}),ot=e=>{let t=(e.approach??0)*Math.PI/180,n=Math.sin(t),r=-Math.cos(t),i=e.rings[e.rings.length-1];return{a:[e.at[0]-n*at.inM,e.at[1]-r*at.inM],b:[e.at[0]+n*i,e.at[1]+r*i],r:i+at.padM}},st=Object.freeze({a:[13842,-165],b:[16326,1971],r:10}),ct=Object.freeze([...oe(e).hills.flatMap(e=>e.ramps.map(e=>Object.freeze(it(e)))),...se.filter(e=>e.type===`spot`).map(e=>Object.freeze(ot(e.target))),...re().map(Object.freeze),st]),lt=e=>e.toFixed(2),ut=`
fn twSegDist(p: vec2f, a: vec2f, b: vec2f) -> f32 { let d = b - a; let u = clamp(dot(p - a, d) / dot(d, d), 0.0, 1.0); return length(p - a - d * u); }
fn twClearing(x: f32, z: f32) -> bool {
  let p = vec2f(x, z);
  return ${ct.length?ct.map(e=>`twSegDist(p, vec2f(${lt(e.a[0])}, ${lt(e.a[1])}), vec2f(${lt(e.b[0])}, ${lt(e.b[1])})) < ${lt(e.r)}`).join(` || `):`false`};
}`,dt=`VTM1`,ft=Object.freeze({FINE:0,SKI:1,TOWN:2}),pt=Object.freeze({box:0,pile:1}),mt=1e3,ht=Object.freeze({at:.5,ramp:.2}),gt=Object.freeze({road:Object.freeze([5263443,4408134]),lot:Object.freeze([7236711,8749691])}),_t=Object.freeze({ski:.6,road:.3,cut:.3,foot:.1,thinA:.3,thinB:.6,thinShare:.55,reach:1.1}),R=Object.freeze({boxes:Object.freeze([Object.freeze([-1e4,-16800,-2600,-10600,0,1]),Object.freeze([12800,-36200,19200,-30600,2400,.5])]),edge:1400,warp:350,share:.95,tone:.7,clump:Object.freeze({base:1.04,crown:.32,clump:.32,stand:.3,gully:.12,steep:.12}),fade:Object.freeze({crown:Object.freeze([6,14]),clump:Object.freeze([16,36]),stand:Object.freeze([80,200])}),rock:Object.freeze({ridge:.3,share:.55}),floor:Object.freeze([.034,.042,.028])}),vt=Object.freeze({"sand-harbor":Object.freeze([Object.freeze([14700,-31500,22e3,-9e3,1100,.75,12])]),"zephyr-cove":Object.freeze([Object.freeze([13600,-12500,20500,-1e3,900,.7,12])]),"tahoe-city":Object.freeze([Object.freeze([-7600,-33500,2600,-24900,900,.7,12])])}),yt=e=>vt[e]??[],bt=Object.freeze({shade:Object.freeze([.13,.17,.075]),edge:Object.freeze([.3,.6]),lake:Object.freeze([.34,.42,.3]),lakeEdge:Object.freeze([.12,.95])}),xt=e=>e+3&-4;function St(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=String.fromCharCode(...e.subarray(0,4));if(n!==`VTM1`)throw Error(`towns mask: bad magic ${n}`);let r=t.getUint32(4,!0),i=[];for(let e=0;e<r;e++){let n=16+64*e,r=t.getUint32(n+24,!0);i.push({x0:t.getFloat32(n,!0),z0:t.getFloat32(n+4,!0),cell:t.getFloat32(n+8,!0),w:t.getUint32(n+12,!0),h:t.getUint32(n+16,!0),ch:t.getUint32(n+20,!0),levels:r,kind:t.getUint32(n+28,!0),offs:Array.from({length:r},(e,r)=>t.getUint32(n+32+4*r,!0))})}return{bytes:e,rasters:i,size:t.getUint32(8,!0)}}function Ct(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=String.fromCharCode(...e.subarray(0,4));if(n!==`VSH1`)throw Error(`towns shore: bad magic ${n}`);let r=t.getUint32(4,!0),i=t.getUint32(8,!0),a=[],o=16+64*r,s=(t,n,r)=>{let i=new t(r);return new Uint8Array(i.buffer).set(e.subarray(n,n+r*t.BYTES_PER_ELEMENT)),i};for(let e=0;e<r;e++){let n=16+64*e,r=t.getUint32(n,!0),i=t.getUint32(n+4,!0),c=[0,1,2].map(e=>t.getFloat32(n+32+4*e,!0)),l=[0,1,2].map(e=>t.getFloat32(n+44+4*e,!0)),u=s(Uint16Array,o,r*3);o+=xt(r*6);let d=s(Int8Array,o,r*4);o+=r*4;let f=s(Uint8Array,o,r*4);o+=r*4;let p=i?s(Uint16Array,o,i):null;o+=xt(i*2);let m=new Float32Array(r*3);for(let e=0;e<r*3;e++){let t=e%3;m[e]=c[t]+u[e]/65535*(l[t]-c[t])}a.push({verts:r,pos:m,nrm:d,col:f,idx:p,first:t.getUint32(n+8,!0),count:t.getUint32(n+12,!0),flags:t.getUint32(n+16,!0),lo:c,hi:l})}let c=s(Float32Array,o,i*12);return o+=i*48,{meshes:a,instances:i,mats:c,tints:s(Uint8Array,o,i*4)}}Object.freeze({x0:-1300,x1:6e3,z0:-2400,z1:2400});function wt(e,t){let n=St(e),r=St(t),i=n.rasters.length+r.rasters.length;if(i>4)throw Error(`towns mask: at most 4 rasters`);let a=16+64*i,o=n.size-(16+64*n.rasters.length),s=r.size-(16+64*r.rasters.length),c=a+o+s,l=new Uint8Array(c+Ye*4),u=new DataView(l.buffer);l.set(e.subarray(16+64*n.rasters.length,n.size),a),l.set(t.subarray(16+64*r.rasters.length,r.size),a+o);for(let e=0;e<4;e++)l[e]=dt.charCodeAt(e);u.setUint32(4,i,!0),u.setUint32(8,l.length,!0);let d=(e,t,n,r)=>t.rasters.forEach((t,i)=>{let a=16+64*(n+i);l.set(e.subarray(16+64*i,16+64*i+32),a),t.offs.forEach((e,t)=>u.setUint32(a+32+4*t,e+r,!0))});d(e,n,0,a-(16+64*n.rasters.length)),d(t,r,n.rasters.length,a+o-(16+64*r.rasters.length)),u.setUint32(12,c/4,!0);let f=new Uint32Array(l.buffer,c);for(let e of St(l).rasters)Xe(f,l,e);return l}var Tt=Object.freeze({south:Object.freeze({id:`south`,file:`shore-south.vsh.gz`,box:Object.freeze([6e3,19e3,-6e3,4500]),area:Object.freeze([7e3,14500,-1500,3e3])}),zephyr:Object.freeze({id:`zephyr`,file:`shore-zephyr.vsh.gz`,box:Object.freeze([1e4,15600,-8400,-4400]),area:Object.freeze([11e3,14600,-7400,-4400])})}),Et=(e,t,n)=>t>=e[0]&&t<=e[1]&&n>=e[2]&&n<=e[3];function Dt(e,t){return Object.values(Tt).filter(n=>Number.isFinite(e)&&Number.isFinite(t)&&Et(n.box,e,t)).map(e=>e.id)}function Ot(e,t){let n=(e,t)=>Math.floor(e[t*12+11]/mt)*1e5+Math.floor(e[t*12+9]/mt),r=e.meshes.map((r,i)=>{let a=[],o=(e,t)=>{for(let r=t.first;r<t.first+t.count;r++)a.push({m:e.mats.subarray(r*12,r*12+12),t:e.tints.subarray(r*4,r*4+4),key:n(e.mats,r)})};o(e,r);for(let e of t)e.meshes[i]&&o(e,e.meshes[i]);return a.forEach((e,t)=>{e.i=t}),a.sort((e,t)=>e.key-t.key||e.i-t.i),a}),i=r.reduce((e,t)=>e+t.length,0),a=new Float32Array(i*12),o=new Uint8Array(i*4),s=0;return{meshes:e.meshes.map((e,t)=>{r[t].forEach((e,t)=>{a.set(e.m,(s+t)*12),o.set(e.t,(s+t)*4)});let n={...e,first:s,count:r[t].length};return s+=r[t].length,n}),instances:i,mats:a,tints:o}}var kt=e=>[e>>16&255,e>>8&255,e&255].map(e=>(e/=255,e<=.04045?e/12.92:((e+.055)/1.055)**2.4)),z=e=>`vec3f(${e.map(e=>e.toFixed(3)).join(`, `)})`,B=e=>`vec3f(${kt(e).map(e=>e.toFixed(4)).join(`, `)})`,At=(e,t)=>`@group(${e}) @binding(${t}) var<storage, read> TWN: array<u32>;`,V=`
fn twF(w: u32) -> f32 { return bitcast<f32>(TWN[w]); }
fn twB(b: u32) -> f32 { return f32((TWN[b >> 2u] >> ((b & 3u) * 8u)) & 255u); }
// raster r's two channels at level l, bilinear on the texel centres, 0 outside (v1's sampler; the JS twin: sampleRaster)
fn twSample(r: u32, l: u32, x: f32, z: f32) -> vec2f {
  let o = 4u + 16u * r;
  let s = f32(1u << l); let cell = twF(o + 2u) * s;
  let w = i32((TWN[o + 3u] + (1u << l) - 1u) >> l); let h = i32((TWN[o + 4u] + (1u << l) - 1u) >> l);
  let ch = TWN[o + 5u]; let base = TWN[o + 8u + l];
  let fx = (x - twF(o)) / cell - 0.5; let fz = (z - twF(o + 1u)) / cell - 0.5;
  let i = i32(floor(fx)); let j = i32(floor(fz)); let u = fx - floor(fx); let v = fz - floor(fz);
  var t = array<vec2f, 4>(vec2f(0.0), vec2f(0.0), vec2f(0.0), vec2f(0.0));
  for (var k = 0; k < 4; k++) {
    let a = i + (k & 1); let q = j + (k >> 1u);
    if (a >= 0 && q >= 0 && a < w && q < h) {
      let b = base + u32(q * w + a) * ch;
      t[k] = vec2f(twB(b), select(0.0, twB(b + 1u), ch > 1u));
    }
  }
  return (mix(t[0], t[1], u) * (1.0 - v) + mix(t[2], t[3], u) * v) / 255.0;
}
// a town raster's two bytes at texel (a, q) of level 0 (0 outside): one word read unless the pair straddles two
fn twPair(o: u32, a: i32, q: i32) -> vec2f {
  let w = i32(TWN[o + 3u]);
  if (a < 0 || q < 0 || a >= w || q >= i32(TWN[o + 4u])) { return vec2f(0.0); }
  let b = TWN[o + 8u] + u32(q * w + a) * 2u; let sh = (b & 3u) * 8u; let w0 = TWN[b >> 2u];
  return vec2f(f32((w0 >> sh) & 255u), f32(select((w0 >> (sh + 8u)) & 255u, TWN[(b >> 2u) + 1u] & 255u, sh == 24u)));
}
// a town raster's two channels at level 0 by the cubic B-spline over 4 × 4 texels: near the eye a kerb or a lot's edge runs smooth
// (bilinear's bends at every texel line wobbled a street's 0.5 line about 0.15 m round its true edge, Catmull-Rom's more; this
// about 0.05 m)
fn twBspline(t: f32) -> vec4f { let s = 1.0 - t; return vec4f(s * s * s, (3.0 * t - 6.0) * t * t + 4.0, ((-3.0 * t + 3.0) * t + 3.0) * t + 1.0, t * t * t) / 6.0; }
fn twCubic(r: u32, x: f32, z: f32) -> vec2f {
  let o = 4u + 16u * r; let cell = twF(o + 2u);
  let fx = (x - twF(o)) / cell - 0.5; let fz = (z - twF(o + 1u)) / cell - 0.5;
  let i = i32(floor(fx)) - 1; let j = i32(floor(fz)) - 1;
  let wu = twBspline(fract(fx)); let wv = twBspline(fract(fz));
  var t = vec2f(0.0);
  for (var b = 0; b < 4; b++) {
    var row = vec2f(0.0);
    for (var a = 0; a < 4; a++) { row += twPair(o, i + a, j + b) * wu[a]; }
    t += row * wv[b];
  }
  return t / 255.0;
}
fn twInside(r: u32, x: f32, z: f32) -> bool {
  let o = 4u + 16u * r; let c = twF(o + 2u);
  let x0 = twF(o); let z0 = twF(o + 1u);
  return x >= x0 - c && z >= z0 - c && x <= x0 + f32(TWN[o + 3u] + 1u) * c && z <= z0 + f32(TWN[o + 4u] + 1u) * c;
}
// the ground's marks at (x, z): x road (asphalt), y cut, z ski, w paving (a town's car parks, apron and commercial footprints); fp
// the pixel's footprint (m): the level's mean by it, two levels blended (0: the finest level; the keep-out's reads). A town raster
// reads by fpT, the pixel's short footprint (a street seen along its length from a wing keeps its width, not the long axis's blur):
// near the eye (a texel over a pixel) its level 0 by the cubic B-spline, and its coverage (4 m texels) a ramp round TOWN_EDGE.at a pixel
// wide (a street keeps its kerb line), the plain mean once a texel is under a pixel
var<private> twAged: f32 = 0.0;   // the last twMarks' town road share (its asphalt is the towns' aged grey, not Hwy 89's)
var<private> twFoot: f32 = 0.0;   // the last twMarks' raw paving share (a car park or a footprint, a house's at TOWN_FOOT): the keep-out's
fn twMarks(x: f32, z: f32, fp: f32, fpT: f32) -> vec4f {
  var m = vec4f(0.0); twAged = 0.0; twFoot = 0.0;
  let n = min(TWN[1], 4u);
  for (var r = 0u; r < n; r++) {
    if (!twInside(r, x, z)) { continue; }
    let o = 4u + 16u * r; let levels = TWN[o + 6u]; let kind = TWN[o + 7u];
    let f = select(fp, fpT, kind == ${ft.TOWN}u);
    let lf = clamp(log2(max(f / twF(o + 2u), 1.0)), 0.0, f32(levels - 1u));
    let l0 = u32(floor(lf)); let l1 = min(l0 + 1u, levels - 1u);
    var s = twSample(r, l0, x, z);
    if (l1 != l0 && lf > f32(l0)) { s = mix(s, twSample(r, l1, x, z), lf - f32(l0)); }
    if (kind == ${ft.FINE}u) { m.x = max(m.x, s.x); m.y = max(m.y, s.y); }
    else if (kind == ${ft.TOWN}u) {
      let k = f / twF(o + 2u);
      if (k > 0.0 && k < 1.0) { s = mix(twCubic(r, x, z), s, smoothstep(0.5, 1.0, k)); }
      let t = clamp((s - ${ht.at}) / clamp(k, ${ht.ramp}, 1.0) + 0.5, vec2f(0.0), vec2f(1.0));
      m.x = max(m.x, t.x); m.w = max(m.w, t.y); twAged = max(twAged, t.x); twFoot = max(twFoot, s.y);
    } else { m.z = max(m.z, s.x); }
  }
  return m;
}
${ut}
// v1's keep-out (src/towns-layout.js makeQueries keepOut; a town's car parks and footprints by their raw share) and the runs' thinning; the clearings
// (towns/clearings.js: the glider's launch slots)
fn twKeepOut(x: f32, z: f32) -> bool {
  if (twClearing(x, z)) { return true; }
  let m = twMarks(x, z, 0.0, 0.0);
  return m.z > ${_t.ski} || m.x > ${_t.road} || m.y > ${_t.cut} || twFoot > ${_t.foot};
}
// v2's cards draw a crown 1.35 × the lidar's radius (render/forest.js): a crown whose edge reaches the road or the cut
// would close the corridor v1 clears, so the road and the cut are also tested at four points KEEP.reach × r out (format.js)
fn twKeepOutR(x: f32, z: f32, r: f32) -> bool {
  if (twKeepOut(x, z)) { return true; }
  let d = r * ${_t.reach};
  for (var k = 0; k < 4; k++) {
    let a = f32(k) * 1.5707963;
    let m = twMarks(x + cos(a) * d, z + sin(a) * d, 0.0, 0.0);
    if (m.x > ${_t.road} || m.y > ${_t.cut}) { return true; }
  }
  return false;
}
fn twSkiKeep(x: f32, z: f32) -> f32 { return 1.0 - ${_t.thinShare} * smoothstep(${_t.thinA}, ${_t.thinB}, twMarks(x, z, 0.0, 0.0).z); }`,jt=`
fn twN(q: vec2f) -> f32 { return vnoise(q) * 2.0 - 1.0; }
// the runway's paint (format.js RUNWAY) at p: its share of the pixel (0 off the runway), each mark box-filtered over the footprint fp
const RW_L = ${Math.hypot(D.b[0]-D.a[0],D.b[1]-D.a[1]).toFixed(2)};
fn rwBand(d: f32, hw: f32, fp: f32) -> f32 { let f = max(fp, 0.05); return clamp((min(d + hw, 0.5 * f) - max(d - hw, -0.5 * f)) / f, 0.0, 1.0); }
// The club yard and its spur to the parallel taxiway. Evaluate in runway
// metres on the terrain itself so the paint follows the apron at every LOD.
// Keep the pavement and markings aligned with the physical runway at all drape levels.
fn fieldRunway(p: vec2f, fp: f32, A: ptr<function, vec3f>) {
  let origin = vec2f(${D.a[0].toFixed(1)}, ${D.a[1].toFixed(1)});
  let dir = (vec2f(${D.b[0].toFixed(1)}, ${D.b[1].toFixed(1)}) - origin) / RW_L;
  let u = dot(p-origin, dir);
  let v = dot(p-origin, vec2f(-dir.y, dir.x));
  let f = clamp(fp, 0.025, 3.0);
  let edge = max(abs(v) - ${(D.w/2).toFixed(2)}, max(-u,u-RW_L));
  if (edge > f) { return; }
  let grain = twN(p*1.09) + twN(p*5.38)*(1.0-smoothstep(.06,.23,f));
  let wear = twN(p*.026) + twN(vec2f(u*.14,v*.39));
  let rubber = (1.0-smoothstep(1.15,4.8,abs(abs(v)-2.6+0.45*grain)))*(1.0-smoothstep(170.,550.,abs(min(u,RW_L-u)-320.)));
  // Broad resurfaced strips and longitudinal wear stay legible from the air.
  let sector = twN(floor(vec2f(u / 135., (v + 2.) / 8.)) * 4.);
  let weathered = .07 * sector + .042 * twN(vec2f(u * .016, v * .145));
  let strip = vec3f(.097,.099,.101) * (1.0 + weathered + .065*wear + .11*grain - .40*rubber);
  let ink = ${B(D.paint)} * (.83 + .14*wear + .14*grain - .15*rubber);
  let surface = mix(strip, ink, runwayPaint(p, f));
  *A = mix(*A, surface, 1.0-smoothstep(-f,f,edge));
}
fn clubPaving(p: vec2f, fp: f32, A: ptr<function, vec3f>) {
  let origin = vec2f(${D.a[0].toFixed(1)}, ${D.a[1].toFixed(1)});
  let dir = (vec2f(${D.b[0].toFixed(1)}, ${D.b[1].toFixed(1)}) - origin) / RW_L;
  let q = vec2f(dot(p-origin, dir), dot(p-origin, vec2f(-dir.y, dir.x)));
  let r = q - vec2f(2352.0,-189.0);
  if (abs(r.x)>109.0 || abs(r.y)>98.0) { return; }
  let f = clamp(fp, 0.05, 2.0);
  let d = abs(r) - vec2f(77.0,43.0);
  let ramp = length(max(d, vec2f(0.0))) + min(max(d.x,d.y),0.0) - 3.0;
  // Flare the connector into the parallel taxiway and blend into the survey texture.
  let turn = smoothstep(72.0,94.0,r.y);
  let spur = max(abs(r.x)-10.5-10.0*turn, abs(r.y-66.0)-28.0);
  let mask = (1.0 - smoothstep(-f, f, min(ramp, spur))) * (1.0 - smoothstep(81.0,94.0,r.y));
  if (mask <= 0.0) { return; }
  let cell = r / 6.0;
  let seam = abs(fract(cell) - vec2f(0.5)) * 6.0;
  let slab = 0.9 + 0.18 * vnoise(floor(cell)*2.19);
  let wear = 0.9 + 0.12 * twN(p*0.14) + 0.06 * twN(p*0.85) + 0.04 * twN(p*4.7);
  let joint = rwBand(min(seam.x,seam.y),0.035,f);
  var surf = mix(vec3f(0.096,0.095,0.093),vec3f(.206,.193,.168)*slab*(1.0-0.49*joint),1.0-smoothstep(-0.7,0.0,ramp));
  let pad = r - vec2f(-26.0,15.0);
  let disk = length(pad);
  surf = mix(surf, vec3f(.069,.074,.074), 1.0-smoothstep(13.0-f,13.0+f,disk));
  let letter = max(rwBand(abs(pad.y)-2.5,0.48,f)*rwBand(pad.x,4.15,f),rwBand(pad.x,0.50,f)*rwBand(pad.y,2.5,f));
  let white = max(letter,rwBand(disk-10.5,0.29,f));
  let stand = r.x-24.0*round(r.x/24.0);
  let lines = max(rwBand(r.x,0.16,f)*rwBand(r.y-47.0,47.0,f), rwBand(r.y,0.16,f)*rwBand(r.x,68.0,f));
  let bays = max(rwBand(stand,0.12,f)*rwBand(r.y+12.5,12.5,f),rwBand(r.y+25.0,0.16,f)*rwBand(stand,3.0,f));
  let edge = rwBand(abs(r.x)-9.25-10.0*turn,0.115,f)*rwBand(r.y-69.0,22.0,f);
  let yellow = max(max(lines, bays),edge);
  surf = mix(surf,vec3f(.84,.54,.045),yellow);
  surf = mix(surf,vec3f(.82,.8,.72),white);
  *A = mix(*A,surf*wear,mask);
  twPaved = max(twPaved,mask);
}
fn runwayPaint(xz: vec2f, fp: f32) -> f32 {
  let a = vec2f(${D.a[0].toFixed(1)}, ${D.a[1].toFixed(1)}); let ax = (vec2f(${D.b[0].toFixed(1)}, ${D.b[1].toFixed(1)}) - a) / RW_L;
  let q = xz - a; let u = dot(q, ax); let v = dot(q, vec2f(-ax.y, ax.x));
  if (u < -5.0 || u > RW_L + 5.0 || abs(v) > ${(D.w/2+2).toFixed(1)}) { return 0.0; }
  let e = min(u, RW_L - u);   // from the nearer threshold
  let hw = ${(D.w/2).toFixed(2)};
  var c = max(rwBand(v - (hw - ${(D.side/2+.6).toFixed(2)}), ${(D.side/2).toFixed(2)}, fp), rwBand(v + (hw - ${(D.side/2+.6).toFixed(2)}), ${(D.side/2).toFixed(2)}, fp));
  // the piano keys: 12 stripes across, 6 each side of the centre line
  let kAlong = rwBand(e - ${(D.keys.in+D.keys.len/2).toFixed(2)}, ${(D.keys.len/2).toFixed(2)}, fp);
  let pitch = ${((D.w-6)/D.keys.n).toFixed(3)}; let kv = abs(v) - 1.5;
  let kAcross = select(rwBand(kv - (floor(kv / pitch) + 0.5) * pitch, ${(D.keys.w/2).toFixed(3)}, fp), 0.0, kv < 0.0 || kv > pitch * ${D.keys.n/2}.0);
  c = max(c, kAlong * kAcross);
  // the aiming point's two bars
  c = max(c, rwBand(e - ${(D.aim.in+D.aim.len/2).toFixed(2)}, ${(D.aim.len/2).toFixed(2)}, fp) * rwBand(abs(v) - ${(D.aim.off+D.aim.w/2).toFixed(2)}, ${(D.aim.w/2).toFixed(2)}, fp));
  // the centre line's dashes, past the keys and short of the far ones
  let per = ${(D.dash.len+D.dash.gap).toFixed(2)}; let du = u - ${(D.keys.in+D.keys.len+30).toFixed(2)};
  let dash = rwBand(du - (floor(du / per) + 0.5) * per, ${(D.dash.len/2).toFixed(2)}, fp) * select(1.0, 0.0, e < ${(D.keys.in+D.keys.len+20).toFixed(2)});
  c = max(c, dash * rwBand(v, ${(D.dash.w/2).toFixed(2)}, fp));
  return c;
}
// the ski areas' stand (format.js SKI_FOREST): x the stand's weight (skiForestW: 1 inside a box, smooth over its warped rim),
// y its tone and share weight (skiToneW: faded in from past the rim, capped at the box's toneK)
fn skiForest(xz: vec2f) -> vec2f {
  let n = twN(xz / 700.0 + vec2f(1.7, 4.2)) * ${R.warp.toFixed(1)};
  var w = vec2f(0.0);
${R.boxes.map(([e,t,n,r,i,a])=>`  { let d = min(min(xz.x - ${e.toFixed(1)}, ${n.toFixed(1)} - xz.x), min(xz.y - ${t.toFixed(1)}, ${r.toFixed(1)} - xz.y)) + n;
    w = max(w, vec2f(smoothstep(0.0, ${R.edge.toFixed(1)}, d), ${a.toFixed(3)} * smoothstep(${(-i).toFixed(1)}, ${R.edge.toFixed(1)}, d))); }`).join(`
`)}
  return w;
}
// the run's share of the pixel townsPaint last painted, in the ski areas' stand (the terrain reads it: a run there is meadow and
// soil, not the bare rock its missing forest share would make it)
var<private> twRun: f32 = 0.0;
// the paved share of the pixel townsPaint last painted (a road, a car park, a roof's footprint): the terrain's later layers (the
// cover's forest floor, air mode's floor) keep off it
var<private> twPaved: f32 = 0.0;
// stand: the ski areas' stand tone weight here (skiForest(p.xz).y, the caller's): how far the runs take the stand's shade
// fpT the pixel's short footprint (twMarks' town read)
fn townsPaint(p: vec3f, n: vec3f, fp: f32, fpT: f32, stand: f32, A: ptr<function, vec3f>, fshare: ptr<function, f32>) {
  twRun = 0.0; twPaved = 0.0;
  if (TWN[1] == 0u) { return; }
  if (TWN[3] != 0u && max(fp, fpT) < ${I.fp}.0) {
    let cell = floor((p.xz - vec2f(${I.x}.0, ${I.z}.0)) / ${I.step}.0);
    if (all(cell >= vec2f(0.0)) && all(cell < vec2f(${I.side}.0))) {
      let bit = u32(cell.y) * ${I.side}u + u32(cell.x);
      if ((TWN[TWN[3] + (bit >> 5u)] & (1u << (bit & 31u))) == 0u) { return; }
    }
  }
  let m = twMarks(p.x, p.z, fp, fpT);
  if (max(max(m.x, m.w), max(m.y, m.z)) < 0.004) { return; }
  let n1 = twN(p.xz * 0.012); let n2 = twN(p.xz * 0.07); let n3 = twN(p.xz * 0.028 + vec2f(5.3, 2.1));
  // the runs in summer (South Lake's look, 2026-11-25): clearings in the forest, not painted lines. Low on the mountain a dry
  // mountain meadow (the grass gone to straw by July, greener in the swales); from ≈ 650 m above the lake thin soil over
  // decomposed granite with the grass in patches; worn dirt in patches (the cat tracks, the steep pitches); the winter's last
  // snow only well above the season's line, old and grey, in patches on the shaded top. The run's edge is ragged (a noise on
  // the mark's share), and the forest's keep-out (twSkiKeep) leaves the edge trees standing, so a run reads as a glade.
  let grass = mix(${B(5595450)}, ${B(7303495)}, n1 * 0.5 + 0.5) * (n2 * 0.08 + 0.96);
  let straw = mix(${B(8223311)}, ${B(9208928)}, n3 * 0.5 + 0.5);
  let meadowLow = mix(grass, straw, smoothstep(0.0, 0.7, n3));
  let soil = mix(${B(8747872)}, ${B(7498840)}, n2 * 0.5 + 0.5);   // decomposed-granite soil
  let meadowHigh = mix(soil, meadowLow, smoothstep(0.1, 0.7, n1 * 0.6 + n2 * 0.4));
  var meadow = mix(meadowLow, meadowHigh, smoothstep(650.0, 1000.0, p.y + n1 * 60.0));
  let worn = smoothstep(0.5, 0.85, twN(p.xz * 0.05 + vec2f(3.1, 1.7))) * 0.6;
  meadow = mix(meadow, soil * 0.92, worn);
  // Homewood's and Diamond Peak's runs (format.js SKI_FOREST): seen from the lake the July runs are a dull
  // tan-green between the dark stands, not a pale stripe: the grass's own shade (the stems and the duff between them) takes the
  // meadow down toward the canopy, warmer and greener than it
  // outside a stand (Heavenly over South Lake) the same read from the lake, a smaller step: the grass's shade and its stems take the
  // straw toward a dull green-tan a little lighter than the forest round it, never a pale glyph on the mountain
  meadow *= mix(${z(bt.lake)}, ${z(bt.shade)}, stand);
  let north = clamp(-n.z * 3.0, 0.0, 1.0);
  let line = TU.season.x - TU.season2.w - north * TU.season.z;   // the season's snow line, m above the lake
  let snowW = smoothstep(line + 60.0, line + 200.0, p.y + n1 * 70.0) * smoothstep(0.1, 0.6, n2) * 0.8;
  let run = mix(meadow, ${B(13949146)}, snowW);
  let asphalt = mix(${B(3026476)}, ${B(4539455)}, (n2 * 0.5 + 0.5) * 0.6);
  // the ragged edge; in the ski areas' stand a narrower ramp of the mask's share (the run's edge against the trees) and its
  // fringe the duff under the edge trees, not bare dirt
  // the edge: ragged at two scales (the trees' own bites at 30 m, the glades' lobes at 120 m), wide outside a stand so the run melts
  // into the thinned trees at its sides
  let rag = 0.8 + 0.45 * (twN(p.xz * 0.035) * 0.5 + 0.5) + 0.3 * (1.0 - stand) * twN(p.xz * 0.009 + vec2f(2.3, 8.1));
  let sk = smoothstep(mix(${bt.lakeEdge[0].toFixed(2)}, ${bt.edge[0].toFixed(2)}, stand), mix(${bt.lakeEdge[1].toFixed(2)}, ${bt.edge[1].toFixed(2)}, stand), m.z * rag);
  var o = mix(mix(${B(4998716)}, run * 0.8, stand), run, sk); var w = sk;
  twRun = sk * (1.0 - m.x) * stand;
  // the town's paving under the roofs and in the car parks: pale worn concrete and grey lot asphalt, patched; its streets the sun's
  // aged grey asphalt, a darker worn line down the lanes (town-south.vtm: the air pack's land-use map)
  let n4 = twN(p.xz * 0.11 + vec2f(7.7, 3.3));
  let pave = mix(${B(gt.lot[0])}, ${B(gt.lot[1])}, smoothstep(-0.4, 0.6, n3 * 0.6 + n4 * 0.4)) * (0.93 + 0.07 * n2);
  o = mix(o, pave, m.w); w = max(w, m.w);
  let aged = mix(${B(gt.road[0])}, ${B(gt.road[1])}, smoothstep(-0.5, 0.5, n4)) * (0.95 + 0.05 * n2);
  o = mix(o, mix(asphalt, aged, twAged), m.x); w = max(w, m.x);
  o = mix(o, ${B(D.paint)} * (0.9 + 0.1 * n2), runwayPaint(p.xz, fpT) * twAged);
  twPaved = clamp(max(m.x, m.w), 0.0, 1.0);
  *A = mix(*A, o, clamp(w, 0.0, 1.0));
  // the Hwy 89 cut: not a paint; the ground's own colour shifted toward weathered decomposed granite's warm buff and a
  // touch lighter; the scar reads by the missing forest (the keep-out) and this shift
  let cut = m.y * (1.0 - m.x) * 0.8;
  let dg = *A * vec3f(1.13, 1.05, 0.9) * mix(1.0, 1.12, smoothstep(-0.3, 0.5, n2));
  *A = mix(*A, dg, cut);
  *fshare = *fshare * (1.0 - clamp(max(w, cut), 0.0, 1.0));
}`,Mt=e=>e.length?`
fn startStand(xz: vec2f, h: f32) -> f32 {
  let n = twN(xz / 700.0 + vec2f(1.7, 4.2)) * ${R.warp.toFixed(1)};
  var w = 0.0;
${e.map(([e,t,n,r,i,a,o])=>`  { let d = min(min(xz.x - ${e.toFixed(1)}, ${n.toFixed(1)} - xz.x), min(xz.y - ${t.toFixed(1)}, ${r.toFixed(1)} - xz.y)) + n;
    w = max(w, ${a.toFixed(3)} * smoothstep(${(-i).toFixed(1)}, ${R.edge.toFixed(1)}, d) * smoothstep(${o.toFixed(1)}, ${(o+15).toFixed(1)}, h)); }`).join(`
`)}
  return w;
}`:``,Nt={x0:E.x0,z0:E.z0,w:E.tw*E.tile,h:E.th*E.tile},H=Object.freeze({desktop:Object.freeze({...Nt,texel:8}),phone:Object.freeze({...Nt,texel:16}),crownK:1.35,rMax:12,gain:1,fix:4096,topQ:4,gMax:2,edgeM:300,lift:.7,fallback:.8,fallbackTop:16,look:Object.freeze({albedo:[.04,.061,.038],wrap:.3,sunK:.62,skyK:.62,view:Object.freeze({k:1.6,side:1,max:8})})}),Pt=(e,t=E)=>{let n={...e===`phone`?H.phone:H.desktop,x0:t.x0,z0:t.z0,w:t.tw*t.tile,h:t.th*t.tile};return{...n,nx:Math.round(n.w/n.texel),nz:Math.round(n.h/n.texel)}},Ft=e=>Number.isInteger(e)?`${e}.0`:String(e),It=`
struct CG { x0: f32, z0: f32, texel: f32, nx: u32, nz: u32, first: u32, count: u32, pad: u32 }
@group(0) @binding(0) var<uniform> G: CG;
@group(0) @binding(1) var<storage, read> inst: array<vec4f>;
@group(0) @binding(2) var<storage, read_write> sumC: array<atomic<u32>>;   // the cover's sums, then the packed words
@group(0) @binding(3) var<storage, read_write> sumT: array<atomic<u32>>;   // the tops (h × 16), then each texel's own word
@compute @workgroup_size(64) fn clear(@builtin(global_invocation_id) g: vec3u) {
  let k = g.x + g.y * 65535u * 64u;
  if (k >= G.nx * G.nz) { return; }
  atomicStore(&sumC[k], 0u); atomicStore(&sumT[k], 0u);
}
fn wAt(i: i32, j: i32, x: f32, z: f32, R: f32) -> f32 {
  let c = vec2f(G.x0 + (f32(i) + 0.5) * G.texel, G.z0 + (f32(j) + 0.5) * G.texel);
  return clamp((R - distance(c, vec2f(x, z))) / G.texel + 0.5, 0.0, 1.0);
}
// one crown (forest/canopy.js splatTree): its disc over the texels it touches, a tent weight normalised to the disc's area
@compute @workgroup_size(64) fn splat(@builtin(global_invocation_id) g: vec3u) {
  let q = g.x;
  if (q >= G.count) { return; }
  let rec = inst[G.first + q]; let p = bitcast<u32>(rec.w);
  if (((p >> 23u) & 1u) == 0u || ((p >> 22u) & 1u) == 1u || ((p >> 18u) & 15u) == 5u) { return; }   // invalid, a shrub, a snag (no crown)
  let h = f32(p & 1023u) * 0.1; let r = f32((p >> 10u) & 255u) * 0.1;
  let x = rec.x; let z = rec.y; let t = G.texel; let nx = i32(G.nx); let nz = i32(G.nz);
  let R = min(${Ft(H.rMax)}, max(0.5, ${Ft(H.crownK)} * r));
  let i0 = max(0, i32(floor((x - R - G.x0) / t))); let i1 = min(nx - 1, i32(floor((x + R - G.x0) / t)));
  let j0 = max(0, i32(floor((z - R - G.z0) / t))); let j1 = min(nz - 1, i32(floor((z + R - G.z0) / t)));
  if (i0 > i1 || j0 > j1) { return; }
  var sum = 0.0;
  for (var j = j0; j <= j1; j++) { for (var i = i0; i <= i1; i++) { sum += wAt(i, j, x, z, R); } }
  let area = 3.14159265 * R * R / (t * t); let hq = u32(round(h * 16.0));
  if (sum <= 1e-6) {
    let i = clamp(i32(floor((x - G.x0) / t)), 0, nx - 1); let j = clamp(i32(floor((z - G.z0) / t)), 0, nz - 1);
    let k = u32(j * nx + i);
    atomicAdd(&sumC[k], u32(round(area * ${Ft(H.fix)}))); atomicMax(&sumT[k], hq);
    return;
  }
  for (var j = j0; j <= j1; j++) { for (var i = i0; i <= i1; i++) {
    let w = wAt(i, j, x, z, R);
    if (w <= 0.0) { continue; }
    let k = u32(j * nx + i);
    atomicAdd(&sumC[k], u32(round(w / sum * area * ${Ft(H.fix)}))); atomicMax(&sumT[k], hq);
  } }
}
// the first resolve: each texel's cover share (1 − e^(−gain · sum), the sums a 5 × 5 binomial round it: a stand's density,
// not its single crowns) and its own top, packed into the tops' buffer
fn sumAt(i: i32, j: i32) -> f32 {
  let q = clamp(vec2i(i, j), vec2i(0), vec2i(i32(G.nx) - 1, i32(G.nz) - 1));
  return f32(atomicLoad(&sumC[u32(q.y) * G.nx + u32(q.x)]));
}
@compute @workgroup_size(8, 8) fn own(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= G.nx || g.y >= G.nz) { return; }
  let k = g.y * G.nx + g.x;
  let B5 = array<f32, 5>(1.0, 4.0, 6.0, 4.0, 1.0);
  var s5 = 0.0;
  for (var b = 0; b < 5; b++) { for (var a = 0; a < 5; a++) { s5 += B5[a] * B5[b] * sumAt(i32(g.x) + a - 2, i32(g.y) + b - 2); } }
  let c = 1.0 - exp(-${Ft(H.gain)} * s5 / 256.0 / ${Ft(H.fix)});
  let t = f32(atomicLoad(&sumT[k])) / 16.0;
  atomicStore(&sumT[k], u32(round(c * 255.0)) | (min(255u, u32(round(t * ${Ft(H.topQ)}))) << 8u));
}
fn ownAt(i: i32, j: i32) -> vec2f {
  let q = clamp(vec2i(i, j), vec2i(0), vec2i(i32(G.nx) - 1, i32(G.nz) - 1));
  let w = atomicLoad(&sumT[u32(q.y) * G.nx + u32(q.x)]);
  return vec2f(f32(w & 255u) / 255.0, f32((w >> 8u) & 255u) / ${Ft(H.topQ)});
}
// the second: a 3 × 3 smoothing of the cover, the covered texels' mean top, the canopy surface's slope (a Sobel on
// top × cover), packed into the sums' buffer (the terrain's read)
@compute @workgroup_size(8, 8) fn pack(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= G.nx || g.y >= G.nz) { return; }
  let i = i32(g.x); let j = i32(g.y);
  var cs = 0.0; var ws = 0.0; var ts = 0.0; var tw = 0.0; var gx = 0.0; var gz = 0.0;
  for (var b = -1; b <= 1; b++) { for (var a = -1; a <= 1; a++) {
    let o = ownAt(i + a, j + b); let wa = f32(2 - abs(a)); let wb = f32(2 - abs(b)); let k = wa * wb;
    cs += k * o.x; ws += k; ts += k * o.x * o.y; tw += k * o.x;
    gx += f32(a) * wb * o.x * o.y; gz += f32(b) * wa * o.x * o.y;
  } }
  let top = select(0.0, ts / tw, tw > 1e-6);
  let s = 127.5 / ${Ft(H.gMax)} / (8.0 * G.texel);
  let g8 = vec2u(clamp(round(vec2f(gx, gz) * s + 127.5), vec2f(0.0), vec2f(255.0)));
  atomicStore(&sumC[g.y * G.nx + g.x], u32(round(cs / ws * 255.0)) | (min(255u, u32(round(top * ${Ft(H.topQ)}))) << 8u) | (g8.x << 16u) | (g8.y << 24u));
}`,Lt=`
fn canopyWord(i: i32, j: i32) -> vec4f {
  let n = vec2i(i32(TU.canopy.w), i32(TU.canopy2.x));
  let q = clamp(vec2i(i, j), vec2i(0), n - 1);
  return unpack4x8unorm(canopyB[q.y * n.x + q.x]);
}
// the canopy at (x, z), bilinear: its cover, its top (m), its surface's slope east and south (m / m)
fn canopyAt(xz: vec2f) -> vec4f {
  let fc = (xz - TU.canopy.xy) * TU.canopy.z - 0.5; let i = floor(fc); let u = fc - i; let ii = vec2i(i);
  let c = mix(mix(canopyWord(ii.x, ii.y), canopyWord(ii.x + 1, ii.y), u.x), mix(canopyWord(ii.x, ii.y + 1), canopyWord(ii.x + 1, ii.y + 1), u.x), u.y);
  return vec4f(c.x, c.y * ${(255/H.topQ).toFixed(4)}, (c.zw * 2.0 - 1.0) * ${Ft(H.gMax)});
}
// the grid's own weight at (x, z): 1 inside, falling over its soft edge, 0 past it (and 0 before the canopy is attached)
fn canopyIn(xz: vec2f) -> f32 {
  let lo = xz - TU.canopy.xy; let hi = vec2f(TU.canopy.w, TU.canopy2.x) * TU.canopy2.w - lo;
  return smoothstep(0.0, ${Ft(H.edgeM)}, min(min(lo.x, lo.y), min(hi.x, hi.y))) * TU.canopy2.y;
}`;function Rt({device:e,reg:t,inst:n,ranges:r,variant:i=`full`,region:a=void 0}){let o=Pt(i===`phone`?`phone`:`desktop`,a),s=o.nx*o.nz,c=GPUBufferUsage.STORAGE,l=e.createBuffer({label:`canopy-words`,size:s*4,usage:c|GPUBufferUsage.COPY_SRC}),u=e.createBuffer({label:`canopy-tops`,size:s*4,usage:c}),d=e.createBuffer({label:`canopy-params`,size:256*r.length,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),f=(t,n,r)=>{let i=new ArrayBuffer(32);new Float32Array(i,0,3).set([o.x0,o.z0,o.texel]),new Uint32Array(i,12,5).set([o.nx,o.nz,n,r,0]),e.queue.writeBuffer(d,256*t,i)};r.forEach((e,t)=>f(t,e.first,e.count));let p=GPUShaderStage.COMPUTE,m=e.createBindGroupLayout({label:`canopy`,entries:[{binding:0,visibility:p,buffer:{type:`uniform`}},{binding:1,visibility:p,buffer:{type:`read-only-storage`}},{binding:2,visibility:p,buffer:{type:`storage`}},{binding:3,visibility:p,buffer:{type:`storage`}}]}),h=r.map((t,r)=>e.createBindGroup({label:`canopy-${r}`,layout:m,entries:[{binding:0,resource:{buffer:d,offset:256*r,size:32}},{binding:1,resource:{buffer:n}},{binding:2,resource:{buffer:l}},{binding:3,resource:{buffer:u}}]})),g=t.shader(`canopy`,It),_=e.createPipelineLayout({bindGroupLayouts:[m]});for(let e of[`clear`,`splat`,`own`,`pack`])t.add(`canopy-${e}`,{layout:_,compute:{module:g,entryPoint:e}});let v={runs:0,bytes:2*s*4,grid:[o.nx,o.nz],texel:o.texel};return{G:o,stats:v,buffer:l,setCount(e,t){f(e,r[e].first,t),r[e].count=t},run(e){e.setBindGroup(0,h[0]),e.setPipeline(t.get(`canopy-clear`)),e.dispatchWorkgroups(Math.min(65535,Math.ceil(s/64)),Math.ceil(s/64/65535)),e.setPipeline(t.get(`canopy-splat`)),r.forEach((t,n)=>{t.count&&(e.setBindGroup(0,h[n]),e.dispatchWorkgroups(Math.ceil(t.count/64)))}),e.setBindGroup(0,h[0]),e.setPipeline(t.get(`canopy-own`)),e.dispatchWorkgroups(Math.ceil(o.nx/8),Math.ceil(o.nz/8)),e.setPipeline(t.get(`canopy-pack`)),e.dispatchWorkgroups(Math.ceil(o.nx/8),Math.ceil(o.nz/8)),v.runs++},async read(){let t=e.createBuffer({size:s*4,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),n=e.createCommandEncoder();n.copyBufferToBuffer(l,0,t,0,s*4),e.queue.submit([n.finish()]),await t.mapAsync(GPUMapMode.READ);let r=new Uint32Array(t.getMappedRange().slice(0));return t.unmap(),t.destroy(),{nx:o.nx,nz:o.nz,x0:o.x0,z0:o.z0,texel:o.texel,words:r}}}}var U=Object.freeze({spray:1,curtain:2,bark:3,tuft:4,leaf:5,branchlet:6}),zt=Math.PI,Bt=2*Math.PI,Vt=Object.freeze({none:1,q:4096,half:2047.5}),Ht=(e,t)=>2+Math.round((r(e,-1,1)+1)*Vt.half)+Vt.q*Math.round((r(t,-1,1)+1)*Vt.half),Ut=e=>r(e,0,1);function Wt(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Gt=e=>Math.sqrt(Math.max(0,5.07*e*(1-e)*(1-.45*e))),Kt=Object.freeze([{id:`pine`,H:22,K:15,y0:.4,y1:.95,R0:.19,pw:.62,m0:6,m1:4,d0:.35,d1:-.1,up:0,bare:.3,jit:.35,Lk:[.45,1.2],W:.3,foliage:`pine`,rise:[.18,.32],tuft:[.42,.62,5,8],seed:101},{id:`lodgepole`,H:16,K:16,y0:.45,y1:.97,R0:.12,pw:.8,m0:5,m1:3.5,d0:.25,d1:.05,up:0,bare:.12,jit:.15,Lk:[.55,1.05],W:.34,foliage:`brush`,rise:[.1,.22],tuft:[.16,.24,1,2],txs:1.45,seed:211},{id:`whitefir`,H:24,K:19,y0:.05,y1:.96,R0:.2,pw:1.1,m0:6,m1:3.5,d0:.42,d1:.1,up:.06,bare:.06,jit:.22,Lk:[.45,1.2],W:.32,foliage:`fir`,cur:.7,rise:[.08,.2],seed:307},{id:`redfir`,H:26,K:22,y0:.07,y1:.96,R0:.175,pw:1.15,m0:6,m1:3.5,d0:.55,d1:.15,up:.08,bare:.05,jit:.22,Lk:[.45,1.2],W:.28,foliage:`fir`,cur:1,rise:[.1,.24],seed:401},{id:`cedar`,H:20,K:18,y0:.05,y1:.96,R0:.19,pw:.95,m0:6,m1:4,d0:.18,d1:-.05,up:.1,bare:.05,jit:.15,Lk:[.6,1.05],W:.4,foliage:`cedar`,cur:.45,rise:[.1,.24],txs:1.25,seed:503},{id:`snag`,H:14,K:9,y0:.36,y1:.84,R0:.06,pw:.6,m0:2.2,m1:1.4,d0:.2,d1:.08,up:0,bare:.3,jit:.25,Lk:[.4,1.2],W:0,foliage:`snag`,rise:[.05,.25],top:.88,seed:601},{id:`shrub`,H:1.2,foliage:`shrub`,seed:701},{id:`pine-young`,of:`pine`,H:15,K:15,y0:.24,y1:.97,R0:.18,pw:.95,m0:5,m1:3.5,d0:.25,d1:-.05,up:0,bare:.14,jit:.25,Lk:[.5,1.15],W:.3,foliage:`pine`,rise:[.16,.3],tuft:[.34,.5,4,7],seed:113},{id:`pine-old`,of:`pine`,H:30,K:13,y0:.45,y1:.93,R0:.22,pw:.45,m0:5.5,m1:4.5,d0:.4,d1:.05,up:0,bare:.26,jit:.45,Lk:[.4,1.2],W:.3,foliage:`pine`,rise:[.1,.26],tuft:[.5,.72,6,9],top:.955,seed:131},{id:`whitefir-young`,of:`whitefir`,H:14,K:16,y0:.03,y1:.97,R0:.17,pw:1.35,m0:5,m1:3,d0:.3,d1:.06,up:.08,bare:.04,jit:.18,Lk:[.5,1.15],W:.34,foliage:`fir`,cur:.55,rise:[.1,.22],seed:313},{id:`whitefir-old`,of:`whitefir`,H:36,K:20,y0:.08,y1:.95,R0:.25,pw:1.1,m0:6,m1:3.5,d0:.5,d1:.12,up:.05,bare:.12,jit:.3,Lk:[.4,1.2],W:.3,foliage:`fir`,cur:.85,rise:[.06,.18],seed:337},{id:`redfir-young`,of:`redfir`,H:15,K:18,y0:.04,y1:.97,R0:.15,pw:1.35,m0:5,m1:3,d0:.4,d1:.1,up:.1,bare:.03,jit:.18,Lk:[.5,1.15],W:.3,foliage:`fir`,cur:.8,rise:[.1,.24],seed:409},{id:`redfir-old`,of:`redfir`,H:38,K:22,y0:.1,y1:.95,R0:.225,pw:1.12,m0:6,m1:3.5,d0:.6,d1:.18,up:.06,bare:.1,jit:.3,Lk:[.4,1.2],W:.28,foliage:`fir`,cur:1.1,rise:[.08,.2],seed:433},{id:`aspen`,data:7,H:16,R0:.12,pw:.5,y0:.36,cy:.64,rx:.115,ry:.31,foliage:`aspen`,seed:811},{id:`aspen-place`,data:8,H:16,R0:.12,pw:.5,y0:.36,cy:.64,rx:.115,ry:.31,foliage:`aspen`,lobed:!0,seed:811},{id:`jeffrey`,data:9,H:28,K:11,y0:.42,y1:.94,R0:.25,pw:.5,m0:4.5,m1:3.5,d0:.3,d1:-.3,up:.18,bare:.36,jit:.85,Lk:[.45,1.25],W:.3,foliage:`pine`,rise:[.12,.45],tuft:[.38,.6,10,15],seed:907},{id:`jeffrey-old`,data:10,H:36,K:9,y0:.52,y1:.93,R0:.27,pw:.42,m0:4.5,m1:4,d0:.5,d1:-.15,up:.2,bare:.32,jit:.85,Lk:[.5,1.3],W:.3,foliage:`pine`,rise:[.04,.4],tuft:[.42,.66,11,16],top:.95,seed:919},{id:`jeffrey-young`,data:11,H:12,K:13,y0:.12,y1:.97,R0:.21,pw:.95,m0:5,m1:3.5,d0:.2,d1:-.1,up:.04,bare:.12,jit:.35,Lk:[.55,1.15],W:.3,foliage:`pine`,rise:[.15,.3],tuft:[.32,.5,7,11],seed:929}]);for(let e of Kt)e.foliage===`fir`?Object.assign(e,{K:Math.round(e.K*1.5),jit:Math.max(e.jit,.5),bare:e.bare+.1,d0:e.d0*1.5,d1:e.d1*1.5,cur:e.cur*1.7,W:e.W*.85,Lk:[.35,1.2],deadU:.3,deadP:.2}):e.foliage===`cedar`?Object.assign(e,{K:Math.round(e.K*1.6),jit:.5,bare:.18,d0:.42,W:.28,cur:.95,Lk:[.4,1.05],deadU:.3,deadP:.2}):e.foliage===`pine`?Object.assign(e,{bare:e.bare+.08,jit:Math.max(e.jit,.5),deadU:.28,deadP:.25}):e.foliage===`brush`&&Object.assign(e,{jit:.35,bare:.2,deadU:.28,deadP:.2});var qt=Object.freeze([Object.freeze([-3780,-24440,-2900,-23580]),Object.freeze([12840,-6520,13360,-5440])]),Jt=Object.freeze(Kt.map((e,t)=>e.of?Kt.findIndex(t=>t.id===e.of):e.data??t)),Yt=Object.freeze(Kt.map((e,t)=>e.data==null?null:Object.freeze({data:e.data,layer:t})).filter(Boolean)),Xt=Object.freeze([{layer:0,trees:[7,0,8],q0:.15,q1:.3},{layer:2,trees:[9,2,10],q0:.11,q1:.3},{layer:3,trees:[11,3,12],q0:.12,q1:.3}]),Zt=1.2,Qt=625341585,$t=Object.freeze({n:5,lap:.85,roll:.6,wide:.8,limb:.22}),en=e=>Kt[e].txs??1;function tn(e,i,a=!1){let o=Kt[e];if(o.foliage===`shrub`)return nn(o,i);if(o.foliage===`aspen`)return rn(e,o,i);let s=o.H,c=Wt(o.seed),l=new an,u=(i.R-.015)*s,d=(o.top??.985)*s,f=e=>o.R0*s*Math.max(.02,1-e/(1.015*s))**+o.pw+.014*s,p=(e,n)=>t(.25,.9,e/f(n)),m=e=>n(.62,1,Ut(e/s)),h=o.txs??1,g=c()*Bt,_=.012*s*(.5+.5*c()),v=Math.cos(g)*_,y=Math.sin(g)*_,b=g+2+c()*2,x=Math.cos(b)*_*.6,S=Math.sin(b)*_*.6,C=e=>{let t=r(e/s,0,1),n=Math.sin(t*zt);return[v*t*t+x*n*t,y*t*t+S*n*t]},w=[],ee=0,T=(o.y1-o.y0)*s/Math.max(1,o.K-1);for(let e=0;e<o.K;e++){let t=e/(o.K-1),r=(o.y0+(o.y1-o.y0)*t**.92)*s+(e>0&&e<o.K-1?(c()-.5)*2*o.jit*T:0),i=f(r)*(.92+.16*c()),a=Math.max(1,Math.round(n(o.m0,o.m1,t)+(c()-.5)*.9)),l=e*2.4+c()*.8;for(let e=0;e<a;e++){let d=c(),p=c(),m=c(),h=c(),_=c(),v=c(),y=c(),x=c();if(y<o.bare)continue;let S=l+(e+(d-.5)*.6)*Bt/a,C=i*n(o.Lk[0],o.Lk[1],p);if(x<.08?C*=1.22:x>.93&&(C*=.6),o.foliage===`snag`&&(C=(.025+.06*p)*s*(1.1-t*.6)),o.foliage===`pine`||o.foliage===`fir`||o.foliage===`cedar`){let e=Ut((Math.cos(S-g+.65*Math.sin(7*t))-.25)/.75),n=.5+.5*Math.cos(13*t+b),r=o.foliage===`pine`?.48:.32;C*=1-r*e*(.35+.65*n)*(1-t*t)}C=Math.min(C,f(r)*1.32),C>u/1.09&&(C=u/1.09,ee++);let T=r+(m-.5)*.024*s,E=n(o.rise[0],o.rise[1],h),D=n(o.d0,o.d1,t)*(.8+.45*_);D=Math.min(D,(T+.028*s)/C);let O=Math.max(.15,C*(o.W-.04+.08*v)),te=C>=1.5?0:C>=.82?1:2;w.push({id:w.length,a:S,ca:Math.cos(S),sa:Math.sin(S),L:C,W:O,y0:T,rise:E,k2:(E+D)/C,up:o.up,cls:te,u:t,cur:.5+.5*c(),r:c()})}}if(o.foliage!==`snag`)for(let e=0;e<3;e++){let t=c()*Bt,n=(.016+.01*c())*s,r=d-(.035-.012*e)*s;w.push({id:w.length,a:t,ca:Math.cos(t),sa:Math.sin(t),L:n,W:Math.max(.15,n*.34),y0:r,rise:.25,k2:.6/n,up:0,cls:2,u:1,cur:.3,r:c()})}let E=(e,t,n,r)=>{let i=C(e.y0);return[i[0]+t*e.ca-r*e.sa,n,i[1]+t*e.sa+r*e.ca]},D=(e,t)=>{let n=t*e.L;return e.y0+e.rise*n-e.k2*n*n+e.up*e.L*Ut((t-.55)/.45)**2},O=(e,t)=>{let n=t*e.L;return e.rise-2*e.k2*n+e.up*2*Ut((t-.55)/.45)/.45},te=(e,t,n,r,i,a,o,c,u,d)=>l.put(e[0]/s,e[1]/s,e[2]/s,t[0],t[1],t[2],n,r,i,a,o,c,u,d),ne=(e,t)=>[t[0]*e.ca-t[2]*e.sa,t[1],t[0]*e.sa+t[2]*e.ca],k=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},re=e=>a?Ht(e[0]/s,e[2]/s):Vt.none;for(let e of w){let t=o.foliage;if(o.deadU&&e.u<o.deadU&&e.cls<2&&Wt(e.id*7919+o.seed)()<o.deadP){let t=Math.min(.006*s,.03+.02*e.L)*.8,n=e;{let r=l.nv,i=.55+.35*e.r;for(let e=0;e<=3;e++){let r=i*e/3*n.L,a=n.y0+n.rise*r*.6-.25*n.k2*r*r,o=t*(1-.75*e/3);for(let e=0;e<=4;e++){let t=e*Bt/4,i=Math.cos(t),s=Math.sin(t),c=C(n.y0);te([c[0]+r*n.ca-s*o*n.sa,a+i*o,c[1]+r*n.sa+s*o*n.ca],ne(n,[0,i,s]),U.bark,.5,.4*m(a),-2,t*o,r,0,1)}}for(let e=0;e<3;e++)for(let t=0;t<4;t++){let n=r+e*5+t,i=n+4+1;l.tri(n,i,n+1),l.tri(n+1,i,i+1)}}continue}let r=(t,r,i,o=0,s=h,c=null)=>{c!=null&&a&&(s=re(E(e,c*e.L,D(e,c),0)));let u=[7,5,3][e.cls],d=i*e.W,f=l.nv,g=.38/e.W,_=Math.cos(o),v=Math.sin(o);for(let i=0;i<=u;i++){let a=t+(r-t)*i/u,o=a*e.L,c=D(e,a)-.03,l=O(e,a),f=d*Gt(Math.min((a-t)/(r-t)/1.06*1+0,1))*(a>1?.5:1)+.07,h=p(o,c);for(let t=-1;t<=1;t++){let r=t*f,i=g*r*r*(t?1.15:1),a=r*_+i*v,u=r*v-i*_,d=k(ne(e,[-l*_,_,2*g*r*1.15*_-v]));te(E(e,o,c+u,a),d,U.spray,n(.35,.8,h),n(.15,.9,h)*m(c),e.id,o,r,Math.abs(t),s)}}for(let e=0;e<u;e++)for(let t=0;t<2;t++){let n=f+e*3+t,r=n+3;l.tri(n,n+1,r),l.tri(n+1,r+1,r)}},i=(t,r)=>{let i=[7,5,3][e.cls],a=l.nv,o=(.16+.2*e.cur)*Math.sqrt(e.L)*r*(e.cls===2?.8:1);for(let r=0;r<=i;r++){let a=t+(1.02-t)*r/i,s=a*e.L,c=D(e,a)-.03,l=o*(.35+.65*Math.sin(zt*Math.min(1,a*.9+.08))),u=p(s,c);for(let t=0;t<2;t++)te(E(e,s,c-t*l,0),[-e.sa,0,e.ca],U.curtain,n(.3,.7,u),n(.1,.5,u)*m(c),e.id,s,t*l,t,h)}for(let e=0;e<i;e++){let t=a+e*2,n=t+2;l.tri(t,t+1,n),l.tri(t+1,n+1,n)}if(e.cls<2){let t=.72,i=t*e.L,a=D(e,t)-.03,o=1.22*e.W*Gt(t)*.95,s=(.14+.16*e.cur)*Math.sqrt(e.L)*r,c=p(i,a),u=l.nv,d=.38/e.W;for(let t=-1;t<=1;t++)for(let r=0;r<2;r++){let l=t*o;te(E(e,i,a-d*l*l-r*s*(t?.7:1),l),k([e.ca,.3,e.sa]),U.curtain,n(.3,.7,c),n(.1,.5,c)*m(a),e.id,l+7+e.id,r*s,r,h)}for(let e=0;e<2;e++){let t=u+e*2,n=t+2;l.tri(t,t+1,n),l.tri(t+1,n+1,n)}}},c=(t,n)=>{let r=l.nv;for(let r=0;r<=4;r++){let i=t*r/4,a=i*e.L,o=D(e,i),s=n*(1-.7*r/4),c=re(E(e,a,o,0));for(let t=0;t<=4;t++){let n=t*Bt/4,r=Math.cos(n),i=Math.sin(n);te(E(e,a,o+r*s,i*s),ne(e,[0,r,i]),U.bark,.55,.45*m(o),e.id,n*s,a,0,c)}}for(let e=0;e<4;e++)for(let t=0;t<4;t++){let n=r+e*5+t,i=n+4+1;l.tri(n,i,n+1),l.tri(n+1,i,i+1)}},u=(t,r,i)=>{let a=[t[0],Math.min(t[1],d-r*1.1),t[2]],o=Wt(i),s=p(Math.hypot(a[0]-C(a[1])[0],a[2]-C(a[1])[1]),a[1]),c=o()*Bt,u=re(a);for(let t=0;t<5;t++){let d=1-(2*t+1)/5,f=Math.sqrt(1-d*d),p=t*2.39996+c,h=k([f*Math.cos(p),d*.8+.2*(o()-.5),f*Math.sin(p)]),g=k([h[2],0,-h[0]]);Math.hypot(h[0],h[2])<.001&&(g=[1,0,0]);let _=k([h[1]*g[2]-h[2]*g[1],h[2]*g[0]-h[0]*g[2],h[0]*g[1]-h[1]*g[0]]),v=l.nv,y=r*(.8+.35*o());for(let r=0;r<4;r++){let o=r&1?1:-1,c=r&2?1:-1,l=[g[0]*o+_[0]*c,g[1]*o+_[1]*c,g[2]*o+_[2]*c];te([a[0]+l[0]*y,a[1]+l[1]*y,a[2]+l[2]*y],k([l[0]+h[0]*.7,l[1]+h[1]*.7+.25,l[2]+h[2]*.7]),U.tuft,Ut(n(.4,.85,s)*(1+.4*l[1])),Ut(n(.2,.95,s)*m(a[1])*(1+.45*l[1])),e.id*7+t+i%5,o*y,c*y,y,u)}l.tri(v,v+1,v+2),l.tri(v+1,v+3,v+2)}},f=(t,r,i,a,o,s,c,u,d)=>{let f=t*e.L,h=D(e,t)-.02,g=C(e.y0),_=[g[0]+f*e.ca,h,g[1]+f*e.sa],v=Math.cos(s),y=Math.sin(s)*r,b=[e.ca*v-e.sa*y,0,e.sa*v+e.ca*y],x=[-b[2],0,b[0]],S=Math.cos(c),w=Math.sin(c),ee=l.nv,T=.3/Math.max(a,.05);for(let e=0;e<=2;e++){let t=e/2,r=t*i,s=a*Gt(Math.min(.15+.85*t,1))+.03,c=-o*t*t+.04*i*t;for(let e=-1;e<=1;e++){let a=e*s,o=T*a*a,l=a*S+o*w,u=a*w-o*S,f=[_[0]+b[0]*r+x[0]*l,_[1]+c+u,_[2]+b[2]*r+x[2]*l],h=p(Math.hypot(f[0]-C(f[1])[0],f[2]-C(f[1])[1]),f[1]);te(f,[-x[0]*w,S,-x[2]*w],U.branchlet,n(.35,.8,h),n(.15,.9,h)*m(f[1]),d,t,e,Math.abs(e),i)}}for(let e=0;e<2;e++)for(let t=0;t<2;t++){let n=ee+e*3+t,r=n+3;l.tri(n,n+1,r),l.tri(n+1,r+1,r)}},g=(t,n)=>{let r=Wt(e.id*7349+o.seed*31+17);c(.9,Math.min(.005*s,.025+.015*e.L)*(e.cls===2?.5:.8));let i=.17+.06*r(),a=0;for(let o=.25+.2*r();o<e.L*1.04;o+=i*(.8+.4*r()),a++){let i=o/e.L,s=1-i,c=Math.min(.85,.22+.55*Math.sqrt(Math.max(0,s))*Math.min(1,e.L/1.6))*(.75+.5*r()),l=c*(.32+.12*r()),u=a%2?1:-1,d=.75+.45*r();r()<.08||(f(i,u,c,l,c*(.1+.55*r()),d,t*u+(r()-.5)*.9,n,e.id),r()<.6&&f(i,-u,c*.7,l*.8,c*(.55+.4*r()),d+.3,t*-u+(r()-.5)*.7-.25,n,e.id))}f(1,1,.35+.2*r(),.14,.05,0,t,n,e.id)};if(t===`fir`)a?(g(0,h),i(.2,o.cur*.7)):(r(.02,1.09,1.22),i(.1,o.cur));else if(t===`cedar`)a?(g(.85,h),i(.3,o.cur*.6)):(r(.04,1.06,.95,.85,h),r(.04,1.06,.95,-.85,h),i(.2,o.cur));else if(t===`brush`){if(a){c(.8,.012*s*$t.limb);let t=Wt(e.id*5381+o.seed*13+7),n=.66/$t.n;for(let e=0;e<$t.n;e++){let i=.4+(e+.5)*n;r(i-$t.lap*n,i+$t.lap*n,$t.wide,(t()-.5)*$t.roll,h,i)}}else c(.45,.012*s*.35),r(.4,1.06,1,0,h);let t=Math.round(n(o.tuft[2],o.tuft[3],e.r));for(let r=0;r<t;r++){let t=1-.18*r;u(E(e,t*e.L,D(e,t)+.02,0),n(o.tuft[0],o.tuft[1],Wt(e.id*31+r)()),e.id*13+r)}}else if(t===`pine`){c(.92,Math.min(.006*s,.035+.025*e.L)*(e.cls===2?.6:1));let t=e.cls===2?2:Math.round(n(o.tuft[2],o.tuft[3],e.r)),r=Wt(e.id*977+5);for(let i=0;i<t;i++){let t=i===0?1:n(.4,.95,r()),a=i===0?0:(r()-.5)*.7*e.L*(1-t+.3),s=t*e.L,c=n(o.tuft[0],o.tuft[1],r())*(e.cls===2?.75:1)*(i===0?1.15:1);u(E(e,s,D(e,t)+c*.25+(r()-.3)*.15,a),c,e.id*17+i)}if(a&&e.cls<2){let t=Wt(e.id*4241+o.seed*7+3),r=2+Math.floor(t()*3);for(let i=0;i<r;i++){let r=n(.4,.85,t()),a=r*e.L,c=D(e,r),d=C(e.y0),f=(t()<.5?-1:1)*n(.5,1,t()),p=e.L*n(.22,.42,t()),h=n(.05,.45,t()),g=e.ca*Math.cos(f)-e.sa*Math.sin(f),_=e.sa*Math.cos(f)+e.ca*Math.sin(f),v=[d[0]+a*e.ca,c,d[1]+a*e.sa],y=e=>[v[0]+g*p*e,v[1]+h*p*e-.1*p*e*e,v[2]+_*p*e],b=l.nv,x=Math.min(.004*s,.02+.01*e.L);for(let t=0;t<=2;t++){let n=t/2,r=y(n),i=x*(1-.7*n),a=re(r);for(let t=0;t<=3;t++){let o=t*Bt/3,s=Math.cos(o),c=Math.sin(o);te([r[0]-c*i*_,r[1]+s*i,r[2]+c*i*g],[-c*_,s,c*g],U.bark,.55,.45*m(r[1]),e.id,o*i,n*p,0,a)}}for(let e=0;e<2;e++)for(let t=0;t<3;t++){let n=b+e*4+t,r=n+3+1;l.tri(n,r,n+1),l.tri(n+1,r,r+1)}let S=1+Math.floor(t()*3);for(let r=0;r<S;r++){let a=y(r===0?1:n(.45,.9,t())),s=n(o.tuft[0],o.tuft[1],t())*(r===0?1.05:.85);u([a[0],a[1]+s*.2,a[2]],s,e.id*29+i*5+r+1e3)}}}}else t===`snag`&&c(1,.03+.05*e.L)}{let e=l.nv,t=i.trunk*s*.55,r=i.cb*s;for(let e=0;e<22;e++){let i=-.05*s+(d+.05*s)*e/21,a=C(i),c=Ut(i/s),u=n(t,o.foliage===`snag`?.35*t:.1*t,Ut(i/d))*(i<.03*s?1+.5*(.03*s-Math.max(i,-.02*s))/(.05*s):1),f=o.foliage===`snag`?.9:i<r?.8:n(.35,.8,c*c),p=o.foliage===`snag`?.8:i<r?.55:n(.1,.7,c*c);for(let e=0;e<=7;e++){let t=e*Bt/7,n=Math.cos(t),r=Math.sin(t);l.put((a[0]+n*u)/s,i/s,(a[1]+r*u)/s,n*.995,.0998,r*.995,U.bark,f,p,-1,t*u,i,0,1)}}for(let t=0;t<21;t++)for(let n=0;n<7;n++){let r=e+t*8+n,i=r+7+1;l.tri(r,i,r+1),l.tri(r+1,i,i+1)}}return l.finish({layer:e,id:o.id,boughs:w.length,clipped:ee})}function nn(e,n){let r=e.H,i=Wt(e.seed),a=new an,o=n.R-.08,s=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]};for(let e=0;e<15;e++){let t=e*2.39996+i()*.5,n=(.45+.4*i())*o,s=.12+.25*i(),c=a.nv,l=(.01+.006*i())/r;for(let i=0;i<=4;i++){let o=i/4,c=Math.cos(t)*n*o,u=Math.sin(t)*n*o,d=s*Math.sin(o*zt*.6)*(1-.3*o)+.02;for(let i=0;i<=4;i++){let s=i*Bt/4,f=Math.cos(s),p=Math.sin(s);a.put(c-Math.sin(t)*f*l,d+p*l,u+Math.cos(t)*f*l,-Math.sin(t)*f,p,Math.cos(t)*f,U.bark,.35,.2,e,s*l*r,o*n*r,0,1)}}for(let e=0;e<4;e++)for(let t=0;t<4;t++){let n=c+e*5+t,r=n+4+1;a.tri(n,r,n+1),a.tri(n+1,r,r+1)}}let c=[[.3,.14,.56,.34],[-.4,-.2,.46,.24],[.05,-.45,.27,.18],[-.1,.4,.25,.14]];for(let e=0;e<110;e++){let n=c[e%7<3?0:e%7<5?1:e%7-3],l=n[2]*o/1.04,u=n[3],d=e*2.39996+i()*.4,f=Math.acos(1-1.05*(e+.5)/110)*(.85+.25*i()),p=.55+.6*i()*i(),m=[Math.cos(d)*Math.sin(f),Math.cos(f),Math.sin(d)*Math.sin(f)],h=[n[0]+m[0]*l*p,Math.max(.03,.05+m[1]*u*p),n[1]+m[2]*l*p],g=(.11+.09*i())*(1.2-.5*m[1]),_=s([m[0]*.8,m[1]+.35,m[2]*.8]),v=s([_[2],0,-_[0]]);(!isFinite(v[0])||Math.hypot(v[0],v[2])<.001)&&(v=[1,0,0]);let y=s([_[1]*v[2]-_[2]*v[1],_[2]*v[0]-_[0]*v[2],_[0]*v[1]-_[1]*v[0]]),b=(i()-.5)*1.2,x=Math.cos(b),S=Math.sin(b),C=[v[0]*x+y[0]*S,v[1]*x+y[1]*S,v[2]*x+y[2]*S],w=[y[0]*x-v[0]*S,y[1]*x-v[1]*S,y[2]*x-v[2]*S];h[1]=Math.max(h[1],.01+g*(Math.abs(C[1])+Math.abs(w[1])));let ee=.3+.65*t(.55,1,p)*(.5+.5*t(0,.3,h[1])),T=.25+.75*t(.3,1,m[1]*p),E=a.nv;for(let t=0;t<=2;t++)for(let n=0;n<=2;n++){let i=n-1,o=t-1,c=(1-.5*(i*i+o*o))*g*.25,l=[h[0]+(C[0]*i+w[0]*o)*g+_[0]*c,h[1]+(C[1]*i+w[1]*o)*g+_[1]*c,0+h[2]+(C[2]*i+w[2]*o)*g+_[2]*c];l[1]=Math.max(l[1],.005);let u=s([_[0]+(C[0]*i+w[0]*o)*.45,_[1]+(C[1]*i+w[1]*o)*.45,_[2]+(C[2]*i+w[2]*o)*.45]);a.put(l[0],l[1],l[2],u[0],u[1],u[2],U.leaf,ee,T,e,i*g*r,o*g*r,Math.hypot(i,o)/Math.SQRT2,1)}for(let e=0;e<2;e++)for(let t=0;t<2;t++){let n=E+e*3+t;a.tri(n,n+1,n+3),a.tri(n+1,n+4,n+3)}}return a.finish({layer:6,id:e.id,boughs:110})}function rn(e,n,r){let i=n.H,a=Wt(n.seed),o=new an,s=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},c=a()*Bt,l=.012,u=e=>[Math.cos(c)*l*e*e,Math.sin(c)*l*e*e],d=(e,t,n)=>{let r=o.nv;for(let r=0;r<e.length;r++){let a=e[r],c=e[Math.min(e.length-1,r+1)],l=e[Math.max(0,r-1)],u=s([c[0]-l[0],c[1]-l[1],c[2]-l[2]]),d=Math.abs(u[2])<.9?[0,0,1]:[1,0,0],f=s([u[1]*d[2]-u[2]*d[1],u[2]*d[0]-u[0]*d[2],u[0]*d[1]-u[1]*d[0]]),p=s([u[1]*f[2]-u[2]*f[1],u[2]*f[0]-u[0]*f[2],u[0]*f[1]-u[1]*f[0]]);for(let e=0;e<=5;e++){let s=e*Bt/5,c=Math.cos(s),l=Math.sin(s),u=[f[0]*c+p[0]*l,f[1]*c+p[1]*l,f[2]*c+p[2]*l];o.put(a[0]+u[0]*t[r],a[1]+u[1]*t[r],a[2]+u[2]*t[r],u[0],u[1],u[2],U.bark,.75,.6,n,s*t[r]*i,a[1]*i,0,1)}}for(let t=0;t<e.length-1;t++)for(let e=0;e<5;e++){let n=r+t*6+e,i=n+5+1;o.tri(n,i,n+1),o.tri(n+1,i,i+1)}},f=r.trunk*.6,p=[],m=[];for(let e=0;e<14;e++){let t=-.04+.98*e/13,n=u(t);p.push([n[0],t,n[1]]),m.push(f*(1-.85*Math.max(0,t)/.94)*(t<.02?1.25:1))}d(p,m,-1);let h=[];for(let e=0;e<11;e++){let t=n.y0+(n.cy+n.ry*.55-n.y0)*(e+a()*.7)/11,r=e*2.39996+a()*.8,i=u(t),o=n.rx*(.85+.55*a())*Math.sqrt(Math.max(.15,1-((t-n.cy)/n.ry)**2)),s=.6+.6*a(),c=[],l=[];for(let e=0;e<=3;e++){let n=e/3;c.push([i[0]+Math.cos(r)*o*n,t+s*o*n-.25*o*n*n,i[1]+Math.sin(r)*o*n]),l.push(f*.35*(1-.7*n))}d(c,l,e);for(let e=0;e<4;e++){let e=.45+.55*a();h.push([c[0][0]+(c[3][0]-c[0][0])*e,c[0][1]+(c[3][1]-c[0][1])*e,c[0][2]+(c[3][2]-c[0][2])*e])}}let g=!!n.lobed,_=[],v=g?6:0;for(let e=0;e<v;e++){let t=(e+.15+.7*a())/v,r=n.y0-.05+(.93-n.y0+.05)*t,i=e*2.39996+a()*1.2,o=Math.sin(Math.PI*Math.min(1,.18+.82*t)**.8)**.7,s=n.rx*(.3+.5*a())*o,c=u(r);_.push({c:[c[0]+Math.cos(i)*s,r,c[1]+Math.sin(i)*s],rx:n.rx*(.42+.3*a())*(.45+.75*o),ry:n.ry*(.2+.14*a()),thin:e===0?.55:0})}let y=g?170:150;for(let e=0;e<y;e++){let c=g?_[e%v]:null;if(g&&a()<c.thin){a(),a(),a(),a();continue}let l=e*2.39996+a()*.5,d=Math.acos(1-2*(g?e*7%y+.5:e+.5)/y),f=(g?.45:.5)+(g?.6:.62)*Math.sqrt(a())*(.8+.4*a()),p=[Math.cos(l)*Math.sin(d),Math.cos(d),Math.sin(l)*Math.sin(d)],m=u(n.cy),b=g?[c.c[0]+p[0]*c.rx*f,c.c[1]+p[1]*c.ry*f,c.c[2]+p[2]*c.rx*f]:[m[0]+p[0]*n.rx*f,n.cy+p[1]*n.ry*f,m[1]+p[2]*n.rx*f];if(e%(g?5:2)==0&&h.length){let t=h[e*7%h.length];b=[.3*b[0]+.7*t[0],.3*b[1]+.7*t[1],.3*b[2]+.7*t[2]]}if(g){let e=Math.hypot(b[0],b[2]),t=r.R-.05;e>t&&(b[0]*=t/e,b[2]*=t/e)}let x=.034+.018*a();b[1]=g?Math.max(.33+1.3*x,Math.min(b[1],.975-1.3*x)):Math.min(b[1],.975-1.3*x);let S=s([p[0]/n.rx,p[1]/n.ry*.6+.3,p[2]/n.rx]),C=s([S[2],0,-S[0]]);Math.hypot(S[0],S[2])<.001&&(C=[1,0,0]);let w=s([S[1]*C[2]-S[2]*C[1],S[2]*C[0]-S[0]*C[2],S[0]*C[1]-S[1]*C[0]]),ee=(a()-.5)*1.6,T=Math.cos(ee),E=Math.sin(ee),D=[C[0]*T+w[0]*E,C[1]*T+w[1]*E,C[2]*T+w[2]*E],O=[w[0]*T-C[0]*E,w[1]*T-C[1]*E,w[2]*T-C[2]*E],te=.4+.55*t(.6,1,f)*(.6+.4*t(-.6,.8,p[1])),ne=.3+.7*t(-.2,1,p[1]*f),k=o.nv;for(let t=0;t<=2;t++)for(let n=0;n<=2;n++){let r=n-1,a=t-1,c=(1-.5*(r*r+a*a))*x*.3,l=[b[0]+(D[0]*r+O[0]*a)*x+S[0]*c,b[1]+(D[1]*r+O[1]*a)*x+S[1]*c,b[2]+(D[2]*r+O[2]*a)*x+S[2]*c],u=s([S[0]+(D[0]*r+O[0]*a)*.45,S[1]+(D[1]*r+O[1]*a)*.45,S[2]+(D[2]*r+O[2]*a)*.45]);o.put(l[0],l[1],l[2],u[0],u[1],u[2],U.leaf,te,ne,1e3+e,r*x*i,a*x*i,Math.hypot(r,a)/Math.SQRT2,1)}for(let e=0;e<2;e++)for(let t=0;t<2;t++){let n=k+e*3+t;o.tri(n,n+1,n+3),o.tri(n+1,n+4,n+3)}}return o.finish({layer:e,id:n.id,boughs:11+y,clipped:0})}var an=class{constructor(){this.v=[],this.i=[],this.nv=0}put(...e){for(let t=0;t<14;t++)this.v.push(e[t]);return this.nv++}tri(e,t,n){this.i.push(e,t,n)}finish(e){let t=Float32Array.from(this.v),n=Uint32Array.from(this.i),r=new Float64Array(this.nv*3),i=e=>e===U.spray||e===U.curtain||e===U.branchlet;for(let e=0;e<n.length;e+=3){let a=n[e]*14,o=n[e+1]*14,s=n[e+2]*14;if(!i(t[a+6]))continue;let c=t[o]-t[a],l=t[o+1]-t[a+1],u=t[o+2]-t[a+2],d=t[s]-t[a],f=t[s+1]-t[a+1],p=t[s+2]-t[a+2],m=l*p-u*f,h=u*d-c*p,g=c*f-l*d;m*t[a+3]+h*t[a+4]+g*t[a+5]<0&&(m=-m,h=-h,g=-g);for(let t of[n[e],n[e+1],n[e+2]])r[t*3]+=m,r[t*3+1]+=h,r[t*3+2]+=g}for(let e=0;e<this.nv;e++){let n=e*14,a=Math.hypot(r[e*3],r[e*3+1],r[e*3+2]);i(t[n+6])&&a>1e-12&&(t[n+3]=r[e*3]/a,t[n+4]=r[e*3+1]/a,t[n+5]=r[e*3+2]/a)}let a=0,o=-1/0,s=1/0;for(let e=0;e<this.nv;e++){let n=e*14;a=Math.max(a,Math.hypot(t[n],t[n+2])),o=Math.max(o,t[n+1]),s=Math.min(s,t[n+1])}return{...e,V:t,I:n,nv:this.nv,ni:n.length,reach:a,top:o,bottom:s}}};function on(e,t=!1){return e.map((e,n)=>tn(n,e,t))}var W=Object.freeze({full:Object.freeze({n:1024,texel:1}),half:Object.freeze({n:512,texel:2}),slices:12,move:.125,sunMove:.012,ahead:.3,kMax:3.5,stem:.35,penumbra:.0093,tailThin:.35,tipTexels:.6,ragged:.3,dapple:.25,edge:.15,aglTexel:125,fade:16,stand:Object.freeze({e:.153,reach:14,k:.9,sun:Object.freeze([.24,.42]),fp:Object.freeze([1.5,3]),open:Object.freeze([.03,.12])})});function sn(e,t=1){let n=Math.max(0,e)/W.aglTexel;return n>=t*.8&&n<t*2.2?t:Math.min(4,Math.max(1,2**Math.floor(Math.log2(Math.max(n,1)))))}var cn=Object.freeze({skyUnder:.35}),ln={pine:[.4,.72,.42],lodgepole:[.45,.7,.24],whitefir:[.06,.88,.47],redfir:[.07,.9,.43],cedar:[.05,.86,.47],snag:[.55,.25,.14],aspen:[.36,.7,.46],jeffrey:[.39,.72,.48]},un=e=>ln[Object.keys(ln).find(t=>e.startsWith(t))]??ln.pine,dn=Object.freeze(Array.from({length:16},(e,t)=>{let n=t<7?Kt[t]:Kt.find(e=>e.data===t);return Object.freeze(un(n?.id??`pine`))})),G=e=>Number.isInteger(e)?`${e}.0`:String(e),fn=`
struct MU { x0: f32, z0: f32, texel: f32, n: f32, k: vec4f }   // k: the shadow's reach x, z; the half the pack writes (its first word)
@group(0) @binding(0) var<uniform> M: MU;`,pn=`${fn}
@group(0) @binding(1) var<storage, read> inst: array<vec4f>;
var<private> CROWN: array<vec3f, 16> = array<vec3f, 16>(${dn.map(([e,t,n])=>`vec3f(${G(e)}, ${G(t)}, ${G(n)})`).join(`, `)});
struct MV { @builtin(position) pos: vec4f, @location(0) w: vec2f, @location(1) @interpolate(flat) a: vec4f, @location(2) @interpolate(flat) b: vec4f, @location(3) @interpolate(flat) kind: vec2f }
// a tree's two quads (6 vertices each): 0-5 its crown's disc (shade), 6-11 its shadow's capsule round the line from its foot to its
// top's shadow; a record not valid, a shrub's (air mode draws none: its shade would be a dark disc on the ground), or out of the
// window, is put off the target
@vertex fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> MV {
  let rec = inst[ii]; let p = bitcast<u32>(rec.w);
  var o: MV; o.pos = vec4f(2.0, 2.0, 2.0, 1.0);
  if (((p >> 22u) & 3u) != 2u) { return o; }
  let h = f32(p & 1023u) * 0.1; let r = f32((p >> 10u) & 255u) * 0.1; let c = CROWN[(p >> 18u) & 15u];
  let R = clamp(${G(H.crownK)} * r, 0.5, min(${G(H.rMax)}, c.z * h));   // (no wider than its card draws it)
  let foot = rec.xy; let tip = foot + M.k.xy * h;
  let shadow = vi >= 6u; let q = vi % 6u;
  let corner = vec2f(select(-1.0, 1.0, q == 1u || q == 2u || q == 4u), select(-1.0, 1.0, q == 2u || q == 4u || q == 5u));
  let pad = M.texel;
  var w: vec2f;
  if (!shadow) { w = foot + corner * (R + pad); }
  else {
    // the quad round the segment foot → tip, R + a texel wide on every side
    let L = length(tip - foot); let ax = select(vec2f(1.0, 0.0), (tip - foot) / max(L, 1e-4), L > 1e-4); let side = vec2f(-ax.y, ax.x);
    w = foot + ax * (select(-R - pad, L + R + pad, corner.x > 0.0)) + side * corner.y * (R + pad);
  }
  let ext = M.texel * M.n;
  let uv = (w - vec2f(M.x0, M.z0)) / ext;
  o.pos = vec4f(uv.x * 2.0 - 1.0, 1.0 - uv.y * 2.0, 0.5, 1.0);
  o.w = w; o.a = vec4f(foot, foot + M.k.xy * h * c.x); o.b = vec4f(tip, R, h); o.kind = vec2f(select(0.0, 1.0, shadow), c.y);
  return o;
}
// value noise in [0, 1] on a unit grid (a hash per corner): the crowns' lobes and the dapples, fixed to the ground so a rebuild
// draws them where they were
fn cmH(q: vec2f) -> f32 {
  var h = (bitcast<u32>(vec2i(q).x) * 0x8da6b343u) ^ (bitcast<u32>(vec2i(q).y) * 0xd8163841u);
  h = (h ^ (h >> 15u)) * 0x2c1b3c6du; h = h ^ (h >> 12u);
  return f32(h & 65535u) / 65535.0;
}
fn cmNoise(x: vec2f) -> f32 {
  let i = floor(x); let u = x - i; let w = u * u * (3.0 - 2.0 * u);
  return mix(mix(cmH(i), cmH(i + vec2f(1.0, 0.0)), w.x), mix(cmH(i + vec2f(0.0, 1.0)), cmH(i + vec2f(1.0, 1.0)), w.x), w.y);
}
// the distance from p to a cone's shadow: a disc of radius r1 at a narrowing to a disc of radius r2 whose far edge is b (iq's uneven
// capsule; r2 about a texel, so the thin tip is not lost between texels and ends at b); a disc alone when the shadow is shorter
fn coneShadow(p: vec2f, a: vec2f, b: vec2f, r1: f32, r2: f32) -> f32 {
  let L0 = length(b - a);
  if (L0 <= r1) { return length(p - a) - r1; }
  let ax = (b - a) / L0; let L = L0 - r2;
  let q0 = vec2f(abs(dot(p - a, vec2f(-ax.y, ax.x))), dot(p - a, ax));
  let s = (r1 - r2) / L; let cs = sqrt(max(1.0 - s * s, 0.0));
  let k = dot(q0, vec2f(-s, cs));
  if (k < 0.0) { return length(q0) - r1; }
  if (k > cs * L) { return length(q0 - vec2f(0.0, L)) - r2; }
  return dot(q0, vec2f(cs, s)) - r1;
}
fn segDist(p: vec2f, a: vec2f, b: vec2f) -> f32 { let ba = b - a; let t = clamp(dot(p - a, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0); return length(p - a - ba * t); }
@fragment fn fs(v: MV) -> @location(0) vec4f {
  let foot = v.a.xy; let base = v.a.zw; let tip = v.b.xy; let R = v.b.z;
  var d: f32; var soft = M.texel; var k = v.kind.y;
  if (v.kind.x < 0.5) { d = length(v.w - foot) - 0.9 * R; soft = max(0.5 * R, M.texel); }   // (the shade's edge soft over half the crown)
  else {
    // away from the crown the shadow softens (the sun's disc: a penumbra of its angular width times the distance) and thins (the
    // light through the needles along a grazing ray); its tip ends round, as wide as its penumbra there, so it still ends at the
    // treetop's own shadow
    let L = max(length(tip - base), 1e-3); let along = clamp(dot(v.w - base, tip - base) / (L * L), 0.0, 1.0);
    let r2 = min(max(${G(W.tipTexels)} * M.texel, 0.5 * (M.texel + ${G(W.penumbra)} * L)), 0.5 * R);
    // the edge wanders by a share of the shadow's local radius (lobes about a third of the crown across), so a crown's shadow
    // reads ragged like the crown, not a capsule; the far end (the conifer's narrow spire) stays smooth, so the tip stays where the
    // sun puts it
    let rLoc = mix(R, r2, along) * (1.0 - smoothstep(0.6, 0.9, along));
    let lobe = (cmNoise(v.w / max(0.6 * R, 1.0)) - 0.5) * 2.0 * ${G(W.ragged)} * rLoc;
    d = min(coneShadow(v.w, base, tip, R, r2) + lobe, segDist(v.w, foot, base) - ${G(W.stem)});
    soft = M.texel + ${G(W.penumbra)} * along * L;
    k *= (1.0 - ${G(W.tailThin)} * along) * (1.0 - ${G(W.dapple)} * smoothstep(0.55, 0.85, cmNoise(v.w * 0.4 + vec2f(17.0, 3.0))) * (1.0 - smoothstep(0.6, 0.9, along)));
  }
  let cov = clamp(0.5 - d / soft, 0.0, 1.0) * k;
  if (cov <= 0.0) { discard; }
  return select(vec4f(cov, 0.0, 0.0, 0.0), vec4f(0.0, cov, 0.0, 0.0), v.kind.x > 0.5);
}`,mn=`${fn}
@group(0) @binding(1) var src: texture_2d<f32>;
@group(0) @binding(2) var<storage, read_write> dst: array<u32>;
@compute @workgroup_size(8, 8) fn pack(@builtin(global_invocation_id) g: vec3u) {
  let n = u32(M.n);
  if (g.x >= n || g.y >= n) { return; }
  let t = textureLoad(src, vec2i(g.xy), 0);
  dst[u32(M.k.z) + g.y * n + g.x] = u32(round(saturate(t.r) * 255.0)) | (u32(round(saturate(t.g) * 255.0)) << 8u);
}`,hn=`
fn cmapTexel(i: i32, j: i32, at: u32) -> vec2f {
  let n = i32(TU.cmap.w); let q = clamp(vec2i(i, j), vec2i(0), vec2i(n - 1));
  let w = cmapB[at + u32(q.y * n + q.x)];
  return vec2f(f32(w & 255u), f32((w >> 8u) & 255u)) / 255.0;
}
fn cmapBil(xz: vec2f, win: vec3f, at: u32) -> vec2f {
  let fc = (xz - win.xy) / win.z - 0.5; let i = floor(fc); let u = fc - i; let ii = vec2i(i);
  return mix(mix(cmapTexel(ii.x, ii.y, at), cmapTexel(ii.x + 1, ii.y, at), u.x), mix(cmapTexel(ii.x, ii.y + 1, at), cmapTexel(ii.x + 1, ii.y + 1, at), u.x), u.y);
}
// one map's read: fp the pixel's footprint (m), sd the sun's level direction; once the footprint is over a texel, four reads across
// it (the map has no mips: a thin shadow would alias), spread twice as far along the sun as across it, so the shadows' long edges
// blur into shade as the eye climbs, not into a comb of light and dark streaks
fn cmapOne(xz: vec2f, fp: f32, sd: vec2f, win: vec3f, at: u32) -> vec2f {
  if (fp <= win.z) { return cmapBil(xz, win, at); }
  let o = 0.35 * min(fp, 8.0 * win.z);
  let a = select(vec2f(1.0, 0.0), normalize(sd), dot(sd, sd) > 1e-6) * o; let c = vec2f(-a.y, a.x);
  return 0.25 * (cmapBil(xz + 2.0 * a + 0.5 * c, win, at) + cmapBil(xz - 2.0 * a - 0.5 * c, win, at) + cmapBil(xz + c - a, win, at) + cmapBil(xz - c + a, win, at));
}
fn cmapEdge(xz: vec2f, win: vec3f) -> f32 {
  let lo = xz - win.xy; let hi = vec2f(win.z * TU.cmap.w) - lo;
  return smoothstep(0.0, ${G(W.edge)} * win.z * TU.cmap.w, min(min(lo.x, lo.y), min(hi.x, hi.y)));
}
// the shown map's half and the old's
fn cmapHalf(old: bool) -> u32 { let h = select(TU.cmap2.z, 1.0 - TU.cmap2.z, old); return u32(h) * u32(TU.cmap.w * TU.cmap.w); }
// the read: the shown map, faded from the old one while it goes (each in its own window); its weight (cmapIn) likewise
fn cmapAt(xz: vec2f, fp: f32, sd: vec2f) -> vec2f {
  let cur = cmapOne(xz, fp, sd, TU.cmap.xyz, cmapHalf(false));
  if (TU.cmap2.y <= 0.0) { return cur; }
  return mix(cur, cmapOne(xz, fp, sd, TU.cmap3.xyz, cmapHalf(true)), TU.cmap2.y);
}
// the stand's mean shadow at xz for the sun s (toward it): isotropic, from the canopy grid (render/canopy.js canopyAt: cover, top).
// The terrain takes it over the map's own shadows where those would comb: under a low sun every tree's shadow is as long (kMax), and
// the lit gaps between their rows run hundreds of metres along the sun; and where a pixel spans texels, the map's shadows alias
fn cmapStand(xz: vec2f, s: vec3f) -> vec2f {
  let lv = length(s.xz); let k = min(lv / max(s.y, 1e-3), ${G(W.kMax)});
  let u = select(vec2f(0.0), s.xz / max(lv, 1e-4), lv > 1e-4) * k * ${G(W.stand.reach)};
  let c0 = canopyAt(xz); let c1 = canopyAt(xz + 0.5 * u); let c2 = canopyAt(xz + u);
  let cov = clamp((c0.x + c1.x + c2.x) / 3.0, 0.0, 0.98); let top = max(max(c0.y, c1.y), max(c2.y, 8.0));
  return vec2f(${G(W.stand.k)} * (1.0 - pow(1.0 - cov, 1.0 + ${G(W.stand.e)} * k * top)), cov);
}
// the floor's shadow: the map's (cm: its shade and shadow at xz, fp the pixel's footprint), taken over by the stand's mean under a low
// sun or once a pixel spans the map's texels: inside a stand wholly (its rows' lit gaps were the comb), on open ground only where the
// mean is darker (a lone tree there keeps its own long shadow)
fn cmapShadow(cm: vec2f, xz: vec2f, fp: f32, s: vec3f) -> f32 {
  let w = max(1.0 - smoothstep(${G(W.stand.sun[0])}, ${G(W.stand.sun[1])}, s.y), smoothstep(${G(W.stand.fp[0])}, ${G(W.stand.fp[1])}, fp / TU.cmap.z));
  if (w <= 0.0) { return cm.y; }
  let st = cmapStand(xz, s);
  return mix(cm.y, mix(max(cm.y, st.x), st.x, smoothstep(${G(W.stand.open[0])}, ${G(W.stand.open[1])}, st.y)), w);
}
fn cmapIn(xz: vec2f) -> f32 {
  var w = cmapEdge(xz, TU.cmap.xyz);
  if (TU.cmap2.y > 0.0) { w = mix(w, cmapEdge(xz, TU.cmap3.xyz), TU.cmap2.y); }
  return w * TU.cmap2.x;
}`;function gn(e){let t=Math.max(e[1],.001),n=-e[0]/t,r=-e[2]/t,i=Math.hypot(n,r),a=i>W.kMax?W.kMax/i:1;return[n*a,r*a]}function _n({device:e,reg:t,inst:n,tier:r=`full`}){let a=W[r]??W.full,o=a.n,s=1,c=1,l=e.createTexture({label:`canopy-map-draw`,size:[o,o],format:`rg8unorm`,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),u=e.createBuffer({label:`canopy-map`,size:2*o*o*4,usage:GPUBufferUsage.STORAGE}),d=e.createBuffer({label:`canopy-map-u`,size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),f=GPUShaderStage.VERTEX,p=GPUShaderStage.FRAGMENT,m=GPUShaderStage.COMPUTE,h=e.createBindGroupLayout({label:`canopy-map-draw`,entries:[{binding:0,visibility:f|p,buffer:{type:`uniform`}},{binding:1,visibility:f,buffer:{type:`read-only-storage`}}]}),g=e.createBindGroupLayout({label:`canopy-map-pack`,entries:[{binding:0,visibility:m,buffer:{type:`uniform`}},{binding:1,visibility:m,texture:{sampleType:`float`}},{binding:2,visibility:m,buffer:{type:`storage`}}]}),_=e.createBindGroup({layout:h,entries:[{binding:0,resource:{buffer:d}},{binding:1,resource:{buffer:n}}]}),v=e.createBindGroup({layout:g,entries:[{binding:0,resource:{buffer:d}},{binding:1,resource:l.createView()},{binding:2,resource:{buffer:u}}]}),y=t.shader(`canopy-map`,pn),b=t.shader(`canopy-map-pack`,mn);t.add(`canopy-map`,{layout:e.createPipelineLayout({bindGroupLayouts:[h]}),vertex:{module:y,entryPoint:`vs`},fragment:{module:y,entryPoint:`fs`,targets:[{format:`rg8unorm`,blend:{color:{operation:`add`,srcFactor:`one`,dstFactor:`one`},alpha:{operation:`add`,srcFactor:`one`,dstFactor:`one`}}}]},primitive:{topology:`triangle-list`,cullMode:`none`}}),t.add(`canopy-map-pack`,{layout:e.createPipelineLayout({bindGroupLayouts:[g]}),compute:{module:b,entryPoint:`pack`}});let x=[0,0,a.texel,o,0,0,0,0,0,0,a.texel,0],S=new Float32Array(8),C=null,w=null,ee=1,T=0,E={builds:0,draws:0,trees:0},D=(t,n,r,i)=>{S.set([t,n,r,o,i[0],i[1],(1-ee)*o*o,0]),e.queue.writeBuffer(d,0,S)};function O(e,n,r,i){let a=e.beginRenderPass({label:`canopy-map`,colorAttachments:[{view:l.createView(),loadOp:r?`clear`:`load`,storeOp:`store`,clearValue:{r:0,g:0,b:0,a:0}}],...i?{timestampWrites:i}:{}});a.setPipeline(t.get(`canopy-map`)),a.setBindGroup(0,_);for(let[e,t]of n)a.draw(12,t,0,e),E.draws++,E.trees+=t;a.end()}function te(e,n){let r=e.beginComputePass({label:`canopy-map-pack`,...n?{timestampWrites:n}:{}});r.setPipeline(t.get(`canopy-map-pack`)),r.setBindGroup(0,v),r.dispatchWorkgroups(Math.ceil(o/8),Math.ceil(o/8)),r.end()}return{U:x,buffer:u,stats:E,get extent(){return x[2]*o},get busy(){return!!C},update({eye:e,fwd:t,sun:n,agl:r=0,ranges:i,version:l,all:u=!1}){if(C?.packed){let e=x[4]===1;return x[8]=x[0],x[9]=x[1],x[10]=x[2],x[0]=C.x0,x[1]=C.z0,x[2]=C.texel,x[3]=o,x[4]=1,ee=1-ee,x[6]=ee,T=e?W.fade:0,x[5]=T/W.fade,w={cx:C.cx,cz:C.cz,k:C.k,version:C.version,texel:C.texel},C=null,E.builds++,!0}if(T>0)return T=u?0:T-1,x[5]=T/W.fade,!0;if(C)return!1;c=sn(r,c);let d=a.texel*s*c,f=d*o,p=Math.hypot(t[0],t[2]),m=W.ahead*f*p,h=e[0]+(p>1e-6?t[0]/p:0)*m,g=e[2]+(p>1e-6?t[2]/p:0)*m,_=gn(n);if(!(!w||w.version!==l||w.texel!==d||Math.hypot(h-w.cx,g-w.cz)>W.move*f||Math.hypot(_[0]-w.k[0],_[1]-w.k[1])>W.sunMove))return!1;let v=d*8,y=Math.round((h-f/2)/v)*v,b=Math.round((g-f/2)/v)*v,S=Math.hypot(_[0],_[1])*64,D=i(y-S,b-S,y+f+S,b+f+S);return C={x0:y,z0:b,k:_,version:l,cx:h,cz:g,texel:d,draws:D,at:0,perSlice:Math.max(1,u?D.length:Math.ceil(D.length/W.slices)),drawn:!1,packed:!1},!1},encode(e,t){return!C||C.packed?!1:C.drawn?(te(e,t),C.packed=!0,!0):(D(C.x0,C.z0,C.texel,C.k),O(e,C.draws.slice(C.at,C.at+C.perSlice),C.at===0,t),C.at+=C.perSlice,C.at>=C.draws.length&&(C.drawn=!0),!0)},coarse(e){s=e?2:1,C=null},off(){let e=x[4];return x[4]=0,x[5]=0,T=0,w=null,C=null,e!==0},async probe(n,r,{size:a=256,at:o=1}={}){let{packBits:s}=await i(async()=>{let{packBits:e}=await import(`./format-vJOLm9hG.js`);return{packBits:e}},__vite__mapDeps([0,1]),import.meta.url),c=Array.isArray(n)?n:[n],l=c[0],u=e.createBuffer({size:16*c.length,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});c.forEach((t,n)=>{e.queue.writeBuffer(u,16*n,new Float32Array([t.x,t.z,t.y??0,0])),e.queue.writeBuffer(u,16*n+12,new Uint32Array([s(t.h,t.r,t.layer??0,!!t.shrub)]))});let d=e.createBuffer({size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),f=gn(r),p=l.x-a*o/2,m=l.z-a*o/2;e.queue.writeBuffer(d,0,new Float32Array([p,m,o,a,f[0],f[1],0,0]));let g=e.createTexture({size:[a,a],format:`rg8unorm`,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_SRC}),_=e.createBindGroup({layout:h,entries:[{binding:0,resource:{buffer:d}},{binding:1,resource:{buffer:u}}]}),v=Math.ceil(a*2/256)*256,y=e.createBuffer({size:v*a,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),b=e.createCommandEncoder(),x=b.beginRenderPass({colorAttachments:[{view:g.createView(),loadOp:`clear`,storeOp:`store`,clearValue:{r:0,g:0,b:0,a:0}}]});x.setPipeline(t.get(`canopy-map`)),x.setBindGroup(0,_),x.draw(12,c.length,0,0),x.end(),b.copyTextureToBuffer({texture:g},{buffer:y,bytesPerRow:v},[a,a]),e.queue.submit([b.finish()]),await y.mapAsync(GPUMapMode.READ);let S=new Uint8Array(y.getMappedRange()),C=new Float32Array(a*a),w=new Float32Array(a*a);for(let e=0;e<a;e++)for(let t=0;t<a;t++)C[e*a+t]=S[e*v+t*2]/255,w[e*a+t]=S[e*v+t*2+1]/255;y.unmap();for(let e of[y,g,d,u])e.destroy();return{x0:p,z0:m,texel:o,n:a,k:f,shade:Array.from(C),shadow:Array.from(w)}}}}var K=Object.freeze({duff:Object.freeze([[.088,.066,.044],[.128,.098,.064]]),manzanita:Object.freeze([.04,.054,.028]),boulder:Object.freeze([.14,.12,.088]),log:Object.freeze([.105,.088,.064]),logCell:16,logShare:.35,meadow:Object.freeze([[.122,.104,.064],[.088,.094,.048]]),bare:Object.freeze([.165,.145,.108]),path:Object.freeze([.16,.14,.104]),pathW:.8,pathSlope:100,stand:Object.freeze([.08,.4]),pool:.5,poolAt:Object.freeze([.3,.9]),standDark:.55,under:Object.freeze({c:Object.freeze([.014,.022,.011]),w:Object.freeze([.6,1]),fp:Object.freeze([.1,.6])}),open:Object.freeze({dark:1,low:.45,high:.78,tint:Object.freeze([.9,.8,.68]),patch:Object.freeze([.42,.58])}),sparse:Object.freeze([.27,.52]),gain:1.2,olive:Object.freeze([1,.9,.92]),oliveAt:Object.freeze([1500,4e3]),gainAt:Object.freeze([350,900]),lowSun:.8,bedFloor:.35,bed:.75}),vn=e=>`vec3f(${e.map(e=>e.toFixed(3)).join(`, `)})`,yn=`
fn afEdge(x: f32, a: f32, b: f32, fp: f32, s: f32) -> f32 { let w = 0.5 * fp / s; return smoothstep(a - w, b + w, x); }
// a value noise (render/terrain.js vnoise) and its gradient: (value, d/dx, d/dy), from the same four hashes
fn afNoiseG(p: vec2f) -> vec3f {
  let i = floor(p); let f = fract(p); let u = f * f * (3.0 - 2.0 * f); let du = 6.0 * f * (1.0 - f);
  let a = hash(i); let b = hash(i + vec2f(1.0, 0.0)); let c = hash(i + vec2f(0.0, 1.0)); let d = hash(i + vec2f(1.0, 1.0));
  let k = a - b - c + d;
  return vec3f(a + (b - a) * u.x + (c - a) * u.y + k * u.x * u.y, du * vec2f(b - a + k * u.y, c - a + k * u.x));
}
fn afSeg(p: vec2f, a: vec2f, b: vec2f) -> f32 { let ba = b - a; let t = clamp(dot(p - a, ba) / dot(ba, ba), 0.0, 1.0); return length(p - a - ba * t); }
// the floor under the stand at xz: its albedo; shade: the crowns' shade over it (the canopy map's r); sd: the sun's level direction
// (toward it, its length the sun's level share: a high sun lights the boulders' and logs' tops, a low one their sides)
fn airDuff(xz: vec2f, fp: f32, shade: f32, sd: vec2f) -> vec3f {
  let sl = length(sd); let su = select(vec2f(1.0, 0.0), sd / max(sl, 1e-4), sl > 1e-4);
  // the boulders' field (below) and, turned over, the duff's 3 m mottle: a boulder sits in its darkest patch (one noise for both)
  let bg = afNoiseG(xz / 3.7 + vec2f(1.7, 6.1));
  let n1 = 1.0 - bg.x; let n2 = vnoise(xz / 13.0 + vec2f(2.1, 7.7));
  var n3 = 0.5; if (fp < 1.0) { n3 = mix(vnoise(xz / 0.9), 0.5, fp); }   // (the finest grain only while a pixel is under a metre)
  var c = mix(${vn(K.duff[0])}, ${vn(K.duff[1])}, n2) * (0.84 + 0.3 * mix(n1, 0.5, saturate(fp / 3.0)) + 0.1 * n3);
  c *= 1.0 - 0.25 * shade;   // under a crown: needles thicker and damp
  let mz = afEdge(vnoise(xz / 6.5 + vec2f(9.1, 3.3)) * 0.75 + n1 * 0.25, 0.6, 0.68, fp, 5.0);
  c = mix(c, ${vn(K.manzanita)} * (0.8 + 0.4 * n3), mz * (1.0 - 0.6 * shade));
  // boulders: few, broken outlines (the grain cuts their edge), each its own tone; a dome on the boulder's field: lit where the
  // field falls toward the sun, shaded where it falls away (read only on a boulder's own field), and its shadow on the duff away from
  // the sun (gone past a 3 m pixel); both from the field's gradient toward the sun (its value that far along the sun, to first order)
  let bf = bg.x * 0.75 + n3 * 0.25; let bSun = dot(bg.yz, su) * (0.75 / 3.7);
  let bd = afEdge(bf, 0.74, 0.78, fp, 3.0);
  var bl = 1.0;
  if (fp < 3.0) {
    let fade = 1.0 - smoothstep(1.0, 3.0, fp);
    let bsh = afEdge(bf + bSun * (0.6 + 1.6 * sl), 0.74, 0.78, fp, 3.0) * (1.0 - bd);
    c *= 1.0 - 0.45 * bsh * sl * fade;
    bl = 1.0 + clamp(-bSun * 3.6, -0.45, 0.3) * sl * fade;
  }
  c = mix(c, ${vn(K.boulder)} * (0.7 + 0.5 * n2) * bl, bd);
  // the fallen logs: a cell's log by its hash (its centre, its angle, its length), the log's width 0.6 m; gone past a 1.2 m pixel
  // (no cells read there). A log is at most 7.5 m from its cell's centre, so the cell and its nearer neighbours hold every log here
  var lg = 0.0; var lgLit = 1.0; var lgSh = 0.0;
  if (fp < 1.2) {
    let cell = floor(xz / ${K.logCell.toFixed(1)});
    let nb = select(vec2f(-1.0), vec2f(1.0), fract(xz / ${K.logCell.toFixed(1)}) > vec2f(0.5));
    for (var k = 0; k < 4; k++) {
      let q = cell + vec2f(select(0.0, nb.x, (k & 1) == 1), select(0.0, nb.y, (k & 2) == 2)); let h = hash(q * 1.37 + vec2f(3.1, 7.9));
      if (h > ${K.logShare.toFixed(2)}) { continue; }
      let c0 = (q + vec2f(hash(q + vec2f(1.1, 0.0)), hash(q + vec2f(0.0, 2.3)))) * ${K.logCell.toFixed(1)};
      let an = hash(q + vec2f(5.5, 5.5)) * 3.1416; let half = 3.0 + 4.5 * hash(q + vec2f(8.8, 1.2));
      let au = vec2f(cos(an), sin(an)); let ax = au * half;
      // the log's width tapers to its ends (a broken top, a root end), its cross-section a cylinder: across it, the side toward the
      // sun lit, the far side shaded; beside it on the far side its shadow
      let rel = xz - c0; let al = clamp(dot(rel, au) / half, -1.0, 1.0); let w = 0.3 * (1.0 - 0.45 * al * al);
      let side = dot(rel, vec2f(-au.y, au.x)) / w;
      let d0 = afSeg(xz, c0 - ax, c0 + ax);
      if (d0 > w + 1.0 + fp) { continue; }   // (its shadow reaches 0.75 m past it)
      let cov = saturate(0.5 - (d0 - w) / max(fp, 0.05));
      if (cov > lg) { lg = cov; lgLit = 1.0 + 0.45 * clamp(side * dot(vec2f(-au.y, au.x), su), -1.0, 1.0) * sl; }
      lgSh = max(lgSh, saturate(0.5 - (afSeg(xz + su * (0.25 + 0.5 * sl), c0 - ax, c0 + ax) - w) / max(fp, 0.05)));
    }
    let fade = 1.0 - smoothstep(0.4, 1.2, fp);
    lg *= fade; lgSh *= fade * (1.0 - lg);
  }
  c *= 1.0 - 0.4 * lgSh * sl;
  return mix(c, ${vn(K.log)} * (0.85 + 0.3 * n3) * lgLit, lg);
}
// a clearing's dry meadow at xz: straw grass, greener in its hollows, bare patches and a footpath
fn airMeadow(xz: vec2f, fp: f32) -> vec3f {
  let n1 = vnoise(xz / 5.0 + vec2f(4.4, 2.2)); let n2 = vnoise(xz / 23.0 + vec2f(7.1, 9.3));
  var n3 = 0.5; if (fp < 1.0) { n3 = mix(vnoise(xz / 1.3), 0.5, fp); }
  var c = mix(${vn(K.meadow[0])}, ${vn(K.meadow[1])}, smoothstep(0.55, 0.8, n2)) * (0.82 + 0.3 * mix(n1, 0.5, saturate(fp / 4.0)) + 0.12 * n3);
  c = mix(c, ${vn(K.bare)} * (0.85 + 0.25 * n3), afEdge(vnoise(xz / 8.0 + vec2f(3.9, 0.7)) * 0.8 + n1 * 0.2, 0.7, 0.76, fp, 6.0));
  // the path: a contour of a slow noise (a line that winds and never closes in a few hundred metres), where another noise allows one;
  // its width from the noise's mean slope (about 1 / 100 a metre), read only while a pixel is under 4 m
  if (fp >= 4.0) { return c; }
  let dist = abs(vnoise(xz / 70.0 + vec2f(11.0, 3.0)) - 0.5) * ${K.pathSlope.toFixed(1)};
  let on = smoothstep(0.45, 0.6, vnoise(xz / 160.0 + vec2f(1.0, 9.0)));
  let pw = saturate(0.5 - (dist - ${(K.pathW/2).toFixed(2)}) / max(fp, 0.05)) * on * (1.0 - smoothstep(1.0, 4.0, fp));
  return mix(c, ${vn(K.path)} * (0.9 + 0.2 * n3), pw);
}`,bn=Object.freeze({aspectM:250,southM:100,fullM:150,cavityM:80,noiseM:[60,20],slope:[.32,.5],fpM:[8,30],spread:.25,slopeW:.05}),xn=`
fn snowCover(elev: f32, n: vec3f, cavity: f32, p: vec2f, snowLine: f32, fp: f32) -> f32 {
  let slope1 = 1.0 - n.y;
  let northness = -n.z / max(length(n.xz), 1e-6) * smoothstep(0.02, 0.15, slope1);
  let k = smoothstep(${bn.fpM[0].toFixed(1)}, ${bn.fpM[1].toFixed(1)}, fp); let keep = 1.0 - k;
  let half = ${bn.spread.toFixed(2)} * (k * ${(bn.cavityM+bn.noiseM[1]).toFixed(1)} + fp * length(n.xz) / max(n.y, 1e-4));
  let nBig = vnoise(p * 0.0021) * 2.0 - 1.0;
  var nSmall = 0.0; var nFine = 0.0;
  if (keep > 0.0) { nSmall = vnoise(p * 0.031) * 2.0 - 1.0; nFine = vnoise(p * 0.23) * 2.0 - 1.0; }
  let floor = snowLine - ${bn.aspectM.toFixed(1)};
  let line = max(floor, snowLine - max(northness, 0.0) * ${bn.aspectM.toFixed(1)} + max(-northness, 0.0) * ${bn.southM.toFixed(1)} + keep * (cavity * ${bn.cavityM.toFixed(1)} + nSmall * ${bn.noiseM[1].toFixed(1)})
    + nBig * ${bn.noiseM[0].toFixed(1)});
  return smoothstep(max(line - half, floor), line + ${bn.fullM.toFixed(1)} + half, elev)
    * (1.0 - smoothstep(${bn.slope[0].toFixed(2)} - k * ${bn.slopeW.toFixed(2)}, ${bn.slope[1].toFixed(2)} + k * ${bn.slopeW.toFixed(2)}, slope1 + keep * nFine * 0.05));
}`,Sn=Object.freeze({layer:12,tileM:3.2,maxTurn:.5,exp:7,contrast:.6,skip:[.03,.06],near:25,far:40,grain:[.45,1.8],gamma:1.4,grainK:1,normalK:1.2,side:.35}),Cn=2*Math.sqrt(3),wn=(e,t=4)=>e.toFixed(t),Tn=(e=`off`)=>e===`on`?`
const RD_GRID = ${wn(Cn,8)}; const RD_TILE = ${wn(Sn.tileM,3)}; const RD_L = ${Sn.layer};
struct RdTri { w: vec3f, v1: vec2f, v2: vec2f, v3: vec2f }
fn rdGrid(st: vec2f) -> RdTri {
  let p = st * RD_GRID;
  let sk = vec2f(p.x - p.y * 0.57735027, p.y * 1.15470054);
  let base = floor(sk); let fr = fract(sk);
  let z = 1.0 - fr.x - fr.y; let s = step(0.0, -z); let s2 = 2.0 * s - 1.0;
  var o: RdTri; o.w = vec3f(-z * s2, s - fr.y * s2, s - fr.x * s2);
  o.v1 = base + vec2f(s, s); o.v2 = base + vec2f(s, 1.0 - s); o.v3 = base + vec2f(1.0 - s, s);
  return o;
}
// a tile's read: the sample position (turned about the tile's centre, shifted by its hash) and the turn's cosine and sine
fn rdTap(st: vec2f, v: vec2f) -> vec4f {
  let cen = vec2f(v.x + v.y * 0.5, v.y / 1.15470054) / RD_GRID;
  let off = vec2f(hash(v + vec2f(3.7, 1.3)), hash(v + vec2f(19.1, 7.9)));
  let a = (hash(v.yx + vec2f(71.31, 71.31)) * 2.0 - 1.0) * ${wn(Sn.maxTurn)};
  let cs = cos(a); let si = sin(a); let d = st - cen;
  return vec4f(vec2f(d.x * cs + d.y * si, d.y * cs - d.x * si) + cen + off, cs, si);
}
// a tile's normal-map slope (GL: x along u, y against the image's rows) turned back into the projection's frame
fn rdBack(nm: vec2f, t: vec4f) -> vec2f {
  let g = vec2f(nm.x, -nm.y);
  let b = vec2f(g.x * t.z - g.y * t.w, g.x * t.w + g.y * t.z);
  return vec2f(b.x, -b.y);
}
struct RdS { col: vec3f, n: vec2f }
fn rdRead(st: vec2f, lod: f32) -> RdS {
  let g = rdGrid(st);
  var b = pow(max(g.w, vec3f(0.0)), vec3f(${wn(Sn.exp,1)}));
  let top = max(b.x, max(b.y, b.z));
  b *= smoothstep(vec3f(${wn(Sn.skip[0],3)}), vec3f(${wn(Sn.skip[1],3)}), b / max(top, 1e-6));
  let t1 = rdTap(st, g.v1); let t2 = rdTap(st, g.v2); let t3 = rdTap(st, g.v3);
  var c1 = vec4f(0.5); var c2 = vec4f(0.5); var c3 = vec4f(0.5); var q1 = vec4f(0.5); var q2 = vec4f(0.5); var q3 = vec4f(0.5);
  if (b.x > 0.0) { c1 = textureSampleLevel(tDetail, sDetail, t1.xy, RD_L, lod); q1 = textureSampleLevel(tDetail, sDetail, t1.xy, RD_L + 1, lod); }
  if (b.y > 0.0) { c2 = textureSampleLevel(tDetail, sDetail, t2.xy, RD_L, lod); q2 = textureSampleLevel(tDetail, sDetail, t2.xy, RD_L + 1, lod); }
  if (b.z > 0.0) { c3 = textureSampleLevel(tDetail, sDetail, t3.xy, RD_L, lod); q3 = textureSampleLevel(tDetail, sDetail, t3.xy, RD_L + 1, lod); }
  let W0 = b * mix(vec3f(1.0), vec3f(q1.b, q2.b, q3.b), ${wn(Sn.contrast,2)});
  let W = W0 / max(W0.x + W0.y + W0.z, 1e-6);
  var o: RdS;
  o.col = c1.rgb * W.x + c2.rgb * W.y + c3.rgb * W.z;
  o.n = rdBack(q1.rg * 2.0 - 1.0, t1) * W.x + rdBack(q2.rg * 2.0 - 1.0, t2) * W.y + rdBack(q3.rg * 2.0 - 1.0, t3) * W.z;
  return o;
}
// the rock on the pixel: k its share (steep or bare rock, not the green, the beach or the snow), A the albedo (linear), n the normal
fn rockDetail(p: vec3f, dist: f32, fp: f32, k: f32, A: ptr<function, vec3f>, n: ptr<function, vec3f>) {
  let w = k * (1.0 - smoothstep(${wn(Sn.near,1)}, ${wn(Sn.far,1)}, dist));
  if (w < 0.004 || M.detail.x < 0.5) { return; }
  let lod = max(log2(max(fp / RD_TILE * 512.0, 1.0)), 0.0);
  let nn = *n; let an = abs(nn);
  var wt = pow(max(an - vec3f(${wn(Sn.side,2)}), vec3f(0.0)), vec3f(4.0));
  if (an.x >= an.z) { wt.z = 0.0; } else { wt.x = 0.0; }   // biplanar: from above and from the side the face looks to
  wt /= max(wt.x + wt.y + wt.z, 1e-6);
  var col = vec3f(0.0); var pert = vec3f(0.0);
  if (wt.y > 0.0) { let r = rdRead(p.xz / RD_TILE, lod); col += srgbToLin(r.col) * wt.y; pert += vec3f(r.n.x, 0.0, -r.n.y) * wt.y; }
  if (wt.x > 0.0) { let r = rdRead(vec2f(p.z, -p.y) / RD_TILE + vec2f(0.37, 0.11), lod); col += srgbToLin(r.col) * wt.x; pert += vec3f(0.0, r.n.y, r.n.x) * wt.x; }
  if (wt.z > 0.0) { let r = rdRead(vec2f(p.x, -p.y) / RD_TILE + vec2f(0.71, 0.53), lod); col += srgbToLin(r.col) * wt.z; pert += vec3f(r.n.x, r.n.y, 0.0) * wt.z; }
  let LW = vec3f(0.3, 0.55, 0.15);
  let mean = srgbToLin(textureSampleLevel(tDetail, sDetail, vec2f(0.5), RD_L, 9.0).rgb);
  let grain = clamp(pow(dot(col, LW) / max(dot(mean, LW), 0.02), ${wn(Sn.gamma,2)}), ${wn(Sn.grain[0],2)}, ${wn(Sn.grain[1],2)});
  *A = *A * mix(1.0, grain, w * ${wn(Sn.grainK,2)});
  *n = normalize(nn + (pert - nn * dot(pert, nn)) * (w * ${wn(Sn.normalK,2)}));
}`:`fn rockDetail(p: vec3f, dist: f32, fp: f32, k: f32, A: ptr<function, vec3f>, n: ptr<function, vec3f>) {}`,En=Object.freeze({mag:Object.freeze([.4,1]),blur:1.6,sharp:1.4,grain:.6,bare:.4,couple:.6,range:.4,octaves:Object.freeze([Object.freeze([.8,.8]),Object.freeze([.36,.6]),Object.freeze([.16,.4]),Object.freeze([.07,.3])]),show:Object.freeze([.25,.6]),steep:Object.freeze([1.12,1.5]),spread:3,k:Object.freeze([.4,2.4])}),Dn=e=>e.toFixed(3),On=(()=>{let e=37*Math.PI/180,t=Math.cos(e),n=Math.sin(e),r=1/Math.sqrt(3),i=1-t;return[[t+r*r*i,r*r*i-r*n,r*r*i+r*n],[r*r*i+r*n,t+r*r*i,r*r*i-r*n],[r*r*i-r*n,r*r*i+r*n,t+r*r*i]]})(),kn=(()=>{let e=En,t=e.octaves.map(([t,n],r)=>`
  { let a = 1.0 - smoothstep(${(e.show[0]*t).toFixed(5)}, ${(e.show[1]*t).toFixed(5)}, fpT); if (a > 0.0) { g += a * ${Dn(n)} * vnoise3(q * ${Dn(1/t)}); } ${r<e.octaves.length-1?`q = DF_TURN * q + vec3f(17.3, 5.1, 9.7);`:``} }`).join(``);return`
const DF_TURN = mat3x3f(${On.map(e=>e.map(e=>e.toFixed(5)).join(`, `)).join(`, `)});
fn drapeFine(c: vec3f, m: vec3f, p: vec3f, fpT: f32, tex: f32, mag: f32) -> vec3f {
  let lb = dot(c, vec3f(0.2126, 0.7152, 0.0722)); let lm = dot(m, vec3f(0.2126, 0.7152, 0.0722));
  let e = clamp((lb - lm) / (${Dn(e.range)} * lm + 0.002), -2.0, 2.0);
  var q = p / tex + vec3f(0.37, 0.11, 0.53) * (e * ${Dn(e.couple*e.octaves[0][0])});
  var g = 0.0;${t}
  let share = ${Dn(e.bare)} + ${Dn(1-e.bare)} * smoothstep(1.05, 1.3, m.g / max(0.5 * (m.r + m.b), 1e-4));
  let aim = lm + ${Dn(e.sharp)} * (lb - lm) + ${Dn(e.grain)} * share * lm * g;
  let k = clamp(aim / max(lb, 1e-4), ${Dn(e.k[0])}, ${Dn(e.k[1])});
  return c * (1.0 + (k - 1.0) * mag);
}
// the texels a face of this stretch (1 / its normal's y) is read across
fn drapeSteep(stretch: f32) -> f32 { return 1.0 + (stretch * ${Dn(e.spread)} - 1.0) * smoothstep(${Dn(e.steep[0])}, ${Dn(e.steep[1])}, stretch); }
fn drapeMag(fpT: f32) -> f32 { return 1.0 - smoothstep(${Dn(e.mag[0])}, ${Dn(e.mag[1])}, fpT); }`})(),q=Object.freeze({wetSod:Object.freeze({summer:Object.freeze([.038,.066,.04]),cured:Object.freeze([.105,.09,.058])}),moist:Object.freeze({summer:Object.freeze([.06,.082,.034]),cured:Object.freeze([.132,.115,.07])}),dry:Object.freeze({summer:Object.freeze([.112,.104,.06]),cured:Object.freeze([.15,.13,.084])}),soil:Object.freeze([.125,.105,.078]),mud:Object.freeze([.06,.052,.04]),tan:Object.freeze([.165,.14,.092]),wet:Object.freeze({lowM:Object.freeze([2,25]),low:.5,cav:.35,noise:90,noiseK:.6,patch:23,patchK:.35,rag:6,ragK:.14}),gap:Object.freeze({cut:.3,edge:.06,share:Object.freeze([.05,.12,.3])}),mottle:Object.freeze({tuft:.22,clump:.16,hummock:.18}),mix:.8,keep:Object.freeze({pow:.35,lo:.75,hi:1.35}),sheen:Object.freeze({along:.16,above:.07}),wind:Object.freeze([1,9]),band:Object.freeze({along:22,across:70,speed:.8,swing:.9}),back:.3,far:Object.freeze([4e3,7e3])}),An=e=>`vec3f(${e.map(e=>e.toFixed(3)).join(`, `)})`,J=e=>Number.isInteger(e)?`${e}.0`:`${e}`,jn=e=>e===`on`?`
fn meadowGround(p: vec3f, Vf: vec3f, fp: f32, dist: f32, w: f32, cav: f32, season: f32, s: vec3f, A: ptr<function, vec3f>) {
  let k = w * (1.0 - smoothstep(${J(q.far[0])}, ${J(q.far[1])}, dist));
  if (k < 0.01) { return; }
  let xz = p.xz;
  // the kinds by the wetness: the low ground at the lake, the hollows, a 90 m noise
  let wet = saturate(${J(q.wet.low)} * (1.0 - smoothstep(${J(q.wet.lowM[0])}, ${J(q.wet.lowM[1])}, p.y)) + ${J(q.wet.cav)} * (1.0 - smoothstep(-0.4, 0.0, cav))
    + ${J(q.wet.noiseK)} * (vnoise(xz / ${J(q.wet.noise)} + vec2f(5.3, 1.9)) - 0.5) + ${J(q.wet.patchK)} * (vnoise(xz / ${J(q.wet.patch)} + vec2f(8.1, 3.7)) - 0.5)
    + ${J(q.wet.ragK)} * (vnoise(xz / ${J(q.wet.rag)} + vec2f(2.6, 5.4)) - 0.5) + 0.25);
  let ws = smoothstep(0.58, 0.68, wet); let dr = 1.0 - smoothstep(0.32, 0.42, wet); let mo = max(0.0, 1.0 - ws - dr);
  var c = mix(${An(q.wetSod.summer)}, ${An(q.wetSod.cured)}, season * 0.7) * ws
    + mix(${An(q.moist.summer)}, ${An(q.moist.cured)}, season) * mo + mix(${An(q.dry.summer)}, ${An(q.dry.cured)}, season) * dr;
  // the photo's own light and dark kept (the real meadow's swales, paths and shade), its hue the kind's
  let lumA = dot(*A, vec3f(0.2126, 0.7152, 0.0722)); let lumC = dot(c, vec3f(0.2126, 0.7152, 0.0722));
  c *= clamp(pow(lumA / max(lumC, 1e-4), ${J(q.keep.pow)}), ${J(q.keep.lo)}, ${J(q.keep.hi)});
  // the tufts, clumps and hummocks, each to its mean as a pixel grows past it
  c *= 1.0 + ${J(q.mottle.hummock)} * (vnoise(xz / 3.5 + vec2f(4.2, 9.6)) * 2.0 - 1.0) * (1.0 - smoothstep(1.5, 5.0, fp))
    + ${J(q.mottle.tuft)} * (vnoise(xz / 0.5) * 2.0 - 1.0) * (1.0 - smoothstep(0.15, 0.6, fp))
    + ${J(q.mottle.clump)} * (vnoise(xz / 1.6 + vec2f(7.7, 2.2)) * 2.0 - 1.0) * (1.0 - smoothstep(0.5, 2.0, fp));
  // the gaps (ez-tree's mask): soil, mud in the wet sod; drier ground has more of them
  let gm = vnoise(xz / 3.0 + vec2f(2.9, 8.3)) * 0.7 + vnoise(xz / 11.0 + vec2f(1.1, 4.6)) * 0.3;
  let gw = 0.5 * fp / 3.0;
  let gap = (1.0 - smoothstep(${J(q.gap.cut-q.gap.edge)} - gw, ${J(q.gap.cut+q.gap.edge)} + gw, gm))
    * (${J(q.gap.share[0])} * ws + ${J(q.gap.share[1])} * mo + ${J(q.gap.share[2])} * dr) / ${J(q.gap.share[2])};
  c = mix(c, mix(${An(q.soil)}, ${An(q.mud)}, ws) * (0.85 + 0.3 * vnoise(xz / 0.8)), gap * 0.85);
  // the panicles' tan across the meadow from low
  let graze = 1.0 - abs(Vf.y);
  c = mix(c, ${An(q.tan)}, mo * 0.35 * graze * graze * (1.0 - gap));
  // the lean: the wind's, and the gusts' bands travelling downwind; the sheen along the wind and from above
  let U = F.wind.x; let wd = vec2f(cos(F.wind.y), sin(F.wind.y));
  let al = dot(xz, wd) - ${J(q.band.speed)} * U * F.cam.w; let ac = dot(xz, vec2f(-wd.y, wd.x));
  let band = vnoise(vec2f(al / ${J(q.band.along)}, ac / ${J(q.band.across)})) * 0.65
    + vnoise(vec2f(al / ${J(q.band.along*.35)}, ac / ${J(q.band.across*.35)}) + vec2f(3.1, 6.7)) * 0.35;
  let lean = smoothstep(${J(q.wind[0])}, ${J(q.wind[1])}, U) * saturate(0.55 + ${J(q.band.swing)} * (band - 0.5) * 2.0) * (1.0 - gap);
  let look = dot(normalize(xz - F.cam.xz + vec2f(1e-3, 0.0)), wd);
  c *= 1.0 + lean * (${J(q.sheen.along)} * look * (0.35 + 0.65 * graze) + ${J(q.sheen.above)} * (1.0 - graze));
  // the blades lit through against a low sun, from low over the field
  c *= 1.0 + ${J(q.back)} * pow(saturate(dot(-Vf, s)), 4.0) * graze * smoothstep(0.0, 0.15, s.y) * (1.0 - gap);
  *A = mix(*A, c, k * ${J(q.mix)});
}`:`fn meadowGround(p: vec3f, Vf: vec3f, fp: f32, dist: f32, w: f32, cav: f32, season: f32, s: vec3f, A: ptr<function, vec3f>) {}`,Mn=122,Nn=Mn*16,Pn=Object.freeze({farM:6e3,fadeM:3500,water:Object.freeze([.4,1.4]),wind:Object.freeze([1.5,4]),fullRms:.03,texKeep:.35,grassWind:Object.freeze([1.5,7]),grass:Object.freeze([.09,.13])}),Fn=e=>Number.isInteger(e)?`${e}.0`:`${e}`,In=(e,t)=>`
struct GustDraw { r: array<vec4f, ${Mn}> }
@group(${e}) @binding(${t}) var<uniform> GD: GustDraw;
fn gdOn() -> bool { return GD.r[0].z > 0.0; }
fn gdCos(x: f32) -> f32 { let y = abs(fract(x * 0.15915494) - 0.5) * 4.0 - 1.0; return y * (1.5 - 0.5 * y * y); }
// the along-wind gust at the eye-relative point P in units of its RMS; waves shorter than 2 minw fade, shorter than minw are left out
fn gdBand(P: vec3f, minw: f32) -> f32 {
  let kmax = 6.2831853 / minw;
  var u = 0.0;
  for (var s = 0; s < 15; s++) {
    let i0 = 2 + s * 6;
    let fade = 1.0 - smoothstep(0.5 * kmax, kmax, length(GD.r[i0].xyz));
    if (fade <= 0.0) { break; }
    let ca = GD.r[2 + 90 + 2 * s]; let cb = GD.r[3 + 90 + 2 * s];
    var su = ca.x * gdCos(dot(GD.r[i0].xyz, P) + GD.r[i0].w);
    su += ca.y * gdCos(dot(GD.r[i0 + 1].xyz, P) + GD.r[i0 + 1].w);
    su += ca.z * gdCos(dot(GD.r[i0 + 2].xyz, P) + GD.r[i0 + 2].w);
    su += ca.w * gdCos(dot(GD.r[i0 + 3].xyz, P) + GD.r[i0 + 3].w);
    su += cb.x * gdCos(dot(GD.r[i0 + 4].xyz, P) + GD.r[i0 + 4].w);
    su += cb.y * gdCos(dot(GD.r[i0 + 5].xyz, P) + GD.r[i0 + 5].w);
    u += su * fade;
  }
  return u;
}
fn gdFar(dist: f32) -> f32 { return 1.0 - smoothstep(${Fn(Pn.fadeM)}, ${Fn(Pn.farM)}, dist); }
// the cat's paws: the water's gust weight where the field's along-wind gust is strong (0 while off)
fn gdWater(world: vec3f, fp: f32) -> f32 {
  if (!gdOn()) { return 0.0; }
  let P = world - GD.r[1].yzw; let dist = length(P);
  let far = gdFar(dist);
  if (far <= 0.0) { return 0.0; }
  let U = GD.r[0].z;
  let s = smoothstep(${Fn(Pn.wind[0])}, ${Fn(Pn.wind[1])}, U) * clamp(GD.r[0].w / max(${Fn(Pn.fullRms)} * U, 0.05), 0.0, 1.0) * far;
  if (s <= 0.0) { return 0.0; }
  return smoothstep(${Fn(Pn.water[0])}, ${Fn(Pn.water[1])}, gdBand(P, max(12.0 * fp, 0.012 * dist))) * s;
}
// the band on the ground, a vertex at a time (the terrain's grid is a metre or two near the eye, finer than the 31 m waves; a pixel
// at a time it cost Sail's frame though nothing flew, the big ground shader's registers); 0 while off
fn gdVertex(world: vec3f) -> f32 {
  if (!gdOn()) { return 0.0; }
  let P = world - GD.r[1].yzw;
  return clamp(gdBand(P, max(1.0, 0.012 * length(P))), -2.5, 2.5);
}
// the meadows' stalks pressed over as a gust passes (u: gdVertex's band there, k: the grass's share): what the ground's colour is
// multiplied by
fn gdGround(world: vec3f, u: f32, k: f32) -> f32 {
  if (!gdOn() || k < 0.01) { return 1.0; }
  let P = world - GD.r[1].yzw; let dist = length(P);
  let U = GD.r[0].z;
  let s = k * smoothstep(${Fn(Pn.grassWind[0])}, ${Fn(Pn.grassWind[1])}, U) * (0.75 + 0.5 * clamp(GD.r[1].x / max(0.15 * U, 0.1), 0.0, 1.0)) * gdFar(dist);
  if (s < 0.01) { return 1.0; }
  let wd = GD.r[0].xy;
  let look = dot(normalize(P.xz + vec2f(1e-3, 0.0)), wd);
  // seen from above the pressed stalks all look a little paler; low over the field it depends on which way they lean
  let graze = 1.0 - abs(P.y) / max(dist, 1e-3);
  let face = mix(0.6, 0.45 + 0.55 * look, graze);
  return 1.0 + s * (${Fn(Pn.grass[0])} + ${Fn(Pn.grass[1])} * graze) * u * face;
}`;function Ln(e){let t=e.createBuffer({label:`gust-draw`,size:Nn,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),n=new Float32Array(Mn*4),r=new Float32Array(4),i=!1;return{buffer:t,rows:n,write(){e.queue.writeBuffer(t,0,n),i=!0},off(){i&&=(e.queue.writeBuffer(t,0,r),!1)},get on(){return i}}}var Rn={bay:{x0:-2304,z0:-1792,x1:3328,z1:1792},region:{x0:-14e3,z0:-46e3,x1:26960,z1:15440}},zn={bay:{1:[`albedo-bay-1m.webp`,5632,3584],2:[`albedo-bay-2m.webp`,2816,1792],4:[`albedo-bay-4m.webp`,1408,896],8:[`albedo-bay-8m.webp`,704,448]},region:{16:[`albedo-region-16m.webp`,2560,3840],32:[`albedo-region-32m.webp`,1280,1920],64:[`albedo-region-64m.webp`,640,960],128:[`albedo-region-128m.webp`,320,480]}};Object.freeze({pick:Object.freeze({bay:1,region:16}),fadeM:Object.freeze({bay:260,region:1})});var Bn=(e,t)=>{let[n,r,i]=zn[e][t],a=Rn[e];return Object.freeze({name:e,texel:t,file:n,w:r,h:i,x0:a.x0,z0:a.z0,x1:a.x1,z1:a.z1})},Vn=Object.freeze({full:Object.freeze({bay:Bn(`bay`,2),region:Bn(`region`,32)}),phone:Object.freeze({bay:Bn(`bay`,4),region:Bn(`region`,64)})}),Hn=Object.freeze({bay:0,region:1}),Y=Object.freeze({dir:`photo/air/`,manifest:`photo/air/manifest.json`,tile:512,span:8,tiers:5,layer0:2,bytes:84e6,albedo:.55,fade:128,hold:1,leadS:20,leadMax:.25,tauS:20,cutM:400,ring:1024,lanes:6}),Un=(e,t)=>`${Y.dir}${e.name}/${t.tx}-${t.ty}.webp`,Wn=(e,t)=>(e%t+t)%t;function Gn(e,t,n,r,i=null){let a=Y.span;if(t.cols<=a&&t.rows<=a)return{tx0:0,ty0:0,nx:t.cols,ny:t.rows};let o=e.tile*t.texel,s=(n-e.x0)/o,c=(r-e.z0)/o,l=(e,t)=>t!=null&&Math.abs(e-(t+a/2))<=Y.hold?t:Math.round(e-a/2);return{tx0:l(s,i?.tx0),ty0:l(c,i?.ty0),nx:a,ny:a}}function Kn(e,t,n){let r=[],i=e.tile*t.texel,a=Y.span;for(let o=n.ty0;o<n.ty0+n.ny;o++)for(let s=n.tx0;s<n.tx0+n.nx;s++)t.files[`${s}-${o}`]!=null&&r.push({tx:s,ty:o,key:`${s}-${o}`,slot:Wn(o,a)*a+Wn(s,a),px:Wn(s,a)*e.tile,py:Wn(o,a)*e.tile,x0:e.x0+s*i,z0:e.z0+o*i,x1:e.x0+(s+1)*i,z1:e.z0+(o+1)*i});return r}function qn(e,t,n,r){let i=[];return e.tiers.forEach((a,o)=>{let s=a.cols<=Y.span&&a.rows<=Y.span;for(let c of Kn(e,a,t[o])){let e=nr(c,n,r);i.push({...c,tier:o,texel:a.texel,d2:e,ring:s?-1:Math.floor(Math.sqrt(e)/(Y.ring*a.texel))})}}),i.sort((e,t)=>e.ring-t.ring||t.texel-e.texel||e.d2-t.d2||e.slot-t.slot)}function Jn(e,t,n,r){if(e.length<2||e[0].ring<0)return 0;let i=n&&Math.hypot(n[0],n[2]);if(!r&&!(i>.1))return 0;let a=0,o=1/0;for(let s=0;s<e.length;s++){let c=e[s];if(r){c.since<e[a].since&&(a=s);continue}if(c.ring!==e[0].ring||c.tier!==e[0].tier)break;let l=(c.x0+c.x1)/2-t[0],u=(c.z0+c.z1)/2-t[2],d=(l*n[0]+u*n[2])/(i*Math.max(1,Math.hypot(l,u))),f=Math.sqrt(c.d2)+(1-d)*(c.x1-c.x0)*.5;f<o&&(a=s,o=f)}return a}function Yn(e,t,n,r,i=!0){let a=e.tile*t.texel,o=Y.span,s=o*a,c=r.nx===t.cols&&r.ny===t.rows&&t.cols<=o&&t.rows<=o?Y.fade*t.texel:0,l=e.x0+Math.floor(r.tx0/o)*s,u=e.z0+Math.floor(r.ty0/o)*s,d=e.x0+r.tx0*a-c,f=e.z0+r.ty0*a-c;return i?[l,u,1/t.texel,Y.layer0+n,d,f,e.x0+(r.tx0+r.nx)*a+c,e.z0+(r.ty0+r.ny)*a+c]:[l,u,1/t.texel,Y.layer0+n,0,0,0,0]}var Xn=(e=Y.tiers)=>Math.round((Y.layer0+e)*(Y.tile*Y.span)**2*4*4/3);function Zn(e,t=256){let n=[],r=Math.ceil(e.w/t),i=Math.ceil(e.h/t);for(let a=0;a<i;a++)for(let i=0;i<r;i++){let r=i*t,o=a*t,s=Math.min(t,e.w-r),c=Math.min(t,e.h-o);n.push({tx:i,ty:a,px:r,py:o,w:s,h:c,x0:e.x0+r*e.texel,z0:e.z0+o*e.texel,x1:e.x0+(r+s)*e.texel,z1:e.z0+(o+c)*e.texel})}return n}var Qn=(e,t,n,r)=>`${e}/${t}/${n}-${r}.webp`,$n=(e,t,n)=>`${t.base??`photo/`}${Qn(e,t.name,n.tx,n.ty)}`,er=(e,t)=>t?Object.freeze({...e,bay:t}):e;function tr(e){let t=Object.values(e);return[Math.max(...t.map(e=>e.w)),Math.max(...t.map(e=>e.h))]}function nr(e,t,n){let r=t<e.x0?e.x0-t:t>e.x1?t-e.x1:0,i=n<e.z0?e.z0-n:n>e.z1?n-e.z1:0;return r*r+i*i}function rr(e,t,n,r=256){let i=[];for(let a of[`bay`,`region`]){let o=e[a];if(!o)continue;let s=Zn(o,r).map((e,r)=>({...e,level:a,layer:Hn[a],i:r,d2:nr(e,t,n)}));s.sort((e,t)=>e.d2-t.d2||e.i-t.i),i.push(...s)}return i}var ir=s.indexOf(`bay`),ar=je.south.box,or=Object.freeze({...A[`sand-harbor`],x1:18432,z0:-28800}),sr=Object.freeze({x0:12900,x1:13400,z0:-6450,z1:-5500}),cr=Object.freeze([-4300,-1900,-25600,-22e3]),lr=Object.freeze({k:.2,nearM:150,farM:500}),ur=Object.freeze([1.35,1.56,1.76]),dr=Object.freeze([.6,.9]),fr=Object.freeze({slope:Object.freeze([.25,.5]),h:Object.freeze([300,500])}),pr=Object.freeze({edge:Object.freeze([2,40])}),mr=`
fn agSeg(p: vec2f, a: vec2f, b: vec2f) -> f32 { let d = b - a; let q = p - a; return length(q - d * clamp(dot(q, d) / dot(d, d), 0.0, 1.0)); }
fn airfieldGrass(p: vec2f) -> f32 {
  var k = 0.0;
${re().map(({a:e,b:t,r:n})=>`  k = max(k, 1.0 - smoothstep(${(n-pr.edge[0]).toFixed(2)}, ${(n+pr.edge[1]).toFixed(2)}, agSeg(p, vec2f(${e[0].toFixed(2)}, ${e[1].toFixed(2)}), vec2f(${t[0].toFixed(2)}, ${t[1].toFixed(2)}))));`).join(`
`)}
  return k;
}`,hr=1<<20,gr=1.333,X=Object.freeze({urban:[.13,.12,.105],open:[.14,.13,.1],rock:[.2,.19,.165],forest:[.022,.036,.021],shrub:[.04,.047,.027],grassFresh:[.055,.085,.03],grassDry:[.13,.115,.07],snow:[.8,.83,.88],sand:[.4,.37,.3],wet:[.2,.18,.145],bed:[.46,.43,.36],silt:[.2,.19,.16],pond:[.02,.035,.06],floor:[.1,.08,.052],understory:[.06,.066,.034]}),_r=.85,vr=.8,yr=Object.freeze({near:.55,far:.88,a:1200,b:4e3}),br=Object.freeze({a:900,b:3e3,breakup:.55,rock:.6,brush:.6}),xr=Object.freeze({a:1.5,b:6}),Sr=Object.freeze({shade:Object.freeze([.15,.8])}),Cr=Object.freeze({K:u,Rinf:u.map((e,t)=>l[t]/(2*e)),up:.54}),wr=Object.freeze({slope:.6,weave:Object.freeze([.2,.35])}),Z=e=>`vec3f(${e.map(e=>e.toFixed(4)).join(`, `)})`,Tr=`const WK = ${Z(Cr.K)}; const RINF = ${Z(Cr.Rinf)}; const WUP = ${Cr.up}; const NW = ${gr};`,Er=`
struct Level { a: vec4f, b: vec4f }   // a: x0, z0, 1/step, held (0 | 1); b: w, h, step, 0
struct TerrainU { lv: array<Level, ${s.length}>, cv: array<Level, ${c.length}>, hs: vec4f, season: vec4f, season2: vec4f, forest: vec4f, canopy: vec4f, canopy2: vec4f, cmap: vec4f, cmap2: vec4f, cmap3: vec4f }`,Dr=e=>`${Er}
@group(${e}) @binding(0) var<uniform> TU: TerrainU;
${s.map((t,n)=>`@group(${e}) @binding(${1+n}) var tH${n}: texture_2d<u32>;`).join(`
`)}`,Or=1+s.length,kr=e=>`${Dr(e)}
${qe}
@group(${e}) @binding(${Or}) var tRidge: texture_depth_2d;
@group(${e}) @binding(${Or+1}) var sRidge: sampler_comparison;
@group(${e}) @binding(${Or+2}) var<uniform> ridge: Shadow;
fn waterSunVisibility(p: vec3f) -> f32 {
  if (ridge.p.x < 0.5) { return 1.0; }
  let lp = ridge.vp * vec4f(p, 1.0);
  let edge = max(max(abs(lp.x), abs(lp.y)), abs(2.0 * lp.z - 1.0));
  if (edge >= 1.0) { return 1.0; }
  let uv = lp.xy * vec2f(0.5, -0.5) + 0.5;
  let visible = textureSampleCompareLevel(tRidge, sRidge, uv, lp.z - 2.0 * ridge.p.y);
  return mix(visible, 1.0, smoothstep(0.90, 1.0, edge));
}`,Q={maps:1+s.length};Q.sampler=Q.maps+s.length,Q.inst=Q.sampler+1,Q.photo=Q.inst+1,Q.detail=Q.photo+1,Q.slope=Q.detail+1,Q.shadow=Q.slope+1,Q.sPhoto=Q.shadow+1,Q.sDetail=Q.sPhoto+1,Q.sSlope=Q.sDetail+1,Q.sShadow=Q.sSlope+1,Q.m5c=Q.sShadow+1,Q.shadowU=Q.m5c+1,Q.towns=Q.shadowU+1,Q.bedH=Q.towns+1,Q.caustic=Q.bedH+1,Q.canopy=Q.caustic+1,Q.gust=Q.canopy+1,Q.cmap=Q.gust+1;var Ar=`
struct PhotoL { a: vec4f, b: vec4f }   // a: x0, z0, 1/texel, on;  b: w (px), h (px), tile (px), layer
struct DrapeL { a: vec4f, b: vec4f }   // a: the layer's texel origin x, z, 1/texel, layer;  b: the window's world box x0, z0, x1, z1 (empty: off)
struct M5cU { photo: array<PhotoL, 2>, bed: vec4f, bed2: vec4f, detail: vec4f, grid: vec4f, drape: array<DrapeL, ${Y.tiers}> }`,jr=e=>`${Ar}
${s.map((t,n)=>`@group(${e}) @binding(${Q.maps+n}) var tM${n}: texture_2d<f32>;`).join(`
`)}
@group(${e}) @binding(${Q.sampler}) var sN: sampler;
@group(${e}) @binding(${Q.inst}) var<storage, read> inst: array<vec4f>;
@group(${e}) @binding(${Q.photo}) var tPhoto: texture_2d_array<f32>;
@group(${e}) @binding(${Q.detail}) var tDetail: texture_2d_array<f32>;
@group(${e}) @binding(${Q.slope}) var tWSlope: texture_2d_array<f32>;
@group(${e}) @binding(${Q.shadow}) var tTShadow: texture_depth_2d;
@group(${e}) @binding(${Q.sPhoto}) var sPhoto: sampler;
@group(${e}) @binding(${Q.sDetail}) var sDetail: sampler;
@group(${e}) @binding(${Q.sSlope}) var sSlope: sampler;
@group(${e}) @binding(${Q.sShadow}) var sTShadow: sampler_comparison;
@group(${e}) @binding(${Q.m5c}) var<uniform> M: M5cU;
@group(${e}) @binding(${Q.bedH}) var<storage, read> bedH: array<u32>;
@group(${e}) @binding(${Q.caustic}) var tCaustic: texture_2d_array<f32>;
@group(${e}) @binding(${Q.canopy}) var<storage, read> canopyB: array<u32>;
@group(${e}) @binding(${Q.cmap}) var<storage, read> cmapB: array<u32>;
${In(e,Q.gust)}`,Mr=e=>`
${c.map((t,n)=>`@group(${e}) @binding(${1+n}) var tC${n}: texture_2d<u32>;`).join(`
`)}`,Nr=`
const BLEND = ${12 .toFixed(1)};
// v1's clamped bilinear (src/sim/terrain-data.js bil) on slot k's codes at fractional texel (fx, fz); one function a slot
// (the speed pass: a slot picked by a switch inside the level loop cost the water's pixels every slot's loads)
${s.map((e,t)=>`fn hBil${t}(fx0: f32, fz0: f32, w: f32, h: f32) -> f32 {
  let fx = clamp(fx0, 0.0, w - 1.0); let fz = clamp(fz0, 0.0, h - 1.0);
  let i = min(floor(fx), w - 2.0); let j = min(floor(fz), h - 2.0);
  let u = fx - i; let v = fz - j; let p = vec2i(i32(i), i32(j));
  let a = f32(textureLoad(tH${t}, p, 0).r); let b = f32(textureLoad(tH${t}, p + vec2i(1, 0), 0).r); let c = f32(textureLoad(tH${t}, p + vec2i(0, 1), 0).r); let d = f32(textureLoad(tH${t}, p + vec2i(1, 1), 0).r);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}`).join(`
`)}
// metres above the lake surface (negative: the lake bed); the finest held level, blended into the next over BLEND texels.
// The level loop unrolled (each level's own texture, no switch): the same arithmetic in the same order as the loop
// Surveyed flat lake levels in metres above Tahoe. The footprint bounds exclude other flats.
fn alpineWaterDelta(p: vec2f, y: f32) -> f32 {
  if (all(abs(p-vec2f(740.,1550.)) < vec2f(930.,960.))) { return abs(y-73.34); }
  if (all(abs(p-vec2f(3400.,5200.)) < vec2f(1500.,2300.))) { return abs(y-46.70); }
  return 1.;
}
fn terrainHeight(x: f32, z: f32) -> f32 {
  var acc = 0.0; var left = 1.0; let last = u32(TU.hs.z);
${s.map((e,t)=>`  if (${t}u <= last) {
    let L = TU.lv[${t}];
    if (L.a.w >= 0.5) {
      let fx = (x - L.a.x) * L.a.z; let fz = (z - L.a.y) * L.a.z; let w = L.b.x; let h = L.b.y;
      let m = min(min(fx, fz), min(w - 1.0 - fx, h - 1.0 - fz));
      if (!(m <= 0.0 && ${t}u < last)) {
        let v = TU.hs.x + TU.hs.y * hBil${t}(fx, fz, w, h);
        if (m >= BLEND || ${t}u == last) { return acc + left * v; }
        let t = m / BLEND; let s = t * t * (3.0 - 2.0 * t);
        acc += left * s * v; left *= 1.0 - s;
      }
    }
  }`).join(`
`)}
  return acc;
}
// 1 inside the coarsest held grid (the ground ends at its edge: past it the quadtree draws no node), else 0
fn terrainHeld(x: f32, z: f32) -> f32 {
  let L = TU.lv[u32(TU.hs.z)];
  let fx = (x - L.a.x) * L.a.z; let fz = (z - L.a.y) * L.a.z;
  return select(0.0, 1.0, min(min(fx, fz), min(L.b.x - 1.0 - fx, L.b.y - 1.0 - fz)) >= 0.0);
}
// the finest held grid's spacing at (x, z)
fn terrainSpacing(x: f32, z: f32) -> f32 {
  let last = u32(TU.hs.z);
  for (var k = 0u; k <= last; k++) {
    let L = TU.lv[k];
    if (L.a.w < 0.5) { continue; }
    let fx = (x - L.a.x) * L.a.z; let fz = (z - L.a.y) * L.a.z;
    if (min(min(fx, fz), min(L.b.x - 1.0 - fx, L.b.y - 1.0 - fz)) > 1.0) { return L.b.z; }
  }
  return TU.lv[last].b.z;
}`,Pr=`
fn hash(p: vec2f) -> f32 {   // Hoskins' hash12 (no sin: cheaper, and stable in f32 far from the origin)
  var p3 = fract(vec3f(p.x, p.y, p.x) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z);
}
fn vnoise(p: vec2f) -> f32 {
  let i = floor(p); let f = fract(p); let u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2f(1.0, 0.0)), u.x), mix(hash(i + vec2f(0.0, 1.0)), hash(i + vec2f(1.0, 1.0)), u.x), u.y);
}
fn hash3(p: vec3f) -> f32 {   // Hoskins' hash13
  var p3 = fract(p * 0.1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z);
}
// a 3-D value noise, −1..1 (M5d: v1's granite relief, terrain-mesh.js normalNode, used mx_noise_float in −1..1)
fn vnoise3(p: vec3f) -> f32 {
  let i = floor(p); let f = fract(p); let u = f * f * (3.0 - 2.0 * f);
  let a = mix(mix(hash3(i), hash3(i + vec3f(1.0, 0.0, 0.0)), u.x), mix(hash3(i + vec3f(0.0, 1.0, 0.0)), hash3(i + vec3f(1.0, 1.0, 0.0)), u.x), u.y);
  let b = mix(mix(hash3(i + vec3f(0.0, 0.0, 1.0)), hash3(i + vec3f(1.0, 0.0, 1.0)), u.x), mix(hash3(i + vec3f(0.0, 1.0, 1.0)), hash3(i + vec3f(1.0, 1.0, 1.0)), u.x), u.y);
  return mix(a, b, u.z) * 2.0 - 1.0;
}
fn reliefF(q: vec3f) -> f32 { return vnoise3(q) + 0.4 * vnoise3(q * 3.3); }`,Fr=`
struct Mat { n: vec4f, a: vec4f, g: f32 }
// M5c: one map a slot, the normal's x and z, the meadow's share (in the normal's y: a ground normal points up, so y is sqrt(1 − x² − z²))
// and the cavity (as 0..1) in its left half, the albedo + forest share in its right; the bilinear never crosses the middle (a sample
// sits between the first and the last texel centre of its half)
fn mSample(k: u32, uv: vec2f) -> Mat {
  var m: Mat;
  let uL = vec2f(uv.x * 0.5, uv.y); let uR = vec2f(uv.x * 0.5 + 0.5, uv.y);
  switch k {
${s.map((e,t)=>`    case ${t}u: { m.n = textureSampleLevel(tM${t}, sN, uL, 0.0) * 2.0 - 1.0; m.a = textureSampleLevel(tM${t}, sN, uR, 0.0); }`).join(`
`)}
    default: { m.n = vec4f(0.0, -1.0, 0.0, 0.0); m.a = vec4f(0.4, 0.4, 0.4, 0.5); }
  }
  m.g = m.n.y * 0.5 + 0.5; m.n.y = sqrt(max(1.0 - m.n.x * m.n.x - m.n.z * m.n.z, 0.0));
  return m;
}
fn terrainMaterial(x: f32, z: f32, minStep: f32) -> Mat {
  var acc: Mat; acc.n = vec4f(0.0); acc.a = vec4f(0.0); acc.g = 0.0; var left = 1.0; let last = u32(TU.hs.z);
  for (var k = 0u; k <= last; k++) {
    let L = TU.lv[k];
    if (L.a.w < 0.5 || (L.b.z < minStep && k < last)) { continue; }
    let fx = (x - L.a.x) * L.a.z; let fz = (z - L.a.y) * L.a.z; let w = L.b.x; let h = L.b.y;
    let m = min(min(fx, fz), min(w - 1.0 - fx, h - 1.0 - fz));
    if (m <= 0.0 && k < last) { continue; }
    let v = mSample(k, (vec2f(fx, fz) + 0.5) / vec2f(w, h));
    if (m >= BLEND || k == last) { acc.n += left * v.n; acc.a += left * v.a; acc.g += left * v.g; return acc; }
    let t = m / BLEND; let s = t * t * (3.0 - 2.0 * t);
    acc.n += left * s * v.n; acc.a += left * s * v.a; acc.g += left * s * v.g; left *= 1.0 - s;
  }
  return acc;
}`,Ir=`
${Pr}
${xn}
// the finest cover grid's spacing at (x, z) (32 m past every cover grid)
fn terrainCoverStep(x: f32, z: f32) -> f32 {
  for (var k = 0u; k < ${c.length}u; k++) {
    let L = TU.cv[k];
    if (L.a.w < 0.5) { continue; }
    let fx = (x - L.a.x) * L.a.z; let fz = (z - L.a.y) * L.a.z;
    if (fx >= 0.0 && fz >= 0.0 && fx <= L.b.x - 1.0 && fz <= L.b.y - 1.0) { return L.b.z; }
  }
  return 32.0;
}
fn cTexel(k: u32, p: vec2i) -> u32 {
  switch k {
${c.map((e,t)=>`    case ${t}u: { return textureLoad(tC${t}, p, 0).r; }`).join(`
`)}
    default: { return 0u; }
  }
}
// the class weights of the four nearest texels of the finest cover grid that holds (x, z) (v1's sampler cover())
fn coverAt(x: f32, z: f32) -> array<f32, 11> {
  var out = array<f32, 11>(0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0);
  for (var k = 0u; k < ${c.length}u; k++) {
    let L = TU.cv[k];
    if (L.a.w < 0.5) { continue; }
    let fx = (x - L.a.x) * L.a.z; let fz = (z - L.a.y) * L.a.z;
    if (fx < 0.0 || fz < 0.0 || fx > L.b.x - 1.0 || fz > L.b.y - 1.0) { continue; }
    let i = min(floor(fx), L.b.x - 2.0); let j = min(floor(fz), L.b.y - 2.0); let u = fx - i; let v = fz - j;
    let p = vec2i(i32(i), i32(j));
    out[min(cTexel(k, p), 10u)] += (1.0 - u) * (1.0 - v);
    out[min(cTexel(k, p + vec2i(1, 0)), 10u)] += u * (1.0 - v);
    out[min(cTexel(k, p + vec2i(0, 1)), 10u)] += (1.0 - u) * v;
    out[min(cTexel(k, p + vec2i(1, 1)), 10u)] += u * v;
    return out;
  }
  return out;
}
// the meadow's share of the last groundAlbedo's ground (NLCD's grass and herbaceous wetland, off the cliffs, the snow and the beach)
var<private> gMeadow: f32;
fn groundAlbedo(p: vec2f, h: f32, n: vec3f, fp: f32) -> vec4f {
  gMeadow = 0.0;
  if (h < 0.0) {   // the lake bed: decomposed-granite sand, silt below 25 m
    return vec4f(mix(${Z(X.bed)}, ${Z(X.silt)}, smoothstep(4.0, 25.0, -h)) * (0.85 + 0.3 * vnoise(p * 0.15)), 0.0);
  }
  let steep = length(n.xz) / max(n.y, 1e-4);
  let elev = h + TU.season2.w;
  // the NLCD grids are 4–32 m squares: their edges are warped by a few texels of value noise, so a class boundary reads
  // as a stand's edge, not a staircase
  let cw = 1.6 * terrainCoverStep(p.x, p.y);
  let wq = vec2f(vnoise(p / (2.5 * cw)), vnoise(p / (2.5 * cw) + vec2f(17.3, 5.1))) - 0.5;
  let c = coverAt(p.x + wq.x * 2.0 * cw, p.y + wq.y * 2.0 * cw);
  var water = c[1]; var forest = c[5]; var rock = c[4]; var shrub = c[6] + c[8] * 0.5; var grass = c[7] + c[8] * 0.5;
  // NLCD's developed classes are 30 m cells: a 10 m road through the pines reads 30–60 m wide, so half of "urban" and
  // most of "open developed" stay canopy (towns keep their grey; the Hwy 89 cut stays a thin line, not a band)
  var urban = (c[2] + c[3] * 0.4) * 0.5; var open = c[3] * 0.6 * 0.3; let pond = c[10];
  forest += (c[2] + c[3] * 0.4) * 0.5 + c[3] * 0.6 * 0.7;
  var known = 0.0; for (var i = 0u; i < 11u; i++) { known += c[i]; }
  let treeline = TU.season2.z;
  if (known < 0.5) {   // past the cover grids (the far ring): forest below the treeline, rock above
    let t = smoothstep(treeline - 250.0, treeline, elev);
    forest = 0.7 * (1.0 - t); shrub = 0.3 * (1.0 - t); rock = t; grass = 0.0; urban = 0.0; open = 0.0; water = 0.0;
  }
  let cliff = smoothstep(0.85, 1.2, steep);
  forest *= 1.0 - cliff; shrub *= 1.0 - cliff; grass *= 1.0 - cliff; rock = min(1.0, rock + cliff * (1.0 - rock));
  // the season's snow (v2/terrain/snow.js: the day's line, north faces and gullies lower, patchy, none on cliffs)
  let snow = snowCover(elev, n, 0.0, p, TU.season.x, fp);   // fp: the bake's texel (m)
  // beaches: low, gentle ground at the water (v1's rule without the shore-distance grid)
  let beach = (1.0 - smoothstep(0.06, 0.16, steep)) * (1.0 - smoothstep(0.8, 1.8, h)) * (1.0 - min(urban, 1.0));
  let keep = 1.0 - max(snow, beach);
  let grassC = mix(${Z(X.grassFresh)}, ${Z(X.grassDry)}, TU.season2.x);
  let wsum = forest + rock + shrub + grass + urban + open + pond + water;
  var base = (forest * ${Z(X.forest)} + rock * ${Z(X.rock)} + shrub * ${Z(X.shrub)} + grass * grassC
    + urban * ${Z(X.urban)} + open * ${Z(X.open)} + (pond + water) * ${Z(X.pond)}) / max(wsum, 1e-3);
  if (wsum < 1e-3) { base = ${Z(X.rock)}; }
  // a little large-scale variety (the photo's job later): ±15 % over 40 m and 320 m
  base *= 0.85 + 0.2 * vnoise(p / 40.0) + 0.1 * vnoise(p / 320.0);
  let sandC = mix(${Z(X.wet)}, ${Z(X.sand)}, smoothstep(0.15, 0.7, h));
  // the forest's share of this albedo (M5b, the alpha of the albedo map): where the trees are drawn as cards the
  // terrain shows the forest floor under them instead of the canopy's far colour (forestNear in the draw)
  let fshare = select(forest / max(wsum, 1e-3), 0.0, wsum < 1e-3) * keep;
  gMeadow = select((c[7] + c[8]) * (1.0 - cliff) / max(wsum, 1e-3), 0.0, wsum < 1e-3 || known < 0.5) * keep;
  return vec4f(base * keep + ${Z(X.snow)} * snow + sandC * beach * (1.0 - snow), fshare);
}`,Lr=`
fn srgbToLin(c: vec3f) -> vec3f { return c * (c * (c * 0.305306011 + 0.682171111) + 0.012522878); }   // the cubic fit of the sRGB curve (≤ 0.3 % off; three pows a pixel were 0.1 ms at 2560 × 1600)
struct Photo { rgb: vec3f, w: f32, forest: f32, bare: f32 }
fn photoLevel(L: PhotoL, xz: vec2f, fp: f32) -> Photo {
  var o: Photo; o.rgb = vec3f(0.0); o.w = 0.0; o.forest = 0.0; o.bare = 1.0;
  if (L.a.w < 0.5) { return o; }
  let px = (xz - L.a.xy) * L.a.z;
  if (px.x < 0.0 || px.y < 0.0 || px.x > L.b.x || px.y > L.b.y) { return o; }
  let sz = vec2f(textureDimensions(tPhoto));
  let lod = max(log2(max(fp * L.a.z, 1.0)), 0.0);
  let t = textureSampleLevel(tPhoto, sPhoto, px / sz, i32(L.b.w), lod);
  o.rgb = srgbToLin(t.rgb);
  o.w = smoothstep(0.08, 0.2, t.a);   // landed (the bay's class alpha ≥ 64 / 255)
  // the bay's class index (src/naip-layout.js naipClass): 64 + 191 · (forest + brush / 2)
  let s = clamp((t.a * 255.0 - 64.0) / 191.0, 0.0, 1.0);
  o.forest = smoothstep(0.62, 0.88, s); o.bare = 1.0 - smoothstep(0.12, 0.38, s);
  // the level's soft edge (200 m), so the finer level fades into the coarser
  let e = min(min(px.x, px.y), min(L.b.x - px.x, L.b.y - px.y)) / L.a.z;
  o.w *= smoothstep(0.0, 200.0, e);
  return o;
}
fn photoAt(xz: vec2f, fp: f32) -> Photo {
  let b = photoLevel(M.photo[0], xz, fp);
  if (b.w >= 0.999) { return b; }   // the bay's level alone where it is whole (one sample a pixel over the bay)
  let r = photoLevel(M.photo[1], xz, fp);
  var o: Photo;
  o.w = max(b.w, r.w);
  let kb = select(0.0, b.w / max(o.w, 1e-4), o.w > 0.0);
  o.rgb = mix(r.rgb, b.rgb, kb); o.forest = mix(r.forest, b.forest, kb); o.bare = mix(r.bare, b.bare, kb);
  return o;
}
${kn}
// the air drape (air mode: the real aerial photo, graded, its own crowns and shade): a tier's layer is a window of tiles round the
// eye, a tile's place its index modulo the window (terrain/photo.js DRAPE), so the read wraps (the gradients are the pixel's own, never
// the wrap's); a texel holds its colour premultiplied by its alpha (the tiles hold it straight and the page premultiplies as it
// decodes: terrain/premultiply.js; the alpha is the tier's own soft edge, 0 where no tile has landed), and the window's weight falls to nothing
// over DRAPE.fade texels at its edge. dx, dz: the pixel's steps over the ground (m), so the read is anisotropic: a pixel that spans
// 0.3 m across the view and 2 m along it (a wing's low, flat look at the ground) keeps the photo's sharpness across it, where one mip
// for the longer span blurred both. stretch: the texels a steep face is read across (drapeSteep: its drawn-out texels read as their
// mean, at one mip). Under one of the photo's own texels across the pixel, its fine structure (render/drapeFine.js), its octaves by
// the pixel's mean span in those texels → the premultiplied rgb (linear), the weight
fn drapeTier(L: DrapeL, p: vec3f, dx: vec2f, dz: vec2f, stretch: f32) -> vec4f {
  let e = min(min(p.x - L.b.x, p.z - L.b.y), min(L.b.z - p.x, L.b.w - p.z));
  if (e <= 0.0) { return vec4f(0.0); }
  let sz = vec2f(textureDimensions(tPhoto)); let uv = fract((p.xz - L.a.xy) * L.a.z / sz); let layer = i32(L.a.w);
  let major = max(length(dx), length(dz)) * L.a.z; let minor = abs(dx.x * dz.y - dx.y * dz.x) * L.a.z * L.a.z / max(major, 1e-6);   // the pixel's long and short spans (texels)
  var t: vec4f; var lod = log2(max(minor, 1.0));
  if (stretch > 1.0) { lod = log2(max(major, stretch)); t = textureSampleLevel(tPhoto, sPhoto, uv, layer, lod); }
  else { t = textureSampleGrad(tPhoto, sPhoto, uv, layer, dx * L.a.z / sz, dz * L.a.z / sz); }
  if (t.a < 0.004) { return vec4f(0.0); }
  let w = t.a * smoothstep(0.0, ${Y.fade.toFixed(1)} / L.a.z, e);
  var rgb = srgbToLin(saturate(t.rgb / t.a));
  let mag = drapeMag(minor);
  if (mag > 0.0) {
    let tm = textureSampleLevel(tPhoto, sPhoto, uv, layer, lod + ${En.blur.toFixed(1)});
    rgb = drapeFine(rgb, srgbToLin(saturate(tm.rgb / max(tm.a, 0.004))), p, sqrt(minor * major), 1.0 / L.a.z, mag);
  }
  return vec4f(rgb * w, w);
}
// the tiers finest first, each over the coarser where it has landed; ny: the ground's normal's y; → rgb (linear), the weight
fn drapeAt(p: vec3f, dx: vec2f, dz: vec2f, ny: f32) -> vec4f {
  var o = vec4f(0.0);
  let stretch = drapeSteep(1.0 / max(ny, 0.08));
  for (var l = 0u; l < ${Y.tiers}u; l++) {
    o += drapeTier(M.drape[l], p, dx, dz, stretch) * (1.0 - o.w);
    if (o.w > 0.999) { break; }
  }
  return vec4f(o.rgb / max(o.w, 1e-4), o.w);
}`,Rr=`
// Granite and snow repeat at 4 m, sand at 2.5 m, talus, duff and grass at 3 m.
fn detailTile(i: i32) -> f32 { return select(select(3.0, 2.5, i == 3), 4.0, i == 0 || i == 5); }
fn antiTile(uv: vec2f, layer: i32, k: f32, lod: f32) -> vec4f {
  let l = k * 8.0; let ia = floor(l); let f = fract(l);
  let offa = sin(vec2f(3.0, 7.0) * ia); let offb = sin(vec2f(3.0, 7.0) * (ia + 1.0));
  let ca = textureSampleLevel(tDetail, sDetail, uv + offa, layer, lod); let cb = textureSampleLevel(tDetail, sDetail, uv + offb, layer, lod);
  let d = ca - cb; let s = d.x + d.y + d.z;
  return mix(ca, cb, smoothstep(0.2, 0.8, f - s * 0.1));
}
struct Detail { grain: vec3f, n: vec2f, w: f32 }
// weights → the two heaviest layers, blended by height; grain = the albedo over the layer's mean (linear), n the pack's
// tangent normal xy, w how much detail the pixel takes (0 past 700 m)
fn detailAt(p: vec3f, n: vec3f, fp: f32, dist: f32, wts: array<f32, 6>) -> Detail {
  var o: Detail;
  let xz = p.xz; let x_ = p.x; let y_ = p.y; let z_ = p.z;
  let steep = length(n.xz) / max(n.y, 1e-4);
  // Stable top two in one pass. Constant indices keep the weights in registers.
  var i0 = 0; var w0 = wts[0]; var i1 = 1; var w1 = -1.0;
${[1,2,3,4,5].map(e=>`  if (wts[${e}] > w0) { w1 = w0; i1 = i0; w0 = wts[${e}]; i0 = ${e}; }
  else if (wts[${e}] > w1) { w1 = wts[${e}]; i1 = ${e}; }`).join(`
`)}
  let tile0 = detailTile(i0); let tile1 = detailTile(i1);
  let b = w1 / max(w0 + w1, 1e-4);
  let kcell = vnoise(xz * 0.31 / 3.0 + vec2f(11.3, 5.7));
  let uv0 = xz / tile0; let uv1 = xz / tile1;
  let lod0 = max(log2(max(fp / tile0 * 512.0, 1.0)), 0.0); let lod1 = max(log2(max(fp / tile1 * 512.0, 1.0)), 0.0);
  var a0 = antiTile(uv0, i0, kcell, lod0); var a1 = antiTile(uv1, i1, kcell, lod1);
  var p0 = antiTile(uv0, i0 + 6, kcell, lod0); var p1 = antiTile(uv1, i1 + 6, kcell, lod1);
  // cliffs: the side projections (v1's triplanar, GPU Gems 3 ch. 1 § 1.5) weighted by the normal's x and z over the
  // top-down tap, so a steep face shows granite grain at its own scale, not the stretched top-down texels
  let tri = smoothstep(0.42, 0.62, steep);
  if (tri > 0.01) {
    let ax = abs(n.x); let az = abs(n.z); let sx = ax / max(ax + az, 1e-3);
    let uvX0 = vec2f(z_, y_) / tile0; let uvZ0 = vec2f(x_, y_) / tile0; let uvX1 = vec2f(z_, y_) / tile1; let uvZ1 = vec2f(x_, y_) / tile1;
    let s0 = mix(textureSampleLevel(tDetail, sDetail, uvZ0, i0, lod0), textureSampleLevel(tDetail, sDetail, uvX0, i0, lod0), sx);
    let s1 = mix(textureSampleLevel(tDetail, sDetail, uvZ1, i1, lod1), textureSampleLevel(tDetail, sDetail, uvX1, i1, lod1), sx);
    a0 = mix(a0, s0, tri); a1 = mix(a1, s1, tri);
    let q0 = mix(textureSampleLevel(tDetail, sDetail, uvZ0, i0 + 6, lod0), textureSampleLevel(tDetail, sDetail, uvX0, i0 + 6, lod0), sx);
    let q1 = mix(textureSampleLevel(tDetail, sDetail, uvZ1, i1 + 6, lod1), textureSampleLevel(tDetail, sDetail, uvX1, i1 + 6, lod1), sx);
    p0 = mix(p0, q0, tri); p1 = mix(p1, q1, tri);
  }
  // height blend: the higher of the two layers' heights wins at the seam
  let h0 = p0.b; let h1 = p1.b;
  let A0 = h0 + (1.0 - b); let A1 = h1 + b; let ma = max(A0, A1) - 0.25;
  let b0 = max(A0 - ma, 0.0); let b1 = max(A1 - ma, 0.0); let bb = b1 / max(b0 + b1, 1e-4);
  // v1's rule: the layers' grain rides on the photo as a LUMINANCE ratio (terrain-mesh.js detail: nearC's luma over
  // the mean's, clamped 0.4–1.8), never per channel (a per-channel ratio tinted the island mauve with the granite's veins)
  let m0 = textureSampleLevel(tDetail, sDetail, vec2f(0.5), i0, 9.0).rgb; let m1 = textureSampleLevel(tDetail, sDetail, vec2f(0.5), i1, 9.0).rgb;
  let LW = vec3f(0.3, 0.55, 0.15);
  let near = mix(srgbToLin(a0.rgb), srgbToLin(a1.rgb), bb); let mean = mix(srgbToLin(m0), srgbToLin(m1), bb);
  o.grain = vec3f(clamp(dot(near, LW) / max(dot(mean, LW), 0.02), 0.4, 1.8));
  o.n = (mix(p0.rg, p1.rg, bb) * 2.0 - 1.0) * (1.0 - tri);
  o.w = 1.0 - smoothstep(350.0, 700.0, dist);
  return o;
}`,zr=`
fn bedCode(i: u32, j: u32, w: u32) -> u32 {
  let row = (w * 2u + 255u) / 256u * 64u;
  return (bedH[j * row + (i >> 1u)] >> ((i & 1u) * 16u)) & 0xffffu;
}
fn hBilBed(fx0: f32, fz0: f32, w: f32, h: f32) -> f32 {
  let fx = clamp(fx0, 0.0, w - 1.0); let fz = clamp(fz0, 0.0, h - 1.0);
  let i = min(floor(fx), w - 2.0); let j = min(floor(fz), h - 2.0);
  let u = fx - i; let v = fz - j; let p = vec2u(u32(i), u32(j)); let wi = u32(w);
  let a = f32(bedCode(p.x, p.y, wi)); let b = f32(bedCode(p.x + 1u, p.y, wi)); let c = f32(bedCode(p.x, p.y + 1u, wi)); let d = f32(bedCode(p.x + 1u, p.y + 1u, wi));
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
// the bed's height for the column's optics (render/bed.js): the bay level only (2 m, or the phone set's 4 m; it holds every
// shore a player sees the bed at), the fallback (the drawn bed point's own height) outside it or before it lands
fn bedHeightAt(xz: vec2f, fallback: f32) -> f32 {
  let L = TU.lv[${ir}u];
  if (L.a.w < 0.5) { return fallback; }
  let fx = (xz.x - L.a.x) * L.a.z; let fz = (xz.y - L.a.y) * L.a.z;
  if (min(min(fx, fz), min(L.b.x - 1.0 - fx, L.b.y - 1.0 - fz)) <= 1.0) { return fallback; }
  return TU.hs.x + TU.hs.y * hBilBed(fx, fz, L.b.x, L.b.y);
}`;function Br(e,t){let n=Math.ceil(e*2/256)*256;return{bytesPerRow:n,rowWords:n/4,bytes:n*t}}var Vr=Object.freeze({x:-20,z:24,r0:100,r1:125}),Hr=Object.freeze({rock:[.31,.293,.262],lichen:[.095,.098,.085],shrub:[.045,.07,.028]}),Ur=e=>{let t=e=>`vec3f(${e.map(e=>e.toFixed(4)).join(`, `)})`,n=`const ISLE = vec4f(${Vr.x.toFixed(1)}, ${Vr.z.toFixed(1)}, ${Vr.r0.toFixed(1)}, ${Vr.r1.toFixed(1)});
const G_ROCK = ${t(Hr.rock)}; const G_LICHEN = ${t(Hr.lichen)}; const G_SHRUB = ${t(Hr.shrub)};`;if(e===`off`)return`fn isleGranite(p: vec3f, steep: f32, dist: f32, fp: f32, snow: f32, A: ptr<function, vec3f>, n: ptr<function, vec3f>) {}`;let r=`${n}
// the share of the island here (its disc, above the waterline, no snow) and the photo's green (a shrub, a pine's floor)
fn isleShare(p: vec3f, snow: f32) -> f32 { return (1.0 - smoothstep(ISLE.z, ISLE.w, distance(p.xz, ISLE.xy))) * smoothstep(0.15, 1.1, p.y) * (1.0 - snow); }
fn isleGreen(a: vec3f) -> f32 { return smoothstep(1.06, 1.3, a.g / max(0.5 * (a.r + a.b), 1e-4)); }`;return e===`lite`?`${r}
fn isleGranite(p: vec3f, steep: f32, dist: f32, fp: f32, snow: f32, A: ptr<function, vec3f>, n: ptr<function, vec3f>) {
  let k = isleShare(p, snow);
  if (k < 0.001) { return; }
  let a = *A; let lum = dot(a, vec3f(0.3, 0.55, 0.15));
  let rock = G_ROCK * clamp(lum / 0.16, 0.55, 1.25);   // the photo's own light and dark, in the granite's colour
  let g = isleGreen(a);
  *A = mix(a, mix(rock, G_SHRUB * clamp(lum / 0.12, 0.6, 1.4), g), k);
}`:`${r}
// a jittered cell grid (Hoskins' hash): F1, the gap to the second nearest (F2 − F1: the crack), the cell's tone and the offset to
// its centre (the dome's slope)
struct IsleCell { f1: f32, gap: f32, id: f32, toC: vec2f }
fn isleCell(q: vec2f) -> IsleCell {
  let i = floor(q); let f = q - i;
  var d1 = 9.0; var d2 = 9.0; var id = 0.0; var toC = vec2f(0.0);
  for (var y = -1; y <= 1; y++) {
    for (var x = -1; x <= 1; x++) {
      let g = vec2f(f32(x), f32(y)); let c = i + g;
      let o = vec2f(hash(c), hash(c + vec2f(17.3, 9.1)));
      let r = g + 0.12 + 0.76 * o - f; let d = dot(r, r);
      if (d < d1) { d2 = d1; d1 = d; id = o.x; toC = r; } else if (d < d2) { d2 = d; }
    }
  }
  var out: IsleCell; out.f1 = sqrt(d1); out.gap = sqrt(d2) - sqrt(d1); out.id = id; out.toC = toC; return out;
}
// The satellite green includes canopies hanging over bare rock. Keep their
// colour in the distance. Up close, soil can collect on ledges above the wash.
fn isleCover(photo: f32, steep: f32, height: f32, detail: f32, breakup: f32) -> f32 {
  let ledge = (1.0 - smoothstep(0.32, 1.25, steep)) * smoothstep(0.65, 2.3, height);
  let foliage = smoothstep(0.22, 0.76, photo + (breakup - 0.5) * 0.95);
  return mix(photo, foliage * ledge, detail);
}
fn isleGranite(p: vec3f, steep: f32, dist: f32, fp: f32, snow: f32, A: ptr<function, vec3f>, n: ptr<function, vec3f>) {
  let k = isleShare(p, snow);
  if (k < 0.001) { return; }
  let a = *A;
  // the boulders and sheets (2.6 m, sheared up the faces) and their joints (0.9 m); fade to the mean tone once a cell is under a few pixels
  // the cells' lines warped (granite cracks wander; a straight-edged cell grid reads as crazy paving)
  let q0 = p.xz / 2.6 + vec2f(p.y * 0.38, -p.y * 0.21);
  let q = q0 + (vec2f(vnoise(q0 * 0.7), vnoise(q0 * 0.7 + vec2f(7.3, 2.1))) - 0.5) * 0.9;
  let c = isleCell(q);
  let fine = 1.0 - smoothstep(0.06, 0.3, fp);          // the joints while a pixel is under 0.3 m
  let near = 1.0 - smoothstep(0.25, 1.1, fp);          // the boulders while a pixel is under 1.1 m
  let gentle = 1.0 - smoothstep(0.12, 0.5, steep);   // the flat slabs and terraces: fewer, fainter joints
  // only some of the cells' edges open as cracks (a noise along them): sheets and slabs, not a closed web
  let opn = smoothstep(0.42, 0.62, vnoise(q * 0.55 + vec2f(11.0, 4.0)));
  var crack = (1.0 - smoothstep(0.015, 0.075, c.gap)) * near * mix(1.0, 0.45, gentle) * opn;
  if (fine > 0.0) { let j = isleCell(p.xz / 0.9 + vec2f(p.y * 0.5 + 13.1, 7.7)); crack = max(crack, (1.0 - smoothstep(0.01, 0.05, j.gap)) * 0.3 * fine * smoothstep(0.5, 0.7, vnoise(p.xz / 1.7 + vec2f(2.0, 9.0)))); }
  let edge = mix(1.0, 0.88 + 0.12 * smoothstep(0.0, 0.3, c.gap), near * mix(0.4, 1.0, opn));   // a boulder's rim turned from the sky, where it is split
  // feat/v2-look-ponlai: every per-cell value eases to the mean over the cell's last 0.12 of its gap (cells' edges): a cell's own tone,
  // lean and green switched at its straight Voronoi edge, and on a steep face (the cells sheared up it) the island read as pale and
  // green triangles from the water; the lichen and the green clumps are continuous noise now
  let cE = smoothstep(0.0, 0.12, c.gap);
  var G = G_ROCK * mix(1.0, 0.93 + 0.14 * c.id, near * cE);
  let lich = smoothstep(0.5, 0.8, vnoise(p.xz / 1.9 + vec2f(5.3, p.y * 0.3)));
  G = mix(G, G_LICHEN, lich * 0.55);
  // the weathering's broad patches (6 m and 22 m: the faces' grey bands, darker where water runs), so the far rock is not flat
  G = G * (0.72 + 0.4 * vnoise(p.xz / 6.0 + vec2f(p.y * 0.15, 4.1))) * (0.8 + 0.3 * vnoise(p.xz / 22.0 + vec2f(9.3, p.y * 0.05)));
  let streak = smoothstep(0.35, 1.2, steep) * smoothstep(0.55, 0.9, vnoise(vec2f((p.x + p.z) * 0.8, p.y * 0.09)));
  // the big blocks (7 m: the photos' faces from the water), each its own facet and tone, split by wide dark joints seen from 300 m
  let bq0 = p.xz / 7.0 + vec2f(p.y * 0.15 + 31.0, -p.y * 0.12);
  let bq = bq0 + (vec2f(vnoise(bq0 * 0.8 + vec2f(3.1, 0.0)), vnoise(bq0 * 0.8 + vec2f(0.0, 5.7))) - 0.5) * 0.8;
  let bc = isleCell(bq);
  let bigCrack = (1.0 - smoothstep(0.03, 0.13, bc.gap)) * mix(1.0, 0.25, gentle) * smoothstep(0.3, 0.55, vnoise(bq * 0.6 + vec2f(1.0, 13.0)));
  let bE = smoothstep(0.0, 0.12, bc.gap);   // the block's own tone and lean ease to the mean at its edge (above)
  G = G * mix(1.0, 0.8 + 0.3 * bc.id, (1.0 - 0.6 * gentle) * bE) * (1.0 - 0.37 * bigCrack);
  G = G * (1.0 - 0.32 * streak) * edge * (1.0 - 0.6 * crack * (1.0 - 0.65 * near));
  G = G * clamp(0.75 + 0.5 * dot(a, vec3f(0.3, 0.55, 0.15)) / 0.16, 0.7, 1.2);   // a little of the photo's light and dark (shade of the crowns)
  // the shoreline's boulders, bleached by the lake's rise and fall: a pale band in the first 2 m over the water
  G = mix(G, G_ROCK * (1.12 + 0.2 * c.id) * (1.0 - 0.4 * crack), 1.0 - smoothstep(1.0, 2.4, p.y));
  // the green: the photo's own, plus brush in the gentler rock's hollows (patches 6–8 m, never on a cliff)
  let brush = smoothstep(0.5, 0.7, vnoise(p.xz / 6.0 + vec2f(3.7, 1.9))) * (1.0 - smoothstep(0.45, 1.1, steep)) * smoothstep(0.2, 0.6, c.gap + 0.3);
  // the photo's green as clumps (its 2 m pixels smear the shrubs into lawns): granite between them, as the island from above
  let clump = smoothstep(0.38, 0.62, vnoise(p.xz / 3.2 + vec2f(1.7, 0.0)) * 0.7 + vnoise(p.xz / 9.0 + vec2f(5.5, 2.2)) * 0.45);
  let photoCover = max(isleGreen(a) * clump, brush * 0.85);
  // Different projections keep the grain from stretching up a vertical face.
  // Both scales fade to their mean as the pixel footprint overtakes them.
  var grit = 0.5;
  var flake = 0.5;
  if (fine > 0.0) {
    grit += (vnoise(p.xz * 3.7 + vec2f(p.y * 2.5, p.y * -1.9)) - 0.5) * fine;
    let resolve = 1.0 - smoothstep(0.014, 0.085, fp);
    flake += (vnoise(p.zx * 13.0 + vec2f(p.y * 8.1, p.y * 6.7)) - 0.5) * resolve;
  }
  let g = isleCover(photoCover, steep, p.y, near, grit * 0.7 + flake * 0.3);
  G *= 1.0 + 0.43 * (grit - 0.5) + 0.62 * (flake - 0.5);
  // Contact under the summit masonry, feathering from the footprint over the granite.
  let edgeM = max(abs(p.x - 2.0), abs(p.z)) - 2.44;
  G *= 0.60 + 0.40 * smoothstep(0.0, 0.6, edgeM);
  let shrubC = G_SHRUB * (0.55 + 0.8 * vnoise(p.xz / 1.3)) * (0.8 + 0.4 * vnoise(p.xz / 4.0 + vec2f(1.3, 8.2)));   // clumps, darker hearts
  *A = mix(a, mix(G, shrubC, g), k);
  // each boulder's dome: the face tilts out from its centre (the gap's slope), strongest near, none on the green
  let tilt = -normalize(vec2f(c.toC.x + 1e-5, c.toC.y)) * (0.25 * opn * smoothstep(0.1, 0.6, c.f1)) * near * k * (1.0 - g) * (1.0 - smoothstep(60.0, 260.0, dist));
  // each big block a facet (its own lean, from its cell), out to 700 m: the faces catch the sun and the shade unevenly
  let fa = bc.id * 18.85;   // the block's own hash: one lean per block
  let facet = vec2f(cos(fa), sin(fa)) * mix(0.42, 0.15, gentle) * bE * k * (1.0 - g) * (1.0 - smoothstep(300.0, 700.0, dist));
  *n = normalize(*n + vec3f(tilt.x + facet.x, 0.0, tilt.y + facet.y));
}`},Wr=(e,{granite:t=`full`,bedBoulders:n=`full`,rock:r=`off`,meadow:i=`off`,stand:a=[],ground:s=null}={})=>`diagnostic(off, derivative_uniformity);
${e}
@group(0) @binding(0) var<uniform> F: Frame;
${v}
${y}
${x}
${Dr(2)}
${jr(2)}
${qe}
@group(2) @binding(${Q.shadowU}) var<uniform> SH: Shadow;
${At(2,Q.towns)}
${Nr}
${Fr}
${Pr}
${xn}
${V}
${jt}${Mt(a)}
${Lr}
${Rr}
${Lt}
${hn}
${yn}
${te}
${k(s)}const ROOT = ${ce.origin.toFixed(1)}; const M1 = ${le+1}u; const RANGE0 = ${ce.range0.toFixed(1)}; const MORPH = ${ce.morph};
${Tr}
${zr}
${ie({big:n===`full`})}
${Je(`tTShadow`,`sTShadow`)}
${Ur(t)}
${Tn(r)}
${jn(i)}
${mr}
struct TV { @builtin(position) pos: vec4f, @location(0) world: vec3f, @location(1) gu: f32 }   // gu: the glider's drawn gust there (render/gustDraw.js gdVertex)
@vertex fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> TV {
  let I = inst[ii];
  let g = vec2f(f32(vi % M1), f32(vi / M1));
  let cell = I.w;
  var xz = I.xy + g * cell;
  // CDLOD morph: past MORPH of this level's range the odd vertices slide onto the even ones (the next level's grid);
  // the distance is horizontal, as the selection's (quadtree.js: the seam invariant)
  let d = distance(F.cam.xz, xz);
  let range = RANGE0 * exp2(I.z);
  let k = clamp((d - MORPH * range) / ((1.0 - MORPH) * range), 0.0, 1.0);
  let gi = g + (I.xy - vec2f(ROOT)) / cell;   // the vertex's index on the level's world grid (exact integers)
  xz -= fract(gi * 0.5) * 2.0 * cell * k;
  var p = vec3f(xz.x, terrainHeight(xz.x, xz.y), xz.y);
  // T3: past the cards the ground rises by the canopy (its top × its cover, the cards' fading share): a far skyline keeps
  // its forest's height, and the last cards sink into the blanket as it rises (not at the water: it grows in over the first 2–30 m above the lake, so a shore never stands as a wall); the
  // cover as a skyline's slant sees it (the from-above share c as 1 − (1 − c)^4)
  if (TU.canopy2.y > 0.5 && p.y > 0.0) {
    let dv = distance(F.cam.xyz, p);
    if (dv > TU.forest.x) {
      let c = canopyAt(p.xz);
      // (none from high in the air, the air canopy's weight: seen from above the rise is only bumps and walls of the 8 m grid under
      // the canopy's calm tone, and no skyline needs it)
      p.y += c.y * (1.0 - pow(1.0 - c.x, 4.0)) * canopyIn(p.xz) * (1.0 - forestNear(dv, airAt(p))) * ${H.lift.toFixed(3)} * smoothstep(2.0, 30.0, p.y) * (1.0 - airAt(p));
    }
  }
  var o: TV; o.pos = F.viewProj * vec4f(p, 1.0); o.world = p; o.gu = gdVertex(p); return o;
}
// M5b: the share of the ground the forest's cards still cover at distance d (v2/forest/lod.js coverNear)
const FLOOR = ${Z(X.floor)}; const FLOOR_SHRUB = ${Z(X.understory)};
const LAND_SKY = vec3f(${g.terrain.toFixed(3)}, ${g.forest.toFixed(3)}, ${g.desat.toFixed(3)});   // fix(v2) terrain shadow: the sky's share (render/sky.js)
const RELIEF_K = ${lr.k}; const ROCK_LOOK = ${Z(ur)};   // M5d: v1's granite relief gain; the rock's local look match
// aw: the air weight of the point (airAt): the reach falls from the ground's to the air's by it, the cull's own (forest/lod.js airReach)
fn forestNear(d: f32, aw: f32) -> f32 {
  let fade = TU.forest.y * pow(${ee.fade.toFixed(1)} / TU.forest.y, aw); let far = TU.forest.z * pow(${ee.far.toFixed(1)} / TU.forest.z, aw);
  let thin = min(TU.forest.x * pow(${ee.fade.toFixed(1)} / TU.forest.x, aw), fade);
  if (d >= far) { return 0.0; }
  let k = select(1.0, (thin / d) * (thin / d), d > thin);
  let c = min(1.0, k * min(TU.canopy2.z, 1.0 / sqrt(k)));   // T3: the cards' own wmax (was 2 fixed)
  return select(c, c * (1.0 - (d - fade) / (far - fade)), d > fade);
}
// air mode (TU.forest.w 2: the glider flies): the share of the view from above at a ground point, the cull's weight for a tree standing
// there (forest/lod.js airViewK: the sine of the angle under the eye, less where a typical tree's side stands tall); 0 on the boat
fn airAt(p: vec3f) -> f32 {
  if (TU.forest.w < 1.5) { return 0.0; }
  let d = max(distance(F.cam.xyz, p), 1.0); let sn = (F.cam.y - p.y) / d; let side = ${O.hRef.toFixed(1)} * sqrt(max(0.0, 1.0 - min(1.0, sn * sn))) / d;
  return smoothstep(${O.sin[0].toFixed(3)}, ${O.sin[1].toFixed(3)}, sn) * (1.0 - smoothstep(${O.side[0].toFixed(3)}, ${O.side[1].toFixed(3)}, side) * (1.0 - smoothstep(${O.top[0].toFixed(3)}, ${O.top[1].toFixed(3)}, sn)));
}
// the sun's irradiance on a surface square to it at altitude (m above the lake) h, HDR scale; zero below the horizon
fn sunAt(h: f32, s: vec3f) -> vec3f {
  let r = Rg + F.sky.z + h * 0.001 - F.cam.y * 0.001;
  return lowSunLand(F.sky.x * transAt(r, s.y) * step(0.0, raySphere(vec3f(0.0, r, 0.0), s, Rg) * -1.0) * F.storm.y, s);   // × the storm cell's shade (1 fair): the land under the deck, as the water and the boat (v1's sunShade); the alpenglow at a low sun
}
@fragment fn fs(v: TV) -> @location(0) vec4f {
  let p = v.world; let h = p.y;
  let airW = airAt(p);   // air mode: the view from above here (the cull's weight for the trees here)
  // the ground's baked normal (the granite's lidar detail near), cavity and albedo (cover, slope, snow, beach, the bed:
  // BAKE_WGSL), from the finest level whose texel is at least a third of the pixel's footprint
  // the pixel's footprint (m). feat/v2-look-ponlai: near the eye it is taken across the view ray (dpdx's share square to the ray:
  // the same on every triangle) and stretched by the smooth baked normal's tilt, not by each triangle's own plane: a steep shore's
  // triangles each read their own footprint, and every threshold on it (the granite's joints and boulders, the photo's and the
  // detail's mips) switched per triangle, so a close face showed pale and dark triangles. Past 150–400 m the old footprint (no seam
  // reads there: the thresholds sit near)
  let dist = distance(p, F.cam.xyz);
  let Vf = (F.cam.xyz - p) / max(dist, 1e-3);
  let px = dpdx(p); let py = dpdy(p);
  let fpTri = max(length(px), length(py));
  let fpIso = max(length(px - Vf * dot(px, Vf)), length(py - Vf * dot(py, Vf)));
  let farFp = smoothstep(150.0, 400.0, dist);
  let m = terrainMaterial(p.x, p.z, mix(fpIso, fpTri, farFp) / 3.0);
  var n = normalize(m.n.xyz);
  var A = m.a.rgb * m.a.rgb;   // stored as its square root (rgba8: the dark canopy keeps fine steps)
  let fp = mix(fpIso / max(abs(dot(n, Vf)), 0.3), fpTri, farFp);
  let s = normalize(F.sun.xyz);
  let eSky = LIGHT.sky.rgb + nightLand();   // M5e: v1's night lift on the land
  // M5c: the terrain's sun shadow (render/shadow.js): the north walls and the island's lee at a low sun
  let nl = max(dot(n, s), 0.0);
  var col: vec3f;
  var farRock = 0.0;
  if (h < 0.0) {
    // the bed through the water column (render/bed.js): v1's clarity bed, its caustics, the refraction wobble and the
    // shelf's look; the sun's share takes the terrain's shadow (the island's lee on the shelf; one tap: the water blurs it)
    let V = normalize(F.cam.xyz - p);
    let transmission = 0.98 * mix(1.0, ${o.bedLight.toFixed(2)}, min(F.night.x, 1.0));   // Apply the night lift once, before splitting sky and direct light.
    col = bedRadiance(p, A, n, LIGHT.sun.rgb * transmission, eSky * transmission, s, V, fp, F.cam.w);
    // The last few centimetres of water reveal the same saturated sand
    // as the dry-side swash. Avoid a full shelf tint at zero path length.
    if (h > -1.2 && p.x > ${or.x0.toFixed(1)} && p.x < ${or.x1.toFixed(1)} &&
        p.z > ${or.z0.toFixed(1)} && p.z < ${or.z1.toFixed(1)}) {
      let ripple = vnoise(p.xz * 1.6);
      let grain = (vnoise(p.xz*8.3)-0.5) * (1.0-smoothstep(30.0,95.0,dist));
      let beach = vec3f(1.28,1.06,0.72) * 0.235 * (0.70 + grain*0.29);
      let incoming = sunLand(p,s) * nl * shadowAt(p,nl) + landSky(n, ${g.terrain.toFixed(3)}, ${g.desat.toFixed(3)});
      col = mix(beach * incoming / PI, col, smoothstep(0.0,0.69+0.42*ripple,-h));
    }
  } else {
    // M5c: the photo above the water's edge (its colour; the class steers the detail), then the detail's grain and normal
    var ph = photoAt(p.xz, fp);
    let steep = length(n.xz) / max(n.y, 1e-4);
    // Tahoe City's bank: the 2022 photo was flown at a low lake, and its bared lake bed (a pale olive-tan flat) lies on the game's dry
    // shore, where it read as a smeared pale lawn down to the water. The real bank: a strand of sand and cobble at the lake's edge,
    // dry earth and needles up to the town; a true lawn (the photo's strong green) stays
    { let inTc = step(${cr[0].toFixed(1)}, p.x) * step(p.x, ${cr[1].toFixed(1)}) * step(${cr[2].toFixed(1)}, p.z) * step(p.z, ${cr[3].toFixed(1)});
      if (inTc > 0.5 && h < 10.0) {
        let lawn = smoothstep(1.2, 1.4, ph.rgb.g / max(0.5 * (ph.rgb.r + ph.rgb.b), 1e-4)) * smoothstep(1.2, 2.2, h);
        let cob = 0.72 + 0.3 * vnoise(p.xz / 0.7) + 0.22 * vnoise(p.xz / 3.5);
        let strand = vec3f(0.30, 0.255, 0.19) * cob;
        let earth = vec3f(0.125, 0.098, 0.064) * (0.8 + 0.4 * vnoise(p.xz / 4.0));
        ph.rgb = mix(ph.rgb, mix(strand, earth, smoothstep(0.7, 1.9, h)), (1.0 - smoothstep(6.0, 10.0, h)) * (1.0 - lawn));
      } }
    let elev = h + TU.season2.w;
    // the summer snow (v2/terrain/snow.js): the day's line (TU.season.x: 3,000 m in July), north faces and the bake's
    // gullies lower (never under the line − 250 m), patchy, none past 1 − n.y ≈ 0.32–0.5 (the cliffs stay granite)
    var snow = snowCover(elev, n, m.n.w, p.xz, TU.season.x, fp);   // fp: the pixel's footprint: far, the snow's share of it
    // the air drape (air mode: render/ground.js loadDrape): where it has landed it carries the ground's colour, its crowns and their gaps
    // as flown; the air floor and the canopy's crowns stay off it (below), the detail's grain rides on it near the eye
    var dr = vec4f(0.0);
    if (M.grid.y > 0.5) { dr = drapeAt(p, px.xz, py.xz, n.y); }
    // From above the cirques the smooth elevation grid can bury whole
    // outcrops. Recover exposed rock from the surveyed air photo at the
    // melting edge. Keep complete cover in the bowls and the distant bake.
    let firn = dr.w * smoothstep(0.0,0.28,snow) * (1.0-smoothstep(3.5,11.0,fp));
    if (firn > 0.0) {
      let joint = vnoise3(p/vec3f(25.0,11.0,22.0));
      let talus = vnoise3(p/vec3f(6.0,3.6,5.0)) * (1.0-smoothstep(0.85,3.2,fp));
      let windward = smoothstep(0.14,0.7,steep) * (0.87 + 0.24*n.z);
      let rock = 1.0-smoothstep(0.025,0.275,dot(dr.rgb,vec3f(0.21,0.72,0.07)));
      let retreat = smoothstep(0.03,0.64,0.48*joint+0.26*talus+0.35*rock+0.39*windward-0.245*snow);
      snow *= 1.0-firn*retreat*(0.69+0.22*windward);
      n = normalize(n+firn*snow*vec3f(0.113*talus,0.033*joint,0.103*joint));
    }
    let dw = dr.w * smoothstep(-0.5, 0.15, h) * (1.0 - snow);
    let top = ph.w * smoothstep(-0.5, 0.15, h) * (1.0 - snow) * M.detail.y;
    // the forest share here: the bake's (the cover) or the photo's class where it has landed
    // the airfield's cleared ground: no forest share (its floor, its duff), the field's lawn below
    let fieldK = airfieldGrass(p.xz);
    var fshare = mix(m.a.a, ph.forest, top) * (1.0 - snow) * (1.0 - fieldK);
    // Homewood's and Diamond Peak's slopes (towns/format.js SKI_FOREST): a dense stand under the runs' cut (the paint below takes it
    // back on the runs); no cards stand there, so the canopy keeps the ground the cards' distance curve would hand them. skiF.x the
    // stand (the runs, the cards), skiF.y its tone and share (softer at a box among pale hills)
    ${a.length?`// the start's own far stand (towns/format.js START_STAND): the ski areas' tone, share, floor and granite, never their cards' cut
    let stW = startStand(p.xz, h);
    let skiF = vec2f(skiForest(p.xz).x, max(skiForest(p.xz).y, stW));`:`let skiF = skiForest(p.xz);`}
    let fBase = fshare;
    let fBoost = max(fshare, ${R.share.toFixed(2)} * (1.0 - snow));
    fshare = mix(fshare, fBoost, skiF.y);
    let fPre = fshare;
    // where the cards stand: none past the canopy grid's box once it is attached (the rules' region is the only place they scatter; a
    // far ridge past it showed the floor under trees that were never drawn, a bare grey slope with the clearings pale on it)
    let cIn = canopyIn(p.xz);
    let cardsHere = (1.0 - skiF.x * (1.0 - cIn)) * mix(1.0, cIn, TU.canopy2.y);
    A = mix(A, ph.rgb, top);
    A = mix(A, ${Z(X.snow)}, snow);
    townsPaint(p, n, fp, min(length(px), length(py)), skiF.y, &A, &fshare);   // 10a: v1's ski runs and Hwy 89's asphalt and cut over the photo (render/towns.js)
    // the stand's granite: outcrops on the ridges (the bake's cavity toward +1), in patches, off the runs; the canopy below
    // leaves them open
    var skiRock = 0.0;
    if (skiF.y > 0.0) {
      // the ground between the crowns: needle duff and the understory in the stand's shade, not the photo's sunlit brush
      A = mix(A, ${Z(R.floor)} * (0.8 + 0.4 * vnoise(p.xz / 17.0)), skiF.y * (1.0 - twRun) * (1.0 - snow));
      skiRock = skiF.y * (1.0 - twRun) * smoothstep(${R.rock.ridge.toFixed(2)}, ${(R.rock.ridge+.35).toFixed(2)}, m.n.w + 0.4 * (vnoise(p.xz / 110.0) - 0.5))
        * smoothstep(${(1-R.rock.share).toFixed(2)}, ${(1.2-R.rock.share).toFixed(2)}, vnoise(p.xz / 240.0 + vec2f(3.7, 8.1)));
      A = mix(A, ${Z(X.rock)} * (0.75 + 0.45 * vnoise(p.xz / 31.0)), skiRock);
      fshare *= 1.0 - skiRock;
    }
${s?`    // the start's own ground (forest/variety.js outcrop): the outcrops granite, the same patches the scatter leaves without trees; off
    // the runs, the snow and the low shore; gCut takes the far canopy off them
    var gCut = 1.0;
    var fPreG = fshare;   // the share before the outcrops' cut (the far canopy keeps some of it over them)
    {
      let gOff = (1.0 - twRun) * (1.0 - twPaved) * (1.0 - snow) * smoothstep(12.0, 30.0, h);
      if (gOff > 0.0) {
        // the forest's share from the cover, as the scatter places its trees (the photo reads these slopes' canopy as pale open
        // ground, so the hills showed cards on a pale floor): the floor between the crowns needle duff in their shade
        let fC = max(fshare, m.a.a * gOff);
        if (fC > fshare) { A = mix(A, ${Z(R.floor)} * (0.8 + 0.4 * vnoise(p.xz / 17.0)), fC - fshare); fshare = fC; }
        fPreG = fshare;
        // past a kilometre (where the cards' trees have thinned to specks) an outcrop breaks up: brush, boulders and the odd tree
        // through it (a 30 m noise takes up to half of it), its rock greyer and in its own shade, more brush in its cracks, so a far
        // face shows broken rock, not a solid pale shape with hard edges (a camouflage from a wing)
        let gFar = smoothstep(${br.a.toFixed(1)}, ${br.b.toFixed(1)}, dist);
        let gBreak = mix(1.0, ${(1-br.breakup).toFixed(2)} + ${br.breakup.toFixed(2)} * smoothstep(0.3, 0.7, vnoise(p.xz / 30.0 + vec2f(6.1, 3.9)) * 0.7 + vnoise(p.xz / 9.0 + vec2f(1.3, 8.7)) * 0.3), gFar);
        let gO = vOutcrop(p.x, p.z, h, steep) * gOff * gBreak;
        if (gO > 0.0) {
          // the granite in slabs and boulders, weathered buff-grey, with straw grass and manzanita in its cracks (a finer noise breaks
          // the patch; far, more of the shrub)
          let mead = mix(mix(vec3f(0.12, 0.108, 0.068), vec3f(0.062, 0.076, 0.036), smoothstep(0.25, 0.6, vnoise(p.xz / 41.0))), vec3f(0.062, 0.076, 0.036), ${br.brush.toFixed(2)} * gFar) * (0.8 + 0.4 * vnoise(p.xz / 9.0 + vec2f(3.3, 7.1)));
          let gR = 0.3 + 0.7 * smoothstep(0.35, 0.65, vnoise(p.xz / 13.0 + vec2f(8.1, 2.7)) * 0.7 + vnoise(p.xz / 4.0) * 0.3);
          // (lichen and desert varnish grey it, the boulders' own shade darkens its mean once a pixel spans them)
          A = mix(A, mix(mead, ${Z(X.rock)} * vec3f(0.66, 0.65, 0.62) * (0.6 + 0.5 * vnoise(p.xz / 23.0)) * mix(1.0, 0.8, smoothstep(1.0, 4.0, fp)) * mix(1.0, ${br.rock.toFixed(2)}, gFar), gR), gO); fshare *= 1.0 - gO;
          gCut = 1.0 - gO;
        }
      }
    }
`:``}    // the share without the stand and with all of it (the runs' and the rocks' cuts kept), for the canopy's blend below
    fshare *= 1.0 - fieldK;
    let fCut = fshare / max(fPre, 1e-4);
    // M5b: where the forest's cards stand (render/forest.js), the ground between them is the forest floor; the canopy's
    // far colour returns as the cards thin with distance (v2/forest/lod.js coverNear: the same curve). The floor replaces the
    // photo's colour there (an offset onto the photo's dark crowns left a grey-green slate); the crowns' shade is the light's
    // (floorSh below)
    // the floor: duff and decomposed granite with shrub clumps a few metres across, thicker and thinner over about 30 m; once a
    // pixel spans a clump, their mean (no shimmer, and no soft blobs tens of metres across: a camouflage from the air)
    let shrubN = vnoise(p.xz / 2.5 + vec2f(4.3, 1.7)) * 0.65 + vnoise(p.xz / 31.0 + vec2f(9.1, 5.3)) * 0.35;
    let shrubK = mix(0.5, smoothstep(0.42, 0.58, shrubN), 1.0 - smoothstep(0.8, 2.5, fp));
    let fl = mix(FLOOR, FLOOR_SHRUB, shrubK) * (0.9 + 0.2 * vnoise(p.xz / 1.3));
    // under the cards, once a pixel spans several crowns and their gaps (FLOOR_PHOTO), the aerial photo's colour where it has landed:
    // the closed stand the camera saw, its shade and the ground between, so a wooded ridge seen from a wing reads as forest, not as
    // specks on a grey floor (the open ground below keeps the understory)
    let flCards = mix(fl, ph.rgb, top * smoothstep(${xr.a.toFixed(1)}, ${xr.b.toFixed(1)}, fp));
    // (from high in the air the canopy surface stands for the forest past the cards, forest/lod.js airReach: the floor there is its own)
    if (TU.forest.w > 0.5) { A = mix(A, flCards, fshare * max(forestNear(dist, airW), airW) * cardsHere); }
    // the open ground between the stands (the photo's bare and brush classes on a slope the cover calls wooded: decomposed-granite
    // sand under manzanita and huckleberry oak) takes the same understory, a share of the photo's own light and dark kept: de-lit from
    // above at noon it read as pale blotches tens of metres across seen from a wing, a camouflage like old snow, not a hillside. The
    // cliffs and the granite the cover calls rock keep the photo
    var openW = 0.0;
    {
      openW = (1.0 - fshare) * ${_r.toFixed(2)} * smoothstep(0.2, 0.5, m.a.a) * (1.0 - smoothstep(0.45, 0.8, steep)) * (1.0 - snow) * smoothstep(12.0, 30.0, h);
      A = mix(A, fl * mix(vec3f(1.0), clamp(A / max(fl, vec3f(1e-4)), vec3f(0.7), vec3f(1.6)), 0.35), openW);
    }
    // air mode's canopy map here (render/canopyMap.js): its weight and its shade and shadow, read once for the floor and its light
    var cmW = 0.0; var cm = vec2f(0.0);
    if (TU.cmap2.x > 0.5) { cmW = cmapIn(p.xz); if (cmW > 0.0) { cm = cmapAt(p.xz, fp, s.xz); } }
    // air mode's floor (render/airFloor.js), inside the canopy map's window: under the stand the duff, the manzanita, the boulders and
    // the fallen logs; in the clearings the dry meadow with its bare patches and a path
    if (cmW > 0.0 && TU.cmap3.w > 0.5 && dw < 0.999) {
      let aw = cmW * (1.0 - snow) * (1.0 - twPaved) * smoothstep(12.0, 30.0, h);
      if (aw > 0.0) {
        // under the stand where the trees really stand (the canopy grid's cover of the drawn trees) or the cover calls it forest (no
        // photo's crown colour left on the floor between the cards), a meadow in its gaps where the ground is open (the open ground's
        // understory weight); once a pixel spans several crowns (FLOOR_PHOTO), the photo's closed stand again, as off the map
        // the crowns' share of the ground round here (the canopy grid's cover of the drawn trees, read once for this and the stand's
        // floor below): the ground between them lies in the stand's shade, never a pale tan floor
        let cg = canopyAt(p.xz).x * canopyIn(p.xz);
        let scStand = smoothstep(${K.stand[0].toFixed(2)}, ${K.stand[1].toFixed(2)}, cg);
        // and the pool under a single tree in the open: the map's own shade at the pixel, so a lone crown's ground is duff too
        let sc = max(scStand, ${K.pool.toFixed(2)} * smoothstep(${K.poolAt[0].toFixed(2)}, ${K.poolAt[1].toFixed(2)}, cm.x));
        let under = max(max(smoothstep(0.05, 0.3, cg), smoothstep(0.3, 0.8, fshare)), sc);
        let wD = under * aw * (1.0 - top * smoothstep(${xr.a.toFixed(1)}, ${xr.b.toFixed(1)}, fp));
        let wM = saturate(openW / ${_r.toFixed(2)}) * (1.0 - under) * aw;
        // in the stand the gaps between the crowns hold the understory and the lower crowns, canopy green, more of it as a pixel
        // spans more of the stand (AIR_FLOOR.under): no pale speckle between the cards from high up, and no duff worked out there
        let uw = sc * aw * mix(${K.under.w[0].toFixed(2)}, ${K.under.w[1].toFixed(2)}, smoothstep(${K.under.fp[0].toFixed(2)}, ${K.under.fp[1].toFixed(2)}, fp));
        if (wD * (1.0 - uw) > 0.02) { A = mix(A, airDuff(p.xz, fp, cm.x, s.xz), wD); }
        A *= 1.0 - ${(1-K.standDark).toFixed(2)} * sc * aw;
        A = mix(A, ${Z(K.under.c)} * (0.8 + 0.4 * vnoise(p.xz / 9.0)), uw);
        if (wM > 0.01) { A = mix(A, airMeadow(p.xz, fp), wM); }
      }
    }
    // the detail layers' weights (v1's rules, from what the pixel knows): cliffs and the photo's bare rock → granite;
    // gentle bare ground → decomposed granite; the forest's floor → duff; low gentle ground at the water → sand; brush
    // on gentle ground → grass; the season's snow
    let cliff = smoothstep(0.2, 0.36, steep);
    // Commons Beach, Tahoe City (OSM's beach polygon's box, the sand up to about 3 m over the lake: 20-35 m of it in the 2022 aerial;
    // the lidar's gentle rise there would leave only the 1.8 m band)
    let commons = step(-3590.0, p.x) * step(p.x, -3385.0) * step(-24100.0, p.z) * step(p.z, -23860.0) * (1.0 - smoothstep(2.6, 3.6, h)) * (1.0 - smoothstep(0.10, 0.2, steep));
    let beach = max((1.0 - smoothstep(0.06, 0.16, steep)) * (1.0 - smoothstep(0.8, 1.8, h)), commons);
    let bare = mix(1.0 - fshare, ph.bare, top) * (1.0 - twRun);   // a ski run (towns/wgsl.js) is meadow, not bare rock
    // the low flat shore (a beach, a lawn, a lot within ~12 m of the lake and under ~7°): the photo's "bare" there is decomposed-
    // granite sand, dirt or gravel, not rock: no granite slabs, relief or the rock's pale lichen lift (it read as frost on the shore)
    // and the beach's bank at the water's edge (under ~3 m, short of a true cliff: the lidar makes a 1 m sand step steep), where
    // the photo is light (a granite boulder at the water reads darker and keeps its look)
    let phL = dot(ph.rgb, vec3f(0.2126, 0.7152, 0.0722));
    let bank = (1.0 - smoothstep(2.0, 4.0, h)) * (1.0 - smoothstep(0.9, 1.4, steep)) * smoothstep(0.16, 0.26, phL) * top;
    let lowFlat = max((1.0 - smoothstep(0.12, 0.3, steep)) * (1.0 - smoothstep(12.0, 30.0, h)) * (1.0 - cliff), bank);
    let cliffS = cliff * (1.0 - lowFlat);
    let tcTown = step(${cr[0].toFixed(1)}, p.x) * step(p.x, ${cr[1].toFixed(1)}) * step(${cr[2].toFixed(1)}, p.z) * step(p.z, ${cr[3].toFixed(1)});
    var det = Detail(vec3f(1.0), vec2f(0.0), 0.0);
    if (M.detail.x >= 0.5 && dist <= 700.0) {
      let slabs = smoothstep(-0.1, 0.6, vnoise(p.xz / 90.0) * 2.0 - 1.0 + (vnoise(p.xz / 4.0) * 2.0 - 1.0) * 0.35);
      let brush = max(1.0 - fshare - bare, 0.0);
      let openFlat = (1.0 - smoothstep(0.05, 0.16, steep));
      // the town's ground under the pines (render/buildings.js yards, the canopy rule below): the forest floor's own detail, needles and
      // cones and grit, not a flat brown (the photo's dark green on the south shore's low ground)
      let ph0 = ph.rgb; let phGr = smoothstep(1.1, 1.18, ph0.g / max(0.5 * (ph0.r + ph0.b), 1e-4)); let phG = phGr * (1.0 - smoothstep(0.06, 0.12, phL));
      let canopy0 = phG * lowFlat * max(step(${ar[0].toFixed(1)}, p.x) * step(p.x, ${ar[1].toFixed(1)}) * step(${ar[2].toFixed(1)}, p.z) * step(p.z, ${ar[3].toFixed(1)}), tcTown) * top;
      var wts = array<f32, 6>(max(cliffS, bare * slabs * 0.9 * (1.0 - lowFlat)), (bare * (1.0 - slabs * (1.0 - lowFlat)) + brush * 0.6 + 0.05) * (1.0 - canopy0), max(fshare * (1.0 - cliff), canopy0 * 1.2), max(beach, bank * (1.0 - phGr)), brush * openFlat * 0.8 * (1.0 - canopy0) * (1.0 - 0.7 * phGr * lowFlat), snow * 2.0);
      det = detailAt(p, n, fp, dist, wts);
    }
    let grainK = pow(det.grain, vec3f(det.w * (1.0 - 0.7 * twPaved)));
    A *= grainK;   // (the ground's grain faint on paving)
    n = normalize(n + vec3f(det.n.x, 0.0, -det.n.y) * (0.9 * det.w * (1.0 - smoothstep(150.0, 350.0, dist)) * (1.0 - 0.75 * lowFlat)));   // sand and lawn: soft, no grazing glint
    // M5d: v1's granite relief (terrain-mesh.js normalNode): within 500 m a 3-D noise's gradient bends the normal on
    // rock (flatter along y: the joints of sheeted granite), so the island's knob and the walls read as broken, jointed
    // stone, not a smooth skin (the 1 m lidar holds the shape, not the ledges); a branch: forest and far ground skip it
    let rockW = max(cliffS, bare * (1.0 - lowFlat));
    // air mode: the open ground between the stands is a forest floor, never a pale even tan: duff darker than the photo's sand, in patches
    // of 3 to 12 m (dark duff and manzanita against paler gravel), their grain at 1 m; the mean holds as a pixel spans them
    if (cmW > 0.0 && TU.cmap3.w > 0.5 && dw < 0.999) {
      let og = cmW * (1.0 - snow) * smoothstep(12.0, 30.0, h) * (1.0 - smoothstep(0.6, 1.0, steep)) * (1.0 - beach) * (1.0 - lowFlat) * ${K.open.dark.toFixed(2)};
      if (og > 0.0) {
        let mot = vnoise(p.xz / 11.0 + vec2f(3.3, 8.1)) * 0.5 + vnoise(p.xz / 3.4 + vec2f(5.7, 1.9)) * 0.35 + vnoise(p.xz / 1.1 + vec2f(2.2, 6.4)) * 0.15;
        let pt = mix(smoothstep(${K.open.patch[0].toFixed(2)}, ${K.open.patch[1].toFixed(2)}, mot), 0.5, smoothstep(6.0, 16.0, fp));
        A = mix(A, A * ${Z(K.open.tint)} * mix(${K.open.low.toFixed(2)}, ${K.open.high.toFixed(2)}, pt), og);
      }
    }
    // the low flat shore's grade (the photo is shot from above at noon, its sand and lawns pale): warm, darker decomposed-granite
    // sand (tan to beige), richer lawn green, the same on every shore of the lake (checked against the bay's NAIP: beach 178,167,141)
    let lum = dot(A, vec3f(0.2126, 0.7152, 0.0722));
    let green = smoothstep(1.1, 1.18, A.g / max(0.5 * (A.r + A.b), 1e-4));
    // sand: the photo's hue dropped (it carries the shade's green-grey) for a decomposed-granite tan; lawn: its own green, richer
    var shoreA = mix(vec3f(lum) * vec3f(1.12, 1.0, 0.8) * 0.82, mix(vec3f(lum) * vec3f(0.62, 0.92, 0.45), A, 0.35), green);   // lawn: a summer green from the photo's brightness, a little of its own hue
    // a dark green in the photo on the low shore is the pines' canopy seen from above (Lakeside Park's cabins stand under Jeffrey
    // pines: NAIP 2022 shows lawns only as bright, smooth patches), not a lawn: the ground under it is needle duff, sand and grit
    // (the south shore's built ground only, the buildings' south box: elsewhere the low shore keeps its approved look)
    let southBox = max(step(${ar[0].toFixed(1)}, p.x) * step(p.x, ${ar[1].toFixed(1)}) * step(${ar[2].toFixed(1)}, p.z) * step(p.z, ${ar[3].toFixed(1)}), tcTown);   // (and Tahoe City's)
    let canopy = green * (1.0 - smoothstep(0.06, 0.12, lum)) * southBox * (1.0 - fieldK);
    shoreA = mix(shoreA, vec3f(0.112, 0.090, 0.064) * (0.8 + 0.5 * vnoise(p.xz / 7.0)) * mix(0.85, 1.1, smoothstep(0.02, 0.08, lum)), canopy);
    // the lawns (the lawn by the basin read streaky, a game's): a mown green of its own, not the photo's
    // grain (the detail layer's streaks and the photo's smear rode in on lum), uneven at 1 to 5 m, dry straw patches at about
    // 10 m, worn ground in spots, needle litter where the trees stand; a little of the photo's own light and dark kept (paths,
    // shade); the sand's soft edge is lowFlat's blend
    // the lawn east of Lakeside Marina's basin (its plan's east wall to the office: tools/v2-harbour-bake.mjs LAKESIDE): the photo
    // there carries the real basin's white boats and its concrete, smeared up the game's bank; it is the lawn NAIP shows
    let marinaLawn = step(12893.0, p.x) * step(p.x, 12937.0) * step(-541.0, p.z) * step(p.z, -478.0) * (1.0 - smoothstep(3.5, 5.0, h));
    let lawnW = max(max(green * (1.0 - canopy) * (1.0 - beach), marinaLawn), fieldK * (1.0 - beach));   // (the lawn's bank at the basin's wall is lawn too, not the beach's bank)
    if (lawnW > 0.01) {
      let m1 = vnoise(p.xz / 4.5); let m2 = vnoise(p.xz / 1.6 + vec2f(13.0, 7.0)); let m3 = vnoise(p.xz / 11.0 + vec2f(3.0, 21.0));
      var lc = vec3f(0.084, 0.122, 0.048) * (0.72 + 0.4 * m1 + 0.16 * m2);   // (a late-summer mown green, never a lime)
      // the sprinklers' zones (20-40 m: a heads' throw greener, its rim and the lawn's corners drier and yellower) and the mower's
      // passes (1 m stripes, light and dark as the blades lie toward or away from the eye; faded once a pixel spans a pass)
      let zone = vnoise(p.xz / 27.0 + vec2f(9.0, 31.0));
      lc = mix(lc * vec3f(1.08, 0.94, 0.8), lc * vec3f(0.92, 1.06, 0.95), smoothstep(0.3, 0.75, zone));
      let mow = dot(p.xz, vec2f(0.8, 0.6)); let mowK = 1.0 - smoothstep(0.4, 1.2, fwidth(mow));
      lc *= 1.0 + 0.07 * mowK * sign(sin(mow * 3.1416)) * smoothstep(0.0, 0.3, abs(sin(mow * 3.1416)));
      lc = mix(lc, vec3f(0.165, 0.145, 0.078), smoothstep(0.6, 0.85, m3) * 0.7);
      lc = mix(lc, vec3f(0.145, 0.125, 0.095), smoothstep(0.72, 0.92, vnoise(p.xz / 3.0 + vec2f(41.0, 2.0))) * 0.5);
      lc = mix(lc, vec3f(0.105, 0.082, 0.058), saturate(fshare * 1.2) * 0.85);
      lc *= mix(1.0, clamp(phL / 0.16, 0.75, 1.25), 0.3);
      shoreA = mix(shoreA, lc, lawnW);
    }
    let shoreCap = min(1.0, pow(0.26 / max(lum, 1e-4), 0.75));   // the photo's blown-out sand and concrete at the edge brought down to a sunlit sand's
    A = mix(A, shoreA * shoreCap, max(max(lowFlat * top, marinaLawn), fieldK) * (1.0 - snow) * (1.0 - twPaved));   // (a town's paving keeps its own paint)
    A *= mix(vec3f(1.0), vec3f(0.92, 0.88, 0.82), max(beach, bank) * (1.0 - snow) * (1.0 - lawnW) * (1.0 - twPaved));   // the sand at the water's edge: the photo's palest band, warmed and darkened
    // the beach up close (within 250 m): wind ripples in the sand (a warped field, filtered to nothing as they shrink), trampled and
    // damp patches, pebbles; at every distance the band the lake's lap keeps wet (to about 0.3 m over the water, its top ragged)
    // darker and glossy (to about 0.4 to 0.6 m: the swash), a thin line of drift along its top
    let sandAll = max(beach, bank) * (1.0 - snow) * top * (1.0 - lawnW);   // (no ripples or swash on a lawn: they read as streaks)
    var wetK = 0.0;
    if (sandAll > 0.01) {
      let sandW = sandAll * (1.0 - smoothstep(150.0, 250.0, dist));
      if (sandW > 0.01) {
        // the crests run roughly parallel and wander: the warp's slope stays well under 1 and the phase noise under the crests' own
        // rate, so no crest closes on itself (a warp of 9 m over 7 m and a noise of 2 cycles a metre drew rings like a contour map)
        let wq = p.xz + vec2f(vnoise(p.xz * 0.05), vnoise(p.xz * 0.05 + vec2f(7.0, 3.0))) * 6.0 + vec2f(vnoise(p.xz * 0.9), vnoise(p.xz * 0.9 + vec2f(2.0, 9.0))) * 0.15;
        let rd = vec2f(0.8, 0.6);
        let ph2 = dot(wq, rd) / 0.32 + vnoise(p.xz * 0.35) * 0.5;
        let rk = 1.0 - smoothstep(0.3, 0.8, fwidth(ph2));
        let amp = rk * sandW * smoothstep(0.35, 0.75, vnoise(p.xz * 0.12 + vec2f(11.0, 5.0)));   // in patches, the trampled ground between them smooth
        n = normalize(n + vec3f(rd.x, 0.0, rd.y) * cos(ph2 * 6.2832) * 0.08 * amp);
        A *= 1.0 + 0.06 * sin(ph2 * 6.2832) * amp;
        let patchy = vnoise(p.xz * 0.35) * 0.6 + vnoise(p.xz * 1.7) * 0.4;
        A *= mix(1.0, 0.8 + 0.32 * patchy, sandW);
        A *= 1.0 - 0.25 * smoothstep(0.82, 0.92, vnoise(p.xz * 9.0)) * sandW * (1.0 - smoothstep(25.0, 60.0, dist));   // pebbles and cones, near only (they alias to speckle further)
      }
      let wetTop = 0.4 + 0.2 * vnoise(p.xz * 0.45);
      wetK = (1.0 - smoothstep(wetTop - 0.1, wetTop, h)) * sandAll;
      A *= mix(1.0, 0.56, wetK);
      A *= 1.0 - 0.35 * (1.0 - smoothstep(0.0, 0.035, abs(h - wetTop - 0.02))) * sandAll * (1.0 - smoothstep(80.0, 200.0, dist));
    }
    // the objects bar: the relief's metre lumps on gentle ground, and on ground the forest covers, read under a low raking sun as a hard
    // camouflage dapple (Fannette's wooded top, the slopes near the eye); the jointed relief stays on the faces (steep), at an eighth on
    // gentle bare rock, and fades out under the trees (the floor there is needles over the stone)
    let relief = rockW * (1.0 - smoothstep(150.0, 500.0, dist)) * mix(0.12, 0.45, smoothstep(0.45, 0.9, steep)) * (1.0 - 0.85 * smoothstep(0.3, 0.7, fshare));   // (0.45 on a face: at the full gain the lumps' terminator read as dapple there too)
    if (relief > 0.02) {
      let q = p * vec3f(0.55, 0.9, 0.55); let e = 0.06; let f0 = reliefF(q);
      let g = vec3f(reliefF(q + vec3f(e, 0.0, 0.0)) - f0, reliefF(q + vec3f(0.0, e, 0.0)) - f0, reliefF(q + vec3f(0.0, 0.0, e)) - f0) / e;
      n = normalize(n - (g - n * dot(g, n)) * (relief * RELIEF_K));
    }
    // M5d: the rock's look under v2's light (a local material match, as the sail cloth's CLOTH_AMB): v1's AgX tone map
    // shows the island's granite as a pale, cool lichen grey where v2's ACES fit left the same photo texels darker,
    // redder and more saturated; the photo's bare rock is lifted toward v1's samples (ROCK_LOOK), nothing else: not the open ground
    // the understory took (openW), nor a start's outcrops (gCut: their own granite), and only on a granite face (ROCK_LIFT_FACE) or a
    // gentler one high on the peaks (ROCK_LIFT_HIGH): the photo's bare texels on gentler, lower ground are decomposed-granite soil, dry
    // brush and talus, and lifted they read from a wing as blue-white patches of old snow on every slope (Heavenly's, the Carson Range's)
    let rockFace = max(smoothstep(${dr[0].toFixed(2)}, ${dr[1].toFixed(2)}, steep),
      smoothstep(${fr.slope[0].toFixed(2)}, ${fr.slope[1].toFixed(2)}, steep) * smoothstep(${fr.h[0].toFixed(1)}, ${fr.h[1].toFixed(1)}, h));
    let rockLift = rockW * rockFace;
    // Once individual slabs fall below a pixel, retain the diffuse value
    // of distant granite without restoring grazing-angle specular spikes.
    let stone = ROCK_LOOK * mix(vec3f(1.0), vec3f(1.14, 1.08, 1.07), smoothstep(500.0, 1800.0, dist));
    A *= mix(vec3f(1.0), stone, rockLift * top * (1.0 - openW)${s?` * gCut`:``});
    // Sand Harbor's ground (its level's box only): decomposed granite between the Jeffrey pines, a warm tan-grey under the photo's
    // light and dark, never the cool lichen lift above (on its open slopes, read 200 m to 2 km off, that lift read as snow)
    let shBox = step(${or.x0.toFixed(1)}, p.x) * step(p.x, ${or.x1.toFixed(1)}) * step(${or.z0.toFixed(1)}, p.z) * step(p.z, ${or.z1.toFixed(1)});
    if (shBox > 0.5) {
      let lumG = dot(A, vec3f(0.2126, 0.7152, 0.0722));
      let duff = vec3f(lumG) * vec3f(1.16, 0.98, 0.74) * 0.62;   // needle duff under the pines, a darker warm brown
      A = mix(A, mix(vec3f(lumG) * vec3f(1.14, 1.0, 0.78) * 0.72, duff, smoothstep(0.3, 0.7, fshare) * 0.75), (1.0 - lowFlat) * (1.0 - snow) * top * 0.9);
      // its beaches: coarse pale-gold granite sand (the park's photos), not the shore's grey-tan; under the pines the duff
      let sandGold = max(vec3f(lumG), vec3f(0.2)) * vec3f(1.52, 1.38, 1.08);   // (near white in the sun: a floor under the photo's tree shade)
      A = mix(A, mix(sandGold, duff, smoothstep(0.45, 0.85, fshare) * 0.6), lowFlat * (1.0 - snow) * top * 0.85);
    }
    // Zephyr Cove's beach (ZC_BEACH): the photo's bright flat ground under 7 m over the lake is the cove's coarse warm-tan granite sand
    // (the public photos from the pier), not the grey the de-lit photo leaves; the photo's own light and dark kept
    if (p.x > ${sr.x0.toFixed(1)} && p.x < ${sr.x1.toFixed(1)} && p.z > ${sr.z0.toFixed(1)} && p.z < ${sr.z1.toFixed(1)}) {
      let lumZ = dot(A, vec3f(0.2126, 0.7152, 0.0722));
      // the beach face itself (under 5 m over the lake) is open sand: the photo's tree shadows baked there (grey smears from the water)
      // and its washed-out patches are held to the sand's own value; the game's trees throw their own
      let face = 1.0 - smoothstep(4.6, 6.2, h);
      let lumS = mix(lumZ, clamp(lumZ, 0.2, 0.29), face);
      let sandW = max(smoothstep(0.06, 0.14, lumZ), face) * (1.0 - smoothstep(5.5, 7.5, h)) * (1.0 - smoothstep(mix(0.12, 0.3, face), mix(0.25, 0.5, face), steep)) * (1.0 - snow) * top;
      // Damp beach fringe with a broken line of mineral grains.
      let fleck = vnoise(p.xz * 8.3);
      let swash = 1.0 - smoothstep(0.16,0.56,h + (vnoise(p.xz * 1.6)-0.5)*0.3);
      let grains = (fleck - 0.5) * (1.0 - smoothstep(30.0,95.0,distance(p,F.cam.xyz)));
      let sandTint = vec3f(1.28,1.06,0.72) * (1.12 + grains*0.29 - 0.42*swash);
      A = mix(A, vec3f(lumS) * sandTint, sandW * 0.9);
    }
    // the meadows (render/meadow.js): the cover's grass and herbaceous wetland (the bake's share) and the ski runs (a summer meadow);
    // never the forest's floor, the cliffs, the snow, the sand, a lawn the cover does not call grass or a grey ground (rock, a road: the colour's warmth against its
    // blue gates it). (The photo's open ground between the pines is duff and sand, not grass: it stays out)
    {
      let lumM = dot(A, vec3f(0.2126, 0.7152, 0.0722));
      let warm = smoothstep(0.2, 0.32, (0.5 * (A.r + A.g) - A.b) / max(lumM, 1e-4));
      let mdw = max(m.g, twRun * ${vr.toFixed(2)}) * warm * saturate(1.0 - 1.5 * fshare) * (1.0 - cliff) * (1.0 - snow)
        * (1.0 - max(beach, bank)) * (1.0 - lawnW * (1.0 - m.g)) * smoothstep(0.3, 1.0, h);   // (a marsh a metre over the lake is the
      // cover's meadow, not a lawn: the low shore's lawn rule took its green)
      meadowGround(p, Vf, fp, dist, mdw, m.n.w, TU.season2.x, s, &A);
    }
    // Fannette Island's granite (ISLE_GRANITE_WGSL: the boulders, cracks, lichen and shrubs; the colours alone on a phone)
    // Cooler snow on sheltered northern faces. Fade the grain before the distant bake.
    if (snow > 0.01 && fp < 30.) {
      let frost = .78 + .20 * vnoise(p.xz*.039) + .07 * vnoise(p.xz*.131);
      let lee = smoothstep(-.03,.23, -n.z + .18*m.n.w);
      A *= mix(vec3f(1.), frost * mix(vec3f(.99,1.,1.),vec3f(.78,.88,1.02),lee), snow*(1.-smoothstep(4.,30.,fp)));
    }
    isleGranite(p, steep, dist, fp, snow, &A, &n);
    // feat/v2-look-ponlai: the close rock (render/rockDetail.js): steep faces and bare rock inside 40 m, half on the green (the brush
    // on a face is rooted in the rock), none on the beach or the snow; an empty function where rockDetail is off
    let rockK = max(smoothstep(0.45, 0.9, steep), rockW) * (1.0 - max(beach, lowFlat)) * (1.0 - snow) * mix(1.0, 0.5, smoothstep(1.06, 1.3, A.g / max(0.5 * (A.r + A.b), 1e-4)));
    rockDetail(p, dist, fp, rockK, &A, &n);
    { // the glider's gusts pressing the grass (render/gustDraw.js): the meadows, the lawns and the open grassy ground, by the colour's green (as
      // FableFlight's farm rule reads its crops), off the forest, the cliffs and the snow
      let gsum = A.r + A.g + A.b + 0.02;
      A *= gdGround(p, v.gu, smoothstep(0.03, 0.1, (2.0 * A.g - A.r - A.b) / gsum) * (1.0 - fshare) * (1.0 - cliff) * (1.0 - snow)); }
    // the air drape over all of the above: the photo's colour (its crowns, the gaps between, the roads and roofs as flown), the detail's grain near the eye
    let grainD = mix(grainK, vec3f(1.0), smoothstep(0.42, 0.62, steep) * smoothstep(${wr.weave[0].toFixed(2)}, ${wr.weave[1].toFixed(2)}, fp));   // (no weave on a steep face: DRAPE_RELIGHT)
    A = mix(A, dr.rgb * ${Y.albedo.toFixed(3)} * grainD, dw);
    // The airborne survey predates the club. Keep its pavement visible across drape tiers.
    if (fieldK > 0.0 && snow < 0.5) {
      // Dry patches between pavement and meadow, beneath the runway markings.
      let dry = .68*vnoise(p.xz/120.) + .32*vnoise(p.xz/39.);
      A *= mix(vec3f(1.), mix(vec3f(.81,.91,.86),vec3f(1.17,1.05,.94),dry), fieldK);
      let fieldFootprint = min(length(px), length(py));
      fieldRunway(p.xz, fieldFootprint, &A);
      clubPaving(p.xz, fieldFootprint, &A);
    }
    // From altitude the drape can hide all slope detail. Preserve the
    // surveyed albedo and use two world scales for jointed granite. Work
    // in 3D so the strata continue around steep faces. Fade before aliasing.
    if (F.skyNoon.y > 0.5 && dw > 0.0) {
      // Steep wooded slopes can have very little procedural tree cover.
      // Keep rock normals off the dark crowns already present in the drape.
      let exposed = smoothstep(0.035, 0.11, dot(A, vec3f(0.2126, 0.7152, 0.0722)));
      // Overlap the close rock fade. The air photo otherwise flattens
      // the face between the last detailed stones and distant strata.
      let ridge = smoothstep(26.0, 88.0, dist);
      let substrate = dw * exposed * max(rockFace * rockW, smoothstep(0.32, 0.68, steep) * smoothstep(375.0, 700.0, h)) * (1.0 - fshare) * ridge;
      if (substrate > 0.0 && fp < 20.0) {
        let slab = vec3f(p.x + p.z * 0.32, p.y - p.x * 0.17, p.z - p.x * 0.32);
        // vnoise3 is signed. Keep both shoulders of a fracture balanced.
        let joint = vnoise3(slab / vec3f(61.0, 21.0, 58.0)) * 0.5 + 0.5;
        let fissure = 1.0 - smoothstep(0.0, 0.1, abs(joint - 0.47));
        var chip = 0.0;
        if (fp < 5.5) {
          chip = vnoise3(slab / vec3f(14.0, 7.0, 16.0)) * 0.5;
        }
        let k = substrate * (1.0 - smoothstep(4.0, 20.0, fp));
        let band = chip * (1.0 - smoothstep(1.2, 5.5, fp));
        // Inclined fracture lips give sun and shaded faces different relief.
        let seam = (joint - 0.47) * fissure * 24.0 * (1.0 - smoothstep(0.45, 2.3, fp));
        let lip = seam * vec3f(-0.09, 0.29, 0.07);
        A *= 1.0 + k * (0.074 - 0.44 * fissure + 0.46 * band);
        n = normalize(n + k * (lip + vec3f(0.31 * band, 0.0, 0.35 * (joint - 0.5))));
      }
      // Break up uniform tree stands at the scale of groups of crowns.
      // Leave the gaps, snow, clearings and buildings carried by the photo.
      let trees = dw * fshare * smoothstep(0.0, 0.16, (2.0 * A.g - A.r - A.b) / max(0.02, A.r + A.g + A.b));
      let grove = vnoise(p.xz / 54.0) - 0.5;
      A *= mix(vec3f(1.0), vec3f(0.83, 0.93, 1.03) * (1.0 + grove * 0.32), trees);
      // The steep-photo filter removes elongated treetop shadows. Recover
      // short-scale variation on unpaved slopes in metres along the face.
      let slopeCover = dw * smoothstep(0.38, 0.75, steep) * (1.0 - twPaved)
                     * (1.0 - twRun) * smoothstep(12.0, 35.0, h) * (1.0 - smoothstep(1.1, 3.8, fp));
      if (slopeCover > 0.0) {
        let scree = vnoise3(p / vec3f(6.5, 4.0, 6.5));
        let fleck = smoothstep(-0.34, 0.42, scree) - 0.5;
        A *= 1.0 + slopeCover * fleck * 0.38;
        n = normalize(n + slopeCover * fleck * vec3f(0.12, 0.21, -0.13));
      }
      // Wet sand beside the water, then a narrow exposed mineral strand.
      // Broad sloping rock and forest retain the aerial photograph.
      let strand = dw * (1.0 - smoothstep(0.14, 0.55, steep)) * (1.0 - fshare) * (1.0 - smoothstep(0.4, 2.6, h));
      A *= mix(vec3f(1.0), mix(vec3f(0.65, 0.68, 0.71), vec3f(1.15, 1.10, 1.01), smoothstep(0.0, 0.9, h)), strand);
    }
    // Above the forest the aerial colour loses relief at lake distances.
    // Large, oblique fracture planes and narrower erosion gullies share
    // world coordinates across grid levels. Suppress detail on snow and
    // fade each scale before the camera can undersample it.
    let alpine = smoothstep(2200.0, 2560.0, elev) * (1.0 - snow) * (1.0 - fshare)
      * smoothstep(0.17, 0.54, steep) * (1.0 - smoothstep(22.0, 58.0, fp));
    if (alpine > 0.0) {
      let q = vec2f(p.x + p.z * 0.43, p.z - p.x * 0.43);
      let block = vnoise((q + p.y * vec2f(0.42, -1.27)) / 178.0) - 0.5;
      let split = vnoise((q + vec2f(31.0 * block, p.y * 0.23)) / 46.0) - 0.5;
      let cut = (0.5 - smoothstep(-0.27, 0.21, split)) * (1.0 - smoothstep(5.0, 19.0, fp));
      A *= 1.0 + alpine * (0.48 * block - 0.26 * cut);
      n = normalize(n + alpine * vec3f(0.42 * block, 0.0, 0.22 * cut));
    }
    // Pine duff and dappled light on the sloping lawn in front of Vikingsholm.
    let grove = (1.0 - smoothstep(32.,60.,distance(p.xz,vec2f(-528.,208.)))) * smoothstep(.55,1.95,p.y) * (1.-snow);
    if (grove > 0.) {
      let duff = vnoise(p.xz * .28) + .38 * vnoise(p.xz * 1.46);
      A = mix(A, vec3f(.145,.091,.054), .52 * grove * smoothstep(.63,1.09,duff));
      A *= 1. - grove * (.12 + .52 * smoothstep(.32,.86,duff));
    }
    // fix(v2) mountains: v1's far ground (src/core/farLook.js albedoK, src/terrain-mesh.js depthTint): darker past 6–18 km
    // (never the snow), a little richer and darker within 0.6–2.2 km, toward the deep slate past 2.5–14 km
    A *= mix(1.0, ${b.albedoK.toFixed(3)}, smoothstep(${b.albedoNear.toFixed(1)}, ${b.albedoFar.toFixed(1)}, dist) * (1.0 - snow));
    A = depthTint(A, p, ${Z(b.slate)});
    farRock = smoothstep(${b.farRock.far[0].toFixed(1)}, ${b.farRock.far[1].toFixed(1)}, dist) * (1.0 - snow);   // the far crest's rock (its filter after the air)
    let nl2 = max(dot(n, s), 0.0);
    let shoreSpecK = mix(1.0 - 0.7 * lowFlat, 1.4, wetK);   // dry sand and lawn hold no sheen; the wet band does
    var shadow = 0.0;
    // the objects bar: the read lifted off the ground along its smooth normal by 1.5 of the map's texels (a normal-offset read): at a
    // low sun the lidar's metre bumps self-shadowed in the 2.4 m map and the ground near the eye (Fannette, every wooded slope)
    // showed a hard camouflage dapple of acne; a real ridge or a wall still shadows (its occluder is tens of metres off)
    let pS = p + normalize(m.n.xyz) * (SH.p.w * 1.5);
    if (nl2 > 0.001) { if (dist < 1500.0) { shadow = shadowAt(pS, nl); } else { shadow = shadowAt1(pS); } shadow *= crestLit(p, s) * cloudLandLight(p, s); }   // a face turned from the sun needs no read; far ground one tap (2.4 m texels are under a pixel there)
    // fix(v2) terrain shadow: the sky's light as v1's (the atmosphere light's sky irradiance by the face's tilt plus the
    // sky's environment diffuse, render/sky.js skyIrrN), so a face in shadow or turned from the sun keeps the sky
    // fix(v2) mountains: the sky's share by the ground's open sky (v1's skyline visibility, src/horizon-fine.js sky()^3, as
    // its ambient occlusion): here the bake's cavity, a gully darker and a ridge lighter, so a face out of the sun keeps
    // its relief
    let skyAO = clamp(1.0 + ${b.cavitySky.toFixed(2)} * m.n.w, 0.35, 1.5);
    // the crowns' shade on the ground (the shadow map holds the terrain, the boulders and the towns' boxes, never a tree): the
    // canopy grid's cover (render/canopy.js: the trees the cards and the near meshes draw) under the crowns and along the sun's line
    // out to a crown's full height over the sun's tangent, where a pine's shadow falls (long at a low sun, at its foot at noon);
    // past the grid the cover's forest share. A closed stand shows no sunlit floor; an open beach is shaded only round the trees
    // that stand on it, not where the photo's own trees stood. The shade is the shaded share itself: the share sharpened (a
    // smoothstep on the 8 m grid) cut the floor into soft sunlit blobs tens of metres across, a camouflage read from the air
    let cgS = canopyAt(p.xz); let sunL = s.xz / max(s.y, 0.2) * cgS.y;
    let cvS = 1.0 - (1.0 - cgS.x) * (1.0 - canopyAt(p.xz + sunL * 0.5).x) * (1.0 - canopyAt(p.xz + sunL).x);
    var floorSh = 1.0 - 0.8 * mix(smoothstep(0.3, 0.8, fshare) * forestNear(dist, airW), cvS, canopyIn(p.xz));
    var skyK = skyAO;
    // air mode's canopy map (render/canopyMap.js): round the eye each tree's own shadow along the sun and its crown's shade under it
    // (the sky's light too) take the place of the stand's mean shade, so the floor between the crowns is lit and each tree stands on
    // the ground by its shadow; under a low sun, or past the map's texel, the stand's own mean where it is darker (cmapShadow)
    // (from high in the air, past the cards, the canopy surface's calm tone takes the cards' place: forest/lod.js airReach, the blanket below)
    let cmS = cmW * mix(1.0, forestNear(dist, airW) * cardsHere, airW);
    if (cmW > 0.0) { floorSh = mix(floorSh, 1.0 - cmapShadow(cm, p.xz, fp, s), cmS); skyK = skyAO * (1.0 - ${cn.skyUnder.toFixed(2)} * cm.x * cmW); }
    // under the air drape the photo's crowns hold their own shade (DRAPE_LOOK)
    if (dw > 0.0) {
      let keep = mix(${Sr.shade[0].toFixed(2)}, ${Sr.shade[1].toFixed(2)}, 1.0 - smoothstep(0.2, 0.6, s.y));
      // The orthophoto already includes overhead shade. At grazing views
      // restore contact with the visible stems, using the resident crown
      // grid and fade of the individual trees. No new texture reads.
      let underTrees = cmS * smoothstep(0.08, 0.55, fshare) * (1.0 - airW);
      let liveShade = mix(keep, max(keep, 0.57), underTrees);
      floorSh = mix(floorSh, 1.0 - liveShade * (1.0 - floorSh), dw);
      skyK = mix(skyK, skyAO, dw * (1.0 - 0.46 * underTrees));
    }
    // A stand filters skylight as well as direct sunlight. The crown
    // map already resolves the near field. Use its coarse cover only
    // where individual shadows fade out. Leave bare granite and snow
    // open, and ease out before the far canopy replaces the ground.
    let needles = (1.0 - cmS) * canopyIn(p.xz) * cgS.x * (1.0 - snow)
      * (1.0 - smoothstep(520.0, 1850.0, dist)) * smoothstep(0.0, 0.26, s.y);
    skyK *= 1.0 - 0.36 * needles;
    floorSh *= 1.0 - 0.22 * needles;
    // a draped face turned from the sun takes back only the share of the slope's shading that the build took out (DRAPE_RELIGHT)
    // The Tea House footing blocks ambient light even beyond the near shadow cascade.
    let baseDelta = abs(p.xz - vec2f(2.,0.));
    let baseD = max(baseDelta.x,baseDelta.y);
    if (baseD < 5.) {
      let openSky = smoothstep(2.45,4.7,baseD+.24*vnoise(p.xz*2.3));
      skyK *= .45+.55*openSky;
      floorSh *= .26+.74*openSky;
    }
    let nlD = mix(nl2, max(nl2, s.y * pow(nl2 / max(s.y, 1e-3), ${wr.slope.toFixed(2)})), dw);
    let bounce = groundReturn(leeFill(s.y, shadow));
    let E = sunAt(h, s) * nlD * shadow * floorSh + (landSky(n, LAND_SKY.x, LAND_SKY.z) + bounce * 0.5) * skyK + nightLand() * (0.5 + 0.5 * n.y);
    // v1's ground specular, its sun lobe under the cover's masking (sky.js coverMask: no hairline glints on ridgelets near edge-on)
    let Vg = normalize(F.cam.xyz - p);
    col = A * (1.0 + 0.18 * m.n.w) * E / PI + landSpec(n, Vg, s, sunAt(h, s) * nl2 * shadow * floorSh * coverMask(dot(n, Vg), nl2), ${b.rough.toFixed(2)}) * shoreSpecK;
    // T3: the far forest's canopy (render/canopy.js: every tree the cards draw, splatted into a grid) takes
    // the ground the cards leave as they thin (1 − coverNear: the cards' own curve, so the forest's cover holds through the
    // hand-off): the needles' colour on the canopy's own normal (the ground's slope plus the crowns' surface: the sun rakes
    // the clumps), the trees' far tint (sky.js depthTintTree, as the cards'), the air on top. Past the grid (the rules'
    // region, 5–6 km out) a blanket from the cover's forest share; none on the painted snow
    if (TU.canopy2.y > 0.5) {
      let fN = select(0.0, forestNear(dist, airW) * cardsHere, TU.forest.w > 0.5);
      // looked down on from the air (8° to 25° under the eye), the cards show the crowns' sides, never their tops: the near ground
      // under the crowns takes the canopy too, at the crowns' own cover from above (no slant), so a stand seen from a wing is its
      // crowns, not a floor between dots. It fades in as the grid's 8 m texel shrinks under a few pixels (nearer, its soft squares
      // read as a camouflage); from a boat the eye is level with or under the ground it sees and nothing changes
      // Seen from above in the air (airW: airAt, by the view's angle) the canopy surface is the forest under the cards too: they sit in
      // it, and past them it is the forest alone
      // air mode: from a wing the stand with no photo over it (past the drape, or before its tiles land) is a calm tone: the terrain's
      // own slope under the sun, the forest's dark olive on it, varied at a stand's scale only (its 230 m tone, the stands' own);
      // nothing at a crown's scale is drawn at any height (airK: the terms below that are a crown's or a clump's, off)
      let airK = select(0.0, 1.0, (TU.cmap2.x > 0.5 || airW > 0.0) && TU.cmap3.w > 0.5);
      let above = max(smoothstep(0.14, 0.42, (F.cam.y - p.y) / max(dist, 1.0)) * smoothstep(2.0, 5.0, fp), airW) * fN;
      // The final canopy weight includes (1 - dw). A fully opaque
      // aerial tile makes the entire distant-stand evaluation redundant.
      if (dw < 1.0 && (fN < 0.999 || above > 0.001)) {
        let cg = cgS; let inG = canopyIn(p.xz);
        // the cover seen from here: a slant view shows the crowns' sides, so a far slope reads denser than from above
        let sinA = max(abs(dot(normalize(F.cam.xyz - p), normalize(m.n.xyz))), 0.05);
        let slant = min(${H.look.view.k.toFixed(3)} * (1.0 + ${H.look.view.side.toFixed(3)} * sqrt(max(1.0 - sinA * sinA, 0.0)) / sinA), ${H.look.view.max.toFixed(3)});
        let nG = normalize(m.n.xyz); let steepG = length(nG.xz) / max(nG.y, 0.05);
        let rockG = 1.0 - canopyRock(p.xz, steepG);
        // (the start's outcrops: the far canopy over them keeps a share of the stand they cut, OUTCROP_FAR_KEEP: a stand thins
        // into an outcrop through scattered trees; cut whole, they read from a wing as pale patches with hard edges, a camouflage like old
        // snow on the far slopes)
        let gKeep = mix(${yr.near.toFixed(2)}, ${yr.far.toFixed(2)}, smoothstep(${yr.a.toFixed(1)}, ${yr.b.toFixed(1)}, dist));
        let fC = ${s?`mix(fshare, fPreG, gKeep * (1.0 - fN))`:`fshare`};
        var cov = 1.0 - pow(max(1.0 - mix(fC * ${H.fallback} * rockG, cg.x, inG), 1e-4), slant);   // (past the grid: the scatter's granite breaks, forest/variety.js)
        // the ski areas' stand fades in by its tone weight on the cover itself, not on the share (a slant view saturates the cover
        // from a modest share, so a share blend would leave the box's dark shape at any weight)
        if (skiF.y > 0.0 && skiF.y < 0.999) {
          let c0 = 1.0 - pow(max(1.0 - mix(fBase * fCut * ${H.fallback} * rockG, cg.x, inG), 1e-4), slant);
          let c1 = 1.0 - pow(max(1.0 - mix(fBoost * fCut * ${H.fallback} * rockG, cg.x, inG), 1e-4), slant);
          cov = mix(c0, c1, skiF.y);
        }
        // the ski areas' stand past the grid: a closed fir and pine canopy, broken as a real one is: crowns (9 m), clumps (38 m)
        // and stands with glades (150 m), each faded to its mean once the pixel's footprint nears its size (no shimmer as the
        // view turns); thinner on steep faces and the ridges, closed and darker in the gullies, open over the ridges' granite
        let skiS = ${a.length?`max(skiF.y * (1.0 - inG), 0.8 * stW)`:`skiF.y * (1.0 - inG)`};   // (a start's own stand breaks the grid's canopy too: crowns, clumps, glades)
        var skiCov = 1.0; var skiTone = 1.0;
        if (skiS > 0.0) {
          let aC = (1.0 - smoothstep(${R.fade.crown[0].toFixed(1)}, ${R.fade.crown[1].toFixed(1)}, fp)) * (1.0 - airK);
          let aM = 1.0 - smoothstep(${R.fade.clump[0].toFixed(1)}, ${R.fade.clump[1].toFixed(1)}, fp);
          let aL = 1.0 - smoothstep(${R.fade.stand[0].toFixed(1)}, ${R.fade.stand[1].toFixed(1)}, fp);
          // crowns: dark discs on the lighter gaps between them (a sharpened noise), clumps and glades: soft
          var nC = 0.0; if (aC > 0.0) { nC = (smoothstep(0.25, 0.75, vnoise(p.xz / 8.0)) - 0.5) * aC; }
          var nM = 0.0; if (aM > 0.0) { nM = (smoothstep(0.15, 0.85, vnoise(p.xz / 30.0 + vec2f(5.3, 1.9))) - 0.5) * aM; }
          let nL = (vnoise(p.xz / 130.0 + vec2f(2.1, 7.7)) - 0.5) * aL;
          let cav = m.n.w;
          let dens = ${R.clump.base.toFixed(2)} + ${R.clump.crown.toFixed(2)} * nC + ${R.clump.clump.toFixed(2)} * nM + ${R.clump.stand.toFixed(2)} * nL
            - ${R.clump.gully.toFixed(2)} * cav - ${R.clump.steep.toFixed(2)} * smoothstep(0.5, 1.1, steepG);
          skiCov = mix(1.0, saturate(dens) * (1.0 - skiRock), skiS);
          // the crowns' shade (a crown darker than the gap beside it), the gullies' (a gully's stand in its own shade, a ridge's
          // crowns lit)
          skiTone = (1.0 - 0.5 * nC - 0.3 * nM) * (1.0 + 0.2 * clamp(cav, -1.0, 1.0));
        }
        let covTop = mix(fshare * ${H.fallback} * rockG, cg.x, inG);
        var wc = (cov * (1.0 - fN)${s?` * mix(gCut, 1.0, gKeep)`:``} + covTop * above${s?` * gCut`:``}) * skiCov * (1.0 - snow) * (1.0 - twPaved) * (1.0 - dw);   // (gCut, the same share kept far; none on a town's streets, lots and roofs: the crowns stand off them)
        if (wc > 0.002) {
          let n0 = normalize(m.n.xyz);
          let gG = -n0.xz / max(n0.y, 0.05);   // the ground's slope (east, south; m / m)
          let cgK = inG * (1.0 - airK);   // (the canopy grid's own slopes: its 8 m clumps)
          let nc = normalize(vec3f(-(gG.x + cg.z * cgK), 1.0, -(gG.y + cg.w * cgK)));
          let top = mix(${H.fallbackTop.toFixed(1)}, cg.y, inG);
          // the crowns' grain while a pixel is under a texel or two (clumps at 14 m and 45 m; gone past it: no shimmer), the
          // stand's tone over 230 m, the gaps between crowns in their shade (thin cover darker)
          let gw = (1.0 - smoothstep(6.0, 20.0, fp)) * (1.0 - airK);
          var grain = 0.0; if (gw > 0.0) { grain = (vnoise(p.xz / 14.0) - 0.5) * 0.5 + (vnoise(p.xz / 45.0 + vec2f(7.1, 3.3)) - 0.5) * 0.4; }
          var Ac = ${Z(H.look.albedo)} * (0.82 + 0.36 * vnoise(p.xz / 230.0)) * (1.0 + grain * gw) * mix(mix(0.7, 1.0, sqrt(saturate(cg.x * 3.0))), 1.0, airK);
          Ac = mix(Ac, Ac * vec3f(0.86, 0.96, 1.12), smoothstep(14.0, 32.0, top) * (1.0 - step(0.5, TU.cmap2.x)));   // tall stands (the firs) a bluer green (never from the air: the crowns there are olive, as the cards')
          Ac *= standTone(p.xz);   // the stand's own tone, the cards' (forest/variety.js): mixed stands read as patches${s?.crownVar>0?`
          Ac *= crownPatch(p.xz);   // a start's own stands of light and dark, of fir and pine (the cards' crownK)`:``}
          // the ski areas' stand: a closed canopy, darker than the open blanket, in its crowns' and gullies' shade (above)
          if (skiS > 0.0) { Ac *= mix(1.0, ${R.tone.toFixed(2)} * skiTone, skiS); }
          // air mode: under the cards (from high up) the surface is the stand's lower crowns in their shade, a dark plain bed (the
          // cards are the crowns there), and the floor where the stand is open
          if (airK > 0.5) {
            let bedK = fN * airW;
            // (the stand's cover straight down: the crowns' own share from above, the same from any view)
            let covDown = 1.0 - pow(max(1.0 - covTop, 1e-4), ${H.look.view.k.toFixed(3)});
            let sparse = 1.0 - smoothstep(${K.sparse[0].toFixed(2)}, ${K.sparse[1].toFixed(2)}, covDown);
            Ac *= mix(1.0, ${K.bed.toFixed(2)}, bedK);
            wc *= 1.0 - max(sparse, ${K.bedFloor.toFixed(2)}) * bedK;   // (and some of the cards' duff between, as in a closed stand's gaps)
            // from high up the canopy's own value near the eye, not a far slope's (the air's haze lifts that one: none of it past gainAt
            // m), and its olive, the cards' (none past oliveAt m: the far hills keep their look)
            let gainK = airW * (1.0 - smoothstep(${K.gainAt[0].toFixed(1)}, ${K.gainAt[1].toFixed(1)}, dist));
            Ac *= mix(1.0, ${K.gain.toFixed(2)} * (1.0 + ${K.lowSun.toFixed(2)} * (1.0 - smoothstep(0.1, 0.35, s.y))), gainK);
            Ac *= mix(vec3f(1.0), ${Z(K.olive)}, airW * (1.0 - smoothstep(${K.oliveAt[0].toFixed(1)}, ${K.oliveAt[1].toFixed(1)}, dist)));
          }
          let sC = sunAt(h, s) * saturate((dot(nc, s) + ${H.look.wrap.toFixed(3)}) / ${(1+H.look.wrap).toFixed(2)}) * shadow * ${H.look.sunK.toFixed(3)};${s?`
          // a start's own ground: looking toward the sun the eye sees the crowns' shaded sides, not their lit tops (the far canopy is a
          // surface lit as one; the cards' trees are dark against a low sun), so the sun's share falls as the view turns to it
          let sC2 = sC * (1.0 - 0.7 * smoothstep(-0.1, 0.8, dot(normalize(p - F.cam.xyz), s)));`:``}   // (the ground's own shadow read: a face turned from the sun keeps the sky only)
          let Ec = ${s?`sC2`:`sC`} + bounce * 0.65 + landSky(nc, LAND_SKY.y, LAND_SKY.z) * ${H.look.skyK.toFixed(3)} + (nightLand() + farTreeNight(p)) * (0.37 + 0.18 * nc.y);
          col = mix(col, depthTintTree(Ac * Ec * mix(1.0, ${o.treeNight.toFixed(2)}, clamp(F.night.x, 0.0, 1.0)) / PI, p), wc);   // feat/v2-night-clouds: the far canopy as the crowns (NIGHT.treeNight)
        }
      }
    }
    // Cascade and Fallen Leaf are level patches in the elevation survey, above Tahoe's
    // wave mesh. Sample a soft sky reflection instead of relighting the aerial tile seams.
    let levelDelta = alpineWaterDelta(p.xz,h);
    if (levelDelta < .48 && snow < 0.5) {
      let mask = (1.0-smoothstep(.14,.48,levelDelta)) * smoothstep(.981,.999,m.n.y);
      let q = p.xz+vec2f(1.8,-.62)*F.cam.w;
      let ripple = (vnoise(q*vec2f(.073,.32))-.5)*(1.0-smoothstep(1.,6.,fp));
      let streak = vnoise(q*vec2f(.009,.038))-.5;
      let gust = vnoise(q*.006)-.5;
      let viewDir = normalize(F.cam.xyz-p);
      let waveNormal = normalize(vec3f(.041*streak+.04*ripple,1.,.014*gust+.062*ripple));
      let reflected = reflect(-viewDir,waveNormal);
      let sk = landSky(vec3f(0.,1.,0.),LAND_SKY.x,LAND_SKY.z)/PI;
      let key = stormKeyOver(cloudAt(reflected),reflected);
      // Compress the reflected cloud contrast over wind-roughened water.
      let skyBase = sk * vec3f(.72,.91,1.2);
      let surface = mix(skyBase,skyBase*key.a+key.rgb,.22);
      let fresnel = .052+.32*pow(1.-clamp(dot(waveNormal,viewDir),0.,1.),4.0);
      let light = sunAt(h,s) * cloudLandLight(p,s);
      let deep = vec3f(.009,.039,.069) * (sk + light * max(s.y,0.) / PI);
      let shine = pow(max(0.,dot(reflected,s)),440.) * (.085+.15*ripple);
      col = mix(col,(deep+surface*fresnel+shine*light) * (1.+.22*ripple+.14*streak+.1*gust), mask);
    }
  }
  var out = select(aerialLand(col, v.pos.xy, p), aerial(col, v.pos.xy, p), h < 0.0);   // fix(v2) mountains: the land's air as v1's (the bed under the water keeps the full air)
  out *= mix(vec3f(1.0), ${Z(b.farRock.tint)}, farRock * smoothstep(${Math.sin(b.farRock.dayDeg[0]*Math.PI/180).toFixed(4)}, ${Math.sin(b.farRock.dayDeg[1]*Math.PI/180).toFixed(4)}, s.y));   // the far crest's rock filter
  // M5a: a cloud nearer than this ground along the view ray lies over it (the key's mean distance; one fetch each)
  let toP = p - F.cam.xyz;
  if (dist * 0.001 > cloudDistKm(toP / max(dist, 1e-3))) { let k = stormKeyOver(cloudAt(toP / max(dist, 1e-3)), toP / max(dist, 1e-3)); out = out * k.a + k.rgb; }   // under a storm the deck's grey (sky.js stormKeyOver)
  return vec4f(out, 1.0);
}`,Gr=()=>`
${ve}
fn bedUnder(p: vec3f, A0: vec3f, nBed: vec3f, s: vec3f, fp: f32) -> vec3f {
  let dep = max(-p.y, 0.05);
  let pd = p.xz;
  let sunU = umSunU(); let sunDownY = umSunDY();
  let blur = fp;
  let grad = -nBed.xz / max(nBed.y, 0.2);
  let rocky = max(mix(BG_FLATS, 1.0, smoothstep(BG_ROCKY0, BG_ROCKY1, length(grad))), bedMoraine(pd) * ${.75.toFixed(2)});
  let aMean = bedMeanAlbedo(dep, rocky);
  let shade = clamp(A0 / mix(${Z([.46,.43,.36])}, ${Z([.2,.19,.16])}, smoothstep(4.0, 25.0, dep)), vec3f(0.7), vec3f(1.3));
  let wNear = (1.0 - smoothstep(NEAR_BLUR * 0.3, NEAR_BLUR, blur)) * M.bed.w;
  var wDet = wNear;
  if (BED_BIG && M.bed.x > 0.5) { wDet = max(wNear, (1.0 - smoothstep(BG_BLUR * 0.35, BG_BLUR, blur)) * (1.0 - smoothstep(BG_D1 - 1.0, BG_D1 + 2.0, dep)) * M.bed.w); }
  var albedo = aMean * shade; var dirF = max(dot(nBed, sunU), 0.0) / sunDownY; var amb = 1.0;
  if (wDet > 0.0) {
    let patchy = smoothstep(0.25, 0.75, (sin(pd.x * 0.021 + 1.3) * sin(pd.y * 0.017 - 0.4) + sin((pd.x + pd.y) * 0.013 + 2.1)) * 0.25 + 0.5);
    var bo: BL;
    if (BED_BIG && M.bed.x > 0.5) {
      let dk = rocky * (patchy * BG_PATCHY + 1.0 - BG_PATCHY) * bigDepthK(dep);
      let b1 = bigLayer(pd, BG_CELL1, BG_R01, BG_R11, BG_FLAT1, BG_SALT1, BG_DENS1 * dk, sunU, blur, dep);
      var b2 = BL(0.0, 0.0, vec3f(0.0, 1.0, 0.0), 0.0, 0.0, 0.0, 1.0);
      if (blur < BG_BLUR2) { b2 = bigLayer(pd, BG_CELL2, BG_R02, BG_R12, BG_FLAT2, BG_SALT2, BG_DENS2 * dk * (1.0 - smoothstep(BG_BLUR2 * 0.6, BG_BLUR2, blur)), sunU, blur, dep); }
      var b3 = BL(0.0, 0.0, vec3f(0.0, 1.0, 0.0), 0.0, 0.0, 0.0, 1.0);
      if (blur < BG_BLUR3) {
        let f3 = BG_DENS3 * dk * (1.0 - smoothstep(BG_BLUR3 * 0.6, BG_BLUR3, blur));
        b3 = bigLayer(pd, BG_CELL3, BG_R03, BG_R13, BG_FLAT3, BG_SALT3, f3, sunU, blur, dep);
        let b4 = bigLayer(pd, BG_CELL4, BG_R04, BG_R14, BG_FLAT4, BG_SALT4, f3 * BG_DENS4, sunU, blur, dep);
        let m3 = max(b3.m, b4.m); let s3 = max(b3.shadeC * (1.0 - b4.m), b4.shadeC * (1.0 - b3.m)); let c3 = max(b3.contact * (1.0 - b4.m), b4.contact * (1.0 - b3.m));
        if (b4.h > b3.h) { b3 = b4; }
        b3.m = m3; b3.shadeC = s3; b3.contact = c3;
      }
      if (b1.h >= b2.h) { bo = b1; } else { bo = b2; }
      let m12 = max(b1.m, b2.m);
      let sh12 = max(b1.shadeC * (1.0 - b2.m), b2.shadeC * (1.0 - b1.m)); let ct12 = max(b1.contact * (1.0 - b2.m), b2.contact * (1.0 - b1.m));
      if (b3.h > bo.h) { bo = b3; }
      bo.m = max(m12, b3.m);
      bo.shadeC = max(sh12 * (1.0 - b3.m), b3.shadeC * (1.0 - m12));
      bo.contact = max(ct12 * (1.0 - b3.m), b3.contact * (1.0 - m12));
    } else {
      let dB = BO_DENS * (patchy * 0.5 + 0.5) * (1.0 - smoothstep(BO_D0, BO_D1, dep));
      bo = bedLayer(pd, BO_CELL, BO_R0, BO_R1, BO_FLAT, true, 3.7, dB, sunU, 0.0, 1.0);
    }
    var sandA = BSAND; var nSand = nBed;
    var co = BL(0.0, 0.0, vec3f(0.0, 1.0, 0.0), 0.0, 0.0, 0.0, 1.0);
    if (wNear > 0.0) {
      let dC = 0.5 * (patchy * 0.6 + 0.4) * (1.0 - smoothstep(CO_D0, CO_D1, dep)) * (1.0 - bo.m) * (1.0 - smoothstep(0.04, 0.12, blur));
      if (blur < 0.12 && M.bed2.x > 0.5) { co = bedLayer(pd, CO_CELL, CO_R0, CO_R1, CO_FLAT, false, 11.9, dC, sunU, 0.0, 1.0); }
      let dn = vnoise(pd * 0.3 + vec2f(7.7, 3.1)) * 2.0 - 1.0;
      let drift = dn * 0.12 + 1.0;
      let wq = pd * RP_WS;
      let warp = vec2f(vnoise(wq + vec2f(1.7, 9.2)), vnoise(wq + vec2f(5.3, 2.8))) * 2.0 - 1.0;
      let lead = smoothstep(-0.25, 0.25, vnoise(wq * 0.5 + vec2f(3.3, 7.1)) * 2.0 - 1.0);
      let pw = pd + warp * RP_WARP;
      let d1 = vec2f(0.8, 0.6); let d2 = vec2f(0.8 * cos(RP_TURN) - 0.6 * sin(RP_TURN), 0.8 * sin(RP_TURN) + 0.6 * cos(RP_TURN));
      let ph1 = dot(pw, d1) * (2.0 * PI / RP_L0); let ph2 = dot(pw, d2) * (2.0 * PI / RP_L1) + warp.y * 2.5;
      let aa1 = 1.0 - smoothstep(0.2 * RP_L0, 0.45 * RP_L0, blur); let aa2 = 1.0 - smoothstep(0.2 * RP_L1, 0.45 * RP_L1, blur);
      let ampR = smoothstep(-0.05, 0.3, dn) * (1.0 - smoothstep(RP_D0, RP_D1, dep));
      let hR = mix(sin(ph1) * aa1, sin(ph2) * aa2, lead) * ampR;
      let gR = mix(d1 * (cos(ph1) * aa1), d2 * (cos(ph2) * aa2), lead) * (ampR * RP_TILT);
      nSand = normalize(nBed + vec3f(gR.x * wNear, 0.0, gR.y * wNear));
      sandA = BSAND * mix(1.0, drift * (hR * RP_ALB + 1.0), wNear);
    }
    var a = sandA; if (bo.m > 0.0) { a = mix(sandA, rockAlbedo(pd, bo, blur, dep), bo.m); }
    var nB = mix(nSand, bo.n, bo.m);
    var shadeC = bo.shadeC; var contact = bo.contact; var rm = bo.m;
    if (co.m > 0.0) { a = mix(a, rockAlbedo(pd, co, blur, dep), co.m); } nB = mix(nB, co.n, co.m);
    shadeC = max(shadeC, co.shadeC); contact = max(contact, co.contact); rm = max(rm, co.m);
    albedo = mix(aMean * shade, a * shade, wDet);
    let nn = normalize(nB);
    dirF = mix(dirF, max(dot(nn, sunU), 0.0) / sunDownY * (1.0 - shadeC * 0.85), wDet);
    amb = mix(1.0, (1.0 - contact * 0.45) * mix(1.0, nn.y * 0.65 + 0.35, rm), wDet);
  }
  // the caustics (render/caustics.js: the waves' own focus), at the point's depth
  var caust = 1.0;
  let ck = causticStrength(dep, s.y) * M.bed2.w;
  let entry = solarEntry(pd, dep, sunU);
  if (ck > 0.0) { caust = mix(1.0, waveCaustic(entry, dep, blur), ck); }
  // Coarse drift deposits, scattered dark grit and quartz. Filter out crystals smaller than a pixel.
  let nearBed = 1.0 - smoothstep(0.019, 0.058, fp);
  if (nearBed > 0.0) {
    let q = pd + vec2f(0.28, -0.31) * p.y;
    let drift = vnoise(q * 1.7) * 0.6 + vnoise(q * 5.2) * 0.4;
    let chips = vnoise(q * 19.0 + vec2f(5.3, 0.3));
    let grit = vnoise(q * 78.0);
    let fines = 1.0 - smoothstep(0.004, 0.018, fp);
    let gravel = mix(0.35, 1.0, smoothstep(0.27, 0.73, drift));
    let flecks = (grit - 0.5) * 0.75 * fines - smoothstep(0.57, 0.82, chips) * 0.54;
    albedo *= 1.0 + nearBed * ((drift - 0.5) * 0.48 + gravel * flecks);
    // Dark gravel and organic fines collect in pockets on the Fannette shelf.
    if (abs(p.x-58.0)<7.0 && abs(p.z)<17.0) {
      let shelfUV = p.xz + (drift-.5)*.63;
      let toe = min(distance(shelfUV,vec2f(56.88,-2.88)),distance(shelfUV,vec2f(59.42,-2.42)));
      let bed = min(distance(shelfUV,vec2f(58.,1.8)),distance(shelfUV,vec2f(58.7,5.1)));
      let shade = 1.-smoothstep(.38,1.82,min(toe,bed));
      albedo *= 1.0 - nearBed * (shade*.56 + smoothstep(.53,.79,chips)*.19*shade);
    }
  }
  let eSun = 0.98 * LIGHT.sun.rgb * shadowAt1(mix(p, entry, wDet)) * exp(-WK * dep / sunDownY);
  let eSky = 0.98 * umSkyE() * exp(-WK * dep * 1.2);
  return albedo / PI * (eSky * amb + eSun * dirF * caust) * umKeep();
}
@fragment fn fsUnder(v: TV) -> @location(0) vec4f {
  let p = v.world;
  if (p.y >= 0.0) { return vec4f(umBack(normalize(p - F.cam.xyz)), 1.0); }   // over the water: behind the surface (its window shows what is there); 2c: the water's own light, never a black seam on the horizon (no discard: the early depth test kept)
  let dist = distance(p, F.cam.xyz);
  let Vf = (F.cam.xyz - p) / max(dist, 1e-3);
  let px = dpdx(p); let py = dpdy(p);
  let fpIso = max(length(px - Vf * dot(px, Vf)), length(py - Vf * dot(py, Vf)));
  let m = terrainMaterial(p.x, p.z, fpIso / 3.0);
  let n = normalize(m.n.xyz);
  var A = m.a.rgb * m.a.rgb;
  // Soft contact of the partly silted-in barge with the sloping lake floor.
  let rel = p.xz - vec2f(859.4,86.6);
  if (dot(rel,rel)<380.) {
    let along = dot(rel,vec2f(.56,-.82849));
    let across = dot(rel,vec2f(.82849,.56));
    let edge = max(abs(along)-15.8,abs(across+.45)-4.45);
    A *= mix(.21,1.,smoothstep(-.45,.67,edge));
  }
  let fp = fpIso / max(abs(dot(n, Vf)), 0.3);
  return vec4f(umFog(bedUnder(p, A, n, normalize(F.sun.xyz), fp), p), 1.0);
}`,Kr=`${Dr(0)}
${Nr}
@group(1) @binding(0) var<storage, read> pts: array<vec2f>;
@group(1) @binding(1) var<storage, read_write> outH: array<f32>;
@compute @workgroup_size(64) fn main(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= arrayLength(&pts)) { return; }
  outH[g.x] = terrainHeight(pts[g.x].x, pts[g.x].y);
}`,qr=`${Dr(0)}
${Nr}
@group(1) @binding(0) var<storage, read> pts: array<vec2f>;
@group(1) @binding(1) var<storage, read_write> outC: array<atomic<u32>, 4>;   // texels differing, texels read, heights differing, heights read
@group(1) @binding(2) var<storage, read> bedH: array<u32>;
${zr}
@compute @workgroup_size(64) fn main(@builtin(global_invocation_id) g: vec3u) {
  let L = TU.lv[${ir}u];
  if (L.a.w < 0.5) { return; }
  let w = u32(L.b.x); let h = u32(L.b.y);
  // every texel: invocation g.x reads rows g.x, g.x + n, … (each row whole)
  let n = 64u * 64u;
  if (g.x < n) {
    var bad = 0u; var seen = 0u;
    for (var j = g.x; j < h; j += n) { for (var i = 0u; i < w; i++) {
      let a = textureLoad(tH${ir}, vec2i(i32(i), i32(j)), 0).r; let b = bedCode(i, j, w);
      seen++; if (a != b) { bad++; }
    } }
    atomicAdd(&outC[0], bad); atomicAdd(&outC[1], seen);
  }
  if (g.x < arrayLength(&pts)) {
    let p = pts[g.x];
    let fx = (p.x - L.a.x) * L.a.z; let fz = (p.y - L.a.y) * L.a.z;
    if (min(min(fx, fz), min(L.b.x - 1.0 - fx, L.b.y - 1.0 - fz)) > 1.0) {
      let a = TU.hs.x + TU.hs.y * hBil${ir}(fx, fz, L.b.x, L.b.y);
      let b = bedHeightAt(p, -999.0);
      atomicAdd(&outC[3], 1u); if (bitcast<u32>(a) != bitcast<u32>(b)) { atomicAdd(&outC[2], 1u); }
    }
  }
}`,Jr=`${Er}
@group(1) @binding(0) var<uniform> TU: TerrainU;
${Mr(1)}
${Ir}
struct NP { step: f32, hstep: f32, w: f32, h: f32, x0: f32, z0: f32, hoff: f32, pad: f32 }
@group(0) @binding(0) var<uniform> P: NP;
@group(0) @binding(1) var src: texture_2d<u32>;
@group(0) @binding(2) var dstM: texture_storage_2d<rgba8unorm, write>;   // M5c: [2w × h]: the normal + cavity left, the albedo right
fn at(i: i32, j: i32) -> f32 { return f32(textureLoad(src, vec2i(clamp(i, 0, i32(P.w) - 1), clamp(j, 0, i32(P.h) - 1)), 0).r) * P.hstep; }
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) g: vec3u) {
  if (f32(g.x) >= P.w || f32(g.y) >= P.h) { return; }
  let i = i32(g.x); let j = i32(g.y);
  let l = at(i - 1, j); let r = at(i + 1, j); let u = at(i, j - 1); let d = at(i, j + 1); let c = at(i, j);
  let n = normalize(vec3f(-(r - l) / (2.0 * P.step), 1.0, -(d - u) / (2.0 * P.step)));
  let cav = clamp(((l + r + u + d) * 0.25 - c) / max(P.step, 1.0) * 1.5, -1.0, 1.0);
  let A = groundAlbedo(vec2f(P.x0 + f32(i) * P.step, P.z0 + f32(j) * P.step), c + P.hoff, n, P.step);
  textureStore(dstM, vec2i(i, j), vec4f(n.x * 0.5 + 0.5, clamp(gMeadow, 0.0, 1.0), n.z * 0.5 + 0.5, -cav * 0.5 + 0.5));   // (the normal's y: the meadow's share)
  textureStore(dstM, vec2i(i + i32(P.w), j), vec4f(sqrt(clamp(A.rgb, vec3f(0.0), vec3f(1.0))), clamp(A.a, 0.0, 1.0)));
}`,$=Object.freeze({az:256,bins:16,maxDeg:35,steps:192,t0:12,grow:1.047,crown:4,lowDeg:Object.freeze([6,22])}),Yr=`
fn reflectedLand(R: vec3f) -> vec4f {
  let e = asin(clamp(R.y, 0.0, 1.0));
  let b = sqrt(e / ${($.maxDeg*Math.PI/180).toFixed(6)}) * ${$.bins-1}.0;
  let v = clamp((b + 0.5) / ${$.bins}.0, ${(.5/$.bins).toFixed(6)}, ${(1-.5/$.bins).toFixed(6)});
  return textureSampleLevel(tRefl, sRep, vec2f(atan2(R.z, R.x) / (2.0 * PI) + 0.5, v), 0.0);
}`,Xr=e=>`diagnostic(off, derivative_uniformity);
${e}
@group(0) @binding(0) var<uniform> F: Frame;
${v}
${Dr(1)}
${Nr}
@group(2) @binding(0) var tT: texture_2d<f32>;
@group(2) @binding(1) var tV: texture_2d<f32>;
@group(2) @binding(2) var sLin: sampler;
@group(2) @binding(3) var sView: sampler;
@group(2) @binding(4) var outR: texture_storage_2d<rgba16float, write>;
${C}
${m}
${h}
${Pr}
${xn}
// the mirrored land takes the world's night sky light, which is the sky as drawn (nightSkyShown, fix/snowline: one source
// for the sky draw and every ambient), and fades into it
fn skyRadiance(d: vec3f) -> vec3f {
  let eh = horizonElev(Rg + F.sky.z);
  return twilightSky(d, textureSampleLevel(tV, sView, skyViewUV(d, eh), 0.0).rgb * F.sky.x) + nightSkyShown(d);
}
fn skyRadianceShown(d: vec3f) -> vec3f {
  let eh = horizonElev(Rg + F.sky.z);
  return twilightSky(d, textureSampleLevel(tV, sView, skyViewUV(d, eh), 0.0).rgb * F.sky.x) + nightSkyShown(d);
}
const NB = ${$.bins}u; const EMAX = ${($.maxDeg*Math.PI/180).toFixed(6)}; const NS = ${$.steps}u;
var<workgroup> first: array<atomic<u32>, ${$.bins}>;
// one workgroup an azimuth, one thread a step out (latency, not arithmetic, bounds a serial march: 0.5 ms → 0.03 ms).
// A ray at elevation e from the mirror point runs under the water until it crosses the surface at t = eye / tan e; the
// first step past that whose ground stands above the ray is its hit (an atomicMin per bin)
@compute @workgroup_size(${$.steps}) fn main(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_index) i: u32) {
  if (i < NB) { atomicStore(&first[i], 0xffffu); }
  workgroupBarrier();
  let az = (f32(wg.x) + 0.5) / ${$.az}.0 * 2.0 * PI - PI;
  let dir = vec2f(cos(az), sin(az));
  let eye = max(F.cam.y, 0.5);   // the mirror point stands eye metres under the surface
  let t = ${$.t0.toFixed(1)} * pow(${$.grow}, f32(i));
  let xz = F.cam.xz + dir * t;
  let h = terrainHeight(xz.x, xz.y);
  let a = atan2(h + eye, t);
  for (var b = 1u; b < NB; b++) {
    let eb = EMAX * pow(f32(b) / f32(NB - 1u), 2.0);
    if (a >= eb && t * tan(eb) >= eye) { atomicMin(&first[b], i); }
  }
  workgroupBarrier();
  let s = normalize(F.sun.xyz);
  for (var b = 0u; b < NB; b++) {
    let f = atomicLoad(&first[b]);
    if (f == 0xffffu && i == 0u) { textureStore(outR, vec2i(i32(wg.x), i32(b)), vec4f(0.0)); }
    if (f != i) { continue; }
    // the ground here: its slope at a spacing that grows with the distance, its albedo by elevation and slope
    let rS = Rg + F.sky.z - F.cam.y * 0.001;
    let sunE = F.sky.x * transAt(rS, s.y) * step(0.0, raySphere(vec3f(0.0, rS, 0.0), s, Rg) * -1.0);
    let eSky = PI * 0.25 * (skyRadiance(vec3f(0.7071, 0.7071, 0.0)) + skyRadiance(vec3f(-0.7071, 0.7071, 0.0)) + skyRadiance(vec3f(0.0, 0.7071, 0.7071)) + skyRadiance(vec3f(0.0, 0.7071, -0.7071)));
    let haze = skyRadianceShown(normalize(vec3f(dir.x, 0.02, dir.y)));
    let e = max(t * 0.01, 8.0);
    let dx = (terrainHeight(xz.x + e, xz.y) - terrainHeight(xz.x - e, xz.y)) / (2.0 * e);
    let dz = (terrainHeight(xz.x, xz.y + e) - terrainHeight(xz.x, xz.y - e)) / (2.0 * e);
    let n = normalize(vec3f(-dx, 1.0, -dz));
    let steep = length(n.xz) / max(n.y, 1e-4);
    let elev = h + TU.season2.w;
    let rockW = max(smoothstep(TU.season2.z - 250.0, TU.season2.z, elev), smoothstep(0.85, 1.2, steep));
    let snow = snowCover(elev, n, 0.0, xz, TU.season.x, e);   // the summer snow (v2/terrain/snow.js), as the land's, at the sample's spacing
    var A = mix(${Z(X.forest)} * 1.3, ${Z(X.rock)}, rockW);
    A = mix(A, ${Z(X.snow)}, snow);
    // the forest's crowns stand upright: at a low sun behind the eye they catch it face-on whatever the slope under them, and the
    // drawn crowns (render/forest.js: the needles' wrapped sun, their sunlit side lifted) read several times the canopy's flat
    // albedo then. The slope's cosine alone left a sunlit ridge black in the water at golden hour (the drawn ridge gold above
    // it). The lit share of a crown seen from the mirror point is (1 + cos phase) / 2, × REFLECT.crown by the low sun
    // (lowDeg); never below the slope's own term, so a high sun and a backlit ridge mirror as before
    let lowS = 1.0 - smoothstep(${Math.sin($.lowDeg[0]*Math.PI/180).toFixed(5)}, ${Math.sin($.lowDeg[1]*Math.PI/180).toFixed(5)}, s.y);
    let sH = normalize(vec2f(s.x, s.z) + vec2f(1e-5, 0.0));
    let crown = sqrt(max(1.0 - s.y * s.y, 0.0)) * (0.5 - 0.5 * dot(dir, sH)) * ${$.crown.toFixed(2)} * lowS * step(0.0, s.y);
    let sunK = mix(max(dot(n, s), 0.0), max(max(dot(n, s), 0.0), crown), (1.0 - rockW) * (1.0 - snow));
    var col = A * (sunE * sunK + eSky * (0.5 + 0.5 * n.y)) / PI;
    // the air over the mirrored path: the same medium as the terrain's aerial perspective (v2's extinction at the
    // lake's altitude, the horizon sky in that azimuth as the in-scattered light), then v1's mirror haze (src/water-
    // reflect.js hazeM 9 km): the reflected land fades toward the sky it stands under, so a far shore mirrors soft and
    // pale and the ridge line in the water is never darker than the land above it reads
    let Tair = exp(-medium(rS).ext * t * 0.001);
    col = mix(col * Tair + haze * (1.0 - Tair), haze, 1.0 - exp(-t / ${S.toFixed(1)}));
    // fix(v2) frame look: the storm's mist on the mirrored land as on the land itself (the hit seen from the camera: sky.js
    // stormFog). Without it the fogged-out far ridges stood in the water as a black band across the bay's mouth
    col = mix(col, stormFogColour(), stormFog(vec3f(xz.x, h, xz.y)));
    textureStore(outR, vec2i(i32(wg.x), i32(b)), vec4f(col, 1.0));
  }
}`;function Zr(e=256){let t=new Float32Array(e*2),n=[[0,0],[-100,40],[800,-560],[1050,-820],[-600,250],[1690,-1270],[-1800,-900],[2500,4200],[4200,-5200],[6e3,-3e4],[-3e4,5e3],[4e4,-4e4],[-190,0],[-2290,0],[3300,0],[0,1780],[-10220,0],[10200,0]],r=0;for(let[e,i]of n)t[r++]=e,t[r++]=i;let i=2654435769,a=()=>(i^=i<<13,i>>>=0,i^=i>>>17,i^=i<<5,i>>>=0,i/4294967296);for(;r<e*2;){let e=40*Math.exp(a()*Math.log(1125)),n=a()*2*Math.PI;t[r++]=Math.round(e*Math.cos(n)*8)/8,t[r++]=Math.round(e*Math.sin(n)*8)/8}return t}function Qr({device:e,reg:t,frameBGL:n,frameBG:r,U:i,frameStruct:o=f(),sky:l,hdrTarget:u,msaa:m=1,depthFormat:h=`depth32float`,H:g,season:v,treeline:y,surfaceY0:b,errors:x=[],granite:S=`full`,bedBoulders:C=`full`,rock:ee=`off`,meadow:T=`off`,under:E=!1,stand:D=[],ground:O=null}){let te=GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,ne=te|GPUShaderStage.COMPUTE,k=s.length,re=c.length,A=GPUShaderStage.FRAGMENT,ie=GPUShaderStage.VERTEX,ae=[{binding:0,visibility:ne,buffer:{type:`uniform`}}];for(let e=0;e<k;e++)ae.push({binding:1+e,visibility:ne,texture:{sampleType:`uint`}});let oe=e.createBindGroupLayout({label:`terrain-heights`,entries:ae}),se=e.createBindGroupLayout({label:`water-terrain`,entries:[...ae,{binding:Or,visibility:ie,texture:{sampleType:`depth`}},{binding:Or+1,visibility:ie,sampler:{type:`comparison`}},{binding:Or+2,visibility:ie,buffer:{type:`uniform`}}]}),j=[{binding:0,visibility:te,buffer:{type:`uniform`}}];for(let e=0;e<k;e++)j.push({binding:1+e,visibility:ie,texture:{sampleType:`uint`}});for(let e=0;e<k;e++)j.push({binding:Q.maps+e,visibility:A,texture:{sampleType:`float`}});j.push({binding:Q.sampler,visibility:A,sampler:{}}),j.push({binding:Q.inst,visibility:ie,buffer:{type:`read-only-storage`}}),j.push({binding:Q.photo,visibility:A,texture:{sampleType:`float`,viewDimension:`2d-array`}}),j.push({binding:Q.detail,visibility:A,texture:{sampleType:`float`,viewDimension:`2d-array`}}),j.push({binding:Q.slope,visibility:A,texture:{sampleType:`float`,viewDimension:`2d-array`}}),j.push({binding:Q.shadow,visibility:A,texture:{sampleType:`depth`}}),j.push({binding:Q.sPhoto,visibility:A,sampler:{}}),j.push({binding:Q.sDetail,visibility:A,sampler:{}}),j.push({binding:Q.sSlope,visibility:A,sampler:{}}),j.push({binding:Q.sShadow,visibility:A,sampler:{type:`comparison`}}),j.push({binding:Q.m5c,visibility:A,buffer:{type:`uniform`}}),j.push({binding:Q.shadowU,visibility:A,buffer:{type:`uniform`}}),j.push({binding:Q.towns,visibility:A,buffer:{type:`read-only-storage`}}),j.push({binding:Q.bedH,visibility:A,buffer:{type:`read-only-storage`}}),j.push({binding:Q.caustic,visibility:A,texture:{sampleType:`float`,viewDimension:`2d-array`}}),j.push({binding:Q.gust,visibility:te,buffer:{type:`uniform`}}),j.push({binding:Q.canopy,visibility:te,buffer:{type:`read-only-storage`}}),j.push({binding:Q.cmap,visibility:A,buffer:{type:`read-only-storage`}});let ue=e.createBindGroupLayout({label:`terrain`,entries:j}),de=e.createSampler({label:`terrain-maps`,magFilter:`linear`,minFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}),me=e.createSampler({label:`terrain-photo`,magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`,maxAnisotropy:16}),_e=e.createSampler({label:`terrain-detail`,magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`,addressModeU:`repeat`,addressModeV:`repeat`,maxAnisotropy:4}),M=e.createSampler({label:`terrain-slope`,magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`,addressModeU:`repeat`,addressModeV:`repeat`}),ve=e.createSampler({label:`terrain-shadow-none`,compare:`less`}),ye=t=>e.createTexture({label:t,size:[1,1,2],format:`rgba8unorm`,usage:GPUTextureUsage.TEXTURE_BINDING}).createView({dimension:`2d-array`}),be=e.createTexture({label:`terrain-shadow-none`,size:[1,1],format:`depth32float`,usage:GPUTextureUsage.TEXTURE_BINDING}).createView(),xe=e.createTexture({label:`terrain-slope-none`,size:[1,1,4],format:`rgba16float`,usage:GPUTextureUsage.TEXTURE_BINDING}).createView({dimension:`2d-array`}),Se=e.createBuffer({label:`terrain-towns-none`,size:16,usage:GPUBufferUsage.STORAGE}),Ce=e.createBuffer({label:`terrain-bed-heights-none`,size:16,usage:GPUBufferUsage.STORAGE}),we=null,Te=e.createTexture({label:`terrain-caustic-none`,size:[1,1,2],format:`rgba16float`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});e.queue.writeTexture({texture:Te},new Uint16Array(8).fill(15360),{bytesPerRow:8,rowsPerImage:1},[1,1,2]);let Ee=Ln(e),De=Ee.buffer,Oe=e.createBuffer({label:`terrain-canopy-none`,size:16,usage:GPUBufferUsage.STORAGE}),N={canopy:null,photo:ye(`terrain-photo-none`),detail:ye(`terrain-detail-none`),slope:xe,shadow:be,sShadow:ve,shadowU:null,towns:null,caustic:Te.createView({dimension:`2d-array`})},P=new Float32Array(32+8*Y.tiers),ke=e.createBuffer({label:`terrain-m5c`,size:P.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),Ae=e.createBuffer({label:`terrain-shadow-none-u`,size:80,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),je={bed:1,caustics:1,detail:0,photo:0,fine:1,big:1,drape:0};function Me(){P[16]=je.big,P[19]=je.bed,P[23]=je.caustics,P[20]=je.fine,P[24]=je.detail,P[25]=je.photo,P[29]=je.drape,e.queue.writeBuffer(ke,0,P)}let Ne=GPUShaderStage.COMPUTE,Pe=e.createBindGroupLayout({label:`terrain-bake`,entries:[{binding:0,visibility:Ne,buffer:{type:`uniform`}},{binding:1,visibility:Ne,texture:{sampleType:`uint`}},{binding:2,visibility:Ne,storageTexture:{access:`write-only`,format:`rgba8unorm`}}]}),Fe=e.createBindGroupLayout({label:`terrain-bake-cover`,entries:[{binding:0,visibility:Ne,buffer:{type:`uniform`}},...c.map((e,t)=>({binding:1+t,visibility:Ne,texture:{sampleType:`uint`}}))]}),Ie=(k+re)*8+36,Le=[2500,6e3,8e3,0],Re=[0,0,1,1,1,0,2,1],ze=[0,0,1,1,0,0,0,0,0,0,1,1],F=new Float32Array(Ie),Be=e.createBuffer({label:`terrain-levels`,size:Ie*4,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),Ve=e.createBuffer({label:`terrain-instances`,size:ce.maxInstances*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),He=t=>e.createTexture({label:`terrain-empty-${t}`,size:[1,1],format:t,usage:GPUTextureUsage.TEXTURE_BINDING}),Ue=He(`r16uint`),We=He(`r8uint`),Ge=He(`rgba8unorm`),Ke=Array(k).fill(null),qe=Array(re).fill(null),Je=Array(k).fill(null),I=Array(k).fill(null),Ye=Array(re).fill(null),Xe=ge(g),L=Array(k).fill(null),Ze=[],Qe=fe(),$e=0,et=he(Qe),tt=new Float64Array(20);function nt(){F.fill(0);let t=(e,t)=>{t&&(F[e]=t.x0,F[e+1]=t.z0,F[e+2]=1/t.step,F[e+3]=1,F[e+4]=t.w,F[e+5]=t.h,F[e+6]=t.step)};for(let e=0;e<k;e++)t(e*8,I[e]);for(let e=0;e<re;e++)t((k+e)*8,Ye[e]);let n=0;for(let e=0;e<k;e++)I[e]&&(n=e);let r=(k+re)*8;F[r]=g.offset,F[r+1]=g.step,F[r+2]=n,F[r+4]=v.snowLine,F[r+5]=v.fullM,F[r+6]=v.aspectM,F[r+7]=v.maxSlope,F[r+8]=v.grassDry,F[r+9]=v.bloom,F[r+10]=y,F[r+11]=b;for(let e=0;e<4;e++)F[r+12+e]=Le[e];for(let e=0;e<8;e++)F[r+16+e]=Re[e];for(let e=0;e<12;e++)F[r+24+e]=ze[e];e.queue.writeBuffer(Be,0,F)}let rt=null,it=null,at=null,ot=null;function st(){let t=[{binding:0,resource:{buffer:Be}}];for(let e=0;e<k;e++)t.push({binding:1+e,resource:(Ke[e]??Ue).createView()});it=e.createBindGroup({label:`terrain-heights`,layout:oe,entries:t}),at=e.createBindGroup({label:`water-terrain`,layout:se,entries:[...t,{binding:Or,resource:N.shadow},{binding:Or+1,resource:N.sShadow},{binding:Or+2,resource:{buffer:N.shadowU??Ae}}]});let n=t.slice();for(let e=0;e<k;e++)n.push({binding:Q.maps+e,resource:(Je[e]??Ge).createView()});n.push({binding:Q.sampler,resource:de}),n.push({binding:Q.inst,resource:{buffer:Ve}}),n.push({binding:Q.photo,resource:N.photo}),n.push({binding:Q.detail,resource:N.detail}),n.push({binding:Q.slope,resource:N.slope}),n.push({binding:Q.shadow,resource:N.shadow}),n.push({binding:Q.sPhoto,resource:me}),n.push({binding:Q.sDetail,resource:_e}),n.push({binding:Q.sSlope,resource:M}),n.push({binding:Q.sShadow,resource:N.sShadow}),n.push({binding:Q.m5c,resource:{buffer:ke}}),n.push({binding:Q.shadowU,resource:{buffer:N.shadowU??Ae}}),n.push({binding:Q.towns,resource:{buffer:N.towns??Se}}),n.push({binding:Q.bedH,resource:{buffer:we??Ce}}),n.push({binding:Q.caustic,resource:N.caustic}),n.push({binding:Q.canopy,resource:{buffer:N.canopy?.buffer??Oe}}),n.push({binding:Q.gust,resource:{buffer:De}}),n.push({binding:Q.cmap,resource:{buffer:N.canopyMap?.buffer??Oe}}),rt=e.createBindGroup({label:`terrain`,layout:ue,entries:n});let r=[{binding:0,resource:{buffer:Be}}];for(let e=0;e<re;e++)r.push({binding:1+e,resource:(qe[e]??We).createView()});ot=e.createBindGroup({label:`terrain-bake-cover`,layout:Fe,entries:r})}let ct=e.createBuffer({label:`terrain-bake-params`,size:256*k,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),lt=0;function ut(n,r,i){let a=e.createTexture({label:`terrain-maps-${r.slot}-${r.variant}`,size:[2*r.w,r.h],format:`rgba8unorm`,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING});e.queue.writeBuffer(ct,256*n,new Float32Array([r.step,g.step,r.w,r.h,r.x0,r.z0,g.offset,0]));let o=e.createBindGroup({layout:Pe,entries:[{binding:0,resource:{buffer:ct,offset:256*n,size:32}},{binding:1,resource:i.createView()},{binding:2,resource:a.createView()}]}),s=e.createCommandEncoder({label:`terrain-bake`}),c=s.beginComputePass({label:`terrain-bake`});return c.setPipeline(t.get(`terrain-bake`)),c.setBindGroup(0,o),c.setBindGroup(1,ot),c.dispatchWorkgroups(Math.ceil(r.w/8),Math.ceil(r.h/8)),c.end(),e.queue.submit([s.finish()]),lt++,a}function dt(t){let n=Br(t.w,t.h),r=e.createBuffer({label:`terrain-bed-heights-${t.variant}`,size:n.bytes,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),i=e.createCommandEncoder({label:`terrain-bed-heights`});i.copyTextureToBuffer({texture:Ke[ir]},{buffer:r,bytesPerRow:n.bytesPerRow,rowsPerImage:t.h},[t.w,t.h,1]),e.queue.submit([i.finish()]),we?.destroy(),we=r}function ft(e){let t=ut(e,I[e],Ke[e]);Je[e]?.destroy(),Je[e]=t}let pt=Wr(o,{granite:S,bedBoulders:C,rock:ee,meadow:T,stand:D,ground:O}),mt=t.shader(`terrain`,pt),ht={layout:e.createPipelineLayout({bindGroupLayouts:[n,l.skyBGL,ue]}),vertex:{module:mt,entryPoint:`vs`},fragment:{module:mt,entryPoint:`fs`,targets:[u]},primitive:{topology:`triangle-list`,cullMode:`back`,frontFace:`ccw`},depthStencil:{format:h,depthWriteEnabled:!0,depthCompare:`greater`},multisample:{count:m}};if(t.add(`terrain`,ht),d(t,`terrain-day`,ht,pt),E){let r=t.group?.(`under`),i=t.shader(`terrain-under`,Wr(o,{granite:S,bedBoulders:C,rock:ee,meadow:T,stand:D,ground:O})+Gr());t.add(`terrain-under`,{layout:e.createPipelineLayout({bindGroupLayouts:[n,l.skyBGL,ue]}),vertex:{module:i,entryPoint:`vs`},fragment:{module:i,entryPoint:`fsUnder`,targets:[u]},primitive:{topology:`triangle-list`,cullMode:`back`,frontFace:`ccw`},depthStencil:{format:h,depthWriteEnabled:!0,depthCompare:`greater`},multisample:{count:m}}),r!=null&&t.group(r)}let gt=Zr(),_t=e.createBindGroupLayout({label:`terrain-probe`,entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:`read-only-storage`}},{binding:1,visibility:GPUShaderStage.COMPUTE,buffer:{type:`storage`}}]}),R=e.createBindGroupLayout({label:`terrain-bed-probe`,entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:`read-only-storage`}},{binding:1,visibility:GPUShaderStage.COMPUTE,buffer:{type:`storage`}},{binding:2,visibility:GPUShaderStage.COMPUTE,buffer:{type:`read-only-storage`}}]}),vt=t.group?.(`probes`),yt=t.shader(`terrain-bed-probe`,qr);t.add(`terrain-bed-probe`,{layout:e.createPipelineLayout({bindGroupLayouts:[oe,R]}),compute:{module:yt,entryPoint:`main`}});let bt=t.shader(`terrain-probe`,Kr);t.add(`terrain-probe`,{layout:e.createPipelineLayout({bindGroupLayouts:[oe,_t]}),compute:{module:bt,entryPoint:`main`}}),vt!=null&&t.group(vt);let xt=()=>t.whenReady?.(`probes`),St=e.createTexture({label:`terrain-reflect`,size:[$.az,$.bins],format:`rgba16float`,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),Ct=e.createBindGroupLayout({label:`terrain-reflect`,entries:[{binding:0,visibility:Ne,texture:{}},{binding:1,visibility:Ne,texture:{}},{binding:2,visibility:Ne,sampler:{}},{binding:3,visibility:Ne,sampler:{}},{binding:4,visibility:Ne,storageTexture:{access:`write-only`,format:`rgba16float`}}]}),wt=e.createSampler({magFilter:`linear`,minFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}),Tt=e.createSampler({magFilter:`linear`,minFilter:`linear`,addressModeU:`repeat`,addressModeV:`clamp-to-edge`}),Et=e.createBindGroup({layout:Ct,entries:[{binding:0,resource:l.textures.tT.createView()},{binding:1,resource:l.textures.tV.createView()},{binding:2,resource:wt},{binding:3,resource:Tt},{binding:4,resource:St.createView()}]}),Dt=t.shader(`terrain-reflect`,Xr(o));t.add(`terrain-reflect`,{layout:e.createPipelineLayout({bindGroupLayouts:[n,oe,Ct]}),compute:{module:Dt,entryPoint:`main`}});let Ot=t.shader(`terrain-bake`,Jr);t.add(`terrain-bake`,{layout:e.createPipelineLayout({bindGroupLayouts:[Pe,Fe]}),compute:{module:Ot,entryPoint:`main`}});let kt=le*le,z=new Uint16Array(kt*6),B=le+1;for(let e=0,t=0;e<le;e++)for(let n=0;n<le;n++){let r=e*B+n,i=r+1,a=r+B,o=a+1;n+e&1?(z[t++]=r,z[t++]=a,z[t++]=i,z[t++]=i,z[t++]=a,z[t++]=o):(z[t++]=r,z[t++]=a,z[t++]=o,z[t++]=r,z[t++]=o,z[t++]=i)}let At=e.createBuffer({label:`terrain-patch`,size:z.byteLength,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST});e.queue.writeBuffer(At,0,z);let V={bytes:0,firstBytes:0,files:0,swaps:0,uploads:0,uploadBytes:0,decodeMs:0,landMsMax:0,swapMsMax:0,stage:-1,done:!1,log:[]},jt=[],Mt=null,Nt=1,H=new Map;function Pt(){return Mt||(a(`worker.terrain`),Mt=new Worker(new URL(new URL(`worker-CmxgUjR9.js`,import.meta.url).href,``+import.meta.url),{type:`module`,name:`velia-terrain`}),Mt.onmessage=e=>{a(`worker.terrain.reply`);let t=H.get(e.data.id);t&&(H.delete(e.data.id),e.data.error?t.reject(Error(e.data.error)):t.resolve(e.data))},Mt.onerror=e=>{x.push(`terrain worker: ${e.message}`)},Mt)}let Ft=new Map,It=async(e,t)=>{let n=Ft.get(t);Ft.delete(t);let r=n?await n:null;return new Promise((n,i)=>{let a=Nt++;H.set(a,{resolve:n,reject:i}),Pt().postMessage({id:a,url:t,buf:r,grid:{kind:e.kind,w:e.w,h:e.h,x0:e.x0,z0:e.z0,step:e.step},H:g,cells:{ox:ce.origin,oz:ce.origin,cell:ce.cell}},r?[r]:[])})};function Lt(t,n,r){let i=performance.now();V.bytes+=n.bytes,V.files++,V.decodeMs+=n.ms,r&&(V.firstBytes+=n.bytes),n.bounds&&(Qe.merge(n.bounds),$e++);let a=t.kind===`h`,o=a?2:1,s=e.createTexture({label:`terrain-${t.slot}-${t.variant}`,size:[t.w,t.h],format:a?`r16uint`:`r8uint`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|(a?GPUTextureUsage.COPY_SRC:0)});jt.push({grid:t,codes:n.codes,target:s,row:0,bpt:o});let c=performance.now()-i;V.landMsMax=Math.max(V.landMsMax,c),V.log.push(`${t.file} ${(n.bytes/1024).toFixed(0)} KB ${n.ms.toFixed(0)} ms`)}function Rt(e){let t=performance.now();U(e),V.swapMsMax=Math.max(V.swapMsMax,performance.now()-t)}function U(e){let t=e.grid;if(t.kind===`h`){let n=s.indexOf(t.slot);if(I[n]&&I[n].step<t.step){e.target.destroy();return}Ke[n]?.destroy(),Ke[n]=e.target,I[n]=t,Xe.setSlot(n,t,e.codes),n===ir&&dt(t),L[n]={k:n,grid:t,codes:e.codes};for(let e of Ze)e(L[n]);nt(),st(),Vt?ft(n):(Je[n]?.destroy(),Je[n]=null)}else{let n=c.indexOf(t.slot);if(qe[n]?.destroy(),qe[n]=e.target,Ye[n]=t,nt(),st(),Vt)for(let e=0;e<k;e++)Ke[e]&&ft(e)}V.swaps++,st()}function zt(t=hr){let n=0;for(;jt.length&&n<t;){let r=jt[0],i=r.grid,a=i.w*r.bpt,o=Math.max(1,Math.min(i.h-r.row,Math.floor((t-n)/a)));e.queue.writeTexture({texture:r.target,origin:[0,r.row,0]},r.codes,{offset:r.row*a,bytesPerRow:a,rowsPerImage:o},[i.w,o,1]),r.row+=o,n+=o*a,V.uploads++,V.uploadBytes+=o*a,r.row>=i.h&&(jt.shift(),Rt(r))}return n}async function Bt(e,t,n=!1){await Promise.all(e.map(async e=>Lt(e,await It(e,new URL(e.src??e.file,t).href),n)))}let Vt=!1;nt(),Me(),st();let Ht=null,Ut=null,Wt=null,Gt=null;return{bgl:ue,hbgl:oe,waterBGL:se,field:Xe,bounds:Qe,selector:et,stats:V,triangles:0,look:je,get boundsVersion(){return $e},gust:Ee,heightScale:g,onSlot(e){Ze.push(e);for(let t of L)t&&e(t)},patch:{index:At,count:z.length},coverBGL:Fe,get coverBindGroup(){return ot},attach({photo:e,detail:t,slope:n,shadow:r,sShadow:i,shadowU:a,towns:o,caustic:s,canopy:c,canopyMap:l}={}){if(l&&(N.canopyMap=l),c){N.canopy=c;let e=c.G;Re.splice(0,8,e.x0,e.z0,1/e.texel,e.nx,e.nz,1,Re[6],e.texel),nt()}e&&(N.photo=e),t&&(N.detail=t),n&&(N.slope=n),s&&(N.caustic=s),o&&(N.towns=o),r&&(N.shadow=r),i&&(N.sShadow=i),a&&(N.shadowU=a),st()},setPhotoLevel(e,{x0:t,z0:n,texel:r,w:i,h:a,tile:o,layer:s,on:c=1}){let l=e*8;P[l]=t,P[l+1]=n,P[l+2]=1/r,P[l+3]=c,P[l+4]=i,P[l+5]=a,P[l+6]=o,P[l+7]=s,Me()},setDrapeTier(e,t){P.set(t,32+e*8),Me()},setLook(e){Object.assign(je,e),Me()},setViewingWell(e=0,t=0,n=0,r=0,i=0){(r||P[30])&&(P[17]=e,P[18]=t,P[21]=Math.sin(n),P[22]=-Math.cos(n),P[30]=r,P[31]=i,Me())},setForest(e,t){Le[0]=e.thin,Le[1]=e.fade,Le[2]=e.far,Le[3]=t?e.flying?2:1:0,Re[6]=e.wmax??2,nt()},setCanopyMap(e){for(let t=0;t<11;t++)ze[t]=e[t];nt()},setAirFloor(e){ze[11]=+!!e,nt()},setCanopyOn(e){N.canopy&&(Re[5]=+!!e,nt())},get bindGroup(){return rt},get bakes(){return lt},get waterBindGroup(){return at},get heightsBindGroup(){return it},ready(){Vt=!0;for(let e=0;e<k;e++)Ke[e]&&ft(e);st()},get queued(){return jt.length},get grids(){return I.map(e=>e?`${e.slot}:${e.step}`:null)},prefetch(e,t){for(let n of e){let e=new URL(n.src??n.file,t).href;Ft.has(e)||Ft.set(e,fetch(e).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null))}Pt()},async start(e,t){for(V.stage=0,await Bt(e[0],t,!0);jt.length;)zt(1/0);return V},async stream(e,t,{budget:n=hr,onStage:r}={}){for(let n=1;n<e.length;n++)V.stage=n,await Bt(e[n],t),r?.(n);if(n===1/0)for(;jt.length;)zt(1/0);V.streamed=!0},pump:zt,select(t,n){pe(n,tt);let r=et.select(t,tt);return r&&e.queue.writeBuffer(Ve,0,et.inst.buffer,0,r*16),this.triangles=r*kt*2,r},draw(e,n){let r=et.count;r&&(e.setBindGroup(1,l.skyBG),e.setBindGroup(2,rt),e.setPipeline(t.get(!w.split&&!w.on&&_(i)&&t.has?.(`terrain-day`)?`terrain-day`:p(t,`terrain`))),e.setIndexBuffer(At,`uint16`),e.drawIndexed(z.length,r),n.calls++,n.triangles+=r*kt*2)},async runProbe(){if(await xt(),!Ht){let t=e.createBuffer({label:`terrain-probe-pts`,size:gt.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});e.queue.writeBuffer(t,0,gt),Wt=e.createBuffer({label:`terrain-probe-out`,size:gt.length*2,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),Gt=e.createBuffer({label:`terrain-probe-read`,size:gt.length*2,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),Ut=e.createBindGroup({layout:_t,entries:[{binding:0,resource:{buffer:t}},{binding:1,resource:{buffer:Wt}}]}),Ht=!0}let n=e.createCommandEncoder({label:`terrain-probe`}),r=n.beginComputePass();r.setPipeline(t.get(`terrain-probe`)),r.setBindGroup(0,it),r.setBindGroup(1,Ut),r.dispatchWorkgroups(Math.ceil(gt.length/2/64)),r.end(),n.copyBufferToBuffer(Wt,0,Gt,0,gt.length*2),e.queue.submit([n.finish()]),await Gt.mapAsync(GPUMapMode.READ);let i=new Float32Array(Gt.getMappedRange().slice(0));Gt.unmap();let a=0,o=null;for(let e=0;e<i.length;e++){let t=Xe.height(gt[2*e],gt[2*e+1]),n=Math.abs(t-i[e]);n>a&&(a=n,o=[gt[2*e],gt[2*e+1],+t.toFixed(3),+i[e].toFixed(3)])}return{n:i.length,maxErrM:+a.toFixed(4),worst:o}},async runBedProbe(){let n=I[ir];if(!n||!we)return null;await xt();let r=e.createBuffer({label:`terrain-bed-probe-pts`,size:gt.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});e.queue.writeBuffer(r,0,gt);let i=e.createBuffer({label:`terrain-bed-probe-out`,size:16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),a=e.createBuffer({label:`terrain-bed-probe-read`,size:16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),o=e.createBindGroup({layout:R,entries:[{binding:0,resource:{buffer:r}},{binding:1,resource:{buffer:i}},{binding:2,resource:{buffer:we}}]}),s=e.createCommandEncoder({label:`terrain-bed-probe`}),c=s.beginComputePass();c.setPipeline(t.get(`terrain-bed-probe`)),c.setBindGroup(0,it),c.setBindGroup(1,o),c.dispatchWorkgroups(64),c.end(),s.copyBufferToBuffer(i,0,a,0,16),e.queue.submit([s.finish()]),await a.mapAsync(GPUMapMode.READ);let[l,u,d,f]=new Uint32Array(a.getMappedRange().slice(0));return a.unmap(),r.destroy(),i.destroy(),a.destroy(),{texels:u,texelsDiffer:l,heights:f,heightsDiffer:d,w:n.w,h:n.h,step:n.step}},reflectView:St.createView(),runReflect(e,n){e.setPipeline(t.get(`terrain-reflect`)),e.setBindGroup(0,r,[i.byteOffset]),e.setBindGroup(1,it),e.setBindGroup(2,Et),e.dispatchWorkgroups($.az),n.dispatches++},stop(){Mt?.terminate(),Mt=null}}}export{nt as $,qt as A,V as B,er as C,he as Ct,_n as D,In as E,Zt as F,wt as G,pt as H,on as I,yt as J,Ot as K,en as L,Jt as M,Xt as N,Vt as O,Qt as P,rt as Q,Rt as R,$n as S,me as St,Pn as T,Tt as U,mt as V,Ct as W,$e as X,L as Y,et as Z,Kn as _,be as _t,Dr as a,F as at,rr as b,le as bt,Tr as c,we as ct,Hn as d,Ue as dt,Je as et,Vn as f,Ve as ft,Un as g,M as gt,Yn as h,Ne as ht,Yr as i,Ce as it,Kt as j,Yt as k,Qr as l,P as lt,qn as m,Ke as mt,Ir as n,Ge as nt,Nr as o,je as ot,Xn as p,We as pt,Dt as q,$ as r,Se as rt,kr as s,Oe as st,Mr as t,qe as tt,Y as u,De as ut,Gn as v,ye as vt,Nn as w,pe as wt,tr as x,ce as xt,Jn as y,ve as yt,At as z};