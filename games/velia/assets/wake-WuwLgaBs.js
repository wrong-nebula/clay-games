import{a as e}from"./math-CNYu5XaC.js";import{t}from"./dims-DYjUwsKq.js";import{u as n}from"./water-spectrum-OysKleic.js";import{d as r,f as i,o as a,u as o}from"./knockdownFx-CxRjAPpi.js";import{X as s}from"./kayaks-IH-9bx_A.js";import{n as c,o as l,t as u}from"./sky-gQhDnwh9.js";import{t as d}from"./rng-CjMInbdP.js";var f=.25,p=Object.freeze({foamS:6,roughS:14,bwl:.86,amp:1,rc:.8,r0:.6,bowGain:1,kelvinExtentM:128,foamExtentM:256,spreadM2s:.09,core:.27,roughCore:.35,edgeM:.2,maxSegM:12,helmM:1.2}),m=Object.freeze({full:{kelvin:256,foam:512},phone:{kelvin:192,foam:384}}),h=Object.freeze({bollardN:1450,ahead:1.2,astern:-1.5,disc:[.5,1.4],foamBase:.5,foamSpan:.16,vBoost:.9});function g(e){let t=Math.min(1,Math.abs(e.thrust??0)/h.bollardN)*+((e.engineRpm??0)>0),n=Math.sqrt(t);return{prop:t>.02?.35+.65*n:0,aft:(e.thrust??0)>=0?h.ahead:h.astern,churn:n}}var _=(e,t=p.amp)=>t*(Math.max(e,0)/3)**2*(e>.6),v=t=>e(.6,3,t);function y({length:e=7.26,beam:t=3.15,trailN:n=96,dt:r=f}={}){let i=new Float64Array(n),a=new Float64Array(n),o=new Float64Array(n).fill(-1e9),s=new Float32Array(n),c=new Float32Array(n),l=new Float32Array(n).fill(-1),u=new Float32Array(n),d=new Float32Array(n),m=new Float32Array(n),y=0,b=0,x=0,S=!1,C=0,w={x:0,z:0,fx:0,fz:-1,speed:0,heel:0,prop:0,aft:h.ahead,rudder:0,churn:0};function T(t,r,f,p,g){i[y]=t-f*e*.5,a[y]=r-p*e*.5,o[y]=x,s[y]=_(g)*(1+h.vBoost*w.churn),c[y]=f,l[y]=p,u[y]=g,d[y]=w.prop,m[y]=w.aft,y=(y+1)%n,C=Math.min(n,C+1)}return{length:e,beam:t,trailN:n,dt:r,get t(){return x},get live(){return S},get count(){return C},boat:w,update(e,t,n){let i=Math.max(t.u??0,0),a=t.heading??0,o=Math.sin(a),s=-Math.cos(a);n=Math.max(n,1e-4);let c=g(t);w.prop=c.prop,w.aft=c.aft,w.churn=c.churn,x+=n,b+=n,b>=r&&(b-=r,T(t.x,t.z,o,s,i)),w.x=t.x,w.z=t.z,w.fx=o,w.fz=s,w.speed=i,w.heel=t.heel??0,w.rudder=t.rudderAngle??0,S=!0},reset(){o.fill(-1e9),s.fill(0),d.fill(0),y=0,b=0,C=0,S=!1},pack(f,g=w.x,_=w.z,b=null){let T=-p.helmM*Math.sin(w.rudder)*v(w.speed),E=w.x-w.fx*e*.5-w.fz*T,D=w.z-w.fz*e*.5+w.fx*T,O=0,k=1/0,A=1/0,j=-1/0,M=-1/0,N=1/0,P=1/0,F=-1/0,ee=-1/0,I=(e,t,n,r,i,a,o,s=0,c=0)=>{let l=O*12,u=e-g,d=t-_;if(f[l]=u,f[l+1]=d,f[l+2]=n,f[l+3]=r,f[l+4]=i,f[l+5]=a,f[l+6]=o,f[l+7]=v(o),f[l+8]=s,f[l+9]=c,f[l+10]=0,f[l+11]=0,s>0){let e=u-i*c,t=d-a*c;e<N&&(N=e),e>F&&(F=e),t<P&&(P=t),t>ee&&(ee=t)}u<k&&(k=u),u>j&&(j=u),d<A&&(A=d),d>M&&(M=d),O++};if(!S)return b&&(b[0]=b[1]=b[2]=b[3]=0),0;I(E,D,0,0,w.fx,w.fz,w.speed,w.prop,w.aft);for(let e=1;e<=C;e++){let t=(y-e+n)%n;I(i[t],a[t],x-o[t],s[t],c[t],l[t],u[t],d[t],m[t])}if(b){let e=t*p.roughCore+3*Math.sqrt(p.edgeM*p.edgeM+p.spreadM2s*n*r)+.5;if(b[0]=k-e,b[1]=A-e,b[2]=j+e,b[3]=M+e,F>=N){let e=h.disc[1]+.1;b[0]=Math.min(b[0],N-e),b[1]=Math.min(b[1],P-e),b[2]=Math.max(b[2],F+e),b[3]=Math.max(b[3],ee+e)}}return O}}}function b({maxJumpM:e=p.maxSegM}={}){let t=0,n=0,r=0,i=-1,a=0,o=0,s=!1,c=[0,0];return{step(l,u,d,f){let p=l-t,m=u-n;return!s||!(Math.hypot(p,m)<=e)?(a=l*d+u*f,o=-l*f+u*d,s=!0):(a+=p*d+m*f,o+=-p*f+m*d),t=l,n=u,r=d,i=f,c[0]=a,c[1]=o,c},at(e,s){let c=e-t,l=s-n;return[c*r+l*i+a,-c*i+l*r+o]},reset(){s=!1}}}var x=8192;function S({maxJumpM:e=p.maxSegM,wrapM:t=x}={}){let n=0,r=0,i=0,a=!1;return{step(o,s,c,l){let u=o-n,d=s-r;return a&&Math.hypot(u,d)<=e&&(i+=u*c+d*l,Math.abs(i)>t/2&&(i-=t*Math.round(i/t))),n=o,r=s,a=!0,i},get s(){return i}}}var C=Object.freeze({dragS:.3,deckWind:(1.5/10)**.14,slamRate:700,surfRate:90,slamLife:[.8,.5],surfLife:[.45,.3],slamUp:[4,2.6],slamSize:1.6}),w=Object.freeze({railRate:70,railLife:[.35,.3],railOut:[.5,.9],railUp:[.6,1],railAlong:[-.18,.22],bowRate:60,bowOn:1.5,bowSpan:3,bowLife:[.6,.4],bowUp:[2.4,1.4]}),T=Object.freeze({width:[.06,.12],railRate:700,railLife:[.55,.5],railOut:[.9,1.8],railUp:[1.4,2.4],railAlong:[-.46,.44],slapRate:450,slapLife:[.6,.5],slapUp:[1.6,2.6],boomY:1.75,boomZ:.55,boomL:3.3,rateGain:2.5}),E=Object.freeze({width:[.02,.055],slamWidth:[.03,.065],sheetGrow:2.2,sheetT:.3,blurS:.025,capW:.008,capL:.25,near:[.6,1.6],alpha:.9,minSpread:.45,spread:4,amb:.85,glint:1.6,glintPow:6});function D({length:t=7.26,beam:n=3.15,count:s=640,seed:c=1,look:l=E}={}){let u=d(c*7919+13),f=d(c*104729+7),p=new Float32Array(s*3),m=new Float32Array(s),h=new Float32Array(s),g=new Float32Array(s*3),_=new Float32Array(s*3),v=new Float32Array(s).fill(1e9),y=new Float32Array(s).fill(1),b=new Float32Array(s).fill(1),x=new Uint8Array(s),S=new Float32Array(s),D=new Float32Array(s).fill(1),O=0,k=0,A=0,j=0,M=0,N=0,P=0,F=0,ee=null,I=null,L=0,R=0,z=[0,0,0],B={core:{pos:p,rel:g,size:m,alpha:h,age:v,life:y,big:b,count:s},gain:{rail:1,bow:1,kd:1,gust:0},fed:{rail:0,bow:0,kdRail:0,kdSlap:0},get alive(){return L},get version(){return R},update(c,d={heave:0,pitch:0},E=1/60){let V=Math.max(c.u??0,0),H=c.heading,U=Math.sin(H),W=-Math.cos(H),G=-W,K=U,te=ee===null?0:(d.pitch-ee)/Math.max(E,1e-4);ee=d.pitch;let ne=Math.max(0,-te)*6,re=90*Math.min(1,Math.max(0,(V-7.7)/1.5))+120*Math.min(1,Math.max(0,ne-2)/4),ie=c.slam??0,ae=c.surf??0;k+=re*E,A+=C.slamRate*ie*E,j+=C.surfRate*ae*E;let oe=(c.heel??0)+(d.roll??0),q=oe<0?-1:1,J=i(c.sog??V),se=B.gain.rail,Y=B.gain.bow,ce=w,X=a(oe);if(se>0?M+=ce.railRate*se*r(oe)*J*E:M=0,Y>0){let t=Math.min(1,Math.max(0,ne-ce.bowOn)/ce.bowSpan),n=B.gain.gust>0&&X===0?Math.min(1,B.gain.gust)*i(V)*e(0,.045,d.bowRel??0)*e(.03,.32,d.bowRelVel??0):0;N+=ce.bowRate*Y*Math.max(t*J,n)*o(oe)*E}else N=0;let le=B.gain.kd,Z=T,Q=Math.abs(oe),ue=I===null?0:(Q-I)/Math.max(E,1e-4);I=Q;let de=0;if(le>0&&X>0){let e=1+Z.rateGain*Math.min(1,Math.max(0,ue)/.6);P+=Z.railRate*le*X*e*E;let t=Math.abs(c.boomAngle??.5),n=Math.sin(t)*Z.boomL,r=Z.boomZ+Math.cos(t)*Z.boomL,i=(d.heave??0)+Z.boomY*Math.cos(Q)-n*Math.sin(Q),a=Z.boomY*Math.sin(Q)+n*Math.cos(Q);i<.15?(de=Math.min(1,(.15-i)/.6),z[0]=c.x-U*r+G*q*a,z[1]=(d.heave??0)+.05,z[2]=c.z-W*r+K*q*a,F+=Z.slapRate*le*de*e*E):F=0}else P=0,F=0;let fe=(d.heave??0)+Math.sin(d.pitch??0)*t*.42,$=e=>{let r=O;O=(O+1)%s;let i=u()<.5?-1:1,a=t*(e===1?.4+.06*u():.36+.08*u()),o=n*.5*.86*Math.sqrt(1-a/(t*.5))+.1;p[3*r]=c.x+U*a+G*i*o,p[3*r+1]=fe+.1,p[3*r+2]=c.z+W*a+K*i*o;let m,h,g;if(e===3){let i=t*(w.railAlong[0]+(w.railAlong[1]-w.railAlong[0])*u()),a=n*.5;p[3*r]=c.x+U*i+G*q*a,p[3*r+1]=(d.heave??0)+.05,p[3*r+2]=c.z+W*i+K*q*a;let o=w.railOut[0]+w.railOut[1]*u(),s=w.railUp[0]+w.railUp[1]*u(),m=V*(.45+.2*u());_[3*r]=G*q*o+U*m,_[3*r+1]=s,_[3*r+2]=K*q*o+W*m,v[r]=0,y[r]=w.railLife[0]+w.railLife[1]*u(),b[r]=1,x[r]=e,S[r]=l.width[0]+(l.width[1]-l.width[0])*f(),D[r]=.35+.45*f();return}if(e===5){let i=t*(T.railAlong[0]+(T.railAlong[1]-T.railAlong[0])*u()),a=n*.5*(.75+.25*Math.sqrt(Math.max(0,1-(2*i/t)**2)));p[3*r]=c.x+U*i+G*q*a,p[3*r+1]=(d.heave??0)+.08,p[3*r+2]=c.z+W*i+K*q*a;let o=T.railOut[0]+T.railOut[1]*u(),s=T.railUp[0]+T.railUp[1]*u(),l=V*(.3+.3*u());_[3*r]=G*q*o+U*l,_[3*r+1]=s,_[3*r+2]=K*q*o+W*l,v[r]=0,y[r]=T.railLife[0]+T.railLife[1]*u(),b[r]=1.3,x[r]=e,S[r]=T.width[0]+(T.width[1]-T.width[0])*f(),D[r]=.6+.4*f();return}if(e===6){let t=u();p[3*r]=z[0]+(c.x-z[0])*.55*t+(u()-.5)*.6,p[3*r+1]=z[1],p[3*r+2]=z[2]+(c.z-z[2])*.55*t+(u()-.5)*.6;let n=.5+1.4*u(),i=T.slapUp[0]+T.slapUp[1]*u(),a=V*.2;_[3*r]=G*q*n+U*a,_[3*r+1]=i,_[3*r+2]=K*q*n+W*a,v[r]=0,y[r]=T.slapLife[0]+T.slapLife[1]*u(),b[r]=1.4,x[r]=e,S[r]=T.width[0]+(T.width[1]-T.width[0])*f(),D[r]=.6+.4*f();return}if(e===4){let i=t*(.4+.06*u()),a=n*.5*.86*Math.sqrt(1-i/(t*.5))+.1;p[3*r]=c.x+U*i-G*q*a,p[3*r+1]=fe+.1,p[3*r+2]=c.z+W*i-K*q*a;let o=.4+.8*u(),s=w.bowUp[0]+w.bowUp[1]*u(),d=V*(.75+.15*u());_[3*r]=-G*q*o+U*d,_[3*r+1]=s,_[3*r+2]=-K*q*o+W*d,v[r]=0,y[r]=w.bowLife[0]+w.bowLife[1]*u(),b[r]=1,x[r]=e,S[r]=l.width[0]+(l.width[1]-l.width[0])*f(),D[r]=.45+.55*f();return}e===1?(m=(.8+1.6*u())*(.6+.4*ie),h=(C.slamUp[0]+C.slamUp[1]*u())*(.7+.3*ie),g=V):e===2?(m=(1.5+1.5*u())*Math.min(1.5,V/3),h=(.8+1.2*u())*ae,g=V*.6):(m=(1.2+1.8*u())*Math.min(1.5,V/2.5),h=(1.5+2*u())*Math.min(1.5,V/2.5)*(1+.5*ne),g=V*.35),_[3*r]=G*i*m+U*g,_[3*r+1]=h,_[3*r+2]=K*i*m+W*g;let E=e===1?C.slamLife:e===2?C.surfLife:[.35,.3];v[r]=0,y[r]=E[0]+E[1]*u(),b[r]=e===1?C.slamSize:1,x[r]=e;let k=e===1?l.slamWidth:l.width;S[r]=k[0]+(k[1]-k[0])*f(),D[r]=.45+.55*f()};for(;k>=1;)--k,$(0);for(;A>=1;)--A,$(1);for(;j>=1;)--j,$(2);for(;M>=1;)--M,$(3),B.fed.rail++;for(;N>=1;)--N,$(4),B.fed.bow++;for(;P>=1;)--P,$(5),B.fed.kdRail++;for(;F>=1;)--F,$(6),B.fed.kdSlap++;let pe=c.trueWind??{speed:0,angle:0},me=H+pe.angle+Math.PI,he=pe.speed*C.deckWind,ge=Math.sin(me)*he,_e=-Math.cos(me)*he,ve=1-Math.exp(-E/C.dragS),ye=Math.sin(H)*V,be=-Math.cos(H)*V,xe=0;for(let e=0;e<s;e++){if(v[e]>=1e8)continue;v[e]+=E;let t=v[e]/y[e];if(t>=1){h[e]=0,m[e]=0;continue}_[3*e+1]-=9.81*E,_[3*e]+=(ge-_[3*e])*ve,_[3*e+2]+=(_e-_[3*e+2])*ve,_[3*e+1]*=1-.6*E;for(let t=0;t<3;t++)p[3*e+t]+=_[3*e+t]*E;if(p[3*e+1]<-.05){v[e]=y[e],h[e]=0,m[e]=0;continue}let n=x[e]===1?1+(l.sheetGrow-1)*Math.max(0,1-t/l.sheetT):1;m[e]=S[e]*n,h[e]=l.alpha*D[e]*(1-t)*Math.min(1,t*10)/Math.sqrt(n),g[3*e]=_[3*e]-ye,g[3*e+1]=_[3*e+1],g[3*e+2]=_[3*e+2]-be,xe++}(xe||L)&&R++,L=xe}};return B}var O=Object.freeze({n:24,inset:.97,coaming:.14,keelY:-2});function k(e=t,n=O.n){let r=s(e),i=r.P,a=[];for(let e=0;e<n;e++){let t=i.yTransom+(i.yStem-i.yTransom)*(e/(n-1));a.push([-t,Math.max(0,r.halfBeamSheer(t)),r.sheer(t),Math.max(0,r.halfBeamWl(t)),Math.min(-.05,r.keel(t))])}return{z0:-i.yStem,z1:-i.yTransom,rows:a.reverse()}}function A(e=k()){let t=e.rows.length;return`const HM_N = ${t}u; const HM_Z0 = ${e.z0.toFixed(4)}; const HM_Z1 = ${e.z1.toFixed(4)};
const HM_B = array<f32, ${t}>(${e.rows.map(e=>e[1].toFixed(4)).join(`, `)});
const HM_S = array<f32, ${t}>(${e.rows.map(e=>e[2].toFixed(4)).join(`, `)});
const HM_W = array<f32, ${t}>(${e.rows.map(e=>e[3].toFixed(4)).join(`, `)});
const HM_K = array<f32, ${t}>(${e.rows.map(e=>e[4].toFixed(4)).join(`, `)});
fn hullLocal(p: vec3f, boat: vec4f, hull: vec4f) -> vec3f {
  let q = vec3f(p.x - boat.x, p.y - hull.y, p.z - boat.y);
  let x1 = q.x * -boat.w + q.z * boat.z; let z1 = -(q.x * boat.z + q.z * boat.w); let y1 = q.y;
  let cp = cos(hull.z); let sp = sin(hull.z); let y2 = y1 * cp + z1 * sp; let z2 = -y1 * sp + z1 * cp;
  let ch = cos(hull.x); let sh = sin(hull.x);
  return vec3f(x1 * ch - y2 * sh, x1 * sh + y2 * ch, z2);
}
fn inHullEnv(l: vec3f) -> bool {
  if (l.z < HM_Z0 || l.z > HM_Z1 || l.y < ${O.keelY.toFixed(2)}) { return false; }
  let u = clamp((l.z - HM_Z0) / (HM_Z1 - HM_Z0), 0.0, 1.0) * f32(HM_N - 1u);
  let i = min(u32(floor(u)), HM_N - 2u); let f = u - f32(i);
  var tb = HM_B; var ts = HM_S; var tw = HM_W; var tk = HM_K;   // function-scope copies: indexed at run time
  let hb = mix(tb[i], tb[i + 1u], f); let sh = mix(ts[i], ts[i + 1u], f); let hw = mix(tw[i], tw[i + 1u], f); let kd = mix(tk[i], tk[i + 1u], f);
  if (l.y >= sh + ${O.coaming.toFixed(3)}) { return false; }
  let y = min(l.y, sh); let q = y / kd;
  let half = select(hw * sqrt(max(0.0, 1.0 - q * q)), hw + (hb - hw) * min(1.0, y / max(sh, 1e-3)), y >= 0.0);
  return abs(l.x) < half * ${O.inset.toFixed(3)};
}`}var j=.8,M=[26e-5,88e-5,8e-4],N=Object.freeze([0,n(5),n(.9),n(.2)]),P=Object.freeze([.6,2]),F=Object.freeze({albedo:.9,shade:[.8,.25],thr:[.47,.4],cut:[.45,.6]}),ee=44,I=Object.freeze({fwd:[.2,.4],aftM:6,width:[.3,1.1],streak:[3.2,.5],speck:[9,2.2],gain:.85}),L=Object.freeze({start:.22,angle:.22,aftM:3,width:[.14,.4],speed:[1.6,3.2],windward:.12,streak:[2.4,.9],lace:[6,15],air:.08,gain:.75}),R=Object.freeze({full:.7}),z=Object.freeze({speed:Object.freeze([.6,1.3]),gain:.42,width:Object.freeze([.4,.14]),aft:.26,streak:Object.freeze([6.5,1.1])}),B=globalThis.GPUBufferUsage??{COPY_DST:8,UNIFORM:64,STORAGE:128};globalThis.GPUTextureUsage;var V=globalThis.GPUShaderStage??{VERTEX:1,FRAGMENT:2,COMPUTE:4},H=`struct WakeU { kc: vec4f, fc: vec4f, boat: vec4f, dims: vec4f, knobs: vec4f, box: vec4f, lee: vec4f, cr: vec4f, cr2: vec4f, vs: vec4f, lane: vec4f }
// kc: the Kelvin map's centre (x, z, relative to the boat), its extent m, 1 on; fc: the foam map's centre, extent, the
// point count; boat: world x, z, the heading's fx, fz; dims: speed m/s, the waterline length, the beam, the distance she has moved
// through the water (v2/sim/wake.js createTravel: the slow lace's, the peel's and the lee lanes' water frame);
// knobs: rc, r0, the bow's gain, the trail's dt; box: the strip's box relative to the boat (x0, z0, x1, z1); lee: the speed
// feel's lee foam (strength, wet, side ±1, spare);
// cr: Tessie's creature map (render/tessie.js writes it after the wake's two maps, desktop only): its
// world corner x0, z0, its extent m, 1 on (0: never read); cr2: the hull's drawn heel, heave, pitch, 1 on (K2: the water kept
// out of the hull and the cockpit while she is knocked down, render/hullMask.js; 0: never tested); vs: the vessels' map (the other
// boats' wakes: render/vesselWake.js writes it after the creature map; desktop and tablet with the glass boat): its world corner x0,
// z0, its extent m, 1 on (0: never read); lane: the lanes' frame (v2/sim/wake.js createLaneFrame): the along and across of the
// boat's own point, so the strip's and the slick's noise turns about the boat. lane.zw: foam dispatch origin in texels`,U=`
const FOAM_S = ${p.foamS.toFixed(1)}; const ROUGH_S = ${p.roughS.toFixed(1)}; const SPREAD = ${p.spreadM2s};
const CORE = ${p.core}; const ROUGH_CORE = ${p.roughCore}; const EDGE = ${p.edgeM};
fn erfA(x: f32) -> f32 {   // Winitzki's erf
  let x2 = x * x; let v = sqrt(1.0 - exp(-x2 * (1.27323954 + 0.147 * x2) / (1.0 + 0.147 * x2)));
  return select(v, -v, x < 0.0);
}
fn stripProfile(d: f32, age: f32, go: f32, Bm: f32, ringS: f32) -> vec2f {
  let s = sqrt(EDGE * EDGE + SPREAD * max(age, 0.0)) * 1.41421356; let w = CORE * Bm; let wr = ROUGH_CORE * Bm;
  let foam = 0.5 * (erfA((w - d) / s) + erfA((w + d) / s));
  let rough = 0.5 * (erfA((wr - d) / s) + erfA((wr + d) / s));
  let tail = go * (1.0 - smoothstep(ringS - 4.0, ringS, age));
  return vec2f(foam * exp(-age / FOAM_S), rough * exp(-age / ROUGH_S)) * tail;
}`,W=({points:e,kelvin:t,foam:n})=>`${H}
@group(0) @binding(0) var<uniform> W: WakeU;
@group(0) @binding(1) var<storage, read> P: array<vec4f>;
@group(0) @binding(2) var<storage, read_write> M: array<vec2u>;   // the maps (WAKE_MAPS_WGSL): the Kelvin map, then the foam map
const NP = ${e}u; const KS = ${t}u; const FS = ${n}u; const G = 9.81; const MAXSEG = ${p.maxSegM.toFixed(1)};
${U}
const PV = 3u;   // vec4s a point: (x, z, age, amp) (fx, fz, U, go) (prop, aft, 0, 0)
var<workgroup> SP: array<vec4f, ${3*e}>;
fn loadPoints(li: u32) { for (var j = li; j < PV * NP; j += 64u) { SP[j] = P[j]; } workgroupBarrier(); }
// one source's height and slope at p: env·cos(gτ²/4r) and its radial derivative (the phase term; v1's)
fn source(p: vec2f, at: vec2f, amp: f32, g4: f32, r02: f32, rc: f32, acc: ptr<function, vec3f>) {
  let rv = p - at; let r2 = dot(rv, rv) + r02; let r = sqrt(r2);
  let k = g4 / r2; let ph = k * r;
  let env = amp / r2 * exp(-k * rc);
  let ds = env * sin(ph) * k / r;
  *acc += vec3f(env * cos(ph), ds * rv.x, ds * rv.y);
}
@compute @workgroup_size(8, 8) fn kelvin(@builtin(global_invocation_id) g: vec3u, @builtin(local_invocation_index) li: u32) {
  loadPoints(li);
  if (g.x >= KS || g.y >= KS) { return; }
  var acc = vec3f(0.0);
  if (W.kc.w > 0.5) {
    let p = W.kc.xy + ((vec2f(g.xy) + 0.5) / f32(KS) - 0.5) * W.kc.z;
    let n = min(u32(W.fc.w), NP);
    let L = W.dims.y; let rc = W.knobs.x; let r02 = W.knobs.y * W.knobs.y; let bg = W.knobs.z; let dt = W.knobs.w;
    for (var i = 1u; i < n; i++) {
      let e = SP[PV * i]; let d = SP[PV * i + 1u];
      let tau = e.z;
      if (tau <= 0.02 || e.w <= 0.0) { continue; }
      let base = e.w * tau * dt; let g4 = tau * tau * G * 0.25;
      source(p, e.xy, -base, g4, r02, rc, &acc);                     // the stern: a trough at the recorded point
      source(p, e.xy + d.xy * L, base * bg, g4, r02, rc, &acc);      // the bow: a crest one waterline length ahead
    }
  }
  M[g.y * KS + g.x] = vec2u(pack2x16float(acc.xy), pack2x16float(vec2f(acc.z, 0.0)));
}
@compute @workgroup_size(8, 8) fn foam(@builtin(global_invocation_id) gid: vec3u, @builtin(local_invocation_index) li: u32) {
  loadPoints(li);
  let g = gid.xy + vec2u(W.lane.zw);
  if (g.x >= FS || g.y >= FS) { return; }
  var o = vec2f(0.0);
  let p = W.fc.xy + ((vec2f(g.xy) + 0.5) / f32(FS) - 0.5) * W.fc.z;
  if (W.kc.w > 0.5 && all(p >= W.box.xy) && all(p <= W.box.zw)) {
    let n = min(u32(W.fc.w), NP);
    let L = W.dims.y; let Bm = W.dims.z; let ringS = f32(NP - 1u) * W.knobs.w;
    for (var i = 0u; i + 1u < n; i++) {
      let a = SP[PV * i]; let b = SP[PV * (i + 1u)]; let ad = SP[PV * i + 1u]; let bd = SP[PV * (i + 1u) + 1u];
      let ab = b.xy - a.xy; let l2 = dot(ab, ab);
      if (l2 > MAXSEG * MAXSEG) { continue; }
      let t = clamp(dot(p - a.xy, ab) / max(l2, 1e-6), 0.0, 1.0);
      let d = length(p - a.xy - ab * t);
      if (d > Bm + 2.0) { continue; }
      let age = mix(a.z, b.z, t);
      o = max(o, stripProfile(d, age, mix(ad.w, bd.w, t), Bm, ringS));
      // #14 prop wash (marked; v2/sim/wake.js propProfile): v1's stamp along the prop point's history
      let ap = SP[PV * i + 2u]; let bp = SP[PV * (i + 1u) + 2u];
      if (max(ap.x, bp.x) > 0.0) {
        let pa = a.xy - ad.xy * ap.y; let pb = b.xy - bd.xy * bp.y; let pe = pb - pa;
        let pt = clamp(dot(p - pa, pe) / max(dot(pe, pe), 1e-6), 0.0, 1.0);
        let pd = length(p - pa - pe * pt); let page = mix(a.z, b.z, pt);
        let sp = mix(ap.x, bp.x, pt); let disc = 1.0 - smoothstep(${h.disc[0].toFixed(2)}, ${h.disc[1].toFixed(2)}, pd); let k = sp * disc;
        let pf = disc * min(1.0, sp / 0.35) * (${h.foamBase.toFixed(3)} + ${h.foamSpan.toFixed(3)} * sp);   // v2/sim/wake.js propFoam: a band over the foam's visible line
        o = max(o, vec2f(pf * exp(-page / FOAM_S), k * exp(-page / ROUGH_S)));
      }
    }
  }
  M[KS * KS + g.y * FS + g.x] = vec2u(pack2x16float(o), 0u);
}`,G=`
fn mxRot(x: u32, k: u32) -> u32 { return (x << k) | (x >> (32u - k)); }
fn mxHash(x: i32, y: i32) -> u32 {
  var a = 0xdeadbeefu + (2u << 2u) + 13u; var b = a; var c = a;
  a += bitcast<u32>(x); b += bitcast<u32>(y);
  c ^= b; c -= mxRot(b, 14u); a ^= c; a -= mxRot(c, 11u); b ^= a; b -= mxRot(a, 25u);
  c ^= b; c -= mxRot(b, 16u); a ^= c; a -= mxRot(c, 4u); b ^= a; b -= mxRot(a, 14u); c ^= b; c -= mxRot(b, 24u);
  return c;
}
fn mxGrad(h0: u32, x: f32, y: f32) -> f32 {
  let h = h0 & 7u; let u = select(y, x, h < 4u); let v = 2.0 * select(x, y, h < 4u);
  return select(u, -u, (h & 1u) != 0u) + select(v, -v, (h & 2u) != 0u);
}
fn mxFade(t: f32) -> f32 { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
fn mxNoise(p: vec2f) -> f32 {
  let fl = floor(p); let X = i32(fl.x); let Y = i32(fl.y); let f = p - fl;
  let u = mxFade(f.x); let v = mxFade(f.y);
  let r = mix(mix(mxGrad(mxHash(X, Y), f.x, f.y), mxGrad(mxHash(X + 1, Y), f.x - 1.0, f.y), u),
              mix(mxGrad(mxHash(X, Y + 1), f.x, f.y - 1.0), mxGrad(mxHash(X + 1, Y + 1), f.x - 1.0, f.y - 1.0), u), v);
  return 0.6616 * r;
}`,K=(e,{kelvin:t,foam:n,creature:r=0,vessel:i=0,broken:a=!1}=m.full)=>`${H}
@group(2) @binding(${e}) var<storage, read> WAKEM: array<vec2u>;
@group(2) @binding(${e+1}) var<uniform> WAKEU: WakeU;
fn wakeTexel(i: u32) -> vec4f { let q = WAKEM[i]; return vec4f(unpack2x16float(q.x), unpack2x16float(q.y)); }
// a bilinear read of the S × S map at offset o, uv 0–1 (texel centres at (i + 0.5) / S, clamped at the rim)
fn wakeMap(o: u32, S: u32, uv: vec2f) -> vec4f {
  let p = uv * f32(S) - 0.5; let i0 = floor(p); let f = p - i0;
  let mx = i32(S) - 1;
  let x0 = u32(clamp(i32(i0.x), 0, mx)); let x1 = u32(clamp(i32(i0.x) + 1, 0, mx));
  let y0 = u32(clamp(i32(i0.y), 0, mx)); let y1 = u32(clamp(i32(i0.y) + 1, 0, mx));
  return mix(mix(wakeTexel(o + y0 * S + x0), wakeTexel(o + y0 * S + x1), f.x), mix(wakeTexel(o + y1 * S + x0), wakeTexel(o + y1 * S + x1), f.x), f.y);
}
const WAKE_KS = ${t}u; const WAKE_FS = ${n}u; const WAKE_CS = ${r}u;   // Tessie's creature map (0: none on this page)
const WAKE_VS = ${i}u;   // the vessels' map (render/vesselWake.js; 0: none on this page)
${G}${a?`
// brokenWater: churned water is aerated: its cover thinned by bubbles at two scales near the eye, its mean far off (BOW_PEEL.lace, air)
fn wakeAir(xz: vec2f, fp: f32) -> f32 {
  let b = smoothstep(-0.15, 0.35, mxNoise(xz * ${L.lace[0].toFixed(1)}) + 0.5 * mxNoise(xz * ${L.lace[1].toFixed(1)} + vec2f(4.1, 2.3)));
  return mix(1.0, ${L.air.toFixed(2)} + ${(1-L.air).toFixed(2)} * b, 1.0 - smoothstep(0.03, 0.12, fp));
}`:``}
const WAKE_BWL = ${p.bwl}; const WAKE_CALM = ${j};
const WAKE_GLOW = vec3f(${M.map(e=>e.toFixed(6)).join(`, `)});   // M3: Tessie's night wake, pale teal (HDR radiance at full glow)
const WAKE_RESP = array<f32, 4>(${N.map(e=>e.toFixed(4)).join(`, `)});
struct WakeS { slope: vec2f, foam: f32, rough: f32, roll: f32, glow: f32 }   // glow: Tessie's night wake (M3; 0 by day and on a phone)
${A()}
// K2: the water's point inside the hull's envelope while she is knocked down (cr2.w on): the water draws nothing there
fn wakeInHull(p: vec3f) -> bool { if (WAKEU.cr2.w < 0.5) { return false; } return inHullEnv(hullLocal(p, WAKEU.boat, WAKEU.cr2)); }
// the maps at a rest point xz (world) and the bow's analytic part: the slope (fp: the pixel's footprint, m: the slope
// fades out before it aliases), the strip's strength and disturbed water, the bow wave's white roll
fn wakeAt(xz: vec2f, fp: f32) -> WakeS {
  var o: WakeS;
  if (WAKEU.kc.w < 0.5) { return o; }
  let rel = xz - WAKEU.boat.xy;
  let rk = rel - WAKEU.kc.xy; let hk = 0.5 * WAKEU.kc.z;
  if (max(abs(rk.x), abs(rk.y)) < hk) {
    let edge = clamp((1.0 - length(rk) / hk) * 6.0, 0.0, 1.0);   // v1's fade at the rim
    let ku = rk / WAKEU.kc.z + 0.5;
    o.slope = wakeMap(0u, WAKE_KS, ku).yz * edge * (1.0 - smoothstep(${P[0]}, ${P[1]}, fp));
  }
  let rf = rel - WAKEU.fc.xy; let hf = 0.5 * WAKEU.fc.z;
  if (max(abs(rf.x), abs(rf.y)) < hf) {
    let edge = clamp((1.0 - length(rf) / hf) * 8.0, 0.0, 1.0);
    let fu = rf / WAKEU.fc.z + 0.5;
    let m = wakeMap(WAKE_KS * WAKE_KS, WAKE_FS, fu) * edge;
    o.foam = m.x; o.rough = m.y;
  }
  // Tessie's creature map (render/tessie.js: her rings, her V and the foam at her waterline, made by the wake's impulse maths
  // on a 64 m map centred on her): added to the boat's; read only while she is in the water (cr.w), never on a phone (CS 0)
  if (WAKE_CS > 0u && WAKEU.cr.w > 0.5) {
    let cu = (xz - WAKEU.cr.xy) / WAKEU.cr.z;
    if (all(cu > vec2f(0.0)) && all(cu < vec2f(1.0))) {
      let edge = 1.0 - smoothstep(0.28, 0.49, length(cu - vec2f(0.5)));   // round and wide (18–31 m): its square's straight edges read as a milky panel
      let m = wakeMap(WAKE_KS * WAKE_KS + WAKE_FS * WAKE_FS, WAKE_CS, cu) * edge;
      o.slope += m.xy * (1.0 - smoothstep(${P[0]}, ${P[1]} * 1.5, fp)); o.foam = max(o.foam, m.z); o.rough = max(o.rough, m.w);
      // M3: a soft glow in her wake at night (cr.w − 1: the night's share, 0 by day; the map's disturbed water
      // on her track, her V and her rings, and her waterline's foam, softly)
      o.glow = clamp(m.w * 0.8 + m.z * 0.4, 0.0, 1.0) * clamp(WAKEU.cr.w - 1.0, 0.0, 1.0);
    }
  }
  // the other boats' wakes (render/vesselWake.js: their Kelvin V, their prop wash and its fading strip, the foam at their bows, on a
  // world map that follows them): added to the player's, read only while some boat is in it (vs.w); never on a phone (VS 0)
  if (WAKE_VS > 0u && WAKEU.vs.w > 0.5) {
    let vu = (xz - WAKEU.vs.xy) / WAKEU.vs.z;
    if (all(vu > vec2f(0.0)) && all(vu < vec2f(1.0))) {
      let edge = clamp((0.5 - max(abs(vu.x - 0.5), abs(vu.y - 0.5))) * 10.0, 0.0, 1.0);
      let m = wakeMap(WAKE_KS * WAKE_KS + WAKE_FS * WAKE_FS + WAKE_CS * WAKE_CS, WAKE_VS, vu) * edge;
      o.slope += m.xy * (1.0 - smoothstep(${P[0]}, ${P[1]} * 1.5, fp)); o.foam = max(o.foam, m.z); o.rough = max(o.rough, m.w);
    }
  }
  // ahead of the transom (v1's kelvinAt roll): a from the bow aft, c to starboard
  let fw = WAKEU.boat.zw; let L = WAKEU.dims.y; let Bm = WAKEU.dims.z; let U = WAKEU.dims.x;
  let rb = rel - fw * (0.5 * L);
  let a = -dot(rb, fw); let c = dot(rb, vec2f(-fw.y, fw.x));
  if (a > -1.0 && a < L + 0.5 && abs(c) < Bm + 1.0) {
    // the waterline half-breadth here (BOW_FIT: the hull mesh's own, a fine entry; v1's sqrt plan stood 0.2-0.25 m off her forward
    // sections, and the roll read as a glow apart from the hull with a dark gap)
    let xf = clamp(a / (L * ${R.full.toFixed(2)}), 0.0, 1.0);
    let hb = (1.0 - (1.0 - xf) * (1.0 - xf)) * Bm * 0.5 * WAKE_BWL;
    let off = abs(c) - hb;
    let roll = smoothstep(-0.2, 0.05, off) * (1.0 - smoothstep(0.1, max(0.6 - a / L, 0.2), off));
    o.roll = roll * smoothstep(-0.3, 0.3, a) * (1.0 - smoothstep(L * 0.2, L * 0.4, a)) * smoothstep(1.3, 3.0, U) * 0.6;
    // the slow bow's lace (BOW_LOW): torn tufts in a thin band off the stem, fading in from 0.6 m/s and handing over to the roll
    let lk = smoothstep(${z.speed[0].toFixed(2)}, ${z.speed[1].toFixed(2)}, U) * (1.0 - smoothstep(${z.speed[1].toFixed(2)}, 3.0, U));
    if (lk > 0.0 && a < L * ${z.aft.toFixed(2)} + 0.3) {
      let sl = clamp(a / (L * ${z.aft.toFixed(2)}), 0.0, 1.0);
      let bw = mix(${z.width[0].toFixed(2)}, ${z.width[1].toFixed(2)}, sl);
      let band = smoothstep(-0.12, 0.02, off) * (1.0 - smoothstep(0.3 * bw, bw, off)) * smoothstep(-0.25, 0.1, a) * (1.0 - smoothstep(0.55, 1.0, sl));
      let along = a - WAKEU.dims.w;   // the water's own frame (createTravel): the tufts stay put as she passes
      let tn = mxNoise(vec2f(abs(c) * ${z.streak[0].toFixed(1)}, along * ${z.streak[1].toFixed(1)}));
      o.roll = max(o.roll, ${z.gain.toFixed(2)} * lk * band * smoothstep(-0.1, 0.3, tn + 0.4 * band - 0.1)${a?` * wakeAir(xz + vec2f(5.3, 1.9), fp)`:``});
    }
  }
  // speed feel: the lee side's foam, hugging the heeled waterline (it moves out to the rail as she heels) from LEE_FOAM.fwd of the
  // waterline aft past the transom, widening aft, torn into lanes that run aft at the hull's speed; nothing when lee.x is 0
  if (WAKEU.lee.x > 0.001 && a > L * ${I.fwd[0]} && a < L + ${I.aftM.toFixed(1)}) {
    let cl = c * WAKEU.lee.z;
    let hb = sqrt(clamp(a / (0.5 * L), 0.0, 1.0)) * Bm * 0.5 * WAKE_BWL * (1.0 + 0.16 * WAKEU.lee.y);
    let off = cl - hb;
    let sa = clamp((a - L * ${I.fwd[0]}) / (L * ${(1-I.fwd[0]).toFixed(2)} + ${I.aftM.toFixed(1)}), 0.0, 1.0);
    let w = mix(${I.width[0]}, ${I.width[1]}, sa) * (0.6 + 0.4 * WAKEU.lee.y);
    if (off > -0.3 && off < w) {
      let band = smoothstep(-0.3, 0.0, off) * (1.0 - smoothstep(0.35 * w, w, off));
      let ends = smoothstep(L * ${I.fwd[0]}, L * ${I.fwd[1]}, a) * (1.0 - smoothstep(L, L + ${I.aftM.toFixed(1)}, a));
      let along = a - WAKEU.dims.w;   // the water's own frame (createTravel): the lanes stay in the water as she passes
      let n = mxNoise(vec2f(cl * ${I.streak[0]}, along * ${I.streak[1]}));
      let sp = mxNoise(vec2f(cl * ${I.speck[0]}, along * ${I.speck[1]}));
      let v = n * 1.5 + sp * 0.6 + band * 0.8 - 0.9 + 0.3 * WAKEU.lee.x;
      o.roll = max(o.roll, ${I.gain} * WAKEU.lee.x * smoothstep(0.0, 0.3, v) * sqrt(band) * ends${a?` * wakeAir(xz + vec2f(7.7, 3.9), fp)`:``});
    }
  }
${a?`  // brokenWater: the bow wave's broken crest peeling off the shoulder, aft and outward past the quarter (BOW_PEEL); lee.z the lee side,
  // the heel's share from the lee foam's wet and strength (lee.x/lee.y carry the heel and speed already: none upright and slow)
  let pk = smoothstep(${L.speed[0].toFixed(2)}, ${L.speed[1].toFixed(2)}, U);
  if (pk > 0.0 && a > L * ${L.start.toFixed(2)} && a < L + ${L.aftM.toFixed(1)}) {
    let side = select(-1.0, 1.0, c * WAKEU.lee.z >= 0.0);   // +1 on the lee side
    let heelK = max(WAKEU.lee.x, 0.0);
    let k = pk * select(${L.windward.toFixed(2)}, mix(0.6, 1.0, min(heelK * 2.0, 1.0)), side > 0.0);
    let da = a - L * ${L.start.toFixed(2)};
    let hb0 = Bm * 0.5 * WAKE_BWL * sqrt(${L.start.toFixed(2)} * 2.0);
    let ridge = hb0 + da * ${Math.tan(L.angle).toFixed(4)};   // the crest's offset out from the centreline here
    let sl2 = clamp(da / (L * ${(1-L.start).toFixed(2)} + ${L.aftM.toFixed(1)}), 0.0, 1.0);
    let hw = mix(${L.width[0].toFixed(2)}, ${L.width[1].toFixed(2)}, sl2);
    let d = abs(abs(c) - ridge);
    if (d < hw * 1.6) {
      let along = a - WAKEU.dims.w;   // the water's own frame (createTravel): the tufts stay put as she passes
      let n1 = mxNoise(vec2f(abs(c) * ${L.streak[0].toFixed(2)}, along * ${L.streak[1].toFixed(2)}));
      let n2 = mxNoise(vec2f(abs(c) * 7.0 + 3.1, along * 2.3));
      let core = 1.0 - smoothstep(0.2 * hw, hw * 1.6, d);
      let v = core * 1.0 + n1 * 1.1 + n2 * 0.5 - 0.58 - 0.5 * sl2;   // tufts, breaking up as it runs aft
      let ends = smoothstep(0.0, 0.6, da) * (1.0 - smoothstep(L + ${(L.aftM*.4).toFixed(1)}, L + ${L.aftM.toFixed(1)}, a));
      let lace = wakeAir(xz + vec2f(2.9, 8.3), fp);   // aerated, not a sheet
      o.roll = max(o.roll, ${L.gain} * k * smoothstep(0.0, 0.4, v) * ends * lace);
    }
  }
`:``}  return o;
}
// a point's place along and across the track for the lanes' noise: its offset from the boat in the heading's frame plus
// the frame's origin (createLaneFrame), so a heading wobble moves the lanes by the point's distance from her, not from the
// world origin (dot(xz, fw) swung them 0.4 m a frame 11.8 km out, and the strip flashed)
fn wakeLanes(xz: vec2f) -> vec2f {
  let fw = WAKEU.boat.zw; let r = xz - WAKEU.boat.xy;
  return vec2f(dot(r, fw), dot(r, vec2f(-fw.y, fw.x))) + WAKEU.lane.xy;
}
// the slick (v1's slickAt): where the trail's disturbed water damps the wind's ripples, its edge torn along the track
fn wakeSlick(xz: vec2f, rough: f32, t: f32) -> f32 {
  // only on the trail (v1 read the noise everywhere: with no rough water its edge alone lifted calm patches ≤ 14 % over
  // the whole lake; here nothing changes off the trail, and the noise is not paid there)
  if (rough < 0.01) { return 0.0; }
  let ln = wakeLanes(xz); let along = ln.x; let across = ln.y;
  let e = mxNoise(vec2f(across * 0.9 + t * 0.03, along * 0.3));
  return smoothstep(0.12, 0.6, rough + e * 0.25);
}
// a cascade's ripple gain in the slick (v1's mix(1, calm, resp[c]))
fn wakeGain(c: u32, calm: f32) -> f32 { return mix(1.0, calm, WAKE_RESP[min(c, 3u)]); }
// the strip as the eye sees it. 2026-12-02 (the clear-water round): v1's foamVisible (lanes thresholded by the strength, plus a
// bias that lengthened the white) drew a flat solid white slab behind the stern. Now the churned water's own foam is the
// whitecaps' pattern (render/water-surface.js foamProc: a sheet with holes and bubbles, in the water's rest frame) torn by
// lanes along the track, eroded as the strip's strength falls (WAKE_FOAM.thr: about a third covered at the transom, a sixth by 0.8,
// gone by the cut): a turbulent trail that breaks up within a boat length or two into streaks and flecks; thin foam is
// partly see-through; where the pattern has faded (far) the edge softens with it, never a speckle
fn wakeFoamVisible(xz: vec2f, foam: f32, t: f32, churn: f32, fp: f32) -> f32 {
  if (foam < ${F.cut[0].toFixed(3)}) { return 0.0; }
  let ln = wakeLanes(xz); let along = ln.x; let across = ln.y;
  let lanes = mxNoise(vec2f(across * 1.6 + t * 0.05, along * 0.14));
  let speck = mxNoise(vec2f(xz.x * 3.0 + t * 0.2, xz.y * 3.0));
  let n = foamProc(xz, fp) + lanes * 0.18 + speck * 0.06 * (1.0 - smoothstep(0.05, 0.2, fp)) + (churn - 0.5) * 0.1;
  let thr = ${F.thr[0].toFixed(3)} + (1.0 - min(foam, 1.0)) * ${F.thr[1].toFixed(3)};   // the map's strength runs over 1 by the transom (the strip and the wash summed): never under the full-strength threshold
  let w = 0.07 + 0.16 * smoothstep(0.05, 0.3, fp);
${a?`  // brokenWater: the churned water is aerated, not a sheet: bubbles and thin places through it near the eye (BOW_PEEL.lace), faded to its mean far off
  let air = wakeAir(xz, fp);
  return smoothstep(thr - w, thr + w, n) * smoothstep(${F.cut[0].toFixed(3)}, ${F.cut[1].toFixed(3)}, foam) * mix(0.55, 0.9, smoothstep(0.6, 1.0, foam)) * air;`:`  return smoothstep(thr - w, thr + w, n) * smoothstep(${F.cut[0].toFixed(3)}, ${F.cut[1].toFixed(3)}, foam) * mix(0.55, 0.9, smoothstep(0.6, 1.0, foam));`}
}
// the wake foam's colour: albedo ${F.albedo} under the sky and the sun, shaded a little by the normal (v1's)
fn wakeFoamColour(n: vec3f, s: vec3f, eSky: vec3f, eSun: vec3f) -> vec3f {
  return ${F.albedo} * (eSky + eSun) / PI * (${F.shade[0]} + ${F.shade[1]} * max(dot(n, s), 0.0));
}`,te=e=>`${e}
@group(0) @binding(0) var<uniform> F: Frame;
${c}
${l}
${u}
struct SprayU { look: vec4f, look2: vec4f, look3: vec4f, col: vec4f }
// look: capW, capL (rad), near0, near1 (m); look2: blurS, minSpread, spread, glintPow; look3: amb, glint, K2's sky lift; col: albedo
@group(2) @binding(0) var<storage, read> D: array<vec4f>;   // per droplet: (pos, width m), (velocity relative to the boat, alpha)
@group(2) @binding(1) var<uniform> SU: SprayU;
struct SV { @builtin(position) pos: vec4f, @location(0) uv: vec2f, @location(1) fade: f32, @location(2) glint: f32 }
@vertex fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> SV {
  var o: SV;
  let a = D[2u * ii]; let b = D[2u * ii + 1u];
  if (a.w <= 0.0 || b.w <= 0.0) { o.pos = vec4f(0.0, 0.0, -2.0, 1.0); return o; }   // not in the air: clipped
  // the streak (v1's): the drop now and blurS later, its sweep across the view, never wider than capW or longer than
  // capL (rad), so a drop near the lens is a thin fast streak, never a disc
  let toP = a.xyz - F.cam.xyz; let z0 = max(length(toP), 0.05); let vd = toP / z0;
  let d = b.xyz * SU.look2.x; let dp = d - vd * dot(d, vd); let dl = length(dp);
  let wDraw = min(a.w, z0 * SU.look.x);
  let len = min(dl, z0 * SU.look.y) + wDraw;
  var ax = normalize(cross(vd, vec3f(0.0, 1.0, 0.0)) + vec3f(1e-4, 0.0, 0.0));
  if (dl > 1e-5) { ax = dp / dl; }
  let ay = normalize(cross(vd, ax));
  var cs = array<vec2f, 6>(vec2f(-1.0, -1.0), vec2f(1.0, -1.0), vec2f(-1.0, 1.0), vec2f(-1.0, 1.0), vec2f(1.0, -1.0), vec2f(1.0, 1.0));
  let k = cs[vi];
  o.pos = F.viewProj * vec4f(a.xyz + ax * (k.x * 0.5 * len) + ay * (k.y * 0.5 * wDraw), 1.0);
  o.uv = k;
  o.fade = smoothstep(SU.look.z, SU.look.w, z0) * min(1.0, max(SU.look2.y, wDraw * SU.look2.z / len)) * b.w;
  o.glint = pow(max(dot(vd, normalize(F.sun.xyz)), 0.0), SU.look2.w);
  return o;
}
@fragment fn fs(v: SV) -> @location(0) vec4f {
  let q = abs(v.uv);
  let across = 1.0 - smoothstep(0.0, 1.0, q.y); let along = 1.0 - smoothstep(0.35, 1.0, q.x);
  let al = across * across * along * v.fade;
  let col = SU.col.rgb * (LIGHT.sky.rgb + LIGHT.sun.rgb) / PI * (SU.look3.x + v.glint * SU.look3.y) + SU.col.rgb * LIGHT.sky.rgb * SU.look3.z;   // look3.z: K2's lift, the sky's whole light on the knockdown's burst (0 upright)
  return vec4f(col * al, al);
}`,ne=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;function re(e,t){let n=Math.ceil(e/8),r=(r,i)=>{let a=e/2+r/t,o=i?Math.ceil((a+1)/8):Math.floor((a-1)/8);return Math.max(0,Math.min(n,o))},i=n,a=n,o=0,s=0,c={x:0,y:0,width:0,height:0};return(e,t)=>{let l=t?r(e[20]-e[4],!1):n,u=t?r(e[21]-e[5],!1):n,d=t?r(e[22]-e[4],!0):0,f=t?r(e[23]-e[5],!0):0;return c.x=Math.min(i,l),c.y=Math.min(a,u),c.width=Math.max(0,Math.max(o,d)-c.x),c.height=Math.max(0,Math.max(s,f)-c.y),i=l,a=u,o=d,s=f,c}}function ie({device:e,reg:t,frameBGL:n,frameBG:r,U:i,frameStruct:a,sky:o,hdrTarget:s,msaa:c=1,depthFormat:l=`depth32float`,variant:u=`full`,on:d=!0,sprayOn:f=!0,length:h=7.26,beam:g=3.15,knobs:_={},creature:v=0,vessel:x=0,broken:C=!1}={}){let w={...m[u===`phone`?`phone`:`full`],creature:v,vessel:x,broken:!!C},T=y({length:h,beam:g}),O=b(),k=S(),A=T.trailN+1,j={rc:_.rc??p.rc,r0:_.r0??p.r0,bowGain:_.bowGain??p.bowGain},M=_.amp==null?1:_.amp/p.amp,N=e.createBuffer({label:`wake-maps`,size:(w.kelvin**2+w.foam**2+v**2+x**2)*8,usage:B.STORAGE}),P=e.createBuffer({label:`wake-uniform`,size:176,usage:B.UNIFORM|B.COPY_DST}),F=e.createBuffer({label:`wake-points`,size:A*12*4,usage:B.STORAGE|B.COPY_DST}),I={strength:0,wet:0,side:1},L={heel:0,heave:0,pitch:0,on:!1},R=new Float32Array(ee),z=new Float32Array(A*12),H=new Float64Array(4),U=V.COMPUTE,G=e.createBindGroupLayout({label:`wake-compute`,entries:[{binding:0,visibility:U,buffer:{type:`uniform`}},{binding:1,visibility:U,buffer:{type:`read-only-storage`}},{binding:2,visibility:U,buffer:{type:`storage`}}]}),ie=e.createBindGroup({layout:G,entries:[{binding:0,resource:{buffer:P}},{binding:1,resource:{buffer:F}},{binding:2,resource:{buffer:N}}]}),ae=t.shader(`wake-compute`,W({points:A,kelvin:w.kelvin,foam:w.foam})),oe=e.createPipelineLayout({bindGroupLayouts:[G]});t.add(`wake-kelvin`,{layout:oe,compute:{module:ae,entryPoint:`kelvin`}}),t.add(`wake-foam`,{layout:oe,compute:{module:ae,entryPoint:`foam`}});let q={sim:null},J=new Float32Array(5120),se=e.createBuffer({label:`spray-drops`,size:J.byteLength,usage:B.STORAGE|B.COPY_DST}),Y=E,ce=[242,240,234].map(e=>ne(e/255)),X=new Float32Array([Y.capW,Y.capL,Y.near[0],Y.near[1],Y.blurS,Y.minSpread,Y.spread,Y.glintPow,Y.amb,Y.glint,0,0,ce[0],ce[1],ce[2],1]),le=e.createBuffer({label:`spray-look`,size:X.byteLength,usage:B.UNIFORM|B.COPY_DST});e.queue.writeBuffer(le,0,X);let Z=V.VERTEX|V.FRAGMENT,Q=e.createBindGroupLayout({label:`spray`,entries:[{binding:0,visibility:Z,buffer:{type:`read-only-storage`}},{binding:1,visibility:Z,buffer:{type:`uniform`}}]}),ue=e.createBindGroup({layout:Q,entries:[{binding:0,resource:{buffer:se}},{binding:1,resource:{buffer:le}}]}),de=t.shader(`spray`,te(a)),fe={color:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`},alpha:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`}},$=t.group?.(`boatfx`);t.add(`spray`,{layout:e.createPipelineLayout({bindGroupLayouts:[n,o.skyBGL,Q]}),vertex:{module:de,entryPoint:`vs`},fragment:{module:de,entryPoint:`fs`,targets:[{...s,blend:fe}]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:l,depthWriteEnabled:!1,depthCompare:`greater`},multisample:{count:c}}),$!=null&&t.group($);let pe=-1,me=0,he={points:0,kelvin:w.kelvin,foam:w.foam,sprayAlive:0,sprayUploads:0,on:d},ge=(e,t)=>Math.round(e/t)*t,_e=p.kelvinExtentM/w.kelvin,ve=p.foamExtentM/w.foam,ye=Math.ceil(w.kelvin/8),be=Math.ceil(w.foam/8),xe={x:0,y:0,width:be,height:be},Se=u===`phone`?re(w.foam,ve):null,Ce={track:T,lanes:O,stats:he,sizes:w,mapsBuffer:N,uniformBuffer:P,uniforms:R,points:z,creature:{on:0,x0:0,z0:0,extent:64,writer:null,glow:0},get creatureOffset(){return w.kelvin**2+w.foam**2},vessel:{on:0,x0:0,z0:0,extent:128},get simple(){return R[24]===0&&R[31]===0&&R[35]===0&&R[39]===0},get vesselOffset(){return w.kelvin**2+w.foam**2+v**2},get spray(){return q.sim},set(e){d=!!e,he.on=d},setLee(e){return I.strength=e?.strength??0,I.wet=e?.wet??0,I.side=e?.side??1,I},setSprayLift(t){let n=Math.max(0,t||0);return n!==X[10]&&(X[10]=n,e.queue.writeBuffer(le,0,X)),n},setHull(e){return L.heel=e?.heel??0,L.heave=e?.heave??0,L.pitch=e?.pitch??0,L.on=!!e?.on,L},get hull(){return L},get lee(){return I},makeSpray:f?({length:e=h,beam:t=g,seed:n=1}={})=>q.sim=D({length:e,beam:t,seed:n,count:640}):null,layoutEntries:e=>[{binding:e,visibility:V.FRAGMENT,buffer:{type:`read-only-storage`}},{binding:e+1,visibility:V.FRAGMENT,buffer:{type:`uniform`}}],entries:e=>[{binding:e,resource:{buffer:N}},{binding:e+1,resource:{buffer:P}}],readWGSL:e=>K(e,w),run(n,r){let i=T.boat,a=d&&T.live,o=a?T.pack(z,i.x,i.z,H):0;if(o&&M!==1)for(let e=0;e<o;e++)z[e*12+3]*=M;he.points=o,R[0]=ge(i.x,_e)-i.x,R[1]=ge(i.z,_e)-i.z,R[2]=p.kelvinExtentM,R[3]=+!!a,R[4]=ge(i.x,ve)-i.x,R[5]=ge(i.z,ve)-i.z,R[6]=p.foamExtentM,R[7]=o,R[8]=i.x,R[9]=i.z,R[10]=i.fx,R[11]=i.fz,R[12]=i.speed,R[13]=T.length,R[14]=T.beam,R[15]=k.step(i.x,i.z,i.fx,i.fz),R[16]=j.rc,R[17]=j.r0,R[18]=j.bowGain,R[19]=T.dt,R[20]=H[0],R[21]=H[1],R[22]=H[2],R[23]=H[3],R[24]=a?I.strength:0,R[25]=I.wet,R[26]=I.side,R[27]=0;let s=Ce.creature;R[28]=s.x0,R[29]=s.z0,R[30]=s.extent,R[31]=v&&s.on?1+(s.writer===`tessie`?Math.max(0,Math.min(1,s.glow??0)):0):0,R[32]=L.heel,R[33]=L.heave,R[34]=L.pitch,R[35]=L.on&&d?1:0;let c=Ce.vessel;R[36]=c.x0,R[37]=c.z0,R[38]=c.extent,R[39]=x&&c.on?1:0;let l=O.step(i.x,i.z,i.fx,i.fz);R[40]=l[0],R[41]=l[1];let u=Se?Se(R,a):xe;R[42]=8*u.x,R[43]=8*u.y,e.queue.writeBuffer(P,0,R),o&&e.queue.writeBuffer(F,0,z,0,o*12),n.setBindGroup(0,ie),n.setPipeline(t.get(`wake-kelvin`)),n.dispatchWorkgroups(ye,ye),r.dispatches++,u.width&&u.height&&(n.setPipeline(t.get(`wake-foam`)),n.dispatchWorkgroups(u.width,u.height),r.dispatches++);let f=q.sim;if(me=f?f.alive:0,he.sprayAlive=me,f&&f.version!==pe){pe=f.version;let{pos:t,rel:n,size:r,alpha:i}=f.core;for(let e=0;e<640;e++){let a=e*8;J[a]=t[3*e],J[a+1]=t[3*e+1],J[a+2]=t[3*e+2],J[a+3]=r[e],J[a+4]=n[3*e],J[a+5]=n[3*e+1],J[a+6]=n[3*e+2],J[a+7]=i[e]}e.queue.writeBuffer(se,0,J),he.sprayUploads++}},sprayDraw:!0,drawSpray(e,n){me&&Ce.sprayDraw&&(e.setPipeline(t.get(`spray`)),e.setBindGroup(0,r,[i.byteOffset]),e.setBindGroup(1,o.skyBG),e.setBindGroup(2,ue),e.draw(6,640),n.calls++,n.triangles+=2*me)}};return Ce}export{ie as n,p as r,G as t};