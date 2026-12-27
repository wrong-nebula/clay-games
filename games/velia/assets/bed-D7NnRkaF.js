var e=1.333,t=.75,n={sand:[.62,.58,.49],mean:[.62,.58,.48],granite:[.86,.81,.7],graniteDark:[.5,.47,.42],lichen:[.12,.12,.1],film:[.4,.37,.24],boulders:{cell:6.5,rMin:.9,rMax:2.6,flat:.78,density:.8,even:!0,depthFull:7,depthNone:13},cobbles:{cell:1.7,rMin:.12,rMax:.45,flat:.55,depthFull:1.5,depthNone:6},ripples:{lambda:[.12,.18],turn:.62,warp:.32,warpScale:.9,depthFull:1,depthNone:3,tilt:.04,albedo:.012}},r=.1,i=65536,a=9.81,o=74e-6,s=Math.PI;function c(e,t){return e=Math.imul(e,1664525)+1013904223>>>0,t=Math.imul(t,1664525)+1013904223>>>0,e=e+Math.imul(t,1664525)>>>0,t=t+Math.imul(e,1664525)>>>0,e=(e^e>>>16)>>>0,t=(t^t>>>16)>>>0,e=e+Math.imul(t,1664525)>>>0,t=t+Math.imul(e,1664525)>>>0,e=(e^e>>>16)>>>0,t=(t^t>>>16)>>>0,[e,t]}function l(e,t,n,r){let[i,a]=c(e+n*7919+r>>>0,t+n*104729+r>>>0),o=(i+1)/4294967296,l=a/4294967296,u=Math.sqrt(-2*Math.log(o));return[u*Math.cos(2*s*l),u*Math.sin(2*s*l)]}var u=e=>Math.sqrt(a*e+o*e*e*e);function d(e,t,n){let r=n[1],i=e<=r?.07:.09,o=Math.exp(-((e-r)**2)/(2*i*i*r*r)),s=1/e,c=r*s;return t[0]*n[0]*a*a*s**5*Math.exp(-1.25*c**4)*n[2]**+o}function f(e){let t=e*e,n=t*e,r=n*e;return e<5?-564e-6*r+.00776*n-.044*t+.192*e+.163:-48e-9*r+107e-7*n-953e-6*t+.059*e+.393}function p(e,t,n,r){let i=t/r[1],a=i>1?9.77*i**-2.5:6.97*i**5;a+=16*Math.tanh(Math.min(i,20))*n[3]*n[3];let o=e-n[1],c=f(a)*Math.abs(Math.cos(.5*o))**(2*a),l=2/s*Math.cos(o)*Math.cos(o);return l+(c-l)*n[2]}function m(e,t){let n=t*1e3;return{alpha:.076*(a*n/(e*e))**-.22,peakOmega:22*(e*n/(a*a))**-.33}}var h=Object.freeze([600,85,12,2.1]),g=Object.freeze([2*s/85*6,2*s/12*6,2*s/2.1*6,1e4]),_=Object.freeze({v1:Object.freeze({short:.012,capillary:.015}),m5c:Object.freeze({short:.025,capillary:.05})}),v=_.v1.capillary;function y({lengths:e=h,cuts:t=g,A:n,B:r,seed:c=1337,lastFade:f=v,kMin:m=0,kMax:_=1/0}){let y=e.length,b=new Float32Array(y*i*4),x=(i,h,g)=>{let v=e[g],b=2*s/v,x=(i-128)*b,S=(h-128)*b,C=Math.hypot(x,S),w=g===0?1e-4:t[g-1],T=t[g];if(C<w||C>T||C<m||C>_)return[0,0];let E=u(C),D=(a+3*o*C*C)/(2*E),ee=Math.atan2(S,x),te=0;for(let e=0;e<n.length;e++){if(n[e][0]<=0)continue;let t=g===y-1&&f!=null?f:r[e][3];te+=d(E,n[e],r[e])*p(ee,E,n[e],r[e])*Math.exp(-t*t*C*C)}let O=Math.sqrt(2*te*D/C*b*b),k=l(i,h,g,c);return[k[0]*O,k[1]*O]};for(let e=0;e<y;e++)for(let t=0;t<256;t++)for(let n=0;n<256;n++){let r=x(n,t,e),i=x((256-n)%256,(256-t)%256,e),a=((e*256+t)*256+n)*4;b[a]=r[0],b[a+1]=r[1],b[a+2]=i[0],b[a+3]=-i[1]}return b}var b=Object.freeze({fetchKm:20,spreadBlend:.85,windSwell:.25,gamma:3.3,shortWavesFade:_.v1.short,choppiness:.85,foamRecovery:.7});function x({speedMs:e=6,travelRad:t=0,fetchKm:n=b.fetchKm,shortFade:r=b.shortWavesFade}={}){let i=Math.max(1,e),a=Math.min(200,Math.max(1,n)),o=m(i,a);return{A:[[1,t+Math.PI,b.spreadBlend,b.windSwell]],B:[[o.alpha,o.peakOmega,b.gamma,r]],key:`${i.toFixed(2)}|${t.toFixed(3)}|${a.toFixed(1)}`}}function S(e,t=h,n=t.length){let r=0;for(let t=0;t<n;t++)for(let n=0;n<i;n++){let a=(t*i+n)*4;r+=e[a]*e[a]+e[a+1]*e[a+1]+e[a+2]*e[a+2]+e[a+3]*e[a+3]}return 4*Math.sqrt(r)}function C(e,t){let n=0;for(let r=0;r<3;r++)n=w(e,r*i*4,(r+1)*i*4,n,t,r);return 4*Math.sqrt(n)}function w(e,t,n,r,i,a){let o=0;for(let i=t;i<n;i+=4){let t=e[i],n=e[i+1],a=e[i+2],s=e[i+3];r+=t*t+n*n+a*a+s*s,o+=t*t,o+=n*n,o+=a*a,o+=s*s}return i[a]=o,r}var T=Object.freeze({lakeFetchKm:25,bayFetchKm:6,hsGain:1.3,feelLake:1.3,feelBay:2.5,bayGain:.9,baySeed:11,mouth:Object.freeze({bx:409,bz:-1839,ax:.643,az:-.766,swell:.7,decayM:450}),fetchMaxM:2e4}),E=Object.freeze([T.feelLake,T.feelBay]),D=(e,t)=>{let n=Math.max(e,.1);return Math.min(Math.sqrt(Math.max(t,1)/a)*n*.0016,n*n*.21/a)},ee=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function te({U:e,fetchM:t,x:n=0,z:r=0,st:i=O.v1}){let a=T,o=a.mouth,s=i.feel??E,c=D(e,a.lakeFetchKm*1e3),l=D(e,a.bayFetchKm*1e3),u=D(e,t),d=c*o.swell*Math.min(1,Math.max(0,(Math.max(e,.1)-9)/6))*((n-o.bx)*o.ax+(r-o.bz)*o.az<0?Math.exp(-Math.hypot(n-o.bx,r-o.bz)/o.decayM):1),f=Math.min(1.5,Math.sqrt(u*u+d*d)/Math.max(c,.001)),p=1-ee(.35,.8,f),m=s[0]+(s[1]-s[0])*p,h=Math.min(1.4,u/Math.max(l,.001))*a.bayGain,g=i.hsGain??a.hsGain;if(i.law){let e=Math.sqrt(1-p)*f/g,t=Math.sqrt(p)*f*Math.max(c,.001)/Math.max(l,.001)/g;return{m:f,beta:p,feel:m,sB:h,lake:[e*m,e*m,e*m,1],bay:t*m,hsLake:c*g,hsBay:l*g}}return{m:f,beta:p,feel:m,sB:h,lake:[f*f*f*m,f**1.6*(1-p)*m,(1+.7*(1-Math.min(f,1)))*(1-p)*m,1],bay:p*h*m,hsLake:c*g,hsBay:l*g}}var O=Object.freeze({real:Object.freeze({id:`real`,lakeShapeKm:25,bayShapeKm:6,lakeHs:1,bayHs:1,hsGain:1,feel:Object.freeze([1,1]),law:!0,swell:null,baySwell:null}),v1:Object.freeze({id:`v1`,lakeShapeKm:25,bayShapeKm:6,lakeHs:1,bayHs:1,hsGain:T.hsGain,feel:E,swell:null,baySwell:null}),big:Object.freeze({id:`big`,lakeShapeKm:60,bayShapeKm:20,lakeHs:1.4,bayHs:1.6,hsGain:T.hsGain,feel:E,swell:Object.freeze({a:.18,b:.055,lo:.25,hi:.9,peakM:40,gamma:3.3,long:1}),baySwell:Object.freeze({a:.1,b:.03,lo:.15,hi:.45,peakM:30,gamma:3.3,long:1})})}),k=`real`,ne=e=>O[e]??O.real,re=(e,t)=>t?Math.min(t.hi,Math.max(t.lo,t.a+t.b*Math.max(e,0))):0;function ie(e,t){let n=0,r=.004;for(let i=.1;i<30;i+=r)n+=d(i,e,t)*r;return n}function ae({speedMs:e,travelRad:t=0,shortFade:n=b.shortWavesFade,shapeKm:r,sw:i=null,hsW:o}){let c=x({speedMs:e,travelRad:t,fetchKm:r,shortFade:n}),l=re(e,i);if(!i||l<=0)return{A:c.A,B:c.B,hs:o};let u=[1,Math.sqrt(a*2*s/i.peakM),i.gamma,n],d=[1,t+s,b.spreadBlend,i.long];return d[0]=(l/o)**2*ie(c.A[0],c.B[0])/ie(d,u),{A:[...c.A,d],B:[...c.B,u],hs:Math.hypot(o,l)}}var oe=(e,t,n=`v1`)=>`${e.toFixed(1)}|${t.toFixed(2)}${n===`v1`?``:`|${n}`}`;function se({speedMs:e,travelRad:t=0,seed:n=1337,fades:r=_.v1,sea:i=`v1`}){let a=T,o=Math.max(1,e),c=r.capillary,l=O[i]??O.v1,u=ae({speedMs:o,travelRad:t,shortFade:r.short,shapeKm:l.lakeShapeKm,sw:l.swell,hsW:D(e,a.lakeFetchKm*1e3)*l.hsGain*l.lakeHs}),d=ae({speedMs:o,travelRad:t,shortFade:r.short,shapeKm:l.bayShapeKm,sw:l.baySwell,hsW:D(e,a.bayFetchKm*1e3)*l.hsGain*l.bayHs}),f=y({A:u.A,B:u.B,seed:n,lastFade:c}),p=y({A:d.A,B:d.B,seed:n+a.baySeed,lastFade:c,kMin:2*s/h[1],kMax:g[2]});return{hL:f,hB:p,gL:u.hs/Math.max(S(f,h,3),1e-9),gB:d.hs/Math.max(S(p,h,3),1e-9),sea:l.id,key:oe(o,t,l.id)}}function ce(e,t,n=new Float32Array(e.hL.length)){let r=h.length;for(let a=0;a<r;a++)le(n,e.hL,e.hB,t.lake[a]*e.gL,a<3?t.bay*e.gB:0,a*i*4,(a+1)*i*4);return n}function le(e,t,n,r,i,a,o){for(let s=a;s<o;s++)e[s]=r*t[s]+i*n[s]}var ue=new WeakMap;function de(e){let t=ue.get(e);if(t)return t;let n=e.hL.length/h.length;t={L:[0,0,0],B:[0,0,0]};for(let r=0;r<3;r++){let i=0,a=0;for(let t=r*n,o=t+n;t<o;t++)i+=e.hL[t]*e.hL[t],a+=e.hB[t]*e.hB[t];t.L[r]=i,t.B[r]=a}return ue.set(e,t),t}function fe(e,t,n=[0,0,0]){let r=e.hL.length===h.length*i*4?de(e):null;for(let a=0;a<3;a++){let o=0,s=0;if(r)o=r.L[a],s=r.B[a];else for(let t=a*i*4,n=t+i*4;t<n;t++)o+=e.hL[t]*e.hL[t],s+=e.hB[t]*e.hB[t];let c=o*(t.lake[a]*e.gL)**2,l=s*(t.bay*e.gB)**2;n[a]=c+l>0?l/(c+l):0}return n}function pe(e,t,n,r,{stepM:i=8,maxM:a=T.fetchMaxM}={}){if(e(t,n)>=0)return 0;let[o,s]=r;for(let r=i;r<a;r+=i){if(e(t-o*r,n-s*r)<0)continue;let a=r-i,c=r;for(;c-a>.01;){let r=(a+c)/2;e(t-o*r,n-s*r)>=0?c=r:a=r}return(a+c)/2}return a}var A=Object.freeze({eta:1/1.333,maxRatio:16,res:512,phoneRes:256,layers:Object.freeze([Object.freeze({cascade:2,tile:h[2],slices:Object.freeze([Object.freeze({depth:1.5,cells:128,margin:7}),Object.freeze({depth:4,cells:64,margin:9}),Object.freeze({depth:10,cells:32,margin:10})])}),Object.freeze({cascade:3,tile:h[3],slices:Object.freeze([Object.freeze({depth:.6,cells:128,margin:13}),Object.freeze({depth:1.5,cells:128,margin:30}),Object.freeze({depth:4,cells:32,margin:20})])})])}),j=Object.freeze({gain:1,depthIn:[0,1.5],depthOut:[10,22],fineOut:[4,9],sunIn:[.02,.4],disc:.0068}),M=e=>Number.isInteger(e)?e.toFixed(1):String(e),[me,he]=A.layers,ge=`
const CT_L0 = ${M(me.tile)}; const CT_L1 = ${M(he.tile)};
const CT_A = vec3f(${me.slices.map(e=>M(e.depth)).join(`, `)}); const CT_B = vec3f(${he.slices.map(e=>M(e.depth)).join(`, `)});
const CT_GAIN = ${M(j.gain)}; const CT_DISC = ${j.disc};
const CT_IN0 = ${M(j.depthIn[0])}; const CT_IN1 = ${M(j.depthIn[1])}; const CT_OUT0 = ${M(j.depthOut[0])}; const CT_OUT1 = ${M(j.depthOut[1])};
const CT_FINE0 = ${M(j.fineOut[0])}; const CT_FINE1 = ${M(j.fineOut[1])};
const CT_SUN0 = ${j.sunIn[0]}; const CT_SUN1 = ${j.sunIn[1]};
fn causticStrength(dep: f32, sunY: f32) -> f32 {
  return smoothstep(CT_IN0, CT_IN1, dep) * (1.0 - smoothstep(CT_OUT0, CT_OUT1, dep)) * smoothstep(CT_SUN0, CT_SUN1, sunY) * CT_GAIN;
}
// one layer's light at a depth: its three slices blended (Ultra's waveCaustic mix), past the deepest kept
fn sliceMix(c: vec3f, dep: f32, d: vec3f) -> f32 {
  let a = clamp((dep - d.x) / (d.y - d.x), 0.0, 1.0); let b = clamp((dep - d.y) / (d.z - d.y), 0.0, 1.0);
  return select(mix(c.g, c.b, b), mix(c.r, c.g, a), dep < d.y);
}
// the splatted light (mean 1) where the sun's ray through the flat surface reaches bed point p: the entry point is p moved
// back up the refracted sun, the cascades' warp as the surface reads it (render/water.js); each layer at the pixel's blur
// or the sun disc's at that depth, whichever is wider
fn solarEntry(p: vec2f, dep: f32, sunU: vec3f) -> vec3f {
  let xz = p + sunU.xz / max(sunU.y, 0.1) * dep;
  return vec3f(xz.x, 0.0, xz.y);
}
// All receivers pass linear metres. Only the sampler knows the tile's texel density.
fn causticMip(blurM: f32, res: f32, tileM: f32) -> f32 {
  return log2(max(1.0, blurM * res / tileM));
}
fn waveCaustic(entry: vec3f, dep: f32, footprintM: f32) -> f32 {
  let q = entry.xz + warpOf(entry.x, entry.z);
  let res = f32(textureDimensions(tCaustic).x);
  let blur = max(footprintM, dep * CT_DISC);
  let c0 = textureSampleLevel(tCaustic, sSlope, q / CT_L0, 0, causticMip(blur, res, CT_L0)).rgb;
  var v = sliceMix(c0, dep, CT_A);
  let wf = (1.0 - smoothstep(CT_FINE0, CT_FINE1, dep)) * step(0.5, M.bed2.x);   // the phone path (bed2.x 0: L2, L3) reads layer 0 alone (its ripples' layer is flat)
  if (wf > 0.0) {
    let c1 = textureSampleLevel(tCaustic, sSlope, q / CT_L1, 1, causticMip(blur, res, CT_L1)).rgb;
    v *= mix(1.0, sliceMix(c1, dep, CT_B), wf);
  }
  return v;
}`,_e=A.eta.toFixed(9),ve=`
struct SliceU { sun: vec4f, a: vec4f, mask: vec4f }   // sun: toward the sun (xyz); a: depth / tile, cells, lod, margin (tile units); mask: the channel (xyz), the cascade (w)
@group(0) @binding(0) var tS: texture_2d_array<f32>;
@group(0) @binding(1) var sS: sampler;
@group(0) @binding(2) var<uniform> S: SliceU;
@group(0) @binding(3) var<uniform> R: vec4f;   // the target's texels a side
struct VO { @builtin(position) pos: vec4f, @location(0) old: vec2f }
// a cubic B-spline from 4 bilinear taps (GPU Gems 2 ch. 20): the landed intensity goes with the slope's derivative, which
// bilinear makes piecewise constant (every slope texel would land as its own bead along the lines)
fn slopeBSpline(uv: vec2f, lod: f32, c: i32) -> vec2f {
  let size = vec2f(textureDimensions(tS, i32(lod)));
  let st = uv * size - 0.5; let i = floor(st); let fr = st - i;
  let f2 = fr * fr; let f3 = f2 * fr;
  let w0 = (1.0 - 3.0 * fr + 3.0 * f2 - f3) / 6.0; let w1 = (4.0 - 6.0 * f2 + 3.0 * f3) / 6.0;
  let w2 = (1.0 + 3.0 * fr + 3.0 * f2 - 3.0 * f3) / 6.0; let w3 = f3 / 6.0;
  let g0 = w0 + w1; let g1 = w2 + w3;
  let h0 = (i - 0.5 + w1 / g0) / size; let h1 = (i + 1.5 + w3 / g1) / size;
  return g0.y * (g0.x * textureSampleLevel(tS, sS, h0, c, lod).xy + g1.x * textureSampleLevel(tS, sS, vec2f(h1.x, h0.y), c, lod).xy)
       + g1.y * (g0.x * textureSampleLevel(tS, sS, vec2f(h0.x, h1.y), c, lod).xy + g1.x * textureSampleLevel(tS, sS, h1, c, lod).xy);
}
@vertex fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) row: u32) -> VO {
  // One instance per row of cells. Adjacent cells share the pair of corners at each column.
  let cells = S.a.y; let m = round(S.a.w * cells) + 1.0;
  let g = vec2f(vec2u(vi >> 1u, row + (vi & 1u))) - m;
  let t = (g + 0.5) / cells;                                // tile uv at a texel centre of the slope's mip (outside 0..1 in the margins: the neighbours' light)
  let s = slopeBSpline(t, S.a.z, i32(S.mask.w));
  let sun = normalize(S.sun.xyz);
  let r = refract(-sun, normalize(vec3f(-s.x, 1.0, -s.y)), ${_e});
  let rf = refract(-sun, vec3f(0.0, 1.0, 0.0), ${_e});
  var d = (r.xz / max(-r.y, 0.05) - rf.xz / max(-rf.y, 0.05)) * S.a.x;
  d = clamp(d, vec2f(-S.a.w), vec2f(S.a.w));   // past the margin (steep facets at a low sun): clamped
  let land = t + d;
  var o: VO;
  o.pos = vec4f(land.x * 2.0 - 1.0, 1.0 - land.y * 2.0, 0.0, 1.0);   // texture v runs down (clip y up)
  o.old = t * R.x;
  return o;
}
@fragment fn fs(v: VO) -> @location(0) vec4f {
  // raster space is the landed space at a texel a pixel: the landed area is 1, the ratio the undisturbed area per pixel
  let a = dpdx(v.old); let b = dpdy(v.old);
  return vec4f(S.mask.rgb * min(abs(a.x * b.y - a.y * b.x), ${M(A.maxRatio)}), 0.0);
}`,ye=`
@group(0) @binding(0) var src: texture_2d_array<f32>;
@group(0) @binding(1) var dst: texture_storage_2d_array<rgba16float, write>;
@compute @workgroup_size(8, 8, 1) fn main(@builtin(global_invocation_id) g: vec3u) {
  let sz = textureDimensions(dst); if (g.x >= sz.x || g.y >= sz.y) { return; }
  let p = vec2i(g.xy) * 2; let l = i32(g.z);
  textureStore(dst, vec2i(g.xy), l, (textureLoad(src, p, l, 0) + textureLoad(src, p + vec2i(1, 0), l, 0) + textureLoad(src, p + vec2i(0, 1), l, 0) + textureLoad(src, p + vec2i(1, 1), l, 0)) * 0.25);
}`,be=e=>e.cells+2*e.margin,xe=e=>Math.max(0,Math.log2(256/e.cells));function Se(){let e=Math.max(...A.layers.flatMap(e=>e.slices.map(be))),t=new Uint16Array(e*6);for(let n=0;n<e;n++){let e=n*2;t.set([e,e+2,e+1,e+2,e+3,e+1],n*6)}return t}function Ce({device:e,reg:t,slope:n,onView:r}){let i=`rgba16float`,a=A.layers.length,o=[A.res,A.phoneRes],s=o.map(t=>{let n=Math.log2(t)+1,r=e.createTexture({label:`caustics-msaa-${t}`,size:[t,t],format:i,sampleCount:4,usage:GPUTextureUsage.RENDER_ATTACHMENT}),o=e.createTexture({label:`caustics-${t}`,size:[t,t,a],format:i,mipLevelCount:n,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING}),s=e=>o.createView({dimension:`2d-array`,baseMipLevel:e,mipLevelCount:1}),c=e=>o.createView({dimension:`2d`,baseMipLevel:0,mipLevelCount:1,baseArrayLayer:e,arrayLayerCount:1});return{res:t,levels:n,msaaView:r.createView(),resolves:Array.from({length:a},(e,t)=>c(t)),view:o.createView({dimension:`2d-array`}),lv:s,tex:o}}),c=GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,l=GPUShaderStage.COMPUTE,u=e.createBindGroupLayout({label:`caustics-splat`,entries:[{binding:0,visibility:GPUShaderStage.VERTEX,texture:{sampleType:`float`,viewDimension:`2d-array`}},{binding:1,visibility:GPUShaderStage.VERTEX,sampler:{}},{binding:2,visibility:c,buffer:{type:`uniform`,hasDynamicOffset:!0,minBindingSize:48}},{binding:3,visibility:GPUShaderStage.VERTEX,buffer:{type:`uniform`,hasDynamicOffset:!0,minBindingSize:16}}]}),d=e.createBindGroupLayout({label:`caustics-mip`,entries:[{binding:0,visibility:l,texture:{sampleType:`float`,viewDimension:`2d-array`}},{binding:1,visibility:l,storageTexture:{access:`write-only`,format:i,viewDimension:`2d-array`}}]}),f=A.layers.flatMap((e,t)=>e.slices.map((n,r)=>({...n,layer:t,channel:r,cascade:e.cascade,tile:e.tile}))),p=Se(),m=e.createBuffer({label:`caustics-row`,size:p.byteLength,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST});e.queue.writeBuffer(m,0,p);let h=f.length,g=new Float32Array(64*h),_=e.createBuffer({label:`caustics-slices`,size:256*h,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),v=e.createBuffer({label:`caustics-res`,size:256*o.length,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});{let t=new Float32Array(64*o.length);o.forEach((e,n)=>{t[64*n]=e}),e.queue.writeBuffer(v,0,t)}f.forEach((e,t)=>{let n=64*t;g[n+4]=e.depth/e.tile,g[n+5]=e.cells,g[n+6]=xe(e),g[n+7]=(e.margin-1)/e.cells,g[n+8+e.channel]=1,g[n+11]=e.cascade});let y=e.createSampler({label:`caustics-slope`,addressModeU:`repeat`,addressModeV:`repeat`,magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`}),b=e.createBindGroup({label:`caustics-splat`,layout:u,entries:[{binding:0,resource:n.createView({dimension:`2d-array`})},{binding:1,resource:y},{binding:2,resource:{buffer:_,size:48}},{binding:3,resource:{buffer:v,size:16}}]}),x=s.map(t=>Array.from({length:t.levels-1},(n,r)=>e.createBindGroup({label:`caustics-mip-${t.res}-${r}`,layout:d,entries:[{binding:0,resource:t.lv(r)},{binding:1,resource:t.lv(r+1)}]}))),S=t.shader(`caustics-splat`,ve);t.add(`caustics-splat`,{layout:e.createPipelineLayout({bindGroupLayouts:[u]}),vertex:{module:S,entryPoint:`vs`},fragment:{module:S,entryPoint:`fs`,targets:[{format:i,blend:{color:{operation:`add`,srcFactor:`one`,dstFactor:`one`},alpha:{operation:`add`,srcFactor:`one`,dstFactor:`one`}}}]},primitive:{topology:`triangle-list`,cullMode:`none`},multisample:{count:4},fixedSamples:!0});let C=t.shader(`caustics-mip`,ye);t.add(`caustics-mip`,{layout:e.createPipelineLayout({bindGroupLayouts:[d]}),compute:{module:C,entryPoint:`main`}});let w=0,T=!0,E=1,D=0,ee=0,te=0,O=!0,k={up:!1,valid:[!1,!1],fine:[!1,!1]};r?.(s[w].view);let ne=s.map(e=>e.resolves.map(t=>({label:`caustics`,colorAttachments:[{view:e.msaaView,resolveTarget:t,loadOp:`clear`,storeOp:`discard`,clearValue:{r:0,g:0,b:0,a:0}}]}))),re=s.map(e=>e.resolves.map(t=>({label:`caustics-flat`,colorAttachments:[{view:e.msaaView,resolveTarget:t,loadOp:`clear`,storeOp:`discard`,clearValue:{r:1,g:1,b:1,a:0}}]}))),ie={label:`caustics-mip`};return{sets:s,slices:f,get active(){return w},get drawn(){return te},get view(){return s[w].view},setLook({phone:e,every:t,phase:n,on:i,fine:a}={}){if(i!=null&&(T=!!i),t!=null&&(E=Math.max(1,t|0)),n!=null&&(D=n|0),a!=null&&!!a!==O&&(O=!!a,k.valid=[!1,!1]),e!=null){let t=+!!e;t!==w&&(w=t,k.valid[t]=!1,r?.(s[t].view))}},encode(n,r,i,o=ee){ee++;let c=T&&r[1]>0;if(k.up=c,!c||k.valid[w]&&E>1&&o>=4&&o%E!==D)return!1;for(let e=0;e<h;e++){let t=64*e;g[t]=r[0],g[t+1]=r[1],g[t+2]=r[2]}e.queue.writeBuffer(_,0,g);let l=s[w],u=!0;for(let e=0;e<a;e++){let r=e>0&&!O;if(r&&k.valid[w]&&k.fine[w]===!1)continue;let a=(r?re:ne)[w][e];i&&u?a.timestampWrites={querySet:i.querySet,beginningOfPassWriteIndex:i.beginningOfPassWriteIndex}:delete a.timestampWrites,u=!1;let o=n.beginRenderPass(a);r||(o.setPipeline(t.get(`caustics-splat`)),o.setIndexBuffer(m,`uint16`),f.forEach((t,n)=>{if(t.layer!==e)return;o.setBindGroup(0,b,[256*n,256*w]);let r=be(t);o.drawIndexed(r*6,r)})),o.end()}i?ie.timestampWrites={querySet:i.querySet,...u?{beginningOfPassWriteIndex:i.beginningOfPassWriteIndex}:{},endOfPassWriteIndex:i.endOfPassWriteIndex}:delete ie.timestampWrites;let d=n.beginComputePass(ie);d.setPipeline(t.get(`caustics-mip`));for(let e=0;e<l.levels-1;e++){let t=l.res>>e+1,n=Math.ceil(t/8);d.setBindGroup(0,x[w][e]),d.dispatchWorkgroups(n,n,a)}return d.end(),k.valid[w]=!0,k.fine[w]=O,te++,!0},state:k}}var N=Object.freeze({layers:[{cell:7.5,rMin:2.2,rMax:3,flat:.8,density:1,salt:3.7},{cell:5,rMin:1.3,rMax:2,flat:.8,density:1,salt:23.1},{cell:3.2,rMin:.8,rMax:1.28,flat:.8,density:1,salt:41.3},{cell:4.1,rMin:.95,rMax:1.64,flat:.8,density:1,salt:77.7}],depthPack:4,deepShare:.45,depthFull:9,depthNone:14,moraine:{zones:[[1400,-1300,380]],edge:.35,k:.75},rocky:[.02,.12],flats:.12,lump:.45,blur2:.7,blur3:.45,patchy:.15,blur:1.1,cover:.78,coverLite:.14}),we=Object.freeze({layers:N.layers,depth:[0,N.depthNone],grow:[110,200],minA:.25,flat:.8,sinkSlope:.3,keel:1.6,under:.5,band:[1.2,2.1],breach:[.6,.5],wade:-.4,stack:.5,emerge:Object.freeze({cell:7,rMin:.5,rMax:3.5,salt:61.7,target:-.3,h:[-1,.6],steep:[.12,.35],density:.9,cluster:90,isle:[0,0,170,4],isleFloor:.5,isleH:[-.85,.5],sink:.12,range:1500,lone:.25,slab:.2,moraine:.8}),lod:70}),Te=Object.freeze({mooring:18,anchored:45,start:70}),Ee=Object.freeze([[1200,-1050],[825,-825]]);function De({moorings:e=[],anchored:t=[],birthplaces:n=[],starts:r=Ee,max:i=64}={}){let a=[];for(let t of e)a.push([t.x,t.z,Te.mooring]);for(let e of t)e.at&&a.push([e.at[0],e.at[1],Te.anchored]);for(let e of r)a.push([e[0],e[1],Te.start]);for(let e of n)Number.isFinite(e.x)&&Number.isFinite(e.z)&&a.push([e.x,e.z,Te.start]);return a.slice(0,i)}var Oe=(e,t,n=0)=>e.filter(e=>t.has(e.id)).map(e=>[e.centre[0],e.centre[1],e.radiusM+n]);function ke({regions:e=[],active:t,marginM:n=0}={}){let r=null,i=null;return{at(a,o){if(!e.length||!t)return null;let s=t(e,a,o);if(!s.size)return null;let c=[...s].sort().join(`,`);return c===r?null:(r=c,i=Oe(e,s,n),i)},get discs(){return i},get key(){return r}}}var P=Object.freeze({zone:Object.freeze([-50,45,165]),shrink:Object.freeze([.35,1]),fit:1.25,cluster:Object.freeze({m:[22,8],on:[.38,.54],gap:0}),big:Object.freeze({r:[1,2.6],share:.8}),shallow:Object.freeze([.8,1.6,.9]),foot:1.12,tall:Object.freeze([.7,1.6]),grey:Object.freeze([.38,.38,.37]),white:Object.freeze([.53,.53,.51]),buff:Object.freeze([.5,.45,.37]),film:Object.freeze([.48,.39,.24]),algae:Object.freeze([.085,.085,.06])}),F=(e,t=4)=>e.toFixed(t),I=e=>`vec3f(${e.map(e=>F(e)).join(`, `)})`,Ae=`
fn shelfZone(p: vec2f) -> f32 { return step(distance(p, vec2f(${F(P.zone[0],1)}, ${F(P.zone[1],1)})), ${F(P.zone[2],1)}); }`,je=`
fn sbNoise(p: vec2f) -> f32 {
  let i = floor(p); let w = fract(p); let u = w * w * (3.0 - 2.0 * w);
  return mix(mix(hash2(i).x, hash2(i + vec2f(1.0, 0.0)).x, u.x), mix(hash2(i + vec2f(0.0, 1.0)).x, hash2(i + vec2f(1.0, 1.0)).x, u.x), u.y);
}
// the share of the stone at cell centre c (radius r m before its shrink) that the shelf keeps: clusters with open sand between
fn shelfKeep(c: vec2f, r: f32) -> f32 {
  let n = sbNoise(c / ${F(P.cluster.m[0],1)}) * 0.65 + sbNoise(c / ${F(P.cluster.m[1],1)} + vec2f(7.3, 2.9)) * 0.35;
  return mix(${F(P.cluster.gap,3)}, 1.0, smoothstep(${F(P.cluster.on[0],3)}, ${F(P.cluster.on[1],3)}, n)) * mix(1.0, ${F(P.big.share,3)}, smoothstep(${F(P.big.r[0],2)}, ${F(P.big.r[1],2)}, r));
}
// in the wash (under shallow[0] m of water, easing out by shallow[1]) nearly every stone stays: the half-drowned blocks at the island's foot
fn shelfShallow(keep: f32, dep: f32) -> f32 { return max(keep, ${F(P.shallow[2],2)} * (1.0 - smoothstep(${F(P.shallow[0],2)}, ${F(P.shallow[1],2)}, dep))); }`,Me=`
fn bkU(x: u32) -> u32 { var h = x; h ^= h >> 16u; h *= 0x7feb352du; h ^= h >> 15u; h *= 0x846ca68bu; h ^= h >> 16u; return h; }
fn bkR(seed: u32, i: u32) -> f32 { return f32(bkU(seed * 747796405u + i * 2891336453u + 12345u) >> 8u) / 16777216.0; }
// a painted stone's seed and its 3D twin's: the stretch and the tone as the 3D record packs them (4 bits each)
fn bkSeed(st: f32, tone: f32) -> u32 { return min(u32(clamp((st - 0.78) / 0.44, 0.0, 1.0) * 15.0 + 0.5), 15u) | (min(u32(tone * 15.0 + 0.5), 15u) << 4u); }
fn bkPlane(seed: u32, k: u32) -> vec4f {
  let yaw = bkR(seed, 0u) * 6.2831853;
  let a = bkR(seed, 3u * k + 1u); let b = bkR(seed, 3u * k + 2u); let c = bkR(seed, 3u * k + 3u);
  var ang = 0.0; var ny = 0.0; var d = 0.0;
  if (k < 4u) { ang = yaw + f32(k) * 1.5707963 + (a - 0.5) * 0.9; ny = mix(0.08, 0.5, b); d = select(mix(0.48, 0.85, c), mix(0.36, 0.7, c), (k & 1u) == 1u); }
  else if (k == 4u) { return vec4f(normalize(vec3f((a - 0.5) * 0.7, 1.0, (b - 0.5) * 0.7)), mix(0.55, 0.9, c)); }
  else if (k < 9u) { ang = yaw + 0.7853982 + f32(k - 5u) * 1.5707963 + (a - 0.5) * 0.6; ny = mix(0.1, 0.7, b); d = mix(0.55, 0.9, c); }
  else { ang = a * 6.2831853; ny = select(mix(0.9, 1.6, b), mix(0.45, 0.9, b), k == 9u); d = mix(0.55, 0.85, c); }
  return vec4f(normalize(vec3f(cos(ang), ny, sin(ang))), d);
}
fn bkPlanes(seed: u32) -> array<vec4f, 11> {
  var pl: array<vec4f, 11>;
  for (var k = 0u; k < 11u; k++) { pl[k] = bkPlane(seed, k); }
  return pl;
}
// a face's own shade (each split face of a block weathers apart): from its normal
fn bkFace(n: vec3f) -> f32 { return mix(0.86, 1.08, fract(sin(dot(floor(n * 6.0 + 0.5), vec3f(12.9898, 78.233, 37.719))) * 43758.5453)); }
// the joints through a block at lp (its unit frame): x the rock's shade across them, y the dark of the lines themselves
fn bkJoints(lp: vec3f, seed: u32) -> vec2f {
  let a1 = bkR(seed, 50u) * 6.2831853; let j1 = dot(lp, normalize(vec3f(cos(a1), (bkR(seed, 51u) - 0.5) * 0.6, sin(a1)))) - (bkR(seed, 52u) - 0.5) * 0.5;
  let a2 = a1 + 1.2 + bkR(seed, 53u); let j2 = dot(lp, normalize(vec3f(cos(a2), (bkR(seed, 54u) - 0.5) * 0.9, sin(a2)))) - (bkR(seed, 55u) - 0.5) * 0.7;
  return vec2f(mix(0.88, 1.08, step(0.0, j1)) * mix(0.94, 1.04, step(0.0, j2)), max((1.0 - smoothstep(0.0, 0.035, abs(j1))) * 0.62, (1.0 - smoothstep(0.0, 0.025, abs(j2))) * 0.4));
}
// the block along unit direction d: xyz the face's normal, w the radius (at most 1: the ball, so a stone's top keeps its clearance)
fn bkCut(d: vec3f, pl: array<vec4f, 11>) -> vec4f {
  var o = vec4f(d, 1.0);
  for (var k = 0u; k < 11u; k++) { let c = dot(pl[k].xyz, d); if (c > 1e-3 && pl[k].w / c < o.w) { o = vec4f(pl[k].xyz, pl[k].w / c); } }
  return o;
}
// the block from above at p2 (the unit disc): its height, the face's normal, the distance inside its footprint (under 0: outside)
struct BkTop { h: f32, n: vec3f, edge: f32 }
fn bkTop(p2: vec2f, pl: array<vec4f, 11>) -> BkTop {
  var o: BkTop; let r2 = dot(p2, p2);
  o.h = sqrt(max(1.0 - r2, 0.0)); o.n = vec3f(p2.x, o.h + 1e-3, p2.y); o.edge = 1.0 - sqrt(r2);
  for (var k = 0u; k < 11u; k++) {
    let s = pl[k].w - dot(pl[k].xz, p2);
    if (s / pl[k].y < o.h) { o.h = s / pl[k].y; o.n = pl[k].xyz; }
    o.edge = min(o.edge, s / max(length(pl[k].xz), 0.2));
  }
  return o;
}`,Ne=`
const SB_GREY = ${I(P.grey)}; const SB_WHITE = ${I(P.white)}; const SB_BUFF = ${I(P.buff)}; const SB_FILM = ${I(P.film)}; const SB_ALGAE = ${I(P.algae)};
fn shelfNear(p: vec3f, R: f32) -> vec2f { let fp = max(length(dpdx(p)), length(dpdy(p))); return vec2f(1.0 - smoothstep(0.004, 0.015, fp), 1.0 - smoothstep(0.012, 0.05, fp / max(R, 0.05))); }
// a block's own granite: grey, white or buff by its tone, lighter or darker
fn shelfTone(tq: f32) -> vec3f {
  let k = fract(tq * 7.31);
  return mix(mix(SB_GREY, SB_WHITE, smoothstep(0.28, 0.42, k)), SB_BUFF, smoothstep(0.6, 0.74, k)) * mix(0.72, 1.06, fract(tq * 3.71));
}
fn shelfRock(p: vec3f, n: vec3f, lp: vec3f, seed: u32, tq: f32, near: vec2f) -> vec3f {
  var g = shelfTone(tq) * bkFace(n);
  // a joint through the block: a thin dark line, the rock a shade apart on its two sides; a second, fainter one across it
  let jt = bkJoints(lp, seed); g *= jt.x * (1.0 - jt.y * near.y);
  // a faint weathered mottle and the salt-and-pepper grain (three octaves, each fading where a pixel no longer resolves it)
  let q = p.xz + p.y * vec2f(0.83, 0.61);
  let fp = max(length(dpdx(p)), length(dpdy(p)));
  g *= 0.84 + 0.32 * vnoise(q * 1.9 + vec2f(tq * 31.0, 0.0));
  let sp = (vnoise(q * 9.0) - 0.5) * (1.0 - smoothstep(0.03, 0.11, fp)) * 0.5 + (vnoise(q * 23.0 + vec2f(3.1, 7.7)) - 0.5) * (1.0 - smoothstep(0.012, 0.045, fp)) * 0.4 + (vnoise(q * 61.0 + vec2f(9.2, 1.4)) - 0.5) * near.x * 0.5;
  g *= 1.0 + sp;
  if (p.y >= 0.0) {
    // over the water: the dry rock weathered over the lake's high level, dark streaks down its steep faces
    let hb = p.y + (vnoise(p.xz * 1.3 + vec2f(tq * 9.0, 0.0)) - 0.5) * 0.25;
    let upper = smoothstep(0.9, 1.5, hb);
    let streak = smoothstep(0.55, 0.85, vnoise(vec2f((p.x + p.z) * 2.6, p.y * 0.35 + tq * 5.0))) * (1.0 - smoothstep(0.35, 0.7, n.y)) * upper;
    g *= mix(1.0, 0.8 + 0.2 * vnoise(q * 0.8 + vec2f(tq * 7.0, 1.0)), upper) * (1.0 - streak * 0.35);
    // the wet rock: darker toward the water, a soft gradient to about 0.9 m (the wash), olive-grey and darkest at the surface
    let wet = 1.0 - smoothstep(0.0, 0.9, hb + (vnoise(q * 3.0) - 0.5) * 0.35);
    g = mix(g, g * 0.4, wet);
    g = mix(g, SB_ALGAE, wet * 0.9 * smoothstep(0.15, 0.7, wet));
  } else {
    // under it the same rock goes on down: the wet band's dark to 0.35 m, then a tan periphyton film on the faces that look up,
    // patchy, thinning with depth (lit tops, the bare grey rock down the sides)
    let d = -p.y;
    let film = (0.4 + 0.6 * smoothstep(0.2, 0.75, n.y)) * (0.5 + 0.5 * smoothstep(0.3, 0.65, vnoise(q * 1.1 + vec2f(tq * 17.0, 0.0))));
    g = mix(g * 0.85, SB_FILM, film * mix(0.9, 0.6, smoothstep(0.8, 5.0, d)));
    g = mix(g, SB_ALGAE * 2.0, (1.0 - smoothstep(0.05, 0.35, d)) * 0.5);
  }
  return g;
}`,Pe=`
const SB_FOOT = ${F(P.foot,3)};
fn shelfBlock(p: vec2f, cell: f32, rMin: f32, rMax: f32, flat: f32, salt: f32, density: f32, sunU: vec3f, soft: f32, dep: f32) -> BL {
  let id = floor(p / cell);
  let bc = bedCellAt(id, cell, rMin, rMax, salt);
  let none = BL(0.0, 0.0, vec3f(0.0, 1.0, 0.0), 2.0, 0.0, 0.0, 1.0);
  if (bc.hx >= density * shelfShallow(bc.keep, dep)) { return none; }
  let R = bc.r * SB_FOOT; let a = bc.r * flat / 1.1;
  let off = vec2f(sunU.x, sunU.z) / sunU.y * (a * 0.7);
  let q0 = p - bc.c;
  let reach = R * 1.3 + length(off) + 0.3;
  if (dot(q0, q0) > reach * reach) { return none; }
  let tone = min(floor(hash2(id + salt + 5.7).x * 15.0 + 0.5), 15.0) / 15.0;
  let pl = bkPlanes(bkSeed(bc.st, tone));
  let t = bkTop(vec2f(q0.x * bc.st, q0.y / bc.st) / R, pl);
  let e = max(0.05, soft / R);   // the edge as wide as the pixel's blur, centred on the outline (a far block stays a filled shape)
  let m = smoothstep(-0.5 * e, 0.5 * e, t.edge);
  let n = normalize(vec3f(t.n.x * bc.st / SB_FOOT, t.n.y * 1.1 / flat, t.n.z / (bc.st * SB_FOOT)));
  let ts = bkTop(vec2f((q0.x + off.x) * bc.st, (q0.y + off.y) / bc.st) / R, pl);
  let shadeC = smoothstep(-0.5 * e, 0.5 * e, ts.edge) * (1.0 - m);
  let contact = (1.0 - smoothstep(0.0, 0.06, -t.edge)) * (1.0 - m) * 0.5 * (1.0 - smoothstep(0.05, 0.12, e));   // a thin dark line at the foot, near only (a ring all round reads as an outline)
  let jt = bkJoints(vec3f(q0.x * bc.st / R, max(t.h, 0.0), q0.y / (bc.st * R)), bkSeed(bc.st, tone));
  return BL(m, max(t.h, 0.0) * a * step(0.0, t.edge), n, tone + 2.0, shadeC, contact, jt.x * (1.0 - jt.y * (1.0 - smoothstep(0.012, 0.05, soft / R))));
}
const SB_GREY = ${I(P.grey)}; const SB_WHITE = ${I(P.white)}; const SB_BUFF = ${I(P.buff)}; const SB_FILM = ${I(P.film)};
fn shelfPaintAlbedo(p: vec2f, tq: f32, n: vec3f, blur: f32, dep: f32) -> vec3f {
  let near = 1.0 - smoothstep(0.3, 1.0, blur);
  let k = fract(tq * 7.31);
  var g = mix(mix(SB_GREY, SB_WHITE, smoothstep(0.28, 0.42, k)), SB_BUFF, smoothstep(0.6, 0.74, k)) * mix(0.72, 1.06, fract(tq * 3.71)) * bkFace(n);
  g *= 1.0 + (vnoise(p * 1.9 + vec2f(tq * 31.0, 0.0)) - 0.5) * 0.14 * near;
  let film = (0.4 + 0.6 * smoothstep(0.2, 0.75, n.y)) * mix(0.75, 0.5 + 0.5 * smoothstep(0.3, 0.65, vnoise(p * 1.1 + vec2f(tq * 17.0, 0.0))), near);
  return mix(g * 0.85, SB_FILM, film * mix(0.9, 0.6, smoothstep(0.8, 5.0, dep)));
}`,L=Object.freeze({a:Object.freeze([8829,7953]),b:Object.freeze([9408,5416]),w:45.7,paint:13618628,keys:Object.freeze({n:12,w:1.75,len:45.7,in:6.1}),aim:Object.freeze({in:310.9,len:45.7,w:9.1,off:11}),dash:Object.freeze({len:36.6,gap:24.4,w:.9}),side:.9}),Fe=[L.b[0]-L.a[0],L.b[1]-L.a[1]],R=Math.hypot(Fe[0],Fe[1]),Ie=Object.freeze([Fe[0]/R,Fe[1]/R]),Le=Ie,Re=[-Le[1],Le[0]],z=(e,t=0)=>[L.a[0]+Le[0]*e+Re[0]*t,L.a[1]+Le[1]*e+Re[1]*t],ze=Object.freeze({clearM:110,yard:Object.freeze({a:Object.freeze([2336,-238]),b:Object.freeze([2400,-240]),r:30})}),Be=()=>[{a:z(-330),b:z(0),r:55},{a:z(R),b:z(R+330),r:55},{a:z(2280,-187),b:z(2420,-187),r:65},{a:z(2290,-125),b:z(2420,-125),r:41},{a:z(0),b:z(R),r:ze.clearM},{a:z(...ze.yard.a),b:z(...ze.yard.b),r:ze.yard.r}],Ve=Object.freeze({desktop:Object.freeze({thin:2e3,fade:3500,far:5e3,wmax:1.5,shrubFar:450,cap:262144,frame:[128,256],shrubs:!0}),phone:Object.freeze({thin:1e3,fade:2e3,far:2800,wmax:1.5,shrubFar:0,cap:65536,frame:[64,128],shrubs:!1})}),He=Object.freeze({trees:0,shrubs:1,region:2,fill:3,yard:4}),Ue=8192,B=Object.freeze({x0:-4608,z0:-6144,tile:256,tw:41,th:47,n:20,cell:12.8});B.tw*B.th*B.n*B.n;var We=Object.freeze({bay:B,"tahoe-west":Object.freeze({...B,variety:Object.freeze({hStand:0,lean:.02})}),"south-lake":Object.freeze({x0:6656,z0:-3072,tile:256,tw:41,th:47,n:28,cell:256/28,seedRows:12,valley:!0}),"tahoe-city":Object.freeze({x0:-8192,z0:-29696,tile:256,tw:41,th:47,n:28,cell:256/28,rules:Object.freeze({keep:Object.freeze([.6,.45]),h:Object.freeze([9,30,1.25]),stand:1.3,dev:Object.freeze([.85,.9]),open:Object.freeze([Object.freeze([-3700,-23700,-3380,-24060,70,.25,6]),Object.freeze([-3380,-24060,-3080,-24330,75,.25,6]),Object.freeze([-3080,-24330,-2900,-24520,55,.35,6])])}),species:Object.freeze([1,.35,2.4,1,.6]),keepK:.92,variety:Object.freeze({aspen:.5,aspenM:45,gaps:.25,clump:.25,clumpM:30,hStand:.15,jeffrey:.5,jeffreyR:Object.freeze([1,1.1,1.3]),yardThin:.15,under:.49,outcrop:Object.freeze([.95,260,60,.6]),hJit:.4,snagExtra:.03,firPatch:.7,crownVar:.18,bark:Object.freeze([.58,.66,.8])})}),"incline-village":Object.freeze({x0:7680,z0:-37632,tile:256,tw:41,th:47,n:20,cell:12.8}),"sand-harbor":Object.freeze({x0:13312,z0:-30208,tile:256,tw:20,th:24,n:40,cell:6.4,keepK:1.25,forestFloor:.75,h:Object.freeze([4,38,1.5]),open:Object.freeze([Object.freeze([14378,-27076,46,.35]),Object.freeze([14398,-27028,38,.45])]),species:[2.6,.5,.45,.6,1.2],slopeThin:[.55,.95,.4],variety:Object.freeze({rock:.7,rockSlope:Object.freeze([.34,.8]),gaps:.5,clump:.5,clumpM:22,lodgeShore:.1,hStand:.3,crownJit:.25,snagExtra:.04,jeffrey:.9,jeffreyR:Object.freeze([1.1,1.35,1.6]),yardThin:.2,under:.94,hJit:.3,crownVar:.12,bark:Object.freeze([.58,.66,.8])})}),"zephyr-cove":Object.freeze({x0:6656,z0:-12032,tile:256,tw:41,th:47,n:28,cell:256/28,h:Object.freeze([4,44,1.05]),keepK:.86,variety:Object.freeze({gaps:.62,clump:.5,clumpM:26,lodgeShore:.15,pine:.8,hStand:.25,lean:.04,crownJit:.25,snagExtra:.03,jeffrey:.9,jeffreyR:Object.freeze([1.1,1.35,1.6]),yardThin:.3,under:.45,outcrop:Object.freeze([.85,90,30]),hJit:.35,crownVar:.14,bark:Object.freeze([.58,.66,.8])})})}),Ge=20,Ke=(e,t=`full`)=>{let n=We[e]??B;return t===`phone`&&n.n!==Ge?Object.freeze({...n,n:Ge,cell:n.tile/Ge}):n},qe=(e=B)=>e.tw*e.th*e.n*e.n,Je=Object.freeze({px:6}),Ye=Object.freeze({fade:140,far:240}),V=Object.freeze({sin:Object.freeze([.07,.2]),side:Object.freeze([.007,.018]),top:Object.freeze([.44,.76]),hRef:18}),Xe=Object.freeze({s:2.5,margin:.04,stale:120,settle:90});function Ze(e,t,n=V.hRef){let r=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},i=e/Math.max(t,1),a=n*Math.sqrt(Math.max(0,1-Math.min(1,i*i)))/Math.max(t,1);return r(V.sin[0],V.sin[1],i)*(1-r(V.side[0],V.side[1],a)*(1-r(V.top[0],V.top[1],i)))}function Qe(e,t,n={},r=!1){let i=(e,n)=>e*(n/e)**t;return n.fade=i(e.fade,Ye.fade),n.far=i(e.far,Ye.far),n.thin=Math.min(i(e.thin,Ye.fade),n.fade),n.shrubFar=r?0:Math.min(e.shrubFar,n.far),n.flying=r,n.wmax=e.wmax,n.cap=e.cap,n.air=t,n}function $e({L:e,yardL:t=e,ground:n,boxInFrustum:r,offsets:i={shrubs:0,region:0},region:a=B}){let o=new Uint32Array(Ue*4),s=new Float64Array(2),c={trees:null,shrubs:null,region:!1,yard:null,fill:null},l=0,u=0,d=0,f=0,p=0;function m(e,t,n){if(l>=8192){d++;return}let r=l*4;o[r]=e,o[r+1]=t,o[r+2]=n,o[r+3]=0,l++}function h(t,n,r,i,a,o){if(!e.flying)return!1;let s=t[1]-o;if(!(s>0))return!1;let c=Math.max(Math.abs(t[0]-n),Math.abs(t[0]-i)),l=Math.max(Math.abs(t[2]-r),Math.abs(t[2]-a)),u=s-30;return u>0&&g(t[0],t[2],n,r,i,a)>(Ye.far+90)**2&&Ze(u,Math.hypot(c,l,u),60)>=1}function g(e,t,n,r,i,a){let o=e<n?n-e:e>i?e-i:0,s=t<r?r-t:t>a?t-a:0;return o*o+s*s}function _(){return{source:null,version:-1,values:new Float64Array}}let v=_(),y=_(),b=_(),x=_();function S(e,t,n,r){return(e.source!==t||e.version!==r)&&(e.values.length<2*n&&(e.values=new Float64Array(2*n)),e.values.fill(NaN),e.source=t,e.version=r),e.values}function C(e,t,r,i,a,o){let c=2*t;Number.isNaN(e[c])?(n(r,i,a,o,s),e[c]=s[0],e[c+1]=s[1]):(s[0]=e[c],s[1]=e[c+1])}function w(e,n,i,a,o,c){if(!e){n.source=null;return}let l=S(n,e,e.length,c);for(let n=0;n<e.length;n++){let c=e[n];g(i,a,c.x0,c.z0,c.x1,c.z1)>(c.fill?f:t.far*t.far)||(C(l,n,c.x0,c.z0,c.x1,c.z1),s[0]<=s[1]&&(u++,r(o,c.x0,s[0]-1,c.z0,c.x1,s[1]+60,c.z1)&&m(c.first,c.count,c.fill?He.fill:He.yard)))}}return{out:o,src:c,get count(){return l},get tested(){return u},get overflow(){return d},pick(t,n,o=0){l=0,u=0,d=0,f=e.far*e.far,p=e.shrubFar*e.shrubFar;let _=t[0],T=t[2],E=c.trees??c.shrubs;if(E){let{x0:a,z0:l,tile:d,tw:y,th:b}=E,x=c.trees,w=c.shrubs,D=S(v,E,y*b,o),ee=Math.max(0,Math.floor((_-e.far-a)/d)),te=Math.min(y-1,Math.floor((_+e.far-a)/d)),O=Math.max(0,Math.floor((T-e.far-l)/d)),k=Math.min(b-1,Math.floor((T+e.far-l)/d));for(let e=O;e<=k;e++)for(let o=ee;o<=te;o++){let c=e*y+o,v=x?x.start[c+1]-x.start[c]:0,b=w?w.start[c+1]-w.start[c]:0;if(!v&&!b)continue;let S=a+o*d,E=l+e*d,ee=g(_,T,S,E,S+d,E+d);ee>f||(C(D,c,S,E,S+d,E+d),s[0]<=s[1]&&(u++,!h(t,S,E,S+d,E+d,s[1])&&r(n,S,s[0]-1,E,S+d,s[1]+60,E+d)&&(v&&m(x.start[c],v,He.trees),b&&ee<p&&m(w.start[c]+i.shrubs,b,He.shrubs))))}}if(w(c.yard,b,_,T,n,o),w(c.fill,x,_,T,n,o),c.region){let c=a,l=c.n*c.n,d=i.region,p=S(y,c,c.tw*c.th,o),v=Math.max(0,Math.floor((_-e.far-c.x0)/c.tile)),b=Math.min(c.tw-1,Math.floor((_+e.far-c.x0)/c.tile)),x=Math.max(0,Math.floor((T-e.far-c.z0)/c.tile)),w=Math.min(c.th-1,Math.floor((T+e.far-c.z0)/c.tile));for(let e=x;e<=w;e++)for(let i=v;i<=b;i++){let a=c.x0+i*c.tile,o=c.z0+e*c.tile;tt(a+1,o+1)||g(_,T,a,o,a+c.tile,o+c.tile)>f||(C(p,e*c.tw+i,a,o,a+c.tile,o+c.tile),!(!(s[0]<=s[1])||s[1]<2.5)&&(u++,!h(t,a,o,a+c.tile,o+c.tile,s[1])&&r(n,a,s[0]-1,o,a+c.tile,s[1]+60,o+c.tile)&&m(d+(e*c.tw+i)*l,l,He.region)))}}return l}}}var et={x0:-2304,z0:-1792,x1:3328,z1:1792},tt=(e,t)=>e>=et.x0&&e<et.x1&&t>=et.z0&&t<et.z1,H=Object.freeze({gaps:.55,clump:.25,rock:.75,rockSlope:Object.freeze([.42,.85]),lodgeShore:.35,shoreM:25,aspen:0,aspenM:60,pine:0,snagExtra:0,hStand:.22,clumpM:45,jeffrey:0,jeffreyR:Object.freeze([1,1,1]),yardThin:0,under:0,outcrop:null,hJit:0,firPatch:0,lean:.05,crownJit:.14,crownVar:0,bark:null}),nt=Object.freeze({value:.12,hue:.07,scale:380}),U=Object.freeze({x0:12500,x1:15400,z0:-7600,z1:-4500,edge:500,k:Object.freeze([1.5,1.36,.82]),near:Object.freeze([120,500])}),W=Object.freeze({mature:9,old:10,young:11}),rt=6,it=Object.freeze({gaps:0,clump:0,rock:0,lodgeShore:0,aspen:0,pine:0,snagExtra:0,hStand:0,lean:0,crownJit:0,tone:!1}),at=(e,t)=>t===`0`?Object.freeze({...e,variety:it}):t===`aspen`?Object.freeze({...e,variety:{...e.variety??{},aspen:.5}}):e,ot=e=>e?.variety?Object.freeze({...H,...e.variety}):H,st=e=>{let t=e>>>0;return t^=t>>>16,t=Math.imul(t,2146121005)>>>0,t^=t>>>15,t=Math.imul(t,2221713035)>>>0,t^=t>>>16,t>>>0},ct=(e,t,n)=>(st((Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791))>>>0)>>>8)/16777216,lt=Object.freeze([.3,.6]),ut=(e,t,n)=>{let r=e+8*(t(29)-.5),i=r<12?0:r>34?2:1;return{L:[W.young,W.mature,W.old][i],rk:n.jeffreyR[i]}};function dt(e,t=H){if(e.fixed||!(t.jeffrey>0))return e;let n=Math.round(e.x*4),r=Math.round(e.z*4),i=e=>ct(n,r,40+e);if(i(0)<t.yardThin)return null;let a=e.h*(.45+.85*i(1));if(e.layer!==0||i(28)>=t.jeffrey)return{...e,h:a};let o=ut(a,i,t);return{...e,h:a,r:e.r*o.rk,layer:o.L}}var ft=(e=H)=>`
fn vOpen(x: f32, z: f32) -> f32 {
  let g = 0.62 * lnoise(x / 520.0, z / 520.0, 21) + 0.38 * lnoise(x / 130.0, z / 130.0, 22);
  return max(${e.gaps.toFixed(4)} * smoothstep(0.56, 0.74, g), ${e.clump.toFixed(4)} * smoothstep(0.45, 0.7, lnoise(x / ${e.clumpM.toFixed(1)}, z / ${e.clumpM.toFixed(1)}, 26)));
}
${e.outcrop?pt(e,`lnoise`):``}fn vRock(x: f32, z: f32, steep: f32) -> f32 { return ${e.rock.toFixed(4)} * smoothstep(${e.rockSlope[0].toFixed(4)}, ${e.rockSlope[1].toFixed(4)}, steep) * smoothstep(0.38, 0.62, lnoise(x / 90.0, z / 90.0, 23)); }
fn vWet(c: array<f32, 11>, y: f32, steep: f32) -> f32 { return saturate(2.0 * c[8] + 0.9 * c[7] + 0.8 * c[1] + (1.0 - smoothstep(6.0, ${e.aspenM.toFixed(1)}, y))) * (1.0 - smoothstep(0.2, 0.4, steep)); }
${e.under>0?`// the understory (forest/variety.js underAt): a shrub's record, or none
fn vUnder(ci: i32, cj: i32, x: f32, z: f32, y: f32, steep: f32, veg: f32) -> vec4f {
  let none = vec4f(x, z, 0.0, 0.0);
  if (steep > 0.7 || veg < 0.1) { return none; }
  if (cellHash(ci, cj, 30) >= ${e.under.toFixed(4)} * smoothstep(0.35, 0.65, lnoise(x / 60.0, z / 60.0, 34)) * (1.0 - smoothstep(0.45, 0.7, steep))) { return none; }
  let h = 0.7 + 1.6 * cellHash(ci, cj, 31);
  return vec4f(x, z, y, bitcast<f32>(packTree(h, h * (0.9 + 0.5 * cellHash(ci, cj, 32)), ${rt}u) | (1u << 22u)));
}
`:``}// the variety step (forest/variety.js vary): rec.w 0 when removed; else the record repacked
fn vary(ci: i32, cj: i32, rec: vec4f, steep: f32, c: array<f32, 11>, pk: f32) -> vec4f {
  let x = rec.x; let z = rec.y; let y = rec.z;
  let p = bitcast<u32>(rec.w);
  let none = vec4f(x, z, 0.0, 0.0);
  if (cellHash(ci, cj, 21) < vOpen(x, z) * smoothstep(0.35, 0.75, pk)) { return ${e.under>0?`vUnder(ci, cj, x, z, y, steep, 1.0)`:`none`}; }
  if (cellHash(ci, cj, 22) < vRock(x, z, steep) * smoothstep(0.15, 0.55, pk)) { return ${e.under>0?`vUnder(ci, cj, x, z, y, steep, 1.0)`:`none`}; }${e.outcrop?`
  if (cellHash(ci, cj, 33) < vOutcrop(x, z, y, steep)) { return none; }`:``}
  var L = (p >> 18u) & 15u;
  var H = f32(p & 1023u) * 0.1 * (1.0 + ${e.hStand.toFixed(4)} * (2.0 * lnoise(x / 300.0, z / 300.0, 24) - 1.0));${e.hJit>0?`
  H *= 1.0 - ${e.hJit.toFixed(4)} * cellHash(ci, cj, 35);`:``}
  ${e.jeffrey>0?`var`:`let`} r = f32((p >> 10u) & 255u) * 0.1;
  if (L >= 2u && L <= 4u && cellHash(ci, cj, 27) < ${e.pine.toFixed(4)}) { L = 0u; }${e.firPatch>0?`
  if ((L == 0u || L == 2u) && cellHash(ci, cj, 36) < ${e.firPatch.toFixed(4)}) { let f = lnoise(x / 250.0, z / 250.0, 43); if (L == 0u && f > 0.6) { L = 2u; } else if (L == 2u && f < 0.4) { L = 0u; } }`:``}
  if (L != 5u) {
    let wet = vWet(c, y, steep);
    if (${e.aspen.toFixed(4)} > 0.0 && cellHash(ci, cj, 23) < ${e.aspen.toFixed(4)} * wet * smoothstep(0.42, 0.62, lnoise(x / 70.0, z / 70.0, 25))) { L = 7u; H = min(H, 7.0 + 13.0 * cellHash(ci, cj, 25)); }
    else if (cellHash(ci, cj, 24) < ${e.lodgeShore.toFixed(4)} * wet * (1.0 - smoothstep(${(e.shoreM*.5).toFixed(2)}, ${e.shoreM.toFixed(2)}, y))) { L = 1u; }
    else if (cellHash(ci, cj, 25) < ${e.snagExtra.toFixed(4)}) { L = 5u; H *= 0.8; }
  }${e.jeffrey>0?`
  if (L == 0u && cellHash(ci, cj, 28) < ${e.jeffrey.toFixed(4)}) {
    let s = H + 8.0 * (cellHash(ci, cj, 29) - 0.5);
    if (s < 12.0) { L = ${W.young}u; r *= ${e.jeffreyR[0].toFixed(4)}; } else if (s > 34.0) { L = ${W.old}u; r *= ${e.jeffreyR[2].toFixed(4)}; } else { L = ${W.mature}u; r *= ${e.jeffreyR[1].toFixed(4)}; }
  }`:``}
  return vec4f(x, z, y, bitcast<f32>(packTree(max(4.0, H), r, L)));
}`,pt=(e,t)=>{let[n,r,i,a=.66]=e.outcrop;return`fn vOutcrop(x: f32, z: f32, y: f32, steep: f32) -> f32 {
  return ${n.toFixed(4)} * smoothstep(${a.toFixed(3)}, ${(a+.08).toFixed(3)}, 0.62 * ${t}(x / ${r.toFixed(1)}, z / ${r.toFixed(1)}, 36) + 0.38 * ${t}(x / ${(r/3).toFixed(3)}, z / ${(r/3).toFixed(3)}, 37))
    * smoothstep(${i.toFixed(1)}, ${(i+40).toFixed(1)}, y) * smoothstep(${lt[0].toFixed(3)}, ${lt[1].toFixed(3)}, steep);
}
`},mt=e=>`fn crownPatch(xz: vec2f) -> vec3f {
  let pt = stNoise(xz.x / 170.0, xz.y / 170.0, 38) * 0.65 + stNoise(xz.x / 55.0, xz.y / 55.0, 39) * 0.35;
  ${e.firPatch>0?`let hue = mix(vec3f(1.12, 1.08, 0.88), vec3f(0.8, 0.88, 1.02), smoothstep(0.4, 0.6, stNoise(xz.x / 250.0, xz.y / 250.0, 43)));`:`let hue = vec3f(1.0);`}
  return hue * (1.0 + ${(e.crownVar*1.5).toFixed(4)} * (2.0 * pt - 1.0));
}
`,ht=e=>{let t=ot(e);return t.outcrop?Object.freeze({outcrop:t.outcrop,crownVar:t.crownVar,firPatch:t.firPatch}):null},gt=e=>e?`${e.crownVar>0?mt(e):``}${pt(e,`stNoise`)}`:``,_t=(e=H)=>`
fn treeLean(seed: u32) -> vec2f {
  let a = hash01(seed ^ 0x3c6ef372u) * 6.2831853; let k = hash01(seed ^ 0xa54ff53au);
  return vec2f(cos(a), sin(a)) * ${e.lean.toFixed(4)} * k * k * k;   // most trees nearly straight, a few leaning
}
fn crownJit(seed: u32) -> f32 { return 1.0 + ${e.crownJit.toFixed(4)} * (2.0 * hash01(seed ^ 0x510e527fu) - 1.0); }${e.crownVar>0?`
// a crown's own colour (crownVar): its value and hue by its own hash, its age (the data layer: the Jeffrey pines young, mature, old;
// the white fir), and the stand's patch of light and dark (a 170 m noise); × the tree's hue
fn crownK(seed: u32, dl: u32, xz: vec2f) -> vec3f {
  let v = 1.0 + ${e.crownVar.toFixed(4)} * (2.0 * hash01(seed ^ 0x2545f491u) - 1.0);
  let hk = 2.0 * hash01(seed ^ 0x9b05688cu) - 1.0;
  var k = (vec3f(1.0) + ${(e.crownVar*.45).toFixed(4)} * hk * vec3f(0.5, 0.1, -1.0)) * v;
  if (dl == ${W.old}u) { k *= vec3f(1.05, 1.0, 0.86) * 0.97; }   // an old Jeffrey: a sparse, grey-olive crown
  else if (dl == ${W.young}u) { k *= vec3f(0.92, 1.02, 0.96); }   // a young one: a deeper, denser green
  else if (dl == 2u) { k *= vec3f(0.8, 0.88, 1.06); }   // a white fir: a dark blue-green cone
  return k * crownPatch(xz);
}
${mt(e)}`:``}
fn standK(xz: vec2f, d: f32) -> vec3f { return ${e.tone===!1?`vec3f(1.0)`:`standToneAt(xz, d)`}; }   // (the A/B's flat stand: tone false)`,vt=`
fn stHash(i: i32, j: i32, k: i32) -> f32 {
  var h = (bitcast<u32>(i) * 73856093u) ^ (bitcast<u32>(j) * 19349663u) ^ (bitcast<u32>(k) * 83492791u);
  h ^= h >> 16u; h *= 0x7feb352du; h ^= h >> 15u; h *= 0x846ca68bu; h ^= h >> 16u;
  return f32(h >> 8u) / 16777216.0;
}
fn stNoise(x: f32, z: f32, s: i32) -> f32 {
  let xi = floor(x); let zi = floor(z); let u = x - xi; let v = z - zi; let uu = u * u * (3.0 - 2.0 * u); let vv = v * v * (3.0 - 2.0 * v);
  let i = i32(xi); let j = i32(zi);
  let a = stHash(i, j, s); let b = stHash(i + 1, j, s); let c = stHash(i, j + 1, s); let d = stHash(i + 1, j + 1, s);
  return a + (b - a) * uu + (c - a) * vv + (a - b - c + d) * uu * vv;
}
fn standWarm(xz: vec2f) -> vec3f {
  let m = smoothstep(${(U.x0-U.edge).toFixed(1)}, ${U.x0.toFixed(1)}, xz.x) * (1.0 - smoothstep(${U.x1.toFixed(1)}, ${(U.x1+U.edge).toFixed(1)}, xz.x))
    * smoothstep(${(U.z0-U.edge).toFixed(1)}, ${U.z0.toFixed(1)}, xz.y) * (1.0 - smoothstep(${U.z1.toFixed(1)}, ${(U.z1+U.edge).toFixed(1)}, xz.y));
  return vec3f(1.0) + (vec3f(${U.k.map(e=>e.toFixed(3)).join(`, `)}) - vec3f(1.0)) * m;
}
fn standBase(xz: vec2f) -> vec3f {
  let s = ${nt.scale.toFixed(1)};
  let a = 0.65 * stNoise(xz.x / s, xz.y / s, 31) + 0.35 * stNoise(xz.x / (s * 0.25), xz.y / (s * 0.25), 32);
  let b = stNoise(xz.x / (s * 0.7), xz.y / (s * 0.7), 33);
  let hk = 2.0 * a - 1.0; let v = 1.0 + ${nt.value.toFixed(4)} * (2.0 * b - 1.0);
  return vec3f(1.0 + ${nt.hue.toFixed(4)} * hk * 0.6, 1.0 + ${nt.hue.toFixed(4)} * hk * 0.15, 1.0 - ${nt.hue.toFixed(4)} * hk) * v;
}
fn standTone(xz: vec2f) -> vec3f { return standBase(xz) * standWarm(xz); }
// a tree's, d m from the eye: the warm box's tone grows in with the distance (WARM.near)
fn standToneAt(xz: vec2f, d: f32) -> vec3f { return standBase(xz) * mix(vec3f(1.0), standWarm(xz), smoothstep(${U.near[0].toFixed(1)}, ${U.near[1].toFixed(1)}, d)); }
// the far canopy past the grid: granite breaking it on the steeper faces (the scatter's rock rule, its default knobs)
fn canopyRock(xz: vec2f, steep: f32) -> f32 { return ${H.rock.toFixed(4)} * smoothstep(${H.rockSlope[0].toFixed(4)}, ${H.rockSlope[1].toFixed(4)}, steep) * smoothstep(0.38, 0.62, stNoise(xz.x / 90.0, xz.y / 90.0, 23)); }`,G=Object.freeze({minH:2.5,treelineJitter:60,thinM:110,cliff:[.85,1.2],snowCut:.4,keep:[.45,.55],shrubKeep:.12,stand:1.2,h:[3.5,34,1.8]}),K=Object.freeze({tiles:4,slots:3136,keep:.2,h:Object.freeze([5,7,1.6]),move:64,fade:.4}),yt=e=>K.tiles*.5*e.tile-K.move-.5*e.tile;function bt(e,t,n=null){let r=K.tiles,i=(e[0]-t.x0)/t.tile-r/2,a=(e[2]-t.z0)/t.tile-r/2,o=(e,n)=>Math.abs(n-e)<=K.move/t.tile+.5;return n&&o(n[0],i)&&o(n[1],a)?n:[Math.min(t.tw-r,Math.max(0,Math.round(i))),Math.min(t.th-r,Math.max(0,Math.round(a)))]}var xt=e=>Math.floor(Math.sqrt(K.slots)/e.n);function St(e){let t=xt(e);return t<2?null:Object.freeze({...e,n:e.n*t,cell:e.cell/t,h:K.h,keepK:(e.keepK??1)*K.keep})}var Ct=e=>e?.rules?{...G,...e.rules}:G;function wt(e){let t=e>>>0;return t^=t>>>16,t=Math.imul(t,2146121005)>>>0,t^=t>>>15,t=Math.imul(t,2221713035)>>>0,t^=t>>>16,t>>>0}var Tt=(e,t,n)=>(wt((Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791))>>>0)>>>8)/16777216,Et=(e=B,t=Ct(e),n=e.rules?.dev)=>`
const RX0 = ${e.x0.toFixed(1)}; const RZ0 = ${e.z0.toFixed(1)}; const RC = ${e.cell};
fn hashU(x: u32) -> u32 { var h = x; h ^= h >> 16u; h *= 0x7feb352du; h ^= h >> 15u; h *= 0x846ca68bu; h ^= h >> 16u; return h; }
fn cellHash(i: i32, j: i32, k: i32) -> f32 { return f32(hashU((bitcast<u32>(i) * 73856093u) ^ (bitcast<u32>(j) * 19349663u) ^ (bitcast<u32>(k) * 83492791u)) >> 8u) / 16777216.0; }
fn lnoise(x: f32, z: f32, s: i32) -> f32 {
  let xi = floor(x); let zi = floor(z); let u = x - xi; let v = z - zi; let uu = u * u * (3.0 - 2.0 * u); let vv = v * v * (3.0 - 2.0 * v);
  let i = i32(xi); let j = i32(zi);
  let a = cellHash(i, j, s); let b = cellHash(i + 1, j, s); let c = cellHash(i, j + 1, s); let d = cellHash(i + 1, j + 1, s);
  return a + (b - a) * uu + (c - a) * vv + (a - b - c + d) * uu * vv;
}
fn bandW(e: f32, lo: f32, hi: f32) -> f32 { return clamp((e - (lo - 120.0)) / 120.0, 0.0, 1.0) * clamp((hi + 120.0 - e) / 120.0, 0.0, 1.0); }
fn inBox(x: f32, z: f32) -> bool { return x >= -2304.0 && x < 3328.0 && z >= -1792.0 && z < 1792.0; }
fn packTree(h: f32, r: f32, layer: u32) -> u32 { return min(1023u, u32(round(h * 10.0))) | (min(255u, u32(round(r * 10.0))) << 10u) | (layer << 18u) | (1u << 23u); }
fn scatter(ci: i32, row: i32) -> vec4f {
  let cj = row + ${(e.seedRows??0)*e.n};
  let x = RX0 + (f32(ci) + 0.15 + 0.7 * cellHash(ci, cj, 1)) * RC; let z = RZ0 + (f32(row) + 0.15 + 0.7 * cellHash(ci, cj, 2)) * RC;
  let none = vec4f(x, z, 0.0, 0.0);
  if (inBox(x, z)) { return none; }
  let y = terrainHeight(x, z);
  if (y < ${G.minH.toFixed(2)}) { return none; }
  let gx = (terrainHeight(x + 4.0, z) - terrainHeight(x - 4.0, z)) / 8.0; let gz = (terrainHeight(x, z + 4.0) - terrainHeight(x, z - 4.0)) / 8.0;
  let steep = length(vec2f(gx, gz)); let nl = length(vec3f(gx, 1.0, gz)); let nz = -gz / nl; let nh = steep / nl;
  let c = coverAt(x, z);
  var known = 0.0; for (var i = 0u; i < 11u; i++) { known += c[i]; }
  var forest = ${n?`c[5] + ${n[0].toFixed(3)} * c[2] + ${n[1].toFixed(3)} * c[3]`:`c[5] + 0.5 * (c[2] + 0.4 * c[3]) + 0.42 * c[3]`}; var shrub = c[6] + 0.5 * c[8];${e.forestFloor==null?``:`
  forest = max(forest, ${e.forestFloor.toFixed(3)} * (1.0 - c[1]));`}${(e.open??[]).map(([e,t,n,r])=>`
  forest *= ${r.toFixed(3)} + ${(1-r).toFixed(3)} * smoothstep(${(.6*n).toFixed(1)}, ${n.toFixed(1)}, length(vec2f(x - ${e.toFixed(1)}, z - ${t.toFixed(1)})));`).join(``)}
  let elev = y + TU.season2.w; let treeline = TU.season2.z;
  if (known < 0.5) { let t = smoothstep(treeline - 250.0, treeline, elev); forest = 0.7 * (1.0 - t); shrub = 0.3 * (1.0 - t); }
  let cliff = smoothstep(${G.cliff[0]}, ${G.cliff[1]}, steep);
  forest *= 1.0 - cliff; shrub *= 1.0 - cliff;${e.slopeThin?`
  forest *= 1.0 - ${e.slopeThin[2].toFixed(3)} * smoothstep(${e.slopeThin[0].toFixed(3)}, ${e.slopeThin[1].toFixed(3)}, steep);`:``}
  let north = -nz / max(nh, 1e-6); let line = TU.season.x - TU.season.z * north * min(1.0, steep * 3.0);
  let snow = smoothstep(line, line + TU.season.y, elev) * (1.0 - smoothstep(TU.season.w * 0.8, TU.season.w * 1.2, steep));
  if (snow > ${G.snowCut}) { return none; }
  let tl = treeline + ${G.treelineJitter.toFixed(1)} * (2.0 * lnoise(x / 300.0, z / 300.0, 13) - 1.0);
  if (elev > tl) { return none; }
  let thin = clamp((tl - elev) / ${G.thinM.toFixed(1)}, 0.0, 1.0);
  ${e.valley?`var age = 1.0;
  if (z < RZ0 + 480.) {
    let edge = smoothstep(0., 480., z - RZ0);
    forest *= edge; shrub *= edge;
  }
  if (z > 3700.0) {
    let offset = vec2f(x, z) - vec2f(${L.a[0]}., ${L.a[1]}.);
    let axis = vec2f(${Ie[0]}, ${Ie[1]});
    let along = dot(offset, axis);
    let across = dot(offset, vec2f(-axis.y, axis.x));
    if (along > 698. && along < 1870. && across < 0. && across > -277.) { return none; }
    let east = across + 210. * smoothstep(820., 1580., along);
    let meadow = smoothstep(60., 132., across) * (1. - smoothstep(385., 512., east))
      * smoothstep(-40., 160., along) * (1. - smoothstep(${R-20}, ${R+190}, along));
    let valley = smoothstep(3700., 5200., z) * (1. - smoothstep(1500., 2700., abs(across)));
    let stand = 0.67 * lnoise(x / 117., z / 82., 27) + 0.33 * lnoise(x / 39., z / 41., 28);
    let edge = smoothstep(0., 680., ${(e.z0+e.th*e.tile).toFixed(1)} - z);
    let amount = edge * (1. - meadow * 0.93) * (1. + valley * (1.12 * smoothstep(0.29, 0.69, stand) - 0.64));
    forest *= amount; shrub *= amount;
    age = (1. - meadow * 0.56) * (1. + valley * (0.55 * smoothstep(0.2, 0.76, stand) - 0.34));
  }`:``}
  let grove = 0.55 * lnoise(x / 420.0, z / 420.0, 11) + 0.30 * lnoise(x / 60.0, z / 60.0, 12) + 0.15 * lnoise(x / 18.0, z / 18.0, 14);
  ${e.rules?.open?.length?`var`:`let`} p = (forest * (${t.keep[0]} + ${t.keep[1]} * smoothstep(0.25, 0.75, grove)) + shrub * ${t.shrubKeep}) * min(1.0, thin * thin + 0.04)${e.keepK==null?``:` * ${e.keepK.toFixed(3)}`};
${(e.rules?.open??[]).map(([e,t,n,r,i,a,o])=>`  { let va = vec2f(${(n-e).toFixed(1)}, ${(r-t).toFixed(1)}); let pa = vec2f(x - (${e.toFixed(1)}), z - (${t.toFixed(1)})); let tt = clamp(dot(pa, va) / dot(va, va), 0.0, 1.0); if (length(pa - va * tt) < ${i.toFixed(1)}${o==null?``:` && y >= ${o.toFixed(1)}`}) { p = p * ${a.toFixed(3)}; } }`).join(`
`)}
  if (cellHash(ci, cj, 3) >= p) { return ${ot(e).under>0?`vUnder(ci, cj, x, z, y, steep, forest + shrub)`:`none`}; }
  var h = (${(e.h??t.h)[0]} + ${(e.h??t.h)[1].toFixed(1)} * pow(cellHash(ci, cj, 5), ${(e.h??t.h)[2]})) * (0.4 + 0.6 * min(1.0, (tl - elev) / 275.0));
  h = max(4.0, h${e.valley?` * age`:``});
  let r = (0.9 + 0.09 * h) * (0.8 + 0.4 * cellHash(ci, cj, 6)) * ${t.stand};
  ${e.species?`var`:`let`} w = array<f32, 5>(1.0 * bandW(y, 0.0, 450.0) + 0.35 * bandW(y, 0.0, 420.0), 0.5 * bandW(y, 0.0, 900.0), 0.9 * bandW(y, 0.0, 500.0), 0.9 * bandW(y, 380.0, 1100.0) + 0.6 * bandW(y, 700.0, 1300.0), 0.45 * bandW(y, 0.0, 400.0));${e.species?`
  let sk = array<f32, 5>(${e.species.map(e=>e.toFixed(3)).join(`, `)}); for (var k = 0u; k < 5u; k++) { w[k] *= sk[k]; }`:``}
  var tot = 0.0; for (var k = 0u; k < 5u; k++) { tot += w[k]; }
  var layer = 0u;
  if (tot > 0.0) { var pick = cellHash(ci, cj, 4) * tot; for (var k = 0u; k < 5u; k++) { pick -= w[k]; layer = k; if (pick <= 0.0) { break; } } }
  if (cellHash(ci, cj, 7) < 0.03) { layer = 5u; h *= 0.8; }
  return vary(ci, cj, vec4f(x, z, y, bitcast<f32>(packTree(h, r, layer))), steep, c, p);
}
${ft(ot(e))}`;Et(B);var q=Object.freeze({cell:8,box:{x0:-2303,z0:-1791,x1:3328,z1:1792},shore:{yMin:-1.5,yMax:3,flatMaxY:.8,steepMin:.1,keep:.55,r:[.3,1.2],beachMax:.3},slope:{yMin:2.5,steep:[.36,1.2],keep:.08,r:[.5,1.6],forestMax:.6},sink:.35,sinkSlope:.4,squash:[1.15,.7,1]}),Dt=Math.ceil((q.box.x1-q.box.x0)/q.cell)*Math.ceil((q.box.z1-q.box.z0)/q.cell),Ot=Math.ceil((q.box.x1-q.box.x0)/q.cell),kt=Object.freeze({bay:q.box,"south-lake":Object.freeze({x0:6992,z0:-1504,x1:14512,z1:3008}),"tahoe-west":Object.freeze({x0:-900,z0:-6300,x1:1700,z1:-3700}),"tahoe-city":Object.freeze({x0:-4600,z0:-25e3,x1:-1400,z1:-22400}),"incline-village":Object.freeze({x0:11e3,z0:-33e3,x1:14600,z1:-30400}),"sand-harbor":Object.freeze({x0:13e3,z0:-28400,x1:15600,z1:-25800}),"zephyr-cove":Object.freeze({x0:11e3,z0:-8400,x1:16600,z1:-4400})}),At=Object.freeze({bay:0,"south-lake":.09,"tahoe-city":.09,"zephyr-cove":.25}),J=Object.freeze({keep:.9,r:Object.freeze([1.2,4.2]),yAbove:2.5,sink:.08,discs:Object.freeze({"zephyr-cove":Object.freeze([Object.freeze([13015,-6345,55]),Object.freeze([12985,-6385,40])])})}),jt=Object.freeze({"zephyr-cove":Object.freeze({x0:12300,z0:-6700,x1:13300,z1:-5400,keep:.04,pad:70,core:.2})}),Mt=e=>{let t=jt[e];return t?`fn bedSand(p: vec2f) -> f32 {
  if (p.x < ${t.x0.toFixed(1)} || p.x > ${t.x1.toFixed(1)} || p.y < ${t.z0.toFixed(1)} || p.y > ${t.z1.toFixed(1)}) { return 1.0; }
  var near = 0.0;${(J.discs[e]??[]).map(([e,n,r])=>`
  near = max(near, 1.0 - smoothstep(${r.toFixed(1)}, ${(r+t.pad).toFixed(1)}, distance(p, vec2f(${e.toFixed(1)}, ${n.toFixed(1)}))));`).join(``)}${(J.discs[e]??[]).map(([e,n,r])=>`
  if (distance(p, vec2f(${e.toFixed(1)}, ${n.toFixed(1)})) < ${r.toFixed(1)}) { near = min(near, ${t.core}); }`).join(``)}
  return ${t.keep} + ${(1-t.keep).toFixed(3)} * near;
}`:`fn bedSand(p: vec2f) -> f32 { return 1.0; }`},Nt=Object.freeze({"sand-harbor":Object.freeze({...q.shore,yMin:-3.5,yMax:3.5,steepMin:.08,keep:0,r:[.25,.8]})}),Pt=Object.freeze({"sand-harbor":kt[`sand-harbor`]});function Ft(e=`bay`){let t=kt[e]?e:`bay`,n=kt[t],r=At[t]??0,i=J.discs[t]??[],a=Nt[t]??q.shore,o=Math.ceil((n.x1-n.x0)/q.cell),s=o*Math.ceil((n.z1-n.z0)/q.cell),c=Pt[t]??null;return Object.freeze({key:t,box:n,cols:o,slots:s,inland:r,granite:i,shore:a,...c?{noEmerge:c}:{},wgsl:Lt(n,o,s,r,i,t,a)})}var It=e=>`fn inlandFlat(p: vec2f) -> bool {
  let hg = heights4(p, vec4f(2.0, -2.0, 0.0, 0.0), vec4f(0.0, 0.0, 2.0, -2.0)); let g = vec2f(hg.x - hg.y, hg.z - hg.w) * 0.25;   // heights4: the bed scatter's one-call-site sampler (render/rocks.js)
  let d = g / max(length(g), 1e-6);
  let hu = heights4(p, vec4f(30.0 * d.x, 12.0 * d.x, 0.0, 0.0), vec4f(30.0 * d.y, 12.0 * d.y, 0.0, 0.0));   // two of its four used: one copy, not two
  return (hu.x - hu.y) / 18.0 < ${e.toFixed(3)};
}`,Lt=(e=q.box,t=Ot,n=Dt,r=0,i=[],a=`bay`,o=q.shore)=>`
${Mt(a)}
const RK_X0 = ${e.x0.toFixed(1)}; const RK_Z0 = ${e.z0.toFixed(1)}; const RK_C = ${q.cell}.0; const RK_COLS = ${t}u; const RK_N = ${n}u;
struct Rock { valid: bool, x: f32, y: f32, z: f32, r: f32, yaw: f32, tone: f32, kind: f32 }
fn rockSlot(ci: i32, cj: i32) -> Rock {
  var o: Rock; o.valid = false;
  let x = RK_X0 + (f32(ci) + 0.15 + 0.7 * cellHash(ci, cj, 21)) * RK_C; let z = RK_Z0 + (f32(cj) + 0.15 + 0.7 * cellHash(ci, cj, 22)) * RK_C;
  o.x = x; o.z = z;
  let h = terrainHeight(x, z);
  if (h < ${o.yMin}) { return o; }
  let gx = (terrainHeight(x + 2.0, z) - terrainHeight(x - 2.0, z)) / 4.0; let gz = (terrainHeight(x, z + 2.0) - terrainHeight(x, z - 2.0)) / 4.0;
  let steep = length(vec2f(gx, gz));
  let c = coverAt(x, z);
  let water = c[1]; let forest = c[5] + 0.5 * (c[2] + 0.4 * c[3]) + 0.42 * c[3]; let urban = (c[2] + c[3] * 0.4) * 0.5;
  let beach = (1.0 - smoothstep(0.06, 0.16, steep)) * (1.0 - smoothstep(0.8, 1.8, h)) * (1.0 - min(urban, 1.0));
  var r = 0.0; var kind = 0.0; var sinkK = ${q.sink};${i.length?`
  var gran = false;${i.map(([e,t,n])=>`
  if ((x - ${e.toFixed(1)}) * (x - ${e.toFixed(1)}) + (z - ${t.toFixed(1)}) * (z - ${t.toFixed(1)}) < ${(n*n).toFixed(1)}) { gran = true; }`).join(``)}
  if (gran && h <= ${(q.shore.yMax+J.yAbove).toFixed(2)}) {   // a granite headland (GRANITE)
    if (cellHash(ci, cj, 23) >= ${J.keep}) { return o; }
    let u = cellHash(ci, cj, 24); r = ${J.r[0]} + ${(J.r[1]-J.r[0]).toFixed(2)} * u; kind = 0.0; sinkK = ${J.sink};
  } else`:``}
  if (h <= ${o.yMax}) {
    if (h > ${o.flatMaxY} && steep < ${o.steepMin}) { return o; }
    if (beach > ${o.beachMax} || urban > 0.3) { return o; }${r>0?`
    { let g = max(steep, 1e-6); let dx = gx / g; let dz = gz / g;   // the land behind must climb too (SHORE_INLAND): the rise from 12 to 30 m uphill
      if ((terrainHeight(x + 30.0 * dx, z + 30.0 * dz) - terrainHeight(x + 12.0 * dx, z + 12.0 * dz)) / 18.0 < ${r.toFixed(3)}) { return o; } }`:``}
    if (cellHash(ci, cj, 23) >= ${o.keep}) { return o; }
    let u = cellHash(ci, cj, 24); r = ${o.r[0]} + ${o.r[1]-o.r[0]} * u * u; kind = 0.0;
  } else {
    if (steep < ${q.slope.steep[0]} || steep > ${q.slope.steep[1]}) { return o; }
    if (water > 0.3 || urban > 0.3 || forest > ${q.slope.forestMax}) { return o; }
    let nl = length(vec3f(gx, 1.0, gz)); let nz = -gz / nl; let nh = steep / nl;
    let north = -nz / max(nh, 1e-6); let line = TU.season.x - TU.season.z * north * min(1.0, steep * 3.0);
    let snow = smoothstep(line, line + TU.season.y, h + TU.season2.w) * (1.0 - smoothstep(TU.season.w * 0.8, TU.season.w * 1.2, steep));
    if (snow > 0.4) { return o; }
    if (cellHash(ci, cj, 23) >= ${q.slope.keep}) { return o; }
    let u = cellHash(ci, cj, 24); r = ${q.slope.r[0]} + ${q.slope.r[1]-q.slope.r[0]} * u * u; kind = 1.0;
  }
  o.valid = true; o.y = h - r * (sinkK + ${q.sinkSlope} * min(steep, 1.0)); o.r = r;
  o.yaw = cellHash(ci, cj, 25) * 6.2831853; o.tone = cellHash(ci, cj, 26); o.kind = kind;
  return o;
}`,Rt=Lt(),zt=Object.freeze({...kt[`sand-harbor`],k:.16}),Y=Object.freeze({x0:12300,z0:-6700,x1:13300,z1:-5400,k:.06,pale:1.45,edge:250}),Bt=.06,Vt=.4,Ht=Object.freeze({shelf:[.62,1.85,1.12],deep:[.5,2.6,3.2],shelfM:6,deepM:16}),Ut=Object.freeze([.032,.54,1.04]),X=Object.freeze({green:1.12,shelfM:11,deepM:19,moss:[.24,.26,.17],mossDark:[.11,.13,.1],pale:[.5,.49,.42],granite:[.85,1.12],film:[.06,.6],dark:.6}),Wt=`
fn graniteAlbedo(tone: f32, ny: f32, film: f32) -> vec3f {
  let g = PL_PALE * mix(${X.granite[0].toFixed(3)}, ${X.granite[1].toFixed(3)}, fract(tone * 7.31));
  var a = mix(g, g * vec3f(1.06, 0.98, 0.84), step(0.55, fract(tone * 3.71)));   // about half the stones buff, iron-stained
  let filmK = (1.0 - smoothstep(${(X.film[1]-.04).toFixed(3)}, ${X.film[1].toFixed(3)}, tone)) * smoothstep(0.35, 0.8, ny) * smoothstep(0.3, 0.7, film);
  a = mix(a, PL_MOSS, filmK * 0.85);
  return mix(a, PL_MOSSD, (1.0 - smoothstep(${(X.film[0]-.02).toFixed(3)}, ${X.film[0].toFixed(3)}, tone)) * ${X.dark.toFixed(2)});
}`,Z=Object.freeze({scale:.07,on:[.66,.72],depth:[8,14],dark:1.6}),Gt=Object.freeze({warp:.45,facet:.5,contact:1.6}),Kt=Ht.shelf.map((e,t)=>e/Ht.deep[t]*Ut[t]*(t===1?X.green:1)),Q=Object.freeze({edge:80,box:Object.freeze([-4600,-800,-26200,-21600]),silt:Object.freeze([.16,.15,.11]),weed:Object.freeze([.07,.085,.05]),cobble:Object.freeze([.24,.22,.18]),weedShare:.7,cobbleShare:.5,deepK:.6,deep:Object.freeze([3,12]),sand:Object.freeze([1.6,3.6])}),qt=Object.freeze({albedo:[.2,.19,.16],band:[12,25]}),Jt=(()=>{let[e,t]=X.film,n=(X.granite[0]+X.granite[1])/2,r=(t-e)*.3,i=X.dark;return X.pale.map((t,a)=>(X.mossDark[a]*i+t*n*(1-i))*e+X.moss[a]*r+t*n*(1-e-r))})(),$=e=>`vec3f(${e.map(e=>e.toFixed(4)).join(`, `)})`,Yt=`
fn warpOf(x: f32, z: f32) -> vec2f {
  return vec2f(2.5 * sin(0.0419 * z + 0.0113 * x + 1.3) + sin(0.113 * x - 0.071 * z + 0.7),
               2.5 * sin(0.0377 * x - 0.0097 * z + 0.4) + sin(0.097 * z + 0.083 * x + 2.1));
}`,Xt=`fn hash2(p: vec2f) -> vec2f { return fract(sin(vec2f(dot(p, vec2f(127.1, 311.7)), dot(p, vec2f(269.5, 183.3)))) * 43758.5453); }`,Zt=`${Ae}${je}
// A single sediment boundary for the near meshes and the painted bed. Feather
// beyond the surveyed box so a camera crossing the shelf sees no straight edge.
fn cityShelf(p: vec2f) -> f32 {
  let d = max(vec2f(${Q.box[0]}.0, ${Q.box[2]}.0) - p, p - vec2f(${Q.box[1]}.0, ${Q.box[3]}.0));
  return 1.0 - smoothstep(0.0, ${Q.edge.toFixed(1)}, max(d.x, d.y));
}
struct BedCell { c: vec2f, r: f32, hx: f32, st: f32, keep: f32, zone: f32 }
fn bedCellAt(id: vec2f, cell: f32, rMin: f32, rMax: f32, salt: f32) -> BedCell {
  let h1 = hash2(id + salt); let h2 = hash2(id + salt + 17.31);
  var r = mix(rMin, rMax, h1.y);
  var room = max(cell * 0.5 - r, 0.0);
  var o: BedCell; o.keep = 1.0; o.zone = shelfZone((id + 0.5) * cell);
  if (o.zone > 0.5) {
    o.keep = shelfKeep((id + 0.5) * cell, r);
    r *= mix(${P.shrink[0].toFixed(2)}, ${P.shrink[1].toFixed(2)}, pow(hash2(id + salt + 31.7).y, 1.5));
    room = max(cell * 0.5 - r * ${P.fit.toFixed(2)}, 0.0);
  }
  o.c = (id + 0.5) * cell + (h2 - 0.5) * 2.0 * room; o.r = r; o.hx = h1.x; o.st = mix(0.78, 1.22, h2.y);
  o.keep *= 1.0 - cityShelf(o.c);
  return o;
}
fn bedPatchy(pd: vec2f) -> f32 { return smoothstep(0.25, 0.75, (sin(pd.x * 0.021 + 1.3) * sin(pd.y * 0.017 - 0.4) + sin((pd.x + pd.y) * 0.013 + 2.1)) * 0.25 + 0.5); }`,Qt=`
// 1 inside a zone, soft over its edge, 0 outside (× k by the callers' rocky)
fn bedMoraine(p: vec2f) -> f32 {
  var m = 0.0;
${N.moraine.zones.map(([e,t,n])=>`  m = max(m, 1.0 - smoothstep(${(n*(1-N.moraine.edge)).toFixed(1)}, ${n.toFixed(1)}, distance(p, vec2f(${e.toFixed(1)}, ${t.toFixed(1)}))));`).join(`
`)}
  return m;
}`,$t=`
struct BedLight { total: vec3f, direct: vec3f }
fn bedLightAt(sun: vec3f, sky: vec3f, sunY: f32, visibility: f32) -> BedLight {
  let share = smoothstep(0.0, 0.35, sunY) * DSHARE;
  let total = sky + sun * visibility;
  let direct = min(sun, (sun + sky) * share) * visibility;
  return BedLight(total, direct);
}`,en=({big:e=!0}={})=>`
const BED_BIG = ${e?`true`:`false`};
const BG_CELL1 = ${N.layers[0].cell}; const BG_R01 = ${N.layers[0].rMin}; const BG_R11 = ${N.layers[0].rMax}; const BG_FLAT1 = ${N.layers[0].flat}; const BG_DENS1 = ${N.layers[0].density}; const BG_SALT1 = ${N.layers[0].salt};
const BG_CELL2 = ${N.layers[1].cell}; const BG_R02 = ${N.layers[1].rMin}; const BG_R12 = ${N.layers[1].rMax}; const BG_FLAT2 = ${N.layers[1].flat}; const BG_DENS2 = ${N.layers[1].density}; const BG_SALT2 = ${N.layers[1].salt};
const BG_D0 = ${N.depthFull}.0; const BG_D1 = ${N.depthNone}.0; const BG_DP = ${N.depthPack}.0; const BG_DS = ${N.deepShare}; const BG_PATCHY = ${N.patchy}; const BG_ROCKY0 = ${N.rocky[0]}; const BG_ROCKY1 = ${N.rocky[1]}; const BG_FLATS = ${N.flats};
const BG_BLUR = ${N.blur}; const BG_BLUR2 = ${N.blur2}; const BG_BLUR3 = ${N.blur3};
const BG_CELL4 = ${N.layers[3].cell}; const BG_R04 = ${N.layers[3].rMin}; const BG_R14 = ${N.layers[3].rMax}; const BG_FLAT4 = ${N.layers[3].flat}; const BG_DENS4 = ${N.layers[3].density}; const BG_SALT4 = ${N.layers[3].salt};
const BG_CELL3 = ${N.layers[2].cell}; const BG_R03 = ${N.layers[2].rMin}; const BG_R13 = ${N.layers[2].rMax}; const BG_FLAT3 = ${N.layers[2].flat}; const BG_DENS3 = ${N.layers[2].density}; const BG_SALT3 = ${N.layers[2].salt}; const BG_LUMP = ${N.lump}; const BG_COVER = ${(e?N.cover:N.coverLite).toFixed(3)};
const BG_WARP = ${Gt.warp.toFixed(3)}; const BG_FACET = ${Gt.facet.toFixed(3)}; const BG_CONTACT = ${Gt.contact.toFixed(3)};
const PL_MOSS = ${$(X.moss)}; const PL_MOSSD = ${$(X.mossDark)}; const PL_PALE = ${$(X.pale)}; const ROCK_MEAN = ${$(Jt)};
${Wt}
const WOBBLE = ${Bt}; const NEAR_BLUR = ${Vt};
const ISCAT = ${r}; const DSHARE = ${t};
const BSAND = ${$(n.sand)}; const BMEAN = ${$(n.mean)}; const BGRAN = ${$(n.granite)}; const BGRAND = ${$(n.graniteDark)};
const BSILT = ${$(qt.albedo)}; const SILT_M0 = ${qt.band[0]}.0; const SILT_M1 = ${qt.band[1]}.0;
const BLICH = ${$(n.lichen)}; const BFILM = ${$(n.film)};
const BO_CELL = ${n.boulders.cell}; const BO_R0 = ${n.boulders.rMin}; const BO_R1 = ${n.boulders.rMax}; const BO_FLAT = ${n.boulders.flat}; const BO_DENS = ${n.boulders.density}; const BO_D0 = ${n.boulders.depthFull}.0; const BO_D1 = ${n.boulders.depthNone}.0;
const CO_CELL = ${n.cobbles.cell}; const CO_R0 = ${n.cobbles.rMin}; const CO_R1 = ${n.cobbles.rMax}; const CO_FLAT = ${n.cobbles.flat}; const CO_D0 = ${n.cobbles.depthFull}; const CO_D1 = ${n.cobbles.depthNone}.0;
const RP_L0 = ${n.ripples.lambda[0]}; const RP_L1 = ${n.ripples.lambda[1]}; const RP_TURN = ${n.ripples.turn}; const RP_WARP = ${n.ripples.warp}; const RP_WS = ${n.ripples.warpScale};
const TINT_SHELF = ${$(Kt)}; const TINT_M0 = ${X.shelfM}.0; const TINT_M1 = ${X.deepM}.0;
const RP_D0 = ${n.ripples.depthFull}.0; const RP_D1 = ${n.ripples.depthNone}.0; const RP_TILT = ${n.ripples.tilt}; const RP_ALB = ${n.ripples.albedo};
${Yt}
${ge}
${$t}
${Xt}
${Qt}
${Zt}
${Me}
${Pe}
// a big layer's stone: a granite block inside the shelf's zone (render/shelfBlocks.js), the rounded boulder elsewhere
fn bigLayer(p: vec2f, cell: f32, rMin: f32, rMax: f32, flat: f32, salt: f32, density: f32, sunU: vec3f, soft: f32, dep: f32) -> BL {
  if (shelfZone((floor(p / cell) + 0.5) * cell) > 0.5) { return shelfBlock(p, cell, rMin, rMax, flat, salt, density, sunU, soft, dep); }
  return bedLayer(p, cell, rMin, rMax, flat, true, salt, density, sunU, soft, BG_LUMP);
}
// one rounded-boulder layer at bed point p: inside (soft), height, normal, tone, shadeC + contact shade (v1's layer())
struct BL { m: f32, h: f32, n: vec3f, tone: f32, shadeC: f32, contact: f32, k: f32 }   // k: the stone's own albedo share at the point (a shelf block's joints; 1 elsewhere)
fn bedLayer(p: vec2f, cell: f32, rMin: f32, rMax: f32, flat: f32, even: bool, salt: f32, density: f32, sunU: vec3f, soft: f32, lump: f32) -> BL {
  let id = floor(p / cell);
  let h1 = hash2(id + salt); let h2 = hash2(id + salt + 17.31);
  let r = mix(rMin, rMax, select(h1.y * h1.y, h1.y, even));   // cobbles: many small, a few big; boulders: even
  let pres = 1.0 - step(density, h1.x);
  let room = max(cell * 0.5 - r, 0.0);
  let c = (id + 0.5) * cell + (h2 - 0.5) * 2.0 * room;
  let q0 = p - c;
  let a = r * flat;
  let off = vec2f(sunU.x, sunU.z) / sunU.y * (a * 0.6);
  // cost: nothing to draw in an empty cell, or past the contact ring (rho2 2.4) and the shadow's disk: the
  // stretch keeps at least 0.78 of a distance, the lumps move the rim at most 0.23 r × lump
  let reach = max((1.55 + 0.23 * lump) * r, (1.0 + 0.23 * lump) * r + length(off)) / 0.78;
  if (pres == 0.0 || dot(q0, q0) > reach * reach) { return BL(0.0, 0.0, vec3f(0.0, 1.0, 0.0), h2.x, 0.0, 0.0, 1.0); }
  // not a disc: stretched one way, lumpy round its rim
  let st = mix(0.78, 1.22, h2.y);
  let q1 = vec2f(q0.x * st, q0.y / st);
  let q = q1 + vec2f(sin(q1.y / r * 2.3 + h1.x * 40.0), sin(q1.x / r * 1.9 + h2.x * 40.0)) * (r * 0.16 * lump)
             + vec2f(sin(q1.y / r * 5.1 + h2.y * 30.0), sin(q1.x / r * 4.7 + h1.y * 30.0)) * (r * 0.07 * lump)
             // a value-noise warp at the stone's own scale: the rim wanders unevenly, never the sines' regular lobes
             + (vec2f(vnoise(q1 / r * 1.7 + h1 * 23.0), vnoise(q1 / r * 1.7 + h2 * 31.0 + 5.0)) - 0.5) * (r * BG_WARP);
  // granite splits: half the outline from three planes at the stone's own angle (rounded corners, never a circle)
  let fa = h1.x * 9.42; let e1 = vec2f(cos(fa), sin(fa)); let e2 = vec2f(cos(fa + 2.09), sin(fa + 2.09)); let e3 = vec2f(cos(fa + 4.19), sin(fa + 4.19));
  let facet = max(max(abs(dot(q, e1)), abs(dot(q, e2))), abs(dot(q, e3))) * 1.12;
  let rq = mix(length(q), facet, BG_FACET);
  let rho2 = rq * rq / (r * r);
  let inn = clamp(1.0 - rho2, 0.0, 1.0); let sq = sqrt(inn);
  let m = (1.0 - smoothstep(1.0 - max(0.1, soft / r), 1.0, rho2)) * pres;   // soft: the edge widens with the pixel's footprint (m), so a far stone never shimmers
  let n = normalize(vec3f(q.x, r * sq / flat + 1e-3, q.y));
  // the dome's shadeC shadow on the sand: a disk shifted away from the sun by 0.6 of its height along the refracted sun (off)
  // (the shadow takes the stone's own outline: the same planes, so no round shadow disc stands beside a faceted stone)
  let qs = q + off; let rs = mix(length(qs), max(max(abs(dot(qs, e1)), abs(dot(qs, e2))), abs(dot(qs, e3))) * 1.12, BG_FACET);
  let shadeC = (1.0 - smoothstep(0.75, 1.0, rs * rs / (r * r))) * pres * (1.0 - m);
  // a tight dark line where sand meets rock (a wide soft ring drew a round halo round every stone, a dark disc through the water)
  let contact = (1.0 - smoothstep(1.0, BG_CONTACT, rho2)) * pres * (1.0 - m);
  return BL(m, a * sq * pres, n, h2.x, shadeC, contact, 1.0);
}
// rock (the Emerald Bay photos): granite under a mossy periphyton film, dark green-teal, each stone its own
// shade, about one in six a paler, cleaner grey granite; a speckle and a weathered blotch; the film thins on the steep flanks
fn rockAlbedo(p: vec2f, L: BL, blur: f32, dep: f32) -> vec3f {
  if (L.tone >= 2.0) { return shelfPaintAlbedo(p, L.tone - 2.0, L.n, blur, dep) * L.k; }   // a block of the shelf
  let speck = sin(p.x * 7.3 + L.tone * 20.0) * sin(p.y * 6.1 - L.tone * 13.0) * (0.12 * (1.0 - smoothstep(0.03, 0.1, blur))) + 1.0;
  let blotch = (sin(p.x * 1.7 + L.tone * 31.0) * sin(p.y * 1.3 - L.tone * 17.0) + sin((p.x + p.y) * 3.3 + L.tone * 9.0) * 0.5) * 0.12 * (1.0 - smoothstep(0.3, 1.0, blur)) + 1.0;
  let film = mix(0.5, 0.5 + 0.5 * sin(p.x * 0.9 + L.tone * 21.0) * sin(p.y * 1.1 - L.tone * 13.0), 1.0 - smoothstep(0.4, 1.2, blur));
  return graniteAlbedo(L.tone, L.n.y, film) * blotch * speck;
}
// the far mean of the bed under the column: the sand with the boulders' share in their mean tone (a rocky shore's green band)
// the packed field's density with depth (bigDepthK in JS)
fn bigDepthK(dep: f32) -> f32 { return mix(1.0, BG_DS, smoothstep(BG_DP, BG_D0, dep)) * (1.0 - smoothstep(BG_D0, BG_D1, dep)); }
fn bedMeanAlbedo(dep: f32, rocky: f32) -> vec3f {
  let rockMean = ROCK_MEAN;
  var k = BG_COVER * (1.0 - smoothstep(BO_D0, BO_D1, dep));
  if (BED_BIG) { k = BG_COVER * rocky * bigDepthK(dep); }
  return mix(BMEAN, rockMean, k);
}
// the water's slope under the eye ray's surface crossing (the four FFT cascades, as the surface draws them): xy the
// slope, z the slope variance (the mips' second moments; the surface's roughness)
fn surfaceSlope(sp: vec2f, lod: f32) -> vec3f {
  let w = warpOf(sp.x, sp.y);
  var sl = vec2f(0.0); var sl2 = vec2f(0.0);
  for (var c = 0u; c < 4u; c++) {
    let L = F.water[c];
    var xz = sp; if (c > 0u) { xz += w; }
    let s4 = textureSampleLevel(tWSlope, sSlope, xz / L, i32(c), lod);
    sl += s4.xy; sl2 += s4.zw;
  }
  let vr = max(sl2 - sl * sl, vec2f(0.0));
  return vec3f(sl, 0.5 * (vr.x + vr.y) + 0.0005);
}
// the bed's upwelling radiance (before the air) at bed point p (y < 0): A0 the baked bed albedo, light entering
// the water (sun + sky irradiance on the surface), s the sun, V toward the eye, fp the pixel's footprint on the bed (m),
// tScene the sim time; the result is v1's bedLight × albedo × T + E × R∞ × (1 − T), the shelf's look on top
fn bedRadiance(p: vec3f, A0: vec3f, nBed: vec3f, incomingSun: vec3f, incomingSky: vec3f, s: vec3f, V: vec3f, fpHit: f32, tScene: f32) -> vec3f {
  // the surface point the eye ray crosses
  let above = F.cam.y > 0.05;
  let t = F.cam.y / max(F.cam.y - p.y, 1e-3);
  let sp = select(p.xz, F.cam.xz + (p.xz - F.cam.xz) * t, above);
  // The bed the eye sees through the surface (fix(v2) bed edges, 2026-11-13): the terrain pass rasterises the bed along
  // the straight eye ray, but the water bends that ray down (Snell: 49 deg from the vertical at grazing). From a low eye
  // the straight ray runs on under the surface and meets the bed far away: past every lip (a shelf's edge, a rise) the
  // pixel showed the deep floor hundreds of metres on, so each lip drew as a hard navy horizon line, straight where
  // the contour is straight (the shelves off Fannette, the north shore). v1 reads the bed where the refracted ray
  // lands (src/water.js dBed, one fixed-point step); so does the column here: the depth under the crossing, then at
  // the refracted landing (two height reads), and the detail and the caustics at that landing. Looking down, the
  // landing is the hit point to within the refraction's shift.
  let tr0 = refract(-V, vec3f(0.0, 1.0, 0.0), 1.0 / NW);
  let run = tr0.xz / max(-tr0.y, 0.05);   // horizontal metres per metre of depth along the refracted view
  var dep = -p.y;
  var pb = p.xz;
  if (above) {
    let d0 = clamp(-bedHeightAt(sp, p.y), 0.05, 400.0);
    let q0 = sp + run * d0;
    dep = clamp(-bedHeightAt(q0, p.y), 0.05, 400.0);
    pb = sp + run * dep;
  }
  // the pixel's footprint on that bed: the drawn footprint scaled from the straight ray's length to the refracted path's
  // (the eye to the surface crossing, then the depth): the beam keeps the surface's stretch at a low angle, so the detail
  // ends where it did before, but it fades with the distance to the bed the eye sees, not along the lip the straight ray
  // passes (past a lip the straight ray's footprint was the far floor's, hundreds of metres on)
  let distHit = max(distance(F.cam.xyz, p), 1e-3);
  let fp = select(fpHit, fpHit * min(1.0, (distance(F.cam.xyz, vec3f(sp.x, 0.0, sp.y)) + dep) / distHit), above);
  // the slopes: the four cascades where the pixel could resolve the bed, else one (the 85 m tile) for the wave wobble of
  // the depth the optics see (the four taps on every bed pixel cost 2 ms a frame at 2560 × 1600 over the bay)
  let lod = log2(max(fp * 128.0 / 12.0, 1.0));
  let wNear0 = (1.0 - smoothstep(NEAR_BLUR * 0.3, NEAR_BLUR, fp)) * (1.0 - smoothstep(18.0, 24.0, dep)) * M.bed.w;
  var ss = vec3f(0.0, 0.0, 0.0005);
  let grad = -nBed.xz / max(nBed.y, 0.2);
  if (wNear0 > 0.0) { ss = surfaceSlope(sp, lod); }
  else if (dep < 30.0 && fp < 2.0 && dot(grad, grad) > 0.01) { let w1 = warpOf(sp.x, sp.y); ss = vec3f(textureSampleLevel(tWSlope, sSlope, (sp + w1) / F.water[1], 1, lod).xy, 0.0005); }   // the sway matters only where the bed slopes (a drop-off) and the pixel is fine enough to show it, not on the flat floor
  // A sealed viewing well has a flat interface. Keep the sun's rippling
  // caustics on the lakebed, but remove open-water distortion of the eye ray.
  if (above && M.grid.z > 0.0) {
    let delta = sp - M.bed.yz;
    let axis = M.bed2.yz;
    let local = vec2f(dot(delta, vec2f(-axis.y, axis.x)), dot(delta, axis));
    if (all(abs(local) < M.grid.zw)) { ss = vec3f(0.0); }
  }
  let sigma2 = ss.z;
  // the refracted view and sun (cosines from the vertical)
  let sinT = sqrt(max(1.0 - V.y * V.y, 0.0)) / NW; let tDown = sqrt(max(1.0 - sinT * sinT, 0.0025));
  let sunDownY = sqrt(max(1.0 - (1.0 - s.y * s.y) / (NW * NW), 0.01));
  let sunU = vec3f(s.x / NW, sunDownY, s.z / NW);
  // v1 reads the bed's depth where the view refracted through the rippled surface lands (src/water.js dBed: the full
  // normal, one fixed-point step), so the depth its column uses sways with the waves and a drop-off is never one crisp
  // line. The bed here is geometry: the same sway comes from the bed's own slope (the baked normal) along the shift the
  // full normal gives against the flat one
  var depOpt = min(dep, 60.0);
  if (ss.x != 0.0 || ss.y != 0.0) {
    let trF = refract(-V, normalize(vec3f(-ss.x, 1.0, -ss.y)), 1.0 / NW); let trZ = refract(-V, vec3f(0.0, 1.0, 0.0), 1.0 / NW);
    let shift = (trF.xz / max(-trF.y, 0.05) - trZ.xz / max(-trZ.y, 0.05)) * dep;
    depOpt = clamp(dep - dot(grad, shift), 0.05, 60.0);
  }
  // the detail the pixel can resolve: its footprint, widened by the blur a rough surface gives a bed dep m down
  let blur = fp + dep * sqrt(sigma2) * 0.15;
  let wNear = (1.0 - smoothstep(NEAR_BLUR * 0.3, NEAR_BLUR, blur)) * (1.0 - smoothstep(18.0, 24.0, dep)) * M.bed.w;
  // the bed's albedo under the column is v1's sand everywhere (src/water.js L1: BED.mean; M2's silt below 4–25 m made the
  // mid-depth bed dark, which is what cut the luminous band over the drop-off); the bake's own noise shade stays
  // (2026-12-02: held to ±BED_SHADE; at ±30 % the bake's classes under the water (a harbour's urban and wet cells, its broad noise) drew
  // dark blotches metres across through the shallows, read as round dark patches on the sand)
  let shade = clamp(A0 / mix(${$([.46,.43,.36])}, ${$([.2,.19,.16])}, smoothstep(4.0, 25.0, dep)), vec3f(${.92.toFixed(3)}), vec3f(${1.08.toFixed(3)}));
  // the bed's slope says where the shore is rocky (the boulders pack there) and where it is a sand flat (the head)
  var rocky = max(mix(BG_FLATS, 1.0, smoothstep(BG_ROCKY0, BG_ROCKY1, length(grad))), bedMoraine(pb) * ${N.moraine.k.toFixed(2)});   // the mouth's moraine
  // Zephyr Cove's sand shelf (ZC_BED's box): pale sand with a few stones, so the 1-6 m band reads turquoise; 1 everywhere else
  // (zcK: 1 inside the box, easing to exactly 0 over ZC_BED.edge m outside it, so no straight line shows in the water)
  let zcK = (1.0 - smoothstep(0.0, ${Y.edge.toFixed(1)}, max(max(${Y.x0.toFixed(1)} - pb.x, pb.x - ${Y.x1.toFixed(1)}), max(${Y.z0.toFixed(1)} - pb.y, pb.y - ${Y.z1.toFixed(1)}))));
  rocky = rocky * mix(1.0, ${Y.k.toFixed(2)}, zcK);
  // Patchy granite in the sand with a soft transition to the outer shelf.
  let shEdge = max(vec2f(${zt.x0.toFixed(1)}, ${zt.z0.toFixed(1)}) - pb, pb - vec2f(${zt.x1.toFixed(1)}, ${zt.z1.toFixed(1)}));
  let shWeight = 1.0 - smoothstep(-32.0, 32.0, max(shEdge.x, shEdge.y));
  if (shWeight > 0.) {
    let reef = .5 + .24*sin(pb.x*.132 + .9*sin(pb.y*.29)) + .21*sin(pb.y*.17 - pb.x*.069);
    rocky *= mix(1., ${zt.k.toFixed(2)} * (.22 + 1.38*smoothstep(.27,.71,reef)), shWeight);
  }
  // Tahoe City's shelf (its region's box): not the white granite sand of the east and west shores but darker silt, cobbles and
  // weed (the 2022 aerial and the photos from the water: olive-brown with darker weed patches and paler cobble, darker with depth),
  // so its shallows read blue-teal near the boat and Tahoe blue beyond; other shores keep the sand (tc is 0 there)
  let tc = cityShelf(pb);
  rocky *= 1.0 - tc;   // retain the silt, weed and small cobble detail underneath
  var tA = vec3f(0.0);
  if (tc > 0.0) {
    let wv = smoothstep(0.3, 0.7, (sin(pb.x * 0.043 + 0.7) * sin(pb.y * 0.051 - 1.1) + sin((pb.x - pb.y) * 0.029 + 0.4) * 0.6) * 0.3 + 0.5);
    let cb = smoothstep(0.55, 0.8, (sin(pb.x * 0.11 + 2.3) * sin(pb.y * 0.13 + 0.9)) * 0.5 + 0.5);
    tA = mix(${$(Q.silt)}, ${$(Q.weed)}, wv * ${Q.weedShare.toFixed(2)});
    tA = mix(tA, ${$(Q.cobble)}, cb * (1.0 - wv) * ${Q.cobbleShare.toFixed(2)});
    tA *= mix(1.0, ${Q.deepK.toFixed(2)}, smoothstep(${Q.deep[0].toFixed(1)}, ${Q.deep[1].toFixed(1)}, depOpt));
  }
  let tcK = tc * smoothstep(${Q.sand[0].toFixed(1)}, ${Q.sand[1].toFixed(1)}, depOpt);   // the sand band along the shore keeps its turquoise (the aerial's bright 100-200 m strip off Commons and the marina)
  let aMean = mix(bedMeanAlbedo(depOpt, rocky), tA, tcK);   // (Tahoe City's darker bed: the plain column and the detail alike)
  // the big stones resolve farther than the sand's small detail (BG_BLUR: a 3 m stone is still a few pixels); a phone: wNear
  var wDet = wNear;
  if (BED_BIG && M.bed.x > 0.5) { wDet = max(wNear, (1.0 - smoothstep(BG_BLUR * 0.35, BG_BLUR, blur)) * (1.0 - smoothstep(BG_D1 - 1.0, BG_D1 + 2.0, dep)) * M.bed.w); }
  var albedo = aMean * shade;
  var dirF = 1.0; var amb = 1.0; var dEff = depOpt; var rockM = 0.0; var caust = 1.0;
  var pd = pb;
  if (wDet > 0.0) {
    // the detail's bed point: the view refracted through the calmed normal (the slope x WOBBLE) against the flat one
    let nW = normalize(vec3f(-ss.x * WOBBLE, 1.0, -ss.y * WOBBLE));
    let trW = refract(-V, nW, 1.0 / NW);
    pd = pb + (trW.xz / max(-trW.y, 0.05) - run) * dep;
    let fade = exp(-dep * ISCAT / tDown);
    let fadeBig = sqrt(fade);
    let patchy = smoothstep(0.25, 0.75, (sin(pd.x * 0.021 + 1.3) * sin(pd.y * 0.017 - 0.4) + sin((pd.x + pd.y) * 0.013 + 2.1)) * 0.25 + 0.5);
    var bo: BL;
    if (BED_BIG && M.bed.x > 0.5) {
      // four packed layers (BIG), the highest dome wins where they meet; patchy thins them only a little (the photos' fields are dense)
      // none on the cove's sand shelf (zcK): thinned there, the sets left lone flat dark domes on the pale sand that read as rays
      let dk = rocky * (patchy * BG_PATCHY + 1.0 - BG_PATCHY) * bigDepthK(dep) * (1.0 - zcK);
      let b1 = bigLayer(pd, BG_CELL1, BG_R01, BG_R11, BG_FLAT1, BG_SALT1, BG_DENS1 * dk, sunU, blur, dep);
      var b2 = BL(0.0, 0.0, vec3f(0.0, 1.0, 0.0), 0.0, 0.0, 0.0, 1.0);
      if (blur < BG_BLUR2) { b2 = bigLayer(pd, BG_CELL2, BG_R02, BG_R12, BG_FLAT2, BG_SALT2, BG_DENS2 * dk * (1.0 - smoothstep(BG_BLUR2 * 0.6, BG_BLUR2, blur)), sunU, blur, dep); }
      var b3 = BL(0.0, 0.0, vec3f(0.0, 1.0, 0.0), 0.0, 0.0, 0.0, 1.0);
      var b4 = BL(0.0, 0.0, vec3f(0.0, 1.0, 0.0), 0.0, 0.0, 0.0, 1.0);
      if (blur < BG_BLUR3) {
        let f3 = BG_DENS3 * dk * (1.0 - smoothstep(BG_BLUR3 * 0.6, BG_BLUR3, blur));
        b3 = bigLayer(pd, BG_CELL3, BG_R03, BG_R13, BG_FLAT3, BG_SALT3, f3, sunU, blur, dep);
        b4 = bigLayer(pd, BG_CELL4, BG_R04, BG_R14, BG_FLAT4, BG_SALT4, f3 * BG_DENS4, sunU, blur, dep);
        let m3 = max(b3.m, b4.m); let s3 = max(b3.shadeC * (1.0 - b4.m), b4.shadeC * (1.0 - b3.m)); let c3 = max(b3.contact * (1.0 - b4.m), b4.contact * (1.0 - b3.m));
        if (b4.h > b3.h) { b3 = b4; }
        b3.m = m3; b3.shadeC = s3; b3.contact = c3;   // the third and fourth sets as one (the higher dome's shape)
      }
      if (b1.h >= b2.h) { bo = b1; } else { bo = b2; }
      let m12 = max(b1.m, b2.m);
      let sh12 = max(b1.shadeC * (1.0 - b2.m), b2.shadeC * (1.0 - b1.m)); let ct12 = max(b1.contact * (1.0 - b2.m), b2.contact * (1.0 - b1.m));
      if (b3.h > bo.h) { bo = b3; }
      bo.m = max(m12, b3.m);
      bo.shadeC = max(sh12 * (1.0 - b3.m), b3.shadeC * (1.0 - m12));
      bo.contact = max(ct12 * (1.0 - b3.m), b3.contact * (1.0 - m12));
    } else {
      let dB = BO_DENS * (1.0 - tc) * (patchy * 0.5 + 0.5) * (1.0 - smoothstep(BO_D0, BO_D1, dep));
      bo = bedLayer(pd, BO_CELL, BO_R0, BO_R1, BO_FLAT, true, 3.7, dB, sunU, 0.0, 1.0);
    }
    var sandA = BSAND; var nSand = vec3f(0.0, 1.0, 0.0);
    var co = BL(0.0, 0.0, vec3f(0.0, 1.0, 0.0), 0.0, 0.0, 0.0, 1.0);
    if (wNear > 0.0) {
      let dC = 0.5 * (patchy * 0.6 + 0.4) * (1.0 - smoothstep(CO_D0, CO_D1, dep)) * (1.0 - bo.m) * (1.0 - smoothstep(0.04, 0.12, blur)) * mix(1.0, ${Y.k.toFixed(2)}, zcK);   // (the cove's sand: few cobbles at the waterline)
      if (blur < 0.12 && M.bed2.x > 0.5) { co = bedLayer(pd, CO_CELL, CO_R0, CO_R1, CO_FLAT, false, 11.9, dC, sunU, 0.0, 1.0); }   // the cobbles only where the pixel can show them (dC is 0 past this blur anyway)
      // sand: a tonal drift and small wave ripples in patches in the wave-washed shallows (two sets on a domain warp)
      let dn = vnoise(pd * 0.3 + vec2f(7.7, 3.1)) * 2.0 - 1.0;
      let drift = dn * 0.12 + 1.0;
      let wq = pd * RP_WS;
      let warp = vec2f(vnoise(wq + vec2f(1.7, 9.2)), vnoise(wq + vec2f(5.3, 2.8))) * 2.0 - 1.0;
      let lead = smoothstep(-0.25, 0.25, vnoise(wq * 0.5 + vec2f(3.3, 7.1)) * 2.0 - 1.0);
      let pw = pd + warp * RP_WARP;
      let d1 = vec2f(0.8, 0.6); let d2 = vec2f(0.8 * cos(RP_TURN) - 0.6 * sin(RP_TURN), 0.8 * sin(RP_TURN) + 0.6 * cos(RP_TURN));
      let ph1 = dot(pw, d1) * (2.0 * PI / RP_L0); let ph2 = dot(pw, d2) * (2.0 * PI / RP_L1) + warp.y * 2.5;
      let rippleFoot = blur;
      let aa1 = 1.0 - smoothstep(0.2 * RP_L0, 0.45 * RP_L0, rippleFoot); let aa2 = 1.0 - smoothstep(0.2 * RP_L1, 0.45 * RP_L1, rippleFoot);
      let ampR = smoothstep(-0.05, 0.3, dn) * (1.0 - smoothstep(RP_D0, RP_D1, dep));
      let hR = mix(sin(ph1) * aa1, sin(ph2) * aa2, lead) * ampR;
      let gR = mix(d1 * (cos(ph1) * aa1), d2 * (cos(ph2) * aa2), lead) * (ampR * RP_TILT);
      // past the sand's own detail (the big stones' far band) the sand eases to its plain tone
      nSand = normalize(vec3f(gR.x * wNear, 1.0, gR.y * wNear));
      sandA = BSAND * mix(1.0, drift * (hR * RP_ALB + 1.0), wNear);
    }
    var a = sandA; if (bo.m > 0.0) { a = mix(sandA, rockAlbedo(pd, bo, blur, dep), bo.m); } var nB = mix(nSand, bo.n, bo.m); var hB = bo.h;
    var shadeC = bo.shadeC; var contact = bo.contact; var rm = bo.m;
    if (co.m > 0.0) { a = mix(a, rockAlbedo(pd, co, blur, dep), co.m); } nB = mix(nB, co.n, co.m); hB = max(hB, co.h);
    shadeC = max(shadeC, co.shadeC); contact = max(contact, co.contact); rm = max(rm, co.m);
    // sparse dark rock: ragged outcrops of weathered granite on the rocky shore (three octaves of value noise through a narrow
    // threshold: torn edges at every scale, never a disc), under the stones (the stones lie on it)
    if (rocky > 0.3) {
      let on = vnoise(pd * ${Z.scale.toFixed(3)}) * 0.6 + vnoise(pd * ${(Z.scale*4.3).toFixed(3)} + vec2f(3.1, 7.7)) * 0.28 + vnoise(pd * ${(Z.scale*17).toFixed(3)} + vec2f(9.2, 1.4)) * 0.12;
      let oc = smoothstep(${Z.on[0].toFixed(3)}, ${Z.on[1].toFixed(3)}, on) * smoothstep(0.3, 0.8, rocky) * (1.0 - smoothstep(${Z.depth[0].toFixed(1)}, ${Z.depth[1].toFixed(1)}, dep)) * (1.0 - bo.m);
      a = mix(a, PL_MOSSD * ${Z.dark.toFixed(2)} + PL_PALE * 0.12, oc * wNear);
    }
    rockM = rm;
    // the baked bed's own tone (sand to silt with depth, its noise) carries the sand's colour: the bed's mean x the bake's shade
    // a shelf block keeps its own tone through the scatter (washed to the bed's mean, only its shadow line was left: an outline)
    albedo = mix(aMean * shade, a * shade, mix(fade, max(fadeBig, select(0.0, 0.8, bo.tone >= 2.0)), rm));
    if (tcK > 0.0) { albedo = mix(albedo, mix(aMean * shade, a * (tA / BMEAN) * shade, mix(fade, fadeBig, rm)), tcK); }   // Tahoe City: the near detail in its darker bed's tone too
    let nn = normalize(nB); let lambert = max(dot(nn, sunU), 0.0) / sunDownY;
    dirF = mix(1.0, lambert * (1.0 - shadeC * 0.85), fadeBig);
    amb = mix(1.0, (1.0 - contact * 0.45) * mix(1.0, nn.y * 0.65 + 0.35, rm), fadeBig);
    dEff = max(depOpt - hB * fade, 0.05);
  }
  albedo *= mix(1.0, ${Y.pale.toFixed(2)}, zcK);   // the cove's pale decomposed-granite sand (ZC_BED.pale); 1 everywhere else
  // v1's column (src/water.js L1 / clarity-optics bodyRadiance): the path down the refracted sun and up the refracted
  // view, Beer–Lambert per channel, the bed's light × T plus the water's own backscatter R∞ × (1 − T)
  // v1 blends the detailed bed into the plain column by wNear (clarity.js: mix(legacy, nearCol, wNear)); without that
  // blend the detail's edge (a screen-space contour of the footprint) drew as a straight line across the shallows
  // ultra M2: the sun's caustics, splatted from the 12 m cascade (render/caustics.js, Ultra-Water's area-ratio method):
  // the light at the bed point the eye sees (the detail's wobbled point where the bed resolves, eased by wNear), at its
  // depth, blurred to the pixel's footprint and the sun disc's spread; none with the sun down, soft at a low sun, eased in
  // over the first 1.5 m and out past 10 m, its contrast fading as the bed's image does (the path up to the eye)
  let ck = causticStrength(dEff, s.y) * M.bed2.w;
  // Sample the shadow where sunlight enters the water. As the column
  // deepens, scattered light fills in the sharp edge of a terrain shadow.
  let entry = solarEntry(mix(pb, pd, wDet), dEff, sunU);
  let visible = shadowAt1(entry);
  let beam = bedLightAt(incomingSun, incomingSky, s.y, visible);
  let fill = (1.0 - visible) * (.16 + .70 * (1.0 - exp(-dEff * .125)));
  let irradiance = BedLight(beam.total + fill * incomingSun, beam.direct);
  let E = irradiance.total; let Esun = irradiance.direct; let Esky = E - Esun;
  if (ck > 0.0) {
    caust = mix(1.0, waveCaustic(entry, dEff, blur), ck * exp(-dEff * ISCAT / tDown));
  }
  let pathP = depOpt / max(tDown, 0.05) + depOpt / max(sunDownY, 0.1);
  let TP = exp(-WK * pathP);
  // the plain column's bed: v1's sand over the shelf, M2's silt past it (2026-11-13: the water past the shelf is v2's
  // navy as at 35b4b692; round 2's constant sand lifted a 20–40 m bed's transmitted light into a blue that read "not
  // real"); the ease starts inside the shelf tint's end so no step sits between the two
  let aPlain = mix(aMean, BSILT, smoothstep(SILT_M0, SILT_M1, depOpt));
  let plain = WUP / PI * ((Esky + Esun * caust) * aPlain * shade * TP + E * RINF * (1.0 - TP));
  let pathE = dEff / max(tDown, 0.05) + dEff / max(sunDownY, 0.1);
  let TE = exp(-WK * pathE);
  let bedLight = Esky * amb + Esun * dirF * caust;
  let up = mix(plain, WUP / PI * (bedLight * albedo * TE + E * RINF * (1.0 - TE)), wDet);
  // v1's body tint by bed depth (src/water.js WATER_LOOK: shelf (0.62, 1.85, 1.12) → deep (0.5, 2.6, 3.2) over 6–16 m),
  // taken relative to its deep value, so the shelf and the drop-off take v1's emerald-to-blue turn and the deep body
  // stays v2's own navy, with no seam: the ratio is 1 from 16 m down (2026-11-13: no tint past the shelf)
  // fix(v2) frame look: past the shelf the column is never brighter than M2 drew it under v1's camera, as the water's surface
  // (sim/exposure.js waterKeep, F.look.x), over the shelf tint's own 6–16 m: the shelf takes the frame's exposure, the navy stays
  return up * mix(mix(TINT_SHELF, vec3f(1.0), clamp(F.night.x, 0.0, 1.0)), vec3f(select(1.0, F.look.x, F.look.x > 0.0)), smoothstep(TINT_M0, TINT_M1, depOpt));
}`;en();export{De as $,Ye as A,Ke as B,H as C,r as Ct,ot as D,_t as E,Ue as F,z as G,R as H,B as I,P as J,L as K,He as L,Je as M,V as N,at as O,Ve as P,N as Q,Qe as R,vt as S,t as St,gt as T,Ie as U,qe as V,Be as W,Ae as X,Ne as Y,we as Z,yt as _,C as _t,Wt as a,h as at,Tt as b,de as bt,Kt as c,O as ct,q as d,fe as dt,ke as et,Rt as f,ce as ft,K as g,ne as gt,Ft as h,oe as ht,Qt as i,_ as it,Xe as j,dt as k,Yt as l,E as lt,It as m,D as mt,Xt as n,ge as nt,X as o,b as ot,kt as p,pe as pt,Me as q,$t as r,Ce as rt,Jt as s,k as st,Zt as t,A as tt,en as u,T as ut,St as v,se as vt,ht as w,e as wt,Et as x,n as xt,bt as y,te as yt,$e as z};