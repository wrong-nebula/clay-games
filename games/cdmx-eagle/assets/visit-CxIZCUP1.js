import{c as Tf,p as qf,r as Af}from"./passage-DJg1zswX.js";import{r as ot,s as Ce,b as zn,n as Qa,c as eo,S as wn,g as us,i as Pf,p as Lf,t as Cf,m as jf,u as Ff,a as Rf,f as Uf,d as Mf,e as Gf,h as Bf,j as If,k as Ef,l as _f,o as Of,q as Df,v as Wf,w as $f,x as Vf,y as Nf,z as wr,A as Ba,B as Hf,C as Yf,D as Es,E as hs,F as mc,G as Xf,H as Kf,I as Zf,J as Jf,K as _s,L as Sa,M as Io,N as Qf,O as ed,P as td,Q as nd,R as ad,T as od,U as rd,V as sd,W as id,X as ld,Y as cd,Z as fd,_ as Pn,$ as dd,a0 as ud,a1 as hd,a2 as pd,a3 as md,a4 as vd,a5 as ps,a6 as vc,a7 as gd,a8 as ms,a9 as wi,aa as vs,ab as xd,ac as yd,ad as bd,ae as wd,af as kd,ag as zd,ah as ki,ai as Sd,aj as zi,ak as Td,al as qd,am as Ad,an as Pd,ao as Ld,ap as Cd,aq as jd,ar as Fd,as as Si,at as Rd,au as Ud,av as Md,aw as Gd,ax as Bd,ay as Id,az as Ed,aA as _d,aB as Od,aC as Dd,aD as Wd,aE as $d,aF as Vd,aG as Nd,aH as Ti,aI as Hd,aJ as Yd,aK as Xd,aL as qi,aM as gs,aN as Yo,aO as Kd,aP as Zd,aQ as Jd,aR as Qd,aS as e1,aT as t1,aU as n1,aV as a1,aW as o1,aX as r1,aY as s1,aZ as i1,a_ as Ai,a$ as Pi,b0 as l1,b1 as c1,b2 as f1,b3 as d1,b4 as u1,b5 as h1,b6 as p1,b7 as m1,b8 as Li,b9 as v1,ba as g1,bb as x1,bc as y1,bd as b1,be as w1,bf as k1,bg as gc,bh as z1,bi as S1,bj as T1,bk as q1,bl as A1,bm as P1,bn as L1,bo as C1,bp as mn,bq as j1,br as F1,bs as R1,bt as U1,bu as M1,bv as ia,bw as G1,bx as B1,by as Ci,bz as I1,bA as E1,bB as _1,bC as O1,bD as D1,bE as W1,bF as $1,bG as V1,bH as N1,bI as H1,bJ as Y1,bK as X1,bL as K1,bM as Z1,bN as J1,bO as ji,bP as Q1,bQ as eu,bR as tu,bS as nu,bT as au,bU as ou,bV as Fi,bW as Ri,bX as ru,bY as su,bZ as iu,b_ as lu,b$ as cu,c0 as fu,c1 as du,c2 as uu,c3 as hu}from"./index-BSH4rIXA.js";import"./journey-C7x8cUBT.js";function pu(e,o){function a(n,t,c){for(const{x:r,z:l,yaw:s,kind:d,size:u,trace:h,speed:f,phase:i,style:p}of n){const m=h?c(h):null;m&&(m.speed=f);const y=t(r,l,s,d,u,m,i);for(const x of["shot","berth","seed","costume","colour","paint"])Object.hasOwn(p,x)&&(y[x]=p[x])}}return{channels:(n,t)=>a(e,t,n),berths:n=>a(o,n)}}const Ui=2*Math.PI,Mi=e=>e*e*e*(e*(e*6-15)+10),mu=["x","z","a","angle","berth","costume","paint","phase","trace","riderCostume"];function bo(e,o,a,n){let t=o-e;return n&&(t-=Ui*Math.round(t/Ui)),e+a*t}function vu({fps:e,duration:o,clockStart:a,keys:n,cadence:t,controls:c,light:r,traffic:l}){if(e!==60||o!==30||n.length!==e*o+1||t.length!==n.length)throw Error("Incomplete Rialto flight");const s=p=>Math.min(o,Math.max(0,p));function d(p){const m=s(p)*e;return Math.abs(m-Math.round(m))<1e-9?Math.round(m):m}function u(p){const m=d(p),y=Math.floor(m),x=m-y,v=n[y],g=n[Math.min(n.length-1,y+1)],w={};for(const b of Object.keys(v)){const k=v[b];w[b]=Array.isArray(k)?k.map((z,S)=>bo(z,g[b][S],x,b==="angle")):bo(k,g[b],x,b==="yaw"||b==="phase")}return w}function h(p){const m=s(p);let y=0;for(;y<r.length-2&&r[y+1][0]<=m;)++y;const[x,v]=r[y],[g,w]=r[y+1],b=Mi((m-x)/(g-x)),k={};for(const z in v)k[z]=bo(v[z],w[z],b,!1);return k}function f(p){const m=s(p),y=d(m),x=Math.floor(y),{pos:v,yaw:g,pitch:w,bank:b,cam:k,angle:z,fov:S,vx:q,vy:T,vz:C,yawRate:L,speed:A,skim:j,wing:P,phase:F}=u(m),B={vx:q,vy:T,vz:C,yaw:g,heading:-g,bank:b,glide:w,pitch:w,slope:w,speed:A,airspeed:A,yawRate:L,skim:j,phase:F,strokePower:P,cadence:bo(t[x],t[x+1]??t[x],y-x,!1),altitude:v[1],floor:0,elapsed:m+a,distance:m*17+46,near:1-Mi(Math.max(0,Math.min(1,(v[1]-2)/7))),load:Math.min(1,.39*Math.abs(b)+.5*P),manual:!1,tuck:0,turn:b*1.1,flap:P,gust:.11,shear:.08*Math.sin(m*1.68),liftG:1+.31*P,heldTuck:0,compress:0,wallChoice:null,slide:null,plunge:0,brake:0,impact:0,brush:0,ceiling:1/0,windowFold:0,armLift:0,alpha:.047},R=[v[0],v[1]+.017*(1-j)*Math.sin(1.72*m),v[2]],G=[w+.021*Math.sin(2.1*m)*(1-j),g,b];return{state:B,pos:v,root:{position:R,rotation:G},camera:{position:k,rotation:z,fov:S},light:h(m)}}function i(p){for(const{id:x,kind:v,change:g}of l){const w=p[x];if(!Number.isInteger(x)||Object.keys(g).some(b=>!mu.includes(b))||w?.kind!==v||g.trace&&w.lane?.trace.length!==g.trace.length||g.riderCostume!=null&&!w.rider)throw Error("Unexpected Rialto fleet")}const m=[];function y(x,v,g){const w=x[v],b=Object.hasOwn(x,v);m.push(()=>{b?x[v]=w:delete x[v]}),x[v]=g}for(const{id:x,change:v}of l){const g=p[x];for(const[w,b]of Object.entries(v))w==="trace"?y(g,"lane",{...g.lane,trace:b}):w==="riderCostume"?y(g.rider,"costume",b):y(g,w,b)}return()=>{for(const x of m.splice(0))x()}}return{fps:e,duration:o,clockStart:a,controls:c,sample:u,lightAt:h,pose:f,stageTraffic:i}}function gu({sun:e,bank:o,rio:a,rialto:n}){function t(r,l){const s=11+Math.min(100,Math.max(0,r.y-12)*1.12);return[[r.x+l.x*s,Math.max(16,r.y*.19),r.z+l.z*s],113,500,3072,e]}function c(r,l){const s=Math.hypot(r.x-4.445,r.z+13.245)<222;return!s&&Math.hypot(r.x+914.927,r.z-254.785)>222?null:[[r.x+l.x*10,Math.max(6,r.y+l.y*10),r.z+l.z*10],15.4,64,1536,s?n:a]}return{sun:e,bank:o,rio:a,rialto:n,district:t,movingCast:c}}function xu(e){const o=["+X","-X","+Y","-Y","+Z","-Z"],a=[];function n(t,c,r,l,s,d,u,h,f){const[i,p,m]=l,[y,x,v]=u,g=[i+s*y+d*v,p+x,m-d*y+s*v],w=h.map((b,k)=>b/(r[k]-1));a.push({name:t,layer:c.layer,path:c.path,origin:g,size:r,spacing:w,basis:[[s,0,-d],[0,1,0],[d,0,s]],...f})}for(const t of e){for(const c of t.rooms){const r=c.face??0;n(c.id,t,c.size,c.anchor,Math.cos(r),Math.sin(r),c.low.map((l,s)=>l-c.anchor[s]),c.high.map((l,s)=>l-c.low[s]),{kind:"room",texel:[c.offset,c.row??0],peak:[t.scale,t.scale],bias:.067})}for(const c of["canal","parish"]){const r=t[c];if(!r)continue;const{group:[l,s,d,u],extent:[h,f,i,p],size:m,count:y,peak:x,sun:v}=r;for(let g=0;g<y;g++){const w=e.find(b=>b.layer===t.layer+g);if(!w)throw Error("Incomplete Venice light field");n(c+"-"+g,w,m,[l,0,s],d,u,[(g-y*.5)*h,i,-f*.5],[h,p-i,f],{kind:c,texel:[0,0],peak:x,sun:v,bias:c==="canal"?.563:.241,feather:c==="canal"?13:4.6})}}}return{axes:o,fields:a}}const vn="art/worlds/venice.",yu=new TextDecoder("utf-8",{fatal:!0}),Ia=e=>JSON.parse(yu.decode(e));async function Gi(e,o,a,n){const t=e[0]===31&&e[1]===139,c=new DataView(e.buffer,e.byteOffset,e.length),r=t?c.getUint32(e.length-4,!0):e.length;if(!r||(o?r!==o.expanded:r>262144))throw Error("Wrong pack size");if(t&&o&&c.getUint32(e.length-8,!0)!==o.crc)throw Error("Unexpected gzip member");if(!t)return e.byteOffset===0&&e.length===e.buffer.byteLength?e.buffer:new Uint8Array(e).buffer;const l=new Uint8Array(r);let s=0,d=0;const u=new ReadableStream({pull(h){const f=Math.min(e.length,d+65536);h.enqueue(e.subarray(d,f)),d=f,f===e.length&&h.close()}}).pipeThrough(new DecompressionStream("gzip"),{signal:a});for await(const h of u)a?.throwIfAborted(),l.set(h,s),s+=h.length,n?.(s/r);if(a?.throwIfAborted(),s!==r)throw Error("Incomplete gzip member");return l.buffer}async function bu({read:e,signal:o,progress:a=()=>{}}){let n;async function t(b){if(o?.throwIfAborted(),n&&!Object.hasOwn(n,b))throw Error("Unknown Venice asset "+b);const k=e(b);let z,S;try{if(!o)S=await k;else{const T=new Promise((C,L)=>{z=()=>L(o.reason),o.aborted?z():o.addEventListener("abort",z,{once:!0})});S=await Promise.race([k,T])}}finally{z&&o.removeEventListener("abort",z)}if(o?.throwIfAborted(),!(S instanceof Uint8Array)||!S.length)throw Error("Missing Venice asset "+b);const q=n?.[b];if(q&&S.length!==q.bytes&&S.length!==q.expanded)throw Error("Incomplete Venice asset "+b);return S}async function c(b,k){try{const z=n[b];if(!Number.isSafeInteger(z?.expanded)||z.expanded<1||z.expanded>512*1024*1024)throw Error("Unknown pack");return await Gi(await t(b),z,o,k)}catch(z){throw o?.throwIfAborted(),Error("Cannot load Venice pack "+b,{cause:z})}}o?.throwIfAborted(),a(0,"Venice · Rialto and San Pantalon");const r=await t(vn+"play15.gz"),l=Ia(await Gi(r,null,o));if(n=l.assets,!n||l.version!==1||l.starts?.length!==48)throw Error("Invalid Play15 index");a(.05,"Venice · buildings and crossings");const s=Ia(await c(vn+"plan.gz"));if(s.id!=="venice"||s.rio!==l.rio||s.rialto!==l.rialto)throw Error("Venice collision plan does not match the canal meshes");const{starts:d,tips:u,shortcuts:h,fishing:f,approaches:i}=l;Object.assign(s,{starts:d,tips:u,shortcuts:h,fishing:f});for(const[b,k]of i)s.rooms.find(z=>z.id===b).approach=k;a(.55,"Venice · quays and streets"),s.walks=Ia(await c(vn+"walk.gz")),s.ways=Ia(await c(vn+"ways.gz")),a(.65,"Venice · lagoon");const p=new Uint8Array(await c(vn+"bank.gz"));if(p.length!==2*6144*6144)throw Error("Incomplete Venice shoreline");function m(b,k){const z=Math.floor(b+3072),S=Math.floor(k+3072);return z<0||z>=6144||S<0||S>=6144?14:p[2*(z+6144*S)]/17-1}const y={...l.controls,shutter:.183,fibres:1,grade:4},x=pu(l.channels,l.berths);x.flight=async()=>vu(Ia(await c(vn+"flight.gz")));const v={districts:l.districts,layers:l.layers,canals:[vn+"rio",vn+"rialto"]},g={...gu(l.illumination),...xu(v.layers)},w={year:1600,artName:"art/worlds/venice",flightRadius:3580,quality:1,waterGrid:{sectors:320,rings:227,outerScale:9183},mirrorScales:[.58,.89,1.125],venicePrint:!0,lagoonEdition:!0,venetianGlass:!0,venetianPalette:!0,tidalRiver:!1,lowCanal:!0};return a(1,"Venice · city plan ready"),o?.throwIfAborted(),{id:"venice",plan:s,banks:p,wetMargin:m,spawn:d[0],settings:w,tuning:y,film:l.film,lights:g,motion:x,baked:v,read:t,expand:c,signal:o}}const wu=`@group(0) @binding(12) var<storage,read> region:array<vec4f>;
// Linear filtering takes place in square-root radiance. Maintain two
// sources through all six directional lobes. Never bake direct solar
// visibility into the surface, so the wing still shadows the floor.
fn chartAxis(uv:vec2f,t:vec3f,axis:f32,layer:i32,light:vec2f)->vec3f{
  let near=uv+vec2f(0.,2.*axis*t.y);
  let far=near+vec2f(t.x,0.);
  let next=vec2f(0.,t.y);
  let open=mix(textureSampleLevel(surface,bilinear,near,layer,0.).rgb,
    textureSampleLevel(surface,bilinear,far,layer,0.).rgb,t.z);
  let solar=mix(textureSampleLevel(surface,bilinear,near+next,layer,0.).rgb,
    textureSampleLevel(surface,bilinear,far+next,layer,0.).rgb,t.z);
  return open*open*light.x+solar*solar*light.y;
}
fn chartFace(uv:vec2f,t:vec3f,n:vec3f,layer:i32,light:vec2f)->vec3f{
  let w=n*n;
  let axis=select(vec3f(0.,2.,4.),vec3f(1.,3.,5.),n<vec3f(0.));
  return chartAxis(uv,t,axis.x,layer,light)*w.x+
    chartAxis(uv,t,axis.y,layer,light)*w.y+
    chartAxis(uv,t,axis.z,layer,light)*w.z;
}
fn readChamber(texel:vec2f,steps:vec3f,n:vec3f,layer:i32,scale:f32,weight:f32,thin:bool)->vec4f{
  let t=steps*vec3f(1./1024.,1./1024.,1.);
  let uv=texel/1024.;
  let day=smoothstep(.21,.66,f.sun.y);
  let light=vec2f(f.lightField.y/.93, f.lightField.z/1.179*
    (f.params.y/1.492)*(.081+.919*directSky)*mix(.251,1.,day))*scale;
  let face=chartFace(uv,t,n,layer,light);
  var back=face;
  if(thin){back=chartFace(uv,t,-n,layer,light);}
  chamberBack=back;
  return vec4f(face,weight);
}
// Project into the house basis only to address the grid. The encoded
// hemispheres don't turn with the walls or with the camera.
fn chamberPoint(d:vec3f,r:vec2f)->vec3f{
  return vec3f(r.x*d.x-r.y*d.z,d.y,r.y*d.x+r.x*d.z);
}
// Half-planes are expressed in the same local metres as the sensor grid.
// In particular, a second diagonal flight cannot divide a single workshop
// into independently shaded slabs. A rectangular chart has zero planes.
fn roomEdge(i:i32,q:vec2f,full:f32)->f32{
  var d=full;
  let count=i32(region[i+5].y);
  for(var j=0;j<count;j++){
    d=min(d,dot(region[i+6+j].xyz,vec3f(q,1.)));
  }
  return d;
}
fn coveredFloor(p:vec3f)->bool{
  for(var i=1;i<=i32(region[0].x)*14;i+=14){
    let q=p-region[i].xyz;
    let bounds=region[i+1].xyz;
    if(abs(q.y+bounds.y)<.12){
      let at=chamberPoint(q,region[i+4].xy).xz;
      if(all(abs(at)<bounds.xz)&&roomEdge(i,at,1.)>0.){return true;}
    }
  }
  return false;
}
fn roomFlux(p:vec3f,n:vec3f,ng:vec3f,thin:bool)->vec4f{
  let range2=dot(p-f.focus.xyz,p-f.focus.xyz);
  let reach=region[0].y;
  if(range2>=reach||region[0].x<.5){return vec4f(0.);}
  var best=0;
  var inner=0.;
  var q=vec3f(0.);
  for(var i=1;i<=i32(region[0].x)*14;i+=14){
    let local=chamberPoint(p-region[i].xyz,region[i+4].xy);
    let d=region[i+1].xyz-abs(local);
    let dist=min(min(d.x,d.z),d.y+.314);
    if(dist>.006){
      let clearance=roomEdge(i,local.xz,dist);
      if(clearance>.006){best=i;inner=clearance;q=local;break;}
    }
  }
  if(best==0){return vec4f(0.);}
  let axis=region[best+4];
  let dx=chamberPoint(.067*ng,axis.xy);
  let grid=region[best+3];
  let lo=region[best+2];
  let size=vec3f(lo.w,axis.w,grid.w);
  let t=clamp((q+dx-lo.xyz)*grid.xyz,vec3f(0.),size-1.);
  let row=min(floor(t.y),size.y-2.);
  let texel=vec2f(t.x+region[best+1].w+size.x*row,t.z+region[best+5].x)+.5;
  let fade=smoothstep(.006,.293,inner)*(1.-smoothstep(reach*.482,reach,range2));
  return readChamber(texel,vec3f(size.x,size.z,t.y-row),n,i32(region[best].w),axis.z,fade,thin);
}
`,ku=`// Exterior sky and reflected sunlight at six signed world normals.
// Every pair of neighbouring slices shares its boundary. Filtering
// premultiplied values lets a probe in open air win over a receiver
// beneath the surveyed roof without pulling black into the plaster.
fn riverSlice(uv:vec2f,d:vec3f,layer:i32)->vec3f{
  let a=textureSampleLevel(surface,bilinear,uv,layer,0.);
  let b=textureSampleLevel(surface,bilinear,uv+vec2f(d.x,0.),layer,0.);
  let sample=mix(a,b,d.z);
  let value=sample.rgb/max(.045,sample.a);
  return value*value;
}
fn riverAxis(uv:vec2f,d:vec3f,layer:i32,axis:f32,gain:vec2f)->vec3f{
  let at=uv+vec2f(.0,2.*axis*d.y);
  return riverSlice(at,d,layer)*gain.x+riverSlice(at+vec2f(.0,d.y),d,layer)*gain.y;
}
fn riverFace(uv:vec2f,d:vec3f,layer:i32,n:vec3f,gain:vec2f)->vec3f{
  let axis=select(vec3f(0.,2.,4.),vec3f(1.,3.,5.),n<vec3f(.0));
  let w=n*n;
  return riverAxis(uv,d,layer,axis.x,gain)*w.x
        +riverAxis(uv,d,layer,axis.y,gain)*w.y
        +riverAxis(uv,d,layer,axis.z,gain)*w.z;
}
// At most one field lookup over the interior of either grid. Only
// the short overlap at the perimeter requires both sets of readings.
struct Reach{
  basis:vec4f, bounds:vec4f, size:vec3f, sun:vec3f, peak:vec2f,
  first:i32, pieces:i32, radius:f32, feather:f32, bias:f32
}
fn riverCoords(p:vec3f,grid:Reach)->vec3f{
  let delta=p.xz-grid.basis.xy;
  if(abs(delta.x)>grid.radius||abs(delta.y)>grid.radius||p.y>grid.bounds.w||p.y<-.46){return vec3f(.0);}
  let q=vec2f(dot(delta,vec2f(grid.basis.z,-grid.basis.w)),dot(delta,grid.basis.wz));
  let extent=vec2f(grid.bounds.x*f32(grid.pieces),grid.bounds.y)*.5;
  let edge=extent-abs(q);
  let weight=smoothstep(0.,grid.feather,min(edge.x,edge.y))*smoothstep(-.46,.061,p.y)*
    (1.-smoothstep(grid.bounds.w-min(5.9,grid.feather),grid.bounds.w,p.y));
  return vec3f(q,weight);
}
fn riverFlux(p:vec3f,n:vec3f,ng:vec3f,thin:bool,prior:vec3f,grid:Reach,coords:vec3f)->vec3f{
  let weight=coords.z;
  if(weight<.001){return prior;}
  let u=vec2f(grid.basis.z,-grid.basis.w);
  let v=grid.basis.wz;
  let q=coords.xy;
  let extent=vec2f(grid.bounds.x*f32(grid.pieces),grid.bounds.y)*.5;
  let offset=ng*select(grid.bias,.385*grid.bias,thin);
  let section=(q+vec2f(dot(offset.xz,u),dot(offset.xz,v))+extent)/grid.bounds.xy;
  let i=clamp(i32(floor(section.x)),0,grid.pieces-1);
  let height=clamp((p.y+offset.y-grid.bounds.z)/(grid.bounds.w-grid.bounds.z),0.,1.);
  let fz=clamp(section.y,.0,1.);
  let pos=vec3f(clamp(section.x-f32(i),0.,1.),height,fz)*(grid.size-1.);
  let row=min(floor(pos.y),grid.size.y-2.);
  let uv=(vec2f(pos.x+row*grid.size.x,pos.z)+.5)/1024.;
  let d=vec3f(grid.size.xz/1024.,pos.y-row);
  // Separate the paths that struck the ground from paths to the dome.
  // The sun itself is evaluated by the moving shadow maps, once.
  let alignment=smoothstep(.31,.98,dot(f.sun.xyz,grid.sun));
  let solar=alignment*f.params.y/1.801*f.lightField.z/1.39*(.26+.74*directSky);
  let gain=vec2f(f.lightField.y/1.093,solar)*grid.peak;
  let field=riverFace(uv,d,grid.first+i,n,gain);
  if(thin){farSide=mix(farSide,riverFace(uv,d,grid.first+i,-n,gain),weight);}
  return mix(prior,field,weight);
}
`;function zu(e){const o=new Set;for(const v of e){if(o.has(v.layer))throw Error("Duplicate irradiance chart index");o.add(v.layer)}const a=e.reduce((v,g)=>Math.max(v,g.layer+1),0);async function n(v,g,w,b){for(const{path:k,layer:z}of e){if(b>z)throw Error("Irradiance chart overlaps a material");const S=new Uint8Array(await w(k));if(S.length!==1024*1024*4)throw Error("Invalid irradiance chart");v.queue.writeTexture({texture:g,origin:[0,0,z]},S,{bytesPerRow:4096,rowsPerImage:1024},[1024,1024,1])}}const t=0,c=8,r=8,l=24+4*r,s=e.flatMap(v=>v.rooms.map(g=>{const[w,b,k]=g.anchor,[z,S,q]=g.outer.map(G=>G*.5),[T,C,L]=g.size,A=g.size.map((G,I)=>(G-1)/(g.high[I]-g.low[I])),j=g.low.map((G,I)=>G-g.anchor[I]-(I===1?S:0)),P=Math.cos(g.face??0),F=Math.sin(g.face??0),B=g.clip??[];if(B.length>r)throw Error("Lighting outline exceeds edge budget "+g.id);const R=new Float32Array(l);if(R.set([w,b+S,k,v.layer,z,S,q,g.offset,...j,T,...A,L,P,F,v.scale,C,g.row??0,B.length,0,0]),B.forEach((G,I)=>R.set(G,24+4*I)),!R.every(Number.isFinite))throw Error("Invalid chart "+g.id);return{x:w,y:b+S,z:k,c:P,s:F,sx:z,sy:S,sz:q,data:R,range:0}})),d=t+4+c*l,u=[];function h(v,g){let w=0;for(const k of s){const z=g.x-k.x,S=g.z-k.z,q=Math.max(Math.abs(z*k.c-S*k.s)-k.sx,0),T=Math.max(Math.abs(g.y-k.y)-k.sy,0),C=Math.max(Math.abs(z*k.s+S*k.c)-k.sz,0),L=q*q+T*T+C*C;if(L>=2209)continue;k.range=L;let A=w++;for(;A>0&&u[A-1].range>L;)u[A]=u[A-1],A--;u[A]=k}const b=w>c?Math.max(25,u[c].range):2209;w=Math.min(w,c),v[t]=w,v[t+1]=b;for(let k=0;k<w;k++)v.set(u[k].data,t+4+k*l)}const f=`
const hasLagoonField=false;
fn outdoorFlux(p:vec3f,n:vec3f,ng:vec3f,thin:bool,prior:vec3f)->vec3f{return prior;}
`;function i(v,g,w,b){const{group:k,extent:z,size:S,count:q,peak:T,sun:C}=v[g];if(!Number.isInteger(q)||q<1||S[0]*S[1]>1024||S[2]*12>1024)throw Error("Exterior chart size");for(let j=0;j<q;j++){const P=e.find(F=>F.layer===v.layer+j);if(!P||P.path!==v.path.replace(/0\.bin\.gz$/,j+".bin.gz"))throw Error("Disconnected exterior chart")}const L=j=>j.map(P=>P.toFixed(9)).join(","),A=Math.hypot(z[0]*q,z[1])*.5+1;return`
const ${g}Grid=Reach(
  vec4f(${L(k)}),vec4f(${L(z)}),vec3f(${L(S)}),
  vec3f(${L(C)}),vec2f(${L(T)}),
  ${v.layer}i,${q}i,${A.toFixed(5)},${w.toFixed(3)},${b.toFixed(4)});
`}function p(){const v=e.find(z=>z.canal);if(!v)return f;const g=[["parish",4.6,.241],["garden",3.25,.159]].map(([z,S,q])=>({key:z,feather:S,bias:q,e:e.find(T=>T[z])})).filter(z=>z.e);let w="",b="riverFlux(p,n,ng,thin,prior,canalGrid,riverCoords(p,canalGrid))",k=i(v,"canal",13,.563);for(const{key:z,feather:S,bias:q,e:T}of g)k+=i(T,z,S,q),w=`
  let near${z}=riverCoords(p,${z}Grid);
  localVolume=max(localVolume,near${z}.z);
  if(near${z}.z>.999){return riverFlux(p,n,ng,thin,prior,${z}Grid,near${z});}${w}`,b=`riverFlux(p,n,ng,thin,${b},${z}Grid,near${z})`;return ku+`
const hasLagoonField=true;
${k}
fn outdoorFlux(p:vec3f,n:vec3f,ng:vec3f,thin:bool,prior:vec3f)->vec3f{
  localVolume=0.;${w}
  return ${b};
}
`}const m=`
fn coveredFloor(p:vec3f)->bool{return false;}
fn roomFlux(p:vec3f,n:vec3f,ng:vec3f,thin:bool)->vec4f{return vec4f(0.);}
`,y=m+f,x=(s.length?wu:m)+p();return{chartDepth:a,chartFloats:d,writeCharts:h,uploadCharts:n,roomCode:x,openRoomCode:y}}const{min:Xo,max:xs,hypot:Cn,abs:Ko,exp:Bi,sin:Ii,sqrt:Su}=Math,wo=(e,o,a)=>xs(o,Xo(a,e));function Kt(e){return!!(e&&e.talons&&e.kind==="scuff"&&e.surface==="roof"&&!e.wet&&!e.submerged&&e.y>.12&&e.ny>.82&&e.ny<1.05&&Cn(e.nx,e.nz)<.34&&Cn(e.tx,e.tz)>.78&&e.force>.052&&Number.isFinite(e.x+e.y+e.z+e.vx+e.vy+e.vz+e.force))}function Tu(e,o,a){if(!e?.talons||e.kind!=="scuff"||!Kt(e)&&(!e.fixed||Ko(e.ny)>.42))return e;const t=Cn(e.tx,e.tz);if(!(t>.6&&t<1.4))return e;const c=e.tx/t,r=e.tz/t,l=e.ny*r,s=e.nz*c-e.nx*r,d=-e.ny*c,u=o?.p;let h=.084,f=.024,i=0,p=!1;const m=o?.elapsed-e.at;if(u&&o?.slide&&o.skate>.44&&m>=0&&m<.052&&a?.length===2){const[y,x]=a,v=.5*(y.x+x.x)-u.x,g=.5*(y.y+x.y)-u.y,w=.5*(y.z+x.z)-u.z,b=Ko((y.x-x.x)*l+(y.y-x.y)*s+(y.z-x.z)*d);Cn(v,g,w)<.72&&b>.048&&b<.396&&(f=wo(v*c+w*r,-.343,.27),i=wo(v*l+g*s+w*d,-.127,.127),h=wo(.5*b,.042,.177),p=!0)}return f=wo(f,-xs(0,e.behind??1),xs(0,e.ahead??1)),{...e,x:e.x+f*c+i*l,y:e.y+i*s,z:e.z+f*r+i*d,behind:(e.behind??8)+f,ahead:(e.ahead??8)-f,tread:h,measured:p}}function Os(e,o){if(!Kt(e)||!Kt(o)||!(o.at>e.at&&o.at-e.at<.148)||e.force>.976)return!1;const a=o.x-e.x,n=o.z-e.z,t=Cn(a,n),c=a*e.tx+n*e.tz;return t>.024&&t<3.86&&c>.932*t&&Ko(a*e.tz-n*e.tx)<.214&&Ko(o.y-e.y)<.084&&e.tx*o.tx+e.tz*o.tz>.961&&c<(e.ahead??0)+(o.behind??0)+.013}function qu(e,o,a,n,t,c,r){if(!Kt(t)||!Number.isFinite(c))return 0;const l=Os(r,t),s=l?t.at-r.at:0,d=t.force>.8,u=ot(137795+(t.id||0)*4793),h=Xo(32,Cn(t.vx,t.vz)),f=Xo(a,d?29:10+Math.round(.15*h));for(let i=0;i<f;i++){const p=o+(n+i)%a*12,m=l&&(i>=10||!d)?(i+u())/f:0,y=i%2===0?1:-1,x=y*((t.tread??.084)+.038*(u()-.5)),v=.062*(u()-.5),g=u()**2,w=.631+h*(.04+.119*u())*g,b=y*(.44+u()**2*(d?3.86:2.51)),k=.74+.864*g+u()**2*(d?2.235:1.261);e[p]=t.x+(l?(r.x-t.x)*m:0)+t.tx*v+t.tz*x,e[p+1]=t.y+.014+.016*u()+(l?(r.y-t.y)*m:0),e[p+2]=t.z+(l?(r.z-t.z)*m:0)+t.tz*v-t.tx*x,e[p+3]=c-m*s+.011*u()**3,e[p+4]=t.tx*w+t.tz*b,e[p+5]=k,e[p+6]=t.tz*w-t.tx*b,e[p+7]=.282+.118*u()+.078*k,e[p+8]=.0065+.009*u()+u()**4*(d?.048:.027),e[p+9]=.82+.18*u(),e[p+10]=u(),e[p+11]=9}return f}function Au(e,o,a,n,t,c){if(!Kt(n)||!(t>=0&&t<.827))return o;const r=Os(c,n),l=r?n.at-c.at:0,s=n.force>.806,d=s?10:6,u=ot(927817+(n.id||0)*863);for(let h=0;h<d&&o<a;h++){const f=h%2===0?1:-1,i=r&&(!s||h>=6)?(h+u())/d:0,p=t+l*i-u()*.007,m=.382+.234*u()+(s?.124:0),y=1.628+Xo(31,Cn(n.vx,n.vz))*(.056+u()*.22),x=f*(.447+1.18*u()+(s?.548:0)),v=.503+.947*u()+(s?.409:0),g=4.51+u()*3.86,w=(u()-.5)*8.55,b=u(),k=u()*6.283,z=.61+.72*u(),S=.048+.032*u()+(s?.03:0),q=.139+.117*u();if(p<.001||p>m)continue;const C=(1-Bi(-g*p))/g,L=y*C+.068*f*Ii(k+p*w)*(p-C),A=f*(n.tread??.084)+x*C,j=n.tx*L+n.tz*A+(r?(c.x-n.x)*i:0),P=.013+v*C+.087*(p-C)*Ii(k+w*p),F=n.tz*L-n.tx*A+(r?(c.z-n.z)*i:0),B=S+q*(Su(p+.021)-.145),R=Cn(y,v,x),G=B+.026*R*Bi(-5.72*p)+.197*B,I=(S/B)**1.395*Ce(0,.023,p)*(1-Ce(.2,1,p/m)),U=z*I*(s?.615:.483);if(U<.002)continue;const M=24*o++;e[M]=n.x+j,e[M+1]=n.y+P,e[M+2]=n.z+F,e[M+3]=B,e[M+4]=(n.tx*y+n.tz*x)/R,e[M+5]=v/R,e[M+6]=(n.tz*y-n.tx*x)/R,e[M+7]=G,e[M+8]=0,e[M+9]=1,e[M+10]=0,e[M+11]=.049-n.y,e[M+12]=U,e[M+13]=k+p*w,e[M+14]=b,e[M+15]=p,e[M+16]=.709,e[M+17]=.351+.091*b,e[M+18]=.223,e[M+19]=1,e[M+20]=j,e[M+21]=P,e[M+22]=F,e[M+23]=p/m}return o}const{floor:ko,abs:Ei,min:Pu,max:Eo,exp:_i}=Math,Ka=(e,o,a)=>Eo(o,Pu(e,a)),Lu=(e,o,a)=>{const n=Ka((a-e)/(o-e),0,1);return n*n*(3-2*n)},Oi=(e,o)=>e*4096+o,ys=new WeakMap,Cu=/^E\/coppi\/colmo\//,Ea=4;function ju(e,o){if(!e||e.from||!Cu.test(e.name)||e.nv>=65536)return;const{vertices:a,indices:n,v0:t,e0:c}=o,r=new Float32Array(a.buffer,a.byteOffset,a.byteLength/4),l=new Float32Array(e.nv*3);for(let d=0;d<e.nv;d++){const u=e.v-t+d,h=3*d;if(a[u*40+27]!==74)return;l[h]=r[u*10],l[h+1]=r[u*10+1],l[h+2]=r[u*10+2]}const s=Uint16Array.from(n.subarray(e.e-c,e.e-c+e.ne));return{xyz:l,ids:s}}function Fu(e,o){const{names:a,values:n,bounds:t,count:c}=e.extensionDraws[0],r=a.map(b=>ju(e.models[b],o));if(!r.some(Boolean))return;const l=new Map,s=17;let d=0,u=0,h=0;for(const b of r)b&&(h+=b.xyz.byteLength+b.ids.byteLength,u=Eo(u,b.xyz.length));const f=new Float64Array(u),i=b=>r[t[b+6]]&&t[b+4]===0&&t[b+7]&1&&t[b+3]<Ea;for(let b=0;b<c;b++)i(b*8)&&d++;const p=new Float32Array(d*s);for(let b=0,k=0;b<c;b++){const z=b*8;if(!i(z))continue;const S=s*k++;p.set(t.subarray(z,z+4),S),p[S+4]=t[z+6],p.set(n.subarray(20*b,20*b+12),S+5);const q=Oi(ko(p[S]/Ea),ko(p[S+2]/Ea));let T=l.get(q);T||(T=[],l.set(q,T)),T.push(S)}const m={caps:d,bytes:h+p.byteLength+f.byteLength,queries:0,rays:0,hits:0,marks:0,visual:[0,0],body:0};function y(b,k,z){if(!Number.isFinite(b+k+z))return;m.queries++;const S=ko(b/Ea),q=ko(k/Ea);let T=.008;for(let C=S-1;C<=S+1;C++)for(let L=q-1;L<=q+1;L++){const A=l.get(Oi(C,L));if(A)for(const j of A){const P=p[j]-b,F=p[j+2]-k,B=p[j+3]+.016;if(P*P+F*F>B*B||Ei(p[j+1]-z)>B+.211)continue;const{xyz:R,ids:G}=r[p[j+4]],I=j+5,U=p[I+3]-b,M=p[I+7]-z,_=p[I+11]-k;m.rays++;for(let O=0;O<R.length;O+=3){const E=R[O],W=R[O+1],H=R[O+2];f[O]=U+p[I]*E+p[I+1]*W+p[I+2]*H,f[O+1]=M+p[I+4]*E+p[I+5]*W+p[I+6]*H,f[O+2]=_+p[I+8]*E+p[I+9]*W+p[I+10]*H}for(let O=0;O<G.length;O+=3){const E=G[O]*3,W=G[O+1]*3,H=G[O+2]*3,D=f[E],N=f[W],ae=f[H];if(D<0&&N<0&&ae<0||D>0&&N>0&&ae>0)continue;const Q=f[E+2],ie=f[W+2],$=f[H+2];if(Q<0&&ie<0&&$<0||Q>0&&ie>0&&$>0)continue;const Y=D*(ie-$)+N*($-Q)+ae*(Q-ie);if(Ei(Y)<1e-10)continue;const K=(N*$-ae*ie)/Y,X=(ae*Q-D*$)/Y;if(K<0||X<0||K+X>1)continue;const te=K*f[E+1]+X*f[W+1]+(1-K-X)*f[H+1];te>T&&te<.203&&(T=te)}}}if(T>.008)return m.hits++,z+T}function x(b){if(!Kt(b))return b;const k=b.tread??.084,z=y(b.x+k*b.tz,b.z-k*b.tx,b.y),S=y(b.x-k*b.tz,b.z+k*b.tx,b.y);if(z==null&&S==null)return b;const q=.5*((z??S)+(S??z));return m.marks++,{...b,y:q,crown:q-b.y}}let v=0,g=-1;function w(b,k,z){m.visual[0]=m.visual[1]=m.body=0;const S=z?.elapsed;if(!Number.isFinite(S)||!k||k.length!==2){g=-1,v=0;return}const q=S-g;(q<0||q>.102||S<.03)&&(v=0),g=S;const T=z.slide;let C,L,A=0;if(T?.roof&&T.ny>.98&&z.skate>.235){const j=k[0],P=k[1];if(C=y(j.x,j.z,T.plane),L=y(P.x,P.z,T.plane),C!=null||L!=null){A=Lu(.228,.667,z.skate);const B=Ka((C??L)+.003-j.y,0,.197)*A,R=Ka((L??C)+.003-P.y,0,.197)*A,G=.5*(B+R),I=q<0||q>.102?1:1-_i(-44*Eo(0,q));v=Ka(v+(G-v)*I,Eo(0,G-.024),G+.024),C=B,L=R}}if(!A){if(v<=2e-4||T&&!T.roof){v=0;return}v*=_i(-19*Ka(q,0,.106)),C=L=v}m.visual[0]=C,m.visual[1]=L,m.body=v;for(let j=0;j<zn;j++){let P=v;if(j>=70)P=j<78?C:L;else if(j>=51&&j<=56){const F=j<54?C:L,B=(j-51)%3;P=B===0?v:B===1?v+.5*(F-v):F}b[16*j+13]+=P}}return{height:y,seat:w,place:x,stats:m}}function Ru(e,o,a){const n=Fu(o,a);return n?ys.set(e,n):ys.delete(e),n}function Uu(e,o,a,n){ys.get(e)?.seat(o,a,n)}const{abs:Tn,min:xc,max:va,atan2:Mu,PI:Di,exp:Wi,cos:yc,sin:Gu,hypot:bs}=Math,kr=(e,o=0,a=1)=>xc(a,va(o,e)),Zo=.524,Jo=.128;function Bu(e,o){if(!/^E\/shutter[0-7]$/.test(e.name)||e.behavior!==26||!e.nv)return;const{vertices:a,v0:n}=o,t=new DataView(a.buffer,a.byteOffset,a.byteLength),c=[[0,0,0],[0,0,0]],r=new Map;for(let s=e.v-n;s<e.v-n+e.nv;s++){const d=40*s,u=a[d+27],h=t.getFloat32(d,!0),f=t.getFloat32(d+4,!0);if(u!==109&&u!==77&&!(u===75&&Tn(f)>.59&&Tn(f)<.83))continue;const i=h<0?-1:1;if(u===109){const p=c[+(i>0)];p[0]+=Tn(h),p[1]+=t.getFloat32(d+8,!0),p[2]++}if(t.getInt16(d+34,!0)!==0)return;r.set(s,i)}if(!c.every(([s,d,u])=>u===24&&Tn(bs(s/u-Zo,d/u-Jo)-.252)<.002))return;const l=c.map(([s,d,u],h)=>{const f=Mu(d/u-Jo,s/u-Zo),i=f>Di*.5?Di-.017:.027;return(h?1:-1)*(f-i)});if(!l.every(s=>Tn(s)<.027)){for(const[s,d]of r)t.setInt16(s*40+34,d*24973,!0);return{ends:l,tags:r}}}function Iu(e){const{mesh:o,angle:a,t:n}=e,t=a.subarray(0,2),c=o.triangles;for(let r=0;r<2;r++){const l=t[r],s=yc(l),d=Gu(l),u=r?Zo:-Zo;for(const h of o.groups[r]){const f=c[h]-u,i=c[h+2]-Jo;n[h]=u+s*f+d*i,n[h+2]=Jo-d*f+s*i}}}function Eu(e,o,a){const n=new Map;let t=-1,c=0,r=0,l=0,s=null;const d={x:0,y:0,z:0},u=a.shutters={total:0,live:0,last:0,deflection:0,leg:[0,0]};function h(i,p){const m=i.elapsed,y=i.slide||i.trim,x=m-t,v=s!==i.moments||x<0||x>.184;if(v){(s!==i.moments||x<0)&&(u.total=u.deflection=0);for(const g of n.values())p(g.index,g.angle.fill(0));n.clear(),c=0}if(t=m,s=i.moments,y?.side&&i.speed>6){const{nx:g,nz:w,tx:b,tz:k,plane:z}=y,S=i.p.x,q=i.p.z,T=S*g+q*w-z,C=kr(i.speed,6,47);d.x=S-T*g,d.z=q-T*w,d.y=i.p.y,o(d,g,w,(L,A,j,P)=>{const F=P[7]-d.x,B=P[15]-d.z,R=bs(P[4],P[12]),G=bs(P[6],P[14]);if(g*P[6]+w*P[14]<.96*G||Tn(g*F+w*B)>.114||Tn(d.y-P[11])>.864*P[9]+.173)return;const U=F*b+B*k,M=b*P[4]+k*P[12];for(let _=0;_<2;_++){const O=A.ends[_],E=U+(_?1:-1)*M*(Tn(O)>.58?.341:.736),W=.38+C*.042;if(E>W||E<-.4-R*.27)continue;let H=n.get(L);H||(H={mesh:A,index:j,t:A.triangles.slice(),angle:new Float32Array(4),force:[0,0],at:[-1,-1]},n.set(L,H),u.total++);const D=Ce(W,.294,E),N=m-H.at[_]<.103;H.force[_]=va(N?H.force[_]:0,D),H.at[_]=m}})}for(const[g,w]of n){const{angle:b,mesh:k,at:z,force:S}=w;let q=!0;for(let T=0;T<2;T++){const C=m-z[T],L=S[T]*Wi(-7.6*C)*yc(C*21.5);b[T+2]=b[T],b[T]=C>.81?0:k.ends[T]*L,(C<.81||b[T+2])&&(q=!1)}p(w.index,b),q?n.delete(g):Iu(w)}return u.live=n.size,v?1:x}function f(i,p,m,y){if(!Number.isFinite(m?.elapsed))return;const x=h(m,y),v=m.slide||m.trim,g=v?.skate??m.skate,w=v?.side&&g>.39&&p?.length===2;let b=0,k=0;if(w){r*v.nx+l*v.nz<.82&&(c=0),r=v.nx,l=v.nz;const z=Ce(.39,.83,g),S=(B,R)=>{const G=B.x*r+B.z*l-v.plane;return d.x=B.x-G*r+v.tx*R,d.y=B.y,d.z=B.z-G*l+v.tz*R,e(d,r,l)},[q,T]=p,C=S(q,0),L=S(T,0),A=va(C,L,S(m.p,-.298),S(m.p,.34),.73*S(m.p,.658)),j=xc(.37,va(.5*(C+L),A-.049))*z,P=j>c?62:17.8;c=kr(c+(j-c)*-Math.expm1(-P*x),va(0,j-.038),.37);const F=B=>kr(B*z,c-.058,c+.056);b=F(C),k=F(L)}else c*=v||m.knock?0:Wi(-26*x),c<5e-4&&(c=0),b=k=c;if(u.leg[0]=b,u.leg[1]=k,u.last=c,u.deflection=va(u.deflection,c),!(!c&&!b&&!k))for(let z=0;z<zn;z++){let S=c;if(z>=70)S=z<78?b:k;else if(z>=51&&z<=56){const q=z<54?b:k;S=c+(q-c)*((z-51)%3)*.5}i[16*z+12]+=r*S,i[16*z+14]+=l*S}}return{panels:n,seat:f}}const{abs:vt,hypot:_u,floor:Qo}=Math,to=16,Ds=.403,bc=(e,o)=>e*4096+o,Ws=e=>e===76||e===107||e===110,wc=e=>e===75||e===109||e===100||e===4,$s=e=>Ws(e)?3:wc(e)?2:e===73||e===71||e===72||e===86||e===103||e===104||e===111?1:0,Ou=/^E\/(?:unit$|(?:door|shutter)\d|ldn\/(?:entry|return|barge|frames?)-)/,ws=19,Vs=new WeakMap,Du=e=>e;function Wu(e,o){if(!e||e.from||!Ou.test(e.name))return;const{vertices:a,indices:n,v0:t,e0:c}=o,r=new Float32Array(a.buffer,a.byteOffset,a.byteLength/4),l=e.e-c+e.ne,s=e.name==="E/unit",d=[],u=Bu(e,o),h=u?[[],[]]:null;for(let f=e.e-c;f<l;f+=3){const i=e.v-t+n[f],p=e.v-t+n[f+1],m=e.v-t+n[f+2],y=a[i*40+27];if(!($s(y)||y===0||y===88))continue;const x=r[i*10+1],v=r[p*10+1],g=r[m*10+1];if(vt(v-x)<3e-5&&vt(g-x)<3e-5)continue;const w=y===88&&r[i*10+9]>=128?110:y;for(const b of[i,p,m]){const k=u?.tags.get(b);k&&h[+(k>0)].push(d.length),d.push(r[b*10],r[b*10+1],r[b*10+2])}d.push(w)}return d.length?{unit:s,triangles:new Float32Array(d),groups:h,ends:u?.ends}:null}function $i(e,o,a,n,t,c,r,l){const s=c,d=r,u=d*a[n+4]-s*a[n+12],h=d*a[n+5]-s*a[n+13],f=d*a[n+6]-s*a[n+14],i=a[n+7]-t.x,p=a[n+15]-t.z,m=d*i-s*p,y=a[n+11]-t.y,x=s*i+d*p,v=a[n+8],g=a[n+9],w=a[n+10],b=s*a[n+4]+d*a[n+12],k=s*a[n+5]+d*a[n+13],z=s*a[n+6]+d*a[n+14],S=l||o.triangles,q=a[n+17];for(let T=0;T<S.length;T+=10){const C=S[T],L=S[T+1],A=S[T+2],j=S[T+3],P=S[T+4],F=S[T+5],B=S[T+6],R=S[T+7],G=S[T+8],I=y+v*C+g*L+w*A,U=y+v*j+g*P+w*F,M=y+v*B+g*R+w*G;if(I>0&&U>0&&M>0||I<0&&U<0&&M<0)continue;const _=m+u*C+h*L+f*A,O=m+u*j+h*P+f*F,E=m+u*B+h*R+f*G;if(_>0&&O>0&&E>0||_<0&&O<0&&E<0)continue;const W=_*(U-M)+O*(M-I)+E*(I-U);if(vt(W)<1e-9)continue;const H=(_*U-I*O)/W,D=(O*M-U*E)/W,N=1-D-H;if(D<0||N<0||H<0)continue;const ae=S[T+9]||q;if(!$s(ae))continue;const Q=b*C+k*L+z*A,ie=b*j+k*P+z*F,$=b*B+k*R+z*G,Y=x+Q*D+ie*N+$*H;if(Y<e.depth||Y>Ds)continue;const K=(U-I)*($-Q)-(M-I)*(ie-Q),X=(E-_)*(ie-Q)-(O-_)*($-Q);W*W<.746*(K*K+X*X)||(e.depth=Y,e.id=ae)}}function $u(e){if(!e)return;const o=e.triangles;let a=0,n=0,t=0;for(let c=0;c<o.length;c+=10)for(let r=0;r<9;r+=3)a=Math.max(a,vt(o[c+r])),n=Math.max(n,vt(o[c+r+1])),t=Math.max(t,vt(o[c+r+2]));return{...e,x:a,y:n,z:t}}function Vu(e,o){const{names:a,values:n,bounds:t,count:c}=e.extensionDraws[0],r=a.map(k=>$u(Wu(e.models[k],o))),l=new Map,s=new Int32Array(c);let d=0,u=0;for(let k=0;k<c;k++){const z=k*20,S=k*8,q=t[S+6],T=r[q];if(!T||t[S+3]>=to-Ds||t[S+4]!==0||!(t[S+7]&1)||T.unit&&!Ws(n[z+16]))continue;const C=n[z+3],L=n[z+11],A=(T.x*n[z])**2+(T.x*n[z+8])**2+(T.z*n[z+2])**2+(T.z*n[z+10])**2,j=T.unit||q>=4095||A>114||n[z+5]<=0||n[z+1]!==0||n[z+4]!==0||n[z+6]!==0||n[z+9]!==0||vt(n[z]*n[z+2]+n[z+8]*n[z+10])>2e-6,P=Qo((j?t[S]:C)/to),F=Qo((j?t[S+2]:L)/to),B=bc(P,F);let R=l.get(B);R||(R={count:0,start:0,end:0},l.set(B,R)),s[k]=j?-(B+1e7):B+1e7,R.count++,d++,j&&u++}let h=0;for(const k of l.values())k.start=k.end=h,h+=k.count*4;const f=new Float32Array(h),i=new Float32Array(u*ws),p=new Uint32Array(f.buffer),m=r.some(k=>k?.ends)?new Uint32Array(d):null,y=new Float32Array(d*5),x=new Int32Array(n.buffer,n.byteOffset,n.length),v=new Uint32Array(1<<Math.ceil(Math.log2(Math.max(4,2*d)))),g=v.length-1;let w=0,b=0;for(let k=0;k<c;k++){const z=s[k];if(!z)continue;const S=l.get(vt(z)-1e7),q=S.end,T=20*k,C=8*k;if(S.end+=4,m&&(m[q>>2]=k),z<0){const L=w*ws;p[q]=4294967295,p[q+1]=L;for(let A=0;A<4;A++)i[L+A]=t[C+A];for(let A=0;A<12;A++)i[L+4+A]=n[T+A];i[L+16]=t[C+6],i[L+17]=n[T+16],w++}else{const L=n[T],A=n[T+2],j=n[T+5],P=n[T+8],F=n[T+10];let B=Math.imul(x[T],17234879)^Math.imul(x[T+2],7907723)^Math.imul(x[T+5],5495579);B^=Math.imul(x[T+8],12670147)^Math.imul(x[T+10],4252607);let R=(B^B>>>16)&g,G;for(;v[R];){const I=v[R]-1,U=I*5;if(y[U]===L&&y[U+1]===A&&y[U+2]===j&&y[U+3]===P&&y[U+4]===F){G=I;break}R=R+1&g}if(G===void 0){if(G=b++,G>=1048576)throw Error("Too many distinct facade transforms");const I=G*5;y[I]=L,y[I+1]=A,y[I+2]=j,y[I+3]=P,y[I+4]=F,v[R]=G+1}p[q]=G<<12|t[C+6],f[q+1]=n[T+3],f[q+2]=n[T+7],f[q+3]=n[T+11]}}return{n:d,pos:f,ids:p,raw:i,meshes:r,cells:l,slots:m,wide:u,unique:b,frames:y.slice(0,b*5)}}function Nu(e,o,a,n,t,c,r,l,s,d,u){for(let h=e.start;h<e.end;h+=4){const f=r[h];if(f===4294967295){if(o.scan)continue;const C=r[h+1],L=a.x-l[C],A=a.y-l[C+1],j=a.z-l[C+2],P=l[C+3]+Ds;L*L+A*A+j*j<=P*P&&$i(o,s[l[C+16]],l,C,a,n,t);continue}const i=s[f&4095],p=5*(f>>>12),m=c[h+2],y=d[p+2],x=o.scan;if(x&&!i.ends||vt(a.y-m)>i.y*y+(x?.184:.001))continue;const v=c[h+1],g=c[h+3],w=a.x-v,b=a.z-g,k=d[p],z=d[p+1],S=d[p+3],q=d[p+4],T=x?2.57:.405;vt(w)>vt(k)*i.x+vt(z)*i.z+T||vt(b)>vt(S)*i.x+vt(q)*i.z+T||(u[4]=k,u[6]=z,u[7]=v,u[9]=y,u[11]=m,u[12]=S,u[14]=q,u[15]=g,x?x(h,i,o.slots[h>>2],u):$i(o,i,u,0,a,n,t,i.ends&&o.panels?.get(h)?.t))}}function Hu(e,o,a){const{n,pos:t,ids:c,raw:r,meshes:l,cells:s,slots:d,wide:u,unique:h,frames:f}=Vu(e,o),i=new Float64Array(ws),p={count:n,cells:s.size,spill:u,transforms:h,bytes:t.byteLength+r.byteLength+f.byteLength+(d?.byteLength||0)+l.reduce((S,q)=>S+(q?.triangles?.byteLength??0),0),requested:0,raised:0,panes:0,wood:0,stone:0},m=new WeakMap,y={depth:0,id:0,slots:d};function x(S,q,T,C){const L=Qo(S.x/to),A=Qo(S.z/to);y.depth=.011,y.id=0,y.scan=C;for(let j=L-1;j<=L+1;j++)for(let P=A-1;P<=A+1;P++){const F=s.get(bc(j,P));F&&Nu(F,y,S,q,T,t,c,r,l,f,i)}return y.scan=null,y.id?y.depth:0}const v=Eu(x,d?x:()=>{},p);y.panels=v.panels;function g(S){if(!S||!S.fixed||S.submerged||S.wet||S.surface!=="wall"||vt(S.ny)>.185||!(S.kind==="scuff"||S.kind==="strike"||S.kind==="wing"))return S;if(m.has(S))return m.get(S);const q=_u(S.nx,S.nz);if(!(q>.82&&q<1.23)||!Number.isFinite(S.x+S.y+S.z))return S;const T=S.nx/q,C=S.nz/q;p.requested++,x(S,T,C);let L=S;if(y.id){p.raised++;const A=Ws(y.id),j=wc(y.id);A?p.panes++:j?p.wood++:p.stone++,L={...S,x:S.x+T*y.depth,z:S.z+C*y.depth,surface:j?"wood":S.surface,plane:$s(y.id),facing:y.id,standOff:y.depth,glaze:A}}return m.set(S,L),L}let w=null,b=null;const k=new WeakMap;function z(S,q){if(!S?.moments)return S;const T=S.moments;T!==w&&(w=T,b=[]);for(let C=0;C<T.length;C++){const L=T[C];if(!L?.talons){b[C]=g(L);continue}let A=k.get(L);A||(A=g(Tu(L,S,q)),a&&(A=a.place(A)),k.set(L,A)),b[C]=A}return b.length=T.length,{moments:b,elapsed:S.elapsed}}return{align:g,contacts:z,stats:p,seat:v.seat}}function Yu(e,o,a){const n=Ru(e,o,a),t=Hu(o,a,n);return n&&(t.stats.crown=n.stats),Vs.set(e,t),t.stats}function Xu(e,o,a,n,t){Vs.get(e)?.seat(o,a,n,t)}function kc(e,o,a){return(Vs.get(e)?.contacts??Du)(o,a)}const Ku=!0,Vi="art/worlds/venice",zc=Object.freeze([-.3087935142,.9049236178,.2928477286]),Ns=Object.freeze([-.7357492553,.2359902194,.6348083566]);function Sc(e){return e.every((o,a)=>Math.abs(o-Ns[a])<1e-5)}const Tc=typeof __EAGLE_DAYLIGHT__>"u"||!__EAGLE_DAYLIGHT__,Zu=[-.92516628,.37800238,.03437376],Ju=[-.72895247,.29904079,.61579455];function qc(e,o,a=Tc){return e?o?a?Ns:zc:Zu:Ju}const Jn=Object.freeze({name:"San Pantalon",ox:-914.927,oz:254.785,xx:-.93041757,xy:-.36650123,upstream:512,bias:0,person:4,people:10,pile:16,capacity:32,cord:48,fragment:80,fragments:112,boats:[-1.843,3.47,-4.699],reach:112});function Qu(e){const o=e?.site;if(!o)return Jn;const{datum:{origin:[a,n],yaw:t},units:c,shift:r,boats:l,people:s}=o,d=s.length===114;if(o.name!=="Rialto"||!d&&s.length!==81||l.length!==14||c.join()!=="512,360,512"||r.join()!==(d?"9.5,24,0":"0,24,0")||![a,n,t,...l.map(m=>m[1])].every(Number.isFinite))throw Error("Invalid Grand Canal datum");const u=16,h=u+s.length,f=64,i=h+f,p=i+f;return{name:o.name,ox:a,oz:n,xx:-Math.cos(t),xy:-Math.sin(t),upstream:c[1],offset:r[0],bias:r[1],court:d,person:u,people:s.length,pile:h,capacity:f,cord:i,fragment:p,fragments:512-p,boats:l.map(m=>m[1]),reach:134}}function eh(e,o=[]){const a=o.filter(t=>(t.x-e.ox)**2+(t.z-e.oz)**2<e.reach**2);return{slots:new Map(a.map((t,c)=>[t.id,c])),posts:a.map((t,c)=>({...t,id:c}))}}function th(e,o=Tc){if(e.fragment+e.fragments>512||e.person+e.people>e.pile||e.pile+e.capacity>e.cord||e.cord+e.capacity>e.fragment)throw Error("Overlapping pose fields");return`
const rioAnchor=vec3f(${e.ox},0.,${e.oz});
const rioAcross=vec2f(${e.xx},${e.xy});
const rioUpriver=vec2f(${e.upstream}.0,${e.bias}.0);
const rioLateral=${(e.offset||0).toFixed(1)};
const rioFirstActor=${e.person}u;
const rioPeople=${e.people}u;
const rioFirstPile=${e.pile}u;
const rioMaxPiles=${e.capacity}u;
const rioFirstTie=${e.cord}u;
const rioFirstPiece=${e.fragment}u;
const rioMaxPieces=${e.fragments}u;
const rioHubs=array<f32,${e.boats.length}>(${e.boats.map(a=>a.toFixed(5)).join(",")});
const rioBoatCount=${e.boats.length}u;
const rioGrand=${e.person===16};
const rioCourt=${!!e.court};
const rioLow=${!!e.court&&o};
const rioKey=vec3f(${qc(e.person===16,e.court,o).join(",")});
`}function nh(e,o,a){const{xx:n,xy:t,ox:c,oz:r}=o,l=e.records.map(([h,f,i,p,m,y,x,v,g,w])=>{const b=.5*(m+v),k=.5*(y+g),z=.5*(v-m),S=.5*(g-y),q=h.startsWith("Voga · ")?h.slice(7):h.split(" · ")[0],T=f==="05"?4.15:f==="08"?.622:.151;return{x:c+n*b+t*k,z:r+t*b-n*k,y:.5*(w+x),w:Math.abs(n)*z+Math.abs(t)*S+T,d:Math.abs(t)*z+Math.abs(n)*S+T,h:.5*(w-x)+T,start:i,count:p,hull:a?.has(q)?q:null}}),s=new Float64Array(28);function d(h,f,i,p){const m=f*7;for(let y=0;y<4;y++){const x=h[y*4+3]+p*h[y*4+i];s[m+y]=x,y!==3&&(s[m+4+y]=Math.abs(x))}}function u(h){for(let f=0;f<28;f+=7)if(s[f]*h.x+s[f+1]*h.y+s[f+2]*h.z+s[f+3]+s[f+4]*h.w+s[f+5]*h.h+s[f+6]*h.d<0)return!1;return!0}return function(f,i,p){i&&(d(i,0,0,-1),d(i,1,0,1),d(i,2,1,-1),d(i,3,1,1));let m=0,y=0,x=0;for(const v of l)v.hull&&p(v.hull)||i&&!u(v)||(m+y!==v.start&&(y&&f.drawIndexed(y,1,m),m=v.start,y=0),y+=v.count,x+=v.count);return y&&f.drawIndexed(y,1,m),x/3}}function Ac(e=""){const o=new URLSearchParams(e).get("sun");if(o&&o.startsWith("v:")){const c=o.slice(2).split(",").map(Number);if(c.length===3&&c.every(Number.isFinite))return Qa(eo(),c)}if(o==null&&new URLSearchParams(e).get("look")!=="base"&&Ku)return Qa(eo(),[-.86,.182,.477]);const a=typeof __EAGLE_DAYLIGHT__<"u"&&__EAGLE_DAYLIGHT__,n=o==null?a:o==="high",t=o==="dawn"?[.874,.192,-.58]:n?zc:Ns;return Qa(eo(),t)}function ah(e){if(!(e instanceof Uint32Array)||e.length<4||![826623809,843401025,860178241].includes(e[0])||e[1]!==e.length||e[2]>32||4+8*e[2]>e.length||e[2]&&(!e[3]||e[3]>4096))throw Error("Incomplete surface-light field");let o=4+8*e[2];for(let a=0;a<e[2];a++){const n=4+a*8,[t,c,r,l,s]=e.subarray(n+3,n+8);if(t<2||t>16||!c||!r||!l||s<o||s+6*c*r*l>e.length)throw Error("Invalid lighting tile range");o=s+6*c*r*l}return{regions:e[2],paths:e[3],bytes:e.byteLength}}function oh(e,o){const a=o.indirect||new Uint32Array([826623809,4,0,0]);e.info.surfaceLight=ah(a);const n=e.buffer("Traced courtyard irradiance",a,GPUBufferUsage.STORAGE);return delete o.indirect,n}function rh(e,o){const a=o.compass||new Uint32Array([826492737,4,0,0]);e.info.compass={regions:a[2],paths:a[3],bytes:a.byteLength};const n=e.buffer("Directional light for moving surfaces",a,GPUBufferUsage.STORAGE);return delete o.compass,n}function sh(e,o){const a=e.find(l=>l.name==="E/area/r304-acqua");if(!a)return;const n=new Float32Array(o.buffer,o.byteOffset,o.byteLength/4),t=.7679236503481687,c=.6405413860446049;let r=0;for(let l=a.v*10;l<(a.v+a.nv)*10;l+=10){const s=n[l]-4.445,d=n[l+1],u=n[l+2]+13.245,h=t*s+c*u,f=c*s-t*u;if(!(h<27.96||h>29.11||f<-117.29||f>-116.99||d<1.11||d>1.679)){if(f>-117.144&&d<1.149)n[l+1]=1.866;else{const i=-116.83-(h-28.05)*.224-f+(1.66-d)*.37;n[l]+=c*i,n[l+2]-=t*i}r++}}if(!r)throw Error("Missing terminal pier of Ca Dolfin")}const ih=[...Array.from({length:30},(e,o)=>202702+Math.floor(o/3)*5+o%3),268451,268455,268459,268463,268467,268471,268475,268479,268452,268456,268460,268464,268468,268472,268476,268480,268469,268473,268477,268481,190489,190492,190495,190498,190501,190490,190493,190496,190499,190502,191424,191428,191425,191429,191426,191430,192815,192820,192825,192816,192821,192826,192817,192822,192827,268364,268369,268365,268370,268301,268306,268311,268316,268302,268307,268312,268317,268440,268444];function lh(e,o,a,n){if(o.length<20*268482||!e.some(c=>c.name==="E/area/r304-acqua"))return;const t=e.map(c=>/^E\/(?:shutter|oculus|gothic|door)/.test(c.name));for(let c=0,r=0;c<a.length;c+=8,r+=20){if(!t[a[c+6]])continue;const l=o[r+3]-4.445,s=o[r+11]+13.245,d=.76792365*l+.64054139*s,u=.64054139*l-.76792365*s,h=.76792365*o[r+2]+.64054139*o[r+10],f=.76792365*o[r+10]-.64054139*o[r+2],i=d>-614&&d<-115&&u>87&&u<155&&f>.27,p=d>-139&&d<-83&&u>17&&u<118&&h>.58,m=d>-287&&d<-95&&u>538&&u<626&&f>.1,y=d>-223&&d<-101&&u>136&&u<174&&f>.41;(i||p||m||y)&&(a[c+5]=Math.max(a[c+5],m?1172:984))}for(const[c,r]of[[684396,"E/lionBronze"],[684482,"E/lionBronze"],[684439,"E/prophet"],[684525,"E/prophet"],[684526,"E/angel"]]){if(e[a[8*c+6]]?.name!==r)throw Error("Unrecognised casting "+c);a[8*c+4]=1e5,a[8*c+5]=100001}for(const[c,r]of[721083,721084,721085].entries()){if(e[a[8*r+6]]?.name!=="E/bundle"||Math.abs(o[20*r+3]+689.613)>.05)continue;const l=[-.24,1+.52*c-o[20*r+7],-.18];for(let s=0;s<3;s++)o[20*r+4*s+3]+=l[s],a[8*r+s]+=l[s];c===2&&(a[8*r+4]=1e5,a[8*r+5]=100001)}for(const c of[...n,...ih]){const r=c*20,l=e[a[8*c+6]]?.name;if(!l?.startsWith("E/shutter"))throw Error("Unrecognised insert "+c+": "+l);for(let s=0;s<3;s++){const d=r+4*s,u=-1.209*o[d+2];o[d+3]+=u,a[8*c+s]+=u}}}function ch(e,o,a,n,t){const c=new DataView(o).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(o,4,c))),{version:l,nv:s,ne:d,models:u,count:h}=r;if(l!==1)throw Error("Rebuild the domestic geometry");let f=c+7&-4;const i=new Uint8Array(o,f,s*wn);sh(u,i),f+=i.byteLength;const p=new Uint32Array(o,f,d),m=u.filter(g=>g.head!=null);m.length&&us(m,i,p),f+=p.byteLength;const y=new Float32Array(o,f,h*20);f+=y.byteLength;const x=new Float32Array(o,f,h*8);if(lh(u,y,x,t),f+x.byteLength!==o.byteLength)throw Error("Incomplete neighbourhood");const v=[];for(const g of u){if(e.models[g.name])throw Error("Duplicate detail "+g.name);e.models[g.name]={...g,v:g.v+a,e:g.e+n},v.push(g.name)}return(e.extensionDraws??=[]).push({names:v,count:h,values:y,bounds:x}),{vertices:i,indices:p}}function fh(e,o,a){if(!e.extensionDraws)return{values:o,bounds:a,added:0};const n=e.extensionDraws.reduce((l,s)=>l+s.count,0);let t=o.length/20;const c=new Float32Array(o.length+20*n),r=new Float32Array(8*(t+n));c.set(o),r.set(a);for(const l of e.extensionDraws){c.set(l.values,20*t),r.set(l.bounds,8*t);const s=l.names.map(u=>e.models[u]),d=(t+l.count)*8;for(let u=t*8;u<d;u+=8){const h=s[r[u+6]];r[u+6]=h.id,h.capacity++,h.passMask|=r[u+7]}t+=l.count}return delete e.extensionDraws,{values:c,bounds:r,added:n}}function dh(e){return async o=>{const a=await e.read(o),n=o.endsWith(".webp")?"image/webp":o.endsWith(".png")?"image/png":"image/jpeg";return createImageBitmap(new Blob([a],{type:n}))}}async function uh(e,o,a=()=>{}){const{expand:n,plan:t}=o,[c,r,l]=await Promise.all([n("art/sculpt.bin.gz",R=>a(.55*R)),n("art/dialogue.bin.gz"),n("art/underleaf.bin.gz")]),s=new Uint32Array(c,0,1)[0],d=JSON.parse(new TextDecoder().decode(new Uint8Array(c,4,s)));if(d.version!==1)throw Error("Rebuild the art library with npm run sculpt.");const u=s+7&-4,h=new Uint8Array(c,u,d.nv*wn),f=new Uint32Array(c,u+h.byteLength,d.ne);d.eyes=Pf(d,h),d.poseBounds=Lf(d.models,h),d.crowns=Cf(d,h),jf(d,h),d.lightSamples=Ff(d,h,l),d.looseVertices=Rf(d,h),Uf(d,h,Yf),d.nets=Mf(d,h);for(const R of[Gf,Bf,If,Ef,_f,Of])R(d,h,f);us(d.models,h,f);const i={v:new Uint8Array,e:new Uint32Array},p=Df(d,h,f,d.nv+i.v.byteLength/wn),m=Wf(d,h,f,d.nv+(i.v.byteLength+p.byteLength)/wn),y=$f(d,h);us(y.extra,h,y.index);for(const R of Object.values(y.extra))R.e+=d.ne+i.e.length;Object.assign(d.models,y.extra);const x=h.byteLength+i.v.byteLength+p.byteLength+m.byteLength,v=f.length+i.e.length+y.index.length,g={vertices:new Uint8Array,indices:new Uint32Array},w=o.baked.districts;let b=x+g.vertices.byteLength,k=v+g.indices.length;const z=[];for(const R of w){const{vertices:G,indices:I}=ch(d,await n(R),b/wn,k,o.film.aerialBays);z.push({vertices:G,indices:I,v0:b/wn,e0:k}),b+=G.byteLength,k+=I.length}const S=Yu(e,d,z[0]),q=Vf(d,[{vertices:h,indices:f,v0:0,e0:0},...z],b/wn,k);z.push(q),b+=q.vertices.byteLength,k+=q.indices.length;const T=Nf(d.models,[h,i.v,p,m,g.vertices],z.map(R=>R.vertices),e.device.limits.maxBufferSize),C=T.map(({bytes:R},G)=>e.buffer("Sculpted vertices"+(G?" "+G:""),R,GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST)),L=e.buffer("Sculpted faces",4*k,GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST),A=16*1024*1024;let j=0,P=0;async function F(R,G){let I=0;for(const U of G){const M=new Uint8Array(U.buffer,U.byteOffset,U.byteLength);for(let _=0;_<M.length;_+=A){const O=M.subarray(_,_+A);e.write(R,O,I),I+=O.byteLength,j++,await e.device.queue.onSubmittedWorkDone(),P+=O.byteLength,a(.55+.45*P/(b+L.size))}}if(I!==R.size)throw Error("Incomplete geometry upload "+R.label)}for(const[R,G]of T.entries())await F(C[R],G.streams);await F(L,[f,i.e,y.index,g.indices,...z.map(R=>R.indices)]),e.info.geometry={trimData:S,bytes:P,chunk:A,pages:j,pageBytes:A,vertexBytes:b,indexBytes:L.size,vertexPages:T.map(R=>R.bytes),maxBufferSize:e.device.limits.maxBufferSize};const B=e.buffer("Local expression keys",new Uint8Array(r),GPUBufferUsage.STORAGE);return e.info.geometry.nv=b/wn,e.info.geometry.ne=k,e.info.geometry.districts=d.extensionDraws.map(R=>R.count),{...d,vertex:C[0],vertexPages:C,index:L,dialogue:B,plan:t}}const hh=["","white_plaster_02","old_stone_wall_02","cobblestone_floor_05","rough_wood","thatch_roof_angled","dirt_floor","leafy_grass","plastered_stone_wall_diff"],en=e=>"env/"+e+".jpg",ph=`
@group(0) @binding(0) var t: texture_2d<f32>;
@group(0) @binding(1) var extra: texture_2d<f32>;
@group(0) @binding(2) var s: sampler;
struct V { @builtin(position) position:vec4f, @location(0) uv:vec2f }
@vertex fn screen(@builtin(vertex_index) i:u32)->V{
  let st=vec2f(f32(i&1u)*2.,f32(i&2u));
  return V(vec4f(st*vec2f(2.,-2.)-vec2f(1.,-1.),0.,1.),st);
}
@fragment fn copy(v:V)->@location(0) vec4f{return textureSampleLevel(t,s,v.uv,0.);}
@fragment fn white(v:V)->@location(0) vec4f{return vec4f(1.);}
// Weight linear leaf radiance by area *before* the mip filter. Keep
// the far side of a cutout from bleeding black across the lamina.
@fragment fn foliage(v:V)->@location(0) vec4f{
  let paint=textureSampleLevel(t,s,v.uv,0.);
  return vec4f(paint.rgb*paint.a,paint.a);
}
@fragment fn mask(v:V)->@location(0) vec4f{
  let a=textureSampleLevel(extra,s,v.uv,0.).r;
  return vec4f(textureSampleLevel(t,s,v.uv,0.).rgb*a,a);
}
@fragment fn relief(v:V)->@location(0) vec4f{
  // The sRGB channels carry reflectance. Alpha stays linear and
  // carries the measured height of the same small piece of render.
  return vec4f(textureSampleLevel(t,s,v.uv,0.).rgb,textureSampleLevel(extra,s,v.uv,0.).r);
}
@fragment fn pbr(v:V)->@location(0) vec4f{
  let nr=textureSampleLevel(t,s,v.uv,0.).rg;
  let ar=textureSampleLevel(extra,s,v.uv,0.).rg;
  return vec4f(nr,ar.g,ar.r);
}
@fragment fn wall(v:V)->@location(0) vec4f{return vec4f(textureSampleLevel(t,s,v.uv,0.).rg,.82,1.);}
@fragment fn flat(v:V)->@location(0) vec4f{return vec4f(.5,.5,.87,1.);}
`;async function mh(e,o,a,n=()=>{}){const{expand:t}=a,c=dh(a),{chartDepth:r,uploadCharts:l}=a.radiance,{device:s,tex:d,group:u,layout:h,pipelineLayout:f}=e,i=await e.shader("Material packing + mipmaps",ph),p=GPUShaderStage.FRAGMENT,m=h("Atlas input",[[p,"float"],[p,"float"],[p,"filtering"]]),y=f(m),x=GPUTextureUsage.COPY_DST,v="rgba8unorm",g="rgba8unorm-srgb",w=s.createSampler({label:"Material filtering",magFilter:"linear",minFilter:"linear",mipmapFilter:"linear",maxAnisotropy:4,addressModeU:"repeat",addressModeV:"repeat"}),b=s.createSampler({magFilter:"linear",minFilter:"linear",mipmapFilter:"linear"}),k=s.createSampler({magFilter:"linear",minFilter:"linear",mipmapFilter:"linear",addressModeU:"repeat"}),z=["expressionA","expressionB"];o.textures[46]="art/dye.webp",(o.details??={})[38]="art/trace_dye.webp",o.textures[45]="art/willow.webp",o.textures[54]=Vi+".sheets.webp",(o.details??={})[37]="art/willow_blade.webp";const S=1,q=Math.max(54,41+z.length,27+wr.length,...Object.keys(o.textures).map($=>+$+1))+S,T=o.details||{},C=Math.max(46,24+z.length,10+wr.length,...Object.keys(T).map($=>+$+1)),L=d("Pigments",1536,1536,g,0,q+1,11),A=Math.max(r,C)+S,j=d("Normal, roughness and occlusion",1024,1024,v,x,A+3,11);await l(s,j,t,C);const P=new Map,F=new Map,B=($,Y)=>(P.has($)||P.set($,c($).then(K=>{const X=d($,K.width,K.height,Y,x);return s.queue.copyExternalImageToTexture({source:K},{texture:X},[K.width,K.height]),K.close(),X})),P.get($)),R=()=>s.createCommandEncoder({label:"Prepare texture array"});let G=R();function I($,Y,K,X,te="copy",me=X){const re=$.format,ge=te+re;F.has(ge)||F.set(ge,s.createRenderPipeline({label:"Pack "+ge,layout:y,vertex:{module:i,entryPoint:"screen"},fragment:{module:i,entryPoint:te,targets:[{format:re}]}}));const be=$.createView({dimension:"2d",baseMipLevel:K,mipLevelCount:1,baseArrayLayer:Y,arrayLayerCount:1}),xe=G.beginRenderPass({colorAttachments:[{view:be,loadOp:"clear",storeOp:"store"}]});return xe.setPipeline(F.get(ge)),xe.setBindGroup(0,u(ge,m,[X,me,b])),xe.draw(3),xe.end(),be}function U($,Y,K,X="copy",te=K){let me=I($,Y,0,K,X,te);for(let re=1;re<$.mipLevelCount;re++)me=I($,Y,re,me)}const M=d("Blank",1,1,v),_=[async()=>{const $="art/skinpaths.bin.gz",Y=new Uint8Array(await t($));if(Y.length!==4194304)throw Error("Invalid fitted skin layer");const K=d("Skin paths and curvature",1024,1024,v,x);s.queue.writeTexture({texture:K},Y,{bytesPerRow:4096},[1024,1024,1]),P.set($,Promise.resolve(K)),U(j,A,K)},async()=>{const $="art/aggregate.bin.gz",Y=new Uint8Array(await t($));if(Y.length!==4194304)throw Error("Invalid mineral layer");const K=d("Aggregate at 625 microns",1024,1024,v,x);s.queue.writeTexture({texture:K},Y,{bytesPerRow:4096},[1024,1024,1]),P.set($,Promise.resolve(K)),U(j,A+1,K)},async()=>{U(L,q,await B("art/timber.webp",g)),U(j,A+2,await B("art/trace_timber.webp",v))},async()=>{const[$,Y,K,X]=await Promise.all(["Diffuse","Displacement","nor_gl","arm"].map((te,me)=>B(Vi+".intonaco_"+te+".jpg",me===0?g:v)));U(L,q-1,$,"relief",Y),U(j,A-1,K,"pbr",X)},...["roof_tiles","medieval_red_brick","red_slate_roof_tiles_01"].map(($,Y)=>async()=>{const[K,X,te]=await Promise.all(["Diffuse","nor_gl","arm"].map((me,re)=>B("art/worlds/both."+$+"_"+me+".jpg",re===0?g:v)));U(L,51+Y,K),U(j,43+Y,X,"pbr",te)}),async()=>U(j,36,await B("art/trace_lime.webp",v)),async()=>U(j,34,await B("art/trace_burnish.webp",v)),async()=>U(j,33,await B("art/trace_canopy.webp",v)),async()=>{U(L,43,await B("art/lajas.webp",g)),U(j,26,await B("art/trace_lajas.webp",v))},...z.map(($,Y)=>async()=>{U(L,41+Y,await B("art/"+$+".webp",g)),U(j,24+Y,await B("art/trace_"+$+".webp",v))}),...wr.map(($,Y)=>async()=>{const[K,X,te]=await Promise.all(["diff","nor_gl","arm"].map((me,re)=>B("env/"+$+"_"+me+".webp",re===0?g:v)));U(L,27+Y,K),U(j,10+Y,X,"pbr",te)}),...hh.map(($,Y)=>async()=>{const K=$?await B(en($),g):M;if(U(L,Y,K,$?"copy":"white"),Y===Ba.grass||!$)U(j,Y,M,"flat");else if(Y===Ba.wear)U(j,Y,await B(en("plastered_stone_wall_nor_gl"),v),"wall");else{const[X,te]=await Promise.all(["_nor_gl","_arm"].map(me=>B(en($+me),v)));U(j,Y,X,"pbr",te)}}),...Object.entries(T).map(([$,Y])=>async()=>U(j,Number($),await B(Y,v))),...Object.entries(o.textures).map(([$,Y])=>async()=>U(L,Number($),await B(Y,g),+$===Ba.canopy||+$==45||+$==48?"foliage":"copy")),async()=>{U(L,Ba.bark,await B(en("bark_willow_diff"),g)),U(j,9,await B(en("bark_willow_nor_gl"),v),"pbr",await B(en("bark_willow_arm"),v))},async()=>U(L,Ba.blade,await B(en("island_tree_03_leaves_diff"),g),"mask",await B(en("island_tree_03_leaves_alpha"),v))],O=[];for(let $=0;$<_.length;$+=2){await Promise.all(_.slice($,$+2).map(K=>K())),s.queue.submit([G.finish()]);let Y=0;for(const K of P.values()){const X=await K;Y+=X.width*X.height*4,X.destroy()}O.push(Y),P.clear(),await s.queue.onSubmittedWorkDone(),n(.85*Math.min(1,($+2)/_.length)),G=R()}const E=await c(en("sky"));e.info.uploads={batches:O.length,maxBytes:Math.max(...O),sourceBytes:O.reduce(($,Y)=>$+Y,0),skyBytes:E.width*E.height*4};const W=d("Dawn panorama",E.width,E.height,g,x,1,10);if(s.queue.copyExternalImageToTexture({source:E},{texture:W},[E.width,E.height]),E.close(),W.width<8192||W.height<4096)throw Error("Sky and light maps do not fit the panorama");if(Ac(globalThis.location?.search)[1]>.6){const $=await t("art/kloof.bin.gz");if($.byteLength!==4100*1028*4)throw Error("Incomplete upper hemisphere");s.queue.writeTexture({texture:W},$,{bytesPerRow:4100*4},[4100,1028])}const H=await t("art/convection.bin.gz"),{weather:D,release:N}=await Hf(e,G,W,H,.903),ae=await t("art/entrainment.bin.gz");if(ae.byteLength!==96**3*4)throw Error("Incomplete fine eddy field");const Q=s.createTexture({label:"Subcell rotation",dimension:"3d",size:[96,96,96],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|x});s.queue.writeTexture({texture:Q},ae,{bytesPerRow:384,rowsPerImage:96},[96,96,96]);let ie=W.createView({baseMipLevel:0,mipLevelCount:1});for(let $=1;$<W.mipLevelCount;$++)ie=I(W,0,$,ie);return s.queue.submit([G.finish()]),M.destroy(),N(),await s.queue.onSubmittedWorkDone(),n(1),{material:L,physical:j,sky:W,cumulus:D,eddies:Q,trilinear:w,filter:b,skySampler:k}}const{sin:$n,cos:_o,hypot:vh,exp:gh,min:Pc,max:oo,sqrt:xh}=Math,zo=(e,o,a)=>Pc(a,oo(o,e)),la=new Float64Array(12);function yh(e){e.creel=[],e.cast=e.carryingFish=!1,e.lastToes=null}function bh(e,o,a){const n=e.creel.at(-1),t=e.carryingFish&&n;if(e.cast=!!(o.snatch&&!t&&!e.target&&!e.carry&&!e.swoopSpent&&!e.waterRun&&!e.windowPass&&!e.resting&&e.speed>9.6&&e.floor<=.02&&e.p.y<1.213&&!e.entryPitch&&e.impact<.12),e.cast||t){const c=t?Ce(.014,.094,e.elapsed-n.at):0,r=1-.39*c;e.reach+=(r-e.reach)*(1-gh(-39*a)),e.grip=c}else e.lastToes=null}function wh(e,o,a,n,t,c,r){const[l,s,d,u,h]=r,f={pool:o.id,index:n,foot:t,gap:c,length:u,x:l,y:s,z:d,yaw:h,seed:a.seed,phase:a.phase},p=mc(e,"fish","Silver catch",315,"fishing."+o.id,f)?e.moments.at(-1):Es(e,"fish",l,s,d,f);e.creel=[...e.creel.filter(m=>e.elapsed-m.at<17).slice(-7),p],e.cast=!1,e.carryingFish=!0,e.lastToes=null,e.swoopSpent=!0}function kh(e,o,a){const[n,t,c,r,l,s]=a,d=$n(l)*_o(s),u=$n(s),h=_o(l)*_o(s),f=e.x-o.x,i=e.y-o.y,p=e.z-o.z,m=o.x-n,y=o.y-t,x=o.z-c,v=oo(1e-8,f*f+i*i+p*p),g=f*d+i*u+p*h,w=m*d+y*u+x*h,b=m*f+y*i+x*p;let k=zo((w*g-b)/oo(1e-8,v-g*g),0,1),z=zo(w+k*g,-.341*r,.34*r);return k=zo((z*g-b)/v,0,1),z=zo(w+k*g,-.341*r,.34*r),vh(m+k*f-z*d,y+k*i-z*u,x+k*p-z*h)}function zh(e,o,a,n){if(e.carryingFish){const l=e.creel.at(-1),s=e.elapsed-l.at,d=o.talons[l.foot],u=.286,h=oo(d.y,.018),f=oo(-5.2,Pc(1.24,e.vy*.215))-.63,i=(f+xh(f*f+19.62*h))/9.81,p=n.land(d.x+e.vx*u*i,d.z+e.vz*u*i);(e.waterRun||e.impact>.64||s>1.35&&!e.floor&&d.y<5&&p===0)&&(l.release={at:e.elapsed,x:d.x,y:d.y,z:d.z,vy:f,vx:e.vx*u,vz:e.vz*u,yaw:e.yaw,duration:i},e.carryingFish=!1,Es(e,"release",d.x,d.y,d.z,{pool:l.pool,foot:l.foot}));return}if(!e.cast||e.reach<.51||e.impact>.16||e.floor>.02)return;const t=o.talons,c=e.lastToes??(e.lastToes=t.map(l=>({x:l.x,y:l.y,z:l.z}))),r=e.elapsed;if(a.nearby(e.p.x,e.p.z,4.14,l=>{if(e.carryingFish)return;const s=e.shoals.findLast(d=>d.id===l.id&&d.at<=r);for(let d=0;d<l.feeders.length;d++){if(e.creel.some(f=>f.pool===l.id&&f.index===d&&r-f.at<17))continue;const u=l.feeders[d],h=e.leaps.findLast(f=>f.id===l.id&&f.i===d&&f.t<=r);if(!(!u.surface&&!h)&&(hs(la,0,l,u,s,h,r),!(la[1]<-.187||la[1]>e.p.y+.08)))for(let f=0;f<2;f++){const i=kh(c[f],t[f],la);if(i<.087+la[3]*.119){wh(e,l,u,d,f,i,la);return}}}}),!e.carryingFish)for(let l=0;l<2;l++)c[l].x=t[l].x,c[l].y=t[l].y,c[l].z=t[l].z}function Ni(e,o,a,n,t,c){const r=n-a.at,l=t.talons[a.foot],s=a.release,d=s&&n>=s.at,u=d?n-s.at:0;if(d&&u>s.duration+.21)return!1;const h=Ce(0,.059,r),f=d?s.x+u*s.vx:l.x,i=d?s.y+u*(s.vy-4.905*u):l.y,p=d?s.z+u*s.vz:l.z;e[o]=a.x+(f-a.x)*h,e[o+1]=a.y+(i-a.y)*h-.013,e[o+2]=a.z+(p-a.z)*h,e[o+3]=a.length;const m=(d?s.yaw:c.yaw)+(a.foot?1:-1)*1.422,y=Math.atan2($n(m-a.yaw),_o(m-a.yaw));return e[o+4]=a.yaw+y*h+.073*$n(38*r),e[o+5]=.216*$n(24*r)-u*.53,e[o+6]=.227*$n(35*r)+.78*h+4.11*u,e[o+7]=r*43.27+a.phase,e[o+8]=1.43,e[o+9]=.42*$n(28*r),e[o+10]=a.seed,e[o+11]=a.phase,!0}const{sin:Sh,cos:Th,abs:So}=Math;function qh(e){const o=[];for(const a of e.rooms||[]){const n=a.sash;if(!(!n||!a.screen))for(const t of a.reverseScreen?[a.screen,a.reverseScreen]:[a.screen]){const c=t.side,r=c===1?a.front:a.back,l=a.y+r.sill,s=a.y+r.head,d=Sh(a.face),u=Th(a.face),h=(a.depth*.5-n.seat)*c,f=a.x+n.centre*u+h*d,i=a.z-n.centre*d+h*u,p=n.width*.5,m=n.thickness*.5,y=So(u)*p+So(d)*m,x=So(d)*p+So(u)*m;o.push({x:f,z:i,lo:l,hi:s,w:p,d:m,c:u,s:d,kind:"wall",round:!1,x0:f-y,x1:f+y,z0:i-x,z1:i+x,stamp:0,dx:0,dz:0,screenId:t.id??a.id})}}e.sashes=o}function Ah(e,o,a){const{p:n}=e;for(const t of o)n.y<t.lo-.08||n.y>t.hi+.08||n.x<t.x0-4.1||n.x>t.x1+4.1||n.z<t.z0-4.1||n.z>t.z1+4.1||e.screens.has(t.screenId)||a.push(t)}const{PI:Hi,sin:Aa,cos:ro,max:Lc,min:ks,hypot:Oo}=Math;function zr(e,o,a,n,t,c,r,l=!1){const s=p=>e.portals.find(m=>m[0]==="lock"+p)[3],d=s(n),u=s(t),h=(u-d)/2,f=(d+u)/2,i=[];for(let p=0;p<=46;p++){const m=Hi*p/46;i.push([o-h*Aa(m),f+h*ro(m)])}for(let p=o+9;p<a-3;p+=9)i.push([p,d]);for(let p=0;p<=46;p++){const m=Hi*p/46;i.push([a+h*Aa(m),f-h*ro(m)])}for(let p=a-9;p>o+3;p-=9)i.push([p,u]);return i.push(i[0]),l&&i.reverse(),["Locks "+t+" and "+n,c,r,!1,i]}function Ph(e){if(e.id!=="london"||e.harbour.lanes.some(a=>a[0]==="Locks 8 and 10"))return;const o=e.harbour;o.lanes.push(zr(e,-193,137,10,8,2.235,24),zr(e,-172,164,5,3,2.46,22,!0),zr(e,-163,99,16,14,2.119,18)),e.quays?.lanes&&o.lanes.push(...e.quays.lanes)}function Lh(e){if(e.id!=="london"||e.rush)return;e.rush=!0;let o=0;for(const a of e.walks){const[n,t,c,r,l,s,d]=a,u=(n+c)*.5,h=(t+r)*.5,f=Oo(c-n,r-t),i=Math.abs(u)<615&&Math.abs(h)<283,p=u>338&&u<524&&h>-1139&&h<-987,m=Oo(u+945,h+1580)<92,y=Oo(u+487,h+494)<166,x=d?.367:p?.317:i?.192:m?.191:y?.165:0;if(!x||f<4.9||l<.472)continue;const v=Lc(s,ks(Math.round(f*x),Math.floor(f*.431)));a[5]=v,o+=v-s}e.extraWalkers=o}function Ch(e){if(e.id!=="london")return;const o=e.fires.filter(n=>n[0]===null||n[2]===null);if(!o.length)return;const a=new Map;for(const n of e.blocks)n[8]&&!a.has(n[8])&&a.set(n[8],n);if(o.length===e.rooms.length)for(const[n,t]of e.rooms.entries()){const c=a.get(t.id);if(!c||Oo(c[0]-t.x,c[2]-t.z)>.04)continue;const r=-t.width*.278,l=c[5]*.27;o[n][0]=t.x+r*ro(t.face)+l*Aa(t.face),o[n][2]=t.z-r*Aa(t.face)+l*ro(t.face)}}function jh(e,o){Ch(e);const a=e.id==="london",n=[];for(const[t,c]of e.fires.entries()){const[r,l,s,d,u=1]=c;if(![r,l,s,d,u].every(Number.isFinite))throw Error("Unplaced chimney "+t);const h=a&&Math.abs(r)<293&&Math.abs(s)<335,f=(t+1)*2.3999632;if(!(h?t%4!==1:t%Math.ceil(e.fires.length/1700)===0))continue;const p=a?ks(.872,Lc(.295,d*(.612+.184*Aa(f+.87))*(.83+.17*u))):ks(.68,d*.463);n.push([r,l+.031,s,p,"vent",.196*ro(f),.173*Aa(f)])}if(e.id==="venice")for(const[t,c,r,l]of o)n.push([t,c,r,l,"vent",-.129,.063]);return n}const{sin:zs,cos:Ss,sqrt:Fh,PI:Hs,abs:Xn,floor:Yi,asin:Rh,min:Uh,max:Cc}=Math,Xi=[75,0,0,0],Sr=[77,0,0,0],Mh=[109,0,0,0],Ki="E/ldn/wheel",Zi="E/ldn/wheel-small",Tr="E/unit",Ji="E/forcier",Qi="E/journal",Gh=24,qr=Hs*2/Gh,jc=(e,o)=>e.phase+o*e.rate;function Bh(e,o){const a=o?.mills;if(!a?.length)return()=>0;function n(r,l){const s=e.pack.models[r];s&&(s.passMask|=95),e.reserve(r,l)}for(const r of[Ki,Zi])n(r,a.length);const t=a.filter(r=>!r.mill).length;n(Tr,t*6),n(Qi,t*2),n(Ji,t*2);function c(r,l,s){const[d,u,h]=r.position,f=h+l*(r.width*.493+.155),i=.361*Ss(s),p=.361*zs(s),m=Fh(1.87**2-i*i);function y(x,v,g,w,b,k,z,S){const q=e.place(Tr,x,v,f,0,1,1,k,z,82,27,0,S,26),T=b/Math.sqrt(g*g+w*w);e.align?.(q,w*T,-g*T,0,g,w,0,0,0,k)}y(d+i*.5,u+p*.5,i,p,.158,.132,6771522,Sr),e.place(Qi,d+i,u+p,f,0,1,1,1,16777215,82,27,0,Sr,26),y(d+i*.5,u+p+m*.5,-i,m,.094,.085,8938308,Mh),e.place(Tr,d,u+p+m+.341,f,0,.075,.82,.082,4667444,82,27,0,Sr,26),e.place(Ji,d,4.71,f,0,1,1,1,16777215,82,27,0,Xi,26)}return(r,l)=>{if(Xn(l.x)>610||Xn(l.z)>738)return 0;let s=0;for(const d of a){const[u,h,f]=d.position,i=d.radius,p=d.width,m=(u-l.x)**2+(h-l.y)**2+(f-l.z)**2;if(m>594**2)continue;const y=jc(d,r),x=i*Ss(y),v=i*zs(y),g=e.place(m<82**2?Ki:Zi,u,h,f,0,i,i,p,16777215,596,95,0,Xi,26);e.align?.(g,x,v,0,-v,x,0,0,0,p),!d.mill&&m<82**2&&(c(d,1,y),c(d,-1,y+Hs)),s++}return s}}function Fc(e,o,a){const[n,t,c]=e.position,r=e.radius,l=Rh(t/r),s=a<0?l-Hs:-l,d=jc(e,o),u=s+((d-s)/qr-Math.round((d-s)/qr))*qr;return{x:n+r*Ss(u),y:t+r*zs(u),z:c,t:u}}function Ih(e,o,a,n){if(!(!e?.mills||Xn(a.x)>36))for(const t of e.mills){if(Xn(t.position[2]-a.z)>25)continue;const c=t.rate*t.radius;for(const r of[-1,1]){const l=Fc(t,o,r),s=Cc(0,1-Xn(l.y)/.181),d=t.width*.448;n.push({kind:"rail",roll:0,x:l.x,z:l.z-d*r,fromX:l.x,fromZ:l.z+d*r,amplitude:c*(.021+.081*s),width:.218+.082*s,foam:r<0?.217+.371*s:.328+.449*s})}}}function Eh(e,o,a,n,t,c,r,l){if(!e?.mills||Xn(n.x)>68||n.y>29||a<=0)return 0;let s=0;for(const d of e.mills){const[u,,h]=d.position;if((n.x-u)**2+(n.z-h)**2>48**2)continue;const f=Math.round(d.width*89.5);for(let i=Yi((o-Uh(a,.084))*f+1e-5)+1,p=Yi(o*f+1e-5);i<=p;i++){const m=i/f,y=ot(Math.imul(i,792721)^d.j*15719+6113),x=y()>.322?1:-1,v=Fc(d,m,x),g=Cc(0,1-Xn(v.y)/.191),w=x>0&&v.y>0&&y()<.45,b=w?1:.39+g*.61,k=.45+.82*y(),z=y()<.102;let S=c+(l+s)%r*12;t[S++]=v.x+(y()-.5)*.139,t[S++]=w?v.y:.022+y()*.016,t[S++]=h+(y()-.5)*.928*d.width,t[S++]=m,t[S++]=(x<0?-.57:1.33)*k*b,t[S++]=w?.121+.364*y():k*b*(1.46+1.01*y()),t[S++]=.943*(y()-.5),t[S++]=w?.232:.41+.125*k,t[S++]=z?.031+.039*y():.002+.009*y(),t[S++]=z?.185:.42+.494*y(),t[S++]=y(),t[S]=z?-2:0,s++}}return s}const{sin:ca,cos:_a,exp:el,min:tl,max:nl,hypot:_h}=Math,Oh=16777215,al=19,ol=e=>"E/folio"+e;function Dh(e,o){const a=o.plan.paper;if(!a?.length)return()=>{};const n=[],t=a.map(([r,l,s,d,u,h,f])=>{const i=ol(h);return n[h]=(n[h]||0)+1,{x:r,y:l,z:s,a:d,k:u,phase:f,name:i}});for(const[r,l]of n.entries()){if(!l)continue;const s=ol(r),d=e.pack.models[s];d&&(d.passMask|=al),e.reserve(s,l)}const c=a[0];return(r,l,s)=>{if((l.x-c[0])**2+(l.y-c[1])**2+(l.z-c[2])**2>127**2)return;const d=r.p,u=r.vx,h=r.vz,f=Math.max(4,_h(u,h));for(const i of t){const{x:p,y:m,z:y,phase:x,name:v,k:g,a:w}=i,b=p-d.x,k=y-d.z,z=(b*u+k*h)/f,S=(b*h-k*u)/f,q=-z/f,C=tl(1.17,f*.058)*el(-S*S*.182-(m-d.y-.31)**2*.413)*tl(1,nl(0,(.193-q*-.99)*7))*(q<0?nl(0,1+q*6.3):el(-q*2.73)*_a(10.7*q)),L=s*1.712+x,A=w+.067*ca(L)+C*ca(x+.241*z)*.362,j=(u*ca(w)+h*_a(w))/f,P=(-.091-.023*ca(2*L)+C*(j>0?-.97:.97))*(1+.183*_a(x)),F=_a(A),B=ca(A),R=_a(P),G=ca(P),I=e.place(v,p,m,y,A,g,g,g,Oh,88,al,0,[0,0,0,0],26);e.align?.(I,g*F,g*B*G,g*B*R,0,g*R,-g*G,-g*B,g*F*G,g*F*R)}}}const{abs:Rc,hypot:Do,sin:Uc,cos:Mc,atan2:Gc,max:$t,min:qn}=Math,Wh=([e,o])=>[-914.927-.93041757*e-.36650123*o,254.785-.36650123*e+.93041757*o],$h=[[8.93,-9.92],[7.85,-8.42],[7.029,-6.92],[6.67,-5.38],[6.21,-4.19],[5.89,-3.572],[5.572,-2.72],[5.41,-2.26],[5.162,-1.939],[4.89,-1.723]].map(Wh);function Vh(e,o,a,n=!1){const t=n&&(o.key==="PANTAL"||o.key==="MARGAR");if(t&&o.key==="PANTAL"){a=$h.concat(a.slice(1));const[d,u]=a[0],[h,f]=a.at(-1),i=Do(h-d,f-u);Object.assign(e,{x:d,z:u,dx:(h-d)/i,dz:(f-u)/i,yaw:Gc(h-d,f-u)})}let c=0;const r=a.map(([d,u],h)=>{const[f,i]=a[$t(0,h-1)],[p,m]=a[qn(a.length-1,h+1)],y=Do(p-f,m-i);return h&&(c+=Do(d-f,u-i)),{x:d,z:u,d:c,h:(p-f)/y,k:(m-i)/y}});e.length=c;const l=o.stairs.map(d=>({...d,C:Mc(d.a)*d.s,S:Uc(d.a)*d.s})),s=o.style==="bareteri"?2:["wood","trestle","works"].includes(o.style)?2.34:1.767;if(e.crossing={key:o.key,arc:r,stairs:l,top:o.top,end:o.end,power:s},t){const d=o.key==="MARGAR";Object.assign(e.crossing,{count:d?14:10,foot:d?6:5,top:o.top+.183,end:o.end+.183})}}function Ar(e,o,a){const{top:n,end:t,power:c,stairs:r}=e,l=r[0],s=r[1],d=(o-l.x)*l.C-(a-l.z)*l.S,u=(o-s.x)*s.C-(a-s.z)*s.S;if(d>0||u>0){const f=d>0?l:s;if(e.count){const p=qn(e.foot+1,$t(d,u)/.331+.5),m=Math.floor(p),y=qn(1,$t(0,(p-m-.266)/.468));return t-(t-1.151)*qn(1,(m+y*y*(3-2*y))/(e.foot+1))}const i=$t(d,u)/(f.tread*f.steps);return t-(t-1.146)*qn(1,i)}let h=Rc(d-u)/$t(.02,-d-u);if(e.count){const f=h*e.count,i=Math.floor(f),p=qn(1,$t(0,(f-i-.237)/.526));h=(i+p*p*(3-2*p))/e.count}return n-(n-t)*h**c}function Nh(e,o){const a=o.crossing,{arc:n}=a,t=(e.x-o.x)*o.dx+(e.z-o.z)*o.dz,c=(e.x-o.x)*o.dz-(e.z-o.z)*o.dx;let r=0,l=n.length-1;for(;l-r>1;){const y=l+r>>1;n[y].d<t?r=y:l=y}const s=n[r],d=n[l],u=(t-s.d)/$t(.001,d.d-s.d),h=s.h+(d.h-s.h)*u,f=s.k+(d.k-s.k)*u;let i=c/Do(h,f);if(a.count){const y=a.stairs[0],x=a.stairs[1],v=s.x+(d.x-s.x)*u,g=s.z+(d.z-s.z)*u,w=$t((v-y.x)*y.C-(g-y.z)*y.S,(v-x.x)*x.C-(g-x.z)*x.S),b=qn(1,$t(0,(1.452-w)/1.857));i*=1+(1.123/$t(.37,Rc(c))-1)*b*b*(3-2*b)}e.x=s.x+(d.x-s.x)*u+f*i,e.z=s.z+(d.z-s.z)*u-h*i,e.a+=Gc(h,f)-o.yaw,e.y=Ar(a,e.x,e.z)+.009;const p=Uc(e.a)*.127,m=Mc(e.a)*.127;e.grade=(Ar(a,e.x+p,e.z+m)-Ar(a,e.x-p,e.z-m))/.254,a.count&&(e.grade=$t(-1.05,qn(1.05,e.grade)))}const{abs:Hh,cos:Hn,sin:yt,atan2:Yh,PI:Xh}=Math,Ys=[[2,10.94,240,-1.043,-71,16.83,3.68,10.21,5,0],[-46,17.8,178,-1.21,82,7.8,6,11.4,6,1],[8,23.7,108,1.62,-132,5.7,5.1,12.6,7,0],[88,27.3,260,1.06,162,11,12,11.4,9,1],[69,43.2,211,2.12,170,18.2,12,10.9,8,0],[-189,23,148,-.91,-97,14.1,1,9.7,4,0],[212,34,-84,-1.36,87,18,3,12.1,7,1],[-316,47,-128,.23,149,21,7,9.4,8,0],[109,22,-282,2.61,-92,14,17,10.2,9,1],[-33,27,380,2.83,151,19,0,11.3,8,0],[319,19,163,.117,93,12,10,9.8,4,0],[-362,24,307,-.78,-127,15,7.1,10,7,1],[181,39,-390,2.47,-147,13,7.6,11,10,0]];for(let e=0;e<17;e++){const o=e*2.39996+.136,a=894+63*yt(4.811*e);Ys.push([a*Hn(o),1.62+.7*Hn(e*.87)+(e===11?5:0),a*yt(o),o+Xh,-74-8*yt(e*4),32,7.88*e,10.5,5+e%8,e%2])}Ys.push(Xf);function Kh(e=Ys){const o=ot(951453),a=[];for(const[n,t,c,r,l,s,d,u,h,f]of e){const i=Hh(l),p=Math.sign(l),m=u/l,y=n-Hn(r)*l,x=c+yt(r)*l;for(let v=0;v<h;v++){const g=v+1>>1,w=g*(1.413+o()*.72)*(v%2?1:-1),b=g*(1.926+o()*.912)+o()*1.147,k=(.934+o()*.171)*(f?.927:1.092),z=o()*6.283,S=.847+.23*o(),q=[0,0,0,0],T=l+w,C=t+g*.296+.446*o(),L={cx:y,cz:x,r:T,rise:l,rate:m,id:f,dir:r,ramp:s,radius:i,size:k,speed:u,motion:q,seed:z,height:C,order:v,shore:t>5,time:d+b/u,roll:p*Yh(u*u,9.81*i),tint:[S,S,.997*S],tag:"bank_flight"+f,group:a.length-v};a.push(L)}}return a}function Zh(e,o){const a=e.rate*(o-e.time),n=Hn(e.dir+a),t=yt(e.dir+a),c=e.seed+.923*o,r=e.r+.63*yt(c*.576)+.417*yt(c*.377);e.x=e.cx+n*r,e.z=e.cz-t*r,e.y=e.height+e.ramp*(1-Hn(a))+.148*yt(c)+.136*yt(1.83*c),e.yaw=e.dir+a;const l=e.motion,s=16.83+2.34*yt(e.seed*3.88),d=o*s+e.seed*5.41;let u=Math.min(1,Math.max(0,(yt(o*1.344+e.seed)+.41*yt(.674*o+3*e.seed)+.69)/.83));u=u*u*(3-2*u);const h=yt(d),f=Hn(d);return l[0]=.137+u*(.781*h-.027),e.y-=.019*u*yt(d-.62),e.tint[0]=.781*s*u*f,l[1]=-.128+u*(.698*yt(d-.691)-.661*h-.333*f-.031),l[2]=e.roll+.056*Hn(.983*c),l[3]=r*e.rate/e.size,e}const{cos:To,sin:qo,max:rl,min:sl,hypot:Jh}=Math,_n=0,Ot=1,On=2,Ye=3,bt=4,il=19,ll=["Heron","Raven","Red kite","Gull","Pigeon"],Qh=[1.722,1.332,1.831,1.286,.691],ep=[[61,23.18,77,-.271,-44,12.6,5.78,12.2,5,Ot],[38,34.42,31,1.131,-103,12.43,8.4,10.8,2,On],[-33,1.316,52.9,.033,34,5.18,4.021,10.615,6,Ye],[32,1.276,53.1,3.016,42,4.49,6.84,10.461,7,Ot],[65,7.94,-23.7,2.446,48,8.841,4.27,12.62,4,Ye],[-144,2.775,-21,-.97,-43,9.66,7.835,9.841,5,Ye],[-239,8.31,-38,.47,74,10.26,11.3,13.1,7,Ot],[196,10.33,-9,.698,-71,13.68,9.4,10.87,4,Ot],[379,28.4,-16,-1.017,-63,11.32,3.18,12.98,6,Ye],[512,17.19,25,.12,-59,13.61,4.46,10.17,4,Ot],[687,8,59,2.631,63,21.36,9.45,11.76,9,Ye],[917,6.37,113,1.37,-59,23.12,7.14,11.79,4,Ye],[1222,12.79,133,.283,56,23,3.78,11.7,6,Ye],[-531,4.36,17,.31,47,11,2.8,12.4,7,Ot],[-792,12,12,-1.703,64,10,6.81,10.9,4,Ye],[-1151,9,-38,2.66,-59,11,3.67,12,6,Ot],[-1480,6,41,.63,65,18,7.09,13,5,Ye],[-1821,4.43,207,1.384,51,21.18,12.3,12.17,6,Ye],[-2240,3.317,680,1.23,49,11.24,4.38,12.3,3,_n],[-2140,11.6,1472,.147,41,13.25,5.8,11.3,8,Ye],[-185,43,-337,2.64,83,13,8.1,13,3,On],[-752,42,-127,1.23,117,19,2.831,14.37,2,On],[-1029,52,-484,-.21,-108,9,11.35,12.658,2,On],[391,32.77,-380,2.19,72,12.33,8.66,11.6,6,Ot],[295,46,-1100,1.63,109,16.5,6,13,2,On],[-446,46,-852,-1.61,-161,21,4,12.54,3,On],[-561,29,174,1.71,-69,9,13,10.47,11,bt],[-1029,41,-1515,1.21,84,14,11.28,12.17,8,Ot],[-1638,36,-618,2.87,87,14,10.71,10.86,9,bt],[-2194,43,1147,2.881,-96,14,14,10.284,5,Ot],[389.024,19.657,-1063.252,1.474,10.929,10.526,6.881,8.686,3,bt]],tp=[[-38.82,4.039,37.52,2.504,11.81,11.76,4.453,9.29,4,Ye],[16.03,3.43,-36.89,-.658,11.97,13.91,7.696,9.918,4,Ye],[28.8,28.49,33.6,-.76,-61,9.64,4.974,11.926,9,bt],[-111.6,26.98,-43.2,2.83,53,11,2.6,9.61,7,bt],[321,5.17,582,.103,32,7.49,4.67,11.6,7,Ye],[224,5.116,410,-.027,17.817,3.71,4.684,9.28,9,bt],[316,49,219,2.17,-71,19,4.76,12.846,3,Ye],[56,6.12,655,-.682,-41,11,3.9,10.87,7,Ye],[563,2.14,682,1.52,51,10,7.18,12.4,5,_n],[829,4.36,709,.165,-47,12.3,6.33,11.8,4,_n],[1191,5.7,769,.821,51,13,11.3,12.42,9,Ye],[1417,37,266,.435,86,17,11.24,12.12,6,Ye],[1248,36,88,1.11,-73,14,5.36,12,4,_n],[491,33,-473,-.331,74,17.32,8.44,12.762,7,bt],[-85,5.1,1130,.339,-55,14,8.2,12.92,6,Ye],[-522,3.1,1071,1.731,52,18,4.3,13,4,_n],[-986,1.86,947,.47,-44,14.22,4.3,11.82,6,Ye],[-1271,2.6,1004,2.87,73,21,2.12,12.1,5,_n],[-520,45,188,.347,62,11,4.3,10.2,10,bt],[-867,35,-601,.082,-74,17,3.92,9.27,12,bt],[-1127,9,-1090,1.387,74,13,6.6,12.4,4,_n],[385,8,-1285,-.021,-64,15,2.47,11.73,6,Ye],[115.583,3.334,236.186,-3.776,-10.012,15.694,7.412,8.686,3,bt],[20.7,42.91,155.61,-2.713,27.9,8.33,21.365,10.413,8,bt],[16.34,45.53,150.19,-2.623,31.6,10.58,21.28,11.644,3,bt],[70.32,57.34,114.79,1.36,-43.619,11.34,23.804,12.743,4,Ye],[6.18,47.63,-21.54,-1.596,64.28,21.33,27.389,11.13,4,Ye]],np=e=>e==="venice"?tp:ep;function ap(e){const o=Kh(np(e));for(const a of o)a.id===bt&&a.radius<12&&(a.shore=!0),a.size*=Qh[a.id]/1.538/.927,a.id===0&&(a.size*=.927/1.092);return o}function op(e,o){if(Zh(e,o),e.id===On){const a=rl(0,sl(1,4.17*To(.434*o+e.seed)-3));e.motion[0]=-.047+a*e.motion[0],e.motion[1]=-.038+a*e.motion[1],e.tint[0]*=a}else if(e.id===bt||e.id===Ot){const a=e.id===bt?35.78:21.61,n=o*(a+1.21*To(e.seed))+e.seed,t=sl(1,rl(0,.781+.799*qo(1.736*o+e.seed)));e.motion[0]=.128+t*.796*qo(n),e.motion[1]=-.14+t*(.793*qo(n-.69)-.623*qo(n)-.28*To(n)),e.tint[0]=t*a*.796*To(n)}return e}function rp(e,o){const a=ap(o.plan.id);for(let n=0;n<ll.length;n++){const t="bank_flight"+n;e.pack.models[t]&&(e.pack.models[t].passMask|=il),e.reserve(t,a.filter(c=>c.id===n).length+1)}return(n,t,c,r,l)=>{let s=0,d=-1,u,h=0;const f=c.manual&&t>0&&!c.replay&&c.moments;for(const i of a){const p=i.radius+488;if((i.cx-r.x)**2+(i.cz-r.z)**2>p*p)continue;op(i,n);const m=(r.x-i.x)**2+(r.z-i.z)**2+(r.y-i.y)**2;if(m>431**2)continue;if(c.moments&&m<225**2&&(d!==i.group&&(d=i.group,u=Kf(c,d)),f&&!u&&(u=Zf(c,i,n)),u&&(Jf(i,u,c.elapsed),c.elapsed-u.at<4.87&&h++,f&&c.elapsed-u.at<3.85&&c.speed>10&&!c.waterRun&&m<19**2))){const x=i.x-c.p.x,v=i.y-c.p.y,g=i.z-c.p.z,w=Jh(x,v,g);if(w<1.74&&w>.21){const b=ll[i.id];mc(c,"pursuit",b+" pursuit",w<.875?290:195,"flight."+d,{gap:w,wing:b,group:d})}}const y=i.size;e.place(i.tag,i.x,i.y,i.z,i.yaw,y,y,y,i.tint,435,il,0,i.motion),s++}l.birds=s,l.scattering=h}}function er(e){if(!e.screen)return[];if(e.reverseScreen){const{reverseScreen:f,...i}=e;return[...er(i),...er({...i,id:f.id,screen:f})]}const{side:o,paint:a,seed:n}=e.screen,t=o>0?e.front:e.back,c=Math.cos(e.face),r=Math.sin(e.face),l=o*(e.depth*.5-.047),s=t.width-.08,d=e.screenPairs||1,u=s/d,h=[];for(let f=0;f<d;f++){const i=(f-(d-1)*.5)*u,p=e.x+c*(t.u+i)+r*l,m=e.z-r*(t.u+i)+c*l,y=d===2&&e.screenStyle==="glazing"?Math.sign(i):0;h.push({r:e,id:e.id,side:o,seed:n+f*41,paint:a,face:e.face,s:r,c,x:p,z:m,fold:y,y:e.y+t.sill+.032,h:t.head-t.sill-.077,half:u*.5,floor:e.y,offset:i})}return h}function sp(e,o,a,n,t){const c=e.half-.039;let r=a<0?0:1.491-1.491*Math.exp(-18*t*a)*Math.cos(17.5*a)+.118*Math.sin(27*a)*Math.exp(-3.7*a);e.fold&&r>1.51&&(r=1.51-.34*(r-1.51));const l=o*n*r,s=Math.cos(l),d=Math.sin(l),u=e.fold===-o?2*c*o*(s-1):0;return{centre:o*c+u,angle:l,f:s,g:d}}function Bc(e,o){if(!e||!o.offset)return e;const a=e.u-o.offset,n=e.at+Math.max(0,Math.abs(a)-o.half)*.014;return{...e,u:a,at:n}}const{sin:xt,cos:Rt,abs:Oa,exp:Pr,max:fa,min:Lr,hypot:ip,sqrt:lp}=Math,Cr=[109,0,0,0],cl=[75,0,0,0],fl=[77,0,0,0],cp=[71,0,0,0],fp=[11235395,9460024,8341292,11828046,9787958,11760708];function dp(e,o,a,n,t){const{half:c,h:r,y:l,side:s,seed:d}=e,u=n>=0,h=fa(0,n),f=u?Lr(1.44,.46+a.force*.026):0,i=u?a.direction:0,p=Pr(-15*h)*xt(43*h)*.026*f,m=1-Pr(-4.98*h),y=e.r.y-l;function x(v,g,w,b,k,z,S,q,T=0){const C=Oa(v-a.u),L=g+l-a.y,A=f*(1.89+.34*Rt(q))/(.76+.71*ip(C,L)),j=z*i*m,P=(1.426+.59*xt(q))*j,F=(T?1.512*z:k+(.837+.663*Rt(q))*z)*m+(1-m)*k,B=.5*(w*Oa(xt(F))+b*Oa(Rt(F))),R=(L*1.69+.129*a.up+.93*xt(q))*A,G=fa(0,(R+lp(fa(0,R*R+19.62*(g-y-B))))/9.81),I=fa(0,h-G),U=v+m*z*(.591+.24*A+.125*Rt(q)),M=m*i*(1.491+.673*A+.591*xt(13*q)),_=g+R*h-h*h*4.905,O=i*s>0;if(O&&l+_<1.09)return;const E=O?1:Pr(-10*I),W=T?F*E+z*1.571*(1-E):F*E,H=.5*(w*Oa(xt(W))+b*Oa(Rt(W))),D=y+H+.014+4.905*Lr(.28,I)*fa(0,.28-I),N=O?_:fa(_,D);if(o(U,N,M,w,b,.034,S,Cr,P,W),h<.54&&t<32**2&&!T){const ae=.487*w*Rt(W);o(U+ae*Rt(P)*z,N+.475*w*xt(W)*z,M-ae*xt(P)*z,.031,b*.674,.038,15188107,cl,P,W-.087*Rt(q))}}for(const v of[-1,1]){const g=v*(c-.039),w=v<0?6568227:9326900;o(g,r*.5,p,.07,r,.082,w,Cr);for(const b of[.09,.83])o(g,r*b,p+s*.041,.079,.135,.021,3680803,fl);for(let b=0;b<14;b++){const k=b*57.536+v*164.771+d,S=.086+(b+.5)/14*(r-.175)+.011*xt(k),q=(c-.029)*1.009,T=-v*(.132+.016*Rt(k)),C=fp[(b+d+2*v+6)%6],L=.083+.023*Rt(k),A=u&&b>0&&b<13,j=.075+.133*(.5+.5*xt(k*2.87)),F=q*(A?j:1),B=g-v*(.5*F*Rt(T)-.012),R=S-v*(.5*F-.5*q)*xt(T);if(o(B,R,p,.999*F,L,.043,C,cl,0,T),(!A||b%3===0)&&o(g,R+v*.452*F*xt(T),p+s*.027,.018,.022,.019,4602673,fl),(b<=3||b>=10)&&t<27**2){const G=Lr(F*.88,.194+.621*(.5+.5*xt(13*k)));o(g-v*.453*G,R+v*(.49*F-.46*G)*xt(T),p+.033*s,G,L+.076,.032,13675651,cp,0,T)}A&&x(g-v*((q+F)*.5*Rt(T)-.012),S-v*.5*F*xt(T),q-F-.005,L,T,v,C,k)}}if(!u)o(0,r*.5,-s*.032,.071,r,.066,10048557,Cr);else for(const v of[-1,1])x(0,r*(.5+.25*v),.067,r*.495,0,v,9853240,d+v,1)}const{sin:Et,cos:Mn,hypot:up,min:dl,max:jr,exp:Fr,sqrt:hp}=Math,ul=[109,0,0,0],Da=[77,0,0,0],pp=[75,0,0,0],Rr=3549472,hl=19,Ao="E/unit";function mp(e,o){const a=o.plan.rooms.flatMap(er);return e.pack.models[Ao]&&(e.pack.models[Ao].passMask|=hl),e.reserve(Ao,Math.max(1,a.length)*108+64),(n,t)=>{for(const c of a){let k=function(z,S,q,T,C,L,A,j=ul,P=0,F=0){const B=r.face+P,R=e.place(Ao,l+i*z+p*q,s+S,d-p*z+i*q,B,T,C,L,A,145,hl,0,j,26);if(F&&e.align){const G=Mn(B),I=Et(B),U=Mn(F),M=Et(F);e.align(R,G*U*T,M*T,-I*U*T,-G*M*C,U*C,I*M*C,I*L,0,G*L)}};const{r,x:l,y:s,z:d,side:u,h,half:f,c:i,s:p,seed:m,paint:y}=c,x=(t.x-l)**2+(t.z-d)**2+(t.y-s-h*.5)**2;if(x>19600)continue;const v=Bc(n.screens?.get(r.id),c),g=v?n.elapsed-v.at:-1,w=g>=0,b=w?v.direction:0;if(r.screenStyle==="partition"){dp(c,k,v,g,x);continue}for(const z of[-1,1]){const S=w?dl(1.44,.52+.021*v.force):0,{centre:q,angle:T,f:C,g:L}=sp(c,z,g,b,S),A=(j,P,F,B,R,G,I,U)=>k(q-z*j*C+F*L,P,z*j*L+F*C,B,R,G,I,U,T);A(0,h*.5,0,.072,h,.068,y);for(const j of[.113,.879])if(A(.449*f,h*j,.006,.903*f,.073,.059,y),A(.132*f,h*j,u*.041,.382*f,.044,.027,Rr,Da),A(.009,h*j,u*.063,.045,.115,.041,Rr,Da),x<50**2)for(const P of[.025,.245])A(P*f,h*j,u*.062,.022,.021,.016,12555864,Da);if(A(.929*f,h*.5,.002,.056,h-.047,.05,y),A(.925*f,h*.485,.047*u,.117,.167,.036,Rr,Da),A(.935*f,h*.493,.071*u,.081,.035,.041,12030555,Da),r.screenStyle==="glazing"){for(const j of[.338,.668])A(.461*f,h*j,.002,.917*f,.039,.045,y);A(f*.466,h*.5,.002,.035,h-.064,.04,y);continue}for(let j=0;j<10;j++){const P=(j+.5)/10,F=h*P,B=[10051391,y,7881513,y,11106642][(m+j+(z+1))%5],R=f*.899,G=h*(j%4===0?.049:.036),I=m+j*35.78+69.4*z;if(!w||j===0||j===9||v.force<7.25){A(f*.461,F,0,R,G,.033,B);continue}const U=.51+.131*Et(I);for(const M of[-1,1]){const _=M===1?U:1-U,O=z*(f*.504+M*(1-_)*R*.5),E=_*R,W=up(O-v.u,F+s-v.y),H=S*(1.24+.198*Mn(I+M))/(.76+.68*W),D=1-Fr(-3.92*g),N=H*(2.33*(P-.41)+1.14*Et(I)+.12*v.up),ae=(2.6+.511*Et(I))*H*D*z*M,Q=r.y-s+.054+.5*E*Math.abs(Et(ae)),ie=(N+hp(jr(0,N*N+19.62*(F-Q))))/9.81,$=jr(0,g-ie),Y=$<.289?(.289-$)*$*4.905:0,K=$>0?r.y-s+.054+.5*E*Math.abs(Et(ae*Fr(-$*12)))+Y:jr(Q,F+N*g-4.905*g*g),X=z*dl(f-.034,Math.abs(O)+H*D*(.844+.18*Et(13*I))),te=b*D*(1.13+.865*H+.365*Mn(I*M)),me=z*b*D*(1.58+1.004*Mn(I+M));if(g<4.4||b*u<0){const re=b*u>0,ge=re?F+N*g-4.905*g*g:K;if(ge+s<.019)continue;const be=ae*(re?1:Fr(-$*12));if(k(X,ge,te,E-.004,G,.033,B,ul,me,be),g<.59&&x<31**2){const xe=.484*E*Mn(be)*M*z;k(X+xe*Mn(me),ge+.484*E*Et(be)*M*z,te-xe*Et(me),.052,G*.686,.036,13604705,pp,me,be+.16*Et(I))}}}}}}}}function Xs(e){return`fn pierWave(q:vec2f,d:f32)->vec4f{return vec4f(0.);}
`}const Ks=`
fn pressureAt(xz:vec2f,range:f32,centre:vec2f)->vec4f{
  let q=xz-centre;
  let fade=(1.-smoothstep(38.,47.6,max(abs(q.x),abs(q.y))))*(1.-smoothstep(59.,89.,range));
  return textureSampleLevel(shipping,lakeSampler,q/96.+.5,0.)*fade;
}
fn fetchAt(distance:f32,amount:f32)->f32{
  return mix(1.,.614+.261*smoothstep(.12,4.31,distance)+.247*smoothstep(7.7,14.,distance),amount);
}`,vp=_s(1,0)+`
@group(1) @binding(4) var shipping:texture_2d<f32>;
@group(1) @binding(5) var estuary:texture_2d<f32>;
@group(1) @binding(6) var<uniform> harbor:vec4f;
`+Ks+Xs()+`
fn workingHeight(xz:vec2f,r:f32)->f32{
  let wind=lakeSurface(xz,r).z+pierWave(xz,r).z;
  let wake=pressureAt(xz,r,harbor.xy).z;
  let bank=textureSampleLevel(estuary,lakeSampler,xz/6144.+.5,0.).r*15.-1.;
  return (wind+harbor.z*wake)*fetchAt(bank,harbor.w)*(1.-smoothstep(31.,87.,r));
}`;function gp(e,o,a,n){const t=GPUShaderStage.COMPUTE,{priorGrid:c,sampler:r,windView:l,wakeView:s}=o,d=e.buffer("Shipping grid",16,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),u=e.layout("Tide and banks",[[t,"uniform"],[t,"float"],[t,"float"],[t,"filtering"],[t,"float"],[t,"float"],[t,"uniform"]]),h=e.group("Contact surface",u,[c,l,s,r,a.map,n,d]),f=new Float32Array(4);function i(p,m,y){f[0]=Math.round(p.x*8)*.125,f[1]=Math.round(p.z*8)*.125,f[2]=m,f[3]=y,e.write(d,f)}return{layout:u,binding:h,update:i}}const no=32;function xp(e,o=0){const a=new Float32Array(Math.max(1,o)*16);let n=0,t=0,c=0;const r=new Float32Array(Math.ceil(e/no)*no*Sa),l=new Float32Array(e*12),s=new Float32Array(12);function d(f,i,p,m,y){s.set([f.x,f.y,f.z,p,y.x,y.y,y.z,i,+m,0,0,0])}function u(f,i,p,m,y,x,v,g=0,w){const b=t*12;l[b]=w.flowX,l[b+1]=w.flowZ,l[b+2]=w.halo,l[b+3]=w.freedom;const k=w.authority||0;if(l[b+4]=w.sx*k,l[b+5]=w.sz*k,l[b+6]=k,l[b+7]=w.lane?.rialto?4+w.grade:w.grade,l[b+8]=w.clan,l[b+9]=w.exchange?.yaw??(w.companion?1.25*w.partner+w.a:w.a),l[b+10]=m===4||m===8||m===9?2:w.narrow?3+w.narrow:w.lane?.corridor<.8?3.246:w.lane?1:0,l[b+11]=w.approach||0,m===4||m===8||m===9){const q=n++*16;a.set(w.sweep,q),m===8?a.set(w.seat,q+12):a[q+12]=w.tilt?.extra||0}w.deal&&(w.slot=t,w.batch=c);const z=t++*Sa,S=w.response;r[z+12]=S?.snatch?S.craft?8:7:S?.type||0,r[z+13]=S?.age||0,r[z+14]=S?.side||0,r[z+15]=S?.force||0,r[z+8]=w.preparing?-w.preparing:0,r[z+9]=w.flinch||0,r[z+10]=S?.width??(S?.answer||w.concern||0),r[z+11]=S?.rise??(w.attentionSide||0),r[z]=f,r[z+1]=i,r[z+2]=p,r[z+3]=m,r[z+4]=y,r[z+5]=x,r[z+6]=v,r[z+7]=g}function h(f,i,p,m){if(!(f.batch!==c||i.batch!==c))for(let y=0;y<2;y++){const x=(y?i:f).slot*Sa;r[x+8]=(y?f:i).slot+1,r[x+9]=y?-1:1,r[x+10]=m,r[x+11]=p+1}}return{capacity:e,cues:r,cue:u,match:h,frame:d,watch:s,routes:l,strokes:a,get boatCount(){return n},reset(){t=n=0,c++},get count(){return t}}}async function yp(e,o,a,n,t,c,r,l){const{device:s,shader:d,layout:u,pipelineLayout:h,group:f,buffer:i}=e,p=GPUShaderStage.COMPUTE,m=o.company,y=o.pack.performers.flatMap(Q=>Q.flatMap(ie=>[...ie,1]));y.push(...o.pack.eyes.flat());const x=i("Body proportions",new Float32Array(y),GPUBufferUsage.STORAGE),v=i("Actions",m.cues.byteLength,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST),g=i("Current and previous actor palettes",m.capacity*32*96,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC),w=[p,"read-only-storage"],b=[p,"storage"],k=i("Street destinations",m.routes.byteLength,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST),z=i("Street clock",48,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),S=i("2.18 m bins",16384*4,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST),q=i("Near neighbours",m.capacity*48,GPUBufferUsage.STORAGE),T=i("Pedestrian state",m.capacity*48,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC),C=i("Balance and attention",m.capacity*48,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC),L=u("Circulation",[w,w,w,b,b,b,b,[p,"uniform"]]),A=f("Neighbourhood",L,[a,v,k,S,q,T,C,z]),j=await d("Movement and anticipation",Io+t),P=Q=>s.createComputePipelineAsync({label:Q,layout:h(L),compute:{module:j,entryPoint:Q}}),[F,B]=await Promise.all([P("arrive"),P("resolve")]),R=i("Placed soles",m.capacity*64,GPUBufferUsage.STORAGE),G=i("Step centres and bearings",Qf,GPUBufferUsage.STORAGE),I=i("Drive and blade entry",m.strokes.byteLength,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST),U=i("Inertia about the waterline",m.capacity*32,GPUBufferUsage.STORAGE),M=u("Boat motion",[w,w,b,b,[p,"uniform"]]),_=f("Boat motion",M,[a,v,I,U,z]),O=await s.createComputePipelineAsync({label:"Fit the waterplane",layout:h(M,c.layout),compute:{module:await d("Displaced water",vp+Io+c.buoyancy),entryPoint:"buoyancy"}}),E=u("Actor animation",[w,w,w,b,w,b,w,w]),W=f("Cast",E,[a,v,x,g,C,R,G,I]),H=await d("Anatomy and stride",Io+n),D=await s.createComputePipelineAsync({label:"Performances",layout:h(E),compute:{module:H,entryPoint:"perform"}}),N=await ed(e,o,r,g,z,x,l);function ae(Q,ie,$){if(!m.count)return;const Y=Math.ceil(m.count/no);if(m.cues.fill(-1,m.count*Sa,Y*no*Sa),e.write(v,m.cues.subarray(0,Y*no*Sa)),m.watch[9]=m.count,m.watch[10]=m.boatCount,e.write(k,m.routes.subarray(0,m.count*12)),e.write(z,m.watch),m.boatCount){e.write(I,m.strokes.subarray(0,16*m.boatCount));const te=Q.beginComputePass({label:"Buoyancy"});te.setPipeline(O),te.setBindGroup(0,_),te.setBindGroup(1,c.binding),te.dispatchWorkgroups(Math.ceil(m.boatCount/64)),te.end()}Q.clearBuffer(S);const K=Q.beginComputePass({label:"Group movement"});K.setPipeline(F),K.setBindGroup(0,A),K.dispatchWorkgroups(Math.ceil(m.count/64)),K.setPipeline(B),K.dispatchWorkgroups(Math.ceil(m.count/64)),K.end();const X=Q.beginComputePass({label:"Foot placement and gesture",...$.mark("Cast")});X.setPipeline(D),X.setBindGroup(0,W),X.dispatchWorkgroups(Y),X.end(),N.run(Q,ie,$)}return{bones:g,cloth:N,update:ae,cues:v,pivots:x,objects:a,solved:C,agents:T,feet:R,watch:z}}function bp(e){const o=new Float32Array(e.length*4);let a=0;for(const r of e){const l=r.lane,s=l?l.x:r.x,d=l?l.z:r.z,u=l?l.length*.5*l.dx:0,h=l?l.length*.5*l.dz:0,f=l?r.radius+Math.abs(r.companion||0)+Math.abs(r.travel?.side||0)+5:r.procession?94:1;o[a++]=s+u,o[a++]=d+h,o[a++]=Math.abs(u)+f,o[a++]=Math.abs(h)+f}const n=[];let t=1e6,c=1e6;return r=>{if((t-r.x)**2+(c-r.z)**2<441)return n;n.length=0,t=r.x,c=r.z;for(let l=0,s=0;l<e.length;l++,s+=4){const d=Math.max(0,Math.abs(t-o[s])-o[s+2]),u=Math.max(0,Math.abs(c-o[s+1])-o[s+3]);d*d+u*u<=319*319?n.push(e[l]):e[l].range=1/0}return n}}const{cos:pl,sin:ml,sqrt:Ur,max:wp}=Math,kp=3.515;function zp(e,o){return[e*.5+.013,1.024+(o-.45)*.471,-1.153]}function Sp(e){const o=e.stroke,a=e.sweep,n=.711+.289*e.moving,t=pl(o)*n,c=ml(o),r=.5*(Ur(.012+c*c)-c),l=.5*(Ur(.012+c*c)+c),[s,d,u]=zp(e.width/e.size,e.deck/e.size),h=.938+.365*(s-.688)+.017*t,f=-.301*t+.023,i=-.039-.216*r+.277*l,p=(d-i)/(kp-h),m=Ur(wp(.01,1-p*p)),y=m*pl(f),x=m*ml(f);a[0]=s-h*y,a[1]=d-.197+h*p,a[2]=u+1.611-h*x,a[3]=-.939*l-.14*t,a[4]=y,a[5]=-p,a[6]=x,a[7]=t,a[8]=-.014-.016*r-.008*t,a[9]=-.0038+.0078*t+.0019*l,a[10]=-.0053*r,a[11]=l}const Tp=Math.sin,qp=Math.cos,Mt=1,Ft=2,Ic=4,tr=8,Ut=16,Ts=32,nr=64,Ap=128,Pp=Mt|Ft|Ic|tr|Ut|nr,vl=Mt|Ft|Ut,Mr=new Map;function Lp(e){return typeof e!="number"?e:(Mr.has(e)||Mr.set(e,dd(e)),Mr.get(e))}const Cp=[1,1,1],gl=[0,0,0,0];function jp(e){const o=Object.entries(e.models).map(([P,F],B)=>{const[R,G,I]=F.min,[U,M,_]=F.max;return Object.assign(F,{name:P,id:B,capacity:0,count:0,cx:(U+R)*.5,cy:(M+G)*.5,cz:(_+I)*.5,rx:(U-R)*.5,ry:(M-G)*.5,rz:(_-I)*.5})});let a=16384,n=0,t=0,c=!1;const r=8192,l=new Map,s=new Set,d=cd();let u=0,h=0,f=new Float32Array(a*20),i=new Float32Array(a*8);const{models:p}=e;function m(){if(c)throw Error("Dynamic object budget exceeded");a*=2;const P=new Float32Array(a*20),F=new Float32Array(a*8);P.set(f),F.set(i),f=P,i=F}const y=td(e),x=od(),v=nd(e);function g(P,F){i.copyWithin(F*8,P*8,P*8+4)}function w(P,F,B,R,G=0,I=1,U=1,M=1,_=Cp,O=1e4,E=Pp,W=0,H=gl,D=-1){if(!c&&D===-1){const N=y(P,F,B,R,G,I,U,M,O,E,b,g);if(N>=0)return N}return b(P,F,B,R,G,I,U,M,_,O,E,W,H,D)}function b(P,F,B,R,G,I,U,M,_,O,E,W=0,H=gl,D=-1){n>=a&&m();const N=p[P];if(!N)throw Error("Unknown mesh "+P);if(!c)N.capacity++,N.passMask|=E,D>=64&&fd(D%64)&&(N.cutout=!0);else if(++N.count>N.reserve)throw Error("Exceeded "+P+" motion budget");const ae=n++,Q=ae*20,ie=ae*8,$=qp(G),Y=Tp(G),K=Lp(_);if(N.bases&&!W&&!c)for(const[re,ge,be,xe,ue,je]of N.bases)x.seat(F+$*re*I+Y*be*M,B+U*ge,R-Y*re*I+$*be*M,xe*(I+M)*.5,U*ue,je);const X=f;X[Q]=$*I,X[Q+1]=0,X[Q+2]=Y*M,X[Q+3]=F,X[Q+4]=0,X[Q+5]=U,X[Q+6]=0,X[Q+7]=B,X[Q+8]=-Y*I,X[Q+9]=0,X[Q+10]=$*M,X[Q+11]=R,X[Q+12]=K[0],X[Q+13]=K[1],X[Q+14]=K[2],X[Q+15]=D<0?N.behavior:D,X[Q+16]=H[0],X[Q+17]=H[1],X[Q+18]=H[2],X[Q+19]=H[3];const te=N.behavior===Pn.canopy,me=te?.707*Math.max(I,U,M):Math.sqrt((N.rx*I)**2+(N.ry*U)**2+(N.rz*M)**2);return i[ie]=te?F:F+N.cx*I*$+N.cz*M*Y,i[ie+1]=B+(te?.5:N.cy)*U,i[ie+2]=te?R:R-N.cx*I*Y+N.cz*M*$,i[ie+3]=me+(N.behavior===Pn.banner?5:N.behavior?1:.12),i[ie+4]=W,i[ie+5]=O,i[ie+6]=N.id,i[ie+7]=E,!c&&e.stock?.[P]&&v.add(P,ae,F,B,R,G,I,U,M,i[ie+3]),ae}function k(P,F,B,R,G,I,U,M,_,O){const E=P*20,W=P*8,H=f,D=o[i[W+6]];H[E]=F,H[E+1]=G,H[E+2]=M,H[E+4]=B,H[E+5]=I,H[E+6]=_,H[E+8]=R,H[E+9]=U,H[E+10]=O,i[W]=H[E+3]+D.cx*F+D.cy*G+D.cz*M,i[W+1]=H[E+7]+D.cx*B+D.cy*I+D.cz*_,i[W+2]=H[E+11]+D.cx*R+D.cy*U+D.cz*O,i[W+3]=Math.sqrt(D.rx*D.rx*(F*F+B*B+R*R)+D.ry*D.ry*(G*G+I*I+U*U)+D.rz*D.rz*(M*M+_*_+O*O))+.128}function z(P,F){const B=p[P];B.reserve=(B.reserve||0)+F}function S(){let P=0;for(const F of o)F.capacity+=F.reserve||0,P+=F.reserve||0;for(t=n,u=h=n+P;a<u+r;)m();return c=!0,{values:f.subarray(0,(u+r)*20),bounds:i.subarray(0,u*8),count:u}}function q(P){if(!P||h+P>u+r)return null;const F=h;return h+=P,{values:f,start:F}}function T(P,F,B,R=-1){const G=q(F);return f[P*20+19]=G?.start??R,G&&(i[P*8+3]+=B),G}function C(P,F,B){const{id:R,layers:G,radius:I}=P;if(!(f[R*20+17]===F&&f[R*20+18]===B)){F?l.set(R,P):l.delete(R);for(let U=R;U<R+G;U++)f[U*20+17]=F,f[U*20+18]=B,i[U*8+3]=I+(B?9:0);s.add(P)}}function L(P,F,B){d(f,s,P,B);for(const R of l.values())P.damage?.has(R.id)||C(R,0,0);P.damage?.size&&ad(P,F,B,q,C)}function A(){n=t,h=u;for(const P of o)P.count=0}function j(P,F,B){n>t&&(P.write(F,f.subarray(t*20,n*20),t*80),P.write(B,i.subarray(t*8,n*8),t*32));for(const{id:R,layers:G}of s)P.write(F,f.subarray(R*20,(R+G)*20),R*80),P.write(B,i.subarray(R*8,(R+G)*8),R*32);s.clear(),h>u&&P.write(F,f.subarray(u*20,h*20),u*80)}return{models:o,grounding:x,stock:v,pack:e,place:w,align:k,commonBounds:g,reset:A,reserve:z,seal:S,upload:j,fragments:T,damage:L,get total(){return n},get permanent(){return t}}}function xl(e,o){for(let a=0;a<6;a++){const n=a*4,t=a>>1,c=a%2?-1:1;for(let l=0;l<4;l++)e[n+l]=(a===4?0:o[4*l+3])+c*o[4*l+t];const r=1/Math.hypot(e[n],e[n+1],e[n+2]);for(let l=0;l<4;l++)e[n+l]*=r}}async function Fp(e,o,a,n,t,c,r,l,s,d){const{device:u,layout:h,pipelineLayout:f,buffer:i,group:p}=e,{models:m,pack:y}=o,{values:x,bounds:v,count:g}=o.seal(),w=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST,b=fh(y,x,v),k=b.added,z=i("Transforms and poses",b.values,w),S=i("Cull spheres",b.bounds,w),q=i("Skin matrices",zn*64*2,w),T=rd(m),C=T.slots,L=sd(b.bounds,T.list,o.permanent,k,m.map(N=>!!y.stock?.[N.name])),A=i("View dependent actor levels",L.data,GPUBufferUsage.STORAGE);if(T.count<g+k)throw Error("Invalid indirect capacity");const j=i("Rest boxes per joint",y.poseBounds,GPUBufferUsage.STORAGE),P=i("Draw range template",C,GPUBufferUsage.COPY_SRC),[F,B]=await Promise.all([e.shader("Visibility and detail selection",a),id(e,t,c)]),R=GPUShaderStage.COMPUTE,G=h("Visibility",[[R,"uniform"],[R,"read-only-storage"],[R,"storage"],[R,"storage"],...Array.from({length:5},()=>[R,"read-only-storage"])]),I=await u.createComputePipelineAsync({label:"Select draws",layout:f(G),compute:{module:F,entryPoint:"classify"}}),U=GPUShaderStage.VERTEX,M=await yp(e,o,z,n,r,l,x,s),_=await ld(e,y,q,d),O=h("Visible geometry",Array.from({length:8},()=>[U,"read-only-storage"]));function E(N,ae,Q,ie){const $=56+4*ud,Y=new Float32Array($+4),K=L.staticMask&ae?L.lanes:0,X=o.permanent,te=()=>Y.set([L.offset,K,X,L.count],$),me=hd(Q,ie),re=Y.subarray(56),ge=Y.subarray(16,40),be=i(N+" planes",Y.byteLength,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),xe=i(N+" visible",T.count*4,GPUBufferUsage.STORAGE),ue=i(N+" indirect",C.byteLength,GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_DST|GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC),je=p(N+" culling",G,[be,S,ue,xe,B.pyramid,A,z,M.bones,j]),J=ae===Mt||ae===Ft?B.scope(N,be):null,_e=p(N+" instances",O,[z,xe,q,M.bones,M.pivots,y.dialogue,M.cloth.state,_.shape]),Te=m.filter(de=>T.live.has(de.id)?(ae&(de.master?Ts|vl:vl|tr))!==0:de.capacity>0&&(de.reserve||de.passMask&ae)&&(ae!==Ts||de.behavior===Pn.bird));function Pe(de,ye,Oe,Ke=1,Ze=1e5,rt=1,Re=0,he=0,Fe=0,ce=0,qe=null,we=null){xl(ge,ye),Y.set(ye);const ke=ae===Ut?-he:ae===Ft&&rt>1?rt:ae===Mt&&rt>0&&Oe.y<14?1:0,Ee=Le=>Math.hypot(ye[Le],ye[Le+4],ye[Le+8]);Y.set([Oe.x,Oe.y,Oe.z,Ke,ae,Ze,o.total,+ke,Ee(0),Ee(1),Ee(2),Re*.5],40),Y[52]=Fe,Y[53]=ce,Y[55]=k,Y[54]=qe?me(re,qe,Oe,we):0,te(),e.write(be,Y),(ke===1||ke>=4)&&J(de),Xe(de)}function tt(de,ye,Oe){if(ae!==nr)throw Error("Only the static roof list can be cropped");Y.set(ye),xl(ge,ye),Y.fill(0,40),Y.set([ae,1e5,o.total],44),Y[55]=k,te();const Ke=i(N+" district bounds",Y,GPUBufferUsage.COPY_SRC);Oe.push(Ke),de.copyBufferToBuffer(Ke,0,be,0,Y.byteLength),Xe(de)}function Xe(de){de.copyBufferToBuffer(P,0,ue,0,C.byteLength);const ye=de.beginComputePass({label:"Cull "+N});ye.setPipeline(I),ye.setBindGroup(0,je),ye.dispatchWorkgroups(Math.max(1,Math.ceil((o.total-X+K)/128))),ye.end()}function Se(de,ye,Oe,Ke=!1,Ze=null,rt=!1,Re=Te){let he=-1;function Fe(ce,qe){he!==ce.vertexPage&&(he=ce.vertexPage,de.setVertexBuffer(0,y.vertexPages[he])),de.drawIndexedIndirect(ue,qe*20)}if(de.setIndexBuffer(y.index,"uint32"),de.setBindGroup(1,_e),ye){de.setPipeline(ye);for(const we of Re)we.cutout?Ke&&we.separate&&Fe(we,we.separate):Fe(we,we.id);const ce=we=>Fe(we,Ke&&we.separate?we.separate+1:we.id),qe=we=>Ze&&(rt||we.behavior===Pn.bird||we.behavior===Pn.citizen||we.behavior===Pn.thatch);if(Ze)for(const we of Ze){de.setPipeline(we);for(const ke of Re)ke.cutout&&qe(ke)&&ce(ke)}if(!Ze||!rt){de.setPipeline(Oe);for(const we of Re)we.cutout&&!qe(we)&&ce(we)}}else for(const ce of Re)Fe(ce,ce.id)}return{classify:Pe,crop:tt,draw:Se,draws:ue,subset:_e,bins:Te,blockers:B.pyramid}}const W=new Float32Array(zn*32);let H=!0;function D(N,ae){o.upload(e,z,S),H||W.copyWithin(zn*16,0,zn*16),W.set(N.palette),Uu(e,W,N.talons,ae),Xu(e,W,N.talons,ae,(Q,ie)=>{e.write(z,ie,x.byteLength+80*Q+64)}),H&&W.copyWithin(zn*16,0,zn*16),H=!1,e.write(q,W)}return e.info.scenery={objects:o.total,detail:k,dynamicCapacity:g-o.total,models:m.length},{view:E,materials:O,update:D,quills:_,animate:M.update,cast:M}}const{min:Rp,max:Gr,abs:Up,cos:da,sin:Wa,PI:ga}=Math,yl=ga*2;function ao(e,o){if(e.moored)return;const a=e.lane,n=e.radius,t=ga*n;if(a.trace){const h=(e.phase+o*e.speed)%a.length,f=h<0?h+a.length:h,i=a.run,p=a.head;let m=0,y=i.length-1;for(;y-m>1;){let z=m+y>>1;i[z]>f?y=z:m=z}const x=a.trace[m],v=a.trace[y],g=Gr(1e-5,i[y]-i[m]),w=(f-i[m])/g,b=p[y]-p[m],k=b>ga?b-yl:b<-ga?b+yl:b;e.x=x[0]+(v[0]-x[0])*w,e.z=x[1]+(v[1]-x[1])*w,e.spin=k*e.speed/g,e.a=p[m]+w*k;return}const c=2*a.length+2*t,r=(e.walker?pd(e,o):e.phase+o*e.speed)%c,l=r<0?r+c:r;let s,d,u;if(l<a.length)s=l,d=n,u=a.yaw;else if(l<a.length+t){const h=(l-a.length)/n;s=a.length+Wa(h)*n,d=n*da(h),u=a.yaw-h}else if(l<2*a.length+t)s=2*a.length+t-l,d=-n,u=a.yaw-ga;else{const h=(l-2*a.length-t)/n;s=-n*Wa(h),d=-n*da(h),u=a.yaw-ga-h}if(e.x=a.x+s*a.dx+d*a.dz,e.z=a.z+s*a.dz-d*a.dx,e.a=u,e.spin=l>a.length&&l<a.length+t||l>2*a.length+t?-e.speed/n:0,e.walker&&md(e,s),a.halls&&vd(e),a.spans){const h=e.travel.wave,f=.13*o+.059*s+e.travel.clock,i=.17*s+.11*o+e.seed,p=Ce(0,9,Rp(s,a.length-s)),m=e.travel.side+p*(h*Wa(f)+.157*Wa(i));e.x+=da(u)*m,e.z-=Wa(u)*m;const y=da(u-a.yaw);e.a+=p*(h*.059*da(f)+.027*da(i))*y,e.y=1.616;for(const x of a.spans){const v=Up(x.rot?e.z-x.z:e.x-x.x)-x.span*.5;if(v<4){e.y=Gr(1.617,3.438-Gr(0,v-.021)*.477);break}}}}function qs(e,o){if(e.wetAt===void 0)return Pn.citizen;const a=o-e.wetAt,n=Ce(0,.163,a)*(1-Ce(3.09,18.14,a));return Pn.citizen+.5*n}const{min:xa,max:Po,hypot:Lo,abs:bl,sin:ar,cos:As,atan2:Mp}=Math,wl=[[[3.36,9.79],[6.27,10.14],[11.38,10.18],[14.41,9.32],[17.01,10.724],[20.39,9.13],[22.6,9.29]],[[3.87,9.09],[5.99,8.95],[8.21,9.58],[10.12,10.16],[12.84,9.08],[15.34,9.53],[17.51,9.04],[20.48,10.72],[22.31,9.833]],[[3.77,10.21],[6.39,9.62],[10.42,10.29],[13.21,9.69],[16.21,9.44],[21.76,9.52]],[[3.53,9.44],[5.33,9.53],[8.91,10.66],[12.18,9.56],[16.46,9.37],[20.31,9.027],[22.62,9.22]]];function Gp(e,o){const[,a,,n,t]=e,c=As(t),r=ar(t),l=o<2?1:-1,s=o%2?1:-1,d=s<0?1.522:1.195,u=[[3.2,.464],[22.84,.478],[25.072,.478],[25.072,3.01],[25.072,7.38],[25.072,wl[o].at(-1)[1]],...wl[o].slice().reverse(),[d,s<0?10.1:9.072],[d,7.557],[d,2.451],[d,.464]];l*s>0&&u.reverse();const h=[],f=[0],i=[];for(let p=0;p<u.length;p++){const[m,y]=u[(p+u.length-1)%u.length],[x,v]=u[p],[g,w]=u[(p+1)%u.length],b=Math.ceil(6*(Lo(x-m,v-y)+Lo(g-x,w-v)));for(let k=0;k<b;k++){const z=k/b,S=1-z,q=s*(x+((m-x)*S*S+(g-x)*z*z)*.5),T=l*(v+((y-v)*S*S+(w-v)*z*z)*.5),C=a+q*c+T*r,L=n-q*r+T*c,A=s*((x-m)*S+(g-x)*z),j=l*((v-y)*S+(w-v)*z),P=h.at(-1);P&&f.push(f.at(-1)+Lo(C-P[0],L-P[1])),h.push([C,L]),i.push(Mp(A*c+j*r,j*c-A*r))}}return f.push(f.at(-1)+Lo(h[0][0]-h.at(-1)[0],h[0][1]-h.at(-1)[1])),i.push(i[0]),h.push(h[0]),{bridge:1,rialto:!0,c,s:r,x0:a,z0:n,x:a,z:n,dx:0,dz:0,corridor:.716,trace:h,run:f,head:i,length:f.at(-1)}}function Bp(e,o){const a=e.filter(n=>n.lane?.bridge===1);for(let n=0;n<4;n++){const t=Gp(o,n),c=a.filter((r,l)=>l%4===n);for(let r=0;r<c.length;r++){const l=c[r];l.lane=t,l.speed=[.932,1.036,.967,1.088][n],l.phase=(r+.304+.168*n+.183*ar(l.seed))*t.length/c.length,l.rate=l.speed*2*Math.PI/(l.size*1.38),l.step=xa(1.06,.78*l.speed),l.radius=27}}}const Ip=5.48/(23.731-3.668);function Ec(e,o){const a=e.lane;if(o){const h=e.drawX-e.x,f=e.drawZ-e.z,i=ar(e.a),p=As(e.a),m=xa(.374,Po(-.374,h*i+f*p)),y=xa(.164,Po(-.164,h*p-f*i));e.drawX=e.x+m*i+y*p,e.drawZ=e.z+m*p-y*i,e.authority=1}const n=(o?e.drawX:e.x)-a.x0,t=(o?e.drawZ:e.z)-a.z0,c=n*a.c-t*a.s,r=n*a.s+t*a.c,l=bl(r)>4?42:30,s=bl(c)-3.668,d=xa(l,Po(0,s*l/(23.731-3.668))),u=o?e.drawA:e.a;e.y=8.774-xa(l,Po(0,d+.5*xa(1,2*d)))*5.48/l,e.grade=s>0&&d<l?Math.sign(-c)*(ar(u)*a.c-As(u)*a.s)*Ip:0}const{sin:an,cos:ka,atan2:Br,sqrt:Ep,max:Ta,floor:_p,hypot:Op,abs:Ir,PI:_c}=Math,kl=2*_c,gn=27,Er=(e,o)=>"E/launch/"+e+"-"+o;function zl(e){const o=e.length-1,a=new Float64Array(o+1),n=new Float64Array(o+1);for(let t=0;t<o;t++){const c=e[t],r=e[t+1],l=e[(t+o-1)%o];a[t+1]=a[t]+Op(r[0]-c[0],r[1]-c[1]);let s=Br(c[0]-l[0],c[1]-l[1]),d=Br(r[0]-c[0],r[1]-c[1]);n[t]=s+.5*Br(an(d-s),ka(d-s))}return n[o]=n[0],{trace:e,run:a,head:n,length:a[o]}}function Dp(e){const o=e.stroke,a=.719+.281*e.moving,n=ka(o)*a,t=Ta(0,an(o)),c=Ta(0,-an(o)),r=.763+.061*t-.042*c,s=(.041-.255*t+.205*c-r)/2.776,d=.386*n,u=e.sweep;u[0]=.157+.077*n*n,u[1]=r,u[2]=-1.938-.238*n,u[3]=1.363*c,u[4]=Ep(Ta(.04,1-d*d-s*s)),u[5]=s,u[6]=d,u[7]=n,u[8]=.005*an(o),u[9]=-.006+.015*n,u[10]=-.006*t,u[11]=c}function Wp(e,o,a){const n=o.boats,t=[],c=o.plan.id==="venice",r=[];let l=ot(c?1557:1585);const s=(x,v)=>x+(v-x)*l(),d=x=>x[_p(l()*x.length)],u=o.plan.harbour;if(!u)throw Error("Missing harbour in "+o.plan.id);const h=[13154992,13933171,15715473,10054228,14213861,12306130,11579567,15062425,10524576],f=[16777215,16041361,11704955,14403508,14740465,11185331,16244696,16771772];function i(x,v,g,w,b,k,z=0){const S=!k,q=l()*kl,T=k?.speed||0,[C,L,A,j,P,F,B]=u.types[w],R=a+n.length,G=S?-1:c?4:10,I={x,y:0,z:v,a:g,angle:g,moored:S,type:C,lane:k,phase:z,speed:T,rower:G,size:b,seed:q,radius:0,kind:w+16,body:[R,G,0,0],class:w+(S?6:0),costume:S?-1:d([0,3,4,7,9,11]),paint:d(h),colour:d(f),scull:!c&&!S,length:L*b,width:A*b,deck:j*b,draft:.327*b,bulk:[B*b,P*b,F*b],spin:0,stroke:0,rate:s(1.028,1.365)+T*.738,moving:S?0:1,delay:0,drift:0,motion:[R,0,R,0],sweep:new Float32Array(12),sprig:S?!1:{u:A*.211*b,y:(w===5?2.102:1.866)*b,v:L*.316*b,pole:(1.864-j)*b}};return ps(I,R),I.halo=.25,I.freedom=0,I.approach=I.disturbance=I.look=0,k&&(ao(I,0),I.angle=I.a),n.push(I),I}for(const[x,v,g,w,b]of u.lanes){const k=zl(b);k.speed=v;const z=l(),S=[];for(let q=0;q<g;q++){const T=(q+s(.073,.468)+z)%g*k.length/g,C=d(w?[0,0,1,2,0,3,4,2,0,1,3,1,5]:[0,0,2,2,0,2]),L=i(0,0,0,C,s(.871,w?1.071:.951),k,T);S.push(L)}r.push(S)}c&&o.level.motion.channels(zl,i);const p=n.length;for(let[x,v,g,w,b]of u.boats)i(x,v,g,w,b,null);if(c)for(const x of[...o.plan.rioBoats||[],...o.plan.rialtoBoats||[]]){const v=x.name==="Sandolo"||x.width>1.651?2:1,g=i(x.x,x.z,x.bearing,v,x.length/u.types[v][1],null);g.length=x.length,g.width=x.width,g.deck=x.deck,g.draft=.16,g.bulk=x.load,g.rioName=x.name}if(c){const x=l;l=ot(1600),o.level.motion.berths(i),l=x}for(const x of n){const v=x.class%6,g=u.types[v],w=!x.moored&&g[7]&&v===0&&l()>.77;if(x.moored||!g[7]||w&&x!==n[36])continue;const b=a+n.length+t.length,k=d([1,5,11,12]),z=s(-.121,.128)+(c?0:_c),S=s(.864,.978),q=g[7],T=g[8];let C=x.rider={seed:l()*kl,kind:k,job:6,riding:!0,sample:-1,costume:d([0,1,3,5,7,8,10,11]),body:[b,k,0,0],sweep:x.sweep,x:x.x,y:.117,z:x.z,a:x.a+z,along:q,across:T,localYaw:z,localSize:S,paint:d(h),size:x.size*S,seat:[q,z,S,T]};ps(C,b),C.authority=1,C.halo=.25,C.disturbance=C.approach=C.look=0,t.push(C)}if(c){const x={38:0,36:1,37:4,35:4,104:5,105:3,244:3,245:2,246:0};for(let v=0;v<p;v++)n[v].crew=x[v]??(v*5+1)%6;for(const[v,g]of[[36,0],[244,1],[104,1],[38,1]]){const w="Camera/guest/"+g,b=n[v]?.rider;b&&e.pack.models[w]&&(b.gown=w,e.pack.models[w].passMask|=gn)}for(let v=0;v<2;v++){const g="Camera/guest/"+v;e.pack.models[g]&&e.reserve(g,5)}for(let v=0;v<6;v++){const g="Camera/crew/"+v;e.pack.models[g]&&(e.pack.models[g].passMask|=gn,e.reserve(g,n.filter(w=>w.crew===v).length+1))}}for(let x=0;x<12;x++){const v=n.reduce((g,w)=>g+(w.class===x),0);if(v&&c){const g="Camera/launch/"+x;e.pack.models[g]&&(e.pack.models[g].passMask|=gn,e.reserve(g,v+1))}if(v)for(let g=0;g<4;g++){const w=Er(x,g);e.pack.models[w]&&(e.pack.models[w].passMask|=gn),e.reserve(w,v+1)}}function m(x,v,g,w){const b=g.replay;if(b){for(const k of b.boats)ao(k,x-k.delay);return}for(let k=0;k<p;k++){const z=n[k];w&&(z.delay=z.drift=0,z.moving=1);const S=Ta(z.response?.hold||0,z.rider?.response?.hold||0,z.tilt?.hold||0);(S||z.drift)&&(z.drift=wi(z.drift,S,S>z.drift?4.66:2.19,v),z.drift<.001&&(z.drift=0),z.delay+=v*z.drift*z.moving),ao(z,x-z.delay)}for(let k=0;k<r.length;k++){const z=r[k];for(let S=0;S<z.length;S++){const q=z[S],T=z[(S+1)%z.length],C=T.phase-q.phase+(S===z.length-1?q.lane.length:0)+(q.delay-T.delay)*q.speed;let L=vs((17-C)*.183);if(!c&&k){const A=an(q.a),j=ka(q.a);for(const P of r[0]){if(Ir(q.x-P.x)>26||Ir(q.z-P.z)>26)continue;const F=P.x-q.x,B=P.z-q.z,R=an(P.a),G=ka(P.a),I=A*G-R*j;if(Ir(I)<.28)continue;const U=(F*G-B*R)/I,M=(F*j-B*A)/I;U<5||U>22||M<-6||M/Ta(.48,P.speed*P.moving)>U/q.speed+4.89||(L=Ta(L,vs((20-U)/7.4)))}}(L||q.moving!==1)&&(q.moving=wi(q.moving,1-L,L>1-q.moving?3.36:1.92,v),q.moving>.9999&&(q.moving=1),q.delay+=v*(1-q.moving))}}}function y(x,v,g,w,b,k,z,S,q){const T=k.replay,C=S!==q;let L=0;for(const A of T?.boats??n){if(A.rioName)continue;const j=vc(k,A);if(j&&(A.moored||k.elapsed-j.at>3.27))continue;const P=(A.x-S.x)**2+(A.z-S.z)**2+S.y**2,F=C?(A.x-q.x)**2+(A.z-q.z)**2+q.y**2:P;if(F>406**2){if(c&&F<2800**2&&!j){const W=A.size;e.place(Er(A.class,3),A.x,0,A.z,A.a,W,W,W,A.colour,2806,gn,0,A.motion,3)}continue}A.moored||(A.stroke=A.seed+(w-A.delay*.875)*A.rate,A.scull?Dp(A):Sp(A),A.motion[0]=A.stroke,A.motion[1]=A.moving,A.body[2]=A.stroke),gd(A);const B=F<18**2?0:F<41**2?1:F<112**2?2:3,R=A.size,G=A.angle=A.a+(A.moored?0:.009*an(w*1.32+A.seed)),I=F<29**2?0:F<61**2?1:F<118**2?2:3,U=c&&(!A.moored||A.berth)&&F<(A.shot||A.berth?171:86)**2&&e.pack.models["Camera/launch/"+A.class]?"Camera/launch/"+A.class:Er(A.class,B),M=j?-1:e.place(U,A.x,0,A.z,G,R,R,R,A.colour,410,gn,0,A.motion,3);if(A.moored){x.cue(M,A.seed,A.courage,9,0,0,w,0,A);continue}ms(A,k,b,w,z,P,!0),g.active&&g.listen(A,k,b,!0),T&&T.restore(A),A.disturbance>.34&&L++;const _="Camera/crew/"+A.crew,O=c&&F<(A.shot?133:72)**2&&e.pack.models[_]?_:v[A.costume][I];A.body[1]=e.pack.models[O]?.head??A.rower;const E=e.place(O,A.x,0,A.z,G,R,R,R,A.paint,410,gn,0,A.body,qs(A,k.elapsed));if(x.cue(E,A.seed,A.courage,4,A.look,A.disturbance,w,A.pitch,A),A.rider){const W=A.rider;W.x=A.x+R*(an(G)*W.along+ka(G)*W.across),W.z=A.z+R*(ka(G)*W.along-an(G)*W.across),W.y=.117*R,W.a=G+W.localYaw,W.body[2]=W.seed+w*(1.21+.482*W.courage),ms(W,k,b,w,z,P,!0),g.active&&g.listen(W,k,b,!0),T&&T.restore(W),W.disturbance>.34&&L++;const H=W.gown&&F<80**2?W.gown:v[W.costume][I];W.body[1]=e.pack.models[H]?.head??W.kind;const D=e.place(H,A.x,0,A.z,G,R,R,R,W.paint,410,gn,0,W.body,qs(W,k.elapsed));x.cue(D,W.seed,W.courage,8,W.look,W.disturbance,w,W.pitch,W)}}return L}return{boats:n,riders:t,active:p,move:m,draw:y,restart(){for(let x of n)x.logged=0,x.moving=x.moored?0:1,x.delay=x.drift=0}}}const{PI:Za,min:$p,max:Oc,sin:Zs,cos:Dc,abs:Ps,hypot:Vp,floor:_r,atan2:Np}=Math,Wc=27,Or=2*Za,Hp=(e,o)=>"E/street/"+e+"-"+o,Yp=[2,1,5,3,4,9,8,10,12,9,5,11,0];function Xp(e){const o=a=>[[a*.102,.864,0],[a*.102,.453,0],[a*.102,.052,0],[a*.208,1.369,.003],[a*.241,1.075,.02],[a*.247,.821,.053]];e.performers=e.performers.map((a,n)=>{const t=e.models["actor"+n+"0"];return t&&(t.drapes={}),[[0,.876,0],[0,.946,0],[0,1.072,0],[0,1.44,.01],[0,1.501,.018],...o(1),...o(-1)]})}function Sl(e,o,a){const n=e.pack.models[o];n&&(n.passMask|=Wc),e.reserve(o,a)}function Kp(e,o){const a=e.plan,n=a.id==="venice",t=ot(n?653416:348033),c=(h,f)=>h+t()*(f-h),r=h=>h[_r(t()*h.length)],l=n?[12289898,10399675,12171692,14865866,14724738,13753299,14213292,16768179,14068390,12568282,8743012,6518146]:[12372435,15715735,12025945,15127212,13094079,9343389,10979729,9809041,13539709,9672862,13224130,16772824],s=[],d=a.portals.find(h=>h[0]==="rialto");function u(h,f,i,p,m,y,x,v=null,g=0,w=0,b=0){const k=y===12,z=s.length,S=Yp[y],q=t()*Or,T={x:h,y:f,z:i,a:p,lane:v,walker:!!v,job:m,kind:S,costume:y,size:x,width:x*c(.928,1.095),phase:b,speed:w,radius:g,seed:q,paint:r(l),rate:v?w*Or/(x*1.38):c(1.138,2.192),motion:[z,S,0,0],approach:0,disturbance:0,look:0,behavior:t(),step:v?$p(1.06,.78*w):0,exchange:null,procession:null,advance:0,walkTime:0,companion:0,narrow:0,range:1/0,resting:!1,stoppage:0,preparing:0,spin:0,sprig:k?void 0:!1,batch:0,slot:0,sample:-1,deal:0,onStep:!1,travel:null};return ps(T,z),s.push(T),T}for(let[h,f,i,p,m,y,x,v]of a.walks){const g=Vp(i-h,p-f),w=(i-h)/g,b=(p-f)/g,k={x:h,z:f,dx:w,dz:b,length:g,yaw:Np(w,b),corridor:m,bridge:x};x>=3&&v&&Vh(k,a.vaults[x-3],v,!!a.rioBoats);const z=k.length;x===1&&(k.c=Dc(d[4]),k.s=Zs(d[4]),k.x0=d[1],k.z0=d[3]);const S=c(1,1.465)*(x===1||k.crossing?.847:1),q=t();let T=null;for(let C=0;C<y;C++){const L=m*c(.716,.992),A=t()<.106?12:_r(t()*12),j=c(.91,1.051);let P=(q+(C+c(-.19,.19))/y)%1*2*(z+Za*L);if(k.crossing?.key==="BARETE"){const B=z+Za*L;P=(14+(C<4?C*1.95:B+(C-4)*1.95))%(B*2)}const F=u(h,1.15,f,k.yaw,0,A,j,k,L,S*c(.943,1.031),P);!x&&z>10&&m>1.039&&T&&!T.clan&&t()<.144?(T.clan=F.clan=22e3+F.id,T.companion=-.343,F.companion=.343,F.radius=T.radius=m*.62,T.partner=-1,F.partner=1,F.speed=T.speed,F.rate=F.speed*Or/(j*1.38),F.phase=T.phase+c(-.318,.418)):!x&&m>1&&z>11&&t()<.218&&(F.pause={period:2*(z+Za*L)/F.speed,duration:c(1.6,5.41),where:c(1,z-1),turn:k.yaw+Za*.36}),T=F}}for(const[h,f,i,p,m]of a.traders){const y=u(h,f,i,p,1,(m*5+_r(t()*8))%12,c(.924,1.044));y.freedom=.039,y.quayside=!0}for(const[h,f,i,p,m,y,x,v]of a.actors){if((v.startsWith("landing")||v.startsWith("porter"))&&o.land(h,i)===0&&f<1)continue;const g=x==="peer"||x==="listen",w=u(h,f,i,p,g?6:x==="reckon"?1:x==="barter"?2:0,y??3,m);w.freedom=g?0:.08}if(a.rialto&&Bp(s,d),n)for(const[h,f,i,p,m,y,x,v,g,w]of e.level.film.company){const b=u(h,f,i,p,x,m,y);b.freedom=.022,b.film=!0,b.paint=v,b.feature=g,b.prop=w}return s}function Zp(e,o,a){ao(e,o-(e.stoppage||0));const n=e.lane;if(n.rialto)e.walkTime=o-(e.stoppage||0),Ec(e,!1);else if(n.bridge===1){const t=(e.x-n.x0)*n.c-(e.z-n.z0)*n.s;e.y=9.174-Oc(0,Ps(t)-2.11)*.365,e.grade=Ps(t)<2.11?0:Math.sign(-t)*(Zs(e.a)*n.c-Dc(e.a)*n.s)*.365}else n.bridge===2?e.y=7.881:n.crossing?Nh(e,n):e.y=a(e.x,e.z)+.024}function Jp(e,o,a){Lh(o.plan),Ph(o.plan);const n=Kp(o,a),t=Dh(e,o),c=Bh(e,o.plan),r=mp(e,o),l=rp(e,o),s=e.pack;Xp(s);const d=Wp(e,o,n.length),{boats:u,riders:h}=d,f=n.length+u.length+h.length,i=e.company=xp(Oc(64,f),u.length+h.length),p=[];for(let z=0;z<=12;z++){const S=n.reduce((q,T)=>q+(T.costume===z),0)+u.filter(q=>q.costume===z).length+h.filter(q=>q.costume===z).length;if(p[z]=[0,1,2,3].map(q=>Hp(z,q)),S)for(let q of p[z])Sl(e,q,S+3)}if(o.plan.id==="venice")for(const z of new Set(o.level.film.company.map(S=>S[8]).filter(Boolean))){const S="Camera/neighbour/"+z;e.pack.models[S]&&Sl(e,S,n.filter(q=>q.feature===z).length+1)}const m=o.sighted=[],y=o.nearby=[],x=[],v=wd(a),g=bp(n),w={people:n.length,walking:n.filter(z=>z.lane).length,standing:n.filter(z=>!z.lane).length,boats:u.length,passengers:h.length};let b=-1;function k(z,S,q,T,C=!1,L=q.position){const A=T.replay,j=q.position,P=L!==j,F=Ps(z-(A?.last??b))>.23;if(i.reset(),!C&&!A&&xd(T,S),A?A.last=z:C||(b=z),d.move(z,S,T,F),C)return;i.frame(j,z,S,F,T.p),r(T,j),t(T,j,z),w.mills=c(z,j),l(z,S,T,j,w),v.gather(T);const B=d.draw(i,p,v,z,S,T,F,L,j);m.length=x.length=0;const R=g(L);w.candidates=R.length;for(const U of R){const M=A?A.get(U):U;M.lane&&Zp(M,z,o.land);const _=(L.x-M.x)**2+(L.z-M.z)**2+(L.y-M.y-.915*M.size)**2;if(_>244**2){M.range=1/0;continue}M.range=_,x.push(M);const O=_<33**2,E=!O&&!A&&v.local(M);ms(M,T,S,z,F,_,!1,E),(O||E)&&m.push(M)}if(!A){v.active&&v.choose(m);for(const U of m)v.listen(U,T,S)}const G=A?.physical??y;yd(m,G,T,a,e.grounding,S,v);let I=0;for(const U of x){const M=P?(U.x-j.x)**2+(U.z-j.z)**2+(j.y-U.y-.91*U.size)**2:U.range,_=M<21**2?0:M<44**2?1:M<96**2?2:3;(U.disturbance>.34||U.response)&&I++;const O=U.motion;O[2]=U.seed+(U.lane?U.walkTime:z)*U.rate,O[3]=U.lane?(1-U.still)*(1-U.stop)*(1-(U.response?.hold||0)):0;const E=(U.pivot*(1-.77*U.still)+U.watchTurn)*U.authority;U.drawA=U.a+(U.job>=5?0:U.lane?E:.061*Zs(U.seed+z*.722)+.184*U.look),U.response&&bd(U),A&&A.restore(U),U.lane?.rialto&&Ec(U,!0);const W=U.feature?"Camera/neighbour/"+U.feature:null,H=W&&e.pack.models[W]&&M<5184;O[1]=H?e.pack.models[W].head:U.kind,H&&U.prop&&(O[3]=-U.prop);const D=e.place(H?W:p[U.costume][_],U.drawX,U.y,U.drawZ,U.drawA,U.width,U.size,U.size,U.paint,248,Wc,0,O,qs(U,T.elapsed));i.cue(D,U.seed,U.behavior,U.job,vs(U.look-E*.882,-1.45,1.45),U.disturbance,z,U.pitch,U)}w.active=x.length,w.nearby=m.length,w.reacting=I+B,w.contacts=G.length,w.underway=d.active,w.boatReactions=B}return{population:f,people:n,boats:u,riders:h,near:m,stalls:o.plan.traders,pairs:[],stats:w,update:k,restart(){b=-1/0,y.length=0,m.length=0,d.restart()}}}function Qp(e){for(const o of e.rooms||[]){let a=0;for(const t of o.id)a=a*31+t.charCodeAt(0)>>>0;const n=o.pair?o.root:a%5!==1;o.screen={side:o.screenSide??o.sash?.side??(n?1:-1),seed:a%379,paint:e.id==="venice"?[4283986,7489076,10176043,4809302][a%4]:[7883055,8737331,5400928,6766126][a%4]},o.bothScreens&&(o.reverseScreen={id:o.id+"-far",side:-o.screen.side,seed:a%379+71,paint:5400402})}qh(e);for(const o of e.labels||[])o[3]==="house"&&o[4]==="reconstruction"&&o[5]?.startsWith("Open shutters")&&(o[5]="The openings, fragile wooden shutters and room furnishings are imagined. Hold E to fold your wings and break through.")}const{cos:Js,sin:Ln,abs:Tl,hypot:ql,floor:Bt,PI:Sn}=Math,em=1.153,so=-1184.5498,io=-647.6739,qa=2.5607,jn=Js(qa),Fn=Ln(qa),Gt=6.23,An=(e,o)=>[so+jn*e-Fn*o,io-Fn*e-jn*o];function Wo(e,o){return[jn*(e-so)-Fn*(o-io),-Fn*(e-so)-jn*(o-io)]}function lo(e,o,a){let n=!1;for(const t of e)for(let c=0,r=t.length-1;c<t.length;r=c++){const[l,s]=t[r],[d,u]=t[c];a>s!=a>u&&o<l+(d-l)*(a-s)/(u-s)&&(n=!n)}return n}function Qs(e){if(!(e.id!=="venice"||!e.gardens))return e.gardens.find(([o,a])=>o&&lo(a,so+jn*8-Fn*32,io-Fn*8-jn*32))?.[1]}function $c(e){const o=Qs(e);if(!o)return;for(let t=-1;t<107;t+=.5)for(const c of[Gt-2.28,Gt+2.28])if(!lo(o,...An(c,t)))return;const[a,n]=An(Gt,.72);return["The vine walk",a,2.834,n,qa,0,21.1]}function Vc(e){if(!$c(e))return e.groves||[];const o=Qs(e);return e.groves.map(a=>{const[n,t,c,r,l,s,d,u,h,f]=a,[i,p]=Wo(n,c);if(i<2||i>27||p<-6||p>116||!lo(o,n,c))return a;const m=i<8.86,[y,x]=m?An(9.84+.67*Ln(p*1.023),p):[n,c];if(!lo(o,y,x))return a;const v=(p>44&&p<52||p>72&&p<80||p>92&&p<101)&&i<12,g=i<18.8&&p<108&&!v,w=g?p<5||p>64&&p<89?1:5:v?2:u,b=v?.772:g?(m?.388:.417)+.063*Ln(p):.568+.115*Js(p*.166),k=b*(g?.697:.902);return[y,t,x,r*k,l*b,s*k,d,w,h,f]})}function tm(e,o,a=Vc(e)){const n=Qs(e);if(!n)return 0;const t=ot(23412),c=[];for(const[u,,h,f,i,p]of a){const[m,y]=Wo(u,h);m<1||m>24||y<-16||y>126||c.push([m,y,.042*(f+p)+.034*i])}const r=(u,h)=>c.some(([f,i,p])=>Tl(h-i)<p&&ql(u-f,h-i)<p);let l=0;const s=new Set;function d(u,h,f,i,p=!1){if(Tl(u-Gt)<1.84&&h>-2&&h<105)return;const m=so+jn*u-Fn*h,y=io-Fn*u-jn*h;if(!lo(n,m,y)||r(u,h))return;const x=Bt(4*u)+4096*Bt(4*h);if(s.has(x))return;s.add(x);const v=(p?"orto":"edge")+f+Bt(t()*4),g=i*(.783+.373*t()),w=i*(.76+.446*t()),b=[16777198,16248265,15592119,16048040,15590088,16512210][Bt(t()*6)];o("E/"+v,m,em-(p?.035:.008)*g,y,t()*2*Sn,i,g,w,b,p?63:44,27),l++}for(let u=0;u<n[0].length;u++){const[h,f]=Wo(...n[0][u]),[i,p]=Wo(...n[0][(u+1)%n[0].length]),m=ql(i-h,p-f);if(!(m<.25||Math.min(i,h)>6||Math.min(p,f)>111||Math.max(p,f)<-9))for(let y=.1;y<m;y+=.158+t()*.413){const x=h+(i-h)*y/m,v=f+(p-f)*y/m;if(x>6||v<-9||v>111||Ln(v*.39)+.64*Ln(v*1.19)+t()<-.392)continue;const g=Bt(t()*3);for(let w=0;w<3;w++)d(x+.14+t()**2*1.08,v+t()*.613,g,.63+t()*1.19)}}for(const[u,h,f]of c){const i=Bt(t()*3);for(let p=0;p<29;p++){const m=t()*Sn*2,y=f+.069+t()**1.7*1.66;d(u+Js(m)*y,h+Ln(m)*y,i,.61+t()*1.271)}}for(let u=-4;u<108;u+=9.2+t()*5.36){const h=8.73+t()*2.7;for(let f=0;f<3;f++){const i=Bt(t()*3),p=.439+t()*.38;for(let m=0;m<13;m++)t()<.16||d(h+f*.616+t()*.098,u+m*.493+.134*t(),i,p*(.76+.36*t()),!0)}}return l}function nm(e,o,a){if(!$c(e))return;const n=ot(158223412),t=i=>i[Bt(n()*i.length)],c=1.818,r=1.146;function l(i,p,m,y,x,v,g,w,b=!1,k=115,z=qa){const[S,q]=An(i,m),T=r+p;if(b){const C=o.cover.block(S,T,q,y,x,v,z,"wall");p>1&&(C.lintel=!0),o.add(C.x0,C.z0,C.x1,C.z1,T+x,null,!1)}a?.place&&a.place("E/unit",S,T+.5*x,q,z,y,x,v,g,k,27,0,[w,0,0,0],26)}function s(i,p,m,y,x,v=!1){const[g,w]=An(i,m),b=t(v?[1,4,7]:[0,2,3,5,6]),k=t([16773051,16774865,16775916,15791306,16772018,15851412]);a?.place?.("E/grape"+b,g,r+p,w,qa+y,x,x,x,k,v?33:65,27)}const d=[7096373,6834739,7820087,8018233,7820863,4995369],u=[12423770,11240779,10318924],h=(i,p,m,y)=>{const x=.138+n()*.022;l(i,0,p,.261,.294,.256,12955278,104,!0),l(i,.294,p,x,m-.294,x,t(d),109,!0),l(i,m-.134,p,x+.073,.097,x+.073,t(d),75);for(let v=0;v<3;v++)l(i,m-.305+v*.039,p,x+.03,.028,x+.03,t(u),91,!1,36);l(i-y*.094,.064,p-.02,.056,m-.058,.083,5321755,75,!1,59);for(let v=0;v<7;v++){const g=.424+v*(m-.568)/6;v<3&&n()<.51||s(i-y*.086,g,p,n()*2*Sn,.48+n()*.531,v>=3&&n()<.13)}};for(const[i,p,m,y]of[[7.5,20,4,3.702],[34.6,43.5,3,3.563],[58.4,74.4,5,3.846],[86.2,93.2,2,3.632]]){const x=p-i,v=x/m;for(const g of[-1,1]){const w=Gt+g*c;for(let b=0;b<=m;b++)h(w,i+b*v,y,g);l(w,y,i+x*.5,.14,.141,x+.545,t(d),75,!0);for(let b=0;b<x/.47;b++)s(w,y+.146,i+b*.47,Sn+n()*.81-.405,.997+n()*.438)}for(let g=0;g<=m*3;g++){const w=i+g*v/3;l(Gt,y+.141,w,c*2+.669,.08,.105,t(d),75,!0);const b=g%3===0;for(let k=0;k<(b?10:6);k++){const z=Gt+c*(n()*2-1);s(z,y+.185+n()*.14,w,Sn*(.34+.32*n()+(z>Gt?1:0)),.755+n()*.684,k===0&&b)}}}const f=ot(47023);for(const[i,p,m]of[[1,4.81,3],[-1,14.65,2],[1,22,4],[-1,30,2],[1,35.25,3],[1,47,2],[-1,54.7,4],[1,62.25,3],[-1,71.94,2],[1,83.5,3],[-1,88.19,2],[1,95,3]])for(let y=0;y<m;y++){const x=p+y*.835,v=Gt+i*(1.59+.144*f()),[g,w]=An(v,x),b=y===0&&i===1,k=.781+f()*.245,z=b?k:.412+f()*.257,S=f()*Sn*2,q=r+.011,T=o.cover.post(g,q,w,.369*k,.982*z,"wall");if(o.add(T.x0,T.z0,T.x1,T.z1,q+.982*z,null,!1),a?.place?.(b?"E/cask":"E/tub",g,q,w,S,k,z,k,16773846,92,27),!b&&f()<.834){const C=k*(.471+.206*f());a?.place?.("E/orto"+y%2+Bt(f()*4),g,q+.942*z,w,S,C,C,C,16313791,46,27)}}if(a?.place){l(Gt,-.049,52,2.862,.066,106,11111272,87,!1,185);for(let i=0;i<53;i++){const p=2*i;for(const m of[-1,1]){const y=Gt+m*(1.57+.054*Ln(p*.715));l(y,-.048,p,.408+n()*.093,.061,2.012,8811604,87);for(let x=0;x<3;x++){const[v,g]=An(y+m*(n()*.5-.079),p-.85+x*.641),w=.484+.76*n();a.place("E/edge"+Bt(n()*3)+Bt(n()*4),v,r+.009,g,n()*Sn*2,w,w,w,16111788,36,27)}if(n()<.41){const x=.123+.22*n();l(y,-.02,p,x,.056,x*1.31,9861208,104,!1,38,qa+.32*n())}if(m>0&&i%5!==0){const x=Gt+2.8+.083*Ln(p*.43);l(x,-.041,p,.94,.103,1.98,7491895,87,!1,86);for(let v=0;v<5;v++){const[g,w]=An(x+.167*(v%2?1:-1),p-.73+.356*v),b=.596+n()*.307;a.place("E/orto"+i%3+Bt(4*n()),g,r+.044,w,n()*2*Sn,b,b,b,15921613,51,27)}}}}}}function am(e,o,a=null){const n=[.335,.198,.312,.211,.372,.339],t=Vc(e.plan);for(const[c,r,l,s,d,u,h,f,i,p]of t){const m=a?.pack?.crowns?.[f];if(o.plant(c,r,l,d*1.047,n[f]*Math.max(s,d,u),[f,h,s,d,u,m,i]),e.trees.push([c,r,l,d,f,h]),!a?.place)continue;a.grounding?.seat(c,r,l,(f===1||f===3?.031:.048)*s,d,.91,1);const y=Math.min(1.37,.514+.0551*d),x=Math.abs(c)>675||Math.abs(l)>668,v=[27,27,27,27,19,x?223:95,x?223:95,3],g=[111*y,92*y,135*y,129*y,16.4+Math.min(6.4,d*.493),328*y,328*y,2856],w=[0,0,0,0,0,g[0],g[2],g[6]];for(let b=0;b<g.length;b++)b===4&&f===4||a.place("crown"+f+b,c,r,l,h,s,d,u,b<2||b===5?14863031:p,g[b],v[b],w[b],[i,kd[b],f,b===4?g[4]:b===3?161:247])}a?.pack?.models?.["E/edge00"]&&a.place&&tm(e.plan,(...c)=>a.place(...c),t),nm(e.plan,o,a)}const{abs:Dt,hypot:or,min:Dr,max:ya,sin:$a,cos:om,exp:Wr}=Math;function rm(e){const o=[];for(let a=0;a+2<e.length;a++){const n=e[a],t=e[a+1],c=e[a+2];if(Dt(n.lo+.36)>.002||n.w>.16||n.w<.068)continue;const r=n.hi-n.lo;if(r<.47||r>1.42||Dt(n.hi-t.lo)>.002||Dt(t.hi-c.lo)>.002||Dt(t.hi-t.lo-r)>.002||Dt(c.hi-c.lo-r)>.002||Dt(n.w-n.d)+Dt(t.w-t.d)+Dt(c.w-c.d)>.002||Dt(t.w/n.w-1.75/1.84)>.002||Dt(c.w/n.w-1.66/1.84)>.002||or(t.x-n.x,t.z-n.z)>.21||or(c.x-t.x,c.z-t.z)>.21)continue;const l=-(n.lo+.5*r)/r,s={id:o.length,x:n.x+l*(t.x-n.x),z:n.z+l*(t.z-n.z),r:n.w,top:c.hi};n.pile=t.pile=c.pile=s,o.push(s),a+=2}return o}function sm(e,o){for(let a=e.length-1;a>=0;a--){const n=e[a].pile;n&&o.felled.some(t=>t.pile===n.id&&o.elapsed>=t.at)&&e.splice(a,1)}}function im(e,o,a,n=o){if(!o.instinct||o.directed||o.waterRun||Dt(a.ny)>.1)return!1;const{vx:t,vz:c}=n;return t*t+c*c>121&&-a.nx*t-a.nz*c>1.76+e.pile.r*11}function lm(e,o,a){const{vx:n,vy:t,vz:c}=e,{nx:r,ny:l,nz:s}=a,{id:d,x:u,z:h,r:f,top:i}=o.pile,p=-(n*r+c*s),m=or(n,c),y=n/m,x=c/m,v=Dr(1,.34+p*.039),g=Dr(.172,f*(.36+p/m*.79)),w=.5*(m*m+t*t)*g*(2-g);e.vx*=1-g,e.vy*=1-g,e.vz*=1-g,e.brakingWork+=w;const b=r*x-s*y;e.bankRate+=b*.88*v,e.brush=ya(e.brush,.8*v),e.impact=ya(e.impact,.157*v),e.checkLeft=ya(e.checkLeft,b>0?.94:.432),e.checkRight=ya(e.checkRight,b>0?.432:.94);const k=Es(e,"timber",u,Dr(i,ya(.13,e.p.y)),h,{pile:d,force:v,run:m,tx:y,tz:x,nx:r,ny:l,nz:s,vx:n,vy:t,vz:c,closing:p,energy:w,fixed:!0,surface:"post",wet:!0,kick:!0});e.felled=e.felled.concat(k)}function cm(e=[],o,a,n,t=Jn){const{ox:c,oz:r,xx:l,xy:s,capacity:d,pile:u}=t;if(!e.length)return 0;if(e.length>d)throw Error("Too many moving Pali");const h=new Set,f=new Int16Array(a.buffer,a.byteOffset,a.byteLength/2);for(const[i,p,m,y,x,v,,g,w]of o.records){if(p!=="05"||!i.startsWith("Pali · "))continue;const b=.5*(x+g),k=.5*(v+w),z=c+l*b+s*k,S=r+s*b-l*k;let q=.45,T;for(const L of e){const A=or(L.x-z,L.z-S);A<q&&(q=A,T=L)}if(!T||h.has(T))throw Error("Unmatched Pali "+i);h.add(T);const C=u+T.id<<7;for(let L=m;L<m+y;L++){const A=n[L]*8+3;if(f[A]>>7!==0&&f[A]>>7!==u+T.id)throw Error("Overlapping Pali");f[A]=f[A]&127|C}}if(h.size!==e.length)throw Error("Incomplete Pali plan");return h.size}function Al(e,o,a,n){const t=ya(0,a),c=3.32+2.85*n,r=1-Wr(-c*t),l=1.516*r+.248*$a(9.86*t)*Wr(-2.42*t)*n+.033*r*$a(4.43*t);e[o]=om(l),e[o+1]=$a(l),e[o+2]=(.09+.287*n)*r,e[o+3]=-.077*r-.22*n*$a(t*10.82)**2*Wr(-2*t)+r*.049*$a(5.11*t)}function fm(e,o,a,n,t){e.fill(0,o);for(const c of a.felled||[]){const r=a.elapsed-c.at;if(r<0)continue;const l=t?t.get(c.pile):c.pile;if(l===void 0)continue;const s=o+12*l;e[s]=c.x,e[s+1]=c.z,e[s+2]=c.tx,e[s+3]=c.tz,Al(e,s+4,r,c.force);const d=a.elapsed-n;Al(e,s+8,d>=0&&d<.16?n-c.at:r,c.force)}}function dm(e=[],o,a,n,t,c=Jn){const{capacity:r,ox:l,oz:s,xx:d,xy:u,upstream:h,bias:f,cord:i,offset:p=0}=c,m=new Float32Array(r*4);if(!e.length||!t?.size)return m;const y=new Float32Array(r),x=new Int16Array(a.buffer,a.byteOffset,a.byteLength/2);for(const[v,g,w,b]of o.records){if(g!=="05"||!v.endsWith(" · moor"))continue;const k=t.get(v.split(" · ")[0]);if(k)for(let z=w;z<w+b;z++){const S=n[z]*8,q=x[S]/512+p,T=x[S+1]/h+f;if(x[S+3]>>7!==0)continue;const C=l+d*q+u*T,L=s+u*q-d*T;let A=2.01,j=-1;for(const P of e){const F=(C-P.x)**2+(L-P.z)**2;F<A&&(j=P.id,A=F)}if(!(j<0||j>=r)&&(x[S+3]=x[S+3]&127|i+j<<7,A>y[j])){const P=j*4;y[j]=A,m[P]=C,m[P+1]=L,m[P+2]=Math.sqrt(A),m[P+3]=k.bob}}}return m}const{min:Nc,max:rr,abs:Co,floor:$r,cos:um,sin:hm}=Math;function jo(e){const o=new Map;for(const a of e)for(let n=0;n<a.length;n++){const[t,c]=a[n],[r,l]=a[(n+1)%a.length];if(l===c)continue;const s=Nc(l,c),d=rr(l,c),u=[t,c,(r-t)/(l-c),s,d];for(let h=$r(s*.125);h<=$r(d*.125);h++)o.has(h)||o.set(h,[]),o.get(h).push(u)}return(a,n)=>{const t=o.get($r(n*.125));if(!t)return!1;let c=!1;for(const r of t)n>=r[3]&&n<r[4]&&a<r[0]+r[2]*(n-r[1])&&(c=!c);return c}}function Pl(e,o){let a=0,n=e.length-1;for(;n-a>1;){const t=a+n>>1;e[t]<o?a=t:n=t}return a}const Ll=e=>Nc(1,rr(0,e)),$o=1.146;function pm(e){if(e.land){const p=jo(e.land.flat());return(m,y)=>p(m,y)?$o:0}const o=jo([e.thames]),a=jo([e.fleet]),[n,t,c,r,l]=e.moat.map(p=>jo([p])),s=(p,m)=>o(p,m)||a(p,m)||l(p,m)||n(p,m)&&!t(p,m)&&!c(p,m)&&!r(p,m),{xs:d,zs:u,values:h}=e.grade,f=new Int32Array(h),i=d.length;return(p,m)=>{if(s(p,m))return 0;const y=Pl(d,p),x=Pl(u,m),v=Ll((p-d[y])/(d[y+1]-d[y])),g=Ll((m-u[x])/(u[x+1]-u[x])),w=x*i+y;return(v>=g?f[w]*(1-v)+f[w+1]*(v-g)+f[w+i+1]*g:f[w]*(1-g)+f[w+i]*(g-v)+f[w+i+1]*v)*.001+.028}}function mm(e){return(o,a,n,t,c,r)=>{if(n>=0||o.y+n*r>=$o+c||o.y<=$o+c)return r;const l=(o.y-$o-c)/-n;return e(o.x+l*a,o.z+l*t)>0?l:r}}function vm(e,o,a){const n=e.plan,t=o.cover;Qp(n);const c=pm(n);o.land=e.land=c,n.id==="venice"&&n.land&&(o.lens=mm(c));const r=[],l=[],s=[];for(const[u,h,f,i,p,m,y,x,v]of n.blocks){const g=t.block(u,h,f,i,p,m,y,x);x==="post"&&n.rio&&s.push(g),v&&(g.flyThrough=v),x==="bridge"?g.crossing=!0:h>1.39&&(g.lintel=!0),o.add(g.x0,g.z0,g.x1,g.z1,h+p,null,!1),x==="wall"&&p>1.56&&i>1.31&&m>1.31&&i*m<4800&&e.occluders.push(u,h+p*.5,f,p*.5-.154,i*.5-.16,m*.5-.16,um(y),hm(y))}s.length&&(e.timber={piles:rm(s),discardPiles:sm,splits:im,shear:lm});for(const u of n.roofs||[])zd(t,...u);e.occluders.length||e.occluders.push(0,-444,0,1,1,1,1,0),am(e,o,a);const d=o.at;o.at=(u,h,f=!1)=>{let i=c(u,h);t.query(r,u,70,h,.45,78,238);for(const p of r){if(p.hi<=i||!f&&(p.kind==="leaves"||p.kind==="trunk"))continue;const m=u-p.x,y=h-p.z;Co(m*p.c-y*p.s)>p.w+.096||Co(m*p.s+y*p.c)>p.d+.096||(i=rr(i,p.slopes?ki(p,u,h):p.hi))}return i},o.ceiling=(u,h,f)=>{let i=c(u,f);t.query(l,u,h,f,.25,277,1);for(let p of l){if(p.lo>h||p.hi<i||p.kind==="leaves"||p.kind==="trunk")continue;const m=u-p.x,y=f-p.z;if(Co(m*p.c-y*p.s)>p.w+.025||Co(m*p.s+y*p.c)>p.d+.025)continue;const x=p.slopes?ki(p,u,f):p.hi;x<=h+.1&&(i=rr(i,x))}return i},o.survey=d}function gm(e,o,a){const n=e.pack.plan;if(n.plinths)for(const l of n.plinths)e.grounding.bases.push(...l);const{banks:t,wetMargin:c}=a,r={plan:n,level:a,waterfront:{blankCreel:yh,reachDown:bh,fishFeet:zh,braceShutters:Ah},banks:t,wetMargin:c,occluders:[],foundations:[],standing:[],bridges:[],markets:[],boats:[],walks:[],canals:[],houses:[],towers:[],trees:[],islands:[],booths:[],standards:[],elevations:[],landings:[],nearby:[],flyThroughs:n.rooms,stock:e.stock,flightRadius:a.settings.flightRadius,smoke:jh(n,a.film.stacks)};return vm(r,o,e),r}const{sin:et,cos:He,hypot:xm,abs:Vr,min:Nr,max:ym,exp:bm,sign:wm}=Math,Hr="courts_plucked_warp",Cl="courts_plucked_binding",jl="courts_plucked_fibre",Vo=19,Yr=6,ua=6,Fl=4,Rl=36,Ul=[16308898,16760933,16637062,16173459,12350768,16772536,15244106,12081462],km=[16104786,13195318,15840341,4686726,15969097,13657140];function Xr(e,o,a){e.reserve(o,a),e.pack.models[o].passMask|=Vo}function zm(e,o){if(!e.pack.models[Hr]||!o.flyThroughs?.length)return()=>{};const a=[];for(const d of o.flyThroughs){if(d.fringe===!1)continue;const u=He(d.face),h=et(d.face);for(const f of[-1,1]){const i=f>0?d.front:d.back,p=f*(d.depth*.5-.064);if(f<0&&d.turn){const{x:m,z:y,face:x}=d.turn,v=He(x),g=et(x);a.push({r:d,c:v,b:g,o:i,side:f,x:m-g*.064,z:y-v*.064,y:d.y+i.head,seed:1.618*a.length+f,range:0});continue}a.push({r:d,c:u,b:h,o:i,side:f,x:d.x+u*i.u+h*p,z:d.z-h*i.u+u*p,y:d.y+i.head,seed:1.618*a.length+f,range:0})}}if(!a.length)return()=>{};const n=Nr(Yr,a.length);Xr(e,Hr,n*ua*Fl),Xr(e,Cl,n*Fl),Xr(e,jl,n*Rl);const{place:t,align:c}=e,r=[];function l(d,u,h,f,i,p){const{c:m,b:y,x,y:v,z:g,o:w,seed:b,r:k}=d,z=b+u*2.72+h*6.95,S=u*(w.width*.5-(h?.169:.074)),q=Nr(1.25,(w.head-w.sill)*(.582-.154*h+.029*He(z))),T=q/ua,C=k.fringe?.[h]??km[2*(Math.floor(b*b+2)%3)+(h^(u>0?1:0))];let L=x+S*m,A=v+.026,j=g-S*y;for(let P=0;P<ua;P++){const F=(P+.5)/ua,B=ym(0,p-.063*F),R=i*bm(-3.84*B)*et(7.49*B/q)*Ce(0,.057,B),G=1.18*R*(1+.36*F),I=.054*et(3.53*f-2*F+z)+.037*et(f*5.94-.75*F),U=G+I+R*.126*et(21.42*B-3.74*F+z),M=-.031*u*h+.033*He(z+f*3.74-4*F)-.128*u*Vr(R)*He(.69+z+F),_=et(M),O=et(U)*He(M),E=_*m+O*y,W=-He(U)*He(M),H=-_*y+O*m,D=.198*et(z+f*4.34-3*F)+R*.715*et(z+B*18-5*F),N=He(D),ae=et(D),Q=N*m*He(M)+ae*y*He(U)-N*y*et(U)*_,ie=N*He(U)*_+ae*et(U),$=-N*y*He(M)+ae*m*He(U)-N*m*et(U)*_,Y=W*$-H*ie,K=H*Q-E*$,X=E*ie-W*Q,te=(h?.048:.071)*(.96+.057*He(7*F+z)),me=t(Hr,L,A,j,0,1,1,1,P===0||P===ua-2?15651232:C,42,Vo);if(c(me,Q*te,ie*te,$*te,Y*te,K*te,X*te,E*T*1.045,W*T*1.045,H*T*1.045),L+=E*T,A+=W*T,j+=H*T,P===ua-1){const re=h?.738:1,ge=t(Cl,L,A,j,0,1,1,1,16774376,34,Vo);c(ge,Q*re,ie*re,$*re,Y*re,K*re,X*re,E*re,W*re,H*re)}}}function s(d,u,h,f){if(h<0||h>1.35||Vr(u.flow)<6)return;const{x:i,y:p,z:m,o:y,r:x,c:v,b:g}=d;for(let w=0;w<Rl;w++){const b=w%2*2-1,k=w*7.3982+d.seed,z=h-.053*(1+et(k*1.31));if(z<0)continue;const S=1.94+.79*et(k)+.64*He(k*.59),q=-Math.expm1(-z*S)/S,T=b*(y.width*.5-.106+.047*He(k*2.76)),C=2.8*He(k*.594)+1.42,L=T-q*b*C,A=u.flow*q*(.133+.072*et(k*.43)),j=p-(.35+.64*(.5+.5*He(k*.951)))*(y.head-y.sill)*.68+(.31+1.975*et(3.173*k)+.14*u.lift)*q-2.16*z*z;if(j<x.y+.027)continue;const P=i+L*v+A*g,F=m-L*g+A*v,B=Ce(.008,.069,z)*Ce(1.26,.56,z)*Ce(.38,.786,xm(P-f.x,j-f.y,F-f.z));if(B<.057)continue;const R=k+z*(7.42+3*He(k)),G=He(R),I=et(R),U=k+z*11.82,M=He(U),_=et(U),O=B*(.037+.017*He(3.184*k)),E=B*(.007+.003*et(k)),W=t(jl,P,j,F,0,1,1,1,Ul[w%Ul.length],14,Vo);c(W,G*M*O,_*O,-I*M*O,-G*_*O,M*O,I*_*O,I*E,0,G*E)}}return(d,u)=>{const h=u.position;r.length=0;for(const i of a)i.range=(h.x-i.x)**2+(h.y-i.y)**2+(h.z-i.z)**2,i.range<1936&&r.push(i);r.length>Yr&&r.sort((i,p)=>i.range-p.range);const f=d.elapsed||0;for(let i=0;i<Nr(Yr,r.length);i++){const p=r[i];let m=null;for(let x=(d.moments?.length||0)-1;x>=0;x--){const v=d.moments[x];if(f-v.at>1.85)break;if(v.kind==="draught"&&v.room===p.r.id&&v.side===p.side&&v.at<=f){m=v;break}}const y=m?f-m.at:0;m&&s(p,m,y,h);for(const x of[-1,1]){const v=m?wm(m.flow)*Ce(3,22,Vr(m.flow))*(1.56+.259*x*m.u-.18*m.tuck):0;for(let g=0;g<2;g++)l(p,x,g,f,v,y)}}}}const{sin:pt,cos:xn,hypot:Sm,max:Ml}=Math,Gn=19,Va="courts_plucked_flowers",Kr="courts_plucked_reed",Gl="courts_plucked_sash",Zr="courts_plucked_petal",Tm=16141857,Bl=16763216,Fo=[16743193,16767665,14106129,16763938,16749840,16770407],Jr=(e,o,a)=>e+(o-e)*a;function qm(e,o,a){const n=Sd(e);if(!e.pack.models[Va])return n;for(const[f,i]of[[Va,164],[Kr,164],[Gl,48],[Zr,416]])e.pack.models[f].passMask|=Gn,e.reserve(f,i);const{place:t,align:c}=e,r={},l=zm(e,o);function s(f,i,p,m,y,x,v,g,w){const b=t(f,i,p,m,0,g,g,g,w,67,Gn),k=xn(y),z=pt(y),S=pt(x),q=xn(x),T=xn(v)*g,C=pt(v)*g;c(b,k*T+z*S*C,q*C,-z*T+k*S*C,-k*C+z*S*T,q*T,z*C+k*S*T,z*q*g,-S*g,k*q*g)}function d(f,i,p,m,y,x,v,g,w){const b=xn(m),k=pt(m),z=f,S=i,q=p;for(let T=1;T<=8;T++){const C=T/8,L=C*8-y*31,A=C*g,j=A*(.083*pt(L)+.149*x),P=z+b*j+A*k,F=q-k*j+A*b,B=S-A*(.034+.102*(1-C)+.128*pt(L*.697)),R=P-f,G=B-i,I=F-p,U=1.36*pt(L*.407)+.48*x,M=v*(1-.24*C*C),_=b*xn(U),O=pt(U),E=-k*xn(U),W=1/Ml(.01,Sm(R,G,I)),H=t(Gl,f,i,p,0,1,1,1,T<3?Bl:w,25,Gn);c(H,_*M,O*M,E*M,(G*E-I*O)*W,(I*_-R*E)*W,(R*O-G*_)*W,R*1.083,G*1.083,I*1.083),f=P,i=B,p=F}}function u(f,i){const p=a.talons[i.foot],m=f.elapsed-i.at,y=Ce(-.007,.041,m),x=Jr(i.x,p.x,y),v=Jr(i.y,p.y-.014,y),g=Jr(i.z,p.z,y),{bank:w,tilt:b,t:k,water:z}=qd(f,i,p);if(s(Va,x,v,g,f.yaw,b,w,i.size,16777215),k>.045)for(const S of[-1,1])d(x,v-.017+z*.082,g,f.yaw,m,S,.049*i.size*k,k*i.size*(.67+.19*S),S>0?Tm:Bl)}function h(f,i,p){const m=f.elapsed-i.at;if(!(m<0||m>1.73))for(let y=0;y<(p?39:27);y++){const x=(i.id??i.seed)*.386+2.4*y,v=.023*(1+pt(6.016*x)),g=m-v;if(g<0||g>1.41+.267*pt(x))continue;const w=2.19+pt(x*4.78),b=-Math.expm1(-w*g)/w,k=p?.876+.094*pt(x*7):.37+.276*pt(x*3),z=1.33+1.83*xn(x*5),S=i.x+xn(x)*(.072+b*z)+b*i.vx*k,q=i.z+pt(x)*(.072+b*z)+b*i.vz*k,T=i.y+.02+b*(2.3+2.57*pt(5.21*x)+k*i.vy)-1.99*g*g;if(T<.038)continue;const C=i.size*(1.45+.481*pt(x*2))*Ce(1.61,.94,g);C<.074||s(Zr,S,T,q,x+5.11*b,5.64*x+8*g,11.26*b-x,C,Fo[y%Fo.length])}}return function(i,p){l(i,p),n(i,p);const m=p.position,y=i.target,x=i.taken;let v=0;const g=i.replay?.boats??o.boats;if(g)for(const b of g){if(b.wreck||(b.x-m.x)**2+(b.z-m.z)**2+(m.y-1.6)**2>3721&&b!==y?.owner)continue;const k=zi(b,!0,r);if(!k)continue;const{x:z,y:S,z:q,a:T,size:C}=k,L=Ml(.18,S-(b.deck??.32*C)+.036),A=b.sprig?.pole??L;if(A&&t(Kr,z,S-.08,q,T,C,A,C,16777215,68,Gn),x?.has(b.id)||t(Va,z,S,q,T,C,C,C,16777215,68,Gn),++v>=94)break}const w=o.sighted??o.nearby;if(w)for(const b of w){if(x?.has(b.id)||i.parcels?.has(b.id))continue;const k=zi(b,!1,r);if(!k)continue;const{x:z,y:S,z:q,a:T,size:C}=k,L=b.kind===0?.479:.607;if(t(Kr,z,S-.071*C,q,T,C*1.12,L*C,C*1.12,12368247,52,Gn),t(Va,z,S,q,T,C,C*1.07,C,16777215,52,Gn),++v>=162)break}if(i.carry&&u(i,i.carry),i.loose)for(const b of i.loose)b.release||h(i,b,!0);if(i.petals){let b=0;for(let k=i.petals.length-1;k>=0&&b<200;k--){const z=i.petals[k];if(i.elapsed-z.at>1.81)break;for(let S=0;S<(z.release?68:5)&&b<200;S++){if(!Td(z,S,i.elapsed,r))continue;const{x:q,y:T,z:C,yaw:L,pitch:A,roll:j,size:P}=r;s(Zr,q,T,C,L,A,j,P,Fo[(z.seed+S)%Fo.length]),b++}}}if(i.moments)for(let b=i.moments.length-1,k=0;b>=0;b--){const z=i.moments[b];if(i.elapsed-z.at>1.73||z.kind==="snatch"&&(h(i,z,!1),++k===3))break}}}async function Hc(e,o,a,n){for(let t=0;t<o;t+=4){e.signal?.throwIfAborted();const c=Math.min(4,o-t),r=await Promise.all(Array.from({length:c},(l,s)=>e.read(a(t+s))));for(let l=0;l<c;l++){e.signal?.throwIfAborted();const s=await createImageBitmap(new Blob([r[l]],{type:"image/webp"}));try{e.signal?.throwIfAborted(),n(s,t+l)}finally{s.close()}}}}const Am=[[-.8343,-.2638,3.3764,-1.884,.99,-.276,-.121],[2.3731,-1.2022,2.7917,1.039,1.041,-.532,-.158],[.4492,.3483,3.4456,-2.024,.921,.508,-.051],[-12.6566,24.2752,4.0039,2.282,.94,.131,-.05],[-12.3721,23.1047,3.8853,2.516,.971,.082,0],[4.981,-6.657,1.159,.618,.954,-.439,.047],[6.498,-1.879,1.159,-1.31,.966,.421,-.283],[7.665,-1.934,1.159,-2.271,.955,-.439,.017],[8.332,-.514,1.159,-.451,.987,-.244,-.204],[-.061,28.218,1.134,1.761,.967,.29,-.05]],{sin:Ct,cos:Wt,atan2:Il,sqrt:El,min:Pm,max:Lm}=Math,Ls=(e,o,a)=>Pm(a,Lm(o,e)),Qr=e=>(e=Ls(e,0,1),e*e*(3-2*e));function Cm(e,o,a,n,t,c,r){const[l,s,d,u,h,f,i,p,m]=c,{ox:y,oz:x,xx:v,xy:g}=r,w=t.x-y,b=t.z-x,k=v*w+g*b-l,z=g*w-v*b-s,S=t.y-d-1.556*h,q=El(.01+k*k+z*z),T=El(q*q+S*S),C=a*.855+1.427,L=n*(1.031+.079*(a%10))+C,A=u+f,j=Ct(A)*k-Wt(A)*z,P=Wt(A)*k+Ct(A)*z,F=Qr(1-T/(11.78+1.146*Ct(C))),B=Qr(1-T/4.91),R=F*Qr(.57+j/q),I=.061*Ct(.561*L)+.072*Wt(L*.239+1.142*C)+.94*R*Ls(Il(P,j),-.917,.917),U=.026*Wt(L*.547)+R*Ls(Il(S,q),-.478,.614)-.164*B,M=.016*Ct(L*.713)+.008*Wt(L*.211),_=.032*B,O=.0036*Ct(L*1.248)-.204*B;if(e[o]=M*Wt(u)-k/q*.187*B-_*Ct(u),e[o+1]=M*Ct(u)-z/q*.187*B+_*Wt(u),e[o+2]=O,e[o+3]=I*.15,e[o+4]=Wt(I*.85),e[o+5]=Ct(I*.85),e[o+6]=Wt(U),e[o+7]=Ct(U),e[o+8]=Ct(A+I),e[o+9]=-Wt(A+I),e[o+10]=.0098*Ct(L*1.533)+.011*B,p||m)for(let E=0;E<4;E++)e[o+E]*=m?.022:.147;e[o+11]=p||0}function jm(e,o=Jn){const a=e?e.people.map(([l,s,d,u,h,,,f])=>{const i=l.startsWith("Voga · ")?1+e.boats.findIndex(p=>p[0]===l.slice(7)):0;return[s,d,u,h,f,0,i?-.097:-.042,i,l.startsWith("Rialto Carico ")]}):Am;if(a.length!==o.people)throw Error("Incorrect market cast");const n=new Float32Array(32*a.length),t={x:0,y:0,z:0};let c=-1;for(let l=0;l<a.length;l++){const[s,d,u,h,f,,i]=a[l],p=(i*.548-.025)*f;n.set([s,d,u,1/f,s-Ct(h)*p,d+Wt(h)*p,u+1.409*f,f],l*32)}function r(l,s){const d=c>=0&&l>=c&&l-c<.15&&(s.x-t.x)**2+(s.y-t.y)**2+(s.z-t.z)**2<225;for(let u=0;u<a.length;u++){const h=u*32+8;d&&n.copyWithin(h+12,h,h+12),Cm(n,h,u,l,s,a[u],o),d||n.copyWithin(h+12,h,h+12)}return t.x=s.x,t.y=s.y,t.z=s.z,c=l,n}return{data:n,write:r}}const{abs:_l,min:Yc,max:za,hypot:es,exp:Ol,cos:Dl,sin:Wl}=Math,ts=["Mercato","Campo"],Fm=[[8.906,.274,.0614,2.773,3.081,4.728,3.717],[-6.47,34.827,-.128,2.0685,2.33,4.314,3.399]],Rm=[[8.913,-2.036,.701],[9.602,-1.87,.848]],No=(e,o=0,a=1)=>Yc(a,za(o,e));function Bn(e,o,a){const n=No((a-e)/(o-e));return n*n*(3-2*n)}function Um(e,o,a,n,t){const c=new Map,r=[],l=new Map;function s(h){const f=h*8;if(e[f]<8.4*512||e[f]>10.16*512||e[f+1]<-2.45*512||e[f+1]>-1.48*512||e[f+2]<1.1*512||e[f+2]>2.041*512)return-1;if(l.has(h))return l.get(h);const i=(e[f]*65536+e[f+1])*65536+e[f+2];let p=c.get(i);return p==null&&(p=r.length,c.set(i,p),r.push(p)),l.set(h,p),p}function d(h){for(;r[h]!==h;)r[h]=r[r[h]],h=r[h];return h}for(let h=a;h<n;h+=3){const f=s(o[h]);if(f<0)continue;const i=s(o[h+1]),p=s(o[h+2]);if(i<0||p<0)return;r[d(i)]=d(f),r[d(p)]=d(f)}const u=new Map;for(const[h,f]of l){const i=d(f),p=e[h*8],m=u.get(i);m?(m[0]=Yc(m[0],p),m[1]=za(m[1],p)):u.set(i,[p,p])}for(const[h,f]of l){const[i,p]=u.get(d(f));t(h,i+p>2*9.26*512?193:192)}}function Mm(e,o,a){if(e.site)return 0;const n=new Int16Array(o.buffer,o.byteOffset,o.byteLength/2);let t=0;function c(r,l){const s=8*r+3,d=(n[s]&65535)>>>7;d!==0&&d!==15||(n[s]=n[s]&127|l<<7,t++)}for(const[r,l,s,d]of e.records)if(l==="06"){r==="La bottega · set down by the arch"&&Um(n,a,s,s+d,c);for(let u=0;u<ts.length;u++){const h=r===ts[u]+" · tela";if(!h&&r!==ts[u]+" · poles")continue;const f=(h?194:196)+u;for(let i=s;i<s+d;i++)c(a[i],f)}}return t}function Gm(){const{ox:e,oz:o,xx:a,xy:n}=Jn,t=new Float64Array(6),c=new Float64Array(6);function r(l,s,d,u){s>.48&&(c[l]=u+.114);let h=t[l];return s>h?h=s+(h-s)*Ol(-d*58):c[l]<u&&(h*=Ol(-d*(l<2?3.4:4.23))),t[l]=h<1e-4?0:h}return function(s,d,u,h){const{p:f,elapsed:i}=u,p=i-h;if(h<0||p<0||p>.26){t.fill(0),c.fill(-1),s.fill(0,d,d+32),s[d+1]=s[d+5]=s[d+17]=s[d+21]=1;return}if(s.copyWithin(d+16,d,d+16),p===0)return;const m=f.x-e,y=f.z-o,x=m*a+y*n,v=m*n-y*a,g=f.y,w=u.vx*a+u.vz*n,b=u.vx*n-u.vz*a,k=u.vy,z=es(w,b,k),S=u.manual&&!u.directed&&Number.isFinite(z)?Bn(3,12,z):0;if(!S||_l(x)>16||v<-8||v>42||g>9)for(let q=0;q<6;q++)r(q,0,p,i);else{for(let q=0;q<2;q++){const[T,C,L]=Rm[q],A=No(((T-x)*w+(C-v)*b)/(w*w+b*b+.01),0,.077),j=g+k*A,P=es(x+w*A-T,v+b*A-C),F=Bn(1.1,.47,P)*Bn(1.141+L+.54,1.141+L+.093,j)*Bn(.62,1.14,j);r(q,S*F,p,i)}for(let q=0;q<2;q++){const[T,C,L,A,j,P,F]=Fm[q],B=Dl(L),R=Wl(L);let G=0,I=0;for(let U=0;U<4;U++){const M=.023*U,_=x-T+w*M,O=v-C+b*M,E=_*B+O*R,W=_*R-O*B,H=No(W/j),D=P+(F+.16*No(E/A,-1,1)-P)*H,N=es(za(-W,W-j,0),za(0,_l(E)-A),g+k*M-D),ae=S*Bn(1.26,.443,N);G=za(G,ae*Bn(-.08,.78,-E/A)),I=za(I,ae*Bn(-.08,.78,E/A))}r(2+q*2,G,p,i),r(3+q*2,I,p,i)}}for(let q=0;q<2;q++){const T=d+q*4,C=t[q],L=C*(q?1.056:.779);s[T]=Wl(L),s[T+1]=Dl(L),s[T+2]=C*(q?.17:.071);const A=T+8;s[A]=t[2+2*q],s[A+1]=t[3+2*q],s[A+2]=i%6.28318530718}}}const{abs:Bm,min:$l,max:Vl,sin:Vn,cos:Xc,round:Dn}=Math,Im=4096,Nn=16;function Nl(e,o,a){let n=e.at(-1),t=o(n),c=0;for(const s of e)c|=o(s)>0?1:2;if(c!==3){a(e,c===1);return}const r=[],l=[];for(const s of e){const d=o(s);if(t<0&&d>0||t>0&&d<0){const u=t/(t-d),h=n.map((f,i)=>i===8||i===9?f:f+u*(s[i]-f));r.push(h),l.push(h)}d<=0&&r.push(s),d>=0&&l.push(s),n=s,t=d}r.length>2&&a(r,!1),l.length>2&&a(l,!0)}function Em(e,o,a,n){const{xx:t,xy:c,ox:r,oz:l,upstream:s,bias:d,offset:u=0}=n,h=Xc(e.bearing),f=Vn(e.bearing),i=t*h-c*f,p=c*h+t*f,m=t*f+c*h,y=c*f-t*h,x=r-e.x,v=l-e.z,g=h*x-f*v,w=f*x+h*v,b=new Map;return k=>{let z=b.get(k);if(z)return z;const S=k*Nn,q=o.getInt16(S,!0)/512+u,T=o.getInt16(S+2,!0)/s+d,C=o.getInt8(S+12),L=o.getInt8(S+13);return z=[i*q+p*T+g,o.getInt16(S+4,!0)/512,m*q+y*T+w,o.getUint16(S+8,!0),o.getUint16(S+10,!0),i*C+p*L,o.getInt8(S+14),m*C+y*L,o.getUint16(S+6,!0)&127,o.getInt8(S+15),a?.[k*2]??0,a?.[k*2+1]??0],b.set(k,z),z}}function _m(e,o,a,n,t,c){const r=n/3,l=new Int32Array(r),s=new Map;function d(f){for(;l[f]!==f;)l[f]=l[l[f]],f=l[f];return f}for(let f=0;f<r;f++){l[f]=f;for(let i=0;i<3;i++){const p=o[a+f*3+i]*Nn,m=e.getUint32(p,!0)+4294967296*e.getUint16(p+4,!0),y=s.get(m);y===void 0?s.set(m,f):l[d(f)]=d(y)}}const u=new Map;for(let f=0;f<r;f++){const i=d(f);let p=u.get(i);p||(p={x:0,z:0,n:0},u.set(i,p));const m=t(o[a+f*3]);p.x+=m[0],p.z+=m[2],p.n++}const h=[...u.values()].sort((f,i)=>i.n-f.n);for(let f=0;f<h.length;f++){const i=h[f],p=i.x/i.n,m=i.z/i.n;i.id=f<29?"item"+f:"cluster"+(p>0?1:0)+"/"+Dn(m*1.87)}for(let f=0;f<r;f++){const i=a+f*3;c([t(o[i]),t(o[i+1]),t(o[i+2])],u.get(d(f)).id,"load")}}function Om(e,o,a,n,t,c=Jn){const{fragments:r,fragment:l}=c;if(!e?.length)return null;const s=new DataView(a.buffer,a.byteOffset,a.byteLength),d=o.records.filter(([,v])=>v==="05");let u=new Uint8Array(d.reduce((v,g)=>v+g[3],0)*Nn+16384);const h=t?new Int16Array(t.buffer,t.byteOffset,t.byteLength/2):null;if(h&&h.length*8!==a.byteLength)throw Error("Wrong hull material stream");let f=new Int16Array(u.byteLength/8),i=new DataView(u.buffer),p=0,m=0;const y=new Map;function x(v,g,w){if(p*Nn===u.byteLength){const k=new Uint8Array(2*u.byteLength);k.set(u),u=k,i=new DataView(k.buffer);const z=new Int16Array(f.length*2);z.set(f),f=z}const b=p++*Nn;for(let k=0;k<3;k++){const z=v[k];if(w.low[k]=$l(w.low[k],z),w.high[k]=Vl(w.high[k],z),Bm(z)>=8)throw Error("Outsize Rio hull");i.setInt16(b+2*k,Dn(Im*z),!0),i.setInt8(b+12+k,$l(127,Vl(-127,Dn(v[5+k]))))}i.setUint16(b+6,g|v[8],!0),i.setUint16(b+8,Dn(v[3]),!0),i.setUint16(b+10,Dn(v[4]),!0),i.setInt8(b+15,v[9]),f[b/8]=Dn(v[10]),f[b/8+1]=Dn(v[11])}for(const v of e){let q=function(j,P,F="wood"){let B=z.get(P);if(!B){if(m===r)throw Error("Rio timber limit");B={tag:l+m++<<7,kind:F,low:[1/0,1/0,1/0],high:[-1/0,-1/0,-1/0]},k.push(B),z.set(P,B)}for(let R=2;R<j.length;R++)x(j[0],B.tag,B),x(j[R-1],B.tag,B),x(j[R],B.tag,B)};const g=Em(v,s,h,c),w=p,b=m,k=[],z=new Map;let S=0;const T=[-.316,-.119,.081,.283].map((j,P)=>F=>F[2]+.19*Xc(P*4.65)*F[0]+.119*Vn(P*4.79)*F[1]-j*v.length),C=[j=>j[2]+.048*j[0]+.762,j=>j[2]-.055*j[1]-.29],L=j=>j[0]+.061*j[1]+.013*j[2]+.029,A=(j,P,F=0)=>{function B(G){Nl(G,L,(I,U)=>q(I,(P?"rib":"deck")+F+":"+U,P?"load":"wood"))}const R=P?C:T;if(F===R.length)return B(j);Nl(j,R[F],(G,I)=>I?A(G,P,F+1):B(G))};for(const[j,,P,F]of d){const[B,R]=j.split(" · ");if(!(B!==v.name||R==="moor")){if(S=s.getUint16(n[P]*Nn+6,!0)>>7,R==="vegetables and wicker"){_m(s,n,P,F,g,q);continue}for(let G=P;G<P+F;G+=3){const I=[g(n[G]),g(n[G+1]),g(n[G+2])];R==="lashings"?q(I,R,"load"):A(I,R==="felze")}}}if(k.length){for(const j of k)j.centre=j.low.map((P,F)=>(j.high[F]+P)*.5),j.span=j.low.map((P,F)=>j.high[F]-P);y.set(v.name,{start:w,begin:b,bob:S,groups:k,count:p-w})}}return m?{vertices:u.subarray(0,p*Nn),grain:f.subarray(0,p*2),ships:y,parts:m}:null}function Dm(e,o=Jn){const{xx:a,xy:n}=o,t=new WeakMap,c=new Float64Array(16),r=[];function l(d,u,h,f){if(Pd(c,0,h,f),c[12]<0){d.fill(0,u,u+12),d[u]=d[u+5]=d[u+10]=1,d[u+7]=-500;return}for(let i=0;i<12;i++)d[u+i]=c[i]}function s(d,u,h,f,i){if(r.length=0,!h?.wrecks?.size)return r;let p=h.elapsed-f;(p<0||p>.16)&&(p=0);for(const m of h.wrecks.values()){if(!m.rio)continue;const y=h.elapsed-m.at;if(y<0||y>7.84)continue;const x=e.ships.get(m.rio);if(!x)continue;let v=t.get(m);if(!v){const g=x.bob,w=(i-y)*1.813+g*2.456,b=.021*Vn(.718*w),k=.031*Vn(.781*w+.44),z=a*b+n*k,S=n*b-a*k,q=.018*Vn(w)+.011*Vn(w*1.788);v=Ad({...m,size:1},x.groups);for(const T of v){const C=a*(T.px-m.cx)+n*(T.pz-m.cz);T.px+=z,T.pz+=S,T.py+=q+.019*C*Vn(w*.812)}t.set(m,v)}for(let g=0;g<v.length;g++){const w=u+(x.begin+g)*24;l(d,w,v[g],y),l(d,w+12,v[g],y-p)}r.push(x)}return r}return s}function Wm(e,o,a,n){if(!e.site||!n)return;const t=new Int16Array(n.buffer,n.byteOffset,n.byteLength/2),c=new Int16Array(o.buffer,o.byteOffset,o.byteLength/2),r={"Ponte · volta":112,"Ponte · archivolts":113,"Ponte · ashlar and impost":114,"Ponte · corbels":115,"Ponte · corrimano":116};function l(s,d){return Math.hypot((c[8*s]-c[8*d])/512,(c[8*s+1]-c[8*d+1])/360,(c[8*s+2]-c[8*d+2])/512)}for(const[s,,d,u]of e.records){const h=r[s];if(h)for(let f=d;f+5<d+u;f+=3){const i=a[f],p=a[f+1],m=a[f+2],y=a[f+5];if(i!==a[f+3]||m!==a[f+4]||p!==i+1||m!==i+2||y!==i+3)continue;const x=l(i,p),v=l(i,y);if(Math.min(x,v)<.052||Math.max(x,v)>4.75||Math.abs(l(p,m)-v)>.63*v||Math.abs(l(m,y)-x)>.63*x)continue;const g=Math.imul(i,2654435769)>>>0;for(let w=i;w<=y;w++)t[w*2]=((g>>5&31)-16)*2048+(w===i||w===y?512:1536),t[w*2+1]=((g>>15&31)-16)*2048+(w<=p?512:1536),o[w*16+15]=h;f+=3}}}function $m(e,o,a,n){const t={vertex:o,index:a,metres:n,nv:o.length/16,ne:a.length};if(!e.site||!n)return t;const c=e.records.filter(([G])=>G.startsWith("Ponte · ")),r=new Int16Array(o.buffer,o.byteOffset,o.byteLength/2),l=new Int8Array(o.buffer,o.byteOffset,o.byteLength),s=new Int16Array(n.buffer,n.byteOffset,n.byteLength/2),{abs:d,min:u,max:h,hypot:f,round:i,floor:p}=Math,m=e.site.units,y=[0,1,2],x=(G,I)=>r[8*G+I]/m[I],v=G=>{const I=f(...G)||1;return G.map(U=>U/I)},g=(G,I)=>y.map(U=>x(I,U)-x(G,U)),w=[];for(const[G,,I,U]of c)for(let M=I;M+5<I+U;M+=3){const _=a[M],O=a[M+1],E=a[M+2],W=a[M+5];if(O!==_+1||E!==_+2||W!==_+3||_!==a[M+3]||E!==a[M+4])continue;const H=o[16*_+15];if(H<112||H>116)continue;const D=v(y.map($=>l[16*_+12+$]));if(H===112?D[2]>-.55||d(D[1])>.17:D[1]<.82||x(_,1)+e.site.shift[1]<7)continue;const N=g(_,O),ae=g(_,W),Q=f(...N),ie=f(...ae);u(Q,ie)<.113||h(Q,ie)>4||d(f(...g(W,E))-Q)>.32*Q||d(f(...g(O,E))-ie)>.32*ie||d(N.reduce(($,Y,K)=>$+ae[K]*Y,0))>Q*ie*.325||(w.push([_,Q,ie,v(N),v(ae),D,H]),M+=3)}if(!w.length)return t;const b=4,k=4*b,z=3,S=k*z+1,q=t.nv+w.length*S,T=t.ne+w.length*k*(2*z-1)*3,C=new Uint8Array(q*16),L=new Uint32Array(T),A=new Uint8Array(q*4);C.set(o),L.set(a),A.set(n);const j=new Int16Array(C.buffer),P=new Int16Array(A.buffer);let F=t.nv,B=t.ne;const R=(G,I,U)=>{L[B++]=G,L[B++]=I,L[B++]=U};for(const[G,I,U,M,_,O,E]of w){let ae=function(K,X,te,me,re){const ge=F++,be=[(1-K)*(1-X),K*(1-X),K*X,(1-K)*X],xe=v(O.map((ue,je)=>ue+me*M[je]+re*_[je]));for(let ue=0;ue<3;ue++){let je=0;for(let J=0;J<4;J++)je+=be[J]*r[8*(G+J)+ue];j[8*ge+ue]=i(je+m[ue]*te*O[ue]),C[16*ge+12+ue]=i(xe[ue]*127)&255}j[8*ge+3]=r[8*G+3],C[16*ge+15]=E;for(let ue=0;ue<2;ue++){let je=0,J=0;for(let _e=0;_e<4;_e++)je+=be[_e]*(r[8*(G+_e)+4+ue]&65535),J+=be[_e]*s[2*(G+_e)+ue];j[8*ge+4+ue]=i(je)&65535,P[2*ge+ue]=i(J)}return ge},W=Math.imul(G+91479,19813)>>>0;const H=()=>(W=Math.imul(1664525,W)+1013904223>>>0,W/4294967296),D=(.0063+.0093*H())*u(1,u(I,U)*4.11),N=H()-.5,Q=F,ie=Array.from({length:k},(K,X)=>{const te=X%b===0;return u(.037,(te?.0037:4e-4)+H()**6*(te?.031:.019))});for(let K=0;K<z;K++)for(let X=0;X<k;X++){const te=p(X/b),me=X%b/b,re=ie[X],ge=u(.15*u(I,U),(.0033+.0038*H()+re)*.543+(.0056+.0031*H()+.38*re)*K),be=ge/I,xe=ge/U,ue=te===0?me:te===1?1:te===2?1-me:0,je=te===0?0:te===1?me:te===2?1:1-me,J=ue+(1-2*ue)*be,_e=je+(1-2*je)*xe,Te=K===0?.0011:K===1?D*.706:D,Pe=K===0?.766:K===1?.476:.074,tt=ue===0?-1:ue===1?1:0,Xe=je===0?-1:je===1?1:0,Se=Pe*(1-7*re)*(.871+H()*.246),de=ae(J,_e,Te*(.986+.132*N*(_e-.5)),tt*Se,Xe*Se);if(K>0){const ye=Q+K*k+(X+1)%k;R(de-k,ye-k,de),R(de,ye-k,ye)}}const $=ae(.5,.5,D+.0018,0,0),Y=$-k;for(let K=0;K<k;K++)R(Y+K,Y+(K+1)%k,$)}if(F!==q||B!==T)throw Error("Incorrect area of arch stones");return e.records.push(["Ponte · profili","03",t.ne,T-t.ne,-27,-14,-1,27,14,14]),{vertex:C,index:L,metres:A,nv:q,ne:T}}function Vm(e,o,a){const n=[];if(!e.records.some(([c])=>c==="w9388 · habiti"))return null;const t=new Int16Array(o.buffer,o.byteOffset,o.byteLength/2);for(const[c,r,l,s]of e.records){if(r!=="03"||!/^w9388 · (?:[48] · opening lights|habiti)$/.test(c))continue;let d=l;for(let u=l;u<l+s;u+=3){const h=a[u],f=a[u+1],i=a[u+2],p=h*8;if((t[p+3]>>3&15)===1){const m=f*8,y=i*8,x=(t[p]+t[m]+t[y])/1536-8.94815,v=(t[p+1]+t[m+1]+t[y+1])/1536-.31536,g=(t[p+2]+t[m+2]+t[y+2])/1536;if(g>5.52&&g<9.69&&Math.abs(.994596*x+.103828*v)<2.51){n.push(h,f,i);continue}}a[d++]=h,a[d++]=f,a[d++]=i}d<l+s&&a.fill(a[l],d,l+s)}return n.length?new Uint32Array(n):null}function Nm(e){const o=new Uint32Array(e,0,8),[a,n,t,c,r,l,s]=o;if(a!==827279698||n!==1||!t||!c||c%3||r>8192||!l||l>8||32+s+t*16+c*4!==e.byteLength)throw Error("Incomplete Rio mesh");const d=JSON.parse(new TextDecoder().decode(new Uint8Array(e,32,s))),u=new Uint8Array(t*16);let h=32+s;const f=new Uint8Array(e,h,u.length);for(let y=0;y<16;y++)for(let x=0,v=y*t;x<t;x++)u[16*x+y]=f[v+x];h+=t*16;const i=new Uint8Array(e,h),p=new Uint32Array(c);let m=0;for(let y=0;y<c;y++){if(m+=i[y]|i[c+y]<<8|i[2*c+y]<<16|i[3*c+y]<<24,m<0||m>=t)throw Error("Invalid Canal mesh index");p[y]=m}return{vertex:u,index:p,nv:t,ne:c,width:r,pages:l,meta:d}}function Kc(e,o,a){if(e.byteLength!==32+a*4)throw Error("Incomplete Metres stream");if(Array.from(new Uint8Array(e,0,32),r=>r.toString(16).padStart(2,"0")).join("")!==o)throw Error("Material coordinates belong to a different Cycles scene");const t=new Uint8Array(e,32),c=new Uint8Array(a*4);for(let r=0;r<4;r++)for(let l=0,s=r*a;l<a;l++)c[l*4+r]=t[s+l];return c}async function Hm(e,o,a,n,t,c,r,l){const{expand:s}=l,{device:d}=e,u=a.grain?.length||0;let h,f=t;if(u){const y=c??Kc(await s(o+"-uv.gz"),a.mesh,n);f=e.buffer("San Pantalon · Metres UV",y,GPUBufferUsage.VERTEX)}if(r&&u&&r.names?.join()===a.grain.join())return{stream:f,sampler:r.sampler,view:r.view,names:r.names};const i=u?7:1;function p(y,x){const v=y?.height??1;if(h||(h=d.createTexture({label:"San Pantalon · scanned grain",size:[v,v,Math.max(u,1)],format:"rgba8unorm",mipLevelCount:i,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT})),!y)return;if(v!==h.height||y.width*2!==v*3)throw Error("Unexpected grain size "+x);let g=0;for(let w=0;w<i;w++){const b=v>>w;d.queue.copyExternalImageToTexture({source:y,origin:[w?v:0,g]},{texture:h,mipLevel:w,origin:[0,0,x]},[b,b,1]),w&&(g+=b)}}u?await Hc(l,u,y=>o+"-texture"+(y+1)+".webp",p):p(null,0);const m=d.createSampler({addressModeU:"repeat",addressModeV:"repeat",magFilter:"linear",minFilter:"linear",mipmapFilter:"linear",maxAnisotropy:4});return{stream:f,sampler:m,names:a.grain,view:h.createView({dimension:"2d-array"})}}const Ym=`
@group(1) @binding(0) var rioPage:texture_2d_array<f32>;
@group(1) @binding(1) var rioFilter:sampler;
struct RioPose { lean:vec4f, gaze:vec4f, facing:vec4f }
struct RioActor { feet:vec4f, neck:vec4f, poses:array<RioPose,2> }
struct RioPile { stock:vec4f, turn:vec4f, prior:vec4f }
struct RioRemnant { x:vec4f,y:vec4f,z:vec4f,px:vec4f,py:vec4f,pz:vec4f }
struct RioStage { market:array<RioActor,rioPeople>, piles:array<RioPile,rioMaxPiles>, ties:array<vec4f,rioMaxPiles>, linen:array<vec4f,8>, hull:array<RioRemnant,rioMaxPieces> }
@group(1) @binding(2) var<uniform> rioStage:RioStage;
struct RioPoint{
  @builtin(position) h:vec4f,
  @location(0) prior:vec4f,
  @location(1) p:vec3f,
  @location(2) n:vec3f,
  @location(3) uv:vec2f,
  @location(4) @interpolate(flat) bits:u32,
  @location(5) metres:vec2f,
  @location(6) @interpolate(flat) tile:u32,
}
struct RioFilm{
  @location(0) color:vec4f,
  @location(1) motion:vec4f,
  @location(2) material:vec2u,
  @location(3) interfaceBits:vec2u,
}
fn rioAxis(p:vec3f)->vec3f{
  return vec3f(dot(rioAcross,p.xy),p.z,dot(vec2f(rioAcross.y,-rioAcross.x),p.xy));
}
fn rioGesture(p:vec3f,index:u32,frameIndex:u32)->vec3f{
  let feet=rioStage.market[index].feet;
  let neck=rioStage.market[index].neck;
  let pose=rioStage.market[index].poses[frameIndex];
  let h=(p.z-feet.z)*feet.w;
  let shoulders=smoothstep(.461,1.41,h);
  let head=smoothstep(1.357,1.529,h);
  let breast=smoothstep(1.028,1.372,h)*(1.-smoothstep(1.429,1.634,h));
  let k=p-neck.xyz;
  let a=pose.gaze.xy;
  let yaw=vec2f(a.x*k.x-a.y*k.y,a.x*k.y+a.y*k.x);
  let view=pose.facing.xy;
  let along=dot(view,yaw);
  let tilted=vec3f(yaw+view*((pose.gaze.z-1.)*along-pose.gaze.w*k.z),pose.gaze.z*k.z+pose.gaze.w*along);
  let radius=p.xy-feet.xy;
  let turn=pose.lean.w*vec2f(-radius.y,radius.x);
  let shift=pose.lean.xyz*vec3f(smoothstep(.06,1.536,h),smoothstep(.06,1.536,h),shoulders);
  return (tilted-k)*head+shift+vec3f(turn*shoulders+radius*(breast*pose.facing.z),0.);
}
// Side wind gathers the sail on the struck side and flexes the loose
// pole about its foot. Both frames use their own fold phase and impulse.
fn rioCloth(p:vec3f,id:u32,frameIndex:u32,t:f32)->vec3f{
  let r=rioStage.linen[frameIndex*4u+select(0u,2u,id>=194u)+(id&1u)];
  if(id<194u){
    if(r.x==0.){return p;}
    let foot=max(0.,p.z-1.141);
    let second=id==193u;
    let base=select(vec2f(8.913,-2.036),vec2f(9.602,-1.87),second);
    let axis=select(vec2f(-.992,-.126),vec2f(.853,-.522),second);
    let k=dot(p.xy-base,axis);
    let shift=r.x*foot+(r.y-1.)*k+r.z;
    let height=max(.12*foot,r.y*foot-r.x*k);
    return vec3f(p.xy+shift*axis,1.141+height);
  }
  let campo=(id&1u)!=0;
  let root=select(vec2f(8.906,.274),vec2f(-6.47,34.827),campo);
  let across=select(vec2f(.99811561,.06136143),vec2f(.991819,-.127651),campo);
  let span=select(2.773,2.0685,campo);
  let u=dot(p.xy-root,across)/span;
  let d=dot(p.xy-root,vec2f(across.y,-across.x))/select(3.081,2.33,campo);
  let left=smoothstep(-.22,1.,-u)*r.x;
  let right=smoothstep(-.22,1.,u)*r.y;
  let weight=left+right;
  let shaft=saturate((p.z-1.141)/select(2.43,2.126,campo));
  let wind=(left-right)*shaft*span*(.247+.325*saturate(d*1.47));
  var tip=vec3f(across*wind,-.23*weight*saturate(d)*shaft);
  if(id<196u){
    let w=sin(p.z*3.337+t*2.12+p.y*1.681)*sin(1.819*p.x+t*.677);
    let fold=weight*sin(33.*u+6.*d+17.*r.z)*sin(3.141593*saturate(d));
    tip.y+=.012*w;
    tip.z+=.014*w+.156*fold;
  }
  return p+tip;
}
fn rioMove(p:vec3f,id:u32,t:f32,frameIndex:u32)->vec3f{
  if(!rioGrand&&id>=192u&&id<198u){return rioAnchor+rioAxis(rioCloth(p,id,frameIndex,t));}
  var delta=vec3f(0.);
  var boat=id;
  if(id>=rioFirstActor&&id<rioFirstActor+rioPeople){
    let index=id-rioFirstActor;
    delta=rioGesture(p,index,frameIndex);
    boat=u32(rioStage.market[index].poses[frameIndex].facing.w);
  }
  if(boat>0u&&boat<=rioBoatCount){
    let phase=t*1.813+f32(boat)*2.456;
    let hub=rioHubs[boat-1u];
    delta+=vec3f(.021*sin(.718*phase),.031*sin(.781*phase+.44),
      .018*sin(phase)+.011*sin(phase*1.788)+.019*(p.x-hub)*sin(phase*.812));
  }
  if((!rioGrand&&id==14u)||id==15u){
    let w=sin(p.z*3.337+t*2.12+p.y*1.681)*sin(1.819*p.x+t*.677);
    delta.y=.012*w;
    delta.z=.014*w;
  }
  return rioAnchor+rioAxis(p+delta);
}
// Rotate around the footing in the direction of the transmitted
// impulse. The same point and normal go to eye, mirror and velocity.
fn rioLean(v:vec3f,dir:vec2f,turn:vec4f)->vec3f{
  let along=dot(v.xz,dir);
  let drift=dir*((turn.x-1.)*along+turn.y*v.y);
  return vec3f(v.x+drift.x,turn.x*v.y-turn.y*along,v.z+drift.y);
}
fn rioFall(v:vec3f,stock:vec4f,turn:vec4f)->vec3f{
  let base=vec3f(stock.x,.031,stock.y);
  let shift=vec3f(stock.z*turn.z,turn.w,stock.w*turn.z);
  return base+rioLean(v-base,stock.zw,turn)+shift;
}
// Keep one end at the stem moving with the hull. Under load the
// knot travels with the post, slips off the deeply leaning wood
// and pulls the loose end down to the surface on the same tide.
fn castOff(q:vec3f,at:vec4f,turn:vec4f,knot:vec4f,t:f32)->vec3f{
  let p=rioMove(q,u32(knot.w),t,0u);
  let v=rioMove(q,0u,t,0u);
  let u=saturate(length(v.xz-knot.xy)/max(.061,knot.z));
  let start=mix(p,v,u);
  if(dot(at.zw,at.zw)<.5){return start;}
  let along=at.xy-knot.xy;
  let loose=1.-smoothstep(.327,.824,turn.x);
  let lift=loose*(1.-loose);
  let tug=turn.y*(1.-loose);
  let slack=vec2f(-at.w,at.z)*.309*lift;
  let drift=at.zw*(.368*tug+turn.z*.185)+slack-.471*loose*along;
  let drop=(.981-.045*turn.y)*(1.-.814*lift);
  let dip=.062*(1.-u)*turn.y+.22*turn.y*(1.-loose)+drop*loose+turn.w*.298;
  return start+vec3f(drift.x,-dip,drift.y)*u;
}
fn panelPoint(q:vec4f,x:vec4f,y:vec4f,z:vec4f)->vec3f{
  return vec3f(dot(x,q),dot(y,q),dot(z,q));
}
@vertex fn rioVertex(@location(0) v:vec4i,@location(1) uv:vec2f,@location(2) n:vec4f,@location(3) m:vec2i)->RioPoint{
  let q=vec3f(v.xyz)/vec3f(512.,rioUpriver.x,512.)+vec3f(rioLateral,rioUpriver.y,0.);
  let bits=u32(v.w)&65535u;let id=bits>>7u;
  if(id>=rioFirstPiece&&id<rioFirstPiece+rioMaxPieces){
    let b=rioStage.hull[id-rioFirstPiece];
    let pos=vec4f(vec3f(v.xyz)/4096.,1.);
    let now=panelPoint(pos,b.x,b.y,b.z);
    let past=panelPoint(pos,b.px,b.py,b.pz);
    let normal=panelPoint(vec4f(n.xyz,0.),b.x,b.y,b.z);
    return RioPoint(f.clip*vec4f(now,1.),f.previous*vec4f(past,1.),now,normal,uv,bits,vec2f(m)/2048.,u32(round(n.w*127.)));
  }
  var p=rioMove(q,id,f.eye.w,0u);
  var prior=rioMove(q,id,f.eye.w-f.screen.w,1u);
  var norm=rioAxis(n.xyz);
  if(!rioGrand&&(id==192u||id==193u)){
    let r=rioStage.linen[id-192u];
    let axis=select(vec2f(-.992,-.126),vec2f(.853,-.522),id==193u);
    let k=dot(n.xy,axis);
    norm=rioAxis(vec3f(n.xy+axis*(r.x*n.z+(r.y-1.)*k),r.y*n.z-r.x*k));
  }
  if(id>=rioFirstTie&&id<rioFirstTie+rioMaxPiles){
    let pile=rioStage.piles[id-rioFirstTie];
    let knot=rioStage.ties[id-rioFirstTie];
    p=castOff(q,pile.stock,pile.turn,knot,f.eye.w);
    prior=castOff(q,pile.stock,pile.prior,knot,f.eye.w-f.screen.w);
  }
  if(id>=rioFirstPile&&id<rioFirstPile+rioMaxPiles){
    let pile=rioStage.piles[id-rioFirstPile];
    if(dot(pile.stock.zw,pile.stock.zw)>.5){
      prior=rioFall(prior,pile.stock,pile.prior);
      p=rioFall(p,pile.stock,pile.turn);
      norm=rioLean(norm,pile.stock.zw,pile.turn);
    }
  }
  return RioPoint(f.clip*vec4f(p,1.),f.previous*vec4f(prior,1.),p,norm,uv,bits,vec2f(m)/2048.,u32(round(n.w*127.)));
}
// Only the changing cast enters this map. A baked shadowed surface
// already contains diffuse energy from the whole hemisphere.
@group(1) @binding(5) var rioMoving:texture_depth_2d;
@group(1) @binding(6) var rioShadow:sampler_comparison;
@group(1) @binding(7) var<uniform> rioProjection:mat4x4f;
fn rioPaintShadow(p:vec3f,n:vec3f,light:f32)->f32{
  if(light<.006||distance(f.focus.xz,rioAnchor.xz)>220.){return 0.;}
  let incidence=saturate(dot(n,rioKey));
  if(incidence<.014){return 0.;}
  let k=(rioProjection*vec4f(p+n*.004,1.)).xyz;
  let fringe=max(abs(k.x),abs(k.y));
  if(fringe>=1.||k.z>=1.||k.z<=0.){return 0.;}
  let uv=ndcToUv(k.xy);
  let d=k.z-.00002;
  let px=vec2f(.357,.843)/1536.;
  let q=vec2f(px.y,-px.x);
  let core=textureSampleCompareLevel(rioMoving,rioShadow,uv,d);
  let around=textureSampleCompareLevel(rioMoving,rioShadow,uv+px,d)+textureSampleCompareLevel(rioMoving,rioShadow,uv-px,d)
      +textureSampleCompareLevel(rioMoving,rioShadow,uv+q,d)+textureSampleCompareLevel(rioMoving,rioShadow,uv-q,d);
  let coverage=1.-(.277*core+.18075*around);
  return coverage*(1.-smoothstep(.77,.999,fringe))*smoothstep(.014,.25,incidence)*(.17+.587*sqrt(light));
}
fn rioRadiance(v:RioPoint)->vec3f{
  let paper=textureSampleLevel(rioPage,rioFilter,v.uv,i32(v.bits&7u),0.).rgb;
  let energy=(exp2(paper*rioCurve.x)-1.)*rioCurve.y;
  let style=(v.bits>>3u)&15u;
  let toward=f.eye.xyz-v.p;
  let d=max(.0001,length(toward));
  let eye=toward/d;
  var n=normalize(v.n+vec3f(0.,.00001,0.));
  n=select(n,-n,dot(n,eye)<0.);
  // Match open shade and the near-neutral mineral whites of the
  // packed Cycles study before the global print curve.
  let bounced=dot(energy,vec3f(.23,.69,.08));
  let shade=1.-smoothstep(.06,.55,bounced);
  let darkness=1.-smoothstep(.002,.052,bounced);
  var c=mix(energy,vec3f(bounced)*vec3f(1.118,.973,.876),.087*shade+.198*darkness)*(.908+.193*shade);
  if(rioLow){
    // The shaded Istrian limestone catches blue skylight. Preserve
    // the directional warmth already present in the radiance pages.
    let mid=1.-smoothstep(.023,.252,bounced);
    let fill=vec3f(.0038,.0089,.0146)*shade*(1.-.78*darkness);
    c=mix(energy,vec3f(bounced)*vec3f(.936,.992,1.072),.039+.117*mid);
    c=c*vec3f(1.152,1.127,1.101)*(1.+.14*mid)+fill;
  }else if(rioCourt){
    // Sunlit lime in the open court is cooler than the warm indirect
    // light of the Ramo. Keep the measured red bounce under the arcade.
    let mid=1.-smoothstep(.029,.399,bounced);
    let blue=vec3f(.0042,.008,.012)*shade*(1.-.86*darkness);
    c=mix(energy,vec3f(bounced)*vec3f(1.048,.996,.962),.119+.113*mid);
    c=c*vec3f(1.266,1.216,1.197)*(1.+mid*.184)+blue;
  }else if(rioGrand){
    let open=smoothstep(.023,.224,bounced);
    let sheltered=1.-smoothstep(.017,.094,bounced);
    c*=mix(vec3f(.97,.858,.779),vec3f(.941,.897,.848),open);
    c+=vec3f(.015,.0093,.0054)*shade*(1.-.94*darkness);
    c*=1.-.159*sheltered;
  }
  let light=smoothstep(.044,.489,dot(c,vec3f(.23,.69,.08)));
  let layer=rioFinish(v,n,c,light,d);
  n=layer.normal;
  let cover=rioPaintShadow(v.p,n,light);
  c=layer.color*(1.-cover*vec3f(1.,.952,.861));
  c+=vec3f(.0051,.0046,.0051)*shade;
  let facing=clamp(dot(n,eye),0.,1.);
  let edge=pow(1.-facing,5.);
  let refl=reflect(-eye,n);
  let hemi=smoothstep(-.041,.834,refl.y);
  let sunGlass=pow(max(.0,dot(refl,rioKey)),168.);
  if(style==1u){
    c+=mix(vec3f(.017,.022,.02),vec3f(.137,.172,.207),hemi)*(.539+edge*2.64)+vec3f(1.,.861,.714)*sunGlass*2.18;
  }else if(style==2u){
    // The transport charts contain incident diffuse light. A burnished
    // handle reflects its surroundings, it is not a matte white patch.
    let span=v.p.xz-rioAnchor.xz;
    let sheet=rioGrand&&v.p.y>8.23&&abs(dot(rioAcross,span))<24.2&&abs(dot(vec2f(rioAcross.y,-rioAcross.x),span))<8.94;
    if(sheet){
      // The barrel is rolled lead, grey in the round, with a broad
      // lobe from the sky. Preserve unevenness along the sheet.
      let sky=skyColor(refl);
      let alloy=mix(vec3f(.39,.418,.47),clamp(sky,vec3f(.06),vec3f(1.09)),.33);
      let salt=.902+.146*noise(v.metres*3.67);
      c=c*vec3f(.536,.563,.626)+alloy*(.087+.393*hemi)*(.441+.559*light)*salt;
      c+=vec3f(.849,.769,.638)*sunGlass*.38;
    }else{
      c*=vec3f(.346,.256,.188);
      c+=vec3f(.162,.103,.054)*(.026+hemi*.27+sunGlass*5.11)*(.13+.87*light);
    }
  }else if(style==3u){
    c+=vec3f(3.91,1.057,.145);
  }else if(style==4u||style==8u){
    c*=1.148;
    c+=vec3f(.018,.016,.011)*max(0.,dot(eye,-rioKey));
  }else if(style==5u||style==6u||style==9u){
    c+=vec3f(.145,.193,.242)*(hemi*.24+.021)*edge;
    c+=vec3f(.235,.19,.138)*sunGlass*light;
  }
  // The indoor lens opens by about one stop in MapRoom. Adapt to
  // the actual eye and section of the two upper chambers, preserving
  // the exterior glare on the far side of the sill.
  if(!rioGrand&&v.p.y>5.12&&v.p.y<10.16&&v.p.x< -914.1){
    let delta=v.p.xz-vec2f(-914.927,254.785);
    let xy=vec2f(-.93041757*delta.x-.36650123*delta.y,-.36650123*delta.x+.93041757*delta.y);
    let port=xy-vec2f(8.94815,.31536);
    let m=vec2f(.994596*port.x+.103828*port.y,-.103828*port.x+.994596*port.y);
    let loft=xy-vec2f(.2116,26.8434);
    let l=vec2f(.990468*loft.x+.137742*loft.y,-.137742*loft.x+.990468*loft.y);
    let hall=1.-smoothstep(0.,.48,max(abs(m.x)-2.421,abs(m.y-5.782)-5.399));
    let workshop=1.-smoothstep(0.,.41,max(abs(l.x-4.228)-3.897,abs(l.y-5.216)-4.883));
    let indoors=max(hall,workshop)*smoothstep(5.12,5.481,v.p.y)*(1.-smoothstep(9.461,9.875,v.p.y));
    let adaptation=1.-smoothstep(3.81,17.26,d);
    let shadow=1.-smoothstep(.0,.094,bounced);
    // Occlude the blue outdoor fill at the reveals. Preserve the warm
    // bounced light that the lamp and walnut throw back onto the lime.
    let occluded=indoors*shadow;
    let interior=max(vec3f(.00059),c-vec3f(.00411,.00383,.00439)*occluded);
    c=interior*mix(vec3f(1.),vec3f(1.143,.941,.753),occluded);
    c*=1.+indoors*(.217+adaptation*.486+workshop*.227-.298*shadow);
    let r=vec2f(-.93041757*refl.x-.36650123*refl.z,-.36650123*refl.x+.93041757*refl.z);
    let fwd=vec2f(.994596*r.x+.103828*r.y,-.103828*r.x+.994596*r.y);
    let t=select(m.y,11.56-m.y,fwd.y>0.)/max(.001,abs(fwd.y));
    let spot=vec2f(m.x+t*fwd.x,v.p.y+t*refl.y-7.44);
    if(style==2u){
      let source=exp(-dot(spot*vec2f(.653,.514),spot*vec2f(.653,.514)));
      let glitter=source*(.249+.274*edge)*hall;
      c=mix(c,c*.37+vec3f(1.,.708,.319)*glitter,indoors);
    }
    if(style==12u || style==14u){
      // Broad highlights in the hand-burnished pastellone. Break up
      // the reflected openings with patches of worn lime and wax.
      let wax=noise(m*4.787)*.66+noise(m*19.43)*.34;
      let image=spot+(wax-.5)*vec2f(1.83,.986);
      let sky=exp(-dot(image*vec2f(.511,.532),image*vec2f(.511,.532)));
      let spec=sky*hall*smoothstep(.432,.938,n.y)*(.087+.417*edge)*(.186+1.38*wax);
      c+=vec3f(.852,.914,1.)*spec*(.177+.823*smoothstep(.002,.049,bounced));
    }else if(style==13u){c+=vec3f(.061,.041,.022)*edge;}
  }
  if(rioGrand&&v.p.y<7.41&&style==6u){
    // Light reflected off the canal travels up to the suspended
    // vault in broken bands. Limit it to the submerged piers and
    // curved underside. The upward-facing quay receives no wash.
    let d0=v.p.xz-rioAnchor.xz;
    let arc=vec2f(dot(rioAcross,d0),dot(vec2f(rioAcross.y,-rioAcross.x),d0));
    let vault=(1.-smoothstep(13.89,15.24,abs(arc.x)))*(1.-smoothstep(10.3,12.04,abs(arc.y)));
    let flex=arc*vec2f(.846,1.31)+v.p.y*vec2f(.321,-.266);
    let drift=f.eye.w*vec2f(.431,-.263);
    let edgelet=noise(flex*.91+drift)+noise(flex*1.14-drift*.91)-.991;
    let caustic=exp(-edgelet*edgelet*91.);
    let wrap=vault*smoothstep(-.267,.735,-n.y)*(.63+.37*smoothstep(3.,11.,abs(arc.y)));
    c+=vec3f(.0014,.0062,.0049)*wrap*caustic;
  }
  if(rioCourt&&v.p.y<8.96){
    // Get the viewer's distance to a shaded volume, separately from
    // the part of the architecture being lit. Keep the view out bright.
    let a=vec2f(-.22368036,.97466257);
    let relative=f.eye.xz-vec2f(41.72930,-41.20448);
    let point=vec2f(dot(relative,a),dot(relative,vec2f(a.y,-a.x)));
    let lane=1.-smoothstep(.66,3.51,abs(point.y-25.41));
    let passage=lane*smoothstep(4.2,11.76,point.x)*(1.-smoothstep(50.,62.,point.x));
    let shop=lane*smoothstep(6.6,14.,-point.x)*(1.-smoothstep(22.7,28.7,-point.x));
    let lowEye=1.-smoothstep(4.13,8.11,abs(f.eye.y-2.71));
    let adjust=lowEye*(passage*.667+shop*1.69)*(1.-smoothstep(9.,28.,d));
    c*=1.+adjust*(1.-smoothstep(.039,.281,bounced));
    // Moving bands of light reflected on the stone, strongest at
    // the datum and fading under the first storey.
    let rel=v.p.xz-vec2f(41.72930,-41.20448);
    let xy=vec2f(dot(rel,a),dot(rel,vec2f(a.y,-a.x)));
    let bank=(1.-smoothstep(1.72,4.51,xy.y))*(1.-smoothstep(19.66,24.,abs(xy.x)));
    let wetEdge=bank*(1.-smoothstep(.78,3.91,v.p.y))*(1.-abs(n.y));
    let knots=vec2f(xy.x*.747,v.p.y*1.54)+vec2f(xy.y*.211,-xy.x*.263);
    let phase=f.eye.w*vec2f(.432,.179);
    let filament=noise(knots+phase)+noise(knots.yx*1.329-phase)-1.;
    c+=vec3f(.017,.052,.042)*wetEdge*exp(-88.*filament*filament);
  }else if(!rioCourt&&f.sun.y>.6){
    c*=1.352;
  }
  let wet=1.-smoothstep(.03,.37,v.p.y);
  c+=vec3f(.067,.109,.138)*wet*(hemi*edge+.035);
  return aerial(c,-eye,d,.5*(v.p.y+f.eye.y));
}
// A light chart is already shaded. Keep the coating identifier
// clear, but pass the material family and octahedral face normal
// through the unused word for physical contact. No actor, leaf,
// glass pane or detached plank can inherit a scrape on the bank.
fn rioFace(v:RioPoint)->u32{
  if((v.bits>>7u)!=0u){return 0u;}
  let typeCode=(v.bits>>3u)&15u;
  let wood=typeCode==5u||typeCode==9u||typeCode==14u;
  let hard=typeCode==6u||typeCode==7u||typeCode==10u||typeCode==12u;
  if(!wood&&!hard){return 0u;}
  let eye=f.eye.xyz-v.p;
  let n=select(v.n,-v.n,dot(eye,v.n)<0.);
  let p=n.xy/max(.001,dot(abs(n),vec3f(1.)));
  let t=(1.-abs(p.yx))*select(vec2f(-1.),vec2f(1.),p>=vec2f(0.));
  let oct=vec2u(round(saturate(.5*select(t,p,n.z>=0.)+.5)*255.));
  return 0xa7500000u|(select(0u,1u,wood)<<16u)|oct.x|(oct.y<<8u);
}
@fragment fn rioEye(v:RioPoint)->RioFilm{
  let c=rioRadiance(v);
  let velocity=ndcToUv(v.prior.xy/max(.0001,v.prior.w))-v.h.xy/f.screen.xy;
  let person=(v.bits>>7u)>=rioFirstActor&&(v.bits>>7u)<rioFirstActor+rioPeople;
  let surfaceRecord=vec2u(pack4x8unorm(vec4f(sqrt(max(vec3f(0.),c*.743)),.784)),pack4x8snorm(vec4f(v.n,select(.416,.185,person))));
  return RioFilm(vec4f(c,.671),vec4f(velocity,v.prior.w,select(.0,.125,person)),surfaceRecord,vec2u(0u,rioFace(v)));
}
@fragment fn rioMirror(v:RioPoint)->@location(0) vec4f{
  let lit=rioRadiance(v);
  if((v.p.y+.022)*select(1.,-1.,f.focus.y<-.014)<0.){discard;}
  return vec4f(lit,1.);
}
`,Xm=`// The lead and timber are in the opaque pass. The very slight ripples
// belong to the glass, so they travel with the building during a bank.
fn rioTransmission(v:RioPoint)->vec4f{
  let q=v.p-vec3f(-914.927,0.,254.785);
  let toEye=f.eye.xyz-v.p;
  let view=normalize(toEye);
  let r=q.xz+q.y*vec2f(.341,.927);
  let g=vec2f(noise(r*21.53),noise(r.yx*17.73))-.5;
  let norm=normalize(v.n+vec3f(g.x,g.y,-g.x)*.069);
  let ray=reflect(-view,norm);
  let edge=pow(1.-saturate(abs(dot(view,norm))),5.);
  let sky=smoothstep(-.164,.688,ray.y);
  let sun=pow(saturate(dot(ray,rioKey)),201.);
  let salt=noise(r*8.917);
  let reflection=mix(vec3f(.018,.022,.02),vec3f(.237,.286,.304),sky);
  let tint=vec3f(.033,.061,.039)*(.44+.79*salt);
  let sheen=mix(tint,reflection,.319+.66*edge)+vec3f(1.,.838,.57)*2.17*sun;
  let body=.129+salt*.058+edge*.523+.163*sun;
  return vec4f(aerial(sheen,-view,length(toEye),.5*(v.p.y+f.eye.y)),body);
}
@fragment fn rioCrystal(v:RioPoint)->@location(0) vec4f{
  return rioTransmission(v);
}
@fragment fn rioCrystalMirror(v:RioPoint)->@location(0) vec4f{
  if((v.p.y+.022)*select(1.,-1.,f.focus.y<-.014)<0.){discard;}
  return rioTransmission(v);
}
`,Km=`// A second angular band receives the light that has first struck
// the rippled water. Follow the reflected sun to its footprint on the
// canal, softer and less focused the further it travels from the tide.
fn canalLight(arc:vec2f,h:f32,foot:f32,t:f32)->vec3f{
  let hit=arc-vec2f(.6664,4.069)*max(0.,h);
  let q=vec2f(.931*hit.x-.166*hit.y,.182*hit.x+.521*hit.y);
  let pulse=noise(.297*q+vec2f(.152,-.037)*t);
  let first=noise(.623*q+vec2f(.097,-.268)*t);
  let bend=noise(q*.914+vec2f(.531,.162)*t+vec2f(.879*first,.664*pulse));
  let xy=q+vec2f(.674*first+.197*bend,.71*pulse-.637*first);
  let a=dot(xy,vec2f(4.226,1.846))+t*2.041+1.74*bend;
  let b=dot(xy,vec2f(-1.811,4.883))-t*2.419+.668*cos(a*.723)+1.491*first;
  let c=dot(xy,vec2f(2.69,-2.639))+t*1.47+.639*sin(b*.622);
  // Where the paths of nearby rays converge a thin, scalloped crescent
  // collects light. The complementary gaps throw less onto the vault.
  let u=.581*sin(a)+.367*cos(b)+.334*cos(c)+.181*cos(a*2.11-.72*t);
  let v=.347*cos(a)+.481*sin(b)-.57*sin(c)+.26*sin(b*1.27+1.124*t);
  let rays=abs(u*v+.083*sin(c+a));
  let focus=1./(1.+foot*6.6+max(h-2.,0.)*.063);
  let pools=exp(-6.33*rays);
  let fine=exp(-41.4*rays*focus);
  let green=smoothstep(.179,.887,.69*first+.31*pulse);
  let open=(1.-smoothstep(10.24,20.29,abs(hit.x+.341)))*(1.-smoothstep(-13.,-4.,hit.y));
  // Cycles (Luce v1): bounce under the arch is warm-neutral, soft pools rather than a fine net,
  // strongest low on the springing and toward the sunlit portal.
  let low=1.-smoothstep(1.2,6.5,h);
  let beam=open*(.74+.45*green)*(.30+.36*pools+.48*fine*focus)*(.55+.75*low);
  let sun=vec3f(.104,.070,.032)*beam;
  let sky=vec3f(.0092,.0112,.0108)*(.526+pulse*.5+.2*first);
  return sky+sun;
}
// At a grazing angle a seam may be only a fraction of a pixel wide.
// Track its footprint independently along both stone edges. The broad
// stain and edge wear live outside the smaller, recessed lime joint.
fn volta(v:RioPoint,n:vec3f,c:vec3f,du:vec2f,dv:vec2f,a:vec3f,b:vec3f)->RioLayer{
  let seed=floor(v.metres);
  let uv=(fract(v.metres)-vec2f(.25))*2.;
  let joint=min(uv,1.-uv);
  let det=du.x*dv.y-du.y*dv.x;
  let inv=.5*sign(det)/max(1.e-13,abs(det));
  let dx=(a*dv.y-b*du.y)*inv;
  let dy=(b*du.x-a*dv.x)*inv;
  let size=clamp(vec2f(length(dx),length(dy)),vec2f(.011),vec2f(8.));
  let resolution=max(vec2f(.0025),size*(abs(du)+abs(dv))*1.277);
  let p=uv*size+seed*1.737;
  let grain=textureSampleGrad(rioScan,rioMips,p*1.249,2,du*size*2.498,dv*size*2.498).rgb;
  let flake=clamp((grain.g-.50196)*3.,-.573,.497);
  let spot=noise(p*5.682);
  let cloud=noise(p*1.91);
  let damp=noise(p*15.41);
  let s=hash(seed+33.);
  let hue=hash(seed+6.73);
  let vault=v.tile==112u;
  let deposit=select(.0071,.0091,vault)*(.591+.627*spot+.461*damp);
  let m=joint*size;
  let irregular=vec2f(deposit)+.0031*flake;
  let cracks=(1.-smoothstep(irregular-resolution,irregular+resolution,m))*min(vec2f(1.),irregular*1.49/resolution);
  let seam=max(cracks.x,cracks.y);
  let lip=exp(-abs(m-irregular-.004)*85.)*min(vec2f(1.),.015/resolution);
  let catchlight=max(lip.x*select(.55,1.,uv.x<.5),lip.y*select(.8,.44,uv.y<.5));
  let occlusion=1.-smoothstep(.003,.074,min(m.x,m.y)+.013*flake);
  let rel=v.p.xz-rioAnchor.xz;
  let arc=vec2f(dot(rioAcross,rel),dot(vec2f(rioAcross.y,-rioAcross.x),rel));
  let speckle=clamp(1.+.664*flake-.116*(.5-spot)-.127*(.5-cloud),.64,1.488);
  let seamDirt=(1.-(.431+.193*damp)*seam*select(1.,.46,v.tile==112u))*(1.-.19*select(1.,.5,v.tile==112u)*occlusion*(1.49-cloud));
  let ivory=mix(vec3f(1.02,1.01,.983),vec3f(.947,.957,.946),s)*mix(vec3f(1.,.95,.888),vec3f(.948,.985,1.02),hue);
  var stone=c;
  if(vault||v.tile==113u){
    let arch=smoothstep(.28,.8,-n.y);
    let pos=arc+v.p.y*vec2f(.17,.47);
    let run=noise(pos*vec2f(.62,.351))+.516*noise(pos*vec2f(1.13,2.1));
    let seep=noise(pos*vec2f(2.639,.557)+vec2f(.131*spot,.52*run));
    let scale=noise(pos*vec2f(17.1,11.)+3.98*seep);
    let vein=noise(pos*vec2f(.481,3.326)+vec2f(.19*scale,1.336*seep));
    let residue=smoothstep(.589,.972,.52*seep+.21*scale+.394*vein);
    let salt=.847+.178*smoothstep(.427,1.06,run)+.117*residue;
    let streak=smoothstep(.69,.79,.849*seep+.198*scale);
    let clay=smoothstep(.334,.821,.631*cloud+.409*scale);
    stone=mix(stone,stone*vec3f(1.196,1.076,.992),.59+clay*.29);
    stone*=1.-.137*streak;
    let portal=smoothstep(4.,11.65,abs(arc.y));
    let bounced=canalLight(arc,v.p.y,max(length(a),length(b)),f.eye.w);
    let spring=1.-smoothstep(.8,4.7,v.p.y);
    let falloff=saturate(.291+portal*.37+.496*spring+arch*.357);
    // Reduce clipped, baked caustic contrast under the arch itself.
    // Retain the stronger indirect colour from the two quay walls.
    let neutral=dot(stone,vec3f(.224,.681,.095));
    stone=mix(stone,neutral*vec3f(1.073,.989,.897),.427*arch);
    stone=stone*mix(vec3f(1.008),vec3f(1.62,1.0,.48),arch);
    // Crown stays dark; the springing carries the warm water bounce (Cycles Luce v1).
    stone+=bounced*falloff*mix(.139,.978,arch)*mix(.62,1.25,spring);
    stone+=vec3f(.016,.012,.012)*arch*(.229+.83*portal);
    stone*=mix(1.,salt*(1.+.223*(clay-.54)-.083*streak),arch);
    stone+=vec3f(.007,.005,.003)*residue*arch;
    // The exposed arrises face either the water or the open air at
    // the near and far ends. Keep the glancing bands directional.
    let course=vec3f(arc.x,0.,v.p.y+9.72);
    let normalDown=dot(n,rioAxis(-normalize(course.xzy)));
    let lean=dot(vec3f(rioAcross.y,0.,-rioAcross.x),n);
    let facet=1.-smoothstep(.73,.991,normalDown);
    let softness=1.-smoothstep(.016,.092,max(length(a),length(b)));
    stone*=1.+select(.0,softness*(.217*facet*lean-.109*facet+.011*spot),vault);
    let springLine=1.-smoothstep(1.08,5.94,v.p.y);
    let deposit=sin(dot(pos,vec2f(.27,1.131))+2.143*seep);
    let mark=smoothstep(.66,.866,.44*scale+.343*vein+.273*run);
    stone=mix(stone,stone*vec3f(.786,.854,.833),mark*springLine*(.782+.214*deposit));
  }
  // Broad weathering across many stones: seepage bands and soot, so the
  // individual blocks do not read as a uniform lattice.
  let broad=select(1.,.8+.32*noise(v.p.xz*.21+v.p.y*.13)+.12*(noise(v.p.xz*.047)-.5),vault);
  stone*=ivory*speckle*seamDirt*(.881+s*select(.238,.12,vault))*broad;
  stone+=catchlight*vec3f(.026,.025,.02)*(.71+.537*spot);
  let slope=dx*((grain.r-grain.g)/size.x)-dy*((grain.b-grain.g)/size.y);
  return RioLayer(stone,normalize(n+1.73*slope));
}
`,Zm=`@group(1) @binding(3) var rioScan:texture_2d_array<f32>;
@group(1) @binding(4) var rioMips:sampler;
struct RioLayer{color:vec3f,normal:vec3f}
fn rioFinish(v:RioPoint,n:vec3f,c:vec3f,light:f32,d:f32)->RioLayer{
  let du=dpdx(v.metres);
  let dv=dpdy(v.metres);
  let a=dpdx(v.p);
  let b=dpdy(v.p);
  if(v.tile>=112u){return volta(v,n,c,du,dv,a,b);}
  if(v.tile==0u||d>92.){return RioLayer(c,n);}
  let detail=textureSampleGrad(rioScan,rioMips,v.metres,i32(v.tile-1u),du,dv).rgb;
  let near=1.-smoothstep(38.,92.,d);
  let shade=clamp((detail.g-.501961)*2.32,-.81,.714);
  let slopes=(detail.rb-detail.gg)*2.33;
  // Tangents follow the actual polygon UVs. This keeps planks at right
  // angles to their rails, even as a broken post topples into the water.
  let handed=sign(du.x*dv.y-du.y*dv.x);
  let e=(a*dv.y-b*du.y)*handed;
  let t=(b*du.x-a*dv.x)*handed;
  let tangent=e*inverseSqrt(max(1.e-17,dot(e,e)));
  let bitangent=t*inverseSqrt(max(1.e-17,dot(t,t)));
  let relief=(tangent*slopes.x+bitangent*slopes.y)*near;
  let strength=select(.788,.522,v.tile==3u);
  let normal=normalize(n+relief*strength);
  let incident=normalize(mix(vec3f(-.19,.915,.216),rioKey,light*.73));
  let diffuse=clamp(dot(normal-n,incident),-.58,.51);
  let scale=select(1.068,.664,v.tile==3u||v.tile==11u);
  let gain=exp2(near*shade*scale)*(1.+diffuse*(.617+.577*light));
  return RioLayer(c*gain,normal);
}
`,Ro=[{format:"rgba16float"},{format:"rgba16float"},{format:"rg32uint"},{format:"rg32uint"}],Jm=[{arrayStride:16,attributes:[{shaderLocation:0,offset:0,format:"sint16x4"},{shaderLocation:1,offset:8,format:"unorm16x2"},{shaderLocation:2,offset:12,format:"snorm8x4"}]},{arrayStride:4,attributes:[{shaderLocation:3,offset:0,format:"sint16x2"}]}],Qm=e=>({view:e.createView({mipLevelCount:1}),loadOp:"load",storeOp:"store"});async function e2(e,o,a,n,t){let{vertex:c,index:r,nv:l,ne:s,width:d,pages:u,meta:h}=Nm(o);if(!h.grain?.length)for(let S=15;S<c.length;S+=16)c[S]=0;const f=Qu(h),{slots:i,posts:p}=eh(f,a.timber?.piles);cm(p,h,c,r,f),Mm(h,c,r);const m=Vm(h,c,r),y=m&&e.buffer("Mappa · crown glass",m,GPUBufferUsage.INDEX);let x=h.grain?.length?Kc(await a.level.expand(n+"-uv.gz"),h.mesh,l):null;Wm(h,c,r,x);const v=Om(t,h,c,r,x,f),g=dm(p,h,c,r,v?.ships,f);({vertex:c,index:r,metres:x,nv:l,ne:s}=$m(h,c,r,x));const w=e.buffer("Bora · metres and charts",c,GPUBufferUsage.VERTEX),b=e.buffer("Bora · triangles",r,GPUBufferUsage.INDEX);let k=null,z=null;return v&&(k=e.buffer("Rio · broken ribs and load",v.vertices,GPUBufferUsage.VERTEX),z=e.buffer("Rio · metres on the cut faces",v.grain,GPUBufferUsage.VERTEX),v.bytes=v.vertices.byteLength+v.grain.byteLength,v.vertices=v.grain=null),{vb:w,ib:b,nv:l,ne:s,width:d,pages:u,meta:h,pieces:v,timber:k,fibre:z,metres:x,ties:g,panes:y,ng:m?.length||0,chart:f,slots:i}}async function t2(e,o,a,n){const c={size:1536,depth:e.tex("Sun across the shops",1536,1536,"depth32float"),sampler:e.device.createSampler({compare:"less-equal",minFilter:"linear",magFilter:"linear"}),frame:e.buffer("Living cast · projection",1248,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST)},r=[];for(const s of n.level.baked.canals){const d=s.split(".").at(-1);r.push(await n2(e,o,a,n,s,d,c,r[0]?.detail))}if(!r.length)return null;function l(...s){for(const d of r)d(...s)}return l.travel=c,l.lights=(...s)=>{for(const d of r)d.lights?.(...s)},l}async function n2(e,o,a,n,t,c,r,l){const{expand:s}=n.level,{device:d,shader:u,layout:h,pipelineLayout:f,group:i,info:p}=e,m=GPUShaderStage.FRAGMENT,y=h("Bora · path pages",[[m,"float",{viewDimension:"2d-array"}],[m,"filtering"],[GPUShaderStage.VERTEX,"uniform"],[m,"float",{viewDimension:"2d-array"}],[m,"filtering"],[m,"depth"],[m,"comparison"],[m,"uniform"]]),x=f(o,y),v=n.plan[c+"Boats"],{vb:g,ib:w,nv:b,ne:k,width:z,pages:S,meta:q,pieces:T,timber:C,fibre:L,metres:A,ties:j,panes:P,ng:F,chart:B,slots:R}=await e2(e,await s(t+".gz"),n,t,v);if(n.plan[c]&&q.mesh!==n.plan[c])throw Error("Canal mesh and contact plan differ for "+c);if(c==="rialto"!=!!q.site)throw Error("Wrong basis for "+c);const{capacity:G,fragments:I}=B,U=q.logScale??16;if(!Number.isInteger(U)||U<1||U>4096)throw Error("Invalid light curve");const M=`const rioCurve=vec2f(${Math.log2(4*U+1).toFixed(10)},${(1/U).toFixed(12)});
`,_=await u(B.name+" · Cycles transport",a+M+th(B)+Ym+Xm+Zm+Km);function O(Se,de,ye,Oe=!0){return d.createRenderPipelineAsync({label:Se,layout:x,vertex:{module:_,entryPoint:"rioVertex",buffers:Jm},fragment:{module:_,entryPoint:de,targets:ye},primitive:{topology:"triangle-list",cullMode:"none"},depthStencil:{format:"depth32float",depthWriteEnabled:Oe,depthCompare:"greater"}})}const E={color:{srcFactor:"src-alpha",dstFactor:"one-minus-src-alpha"},alpha:{srcFactor:"zero",dstFactor:"one"}},W=[{...Ro[0],blend:E},{...Ro[1],writeMask:0}],H=Promise.all([O("Bora · eye","rioEye",Ro),O("Bora · water","rioMirror",Ro.slice(0,1)),O("Mappa · sky in the glass","rioCrystal",W,!1),O("Mappa · reflected glass","rioCrystalMirror",W.slice(0,1),!1)]),D=nh(q,B,T?.ships);let N;const ae=d.createTexture({label:"Bora · diffuse transport",size:[z,z,S],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT});await Hc(n.level,S,Se=>t+Se+".webp",(Se,de)=>{if(Se.width!==z||Se.height!==z)throw Error("Wrong size for Bora page "+de);d.queue.copyExternalImageToTexture({source:Se},{texture:ae,origin:[0,0,de]},[z,z,1])});const Q=d.createSampler({magFilter:"linear",minFilter:"linear"}),ie=jm(q.site,B),$=ie.data.length+G*12,Y=q.site?null:Gm(),K=$+j.length,X=K+32,te=new Float32Array(X+I*24),me=te.subarray(0,X),re=te.subarray(0,$);te.set(j,$);const ge=T&&Dm(T,B);let be=null,xe=-1;const ue=e.buffer("Rio · shoulders, gaze and timber",te.byteLength,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),je=await Hm(e,t,q,b,g,A,l,n.level),J=i("Bora · light charts",y,[ae.createView({dimension:"2d-array"}),Q,ue,je.view,je.sampler,r.depth,r.sampler,r.frame]),[_e,Te,Pe,tt]=await H;p[c]={source:q.mesh,triangles:k/3,glass:F/3,vertices:b,objects:q.records.length,pages:S,width:z,layers:q.grain?.length||0,splinters:T?.parts||0,broken:0,ribBytes:T?.bytes||0};function Xe(Se,de,ye,Oe,Ke,Ze,rt,Re){const he=Oe.x-B.ox,Fe=Oe.z-B.oz;if(he*he+Fe*Fe>36e4&&Oe.y<55)return;if(!Ke){if(te.set(ie.write(rt,Ze.p)),fm(re,ie.data.length,Ze,xe,R),Y?.(te,K,Ze,xe),!N&&n.boats?.length){N=new Map(n.boats.filter(qe=>T?.ships.has(qe.rioName)).map(qe=>[qe.rioName,qe]));for(const qe of N.values())qe.rioArt=T?.ships.has(qe.rioName)}be=ge?.(te,X,Ze,xe,rt),p[c].broken=be?.length||0,xe=Ze.elapsed,e.write(ue,be?.length?te:me)}const ce=Se.beginRenderPass({label:B.name+(Ke?" · canal":" · main"),colorAttachments:(Ke?[ye.mirror]:[ye.color,ye.velocity,ye.material,ye.facets]).map(Qm),depthStencilAttachment:{view:(Ke?ye.reflectedDepth:ye.depth).createView(),depthLoadOp:"load",depthStoreOp:"store"}});if(ce.setPipeline(Ke?Te:_e),ce.setBindGroup(0,de),ce.setBindGroup(1,J),ce.setVertexBuffer(1,je.stream),ce.setVertexBuffer(0,g),ce.setIndexBuffer(w,"uint32"),p[c][Ke?"waterTriangles":"eyeTriangles"]=D(ce,Re,qe=>{if(!N||!Ze?.wrecks?.size)return!1;const we=N.get(qe);return we&&vc(Ze,we)}),Ke&&P&&(ce.setPipeline(tt),ce.setIndexBuffer(P,"uint32"),ce.drawIndexed(F)),be?.length){ce.setVertexBuffer(0,C),ce.setVertexBuffer(1,L);for(const qe of be)ce.draw(qe.count,1,qe.start)}ce.end()}return P&&(Xe.lights=(Se,de,ye)=>{(ye.x+923.5)**2+(ye.z-257)**2>128**2||(Se.setPipeline(Pe),Se.setBindGroup(0,de),Se.setBindGroup(1,J),Se.setVertexBuffer(1,je.stream),Se.setVertexBuffer(0,g),Se.setIndexBuffer(P,"uint32"),Se.drawIndexed(F))}),Xe.detail=je,Xe}const a2=`// Thin glass over a real view. The outer roundels stay on the hinges.
// Inner ones tear across the softer lead. Four facets share an off-centre
// fracture node, avoiding gaps until the instant of impact. Every position
// is reconstructed at two exposures for correctly moving glass and replay.
struct PaneFrame {
 @location(0) anchor:vec4f,  // sill centre, azimuth
 @location(1) frame:vec4f,   // half-span, height, side, seed
 @location(2) pulse:vec4f,   // floor, age, normal velocity, direction
 @location(3) hit:vec4f,     // coordinates, shear velocity
 @location(4) trim:vec4f,
}
struct GlassPoint {
 @builtin(position) clip:vec4f,
 @location(0) p:vec3f,
 @location(1) st:vec2f,
 @location(2) prior:vec4f,
 @location(3) @interpolate(flat) nx:vec3f,
 @location(4) @interpolate(flat) ny:vec3f,
 @location(5) @interpolate(flat) tint:vec3f,
 @location(6) fracture:vec3f,
}
struct Splinter {
 base:vec3f,
 u:vec3f,
 v:vec3f,
 torn:f32,
}
fn breakPane(in:PaneFrame,id:f32,uv:vec2f,hinge:f32,piece:f32,t:f32)->Splinter{
 let s=in.frame.x-.039;
 let ax=in.anchor.w;
 let e=vec3f(cos(ax),0.,-sin(ax));
 let n=vec3f(sin(ax),0.,cos(ax));
 let up=vec3f(0.,1.,0.);
 let dir=in.pulse.w;
 let power=min(1.44,.52+.021*in.pulse.z);
 let aperture=vec2f(in.frame.x*.924-.056,in.frame.y-.069);
 let u=hinge*(s-uv.x*aperture.x-.027);
 let b=uv.y*aperture.y+.0345;
 let age=max(0.,t);
 let off=vec2f(u,b)-in.hit.xy;
 let k=hash(vec2f(id,in.frame.w));
 let h=hash(vec2f(id+.17,in.frame.w+piece));
 let delta=age-length(off)*.011;
 let lose=length(off*vec2f(.836,1.))<.826+.349*k;
 if(lose&&delta>0.&&in.pulse.z>=7.25){
   let energy=power*(1.234+.345*k)/(.71+length(off));
   let t1=delta;
   let gain=(1.-exp(-2.78*t1))*.35971;
   let su=sign(u-in.hit.x+.17*(h-.5));
   let vx=su*(1.49+2.5*k+.485*h)+in.hit.z*.22;
   let vy=.19*in.hit.w+(2.47*off.y+2.32*h-1.17)*energy;
   let vz=(1.73*energy+1.733+h*2.55)*dir;
   let a=su*(9.4+18.*h)*gain;
   let ca=cos(a);let sa=sin(a);
   let tilt=(12.*k-17.6*h)*gain;
   let xx=ca*e-sa*n;
   let yy=cos(tilt)*up+sin(tilt)*(ca*n+sa*e);
   let bottom=in.pulse.x-in.anchor.y+.016;
   let y=b+vy*t1-4.905*t1*t1;
   let bounce=max(0.,bottom-y);
   let t2=min(.31,bounce*.139);
   let settle=smoothstep(.015,1.54,bounce);
   let dx=unit(mix(xx,e,settle));
   let dy=unit(mix(yy,n,settle));
   // Let pieces land flat on the boards beyond the reveal.
   let level=select(max(y,bottom)+t2*(.31-t2)*4.9,y,dir*in.frame.z>0.);
   let centre=in.anchor.xyz+(u+gain*vx)*e+up*level+gain*vz*n;
   return Splinter(centre,dx,dy,min(1.,delta*64.));
 }
 // The moving inner end of a folding casement follows the timber.
 let swing=1.491-1.491*exp(-18.*power*age)*cos(17.5*age)+.118*sin(27.*age)*exp(-3.7*age);
 let limited=select(swing,1.51-.34*(swing-1.51),in.trim.x!=0.&&swing>1.51);
 let a=hinge*dir*limited;
 let slide=select(0.,2.*s*hinge*(cos(a)-1.),in.trim.x==-hinge);
 let right=cos(a)*e-sin(a)*n;
 let origin=in.anchor.xyz+e*(hinge*s+slide)+up*b+right*(u-hinge*s);
 return Splinter(origin,right,up,0.);
}
@vertex fn paneVertex(in:PaneFrame,@builtin(vertex_index)i:u32)->GlassPoint{
 let idx=i/12u;
 let col=idx%7u;
 let row=(idx/7u)%12u;
 let hinge=select(-1.,1.,idx>=84u);
 let id=f32(idx);
 let piece=i%12u/3u;
 let k=i%3u;
 let coord=vec2f(f32(col),f32(row));
 let centre=(coord+.5)/vec2f(7.,12.);
 let root=vec2f(hash(coord+in.frame.w),hash(coord-62.69))*.52-.26;
 let corner=(piece+select(0u,1u,k==2u))%4u;
 let elbow=vec2f(select(-.5,.5,corner==1u||corner==2u),select(-.5,.5,corner>1u));
 let key=select(root,elbow,k!=0u);
 let dims=vec2f((in.frame.x*.924-.056)/7.,(in.frame.y-.069)/12.);
 let v=key*dims;
 let current=breakPane(in,id,centre,hinge,f32(piece),in.pulse.y);
 let old=breakPane(in,id,centre,hinge,f32(piece),in.pulse.y-f.screen.w);
 let p=current.base+current.u*v.x+current.v*v.y;
 let prior=old.base+old.u*v.x+old.v*v.y;
 let rgb=vec3f(hash(coord+4.),hash(coord-37.),current.torn);
 let edge=vec3f(select(0.,1.,k==0u),select(0.,1.,k==1u),select(0.,1.,k==2u));
 return GlassPoint(f.clip*vec4f(p,1.),p,key,f.previous*vec4f(prior,1.),current.u,current.v,rgb,edge);
}
struct GlassOutput{
 @location(0) radiance:vec4f,
 @location(1) velocity:vec4f,
}
@fragment fn leadCame(v:GlassPoint)->GlassOutput{
 let q=v.st;
 let p=length(q);
 let pixel=clamp(fwidth(p),.001,.11);
 let lead=1.-smoothstep(.016-pixel,.018+pixel,abs(p-.481));
 let thick=1.-smoothstep(.062,.119,p);
 let edge=smoothstep(.34,.485,p);
 let glass=1.-smoothstep(.483,.5,p);
 let band=sin(p*70.+v.tint.x*8.+q.x+q.y*3.46);
 let lens=(.092+.236*edge-.62*thick+.027*band)*glass;
 let spark=min(v.fracture.y,v.fracture.z);
 let cut=v.tint.z*(1.-smoothstep(.005,.016+fwidth(spark),spark));
 let view=unit(f.eye.xyz-v.p);
 let normal=unit(cross(v.nx,v.ny)+v.nx*(lens*q.x+.079*(v.tint.x-.5))+v.ny*(lens*q.y+.069*(v.tint.y-.5)));
 let ray=reflect(-view,normal);
 let fresnel=.072+.672*pow5(1.-abs(dot(view,normal)));
 let facing=smoothstep(-.17,.64,ray.y);
 let flash=pow5(saturate(dot(ray,f.sun.xyz)));
 let sky=vec3f(.369,.517,.672)*(.27+.77*facing)+angularSky(ray).rgb*1.76;
 let sun=vec3f(.82,.654,.37)*flash*flash*flash;
 let tint=vec3f(.058,.113,.118)*(.48+.52*v.tint.y)+vec3f(.13,.071,.013)*(1.-glass);
 let body=tint*(1.+.16*band)+sky*(.434+fresnel)+sun*(.42+3.72*cut)*facing;
 let seam=vec3f(.023,.026,.022)+vec3f(.081,.083,.07)*facing*edge;
 let reflectance=mix(body,seam,lead)+cut*(vec3f(.37,.431,.427)+sky*2.);
 let alpha=clamp(.214+fresnel*.61+.151*edge+.159*thick+.24*cut+.751*lead,.1,.968);
 let speed=ndcToUv(v.prior.xy/max(.0001,v.prior.w))-v.clip.xy/f.screen.xy;
 return GlassOutput(vec4f(reflectance,alpha),vec4f(speed,v.prior.w,alpha));
}
`;async function o2(e,o,a,n,t,c,r){const l=[];for(const m of o.plan?.rooms||[])m.screenStyle!=="glazing"||!m.screen||l.push(...er(m));if(!l.length)return null;const s=20,d=672*3,u=new Float32Array(l.length*s),h=e.buffer("Window planes and fractures",u,GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST),f=await e.shader("Glaziers at Rialto",a+a2),i=[{arrayStride:s*4,stepMode:"instance",attributes:[0,1,2,3,4].map(m=>({shaderLocation:m,offset:m*16,format:"float32x4"}))}],p=await t("Leaded glass",f,e.pipelineLayout(n),"paneVertex","leadCame",c,r,i);return(m,y,x)=>{let v=0;for(const g of l){if((g.x-x.x)**2+(g.y-x.y)**2+(g.z-x.z)**2>68**2)continue;const w=Bc(y.screens?.get(g.id),g),b=w?y.elapsed-w.at:-1,k=s*v++;u.set([g.x,g.y,g.z,g.face,g.half,g.h,g.side,g.seed,g.floor,b,w?.force??0,w?.direction??0,w?.u??0,w?w.y-g.y:0,w?.across??0,w?.up??0,g.fold,0,0,0],k)}v&&(e.device.queue.writeBuffer(h,0,u,0,s*v),m.setPipeline(p),m.setVertexBuffer(0,h),m.draw(d,v))}}const Hl=[[92.31,.207,3.27,.476,3.71],[23.83,2.53,16.9,.331,2.61],[6.037,13.7,68.3,.462,1.94],[1.653,53.4,287,.505,1.28]];function r2(){let e=834418753;const o=()=>(e^=e<<13,e^=e>>>17,e^=e<<5,((e>>>0)+.5)/4294967296),a=256,n=new Float32Array(a*a*4*Hl.length),t=c=>{const r=Math.min(1,Math.max(0,c));return r*r*(3-2*r)};for(const[c,[r,l,s,d,u]]of Hl.entries()){const h=2*Math.PI/r,f=c*a*a*4;let i=0;for(let m=0;m<a;m++)for(let y=0;y<a;y++){const x=(y<128?y:y-a)*h,v=(m<128?m:m-a)*h,g=Math.sqrt(x*x+v*v);if(g<=l||g>=s||y===128||m===128)continue;const w=(x*Math.cos(d)+v*Math.sin(d))/g,b=Math.max(0,w),k=Math.max(0,-w),z=.098+.902*b**u+.091*k**u,S=t(4.3*(g/l-1))*t(5.7*(1-g/s)),q=z*S*g**-3.82/(1+(g/261)**4),T=Math.sqrt(-Math.log(o())*q),C=o()*Math.PI*2,L=f+4*(m*a+y);n[L]=T*Math.cos(C),n[L+1]=T*Math.sin(C),n[L+2]=Math.sqrt((9.81*g+74e-6*g*g*g)*Math.tanh(4.15*g)),n[L+3]=h,i+=2*T*T*g*g}const p=1/Math.sqrt(i);for(let m=f;m<f+a*a*4;m+=4)n[m]*=p,n[m+1]*=p}return n}async function s2(e,o,a,n){const{layout:t,group:c,device:r,shader:l,buffer:s,pipelineLayout:d}=e,u=GPUShaderStage.COMPUTE,h=GPUBufferUsage.STORAGE,f=t("Optical wave bands",[[u,"read-only-storage"],[u,"storage"],[u,"write-only",{format:"rgba8unorm"}]]),i=r2(),p=s("Lake spectral amplitude",i,h),m=s("Lake spectral columns",i.byteLength,h),y=r.createTexture({label:"Optical wave slopes",size:[528,528],format:"rgba8unorm",usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.COPY_SRC}),x=c("Lake wave transforms",f,[p,m,y]),v=await l("Dispersive surface waves",a+Ld),g=d(o,f),[w,b]=await Promise.all(["spectrumX","spectrumY"].map(k=>r.createComputePipelineAsync({label:k,layout:g,compute:{module:v,entryPoint:k}})));return(k,z,S)=>{const q=k.beginComputePass({label:"Wave optics",...S.mark("Wave optics")});q.setBindGroup(0,z),q.setBindGroup(1,x),q.setPipeline(w),q.dispatchWorkgroups(256,4),q.setPipeline(b),q.dispatchWorkgroups(256,4),q.end(),k.copyTextureToTexture({texture:y},{texture:n.sky,origin:[7456,2672]},[528,528])}}const i2=`// The surface solver supplies actual wave heights where people, boats
// and birds touch the water. Here we integrate the exposure of the
// smaller facets, and estimate the column of water behind each one.
// All four channels are fixed in the world, never tied to a wake tile.
@group(1) @binding(0) var heightField:texture_depth_2d;
@group(1) @binding(1) var quay:texture_2d<f32>;
@group(1) @binding(2) var outputField:texture_storage_2d<rgba8unorm,write>;
fn rooftop(q:vec2f)->f32{
  if(max(abs(q.x),abs(q.y))>767.7){return 0.;}
  let at=vec2i((q/1536.+.5)*vec2f(textureDimensions(heightField)));
  return max(0.,112.-128.*textureLoad(heightField,at,0));
}
fn ground(q:vec2f)->vec2f{
  if(max(abs(q.x),abs(q.y))>3071.7){return vec2f(14.,0.);}
  let at=vec2i((q/6144.+.5)*vec2f(textureDimensions(quay)));
  let bank=textureLoad(quay,at,0).rg;
  return vec2f(bank.x*15.-1.,bank.y);
}
fn encodeLee(x:vec3f)->vec3f{
  return select(1.055*pow(max(vec3f(0.),x),vec3f(1./2.4))-.055,12.92*x,x<vec3f(.0031308));
}
@compute @workgroup_size(8,8)
fn shelter(@builtin(global_invocation_id) id:vec3u){
  let dims=vec2f(textureDimensions(outputField));
  let uv=(vec2f(id.xy)+.5)/dims;
  let origin=(uv-.5)*1536.;
  let local=ground(origin);
  // The tallest obstruction is not necessarily the nearest bank. The
  // wind crosses open reaches more easily than the roofs behind a quay.
  var exposure=0.;
  var turn=0.;
  var total=0.;
  var distance=0.;
  var farmland=0.;
  let shuffle=.116*(noise(origin*.0217)-.5);
  let upwind=normalize(vec2f(-.926,-.377));
  for(var axis=-3;axis<=3;axis++){
    let angle=f32(axis)*.216;
    let w=1.-abs(angle)*.826;
    let wind=spin(upwind,angle+shuffle);
    var blocked=.0;
    var run=1.;
    var first=137.;
    var s=1.;
    for(var k=0u;k<13u;k++){
      let p=origin+s*wind;
      let high=rooftop(p);
      let coast=ground(p);
      // Height divided by the wake length sets the recovery of the
      // air in the lee of a wall or stand of trees.
      let slope=high/(s+2.91);
      blocked=max(blocked,smoothstep(.031,.402,slope));
      if(coast.x<.11&&first>136.){first=s;}
      run=min(run,mix(smoothstep(.2,89.,s),1.,smoothstep(-.6,1.34,coast.x)));
      s=1.365*s+.846;
    }
    let clear=(1.-.807*blocked)*(.41+.59*run);
    exposure+=w*clear;
    turn+=w*clear*angle;
    total+=w;
    distance+=w*first;
  }
  // Where long rays are unobstructed in both directions the dredged
  // canal gives way to a broader, deeper lake. Farms stain nearby water.
  var basin=0.;
  for(var n=0u;n<12u;n++){
    let dir=spin(upwind,f32(n)*.523598776);
    var width=1.;
    var d=2.3;
    for(var j=0u;j<8u;j++){
      let p=origin+d*dir;
      let bank=ground(p);
      let presence=1.-smoothstep(-.6,4.28,bank.x);
      width=min(width,mix(1.,smoothstep(2.,85.,d),presence));
      farmland+=bank.y*presence*exp(-.065*d);
      d=d*1.79;
    }
    basin+=width/12.;
  }
  let breeze=exposure/total;
  let downwind=sqrt(saturate(distance/(137.*total)));
  let slack=saturate(1.-1.1*breeze);
  let axis=.5+.473*clamp(3.1*turn/max(.173,exposure),-1.,1.);
  let farm=saturate(.097*farmland+.547*local.y);
  let deposited=1.-smoothstep(.0,12.,local.x);
  let trench=smoothstep(2.,13.8,local.x);
  let silt=noise(origin*.0271);
  let beds=noise(spin(origin,.268)*vec2f(.0052,.011)+.77*silt);
  let clarity=basin*(.39+.61*downwind);
  let relief=.18*(1.-deposited)+.092*trench+.525*clarity+
             .199*(beds-.36)+.172*(silt-.5)-.12*farm;
  let shade=.201+.131*slack+.23*deposited+.314*farm-.186*clarity+
            .287*pow(silt,.849)+.371*(beds-.5);
  let field=vec3f(breeze,saturate(relief),saturate(shade));
  textureStore(outputField,id.xy,vec4f(encodeLee(field),axis));
}
`;async function l2(e,o,a,n,t,c,r,l){const{layout:s,group:d,shader:u,device:h,pipelineLayout:f}=e,i=GPUShaderStage.COMPUTE,p=s("Upwind skyline",[[i,"depth"],[i,"float"],[i,"write-only",{format:"rgba8unorm"}]]),m=1344,y=h.createTexture({label:"Wind, depth and sediment",size:[m,m],format:"rgba8unorm",usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.COPY_SRC}),x=d("Roofs and banks",p,[r,l,y]),v=await u("Fetch across the valley",a+i2+Cd),g=await h.createComputePipelineAsync({label:"Lee",layout:f(o,p),compute:{module:v,entryPoint:"shelter"}}),w=n.beginComputePass({label:"Windward cover"});w.setPipeline(g),w.setBindGroup(0,t),w.setBindGroup(1,x),w.dispatchWorkgroups(m/8,m/8),w.end(),n.copyTextureToTexture({texture:y},{texture:c.sky,origin:[2560,2688]},[m,m]);const b=(P,F,B,R)=>h.createTexture({label:P,size:F,format:B,usage:GPUTextureUsage.STORAGE_BINDING|(R?GPUTextureUsage.TEXTURE_BINDING:GPUTextureUsage.COPY_SRC)}),k=b("Pressure, dissolved and suspended matter",[2048,512],"rgba8unorm",!1),z=[0,1].map(P=>b("Tracer field "+P,[1024,1024],"rgba16float",!0)),S=s("Channel transport",[null,[i,"float"],[i,"write-only",{format:"rgba8unorm"}],[i,"float"],[i,"write-only",{format:"rgba16float"}]]),q=f(o,S),T=z.map((P,F)=>d("Channel step "+F,S,[null,l,k,P,z[1-F]])),C=["siltSources","channelHead","channelFlow","meander","estuary"],L=await Promise.all(C.map(P=>h.createComputePipelineAsync({layout:q,label:P,compute:{module:v,entryPoint:P}}))),A=n.beginComputePass({label:"Settling and suspended sediment"});A.setBindGroup(0,t);let j=0;for(const[P,F]of[[0,1],[1,32],[2,1],[3,17],[4,1]]){A.setPipeline(L[P]);for(let B=0;B<F;B++)A.setBindGroup(1,T[j++&1]),A.dispatchWorkgroups(128,128)}return A.end(),n.copyTextureToTexture({texture:k},{texture:c.sky,origin:[4096,2560]},[2048,512]),{destroy(){for(const P of[y,k,...z])P.destroy()}}}async function c2(e,o,a,n){const{device:t,layout:c,group:r,shader:l,pipelineLayout:s}=e,d=[GPUShaderStage.COMPUTE,"write-only",{format:"rgba8unorm"}],u=c("Weather history and sky convolutions",[d,d]),h=(b,k)=>t.createTexture({label:b,size:k,format:"rgba8unorm",usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.COPY_SRC}),f=h("Incident hemispheres",[800,112]),i=h("Recent insolation",[392,392]),p=r("Upper reflection",u,[f,i]),m=await l("Incident light field",a+jd),y=s(o,u),[x,v,g]=await Promise.all(["moisture","filterSky","integrateDome"].map(b=>t.createComputePipelineAsync({label:b,layout:y,compute:{module:m,entryPoint:b}})));let w=!0;return(b,k,z)=>{const S=b.beginComputePass({label:"Light from the sky",...z.mark("Reflectance")});S.setBindGroup(0,k),S.setBindGroup(1,p),w&&(S.setPipeline(x),S.dispatchWorkgroups(49,49)),S.setPipeline(v),S.dispatchWorkgroups(25,9,4),S.setPipeline(g),S.dispatchWorkgroups(5,5,6),S.end(),w&&b.copyTextureToTexture({texture:i},{texture:n.sky,origin:[7424,3296]},[392,392]),b.copyTextureToTexture({texture:f},{texture:n.sky,origin:[4096,3712]},[800,112]),w=!1}}const f2=`// A light-space grid of upright slices. Shoot sun rays from a regular
// lattice on the water, bin the power crossing each slice, then reconstruct
// the field with a short spatial filter. The lattice is snapped in world
// space, independently of the viewing and shadow cameras.
@group(1) @binding(4) var shoreline:texture_2d<f32>;
@group(1) @binding(5) var localSun:texture_depth_2d;
@group(1) @binding(6) var districtSun:texture_depth_2d;
@group(1) @binding(7) var sunSampler:sampler_comparison;
@group(1) @binding(8) var<storage,read_write> photons:array<atomic<u32>>;
@group(1) @binding(9) var caustic:texture_storage_3d<rgba8unorm,write>;
@group(1) @binding(10) var shipping:texture_2d<f32>;
@group(1) @binding(11) var plumageShadow:texture_depth_2d;
fn cell(i:vec3i)->u32{return u32((i.z*64+i.y)*320+i.x);}
fn pointOnLake(xz:vec2f)->f32{
  let uv=xz/6144.+.5;
  let sample=textureLoad(shoreline,clamp(vec2i(uv*6144.),vec2i(0),vec2i(6143)),0);
  return sample.x*15.-1.;
}
fn incident(position:vec3f)->f32{
  let p=vec4f(position,1.);
  var wing=1.;
  if(f.eagle.y>.017&&f.eagle.y<6.){
    wing=wetOcclusion(position);
  }
  let a=f.shadow[2]*p;
  if(max(abs(a.x),abs(a.y))<.991){
    return wing*textureSampleCompareLevel(localSun,sunSampler,ndcToUv(a.xy),a.z-.000076);
  }
  let b=f.shadow[1]*p;
  return wing*textureSampleCompareLevel(districtSun,sunSampler,ndcToUv(b.xy),b.z-.000094);
}
@compute @workgroup_size(8,8)
fn photonsFromLake(@builtin(global_invocation_id) i:vec3u){
  let along=normalize(-f.sun.xz);let right=vec2f(along.y,-along.x);
  let basis=mat2x2f(right,along);
  let center=floor((transpose(basis)*f.focus.xz)/vec2f(.5,1.5)+.5)*vec2f(.5,1.5);
  let coord=vec2f(i.xy)+.5;
  let q=coord*vec2f(1./24.,.075)-vec2f(20.,54.);
  if(f.sun.y>.6&&q.y< -29.){return;}
  let xz=basis*(q+center);
  let margin=pointOnLake(xz);
  if(margin<.025){return;}
  let solar=incident(vec3f(xz.x,.01,xz.y));
  if(solar<=.001){return;}
  let dist=length(f.focus.xz-xz);
  let pressure=pressureAt(xz,dist,floor(f.focus.xz*8.+.5)*.125);
  let skin=lakeSurface(xz,dist)+pierWave(xz,dist);
  let wind=fetchAt(margin,f.lake.w);
  let water=vec4f(skin.xyz+pressure.xyz*f.probes.z,skin.w);
  let field=water.xyz*wind;
  // Small capillary ripples broaden the beam. Resolve the coherent
  // slopes, including the fronts left by hulls, individual blades and feet.
  let slope=gravityLight(xz,water,margin,wind);
  let n=unit(vec3f(-slope.x,1.,-slope.y));
  let ray=reflect(-f.sun.xyz,n);
  let forward=dot(along,ray.xz);
  if(ray.y<.012||forward<.123){return;}
  let rate=vec2f(dot(right,ray.xz),ray.y)/forward;
  let cosI=saturate(dot(n,f.sun.xyz));
  let cosT=sqrt(1.-square(.75019)*(1.-cosI*cosI));
  let a=(.75019*cosI-cosT)/(.75019*cosI+cosT);
  let b=(cosI-.75019*cosT)/(cosI+.75019*cosT);
  let fresnel=.5*(a*a+b*b);
  // Flux per projected cell area. Count four pencils per 12.5 x 10 cm
  // area of undisturbed lake and include the actual tilted facet area.
  let energy=(1.-.781*skin.w)*solar*cosI*fresnel/(max(.51,n.y)*forward);
  let flux=vec2u(vec2f(1.,ray.y)*(4096.*energy)+.5);
  let first=max(0,i32(ceil((q.y+17.25)/1.5)));
  var entered=0;
  for(var s=first;s<24;s++){
    let dz=f32(s)*1.5-17.25-q.y;
    let p=vec2f(q.x,field.z)+dz*rate;
    if(p.y>6.4||abs(p.x)>20.){break;}
    let rc=vec2i(floor((p+vec2f(20.,0.))*vec2f(8.,10.)));
    if(rc.x>=320||rc.y>=64){break;}
    if(rc.y<0){continue;}
    if(dz>.49&&pointOnLake(xz+ray.xz*(dz/forward))<-.03){
      entered++;
      if(entered>2){break;}
    }
    let address=cell(vec3i(rc,s))*2u;
    atomicAdd(&photons[address],flux.x);
    atomicAdd(&photons[address+1u],flux.y);
  }
}
fn fluxAt(i:vec3i)->vec2f{
  let at=clamp(i,vec3i(0),vec3i(319,63,23));
  let address=cell(at)*2u;
  return vec2f(f32(atomicLoad(&photons[address])),f32(atomicLoad(&photons[address+1u])))/16384.;
}
fn aboveLake(p:vec3i)->vec2f{
  let x=vec3i(1,0,0);let y=vec3i(0,1,0);
  let crossSum=fluxAt(p+x)+fluxAt(p-x)+fluxAt(p+y)+fluxAt(p-y);
  let diagonal=fluxAt(p+x+y)+fluxAt(p-x-y)+fluxAt(p+x-y)+fluxAt(p-x+y);
  let energy=fluxAt(p)*.51+crossSum*.103+diagonal*.0195;
  let encoded=sqrt(energy.x*.461);
  return vec2f(encoded,encoded*energy.y/max(.000032,energy.x));
}
@compute @workgroup_size(8,8)
fn integrateFlux(@builtin(global_invocation_id) id:vec3u){
  let p=vec3i(id);
  let a=aboveLake(p);
  let b=aboveLake(p+vec3i(0,0,12));
  textureStore(caustic,p,vec4f(a.x,b.x,a.y,b.y));
}
fn sunCell(q:vec2i,j:i32)->u32{
  return u32((j*256+q.y)*256+q.x);
}
// Send four pencils per square of undisturbed water. The extra margin
// admits rays that enter at a slant beyond the front of this grid. Both
// lattice phases are tied to the city, including after a camera cut.
@compute @workgroup_size(8,8)
fn throughLake(@builtin(global_invocation_id) id:vec3u){
  let sun=submergedSun();
  let centre=prismCentre(sun);
  let q=(vec2f(id.xy)-271.5)/32.;
  let xz=centre+q;
  let margin=pointOnLake(xz);
  if(margin<-.017){return;}
  let dist=length(f.focus.xz-xz);
  let bow=pressureAt(xz,dist,floor(f.focus.xz*8.+.5)*.125);
  let skin=lakeSurface(xz,dist)+pierWave(xz,dist);
  let wind=fetchAt(margin,f.lake.w);
  let water=vec4f(skin.xyz+bow.xyz*f.probes.z,skin.w);
  let wave=water.xyz*wind;
  let receiver=vec3f(xz.x,.013+wave.z,xz.y);
  let solar=incident(receiver)*sunThroughCloud(receiver);
  if(solar<.003){return;}
  let slope=gravityLight(xz,water,margin,wind);
  let n=unit(vec3f(-slope.x,1.,-slope.y));
  let cosine=dot(n,f.sun.xyz);
  if(cosine<=.0){return;}
  let direction=-refract(-f.sun.xyz,n,.75019);
  let angle=max(.001,dot(n,direction));
  let a=(.75019*cosine-angle)/(.75019*cosine+angle);
  let b=(cosine-.75019*angle)/(cosine+.75019*angle);
  let transmission=1.-.5*(a*a+b*b);
  // Count projected power per horizontal receiver, divided by the area
  // and number of pencils emitted. Absorption happens on the way back.
  let energy=solar*transmission*cosine/max(.074,n.y*f.sun.y);
  let power=min(2.84,energy*(1.-.674*skin.w));
  let flux=u32(.5+power*1024.);
  let travel=direction.xz/max(.171,direction.y);
  let walk=sun.xz/sun.y-travel;
  let origin=q-wave.z*travel;
  for(var j=0;j<12;j++){
    let depth=.096+.409*f32(j);
    let p=vec2i(floor(128.+16.*(origin+depth*walk)));
    if(all(p>=vec2i(0))&&all(p<vec2i(256))){atomicAdd(&photons[sunCell(p,j)],flux);}
  }
}
fn fluxBelow(p:vec2i,z:i32)->f32{
  return f32(atomicLoad(&photons[sunCell(clamp(p,vec2i(0),vec2i(255)),z)]))/4096.;
}
// Test each illuminated cell against the moving wing silhouette. Keep
// a soft edge where the disturbed surface scatters the incident pencil.
fn wetOcclusion(p:vec3f)->f32{
  let at=(f.shadow[3]*vec4f(p,1.)).xyz;
  if(max(abs(at.x),abs(at.y))>=.974||at.z<.28){return 1.;}
  let q=ndcToUv(at.xy);
  let a=vec2f(.00317,.00719)*(.74+3.2*max(0.,at.z-.5));
  let b=vec2f(-a.y,a.x);
  let z=min(.999994,at.z-.019);
  let across=textureSampleCompareLevel(plumageShadow,sunSampler,q+a,z)
             +textureSampleCompareLevel(plumageShadow,sunSampler,q-a,z);
  let along=textureSampleCompareLevel(plumageShadow,sunSampler,q+b,z)
            +textureSampleCompareLevel(plumageShadow,sunSampler,q-b,z);
  return .083+.22925*(across+along);
}
@compute @workgroup_size(8,8)
fn gatherLake(@builtin(global_invocation_id) id:vec3u){
  let p=vec2i(id.xy);
  let j=i32(id.z);
  let x=vec2i(1,0);
  let y=vec2i(0,1);
  let a=fluxBelow(p,j);
  let b=fluxBelow(p-x,j)+fluxBelow(p+x,j)+fluxBelow(p+y,j)+fluxBelow(p-y,j);
  let c=fluxBelow(p-x-y,j)+fluxBelow(p+x-y,j)+fluxBelow(p+x+y,j)+fluxBelow(p-x+y,j);
  // Two footprint sizes. The volume integral is more strongly filtered
  // than a receiver at the focal plane. Encode sqrt to preserve penumbrae.
  let small=.55*a+.087*b+.0255*c;
  let broad=.201*a+.121*b+.07875*c;
  let s=submergedSun();
  let depth=.096+.409*f32(j);
  let site=prismCentre(s)+(vec2f(p)-127.5)/16.;
  let xz=site-depth*s.xz/s.y;
  var energy=vec2f(small,broad);
  if(f.eagle.y<.07&&-depth<f.eagle.y+.62){
    energy*=wetOcclusion(vec3f(xz.x,-depth,xz.y));
  }
  var level=.5;
  var aeration=.0;
  if(j<=2){
    // A cloud of suspended microbubbles follows the measured disturbance
    // of the wave grid. The slice coordinates are aligned to the sun,
    // so undo that shear for entrained air which rises almost vertically.
    let uv=(xz-lakeGrid.xy)*lakeGrid.z;
    let rim=1.-smoothstep(.41,.496,max(abs(uv.x),abs(uv.y)));
    let wake=textureSampleLevel(lakeWake,lakeSampler,uv+.5,0.)*rim;
    let crest=dot(wake.xy,wake.xy);
    let fresh=smoothstep(.062,.94,wake.w);
    let potential=noise(xz*9.16+f.eye.w*.18+1.74*wake.xy);
    let turbulent=fresh*(.173+.679*potential+.314*saturate(crest));
    let reach=.092+.761*turbulent;
    aeration=fresh*(.56+.612*potential)*(1.-smoothstep(.031,reach+.356,depth+wake.z));
    if(j==0){
      // Reuse a spare channel in the top slice. The portable hull layout
      // has no fragment sampler left for the wake itself.
      let dist=length(f.focus.xz-site);
      let bow=pressureAt(site,dist,floor(f.focus.xz*8.+.5)*.125);
      let height=(lakeSurface(site,dist).z+pierWave(site,dist).z+bow.z*f.probes.z)*fetchAt(pointOnLake(site),f.lake.w);
      level=.5+1.37*height;
    }
  }
  textureStore(caustic,vec3i(p+vec2i(0,64),j),vec4f(.446*sqrt(energy),level,aeration));
}
`,d2=_s(1,0)+Ks+Xs()+f2;async function u2(e,o,a,n,t,c,r,l){const{device:s,shader:d,buffer:u,pipelineLayout:h,layout:f}=e,i=GPUShaderStage.COMPUTE,p=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST,m=2*320*64*24*4,y=u("Sun power from lake",m,p),x=s.createTexture({label:"Rippling indirect sun",dimension:"3d",size:[320,320,12],format:"rgba8unorm",usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),v=f("Wave photon transport",[[i,"uniform"],[i,"float"],[i,"float"],[i,"filtering"],[i,"float"],[i,"depth"],[i,"depth"],[i,"comparison"],[i,"storage"],[i,"write-only",{format:"rgba8unorm",viewDimension:"3d"}],[i,"float"],[i,"depth"]]),g=s.createBindGroup({label:"Wave photon transport",layout:v,entries:[...n.entries(0),{binding:4,resource:t.createView()},{binding:5,resource:c[2].depth.createView()},{binding:6,resource:c[1].depth.createView()},{binding:7,resource:r},{binding:8,resource:{buffer:y}},{binding:9,resource:x.createView()},{binding:10,resource:l.view},{binding:11,resource:c[3].depth.createView()}]}),w=await d("Lake caustics",a+d2),b=h(o,v),[k,z,S,q]=await Promise.all(["photonsFromLake","integrateFlux","throughLake","gatherLake"].map(C=>s.createComputePipelineAsync({label:C,layout:b,compute:{module:w,entryPoint:C}})));function T(C,L,A,j=!1){C.clearBuffer(y);const P=C.beginComputePass({label:"Water to wall",...A.mark("Rebound")});if(P.setPipeline(k),P.setBindGroup(0,L),P.setBindGroup(1,g),P.dispatchWorkgroups(120,121),P.setPipeline(z),P.dispatchWorkgroups(40,8,12),P.end(),!j)return;C.clearBuffer(y,0,256*256*12*4);const F=C.beginComputePass({label:"Shafts through moving surface"});F.setPipeline(S),F.setBindGroup(0,L),F.setBindGroup(1,g),F.dispatchWorkgroups(68,68),F.setPipeline(q),F.dispatchWorkgroups(32,32,12),F.end()}return{draw:T,field:x}}const{hypot:Yl,sin:Na,cos:Ha,abs:Xl,min:Kl,max:h2,atan2:Zl}=Math,ns=5632;function p2(e,o){const a=[];function n(c,r,l,s,d,u,h=0,f=0,i=0,p=0){h2(Xl(c),Xl(r))>712||a.push(c,r,Ha(l),Na(l),.5*s,.5*d,u,0,h,f,i,p)}for(const[c,r,l,s,d]of e.houses)n(c,r,0,l,s,1.91,1);for(const c of e.elevations){const{x:r,z:l,face:s,len:d,depth:u,entrance:h,doorW:f}=c,i=Na(s),p=Ha(s),m=(y,x)=>[r+y*p+x*i,l-y*i+x*p];n(...m(h,.5*u+.748),s,f*.64,1.571,1.18,0,0,.92);for(const y of[-1,1])n(...m(y*d*.5,0),s,.192,u,.96,0,0,0,.995),n(...m(0,y*u*.5),s,d,.184,.96,0,0,0,.995)}for(const[c,r,l,s,d,u]of e.foundations)n(c,r,l,s,d,Kl(1.83,.65+.39*u),Kl(1,.46+u*.35));for(const[c,r,l,s,d]of e.trees){if(r<1.48||r>1.64)continue;const u=(d===1||d===3?.022:.036)*s;n(c,l,0,u,u,u*3.04+1.2,.61,1)}for(const[c,r,l,s,d]of e.islands)for(const u of[-1,1])n(c+u*(l*.5-.246),r,0,.479,s,d?.626:1.15,0,d?.653:.867),n(c,r+u*(s*.5-.246),0,l,.479,d?.626:1.15,0,d?.653:.867);for(const[c,r,l,s]of e.walks){const d=Yl(l-c,s-r);n((c+l)*.5,(r+s)*.5,Zl(l-c,s-r),1.1,d,1.331,0,0,1)}for(const[c,r,l,s,d]of e.greatMarket?.tracks||[])n((c+l)*.5,(r+s)*.5,Zl(l-c,s-r),d*1.671,Yl(l-c,s-r),1.694,0,0,.938);for(const[c,r]of e.markets)for(const l of[-1,1])for(const s of[2,11.67])n(c+l*s,r,0,1.711,41.6,1.93,0,0,1),n(c,r+l*(s===2?0:21),0,39.312,1.671,1.96,0,0,1);for(const[c,r,l]of e.landings)n(c-.531*Na(l),r-.531*Ha(l),l,2.141,1.12,1.397,0,0,.92);for(const[c,r,l,s]of e.booths||[]){const d=Ha(l),u=Na(l),h=(y,x)=>[c+y*d+x*u,r-y*u+x*d],f=Na(c*17.78+r*2.137),i=Ha(r*4.67-c*11.41),p=s===3?-1.36:s===1?-1.634:1.423*f,m=[.97,.69,.46,1,.84][s];n(...h(0,.161),l,3.84,1.733,2.46,.33,0,0,m*.692),n(...h(p,1.372+.319*f),l+.516*i,1.031,.613,1.653+.422*i,.431,0,0,m),n(...h(-1.61*f,1.49),l-.471*f,.434,.631,1.182+.326*i,.505,0,0,m*.856),n(...h(.72*i,2.479),l+.202*i,2.33,.49,1.039,0,0,.86)}const{bases:t}=o.grounding;for(let c=0;c<t.length;c+=8){const r=t[c+3],l=t[c+1];r<.036||l<1.506||l>2.82||n(t[c],t[c+2],0,r*.96,r*.96,r*1.48+.256,.753,.234)}return new Float32Array(a)}async function m2(e,o,a){const{device:n,shader:t,tex:c,layout:r,pipelineLayout:l,group:s,buffer:d}=e;if(o.plan){const w=o.field,b=c("Field boundaries",w?.width||1,w?.height||1,"rgba8unorm-srgb",GPUTextureUsage.COPY_DST);return w&&(n.queue.copyExternalImageToTexture({source:w},{texture:b},[w.width,w.height]),w.close(),o.field=null),b}const u=p2(o,a),h=d("Plan of inhabited surfaces",u,GPUBufferUsage.STORAGE),f=await t("Street wear",v2),i=r("Cast footprints",[[GPUShaderStage.VERTEX,"read-only-storage"]]),p=s("All sites",i,[h]),m={operation:"max",srcFactor:"one",dstFactor:"one"},y=c("Use, weather and shade",ns,ns,"rgba8unorm"),x=await n.createRenderPipelineAsync({label:"Material footprint",layout:l(i),vertex:{module:f,entryPoint:"site"},fragment:{module:f,entryPoint:"wear",targets:[{format:"rgba8unorm",blend:{color:m,alpha:m}}]}}),v=n.createCommandEncoder({label:"Wear atlas"}),g=v.beginRenderPass({label:"Mark cobbles and dirt",colorAttachments:[{view:y.createView(),loadOp:"clear",storeOp:"store"}]});return g.setPipeline(x),g.setBindGroup(0,p),g.draw(6,u.length/12),g.end(),n.queue.submit([v.finish()]),h.destroy(),e.info.wear={size:ns,count:u.length/12},y}const v2=`
struct Place {pt:vec4f, length:vec4f, mask:vec4f}
struct Site {
  @builtin(position) p:vec4f,
  @location(0) xy:vec2f,
  @location(1) @interpolate(flat) length:vec3f,
  @location(2) @interpolate(flat) mask:vec4f
}
@group(0) @binding(0) var<storage,read> sites:array<Place>;
@vertex fn site(@builtin(vertex_index)i:u32,@builtin(instance_index)j:u32)->Site {
  let p=sites[j];
  let corner=array<vec2f,6>(vec2f(0,0),vec2f(1,0),vec2f(0,1),vec2f(1,1),vec2f(0,1),vec2f(1,0));
  let xz=(corner[i]*2.-1.)*(p.length.xy+p.length.z);
  let loc=p.pt.xy+mat2x2f(p.pt.z,-p.pt.w,p.pt.w,p.pt.z)*xz;
  return Site(vec4f(loc*vec2f(1./704.,-1./704.),0.,1.),xz,p.length.xyz,p.mask);
}
@fragment fn wear(v:Site)->@location(0) vec4f {
  let offset=abs(v.xy)-v.length.xy;
  let d=length(max(vec2f(0.),offset));
  return v.mask*(1.-clamp(d/v.length.z,0.,1.));
}
`,g2=`// Analytical near-field sky occlusion by the two feet, calves and torso.
// Placed from the current compute pose. Reconstruct the receiver so these
// lobes do not darken passers-by, the underside of a bridge, or the air.
struct O { x:vec4f,y:vec4f,z:vec4f,tint:vec4f,motion:vec4f }
struct J { now:mat3x4f,previous:mat3x4f }
@group(1) @binding(0) var<storage,read> shape:array<O>;
@group(1) @binding(1) var<storage,read> action:array<Cue>;
@group(1) @binding(2) var<storage,read> pins:array<vec4f>;
@group(1) @binding(3) var<storage,read> rig:array<J>;
@group(1) @binding(4) var sceneDepth:texture_depth_2d;
struct Ground {
  @builtin(position) h:vec4f,
  @location(0) @interpolate(flat) base:vec4f,
  @location(1) @interpolate(flat) heelL:vec3f,
  @location(2) @interpolate(flat) toeL:vec3f,
  @location(3) @interpolate(flat) heelR:vec3f,
  @location(4) @interpolate(flat) toeR:vec3f,
  @location(5) @interpolate(flat) shinL:vec3f,
  @location(6) @interpolate(flat) shinR:vec3f,
  @location(7) @interpolate(flat) climbing:f32,
  @location(8) @interpolate(flat) normal:vec3f
}
fn point(j:u32,p:vec3f)->vec3f{return vec4f(p,1.)*rig[j].now;}
@vertex fn cover(@builtin(instance_index) i:u32,@builtin(vertex_index) k:u32)->Ground{
  let pose=action[i].actor;
  let o=shape[u32(pose.x)];
  var place=vec3f(o.x.w,o.y.w,o.z.w);
  var v:Ground;
  if(distance(place,f.eye.xyz)>69.){
    v.h=vec4f(0.,0.,-1.,1.);
    return v;
  }
  let root=32u*u32(o.motion.x);
  let model=17u*u32(o.motion.y);
  let a=pins[model+7u].xyz;let b=pins[model+13u].xyz;
  v.heelL=point(root+7u,vec3f(a.x,.034,a.z-.021));
  v.toeL=point(root+7u,vec3f(a.x,.026,a.z+.114));
  v.heelR=point(root+13u,vec3f(b.x,.034,b.z-.021));
  v.toeR=point(root+13u,vec3f(b.x,.026,b.z+.114));
  v.shinL=point(root+6u,pins[model+6u].xyz);
  v.shinR=point(root+12u,pins[model+12u].xyz);
  let corners=array<vec2f,6>(vec2f(-1.,-1.),vec2f(-1.,1.),vec2f(1.,-1.),vec2f(1.,-1.),vec2f(-1.,1.),vec2f(1.,1.));
  var span=o.y.y;
  var area=vec3f(corners[k].x,0.,corners[k].y)*span*1.453;
  v.normal=vec3f(0.,1.,0.);
  if(pose.w==4.||pose.w==8.){
    // Project the occlusion onto the pitching deck. The seated frame
    // follows the individual scale and direction of its passenger.
    let row=pose.w==4.;
    let mount=rig[root+select(19u,20u,row)].now;
    place=vec4f(select(vec3f(0.),vec3f(0.,.197,-1.611),row),1.)*mount;
    let axis=vec4f(0.,1.,0.,0.)*mount;
    span=length(axis);
    v.normal=normalize(axis);
    area=vec4f(corners[k].x*.676,0.,corners[k].y*.921,0.)*mount;
  }
  let p=place+area;
  v.h=f.clip*vec4f(p,1.);
  v.climbing=select(0.,1.,pose.w==7.);
  if(pose.w==7.){
    let center=f.clip*vec4f(place,1.);
    let extent=corners[k]*o.y.y*3.91*f.optic.x/f.screen.xy;
    v.h=center+vec4f(extent,0.,0.);
  }
  v.base=vec4f(place,span);
  return v;
}
fn block(p:vec3f,a:vec3f,b:vec3f,s:f32,r:f32)->f32{
  let axis=b-a;let u=saturate(dot(p-a,axis)/max(dot(axis,axis),.00001));
  let delta=(a+u*axis-p)/s;
  let d2=max(.00001,dot(delta,delta));
  let overlap=saturate((delta.y+.36*r)*inverseSqrt(d2));
  return overlap*min(1.,r*r/d2);
}
@fragment fn obscurance(v:Ground)->@location(0) vec4f{
  let d=textureLoad(sceneDepth,vec2i(v.h.xy),0);
  let p=projectBack(v.h.xy/f.screen.xy,d);
  let local=(p-v.base.xyz)/v.base.w;
  let step=clamp(ceil((-p.z-9.82)*132./36.85),0.,132.);
  let line=4.+step*(40./132.)-.011;
  let slope=dot(p.xz-v.base.xz,v.normal.xz)/max(v.normal.y,.901);
  let floorY=select(v.base.y-slope,line,v.climbing>.5);
  let w=1.-smoothstep(.022,.073,abs(p.y-floorY+.004));
  let weight=w*(1.-smoothstep(37.,68.,distance(p,f.eye.xyz)));
  if(weight<=0.){discard;}
  let s=v.base.w;
  let ground=vec3f(p.x,min(p.y,floorY),p.z);
  let left=block(ground,v.heelL,v.toeL,s,.057);
  let right=block(ground,v.heelR,v.toeR,s,.057);
  let shinL=block(ground,v.heelL,v.shinL,s,.072);
  let shinR=block(ground,v.heelR,v.shinR,s,.072);
  let feet=.859*(left+right)+.366*(shinL+shinR);
  let legs=block(ground,v.shinL,v.shinR,s,.157);
  let body=.163*square(saturate(1.-.784*length(local.xz)))*(1.-smoothstep(.31,.837,local.y));
  let light=exp(-weight*(1.21*feet+1.22*legs+body));
  return vec4f(0.,0.,0.,1.-light);
}

// Ground-facing occlusion from the foot ring and the wider upper mass of
// each vessel, planter, bundle and trunk. A pencil line of dirt follows the
// contact area where the camera cannot see below a base.
struct Area {center:vec4f, sizes:vec4f}
@group(1) @binding(5) var<storage,read> bases:array<Area>;
struct Patch {
  @builtin(position) h:vec4f,
  @location(0) @interpolate(flat) center:vec4f,
  @location(1) @interpolate(flat) sizes:vec4f,
  @location(2) @interpolate(flat) axis:vec2f,
}
@vertex fn footprint(@builtin(instance_index) i:u32,@builtin(vertex_index) k:u32)->Patch{
  let area=bases[i];
  let c=area.center;
  let p=c.xyz;
  var v:Patch;
  v.center=c;v.sizes=area.sizes;
  v.axis=vec2f(1.,0.);
  let range=distance(p,f.eye.xyz);
  if(range>min(53.,19.+c.w*95.)||f.eye.y<p.y-.06){
    v.h=vec4f(0.,0.,-1.,1.);return v;
  }
  let corners=array<vec2f,6>(vec2f(-1.,-1.),vec2f(-1.,1.),vec2f(1.,-1.),vec2f(1.,-1.),vec2f(-1.,1.),vec2f(1.,1.));
  var extent=vec2f(c.w*3.63);
  if(area.sizes.z<.0){
    v.axis=vec2f(cos(area.sizes.w),sin(area.sizes.w));
    extent+=vec2f(area.sizes.x,-area.sizes.z);
  }
  let uv=corners[k]*extent;
  let point=p+vec3f(uv.x*v.axis.x+uv.y*v.axis.y,0.,uv.y*v.axis.x-uv.x*v.axis.y);
  v.h=f.clip*vec4f(point,1.);
  return v;
}
@fragment fn settling(q:Patch)->@location(0) vec4f{
  let depth=textureLoad(sceneDepth,vec2i(q.h.xy),0);
  let p=projectBack(q.h.xy/f.screen.xy,depth);
  let c=q.center;
  let r=c.w;let y=p.y-c.y;
  let diff=p.xz-c.xz;
  var d=dot(diff,diff)/max(.00003,r*r);
  let masonry=q.sizes.z<.0;
  if(masonry){
    // Closest point on an oriented sill or plinth. The height test keeps
    // the footprint off the sides of the column and the bird in front.
    let uv=vec2f(dot(diff,vec2f(q.axis.x,-q.axis.y)),dot(diff,q.axis.yx));
    let gap=max(vec2f(.0),abs(uv)-vec2f(q.sizes.x,-q.sizes.z));
    d=dot(gap,gap)/max(.00003,r*r);
  }
  let fall=1.-smoothstep(.018,.067,abs(y));
  if(d>12.9||fall<.001){discard;}
  let range=distance(f.eye.xyz,p);
  let horizon=min(53.,19.+r*95.);
  let weight=fall*(1.-smoothstep(.71*horizon,horizon,range));
  if(masonry){
    let occlusion=1.131*exp(-6.78*sqrt(d))+.559*exp(-1.49*sqrt(d));
    return vec4f(0.,0.,0.,1.-exp(-q.sizes.y*occlusion*weight));
  }
  let h=q.sizes.x/r;
  let contact=1.67*exp(-1.43*d);
  let bowl=saturate(h*.74)*.54*exp(-.37*d);
  let base=1.-smoothstep(.12,.982,d);
  let density=q.sizes.y*(contact+bowl+.81*base)*weight;
  return vec4f(0.,0.,0.,1.-exp(-density));
}

// The tail of the gait history retains the planted point for each
// recent dust puff. The stamp has a world-space heading, separate heel
// and pad and an unloaded inside arch. It cannot follow a departing leg.
@group(1) @binding(6) var<storage,read> footfalls:array<vec4f>;
@group(1) @binding(7) var streetUse:texture_2d<f32>;
@vertex fn markSole(@builtin(instance_index) i:u32,@builtin(vertex_index) k:u32)->Patch{
  let a=footfalls[i*2u];
  let b=footfalls[i*2u+1u];
  let age=f.eye.w-a.w;
  let range=distance(a.xyz,f.eye.xyz);
  var v:Patch;
  v.center=a;
  v.sizes=b;
  if(abs(b.w)<.001||age<.0||age>5.38||range>15.||f.eye.y<a.y-.032){
    v.h=vec4f(.0,.0,-1.,1.);return v;
  }
  let corners=array<vec2f,6>(vec2f(-1.,-1.),vec2f(-1.,1.),vec2f(1.,-1.),vec2f(1.,-1.),vec2f(-1.,1.),vec2f(1.,1.));
  let side=vec2f(b.y,-b.x);
  let ground=a.xz+b.z*(side*corners[k].x*.132+b.xy*(.072+.217*corners[k].y));
  v.h=f.clip*vec4f(ground.x,a.y,ground.y,1.);
  return v;
}
fn pressurePad(p:vec2f,s:vec2f,width:vec2f,blur:f32)->f32{
  let a=(p-s)/width;
  let extent=dot(a,a);
  return 1.-smoothstep(.11,1.173+blur,extent);
}
@fragment fn wornSole(v:Patch)->@location(0) vec4f{
  let d=textureLoad(sceneDepth,vec2i(v.h.xy),0);
  let p=projectBack(v.h.xy/f.screen.xy,d);
  let record=v.sizes;
  let age=f.eye.w-v.center.w;
  let delta=p-v.center.xyz;
  let dy=1.-smoothstep(.008,.039,abs(delta.y));
  if(dy<=.0||dot(delta,delta)>.114){discard;}
  let range=distance(f.eye.xyz,p);
  let street=textureLoad(streetUse,vec2i((p.xz/1408.+.5)*vec2f(textureDimensions(streetUse))),0);
  let bearing=record.xy;
  let lateral=vec2f(bearing.y,-bearing.x)*sign(record.w);
  let q=vec2f(dot(delta.xz,lateral),dot(delta.xz,bearing))/record.z;
  let clarity=1.-smoothstep(4.61,12.37,range);
  let k=p.xz*89.;
  let dust=(noise(k)-.5)*clarity;
  let chip=noise(.371*k)-.5;
  let mark=q+vec2f(dust,chip)*.009;
  let blur=1.62*(1.-clarity);
  let heel=pressurePad(mark,vec2f(.002,-.014),vec2f(.038,.057),blur);
  let toe=pressurePad(mark,vec2f(.0,.104),vec2f(.056,.044),blur);
  let blade=pressurePad(mark,vec2f(.026,.054),vec2f(.02,.078),blur);
  let thumb=pressurePad(mark,vec2f(-.033,.16),vec2f(.016,.026),blur);
  let pad=pressurePad(mark,vec2f(.009,.15),vec2f(.038,.021),blur);
  let scuff=pressurePad(mark,vec2f(.001,.142),vec2f(.064,.089),blur);
  let load=.87*heel+.591*blade+.91*toe+.723*thumb+.68*pad+.17*scuff;
  // Dry stone retains only a faint broken edge. Damp grit beside the
  // stalls holds pressure longer. The atmosphere's existing puff rises
  // from the same heel strike as this darkening of compacted grains.
  let grit=saturate(.491*street.x+.543*street.w+.267*street.y-.147*street.z+.17*chip);
  let time=smoothstep(.0,.064,age)*(1.-smoothstep(.37+grit,.941+4.39*grit,age));
  let fade=time*(1.-smoothstep(7.83,14.467,range))*dy;
  let imprint=(.077+.307*grit)*abs(record.w);
  let broken=clamp(.87+.71*dust+.52*chip,.17,1.29);
  return vec4f(0.,0.,0.,min(.42,load*broken*fade*imprint));
}
`;async function x2(e,o,a,n,t){const{device:c,shader:r,layout:l,pipelineLayout:s,group:d}=e,u=GPUShaderStage.VERTEX,h=GPUShaderStage.FRAGMENT,f=await r("Pedestrian contact",a+Io+g2),i=[u,"read-only-storage"],p=l("Animated feet",[i,i,i,i,[h,"depth"],i,i,[h,"float"]]),m={operation:"add",srcFactor:"zero",dstFactor:"one-minus-src-alpha"},y=(C,L)=>c.createRenderPipelineAsync({label:"Solid angles at the ground",layout:s(o,p),vertex:{module:f,entryPoint:C},fragment:{module:f,entryPoint:L,targets:[{format:"rgba16float",blend:{color:m,alpha:{operation:"add",srcFactor:"zero",dstFactor:"one"}},writeMask:7}]}}),[x,v,g]=await Promise.all([y("cover","obscurance"),y("footprint","settling"),y("markSole","wornSole")]),{packed:w,submit:b,count:k}=Fd(t.grounding.bases),z=e.buffer("Fixed contacts",w,GPUBufferUsage.STORAGE);let S,q=0,T=0;return{resize({depth:C},L,A){q=L.first,T=L.count,S=d("Feet on the road",p,[n.objects,n.cues,n.pivots,n.bones,C,z,L.phases,A])},draw(C,L,A,j,P){if(!t.company.count&&!k)return;const F=C.beginRenderPass({label:"Foot contact",colorAttachments:[{view:A.color.createView(),loadOp:"load",storeOp:"store"}],...j.mark("Footing")});F.setPipeline(x),F.setBindGroup(0,L),F.setBindGroup(1,S),F.draw(6,t.company.count),F.setPipeline(v),b(P,F),P.y>.9&&P.y<17&&(F.setPipeline(g),F.draw(6,T,0,q)),F.end()}}}const Wn=[{name:"Island",origin:[-1090,-1100,-.6],span:2304,rise:55,grid:[960,28],width:576,slices:15,seed:[416,13]},{name:"Precinct",origin:[-82,-102,-.6],span:206,rise:56,grid:[384,160],width:224,slices:100,seed:[144,68]},{name:"Trade",origin:[124,300,-.6],span:300,rise:46,grid:[576,48],width:288,slices:26,seed:[224,20]},{name:"North",origin:[-466,320,-.6],span:352,rise:74,grid:[544,104],width:336,slices:68,seed:[192,39]}];function y2({origin:[e,o,a],span:n,rise:t},c=1.5){const r=t+2*c,l=n+2*c;return new Float32Array([2/l,0,0,0,0,0,-1/r,0,0,-2/l,0,0,-1-2*(e-c)/l,1+2*(o-c)/l,(a+t+c)/r,1])}const b2=e=>Number(e).toFixed(6),Jl=e=>"vec3f("+e.map(b2).join(",")+")",Ql=Wn.map(({name:e,origin:o,span:a,rise:n})=>"const "+e+"Start="+Jl(o)+`;
const `+e+"Span="+Jl([a,a,n])+`;
`).join(""),ec=({grid:[e,o]})=>e*e*o;async function w2(e,o,a,n,t,c){const{device:r,buffer:l,tex:s,shader:d,layout:u,pipelineLayout:h,group:f,info:i}=e,p=GPUShaderStage.COMPUTE,m=GPUShaderStage.FRAGMENT,y=GPUShaderStage.VERTEX,x=l("Static surface cells",Math.max(...Wn.map(ec))*4,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST),v=(G,I,U,M=3)=>r.createTexture({label:G,size:[I,I,U*M],dimension:"3d",format:"rgba8unorm",usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_SRC}),g=v("Black environment",1,1),w=r.createSampler({minFilter:"linear",magFilter:"linear"}),b=[g,x],[k,z]=await Promise.all([d("Material injection",t+Si+c+Rd),d("Voxel sunlight transport",t+Si+Ud)]),S=u("Surface radiance",[[m,"depth"],[m,"storage"],[m|y,"uniform"]]),C=u("Indirect light probes",[[p,"read-only-storage"],[p,"write-only",{format:"rgba8unorm",viewDimension:"3d"}],[p,"float",{viewDimension:"3d"}],[p,"filtering"],[p,"uniform"]]),L=h(o,a,S),[A,j,...P]=await Promise.all([...[0,1].map(G=>r.createComputePipelineAsync({label:"Diffuse bounce "+(G+1),layout:h(o,C),compute:{module:z,entryPoint:"gather",constants:{iteration:G,samples:G?52:24}}})),...["overhead","east","south"].map(G=>r.createRenderPipelineAsync({label:"Splat "+G,layout:L,vertex:{module:k,entryPoint:G,buffers:n},fragment:{module:k,entryPoint:"inject",targets:[{format:"r8unorm",writeMask:0}]},primitive:{topology:"triangle-list",cullMode:"none"}}))]),F=Wn.map(({name:G,origin:I,grid:[U,M],width:_,slices:O,span:E,rise:W,seed:[H,D]},N)=>{const ae=E/U,Q=new Float32Array([...I,ae,1/E,1/E,1/W,0,U,U,M,N]),ie=l(G+" volume constants",Q,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),$=v(G+" first scattering",H,D),Y=v(G+" sky, bounce, direction",_,O,4),K=f(G+" first bounce",C,[x,$,g,w,ie]),X=f(G+" probe fields",C,[x,Y,$,w,ie]),te=s(G+" voxel coverage scratch",U*2,U*2,"r8unorm"),me=s(G+" side scratch",U*2,M*3,"r8unorm");return b.push(te,me,ie,$),{name:G,rt:te,sideRT:me,final:Y,seeds:K,probes:X,region:ie,bytes:16*_*_*O}});async function B(G,I,U,M,_){for(const[O,{name:E,rt:W,sideRT:H,seeds:D,probes:N,region:ae}]of F.entries()){O&&(I.subset.crop(G,y2(Wn[O]),b),G.clearBuffer(x,0,ec(Wn[O])*4));const Q=f("Static surface volume",S,[U,x,ae]);for(let X=0;X<3;X++){const te=X===0?W:H,me=E+" "+["Top","Across","Along"][X],re=G.beginRenderPass({label:"Voxelise "+me,...M.mark(me),colorAttachments:[{view:te.createView(),loadOp:"clear",storeOp:"discard"}]});re.setPipeline(P[X]),re.setBindGroup(0,I.header),re.setBindGroup(2,Q),I.subset.draw(re),re.end()}G=await _(G,E+" surfaces");const{width:ie,slices:$,seed:[Y,K]}=Wn[O];for(const[X,te,me,re,ge]of[["First bounce",A,D,Y,K],["Gather",j,N,ie,$]]){const be=Math.max(1,Math.floor((te===A?705e3:384e3)/(re*re)));for(let xe=0;xe<ge;xe+=be){e.write(ae,new Float32Array([xe]),28);const ue=G.beginComputePass({label:E+" "+X,...M.mark(E+" "+X)});ue.setPipeline(te),ue.setBindGroup(0,I.header),ue.setBindGroup(1,me),ue.dispatchWorkgroups(re/8,re/8,Math.min(be,ge-xe)),ue.end(),G=await _(G,E+" "+X+" "+xe)}}}return i.probes={zones:Wn,skyHarmonics:9,solarFraction:!0,bytes:F.reduce((O,E)=>O+E.bytes,0),bounces:2},G}function R(){for(const G of b)G.destroy()}return{bake:B,release:R,fields:F.map(G=>G.final)}}const k2=`// Reconstruct the last eight seconds of motion from short pressure
// records. Pack the actual wave slope and elevation in one world atlas.
struct Segment{
  mid:vec2f,dir:vec2f,
  speed:f32,amplitude:f32,age:f32,trail:f32
}
@group(0) @binding(0) var<storage,read> course:array<Segment>;
@group(0) @binding(1) var atlas:texture_2d_array<f32>;
@group(0) @binding(2) var waterFilter:sampler;
struct Hull{
  @builtin(position) p:vec4f,
  @location(0) uv:vec2f,
  @location(1) @interpolate(flat) dir:vec2f,
  @location(2) @interpolate(flat) level:vec4f
}
@vertex fn corner(@builtin(vertex_index) i:u32,@builtin(instance_index) j:u32)->Hull{
  let q=array<vec2f,6>(vec2f(-1.,-1.),vec2f(1.,-1.),vec2f(-1.,1.),vec2f(-1.,1.),vec2f(1.,-1.),vec2f(1.,1.))[i];
  let m=course[j];
  let right=vec2f(m.dir.y,-m.dir.x);
  let world=m.mid+(m.dir*q.y+right*q.x)*(3.67+m.age*1.93);
  if(m.age<0.){
    let p=q*vec2f(6.4,10.48)-vec2f(0.,4.08);
    let local=m.mid+(m.dir*p.y+right*p.x)*m.amplitude;
    return Hull(vec4f(local*vec2f(1.,-1.)/48.,0.,1.),p,m.dir,vec4f(m.amplitude,m.speed,m.trail,-m.age));
  }
  let k=clamp(m.speed*2.5,.0,7.999);
  return Hull(vec4f(world*vec2f(1.,-1.)/48.,0.,1.),q,m.dir,vec4f(9.*m.age+floor(k),fract(k),m.amplitude,m.trail));
}
// Match the same loft as squero.mjs. The upper strakes flare out. The
// keel draws less near each end and the stem runs up out of the water.
// First intersect the skin at tide level, then estimate the pressure
// rise, trough and return wave relative to that intersection.
fn boatCut(p:vec2f,measure:vec4f,speed:f32)->vec2f{
  let lenHalf=measure.x;
  let broad=measure.w>.5;
  let u=abs(p.y);
  let t=min(1.,u/(lenHalf*.963));
  let tt=t*t;
  let free=measure.z+select(select(.544,.622,p.y>.0),.125,broad)*(.227*tt+.773*tt*tt*tt);
  let depth=.328-.14*tt;
  let b=depth/(free+depth);
  let lo=lenHalf*(.95+.05*b);
  let at=min(1.,u/lo);
  let bell=1.-select(.964,.37,broad)*pow(at,select(2.37,3.12,broad));
  let radius=measure.y*bell*(.402+.598*pow(b,.506));
  let v=vec2f(p.x-radius,u-lo);
  let d=length(max(v,vec2f(.0)))+min(.0,max(v.x,v.y));
  let bow=smoothstep(.39,.943,at)*smoothstep(0.,.41,p.y);
  let tail=smoothstep(.536,.995,at)*smoothstep(0.,.55,-p.y);
  let power=.158+.914*bow+.392*tail;
  let curl=exp(-53.*(d-.064)*(d-.064));
  let draw=exp(-21.*(d-.354)*(d-.354));
  let edge=exp(-152.*(d-.026)*(d-.026));
  let second=exp(-19.*(d-.711)*(d-.711));
  let side=exp(-21.*(d-.151)*(d-.151));
  let up=(.044*curl-.021*draw+.0072*second)*power*speed+.0034*edge;
  let air=(.793*curl+.369*side)*power*speed+.048*edge;
  let stream=abs(p.x-.782*measure.y+min(.0,p.y+.91*lo)*.193);
  let trailing=tail*(1.-smoothstep(.892,2.67,-p.y-lo))*exp(-19.*stream*stream);
  return vec2f(up,air+.456*trailing*speed);
}
fn hull(v:Hull)->vec4f{
  let size=v.level.x;
  let beam=v.level.z;
  let speed=clamp(v.level.y,0.,1.518);
  let ticks=floor(v.level.w*.5);
  let code=v.level.w-2.*ticks;
  let lenHalf=select(2.594,.005*ticks,ticks>31.);
  let measure=vec4f(lenHalf,beam,fract(code),floor(code));
  let q=vec2f(abs(v.uv.x),v.uv.y);
  // Keep the spreading wake in metres. Only translate its origin from
  // the old launch's bow to the pressure centre of the current vessel.
  let rise=smoothstep(.018,.913,speed)*min(1.21,speed*1.048);
  let uv=vec2f(q.x/6.4,(q.y-((.858*lenHalf)-2.382)+12.)/16.64);
  let fade=smoothstep(.0,.059,uv.y)*(1.-smoothstep(.896,1.,uv.y));
  var state=textureSampleLevel(atlas,waterFilter,uv,94,0.)*(.758*rise*fade);
  if(q.x<beam+2.03&&abs(q.y+1.09)<lenHalf+2.3){
    let h=boatCut(q,measure,speed);
    let dx=vec2f(.036,.0);
    let across=boatCut(q+dx,measure,speed).x-boatCut(q-dx,measure,speed).x;
    let along=boatCut(q+dx.yx,measure,speed).x-boatCut(q-dx.yx,measure,speed).x;
    state+=vec4f(vec2f(across,along)/.072,h);
  }
  let right=vec2f(v.dir.y,-v.dir.x);
  let slope=right*sign(v.uv.x)*state.x+v.dir*state.y;
  return vec4f(slope*min(1.,.481/max(.01,length(slope))),size*state.z,.935*state.w);
}
@fragment fn pressure(v:Hull)->@location(0) vec4f{
  if(v.level.w>1.5){return hull(v);}
  let st=vec2f(abs(v.uv.x),v.uv.y*.5+.5);
  let layer=i32(v.level.x);
  let a=textureSampleLevel(atlas,waterFilter,st,layer,0.);
  let b=textureSampleLevel(atlas,waterFilter,st,layer+1,0.);
  let s=mix(a,b,v.level.y)*v.level.z;
  let side=vec2f(v.dir.y,-v.dir.x);
  let gradient=side*sign(v.uv.x)*s.x+v.dir*s.y;
  // The centres of the stored pressure segments are also historical
  // stern positions. Accumulate two streaks of air along this actual
  // track. Their width expands as the vortices lose energy. Integrate a
  // full segment in the travel direction so faster boats leave no gaps.
  var air=.0;
  if(v.level.w>.5){
    let age=floor(v.level.x*(1./9.));
    let t=age+.5;
    let speed=.4*(v.level.x-9.*age+v.level.y);
    let local=vec2f(abs(v.uv.x),v.uv.y)*(3.67+age*1.93);
    let arm=.281+.131*t;
    let width=.124+.056*t;
    let u=(local.x-arm)/width;
    let halfRun=.4*speed;
    let w=local.y/(.104+1.07*halfRun);
    let spread=exp(-.51*u*u-.71*w*w);
    let amount=.714*speed/(.229+speed);
    air=amount*v.level.z*28.37*exp(-.293*t)*spread;
  }
  return vec4f(gradient,s.z,air);
}
`,{min:Cs,max:ba,hypot:z2,sin:as,cos:os,abs:Yn,round:js}=Math,tc=86;function S2(e,o){const a=e.log??=new Float64Array(tc*3),n=e.latest??0;if(e.logged&&Yn(a[n]-o)<.096)return;!e.logged||o-a[n]>.229||o<a[n]?(e.latest=0,e.logged=1):(e.latest=(n+3)%a.length,e.logged=Cs(tc,e.logged+1));const t=e.latest;a[t]=o,a[t+1]=e.delay,a[t+2]=e.moving*(1-(e.drift||0))}const tn={};function T2(e,o,a,n,t,c){const r=e.log;let l=e.latest,s=o,d=e.delay,u=e.moving*(1-(e.drift||0)),h=e.logged;if(ba(Yn(e.x-a),Yn(e.z-n))<74){let f=c++*8;t[f++]=e.x-a,t[f++]=e.z-n,t[f++]=as(e.angle),t[f++]=os(e.angle),t[f++]=e.speed*u*.49,t[f++]=e.size;const i=e.length&&e.width&&e.deck,p=e.class%6===3||e.class%6===4;t[f++]=i?-(2*js(e.length*100/e.size)+(p?1:0)+Cs(.992,e.deck/e.size)):-2,t[f]=e.width?.5*e.width/e.size:Bd(e.kind)}if(e.moored)return c;tn.lane=e.lane,tn.speed=e.speed,tn.phase=e.phase,tn.radius=e.radius;for(let f=0;f<10;f++){const i=o-.8*(f+.5);for(;h>1&&i<r[l];)s=r[l],d=r[l+1],u=r[l+2],l=l?l-3:r.length-3,h--;const p=Cs(1,ba(0,(i-r[l])/ba(.001,s-r[l]))),m=r[l+1]+(d-r[l+1])*p,y=r[l+2]+(u-r[l+2])*p;ao(tn,i-m);const x=tn.x-a,v=tn.z-n,g=ba(Yn(x),Yn(v)),w=9+1.93*f;if(g>48+w||y<.03)continue;const b=(1-Ce(39+w,48+w,g))*e.size*y,k=tn.a+.012*as(i*1.32+e.seed),z=as(k),S=os(k);for(let q=0;q<2;q++){const T=e.length?(q?-.421:.398)*e.length:(q?-2.358:2.225)*e.size,C=tn.spin*y+.01584*os(i*1.32+e.seed),L=z*y*e.speed+T*S*C,A=S*y*e.speed-T*z*C,j=ba(.001,z2(L,A));let P=c++*8;t[P++]=x+T*z,t[P++]=v+T*S,t[P++]=L/j,t[P++]=A/j,t[P++]=j,t[P++]=b*(q?.037:.053)*(1-.99*Ce(5.5,9.91,f)),t[P++]=f,t[P]=q}}return c}async function q2(e,o){const{device:a,buffer:n,tex:t,layout:c,group:r,pipelineLayout:l,shader:s}=e,d=GPUShaderStage.COMPUTE,u=GPUShaderStage.VERTEX,h=GPUShaderStage.FRAGMENT,f=n("Radial pressure response",Md(),GPUBufferUsage.STORAGE),i=a.createTexture({label:"Wake packets",format:"rgba16float",size:[128,256,95],usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),p=c("Integrate pressure",[[d,"read-only-storage"],[d,"write-only",{format:"rgba16float",viewDimension:"2d-array"}]]),m=r("Hydrodynamic lookup",p,[f,i]),y={operation:"add",srcFactor:"one",dstFactor:"one"},x=c("Waves",[[u,"read-only-storage"],[h,"float",{viewDimension:"2d-array"}],[h,"filtering"]]),[v,g]=await Promise.all([s("Hull interaction",k2),s("Dispersive gravity waves",Gd)]),[w,b]=await Promise.all([a.createRenderPipelineAsync({label:"Bow and stern",layout:l(x),vertex:{module:v,entryPoint:"corner"},fragment:{module:v,entryPoint:"pressure",targets:[{format:"rgba16float",blend:{color:y,alpha:y}}]}}),a.createComputePipelineAsync({label:"Integrate a translating pressure patch",layout:l(p),compute:{module:g,entryPoint:"integrate"}})]),k=new Float32Array(Math.max(1,o.length)*21*8),z=n("Eight seconds of shipping",k.byteLength,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST),S=r("Canoe trajectories",x,[z,i,a.createSampler({minFilter:"linear",magFilter:"linear"})]),q=t("Gravity wave height and gradients",1536,1536,"rgba16float",GPUTextureUsage.COPY_SRC),T=q.createView();let C=!0;const L={count:0};function A(j,P,F,B,R,G=o){const I=js(P.x*8)/8,U=js(P.z*8)/8;if(C){const O=j.beginComputePass({label:"Response to moving pressure",...R.mark("Gravity LUT")});O.setPipeline(b),O.setBindGroup(0,m),O.dispatchWorkgroups(16,32,95),O.end(),C=!1}let M=0;if(P.y<93&&B>0)for(const O of G)O.wreck||ba(Yn(O.x-I),Yn(O.z-U))>109||(S2(O,F),M=T2(O,F,I,U,k,M));M&&e.write(z,k.subarray(0,8*M));const _=j.beginRenderPass({label:"Gravity waves",colorAttachments:[{view:T,loadOp:"clear",storeOp:"store",clearValue:[0,0,0,0]}],...R.mark("Wakes")});M&&(_.setPipeline(w),_.setBindGroup(0,S),_.draw(6,M)),_.end(),L.count=M}return{map:q,view:T,step:A,stats:L}}const{max:Zn,min:on,cos:sr,sin:co,hypot:fo,floor:Fs}=Math;function A2(e,o,a){if(!(a<=0||!e.leaps?.length))for(const n of e.leaps)for(let t=0;t<2;t++){const c=t*n.flight,r=e.elapsed-n.at-c,l=t?.092:.066;if(r<=0||r-a>=l)continue;const s=Zn(0,r-a),d=on(r,l),u=(d-s)/a*(1-Ce(0,l,.5*(s+d)))*(n.length/.35);o.push({kind:"fish",side:0,width:.088+.6*d,fromX:n.x+n.vx*(c+.57*s),fromZ:n.z+n.vz*(c+.57*s),x:n.x+n.vx*(c+.57*d),z:n.z+n.vz*(c+.57*d),amplitude:u*(t?1.317:.961),foam:u*(t?.447:.324)})}}function P2(e,o,a,n,t,c){const r=ot(24223+t.id*73867+t.i*1993);let l=0;for(let s=0;s<2;s++){const d=s*t.flight;for(let u=0;u<(s?32:24);u++){const h=r()*6.2831853,f=.214+.918*r(),i=.068*r(),p=d+(i-.034)*.83,m=(s?1.36:1.81)*(.327+.739*r())*(t.vy/2.5),y=(s?.39:.213)*r();let x=o+(n+l++)%a*12;e[x++]=t.x+p*t.vx+.054*co(h),e[x++]=.021+.033*r(),e[x++]=t.z+p*t.vz+.054*sr(h),e[x++]=c+d+i-.027,e[x++]=t.vx*y+f*co(h),e[x++]=m,e[x++]=t.vz*y+f*sr(h),e[x++]=m*.204+.063,e[x++]=.00193+.00647*r()**2,e[x++]=.48+.441*r(),e[x++]=r(),e[x]=0}}return l}function L2(e,o,a){if(!(!a||!e.moments?.length))for(let n=e.moments.length-1;n>=0;n--){const t=e.moments[n],c=e.elapsed-t.at;if(c>.51)break;if(c<0||t.kind!=="plunge"&&t.kind!=="breach")continue;const r=t.kind==="plunge",l=r?.218:.346;if(c-a>l)continue;const s=.59+.41*t.force,d=Zn(.01,fo(t.vx,t.vz)),u=t.vx/d,h=t.vz/d,f=Zn(0,c-a),i=on(l,c),p=g=>d*(r?.29:.45)*(1-Math.exp(-7*g))/7,m=p(f),y=p(i),x=s*(1-Ce(l*.19,l,i)),v=(g,w,b,k,z,S)=>{o.push({kind:t.kind,side:S,width:g,amplitude:w*x,foam:b*x,x:t.x+u*y-h*z,z:t.z+h*y+u*z,fromX:t.x+u*m-h*k,fromZ:t.z+h*m+u*k})};v(.286+.934*i,r?4.73:5.23,1,0,0,0);for(const g of[-1,1])v(.128+.41*i,r?2.71:3.52,.76,g*(.179+2.78*f),g*(.179+2.78*i),g*.354)}}function C2(e,o,a,n,t,c){const r=ot(1943+t.id*63193);let l=0;const s=(g,w,b,k,z,S,q,T,C,L,A,j)=>{let P=o+(n+l++)%a*12;e[P++]=g,e[P++]=w,e[P++]=b,e[P++]=c+k,e[P++]=z,e[P++]=S,e[P++]=q,e[P++]=T,e[P++]=C,e[P++]=L,e[P++]=A,e[P]=j},d=t.kind==="plunge",u=Zn(.1,fo(t.vx,t.vz)),h=t.vx/u,f=t.vz/u,i=.641+.359*t.force,p=r();for(let g=0;g<3;g++)for(let w=0;w<72;w++)s(t.x,.005,t.z,-.027,h,i*(d?1.056:1.543),f,.62,w,g,p,-3);const m=d?796:1316;let y=0;const x=d?0:on(1,Zn(0,t.vy)*.081),v=d?22:42;for(let g=0;g<v;g++){const w=g%2?1:-1,b=r(),k=r(),z=r(),S=r(),q=.393*k-.191,T=w*(.056+.154*b),C=t.x+h*q-f*T,L=t.z+f*q+h*T,A=w*(.819+4.147*b),j=u*(d?.04+.209*k:.14+.473*k),P=i*(d?1.6+4.23*z:2.58+(2.19+5.21*x)*z),F=(d?-.019:-.032)+.028*r()+.053*r()**4,B=.042+.084*r()**1.14;for(let R=0;R<7;R++,y++)s(C,.019,L,F,h*j-f*A,P,f*j+h*A,.278,R,B,S,-4);for(let R=0;R<7;R++,y++){const G=.917+.317*r();s(C+B*(r()-.5),.018,L+B*(r()-.5),F+.012*(r()-.5),(h*j-f*A)*G+.817*(r()-.5),P*G+.643*(r()-.5),(f*j+h*A)*G+.817*(r()-.5),on(1.23,P*.216+.104),.00131+.00337*r()**2,.764+.221*r(),r(),0)}}for(;y<m;){const g=on(m-y,4+Fs(r()*15)),w=r()>.5?1:-1,b=r(),k=w*(.094+.198*b),z=r(),S=.453*z-.268,q=r(),T=.57*co(19.67*b+p)+.43*sr(13.71*S+4.38*w+p),C=u*(d?.043+.287*z:.096+.842*z**1.34),L=w*(1.14+4.69*b+.319*r()+.537*T),A=i*(d?1.31+4.37*q**1.71:2.08+(.78+.229*T)*q*(3.35+5.27*x)),j=r()*.134+.031,P=.021*r()-.031+.084*r()**3,F=.362+.638*r();for(let B=0;B<g;B++,y++){const R=(B+.336+.387*r())/g,G=j*(.381+R),I=k+G*(r()-.5),U=S+.029*R+(r()-.5)*G,M=t.x+h*U-f*I,_=t.z+f*U+h*I,O=L*(.37+.818*R)+.77*(r()-.5),E=C*(.691+.491*R)+.947*(r()-.5),W=A*(.417+.832*R)+.91*(r()-.5),H=P+.029*(1-R)+.013*(r()-.5),D=y%8===0&&W<7.7,N=D?.039+.086*r():.00106+(.00263+.00493*F)*r()**2.36,ae=D?.089+.051*F:.586+.391*r(),Q=D?.247:on(1.23,W*.196+.139);s(M,.013+.034*r(),_,H,h*E-f*O,W,f*E+h*O,Q,N,ae,r(),D?-2:0)}}if(d)for(let g=0;g<327;g++){const w=r()*6.2831853,b=.054+.384*r(),k=2.6+6.38*r(),z=1.17+u*.61*r(),S=(r()-.5)*4.1;s(t.x+b*co(w),-.025-r()*.21,t.z+b*sr(w),r()*.099-.012,h*z-f*S,-k,f*z+h*S,.396+r()*.487,.002+.022*r()**3,.429+.517*r(),r(),7)}return l}const j2=[[57,0,.083,-.297],[6,-.444,.034,-.141],[31,.444,.034,-.141]];function F2(){const e=new Float64Array(9);let o=-1,a=-1;return function(t,c,r,l,s,d,u,h){if(!h||u<=0||u>.117||!s.plunge||s.vy<1.42||s.p.y<-1.24||s.p.y>.81)return u!==0&&(o=-1),0;const f=d-o,i=o>=0&&f>0&&f<.131&&Math.abs(s.elapsed-a-f)<.008;o=d,a=s.elapsed;let p=0;for(let m=0;m<3;m++){const[y,x,v,g]=j2[m],w=y*16,b=h[w]*x+h[w+4]*v+h[w+8]*g+h[w+12],k=h[w+1]*x+h[w+5]*v+h[w+9]*g+h[w+13],z=h[w+2]*x+h[w+6]*v+h[w+10]*g+h[w+14],S=e[3*m],q=e[3*m+1],T=e[3*m+2];e[3*m]=b,e[3*m+1]=k,e[3*m+2]=z;const C=-.021;if(!i||q>=C||k<C||k-q<.001||k-q>2.9)continue;const L=(k-C)/(k-q),A=(b-S)/f,j=(k-q)/f,P=(z-T)/f,F=fo(A,P);if(j<1.32||F>51||F<.413)continue;let B=s.lastPlunge;if(!B&&s.moments){for(let G=s.moments.length-1;G>=0;G--)if(s.moments[G].kind==="plunge"){B=s.moments[G];break}}const R={x:b+(S-b)*L,z:z+(T-z)*L,when:d-f*L,vx:A,vy:on(17,j),vz:P,side:m===0?0:m===1?-1:1,id:B?.id||0};p+=R2(t,c,r,l+p,R)}return p}}function R2(e,o,a,n,t){const{x:c,z:r,when:l,vx:s,vy:d,vz:u,side:h,id:f}=t,i=ot(73397+f*78729+17449*h),p=fo(s,u),m=s/p,y=u/p,x=on(1,d*.104);let v=0;function g(b,k,z,S,q,T,C,L,A,j,P){let F=o+(n+v++)%a*12;e[F++]=b,e[F++]=.013,e[F++]=k,e[F++]=l+z,e[F++]=m*S-y*q,e[F++]=T,e[F++]=y*S+m*q,e[F++]=C,e[F++]=L,e[F++]=A,e[F++]=j,e[F]=P}const w=h?15:11;for(let b=0;b<w;b++){const k=h||(b%2===0?-1:1),z=i(),S=h?(i()-.467)*.151:.007+.107*i(),q=h?k*(z-.46)*.324:k*(.036+.081*z),T=c+S*m-q*y,C=r+S*y+q*m,L=(h?.268+.511*i():.58+.321*i())*p,A=k*(1.03+z*4.28)*(.38+.619*x),j=(.236+.323*i())*d,P=-.011+.023*i()**2,F=.037+.067*i(),B=i();for(let R=0;R<7;R++)g(T,C,P,L,A,j,.266,R,F,B,-4);for(let R=0;R<10;R++){const G=.657+.691*i(),I=R===0,U=I?.039+.061*i():.00127+.00486*i()**2.51,M=I?.123:.617+.379*i();g(T+(i()-.5)*F,C+(i()-.5)*F,P-.006+.019*i(),L*G+1.17*(i()-.5),A*G+1.12*(i()-.5),j*G+.76*(i()-.5),I?.169:on(.746,.163+.166*j),U,M*x,i(),I?-2:0)}}return v}function U2(e,o,a,n,t,c,r,l){if(r<=0||r>.17||!t.plunge&&!t.breach)return 0;const s=90,d=Fs(t.elapsed*s+1e-6),u=Fs((t.elapsed-r)*s+1e-6);let h=0;const f=Zn(.1,fo(t.vx,t.vz)),i=t.vx/f,p=t.vz/f,m=t.depth>.033,y=t.breach||0,x=m?11:y>.079?Math.ceil(8*y*y):0;if(!x)return 0;for(let v=u+1;v<=d;v++){const g=ot(28921+v*211);for(let w=0;w<x;w++){const b=w%2?1:-1,k=Zn(0,t.elapsed-v/s+g()/s),z=(t.elapsed-k)*7,S=m&&w===0,q=l?.[w%2],T=b*(.118+.252*g()),C=b*(.53+2.43*g()),L=m?.14+.26*g():.43+.514*g(),A=q&&!m?.756+.233*g():0,j=t.p.x-i*(.146+.259*g())-p*T,P=t.p.z-p*(.146+.259*g())+i*T;let F=j,B=t.p.y+(g()-.5)*.142,R=P;A&&(F+=(q.x-F)*A,B+=(q.y-B)*A,R+=(q.z-R)*A);let G=o+(n+h++)%a*12;e[G++]=F-t.vx*k,e[G++]=B-t.vy*k,e[G++]=R-t.vz*k,e[G++]=c-k,e[G++]=t.vx*L-p*C,e[G++]=t.vy*L+(m?.31+g()*.75:-1.27+2.13*g()+.74*co(z)),e[G++]=t.vz*L+i*C,e[G++]=m?.336+.41*g():.29+.537*g(),e[G++]=S?.016+.033*g():.00167+(m?.0124:.0062)*g()**2,e[G++]=S?.285:.43+.496*g(),e[G++]=g(),e[G]=m?7:0}}return h}const Rs=_s(0,6)+Ks+`
@group(0) @binding(10) var coast:texture_2d<f32>;
@group(0) @binding(11) var shipping:texture_2d<f32>;
${Xs()}
fn waves(xz:vec2f,range:f32)->vec4f{
  let wind=freeWave(xz,range);
  let tide=pierWave(xz,range);
  return vec4f(wind.xyz+tide.xyz,wind.w+(1.-wind.w)*tide.w);
}
fn freeWave(xz:vec2f,range:f32)->vec4f{
  let water=lakeSurface(xz,range);
  if(range>89.||f.probes.z<.001){return water;}
  let wake=pressureAt(xz,range,floor(f.focus.xz*8.+.5)*.125);
  let crest=max(0.,wake.w*f.probes.w);
  var wave=water.xyz+f.probes.z*wake.xyz;
  var foam=water.w;
  if(crest>.019){
    let u=xz*lakeGrid.w;
    let curls=textureSampleLevel(lakeWind,lakeSampler,u*6.39+xz*.138,0.);
    let rips=textureSampleLevel(lakeWind,lakeSampler,u*27.18+curls.xy*.261,0.);
    let lace=smoothstep(.02,.71,curls.w*16.1+rips.w*21.+.205);
    let froth=saturate((crest-.065)*1.348)*(.211+.789*lace);
    foam=foam+(1.-foam)*froth;
    wave=vec3f(wave.xy+crest*(curls.xy*2.15+rips.xy*3.39),wave.z);
  }
  return vec4f(wave,foam);
}
fn bank(xz:vec2f)->vec2f{
  let shores=textureSampleLevel(coast,envFilter,xz/6144.+.5,0.).rg;
  let distance=shores.r*15.-1.;
  return mix(vec2f(distance,shores.g),vec2f(14.,0.),smoothstep(3056.,3072.,max(abs(xz.x),abs(xz.y))));
}
fn windExposure(distance:f32)->f32{
  return fetchAt(distance,f.lake.w);
}
fn surfaceSample(xz:vec2f)->vec4f{
  let range=distance(f.focus.xyz,vec3f(xz.x,0.,xz.y));
  if(range>=87.){return vec4f(0.);}
  let wave=waves(xz,range);
  let wind=windExposure(bank(xz).x)*(1.-smoothstep(31.,87.,range));
  return vec4f(wave.xyz*wind,wave.w);
}`,{sin:M2,cos:G2,abs:Uo,min:B2}=Math;function I2(e){const n=new Uint32Array(435840);for(let c=0,r=0;c<227;c++)for(let l=0;l<320;l++){const s=c*320+l,d=c*320+(l+1)%320;n[r++]=s,n[r++]=s+320,n[r++]=d,n[r++]=d,n[r++]=s+320,n[r++]=d+320}const t=e.buffer("Displaced lake rings",n,GPUBufferUsage.INDEX);return c=>{c.setIndexBuffer(t,"uint32"),c.drawIndexed(n.length)}}async function E2(e,o,a,n,t=1){const c=Math.min(1,Math.max(0,(t-.19)/.38)),r=c*c*(3-2*c),l=await Id(e.device,{waveRms:.0027+.0101*r,windSpeed:2.61+.19*r,windScale:.109+.891*r}),s=I2(e),d=Vd(),u=[],h=new Float32Array(8);let f=-1;function i(x){const v=o.palette,g={x:0,y:1/0,z:0};for(let w=0;w<7;w++){const[b,k,z]=n[7*x+w],S=16*(19+x*25+w),q=v[S+1]*b+v[S+5]*k+v[S+9]*z+v[S+13];q>=g.y||(g.x=v[S]*b+v[S+4]*k+v[S+8]*z+v[S+12],g.y=q,g.z=v[S+2]*b+v[S+6]*k+v[S+10]*z+v[S+14])}return g}const p=[];function m(x,v,g){const w=v<f-1e-4||v>f+.21;w&&(u.length=0,f=-1),l.prepare(x,v,w,g)}function y(x,v,g,w,b,k,z){const{x:S,z:q}=w.position;if(p.length=0,b.p.y<2.24&&b.p.y>-.281){const T=n?4:2;for(let C=0;C<T;C++){const L=C>1,A=L?b.manual&&o.vanes?o.vanes[C-2]:i(C-2):o.talons[C],j=u[C]||A;if(v>0&&B2(A.y,j.y)<.133&&Uo(A.x-j.x)<6&&Uo(A.z-j.z)<6){const P={x:A.x,y:A.y,z:A.z,kind:L?"wing":"talon",side:(C%2?1:-1)*(L?3.2:1.08),width:L?.084:.055,amplitude:L?.746:1.07,fromX:j.x,fromZ:j.z,fromY:j.y,foam:L?.213:.122+.248*b.skim};h[2*C]=j.y,h[2*C+1]=A.y,p.push(P)}u[C]={x:A.x,y:A.y,z:A.z}}}else u.length=0;Ed(b,o,v,p),L2(b,p,v),_d(b,p,v),A2(b,p,v),Od(b,p,v),Dd(b,p,v),Wd(b,p,v);for(const T of b.replay?.boats??a.boats){if(T.wreck||Uo(S-T.x)>21||Uo(q-T.z)>21)continue;const C=M2(T.angle),L=G2(T.angle),A=T.size,j=T.length?.38*T.length:1.98*A,P=T.length?.41*T.length:2.28*A,F=T.x+C*j,B=T.z+L*j,R=(T.moving??1)*(1-(T.drift||0)),G=T.lastWaveTime,I=G===f&&f>=0&&g>G&&v>0&&R>.06;I&&(p.push({x:F,z:B,kind:"canoe",fromX:T.bowX,fromZ:T.bowZ,width:T.width?.36*T.width:.42*A,amplitude:1.08*R,foam:.21*R}),p.push({x:T.x-C*P,z:T.z-L*P,kind:"canoe",fromX:T.sternX,fromZ:T.sternZ,width:T.width?.32*T.width:.37*A,amplitude:.88*R,foam:.29*R})),I&&!T.response?.unseat&&(p.push({x:T.x,z:T.z,kind:"paddle",side:T.id+16+(T.scull?16384:0),width:.149,amplitude:R,foam:0}),T.scull&&p.push({x:T.x,z:T.z,kind:"paddle",side:T.id+16+32768,width:.149,amplitude:R,foam:0})),T.bowX=F,T.bowZ=B,T.sternX=T.x-C*P,T.sternZ=T.z-L*P,T.lastWaveTime=g}$d(p,b,v),d(b,u,v,f<0||g<=f||g-f>.12,p),Ih(a.plan,g,w.position,p),f=g,l.update(x,v,g,S,q,p,k,(...T)=>z(...T,h))}return{water:l,draw:s,prepare:m,update:y,sources:p}}function _2(e,o=3072){const a=new Uint8Array(o*o*2),n=o/1536,t=o/2,c=14;for(let r=0;r<a.length;r+=2)a[r]=255;for(const[r,l,s,d,u]of e){const h=r*n+t-.5,f=l*n+t-.5,i=s*.5*n,p=d*.5*n,m=Math.max(0,Math.floor(h-i-c*n)),y=Math.min(o,Math.ceil(h+i+c*n)),x=Math.max(0,Math.floor(f-p-c*n)),v=Math.min(o,Math.ceil(f+p+c*n));for(let g=x;g<v;g++){const w=Math.abs(g-f)-p;for(let b=m;b<y;b++){const k=Math.abs(b-h)-i,z=(k>0&&w>0?Math.sqrt(k*k+w*w):Math.max(k,w))/n,S=Math.max(0,Math.round((z+1)*17)),q=(g*o+b)*2;a[q]>S&&(a[q]=S,a[q+1]=u?255:0)}}}return a}function O2({device:e,tex:o},a){const n=a.banks?6144:3072,t=a.banks??_2(a.islands,n),c=o("Shorelines",n,n,"rg8unorm",GPUTextureUsage.COPY_DST,1,a.ebb?2:1);return e.queue.writeTexture({texture:c},t,{bytesPerRow:2*n},[n,n]),a.ebb&&(e.queue.writeTexture({texture:c,mipLevel:1},a.ebb,{bytesPerRow:3584},[1792,1152]),a.ebb=null),c}const D2=`// A pair of RGBA32U targets stays within the portable 32-byte combined
// attachment limit. Keep the z-buffer at full precision. Evaluate the
// real texture gradients, normal maps, strands and cutouts in the geometry
// pass, then run one of three smaller lighting programs per visible sample.
struct SurfaceRecord {
  @location(0) coat:vec4u,
  @location(1) motion:vec4u,
}
fn octFold(q:vec2f)->vec2f{
  return (1.-abs(q.yx))*select(vec2f(-1.),vec2f(1.),q>=vec2f(0.));
}
// The native packed signed conversion returned zero in the geometric
// normal channel on Metal in this multi-target fragment. Explicit
// rounding produces the same signed octahedral representation for all
// directions, including the two sides of the fold at the lower pole.
fn axisBits(n:vec3f)->u32{
  let p=n.xy/max(1e-9,dot(abs(n),vec3f(1.)));
  let oct=select(octFold(p),p,n.z>=0.);
  let v=bitcast<vec2u>(vec2i(round(clamp(oct,vec2f(-1.),vec2f(1.))*32767.)));
  return (v.x&65535u)|(v.y<<16u);
}
fn unpackAxis(bits:u32)->vec3f{
  let q=unpack2x16snorm(bits);
  let z=1.-abs(q.x)-abs(q.y);
  return unit(vec3f(select(octFold(q),q,z>=0.),z));
}
// Allocate more code values to dark reflectances. These are material
// colours before direct illumination. Bright glints remain floating point.
fn coatBits(q:vec3f)->u32{
  let lo=vec3f(2047.,2047.,1023.);
  let value=vec3u(round(sqrt(clamp(q*.25,vec3f(0.),vec3f(1.)))*lo));
  return value.x|(value.y<<11u)|(value.z<<22u);
}
fn unpackCoat(bits:u32)->vec3f{
  let q=vec3f(vec3u(bits&2047u,(bits>>11u)&2047u,bits>>22u))/vec3f(2047.,2047.,1023.);
  return 4.*q*q;
}
@fragment fn atlasPaint(v:VS)->SurfaceRecord{
  let m=materialAt(v,gradients(v));
  let id=v.flags.x;let mode=v.flags.y&65535u;
  let kind=lightFamily(id,mode,v.uv);
  // The high modes encode a surface override on the mesh. materialAt
  // has resolved it into id already. Store these as ordinary static
  // surfaces so a paving code cannot spill into the lighting family.
  let entry=(id+1u)|(select(mode,0u,mode>=32u)<<7u)|(kind<<12u);
  let ao=u32(round(saturate(m.ao)*511.));
  // Approximate the distribution of normals inside a pixel before
  // quantization. Geometric variation belongs to the actual surface,
  // not the normal map. Remove it from the additional roughness.
  let slope=m.perturbed-m.n;
  let horizontal=dpdxFine(slope);
  let vertical=dpdyFine(slope);
  let angular=.0833333*(dot(horizontal,horizontal)+dot(vertical,vertical));
  let aa=sqrt(sqrt(square(square(m.rough))+min(.031,angular*1.343)));
  let resolved=select(aa,m.rough,mode==1u||kind!=0u);
  let rough=u32(round(saturate(resolved)*511.));
  let flag=entry|(ao<<14u)|(rough<<23u);
  let ng=axisBits(m.n);
  var lightAxis=axisBits(m.perturbed);
  var pigment=coatBits(m.pigment);
  // The final velocity buffer uses fp16 for each component. Convert once.
  let delta=ndcToUv(v.prior.xy/max(.0001,v.prior.w))-v.h.xy/f.screen.xy;
  let travel=pack2x16float(delta);
  var depth=pack2x16float(vec2f(v.prior.w,0.));
  if(id>=17u&&id<=20u){
    // These lanes are shared with feather cover and film on the bird.
    depth|=pack4x8unorm(vec4f(0.,0.,m.fibre.xy));
  }
  var texel=pack2x16float(v.uv);
  var along=axisBits(select(m.b,m.t,id==52u));
  if(kind==1u){
    if(id==36u){
      // The corneal surface uses the original, non-orthogonal chart basis.
      pigment=axisBits(m.t);
      depth=pack2x16float(vec2f(v.prior.w,m.fibre.w));
    }else{
      // Keep the tapered shaft and thin annuli between atlas cells. The
      // web axes here have already been fitted to the bent feather.
      let hand=select(0u,1u,dot(cross(m.perturbed,m.b),m.t)<0.);
      let cover=u32(round(saturate(m.fibre.w)*255.));
      let film=u32(round(saturate(v.prior.z)*127.));
      depth=depth|(cover<<16u)|(film<<24u)|(hand<<31u);
      texel=pack2x16unorm(v.uv);
    }
  }else if(kind==2u){
    // A mountain chart covers kilometres. Give both coordinates 32 bits.
    lightAxis=bitcast<u32>(v.uv.x);
    along=bitcast<u32>(v.uv.y);
    pigment=pack2x16float(m.pigment.xy);
    texel=pack2x16float(vec2f(m.pigment.z,0.));
  }else if(id==9u||id==26u){
    texel=pack2x16unorm(v.uv);
  }
  return SurfaceRecord(vec4u(flag,ng,lightAxis,pigment),vec4u(travel,depth,texel,along));
}
@group(3) @binding(0) var coats:texture_2d_array<u32>;
@group(3) @binding(1) var frontDepth:texture_depth_2d;
struct ExposedSample {
  v:VS, m:Coating, delta:vec2f,
}
fn unpackSample(h:vec4f,kind:u32)->ExposedSample{
  let xy=vec2i(h.xy);
  let a=textureLoad(coats,xy,0,0);
  if(a.x==0u||((a.x>>12u)&3u)!=kind){discard;}
  let b=textureLoad(coats,xy,1,0);
  let z=textureLoad(frontDepth,xy,0);
  let p=projectBack(h.xy/f.screen.xy,z);
  let id=(a.x&127u)-1u;
  let mode=(a.x>>7u)&31u;
  let ao=f32((a.x>>14u)&511u)/511.;
  let rough=f32(a.x>>23u)/511.;
  let n=unpackAxis(a.y);
  var perturbed=unpackAxis(a.z);
  var pigment=unpackCoat(a.w);
  var texel=unpack2x16float(b.z);
  var tangent=unpackAxis(b.w);
  var side=tangent;
  var film=.0;
  var web=.0;
  if(kind==1u){
    if(id==36u){
      side=unpackAxis(a.w);
      web=unpack2x16float(b.y).y;
    }else{
      texel=unpack2x16unorm(b.z);
      web=f32((b.y>>16u)&255u)/255.;
      film=f32((b.y>>24u)&127u)/127.;
      side=unit(cross(perturbed,tangent))*select(1.,-1.,(b.y>>31u)!=0u);
    }
  }else if(kind==2u){
    pigment=vec3f(unpack2x16float(a.w),unpack2x16float(b.z).x);
    texel=vec2f(bitcast<f32>(a.z),bitcast<f32>(b.w));
    perturbed=n;
  }else if(id==9u||id==26u){
    texel=unpack2x16unorm(b.z);
  }
  shadowPixel=h.xy;
  let prior=vec4f(0.,0.,film,unpack2x16float(b.y&65535u).x);
  let v=VS(vec4f(h.xy,z,1.),p,n,texel,pigment,vec2u(id,mode),prior,vec4f(0.));
  let skin=select(vec2f(.0),unpack4x8unorm(b.y).zw,id>=17u&&id<=20u);
  let m=Coating(pigment,rough,ao,n,perturbed,tangent,side,vec4f(skin,0.,web));
  return ExposedSample(v,m,unpack2x16float(b.x));
}
@fragment fn lightTown(v:Screen)->OpaqueResult{
  let q=unpackSample(v.h,0u);
  let c=townLight(q.v,q.m);
  return composeSurface(q.v,c,q.delta);
}
@fragment fn lightWing(v:Screen)->OpaqueResult{
  let q=unpackSample(v.h,1u);
  let c=avianLight(q.v,q.m);
  return composeSurface(q.v,c,q.delta);
}
@fragment fn lightHills(v:Screen)->OpaqueResult{
  let q=unpackSample(v.h,2u);
  let c=highlandLight(q.v,q.m);
  return composeSurface(q.v,c,q.delta);
}
@fragment fn mirrorTown(v:Screen)->@location(0) vec4f{
  let q=unpackSample(v.h,0u);
  return vec4f(townLight(q.v,q.m),1.);
}
@fragment fn mirrorWing(v:Screen)->@location(0) vec4f{
  let q=unpackSample(v.h,1u);
  return vec4f(avianLight(q.v,q.m),1.);
}
@fragment fn mirrorHills(v:Screen)->@location(0) vec4f{
  let q=unpackSample(v.h,2u);
  return vec4f(highlandLight(q.v,q.m),1.);
}
`,W2=`// Cull object spheres and classify LOD per view. Every mesh owns a prefix
// of the visibility list. firstInstance points into that prefix.
struct Frustum {
  clip:mat4x4f,
  plane:array<vec4f,6>,
  eye:vec4f,      // xyz, detail bias
  settings:vec4f, // pass mask, limit, count, occlusion
  scale:vec4f,
  strain:vec4f,
  receivers:array<vec4f,12>,
  pages:vec4f,
}
struct Bounds {
  sphere:vec4f,
  limits:vec4f,   // closest, furthest, model ID, view mask
}
struct Indirect {
  length:u32,
  count:atomic<u32>,
  first:u32,
  base:i32,
  begin:u32,
}
@group(0) @binding(0) var<uniform> view:Frustum;
@group(0) @binding(1) var<storage,read> bounds:array<Bounds>;
@group(0) @binding(2) var<storage,read_write> draws:array<Indirect>;
@group(0) @binding(3) var<storage,read_write> visible:array<u32>;
struct ScreenDepth {levels:array<f32,43520>,wet:array<u32,17>,waterLine:array<f32,512>}
@group(0) @binding(4) var<storage,read> field:ScreenDepth;
struct Levels {activeType:u32,l0:u32,l1:u32,l2:u32,l3:u32,l4:u32,opaqueDraw:u32,poseOffset:u32}
@group(0) @binding(5) var<storage,read> detail:array<Levels>;
struct PlacedObject{x:vec4f,y:vec4f,z:vec4f,tint:vec4f,motion:vec4f}
struct ActorPose{now:mat3x4f,previous:mat3x4f}
struct RestExtent{centre:vec4f,extent:vec4f}
@group(0) @binding(6) var<storage,read> items:array<PlacedObject>;
@group(0) @binding(7) var<storage,read> skin:array<ActorPose>;
@group(0) @binding(8) var<storage,read> bodies:array<RestExtent>;

// A loose planning sphere often covers the entire width of an aisle.
// Only on a straddled plane, rotate that plane into the rest frame of
// each joint. Its maximum on the local box encloses every vertex with
// positive influence from that joint. A weighted sum stays inside.
fn posedOutside(i:u32,offset:u32,plane:vec4f)->bool{
  let start=32u*u32(items[i].motion.x);
  for(var j=0u;j<33u;j++){
    let bound=bodies[offset+j];
    if(bound.centre.w<0.){return true;}
    let t=skin[start+u32(bound.centre.w)].now;
    let axis=t*plane.xyz;
    let largest=dot(axis.xyz,bound.centre.xyz)+axis.w+dot(abs(axis.xyz),bound.extent.xyz);
    if(largest+plane.w>= -bound.extent.w){return false;}
  }
  return false;
}
// Select the same anatomical ID in all frusta. The apparent size of its
// silhouette is expressed in pixels or shadow texels per metre. Shoulder
// and forearm poses are performed once before this invocation.
fn fit(source:u32,p:vec3f,r:f32,d:f32,kind:u32)->u32{
  let agent=detail[source].activeType;
  if(agent==2u){
    let g=detail[source];
    let level=view.strain.x;
    if(level==0.){return source;}
    if(kind==32u){return select(g.l1,g.l2,level>=3.);}
    if(kind==16u||kind==2u){return g.l2;}
    let footprint=view.scale.w*view.scale.y/max(.1,d);
    if(level>1.&&footprint<388.){return g.l1;}
    return g.l0;
  }
  if(view.scale.w<=0.||agent!=1u){return source;}
  let g=detail[source];
  let pitch=view.scale.w*view.scale.y;
  if(kind==16u){
    if(view.settings.w<0.){
      // The close map contributes inside eight metres, even though
      // the sun sees far beyond that. Keep the near self-shadow exact.
      if(view.scale.y>.167){
        return select(select(select(g.l3,g.l2,d<18.),g.l1,d<9.2),g.l0,d<3.62);
      }
      return select(select(g.l4,g.l3,d<26.),g.l2,d<9.76);
    }
    if(pitch>210.){
      return select(select(g.l2,g.l1,d<14.),g.l0,d<3.62);
    }
    return select(g.l3,g.l2,d<13.8);
  }
  if(kind!=1u&&kind!=2u){return source;}
  var range=d;
  if(kind==2u){
    let eye=view.eye.xyz*vec3f(1.,-1.,1.);
    range=max(d,length(p-eye)*1.294);
  }
  let scale=clamp((r-1.)*.976,.79,1.08);
  let footprint=pitch*scale/max(.1,range);
  if(footprint>194.){return g.l0;}
  if(footprint>74.){return g.l1;}
  if(footprint>15.73){return g.l2;}
  if(footprint>4.52){return g.l3;}
  return g.l4;
}
fn occluded(c:vec4f,r:f32)->bool{
  let projected=view.clip*c;
  let nearest=projected.w-r;
  if(nearest<2.47){return false;}
  let mid=projected.xy/projected.w;
  // Bound the quotient for all points on the sphere. Include the motion
  // margin of the object's coarse representation and a raster guard band.
  let wide=(view.scale.xy+abs(mid))*(r/nearest);
  let xy=vec2f(.5)+vec2f(.5,-.5)*mid;
  let range=wide*.5+vec2f(.0023,.0046);
  let lower=saturate(xy-range);
  let upper=saturate(xy+range);
  let size=vec2f(256.,128.);
  let diameter=(upper-lower)*size;
  let big=max(diameter.x,diameter.y);
  if(big>32.){return false;}
  let l=select(select(0u,1u,big>1.),select(2u,3u,big>4.),big>2.);
  let grid=vec2u(256u,128u)>>vec2u(l);
  let a=min(vec2u(lower*vec2f(grid)),grid-1u);
  let b=min(vec2u(upper*vec2f(grid)),grid-1u);
  let offset=array<u32,4>(0u,32768u,40960u,43008u)[l];
  let top=offset+a.y*grid.x;
  let base=offset+b.y*grid.x;
  let closest=(projected.z+view.scale.z*r)/nearest;
  let threshold=closest*1.007+.000001;
  if(any(b>a+1u)){
    // Broad trees and walls often straddle several blocks. The whole
    // rectangle, including interior samples, must be behind stone.
    for(var y=a.y;y<=b.y;y++){
      for(var x=a.x;x<=b.x;x++){
        if(field.levels[offset+y*grid.x+x]<=threshold){return false;}
      }
    }
    return true;
  }
  let cover=min(min(field.levels[top+a.x],field.levels[top+b.x]),min(field.levels[base+a.x],field.levels[base+b.x]));
  return cover>threshold;
}
// A virtual camera below the ground can see almost everything. Keep
// objects whose footprint can appear on an exposed mirror tile instead.
// Convert back from the overscanned lens and allow room for changing slope.
fn hiddenFromLake(c:vec4f,r:f32)->bool{
  let projected=view.clip*c;
  let nearest=projected.w-r;
  if(nearest<1.849){return false;}
  let mid=projected.xy/projected.w;
  let pad=vec2f(.079,.143)*mix(1.51,.388,smoothstep(2.,19.,view.eye.y));
  let extent=(view.scale.xy+abs(mid))*(.6035*r/nearest)+pad;
  let xy=vec2f(.5)+vec2f(.6035,-.6035)*mid;
  let a=min(vec2u(31u,15u),vec2u(saturate(xy-extent)*vec2f(32.,16.)));
  let b=min(vec2u(31u,15u),vec2u(saturate(xy+extent)*vec2f(32.,16.)));
  let columns=(0xffffffffu<<a.x)&(0xffffffffu>>(31u-b.x));
  for(var j=a.y;j<=b.y;j++){
    var hits=columns&field.wet[j];
    if(hits!=0u&&view.settings.w==2.){return false;}
    // A reflected ray has to reach the lake before it can hit anything.
    // The virtual camera uses the same clip w at y=0. A vertex closer
    // than every possible wave in this rectangle cannot contribute.
    while(hits!=0u){
      let col=countTrailingZeros(hits);
      if(field.waterLine[j*32u+col]*.961<projected.w+r+.63){return false;}
      hits&=hits-1u;
    }
  }
  return true;
}
@compute @workgroup_size(128)
fn classify(@builtin(global_invocation_id) id:vec3u){
  let kind=u32(view.settings.x);
  if(view.settings.w>=2.&&field.wet[16]==0u){return;}
  var i=id.x;
  let fixed=u32(view.pages.y);
  if(i<fixed){
    if(i>=u32(view.pages.w)){return;}
    let page=u32(view.pages.x)+5u*(i>>5u);
    let entry=detail[page];
    if((entry.poseOffset&kind)==0u){return;}
    let center=bitcast<vec4f>(vec4u(entry.activeType,entry.l0,entry.l1,entry.l2));
    let r=bitcast<f32>(entry.l3);
    let d=length(center.xyz-view.eye.xyz);
    let lower=(d-center.w)*view.eye.w;
    if(lower>min(bitcast<f32>(entry.opaqueDraw),view.settings.y+r)){return;}
    if(view.eye.w>0.&&(d+center.w)*view.eye.w<bitcast<f32>(entry.l4)){return;}
    let q=vec4f(center.xyz,1.);
    let guard=center.w+r;
    for(var a=0u;a<6u;a++){
      if(dot(q,view.plane[a])< -guard){return;}
    }
    let slot=detail[page+1u+((i>>3u)&3u)];
    let row=select(vec4u(slot.activeType,slot.l0,slot.l1,slot.l2),
                   vec4u(slot.l3,slot.l4,slot.opaqueDraw,slot.poseOffset),(i&4u)!=0u);
    i=row[i&3u];
  }else{
    i=i-fixed+u32(view.pages.z);
    if(i>=u32(view.settings.z)){return;}
  }
  let obj=bounds[i];
  let skip=(u32(obj.limits.w)&kind)==0u;
  if(skip&&kind!=4u){return;}
  let r=obj.sphere.w;
  let p=obj.sphere.xyz;
  let d=distance(view.eye.xyz,p)*view.eye.w;
  if((d<obj.limits.x&&view.eye.w>0.)||d>view.settings.y+r){return;}
  let c=vec4f(p,1.);
  let family=detail[u32(obj.limits.z)];
  // The same placement can be in a near camera, a remote mirror and
  // the broad shadow map at once. Only select one mesh for each pass.
  let extension=d>=obj.limits.y||skip;
  if(extension){
    if(family.activeType!=3u||d>=f32(family.l1)){return;}
    if(kind==4u&&family.l2==0u){return;}
  }
  // The planner has already expanded the sphere to include the spread
  // of a pack. Those loose items are no longer inside the joint boxes.
  let loose=family.activeType==1u&&d<92.&&items[i].motion.w>1.;
  let actor=select(0u,family.poseOffset,view.strain.y>0.&&d<92.&&!loose);
  for(var k=0u;k<6u;k++){
    let plane=view.plane[k];
    let gap=dot(plane,c);
    if(gap< -r){return;}
    if(actor!=0u&&gap<r&&posedOutside(i,actor,plane)){return;}
  }
  // Only the closest eight metres can receive the fine shadow. The
  // sun looks 160 m downrange. Keep 12 m of casters past its centre.
  if(view.settings.w<0.&&view.scale.y>.167&&dot(view.plane[5],c)<148.-r){return;}
  // The main camera alone samples this cascade. Intersect its
  // sunward extrusion after the cheaper shadow-volume rejection.
  for(var k=0u;k<u32(view.strain.z);k++){
    let plane=view.receivers[k];
    let gap=dot(plane,c);
    if(gap< -r){return;}
    if(actor!=0u&&gap<r&&posedOutside(i,actor,plane)){return;}
  }
  if((view.settings.w==1.||view.settings.w>=4.)&&occluded(c,r+.29)){return;}
  if(view.settings.w>=2.&&hiddenFromLake(c,r+.372)){return;}
  var chosen=select(fit(u32(obj.limits.z),p,r,d,kind),family.l0,extension);
  if(family.activeType==4u){
    // Each detail cluster has a common anchor and three fixed meshes.
    // Static shadow passes use the silhouette, even at zero view bias.
    let broad=kind==4u||kind==8u||kind==64u;
    let cost=d*select(1.,1.43,kind==2u);
    let nearest=select(family.l0,family.l1,cost*100.>=f32(family.l3));
    chosen=select(nearest,family.l2,broad||cost*100.>=f32(family.l4));
  }
  let bin=select(chosen,family.l3,loose&&chosen==family.l4);
  let idx=atomicAdd(&draws[bin].count,1u);
  visible[draws[bin].begin+idx]=i;
  let first=detail[bin].opaqueDraw;
  if(first!=0u){
    atomicAdd(&draws[first].count,1u);
    atomicAdd(&draws[first+1u].count,1u);
  }
}
`,$2=`// One invocation evaluates the joints of one person. Motion vectors from the
// prior pose remain available even when the visible list is reordered.
struct Shape{ x:vec4f,y:vec4f,z:vec4f,tint:vec4f,motion:vec4f }
struct Joint{ now:mat3x4f,previous:mat3x4f }
@group(0) @binding(0) var<storage,read> objects:array<Shape>;
@group(0) @binding(1) var<storage,read> cues:array<Cue>;
@group(0) @binding(2) var<storage,read> pivots:array<vec4f>;
@group(0) @binding(3) var<storage,read_write> bones:array<Joint>;
struct Pose {stance:vec4f,bearing:vec4f,step:vec4f}
@group(0) @binding(4) var<storage,read> activity:array<Pose>;
const TAU=6.28318531;
fn hinge(matrix:mat4x4f,center:vec3f,angles:vec3f)->mat4x4f{
  let s=sin(angles);let c=cos(angles);
  // YXZ order
  let x=vec3f(c.y*c.z+s.y*s.x*s.z,c.x*s.z,-s.y*c.z+c.y*s.x*s.z);
  let y=vec3f(-c.y*s.z+s.y*s.x*c.z,c.x*c.z,s.y*s.z+c.y*s.x*c.z);
  let z=vec3f(s.y*c.x,-s.x,c.y*c.x);
  let offset=center-x*center.x-y*center.y-z*center.z;
  return matrix*mat4x4f(vec4f(x,0.),vec4f(y,0.),vec4f(z,0.),vec4f(offset,1.));
}
fn slide(m:mat4x4f,delta:vec3f)->mat4x4f{
  return mat4x4f(m[0],m[1],m[2],m*vec4f(delta,1.));
}
fn emit(i:u32,value:mat4x4f){
  let r=transpose(value);
  let current=mat3x4f(r[0],r[1],r[2]);
  bones[i]=Joint(current,bones[i].now);
}
fn pivot(id:u32,i:u32)->vec3f{return pivots[id*17u+i].xyz;}
fn cosineRule(l:f32,m:f32,other:f32)->f32{
  return acos(clamp((l*l+m*m-other*other)/(2.*l*m),-1.,1.));
}
// Support and swing are different parts of the gait. The planted foot offsets
// back at walking speed. The toe peels off the ground ahead of the knee bend.
fn toeLength(model:u32)->f32{
  return array<f32,13>(.179,.164,.185,.181,.179,.165,.178,.181,.163,.18,.184,.182,.165)[model];
}
fn sole(clock:f32,step:f32,ankle:vec3f,model:u32)->vec3f{
  let t=fract(clock/TAU+.076);
  let off=smoothstep(.39,.587,t)*(1.-smoothstep(.61,.859,t));
  let toe=off*.64-.147*smoothstep(.841,.983,t)-.147*(1.-smoothstep(.013,.137,t));
  let progress=clamp((t-.552)/.448,0.,1.);
  let forward=.349-t*1.38+1.38*progress*progress*(3.-2.*progress);
  let arc=sin(progress*3.14159);
  // Roll around the planted toe. The measured sole length differs
  // between the fitted body meshes; the height of the ankle does too.
  let radius=toeLength(model);
  let pitch=max(0.,toe);
  let heel=max(0.,-toe);
  let lift=max(0.,radius*sin(pitch)-ankle.y*(1.-cos(pitch))-.003*off);
  let roll=radius*(1.-cos(pitch))+ankle.y*sin(pitch);
  return vec3f(forward+roll,.082*arc+lift+.012*heel,toe)*step;
}
// The contact patch lives on the pavement, independent of heading.
// A moving ankle rolls over this patch, even on a sideways recovery step.
struct Shoe {flat:vec4f,phase:vec4f}
@group(0) @binding(5) var<storage,read_write> planted:array<Shoe>;
struct TargetLeg {point:vec3f,pitch:f32,ground:vec3f,near:f32,turn:f32}

// The step index is continuous, the contact positions are discrete.
// Rise before advancing over an uphill riser. Going down, extend over
// its edge before dropping the foot. Rotate around the planted toe.
@group(0) @binding(6) var<storage,read> treads:array<vec4f>;
fn tread(i:i32,cx:f32,width:f32,length:f32)->vec4f{
  let count=i32(arrayLength(&treads));
  let p=treads[u32((i+count)%count)];
  let heading=vec2f(sin(p.w),cos(p.w));
  let lateral=vec2f(heading.y,-heading.x);
  let at=p.xz+vec2f(cx,0.)+lateral*width-heading*(.067-.0025*cos(p.w))*length;
  return vec4f(at.x,p.y-.011,at.y,p.w);
}
fn stairFoot(bearing:mat4x4f,model:u32,leg:u32,s:f32,cx:f32,slot:u32,time:f32)->TargetLeg{
  let side=1.-2.*f32(leg);
  let scale=bearing[1].y;
  let xScale=length(bearing[0].xz);
  let ankle=pivot(model,7u+6u*leg);
  let w=(ankle.x+side*.012)*xScale;
  let base=i32(floor((s-f32(leg))*.5))*2+i32(leg);
  let t=s-f32(base);
  let current=tread(base,cx,w,scale);
  let next=tread(base+2,cx,w,scale);
  let start=step(1.094,t);
  let u=saturate((t-1.094)/.906);
  let middle=tread(base+1,cx,w,scale);
  let grade=clamp((next.y-current.y)/.254,-1.,1.);
  let ahead=smoothstep(.047,.943,u);
  // Each foot overtakes the other by two treads. Split the swing into
  // two overlapping rolls so that the heel clears one edge at a time.
  let up=grade>0.;
  let ascend=.5*(smoothstep(.155,.552,u)+smoothstep(.615,.982,u));
  let descend=.5*(smoothstep(.007,.334,u)+smoothstep(.386,.799,u));
  let xz=mix(ahead,select(descend,ascend,up),abs(grade));
  let first=select(smoothstep(.256,.608,u),smoothstep(0.,.237,u),up);
  let second=select(smoothstep(.717,1.,u),smoothstep(.304,.58,u),up);
  let heightAt=current.y+(middle.y-current.y)*first+(next.y-middle.y)*second;
  let arc=sin(3.14159265*u);
  let dir=normalize(mix(vec2f(sin(current.w),cos(current.w)),vec2f(sin(next.w),cos(next.w)),xz));
  let sway=arc*side*vec2f(dir.y,-dir.x)*.023;
  let support=mix(current.xz,next.xz,xz)+sway;
  let soleY=heightAt+(.073-.028*abs(grade))*arc*scale;
  let tip=select(.365,.481,grade>0.);
  let pitch=tip*smoothstep(.778,1.098,t)*(1.-smoothstep(1.156,1.539,t));
  let off=toeLength(model);
  let height=sin(pitch)*off+cos(pitch)*ankle.y;
  let pivotDelta=off*(1.-cos(pitch))+ankle.y*sin(pitch);
  // Root width varies by person. On a bend the horizontal part of
  // a rotated foot passes through that non-uniform basis. Undo it
  // here so the same toe remains fixed as the hips rotate over it.
  let unitX=normalize(bearing[0].xz);let unitZ=normalize(bearing[2].xz);
  let along=bearing[0].xz*dot(unitX,dir)+bearing[2].xz*dot(unitZ,dir);
  let foot=support+dir*off*scale-(off-pivotDelta)*along;
  let at=vec3f(foot.x,soleY+height*scale,foot.y);
  let ground=vec3f(support.x,soleY,support.y);
  let forward=normalize(bearing[2].xz);
  let yaw=atan2(dir.x*forward.y-dir.y*forward.x,dot(dir,forward));
  planted[slot]=Shoe(vec4f(ground,time),vec4f(t,start,grade,1.));
  return TargetLeg(at,pitch,ground,1.-start,yaw-side*.062);
}

// The Rialto is the only three-flight bridge. A +4 offset marks
// these particular walking grades in company.js. The separate temple
// staircase uses stairFoot above. Meet the actual stone or brick of
// each step with the heel. The toe follows as the next step clears.
fn marketStep(soleXZ:vec2f)->f32{
  let off=soleXZ-vec2f(4.445,-13.245);
  let along=abs(dot(off,vec2f(.767923650,.640541386)));
  let across=abs(dot(off,vec2f(-.640541386,.767923650)));
  let count=select(30.,42.,across>4.);
  let t=(along-3.668)*(count/(23.731-3.668));
  let row=floor(t+.5);
  let tread=clamp(row+smoothstep(-.071,.071,t-row),0.,count);
  return 8.771-tread*5.48/count;
}
fn reach(bearing:mat4x4f,a:Pose,model:u32,g:u32,leg:u32,turn:f32,time:f32,boat:bool)->TargetLeg{
  let side=1.-2.*f32(leg);
  let joint=pivot(model,7u+6u*leg);
  let stage=fract(turn/TAU+.076);
  let step=saturate(a.stance.w);
  let goal=sole(turn,step,joint,model);
  let v=a.bearing.xy;
  let axis=v/max(.916,length(v));
  let lateral=abs(axis.x);
  let direct=select(axis,vec2f(0.,1.),length(v)<.0001&&step>.98);
  let shuttle=a.step.w;
  let speedScale=.939-.188*shuttle;
  let radius=toeLength(model);
  let pitch=max(0.,goal.z);
  let roll=radius*(1.-cos(pitch))+joint.y*sin(pitch);
  let across=goal.x-roll;
  let width=-.022+.077*(1.-step)+.064*step*lateral+.068*shuttle;
  let splay=side*width;
  let motion=direct*vec2f(.49,1.)*speedScale;
  var plan=joint.xz+vec2f(splay,0.)+motion*across;
  let m=mat2x2f(bearing[0].xz,bearing[2].xz);
  let origin=bearing[3].xyz;
  let requested=origin.xz+m*plan;
  let heel=planted[g];
  let gap=length(requested-heel.flat.xz);
  let recent=time-heel.flat.w;
  let valid=recent>=-.002&&recent<.109&&abs(heel.flat.y-origin.y)<.248;
  let locked=select(0.,a.step.y,valid&&!boat&&gap<1.29);
  // Follow a cubic swing to a predicted landing. The remaining share
  // of the arc steers the heel and follows a moving destination. Once
  // down, the point stays locked to the paving until the next push-off.
  let progress=smoothstep(.537,.958,stage);
  let old=smoothstep(.537,.958,heel.phase.x);
  let flight=(progress-old)/max(.001,1.-old);
  // Lead the landing by the remaining turn. The foot on the inside
  // of a tightening bend must clear the planted heel on its next swing.
  let rate=clamp(heel.phase.y,-3.4,3.4);
  let lead=clamp(rate*(.097+.128*(1.-stage)),-.472,.472)*locked;
  let cs=cos(lead);let sn=sin(lead);
  let spread=mat2x2f(cs,-sn,sn,cs)*(joint.xz+vec2f(splay,0.));
  let outward=.069*step*smoothstep(.8,2.74,side*rate);
  let landing=spread+vec2f(outward*side,0.)+motion*(step*(.351+(1.-stage)*1.219));
  let next=origin.xz+m*landing;
  let moving=clamp(flight,0.,1.)*smoothstep(.038,.18,step);
  let stepDelta=(next-heel.flat.xz)*moving;
  let reachLimit=recent*(4.94+.66*shuttle+1.33*smoothstep(1.27,2.47,length(v)));
  let swing=stepDelta*min(1.,max(0.,reachLimit)/max(.00001,length(stepDelta)));
  let candidate=mix(requested,heel.flat.xz+swing,locked);
  let under=origin.xz+m*joint.xz;
  let extension=candidate-under;
  let maxReach=(.558+.03*shuttle)*bearing[1].y;
  let chosen=under+extension*min(1.,maxReach/max(.001,length(extension)));
  let cn=vec2f(dot(m[0],m[0]),dot(m[1],m[1]));
  plan=transpose(m)*(chosen-origin.xz)/cn;
  let yaw=atan2(m[1].x,m[1].y);
  let angular=clamp(atan2(sin(yaw-heel.phase.w),cos(yaw-heel.phase.w))/max(.001,recent),-4.,4.);
  let rotate=atan2(sin(heel.phase.z-yaw),cos(heel.phase.z-yaw));
  let pivoting=smoothstep(.567,.677,stage)*(1.-smoothstep(.854,.944,stage))*step;
  let goalYaw=.284*axis.x+.107*angular;
  let allowance=1.029;
  let toeYaw=clamp(mix(goalYaw,rotate,locked*(1.-.363*pivoting)),-allowance,allowance);
  let heading=toeYaw+side*.062;
  let pitched=plan+vec2f(sin(heading),cos(heading))*roll;
  let grade=a.step.x;
  let world=m*pitched+origin.xz;
  let raising=smoothstep(.517,.598,stage)*(1.-smoothstep(.876,.953,stage))*step;
  var footY=origin.y+grade*plan.y*bearing[1].y;
  var tip=goal.z-atan(grade);
  if(grade>=3.65&&grade<=4.35){
    let forward=m*vec2f(sin(heading),cos(heading));
    let high=max(marketStep(chosen),marketStep(chosen+.132*forward));
    footY=high+.082*raising;
    tip=goal.z;
  }
  let targetY=footY+bearing[1].y*(joint.y+goal.y);
  let ground=vec3f(chosen.x,footY,chosen.y);
  planted[g]=Shoe(vec4f(ground,time),vec4f(stage,angular,yaw+toeYaw,yaw));
  return TargetLeg(vec3f(world.x,targetY,world.y),tip,ground,1.-raising,toeYaw);
}
// The advancing sole goes around the standing one. Steer chiefly
// while the foot is up, using a narrower corridor at full stride.
struct Pair {left:TargetLeg,right:TargetLeg}
fn laneStep(bearing:mat4x4f,left:TargetLeg,right:TargetLeg,slot:u32,effort:f32)->Pair{
  let unitX=normalize(bearing[0].xyz);
  let unitZ=normalize(bearing[2].xyz);
  let scale=length(bearing[1].xyz);
  let ground=left.ground-right.ground;
  let along=abs(dot(unitZ,ground))/scale;
  let travel=1.-smoothstep(.096,.493,along);
  let rate=planted[slot].phase.y;
  let narrowing=clamp(dot(unitZ,ground)*rate*.158,0.,.209);
  let clearance=scale*(.11+.059*travel+.064*effort)+narrowing;
  let width=dot(unitX,ground);
  let force=max(0.,clearance-width);
  let free=vec2f(1.-left.near,1.-right.near);
  let weights=free*free;
  let sum=weights.x+weights.y;
  let drift=min(.016+.081*sum,force)*unitX/max(.062,sum);
  let l=weights.x*drift;
  let r=weights.y*drift;
  var a=left;var b=right;
  a.point+=l;a.ground+=l;
  b.point-=r;b.ground-=r;
  planted[slot].flat+=vec4f(l,0.);
  planted[slot+1u].flat-=vec4f(r,0.);
  return Pair(a,b);
}
// Workers on the petate pivot about the hips and planted knees. The
// instep folds behind the shin and pressure on the toes anchors the pose.
fn kneel(frame:mat4x4f,model:u32,leg:u32,seed:f32)->TargetLeg{
  let side=1.-2.*f32(leg);
  let pitch=1.483+.048*sin(seed*9.6+side);
  let heel=pivot(model,7u+leg*6u);
  let height=toeLength(model)*sin(pitch)+heel.y*cos(pitch)-.008;
  let q=vec3f(heel.x+side*.021,height,-.229+.016*side*cos(seed*7.93));
  let pt=(frame*vec4f(q,1.)).xyz;
  return TargetLeg(pt,pitch,vec3f(pt.x,frame[3].y,pt.z),1.,0.);
}
fn bendFor(bearing:mat4x4f,model:u32,base:u32,hip:vec3f,ankle:vec3f)->f32{
  let thigh=pivot(model,base);let knee=pivot(model,base+1u);let heel=pivot(model,base+2u);
  let lengthY=bearing[1].y;
  let leg=(distance(thigh,knee)+distance(knee,heel)-.002)*lengthY;
  let line=hip-ankle;
  let drop=sqrt(max(.06,leg*leg-dot(line.xz,line.xz)));
  return (drop-line.y)/lengthY;
}
fn solveLeg(bearing:mat4x4f,hips:mat4x4f,which:u32,model:u32,base:u32,side:f32,goal:TargetLeg,kneeling:bool,adrift:bool,hit:vec4f,plant:f32)->vec2f{
  let upper=pivot(model,base);let lower=pivot(model,base+1u);let foot=pivot(model,base+2u);
  let scale=length(bearing[1].xyz);
  let start=(hips*vec4f(upper,1.)).xyz;
  let ray=goal.point-start;
  let dir=normalize(ray);
  let forward=normalize(bearing[2].xyz);
  let upright=normalize(bearing[1].xyz);
  let out=side*normalize(bearing[0].xyz);
  let sit=select(0.,plant,hit.x==3.);
  var pole=mix(forward+.106*out,upright+.223*out+.38*forward,sit);
  if(adrift){
    let t=hit.y;
    // Turn the knees toward the boat after the trailing feet have
    // cleared the surface, then rotate out for the first high step.
    let turn=interval(t,.922,1.396,2.743,3.163);
    let raise=interval(t,2.972,3.18,3.71,4.116);
    let boat=normalize(bearing[0].xyz);
    let inward=forward*(.421+.163*side*hit.z)-boat*hit.z;
    let step=forward+out*.172+upright*.413;
    if(side*hit.z<0.){
      // The inboard knee leads along the hull. Swing it to the other
      // side of the elbow before rotating the thigh onto the deck.
      let kneeOut=boat*(hit.z*.22)+upright*.647-forward*1.263;
      let kneeUp=upright*1.011-boat*(hit.z*.352)-forward*.23;
      let bend=mix(kneeOut,kneeUp,smoothstep(3.69,3.959,t));
      let kneel=interval(t,2.804,3.101,3.805,4.108);
      pole=mix(mix(pole,inward,turn),bend,kneel);
    }else{
      pole=mix(mix(pole,inward,turn),step,raise);
    }
  }
  let axis=normalize(pole-dot(pole,dir)*dir);
  let a=distance(upper,lower)*scale;
  let b=distance(lower,foot)*scale;
  let c=clamp(length(ray),.081,a+b-.00005);
  let theta=cosineRule(a,c,b);
  var knee=start+a*(dir*cos(theta)+axis*sin(theta));
  var end=start+dir*c;
  if(hit.x==2.&&plant>.05){
    let leg=select(1.,1.-smoothstep(1.372,1.727,hit.y),hit.z*side<0.);
    let q=groundKnee(bearing,start,knee,end,a,b,scale,side,hit.y,leg,goal.point);
    knee=q.knee;end=q.heel;
  }
  // In the film an individual can row, carry or stand. Only a kneeling
  // role folds the shins under the body, independent of portrait choice.
  if(kneeling&&(!adrift||plant<.438)){
    let right=normalize(bearing[0].xyz);
    let up=bearing[1].xyz/scale;
    let floorLevel=bearing[3].xyz+up*(.083*scale);
    let drop=dot(up,start-floorLevel);
    let shift=side*.036*scale;
    let radius=sqrt(max(.001,a*a-shift*shift-drop*drop));
    // Blend back toward kneeling on the sphere of each fixed-length
    // link. A hard switch pops a returning rider's knee by a handspan.
    let seated=select(1.,1.-smoothstep(.025,.438,plant),adrift);
    let bent=right*shift+forward*radius-up*drop;
    let h=dot(up,goal.point-floorLevel);
    let ankle=-forward*sqrt(max(.01,b*b-shift*shift-h*h))-right*shift+up*h;
    let near=mix(knee-start,bent,seated);
    let far=mix(end-knee,ankle,seated);
    knee=start+a*normalize(near);
    end=knee+b*normalize(far);
  }
  let thigh=bindLimb(bearing,upper,lower-upper,start,knee-start);
  let shin=bindLimb(bearing,lower,foot-lower,knee,end-knee);
  var toe=hinge(bearing,foot,vec3f(goal.pitch,side*.062+goal.turn,0.));
  toe[3]+=vec4f(end-(toe*vec4f(foot,1.)).xyz,0.);
  emit(which,thigh);emit(which+1u,shin);emit(which+2u,toe);
  let relative=knee-start;let shinRay=end-knee;
  let rise=-atan2(dot(relative,forward),-relative.y)+atan2(lower.z-upper.z,upper.y-lower.y);
  let shinAngle=-atan2(dot(shinRay,forward),-shinRay.y)+atan2(foot.z-lower.z,lower.y-foot.y);
  return vec2f(rise,shinAngle);
}
// The fourth vector of each bone column is used for translation, but
// slot 27 stores a packed 12-channel expression track instead. Accents
// line up with a speaker's gestures. Listeners respond more slowly.
fn expression(idx:u32,model:u32,head:mat4x4f,time:f32,seed:f32,talk:f32,interest:f32,shock:f32,look:f32,pitch:f32,hit:vec4f){
  let center=vec3f(0.,1.561,-.006);
  let temperament=fract(.9271*seed);
  let emphasis=smoothstep(-.78,.78,talk);
  let identity=f32(idx/32u);
  let cycle=3.32+1.21*traits(identity).w;
  let u=time/cycle+seed*1.873;
  let shift=traits(floor(u)+identity*2371.);
  let blinkT=cycle*(fract(u)-.5-.292*shift.x);
  let closing=smoothstep(-.083,-.012,blinkT)*(1.-smoothstep(.008,.124,blinkT));
  let again=smoothstep(.162,.237,blinkT)*(1.-smoothstep(.263,.362,blinkT));
  let reflex=select(0.,interval(hit.y,.018,.081,.117,.209),hit.x!=.0);
  let impact=select(0.,interval(hit.y,.392,.46,.513,.633),hit.x==2.||hit.x==3.);
  let submerged=select(0.,interval(hit.y,.31,.423,.86,1.047),hit.x==5.);
  let recoil=max(max(impact,reflex),submerged);
  // Neighbouring fixations share a short saccade. In between, a much
  // smaller correction drifts towards the new point of attention.
  let beat=time*(1.19+.732*temperament)+seed;
  let sample=floor(beat)+identity*9271.;
  let start=traits(sample);let end=traits(sample+1.);
  let phase=fract(beat);
  let dart=mix(start.xy,end.xy,smoothstep(.0,.107,phase));
  let pause=smoothstep(.213,.259,phase)*(1.-smoothstep(.761,.872,phase));
  let glance=(dart.x*.144+.016*end.z*pause)*(1.-.743*shock);
  let inspect=(.174*dart.y+.096*end.w*pause)*(1.-.644*shock);
  // Let the brow follow a wider change of fixation. The cheek and
  // lip respond a moment later. This is a short voluntary movement,
  // released on the next fixation and interrupted by a startle.
  let social=traits(identity+1847.);
  let reach=smoothstep(.385,1.387,length(start.xy-end.xy));
  let liftLook=smoothstep(.026,.216,phase)*(1.-smoothstep(.324,.748,phase));
  let recognise=liftLook*reach*(1.-shock)*(.5+.5*social.w);
  let listen=smoothstep(.109,.334,phase)*(1.-smoothstep(.566,.957,phase));
  let held=listen*reach*(1.-shock)*(.5-.5*social.x);
  let accent=smoothstep(.11,.61,cos((1.82+.37*social.y)*time+seed*2.+.62*dart.x));
  let breath=.5+.5*sin(2.36*time+seed);
  let greeting=interest*(.37+.63*emphasis)*(1.-shock);
  let focus=saturate(.297+.24*accent+.172*temperament+.377*interest-.358*pitch);
  let blink=max(recoil,.994*max(closing,again*select(.0,.914,shift.w>.697)));
  let wide=select(.0,1.,model==1u||model==3u||model==5u||model==8u||model==12u);
  let rest=saturate(.007+.028*temperament+.031*focus+.066*wide+.151*inspect-.091*pitch)*(1.-shock);
  let close=blink+(1.-blink)*rest;
  let frown=clamp(.161*cos(time*.74+seed)+.137*temperament+.039-.12*shock+.612*recoil-.12*greeting,0.,.764);
  // The lower lid rises with the cheek, not with a full blink.
  let smile=.057+.061*traits(identity+327.).y+.076*accent+.192*greeting+.136*held;
  let laugh=clamp(smile-.064-.078*temperament,-.064,.352)*(1.-shock);
  let squint=(.012+.071*focus+.094*frown+.127*smile+.033*wide)*(1.-blink)*(1.-shock);
  let flare=.034+.079*breath+.182*shock+.044*accent;
  let lift=(.03+.089*breath+.214*greeting+.39*shock)*(1.-.813*recoil);
  let ask=.123*traits(identity+418.).x*accent*(1.-shock)+.151*recognise*social.y;
  let left=max(.0,lift+ask+.041*emphasis+.126*recognise);
  let right=max(.0,lift-ask+.035*(1.-emphasis)+.133*recognise);
  let droop=saturate((temperament-.36)*.217+.118*shock-.206*greeting);
  // A relaxed lower lip meets the upper lip. Closures, rounding, and
  // brief held vowels are offset from one another within each phrase.
  let pulse=17.4*time+seed+.79*sin(4.37*time+.61*seed);
  let phrase=smoothstep(-.61,.632,sin(4.77*time+seed)+.26+.419*cos(time*2.8+seed));
  let speak=greeting*phrase;
  let vowel=saturate(.377+.49*sin(pulse)+.246*cos(.78*pulse));
  let exhale=smoothstep(.786,.991,breath)*(.021+.052*accent)*temperament;
  let relaxed=-.061+.012*breath+.029*smile+exhale+.073*held;
  let greetingGap=.033*greeting+.436*speak*vowel;
  let mouth=mix(relaxed+greetingGap,.328+.092*sin(seed),shock)*(1.-recoil*.921);
  let rounding=speak*(.163+.132*cos(pulse*.57))+.106*shock;
  let press=.017+.058*focus+.288*speak*(1.-vowel)+recoil*.194;
  let frame=mat3x4f(vec4f(close,squint,frown,left),vec4f(right,flare,laugh,droop),vec4f(mouth,.273*speak*vowel,rounding,press));
  bones[idx+27u]=Joint(frame,bones[idx+27u].now);
  let eyeBase=arrayLength(&pivots)/19u*17u+model*2u;
  for(var j=0u;j<2u;j++){
    let side=1.-2.*f32(j);
    let centre=pivots[eyeBase+j].xyz;
    let fitted=individual(centre,vec3f(0.,0.,1.),f32(idx/32u));
    let iris=center+fitted.p-vec3f(0.,0.,.0113);
    let rest=alignGaze(pivots[eyeBase].w,pivots[eyeBase+1u].w,side);
    let convergence=.015+.023*interest+.008*focus+.009*shock;
    let turn=rest.x+clamp(.149*look+glance-convergence*side,-.246,.246);
    let raise=rest.y+.024-.212*pitch+.294*inspect+.018*interest-.053*blink;
    var eye=hinge(head,iris,vec3f(raise,turn,0.));
    eye=slide(eye,vec3f(0.,0.,-.0017*blink));
    emit(idx+30u+j,eye);
  }
}
fn fingerPose(idx:u32,model:u32,base:u32,k:u32,side:f32,grip:f32,spread:f32){
  let m=bones[idx+base+5u].now;
  let palm=transpose(mat4x4f(m[0],m[1],m[2],vec4f(0.,0.,0.,1.)));
  let wrist=pivot(model,base+5u);
  let joint=wrist+vec3f(-side*.012,-.092,.021);
  let fist=hinge(palm,joint,vec3f(.034+.057*spread,-side*.027,-side*(.166+.622*grip-.182*spread)));
  let tips=hinge(fist,joint+vec3f(-side*.017,-.039,.006),vec3f(-.03,0.,-side*(.344+grip*.979-.211*spread)));
  let thumb=hinge(palm,wrist+vec3f(-side*.012,-.021,.029),vec3f(.231+grip*.372,side*(.04-.19*grip),side*(.054+.29*grip)));
  emit(idx+21u+k,fist);
  emit(idx+23u+k,tips);
  emit(idx+25u+k,thumb);
}
// Transport the transverse direction of the upper arm onto the elbow
// hinge. An independently shortest rotation for every segment flips the
// inner forearm when the hand rises over the shoulder. Share the bend
// axis at the elbow, then let the radius turn toward the gripping hand.
fn alongArm(rest:vec3f,bent:vec3f,x:vec3f,origin:vec3f,tie:vec3f,scale:f32)->mat4x4f{
  let z0=normalize(cross(vec3f(1.,0.,0.),-rest));
  let y0=-normalize(rest);
  let x0=cross(y0,z0);
  let z=normalize(cross(x,-bent));
  let y=-normalize(bent);
  let rot=mat3x3f(cross(y,z),y,z)*transpose(mat3x3f(x0,y0,z0))*scale;
  return mat4x4f(vec4f(rot[0],0.),vec4f(rot[1],0.),vec4f(rot[2],0.),vec4f(origin-rot*tie,1.));
}
fn turnSleeve(idx:u32,model:u32,k:u32,scaled:f32,articulated:bool,free:f32){
  let arm=8u+6u*k;
  let slot=idx+arm;
  var current=bones[slot+1u].now;
  if(articulated){
    let bind=pivot(model,arm+1u);
    let hand=pivot(model,arm+2u);
    let upper=bones[slot].now;
    let palm=bones[slot+2u].now;
    let elbow=vec4f(bind,1.)*current;
    let wrist=vec4f(hand,1.)*palm;
    let delta=wrist-elbow;
    let d=normalize(delta);
    let above=normalize(elbow-vec4f(pivot(model,arm),1.)*upper);
    let crossAxis=cross(d,above);
    let anchor=vec3f(1.,0.,0.)*mat3x3f(upper[0].xyz,upper[1].xyz,upper[2].xyz);
    let root=normalize(anchor-d*dot(d,anchor));
    let up=vec3f(palm[0].x,palm[1].x,palm[2].x);
    var across=root;
    var projected=up-d*dot(d,up);
    if(free>.0){
      let swung=orient(anchor,cross(above,d),dot(above,d));
      let transport=normalize(swung-d*dot(d,swung));
      across=mix(root,transport,free);
      // At full wrist extension the hand normal points along the arm.
      // Include the transverse thumb axis so a planted palm is stable.
      let thumb=vec3f(palm[0].z,palm[1].z,palm[2].z);
      projected+=cross(thumb,d)*free;
    }
    let restX=normalize(across+(.748-.514*free)*crossAxis);
    let angle=atan2(dot(cross(restX,projected),d),dot(restX,projected)+.0001);
    var turn=clamp(angle,-1.72,1.72);
    if(free>.0){
      // Avoid the ±pi discontinuity as the forearm turns through
      // a fully pronated wrist. The palm can still roll freely.
      let y=dot(cross(restX,projected),d);
      let limited=1.31*y/(.418*scaled+.714*length(projected));
      turn=mix(turn,limited,free);
    }
    let twist=turn*smoothstep(.08,.59,length(projected)/scaled);
    let lateral=cross(d,restX);
    let near=restX*cos(twist*.097)+lateral*sin(twist*.097);
    let far=restX*cos(twist*.932)+lateral*sin(twist*.932);
    let rest=hand-bind;
    let proximal=alongArm(rest,delta,near,elbow,bind,scaled);
    let distal=transpose(alongArm(rest,delta,far,elbow,bind,scaled));
    let m=transpose(proximal);
    bones[slot+1u].now=mat3x4f(m[0],m[1],m[2]);
    current=mat3x4f(distal[0],distal[1],distal[2]);
  }
  bones[idx+28u+k]=Joint(current,bones[idx+28u+k].now);
}
@compute @workgroup_size(32)
fn perform(@builtin(global_invocation_id) i:vec3u){
  let cue=cues[i.x];
  if(cue.actor.x<0.){return;}
  let o=objects[u32(cue.actor.x)];
  let seed=cue.actor.y;let mood=cue.actor.z;let role=cue.actor.w;
  let act=activity[i.x];
  let exchange=cue.task.x>0.;
  var hit=cue.reaction;
  let responding=hit.x!=0.;
  let adrift=hit.x==5.;
  // Give a checking step time to turn the shoulder before the palm
  // comes up. Retain any anticipatory duck already in progress.
  let alarm=select(.081,.116,hit.x>=1.&&hit.x<=3.);
  let shock=max(cue.action.y,select(.0,interval(hit.y,.0,alarm,.35,1.32),responding));
  let time=cue.action.z;
  var deal:Transfer;
  if(exchange){deal=inspectItem(i.x,cue,time);}
  let offBalance=select(.0,interval(hit.y,.066,.338,1.618,2.786),hit.x==2.||hit.x==3.);
  let reply=select(.0,cue.task.z*offBalance,hit.x==2.||hit.x==3.);
  let look=clamp((cue.action.x+select(act.bearing.z,0.,exchange))*(1.-offBalance*.831)+reply*1.41,-1.29,1.29);
  let sampleId=u32(max(0.,-o.motion.w));
  let holding=sampleId>0u;
  let concern=select(0.,cue.task.z,role==0.&&cue.task.x==0.&&!holding&&!responding);
  let idx=u32(o.motion.x)*32u;let model=u32(o.motion.y);
  let climbing=role==7.;
  let clock=select(act.stance.z,act.stance.z*3.14159265,climbing);
  let walk=select(act.stance.w,.715,climbing);
  let rowing=role==4.;
  let scull=rowing&&model==10u;
  let passenger=role==8.;
  var bearing=transpose(mat4x4f(o.x,o.y,o.z,vec4f(0.,0.,0.,1.)));
  bearing[3]+=vec4f(act.stance.x,0.,act.stance.y,0.);
  if(role==9.){
    // Tied alongside. Same wave probes and history as the moving crew.
    let drive=strokes[i.x];
    emit(idx+20u,turnHull(afloat(bearing,drive),drive));
    return;
  }
  var oarFrame=bearing;var secondFrame=bearing;
  var pull=0.;var returnStroke=0.;
  if(rowing){
    // Boat entries use a dense run at the head of the cue list.
    let drive=strokes[i.x];
    let boat=afloat(bearing,drive);
    bearing=slide(boat,footboard);
    oarFrame=mountedOar(bearing,drive);
    if(scull){
      // Hand-to-tip vectors share the boat frame. The waterman sits
      // facing aft, so his right hand drives the opposite side.
      oarFrame=mountedOar(boat,drive);
      var mirror=drive;
      mirror.shaft.x*=-1.;mirror.grip.x*=-1.;mirror.grip.w*=-1.;
      secondFrame=mountedOar(boat,mirror);
      bearing=hinge(slide(boat,vec3f(0.,.133,-1.611)),vec3f(0.),vec3f(0.,3.14159265,0.));
    }
    emit(idx+20u,turnHull(boat,drive));
    pull=drive.shaft.w;
    returnStroke=drive.trim.w;
  }
  if(passenger){
    let drive=strokes[i.x];
    let boat=afloat(bearing,drive);
    let seat=drive.seat;
    let position=vec3f(seat.w,.117,seat.x);
    // The falling side is measured in the hull frame, also for passengers
    // who started seated backwards. Turn toward the rail as they slip.
    let free=select(.0,interval(hit.y,.036,.381,4.156,4.795),adrift);
    // A rider looking astern rolls the other way in their own frame.
    // Keep the shortest path. Do not spin them halfway round the seat.
    let aft=cos(seat.y)<0.;
    let square=select(0.,3.14159265,aft);
    if(adrift&&aft){hit.z=-hit.z;}
    let at=hinge(slide(boat,position),vec3f(0.),vec3f(0.,mix(seat.y,square,free),0.));
    bearing=mat4x4f(at[0]*seat.z,at[1]*seat.z,at[2]*seat.z,at[3]);
    emit(idx+19u,bearing);
  }
  let cooking=cue.task.x<0.;
  var prep:Work;
  if(cooking){
    prep=prepare(bearing,cue);
    emit(idx+20u,prep.tool);
  }
  let row=select(0.,1.,rowing);
  let laden=select(0.,1.,model==0u||model==6u||model==7u);
  let standing=1.-walk;
  let low=role==5.||role==6.||passenger||scull;
  var responsePose:Recovery;
  if(responding){responsePose=recovery(hit,low,seed,cue.task.zw);}
  if(!exchange&&!cooking&&!climbing){
    let transfer=select(1.,1.-smoothstep(.021,.291,hit.y),responding);
    let flinch=cue.task.y*transfer;
    let pinch=abs(flinch);
    // Someone with both hands free can tuck their chin behind a
    // forearm. Drop onto bent knees and hinge at the waist, keeping
    // the feet in the same solve. See stature() for the sweep.
    let crouch=select(0.,smoothstep(.125,.64,o.motion.w)*smoothstep(.224,.741,pinch)*
      smoothstep(.457,.883,cue.action.y),role==0.&&laden<.5);
    responsePose.pelvis+=vec3f(0.,-.202*crouch,-.102*crouch);
    responsePose.torso.x+=.401*crouch;
    responsePose.skull.x-=.135*crouch;
    // Drop the knees first and turn the shoulders while the planted
    // ankle (or seat) remains fixed. Keep the eyes on the crossing.
    responsePose.pelvis+=select(vec3f(.069*flinch,-.086*pinch,-.023*pinch),vec3f(0.),low);
    responsePose.torso+=vec3f(.16*pinch,-.36*flinch,-flinch*select(.297,.409,rowing));
    responsePose.skull+=vec3f(.096*pinch,.194*flinch,flinch*.219);
  }
  // Bend at the knees and lean forward before offering an empty hand.
  // The second arm provides balance. Tools and both sides of a sale
  // retain their own target instead.
  responsePose.pelvis+=vec3f(.046*cue.task.w,-.232,.046)*concern;
  responsePose.torso+=vec3f(.438,-.064*cue.task.w,.086*cue.task.w)*concern;
  responsePose.skull+=vec3f(-.284,.026*cue.task.w,0.)*concern;
  let routine=select(1.,1.-responsePose.plant,adrift);
  let trading=select(0.,1.,role==1.||role==2.||role==5.);
  let vendor=select(0.,1.,role==1.||role==5.);
  let attention=.5+.5*sin(time*1.1+seed);
  let explain=select(act.bearing.w,deal.voice,exchange);
  let duck=shock*(1.-responsePose.plant)*(.21+.79*smoothstep(.21,.64,mood))*select(1.,.636,exchange);
  let talk=sin(time*(2.07+.44*mood)+seed)*standing*routine;
  let place=time*(.981+.736*fract(seed*5.89))+seed;
  let work=select(0.,.5+.5*sin(place),low)*(1.-shock)*select(1.,.26,passenger);
  let sell=smoothstep(.23,.938,explain)*vendor*(1.-shock);
  let bend=select(select(select(.114*sell,.181+.387*work,low),deal.bow,exchange),prep.lean,cooking);
  let response=sin(time*6.72+seed)*shock*routine;
  let phase=clock+.42;
  let sway=(.019*row+.026*sin(phase)*walk+select(.028,.016,low)*sin(seed+time*.712)*standing)*routine;
  let step=saturate(walk);
  let slot=u32(o.motion.x)*2u;
  var left:TargetLeg;var right:TargetLeg;
  if(rowing){
    left=brace(bearing,model,0u);right=brace(bearing,model,1u);
  }else if(climbing){
    left=stairFoot(bearing,model,0u,act.stance.z,act.step.x,slot,time);
    right=stairFoot(bearing,model,1u,act.stance.z,act.step.x,slot+1u,time);
  }else{
    left=reach(bearing,act,model,slot,0u,clock,time,rowing);
    right=reach(bearing,act,model,slot+1u,1u,clock+3.14159,time,rowing);
    if(low){
      left=kneel(bearing,model,0u,seed);
      right=kneel(bearing,model,1u,seed);
    }else{
      let pair=laneStep(bearing,left,right,slot,act.step.w);
      left=pair.left;right=pair.right;
    }
  }
  if(passenger||scull){
    // A bench is above the boards. Keep the knees forward and plant
    // the shoes under the thighs, not behind the seat.
    let offset=select(.341,.481,scull);
    let lt=vec3f(.149,.063,offset);
    let rt=vec3f(-.149,.063,offset-.064);
    left=TargetLeg((bearing*vec4f(lt,1.)).xyz,0.,(bearing*vec4f(lt-vec3f(0.,.063,0.),1.)).xyz,1.,.108);
    right=TargetLeg((bearing*vec4f(rt,1.)).xyz,0.,(bearing*vec4f(rt-vec3f(0.,.063,0.),1.)).xyz,1.,-.108);
  }
  if(responsePose.plant>.0001){
    left=balanceFoot(bearing,model,0u,hit,responsePose,left);
    right=balanceFoot(bearing,model,1u,hit,responsePose,right);
  }
  let planted=select(0.,responsePose.plant,hit.x==2.||hit.x==3.);
  let hipsAt=slide(bearing,vec3f(sway*(1.-planted),0.,0.));
  let flexL=bendFor(bearing,model,5u,(hipsAt*vec4f(pivot(model,5u),1.)).xyz,left.point);
  let flexR=bendFor(bearing,model,11u,(hipsAt*vec4f(pivot(model,11u),1.)).xyz,right.point);
  let posture=-.063*step*pow(abs(cos(phase)),2.)-mix(.181,.105,row)*duck-.016-row*(.061+.018*pull-.012*returnStroke);
  let hip=pivot(model,0u);
  let support=min(flexL,flexR);
  let adjust=select(.0,-.022-.011*sin(clock*2.),climbing);
  let normalBob=select(min(posture+adjust,max(-.229,support-.009)),.341-hip.y,low);
  let bob=mix(normalBob,select(-.016,.341-hip.y,low),responsePose.plant);
  let stoop=select(0.,.118-.092*bearing[2].z+.026*cos(clock*2.),climbing);
  let root=slide(bearing,vec3f(select(sway*(1.-planted),0.,low),bob,select(.0,-.113,low))+responsePose.pelvis);
  // A turn may start on a planted foot. Keep the pelvis aligned with
  // the supporting legs, then let the shoulders lead the change of route.
  let span=left.point-right.point;
  let along=dot(span,normalize(bearing[2].xyz));
  let across=dot(span,normalize(bearing[0].xyz));
  let narrow=(1.-smoothstep(.064,.211,across))*step;
  let footAxis=atan2(across,max(.045,abs(along)));
  let swivel=-sign(along)*clamp(.223-footAxis,0.,.497)*narrow;
  let hipAngle=(.113*cos(phase)*step*(1.-narrow)+swivel+.015*laden*sin(time*3.+seed))*(1.-planted);
  let hips=hinge(root,hip,vec3f(select(.025,0.,low),hipAngle,.041*sin(phase)*step+select(.028,.007,low)*talk)+responsePose.torso*vec3f(.19,.56,.46));
  let breath=.011*sin(time*2.32+seed);
  var spine=vec3f(.162*row+.139*pull-.062*returnStroke+(.056*step+.203*laden)*(1.-planted)+ .39*duck+stoop+bend+.041*vendor*attention+breath,-.051*cos(phase)*step,-sway*.87)*routine+responsePose.torso;
  if(scull){spine.x=.076+.362*pull+.284*duck;}
  let shoulders=vec3f(breath+.048*talk,(select(-.332*pull,0.,scull)-.132*cos(phase)*step+.081*talk+.182*look)*routine,.012*response);
  if(hit.x==3.&&laden>.5){
    let stop=braceLoad(model,hip,hip.y+bob+responsePose.pelvis.y,spine,shoulders);
    spine.x+=stop;
    responsePose.skull.x-=.71*stop;
  }
  let mid=hinge(root,hip,spine);
  let chest=hinge(mid,pivot(model,2u),shoulders);
  if(rowing&&!scull){
    // Recover the inboard length from the section used for the
    // standing Venetian stroke. Re-aim after wrist IK so the oar
    // always passes through the notch even as the man shifts his stance.
    let drive=strokes[i.x];
    let inboard=(.938-.365*.688+.365*drive.grip.x+.017*pull)/(1.-.365*drive.shaft.x);
    let notch=oarFrame[3].xyz-oarFrame[1].xyz*inboard;
    for(var it=0;it<3;it++){
      let held=adjustOar(bearing,chest,model,oarFrame);
      let h=mix(held[3],oarFrame[3],responsePose.reach);
      let old=normalize(oarFrame[1].xyz);
      let dir=normalize(h.xyz-notch);
      let axis=cross(old,dir);
      let dp=dot(old,dir);
      oarFrame=mat4x4f(vec4f(orient(oarFrame[0].xyz,axis,dp),0.),
                       vec4f(dir*length(oarFrame[1].xyz),0.),
                       vec4f(orient(oarFrame[2].xyz,axis,dp),0.),h);
    }
  }
  let neck=hinge(chest,pivot(model,3u),vec3f(-.17*pull-.189*laden-.434*stoop-.232*duck-.133*shock,.27*look,.022*talk)*routine+responsePose.skull);
  let shipLook=select(.0,.29*tanh(sin(.731*time+seed)*3.7)*(1.-shock),passenger);
  let focus=prep.aim+shipLook+(.22*tanh(sin(.87*time+seed*3.)*3.)+.106*sin(.93*time+seed))*select(1.,.289,exchange)*(1.-.719*offBalance)+.683*look;
  let lower=select(0.,.228+.087*bearing[2].z,climbing)+select(trading*(.14+.161*attention)+.075*laden+.042*sell,select(.253+.142*work,-.018+.161*work,passenger),low);
  let glance=hinge(neck,pivot(model,4u),vec3f(select(select(lower,deal.eyes,exchange),prep.nod,cooking)*(1.-shock)-.064*step-.637*cue.action.w*(1.-offBalance)-.086*shock+.031*talk+.038*response,focus,.046*sin(.83*time+seed))*routine);
  expression(idx,model,glance,time,seed,talk,trading*explain,shock,look,cue.action.w,hit);
  emit(idx,hips);emit(idx+1u,mid);emit(idx+2u,chest);emit(idx+3u,neck);emit(idx+4u,glance);
  var sampleFrame=bearing;
  if(exchange){
    sampleFrame=deal.frame;
    emit(idx+20u,sampleFrame);
  }else if(holding){
    // Rest the offered object in both palms, lift it while speaking and
    // withdraw it when startled. Slot 20 is shared by both IK goals and
    // the independently culled ceramic, food, flower or woven mesh.
    let offer=explain*(1.-shock);
    let rhythm=sin(phase*.731+seed);
    let delicate=sampleId==4u;
    let near=sampleId==5u||sampleId==2u;
    let small=select(.0,-.049,delicate);
    let cupped=vec3f(.067*sin(place)*cos(phase*.32),1.108+.046*rhythm+.143*offer+small,.331+.147*offer);
    let seated=vec3f(.044*cos(place)+.012,.527-.211*work+.038*rhythm,.263+.127*work+.045*offer);
    let shield=vec3f(-.057,select(1.094,.536,low),.279);
    let lap=vec3f(.017*cos(place),.419-.022*work+.014*rhythm+small,.223+.029*work);
    let rest=select(select(cupped,seated,low),lap,passenger);
    let anchor=mix(rest,shield,smoothstep(.16,.628,shock));
    let rock=select(.186,.079,near)*select(1.,.536,passenger);
    let tilt=vec3f(-.076+rock*cos(place),.214*sin(place*.79),rock*.812*sin(2.*place+.4));
    // The passenger lets go. The goods tip over on the deck and
    // remain aboard until the hands return to the seat.
    let loose=select(.0,interval(hit.y,.071,.417,4.173,4.697),adrift);
    let fallen=vec3f(-hit.z*.167,.029,.384);
    let spill=vec3f(.064,.826,hit.z*.072);
    let position=mix(anchor,fallen,loose);
    sampleFrame=hinge(slide(bearing,position),vec3f(0.),mix(tilt,spill,loose));
    emit(idx+20u,sampleFrame);
  }
  // People vary how they take the weight, even between two steps
  // of the same length. Rest the free forearm for part of a walk.
  // Keep the palm fixed on a mecapal while the elbow turns under it.
  let habit=traits(o.motion.x+6171.);
  let cycle=2.873+.911*habit.z;
  let stride=time/cycle+seed*.939;
  let decision=traits(floor(stride)+739.*o.motion.x+5071.);
  let pause=fract(stride);
  let settle=smoothstep(.061,.226,pause)*(1.-smoothstep(.587,.941,pause));
  let release=1.-smoothstep(.0,.764,max(shock,concern));
  let casual=select(.0,release,role==0.&&!holding&&!exchange&&!cooking);
  let balance=.36+.29*laden+.17*habit.z;
  let elbowRest=settle*casual*smoothstep(-.46,.826,decision.y);
  let counter=casual*(.129*sin(clock+seed+.873)*walk+.218*habit.y);
  let reposition=counter+elbowRest*(.282+.111*decision.w);
  var palmSupport=select(.0,responsePose.reach,hit.x==1.);
  if(hit.x==2.||hit.x==3.){
    let forward=hit.x==2.;
    palmSupport=interval(hit.y,.0,.071,select(2.997,3.276,forward),select(3.194,3.489,forward));
  }
  for(var k=0u;k<2u;k++){
    let base=5u+k*6u;
    let side=1.-2.*f32(k);
    let turn=clock+f32(k)*3.14159;
    let p0=pivot(model,base);
    var leg=left;
    if(k!=0u){leg=right;}
    let knee=solveLeg(bearing,hips,idx+base,model,base,side,leg,low&&!passenger&&!scull,adrift&&responsePose.plant>.018,hit,responsePose.plant);
    let upper=knee.x;let lowerLeg=knee.y;
    let lift=select(0.,1.,mood*side<0.||mood<.25);
    let nearArm=smoothstep(.05,.91,trading*(.39+.68*explain+.286*side*sin(seed+clock)));
    let protect=shock*select(.41,1.,side*(mood-.5)<0.);
    let character=traits(o.motion.x+37.);
    let style=.329+.069*character.x+.074*abs(act.bearing.x);
    let swing=style*cos(turn+.312+.089*character.w)*walk*(1.-.526*laden)+.036*cos(place*2.+side)+.049*character.z;
    let hold=select(0.,1.,(model==6u&&side>0.)||(model==0u&&side<0.&&mood>.521)||(model==7u&&side<0.));
    let pinch=select(u32(act.step.z)%2048u,u32(act.step.z)/2048u,k>0u);
    let close=smoothstep(.071,.839,f32(pinch)/2047.);
    let shield=close*smoothstep(.09,.57,protect);
    let guard=saturate(.729*protect+.181*lift*shock);
    let gesture=(1.-close*.826)*nearArm;
    let free=casual*(1.-hold)*(1.-close);
    let preferred=.5+.5*side*habit.x;
    let fold=(1.-hold)*(1.-close)*balance*(.215*free*preferred+elbowRest*(.531+.53*preferred));
    let roll=free*(.103*habit.z+.069*sin(turn-.487));
    let forward=.253*fold-.071*free*preferred;
    let upperArm=mix(swing+forward-.053-.49*gesture-.112*vendor-1.18*protect-.671*hold,-.277-.087*guard,shield);
    let elbow=mix(-.167-fold-.19*step-.164*cos(turn+.49)*step-gesture*(.85+.29*talk)-.823*protect-1.48*hold,
      -1.73-.524*guard,shield);
    let sleeved=model==1u||model==5u||model==8u||model==12u;
    let freeArm=select(.016,.181,sleeved);
    let flare=side*(freeArm+.023+.073*fold+.051*free*preferred-.016*step+.029*talk+.192*gesture+.238*protect*(1.-.832*close)+.079*lift*trading+.038*laden);
    let arm=hinge(chest,pivot(model,base+3u),vec3f(upperArm,-side*(.098+.341*nearArm+roll),flare));
    let forearm=hinge(arm,pivot(model,base+4u),vec3f(elbow,side*.068,-side*(.097+.063*trading)));
    let hand=hinge(forearm,pivot(model,base+5u),vec3f(.132+.161*talk+.123*fold,-side*(.129+.41*roll),-side*(.064+.157*nearArm-.074*fold)));
    var responseHand=responsePose;
    if(scull){
      var grip=oarFrame;
      if(k==0u){grip=secondFrame;}
      let targetHand=grip[3].xyz-bearing[2].xyz*.023+bearing[1].xyz*.043;
      let direction=normalize(grip[1].xyz);
      let pole=normalize(bearing[0].xyz*side*.631-bearing[1].xyz*.722-bearing[2].xyz*.338);
      workGrip(bearing,chest,idx+base+3u,model,base+3u,targetHand,direction,pole,length(bearing[0].xyz),.039);
    }else if(rowing){
      // Lift the near end by the throat first, then slide to the
      // working grip as the other hand takes the crossbar.
      let lower=adrift&&side>0.;
      let closeUp=select(.0,interval(hit.y,3.18,3.79,4.35,4.723),lower);
      let nearEnd=slide(oarFrame,vec3f(.0,.411*closeUp,.0));
      paddleGrip(bearing,chest,idx+base+3u,model,base+3u,side,nearEnd);
      if(lower){responseHand.reach*=1.-smoothstep(3.905,4.173,hit.y);}
    }else if(cooking){
      kitchenHand(bearing,chest,prep,idx+base+3u,model,base+3u,side);
    }else if(exchange){
      passItem(bearing,chest,deal,idx+base+3u,model,base+3u,side,u32(cue.task.w),place);
    }else if(holding){
      present(bearing,chest,sampleFrame,idx+base+3u,model,base+3u,side,sampleId,place);
    }else if(low||vendor>.5){
      tend(bearing,chest,idx+base+3u,model,base+3u,side,place,work,low,sell,mood,shock);
    }else if(hold>0.){
      carry(bearing,chest,glance,idx+base+3u,model,base+3u,side,reposition);
    }else{
      emit(idx+base+3u,arm);emit(idx+base+4u,forearm);emit(idx+base+5u,hand);
    }
    if(concern>.001){
      offerHand(bearing,chest,idx+base+3u,model,base+3u,side,side*cue.task.w>0.,concern);
    }
    // A carrier reaches with the hand on the departing side.
    // Keep the other wrist and fingers wrapped around the head strap.
    if(hit.x==7.&&side*hit.z<=0.){responseHand.reach=0.;}
    if(responseHand.reach>.001){
      catchHand(bearing,chest,idx+base+3u,model,base+3u,side,hit,responseHand,hold>.5);
    }
    turnSleeve(idx,model,k,length(bearing[1].xyz),concern>.001||responding||rowing||holding||exchange||hold>0.||low||vendor>.5,palmSupport);
    let clench=select(select(.212+.107*sin(turn+1.39)+.129*step,.959+.211*row,rowing||hold>0.),.484+.173*sin(place+side),holding);
    let catchGrip=deal.amount*select(1.,.074,exchange&&cue.task.w==4.&&side<0.);
    let open=select(saturate(max(concern,max(shock,nearArm))*(1.-hold)*(1.-row)),.341+.359*deal.voice,exchange);
    let grip=select(clench,.119+.059*sin(place+side)+.373*catchGrip,exchange);
    let curl=mix(select(grip,prep.reach,cooking),.083+select(.418,-.083,planted>.0)*responseHand.grasp,responseHand.reach);
    let spread=max(select(open,.147,cooking),responseHand.reach*.78);
    fingerPose(idx,model,base,k,side,curl,spread*(1.-.87*select(0.,responseHand.grasp,adrift)));
    let woman=sleeved;
    let soft=mix(upper,.71*upper,.825*smoothstep(.53,1.26,-upper));
    let hang=select(select(upper,soft,climbing),.469*upper+.209*lowerLeg,woman);
    var skirt=hinge(root,p0,vec3f(hang+.024*sin(turn-.74)*walk,.036*sin(phase),side*.023));
    if(!woman&&!climbing){
      let cloth=bones[idx+base].now;
      skirt=transpose(mat4x4f(cloth[0],cloth[1],cloth[2],vec4f(0.,0.,0.,1.)));
    }
    if(scull&&k==0u){emit(idx+17u,secondFrame);}
    else{emit(idx+17u+k,skirt);}
  }
  let cloth=hinge(chest,pivot(model,2u),vec3f(.102+.068*step+.106*sin(turning(time,seed)),.11*cos(phase+.33)*walk,.064*talk));
  // The boatman has no mantle. His free palette slot carries the paddle.
  if(rowing){emit(idx+19u,oarFrame);}else if(!passenger){emit(idx+19u,cloth);}
}
fn turning(time:f32,seed:f32)->f32{return 1.78*time+seed;}
fn orient(v:vec3f,axis:vec3f,dp:f32)->vec3f{
  return v+cross(axis,v)+cross(axis,cross(axis,v))/max(.0001,1.+dp);
}
fn bindLimb(m:mat4x4f,bind:vec3f,bindDir:vec3f,origin:vec3f,dir:vec3f)->mat4x4f{
  let a=normalize((m*vec4f(bindDir,0.)).xyz);let b=normalize(dir);
  let dp=dot(a,b);let axis=cross(a,b);
  let x=orient(m[0].xyz,axis,dp);let y=orient(m[1].xyz,axis,dp);let z=orient(m[2].xyz,axis,dp);
  return mat4x4f(vec4f(x,0.),vec4f(y,0.),vec4f(z,0.),vec4f(origin-x*bind.x-y*bind.y-z*bind.z,1.));
}
struct Grasp{wrist:vec3f,x:vec3f,y:vec3f,z:vec3f}
fn bindPalm(frame:mat4x4f,paddle:mat4x4f,side:f32)->Grasp{
  // Hands are closed with the thumb along the timber. The upper palm
  // presses down on the cross piece and the lower palm wraps the shaft.
  let top=side<0.;
  let grip=(paddle*vec4f(0.,select(-.466,-.039,top),0.,1.)).xyz;
  let scale=length(frame[0].xyz);
  let rise=dot(grip-frame[3].xyz,frame[1].xyz)/(scale*scale);
  let forward=frame[2].xyz+select(-.249,.31+1.26*(rise-1.281),top)*frame[1].xyz;
  let z=paddle[1].xyz;
  let y=normalize(z*dot(z,forward)/(scale*scale)-forward)*scale;
  let x=cross(y,z)/scale;
  let wrist=grip+side*.042*x+.085*y-.015*z;
  return Grasp(wrist,x,y,z);
}
// Project the full rigid shaft, keeping both hands within their allowed
// arm spans even when the paddler lowers a shoulder to dodge the eagle.
fn adjustOar(frame:mat4x4f,torso:mat4x4f,model:u32,paddle:mat4x4f)->mat4x4f{
  let a0=pivot(model,8u);
  let a1=pivot(model,9u);
  let a2=pivot(model,10u);
  let scale=length(frame[0].xyz);
  let span=(distance(a0,a1)+distance(a1,a2)-.006)*scale;
  let p0=bindPalm(frame,paddle,1.).wrist-(torso*vec4f(a0,1.)).xyz;
  let p1=bindPalm(frame,paddle,-1.).wrist-(torso*vec4f(pivot(model,14u),1.)).xyz;
  var fix=vec3f(0.);
  for(var j=0;j<4;j++){
    let a=p0+fix;
    fix-=a*max(0.,1.-span/max(length(a),.001));
    let b=p1+fix;
    fix-=b*max(0.,1.-span/max(length(b),.001));
  }
  return mat4x4f(paddle[0],paddle[1],paddle[2],paddle[3]+vec4f(fix,0.));
}
fn paddleGrip(frame:mat4x4f,torso:mat4x4f,joint:u32,model:u32,first:u32,side:f32,paddle:mat4x4f){
  let hand=bindPalm(frame,paddle,side);
  let scale=length(frame[0].xyz);
  let pole=normalize((frame*vec4f(side*.791,-.644,-.173,0.)).xyz);
  let prior=bones[joint+2u].now;
  workGrip(frame,torso,joint,model,first,hand.wrist,-hand.y,pole,scale,0.);
  let anchor=pivot(model,first+2u);
  let p=vec4f(anchor,1.)*bones[joint+2u].now;
  let base=p-hand.x*anchor.x-hand.y*anchor.y-hand.z*anchor.z;
  emit(joint+2u,mat4x4f(vec4f(hand.x,0.),vec4f(hand.y,0.),vec4f(hand.z,0.),vec4f(base,1.)));
  bones[joint+2u].previous=prior;
}
fn present(frame:mat4x4f,torso:mat4x4f,base:mat4x4f,joint:u32,model:u32,first:u32,side:f32,prop:u32,phase:f32){
  let scale=length(frame[1].xyz);
  let radius=array<f32,6>(0.,.079,.107,.108,.035,.124)[prop];
  let level=select(-.032,.027*side,prop==4u);
  let q=vec3f(side*radius,level,.023*side+.018*cos(phase*2.6));
  let center=(base*vec4f(q,1.)).xyz;
  let finger=normalize((base*vec4f(-side*.493,.217,.722,0.)).xyz);
  let wrist=center-finger*(.074*scale)+frame[0].xyz*side*.019;
  let pole=normalize((frame*vec4f(side*.92,-1.,-.293,0.)).xyz);
  workGrip(frame,torso,joint,model,first,wrist,finger,pole,scale,.074);
}
fn tend(frame:mat4x4f,torso:mat4x4f,joint:u32,model:u32,first:u32,side:f32,phase:f32,work:f32,low:bool,sell:f32,mood:f32,shock:f32){
  let scale=length(frame[1].xyz);
  let busy=select(.23,1.,side*(mood-.5)>.0);
  let wave=sin(phase*1.33+side*2.31);
  let pull=sell*busy;
  var palm=vec3f(.141*side+.048*wave, .937+.233*pull+.066*wave, .318+.291*pull+.048*wave);
  var fingerAxis=vec3f(-.539*side,-.317+.47*pull,.76);
  if(low){
    palm=vec3f(side*(.149+.041*wave)+.071*work*wave,.458-.274*work*busy+.039*wave,.327+.237*busy+.083*work);
    fingerAxis=vec3f(-.492*side,-.376-.52*work,.73);
  }
  let rise=smoothstep(.093,.71,shock);
  palm=mix(palm,vec3f(side*.187,select(1.374,.847,low),.286),rise);
  let pole=normalize((frame*vec4f(side*.85,-.83,-.33,0.)).xyz);
  let finger=normalize((frame*vec4f(mix(fingerAxis,vec3f(-.247*side,.83,.27),rise),0.)).xyz);
  let wrist=(frame*vec4f(palm,1.)).xyz-finger*.072*scale;
  workGrip(frame,torso,joint,model,first,wrist,finger,pole,scale,.072);
}
fn strap(head:mat4x4f,torso:mat4x4f,local:vec3f)->vec3f{
  let q=vec4f(local,1.);
  return mix((torso*q).xyz,(head*q).xyz,smoothstep(-.246,.011,local.z));
}
fn carry(frame:mat4x4f,torso:mat4x4f,head:mat4x4f,joint:u32,model:u32,first:u32,side:f32,roll:f32){
  // Follow the very same head/chest blend as the two cords of the
  // mecapal. Orient the palm across the curve, independently of the arm.
  let skull=pivot(model,4u);
  let before=strap(head,torso,skull+vec3f(side*.071,.067,-.022));
  let tie=vec3f(side*.111,skull.y+.034,-.071);
  let grip=strap(head,torso,tie);
  let after=strap(head,torso,vec3f(side*.146,skull.y-.026,-.143));
  let scale=length(frame[1].xyz);
  let z=normalize(after-before);
  let down=normalize(cross(z,head[0].xyz));
  let across=cross(down,z);
  let y=normalize(down+side*.392*across);
  let x=cross(y,z);
  let wrist=grip+scale*(side*.048*x+.109*y-.017*z);
  let pole=normalize((frame*vec4f(side*(1.013-.579*roll),-.873-.492*roll,.77+.836*roll,0.)).xyz);
  let prior=bones[joint+2u].now;
  workGrip(frame,torso,joint,model,first,wrist,normalize(-y-.13*side*x+.228*z),pole,scale,-1.);
  let anchor=pivot(model,first+2u);
  let p=vec4f(anchor,1.)*bones[joint+2u].now;
  let offset=p-scale*(x*anchor.x+y*anchor.y+z*anchor.z);
  emit(joint+2u,mat4x4f(vec4f(x*scale,0.),vec4f(y*scale,0.),vec4f(z*scale,0.),vec4f(offset,1.)));
  bones[joint+2u].previous=prior;
}
// For loose work use the point on the bowl, cloth or produce as the
// target. Roll the elbow toward an easier reach before distributing the
// remaining angle between the forearm and open hand. The paddle and
// mecapal have their own fixed contact frames and never slide.
fn workGrip(frame:mat4x4f,torso:mat4x4f,joint:u32,model:u32,first:u32,wrist:vec3f,finger:vec3f,pole:vec3f,scale:f32,handle:f32){
  let a0=pivot(model,first);let a1=pivot(model,first+1u);let a2=pivot(model,first+2u);
  let start=(torso*vec4f(a0,1.)).xyz;
  let L=distance(a1,a0)*scale;let R=distance(a2,a1)*scale;
  let reach=max(0.,handle)*scale;
  let anchor=wrist+finger*reach;
  var aim=finger;
  var elbow=vec3f(0.);
  var end=vec3f(0.);
  let passes=select(1u,3u,handle>0.);
  for(var i=0u;i<passes;i++){
    let delta=anchor-aim*reach-start;
    let dir=normalize(delta);
    let reference=normalize(pole-dot(pole,dir)*dir);
    let C=clamp(length(delta),.037,L+R-.0001);
    let theta=cosineRule(L,C,R);
    let bend=L*sin(theta);
    let along=L*cos(theta);
    end=start+dir*C;
    let firstArm=normalize(dir*(C-along)-reference*bend);
    let angle=1.-smoothstep(.269,.893,dot(firstArm,finger));
    let blend=select(select(.0,.636,handle<0.),.461,handle>0.)*angle;
    let around=normalize(reference-blend*(finger-dir*dot(dir,finger)));
    elbow=start+dir*along+around*bend;
    if(handle>0.){
      let out=normalize(end-elbow);
      // Soften the end of the reach to avoid a snapping change of grip
      // when a trader begins to shield the face.
      let align=dot(out,finger);
      let cosine=mix(max(align,.784),1.,.073*(1.-smoothstep(.731,.896,align)));
      let turn=finger-out*align;
      let amount=sqrt(max(0.,1.-cosine*cosine)/max(.000001,dot(turn,turn)));
      aim=normalize(out*cosine+turn*amount);
    }
  }
  let handAxis=select(.012,-.012,first==8u);
  emit(joint,bindLimb(frame,a0,a1-a0,start,elbow-start));
  emit(joint+1u,bindLimb(frame,a1,a2-a1,elbow,end-elbow));
  emit(joint+2u,bindLimb(frame,a2,vec3f(handAxis,-.092,.021),end,aim));
}

fn reachHand(frame:mat4x4f,torso:mat4x4f,joint:u32,model:u32,first:u32,wrist:vec3f,finger:vec3f,pole:vec3f,scale:f32){
  let a0=pivot(model,first);let a1=pivot(model,first+1u);let a2=pivot(model,first+2u);
  let start=(torso*vec4f(a0,1.)).xyz;
  let dir=normalize(wrist-start);
  let axis=normalize(pole-dot(pole,dir)*dir);
  let L=distance(a1,a0)*scale;let R=distance(a2,a1)*scale;
  let C=clamp(length(wrist-start),.037,L+R-.0001);
  let theta=cosineRule(L,C,R);
  let elbow=start+L*(dir*cos(theta)+axis*sin(theta));
  let end=start+dir*C;
  emit(joint,bindLimb(frame,a0,a1-a0,start,elbow-start));
  emit(joint+1u,bindLimb(frame,a1,a2-a1,elbow,end-elbow));
  emit(joint+2u,bindLimb(frame,a2,vec3f(0.,-1.,.17),end,finger));
}
`,V2=`struct Frame {
  clip:mat4x4f,
  inv:mat4x4f,
  previous:mat4x4f,
  shadow:array<mat4x4f,4>,
  mirror:mat4x4f,
  eye:vec4f,       // view origin, time
  sun:vec4f,       // unit light direction, frame number
  screen:vec4f,    // current width, height, pass, seconds per frame
  focus:vec4f,     // actual camera, quality factor
  eagle:vec4f,     // bird centre and contact strength
  params:vec4f,    // exposure, direct, indirect, flight speed
  optic:vec4f,     // pixel focal length, near, far, valid history
  post:vec4f,      // occlusion, sharpness, shutter, bloom
  jitter:vec4f,    // camera sample offset since prior frame, current offset
  lightField:vec4f, // indirect mix, sky, bounce, hemisphere bias
  air:vec4f,        // apparent solar radius, shafts, aerosols, print
  lake:vec4f,       // slope, water turbidity, reflected radiance, fetch
  weather:vec4f,    // river mist, horizon, solar aureole, panorama
  valleySun:mat4x4f,
  shallows:vec4f, // refraction, wet surfaces, reflected beam and sky
  lens:vec4f,     // automatic exposure, vignette, site wear, continuous shot
  nearby:vec4f,   // local diffuse transfer, returned energy, thickness, diagnostics
  softness:vec4f, // screen contact, skin, fibre and limb curvature
  hearth:vec4f, // local lamp power, combustion, enclosed light and debug
  probes:vec4f, // precinct and market light fields
  foreground:mat4x4f,
  aperture:vec4f,
  paving:vec4f, // slab relief and deposition
  plumage:vec4f, // vane shading, sheen, forward transmission and flexibility
  oldEye:vec4f, // preceding optical centre and focal length in pixels
  oldBird:vec4f, // preceding bird position and airspeed
  contacts:array<vec4f,6>, // three pairs of position/time and direction/amplitude
  chase:vec4f, // chase visibility, centre and strength of exit foam
  dive:vec4f, // tuck into water, depth (metres), retained water, exit
  oldDive:vec4f,
  survey:vec4f, // heading, longitude concentration and fresh flag
  drift:vec4f, // displacement relative to cloud deck, survey index
  embers:vec4f, // smoke amplitude, spray age, density and seed
  beam:vec4f, // spectral irradiance of the sun, sample limit
  bank:vec4f, // cloud origin and slope of the sun ray
}
@group(0) @binding(0) var<uniform> f:Frame;
@group(0) @binding(1) var atlas:texture_2d_array<f32>;
@group(0) @binding(2) var surface:texture_2d_array<f32>;
@group(0) @binding(3) var repeatTex:sampler;
@group(0) @binding(4) var panorama:texture_2d<f32>;
@group(0) @binding(5) var envFilter:sampler;
const PI=3.14159265;
const TAU=6.28318531;
// Integrate continuously to the far wall of the valley. The first
// steps are smaller than a hand, the last cross entire ridges.
const AIR_END=8184.;
const AIR_NEAR=8.;
const AIR_RATE=10.;  // log2(1 + AIR_END / AIR_NEAR)
fn airDistance(t:f32)->f32{return AIR_NEAR*(exp2(t*AIR_RATE)-1.);}
fn airSlice(s:f32)->f32{return log2(1.+min(AIR_END,s)/AIR_NEAR)/AIR_RATE;}
const luminance=vec3f(.2126,.7152,.0722);
fn sunSpectrum()->vec3f{
  return f.beam.xyz;
}
fn square(x:f32)->f32{return x*x;}
fn pow5(x:f32)->f32{let q=x*x;return q*q*x;}
fn unit(v:vec3f)->vec3f{return v*inverseSqrt(max(dot(v,v),1e-13));}
// Horizontal cells follow the transmitted solar ray. This keeps the narrow
// columns of focused light aligned between depth samples in a low sun.
fn submergedSun()->vec3f{
  let q=f.sun.xz*.75019;
  return vec3f(q.x,sqrt(max(.001,1.-dot(q,q))),q.y);
}
fn eagleSun()->vec3f{
  if(f.eagle.y>=.013){return f.sun.xyz;}
  return unit(mix(f.sun.xyz,submergedSun(),smoothstep(-.013,.339,-f.eagle.y)));
}
fn prismCentre(s:vec3f)->vec2f{
  let span=clamp(.56*(f.eagle.xz-f.focus.xz),vec2f(-2.1),vec2f(2.1));
  let middle=f.focus.xz+span+clamp(-.5*(f.focus.y+f.eagle.y),.89,2.687)*(s.xz/s.y);
  return floor(middle*16.+.5)/16.;
}
fn usePrism()->bool{
  return f.shallows.z>.001&&(f.focus.y<.36||(f.dive.x>.001&&f.eagle.y<1.32));
}
fn lakeSide(y:f32)->f32{return select(y+.03,.036-y,f.focus.y<-.014);}
const PORT_RADIUS=.229;
// A finite port intersects a crest at a different place for each ray.
// The camera centre alone would switch the whole field in one instant.
fn observedLevel(field:texture_3d<f32>,s:sampler,q:vec2f)->f32{
  if(!usePrism()){return 0.;}
  let xz=q-prismCentre(submergedSun());
  let k=1.-smoothstep(7.18,7.94,max(abs(xz.x),abs(xz.y)));
  let uv=vec3f((xz*16.+vec2f(128.,192.))/320.,.5/12.);
  return (textureSampleLevel(field,s,uv,0.).b-.5)*(.729927*k);
}
fn portDistance(field:texture_3d<f32>,s:sampler,ray:vec3f)->f32{
  let q=f.focus.xyz+PORT_RADIUS*ray;
  return q.y-observedLevel(field,s,q.xz);
}
// A vertical light plane carries both power and the first moment of
// the reflected elevation. Each half occupies twelve slices. Protect
// both sides of the atlas from cross-filtering at the folds.
fn reflectedSlice(field:texture_3d<f32>,s:sampler,x:f32,h:f32,z:f32)->vec2f{
  let k=select(z,z-12.,z>=12.);
  let uvw=vec3f(x+.5,clamp(10.*h,.5,63.5)/320.,(k+.5)/12.);
  let v=textureSampleLevel(field,s,uvw,0.);
  let m=select(v.rb,v.ga,z>=12.);
  return m*(m.x/.461);
}
// Resolve between the two planes that bracket the receiving surface,
// following the chief reflected ray. Interpolation at constant height
// double-images the narrow bright bands from moving wave fronts.
fn reflectedPower(field:texture_3d<f32>,s:sampler,q:vec2f,h:f32)->vec2f{
  let z=clamp(11.5+q.y*24.,.0,23.);
  let k=floor(z);
  let rise=1.5*f.sun.y/length(f.sun.xz);
  let dh=h-rise*fract(z);
  let a=reflectedSlice(field,s,q.x,dh,k);
  let b=reflectedSlice(field,s,q.x,dh+rise,min(k+1.,23.));
  let lo=1.-smoothstep(-.043,.094,dh);
  let hi=smoothstep(6.29,6.48,dh+rise);
  let power=mix(a,b,mix(mix(fract(z),1.,lo),.0,hi));
  return vec2f(power.x,clamp(power.y/max(.0001,power.x),.008,.999));
}
fn spin(v:vec2f,a:f32)->vec2f{
  let c=cos(a);let s=sin(a);return vec2f(c*v.x-s*v.y,s*v.x+c*v.y);
}
fn hash(p:vec2f)->f32{
  var a=fract(p.xyx*vec3f(.1031,.103,.0973));
  a+=dot(a,a.yzx+33.33);
  return fract((a.x+a.y)*a.z);
}
fn noise(p:vec2f)->f32{
  let i=floor(p);var a=fract(p);a=a*a*(3.-2.*a);
  return mix(mix(hash(i),hash(i+vec2f(1.,0.)),a.x),mix(hash(i+vec2f(0.,1.)),hash(i+1.),a.x),a.y);
}
fn ig(p:vec2f)->f32{return fract(52.982*fract(dot(p,vec2f(.06711056,.00583715))));}
fn canopyMaterial(id:u32)->bool{return id==25u||id==65u||id==70u;}
fn surfaceLayer(id:u32)->u32{
  if(id>=71u){return 0u;}
  // Layers are dense. Numbers 30..40 tag shading models on the geometry.
  if(id==70u){return 48u;}
  if(id==65u){return 45u;}
  if(id==66u){return 46u;}
  if(id==60u){return 44u;}
  if(id==55u){return 40u;}
  if(id>=56u||id==52u||id==53u||id==54u){return 0u;}
  if(id>=47u){return id-12u;}
  if(id==32u){return 2u;}
  if(id==46u){return 29u;}
  if(id>=41u && id<=45u){return id-11u;}
  if(id>=30u){return 0u;}
  return id;
}
fn reflectance(index:u32)->vec3f{
  if(index<=8u){
    let gain=array<f32,9>(1.,2.46,1.72,2.31,1.34,3.18,1.23,.94,1.);
    return vec3f(gain[index]);
  }
  if(index>=27u&&index<=34u){
    let scanned=array<vec3f,8>(vec3f(1.),vec3f(1.),vec3f(1.15,1.26,1.46),
      vec3f(2.13,3.02,4.53),vec3f(1.45,1.91,2.22),vec3f(1.14,1.23,1.52),
      vec3f(1.39,1.47,1.5),vec3f(2.79,3.09,3.64));
    return scanned[index-27u];
  }
  return vec3f(1.);
}
// A single projection has a one-pixel footprint. The display resolves
// several displaced samples, so leave a little more bandwidth for its
// reconstruction. The same footprint must drive cutout and colour.
fn paintWidth(id:u32,mode:u32)->f32{
  if(mode==1u){return .617;}
  if(id==16u||canopyMaterial(id)||id==40u||id==61u){return 1.;}
  // In the moving crowd, retain the shorter wavelength variation
  // of loom and hair resolved by the jittered raster. Skin and
  // coverage masks keep their original footprint.
  let weave=id==23u||id==51u||id==66u;
  let hair=id==52u;
  let width=select(.782,.743,mode==11u);
  return select(width,.584,weave||hair);
}
fn ndcToUv(p:vec2f)->vec2f{return p*vec2f(.5,-.5)+.5;}
fn viewDepth(depth:f32)->f32{
  return f.optic.y/(depth+(1.-depth)*f.optic.y/f.optic.z);
}
fn projectBack(uv:vec2f,z:f32)->vec3f{
  let p=f.inv*vec4f(uv*vec2f(2.,-2.)-vec2f(1.,-1.),z,1.);
  return p.xyz/p.w;
}
struct Screen { @builtin(position) h:vec4f, @location(0) uv:vec2f }
@vertex fn full(@builtin(vertex_index) i:u32)->Screen{
  let uv=vec2f(f32(i&1u)*2.,f32(i&2u));
  return Screen(vec4f(uv*vec2f(2.,-2.)-vec2f(1.,-1.),0.,1.),uv);
}
// The low cloud layer is in the same coordinate system as the city. A
// ray through a break in that layer lights the roofs, the lake, the bird
// and the intervening air. All four see the same advected coordinates.
// Keep the brighter upper air farther away than this first low bank.
fn upperWind(time:f32)->vec2f{
  let a=time*.0038;
  return vec2f(511.*sin(a),289.*(1.-cos(a)));
}
fn cloudHeight(ray:vec3f)->f32{
  let h=max(.0,ray.y-.17355);
  return 411.+1168.*h*h/(h+.123);
}
fn plateCoord(q:vec3f)->vec2f{
  let elevation=atan2(max(0.,q.y),max(.000001,length(q.xz)));
  // Preserve the vertical aspect of the lower clouds. Fog hides the
  // horizontal strip that falls below the photographic horizon.
  let altitude=max(.002,elevation-.07152805*(1.-smoothstep(.36,1.57,elevation)));
  return vec2f(.618652344+(atan2(q.x,-q.z)+.45992)/TAU,.5-altitude/PI);
}
fn skyPath(ray:vec3f,p:vec3f)->vec2f{
  let deck=cloudHeight(ray);
  let slope=max(.061*deck,deck-min(.86*deck,p.y));
  let q=ray.xz*slope+max(.0,ray.y)*(p.xz-upperWind(f.eye.w));
  return plateCoord(vec3f(q.x,ray.y*deck,q.y));
}
// A single sky survey does not extend indefinitely across the valley.
// Ease out the apparent parallax in the far districts to keep the cloud
// bank above the horizon. The light projection itself stays in metres.
fn skyStation(p:vec3f,t:f32)->vec3f{
  let wind=upperWind(t);
  let offset=p.xz-wind;
  let r=length(offset);
  let extension=max(0.,r-239.);
  let limited=min(r,239.)+extension/(1.+extension/173.);
  let q=wind+offset*(limited/max(1.e-5,r));
  return vec3f(q.x,min(78.,p.y),q.y);
}
// The same 3D cloud blocks the solar beam in the city, the mirror
// and the moving volume. The camera can pass through a shadow at a
// different time from the market below it. Coordinates are in metres.
const STORM_BASE=339.;
const STORM_DEPTH=216.;
const STORM_SPAN=1728.;
fn stormFlow(time:f32)->vec2f{return time*vec2f(4.271,-.133);}
fn stormCoordinate(xz:vec2f)->vec2f{
  return (xz+f.bank.xy-stormFlow(f.eye.w))/STORM_SPAN;
}
fn sunlightField(p:vec3f)->vec3f{
  let q=stormCoordinate(p.xz+f.bank.zw*(STORM_BASE-p.y));
  let uv=(vec2f(2050.,2562.)+fract(q)*384.)/vec2f(textureDimensions(panorama));
  return textureSampleLevel(panorama,envFilter,uv,0.).rgb;
}
// Four cumulative depths in a solar coordinate frame. Use the sun ray
// through the actual surface, even for water and reflected views.
fn smokeWindow(p:vec3f)->f32{
  if(p.y>48.||f.embers.x<=0.){return 1.;}
  let q=p.xz-f.bank.zw*p.y;
  let radius=max(abs(q.x),abs(q.y));
  if(radius>=638.){return 1.;}
  let uv=(vec2f(1632.,3008.)+896.*(q/1280.+.5))/vec2f(textureDimensions(panorama));
  let field=textureSampleLevel(panorama,envFilter,uv,0.);
  let w=saturate((p.y-vec4f(1.,8.,17.,29.))/vec4f(7.,9.,12.,19.));
  let mass=dot(field,vec4f(1.,w.xyz)-w);
  return exp(-mass*(1.-smoothstep(572.,637.,radius)));
}
// Lower filaments on the shadow side of the cloud bank. Advect in
// solar coordinates. Shafts, the wing, ground and the mirror all see the
// same openings, including the thin edge where a shadow crosses a roof.
fn brokenBank(p:vec3f)->f32{
  if(p.y>329.){return 1.;}
  let point=p.xz-f.sun.xz*(p.y/max(.118,f.sun.y))-(f.eye.w-22.)*vec2f(2.513,-.219);
  let axis=vec2f(.704,.710);
  let q=vec2f(dot(point,axis),dot(point,vec2f(-axis.y,axis.x)));
  let bank=smoothstep(56.,111.,q.x+.19*q.y)*(1.-smoothstep(349.,712.,q.x))*
    (1.-smoothstep(275.,550.,abs(q.y)));
  if(bank<.0001){return 1.;}
  let pocket=noise(q*vec2f(.0197,.0114)+vec2f(7.19,1.124));
  let haze=noise(q*vec2f(.053,.0281)+pocket*.318);
  let wind=noise(q*vec2f(.0059,.0054)+vec2f(1.311,.318));
  let shadow=smoothstep(.304,.671,pocket*.523+haze*.196+wind*.281);
  return 1.-(.278+.658*shadow)*bank*(1.-smoothstep(221.,329.,p.y));
}
fn sunThroughCloud(p:vec3f)->f32{
  let fields=sunlightField(p);
  let insolation=fields.x;
  let strength=1.-smoothstep(272.,539.,p.y);
  // Forward scattering from the bright fringe slightly lifts the
  // incident illumination at a sun break. A dense bank extinguishes
  // the shaft before it reaches the lower haze.
  let covered=insolation*(.527+.473*insolation);
  return mix(1.,.20+.80*covered,f.weather.w*strength*select(1.,.366,f.sun.y>.6))*smokeWindow(p)*brokenBank(p);
}
// A continuous angular warp concentrates samples in the forward field
// and near the ridge line. Derive the heading from the homogeneous row
// shared by the eye, reflection and the weather compute pass. The roll
// of the camera never tips the real cloud bank or its shadow.
fn skyHeading(camera:mat4x4f)->vec3f{
  let axis=vec2f(camera[0].w,camera[2].w);
  let norm=length(axis);
  let front=select(vec2f(0.,-1.),axis/max(.00001,norm),norm>.00001);
  return vec3f(front,.639*smoothstep(.143,.837,norm));
}
fn domeAddress(d:vec3f,heading:vec3f)->vec2f{
  let front=heading.xy;
  let radial=length(d.xz);
  let lateral=dot(d.xz,vec2f(-front.y,front.x));
  let advance=dot(d.xz,front);
  let k=heading.z;
  let a=atan2(lateral*sqrt(1.-k*k),advance-k*radial);
  let h=atan2(d.y,max(.0000001,radial));
  let t=saturate((h-.074)/1.49679633);
  let uv=vec2f(.5+a/TAU,t/(.468+.532*t));
  return vec2f(4100.,3076.)+uv*vec2f(2048.,576.);
}
fn angularSky(d:vec3f)->vec4f{
  if(d.y<.074){return vec4f(0.,0.,0.,1.);}
  // The projected point on the advecting deck stays fixed during a
  // turn. Direction ratios survive the parallax shear without division
  // by a near-horizontal ray or a second normalization.
  let reuse=f.survey.w<.5;
  let direction=d+select(vec3f(0.),f.drift.xyz,reuse)*(d.y/max(26.,STORM_BASE+68.-f.eye.y));
  let at=domeAddress(direction,select(skyHeading(f.clip),f.survey.xyz,reuse));
  return textureSampleLevel(panorama,envFilter,at/vec2f(textureDimensions(panorama)),0.);
}
// Venice: the deck used to stop at 4.2° with a hard edge over a darker bare band (a grey wall over the
// lagoon from altitude). Continue it to the horizon, compressed and blurred, as distant cloud in haze.
fn horizonSky(d:vec3f)->vec4f{
  let floor=.074;
  if(!lagoonEdition||d.y>=floor){return angularSky(d);}
  let y=max(d.y,.0);
  let flat=unit(vec3f(d.x,0.,d.z));
  let e=floor+(floor-y)*2.;
  let lifted=flat*sqrt(1.-e*e)+vec3f(0.,e,0.);
  let reuse=f.survey.w<.5;
  let direction=lifted+select(vec3f(0.),f.drift.xyz,reuse)*(lifted.y/max(26.,STORM_BASE+68.-f.eye.y));
  let at=domeAddress(direction,select(skyHeading(f.clip),f.survey.xyz,reuse));
  let blur=mix(2.,0.,smoothstep(.0,floor,y));
  let far=textureSampleLevel(panorama,envFilter,at/vec2f(textureDimensions(panorama)),blur);
  return mix(vec4f(0.,0.,0.,1.),far,.15+(1.-.15)*smoothstep(.0,floor,y));
}
fn lowerSky(d:vec3f,background:vec3f,ct:f32)->vec3f{
  let field=horizonSky(d);
  let sky=mix(background,background*field.a+10.*field.rgb,f.weather.w);
  // A low sun still lights the dome overhead. Use the same incident
  // field on the lens, in the reflected cone, across a roof and in
  // the volume under water. Never scale the direct solar disc here.
  let slant=1.-smoothstep(.196,.6,f.sun.y);
  let diffuse=mix(vec3f(1.),vec3f(1.649,1.701,1.779),slant);
  return sky*diffuse;
}
// Flor's calibrated world. High clouds are behind the local, advected
// weather volume. A single sample covers the lens, reflection, froxel
// illumination and the directions integrated by the indirect light solver.
// The analytic solar disc has its own visibility. The probe has no direct beam.
const ICE_HEIGHT=4580.;
fn measuredUpper(d:vec3f)->vec3f{
  let p=skyStation(f.eye.xyz,f.eye.w);
  let shear=(p.xz-upperWind(f.eye.w))/max(100.,ICE_HEIGHT-p.y);
  let pin=smoothstep(.031,.247,length(d-f.sun.xyz));
  let view=d.xz+max(.0,d.y)*pin*shear;
  // Express the ray in Blender's east/north/up basis aligned to the beam.
  // Correct both bearing and elevation for the higher sun in the ports.
  let s=f.sun.xyz;
  let h=length(s.xz);
  let a=s.xz/max(.0001,h);
  let front=dot(view,a);
  let left=dot(view,vec2f(a.y,-a.x));
  let q=vec2f(h*front+s.y*d.y,h*d.y-s.y*front);
  let x=dot(q,vec2f(.78975997,-.613416));
  let z=dot(q,vec2f(.613416,.78975997));
  let latitude=atan2(max(0.,z),max(.000001,length(vec2f(x,left))));
  let longitude=atan2(left,x+1.e-8);
  let st=vec2f(fract(.5+(.625097171-longitude)/TAU),latitude/PI);
  let uv=(vec2f(2.)+vec2f(4096.,2048.)*st)/vec2f(textureDimensions(panorama));
  let value=textureSampleLevel(panorama,envFilter,uv,0.).rgb;
  return 1.58*value/max(vec3f(.046),1.-value);
}
fn skyTravel(d:vec3f)->vec3f{
  // Reproject the moving cloud instead of a fixed point at infinity.
  let clock=f.eye.w;
  let wind=upperWind(clock)-upperWind(clock-f.screen.w);
  let now=skyStation(f.eye.xyz,clock);
  let old=now-skyStation(f.oldEye.xyz,clock-f.screen.w)-vec3f(wind.x,0.,wind.y);
  let height=max(28.,select(cloudHeight(d),ICE_HEIGHT,f.sun.y>.6)-now.y);
  let fixed=1.-smoothstep(.014,.113,length(d-f.sun.xyz));
  let weight=smoothstep(.082,.164,d.y)*(1.-fixed);
  let advection=stormFlow(clock)-stormFlow(clock-f.screen.w);
  let travel=f.eye.xyz-f.oldEye.xyz-vec3f(advection.x,0.,advection.y);
  let weatherSize=1.-angularSky(d).a;
  let turn=mix(old/height,travel/max(47.,STORM_BASE+68.-f.eye.y),smoothstep(.076,.83,weatherSize));
  return d+turn*(d.y*weight);
}
// At the top of the local air volume, the engine uses the same
// atmosphere for the sky, the cloud lighting, rough surfaces and water.
// The direct astronomical disc is added once, outside the scattering.
fn upperAtmosphere(h:f32,cosine:f32)->vec3f{
  let u=sqrt(saturate(vec2f(.5-.5*cosine,h)));
  let pix=vec2f(.5,2704.5)+u*vec2f(383.,255.);
  let rgb=textureSampleLevel(panorama,envFilter,pix/vec2f(textureDimensions(panorama)),0.).rgb;
  return rgb/max(vec3f(.009),1.-rgb);
}
fn clearDome(d:vec3f)->vec3f{
  let air=upperAtmosphere(d.y,dot(d,f.sun.xyz));
  if(f.sun.y<=.6){
    var low=air*vec3f(.717,.906,1.147);
    if(lagoonEdition){
      // Clean Adriatic morning air away from the sun (Luce G/I: the sky read cream, Cycles blue).
      let away=smoothstep(.2,.8,1.-dot(d,f.sun.xyz))*smoothstep(.02,.35,d.y);
      let y=dot(low,vec3f(.2126,.7152,.0722));
      low=max(vec3f(0.),mix(low,(vec3f(y)+(low-vec3f(y))*2.0)*vec3f(.92,.98,1.1),1.*away));
    }
    return low;
  }
  let high=measuredUpper(d)*2.76;
  return mix(air*vec3f(.721,.877,1.135),high,.912*smoothstep(.018,.141,d.y));
}
// The lake integrates the solar disc over the resolved microfacets
// at the point of reflection. Sampling it again on the planar texture
// gave bright duplicate smears even behind a shadowed wave.
// The gauze of lifted spray and humid air along the Grand Canal.
// The two media share the same direction and cloud transport.
fn basinStrength(eye:vec3f)->f32{
  if(!lagoonEdition){return 0.;}
  let x=eye.xz-vec2f(4.445,-13.245);
  return (1.-smoothstep(9801.,82944.,dot(x,x)))*(1.-smoothstep(73.,167.,abs(eye.y)));
}
fn daylightSky(d:vec3f,solarDisc:f32)->vec3f{
  let ct=saturate(dot(d,f.sun.xyz));
  let radius=length(d-f.sun.xyz);
  let disc=solarDisc*(1.-smoothstep(.0041,.00587,radius));
  let day=f.sun.y>.6;
  let edge=select(.00244,.0041,day)/(.000397+radius*radius);
  let dome=clearDome(d);
  let solar=(edge+select(83.,107.,day)*disc)*f.weather.z*sunThroughCloud(f.eye.xyz);
  let color=select(vec3f(1.,.781,.492),vec3f(1.,.96,.909),day);
  let view=lowerSky(d,dome,ct);
  let y=dot(view,vec3f(.213,.715,.072));
  let vapour=basinStrength(f.eye.xyz);
  let overcast=mix(view,vec3f(y),.176)*vec3f(.892,.913,.991);
  let bank=overcast+vec3f(.039,.031,.025)*(1.-smoothstep(.0,.447,d.y));
  return mix(view,bank,vapour)+color*solar*(1.-.22*vapour);
}
fn skyColor(d:vec3f)->vec3f{return daylightSky(d,1.);}
// Integrate the oblique path back from a wave to the first cloud.
// Outside the camera frustum there is no froxel volume. The exponential
// columns have closed integrals, with the inversion treated as a finite
// slab. A horizontal ray approaches the density times the path length.
fn aboveWater(origin:vec3f,r:vec3f)->vec3f{
  let daylight=f.sun.y>.6;
  let background=daylightSky(r,.0)*select(1.,1.105,daylight);
  let up=max(.01,r.y);
  let cloud=1.-angularSky(r).w;
  let stop=mix(1028.,STORM_BASE+68.,smoothstep(.06,.89,cloud));
  let path=min(AIR_END,stop/up);
  let top=up*path;
  let heights=vec3f(686.33,207.9,24.21);
  let volume=heights*(1.-exp(-top/heights))/up;
  let slab=min(121.,top)/up;
  let depth=f.air.z*vec3f(.000161*volume.x,
     .000213*volume.y+.000027*slab,.000423*volume.z+.000192*slab+.000079*volume.y);
  let tau=max(.00001,depth.x+depth.y+depth.z);
  // Separate angular lobes for air, suspended earth and the humid
  // boundary layer. The reflected sun travels through the same bank
  // that lights the city. Sample its shadows at three representative
  // depths, biased towards the denser layer above the mirror plane.
  let light=.428*sunThroughCloud(origin+r*(slab*.255))+
            .339*sunThroughCloud(origin+r*(slab*.805))+
            .233*sunThroughCloud(origin+r*(path*.531));
  let mu=dot(r,f.sun.xyz);
  let solar=sunSpectrum()*(f.params.y*light);
  let rayleigh=vec3f(.387,.755,1.431)*(.05968*(1.+mu*mu))*solar;
  let wide=solar*.06612/pow(1.168921-.822*mu,1.5);
  let wet=solar*.02992/pow(1.481636-1.388*mu,1.5);
  let dome=throughWindow(vec3f(0.,1.,0.),1.);
  let land=mix(vec3f(.119,.163,.165),vec3f(.32,.243,.153),sunThroughCloud(origin));
  let diffuse=mix(land,dome,.5+.39*up);
  let gas=(.5*(land+dome)*(.645+.355*light)+rayleigh)*vec3f(.751,.928,1.037);
  let earth=(diffuse*(.942+.058*light)+wide)*vec3f(.946,.95,.923);
  let vapour=.971*diffuse+wet;
  let inscatter=(depth.x*gas+depth.y*earth+depth.z*vapour)/tau;
  let transfer=exp(-tau*vec3f(.902,1.,1.164));
  let result=background*transfer+inscatter*(1.-exp(-tau));
  return mix(background,result,saturate(f.air.y));
}
fn aerial(col:vec3f,d:vec3f,s:f32,height:f32)->vec3f{
  let mu=saturate(dot(d,f.sun.xyz));
  let fall=exp(-max(height,0.)*.0138);
  let density=.000282+.00081*fall;
  var haze=vec3f(.294,.41,.607)+vec3f(1.,.658,.321)*(.159*pow(mu,3.)+1.242*pow(mu,9.));
  if(f.sun.y>.6){haze=vec3f(.313,.471,.688)+vec3f(1.,.959,.89)*(.151*pow(mu,3.)+.498*pow(mu,9.));}
  // The camera integrates to the far side of the valley.
  // Reflections still see the whole path to the virtual eye.
  let start=mix(12.,AIR_END,select(0.,saturate(f.air.y),f.screen.z==1.));
  let trans=exp(-max(0.,s-start)*density*vec3f(.856,.984,1.135));
  let dry=mix(haze,col,trans);
  let bank=basinStrength(f.eye.xyz);
  if(bank<.001){return dry;}
  let path=max(.0,s-.9);
  let mass=exp(-max(height,0.)*.021);
  let depth=path*(.00056+.00083*mass)*bank;
  let suspended=vec3f(.287,.363,.456)+vec3f(.487,.316,.154)*pow(mu,7.);
  return mix(suspended,dry,exp(-depth*vec3f(.96,1.,1.061)));
}

// Directional wind access, relative depth, silt and local wind bend.
fn lakeConditions(q:vec2f)->vec4f{
  let limit=max(abs(q.x),abs(q.y));
  let open=vec4f(.991,.937,.164,.5);
  if(limit>=762.){return open;}
  let texel=vec2f(2560.,2688.)+(.5+q/1536.)*1344.;
  let data=textureSampleLevel(panorama,envFilter,texel/vec2f(textureDimensions(panorama)),0.);
  return mix(data,open,smoothstep(697.,762.,limit));
}
// Locate the nearest overhang or submerged solid. Normals point
// outwards. Fade the outer ring before the upward frustum is clipped.
fn shoreContact(q:vec2f)->vec4f{
  let full=f.focus.w>1.5;
  let height=select(8.5,15.,full);
  if(f.focus.w<.5||f.shallows.z<=0.||f.focus.y>=height){return vec4f(0.);}
  let axis=vec2f(f.clip[0].w,f.clip[2].w);
  let centre=floor(4.*(f.focus.xz+select(4.,6.,full)*axis)+.5)*.25;
  let p=q-centre;
  let far=max(abs(p.x),abs(p.y));
  let radius=select(9.,16.,full);
  if(far>radius-.1){return vec4f(0.);}
  let fade=(1.-smoothstep(radius-3.19,radius-.16,far))*(1.-smoothstep(.649*height,height-.01,f.focus.y));
  let at=vec2f(6848.,3456.)+p*32.;
  let t=textureSampleLevel(panorama,envFilter,at/vec2f(textureDimensions(panorama)),0.);
  return fade*vec4f(t.xy,1.-2.*t.zw);
}
fn surfaceBand(q:vec2f,b:u32)->vec4f{
  let period=array<f32,4>(92.31,23.83,6.037,1.653)[b];
  let tile=vec2f(7460.,2676.)+vec2f(vec2u(b&1u,b>>1u))*264.;
  let at=tile+fract(q/period)*256.+.5;
  let value=textureSampleLevel(panorama,envFilter,at/vec2f(textureDimensions(panorama)),0.);
  return (value-.5)/vec4f(.143,.143,.143,.122);
}
// A pencil on the water lighting lattice is 42 to 75 mm wide.
// Only bands common to both the lattice and the eye remain coherent.
// The unresolved part carries energy into the angular spread instead.
fn phaseSlope(q:vec2f,angle:f32,j:u32,stream:vec2f)->vec2f{
  let h=surfaceBand(spin(q,angle),j);
  let g=spin(h.xy,-angle);
  let steep=1.+clamp(.147*h.b+.171*h.a,-.38,.737);
  return g*steep*(1.+.168*square(dot(g,stream))/(.4+dot(g,g)));
}
fn gravityLight(q:vec2f,water:vec4f,margin:f32,fetch:f32)->vec2f{
  let lee=lakeConditions(q);
  let stream=normalize(vec2f(.914,.406));
  let qs=vec2f(dot(q,stream),dot(q,vec2f(-stream.y,stream.x)));
  let front=qs-f.eye.w*vec2f(1.293,.042);
  let open=noise(front*vec2f(.0053,.0191));
  let band=noise(front*vec2f(.0411,.114)+vec2f(.83,-.15)*open);
  let gust=noise(front*vec2f(.113,.331)+vec2f(band*.86,open*.47)+.411*water.xy);
  let strength=smoothstep(.312,.817,.523*open+.307*band+.323*gust);
  let wind=spin(stream,(lee.a-.5)*1.174+(open-.5)*.648+(band-.5)*.215);
  let wide=smoothstep(.31,.98,lee.g);
  let reach=.37+.383*sqrt(lee.r)+.46*lee.r;
  let exposed=mix(.139,1.37,wide)*(.317+.878*strength);
  let blast=water.w*1.61+.317*smoothstep(.041,.213,length(water.xy));
  let force=mix(.281,1.53,pow(strength,1.276));
  let breeze=clamp(force*reach+blast,.132,1.87)*(.63+.37*smoothstep(.0,2.13,margin))*f.lake.x;
  let jitter=q+.062*vec2f(1.41*open+band,gust+.12*band)-.053*water.xy;
  let longWave=phaseSlope(jitter,.184,0u,wind);
  let shortWave=phaseSlope(jitter,-.357,1u,wind);
  let wake=saturate(3.41*water.w+2.91*length(water.xy));
  let base=mix((.514+.624*sqrt(strength))*(.594+.59*sqrt(lee.x)),1.229,wake);
  let wave=water.xy*(base*fetch*f.lake.x);
  return wave+.0273*exposed*longWave+.0297*breeze*shortWave;
}
// The first lobe points straight up, then east, west, north and south.
// Each lookup is in linear radiance. Weight the horizontal lobes with
// squared projected length for a continuous derivative at the seams.
fn skyLobe(tile:vec2f,i:f32)->vec4f{
  let origin=vec2f(3076.+88.*i,2564.);
  let uv=(origin+fract(tile)*80.)/vec2f(textureDimensions(panorama));
  let light=textureSampleLevel(panorama,envFilter,uv,0.);
  return vec4f(3.5*light.rgb,light.w);
}
fn skyIrradiance(p:vec3f,n:vec3f)->vec4f{
  let tile=stormCoordinate(p.xz);
  let shift=n.xz*(clamp(p.y,.0,115.)/STORM_SPAN);
  let up=skyLobe(tile,.0);
  let x=skyLobe(tile-shift,select(2.,1.,n.x>.0));
  let z=skyLobe(tile-shift,select(3.,4.,n.z>.0));
  return up*n.y*n.y+x*n.x*n.x+z*n.z*n.z;
}

// Mean incident radiance over the unoccluded part of a cosine lobe.
// The equivalent projected solid angle is pi times the opening. The
// caller supplies visibility once, independently of angular colour.
fn throughWindow(axis:vec3f,opening:f32)->vec3f{
  let uv=axis.xz/max(.001,abs(axis.x)+max(.0,axis.y)+abs(axis.z));
  let oct=vec2f(uv.x+uv.y,uv.x-uv.y);
  let w=5.*saturate((opening-.056)/.944);
  let low=min(4.,floor(w));
  let pixel=vec2f(4096.5+40.*low,3784.5)+19.5*(1.+oct);
  let inv=1./vec2f(textureDimensions(panorama));
  let a=textureSampleLevel(panorama,envFilter,pixel*inv,0.);
  let b=textureSampleLevel(panorama,envFilter,(pixel+vec2f(40.,0.))*inv,0.);
  return 4.*mix(a.rgb,b.rgb,w-low);
}

// Integrated microfacet response of the real sky at this time. The
// reflectance width is measured in alpha, not perceptual roughness.
// Four overlapping solid angles share the sky's world coordinates.
fn reflectedDome(r:vec3f,a:f32)->vec3f{
  let w=clamp(log2(max(.032,a)*31.25)*.72704,.0,3.);
  let low=min(2.,floor(w));
  let polar=vec2f(.5+atan2(r.x,r.z)/TAU,asin(saturate(r.y))*(2./PI));
  let point=vec2f(4100.+200.*low,3716.)+polar*vec2f(192.,64.);
  let scale=1./vec2f(textureDimensions(panorama));
  let l=textureSampleLevel(panorama,envFilter,point*scale,0.);
  let h=textureSampleLevel(panorama,envFilter,(point+vec2f(200.,0.))*scale,0.);
  return 6.*mix(l.rgb,h.rgb,w-low);
}
fn lastSun(p:vec3f)->vec4f{
  let uv=fract(stormCoordinate(p.xz));
  let at=vec2f(7428.,3300.)+uv*384.;
  return textureSampleLevel(panorama,envFilter,at/vec2f(textureDimensions(panorama)),0.);
}

// Two world-aligned grids transport newly reflected sunlight. The
// smaller grid resolves doorways and groups of people. The larger grid
// carries the colour of roofs into adjacent courts. Moving the eye only
// reveals new cells at the margins. Existing cells never slide around.
fn lightSpacing(fine:bool)->vec3f{
  return select(vec3f(3.125,3.125,2.5),vec3f(.756,.756,.73),fine);
}
fn lightStart(fine:bool)->vec3f{
  let lead=(f.eagle.xz-f.focus.xz);
  let dir=lead*inverseSqrt(.78+dot(lead,lead));
  let centre=f.focus.xz+dir*select(18.,7.81,fine);
  let altitude=select(0.,max(.0,f.focus.y-6.26),fine);
  return floor(vec3f(centre,altitude)/lightSpacing(fine))-vec3f(32.,32.,0.);
}
fn lightCell(x:vec2f,h:f32)->vec2f{
  let y=floor(h*.125);
  return vec2f(6144.,2560.)+vec2f(h-8.*y,y)*64.+x;
}
fn lightLayer(q:vec3f,n:vec3f,fine:bool)->vec4f{
  let count=select(12.,20.,fine);
  let pos=clamp(q,vec3f(.51),vec3f(63.49,63.49,count-.51));
  let z=pos.z-.5;
  let depth=floor(z)+select(20.,0.,fine);
  let pixel=1./vec2f(textureDimensions(panorama));
  let a=lightCell(pos.xy,depth)*pixel;
  let b=lightCell(pos.xy,min(depth+1.,select(31.,19.,fine)))*pixel;
  let band=vec2f(512.,0.)*pixel;
  let radiance=mix(textureSampleLevel(panorama,envFilter,a,0.),textureSampleLevel(panorama,envFilter,b,0.),fract(z));
  let direction=mix(textureSampleLevel(panorama,envFilter,a+band,0.),textureSampleLevel(panorama,envFilter,b+band,0.),fract(z));
  let moment=direction.xyz*2.-1.;
  // First two moments of incoming radiance against a clamped cosine.
  // Keep an isotropic component for paths around the corner.
  let along=dot(n,moment);
  let lobe=max(.0,.25+.507*along+.157*(3.*along*along-dot(moment,moment)));
  let light=radiance.xyz*(6.3*lobe);
  let border=abs(pos.xy-32.);
  let reach=smoothstep(-.21,1.63,q.z)*(1.-smoothstep(24.,31.1,max(border.x,border.y)))*(1.-smoothstep(count-4.5,count-.7,q.z));
  return vec4f(light,radiance.a*reach);
}
fn reflectedSunlight(p:vec3f,n:vec3f,ng:vec3f)->vec4f{
  if(f.focus.w<.5||p.y<-.11||p.y>max(30.,f.focus.y+9.)||distance(f.focus.xz,p.xz)>129.){return vec4f(0.);}
  let outer=(p+ng*.774).xzy/lightSpacing(false)-lightStart(false);
  let inner=(p+ng*.264).xzy/lightSpacing(true)-lightStart(true);
  let small=lightLayer(inner,n,true);
  let large=lightLayer(outer,n,false);
  let w=small.w+large.w*(1.-small.w);
  return vec4f(small.rgb*small.w+large.rgb*(large.w*(1.-small.w)),w);
}
`,N2=`struct Instance{
  x:vec4f,y:vec4f,z:vec4f,
  tint:vec4f,motion:vec4f,
}
@group(1) @binding(0) var<storage,read> objects:array<Instance>;
@group(1) @binding(1) var<storage,read> visible:array<u32>;
@group(1) @binding(2) var<storage,read> bones:array<mat4x4f>;
struct ActorBone{now:mat3x4f,previous:mat3x4f}
@group(1) @binding(3) var<storage,read> actors:array<ActorBone>;
@group(1) @binding(4) var<storage,read> anatomy:array<vec4f>;
@group(1) @binding(5) var<storage,read> facialKeys:array<vec2u>;
struct ClothNode{now:vec4f,before:vec4f,velocity:vec4f}
struct Drape{owners:array<u32,16384>,knots:array<ClothNode>}
@group(1) @binding(6) var<storage,read> garment:Drape;
struct Flexure {now:vec4f,then:vec4f,tilt:vec4f}
@group(1) @binding(7) var<storage,read> feathers:array<Flexure>;
fn foldNormal(v:vec4f)->vec3f{
  return unpack4x8snorm(bitcast<u32>(v.w)).xyz;
}
struct ClothOffset{shift:vec3f,bend:vec3f,last:vec3f}
fn motionOnPanel(index:u32,chart:u32,st:vec2f)->ClothOffset{
  let closed=chart<=2u;
  let section=select(select(0u,2u,chart==4u),1u,chart==2u||chart==5u);
  let coord=clamp(st,vec2f(0.),vec2f(1.))*vec2f(select(15.,16.,closed),7.);
  let k=vec2u(coord);
  let t=fract(coord);
  let base=(index-1u)*384u+section*128u;
  let i=(k.x%16u);
  let j=select(min(15u,i+1u),(i+1u)%16u,closed);
  let v=k.y*16u+base;
  let u=min(7u,k.y+1u)*16u+base;
  let a=garment.knots[v+i].now;let b=garment.knots[v+j].now;
  let c=garment.knots[u+i].now;let d=garment.knots[u+j].now;
  let p=mix(mix(a.xyz,b.xyz,t.x),mix(c.xyz,d.xyz,t.x),t.y);
  let n=mix(mix(foldNormal(a),foldNormal(b),t.x),mix(foldNormal(c),foldNormal(d),t.x),t.y);
  var old=p;
  if(f.screen.z==1.){
    old=mix(mix(garment.knots[v+i].before.xyz,garment.knots[v+j].before.xyz,t.x),
      mix(garment.knots[u+i].before.xyz,garment.knots[u+j].before.xyz,t.x),t.y);
  }
  return ClothOffset(p,n*1.429,old);
}
// Correct the collapse of linear matrix blending at a deeply bent
// elbow. Preserve radius about the common centre as the tendons turn.
fn fleshed(p:vec3f,center:vec4f,q:vec3f,m:mat3x4f)->vec3f{
  let d=vec4f(p-center.xyz,0.)*m;
  let r=length(p-center.xyz)*center.w;
  let scale=clamp(r*inverseSqrt(max(1.e-9,dot(d,d))),1.,2.83);
  return q+d*(scale-1.)*.91*f.softness.w;
}
struct Mesh{
  @location(0) p:vec3f,
  @location(1) n:vec4f,
  @location(2) uv:vec2f,
  @location(3) pigment:vec4f,
  @location(4) joint:vec4i,
  @location(5) rim:vec4f,
}
struct Pose{p:vec3f,n:vec3f}
fn tilt(a:Pose,pivot:vec2f,radians:f32)->Pose{
  return Pose(vec3f(a.p.x,pivot+spin(a.p.yz-pivot,radians)),vec3f(a.n.x,spin(a.n.yz,radians)));
}
fn twist(a:Pose,angle:f32)->Pose{
  let p=spin(a.p.xz,angle);let n=spin(a.n.xz,angle);
  return Pose(vec3f(p.x,a.p.y,p.y),vec3f(n.x,a.n.y,n.y));
}
fn person(local:Pose,pose:vec4f,joint:vec4i)->Pose{
  var a=local;
  let j=abs(joint.x);let side=sign(f32(joint.x));
  let clock=pose.x;let walk=max(0.,pose.y);let work=max(0.,-pose.y);let alert=abs(pose.z);let glance=pose.w;
  let swing=sin(clock)*side;
  let bob=.022*square(sin(clock))*walk;
  if(j==2){
    let knee=.72*max(0.,cos(clock)*side)*walk;
    if(a.p.y<.469){a=tilt(a,vec2f(.48,.016),knee);}
    a=tilt(a,vec2f(.85,0.),-.427*swing*walk-.48*knee);
    a.p.y+=bob-.075*swing*swing*walk;
    return a;
  }
  if(j==3){
    let flinch=select(0.,alert,side*pose.z<0.);
    let sell=(1.-walk)*(.17+.083*sin(clock*.56+side)+work*(.82+.38*sin(clock*1.41+side)));
    if(a.p.y<1.05){a=tilt(a,vec2f(1.05,-.02),-.26-.63*sell-.94*flinch);}
    a=tilt(a,vec2f(1.31,0.),swing*.346*walk-sell-flinch*1.28);
    let pivot=vec2f(side*.209,1.33);
    let turn=side*(.061+.184*sell+.26*alert);
    a.p=vec3f(pivot+spin(a.p.xy-pivot,turn),a.p.z);
    a.n=vec3f(spin(a.n.xy,turn),a.n.z);
  }
  if(j==4){
    a=tilt(a,vec2f(1.424,0.),-.47*alert+.043*sin(clock*1.42));
    a=twist(a,-glance+.18*sin(clock*.48));
  }
  if(j==5){
    a.p.z+=clamp(a.p.x*12.,-1.,1.)*sin(clock)*walk*max(0.,.91-a.p.y)*.374;
    a.p.y+=.021*cos(clock*2.+a.p.x*21.)*walk*max(0.,.93-a.p.y);
  }
  if(a.p.y>.794||j==3){
    a=tilt(a,vec2f(.81,0.),.064*walk+.122*alert+.019*sin(clock*.615));
    a=twist(a,.112*sin(clock)*walk+.068*cos(clock*.35));
    a.p.x+=.019*cos(clock);
  }
  a.p.y+=bob+.004*sin(clock*.69)-alert*.083*smoothstep(.12,.87,a.p.y);
  return a;
}
fn movePoint(o:Instance,x:vec3f)->vec3f{
  let p=vec4f(x,1.);
  return vec3f(dot(o.x,p),dot(o.y,p),dot(o.z,p));
}
// The grip solver carries all four fingers on the same pair of hinges.
// Ease out the resting curl on the index and let the two outer fingers
// fold first. Fade to the measured pose on a handle or planted palm.
fn looseGrip(palm:mat3x4f,tips:mat3x4f)->f32{
  let a=vec3f(palm[0].x,palm[1].x,palm[2].x);
  let b=vec3f(tips[0].x,tips[1].x,tips[2].x);
  let span=dot(a,b)*inverseSqrt(max(.000001,dot(a,a)*dot(b,b)));
  return smoothstep(.086,.458,span)*(1.-smoothstep(.942,.999,span));
}
fn skin(m:Mesh,offset:u32)->mat4x4f{
  let t=f32(m.joint.z)/16384.;
  return bones[u32(m.joint.x)+offset]*(1.-t)+bones[u32(m.joint.y)+offset]*t;
}
// Keep the raised keratin tube only while its diameter resolves.
// The pigment and slope maps carry the highlight below that limit.
// Every ring shrinks to a single centre before ordinary mesh LOD.
fn rachis(m:Mesh,bind:mat4x4f,lens:vec3f,focal:f32)->vec3f{
  let pivot=vec3f(m.uv,f32(-1-m.joint.w)*(.001/29.)-.32);
  let d=distance(lens,(bind*vec4f(pivot,1.)).xyz);
  let radius=focal*(.0035*m.n.w)/max(.042,d);
  return mix(pivot,m.p,smoothstep(.461,1.476,radius));
}
struct Placed {
  p:vec3f,n:vec3f,uv:vec2f,color:vec3f,material:u32,mode:u32,prior:vec3f
}
fn stallAir(q:vec3f,time:f32,flex:f32,bird:vec4f)->vec3f{
  let k=dot(q,vec3f(.754,.681,-1.027))-1.781*time;
  let rise=.371*sin(dot(q.xz,vec2f(.169,.308))-time*.675);
  let frequency=.643+.293*cos(k*.262+time*.176);
  let gust=sin(k+rise)+.457*sin(k*2.691+q.y+rise)+.232*sin(4.236*k+.36*q.x);
  let delta=q-bird.xyz;
  let wash=exp(-.496*dot(delta,delta))*saturate(bird.w/18.);
  let flow=gust*frequency+.526+rise;
  let wind=vec3f(.098*flow,.083*flow-.019,.128*flow);
  return (wind+delta*wash*.546)*flex;
}
// Rotate a hanging hem around its own horizontal support. Bring the
// folds, fringe, lighting normal and the last frame along on that arc.
fn linenPose(p:vec3f,n:vec3f,origin:vec3f,outward:vec3f,local:vec3f,ends:vec2f,wind:vec3f)->Pose{
  let u=saturate(.5+local.x/1.17);
  let reach=smoothstep(.022,.184,-local.y);
  let angle=mix(ends.x,ends.y,u)*reach;
  let s=sin(angle);
  let c=cos(angle);
  let point=p+wind*(1.-.71*saturate(abs(angle)));
  let delta=point-origin;
  let height=delta.y;
  let back=dot(delta,outward);
  let up=vec3f(0.,1.,0.);
  let tip=point+up*(height*(c-1.)+back*s)+outward*(back*(c-1.)-height*s);
  let along=vec3f(outward.z,0.,-outward.x);
  let slope=reach*(ends.y-ends.x)*.854701;
  let dz=dot(n,outward);
  let rotated=n+up*(n.y*(c-1.)+dz*s)+outward*(dz*(c-1.)-n.y*s);
  return Pose(tip,unit(rotated+along*slope*(height*dz-back*n.y)));
}
// A strike propagates along the nearest sprays, then recoils. The same
// material point is evaluated for shadows, the lake and the last image.
fn springMotion(p:vec3f,n:vec3f,flex:f32,time:f32)->Pose{
  if(f.contacts[1].w<=0.){return Pose(p,n);}
  var offset=vec3f(0.);
  var normal=n;
  for(var i=0u;i<6u;i+=2u){
    let drive=f.contacts[i+1u];
    if(drive.w<=0.){break;}
    let origin=f.contacts[i];
    let q=p-origin.xyz;
    let r2=dot(q,q);
    if(r2>3.43){continue;}
    let age=time-origin.w-.046*sqrt(r2);
    if(age<=0.){continue;}
    let extent=max(0.,1.-.293*r2);
    let energy=select(drive.w,saturate((drive.w-2.)/17.),drive.w>=2.)*exp(-5.69*age)*extent*extent;
    let osc=energy*(sin(age*24.3)*(.71+.48*flex)+.27*flex*sin(age*52.71));
    offset+=osc*(drive.xyz+.54*q);
    normal+=osc*(1.61*q*dot(n,drive.xyz)+vec3f(.21,.27,-.34)*flex);
  }
  return Pose(p+offset,unit(normal));
}
// Keep the wood anchored where it leaves the bole. The thin sprays
// give way farther than the branch underneath them. Use the rest space
// for both poses so the stiffness of a vertex cannot change in motion.
fn branchFreedom(local:vec3f,strength:f32,flex:f32)->f32{
  let reach=saturate((dot(local.xz,local.xz)-.0014)*19.);
  let tip=reach*(2.-reach);
  if(strength<.5){return .013+.342*tip;}
  return mix(.154+.361*tip,.963,flex);
}
fn branchMotion(p:vec3f,n:vec3f,flex:f32,time:f32,give:f32)->Pose{
  let pose=springMotion(p,n,.48+.52*flex,time);
  return Pose(mix(p,pose.p,give),unit(mix(n,pose.n,give)));
}
// The upper rope stays on its ties. A wing drives the free mesh around
// that sloping line. The hem and weights get the same rotation as their
// knots, with a travelling fold and a smaller return under gravity.
fn netPose(p:vec3f,n:vec3f,axis:vec3f,rise:vec3f,drop:f32,bulge:f32,free:f32,time:f32)->Pose{
  if(drop<=0.){return Pose(p+stallAir(p,time,.32*free,select(vec4f(f.eagle.xyz,f.params.w),f.oldBird,time<f.eye.w)),n);}
  // Pressure arrives just ahead of the rising forearm. Sample the
  // tied edge rather than each scallop so both diagonals move together.
  let shoulder=select(f.eagle.xyz,f.oldBird.xyz,time<f.eye.w);
  let offset=p-axis*bulge-shoulder;
  let along=dot(offset,axis);
  let across=abs(dot(offset.xz,vec2f(-axis.z,axis.x)));
  let windSpeed=select(f.params.w,f.oldBird.w,time<f.eye.w);
  let fast=smoothstep(21.,31.,windSpeed);
  let reach=1.-smoothstep(.49,1.36+.48*fast,abs(along));
  let pressure=(.193+.171*fast)*saturate(windSpeed/18.);
  let wave=sign(along)*pressure*smoothstep(0.,.426,abs(along))*reach*
    (1.-smoothstep(.67,2.684,across))*(1.-smoothstep(1.89,2.78,abs(offset.y+drop)));
  if(f.contacts[1].w<=0.&&wave==0.){return Pose(p+stallAir(p,time,.32*free,select(vec4f(f.eagle.xyz,f.params.w),f.oldBird,time<f.eye.w)),n);}
  var tilt=0.;
  var caught=0.;
  for(var i=0u;i<6u;i+=2u){
    let drive=f.contacts[i+1u];
    if(drive.w<=0.){break;}
    if(drive.w<2.){continue;}
    let origin=f.contacts[i];
    // Test the hanging plane as a unit. A cutoff applied to a
    // bulging strand can leave one side of a knot behind.
    let q=p-axis*bulge-origin.xyz;
    if(abs(dot(q,axis))>1.12||abs(q.y+drop)>2.93){continue;}
    let lateral=abs(dot(q.xz,vec2f(-axis.z,axis.x)));
    let age=time-origin.w-.002*lateral;
    if(age<=0.||lateral>3.98){continue;}
    let impact=(drive.w-2.)*dot(drive.xyz,axis);
    let impulse=sign(impact)*saturate(abs(impact)/16.);
    // Hitting closer to the tie drives a shorter lever through a
    // larger angle. The wake should roll over a high shoulder, too.
    let reachArm=dot(offset+vec3f(0.,drop,0.),rise);
    let short=1.-smoothstep(.6,.805,reachArm);
    let speed=clamp(abs(impact),12.,38.);
    let lever=short*(1.-.66*smoothstep(22.,29.,speed));
    let lead=.273+.118*lever;
    let t=max(0.,age-2.335/speed);
    let lift=1.463*sin(1.570796*min(1.,(age*speed*(1.+.421*lever)+lead)/2.64));
    let settle=exp(-1.45*t*t)*cos(2.024*t+3.49*t*t);
    let taper=(1.-.18*smoothstep(.89,2.94,lateral))*(1.-smoothstep(.601,.812,time-origin.w));
    let grip=smoothstep(0.,.005,age);
    tilt+=impulse*lift*settle*taper*grip;
    caught=max(caught,grip);
  }
  let a=clamp(tilt+(1.-caught)*wave,-1.49,1.49)*smoothstep(0.,.04,drop);
  let c=cos(a);let s=sin(a);
  let local=vec2f(bulge,-drop*rise.y);
  let liftOffset=vec2f(c*local.x-s*local.y,s*local.x+c*local.y)-local;
  let u=dot(n,axis);let v=dot(n,rise);
  let normal=n+axis*((c-1.)*u-s*v)+rise*(s*u+(c-1.)*v);
  let moved=p+axis*liftOffset.x+rise*liftOffset.y;
  // When the cord pulls taut there is less slack left for flutter.
  let ripple=.32*free*(1.-.743*abs(s));
  return Pose(moved+stallAir(moved,time,ripple,select(vec4f(f.eagle.xyz,f.params.w),f.oldBird,time<f.eye.w)),normal);
}
// Macroscopic wind is continuous across the whole grove, including the
// join between bole and branch. Each terminal shoot follows a faster
// wave down its own axis. Phase depends on the material point, never
// on distance to the viewer or on which shadow cascade is sampling it.
fn treeBend(p:vec3f,origin:vec3f,motion:vec4f,flex:f32,clock:f32)->Pose{
  let phase=dot(origin.xz,vec2f(.197,.084))-clock*1.187;
  let h=saturate(p.y);
  let drive=.471+.562*sin(phase)+.281*sin(1.73*phase+motion.x);
  let bough=.42*sin(1.83*clock+motion.x+p.y*4.61+p.z)+.175*sin(3.1*clock+dot(p,vec3f(3.,7.,5.)));
  let stem=(.0118*drive+.0071*bough)*h*h;
  let wind=vec3f(stem,-.086*stem,stem*.417);
  let k=flex*motion.y;
  if(k<.0001){return Pose(wind,vec3f(0.));}
  let willow=motion.z==1.||motion.z==3.;
  let ripple=sin(6.46*clock+dot(p,vec3f(12.,19.,8.))+motion.x)
    +.44*cos(10.81*clock+dot(p,vec3f(8.,21.,16.)));
  let stream=k*(.52+.48*flex)*select(1.,1.24,willow);
  let shake=vec3f(.00161*ripple+.0028*bough,.00247*drive+.0035*bough,.0033*bough-.0009*ripple);
  let tilt=vec3f(.143*bough+.063*ripple,.094*ripple,.056*drive-.088*bough);
  return Pose(wind+stream*shake,tilt*stream);
}
// A twig loses its length as the blades lose area. Shrinking only
// the cross section leaves a chain of isolated pixels against the sky.
// Stagger the transition between sprays. Keep the same progression
// for the colour, the motion vectors and the travelling shadow.
fn foldShoot(ratio:f32,age:f32)->f32{
  let d=smoothstep(.457+.131*age,.911+.082*age,ratio);
  return d*d*(2.-d);
}
// Keep the fine axes legible just below one display pixel. Use a
// fixed reference field of view so their shadows have the same shape.
// Limit the correction and let it vanish on the approach.
fn supportTwig(p:vec3f,stem:vec3f,distanceInTrees:f32)->vec3f{
  let delta=p-stem;
  let halfWidth=.000439*distanceInTrees;
  let relative=halfWidth*inverseSqrt(max(dot(delta,delta),1.e-10));
  return p+delta*clamp(.893*(relative-1.),0.,1.44);
}
// Short rotations about the petiole. Orient the flexible blade across
// the prevailing wind and let its reflection follow the same turn.
fn petioleAngle(root:vec3f,age:f32,phase:f32,clock:f32)->f32{
  let speed=14.17+7.6*age;
  let beat=dot(root,vec3f(139.6,81.1,73.9))+phase;
  return .104*sin(clock*speed+beat)+.047*sin(clock*(speed*1.618)-beat);
}
fn flutterLeaf(v:vec3f,w:f32)->vec3f{
  let axis=vec3f(-.385,0.,.923);
  let delta=cross(axis,v);
  return v+w*(delta+.5*w*cross(axis,delta));
}
// Give an individual blade one coverage weight at the petiole. Both
// the blade and its previous position keep the same physical attachment.
// A short photo lens and a branch behind the bird leave it at full size.
fn closeBlade(clip:mat4x4f,p:vec3f,body:vec3f,focal:f32)->f32{
  let a=clip*vec4f(p,1.);
  let b=clip*vec4f(body,1.);
  if(b.w<=.91||b.w>6.4||a.w>b.w*1.03||a.w<-.26){return 0.;}
  let t=a.w/b.w;
  let lateral=length((a.xy-b.xy*t)*f.screen.xy)*(.5/focal);
  let narrow=1.-smoothstep(.142,.842,lateral+.369*abs(t-.541));
  let ahead=1.-smoothstep(.595,1.024,t);
  return .953*narrow*ahead*smoothstep(.912,2.12,b.w);
}
// Air displaced by a passing wing. Use the two actual body transforms
// so flutter contributes motion even on a bank, contact or camera cut.
fn slipstream(p:vec3f,body:vec3f,weight:f32,speed:f32)->vec3f{
  let delta=p-body;
  let r=dot(delta,delta);
  let displaced=max(0.,1.-r*.206);
  let strength=weight*saturate(speed*.058)*displaced*displaced;
  return strength*(delta*vec3f(.181,.137,.181)-vec3f(.0,.068,.0));
}
fn rushBend(pos:vec3f,foot:f32,flex:f32,body:vec3f,clock:f32,speed:f32)->Pose{
  let drift=pos.xz-body.xz;
  let wash=exp(-dot(drift,drift)*.571-abs(body.y-pos.y)*1.28)*saturate(speed/17.);
  let phase=dot(pos.xz,vec2f(.721,-.56))-clock*1.369;
  let rattle=cos(pos.y*7.+pos.x*3.+clock*4.621);
  let wind=.35+.317*sin(phase)+.274*cos(phase*2.17)+.083*rattle;
  let bend=(.31*flex*flex+.661*flex*flex*flex);
  let d=vec2f(.098*wind,.056*wind+.032*cos(phase*1.08))+drift*wash*.462;
  let p=pos+vec3f(d.x,-.36*dot(d,d),d.y)*bend*max(pos.y-foot,.061);
  let n=vec3f(.101*rattle,-d.x*1.073,.042*rattle)*bend;
  return Pose(p,n);
}
fn flutter(v:vec3f,phase:f32)->vec3f{
  let a=spin(v.xy,.863*sin(phase)+.279*sin(phase*1.884));
  return vec3f(a.x,spin(vec2f(a.y,v.z),.63*phase+sin(phase*.723)));
}
// Air reaching loose husks and petals a little behind the wing. Carry
// the same folded sheet through both transforms and all shadow passes.
// Shards and heavy stems have no freedom. Y stays above the ground.
fn eddy(foot:vec3f,delta:vec3f,n:vec3f,body:mat4x4f,seed:f32,flex:f32,t:f32,speed:f32)->Pose{
  let trail=body[2].xz;
  let offset=foot.xz-body[3].xz;
  let side=offset-trail*dot(offset,trail);
  let gap=max(.0,body[3].y-foot.y);
  let distanceBack=dot(offset,trail);
  let radius=dot(side,side)*.216+square((distanceBack-1.729)*.318)+gap*gap*.086;
  let gust=flex*square(max(0.,1.-radius))*smoothstep(4.,21.,speed);
  let ripple=sin(seed+t*17.401-distanceBack*.924);
  let slip=gust*((.481+.23*ripple)*side-.27*trail);
  let lift=gust*(.322+.088*ripple);
  let pt=spin(delta.xy,.973*gust*ripple);
  let direction=vec3f(spin(n.xy,.973*gust*ripple),n.z);
  return Pose(foot+vec3f(pt.x+slip.x,max(.0,pt.y+lift),delta.z+slip.y),direction);
}
fn swayingBlade(q:vec3f,seed:f32,t:f32)->vec3f{
  let k=seed+q.y*2.15;
  let wind=sin(t*1.67+k)+.21*sin(t*4.72+k*2.31+q.z*12.);
  return q+vec3f(.019*wind*max(q.y,0.),0.,.012*sin(k+t*1.24)*q.y);
}
// The tensioned head of a large hanging textile is tied along a rigid
// beam. Its lower hem gathers a travelling gust. Evaluate the derivatives
// analytically so a fold carries a moving glint even in the coarse mesh.
fn standard(q:vec3f,t:f32,v:vec4f)->Pose{
  let h=max(0.,-q.y);
  let phase=t*2.18-.971*h+.48*q.x+v.x;
  let arc=t*1.32-2.799*h+3.974*q.x-.714*v.x;
  let k=sin(phase);
  let c=cos(phase);
  let a=sin(arc);
  let b=cos(arc);
  let push=.064+.062*k+.031*a;
  let flex=h*(.175+.232*h);
  let plait=9.783*q.x-.547*h+.387*k;
  let w=.019+.01*h;
  let depth=flex*push+w*sin(plait);
  let slope=flex*(.02976*c+.12319*b)+w*(9.783+.18576*c)*cos(plait);
  let lift=(.175+.464*h)*push-flex*(.060202*c+.08677*b)+.01*sin(plait)-w*cos(plait)*(.547+.37578*c);
  let dx=h*(.043+.043*cos(.491*t+v.x)-.036*a);
  let dy=h*(.005+.072*push+.022*push*h)+.0074*flex*b;
  return Pose(q+vec3f(dx,dy,depth),unit(vec3f(-slope,lift+v.z,1.)));
}
fn banner(q:vec3f,t:f32,v:vec4f)->Pose{
  if(v.y>.5){return standard(q,t,v);}
  let id=v.x;
  let fall=-q.y;
  let phase=t*3.2-fall*4.+id+q.x*1.4;
  let dz=fall*(.26+.22*sin(phase)+.094*sin(2.2*phase)+.061*cos(q.x*24.+fall*4.+id));
  let dy=fall*fall*(.08+.073*cos(phase+.74));
  let dx=fall*(.49+.29*cos(phase*.7));
  return Pose(q+vec3f(dx,dy,dz),unit(vec3f(-fall*(.5*cos(phase)+.29*cos(2.2*phase)),.23+.12*fall*cos(phase),1.)));
}
// The long wrap covers the entire upper leg, including the cut end
// of the calf mesh. As the knee bends beyond a walking stride, carry
// the lower bands on the shins and bridge the two thighs across the lap.
// Reuse the original UV chart, pleats and motion history in every pass.
fn drapeHeight(at:mat3x4f,pelvis:vec4f,floorY:f32)->f32{
  let height=(dot(pelvis,at[1])-floorY)/max(.1,length(at[1].xyz));
  return 1.-smoothstep(.486,.786,height);
}
fn foldedPanel(hip:mat3x4f,ra:mat3x4f,la:mat3x4f,rb:mat3x4f,lb:mat3x4f,cut:vec3f)->mat3x4f{
  let upper=(la*(1.-cut.x)+ra*cut.x);
  let lower=(lb*(1.-cut.x)+rb*cut.x);
  let leg=lower*(1.-cut.y)+upper*cut.y;
  return leg*(1.-cut.z)+hip*cut.z;
}
fn tradeFrame(o:Instance,p:vec3f)->Instance{
  if(o.tint.x<1.5){return o;}
  let along=select(p.y,p.x,o.tint.x>2.5);
  let u=clamp((along-o.tint.z)*o.tint.w,0.,8.);
  let k=min(u32(u),7u);
  let index=u32(o.tint.y)+2u*k;
  let a=objects[index];
  let b=objects[index+2u];
  let t=u-f32(k);
  return Instance(mix(a.x,b.x,t),mix(a.y,b.y,t),mix(a.z,b.z,t),a.tint,a.motion);
}
// A beam has a single direction of grain. The board atlas remains on
// fences, decking and boats. An integral offset of 64 marks a solid cut
// without changing the local derivatives or the existing material ID.
fn splitTimber(p:vec3f,span:vec3f,face:u32,seed:vec2f)->vec2f{
  let metric=select(select(p.xy,p.zy,face==0u),p.xz,face==1u);
  let dim=select(select(span.xy,span.zy,face==0u),span.xz,face==1u);
  let along=select(metric,metric.yx,dim.x>dim.y);
  return vec2f(64.,.0)+seed+along*vec2f(.9765625,-.432151);
}
fn place(m:Mesh,i:u32)->Placed{
  let o=objects[visible[i]];
  let mode=u32(o.tint.w);let time=f.eye.w;
  var local=Pose(m.p,m.n.xyz);
  var mat=u32(round(m.pigment.w*255.));
  var color=m.pigment.rgb*m.pigment.rgb*4.;
  if(mode>=26u&&mode<=31u){return historical(m,o,mode,mat,color);}
  var uv=m.uv;
  if(mat==47u){
    // The stable owner is the whole pot, not a shard or a world-space
    // point. The loose and intact branches below share these attributes.
    var vessel=0;
    var batch=0.;
    if(mode==13u||mode==16u){
      vessel=m.joint.w>>9u;
      batch=floor(abs(o.x.w*9.653+o.z.w*17.366));
    }else if(mode==11u||mode==17u){
      batch=o.motion.x;
    }else if(mode==3u){
      batch=o.motion.z;
    }
    let coords=4.*(1.-m.uv.y);
    let style=floor(coords);
    let h=fract(coords);
    let kiln=traits(7081.+31.*batch+f32(vessel)*97.+style*179.);
    var row=floor(1.99999*(1.+kiln.x));
    if((mode==13u||mode==16u)&&vessel<=6){
      // Keep the four neighbouring pots distinct. One nested stack
      // occupies a single position between the mat and the trestle.
      let line=(vessel-select(0,1,vessel>=3))&3;
      let order=select(line,((line&1)<<1u)|(line>>1u),(i32(batch)&8)!=0);
      row=f32(order^((3+i32(batch))&3));
    }else if(style==0.&&kiln.w<.38){row=0.;}
    let turn=select(1.,-1.,kiln.z<0.);
    let bow=.354*kiln.y*h*(1.-h);
    uv=vec2f(m.uv.x*turn+.5*kiln.w,1.-.25*(row+clamp(h+bow,.023,.976)));
    let iron=.5+.5*kiln.z;
    let oxide=mix(vec3f(1.079,1.168,1.361),vec3f(.921,.648,.512),iron);
    let wash=1.+.163*kiln.w;
    let reduction=smoothstep(.218,.981,kiln.y)*(1.-smoothstep(.045,.658,h));
    color*=wash*oxide*(1.-reduction*vec3f(.478,.383,.318));
  }else if(mode==16u&&(mat==4u||mat==48u||mat==51u||(mat==0u&&m.p.y>2.04&&o.tint.z>.5088&&o.tint.z<.5089))){
    // The support frame and all four detail levels share the same
    // origin. Apply the owner's finish before any cloth can break away.
    let plot=abs(o.x.w*27.13+o.z.w*87.51);
    let age=traits(1311.+floor(plot));
    let p=m.p;
    if(mat==51u){
      let band=4.*(1.-m.uv.y);
      let shade=floor(band);
      let bolt=traits(5773.+floor(plot)+13.*shade);
      let pigment=select(vec3f(.716,.438,.301),vec3f(.336,.662,.801),age.y>.711);
      let hue=mix(vec3f(1.041,1.036,1.071),pigment,smoothstep(.21,.937,age.x)*.832);
      let dye=mix(vec3f(1.04,.988,.919),vec3f(.837,.934,1.16),.5+.5*bolt.z);
      let corner=smoothstep(1.579,2.24,abs(p.x)+.111*p.z);
      let leached=.886+.124*bolt.w+.091*corner+.116*age.w;
      color*=hue*dye*leached;
      // Shift the entire width together, including the hanging return.
      uv.x+=.41*age.z;
    }else{
      let smoke=.5+.5*age.z;
      let wax=mix(vec3f(.826,.761,.678),vec3f(1.187,1.103,.969),.5+.5*age.w);
      let damp=1.-smoothstep(.012,.496,p.y);
      let bleach=smoothstep(1.696,2.926,p.y);
      color*=wax*mix(vec3f(1.),vec3f(.698,.751,.863),smoke);
      color*=mix(vec3f(1.),vec3f(.571,.482,.427),damp);
      color*=1.+bleach*(.113+.176*age.y);
      if(mat==4u){uv=uv+age.xy*.461;}
      // The rush supports have the undyed cane tint from the market plan.
      if(p.y>2.04&&o.motion.x<12.&&o.motion.w==0.&&all(abs(o.tint.xyz-vec3f(.87962,.75294,.50888))<vec3f(.0001))){
        // Settle the reed mat between battens. All strips, their
        // backing, cross ties and rail fittings use the same field.
        let t=saturate((vec3f(p.y,abs(p.x),abs(p.z))-vec3f(2.04,1.94,1.683))/vec3f(.28,.38,.392));
        let weight=t*t*(3.-2.*t);
        let grad=6.*t*(1.-t)*vec3f(1.,sign(p.x),sign(p.z))/vec3f(.28,.38,.392);
        let pitch=weight.x;
        let wave=vec2f(4.36+1.97*age.z,.771);
        let angle=dot(wave,p.xz)+age.w*4.42;
        let crease=sin(angle);
        let load=.011+.006*age.x;
        let amount=load*pitch*(1.-weight.y);
        let end=26.53*p.x+age.y*1.97;
        let fray=.032*sin(end);
        local.p.y+=amount*(crease-.43);
        local.p.z+=fray*pitch*weight.z;
        // Transport the geometric normal through the local shear.
        let bow=amount*cos(angle)*wave;
        let sy=vec3f(bow.x,1.,bow.y)+load*(crease-.43)*vec3f(-pitch*grad.y,grad.x*(1.-weight.y),0.);
        let sz=vec3f(.84896*cos(end)*pitch*weight.z,fray*weight.z*grad.x,1.+fray*pitch*grad.z);
        let normal=local.n;
        let ny=sz.z*normal.y-sz.y*normal.z;
        let nz=sy.y*normal.z-sy.z*normal.y;
        let nx=(sz.z*sy.y-sy.z*sz.y)*normal.x-sy.x*ny-sz.x*nz;
        local.n=unit(vec3f(nx,ny,nz));
        // Spare lengths from different beds replace a damaged bundle.
        // A change of colour follows a lashing across multiple stems.
        let row=p.x+age.w*.26+age.x*.14+.132*crease;
        let infill=smoothstep(.498,.824,cos((3.57+age.y*1.23)*row+age.x*2.06+.091*p.z));
        let side=.5+.5*age.x;
        let yellow=vec3f(.81,.646,.421)+age.y*vec3f(.221,.229,.134);
        let dry=vec3f(.931,1.056,1.282)+age.x*vec3f(.111,.143,.27);
        let fresh=vec3f(.53,.881,.599)+.136*age.w;
        let repair=mix(mix(yellow,dry,side),fresh,smoothstep(.29,.841,age.z));
        let eave=smoothstep(1.179,1.99,abs(p.z)+.091*crease);
        let warm=mix(vec3f(.756,.913,1.361),vec3f(1.096,.934,.794),.5+.5*age.w);
        let bed=mix(vec3f(1.089,1.027,.947),vec3f(.604,.784,.681),smoothstep(.357,.91,age.y));
        let old=vec3f(.75,.693,.573)+.15*age.z;
        color*=mix(vec3f(1.),warm*mix(bed,repair,infill)*mix(vec3f(1.),old,eave*.84),pitch);
      }
    }
  }
  if((mode==13u||mode==16u)&&m.joint.w>0&&o.motion.y>0.){
    let code=u32(m.joint.w);
    if((u32(o.motion.y)&(1u<<(code>>9u)))!=0u){
      let index=u32(o.motion.z)+2u*((code&511u)-1u);
      if(o.motion.z==0.||objects[index].tint.x<0.){
        let point=vec3f(o.x.w,-6.,o.z.w);
        return Placed(point,m.n.xyz,uv,color,mat,mode,point);
      }
      let piece=tradeFrame(objects[index],m.p);
      if(piece.tint.x>0.){
        let old=tradeFrame(objects[index+1u],m.p);
        let now=movePoint(piece,m.p);
        let prior=select(movePoint(o,m.p),movePoint(old,m.p),old.tint.x>0.);
        let lengths=vec3f(piece.x.xyz*piece.x.xyz+piece.y.xyz*piece.y.xyz+piece.z.xyz*piece.z.xyz);
        let n=m.n.xyz/max(vec3f(.000001),lengths);
        let normal=unit(vec3f(dot(piece.x.xyz,n),dot(piece.y.xyz,n),dot(piece.z.xyz,n)));
        let tone=mix(vec3f(1.),o.tint.xyz,select(f32(m.joint.y),1.,mode==13u));
        if(objects[index].tint.x==2.){
          // Keep the original ripples and downwash on a moving panel.
          // Evaluate the airflow on the rest sheet in both exposures so
          // the first and last contact samples agree with the idle cloth.
          let rest=movePoint(o,m.p);
          let gust=stallAir(rest,time,saturate(m.n.w),vec4f(f.eagle.xyz,f.params.w));
          let prev=stallAir(rest,time-f.screen.w,saturate(m.n.w),f.oldBird);
          let k=dot(rest,vec3f(.754,.681,-1.027))-1.781*time;
          let nn=unit(normal+saturate(m.n.w)*(.11*cos(k)+.223*cos(2.691*k))*vec3f(.591,.31,.418));
          return Placed(now+gust,nn,uv,color*tone,mat,mode,prior+prev);
        }
        return Placed(now,normal,uv,color*tone,mat,mode,select(now,prior,distance(now,prior)<.77));
      }
    }
  }
  if(mode==1u){
    let bind=skin(m,0u);
    var rest=m.p;
    var oldRest=m.p;
    var direction=local.n;
    // Covert groups share the same GPU simulation for reflections,
    // self-shadow and both motion samples. The major flight surfaces
    // stay attached to the collision and water contact palette.
    if(mat==64u){
      rest=rachis(m,bind,f.focus.xyz,f.optic.x);
      oldRest=rest;
      if(f.screen.z==1.&&f.lens.w>.5){
        oldRest=rachis(m,skin(m,arrayLength(&bones)/2u),f.oldEye.xyz,f.oldEye.w);
      }
      uv=vec2f(.938,.876);
      mat=9u;
    }else if(m.joint.w>0){
      let node=feathers[u32(m.joint.w)-1u];
      let bend=square(m.n.w);
      rest+=bend*node.now.xyz;
      direction+=m.n.w*node.tilt.xyz;
      oldRest+=bend*node.then.xyz;
    }
    var p=(bind*vec4f(rest,1.)).xyz;
    // A folded forearm slides feathers across their neighbours. Its
    // cross section is sheared, so rotate normals by the cofactor.
    let a=bind[0].xyz;let b=bind[1].xyz;let c=bind[2].xyz;
    let n=mat3x3f(cross(b,c),cross(c,a),cross(a,b))*direction;
    var prior=p;
    if(f.screen.z==1.){
      prior=(skin(m,arrayLength(&bones)/2u)*vec4f(oldRest,1.)).xyz;
    }
    return Placed(p,n,uv,color,mat,mode,prior);
  }
  if(mode==3u){
    if(mat==195u){mat=125u;}
    // One rigid frame for the boat, and a second for the paddle. Evaluated
    // once in the actor dispatch for this instant, including buoyancy.
    let part=select(select(20u,19u,m.joint.x==7),17u,m.joint.x==8);
    let limb=actors[32u*u32(o.motion.z)+part];
    var rest=m.p;
    var prior=m.p;
    if((mat==49u||mat==0u)&&m.joint.y>0&&m.uv.x< -5.5){
      // One tint per picking and a separate phase for each stem.
      // Part frames act on this rest-space pose on either side of a
      // release. The grip, the label and the trajectory are unchanged.
      let seed=vec2f(o.motion.z,f32(m.joint.y));
      let head=m.uv.x< -21.5;
      let lot=floor((-m.uv.x-5.66)*.25)-select(0.,4.,head);
      let stem=hash(seed);
      let batch=hash(vec2f(seed.x,lot+51.));
      let grouping=fract(lot*.618034+hash(vec2f(3.,seed.x)));
      let lean=vec2f(batch-.5,stem-.5);
      let shoot=clamp(m.p.y-.317,0.,.792);
      let bend=shoot*shoot;
      let angle=TAU*batch+2.84*stem;
      let free=select(1.,.473,o.motion.w!=0.);
      let beat=.061*free*vec2f(cos(angle),sin(angle));
      let freq=3.931+2.38*stem;
      let push=beat*sin(angle+freq*time);
      let prev=beat*sin(angle+freq*(time-f.screen.w));
      let drift=lean*vec2f(.281,.377);
      let stretch=(batch-.57)*.231+(stem-.49)*.198;
      let offset=vec3f(bend*drift.x,shoot*stretch,bend*drift.y);
      rest+=offset+vec3f(push.x,0.,push.y)*bend;
      prior+=offset+vec3f(prev.x,0.,prev.y)*bend;
      let slope=2.*shoot*dot(local.n.xz,drift+push);
      local.n=unit(vec3f(local.n.x,(local.n.y-slope)/(1.+stretch),local.n.z));
      if(head){
        // Pigment blends from blood-orange through ochre to maize.
        // Keep the variation of the original folds and petal bases.
        let gold=clamp((grouping-.19)*1.63+.526*(stem-.5),0.,1.);
        let yellow=mix(vec3f(.889,.064,.009),vec3f(1.139,.648,.031),gold);
        let age=smoothstep(.51,.98,stem)*smoothstep(.14,.78,batch);
        let honey=mix(yellow,vec3f(1.063,.805,.314),.626*age);
        color=mix(color,color.r*honey,.814)*(.857+.374*stem);
        let bud=sin(37.7*m.uv.x+stem*TAU+17.1*m.uv.y);
        let edge=smoothstep(.0,.064,min(fract(m.uv.x),1.-fract(m.uv.x)));
        let fold=m.n.xyz*bud*(.0067*edge);
        rest+=fold;prior+=fold;
      }else{
        color*=vec3f(.864+.35*stem,1.162+.218*batch,.876+.407*batch);
      }
    }
    let p=vec4f(rest,1.)*limb.now;
    let n=vec4f(local.n,0.)*limb.now;
    let old=vec4f(prior,1.)*limb.previous;
    if(m.joint.y>0&&o.motion.w!=0.){
      // The cull list still has one boat. Every triangle of a given
      // item shares a rigid current and prior frame in the pose tail.
      let index=u32(max(0.,o.motion.w))+2u*u32(m.joint.y-1);
      if(o.motion.w<0.||objects[index].tint.x<0.){
        let empty=vec3f(o.x.w,-6.,o.z.w);
        return Placed(empty,n,uv,color,mat,mode,empty);
      }
      let piece=objects[index];
      if(piece.tint.x>0.){
        let before=objects[index+1u];
        let now=movePoint(piece,rest);
        let was=select(old,movePoint(before,prior),before.tint.x>0.);
        let normal=vec3f(dot(piece.x.xyz,local.n),dot(piece.y.xyz,local.n),dot(piece.z.xyz,local.n));
        return Placed(now,unit(normal),uv,color,mat,mode,select(now,was,distance(now,was)<.86));
      }
    }
    // The hull rises with the water. Its two painters stay fixed to the
    // wood posts at the far end, with slack distributed down the rope.
    if(o.motion.x==o.motion.z&&m.n.w>0.){
      let fixed=movePoint(o,m.p);
      let now=mix(p,fixed,m.n.w);
      let last=mix(old,fixed,m.n.w);
      return Placed(now,n,uv,color,mat,mode,select(now,last,distance(last,now)<.81));
    }
    return Placed(p,n,uv,color,mat,mode,select(p,old,distance(old,p)<.81));
  }
  if(mode==17u){
    let grip=actors[32u*u32(o.motion.x)+20u];
    let p=vec4f(m.p,1.)*grip.now;
    let n=vec4f(local.n,0.)*grip.now;
    let old=vec4f(m.p,1.)*grip.previous;
    return Placed(p,n,uv,color,mat,mode,select(p,old,distance(old,p)<.81));
  }
  if(mode==11u){
    let base=32u*u32(o.motion.x);
    var encoded=vec4u(m.joint);
    var rest=m.p;
    var oldRest=m.p;
    var normal=local.n;
    if(mat==51u&&m.n.w>=0.){
      rest=tailor(o.motion.x,m.p,uv);
      oldRest=rest;
    }
    if(m.p.y>1.396&&abs(m.p.x)<.17){
      let anchor=vec3f(0.,1.561,-.006);
      if(mat==22u&&all(uv<vec2f(.5))){
        let j=2u*u32(o.motion.y)+select(0u,1u,m.p.x<0.);
        let centre=anatomy[arrayLength(&anatomy)/19u*17u+j].xyz;
        normal=cornea(m.p-anchor,centre,normal);
      }
      let shape=individual(m.p-anchor,normal,o.motion.x);
      var head=shape;
      if(head.p.y>.108){
        // Move cap, knot and both bindings as a unit. A short ease at
        // the crown keeps the tangent continuous at the root.
        let style=traits(o.motion.x+443.);
        let height=head.p.y-.108;
        let bend=vec3f(.199*style.x,.178*style.y+.019,.239*style.z);
        let t=saturate(height/.037);
        let slope=t*bend;
        head.p+=bend*(height-.0185*t)*t;
        head.n.y=(head.n.y-slope.x*head.n.x-slope.z*head.n.z)/(1.+slope.y);
      }
      rest=head.p+anchor;
      oldRest=rest;
      normal=head.n;
    }
    // The commissioned Venice heads carry lid travel in eighths
    // of a millimetre. Preserve the per-actor expression and its last
    // state so even a short blink has a correct motion vector.
    if(mat>=71u&&m.rim.y>.49&&m.p.y>1.47){
      let gesture=actors[base+27u];
      if(m.rim.y>.9){
        let goal=vec3f(0.,(255.*m.rim.zw-128.)*.000125);
        rest+=gesture.now[0].x*goal;
        oldRest+=gesture.previous[0].x*goal;
      }else{
        let hinge=vec3f(0.,-.021,-.0031)*m.rim.z;
        rest+=gesture.now[2].x*hinge;
        oldRest+=gesture.previous[2].x*hinge;
      }
    }
    if(m.joint.w<0){
      // Only the facial vertices carry a local index in the other two
      // slots. Jaw, lids and expressions precede the skeletal transform.
      let faceId=u32(m.joint.z+(-1-m.joint.w)*32768);
      encoded=vec4u(encoded.xy,0u,0u);
      let shape=actors[base+27u];
      for(var k=0u;k<6u;k++){
        let row=facialKeys[6u*faceId+k];
        let amp=row.y>>24u;
        if(amp==0u){break;}
        let key=row.x>>24u;
        let level=shape.now[key/4u][key%4u];
        let dp=unpack4x8snorm(row.x).xyz*(.00025*f32(amp));
        rest+=level*dp;
        oldRest+=shape.previous[key/4u][key%4u]*dp;
        normal+=level*1.49*unpack4x8snorm(row.y).xyz;
      }
    }
    let id=encoded.x>>10u;
    if(id>=21u&&id<=24u){
      let right=(id+1u)&1u;
      let side=1.-2.*f32(right);
      let hand=10u+6u*right;
      let wrist=anatomy[u32(o.motion.y)*17u+hand].xyz;
      let rel=m.p-wrist;
      let knuckle=-rel.y-.091;
      if(knuckle>0.){
        let palm=actors[base+hand];
        let tips=actors[base+23u+right];
        let spread=looseGrip(palm.now,tips.now);
        // Keep the width of each fingertip. Place the changes of
        // direction between the rings of vertices on the four digits.
        let arc=smoothstep(.0,.069,knuckle);
        let digit=smoothstep(-.017,-.005,rel.z)+smoothstep(.009,.023,rel.z)
          +smoothstep(.038,.052,rel.z);
        let curl=(.196-.112*digit)*side;
        let bring=.0071-.0039*digit-.0067*smoothstep(2.,3.,digit);
        let delta=arc*vec3f(-knuckle*curl,
          curl*(-rel.x-.019*side+knuckle*curl*.5),bring);
        rest+=delta*spread;
        oldRest+=delta*looseGrip(palm.previous,tips.previous);
        normal+=arc*spread*curl*vec3f(normal.y,-normal.x,0.);
      }
    }
    let ids=base+(encoded>>vec4u(10));
    let weights=vec4f(encoded&vec4u(1023))/1023.;
    let a=actors[ids.x];let b=actors[ids.y];
    let c=actors[ids.z];let d=actors[ids.w];
    let bind=a.now*weights.x+b.now*weights.y+c.now*weights.z+d.now*weights.w;
    var p=vec4f(rest,1.)*bind;
    var n=vec4f(normal,0.)*bind;
    let joints=ids-vec4u(base);
    let larger=max(joints.x,joints.y);
    let inner=min(joints.x,joints.y);
    let wrist=(inner==10u&&larger==28u)||(inner==16u&&larger==29u);
    let hinge=weights.y>.003&&(wrist||(larger==inner+1u&&
      (larger==9u||larger==15u||larger==6u||larger==12u)));
    var centre=vec4f(0.);
    if(hinge){
      centre=vec4f(anatomy[u32(o.motion.y)*17u+select(larger,inner,wrist)].xyz,o.y.y);
      let v=1.-smoothstep(.058,.118,length(m.p-centre.xyz));
      centre.w*=v;
      p=fleshed(m.p,centre,p,bind);
    }
    var prior=p;
    if(f.screen.z==1.){
      let last=a.previous*weights.x+b.previous*weights.y+c.previous*weights.z+d.previous*weights.w;
      var old=vec4f(oldRest,1.)*last;
      if(hinge){old=fleshed(m.p,centre,old,last);}
      prior=select(p,old,distance(old,p)<.8);
    }
    if(m.n.w<-.09&&o.motion.y==7.){
      // Six parcels keep a coordinated palette. The carrier identity is
      // stable across all draw bins, so the print survives LOD changes.
      let key=round(-m.n.w*9.);
      let seed=fract(o.motion.x*.377157+.4963);
      let choice=fract(seed*11.106+key*.619);
      let panel=floor(fract(seed*4.509+key*.416)*4.);
      if(mat==51u){uv.y=.25*(panel+.004+.991*uv.y);}
      let unbleached=vec3f(.973,.737,.512);
      let dark=select(vec3f(.193,.107,.063),vec3f(.048,.14,.149),seed>.52);
      let light=select(vec3f(.206,.331,.291),vec3f(.911,.481,.142),seed>.429);
      let red=select(vec3f(.413,.094,.058),vec3f(.591,.211,.077),seed>.661);
      let dye=select(select(dark,light,choice>.214),select(red,unbleached,choice>.649),choice>.45);
      color*=mix(dye,mix(unbleached,o.tint.xyz,.781),.184);
    }else if(mat==51u){
      let chart=u32(floor(m.uv.x/16.));
      let normalUV=uv.x-16.*f32(chart);
      uv.x=normalUV;
      var folded=.0;
      var earlier=.0;
      if(chart==1u&&o.motion.y<11.){
        let body=u32(o.motion.y)*17u;
        let hip=actors[base];
        let centre=anatomy[body];
        folded=drapeHeight(hip.now,centre,o.y.w);
        earlier=folded;
        if(f.screen.z==1.){earlier=drapeHeight(hip.previous,centre,o.y.w);}
        if(folded+earlier>.0){
          let knee=anatomy[body+6u].y;
          let x=smoothstep(-.14,.14,m.p.x);
          let y=smoothstep(knee-.123,knee+.127,m.p.y);
          let z=smoothstep(centre.y-.163,centre.y+.071,m.p.y);
          let cut=vec3f(x,y,z);
          // Take up slack at the knee and let the front of the hem
          // settle a little further down the shin under its own weight.
          let hem=(.053+.026*smoothstep(.025,.21,m.p.z))*(1.-y);
          let wrap=mix(.011+.776*(m.p.z-.045),m.p.z,z);
          let v=vec4f(m.p.x,m.p.y-hem,wrap,1.);
          let right=actors[base+5u];let left=actors[base+11u];
          let shin=actors[base+6u];let calf=actors[base+12u];
          let skirt=foldedPanel(hip.now,right.now,left.now,shin.now,calf.now,cut);
          p=mix(p,v*skirt,folded);
          n=mix(n,vec4f(normal,0.)*skirt,folded);
          if(f.screen.z==1.){
            let last=foldedPanel(hip.previous,right.previous,left.previous,shin.previous,calf.previous,cut);
            prior=mix(prior,v*last,earlier);
          }
        }
      }
      let index=garment.owners[u32(o.motion.x)];
      if(chart!=0u&&index!=0u){
        let fade=1.-smoothstep(10.,18.,distance(f.focus.xyz,p));
        var chartID=chart;
        var coords=vec2f(normalUV,1.-uv.y);
        var weight=1.;
        if(chart==6u||chart==7u){
          // Continue the shoulder's motion into each sleeve. Chart 2
          // has the same ten by ten opening as the cut in the weave.
          let borderUV=vec2f(fract(normalUV+.25),normalUV);
          let cell=clamp(abs(borderUV-.5)*vec2f(8.,-8.)+vec2f(-2.,2.),vec2f(-1.),vec2f(1.));
          let start=vec2f(select(20.,60.,chart==7u),26.);
          coords=(start+5.*cell)/vec2f(80.,35.);
          chartID=2u;
          weight=1.-smoothstep(.0,.591,uv.y);
        }
        let drape=motionOnPanel(index,chartID,coords);
        let gain=fade*f.aperture.z*weight;
        p+=gain*(1.-.758*folded)*drape.shift;
        let oldGain=1.-smoothstep(10.,18.,distance(f.oldEye.xyz,prior));
        prior+=oldGain*f.aperture.z*weight*(1.-.758*earlier)*drape.last;
        n+=gain*(1.-.758*folded)*drape.bend;
      }
      let ornament=chart==3u||chart==4u;
      let skirt=chart==1u||(chart==0u&&m.uv.x>5.);
      if((skirt||ornament||chart==2u)&&o.y.w>.36){
        // The weave slides out under a seated hip. Use the instance's
        // street height after free cloth motion, including in shadows
        // and the preceding image. Floating decks have their own datum.
        let baseY=o.y.w+.004*o.y.y;
        let fold=max(vec2f(baseY)-vec2f(p.y,prior.y),vec2f(0.));
        let out=vec3f(o.x.x*m.p.x+o.x.z*m.p.z,0.,o.z.x*m.p.x+o.z.z*m.p.z);
        let slip=vec3f(0.,1.,0.)+out*1.57;
        p+=slip*fold.x;
        prior+=slip*fold.y;
      }
      let bolt=dress(o.motion.x,m.uv,m.n.w,o.tint.xyz);
      uv=bolt.uv;
      color*=bolt.dye;
    }else if(mat==23u){
      color=binding(o.motion.x,m.p,m.n.w,o.tint.xyz,color);
    }else{
      color*=mix(vec3f(1.),o.tint.xyz,m.n.w);
    }
    if(mat==53u){
      let lot=traits(o.motion.x+2165.);
      let red=color.r>color.g*1.14;
      let tone=select(vec3f(1.+.197*lot.y,.931+.227*lot.z,.993+.291*lot.y),
        vec3f(.967+.071*lot.z,.973+.174*lot.x,.87+.253*lot.w),red);
      color*=tone*(1.+lot.x*.297);
    }
    if((o.motion.y==1.||o.motion.y==11.)&&m.p.z<-.093&&m.p.y<1.549&&
      (mat==52u||mat==21u||(mat==23u&&m.n.w==0.))){
      // The lower binding and the three plaited locks share a field
      // from the nape down. Keep the warm gust weaker on a short plait.
      let span=saturate((1.549-m.p.y)*3.56);
      let tip=span*span*smoothstep(.093,.147,-m.p.z);
      let bias=.035*tip*traits(o.motion.x+701.).w;
      let offset=vec3f(o.x.x,0.,o.x.z)*bias;
      p+=offset+stallAir(p,f.eye.w,.157*tip,vec4f(f.eagle.xyz,f.params.w));
      prior+=offset+stallAir(prior,f.eye.w-f.screen.w,.157*tip,f.oldBird);
    }
    if(mat==52u||mat==21u){
      // Separate the pale and dark strands inside one lock. Preserve
      // the same tone in the reflection and the cast shadow.
      let tint=traits(o.motion.x+1625.);
      let wear=smoothstep(1.46,1.753,m.p.y);
      color*=vec3f(.981+.033*tint.y,1.,1.031-.056*tint.y)*(1.+.258*tint.x+.117*wear*tint.w);
      if(mat==52u&&m.uv.x< -1.49){
        let end=saturate(m.uv.x+3.1);
        let flex=.017*end*end;
        p+=stallAir(p,f.eye.w,flex,vec4f(f.eagle.xyz,f.params.w));
        prior+=stallAir(prior,f.eye.w-f.screen.w,flex,f.oldBird);
      }
    }
    if(mat>=17u&&mat<=20u){
      let localAge=fract(o.motion.x*.217);
      color*=complexion(o.motion.x);
      let x=abs(m.p.x);
      let y=m.p.y;
      let front=smoothstep(.039,.124,m.p.z);
      let ankle=1.-smoothstep(.02,.197,y);
      let brow=smoothstep(1.394,1.569,y);
      let shoulder=smoothstep(.073,.22,x)*smoothstep(1.137,1.357,y)*(1.-brow);
      let sternum=(1.-smoothstep(.017,.128,x))*front*smoothstep(1.02,1.243,y)*(1.-brow);
      let wrist=smoothstep(.161,.211,x)*(1.-smoothstep(.761,1.03,y));
      let sun=(.91*shoulder+.61*sternum)*(.51+.49*localAge)+.932*ankle+.57*wrist;
      let melanin=.748+.31*localAge;
      let vascular=smoothstep(.356,.427,y)*(1.-smoothstep(.503,.561,y))+.357*shoulder;
      color*=melanin*(1.-vec3f(.253,.323,.336)*sun)*(1.-vec3f(.045,.164,.139)*vascular);
    }
    // Packed goods ride joint 2 at full weight. The spare zero-weight
    // index follows each item through material sorting, seams and LOD.
    if(o.motion.w>1.&&m.joint.x==3071&&m.joint.y==0&&m.joint.z>=1024&&(m.joint.z&1023)==0&&m.joint.w==0){
      let id=u32(m.joint.z)>>10u;
      let record=u32(o.motion.w)+2u*(id-1u);
      let piece=objects[record];
      let before=objects[record+1u];
      if(piece.tint.x<0.){
        let hidden=vec3f(o.x.w,-6.,o.z.w);
        p=hidden;prior=hidden;
      }else if(piece.tint.x==2.){
        // Draw the bindings down over what remains on the rack.
        let slack=smoothstep(.0,.316,m.p.y-piece.tint.y)*.326;
        p-=vec4f(0.,piece.tint.z*slack,0.,0.)*a.now;
        if(before.tint.x==2.){prior-=vec4f(0.,before.tint.z*slack,0.,0.)*a.previous;}
      }else if(piece.tint.x==1.){
        p=mix(p,movePoint(piece,m.p),piece.tint.y);
        if(before.tint.x==1.){prior=mix(prior,movePoint(before,m.p),before.tint.y);}
        let lifted=vec3f(dot(piece.x.xyz,m.n.xyz),dot(piece.y.xyz,m.n.xyz),dot(piece.z.xyz,m.n.xyz));
        n=unit(mix(n,lifted,piece.tint.y));
        if(distance(p,prior)>.79){prior=p;}
      }
    }
    return Placed(p,n,uv,color,mat,mode,prior);
  }
  let R=mat3x3f(o.x.xyz,o.y.xyz,o.z.xyz);
  let axis=transpose(R);
  let squares=vec3f(dot(axis[0],axis[0]),dot(axis[1],axis[1]),dot(axis[2],axis[2]));
  if(mode>=128u||mode==25u){
    let cap=mode==25u;
    if(!cap){mat=mode-128u;}
    let span=sqrt(squares);
    let shrink=vec3f(f32(m.joint.x)/8192.,m.n.w,f32(m.joint.y)/8192.);
    let limit=min(span.x,min(span.y,span.z));
    let ease=min(limit*.232,mix(.043,.089,saturate(limit-.51)));
    if(m.uv.y < -2.9){
      let fold=smoothstep(21.,35.6,distance(f.focus.xyz,vec3f(o.x.w,o.y.w+span.y*.5,o.z.w)));
      let wall=vec3f(local.p.x,-m.uv.y-3.,select(.15*.5,.5*sign(local.p.z),abs(local.p.z)>.269));
      local.p=mix(local.p,wall,fold);
    }
    let p=local.p*span+select(shrink*ease,vec3f(shrink.x,0.,shrink.z),cap);
    let face=u32(round(m.uv.x));
    let st=select(select(p.xy,p.zy,face==0u),p.xz,face==1u);
    uv=st*vec2f(1.,-1.)/o.motion.x+o.motion.yz;
    if(mat==4u){
      if(cap){uv=st*vec2f(.47,-1.82)+o.motion.yz;}
      else{uv=splitTimber(p,span,face,o.motion.yz);}
    }
    let n=unit(axis*(local.n/span));
    let point=movePoint(o,p/span);
    // The shallow drift of the clay is continuous across adjoining pieces,
    // including the shadow and probe passes. Keep horizontal floors level.
    let a=dot(point,vec3f(1.347,1.965,1.081));
    let ripple=sin(a)*.008+sin(dot(point,vec3f(-.823,.627,.924)))*.014;
    let rise=.016*cos(dot(point.xz,vec2f(.91,1.037)))+.008*sin(a*1.89);
    let q=point+vec3f(ripple,rise,ripple*.56);
    let dye=select(o.tint.xyz,mix(vec3f(1.),o.tint.xyz,m.n.w),cap);
    color*=dye*mix(o.motion.w,1.,saturate(local.p.y+abs(m.n.y)));
    return Placed(q,n,uv,color,mat,mode,q);
  }else if(mode>=64u){
    mat=mode-64u;
    let scale=sqrt(squares);
    let size=select(select(scale.xy,scale.zy,abs(local.n.x)>.71),scale.xz,abs(local.n.y)>.71);
    uv=m.uv*size/o.motion.x+o.motion.yz;
    if(mat==4u){
      // The coordinates of a stake run around its circumference.
      // They remain continuous as its normal rotates past a quadrant.
      let plank=m.uv*size;
      let stripAxis=select(plank,plank.yx,size.x>size.y);
      uv=vec2f(64.,.0)+o.motion.yz+stripAxis*vec2f(.9765625,-.432151);
    }
    if(mat==6u&&m.uv.x< -7.){
      // Each planting bed shares one low relief with a different
      // winding contour, packed centre and colour from its own seed.
      let seed=o.motion.y*4.813+o.motion.z*1.297;
      let here=m.p.xz;
      let runnel=sin(31.*here.x+12.*here.y+seed);
      let ring=cos(11.*here.x-19.*here.y+seed*.511);
      local.p+=vec3f(runnel*.009,.051*runnel+.067*ring,ring*.036);
      uv=(here+vec2f(runnel*.007,ring*.011))*scale.xz*.847+o.motion.yz;
      color*=vec3f(1.46,1.42,1.379)*(.96+.11*runnel+.085*ring);
    }
    color*=o.tint.xyz*mix(o.motion.w,1.,saturate(m.p.y+abs(m.n.y)));
  }else if(mode==20u){
    let span=sqrt(squares);
    let inside=m.p.xy*o.motion.xy+vec2f(0.,o.motion.z);
    let size=vec3f(o.motion.xy,1.);
    let depth=min(.586,.773*span.z);
    var p=vec3f(inside,.5*span.z+max(-depth,m.p.z));
    let l=unit(m.n.xyz/size);
    var n=unit(axis*(l/span));
    if(m.joint.x>0){
      let anchored=m.joint.x==1;
      let offset=vec2f(m.uv.x,1.-m.uv.y);
      let coord=select(inside,m.p.xy*span.xy,anchored);
      let cut=f32(m.joint.y)/8192.;
      let dy=select(min(depth,cut),cut,anchored);
      p=vec3f(coord+offset,m.p.z*span.z-dy);
      let face=abs(m.n.xyz);
      let st=select(select(p.xy,p.zy,face.x>.747),p.xz,face.y>.747);
      uv=st*vec2f(1.,-1.)*.241+vec2f(o.motion.w,.794*o.motion.w);
      n=unit(axis*(m.n.xyz/span));
      let wash=mix(.57,1.,saturate(p.y/span.y+face.y*.78));
      color*=o.tint.xyz*wash;
    }
    let q=movePoint(o,p/span);
    // Use the same low-frequency swell as the neighbouring walls.
    let a=dot(q,vec3f(1.347,1.965,1.081));
    let ripple=sin(a)*.008+sin(dot(q,vec3f(-.823,.627,.924)))*.014;
    let rise=.016*cos(dot(q.xz,vec2f(.91,1.037)))+.008*sin(a*1.89);
    let point=q+vec3f(ripple,rise,ripple*.56);
    return Placed(point,n,uv,color,mat,mode,point);
  }else if(mode==19u){
    let plane=unit(vec3f(0.,36.85,40.));
    let blend=smoothstep(43.,98.,distance(movePoint(o,local.p),f.focus.xyz));
    local.p-=plane*dot(local.p,plane)*blend;
    local.n=unit(mix(local.n,plane,blend));
    color=mix(color,vec3f(1.04,.954,.841)*m.n.w/.698,blend*.939)*o.tint.xyz;
  }else if(mode==18u){
    let two=mix(vec3f(.071,.217,.238),vec3f(.51,.203,.066),smoothstep(-.035,.017,m.p.x));
    let tint=select(o.tint.xyz,two,o.motion.x>.5);
    color*=mix(vec3f(1.),tint,m.n.w);
  }else if(mode==13u){
    color*=o.tint.xyz;
  }else if(mode==0u){
    color*=o.tint.xyz;
    if(mat==30u){color=m.pigment.rgb;}
    if(mat==32u){
      let t=smoothstep(69.,181.,distance(m.p,f.focus.xyz));
      local.p+=t*(f32(m.joint.z)/16384.)*vec3f(0.,-.151515,-.13958);
      local.n=mix(local.n,vec3f(0.,.67755,.73548),t);
      color=mix(color,vec3f(.69,.61,.55)*(.91+.072*cos((m.p.y-4.)*5.18)),t*.79);
    }
  }else if(mode==2u||mode==4u||mode==6u){
    if(m.joint.y!=0){color*=o.tint.xyz;}
    if(mode==2u){local=person(local,o.motion,m.joint);}
    if(mode==4u){
      let k=o.motion.x+m.p.x*3.5+m.p.z*1.4+time*2.43;
      if(m.joint.x==8){local.p.y+=.049*sin(k)*max(0.,1.-m.p.x*m.p.x*.192);}
      if(m.joint.x==9){local.p.z+=.066*(1.+cos(k))*max(0.,2.4-m.p.y);}
    }
    if(mode==6u){
      let extent=f32(m.joint.z)/16384.;
      local.p.z+=extent*.093*(.4+sin(time*2.9+m.p.x*4.+o.z.w*.31));
    }
  }else if(mode==21u){
    // Fold the outer handfuls and their lashing over a short return
    // where two homes share a boundary. Preserve the slope higher up.
    let endX=select(1u,2u,local.p.x>=0.);
    let endZ=select(1u,2u,local.p.z>=0.);
    if((u32(o.motion.z)&endX)!=0u&&abs(local.p.x)>4.875){
      local.p.x=sign(local.p.x)*(4.875+.142*(1.-exp((4.875-abs(local.p.x))/.142)));
    }
    if((u32(o.motion.w)&endZ)!=0u&&abs(local.p.z)>2.614){
      local.p.z=sign(local.p.z)*(2.614+.094*(1.-exp((2.614-abs(local.p.z))/.094)));
    }
    let pos=movePoint(o,local.p);
    let normal=unit(axis*(local.n/max(squares,vec3f(.000001))));
    let seed=o.x.w*.819+o.z.w*.411;
    if(mat==5u){
      // Let the reed diameter reflect the width of the house. Offsets
      // stay fixed during flight even as the detailed tips are revealed.
      let dims=sqrt(squares);
      let repeats=clamp(vec2f(sqrt(dims.x*dims.z),.4*dims.y+.326*dims.z+.274*dims.x),vec2f(.79),vec2f(1.36));
      uv=m.uv*mix(vec2f(1.),repeats,.67)+vec2f(.87,.273)*fract(seed);
      let ash=.5+.5*cos(seed*11.717);
      let sunBleach=.114+.196*cos(seed*42.);
      let dry=mix(o.tint.xyz,vec3f(.548,.411,.267),sunBleach);
      let roofAge=mix(vec3f(1.116,1.06,.947),vec3f(.798,.824,.917),ash);
      color*=mix(dry,vec3f(dot(dry,vec3f(.29,.58,.13))),ash*.211)*roofAge;
    }
    if(mat==61u){
      color*=mix(o.tint.xyz,vec3f(.548,.411,.267),.271);
    }
    let h=dot(pos,vec3f(.727,-.172,1.037));
    let soft=.041*cos(dot(pos.xz,vec2f(.73,1.21))+2.51*seed)+.028*sin(.957*h+seed*.663);
    let fixed=pos+vec3f(.008*sin(3.17*h),.027*cos(1.8*h+seed)+.014*sin(3.4*h)+soft,.012*cos(h*1.89));
    let flex=saturate(m.n.w);
    if(flex<=.001){return Placed(fixed,normal,uv,color,mat,mode,fixed);}
    let now=stallAir(fixed,time,flex*.086,vec4f(f.eagle.xyz,f.params.w));
    let then=stallAir(fixed,time-f.screen.w,flex*.086,f.oldBird);
    return Placed(fixed+now,normal,uv,color,mat,mode,fixed+then);
  }else if(mode==16u||mode==24u){
    color*=mix(vec3f(1.),o.tint.xyz,f32(m.joint.y));
    let pos=movePoint(o,local.p);
    let normal=unit(axis*(local.n/max(squares,vec3f(.000001))));
    if(mode==16u&&o.motion.x>14.&&o.motion.x<18.){
      let origin=vec3f(o.x.w,o.y.w,o.z.w);
      let outward=unit(vec3f(o.x.z,0.,o.z.z));
      let flex=saturate(m.n.w);
      let wind=stallAir(pos,time,flex,vec4f(f.eagle.xyz,f.params.w));
      let now=linenPose(pos,normal,origin,outward,m.p,o.motion.xy-vec2f(16.,0.),wind);
      var prior=now.p;
      if(f.screen.z==1.){
        let last=stallAir(pos,time-f.screen.w,flex,f.oldBird);
        prior=linenPose(pos,normal,origin,outward,m.p,o.motion.zw,last).p;
      }
      return Placed(now.p,now.n,uv,color,mat,mode,prior);
    }
    // The net has separate strands, rope ties and wooden weights. Their
    // motion falls to zero at the beam, keeping each knot together.
    if(mode==16u&&m.p.x*o.motion.w>2.46&&(mat==0u||mat==4u)){
      let free=smoothstep(.01,1.08,4.46-.208*m.p.z-m.p.y);
      let then=time-clamp(f.screen.w,0.,.068);
      let shortSide=o.motion.w<0.;
      let u=saturate((m.p.z+select(1.13,1.071,shortSide))/select(3.21,2.681,shortSide));
      let drop=max(0.,4.498-.663*u-.093*sin(3.141593*u)-m.p.y);
      let bulge=m.p.x-2.565*o.motion.w;
      let across=unit(vec3f(o.x.x,0.,o.z.x));
      // Use an orthonormal plane perpendicular to the sloping rope.
      // A vertical arc would stretch the diagonals as the mesh rises.
      let slope=.663/select(3.21,2.681,shortSide);
      let rise=unit(vec3f(-across.z*slope,1.,across.x*slope));
      let now=netPose(pos,normal,across,rise,drop,bulge,free,time);
      var before=now.p;
      if(f.screen.z==1.){before=netPose(pos,normal,across,rise,drop,bulge,free,then).p;}
      return Placed(now.p,now.n,uv,color,mat,mode,before);
    }
    let flex=saturate(m.n.w)*select(1.,.649,mode==24u);
    if(flex<=.0001){return Placed(pos,normal,uv,color,mat,mode,pos);}
    let flow=stallAir(pos,time,flex,vec4f(f.eagle.xyz,f.params.w));
    let prior=stallAir(pos,time-f.screen.w,flex,f.oldBird);
    let k=dot(pos,vec3f(.754,.681,-1.027))-1.781*time;
    let n=unit(normal+flex*(.11*cos(k)+.223*cos(2.691*k))*vec3f(.591,.31,.418));
    return Placed(pos+flow,n,uv,color,mat,mode,pos+prior);
  }else if(mode==14u||mode==15u){
    color*=o.tint.xyz;
    let pos=movePoint(o,local.p);
    var normal=unit(axis*(local.n/max(squares,vec3f(.000001))));
    let delta=pos.xz-f.eagle.xz;
    let radius2=dot(delta,delta);
    let wash=exp(-radius2*.571-abs(f.eagle.y-pos.y)*1.28)*saturate(f.params.w/17.);
    if(mode==15u){
      let sway=.014*vec2f(sin(time*1.433+pos.x*.41+pos.z*.14),cos(pos.z*.71+time*.982));
      let surfaceXZ=pos.xz+wash*delta*.124+sway;
      let wave=surfaceSample(surfaceXZ);
      let rise=wave.z*(1.-smoothstep(.09,.38,-local.p.y));
      let p=vec3f(surfaceXZ.x,pos.y+rise,surfaceXZ.y);
      let n=unit(normal-vec3f(wave.x,0.,wave.y)*normal.y);
      var last=p;
      if(f.screen.z==1.&&f.screen.w>0.&&f.lens.w>.5){
        let gap=pos.xz-f.oldBird.xz;
        let wake=exp(-dot(gap,gap)*.571-abs(f.oldBird.y-pos.y)*1.28)*saturate(f.oldBird.w/17.);
        let oldT=time-f.screen.w;
        let oldSway=.014*vec2f(sin(oldT*1.433+pos.x*.41+pos.z*.14),cos(pos.z*.71+oldT*.982));
        let old=pos.xz+wake*gap*.124+oldSway;
        last=vec3f(old.x,p.y,old.y);
      }
      return Placed(p,n,uv,color,mat,mode,last);
    }
    let flex=saturate(m.n.w);
    let now=rushBend(pos,o.y.w,flex,bones[0][3].xyz,time,f.params.w);
    let n=unit(normal+now.n);
    var prior=now.p;
    if(f.screen.z==1.&&f.screen.w>0.&&f.lens.w>.5&&distance(pos,f.eye.xyz)<35.){
      prior=rushBend(pos,o.y.w,flex,bones[arrayLength(&bones)/2u][3].xyz,time-f.screen.w,f.oldBird.w).p;
    }
    return Placed(now.p,n,uv,color,mat,mode,prior);
  }else if(mode==5u){
    color*=o.tint.xyz;
    let seed=o.x.w*.37+o.z.w*.12;
    var blade=m.p;
    var direction=m.n.xyz;
    if(mat==0u&&uv.x>=7.99){
      // The spiral opens at a different rate in each rosette. A single
      // chart follows a whole fleshy blade, its lip and marginal teeth.
      let leaf=floor((uv.x-7.99)*.5);
      let soil=vec2f(o.x.w,o.z.w);
      let sap=hash(soil);
      let gift=hash(soil+vec2f(leaf,leaf*.413));
      let turn=(gift-.5)*.256;
      let radius=.776+.219*sap+.126*gift;
      let height=.823+.261*gift;
      let xy=spin(m.p.xz,turn)*radius;
      let normal=spin(m.n.xz,turn)/radius;
      blade=vec3f(xy.x,m.p.y*height,xy.y);
      direction=vec3f(normal.x,m.n.y/height,normal.y);
      color*=mix(vec3f(1.27,1.071,.721),vec3f(.796,.971,1.219),sap)*(.756+.458*gift);
    }
    let p=movePoint(o,swayingBlade(blade,seed,time));
    let n=unit(axis*(direction/max(squares,vec3f(.000001))));
    var last=p;
    if(f.screen.z==1.){last=movePoint(o,swayingBlade(blade,seed,time-f.screen.w));}
    return Placed(p,n,uv,color,mat,mode,last);
  }else if(mode==10u){
    color*=o.tint.xyz;
    let origin=vec3f(o.x.w,o.y.w,o.z.w);
    var flex=saturate(m.n.w);
    // Fold each secondary spray into its own centreline and the
    // terminal shoots into the nearest bud. Apply wind to the
    // resulting positions, including the preceding optical sample.
    var point=m.p;
    var was=m.p;
    var leafNormal=m.n.xyz;
    var stiffness=flex;
    if(m.joint.w>0){
      let rooted=vec3f(m.joint.xyz)*(1./16384.);
      let middle=origin+vec3f(0.,o.y.y*.5,0.);
      let bias=select(select(1.,1.1,f.screen.z==8.),1.32,f.screen.z==2.);
      let fan=mat==25u;
      let range=select(o.motion.w,149.*min(1.37,.514+.0551*o.y.y),fan);
      let start=select(.514,.737,fan);
      let ratio=distance(f.focus.xyz,middle)*bias/range;
      let shoot=!fan&&m.rim.w>.001;
      let age=m.rim.w;
      let at=select(rooted,m.rim.xyz*1.6-vec3f(.8,.25,.8),shoot);
      let station=select(f32(m.joint.w-1)*(1./16384.),.337,shoot);
      let fade=select(smoothstep(start,.992,ratio),foldShoot(ratio,age),shoot);
      let detail=mat==16u&&shoot;
      let twig=mat==24u&&shoot;
      let field=range/max(.31,o.y.y);
      if(twig){point=supportTwig(point,rooted,field*ratio);}
      let phase=o.motion.x+13.17*age;
      if(detail){
        let a=petioleAngle(rooted,age,phase,time);
        point=rooted+flutterLeaf(point-rooted,a);
        leafNormal=flutterLeaf(leafNormal,a);
      }
      point=mix(point,at,fade);
      flex=mix(flex,station,fade);
      was=point;
      stiffness=flex;
      if(f.screen.z==1.&&f.lens.w>.5&&(detail||ratio>start-.311)){
        let priorRatio=distance(middle,f.oldEye.xyz)/range;
        let oldFade=select(smoothstep(start,.992,priorRatio),foldShoot(priorRatio,age),shoot);
        var last=m.p;
        if(twig){last=supportTwig(last,rooted,field*priorRatio);}
        if(detail){last=rooted+flutterLeaf(last-rooted,petioleAngle(rooted,age,phase,time-f.screen.w));}
        was=mix(last,at,oldFade);
        stiffness=mix(saturate(m.n.w),station,oldFade);
      }
      if(mat==16u&&f.screen.z==1.&&distance(middle,f.eye.xyz)<12.){
        let joint=movePoint(o,rooted);
        let now=closeBlade(f.clip,joint,bones[0][3].xyz,f.optic.x);
        point=mix(point,rooted,now);
        flex=mix(flex,station,now);
        if(f.lens.w>.5){
          let then=closeBlade(f.previous,joint,bones[arrayLength(&bones)/2u][3].xyz,f.oldEye.w);
          was=mix(was,rooted,then);
          stiffness=mix(stiffness,station,then);
        }
      }
    }
    let bend=treeBend(point,origin,o.motion,flex,time);
    let normal=unit(axis*((leafNormal+bend.n)/max(squares,vec3f(.000001))));
    let range=distance(origin,f.focus.xyz);
    if(mat==25u||mat==16u||mat==70u){
      // Vary pigment by the tree and along coherent growth fronts.
      // Choose the same material point for shadows, mirror and eye.
      let season=hash(origin.xz);
      let phase=o.motion.x+dot(m.p,vec3f(7.3,5.9,4.8));
      let dry=smoothstep(.441,1.16,.83*season+.364*sin(phase)+.13*cos(2.746*phase));
      let exposed=smoothstep(.45,.96,m.p.y);
      let green=vec3f(1.108,1.036,1.261);
      let honey=vec3f(1.917,1.19,.79);
      color*=mix(green,honey,dry)*(1.181+.165*exposed+.176*season);
    }
    if(mat==25u){
      let dense=smoothstep(118.,194.,range)*select(1.,0.,o.motion.w<200.);
      color*=1.-.143*dense;
    }
    var p=movePoint(o,point+bend.p);
    var prior=p;
    if(range<48.||(mat==25u&&m.joint.w>0&&f.screen.z==1.)){
      let center=movePoint(o,point);
      let freedom=flex*flex*o.motion.y;
      if(freedom>.001){p+=slipstream(center,bones[0][3].xyz,freedom,f.params.w);}
      prior=p;
      if(f.screen.z==1.&&f.screen.w>0.&&f.lens.w>.5){
        let old=treeBend(was,origin,o.motion,stiffness,time-f.screen.w);
        prior=movePoint(o,was+old.p);
        let wasFree=stiffness*stiffness*o.motion.y;
        if(wasFree>.001){
          prior+=slipstream(movePoint(o,was),bones[arrayLength(&bones)/2u][3].xyz,wasFree,f.oldBird.w);
        }
      }
    }
    // Resolve wind and slipstream before the player's local impulse.
    // Apply it to the corresponding material point in both images.
    if(range<48.&&f.contacts[1].w>0.){
      let give=branchFreedom(point,o.motion.y,flex);
      let response=branchMotion(p,normal,flex,time,give);
      prior=branchMotion(prior,normal,stiffness,time-f.screen.w,branchFreedom(was,o.motion.y,stiffness)).p;
      return Placed(response.p,response.n,uv,color,mat,mode,prior);
    }
    return Placed(p,normal,uv,color,mat,mode,prior);
  }else if(mode==23u){
    let pivot=vec3f(m.uv.x,0.,m.uv.y);
    let foot=movePoint(o,pivot);
    let fade=1.-smoothstep(13.,25.8,distance(foot,f.focus.xyz));
    let delta=axis*((m.p-pivot)*fade);
    let n=unit(axis*(m.n.xyz/squares));
    let seed=f32(m.joint.y)*.0182;
    let freedom=f32(m.joint.x)/127.;
    let now=eddy(foot,delta,n,bones[0],seed,freedom,time,f.params.w);
    var old=now.p;
    if(f.screen.z==1.&&f.lens.w>.5){
      old=eddy(foot,delta,n,bones[arrayLength(&bones)/2u],seed,freedom,time-f.screen.w,f.oldBird.w).p;
    }
    return Placed(now.p,now.n,uv,color*o.tint.xyz,mat,mode,old);
  }else if(mode==22u){
    let angle=o.motion.w;
    let p=movePoint(o,flutter(m.p,angle));
    let prior=movePoint(o,flutter(m.p,angle-f.screen.w*10.17))+o.motion.xyz;
    let n=unit(axis*flutter(m.n.xyz,angle));
    return Placed(p,n,uv,color*o.tint.xyz,mat,mode,prior);
  }else if(mode==7u){
    let range=distance(vec3f(o.x.w,o.y.w,o.z.w),f.focus.xyz);
    let now=banner(m.p,time,o.motion);
    let normal=unit(axis*(now.n/max(squares,vec3f(.000001))));
    let world=movePoint(o,now.p);
    let flex=saturate(-m.p.y);
    let flow=springMotion(world,normal,flex,time);
    var prior=flow.p;
    if(f.screen.z==1.&&range<83.&&f.screen.w>0.){
      let then=time-min(.068,f.screen.w);
      let old=movePoint(o,banner(m.p,then,o.motion).p);
      prior=springMotion(old,normal,flex,then).p;
    }
    return Placed(flow.p,flow.n,uv,color,mat,mode,prior);
  }else if(mode==8u && o.motion.w>1.){
    // The formation integrates the shoulder, wrist and bank once
    // per bird. Fold the fingers at a hinge carried by the forearm.
    let side=sign(m.p.x)*m.n.w;
    let joint=vec2f(sign(m.p.x)*.339,.052);
    let tip=smoothstep(.264,.447,abs(m.p.x));
    let fold=o.motion.y*tip*side;
    let lift=o.motion.x*side;
    let elbow=joint+spin(m.p.xy-joint,fold);
    let pivot=vec2f(sign(m.p.x)*.039,.026);
    let wing=pivot+spin(elbow-pivot,lift);
    let bank=o.motion.z;
    let xy=spin(wing,bank);
    let localN=vec3f(spin(m.n.xy,fold+lift+bank),m.n.z);
    let world=movePoint(o,vec3f(xy,m.p.z));
    let old=world+axis*vec3f(.0,abs(m.p.x)*o.tint.x,-o.motion.w)*(-f.screen.w);
    return Placed(world,unit(axis*localN),uv,color*o.tint.y,mat,mode,old);
  }else if(mode==8u && m.joint.x!=0){
    let t=o.motion.x;let side=f32(m.joint.x);
    let lag=o.motion.y-abs(m.p.x)*1.32;let turn=side*t*(.073+sin(lag)*.925);
    let q=vec2f(side*.059,.046);
    let tip=vec3f(spin(m.p.xy-q,turn)+q,m.p.z+abs(m.p.x)*(.084*cos(lag)+.065*(1.-t)));
    local.p=mix(vec3f(side*(.051+.1*m.p.z),.049+.017*abs(m.p.x),abs(m.p.x)*.49-.042),tip,t);
    local.n=vec3f(spin(local.n.xy,turn),local.n.z);
  }
  let world=movePoint(o,local.p);
  let normal=unit(axis*(local.n/max(squares,vec3f(.000001))));
  if(mode==12u){
    let index=u32(m.joint.x);
    let pair=u32(o.motion[index>>1u]);
    let low=(pair>>(12u*(index&1u)))&4095u;
    let p=world+vec3f(0.,(f32(low)-2048.)/16.,0.);
    return Placed(p,normal,uv,color*o.tint.xyz,mat,mode,p);
  }
  return Placed(world,normal,uv,color,mat,mode,world);
}
struct VS {
  @builtin(position) @invariant h:vec4f,
  @location(0) p:vec3f,
  @location(1) n:vec3f,
  @location(2) uv:vec2f,
  @location(3) color:vec3f,
  @location(4) @interpolate(flat) flags:vec2u,
  @location(5) prior:vec4f,
  @location(6) rim:vec4f,
}
fn projectedSurface(m:Mesh,i:u32)->VS{
  let v=place(m,i);
  let clip=f.clip*vec4f(v.p,1.);
  var section=select(m.rim,vec4f(m.p,1.),v.material==46u);
  if(v.mode==10u&&m.joint.w>0&&(v.material==16u||v.material==24u)){
    // Fine shoots use rim for their bend and bud during place().
    // Return the two light integrals after displacement.
    let pair=u32(m.joint.w-1);
    section=vec2f(vec2u(pair&127u,(pair>>7u)&127u)).xyxy/127.;
  }
  if(v.material==55u){
    section=vec4f(hullEdge(v),1.,1.,.0);
    if(v.mode==3u&&m.joint.x!=7&&m.joint.y<=0){
      // Height before immersion and up in log coordinates. The keel
      // carries water with it while the far rail is still submerged.
      let id=u32(objects[visible[i]].motion.z);
      let up=unit(actors[32u*id+20u].now[1].xyz);
      section=vec4f(section.x,m.p.y,up.y,up.x);
    }
  }
  if(v.mode==21u&&v.material==61u){
    let o=objects[visible[i]];
    let anchor=vec3f(o.x.w,o.y.w+o.motion.y,o.z.w);
    let bias=select(1.,1.32,f.screen.z==2.);
    let ratio=distance(anchor,f.focus.xyz)*bias/max(.1,o.motion.x);
    section.x=1.-smoothstep(.731,.996,ratio);
  }
  if(v.mode==20u&&m.joint.x>0){
    let o=objects[visible[i]];
    let dims=vec2f(length(vec2f(o.x.x,o.z.x)),o.y.y);
    let point=select(m.p.xy*o.motion.xy+vec2f(0.,o.motion.z),m.p.xy*dims,m.joint.x==1);
    let edge=point+vec2f(.5*dims.x,0.);
    section=vec4f(edge.x,dims.x-edge.x,edge.y,dims.y-edge.y);
  }
  if(v.mode==19u){
    let up=v.p.y-4.;
    let along=-(v.p.z+9.82);
    let t=(up*40.+along*36.85)*(132./(40.*40.+36.85*36.85));
    section=vec4f(t,f32(m.joint.y)/16384.,smoothstep(38.,101.,distance(v.p,f.focus.xyz)),1.);
  }
  if(v.mode>=128u||v.mode==25u){
    let o=objects[visible[i]];
    let dims=vec3f(length(vec2f(o.x.x,o.z.x)),o.y.y,length(vec2f(o.x.z,o.z.z)));
    let face=u32(round(m.uv.x));
    var st=m.p+vec3f(.5,0.,.5);
    if(m.uv.y < -2.9){st.y=clamp(-m.uv.y-3.,0.,1.);}
    let xy=select(select(st.xy,st.zy,face==0u),st.xz,face==1u);
    let size=select(select(dims.xy,dims.zy,face==0u),dims.xz,face==1u);
    section=vec4f(xy.x,1.-xy.x,xy.y,1.-xy.y)*size.xxyy;
  }
  if((v.mode==126u||v.mode==127u)&&abs(m.n.y)>.7){
    let o=objects[visible[i]];
    let dims=vec2f(length(vec2f(o.x.x,o.z.x)),length(vec2f(o.x.z,o.z.z)));
    let edge=(m.p.xz+.5)*dims;
    section=vec4f(edge.x,dims.x-edge.x,edge.y,dims.y-edge.y);
  }
  // Velocity reprojection uses only prior.xy and prior.w. Carry the
  // local wetness on z without allocating a new varying to every object.
  var previous=f.previous*vec4f(v.prior,1.);
  previous.z=0.;
  if(v.mode==11u){
    let actor=objects[visible[i]].motion.xy;
    previous.z=actor.x;
    if(v.material==22u&&all(v.uv<vec2f(.5))){
      section=lidClearance(v.p,m.p.x,actor,m.rim);
    }
  }
  if(v.mode==1u&&v.material==9u){
    let j=m.joint.y;
    if((j>=15&&j<=25)||(j>=40&&j<=50)){
      let index=u32(j-select(15,29,j>=40));
      let film=feathers[arrayLength(&feathers)-22u+index];
      let along=fract(4.*v.uv.y);
      previous.z=film.now.w*smoothstep(.738-.381*film.tilt.x,.974,along);
    }
  }
  // Flat flags have enough room for a wetness byte. Keep both the
  // two-sided illumination and the previous surface coordinates intact.
  var mode=v.mode;
  if(mode==11u){
    let wet=fract(objects[visible[i]].tint.w)*2.;
    mode|=u32(round(saturate(wet)*255.))<<16u;
    // Fitted head index travels in the unoccupied upper byte of the
    // flat mode. No interpolation across poses or changes to velocity.
    mode|=u32(objects[visible[i]].motion.y)<<24u;
  }
  return VS(clip,v.p,v.n,v.uv,v.color,vec2u(v.material,mode),previous,section);
}
// Head-local upper and lower palpebral arcs in millimetres. The spare
// components hold the common offset and half width. Fitted at seven
// stations on each neutral aperture by scripts/review/sightlines.mjs.
struct Lids {upper:vec4f,lower:vec4f}
const apertures=array<Lids,13>(
  Lids(vec4f(2.475,0.290,-3.128,1.450),vec4f(-4.082,1.042,1.425,10.950)),
  Lids(vec4f(4.335,0.095,-3.370,0.525),vec4f(-4.831,-0.021,2.691,11.525)),
  Lids(vec4f(2.201,-0.361,-2.884,1.950),vec4f(-4.367,1.179,2.574,10.800)),
  Lids(vec4f(3.291,-0.504,-3.308,1.075),vec4f(-4.612,-0.138,2.239,10.675)),
  Lids(vec4f(2.215,0.579,-2.998,1.550),vec4f(-4.033,1.357,1.227,10.850)),
  Lids(vec4f(3.679,-0.517,-3.144,0.475),vec4f(-4.650,-0.184,2.447,11.225)),
  Lids(vec4f(2.935,-0.149,-3.223,1.250),vec4f(-4.337,0.315,1.848,10.900)),
  Lids(vec4f(2.693,-0.328,-3.055,1.425),vec4f(-4.443,0.416,2.104,10.675)),
  Lids(vec4f(3.760,0.181,-3.297,0.475),vec4f(-4.526,0.348,2.209,11.375)),
  Lids(vec4f(2.372,0.493,-2.856,1.350),vec4f(-4.037,0.962,1.131,10.850)),
  Lids(vec4f(1.880,0.273,-2.771,2.000),vec4f(-4.196,1.774,2.002,10.750)),
  Lids(vec4f(2.022,-0.206,-2.709,1.850),vec4f(-4.319,1.146,2.121,10.800)),
  Lids(vec4f(3.348,0.275,-3.161,0.500),vec4f(-4.537,0.490,1.995,11.400))
);
fn lidClearance(p:vec3f,localX:f32,actor:vec2f,rim:vec4f)->vec4f{
  let idx=32u*u32(actor.x);let model=u32(actor.y);
  let side=select(-1.,1.,localX>0.);
  let origin=vec3f(0.,1.561,-.006);
  let chart=arrayLength(&anatomy)/19u*17u+model*2u+select(1u,0u,localX>0.);
  let centre=anatomy[chart].xyz;
  let fit=individual(centre,vec3f(0.,0.,1.),actor.x);
  let head=actors[idx+4u].now;
  let delta=p-vec4f(origin+fit.p,1.)*head;
  let rows=mat3x3f(head[0].xyz,head[1].xyz,head[2].xyz);
  let local=1000.*(rows*delta)/max(.01,dot(rows[0],rows[0]));
  let lids=apertures[min(model,12u)];
  let u=(local.x*centre.x/fit.p.x*side-lids.upper.w)/lids.lower.w;
  let q=vec3f(1.,u,u*u);
  let open=dot(q,lids.upper.xyz);
  let base=dot(q,lids.lower.xyz);
  let tracks=actors[idx+27u].now[0];
  let height=max(0.,open-base);
  let upper=open-(1.072*tracks.x+.389*tracks.y)*height;
  let lower=base+.317*tracks.y*height;
  return vec4f(upper-local.y,local.y-lower,u,mix(rim.x,rim.z,.316));
}
@vertex fn vertex(m:Mesh,@builtin(instance_index)i:u32)->VS{
  return projectedSurface(m,i);
}
@vertex fn depthOnly(m:Mesh,@builtin(instance_index)i:u32)->@builtin(position) vec4f{
  return f.clip*vec4f(place(m,i).p,1.);
}
struct SDepth{
  @builtin(position) h:vec4f,
  @location(0) uv:vec2f,
  @location(1) @interpolate(flat) id:u32,
}
@vertex fn shadowVertex(m:Mesh,@builtin(instance_index)i:u32)->SDepth{
  let v=place(m,i);
  return SDepth(f.clip*vec4f(v.p,1.),v.uv,v.material);
}
// Fibre coverage shared by the dynamic shadow maps and the eye. The
// integer part of x identifies the bunch, the fraction spans its width.
// Each culm has its own diameter, length, exposure and lateral offset.
fn straw(q:vec2f,du:f32)->vec4f{
  let seed=floor(q.x);
  let x=fract(q.x);
  let v=q.y;
  let count=14.+floor(10.99*fract(seed*.7311));
  let shift=.461*sin(3.69*v+.17*seed)+.332*sin(v*6.73+seed*.561)+.278*sin(12.67*x+.38*seed+v*6.);
  let u=x*count+shift+v*.481;
  let k=vec2f(seed,floor(u));
  let salt=hash(k);
  let limit=.571+.461*hash(k+52.381)-.127*abs(2.*x-1.);
  let width=.493-.216*v+.103*salt-.176*smoothstep(.71,1.,v/max(.12,limit));
  let scatter=abs(fract(u)-.5);
  let edge=mix(step(scatter,width),min(1.,width*2.),smoothstep(.21,1.09,du*count));
  let mass=edge*saturate(1.43+(limit-v)*14.)*smoothstep(.0,.092,min(x,1.-x));
  let blend=1.-smoothstep(.154,1.36,du*count);
  return vec4f(mass,(salt-.5)*blend,(.5-fract(u))*blend,limit);
}
fn shadowCoverage(v:SDepth)->vec4f{
  let dx=dpdx(v.uv);let dy=dpdy(v.uv);
  // Light passes between the physical lead dividers in a church window.
  if(v.id==120u){discard;}
  if(v.id==61u&&straw(v.uv,max(abs(dx.x),abs(dy.x))).x<.469){discard;}
  if(v.id==52u&&v.uv.x>1.67&&v.uv.x<2.053){discard;}
  if(v.id==9u||(v.id>=13u&&v.id<=16u)||v.id==21u||v.id==22u||canopyMaterial(v.id)||v.id==26u){
    let sample=textureSampleGrad(atlas,repeatTex,v.uv,i32(surfaceLayer(v.id)),dx,dy);
    if(sample.a<select(.43,.241,canopyMaterial(v.id))){discard;}
    return sample;
  }
  return vec4f(1.);
}
@fragment fn shadowDepth(v:SDepth){
  _=shadowCoverage(v);
}
`,H2=`// The corneal UVs measure transverse distance from the optical axis.
// Recover the axis from the two *curved* surface tangents. Trace a ray
// through the tear film and aqueous humour to the plane of the iris.
fn cornealAxis(n:vec3f,t:vec3f,b:vec3f,uv:vec2f)->vec3f{
  let xy=uv*(9.54/15.1);
  let z=sqrt(max(.061,1.-dot(xy,xy)));
  let tx=t*sqrt(1.-square(xy.y));
  let by=b*sqrt(1.-square(xy.x));
  return unit(n*z-tx*xy.x-by*xy.y);
}
fn raptorEye(p:vec3f,n:vec3f,eye:vec3f,t:vec3f,b:vec3f,uv:vec2f,pixel:f32,cover:f32,skyLight:vec3f)->vec3f{
  let xy=uv*(9.54/15.1);
  let z=sqrt(max(.061,1.-dot(xy,xy)));
  let tx=t*sqrt(1.-square(xy.y));
  let by=b*sqrt(1.-square(xy.x));
  let pole=unit(n*z-tx*xy.x-by*xy.y);
  let forward=unit(tx+pole*xy.x);
  let up=unit(by+pole*xy.y);
  let into=refract(-eye,n,.747);
  let depth=max(.0,(z-.749)*1.583)/max(.27,-dot(into,pole));
  let disk=uv+depth*vec2f(dot(into,forward),dot(into,up))+vec2f(-.012,.022);
  let radius=length(disk);
  let q=disk/max(.12,radius);
  let light=f.sun.xyz;
  let facing=saturate(dot(pole,light));
  let filterWidth=clamp(pixel,.004,.165);

  // Continuous polar noise in the stroma avoids a seam across the iris.
  // Irregular dark crypts cut through the two layers of radial fibres.
  let cloud=noise(8.13*disk+3.5*q);
  let stripe=noise(16.3*q+4.27*disk+cloud);
  let fleck=noise(55.23*q+9.2*disk+1.24*stripe);
  let grain=mix(.5,fleck,1.-smoothstep(.007,.037,pixel));
  let cords=(stripe*.44+grain*.56);
  let fringe=radius+.021*(grain-.5);
  let aperture=.447+.019*sin(2.37*f.eye.w)+.029*(1.-facing);
  let ring=radius-aperture+.032*(cloud-.5);
  let crypts=smoothstep(.53,.812,stripe*.46+cloud*.54)*(1.-smoothstep(.041,.242,abs(ring-.15)));
  let collar=smoothstep(.039,.107,ring)*(1.-smoothstep(.13,.237,ring));
  let lip=1.-smoothstep(.011,.061,abs(ring-.136+.063*stripe));
  let border=smoothstep(.831,.989,radius+.039*stripe);
  let stain=saturate(.709*cords+.32*cloud+.081*collar-.239*crypts);
  var iris=mix(vec3f(.035,.013,.006),vec3f(.411,.182,.058),stain*stain);
  iris+=vec3f(.147,.087,.033)*(lip*.43+smoothstep(.62,.949,cords)*.51);
  iris=mix(iris,vec3f(.012,.006,.003),.971*border);
  iris*=smoothstep(aperture-.017-filterWidth,aperture+.019+filterWidth,fringe);
  let hood=disk.y+.246*disk.x;
  let shelf=1.-smoothstep(-.354,.613,hood);
  let access=skyAccess(p,pole);
  let indirect=mix(vec3f(.112,.079,.051),vec3f(.423,.442,.472),access.x);
  let filmLight=canalBounce(p,pole,n,access);
  let reflected=reflect(-eye,n);
  let surf=foamReturn(p,pole,reflected,access.x);
  let fill=mix(indirect,skyLight,.627)+filmLight+.88*surf.rgb;
  // Return through the translucent stroma opposite the opening of
  // the lid. This narrow crescent travels with the incident light.
  let face=vec2f(dot(light,forward),dot(light,up));
  let crescent=smoothstep(.281,.797,-dot(face,disk))*(1.-border);
  let irisSun=sunColor()*cover*facing*(.187+.318*crescent);
  let pigment=iris*(fill+irisSun)*(.191+.932*shelf);

  // The membrane sweeps from the medial canthus, pauses briefly, then
  // draws back. The two passages occupy a fraction of a second. The
  // intervals follow simulation time and lengthen between sweeps.
  let clock=f.eye.w;
  let epoch=floor(clock/5.781);
  let jitter=hash(vec2f(epoch,11.777));
  let phase=clock-5.781*epoch-1.156-3.671*jitter;
  let blink=smoothstep(0.,.087,phase)*(1.-smoothstep(.106,.243,phase));
  // The translucent third eyelid protects the cornea while immersed.
  // On the way up it leaves a clear view as the head lifts.
  let water=(1.-smoothstep(.009,.457,p.y))*smoothstep(.417,.953,f.dive.x);
  let close=max(blink,water);
  let edge=uv.x+.239*uv.y+.253*square(uv.y+.37)-mix(1.67,-1.41,close);
  let veil=smoothstep(-filterWidth,.031+filterWidth,edge);
  let moisture=1.-smoothstep(.009,.046+filterWidth,abs(edge));
  let membrane=vec3f(.128,.191,.223)*(.77+.23*cloud)*(.377+.713*shelf);
  let tissue=mix(pigment*.349+membrane,pigment*.853+.101*membrane,smoothstep(.0,.54,water));
  let base=mix(pigment,tissue,veil)+vec3f(.038,.047,.05)*moisture;

  // The environment moves over the cornea as the head stabilises in
  // a turn. The highlight depends on the sun, lid, and tear film.
  let film=unit(n+(.058*moisture-.011*veil)*forward);
  let mirror=reflect(-eye,film);
  let view=saturate(dot(eye,film));
  let fresnel=.0229+.86*pow5(1.-view);
  let strip=smoothstep(-.048,.118,mirror.y);
  // An oblique glimpse under the brow. Resolve the bright sky
  // in this part of the cornea even when the iris is in shade.
  let through=smoothstep(.093,.783,mirror.y);
  // Convolve the broad sky with the footprint of the curved tear
  // film. The solar disc is resolved once, in sparkle below.
  let overhead=glossyDome(p,mirror,.037+filterWidth*1.7);
  let daylight=min(vec3f(2.17),overhead)*(.51+.49*access.x);
  let upper=mix(daylight,overhead*access.x,.593*through);
  let skyGap=smoothstep(.166,.369,mirror.y)*(1.-smoothstep(.437,.698,mirror.y));
  let clearSky=skyGap*mix(.237,1.,access.x)*smoothstep(-.173,.567,dot(pole,mirror));
  let lower=mix(vec3f(.089,.064,.033),vec3f(.126,.193,.247),canalShare)*(.429+.571*access.x);
  let reflectedWater=canalImage.w*sunColor()*exp(-square(length(mirror-canalImage.xyz)/(.213+filterWidth)));
  let sky=mix(lower,upper,strip)+clearSky*vec3f(.618,.786,1.073);
  let lid=1.-smoothstep(.451,.791,uv.y+.226*uv.x+.37*square(uv.x));
  let focus=length(mirror-light);
  let cone=.028+filterWidth*.933;
  let core=exp(-square(focus/cone))*.00247/(cone*cone);
  let halo=.041*exp(-square(focus/.105));
  let sparkle=(core+halo)*sunColor()*cover;
  // Account for the angular area of a pixel on the tear film. The
  // narrow strip of sky grows fainter as it becomes less resolved.
  let width=.157+1.14*filterWidth;
  let gleam=smoothstep(-.072,.23,mirror.y)*exp(-square((mirror.y-.283)/width));
  let gap=clearSky*gleam*vec3f(.219,.312,.383)*(.168/width);
  let globe=vec3f(.379,.547,.663)*surf.w*(.711+airCover);
  return base+.00041+lid*((sky+globe)*fresnel+sparkle+moisture*.073+gap+.144*reflectedWater);
}

// Face UVs are in millimetres. X increases along the growth direction
// of the bill, y is measured around it. A different strip represents
// the two rims of the gape and the pleated skin surrounding the eye.
// Output tangent slopes, relative diffuse reflectance, roughness.
fn rhamphotheca(st:vec2f,pixel:f32,color:vec3f)->vec4f{
  let top=st.x<143.;
  let corner=st.x>363.;
  let ring=st.x>261.&&!corner;
  let skin=ring||corner;
  let wax=select(smoothstep(.049,.273,color.r-color.b),1.,skin);
  let hard=1.-wax;
  let worn=select(0.,smoothstep(88.,112.,st.x),top);
  let polish=hard*(.773+.227*worn);
  let wet=select(0.,1.-smoothstep(.116,.692,st.y),ring);
  let fine=1.-smoothstep(.077,.317,pixel);
  let mid=1.-smoothstep(.414,1.71,pixel);
  var slope=vec2f(0.);
  var colorScale=1.;
  let smoothness=.564-.206*polish-.284*wet;
  var roughness=smoothness;
  if(mid>.0&&st.x>8.){
    // A few worn facets remain visible when the fine scuffes
    // are already below the footprint of a pixel.
    let mark=noise(st*vec2f(.183,.572));
    let grain=noise(st*vec2f(.388,.79)+mark);
    let scuff=smoothstep(.69,.914,grain+.239*(mark-.51))*mid*hard;
    let scaleMark=(.189*grain+.26*mark-.21)*mid;
    colorScale+=scaleMark+.584*scuff;
    slope+=vec2f(scaleMark*.126,.086*scuff-.012*scaleMark);
    roughness+=.078*scuff+.126*scaleMark;
    let q=st+vec2f(.217,-.451)*noise(st*.125);
    let fold=noise(q*vec2f(1.3,.327));
    let vein=noise(q*vec2f(.131,.963)+fold*.079)-.5;
    let scale=vec2f(.818,.566);
    let cell=noise(q*scale)-.5;
    let pore=noise(q*scale+.518)-.5;
    let ripple=noise(q*vec2f(1.819,.314)+.034*vein)-.5;
    slope+=mid*mix(vec2f(.022*cell+.037*ripple,.086*vein),.163*vec2f(pore+.31*ripple,cell),wax);
    colorScale+=mid*(mix(.206*vein+.179*cell+.162*ripple,.216*pore+.181*cell+.084*(fold-.5),wax));
    roughness+=mid*(.104*cell+.062*vein);
    if(fine>.0){
      // Longitudinal scratches and interrupted cross-grain growth.
      let groove=noise(q*vec2f(.373,3.99)+.096*fold);
      let scratch=smoothstep(.649,.894,groove)*smoothstep(.33,.712,fold);
      let lines=noise(q*vec2f(1.338,7.39)+.471*vein)-.5;
      let pebble=q*3.87+cell*.264;
      let a=noise(pebble)-.5;
      let c=noise(pebble+.631)-.5;
      let seam=smoothstep(.184,.491,a);
      let pits=1.-smoothstep(-.461,-.289,c);
      let raised=mix(vec2f(.062*c,.083*lines+.054*(groove-.5)),vec2f(.26*c,.237*a),wax);
      slope+=fine*raised;
      let keratin=.477*scratch+.164*(groove-.5)+.216*lines;
      colorScale+=fine*(mix(keratin,.195*seam-.228*pits+.091*a,wax));
      roughness+=fine*(.108*c+.063*lines+.052*scratch);
    }
  }
  return vec4f(slope,colorScale,clamp(roughness,.259,.689));
}

// Non-iridescent pennaceous vanes. Two tilted elliptical specular
// distributions, pigment from the cortex and diffuse medulla, and warm
// transmission through the open web. The feather frame follows the
// deformed UV gradients, including the independent terminal primaries.
// At portrait distances one texel of a long vane covers several barbs.
// Continue the web down to the scale of interlocked fibres. Both bands
// are attached to the shaft. Attenuate each against its actual footprint
// in the final view, including grazing angles and a tapering feather.
fn vaneRidges(uv:vec2f,dx:vec2f,dy:vec2f)->vec3f{
  let uv8=uv*vec2f(8.,4.);
  let sheet=floor(uv8);
  let st=fract(uv8);
  let u=(st.x-.5)*2.066116;
  let v=(st.y-.009)*1.01833;
  let side=sign(u);
  let largeVane=sheet.x<3.;
  let cap=select(6.1,13.6,sheet.x==1.||sheet.x==2.);
  let radius=sqrt(max(.00013,1.-pow(max(0.,v),cap)));
  let fan=select(.303,.163,largeVane);
  let chord=fan*radius;
  let reach=abs(u)*(1.+.071*abs(u));
  let slope=chord*reach;
  let curve=v-slope;
  let dv=1.+reach*fan*cap*.5*(1.-radius*radius)/(radius*max(.021,v));
  let normal=vec2f(-side*chord*16.53*(1.+.142*abs(u)),dv*4.07332);
  let pixel=length(vec2f(dot(dx,normal),dot(dy,normal)));
  let clusters=select(83.,169.,largeVane);
  let size=pixel*clusters;
  if(size>1.19){return vec3f(0.);}
  let tag=dot(sheet,vec2f(31.74,9.37))+side*47.29;
  let offset=(noise(vec2f(v*18.3+tag,2.77*u))-.5)*.023*abs(u)*radius;
  let pos=(curve+offset)*clusters;
  let band=1.-smoothstep(.419,1.19,size);
  let groups=vec2f(pos+tag,3.41*u+tag);
  let ridge=noise(groups)-.5;
  let curl=noise(groups+vec2f(.857,0.))-.5;
  let fine=1.-smoothstep(.159,.574,size);
  var filament=.0;
  if(fine>.001){
    let small=vec2f(3.11*pos+tag+ridge*.46,4.13*reach);
    let shaft=noise(small)-.5;
    let lip=noise(small+vec2f(.88,0.))-.5;
    filament=fine*(shaft-.79*lip);
  }
  let strength=smoothstep(.0,.063,reach);
  let groove=(.174*ridge-.136*curl)*band+.368*filament;
  let sheen=(.216*ridge-.165*curl)*band+.331*filament;
  return strength*vec3f(side*groove,-groove*.617,sheen);
}
fn vaneLobe(v:vec3f,l:vec3f,h:vec3f,n:vec3f,axis:vec3f,ax:f32,ay:f32)->f32{
  let nl=dot(n,l);
  let nv=dot(n,v);
  let nh=dot(n,h);
  if(min(nl,min(nv,nh))<.0001){return 0.;}
  let y=unit(cross(n,axis));
  let x=cross(y,n);
  let ht=vec3f(dot(h,x)/ax,dot(h,y)/ay,nh);
  let d=1./(PI*ax*ay*square(dot(ht,ht)));
  let vStretch=vec3f(dot(v,x)*ax,dot(v,y)*ay,nv);
  let lStretch=vec3f(dot(l,x)*ax,dot(l,y)*ay,nl);
  let masking=.5/(nl*length(vStretch)+nv*length(lStretch));
  let vh=saturate(dot(h,v));
  let f0=mix(.041,.85,pow5(1.-vh));
  return min(1.7,d*masking*f0*nl);
}
fn featherSky(r:vec3f,rough:f32)->vec3f{
  let floor=select(vec3f(.184,.131,.096),vec3f(.19,.151,.114),f.sun.y>.6);
  return mix(floor,reflectedDome(r,rough*rough),smoothstep(-.43,.17,r.y));
}
// The barbs part around tracks of water. Keep the groups, the footprint
// of the contact lens and the crest of the beads attached to the web.
fn soakedVane(uv:vec2f,tuft:bool,v:vec3f,n:vec3f,x:vec3f,y:vec3f,film:f32,
              pixel:f32,cover:f32,white:vec3f,base:vec3f)->vec3f{
  let mm=uv*select(vec2f(583.,1129.),vec2f(182.,225.),tuft);
  let width=select(1.17,.76,tuft);
  let groups=mm.x*.551+5.8*noise(mm*vec2f(.024,.0111))-.114*mm.y;
  let detail=1.-smoothstep(1.36,4.81,pixel);
  let ridge=noise(vec2f(groups*.263,mm.y*.019));
  let groove=mix(ridge,noise(vec2f(groups,mm.y*.038)),.84*detail);
  let split=(1.-smoothstep(.184,.397,groove))*(1.-smoothstep(.72,2.94,pixel));
  let cool=base*(1.-.429*split);
  let bend=(groove-.48)*.263;
  let axis=unit(n+x*bend);
  let r=reflect(-v,axis);
  let angle=saturate(dot(v,axis));
  let edge=.021+.407*pow5(1.-angle);
  let sky=white*edge*(.243+.936*groove)*(.362+.638*smoothstep(-.46,.52,r.y));
  let beam=sunColor()*cover*pow(saturate(dot(r,f.sun.xyz)),276.)*.114;
  var liquid=cool*(.841+.168*ridge)+sky+beam;
  if(pixel<5.27){
    let q=mm*vec2f(.114,.091)/width;
    let cell=floor(q);
    let radius=.081+.229*pow(hash(cell+31.),2.03)*film;
    let uvLocal=fract(q)-.5-.341*(vec2f(hash(cell-92.),hash(cell.yx+17.))-.5);
    let xy=uvLocal/radius;
    let d=dot(xy,xy);
    let filterRadius=clamp(.094*pixel/(radius*width),.13,1.48);
    let coverage=(1.-smoothstep(1.-filterRadius,1.+filterRadius,sqrt(d)))*
      smoothstep(.213,.682,hash(cell))*(1.-smoothstep(.97,5.27,pixel));
    if(coverage>.001){
      let cap=unit(n*sqrt(max(.091,1.-.83*d))+.91*(x*xy.x+y*xy.y));
      let reflection=reflect(-v,cap);
      let spec=pow(saturate(dot(reflection,f.sun.xyz)),57.)*cover;
      let rim=1.-saturate(dot(v,cap));
      let light=mix(vec3f(.036,.031,.022),white,smoothstep(-.53,.239,reflection.y));
      let front=smoothstep(-.071,.411,xy.y);
      let drop=cool*(.417+.983*front)+light*(.063+.263*rim)+sunColor()*spec*.196;
      liquid=mix(liquid,drop,coverage);
    }
  }
  return mix(base,liquid,film);
}
fn webAxes(n:vec3f,forward:vec3f,side:vec3f,uv:vec2f,tuft:bool)->mat2x3f{
  let tip=fract(uv.y*select(4.,3.,tuft));
  // The rectangular UV grid contracts to a point. Estimate the axis
  // from the local chord as the ellipse closes, to keep the sunlight
  // from breaking into triangles at the ends of the long primaries.
  let shaftAxis=unit(cross(n,side));
  let parallel=shaftAxis*sign(dot(shaftAxis,forward));
  let strand=unit(mix(forward-n*dot(n,forward),parallel,smoothstep(.631,.976,tip)*.927));
  let ortho=unit(cross(n,strand));
  let transverse=ortho*sign(dot(ortho,side));
  return mat2x3f(strand,transverse);
}
// A short-lived source absent from the static probes. Estimate the
// projected solid angle of the aerated water under either shoulder.
// Its albedo, unlike the unbroken surface, is high at all angles.
fn foamReturn(p:vec3f,n:vec3f,r:vec3f,access:f32)->vec4f{
  if(p.y<-.09||f.shallows.w<=.0||f.chase.w<=.0){return vec4f(0.);}
  let rise=select(1.,f.dive.w,f.dive.w>.0);
  let age=(1.-rise)/1.62;
  let radius=.463+1.713*age;
  let to=f.chase.yz-p.xz;
  let offset=vec3f(to.x,-max(.103,p.y),to.y);
  let dir=unit(offset);
  let size=radius*radius/(radius*radius+dot(offset,offset));
  let falloff=size*mix(abs(dir.y),1.,.387*size);
  let visible=smoothstep(-.084,.136,p.y)*smoothstep(.135,.88,rise);
  let energy=falloff*visible*(.677+.209*rise)*f.shallows.w*f.chase.w;
  let nd=saturate((dot(dir,n)+.541*size)/(1.+.51*size));
  let solar=sunColor()*(f.sun.y/PI)*airCover;
  let incident=solar+vec3f(.309,.421,.576)*access*f.params.z;
  let light=incident*vec3f(.526,.652,.711)*energy;
  let gloss=smoothstep(.534-.777*size,.997,dot(dir,r))*saturate(-r.y+.17);
  return vec4f(light*nd,gloss*energy);
}
// The horn, cere, gape and toe scales face the same pool of
// aerated water as the feathers. The ordinary material response
// already includes the sky, city probes and non-foaming water.
fn keratinBounce(p:vec3f,n:vec3f,v:vec3f,base:vec3f,rough:f32,ao:f32,id:u32,uv:vec2f)->vec3f{
  let shell=id==37u;
  if(!shell&&f.chase.w<=0.){return vec3f(0.);}
  let r=reflect(-v,n);
  let access=skyAccess(p,n).x;
  let foam=foamReturn(p,n,r,access);
  let wet=smoothstep(.14,.971,f.dive.z);
  let cavity=.263+.737*ao;
  let facing=saturate(dot(n,v));
  let reflection=.021+.527*pow5(1.-facing);
  let broad=vec3f(.379,.547,.663)*foam.a*(.711+airCover);
  // Use the live reflected sun from the same column through the lake.
  let spread=.207+.418*rough*rough;
  let halo=exp(-square(length(r-canalImage.xyz)/spread))*canalImage.w*sunColor();
  let gloss=(broad*reflection+.321*halo)*wet;
  let bounced=base*foam.rgb*(.233+.132*wet);
  var transmitted=vec3f(0.);
  if(shell){
    // The yellow wax and the softer edge of the gape scatter
    // sunlight across a short path even when the jaw shades itself.
    let yellow=smoothstep(.051,.197,base.r-base.b);
    let soft=select(.041,.071,uv.x>363.);
    let edge=.417+.583*pow(1.-facing,1.87);
    let through=saturate(-dot(f.sun.xyz,n));
    let wrap=yellow*(soft*through*edge+.008);
    transmitted=base*vec3f(.951,.673,.212)*wrap*sunColor()*airCover;
  }
  let lower=shell&&uv.x>129.&&uv.x<260.;
  // Occlusion under the hooked upper mandible, and fine transverse
  // relief of the softer wax continuing into the cornified edge.
  let lip=smoothstep(164.,217.,uv.x);
  let wax=1.-smoothstep(6.7,17.4,abs(uv.y));
  let bill=select(.951,.409+.389*lip+.158*(1.-wax),lower);
  let irregular=select(1.,.863+.247*noise(uv*vec2f(.171,.297)),shell);
  return (bounced+gloss+transmitted)*cavity*bill*irregular;
}
fn featherBSDF(p:vec3f,n:vec3f,ng:vec3f,v:vec3f,pigment:vec3f,rough:f32,occlusion:f32,
      strand:vec3f,transverse:vec3f,uv:vec2f,measure:vec4f,tuft:bool,retained:f32,shade:f32,sky:vec3f)->vec3f{
  let l=eagleSun();
  let h=unit(l+v);
  let st=fract(uv*select(vec2f(8.,4.),vec2f(6.,3.),tuft));
  let tile=select(floor(uv.x*8.),6.,tuft);
  let u=2.*st.x-1.;
  let a=abs(u);
  let tip=st.y;
  let major=tile<3.;
  let shaft=1.-smoothstep(.002,.025+.027*(1.-tip),a);
  let edge=max(smoothstep(.725,1.,a),smoothstep(.864,1.,tip));
  let ind=smoothstep(-.064,.064,u)*2.-1.;
  let spread=select(.341,.559,major)-.217*tip*tip+.128*rough;
  let barb=unit(strand+transverse*(ind*spread));
  let hook=unit(transverse*.904-strand*(ind*.681));
  let nl=dot(n,l);
  let nv=saturate(dot(n,v));
  let through=saturate(dot(v,-l));
  let along=dot(ng,l);
  let saturation=max(retained,f.dive.z*select(.91,.84,tuft));
  var cling=1.;
  if(saturation>.006){cling=.72+.52*noise(uv*vec2f(47.48,31.6));}
  let film=saturate(saturation*cling*(1.212-.39*measure.w-.217*shaft));
  if(p.y<.261&&usePrism()){
    // Silver pockets cling between neighbouring barbules. Stretch
    // their domains along the web and keep the central shaft clear.
    let angle=ind*st.x-.467*st.y;
    let pocket=noise(vec2f(angle*28.,st.y*6.1)+tile*13.1+pigment.rg*2.);
    let bond=select(.71,1.,tuft);
    trappedAir=(.054+.438*smoothstep(.319,.819,pocket))*(1.-.894*shaft)*
      (.581+.419*occlusion)*bond*(.52+.48*film);
  }
  // The dry primaries show a cooler moving stripe of reflected sky
  // above warm umber. The cortex is more translucent near a worn edge.
  let wear=smoothstep(.41,.927,tip)*smoothstep(.018,.46,1.-measure.w);
  let grainTint=mix(vec3f(1.122,1.023,.957),vec3f(1.36,1.16,1.027),wear);
  let base=pigment*select(1.127,.984,major)*grainTint*(1.-.226*film);
  let tone=saturate(7.53*dot(base,luminance));
  let ao=saturate((occlusion-.269)*1.368);
  let access=skyAccess(p,ng);
  let other=canalBounce(p,n,ng,access);
  // The field has both cosine integrals, at identical probe weights.
  // Thin inner webs show warm light from overhead while the dark
  // upper coverts receive the moving blue-green return off the lake.
  // Occluded roots see mostly their neighbours. Predict a second
  // diffuse encounter there from the local feather albedo.
  let inside=transmittedCone+farSide*(1.-localCone.w);
  let across=inside*f.params.z;
  let featherTint=sqrt(clamp(base,vec3f(.0),vec3f(.768)));
  let reserve=(1.-ao)*(.146+.37*ao)*featherTint;
  let foam=foamReturn(p,n,reflect(-v,n),access.x);
  let mutual=(sky+other+foam.rgb+.533*across)*reserve;
  let fill=(sky+other+foam.rgb)*(ao*.827+.173)+mutual;
  // The dark primary tips reflect a cool moving strip of sky. Broader
  // lobes on the downy tracts soften the reflection on the nape.
  let reflected=reflect(-v,n);
  // Let dark feathers reflect the ground under the wing. At a bank the
  // same highlight can see the warm wall and the sky on successive vanes.
  let aperture=mix(access.x,saturate(2.141*localAperture),localCone.w);
  let opening=featherSky(reflected,rough);
  let oblique=smoothstep(-.424,.463,reflected.y);
  let cover=localCone.w*mix(.916-.721*aperture*oblique,.967-.106*aperture*oblique,enclosed);
  let land=mix(opening,localCone.xyz*(1.041+.421*rough),cover);
  // The broad lower lobe sees a moving patch of open water. The
  // static probes include its diffuse return, while the air / water
  // interface reflects a much brighter sky at a grazing angle.
  let waterAngle=saturate(-reflected.y);
  let lakeF=.021+.847*pow5(1.-waterAngle);
  let above=sky+.652*across;
  let green=vec3f(.116,.194,.237)*(.279+.721*aperture);
  let image=mix(green,above*1.266,lakeF);
  let nearLake=canalShare*smoothstep(-.147,.273,-reflected.y);
  let window=mix(land,max(land,image),nearLake);
  // The aperture and the cosine lobe already include occlusion.
  // Applying the whole normal-facing term again crushed the ventral
  // primaries when the reflection saw the bright mouth of an arch.
  let facingLight=dot(sky+.662*other+foam.rgb,luminance);
  let skyShare=mix(.681,1.,saturate(facingLight*2.78));
  let fresnel=.041+.278*pow5(1.-nv);
  let tilt=dot(reflected,barb);
  // A broad lobe in the shafts, a narrower one in the flatter
  // beard. The optical axis is local to each half of the folded vane.
  let line=dot(barb,v);
  let ribbon=square(1.-square(line));
  let sheen=.624+.214*tilt*tilt+.713*ribbon;
  let gloss=f.plumage.y*select(select(.363,.437,tuft),.519,major)*(1.+1.02*film);
  let reflectedFoam=vec3f(.36,.51,.612)+sunColor()*f.sun.y*airCover*.141;
  let liquidWindow=mix(window,reflectedFoam,foam.a);
  let white=mix(liquidWindow,vec3f(dot(liquidWindow,luminance)),.31);
  let reflectedTint=select(vec3f(.851,.911,1.074),vec3f(.959,.887,.791),tuft);
  let visibleFibres=ao*(1.348-.348*ao);
  // Interlocked hooks have a much wider normal distribution than the
  // glossy face of a barb. Put the remaining part of the dielectric
  // response into a low broad stripe about the crossing fibres. Tint
  // only the part that has already encountered pigmented cortex.
  let hookCos=dot(hook,v);
  let lie=square(1.-square(hookCos));
  let turn=saturate(.137+.612*lie+.298*ribbon);
  let source=sky+other+foam.rgb+.334*across+mutual;
  let filteredLight=mix(source,white,.317);
  let coatTint=clamp(.716+1.614*featherTint,vec3f(.773),vec3f(1.249));
  let enamel=mix(coatTint,vec3f(.873,.976,1.032),.314*film);
  let uncovered=saturate(1.-.837*gloss);
  let budget=.039*uncovered+.011*film;
  let fuzz=visibleFibres*budget*(.217+.917*turn)*select(.967,1.244,tuft);
  let softReturn=filteredLight*enamel*fuzz;
  let skySpec=softReturn+white*mix(reflectedTint,vec3f(.87,1.,1.16),film)*(fresnel*sheen*skyShare*gloss*visibleFibres*(1.-.293*rough));
  let bend=.113*ind-.055*ind*tip;
  let crest=unit(n+.079*strand+bend*transverse);
  let grain=unit(n-.102*strand-bend*.27*transverse);
  let width=max(.117,rough*rough*(1.-.472*film));
  let lobe=vaneLobe(v,l,h,crest,barb,width*.833+.052,width*2.21+.093);
  let haze=vaneLobe(v,l,h,grain,hook,width*.761+.133,width*1.433+.129);
  let surface=pow(saturate(1.-square(dot(barb,h))),28.)*pow(saturate(dot(n,h)),6.);
  let reflectedDirect=(.551*lobe+.211*haze+.023*surface)*gloss;
  // Masking between fibres increases towards grazing angles.
  let angle=saturate(dot(ng,l)*2.921+.481);
  let polish=mix(vec3f(.889,.877,.867),vec3f(1.,.846,.738),tone);
  let rim=pow(1.-nv,2.37);
  let glint=smoothstep(.676,.99,through)*rim;
  let screen=shade*(.257+.743*ao)*angle;
  var specular=polish*sunColor()*screen*reflectedDirect;
  if(canalImage.w>.0004){
    // Trace the reflected sun through the same anisotropic cortex.
    // Capillary slopes within the cell broaden the incident lobe.
    let ray=canalImage.xyz;
    let spread=vaneLobe(v,ray,unit(v+ray),crest,barb,width*.834+.153,width*1.88+.171);
    let lit=saturate(dot(ng,ray)*2.327+.463);
    specular+=polish*sunColor()*(spread*canalImage.w*lit*visibleFibres*gloss*.812);
  }
  // An unpigmented sliver transmits more light. Very little direct
  // light makes it through a stack of overlapping, dark webs.
  let web=clamp(1.-measure.w,.0,1.);
  let thickness=saturate(.061+.618*web+.12*edge+.16*tone)*(1.-.81*shaft)*(1.-.318*film);
  let forwardLobe=pow(through,7.)*(.031+.123*rim+.048*edge);
  // Absorb more in the dark central panel and the wet rachis.
  let thinEdge=.729+.161*edge+.287*tone;
  let trans=(.048*saturate(-nl)+forwardLobe+glint*.123)*thickness*thinEdge;
  let sunlight=sunColor()*airCover;
  let passage=dot(mantleLight,vec2f(.729,.271));
  let penetrates=(.004+.459*pinionCover+.537*passage)*(.251+.749*occlusion);
  // A worn translucent web passes skylight as well as the solar
  // disk. The optical depth is much higher over the central shaft
  // and where a second layer closes a gap. Keep the medulla warmer
  // than the reflection on the outer keratin.
  let thinning=(.062+.82*thickness)*(.279+.721*ao)*select(.734,.367,tuft);
  let transmitted=across*(.089*featherTint+.612*base)*thinning;
  // Light escaping the flanks of a stack is diffuse and reddish.
  // Subtract the directly lit fraction. Exclude thick body depths.
  let overlap=max(.0,mantleLight.y-pinionCover);
  let amber=overlap*(.013+.039*web)*(.423+.577*ao)*(.57+.43*tip);
  let internal=amber*sunlight*featherTint*vec3f(.473,.262,.164);
  let filtered=(sunlight*vec3f(1.,.617,.357)*penetrates*trans+transmitted+internal)*f.plumage.z;
  let diff=saturate(mix(along,nl,.67)*.934+.093);
  let scatter=sqrt(max(base,vec3f(0.)))*through*rim*(.013+.012*tip);
  let velvet=base*(.916/PI)*diff+scatter;
  // A diffuse floor was estimated for the free sky. A measured
  // interior already includes even the long paths below the bird.
  let diffuse=(fill+vec3f(.019,.017,.016)*(1.-.814*enclosed))*base;
  // At a low bank the long open strip on the opposite side of
  // the canal subtends a larger angle than the water under the
  // shoulder. Scatter that shallow return along the outer fibres.
  // The struck face, roots and underwater surfaces stay occluded.
  let wakeSky=canalShare*(1.-enclosed)*(.36+.64*aperture);
  let horizon=(1.-.69*abs(ng.y))*(.43+.57*ribbon);
  let wetEdge=(.26+.34*tip+.87*edge+.42*shaft)*(.82+.37*film);
  let reflectedBank=vec3f(.093,.124,.144)+.327*source+.153*above;
  let lowLight=reflectedBank*(.462*wakeSky*horizon*wetEdge*visibleFibres);
  // A thin stripe of open sky above the water subtends too small an
  // angle for the four broad ambient probes. Catch that stripe across
  // the backs of vanes facing upwards. At a bank it runs up the shafts.
  // Only expose the upper hemisphere and respect overlap between vanes.
  let zenith=smoothstep(-.16,.95,n.y)*(.341+.659*oblique);
  let strip=(.43+.57*aperture)*(.569+.431*wakeSky)*(1.-.79*enclosed);
  let shaftLight=vec3f(.043,.049,.057)+.051*filteredLight;
  let lift=visibleFibres*(.42+.58*turn)*(.48+1.33*edge+1.11*shaft+.614*rim);
  let mantleSky=strip*zenith*lift*shaftLight*coatTint;
  // The narrow light slit at an open-water horizon grazes the
  // translucent honey edges before the broad face of a feather.
  // Keep the shadow side cool, with a slight russet return along
  // worn barbs. The darker shafts still break up the sheen.
  let russet=vec3f(1.103,.965,.839);
  let silver=vec3f(.865,1.018,1.114);
  let dim=1.-smoothstep(.069,.88,shade);
  let glaze=saturate(.297+.342*tip+.161*edge+.2*ribbon);
  let ochre=mix(vec3f(1.),russet,dim*(.241+.712*glaze));
  let grazing=pow(saturate(through),3.3)*(.35+.65*glaze);
  let torn=saturate(1.9*edge-1.03)*(.32+.68*tip);
  let slit=(.059+.51*aperture+.19*canalShare)*(1.-.82*enclosed);
  let glimmer=(.489*shaft+.719*torn+.422*rim)*visibleFibres*slit*(.158+.842*grazing);
  let clearCoat=glimmer*(.123*vec3f(1.,.699,.356)+.17*source*silver);
  let color=(diffuse+skySpec+lowLight+mantleSky)*ochre+clearCoat+sunColor()*shade*velvet+filtered+specular
      +fireLight(p,n,v,base,rough);
  diffuseShare=saturate(dot(diffuse,luminance)/max(.0003,dot(color,luminance)));
  // The droplets become a connected film just below the wave.
  // Let a cap wet progressively instead of switching at a fixed height.
  if(film>.012&&p.y>-.174){
    let pixel=distance(p,f.eye.xyz)*1000./f.optic.x;
    let layer=select(1.,smoothstep(-.113,.063,p.y-waterLevelAt(p.xz)),p.y<.23);
    return soakedVane(uv,tuft,v,n,transverse,strand,film*layer,pixel,screen,white,color);
  }
  return color;
}
`,Y2=`@group(2) @binding(0) var fixedSun:texture_depth_2d_array;
@group(2) @binding(1) var midSun:texture_depth_2d;
@group(2) @binding(2) var closeSun:texture_depth_2d;
@group(2) @binding(3) var pinionSun:texture_depth_2d;
@group(2) @binding(4) var lightFilter:sampler_comparison;
@group(2) @binding(6) var coverage:texture_2d<f32>;
@group(2) @binding(7) var bilinear:sampler;
@group(2) @binding(8) var cityLight:texture_3d<f32>;
@group(2) @binding(9) var templeLight:texture_3d<f32>;
@group(2) @binding(10) var marketLight:texture_3d<f32>;
@group(2) @binding(12) var photonField:texture_3d<f32>;
@group(2) @binding(13) var banks:texture_2d<f32>;
@group(2) @binding(15) var<storage,read> oil:array<vec4f>;
@group(2) @binding(16) var foregroundSun:texture_depth_2d;
@group(2) @binding(17) var northLight:texture_3d<f32>;
var<private> shadowPixel:vec2f;
fn crackle(p:vec3f)->f32{
  let seed=dot(p,vec3f(3.973,1.613,-.746));
  let t=f.eye.w;
  return sin(t*12.6+seed)+.53*sin(t*18.2+seed*.31)+.32*cos(t*33.6-seed);
}
// Finite emitter above the burning coals. The bowl screens surfaces
// directly beneath. Keep the red fill along the stone immediately below.
fn fireLight(p:vec3f,n:vec3f,view:vec3f,base:vec3f,rough:f32)->vec3f{
  if(f.hearth.x<.001||max(abs(p.x),abs(p.z))>=80.*lampMetres||p.y>=79.){return vec3f(0.);}
  let tile=vec2u(floor(p.xz/lampMetres)+80.);
  let list=vec2u(oil[tile.x+tile.y*160u].xy);
  var sum=vec3f(0.);
  for(var i=list.x;i<list.y;i++){
    let lamp=oil[i];
    let size=abs(lamp.w);
    let q=(lamp.xyz-p)/size;
    let dd=dot(q,q);
    if(dd>34.81){continue;}
    let pulse=crackle(lamp.xyz);
    if(lamp.w<0.){
      // Wax and oil lights sit at the flame, not below it. Warm the
      // nearby stone with a bounded cosine return and wax glints.
      let v=q+vec3f(.019*pulse,.037+.018*pulse,.011*pulse);
      let dir=unit(v);
      let flux=(.813+.059*pulse)*(1.-smoothstep(4.,32.,dd))/(.298+dot(v,v));
      let glint=pow(saturate(dot(n,unit(dir+view))),mix(69.,11.,rough))*.077;
      sum+=vec3f(1.,.428,.121)*(base*(saturate(dot(n,dir))+.044)+glint)*flux;
      continue;
    }
    let v=q+vec3f(.054*pulse,.323+.046*pulse,.026*pulse);
    let dir=unit(v);
    let mask=(1.-smoothstep(.54,1.,dir.y))*.935+.065;
    let taper=1.-smoothstep(4.,34.81,dd);
    let flux=(.69+.128*pulse)*taper*mask/(.405+dot(v,v));
    let diff=base*(saturate(dot(n,dir)*.964+.197)+.077);
    let h=unit(dir+view);
    let spec=pow(saturate(dot(n,h)),mix(74.,9.,rough))*.11;
    sum+=vec3f(1.,.397,.097)*(diff+spec)*flux;
    let coal=(1.-smoothstep(.321,.639,length(q.xz)))*(1.-smoothstep(.078,.24,abs(q.y)));
    let structure=noise(p.xz*24.+p.y*16.);
    let burn=coal*(.167+.833*smoothstep(.395,.76,structure))*(.811+.138*pulse);
    sum+=burn*vec3f(1.37,.163,.012)*saturate(n.y+.19);
  }
  return sum*f.hearth.x;
}
fn sunColor()->vec3f{return f.params.y*sunSpectrum();}
fn visibility(map:texture_depth_2d,q:vec3f,soft:f32)->f32{
  let uv=ndcToUv(q.xy);
  let inv=soft/f32(textureDimensions(map).x);
  let a=vec2f(.824,.344)*inv;
  let b=vec2f(-a.y,a.x);
  var t=textureSampleCompareLevel(map,lightFilter,uv+a,q.z);
  t+=textureSampleCompareLevel(map,lightFilter,uv-a,q.z);
  t+=textureSampleCompareLevel(map,lightFilter,uv+b,q.z);
  t+=textureSampleCompareLevel(map,lightFilter,uv-b,q.z);
  return t*.25;
}
fn valleyVisibility(q:vec3f,soft:f32)->f32{
  let uv=ndcToUv(q.xy);
  let a=vec2f(.824,.344)*(soft/f32(textureDimensions(fixedSun).x));
  let b=vec2f(-a.y,a.x);
  let first=textureSampleCompareLevel(fixedSun,lightFilter,uv+a,1,q.z)+textureSampleCompareLevel(fixedSun,lightFilter,uv-a,1,q.z);
  let second=textureSampleCompareLevel(fixedSun,lightFilter,uv+b,1,q.z)+textureSampleCompareLevel(fixedSun,lightFilter,uv-b,1,q.z);
  return (first+second)*.25;
}
fn lightOffset(p:vec3f,n:vec3f,bias:f32)->vec4f{
  let nl=dot(n,f.sun.xyz);
  let normal=n*(smoothstep(-.161,.109,nl)*2.-1.);
  let shift=bias*(normal*(1.-.8*abs(nl))+.37*f.sun.xyz);
  return vec4f(p+shift,1.);
}
fn shadowCoord(index:u32,p:vec3f,n:vec3f,bias:f32)->vec3f{
  return (f.shadow[index]*lightOffset(p,n,bias)).xyz;
}
fn coverageWeight(q:vec3f)->f32{
  let u=max(abs(q.x),abs(q.y));
  return (1.-smoothstep(.826,.998,u))*step(0.,q.z)*step(q.z,1.);
}
// Reconstruct a blocker distance in metres, on a plane tangent to the
// receiving surface. A low sun otherwise self-shadows a whole paving slab
// as soon as the filter reaches past its first texel.
fn penumbra(map:texture_depth_2d,q:vec3f,n:vec3f,span:f32,range:f32,projection:mat4x4f)->f32{
  if(f.air.x<.01||f.focus.w<.5||f.screen.z==2.){return visibility(map,q,1.05);}
  let pixels=f32(textureDimensions(map).x);
  let uv=ndcToUv(q.xy);
  let at=uv*pixels;
  let spacing=span/pixels;
  let metric=spacing/range;
  let nl=dot(n,f.sun.xyz);
  let projected=(projection*vec4f(n,0.)).xy*vec2f(.5,-.5)*span;
  let slope=projected*metric*nl/max(.0081,nl*nl);
  let angular=.00465*f.air.x/spacing;
  let reach=clamp(angular*23.,1.21,5.27);
  // Rotating the kernel in blocks of a quarter shadow texel creates
  // bands on nearby faces. Decorrelate on the film plane, and centre
  // the average on each receiver's own subtexel position.
  let cell=select(floor(at*4.),floor(shadowPixel),f.aperture.y>.5);
  let phase=TAU*fract(ig(cell)+.618034*(f.sun.w%32.));
  var a=vec2f(cos(phase),sin(phase));
  let turn=mat2x2f(-.7373689,.6754903,-.6754903,-.7373689);
  var mass=.0001;
  var distance=0.;
  // Cap the entire penumbra and skin kernels with the same uniform as
  // the lagoon spectra. The bound is above every tap count. A constant
  // bound here can expand all shadow cascades in both Metal resolvers.
  for(var k=0u;k<min(7u,u32(f.beam.w));k++){
    let p=floor(at+a*reach*sqrt(f32(k)/6.));
    let z=textureLoad(map,vec2i(p),0);
    let gap=(q.z+dot(slope,p+.5-at)-z)*range;
    let w=smoothstep(.036,.483,gap);
    mass+=w;distance+=max(gap,0.)*w;
    a=turn*a;
  }
  let radius=clamp(distance/mass*angular,.76,10.5);
  var light=0.;
  for(var k=0u;k<min(9u,u32(f.beam.w));k++){
    let offset=a*radius*sqrt((f32(k)+.5)/9.);
    light+=textureSampleCompareLevel(map,lightFilter,uv+offset/pixels,q.z+dot(slope,offset));
    a=turn*a;
  }
  return light/9.;
}
// Project the silhouette from the eagle's own 2.95 mm light grid.
// A receiver behind the shadow camera's short far plane can still be
// in the umbra. Never compare behind clear depth (1.0). Keep the real
// separation for estimating the penumbra on the water or the street.
fn eagleShadow(p:vec3f)->f32{
  let delta=p-f.eagle.xyz;
  let range=-dot(delta,eagleSun());
  if(range< -1.49||range>109.||dot(delta,delta)-range*range>3.38){return 1.;}
  let q=(f.shadow[3]*vec4f(p,1.)).xyz;
  if(max(abs(q.x),abs(q.y))>=1.){return 1.;}
  let point=vec3f(q.xy,min(.999999,q.z));
  let softness=.00465*f.air.x*max(range,0.)*338.91;
  if(softness<1.46){return visibility(pinionSun,point,.876);}
  let angle=(ig(shadowPixel)+.618034*(f.sun.w%16.))*TAU;
  let uv=ndcToUv(q.xy);
  var arm=vec2f(cos(angle),sin(angle))*softness/1024.;
  let turn=mat2x2f(-.7373689,.6754903,-.6754903,-.7373689);
  var value=0.;
  for(var i=0u;i<min(8u,u32(f.beam.w));i++){
    let radius=sqrt((f32(i)+.29)/8.);
    value+=textureSampleCompareLevel(pinionSun,lightFilter,uv+arm*radius,point.z);
    arm=turn*arm;
  }
  return mix(.125*value,1.,smoothstep(36.,106.,range));
}
var<private> directSky:f32=1.;
var<private> airCover:f32;
var<private> pinionCover:f32;
// Distance from the sun-facing surface of the plumage, in metres.
// Integrate the surviving flux before filtering. Averaging depth
// across an open notch would let light through an entire wing.
// The first mean free path spans one thin vane, the second allows
// a weaker return through the looser, overlapping contour feathers.
var<private> mantleLight:vec2f;
fn vaneTransport(field:texture_depth_2d,uv:vec2f,z:f32,span:f32,incidence:f32)->vec2f{
  let size=vec2i(textureDimensions(field));
  let pc=uv*vec2f(size)-.5;
  let bp=vec2i(floor(pc));
  let st=fract(pc);
  let lo=clamp(bp,vec2i(0),size-1);
  let hi=clamp(bp+1,vec2i(0),size-1);
  let top=vec4f(textureLoad(field,lo,0),textureLoad(field,vec2i(hi.x,lo.y),0),
                textureLoad(field,vec2i(lo.x,hi.y),0),textureLoad(field,hi,0));
  let weight=vec2f(1.-st.x,st.x).xyxy*vec4f(1.-st.yy,st.yy);
  // Clamp the grazing correction near the contour. The capture
  // texel is 2.95 mm across, including a little raster depth bias.
  let offset=.0011+.0026*square(1.-incidence);
  let path=max(vec4f(0.),(z-top)*span-offset);
  return vec2f(dot(weight,exp2(-path*284.)),dot(weight,exp2(-path*64.3)));
}
fn mantleShade(p:vec3f,n:vec3f)->f32{
  // Compare close to the front face of a web, without the large
  // stand-off a wall or a tree needs. A tucked cover overlaps its
  // neighbour by millimetres. Retain those seams as the bird rolls.
  let key=eagleSun();
  let side=select(-1.,1.,dot(n,key)>0.);
  let q=(f.shadow[3]*vec4f(p+.000971*n*side+.000644*key,1.)).xyz;
  let uv=ndcToUv(q.xy);
  let angular=saturate(abs(dot(n,key)));
  mantleLight=vaneTransport(pinionSun,uv,q.z,6.4,angular);
  let radius=mix(.51,.87,angular);
  let axis=vec2f(.000956,.000413)*radius;
  let turn=vec2f(axis.y,-axis.x);
  var result=textureSampleCompareLevel(pinionSun,lightFilter,uv,q.z)*.314;
  for(var i=0u;i<2u;i++){
    let offset=select(turn,axis,i==1u);
    result+=.1715*(textureSampleCompareLevel(pinionSun,lightFilter,uv+offset,q.z)
        +textureSampleCompareLevel(pinionSun,lightFilter,uv-offset,q.z));
  }
  return result;
}
// The shadow of a 0.55 degree solar disc. A depth discontinuity
// changes the support continuously in *metres*. The blocker survey
// follows a fixed spiral in light space rather than the eye's current
// pixel, so a bank cannot rotate the noise through a shadow.
fn solarDisc(map:texture_depth_2d,q:vec3f,n:vec3f,span:f32,range:f32,proj:mat4x4f,bird:bool)->f32{
  if(bird){return penumbra(map,q,n,span,range,proj);}
  if(f.air.x<.01||f.focus.w<.5||f.screen.z==2.){return visibility(map,q,1.05);}
  let size=f32(textureDimensions(map).x);
  let uv=ndcToUv(q.xy);
  let at=uv*size;
  let pitch=span/size;
  let nl=dot(n,f.sun.xyz);
  let local=(proj*vec4f(n,0.)).xy*vec2f(.5,-.5)*span;
  let slope=local*((pitch/range)*nl/max(.009,nl*nl));
  let angular=.0048*mix(1.,f.air.x,.337)/pitch;
  let reach=clamp(angular*12.,1.27,5.11);
  var axis=vec2f(.9659258,.258819);
  let turn=mat2x2f(-.7373689,.6754903,-.6754903,-.7373689);
  var total=.0001;
  var blockers=.0;
  for(var j=0;j<min(7,i32(f.beam.w));j++){
    let r=f32(j)/6.;
    let x=at+axis*(reach*r);
    let p=floor(x);
    let z=textureLoad(map,vec2i(p),0);
    let gap=(q.z+dot(slope,p+.5-at)-z)*range;
    let w=smoothstep(.017,.213,gap)*(1.-.443*r);
    total+=w;
    blockers+=min(67.,max(.0,gap))*w;
    axis=turn*axis;
  }
  let distance=blockers/total;
  let sun=angular*distance;
  // Convolve the projected limb with the shadow texel. Near the foot
  // the distribution is smaller than one texel. Integrate that case
  // with a square-symmetric four point rule without stochastic jitter.
  let radius=min(10.5,sqrt(.375+sun*sun));
  let extent=select(4u,12u,radius>1.461);
  var sum=.0;
  var weight=.0;
  var v=vec2f(.9238795,.3826834);
  for(var i=0u;i<extent;i++){
    let outer=i>=4u;
    let width=select(mix(.64,.39,smoothstep(1.09,1.46,radius)),.838,outer);
    let share=select(1.,.884*smoothstep(1.461,2.36,radius),outer);
    let delta=v*(width*radius);
    let lit=textureSampleCompareLevel(map,lightFilter,uv+delta/size,q.z+dot(slope,delta));
    sum+=share*lit;
    weight+=share;
    v=select(vec2f(-v.y,v.x),vec2f(v.x-v.y,v.x+v.y)*.707106781,outer);
  }
  return sum/weight;
}
fn shadow(p:vec3f,n:vec3f,isPlumage:bool)->f32{
  let nearQ=shadowCoord(2u,p,n,.017);
  let weight=coverageWeight(nearQ);
  var lit=0.;
  if(weight>0.){
    var foreground=0.;
    if(f.aperture.x>0.&&f.screen.z==1.){
      let near=1.-smoothstep(5.3,8.,distance(f.focus.xyz,p));
      if(near>.001){
        let q=(f.foreground*lightOffset(p,n,.00177)).xyz;
        foreground=near*coverageWeight(q)*f.aperture.x;
        if(foreground>.001){lit=solarDisc(foregroundSun,q,n,7.68,320.,f.foreground,isPlumage)*foreground;}
      }
    }
    if(foreground<1.){lit+=solarDisc(closeSun,nearQ,n,48.,320.,f.shadow[2],isPlumage)*(1.-foreground);}
    lit*=weight;
  }
  if(weight<1.){
    let middle=shadowCoord(1u,p,n,.061);
    let w=coverageWeight(middle);
    var low=0.;
    if(w>0.){low=w*solarDisc(midSun,middle,n,226.,1000.,f.shadow[1],isPlumage);}
    if(w<1.){
      let high=shadowCoord(0u,p,n,.226);
      var v=1.;
      let amount=coverageWeight(high);
      if(amount>0.){
        v=textureSampleCompareLevel(fixedSun,lightFilter,ndcToUv(high.xy),0,high.z);
      }
      if(amount<1.){
        let q=(f.valleySun*vec4f(p+n*1.06+f.sun.xyz*.85,1.)).xyz;
        v=mix(valleyVisibility(q,.664),v,amount);
      }
      low+=(1.-w)*v;
    }
    lit+=low*(1.-weight);
  }
  directSky=sunThroughCloud(p);
  lit*=directSky;
  if(isPlumage){
    airCover=lit;
    pinionCover=mantleShade(p,n);
    lit*=mix(.081,1.,pinionCover);
  }else if(lit>.001){
    lit*=eagleShadow(p);
  }
  return lit;
}
fn skyAccess(p:vec3f,n:vec3f)->vec3f{
  let uv=(p.xz+.51*n.xz)/1536.+.5;
  let data=textureSampleLevel(coverage,bilinear,uv,0.).rgb;
  let influence=1.-smoothstep(1.6,10.,p.y);
  return mix(vec3f(1.,.13,.06),data,influence);
}
var<private> farSide:vec3f;
// Zeroth and first moment of radiance reflected by the scene, plus
// the solid angle and centroid of the visible opening, after projection
// onto the receiving plane. These fields cross-fade at district edges.
var<private> skyWindow:vec4f;
var<private> wallReturn:vec4f;
var<private> fieldTrust:f32;
var<private> newWindow:bool;
fn volumeSide(field:texture_3d<f32>,uv:vec3f,n:vec3f,thin:bool,blend:f32)->vec3f{
  let margin=2./f32(textureDimensions(field).z);
  let coord=vec3f(uv.xy,clamp(uv.z,margin,1.-margin)*.25);
  let sky=textureSampleLevel(field,bilinear,coord,0.);
  let flux=textureSampleLevel(field,bilinear,coord+vec3f(0.,0.,.25),0.);
  let pole=textureSampleLevel(field,bilinear,coord+vec3f(0.,0.,.5),0.);
  let energy=flux.xyz;
  let lobe=pole.xyz*2.-1.;
  let skyCosine=saturate(sky.w*.5+dot(sky.xyz-.5,n)*1.064);
  let angular=clamp(1.+1.75*dot(lobe,n),.096,2.72);
  // The first moment of visibility points towards openings in the
  // courtyard. It steers the spectral estimate near an occluder.
  let available=unit(sky.xyz-.5);
  let aperture=unit(n+available*(.123+.534*(1.-sky.w)));
  let light=mix(vec3f(.334,.432,.609),skySpectrum(aperture),.827);
  // Reflected energy already includes diffuse skylight. Only attenuate
  // the part that responds to passing clouds on the direct path.
  let diffuse=energy*energy*angular*(.494+.506*directSky);
  let indirect=skyCosine*light*f.lightField.y+diffuse*f.lightField.z;
  if(newWindow){
    let second=textureSampleLevel(field,bilinear,coord+vec3f(0.,0.,.75),0.);
    let u=(vec2f(pole.a,second.x)-.5)/5.25;
    let m=(second.yzw-.5)/5.25;
    let qn=vec3f(u,-u.x-u.y)*n+m*n.yzx+m.zxy*n.zxy;
    let first=(sky.xyz-.5)/1.88;
    // V is a binary function on the sphere. The first three coefficients
    // of 4 max(dot(n,d),0) against V are 1, 2 and 15/8 in this basis.
    let opening=saturate(.5*sky.w+2.*dot(first,n)+1.875*dot(n,qn));
    let axis=unit(first*.593+qn+n*(sky.w/6.)+vec3f(.0,.019,.0));
    let ratio=clamp(1.+1.97*dot(lobe,n),.107,2.97);
    let value=energy*energy*ratio;
    skyWindow=mix(skyWindow,vec4f(axis,opening),blend);
    wallReturn=mix(wallReturn,vec4f(value,flux.a),blend);
    fieldTrust=mix(fieldTrust,1.,blend);
  }
  if(thin){
    // The two cosine integrals share all three texture samples. The
    // first moments reverse sign on the other side of a leaf or feather.
    let open=saturate(sky.w*.5-dot(sky.xyz-.5,n)*1.064);
    let lobeBack=clamp(1.-1.75*dot(lobe,n),.096,2.72);
    let air=vec3f(.334,.432,.609)*open*f.lightField.y;
    let returnFlux=energy*energy*lobeBack*(.494+.506*directSky)*f.lightField.z;
    farSide=mix(farSide,air+returnFlux+vec3f(.016,.013,.012),blend);
  }
  return indirect+vec3f(.016,.013,.012);
}
fn volumeSample(field:texture_3d<f32>,uv:vec3f,n:vec3f)->vec3f{
  return volumeSide(field,uv,n,false,0.);
}
fn probeWindow(x:vec3f)->f32{
  return 1.-smoothstep(.782,.981,max(max(abs(x.x-.5),abs(x.y-.5))*2.,x.z));
}
// Commit each lobe after evaluating both fields. An older angular
// volume can still contribute in the wall without double weighting.
var<private> chamberBack:vec3f;
var<private> enclosed:f32;
var<private> localVolume:f32;
fn blendChamber(q:vec4f){
  let weight=q.w;
  let m=mix(q.xyz,chamberBack,.291);
  let aperture=saturate(dot(m,luminance)*1.197);
  let prior=localCone.w*(1.-weight);
  let next=prior+weight;
  let fraction=weight/max(.0001,next);
  localCone=vec4f(mix(localCone.xyz,m,fraction),next);
  localAperture=mix(localAperture,aperture,fraction);
  transmittedCone=mix(transmittedCone,chamberBack,weight);
  farSide=mix(farSide,chamberBack,weight);
  pathTrust*=1.-weight;
  skyWindow=mix(skyWindow,vec4f(0.,1.,0.,aperture),weight);
  fieldTrust=mix(fieldTrust,1.,weight);
  enclosed=weight;
}
fn volumeIrradiance(p:vec3f,n:vec3f,ng:vec3f,mode:u32,ambient:vec3f)->vec3f{
  let thin=mode==10u||mode==24u||mode==14u||mode==1u||fibreAxis.w>.0;
  farSide=ambient;
  if(f.lightField.x<.001){return ambient;}
  let roomLight=roomFlux(p,n,ng,thin);
  if(roomLight.w>.999){blendChamber(roomLight);return mix(ambient,roomLight.rgb,f.lightField.x);}
  let mobile=mode==1u||mode==11u||mode==3u||mode==10u;
  let inset=select(1.24,.347,mobile)*f.lightField.w;
  let offset=ng*inset+vec3f(0.,select(.219,.111,mobile),0.);
  let extra=select(vec3f(0.),vec3f(0.,.261,.319),mode==19u);
  let shifted=p+offset*select(.432,.421,mobile)+extra;
  let a=(shifted.xzy-PrecinctStart)/PrecinctSpan;
  let b=(shifted.xzy-TradeStart)/TradeSpan;
  let central=probeWindow(a)*f.probes.x;
  let shore=probeWindow(b)*f.probes.y;
  let c=(shifted.xzy-NorthStart)/NorthSpan;
  let north=probeWindow(c)*f.aperture.w;
  var indirect=ambient;
  newWindow=mode!=1u;
  skyWindow=vec4f(.0,1.,.0,saturate(.5+.5*n.y));
  wallReturn=vec4f(0.);
  fieldTrust=.0;
  if(max(max(central,shore),north)<.999){
    let weight=(1.-smoothstep(24.,34.,p.y))*
              (1.-smoothstep(661.,718.,max(abs(p.x),abs(p.z))));
    if(weight>.001){
      let uv=((p+offset).xzy-IslandStart)/IslandSpan;
      indirect=mix(ambient,volumeSide(cityLight,uv,n,thin,weight),weight);
    }
  }
  if(shore>.001){indirect=mix(indirect,volumeSide(marketLight,b,n,thin,shore),shore);}
  if(north>.001){indirect=mix(indirect,volumeSide(northLight,c,n,thin,north),north);}
  if(central>.001){indirect=mix(indirect,volumeSide(templeLight,a,n,thin,central),central);}
  let transport=chartIrradiance(p,n,ng,mode,indirect,directSky);
  let oriented=compassIrradiance(p,n,ng,mode,transport,directSky);
  var irradiance=oriented;
  if(mode!=1u){
    // World-space quadrature. Separate real sky paths from those that
    // have hit a surface, so a passing cloud does not switch off all the
    // reflected light. The second moments bend the opening toward the
    // actual sky. Surface rays correct the broad volume at its contacts.
    let day=f.sun.y>.6;
    let axis=unit(skyWindow.xyz);
    let facing=saturate(.5+.5*ng.y);
    let chartShare=max(pathTrust,localCone.w);
    let geometric=mix(skyWindow.w,pathExposure,pathTrust);
    // The angular volume stores an unprojected aperture. Its hemisphere
    // includes directions below the receiving plane. Combine with the
    // directional estimate, especially on an underside of a roof.
    let local=localAperture*saturate(.422+1.14*facing);
    let window=mix(geometric,local,.631*localCone.w);
    let aperture=saturate(mix(skyWindow.w,window,.794));
    let up=unit(mix(n,axis,.437+.469*sqrt(1.-aperture))+vec3f(.0,.161,.0));
    let orientation=unit(vec3f(up.x,max(.034,up.y),up.z));
    let projected=saturate(aperture/max(.14,facing));
    let integrated=throughWindow(orientation,projected);
    let broad=skyIrradiance(p,orientation).rgb/max(.43,.5+.5*orientation.y);
    let far=smoothstep(14.,218.,distance(f.eye.xyz,p));
    let dome=mix(integrated,broad*1.263,.097+.826*far);
    let skyFlux=dot(dome,luminance);
    let ground=smoothstep(.478,.968,ng.y);
    let lower=1.-smoothstep(3.,19.,p.y);
    let normalLight=saturate(max(.0,n.y)*.53+.47);
    let hue=mix(vec3f(.921,.962,1.),vec3f(1.),ground);
    // A thin opening sees mostly blue. In the cloud shadow the
    // sky still supplies light from warm sunlit rooftops nearby.
    let morning=mix(vec3f(.72,.892,1.157),vec3f(.664,.879,1.286),directSky);
    let openSky=select(morning,mix(vec3f(.764,.937,1.113),vec3f(.717,.916,1.261),directSky),day);
    let skyReturn=hue*dome*aperture*f.lightField.y*openSky;
    // Re-illuminate wall paths with the solar share measured at bake.
    // The coloured finite scattering series loses energy on every hit
    // and sees progressively less of its original direction.
    let room=1.-aperture;
    let wall=room*vec3f(.281,.207,.139);
    let returnFlux=mix(.537+.47*skyFlux,directSky*f.params.y,wallReturn.w);
    let first=wallReturn.rgb*(returnFlux*f.lightField.z);
    let reflected=mix(first,vec3f(dot(first,luminance)),.217)/(1.-wall);
    let radiance=skyReturn+reflected;
    let direction=skySpectrum(orientation);
    let flux=max(.143,dot(direction,luminance));
    let scale=clamp(dome/flux,vec3f(.52),vec3f(1.97));
    let corrected=oriented*mix(vec3f(.984,1.,1.033),scale,saturate(aperture*.891));
    let contrast=clamp((.038+dot(corrected,luminance))/(.038+dot(radiance,luminance)),.51,1.644);
    let anchors=radiance*mix(1.,contrast,chartShare*mix(.619,.243,ground));
    let visible=fieldTrust*(.813-.327*chartShare+.157*ground);
    irradiance=mix(corrected,anchors,visible);
    let moving=reflectedSunlight(p,n,ng);
    let white=dot(moving.rgb,luminance);
    let solar=mix(moving.rgb,vec3f(white),.331)*vec3f(1.032,1.,1.042)/(1.+.363*white);
    let overlap=directSky*(.427+.373*wallReturn.w);
    irradiance=irradiance*(1.-overlap*moving.w)+solar*1.47;
    // Long paths behind clutter or beneath a roof. The lake reflects a
    // cool window toward low hulls. Narrow openings receive less of it.
    let under=saturate(.43-.743*ng.y);
    let warm=select(vec3f(.133,.094,.064),vec3f(.173,.139,.109),day);
    let fill=warm*(.479+.543*directSky+.311*skyFlux);
    irradiance+=fill*(room*lower*under);
    let floor=min(vec3f(1.46),dome*openSky)*ground*(.12+.88*normalLight)*aperture;
    irradiance=mix(irradiance,max(irradiance,floor),.849);
    irradiance+=dome*(.084*room*aperture);
    // The broad light near the horizon travels under an awning where
    // the zenith cannot. Its spectrum is set by the neighbouring court.
    // Only a low receiver with an open side collects this component.
    let lane=lower*ground*(.319+.681*aperture)*smoothstep(.083,.391,aperture);
    let reflectedWall=mix(vec3f(1.173,1.,.843),vec3f(1.29,1.,.711),directSky);
    let nearbyWall=mix(openSky,reflectedWall,select(.416,.191,day)+directSky*.488);
    let shutter=(.142+.263*room+.126*(1.-directSky))*select(.886,.747,day);
    irradiance+=skyFlux*nearbyWall*(lane*shutter);
    if(f.nearby.w==12.){return vec3f(skyWindow.w,wallReturn.w,chartShare);}
    if(f.nearby.w==13.){return radiance;}
    if(f.nearby.w==11.){return moving.rgb;}
  }
  irradiance=outdoorFlux(p,n,ng,thin,irradiance);
  if(mode==1u&&localVolume>.001&&roomLight.w<.001){
    // Clear front and back receivers are available in the parish even
    // where the coarse angular field still sees open sky. Give feather
    // sheen and thin barb transmission the same enclosure as the floor.
    let flux=dot(mix(irradiance,farSide,.378),luminance);
    let w=localVolume*(1.-smoothstep(.062,.333,flux));
    if(w>.001){
      chamberBack=farSide;
      blendChamber(vec4f(irradiance,w));
    }
  }
  if(roomLight.w>.001){blendChamber(roomLight);}
  return mix(ambient,mix(irradiance,roomLight.rgb,roomLight.w),f.lightField.x);
}
// Retain direction and flux separately. The image on a glossy vane
// responds to the wave slope even at the same diffuse return.
var<private> canalImage:vec4f;
var<private> canalShare:f32;
// Low faces get blue-green sky reflected up from the canal. Separately
// evaluate the concentrated beam that the evolving wave normals focus.
fn canalBounce(p:vec3f,n:vec3f,ng:vec3f,access:vec3f)->vec3f{
  return waterIrradiance(p,n,ng,access,false);
}
fn waterIrradiance(p:vec3f,n:vec3f,ng:vec3f,access:vec3f,world:bool)->vec3f{
  if(p.y>=6.4||f.shallows.w+f.shallows.z<=0.){return vec3f(0.);}
  let coast=textureSampleLevel(banks,bilinear,(p.xz+ng.xz*.281)/6144.+.5,0.).x*15.-1.;
  let lowSun=1.-smoothstep(.218,.56,f.sun.y);
  if(coast<-.951&&lowSun<.001){return vec3f(0.);}
  // Off the water, ask whether the mean reflected ray actually started
  // over water. A narrow trampling path behind the edge sees the lake.
  // Shadow and footprint are already present in the focused light field.
  var margin=.0;
  if(lowSun>.001&&p.y>.02&&p.y<5.3&&coast<.43){
    let foot=p.xz+f.sun.xz*(max(.0,p.y)/max(.11,f.sun.y));
    let water=textureSampleLevel(banks,bilinear,foot/1536.+.5,0.).x*15.-1.;
    margin=smoothstep(-.31,.94,water)*lowSun*(1.-smoothstep(2.9,5.3,p.y));
  }
  if(coast<-.951&&margin<.001){return vec3f(0.);}
  let aperture=max(smoothstep(-.946,.43,coast),margin*.764);
  let ceiling=saturate(.618-.561*n.y);
  let scale=1.-smoothstep(.7,6.4,p.y);
  canalShare=scale*aperture*saturate(f.shallows.w)*smoothstep(-.098,.046,p.y);
  let retained=1.-.719*max(pathTrust,localCone.w);
  var ambient=vec3f(.097,.161,.194)*ceiling*access.x*aperture*f.shallows.w*scale*retained;
  if(world&&f.focus.w>.5){
    // Integrate the wide low lobe of the water, including diffuse light
    // which left the lake after scattering. The brightest patch lies
    // in the sunward portion of the canal, under moving cloud.
    let h=max(.0,p.y);
    let xz=p.xz+ng.xz*(.84+.372*h);
    let wet=textureSampleLevel(banks,bilinear,xz/6144.+.5,0.).x*15.-1.;
    let area=smoothstep(-.227,.97,wet);
    let tile=stormCoordinate(xz);
    let zenith=skyLobe(tile,.0).rgb;
    let projection=vec4f(xz.x,.019,xz.y,1.);
    let uv=(f.shadow[2]*projection).xyz;
    let valid=1.-smoothstep(.89,.999,max(abs(uv.x),abs(uv.y)));
    let lit=textureSampleCompareLevel(closeSun,lightFilter,ndcToUv(uv.xy),uv.z-.000157);
    let local=mix(access.x,lit,valid)*sunThroughCloud(projection.xyz);
    // Water and light arriving from the opposite bank occupy the
    // lower hemisphere. The long, grazing sky image is almost white at
    // the waterline. This is present even below a passing cloud.
    let incident=throughWindow(vec3f(.0,1.,.0),.93);
    let pool=mix(incident,1.21*zenith,smoothstep(27.,163.,distance(f.eye.xyz,p)));
    let surface=vec3f(.061,.146,.127)*local*sunColor()*.14+pool*vec3f(.196,.253,.248);
    let lowAngle=saturate(.837-.97*abs(n.y));
    let lower=surface+pool*vec3f(.099,.114,.124)*lowAngle;
    let sideFacing=saturate(dot(n,ng));
    // A deep inlet restricts the return lobe even where the surface
    // can still scatter the sun directly. The lost solid angle is
    // strongest at the foot of a sheltered wall.
    let port=saturate(.389*access.x+.402*sideFacing+.314*area);
    let coupling=mix(.473,1.,port*port);
    let visibility=.451+.549*access.x;
    let reflected=lower*coupling*(.716+.284*retained)*f.shallows.w*visibility*area*scale*ceiling;
    ambient=mix(ambient,reflected,.867);
  }
  if(f.shallows.z<=0.){return ambient;}
  let along=normalize(-f.sun.xz);let right=vec2f(along.y,-along.x);
  let basis=transpose(mat2x2f(right,along));
  let center=floor((basis*f.focus.xz)/vec2f(.5,1.5)+.5)*vec2f(.5,1.5);
  let q=(basis*p.xz-center)/vec2f(40.,36.);
  let fade=(1.-smoothstep(.369,.494,max(abs(q.x),abs(q.y))))*scale;
  if(fade<.001){return ambient;}
  let reflectedSun=reflectedPower(photonField,bilinear,q,p.y);
  let facing=sqrt(1.-square(reflectedSun.y));
  let ray=vec3f(-along.x*facing,-reflectedSun.y,-along.y*facing);
  let power=reflectedSun.x*f.shallows.z*fade*directSky*aperture;
  canalImage=vec4f(ray,power*smoothstep(-.098,.046,p.y));
  let toward=-dot(n.xz,along)*facing-n.y*reflectedSun.y;
  let reflected=reflectedSun.x*f.shallows.z*fade*saturate(toward+.048);
  if(world){
    let wet=smoothstep(-.083,.089,p.y);
    let launch=p.xz+f.sun.xz*(max(.0,p.y)/f.sun.y);
    let cloud=sunThroughCloud(vec3f(launch.x,.0,launch.y));
    let rippled=reflected*cloud*wet;
    let colour=sunColor()*mix(vec3f(.912,1.014,1.087),vec3f(1.314,1.267,1.165),lowSun);
    // Compensate for loss of contrast across the 1.5 m depth splats.
    // Retain energy in shadow and compress the high tail near a focus.
    return ambient+colour*aperture*(2.369/PI)*(rippled/(1.+1.74*rippled));
  }
  return ambient+sunColor()*directSky*reflected*(aperture/PI);
}
// Light along the cone about the specular direction. Broad lobes take
// the directional response of their own street. Narrower lobes can see
// a cloud or a dark opening beyond the walls. The sun is integrated by
// the direct lobe and must stay out of the lookup.
fn glossyDome(p:vec3f,r:vec3f,rough:f32)->vec3f{
  // The lobes are filtered from this sky at four roughnesses.
  return reflectedDome(r,rough*rough);
}
fn directionalSheen(p:vec3f,n:vec3f,v:vec3f,nv:f32,rough:f32,f0:f32,ao:f32,access:vec3f,ambient:vec3f,field:vec3f,city:bool)->vec4f{
  let energy=furnace(nv,rough,f0);
  let r=reflect(-v,n);
  let direction=unit(mix(r,n,.429*rough*rough));
  let aperture=mix(mix(access.x,pathExposure,pathTrust),localAperture,localCone.w);
  let visibility=saturate(.069+.77*aperture+.161*access.x);
  let horizon=.033+.679*rough*rough;
  let above=smoothstep(-horizon,horizon,direction.y);
  let floor=field*(.56+.54*rough);
  let fill=mix(floor,ambient*access.x,above);
  let scatter=mix(fill,localCone.xyz,localCone.w);
  let extent=(1.-smoothstep(.231,.844,rough))*above*visibility;
  var sky=scatter;
  if(extent>.014){
    let colour=glossyDome(p,direction,rough);
    sky=mix(scatter,colour,extent);
  }
  let cavity=saturate(pow(nv+ao,exp2(-14.*rough-1.))-1.+ao);
  let single=sky*energy.x;
  let multiple=field*energy.y;
  return vec4f((single+multiple)*cavity,energy.x+energy.y);
}
// Project a small patch of the crown into the two finest world sun
// cascades. Integrate paths through the canopy above each moving
// sample. The metre-scale mean free path is much shorter for blue
// than for green. A remote building occludes rather than transmits.
fn leafPaths(map:texture_depth_2d,q:vec3f,span:f32,range:f32)->vec4f{
  let size=f32(textureDimensions(map).x);
  let centre=ndcToUv(q.xy)*size;
  let taps=array<vec2f,7>(vec2f(.0),vec2f(.032,.076),vec2f(-.092,.037),
      vec2f(-.082,-.111),vec2f(.134,-.068),vec2f(.214,.073),vec2f(-.118,.233));
  var flux=vec3f(.0);
  var chord=.0;
  let sigma=vec3f(2.13,1.249,3.49);
  let scale=size/span;
  for(var j=0u;j<min(7u,u32(f.beam.w));j++){
    let at=vec2i(clamp(centre+taps[j]*scale,vec2f(0.),vec2f(size-1.)));
    let path=max(0.,(q.z-textureLoad(map,at,0))*range);
    let leaf=smoothstep(.031,.182,path);
    let tr=exp2(-sigma*path);
    flux+=tr*leaf;
    chord+=leaf*(1.-tr.g);
  }
  return vec4f(flux,chord)/7.;
}
fn crownScatter(p:vec3f)->vec4f{
  if(f.focus.w<.5||f.screen.z!=1.){return vec4f(0.);}
  let q=(f.shadow[2]*vec4f(p,1.)).xyz;
  let live=coverageWeight(q);
  var estimate=vec4f(.0);
  if(live>.0){estimate=leafPaths(closeSun,q,48.,320.)*live;}
  if(live<1.){
    let t=(f.shadow[1]*vec4f(p,1.)).xyz;
    let mid=coverageWeight(t);
    if(mid>.0){estimate+=leafPaths(midSun,t,226.,1000.)*(1.-live)*mid;}
  }
  return estimate;
}
// Apply the long tail of the diffusion profile only to the fraction
// of incident sunlight reaching skin. The surface normals, roughness,
// specular and first scatter remain local. The light-depth atlas gives
// distance in the correct sunward direction even on the far side of
// the head. A distant wall contributes no light through the shadow.
var<private> skinOptics:vec2f;
fn dermalReturn(p:vec3f,ng:vec3f,incident:vec3f)->vec4f{
  if(f.screen.z!=1.||f.aperture.x<=.001){return vec4f(0.);}
  let close=1.-smoothstep(4.7,7.16,distance(f.focus.xyz,p));
  if(close<=.001){return vec4f(0.);}
  let clip=f.foreground;
  let q=(clip*vec4f(p,1.)).xyz;
  let trust=f.aperture.x*close*coverageWeight(q);
  if(trust<.001){return vec4f(0.);}
  let dim=f32(textureDimensions(foregroundSun).x);
  let extent=7.68;
  let range=320.;
  let step=extent/dim;
  let centre=ndcToUv(q.xy)*dim;
  let base=vec2i(floor(centre-.5))-1;
  // Predict light depth on the local plane before measuring the
  // remaining optical path. Shadow-map slope bias is conservative on
  // that plane. Never turn facet-to-facet changes of bias into colour.
  let normal=(clip*vec4f(ng,0.)).xy*vec2f(.5,-.5)*extent;
  let cosine=dot(ng,f.sun.xyz);
  let slope=normal*(cosine/max(.073,square(cosine)));
  let widths=vec3f(.00418,.00241,.00153);
  let profile=.72134752/(widths*widths+.077*step*step);
  let feel=vec3f(.00683,.00394,.00266);
  let density=.72134752/(feel*feel);
  var flux=vec3f(0.);var flat=vec3f(0.);
  for(var j=0;j<min(4,i32(f.beam.w));j++){
    for(var i=0;i<min(4,i32(f.beam.w));i++){
      let xy=base+vec2i(i,j);
      let at=textureLoad(foregroundSun,xy,0);
      let offset=(vec2f(xy)+.5-centre)*step;
      let r2=dot(offset,offset);
      let gap=(q.z-at)*range;
      let path=clamp(gap+dot(slope,offset)-.00124,.0,.032);
      let gate=square(saturate(1.-r2/(5.19*step*step)));
      let sheet=gate*exp2(-profile*r2);
      flat+=sheet;
      flux+=sheet*exp2(-density*square(path));
    }
  }
  let transport=flux/max(vec3f(.0001),flat);
  let edge=1.-smoothstep(.061,.567,cosine);
  let passage=vec3f(.063,.031,.012)*edge;
  return vec4f(transport*max(incident,passage),trust*(.836+.164*edge));
}
// Fraction of diffuse illumination that can respond to local visibility.
// The raster pass stores this beside the albedo and surface direction.
var<private> diffuseShare:f32;
// Pass the actual sun and vault visibility to the outer dielectric layer.
// This includes the soft penumbra, moving cloud and local sky aperture.
var<private> irradianceMask:vec2f;
var<private> fibreAxis:vec4f;
fn lighting(p:vec3f,n:vec3f,ng:vec3f,v:vec3f,base:vec3f,rough:f32,ao:f32,id:u32,mode:u32,
            tangent:vec3f,uv:vec2f)->vec3f{
  let l=f.sun.xyz;
  let h=unit(v+l);
  let nl=dot(n,l);let nv=clamp(dot(n,v),.001,1.);
  let nh=saturate(dot(n,h));let vh=saturate(dot(v,h));
  let isFeather=mode==1u;
  let vis=shadow(p,ng,isFeather);
  let climateKey=select(vec3f(.987,1.022,1.068),vec3f(.996,1.031,1.063),f.sun.y>.6);
  let incoming=sunColor()*vis*select(climateKey,vec3f(1.),isFeather);
  let access=skyAccess(p,ng);
  let ambient=mix(vec3f(.175,.119,.083),vec3f(.307,.408,.541),n.y*.5+.5);
  let reflectedLight=vec3f(1.,.698,.402)*(access.y*(.77-.38*n.y)+access.z*.16);
  // Hair reflects along the lock. Mix a smaller cylindrical return
  // into the broad response of the crossing yarns in woven cotton.
  let strand=id==21u||id==52u;
  let yarn=id==23u||id==51u;
  let cornea=id==22u&&uv.x<.5&&uv.y<.5;
  fibreAxis=vec4f(tangent,select(select(select(.0,-1.,cornea),.317,yarn),.819,strand));
  // Micro-occlusion acts only on paths that have not already hit
  // the near geometry. The broad return sees the unresolved cavity
  // more than once and is coloured by its lining.
  let trapped=1.-ao;
  let pore=ao/(vec3f(1.)-min(base,vec3f(.789))*(.763*trapped));
  let escape=select(mix(pore,vec3f(sqrt(max(.0,ao))),.42),vec3f(ao),isFeather);
  var skyFill=volumeIrradiance(p,n,ng,mode,ambient*access.x+reflectedLight)*escape*f.params.z;
  if(hasLagoonField&&id>=71u&&enclosed<.99){
    // The six cosine receivers already see the loss from the surrounding
    // facades. Match the vertical returns to the daylight reference,
    // keeping cavities and never scaling the directional solar term.
    let mineral=id==71u||id==72u||id==73u||id==99u||id==103u||id==104u||id==115u;
    let joinery=id==75u||id==109u;
    let matte=select(select(.0,.32,joinery),1.,mineral);
    let exposed=1.-smoothstep(.04,.55,abs(ng.y));
    let coverage=1.-vis*saturate(2.1*dot(ng,l));
    let share=exposed*coverage*matte*(1.-enclosed);
    let headroom=1.-smoothstep(.048,.238,dot(base*skyFill,luminance));
    let powder=vec3f(.761,.891,1.061)*share;
    skyFill*=1.+powder*(.117+.883*headroom);
  }
  let dome=mix(mix(access.x,pathExposure,pathTrust),localAperture,localCone.w);
  irradianceMask=saturate(vec2f(vis,.829*dome+.171*access.x));
  let r2=max(.022,rough*rough);
  let a=r2*r2;
  let d=ggxDensity(nh,a,.000001);
  let geom=.5/max(.0001,smithDenominator(nv,nl,a));
  // The water film on a hull has a different normal-incidence
  // reflectance to a fired pot, green leaf or the cornea.
  let wetWood=id==55u;
  let filmCoverage=select(.0,1.-smoothstep(.254,.446,rough),wetWood);
  let polished=id==47u||id==53u||id==54u;
  let f0=mix(select(.0347,.042,polished),.02037,filmCoverage);
  let fresnel=mix(f0,1.,pow5(1.-vh));
  var spec=min(8.,fresnel*d*geom);
  if(filmCoverage>.001){
    // Convolve the film with a wider distribution from the adze marks
    // beneath. A clean angle reflects a bright moving disc. The rough
    // side of the same log spreads it over a greater solid angle.
    let slope=a+.019;
    let d2=slope/(PI*max(.000001,square(nh*nh*(slope-1.)+1.)));
    let gv2=abs(nl)*sqrt(nv*nv*(1.-slope)+slope);
    let gl2=nv*sqrt(nl*nl*(1.-slope)+slope);
    let broad=fresnel*d2*.5/max(.0001,gv2+gl2);
    spec=mix(spec,broad,.706*filmCoverage);
  }
  let wrap=select(.016,.19,mode==2u||mode==5u||mode==10u||mode==14u||mode==15u||isFeather);
  let light=saturate((nl+wrap)/(1.+wrap));
  var direct=base*(.963/PI)*light+vec3f(spec*saturate(nl)*.83);
  if(!isFeather){
    // Burley rough diffuse, including the retrodiffuse shoulder.
    // Reduce single scattering at grazing incidence and account for
    // the colour returned from one additional microscopic encounter.
    let incidence=pow5(1.-light);
    let grazing=pow5(1.-nv);
    let broad=.5+2.*rough*vh*vh;
    let lobe=mix(1.,broad,incidence)*mix(1.,broad,grazing);
    // Erode colour saturation at grazing angles where additional
    // white interface reflections escape after a second encounter.
    let bounced=1.+(min(vec3f(.816),base)-.382)*(.219*rough*rough);
    let response=lobe*(1.-.064*rough)*bounced;
    let storage=select(select(1.,.941,id==3u),.768,id==4u||id==48u);
    let flake=select(.72,.358,id==4u||id==47u||id==49u||id==53u||id==5u);
    direct=base*(storage*light/PI)*response+vec3f(spec*saturate(nl)*flake);
  }
  var diffuse=(skyFill+waterIrradiance(p,n,ng,access,!isFeather)*ao)*base;
  var reflected=vec3f(0.);
  let dermis=f.softness.y;
  if(dermis>.0){
    if((id>=17u&&id<=20u)||id==82u){
      // Three scattering widths at the sun terminator. Retain a finer
      // highlight on the stratum corneum than in the diffuse response.
      let c=mix(nl,dot(ng,l),.773);
      let spread=vec3f(.382,.227,.138);
      let broad=.5*(vec3f(c)+sqrt(c*c+spread*spread))*smoothstep(-.28,.116,dot(ng,l));
      let transmitted=vec3f(.034,.015,.008)*pow(saturate(dot(v,-l)),2.9)*saturate(-c)*(.8-.56*nv);
      let sheen=1.-smoothstep(.318,.751,rough);
      let thin=skinOptics.x;
      let crease=skinOptics.y;
      let softOil=.0041*pow(nh,14.1)*(.33+.67*ao);
      let pores=spec*(.107+.146*sheen)*(1.-.42*crease);
      let tissue=dermalReturn(p,ng,broad);
      let share=tissue.w*vec3f(.391,.239,.163);
      let total=.914/PI;
      let local=base*(total*broad*(1.-share)+transmitted);
      let soft=local+vec3f((pores+softOil)*saturate(nl));
      direct=mix(direct,soft*(.436+.564*ao),dermis);
      // Even a shaded ear can transmit sunlight. Keep the blood-red
      // edge shallow and let very thin folds filter the blue band.
      let back=smoothstep(-.069,.498,-c);
      let red=mix(vec3f(1.),vec3f(.761,.328,.17),back);
      let diffuseLight=tissue.rgb*red*directSky*share*(total*dermis);
      // Return warm light through the thinnest fitted areas. The
      // incident term is still bounded by the shadowed sun cascade.
      let transmission=thin*back*(.155+.845*pow(saturate(dot(v,-l)),2.));
      let glow=vec3f(.063,.0137,.0084)*directSky*tissue.w*transmission;
      diffuse+=sunColor()*base*(diffuseLight+glow)*(.529+.471*ao);
      diffuse+=dermis*base*(vec3f(.038,.037,.041)+vec3f(.034,.018,.011)*(1.-nv))*(.53+.47*ao);
      // The diffuse cheek can be in shade while the oily planes of
      // the lower lid, nose and lip still reflect the bright upper sky.
      // Use the rough surface cone, retaining the pore normal near the
      // lens. Occlusion narrows this lobe at folds and under an awning.
      let visible=saturate(.12+.88*access.x)*ao;
      let ray=reflect(-v,n);
      let cone=mix(.091,.718,rough*rough);
      let horizon=smoothstep(-cone,.51+cone,ray.y);
      let returnSky=mix(vec3f(.42,.563,.664)*horizon+reflectedLight*.516,
        localCone.xyz*(.827+.42*horizon),localCone.w);
      let wax=.012+.069*pow5(1.-nv);
      let level=.17+.898*(1.-smoothstep(.281,.692,rough));
      let horizonHair=pow5(1.-nv)*(.003+.027*pow(saturate(-dot(v,l)),3.));
      reflected+=dermis*visible*returnSky*(wax*level+horizonHair);
    }
    if(id==21u||id==52u){
      // Treat each hair lock as a parallel bundle of fibres. The
      // secondary lobe scatters through the slightly pigmented core.
      let t1=unit(tangent-.112*n);
      let t2=unit(tangent+.161*n);
      let s1=pow(saturate(1.-square(dot(h,t1))),68.);
      let s2=pow(saturate(1.-square(dot(h,t2))),24.);
      let strip=saturate(.247+.91*nl)*(.094+.906*pow(nh,4.));
      let coarse=id==52u;
      let melanin=saturate(dot(base,luminance)*13.);
      let glint=vec3f(.0123,.0126,.0139)*s1+vec3f(.0088,.0061,.0051)*s2;
      let gleam=glint*strip*select(.729,.569,coarse)*(.61+.69*melanin);
      // Longitudinal scattering about a cylinder. The narrow band of
      // visible sky moves independently of the sunward specular arc.
      // Keep its energy on the outer cuticle, even over very dark hair.
      let crossAxis=unit(cross(n,tangent)+vec3f(1e-6,0.,0.));
      let along=unit(cross(crossAxis,n));
      let slope=dot(h,along);
      let fibreCosine=sqrt(max(.001,1.-square(dot(v,along))));
      let tilt=clamp(.046+.036*(rough-.45),.02,.076);
      let scatterWidth=.081+.087*rough;
      let band=exp2(-.816*square((slope-tilt)/scatterWidth));
      let ring=pow(nh,6.)*(.587+.413*fibreCosine);
      let crown=band*ring*(.291+.709*light);
      let fibreSpec=(gleam+vec3f(.018,.0176,.0173)*crown)*smoothstep(-.11,.226,dot(ng,l));
      let front=.0052*spec*saturate(nl);
      let rim=pow(saturate(dot(v,-l)),6.)*pow(1.-nv,1.71);
      let fine=coarse&&uv.x<-.022&&uv.x>-1.48;
      let edge=select(1.,.273,fine);
      let fibreDiffuse=base*(.812/PI)*light;
      // Break the long highlight into locks. Preserve grazing transmission.
      let sheenWidth=clamp(1.027-2.17*(rough-.288),.128,1.12);
      // A tight bundle exposes only a fraction of its cylinders at
      // once. Scattering through the pigmented core is much warmer.
      let veil=clamp(.307+.79*ao,.36,1.);
      let highlights=((fibreSpec+front)*sheenWidth+rim*vec3f(.017,.009,.006))*edge*veil;
      direct=mix(direct,fibreDiffuse+highlights,dermis);
      let sheen=mix(ambient,localCone.xyz,localCone.w);
      let back=transmittedCone+farSide*(1.-localCone.w);
      let absorption=mix(vec3f(.59,.39,.27),vec3f(1.),melanin);
      let tint=.0074*absorption+.0027;
      let loose=select(1.,.43,fine);
      let frontSky=sheen*(tint+.031*pow5(1.-nv));
      let through=(.004+.039*pow5(1.-nv))*back*absorption;
      let mirror=reflect(-v,unit(n+tilt*along));
      let lobe=smoothstep(.016,.663,mirror.y);
      let returnWindow=reflectedDome(unit(vec3f(mirror.x,max(.097,mirror.y),mirror.z)),.197);
      let visible=skyWindow.w*fieldTrust+(1.-fieldTrust)*access.x;
      let transmission=.236+.764*smoothstep(.09,.72,visible);
      let gloss=vec3f(.0121,.0127,.0137)*(.727+.772*pow5(1.-nv));
      let skyBand=returnWindow*gloss*lobe*transmission;
      let cuticle=clamp(1.346-1.476*rough,.218,1.);
      let internally=.208*sqrt(max(base,vec3f(0.)))*vec3f(.221,.132,.108);
      diffuse+=internally*(skyFill+back*.512)*ao*dermis*loose;
      reflected+=((frontSky+skyBand)*cuticle+through*.74)*ao*dermis*loose;
    }
    if(id==22u&&(uv.x>.5||uv.y>.5)){
      direct=mix(direct,base*(.735/PI)*light+vec3f(.092*spec*saturate(nl)),dermis);
    }
    if(id==22u&&uv.x<.5&&uv.y<.5){
      let r=reflect(-v,n);
      // A tiny image of the upper hemisphere rides on the clear
      // cornea. Occlusion follows the moving margin of the upper lid.
      let high=smoothstep(-.18,.263,r.y);
      let aperture=(.153+.847*high)*smoothstep(.142,.604,ao);
      let tear=1.-smoothstep(.059,.116,rough);
      let fresnel=.0198+.136*pow5(1.-nv);
      let domeImage=min(vec3f(1.467),skyColor(r));let sheen=domeImage*fresnel;
      let litSky=unit(vec3f(l.x,.399+l.y*.758,l.z));
      // A section of the bright horizon mirrored by a curved tear
      // film. Integrate over the pixel footprint so tiny images of
      // the sun get wider and fainter together during an approach.
      let axis=vec3f(-v.z,0.,v.x);
      let horizon=unit(v*vec3f(.939,.326,.939)+axis*.279+vec3f(.0,.237,.0));
      let angle=distance(p,f.eye.xyz)/max(.001,.0079*f.optic.x);
      let detail=1./(1.+38.*angle*angle);
      let aperturePower=max(11.,157.*detail);
      let strip=pow(saturate(dot(horizon,r)),aperturePower);
      let bright=pow(saturate(dot(litSky,r)),aperturePower*.707);
      let disc=pow(saturate(dot(r,l)),aperturePower*1.45)*detail;
      let horizonLight=smoothstep(-.27,.52,r.y);
      let gutter=max(vec3f(.047,.047,.053),min(vec3f(1.21),domeImage));
      let wetEdge=(vec3f(.018,.021,.027)+.109*gutter)*tear*(.226+.774*horizonLight)*sqrt(ao);
      let lid=.271+.729*ao;
      let warm=vec3f(1.,.937,.871);
      direct=base*(.263*light)*lid*warm+vec3f(.252*disc*ao);
      let point=detail*(.563*bright+1.407*strip)*vec3f(.887,.947,1.);
      let open=.47+.53*access.x;
      // The small reflection contains the sky opening behind the
      // viewer. A shaded eye can see bright sky or sunlit plaster.
      // Allow a coloured return below the horizon from the ground.
      let image=localCone.xyz*localCone.w;
      let window=smoothstep(.081,.519,dot(localCone.xyz,luminance));
      let brightEdge=1.+localCone.w*(window-.534)*.843;
      let facing=lid*(.586+.414*high);
      let film=vec3f(.973,1.,1.033)*(fresnel+.021*tear);
      let reflection=film*image*facing*f.params.z;
      let clean=(1.-.277*localCone.w)*sheen+point*brightEdge;
      reflected+=dermis*(aperture*open*clean+wetEdge+reflection);
      diffuse=diffuse*(.817*lid+.268)+base*(.059+.036*access.x)*lid;
    }
  }
  if(f.softness.z>0.&&(id==51u||id==23u)){
    let lint=pow5(1.-nv)*(.536+.464*light);
    let through=saturate(-nl)*(.043+.044*pow(saturate(-dot(l,v)),3.));
    let thread=pow(saturate(1.-square(dot(h,tangent))),9.)*pow(nh,3.);
    let velvet=(.012*thread+.039*lint)*(sqrt(base)+.121);
    direct=mix(direct,base*((.787/PI)*saturate((nl+.074)/1.074)+through)+velvet+.081*spec*saturate(nl),f.softness.z);
    // Attenuate the path across the weave with the same dye as the
    // sun lobe. A folded hem has less exposed area on the far side.
    let back=transmittedCone+farSide*(1.-localCone.w);
    let density=smoothstep(.44,.93,ao);
    let veil=(.036+.135*density)*(.579+.421*saturate(-nl));
    let tint=sqrt(max(base,vec3f(0.)))*vec3f(.287,.229,.201);
    let yarnLight=back*veil*(base*.771+tint);
    let lining=base*(.007+lint*.041);
    // Subtract the share that saw the opposite side of the fabric.
    diffuse=diffuse*(1.-veil*f.softness.z)+(yarnLight*f.params.z+lining)*ao*f.softness.z;
  }
  if(id==16u||id==123u||canopyMaterial(id)||(id==0u&&mode==24u&&uv.x>=3.99)){
    // A translucent lamina divides one energy budget between its two
    // sides. Compute separate cosine integrals for the light arriving
    // from each side and attenuate long paths through chlorophyll.
    let forward=saturate(-dot(v,l));
    let blade=1.-smoothstep(.626,.799,rough);
    let turn=saturate(-nl);
    let leaf=smoothstep(.0,.124,base.g);
    let through=blade*(.292+.093*leaf);
    let throughLight=transmittedCone+farSide*(1.-localCone.w);
    let scatter=crownScatter(p);
    let enclosure=saturate((.317+.683*scatter.w)*(1.-.734*dome));
    let wax=saturate(.526*nv+.474*ao);
    let reflectedSide=1.-through;
    let absorptance=exp2(-vec3f(.85,.254,1.936)*enclosure);
    let filtered=vec3f(1.072,1.169,.638)*absorptance;
    // The diffuse faces keep broad-band reflection. Chlorophyll
    // mostly filters the transmitted band.
    let gold=(1.-smoothstep(.221,.47,l.y))*blade*pow5(forward);
    let green=mix(vec3f(1.137,1.084,.929),vec3f(1.354,1.156,.741),gold);
    let incident=base*green;
    // Surface wax and the fibre direction favour transmission close
    // to the solar axis. Divert a little energy from broad transmission
    // to a much smaller glazed shoulder as the sun moves past the crown.
    let early=(1.-smoothstep(.222,.51,l.y))*blade*(1.-.642*enclosure);
    let crest=pow5(forward);
    let forwardLobe=1.+1.682*pow(forward,7.)+early*(6.37*square(crest)*crest-.481);
    let backLobe=turn*max(.432,forwardLobe);
    let frontLobe=mix(saturate(nl),light,.328);
    let specular=spec*saturate(nl)/(1.+spec*24.);
    direct=(incident/PI)*(reflectedSide*frontLobe+through*filtered*backLobe)
           +vec3f(specular*reflectedSide*.712);
    let passage=select(1.,.141+.859*ao,mode==10u);
    let inside=incident*filtered*throughLight*f.params.z*passage;
    diffuse=diffuse*vec3f(1.,1.03,.925)*reflectedSide*absorptance+inside*through;
    let available=max(.0,directSky-vis);
    let secondary=available*sunColor()*scatter.rgb*absorptance;
    let overcast=saturate(1.-directSky);
    // Scattering from a broad bright bank penetrates the top
    // shoots from the entire upper hemisphere. Sunlight on the
    // other hand has to cross every cell on its way down.
    let diffuseCap=smoothstep(.069,.486,dome)*overcast;
    diffuse+=skyFill*incident*vec3f(.381,.536,.186)*diffuseCap;
    diffuse+=secondary*incident*(.053+.059*blade);
    // A leaf seen against a bright hemisphere is lit through the
    // upper shoots as well as by the sliver of clear sky in its cell.
    diffuse+=skyFill*incident*vec3f(.118,.142,.115)*(.516+.484*blade)*(.81+.19*ao);
    let rim=square(1.-nv)*blade;
    reflected+=rim*(throughLight*.0091+.0014*secondary)*wax*passage;
    if(mode==10u){
      // A narrow patch of sun can enter through a high branch even
      // when the diffuse dome is blocked. Avoid double shadowing it.
      let shelter=1.-ao;
      // Light scattered out of a gap still has to pass the rest of
      // the crown on the way to the eye. Apply the strongest loss in
      // forward scatter, where adjacent leaves share the same gap.
      let path=shelter*(.307+1.287*forward*forward);
      let lossThrough=exp2(-path*vec3f(.642,.548,.871));
      diffuse*=exp(-vec3f(1.02,.856,1.267)*shelter)*lossThrough;
      direct*=(1.-.116*shelter)*lossThrough;
      reflected*=lossThrough;
    }
  }
  if(mode==3u&&id==49u&&uv.x< -21.5){
    let back=saturate(.226-.78*nl);
    direct+=base*vec3f(.158,.115,.064)*back;
    diffuse+=base*skyFill*.281;
  }
  if(!isFeather){
    if(id==5u||id==61u){
      // A stack of reeds is porous. The incoming and the emerging
      // radiance traverse different lengths inside the mat. Across
      // the grain one reed screens the next much faster than along it.
      let loose=id==61u;
      let grain=unit(tangent-ng*dot(tangent,ng)+vec3f(0.,.00001,.00001));
      let up=abs(dot(ng,l));
      let face=abs(dot(ng,v));
      let crossSun=sqrt(saturate(1.-square(dot(grain,l))));
      let crossEye=sqrt(saturate(1.-square(dot(grain,v))));
      let reach=1.-smoothstep(13.,42.,distance(p,f.eye.xyz));
      // Outside resolving distance a pixel covers several gaps and
      // a larger patch of the continuous, lighter underlying cover.
      let layer=select(.173+.671*reach,.248+.593*reach,loose);
      let cavities=saturate((1.-ao)*3.71+.21*(1.-up));
      let overlap=.479*crossSun/(.471+up)+.457*crossEye/(.346+face);
      let packing=select(.177,.359,loose)+.19*cavities;
      let depth=packing+overlap*.308;
      let attenuation=exp2(-depth*layer*vec3f(.834,1.,.819));
      let path=exp2(-overlap*layer*.246);
      let shade=saturate(1.-layer*.483*(1.-ao));
      // The sides of the stalks return a desaturated grazing band.
      // Keep the directional fibres visible after the broad shading.
      let film=max(.0,1.-square(dot(grain,h)));
      let rim=.0069*pow(film,43.)*pow(nh,3.)*saturate(nl);
      let reflectedSide=base*skyFill*(1.-path)*vec3f(.101,.136,.211);
      direct=direct*attenuation*path+rim*shade;
      diffuse=diffuse*attenuation*shade+reflectedSide;
    }
    // The same broad directional sky illuminates chalk, wood
    // and a deep glaze differently. Light trapped in lime returns
    // diffusely, the polished glaze reflects it at the interface,
    // and timber loses energy as the ray crosses the grain.
    let bank=1.-directSky;
    if(id==1u||id==45u||id==55u){
      let facing=saturate(.391+.618*n.y);
      let opening=smoothstep(.04,.89,dome);
      let roughFill=throughWindow(unit(vec3f(n.x,.531+facing,n.z)),.786);
      let incomingWall=roughFill*opening*ao*bank;
      let gain=select(.224,.338,id==55u);
      diffuse+=base*incomingWall*(gain-.094*facing);
    }
    // Skylight entering a cast shadow has already lost the solar
    // disc. A large part of the rest of the hemisphere is still
    // visible near the ground beside a narrow upright object.
    let shade=saturate(directSky-vis);
    if(id==3u&&ng.y>.58){
      let open=smoothstep(.19,.781,dome)*smoothstep(.34,.949,ao);
      let diffuseCap=shade*open*smoothstep(.241,.763,rough);
      let pore=saturate(rough*rough*1.34);
      // Small slopes below the mean scattering distance reradiate
      // towards the bed normal, with a wider, faintly warm lobe.
      let weight=.246*pore;
      let broad=base*(.866/PI)*saturate(dot(ng,l))*vec3f(1.023,.991,.954);
      direct=mix(direct,broad,weight);
      diffuse*=1.-.109*bank*open;
      diffuse+=base*skyFill*vec3f(.319,.392,.459)*diffuseCap;
    }
    if(id==1u||id==2u||id==45u||id==55u){
      let slab=id==2u;
      let plane=abs(ng.y);
      let hydrophilic=smoothstep(.139,.727,canalShare);
      let chalk=select(.107,.271,slab)*(.436+.564*hydrophilic);
      let skyExposure=smoothstep(.074,.702,dome);
      let shield=smoothstep(.192,.799,ao);
      let incidence=saturate(dot(ng,l));
      let porous=select(1.,.79,id==55u)*smoothstep(.231,.694,rough);
      let film=(1.-porous)*saturate(1.-.33*plane);
      // Re-radiate light at the large-scale surface normal. It has
      // lost the high-frequency imprint of the outer normal map.
      let exitant=.081+.233*square(1.-nv);
      let diffuseBack=incidence*porous*shield*(1.+exitant);
      let transmit=chalk*(1.-.486*plane);
      let chalkSun=vec3f(1.201,.986,.846)*(diffuseBack*transmit/PI);
      let skySide=skyFill*pow(max(.0,dome),.466)*shield;
      let exposedSide=(1.-plane)*skySide*base;
      diffuse+=exposedSide*(.156*shade+.258*bank)*vec3f(1.112,.972,.838);
      direct=direct*(1.-.797*porous*transmit)+base*chalkSun;
      diffuse=diffuse*(1.-.153*film*(1.-skyExposure))+
         base*skySide*(.093+.143*bank)*transmit;
    }
    if(id==4u||id==48u||polished){
      let openGrain=saturate((.937-rough)*1.736);
      // Concave gaps between the poles of an awning lose skylight
      // to the opposite pole during the first pass through the mat.
      let upward=smoothstep(.287,.834,ng.y);
      let matting=select(.0,upward*smoothstep(.331,.873,rough),id==4u||id==48u);
      let depth=select(.103+.133*openGrain+.193*matting,.093+.096*openGrain,polished);
      // Rough timber returns light from the ground into the weave.
      let backlit=select(.0,1.,id==48u||id==4u);
      let ground=vec3f(1.41,.933,.584)*max(.0,.494-.57*ng.y);
      diffuse+=base*ground*(.127*ao*backlit*(.396+.604*bank));
      direct*=1.-.196*matting;
      diffuse*=1.-.819*depth;
      direct*=1.-select(.039,.077,polished);
    }
    // A wet cypress strake is not a piece of dry bark. The varnish
    // directs a broad reflection of sky and water over the side. Small
    // steps in the grain widen the solid angle at grazing incidence.
    if(id==55u){
      let r=reflect(-v,n);
      let horizon=.5+.5*saturate(1.-abs(r.y));
      let facing=saturate(.39+.61*n.y);
      let sky=throughWindow(unit(vec3f(r.x,max(.15,r.y),r.z)),.533);
      let open=smoothstep(.1,.631,dome);
      let skirt=mix(vec3f(.393,.343,.294),vec3f(.814,.791,.742),facing);
      let returned=sky*horizon*skirt*(.139+.861*open);
      diffuse+=base*returned*(.42+.64*(1.-directSky));
      reflected+=returned*(.019+.035*pow5(1.-nv));
    }
    // Model the achromatic part reflected at the interface of dielectrics.
    // It is visible in the high-contrast light reflected off red pavement.
    if((id>=17u&&id<=20u)||yarn||polished||id==49u||id==48u){
      let sat=saturate(1.-rough);
      let warmBase=dot(diffuse,luminance);
      let blend=.078+.156*sat;
      diffuse=mix(diffuse,vec3f(warmBase),blend);
      let annulus=vec3f(.935,.978,1.043);
      diffuse*=mix(vec3f(1.),annulus,directSky);
    }
    // A polished shoulder, an upright face and a strip of damp wood
    // all catch the broad opening across an alley. The brightest
    // bounce is near a light floor looking into a deep shadow.
    let upright=1.-abs(ng.y);
    let living=(id>=17u&&id<=23u)||id==82u||yarn||id==10u||id==66u;
    let wood=id==4u||id==55u||id==48u;
    let hidden=1.-vis*saturate(dot(l,ng)*1.67);
    let accessSide=saturate((.311+.68*upright)*dome+.231*access.x);
    let wrapFill=hidden*accessSide*ao*select(select(.119,.396,wood),.469,living);
    diffuse+=skyFill*base*wrapFill*vec3f(.973,1.132,1.441);
  }
  var result=diffuse+incoming*direct+reflected+fireLight(p,n,v,base,rough);
  diffuseShare=saturate(dot(diffuse,luminance)/max(.0003,dot(result,luminance)));
  let environment=mix(ambient*access.x,localCone.xyz,localCone.w);
  var returnLight=environment*ao*(.014+.127*pow5(1.-nv))*(1.-.75*rough);
  let glass=id==22u||id==36u;
  let fibre=id==9u||id==21u||id==52u||id==26u;
  let close=(1.-smoothstep(42.,79.,distance(f.focus.xyz,p)))*f.focus.w;
  if(close>.0&&!glass&&!fibre&&f.nearby.w!=8.){
    let skin=id>=17u&&id<=20u;
    let matte=id==23u||id==51u;
    let glaze=directionalSheen(p,n,v,nv,rough,f0,ao,access,ambient,skyFill,!isFeather);
    // The waxy skin lobe and cloth sheen cover some of this response.
    // A cutout carries a mix of gaps, many leaf normals and a
    // diffuse reverse face. Only the resolved upper wax contributes
    // an image of the sky. The remaining area scatters it.
    let cutout=id==16u||id==123u||canopyMaterial(id);
    let exposed=select(1.,.491,id==5u||id==61u);
    let gain=select(select(select(exposed,.463,matte),.283,skin),.289,cutout);
    let loss=saturate(glaze.a-f0)*.89;
    let deposit=glaze.rgb*gain-diffuse*loss;
    returnLight=mix(returnLight,deposit,close);
  }
  result+=returnLight;
  let forwards=saturate(-dot(v,l));
  if(id==15u||id==50u){
    let translucent=select(1.,.02,id==15u&&uv.x>.50&&uv.y>.50);
    result+=translucent*base*(sunColor()*(.065+.36*pow(forwards,4.))*(.238+.762*vis)*saturate(-nl)+vec3f(.018));
  }
  if(id==26u){
    let satin=pow(saturate(1.-square(dot(h,tangent))),13.)*pow(nh,4.);
    result+=incoming*(.024*satin)*(base+.121);
    result+=base*.087+sunColor()*pow(forwards,4.)*(.007+.042*pow(1.-nv,3.))*(.14+.86*vis);
  }
  if(isFeather&&id==38u&&uv.x<=1.001&&uv.y<=1.001){
    // Fine ribbons count as solid geometry. At subpixel widths most
    // light seen through them is from the neighbouring plumage. Use
    // the opposing diffuse integral and a broad fibre reflection to
    // keep isolated threads from casting black flecks in the moving eye.
    let back=transmittedCone+farSide*(1.-localCone.w);
    let field=.63*skyFill+.37*back*f.params.z;
    let film=smoothstep(.0,.93,f.dive.z);
    let tinted=sqrt(max(base,vec3f(.0)))*vec3f(.126,.107,.089);
    let scatter=field*(tinted+.016+.007*film)+base*back*.282;
    let rim=square(1.-nv);
    let body=mix(vec3f(.017,.012,.008),base,.38);
    let sunward=sunColor()*airCover*saturate(-nl)*(.137+.176*rim);
    result+=(scatter+body*sunward)*(.527+.473*ao);
  }
  if(isFeather&&id==9u){
    let tile=floor(uv.x*8.);
    let shaft=abs(fract(uv.x*8.)-.5);
    let edge=smoothstep(.409,.496,shaft)+.34*smoothstep(.67,.99,fract(uv.y*4.));
    let satin=pow(saturate(1.-square(dot(h,tangent))),17.)*pow(nh,5.);
    let rim=pow(1.-nv,3.);
    let trans=pow(forwards,3.);
    let tone=mix(vec3f(.37,.259,.15),vec3f(1.,.735,.491),smoothstep(.011,.087,dot(base,luminance)));
    result+=base*vec3f(.108,.111,.127);
    if(tile<7.){
      result+=incoming*tone*(satin*(.035+.072*rim)+.001*(1.-smoothstep(.001,.023,shaft)))*ao;
      result+=vec3f(1.,.596,.289)*sunColor()*trans*(.19+.81*vis)*(.002+.021*rim+.011*edge+.014*saturate(-nl))*ao;
    }
  }
  return result;
}
`,Zc=16;function X2(e,o=Zc){const n=Array.from({length:25600},()=>[]);function t(l,s,d,u){if(!Number.isFinite(l+s+d+u)||!u)throw Error("Invalid oil emitter");const h=Math.abs(u)*5.9,f=i=>Math.floor(i/o)+160/2;for(let i=f(l-h);i<=f(l+h);i++)for(let p=f(d-h);p<=f(d+h);p++)i<0||p<0||i>=160||p>=160||n[i+p*160].push(l,s,d,u)}for(const[l,s,d,u,h]of e.smoke)u<.47&&h!=="embers"||t(l,s,d,u);for(const[l,s,d,u]of e.plan?.wicks??[])t(l,s,d,-u);for(const[l,s,d,u]of e.level.film.lights)t(l,s,d,-u);const c=new Float32Array(n.length*4+n.reduce((l,s)=>l+s.length,0));let r=n.length*4;for(let l=0;l<n.length;l++)c[l*4]=r*.25,c.set(n[l],r),r+=n[l].length,c[l*4+1]=r*.25;return c}const K2=`// Height, slope, leeward vegetation, alluvial fields and rain streaks are
// sampled in world coordinates. East-facing and shaded mountains retain
// their own sun occlusion beyond the island's near shadow clips.
fn mountain(p:vec3f,ng:vec3f,land:vec2f,biome:vec3f,eye:vec3f)->vec3f{
  let d=distance(p,f.eye.xyz);
  let elevation=land.x;
  let n=select(ng,-ng,ng.y<0.);
  let slope=1.-n.y;
  let uv=p.xz+p.y*vec2f(.257,.463);
  let broad=noise(uv*.00891);
  let grain=noise(spin(uv,.24)*.0456);
  // Water courses cut through the rock rather than running parallel
  // to its bedding. Project both along a flank, sharing its strike,
  // then expose the sunward lip of each runnel and shade its far side.
  let along=normalize(n.xz+vec2f(.00017,-.00003));
  let across=vec2f(along.y,-along.x);
  let faceX=vec2f(p.z,p.y+.318*p.x);
  let faceZ=vec2f(p.x,p.y+.292*p.z);
  let incise=vec2f(.097,.026);
  let change=(broad-.5)*1.736+(grain-.5)*.537;
  let p1=faceX*incise+change;
  let p2=faceZ*incise+change;
  let lip=vec2f(.264,.024);
  let cutX=vec2f(noise(p1-lip),noise(p1+lip));
  let cutZ=vec2f(noise(p2-lip),noise(p2+lip));
  let falloff=1.-smoothstep(2.74,6.81,d/f.optic.x);
  let creases=vec2f(cutZ.y-cutZ.x,cutX.y-cutX.x)*falloff;
  let ravine=dot(abs(creases),abs(across));
  let lod=clamp(log2(max(.25,d*.0121)),0.,7.);
  // Different scales of the same scan for exposed ridges, sparse meadow,
  // and the edge between them. Do not carry one tile across the landscape.
  let shift=vec2f(grain*.047,broad*.173);
  let q1=spin(p.xz,.683)*.00584+shift;
  let qx=spin(p.zy,-.386)*.00989+shift.yx;
  let qz=spin(p.xy,.079)*.00891+shift;
  let q2=spin(p.xz,-.159)*.00321-shift.yx;
  let q3=spin(p.xz,1.17)*.01932+vec2f(.016,-.013)*p.y;
  let sq=n*n*n*n;
  let weight=sq/max(.03,sq.x+sq.y+sq.z);
  let cliffX=textureSampleLevel(atlas,repeatTex,qx,27,lod-.085).rgb;
  let cliffZ=textureSampleLevel(atlas,repeatTex,qz,27,lod-.212).rgb;
  let cliff=textureSampleLevel(atlas,repeatTex,q1,27,lod-.64).rgb*weight.y+cliffX*weight.x+cliffZ*weight.z;
  let meadow=textureSampleLevel(atlas,repeatTex,q2,28,lod-1.076).rgb;
  let brush=textureSampleLevel(atlas,repeatTex,q3,27,lod+.871).rgb;
  let faults=textureSampleLevel(surface,repeatTex,q1,10,lod-1.17);
  let fx=textureSampleLevel(surface,repeatTex,qx,10,lod-.585);
  let fz=textureSampleLevel(surface,repeatTex,qz,10,lod-.714);
  let steppe=textureSampleLevel(surface,repeatTex,q2,11,lod-1.778);
  let dry=textureSampleLevel(atlas,repeatTex,uv*.0114,6,lod).rgb;
  let herbs=textureSampleLevel(atlas,repeatTex,spin(uv,.54)*.0313,7,lod+.859).rgb;
  let facets=textureSampleLevel(atlas,repeatTex,uv*vec2f(.018,.038)+vec2f(.023,-.049)*p.y,8,lod+.602).rgb;
  let fissures=clamp(11.7*dot(facets,luminance)+.55*grain,.37,1.45);
  let windShadow=biome.y+.236*(grain-.5);
  let bank=smoothstep(.031,.722,land.y);
  let wild=mix(vec3f(.121,.094,.041),vec3f(.043,.069,.032),smoothstep(.17,.74,windShadow));
  let under=clamp(10.81*meadow.g,.316,1.68);
  let sedge=wild*mix(vec3f(.93),herbs*vec3f(2.77,4.74,6.46),.34)*(.42+.68*under);
  let season=biome.z;
  let crop=mix(vec3f(.047,.079,.021),vec3f(.15,.124,.049),smoothstep(.19,.736,season));
  let cultivation=smoothstep(.099,.324,season)*smoothstep(.09,.635,bank);
  let lowlands=mix(sedge,crop*(.47+.65*under+.18*grain),cultivation);
  // Forest persists on sheltered ledges. Only the highest or
  // most exposed spurs break through it to bare rock.
  let forestEdge=rampTree(elevation,slope,broad,grain);
  let gully=smoothstep(.237,.812,windShadow*.67+.529*broad+.243*ravine);
  let treeline=mix(forestEdge,1.,gully*.729*(1.-smoothstep(.34,.612,slope))*(1.-smoothstep(3734.,4081.,elevation)));
  let damp=saturate(.48*windShadow+.46*broad+.354*ravine);
  let crowns=smoothstep(.291,.847,.32*broad+.39*grain+.49*herbs.g*4.19);
  let boughs=mix(vec3f(.013,.028,.009),vec3f(.041,.083,.021),crowns);
  let needles=boughs*(.221+.546*under+.29*broad);
  let mixed=mix(lowlands,needles,treeline*(.653+.347*damp));
  let escarpments=clamp(cliff.r*7.31,.1,2.06);
  let bands=noise(vec2f(dot(p.xz,vec2f(.0073,-.0041)),.132*p.y+grain*.92));
  let hue=mix(vec3f(.079,.062,.049),vec3f(.129,.121,.106),smoothstep(.17,.832,bands));
  let strata=hue*(.66+dry.r)*fissures*(.341+.772*escarpments);
  let steep=smoothstep(.161,.429,slope+.158*(grain-.41)+.147*(escarpments-.92)+.104*(.52-bands)-.079*ravine);
  let alpine=smoothstep(3820.,4190.,elevation+276.*(grain-.5));
  let rock=mix(mixed,strata,max(steep*(1.-.671*treeline),alpine));
  let fall=clamp(slope*1.36+max(0.,dot(n,f.sun.xyz))*.17,0.,1.);
  let ice=smoothstep(4028.,4361.,elevation+241.*(broad-.5)+387.*(grain-.45)+262.*(fissures-.93)-fall*582.+ravine*247.);
  let snow=mix(rock,vec3f(.81,.89,.951)*(.816+.17*grain),ice);
  let sediment=mix(vec3f(.061,.048,.031),vec3f(.108,.088,.058),grain);
  let fine=clamp(brush.r*7.6,.19,2.31);
  let albedo=mix(sediment,snow,bank)*(.428+.19*grain+.43*broad+.29*fine);
  let projected=(f.valleySun*vec4f(p+n*1.58+f.sun.xyz*.863,1.)).xyz;
  let vis=valleyVisibility(projected,.651)*sunThroughCloud(p);
  let relief=biome.x;
  let vault=skyIrradiance(p,n);
  let skylight=(.064+vault.xyz*vec3f(.316,.409,.589))*(.44+.56*n.y)*relief;
  let broken=smoothstep(.037,.196,slope+.053*treeline);
  let cr=spin((faults.xy-.5)*vec2f(1.,-1.),-.683);
  let cx=spin((fx.xy-.5)*vec2f(1.,-1.),.386);
  let cz=spin((fz.xy-.5)*vec2f(1.,-1.),-.079);
  let breaks=vec3f(cr.x,0.,cr.y)*weight.y+vec3f(0.,cx.yx)*weight.x+vec3f(cz,0.)*weight.z;
  let cracks=mix(vec3f(steppe.x-.5,.0,.5-steppe.y)*1.26,breaks*1.5,broken);
  let shear=vec3f(creases.x*abs(across.x),0.,creases.y*abs(across.y));
  let ns=unit(n+cracks*(.962+.54*broad)+shear*broken*(1.046-.396*ice));
  let nl=saturate(dot(ns,f.sun.xyz))*saturate(dot(n,f.sun.xyz)*3.1+.35);
  let sun=sunColor()*mix(vec3f(.931,.968,.987),vec3f(1.361,1.118,.963),ice)*(vis*nl/PI);
  let gullies=smoothstep(.294,.947,relief+.26*(bands-.5)-.34*ravine);
  let variation=mix(.383+.713*gullies,1.,.51*ice);
  // A broken canopy occludes adjacent crowns on the shaded slope.
  let masking=mix(1.,.383+.678*saturate(2.7*nl+.32*crowns),treeline*(1.-ice));
  let underside=vec3f(.042,.066,.023)*(1.-abs(n.y))*(.234+.766*vis);
  let color=albedo*(skylight+underside+sun*masking)*variation*(.574+.497*mix(steppe.w,faults.w,broken));
  return uplandAir(p,d,eye,color);
}
fn distant(p:vec3f,n:vec3f,albedo:vec3f,eye:vec3f,d:f32,leaf:bool)->vec3f{
  let canopy=select(.0,1.,leaf);
  let projected=(f.valleySun*vec4f(p+n*.795+f.sun.xyz*1.29,1.)).xyz;
  let vis=valleyVisibility(projected,.57)*sunThroughCloud(p);
  let nl=saturate(dot(n,f.sun.xyz)+.081*canopy);
  let bounced=vec3f(.194,.278,.421)*(.527+.365*n.y);
  let through=(.02+.319*pow(saturate(-dot(eye,f.sun.xyz)),4.))*canopy;
  let sun=sunColor()*((vis*nl+through*(.18+.82*vis))/PI);
  let variation=noise(p.xz*.387+p.y*vec2f(-.51,.41));
  let flecks=noise(p.xz*.875+p.y*vec2f(.438,.396));
  let light=bounced+sun*(.54+.324*variation+.177*flecks);
  let chalk=mix(vec3f(.51,.496,.454),vec3f(.273,.291,.29),smoothstep(.82,.97,n.y));
  let pigment=select(chalk*(.696+.55*variation),vec3f(.626,.657,.712)*(.41+.696*variation+.51*flecks),leaf);
  return uplandAir(p,d,eye,light*albedo*pigment);
}
// Average density of a stratified atmosphere along a sloping path. Use
// the limit for a horizontal ray to avoid an unstable subtraction.
fn columnDepth(base:f32,top:f32,scale:f32)->f32{
  let floorH=min(base,top);
  let span=abs(base-top)*scale;
  let average=select((1.-exp(-span))/max(.0001,span),1.-.5*span,span<.003);
  return exp(-floorH*scale)*average;
}

fn uplandAir(p:vec3f,d:f32,eye:vec3f,color:vec3f)->vec3f{
  let cosine=-dot(eye,f.sun.xyz);
  let mu=saturate(cosine);
  let start=min(d,mix(.0,AIR_END,select(.0,saturate(f.air.y),f.screen.z==1.)));
  if(start>=d){
    let limit=smoothstep(6320.,7234.,length(p.xz))*(1.-smoothstep(0.,.104,-eye.y));
    if(limit>.001){return mix(color,skyColor(-eye),limit);}
    return color;
  }
  // In the planar reflection the entire path is still analytic.
  let path=d-start;
  let origin=f.eye.xyz-eye*start;
  let base=max(0.,origin.y);
  let top=max(0.,p.y);
  let low=columnDepth(base,top,.0237);
  let high=columnDepth(base,top,.00426);
  let beam=pow(mu,5.);
  // The valley is radially compressed. Along long rays the cross
  // section of air represented by the last kilometre is greater than
  // that represented by the first kilometre past the lake.
  let far=smoothstep(874.,6774.,d);
  let highSun=f.sun.y>.6;
  let molecules=vec3f(.000049,.000069,.000101)*path*(.781+.74*far)*select(1.,1.14,highSun);
  let ochre=vec3f(1.,.967,.917)*(.000072+.000213*far)*high*path;
  let weather=vec2f(.77,.47)*f.eye.w;
  let humid=low*path*.000308;
  var coverage=0.;
  var pooling=0.;
  var amount=0.;
  // Sun cut off by an intervening spur lights much less suspended
  // dust than the next sightline through an open gap in the hills.
  // Use the same world shadow as the rocks, sampled at six depths.
  for(var i=0u;i<6u;i++){
    let u=(f32(i)+.5)*.166666667;
    let volumePoint=mix(origin,p,u);
    let q=(f.valleySun*vec4f(volumePoint,1.)).xyz;
    let lit=textureSampleCompareLevel(fixedSun,lightFilter,ndcToUv(q.xy),1,q.z-.00009);
    let w=(volumePoint.xz-weather)*vec2f(.00177,.00337)+volumePoint.y*vec2f(.0064,-.0168);
    let water=noise(w);
    let fleck=noise(w.yx*3.52+water*1.19);
    let moist=smoothstep(.318,.746,.649*water+.351*fleck);
    let h=exp(-max(0.,volumePoint.y)*.0162);
    pooling+=moist*h;
    amount+=h;
    coverage+=(.71+.29*moist)*lit*sunThroughCloud(volumePoint);
  }
  let lit=coverage*.196;
  let moisture=humid*(.258+1.533*pooling/max(.263,amount));
  let blue=vec3f(.24,.404,.677)*(.829+.27*cosine*cosine);
  let pale=select(vec3f(.24,.313,.421),vec3f(.324,.411,.532),highSun)+
    select(vec3f(.907,.553,.313),vec3f(.822,.766,.651),highSun)*(beam*.618+1.192*pow(mu,15.));
  let steam=vec3f(.457,.53,.591)+vec3f(1.,.751,.481)*(.587*beam+1.169*pow(mu,14.));
  let haze=pale*(.621+.382*lit);
  let mist=steam*(.632+.373*lit);
  let extinction=molecules+ochre+vec3f(moisture);
  let emission=blue*molecules+ochre*haze+moisture*mist;
  let trans=exp(-extinction);
  let scatter=emission/max(extinction,vec3f(.00001));
  let light=mix(scatter,color,trans);
  let edge=smoothstep(6320.,7234.,length(p.xz))*(1.-smoothstep(0.,.104,-eye.y));
  if(edge>.001){return mix(light,skyColor(-eye),edge);}
  return light;
}
fn rampTree(elevation:f32,slope:f32,cloud:f32,grain:f32)->f32{
  let e=elevation+421.*(cloud-.38)+172.*(grain-.41);
  return smoothstep(2300.,2800.,e)*(1.-smoothstep(3683.,4107.,e))*(1.-smoothstep(.21,.47,slope));
}
`,Z2=`// Lime mortar laid over volcanic aggregate. Accumulations and thin
// eroded reaches follow the local perimeter, with world-space grit and
// wide variation in age. A roof is continuous across its triangles.
fn terrado(p:vec3f,n:vec3f,tint:vec3f,rim:vec4f,d:f32,earth:bool,texel:f32,indoor:bool)->Laja{
  let uv=p.xz;
  let width=rim.x+rim.y;
  let depth=rim.z+rim.w;
  let seed=fract(width*.743+depth*.417);
  let axis=vec2f(seed*.273+.163,.428+seed*.266);
  let worn=select(.13,.58,earth);
  let scale=texel*1024.;
  let level=log2(max(.139,scale));
  let plain=uv*vec2f(.342,-.342)+axis;
  let stucco=textureSampleLevel(atlas,repeatTex,plain,1,level-1.548);
  let face=textureSampleLevel(surface,repeatTex,plain,1,level-1.548);
  let chalk=textureSampleLevel(atlas,repeatTex,uv*.116+axis,8,level-3.1).g*14.;
  let damp=textureSampleLevel(atlas,repeatTex,spin(uv,.327)*.384,33,level-1.42).g*14.;
  let grit=textureSampleLevel(atlas,repeatTex,spin(uv,-.133)*.624,29,level-.68);
  let aggregate=textureSampleLevel(surface,repeatTex,spin(uv,-.133)*.624,12,level-.68);
  let rock=textureSampleLevel(atlas,repeatTex,uv*.374+axis,34,level-1.42);
  let breakage=textureSampleLevel(surface,repeatTex,uv*.374+axis,17,level-1.42);
  let relief=textureSampleLevel(atlas,repeatTex,spin(uv,-.7)*.387,32,level-1.37);
  let sand=textureSampleLevel(surface,repeatTex,spin(uv,-.7)*.387,15,level-1.37);
  // An original 5.12 m repeat of hand-pressed lime. These two
  // non-parallel beds meet where patches have worn through. Sample
  // in the plane of the deck so height and hue survive a bank.
  let angle=seed*1.478-.127;
  let bed=textureSampleLevel(surface,repeatTex,spin(uv,angle)*.1953125+axis,34,level-2.44);
  let eroded=smoothstep(.271,.731,bed.b+.127*worn);
  let stain=noise(spin(uv,.83)*.377+axis*3.4);
  let repair=smoothstep(.361,.438,.59*stain+.21*bed.b+.251*grit.r+.093*chalk);
  let edge=min(rim.xz,rim.yw);
  let rimDistance=min(edge.x,edge.y);
  let dampEdge=rimDistance+.093*(.704-bed.a)+.067*(damp-.55);
  let cavity=1.-smoothstep(.016,.612,dampEdge);
  let lip=1.-smoothstep(.051,.209,dampEdge);
  let mixPatch=noise(uv*.734+axis);
  let shade=textureSampleLevel(atlas,repeatTex,spin(uv,-.533)*.176+axis,8,level-2.51).r*17.;
  let trail=(1.-smoothstep(.177,1.02,abs(edge.y-.962+.277*(mixPatch-.4))))*smoothstep(.16,.812,edge.x);
  let salt=smoothstep(.832,1.22,.458*damp+.31*shade+.358*chalk+.178*cavity);
  // Patches of intact light burnish. Weather eats into the rougher
  // bed, exposing a grey red cast where the thin plaster has gone.
  let condition=.276*shade+.221*damp+.338*chalk+.376*mixPatch+.398*grit.g;
  let missing=smoothstep(1.013,1.243,condition+lip*.111+worn*.24-.082*trail);
  let bruise=1.-smoothstep(.015,.043,rock.g+.034*(grit.r-.29));
  let coarse=clamp(.102+.611*missing+.206*cavity-.146*trail+.529*eroded+.117*repair,.05,.984);
  let hue=.951*select(vec3f(1.319,1.276,1.218),vec3f(1.119,.994,.994),earth);
  let lime=(.872*stucco.rgb+vec3f(.183,.171,.166))*hue;
  let compact=relief.rgb*vec3f(1.19,1.31,1.79);
  let mineral=grit.rgb*vec3f(1.037,1.134,1.36);
  let earthHue=mix(mineral,compact,.182+.423*worn+.278*missing);
  let clay=mix(lime,earthHue,coarse);
  let drying=clamp(.63+.33*chalk+.23*shade,.57,1.27);
  let polishing=.17*trail-.095*cavity+.146*salt;
  let crest=1.-smoothstep(.002,.074,rimDistance);
  let fracture=bruise*clamp(.54+coarse+.17*chalk-.12*damp,.281,1.);
  let crack=.28*fracture*(1.-smoothstep(18.,37.,d));
  let mending=mix(vec3f(1.111,1.104,1.089),vec3f(.887,.919,.951),repair);
  let sweep=clamp(.121+bed.a*1.334-.178*eroded,.263,1.276);
  // A coarse patch can span half a house, with wet material left just
  // inside the drain edge. The large strokes survive in the aerial view.
  let run=noise(vec2f(.717*edge.x+.173*mixPatch,edge.y*.27+seed*8.71));
  let slope=mix(edge.x,edge.y,seed);
  let pool=smoothstep(.446,.732,.324*run+.372*stain+.187*bed.b+.46*cavity-.046*slope);
  let flood=smoothstep(.598,.742,.569*mixPatch+.349*stain+.12*shade+.13*coarse);
  let shell=mix(vec3f(.811,.831,.798),vec3f(1.116,1.086,1.052),flood);
  let wet=mix(vec3f(1.),vec3f(.449,.454,.397),pool);
  let color=tint*mending*sweep*(clay*(drying+polishing-crack)+vec3f(.014,.013,.011)*salt)*(1.-.31*lip)*shell*wet;
  // Sample normal maps in their own frames before combining slopes.
  let base=(face.xy-.5)*vec2f(2.,-2.);
  let stones=spin((aggregate.xy-.5)*2.,.133);
  let rough=spin((sand.xy-.5)*2.,.7);
  let chips=breakage.xy*2.-1.;
  let floatLines=spin((bed.xy-.5)*.547,-angle);
  let reliefNormal=mix(base*.54,.318*stones+.397*rough,.064+coarse*.885)+chips*(.063+.32*fracture)+floatLines*1.21;
  let normal=unit(n+vec3f(reliefNormal.x,.057,reliefNormal.y));
  let ao=mix(.89,1.,mix(face.a,aggregate.a,coarse))*(1.-.182*cavity-.126*crest-.127*crack);
  let matte=clamp(.619+.227*coarse+.035*salt-.063*trail+.079*fracture+.047*eroded,.526,.96);
  if(indoor){
    // Dry burnished stucco. Foot traffic exposes the shell, leaves
    // wide trowel ridges on the margins and grinds fine dust into pits.
    let bedHue=mix(lime,clay,.243+.381*coarse);
    let rub=.07*trail+.042*salt-.126*lip-.206*cavity;
    let chalky=(.833+.151*mixPatch+.132*stain+rub)*mix(1.,sweep,.522);
    let old=tint*mending*bedHue*chalky*vec3f(1.018,1.124,1.211);
    let slopeIndoor=mix(.587,.824,coarse)-.058*trail;
    return Laja(old,unit(mix(n,normal,.633)),ao,slopeIndoor);
  }
  return Laja(color,normal,ao,matte);
}

// Thin whitewash, its finish coat, and the rough bed below. Carry the
// streaks in world space across the joints of a bay. A second sloping,
// coarse layer varies the extent of the repairs from house to house.
fn wallCoat(p:vec3f,n:vec3f,rim:vec4f,albedo:vec3f,relief:vec3f,level:f32)->Laja{
  let side=abs(n.x)>abs(n.z);
  let axis=select(vec3f(1.,0.,0.),vec3f(0.,0.,1.),side);
  let depth=select(p.z,p.x,side);
  let along=dot(axis,p);
  let face=vec2f(along,-p.y);
  let offset=vec2f(.037,-.041)*depth;
  let uv=face*.244140625+offset;
  let bed=textureSampleLevel(surface,repeatTex,uv,36,level-.181);
  let patchUv=spin(face,.416)*.161-offset;
  let coat=textureSampleLevel(surface,repeatTex,patchUv,34,level-.837);
  let base=1.-smoothstep(.0,.764,rim.z);
  let upper=1.-smoothstep(.032,.881,rim.w);
  let join=1.-smoothstep(.016,.379,min(rim.x,rim.y));
  let thickness=smoothstep(.27,.47,rim.z+rim.w);
  let stress=.146*base+.126*join+.057*upper;
  let damage=bed.b+.163*coat.b+stress;
  let scrape=smoothstep(.379,.564,damage);
  let flake=smoothstep(.491,.649,damage);
  let skim=smoothstep(.549,.642,coat.a+.237*bed.b-.279*coat.b);
  let warmth=vec3f(1.093,1.028,.943);
  let fresh=mix(vec3f(1.),warmth,1.-skim)*mix(.871,1.105,skim);
  // The repaired patches take the original house pigment. Lime
  // surrounding a small chip collects a pale rim of efflorescence.
  let salt=.217*scrape*(1.-flake);
  // Infrequent dark runnels start under a lip. The wide and narrow
  // streaks meander together, thinning where drops soak into the bed.
  // Keep the seed in the plane of the wall across the lintel and sill.
  let runAxis=along+.054*noise(face*vec2f(1.221,2.814))+.023*coat.b;
  let waterLine=noise(vec2f(runAxis*2.453,depth*.411));
  let fine=1.-smoothstep(1.49,3.98,level);
  let lines=noise(vec2f(runAxis*17.163+depth*.121,p.y*.659));
  let seams=noise(vec2f(5.49*runAxis,.331*depth+.474*p.y));
  let hair=noise(vec2f(43.21*runAxis,1.126*p.y+.152*depth));
  let track=.421*waterLine+.337*seams+.291*lines+.132*fine*(hair-.5);
  let high=1.-smoothstep(.057,.771+1.038*lines,rim.w+.141*(.61-coat.a)+.071*bed.b);
  let wash=smoothstep(.536,.932,track+.11*bed.b)*high;
  let chalkLine=high*smoothstep(.611,.782,track)*(1.-smoothstep(.768,.885,track));
  let damp=1.-.134*base-.263*join*base-.106*upper;
  let colour=albedo*fresh*clamp((bed.a-.702)*1.271+1.081+salt,.319,1.327);
  let clay=albedo*vec3f(.793,.525,.324)*(.479+.796*coat.a);
  let pigment=mix(colour,clay,flake*.89)*mix(.986,damp,thickness);
  let iron=mix(vec3f(.42,.331,.273),vec3f(.651,.561,.476),waterLine);
  let bead=wash*mix(.879,1.62,upper);
  let edge=mix(.764,1.,smoothstep(.012,.206,rim.w+.043*(lines-.531)));
  // Mineral paint beneath the eave. Follow a real wall bay so the
  // ruled lines meet across triangles. Local repairs cut the dye away.
  let top=p.y+rim.w;
  let dye=noise(vec2f(.74*depth,top*2.068));
  let room=smoothstep(1.247,1.87,rim.z+rim.w)*smoothstep(.821,1.71,rim.x+rim.y);
  let pick=smoothstep(.534,.696,dye)*room*(1.-.894*flake);
  let border=rim.w+.018*(coat.b-.384)+.023*(lines-.496);
  let pen=clamp(.00295*exp2(level),.006,.081);
  let thick=1.-smoothstep(.123-pen,.123+pen,abs(border-.267));
  let thin=1.-smoothstep(.019-pen,.019+pen,abs(border-.459));
  let line=clamp(thick+.971*thin,0.,1.)*(1.-smoothstep(.051,.109,pen));
  let hue=mix(vec3f(.597,.127,.079),vec3f(.078,.331,.355),smoothstep(.716,.764,dye));
  let painted=mix(pigment,pigment*hue+.009*chalkLine,pick*line*.86);
  let flash=smoothstep(.771,.943,coat.a+.341*bed.b+.127*coat.b);
  let aged=mix(painted,painted*vec3f(.781,.657,.521),.497*flash*(1.-skim));
  let value=aged*mix(vec3f(1.),iron,clamp(bead,0.,1.))*(edge+.138*chalkLine);
  let lean=(bed.xy-.5)*(1.616+.521*flake)+spin(coat.xy-.5,-.416)*.524;
  let normal=unit(mix(relief,n,.359)+axis*lean.x-vec3f(0.,lean.y,0.));
  let cavity=1.-.167*flake-.091*scrape-.221*(1.-smoothstep(.154,.656,bed.a))-.084*wash;
  return Laja(value,normal,cavity,.746+.131*scrape+.082*flake-.079*skim-.114*wash);
}

// Work yards and paths on reclaimed lake soil. The plan carries real
// traffic, roots and foundations in a shared projection. Use it at city
// scale too, so a whole street stays legible in the first descending bank.
fn gardenPath(p:vec3f,tint:vec3f,span:f32)->Laja{
  let loc=p.xz;
  let lod=log2(max(.13,span*1024.));
  let earthUv=spin(loc,.327)*.146;
  let gravelUv=spin(loc,-.794)*.309;
  let loamUv=spin(loc,.118)*.191;
  let plantUv=spin(loc,-.213)*.47;
  let earth=textureSampleLevel(atlas,repeatTex,earthUv,6,lod-2.84).rgb;
  let shell=textureSampleLevel(atlas,repeatTex,gravelUv,29,lod-1.725).rgb;
  let loam=textureSampleLevel(atlas,repeatTex,loamUv,32,lod-2.407).rgb;
  let green=textureSampleLevel(atlas,repeatTex,plantUv,7,lod-1.193).rgb;
  let mortar=textureSampleLevel(surface,repeatTex,earthUv,6,lod-2.84);
  let pebble=textureSampleLevel(surface,repeatTex,gravelUv,12,lod-1.725);
  let silt=textureSampleLevel(surface,repeatTex,loamUv,15,lod-2.407);
  let fine=textureSampleLevel(atlas,repeatTex,loc*.621+1.179,8,lod-.747).rg;
  let flake=(fine.x+fine.y)*8.8-1.;
  let grain=earth.r+loam.r*.71+shell.r*.47-.753;
  let colony=noise(spin(loc,-.793)*1.31+.136*grain)-.5;
  let bunch=noise(loc*.391+vec2f(5.91,.19)+.204*colony)-.5+.38*colony;
  let mottle=noise(spin(loc,.241)*.102+.397*bunch);
  let ash=noise(loc*.041+vec2f(-4.34,.331));
  let scuff=vec2f(flake*.144+grain*.271,grain*.235-flake*.09);
  let tread=vec2f(bunch,mottle-.5)*.657+scuff;
  let site=textureSampleLevel(districtUse,bilinear,(loc+tread)/1408.+.5,0.);
  let sill=textureSampleLevel(districtUse,bilinear,(loc+.423*scuff)/1408.+.5,0.);
  let traffic=smoothstep(.117,.789,site.b-.376*grain+.13*flake+.413*bunch);
  let track=smoothstep(.347,.969,.739*site.b+.271*sill.b-.369*grain+.134*flake);
  let bed=1.-smoothstep(1.392,1.567,p.y)+smoothstep(1.657,1.706,p.y);
  let roots=max(site.g,sill.g*.78);
  let foot=saturate(.891*sill.r+.164*site.a-.679*track);
  let moisture=.447*roots+.358*foot+.263*bed+.149*(1.-traffic);
  let bloom=mottle*.569+.18*ash+.389*bunch+moisture+.266*flake+.38*(green.g-.217)+.097*colony;
  let sprout=smoothstep(.592,.709,bloom-.687*traffic-.124*bed);
  let edge=smoothstep(.718,.979,bloom-.67*traffic+.081*grain);
  let dark=smoothstep(.317,.97,.32*ash+.462*moisture+.49*mottle+.197*bunch-.56*traffic);
  let coarse=smoothstep(.292,.613,mottle*.43+.26*ash+.286*foot-.321*track+.285*flake-.514*grain);
  let shellBed=shell*vec3f(.883,.891,1.054);
  let dust=earth*vec3f(.68,.967,1.584);
  let hard=mix(dust,shellBed,.263+.391*coarse);
  let age=mix(vec3f(.866,.874,.939),vec3f(1.138,1.056,1.021),ash);
  let salt=mix(vec3f(.74,.777,.831),vec3f(1.04,1.02,.96),.577*track+.423*mottle);
  let dry=mix(hard*salt*vec3f(.976,.866,.712),hard*vec3f(1.056,.938,.774),track);
  let soil=loam*vec3f(.613,.652,.762);
  let clay=mix(dry,soil,saturate(.151+.694*dark+.34*foot-.17*track+.204*bed));
  let shoots=green*mix(vec3f(.353,.481,.299),vec3f(.139,.304,.18),edge);
  let grass=shoots*(.581+.526*mottle+.267*flake+.179*colony);
  let colour=mix(clay,grass,sprout*.916);
  let hue=mix(vec3f(1.),tint*vec3f(1.491,1.864,2.17),.537);
  let lane=.921+.246*bunch+.267*colony+.294*(ash-.5)+.217*flake;
  let stain=lane*(1.-.371*foot*foot-.262*roots)+.147*grain;
  let albedo=colour*age*hue*stain;
  let grit=spin((pebble.xy-.5)*2.,.794);
  let dustSlope=spin((mortar.xy-.5)*1.81,-.327);
  let soilSlope=spin((silt.xy-.5)*2.,-.118);
  let worn=mix(dustSlope,mix(grit,soilSlope,dark),.444+.443*coarse);
  let leaf=spin(vec2f(green.r-.317,green.g-.231)*1.144,.213);
  let slope=worn*(1.-.453*traffic)+leaf*sprout;
  let direction=unit(vec3f(slope.x,1.,slope.y));
  let shade=mix(mortar.a,pebble.a,coarse)*(.96-.267*foot-.143*edge)+.037;
  let rough=clamp(.867+.056*coarse-.147*track-.276*dark+.09*sprout,.48,.972);
  return Laja(albedo,direction,shade,rough);
}
`,J2=`// Four different 2.16 m beds of hand-set andesite. A continuous
// field follows the survey, then addresses one course at a time.
// All gradients are local to the chosen bed, even at an atlas join.
struct Laja {colour:vec3f, direction:vec3f, cavity:f32, roughness:f32}
fn stoneDepth(uv:vec2f,level:f32)->f32{
  return textureSampleLevel(atlas,repeatTex,uv,43,level).a;
}
fn intersectPaving(plane:vec2f,sight:vec2f,lod:f32)->vec2f{
  // March in material depth. A signed crossing locates both the chip
  // and the polished bed without a displacement at normal incidence.
  let steps=6.;
  let ray=sight/steps;
  let start=plane+.2*sight;
  var p=start;
  var miss=1.-stoneDepth(start,lod);
  var u=1.;
  for(var k=0u;k<6u;k++){
    u-=1./steps;
    p-=ray;
    let distanceToRock=u-stoneDepth(p,lod);
    if(distanceToRock<=0.){
      return p+ray*saturate(-distanceToRock/max(.0001,miss-distanceToRock));
    }
    miss=distanceToRock;
  }
  return p;
}
fn pavers(w:vec3f,eye:vec3f,d:f32,dx:vec2f,dy:vec2f,tint:vec3f)->Laja{
  let location=w.xz;
  let central=1.-smoothstep(108.,110.,max(abs(w.x),abs(w.z)));
  let shelf=smoothstep(1.8,2.16,w.y);
  let civic=max(central,shelf);
  let upright=abs(w.x)>117. && abs(w.z)<13.;
  let z=select(location,vec2f(location.y,-location.x),upright);
  let repeat=1./8.64;
  let du=select(dx,vec2f(dx.y,-dx.x),upright)*repeat;
  let dv=select(dy,vec2f(dy.y,-dy.x),upright)*repeat;
  let soft=smoothstep(14.,193.,d);
  let settle=noise(z*.099+2.161);
  let drift=noise(z*.236);
  let lowBand=2.83*settle+1.713*drift-2.27;
  // Keep the domain monotone in both directions. A bend cannot
  // reverse the courses, even at the junction with a raised terrace.
  let a=noise(z*.19+.277)-.5;
  let b=noise(z*.151-1.14)-.5;
  let ripple=noise(z*1.14-.88)-.5;
  let warp=z+vec2f(.417*a+.317*drift-.25,.44*b+.301*settle-.221)+vec2f(.039,-.051)*ripple;
  let lane=warp.y*(4.*repeat);
  let lot=traits(floor(lane)+16003.);
  let bed=floor((.5+.49999*lot.x)*4.);
  let pitchX=select(-1.,1.,lot.z>0.)*(1.+.194*lot.y);
  let pitchY=select(-1.,1.,lot.w>0.);
  let directionScale=vec2f(pitchX,pitchY);
  let mapX=warp.x*(repeat*pitchX)+lot.w;
  let mapY=(bed+.5+(fract(lane)-.5)*pitchY)*.25;
  let plane=vec2f(mapX,mapY);
  let border=min(fract(lane),1.-fract(lane))*2.16;
  var uv=plane;
  let lod=clamp(log2(max(.1,min(length(du),length(dv))*1536.)),0.,9.);
  let relief=(1.-smoothstep(4.3,10.5,d))*f.paving.y;
  if(relief>.001){
    let ray=select(eye.xz,vec2f(eye.z,-eye.x),upright);
    let slope=ray/max(.155,abs(eye.y));
    let distanceToBed=smoothstep(.008,.033+.026*abs(slope.y),border);
    let signal=intersectPaving(plane,.025*repeat*slope*directionScale*distanceToBed,lod);
    uv=mix(plane,signal,relief);
  }
  let painted=textureSampleGrad(atlas,repeatTex,uv,43,du*directionScale,dv*directionScale);
  let shape=textureSampleGrad(surface,repeatTex,uv,26,du*directionScale,dv*directionScale);
  let height=painted.a;
  // A deep joint at the edge of a patch is packed with the same
  // mineral dust on both sides. Fade out high mip levels before the
  // neighbouring (unrelated) atlas band swamps the sampled stone.
  let continuity=1.-smoothstep(.0,.082,border);
  let traces=1.-.716*continuity;
  let weight=(1.-smoothstep(4.3,7.9,lod))*traces;
  let tight=1.-smoothstep(.21,.724,height);
  let q=vec2f(.887*z.x-.463*z.y,.463*z.x+.887*z.y);
  // Offset the granular bed against the andesite. The broad shape
  // of a run of worn stone never repeats with the larger pebbles.
  let path=q*.1867+vec2f(.113*a-.069*drift,.17*b+.081*settle);
  // At a grazing angle the horizontal extent in the quarry atlas
  // can be nearly constant as the vertical extent grows without bound.
  // Filtering on the smaller axis makes the dust crawl in a low turn.
  let twist=mat2x2f(.887,.463,-.463,.887)*(.1867/repeat);
  let bedX=twist*du;let bedY=twist*dv;
  let residue=textureSampleGrad(atlas,repeatTex,path,8,bedX*1.24,bedY*1.24).g*14.81;
  let fine=textureSampleGrad(atlas,repeatTex,path*2.247+.317,8,bedX*2.71,bedY*2.71).x*13.9;
  let site=textureSampleLevel(districtUse,bilinear,(location+.29*vec2f(fine-.83,residue-.743))/1408.+.5,0.);
  let trail=site.z;
  let pitch=site.w*(1.-shelf);
  let market=pitch*(1.-.513*trail);
  let dirt=max(site.r,site.g)*(1.-shelf);
  let coast=textureSampleLevel(banks,bilinear,location/6144.+.5,0.).x;
  let shore=smoothstep(.006,.099,coast)*(1.-shelf);
  let jitter=.58*(residue-.75)+.31*(fine-.72);
  let dry=.565-.46*civic+.116*lowBand;
  let erosion=saturate(.21+.418*market+.23*jitter+.185*lowBand+.527*dirt+.175*shore);
  var stones=painted.rgb;
  let powder=vec3f(.952,.897,.784)*max(vec3f(.5),sqrt(tint));
  let hue=mix(vec3f(1.132,1.031,.825),vec3f(1.148,1.064,.913),civic);
  let body=mix(.81,.39,soft)*(1.-.277*erosion)*mix(.45,1.,weight);
  stones=mix(vec3f(.361,.316,.286),stones,body);
  let pigment=mix(vec3f(.911,.875,.813),hue,1.-.43*erosion);
  var albedo=stones*powder*pigment;
  var slope=(shape.xy-.5)*2.*directionScale*weight;
  if(upright){slope=vec2f(-slope.y,slope.x);}
  var ao=mix(.99,shape.w,weight);
  var rough=clamp(shape.b+.047*erosion+.011*lowBand-.082*trail+.086,.371,.963);
  if(d<181.){
    // Break up the quarry colour and cover the weathered andesite with
    // compacted dust, lake silt and coarser stone near stalls and trees.
    // The fine mineral domains are rotated and have different scales
    // to the slab itself. Transport both axes of the footprint into
    // each of those frames before filtering. Convert the variance of
    // unresolved submillimetre flakes to roughness at long range.
    let footprint=sqrt(max(.000001,length(dx)*length(dy)));
    let cover=smoothstep(.0018,.0214,footprint);
    // Use the larger of the camera footprint and the diffusion
    // length through the top scattering layer. There is still a
    // coherent highlight from the outer facets at full resolution.
    let radius=.0195;
    let migration=radius/max(.0037,footprint);
    let aperture=sqrt(square(1.193+.522*cover)+migration*migration);
    let lens=mat2x2f(.887,.463,-.463,.887)*(.1867*aperture/repeat);
    let sandy=textureSampleGrad(atlas,repeatTex,path,32,lens*du,lens*dv);
    let grit=textureSampleGrad(surface,repeatTex,path,15,lens*du,lens*dv);
    let sandScale=.276*aperture/repeat;
    let mud=textureSampleGrad(atlas,repeatTex,z*.276,33,du*sandScale,dv*sandScale);
    let worn=textureSampleGrad(surface,repeatTex,z*.276,16,du*sandScale,dv*sandScale);
    let flakes=(.681/repeat)*sqrt(2.25+square(.009/max(.003,footprint)));
    let scoria=textureSampleGrad(atlas,repeatTex,z*.681,34,du*flakes,dv*flakes);
    let quartz=textureSampleGrad(surface,repeatTex,z*.681,17,du*flakes,dv*flakes);
    let crystalline=clamp(scoria.r*15.2+.395,.42,1.82);
    let lightStone=saturate(erosion*.713+.387*(1.-coast));
    let mixed=clamp((.483+jitter)*.46+.25*lowBand+.81*erosion+.513*sandy.r,.0,1.);
    let grains=smoothstep(.33,.91,mixed-.351*trail);
    let packed=mud.rgb*vec3f(1.52,1.658,1.801);
    // Dust adheres to both sides of a loose grain. The brightest
    // flecks are much more diffuse than the exposed stone face.
    let mean=mix(vec3f(.291,.212,.143),packed,.381);
    let glint=smoothstep(.29,.713,sandy.r);
    let aggregate=mix(sandy.rgb*vec3f(1.039,1.057,1.067),mean,.071+.389*glint);
    let sand=mix(packed,aggregate,.211+.674*grains);
    let slopeSilt=vec2f(worn.x-.5,.5-worn.y);
    let slopeGrit=vec2f(grit.x-.5,.5-grit.y);
    let rotated=vec2f(.887*slopeGrit.x+.463*slopeGrit.y,-.463*slopeGrit.x+.887*slopeGrit.y);
    var ground=mix(slopeSilt*.613,rotated,grains)*1.377;
    var fleck=vec2f(quartz.x-.5,.5-quartz.y);
    if(upright){ground=vec2f(-ground.y,ground.x);fleck=vec2f(-fleck.y,fleck.x);}
    let polish=saturate(trail+.672*central);
    let clean=smoothstep(.175,.887,1.-.65*dirt+.472*jitter-.105*lowBand);
    let leave=.837*dry+.162*erosion+.338*dirt+.107*(1.-polish)+.231*tight+.093*continuity;
    // Powder lies in the incisions. After abrasion the top facets
    // of the andesite can show through a continuous bed of dust.
    let scuffed=trail*(1.-shelf);
    let exposure=.092*scuffed*(.657+.49*lowBand)*clean;
    let chaff=market*(.436+.321*jitter+.291*tight+.417*(sandy.r-.31));
    let smear=.103*ripple+.178*(drift-.441)+.091*(grit.a-.816);
    let heap=leave+.362*jitter+.375*(sandy.r-.29)+.103*lowBand+chaff-exposure+smear;
    let sediment=saturate(smoothstep(.284,.764,heap)*f.paving.z)*(1.-smoothstep(133.,181.,d));
    let cracks=1.-.119*(1.-smoothstep(.0,.35,height));
    let abrasion=mix(.679,1.,saturate(.647*polish+.493*(1.-dirt)));
    let speckle=.754+.229*crystalline+.102*(fine-.68);
    albedo*=speckle*cracks*abrasion;
    let soil=sand*(.88+.177*jitter+.11*lightStone);
    let diffuseBed=mix(vec3f(.282,.222,.167),soil,.943-.084*cover);
    let dust=mix(diffuseBed,diffuseBed*vec3f(.821,.727,.619),market);
    albedo=mix(albedo,dust,sediment);
    let grind=smoothstep(.431,.913,scuffed+.481*jitter-.128*lowBand);
    let stain=smoothstep(.32,.757,1.12*erosion+.19*lowBand-.372*jitter+.151*ripple);
    let dragged=stain*smoothstep(.174,.838,market+.514*dirt+.261*shore+.302*tight);
    albedo*=mix(vec3f(1.),vec3f(.733,.684,.517),dragged);
    albedo*=1.+.102*grind*(1.-sediment);
    albedo*=1.-market*(.153+.126*jitter);
    let flakeEnergy=dot(fleck,fleck)+sediment*dot(ground,ground);
    let aggregateRoughness=cover*min(.14,flakeEnergy*1.16);
    slope=mix(slope*.89+fleck*(.938-.333*cover),ground*(1.-.238*cover),sediment*.845);
    ao=mix(mix(ao,1.,.26),grit.a*(.82+.18*worn.a),sediment);
    rough=min(.982,mix(rough,.886-.136*polish+.077*grains,sediment)-.109*grind*clean+aggregateRoughness);
  }
  // Water drains to the hollow side of a patch. Loose powder
  // absorbs the edges. An occasional thin wet film stays reflective.
  let basin=.334*(1.-height)+.151*ripple+.107*drift;
  let spill=market*smoothstep(.334,.859,dirt+.169*lowBand-.293*jitter+basin);
  let locus=.296*shore+.68*spill+.214*dirt+.115*lowBand-.088*trail;
  let wash=saturate(locus)*f.paving.w;
  let slick=smoothstep(.473,.71,locus+basin-.171)*f.paving.w*(1.-smoothstep(27.,56.,d));
  slope*=1.-.881*slick;
  let crust=clamp(.957+.063*lowBand+.129*jitter,.641,1.184);
  albedo*=crust*(1.-.578*wash);
  albedo*=mix(vec3f(1.),vec3f(.742,.856,.627),site.g);
  rough=mix(mix(rough,.317,wash),.134,slick);
  ao*=1.-.36*pow(dirt,5.);
  // Optional city-wide plan, selected at upload. Silt gathers on
  // top. The pigment is lost first from the high parts of the stone.
  if(f.paving.x>1.5 && central>.001 && abs(w.y-1.6)<.026){
    let veins=.024*vec2f(ripple,jitter)+.041*vec2f(fine-.71,residue-.73);
    let uvPlan=(location+veins)/224.+.5;
    let paint=textureSampleGrad(atlas,repeatTex,uvPlan,i32(f.paving.x),dx/224.,dy/224.).rgb;
    let flecks=smoothstep(.527,.797,height+.66*jitter+.271*ripple+.17*lowBand);
    let polish=1.-.56*flecks-.153*erosion-.241*wash;
    let mineral=mix(vec3f(1.),paint,central*clamp(.189+polish,.18,.919));
    let ink=1.-dot(mineral,vec3f(.23,.68,.09));
    albedo*=mineral;
    rough=clamp(rough-.137*ink,.113,.984);
    ao*=1.-.113*ink;
  }
  let surfaceNormal=unit(vec3f(slope.x,1.,slope.y));
  return Laja(albedo,surfaceNormal,ao,rough);
}
`,Q2=`// Only thin the intervening foliage in the chase view. Keep the limb,
// the falling leaves and everything on the far side of the bird intact.
// Use a material-space threshold so strands move with their parent spray.
fn inTheWay(v:VS,d:f32)->bool{
  if(f.screen.z!=1.||f.chase.x==0.||d>13.){return false;}
  let id=v.flags.x;
  if(id!=16u&&!canopyMaterial(id)&&id!=15u){return false;}
  let boom=f.eagle.xyz-f.eye.xyz;
  let rel=v.p-f.eye.xyz;
  let len=max(.01,length(boom));
  let depth=dot(rel,boom)/len;
  if(depth>len+.29){return false;}
  let side=rel-boom*(depth/len);
  let along=depth/len;
  let opening=.432+.736*along;
  let border=length(side)+1.77*max(0.,depth-len+.22);
  let spray=noise(v.uv*vec2f(19.7,26.1));
  return border<opening*(.736+.641*spray);
}
// Evaluate coverage independently of the expensive material response.
// The same rules, including stochastic sample positions, are used for
// alpha-tested single-pass and split depth/lighting draws.
fn selvage(uv:vec2f,d:f32)->f32{
  let u=uv.x-2.;
  let curve=vec2f(u*6.,uv.y*211.+sin(27.*uv.y+4.38*u));
  let offset=noise(curve*vec2f(1.,.257))*.024+noise(curve)*.033;
  let growth=smoothstep(.009,.066,u-offset);
  let far=smoothstep(2.45,8.,d);
  return mix(growth,smoothstep(.009,.063,u-offset*.536),far);
}
fn opacity(id:u32,mode:u32,uv:vec2f,d:f32,p:vec2f)->f32{
  if(id==40u){return .182+.211*(1.-smoothstep(251.,1314.,d));}
  if(id==70u){
    // A single texel represents a measured area within one of the
    // orthogonal slices. Preserve the silhouette as that area shrinks.
    return mix(.325,.197,smoothstep(438.,1310.,d))+.074*(ig(p+f.sun.w%16.)-.5);
  }
  if(id==65u){
    // Sparse feathery tips shrink sooner than the broad crowns. Account
    // for the area of the individual blades under the mip filter.
    let reed=uv.y>.667;
    let cut=mix(.405,select(.136,.187,reed),smoothstep(12.,99.,d));
    return cut+.038*(ig(p+f.sun.w%16.)-.5);
  }
  if(id==25u){
    let broad=uv.y<.25||uv.y>.75;
    let minimum=select(.135,.119,broad);
    // Preserve area under the mip filter when a spray becomes smaller
    // than its leaves were in the foreground. Hold a quiet silhouette.
    return mix(.389,minimum,smoothstep(19.,137.,d))+(ig(p+f.sun.w%16.)-.5)*.049;
  }
  if(id==22u&&(uv.x>.5||uv.y>.5)){
    // At portrait distances the individual hairs are resolved. Keep
    // the base of a brow continuous, with a much smaller temporal band
    // than at its subpixel ends. Lash roots have their own threshold.
    let deviation=ig(p+f.sun.w%16.)-.5;
    let far=smoothstep(2.1,7.,d);
    let interior=select(1.-uv.x,uv.x-.5,uv.y<.25);
    let root=1.-smoothstep(.003,.106,interior);
    let lower=mix(.321+.103*root,.254,far);
    return select(lower,.396+.068*far,uv.y>.5)+deviation*(.087+.193*far);
  }
  if(id==21u){
    let cover=1.-smoothstep(5.18,8.73,d);
    let soft=smoothstep(2.48,6.57,d);
    let cut=mix(.418,.513,soft)+(.147+.63*soft)*(ig(p+f.sun.w%16.)-.5);
    return cut/max(.001,cover);
  }
  return select(.42,.31,mode==5u);
}
// Keep the close blades as silhouettes. Reduce edge-on spray cards as
// that real geometry comes into range. No change to the forest shadow,
// the water reflection or geometry beyond the eagle.
fn sprayOpacity(id:u32,mode:u32,uv:vec2f,d:f32,screen:vec2f,p:vec3f,g:vec3f)->f32{
  var cut=opacity(id,mode,uv,d,screen);
  if(mode!=10u||d>15.||id!=25u){return cut;}
  {
    let angle=abs(dot(unit(g),unit(p-f.eye.xyz)));
    let edge=1.-smoothstep(.078,.397,angle);
    let thin=1.-smoothstep(5.6,15.,d);
    // Thin the edge-on interior cards first. At an acute angle an
    // entire branch would otherwise read as one long opaque stripe.
    let group=noise(uv*vec2f(48.,31.));
    cut+=thin*(.115+edge*(.66+.26*group));
    cut+=(1.-smoothstep(1.47,6.93,d))*.653*smoothstep(.36,.817,group);
  }
  if(f.screen.z==1.&&d<7.){
    let line=f.eagle.xyz-f.eye.xyz;
    let u=dot(p-f.eye.xyz,line)/max(.001,dot(line,line));
    let radius=distance(f.eye.xyz+u*line,p);
    let opening=smoothstep(.379,1.035,abs(u-.87)*.872+radius);
    let gap=(1.-opening)*(1.-smoothstep(.763,1.047,u))*smoothstep(.71,2.21,length(line));
    // Thin a branch along its own growing pattern. Pixel-space
    // stippling here would sit on top of the moving bird and water.
    if(u>0.&&gap>.012){
      let group=noise(uv*vec2f(49.,37.));
      cut+=.791*smoothstep(.037,.809,gap+.357*(group-.5));
    }
  }
  return cut;
}
@fragment fn fibreTest(v:VS){checkCoverage(v);}
fn checkCoverage(v:VS){
  let id=v.flags.x;
  let uv=v.uv;
  let d=distance(f.eye.xyz,v.p);
  let span=paintWidth(id,v.flags.y);
  let dx=dpdx(uv)*span;let dy=dpdy(uv)*span;
  let normal=cross(dpdx(v.p),dpdy(v.p));
  if(f.screen.z==2.&&lakeSide(v.p.y)<0.){discard;}
  if(inTheWay(v,d)){discard;}
  if(id==61u){
    let mass=straw(uv,max(abs(dx.x),abs(dy.x))).x*v.rim.x;
    if(mass<.408+.118*ig(v.h.xy+f.sun.w%16.)){discard;}
  }else if(id==52u){
    if(uv.x>1.67&&selvage(uv,d)<ig(v.h.xy+f.sun.w%16.)){discard;}
  }else{
    let layer=select(surfaceLayer(id),25u,id==40u);
    if(layer!=0u){
      let a=textureSampleGrad(atlas,repeatTex,uv,i32(layer),dx,dy).a;
      if(a<sprayOpacity(id,v.flags.y,uv,d,v.h.xy,v.p,normal)){discard;}
    }
  }
}
`,e0=`@group(2) @binding(14) var districtUse:texture_2d<f32>;
var<private> transfer:vec2u;
var<private> interfaces:vec2u;
fn directionCode(n:vec3f,bits:u32)->u32{
  let k=n.xy/max(.00001,dot(abs(n),vec3f(1.)));
  let t=(1.-abs(k.yx))*select(vec2f(-1.),vec2f(1.),k>=vec2f(0.));
  let r=select(t,k,n.z>=0.);
  let q=vec2u(round(saturate(.5*r+.5)*f32((1u<<bits)-1u)));
  return q.x|(q.y<<bits);
}
// Three projections avoid a seam over the lip and spiral. The same
// rough stone runs through the pigments and the worn edges of a carving.
struct CutStone {stone:vec3f,slope:vec3f,pit:f32,matte:f32}
fn carving(p:vec3f,n:vec3f,dx:vec3f,dy:vec3f)->CutStone{
  let power=n*n*n*n;
  let weight=power/max(.0001,dot(power,vec3f(1.)));
  var grain=vec3f(0.);var slope=grain;
  var ao=0.;var rough=0.;
  let scale=.561;
  let xyz=scale*p;
  for(var j=0u;j<3u;j++){
    if(weight[j]<.006){continue;}
    let a=(j+1u)%3u;
    let b=(j+2u)%3u;
    let uv=vec2f(xyz[a],xyz[b]);
    let u=vec2f(dx[a],dx[b])*scale;
    let v=vec2f(dy[a],dy[b])*scale;
    let mat=textureSampleGrad(surface,repeatTex,uv,2,u,v);
    let basalt=textureSampleGrad(atlas,repeatTex,uv,2,u,v).rgb;
    let pores=textureSampleGrad(atlas,repeatTex,uv*1.53,8,u*1.53,v*1.53).rgb;
    let grainPore=clamp(25.*pores.r,.36,1.94);
    grain+=weight[j]*basalt*(.129+.238*grainPore);
    slope[a]+=weight[j]*(mat.x-.5);
    slope[b]-=weight[j]*(mat.y-.5);
    ao+=weight[j]*mat.a;
    rough+=weight[j]*mat.b;
  }
  return CutStone(grain,slope,ao,rough);
}
struct Differentials {footprint:f32,dpX:vec3f,dpY:vec3f,dx:vec2f,dy:vec2f}
fn gradients(v:VS)->Differentials{
  return Differentials(fwidth(v.rim.x),dpdx(v.p),dpdy(v.p),dpdx(v.uv),dpdy(v.uv));
}
// Evaluate texture footprints during rasterisation, before any screen
// space filtering. The forward and split paths share this evaluation and
// the light functions below, including the face and feather models.
struct Coating {
  pigment:vec3f,rough:f32,ao:f32,n:vec3f,perturbed:vec3f,
  b:vec3f,t:vec3f,fibre:vec4f,
}
fn shade(v:VS,g:Differentials)->vec3f{
  let m=materialAt(v,g);
  let family=lightFamily(v.flags.x,v.flags.y&65535u,v.uv);
  if(family==2u){return highlandLight(v,m);}
  if(family==1u){return avianLight(v,m);}
  return townLight(v,m);
}
fn lightFamily(id:u32,mode:u32,uv:vec2f)->u32{
  if(id==30u||id==31u||id==33u||id==39u||id==40u){return 2u;}
  if(id==36u||(mode==1u&&(id==26u||(id==9u&&uv.x<.875))&&f.plumage.x>.0)){return 1u;}
  return 0u;
}
fn mineralCoat(v:VS,g:Differentials,m:Coating,eye:vec3f,d:f32)->Coating{
  let n=m.n;let id=v.flags.x;let dpX=g.dpX;let dpY=g.dpY;
  var rough=m.rough;var pigment=m.pigment;var ao=m.ao;var perturbed=m.perturbed;
  // Submillimetre mineral relief. Measure the shape in world units so
  // lime, puddles and stone have the same physical scale across parcels.
  // The coarse maps stay responsible for the larger cracks and joints.
  let stone=id==2u||id==41u||id==45u||id==73u||id==99u||id==104u||id==115u||id==116u||id==122u;
  let grainMineral=stone||id==1u||id==3u||id==32u||(id>=41u&&id<=46u)||id==54u||id==62u||id==63u||
    (id>=71u&&id<=74u)||id==79u||id==85u||id==86u||id==93u||id==96u||id==97u||
    id==98u||id==102u||id==103u||id==111u||id==113u||id==114u||id==121u;
  if(grainMineral&&d<10.4){
    let weight=1.-smoothstep(4.56,10.4,d);
    let packed=i32(textureNumLayers(surface))-2;
    let side=abs(n.x)>abs(n.z);
    let top=abs(n.y)>.731;
    let A=select(vec3f(1.,0.,0.),vec3f(0.,0.,1.),side&&!top);
    let B=select(vec3f(0.,1.,0.),vec3f(0.,0.,1.),top);
    let basis=transpose(mat2x3f(A,B));
    let q=v.p;
    let rate=1.5625;
    let scale=rate*basis;
    let ux=scale*dpX*.867;
    let uy=scale*dpY*.867;
    let face=scale*q;
    let initial=textureSampleGrad(surface,repeatTex,face,packed,ux,uy);
    var sample=initial;
    if(d<4.69){
      // One local height correction. Limit lateral travel at grazing
      // incidence to prevent a chip crossing an adjoining stone.
      let fade=1.-smoothstep(2.03,4.69,d);
      let ray=(basis*eye)/max(.281,dot(eye,n));
      let hit=face+.005*fade*(initial.b-.561)*ray;
      sample=textureSampleGrad(surface,repeatTex,hit,packed,ux,uy);
    }
    let exposed=smoothstep(.174,.584,rough);
    let grain=weight*(.173+.827*exposed);
    let grit=sample.rg*2.-1.;
    let slope=A*grit.x+B*grit.y;
    let mineral=sample.a-.651;
    let fragment=sample.b-.513;
    let lightRock=select(.89,1.14,stone);
    let pale=smoothstep(.13,.31,mineral);
    let warmth=vec3f(.932,1.,1.068);
    let fleck=vec3f(.622,.511,.395)*.044;
    let treated=pigment*(1.+1.183*mineral+.352*fragment)*mix(vec3f(1.),warmth,pale)+pale*fleck;
    pigment=mix(pigment,max(vec3f(.0),treated),grain*lightRock);
    ao*=1.-.394*grain*smoothstep(.099,.432,-mineral-.319*fragment);
    rough=clamp(rough+grain*(.116*fragment-.179*mineral-.106*pale),.085,.997);
    perturbed=unit(perturbed+(slope-n*dot(n,slope))*(.967*grain*lightRock));
  }
  return Coating(pigment,rough,ao,n,perturbed,m.b,m.t,m.fibre);
}
fn materialAt(v:VS,g:Differentials)->Coating{
  shadowPixel=v.h.xy;
  let id=v.flags.x;let mode=v.flags.y&65535u;
  let ray=f.eye.xyz-v.p;
  let eye=unit(ray);
  let d=length(ray);
  var n=unit(v.n);
  let exposed=dot(n,eye)>=0.;
  if(dot(n,eye)<0. && mode!=5u&&mode!=10u){n=-n;}
  if(id>=71u){return mineralCoat(v,g,cityFinish(v,g,n,eye,d),eye,d);}
  let footprint=g.footprint;
  let dpX=g.dpX;let dpY=g.dpY;
  let span=paintWidth(id,mode);
  let dx=g.dx*span;let dy=g.dy*span;
  let det=sign(dx.x*dy.y-dy.x*dx.y);
  let t=unit((dpX*dy.y-dpY*dx.y)*det);
  let b=unit((dpY*dx.x-dpX*dy.x)*det);
  if(mode==1u&&(id==9u||id==26u)){
    // Follow the actual bent web through a wrist fold. The skinning
    // basis alone misses change in joint weights along the vane.
    let surfaceN=unit(cross(dpY,dpX));
    let meshN=select(-surfaceN,surfaceN,dot(surfaceN,eye)>0.);
    let mismatch=smoothstep(.073,.417,1.-dot(meshN,n));
    n=unit(mix(n,meshN,.012+.887*mismatch));
  }
  rejectPixel(inTheWay(v,d));
  rejectPixel(f.screen.z==2.&&lakeSide(v.p.y)<0.);
  if(id==40u){
    let branch=textureSampleGrad(atlas,repeatTex,v.uv,25,dx,dy);
    let opaque=opacity(id,mode,v.uv,d,v.h.xy);
    rejectPixel(branch.a<opaque);
    let foliage=v.color*mix(vec3f(.377),branch.rgb/max(.391,branch.a),.677);
    return Coating(foliage,1.,1.,n,n,b,t,vec4f(0.));
  }
  if(id==30u||id==31u||id==33u||id==39u){
    return Coating(v.color,1.,1.,n,n,b,t,vec4f(0.));
  }
  if(id==6u&&mode>=64u&&v.p.y>1.21&&v.p.y<1.808&&n.y>.733){
    let soil=gardenPath(v.p,v.color,max(length(dpX),length(dpY)));
    return Coating(soil.colour,soil.roughness,soil.cavity,n,soil.direction,b,t,vec4f(0.));
  }
  let deck=id==62u||id==63u;
  let layer=select(surfaceLayer(id),1u,deck);
  var pigment=v.color;
  var rough=.865;
  var ao=1.;
  var perturbed=n;
  var fibre=vec4f(.5,.5,.641,.54);
  if(mode==1u||mode==11u||mode==3u||mode==4u||mode==13u||mode==16u||mode==17u||mode==18u||mode==21u||mode==23u||mode==24u){
    // Two sided transfer follows the rig. Preserve fill on the inside
    // of thin layered surfaces, especially near the elbow and mantle.
    let face=select(v.rim.yw,v.rim.xz,exposed);
    let visibility=mix(face.x,face.y,.316);
    ao=mix(select(.208,.377,mode==1u),1.,visibility);
  }
  if(mode==10u){
    // Evaluate the two hemi-spheres separately. Near shoots see more
    // light through the back of the fan than does the thicker wood.
    let side=select(v.rim.y,v.rim.x,exposed);
    let opposite=select(v.rim.x,v.rim.y,exposed);
    let blade=select(0.,1.,id==16u||id==25u);
    let exposure=mix(side,opposite,.263*blade);
    let range=1.-smoothstep(69.,149.,d);
    ao=mix(1.,.282+.718*exposure,range);
  }
  if(id==36u){
    return Coating(pigment,rough,ao,n,n,b,t,vec4f(max(length(g.dx),length(g.dy))));
  }
  if(id==37u){
    let form=rhamphotheca(v.uv,max(length(g.dx),length(g.dy)),pigment);
    pigment*=form.z;
    rough=form.w;
    perturbed=unit(n+t*form.x+b*form.y);
  }
  if(id==38u){
    rough=.729;
    if(v.uv.x>100.){
      // Curved leading edge. Continue the flow between small tufts
      // without a visible change of direction along the front seam.
      let pixel=max(length(g.dx),length(g.dy));
      let q=v.uv-vec2f(126.,0.);
      let weave=noise(q*.05)-.5;
      let drift=6.14*sin(.022*q.x)-1.291*cos(.087*q.x-.029*q.y);
      let r=q+vec2f(.073*q.y,drift+3.382*weave);
      let row=vec2f(.168*r.x,.427*r.y+.87*weave);
      let over=noise(row)-.5;
      let lock=noise(row*2.71+.371*weave)-.5;
      let fine=1.-smoothstep(.141,.618,pixel);
      let thread=(noise(row*vec2f(3.77,7.94)+.41*lock)-.5)*fine;
      let slope=.142*over+.161*lock+.206*thread;
      let read=1.-smoothstep(1.41,6.74,pixel);
      pigment*=1.+read*(.369*over+.32*lock+.343*thread+.241*weave);
      perturbed=unit(n+read*(b*slope+t*.041*lock));
      rough=.723+read*(.061*thread+.072*over);
    }
  }
  if(id==59u){
    // Suspended maize and small ripples around the stirring spoon.
    let surface=v.p.xz;
    let t=f.eye.w;
    let ripple=noise(surface*37.+vec2f(.31,.19)*t);
    let lobe=noise(spin(surface,.5)*16.+vec2f(-.53,.741)*t);
    let wet=unit(n+vec3f(.073*(lobe-.5),0.,.052*(ripple-.5)));
    perturbed=wet;
    rough=.207+.146*ripple;
    pigment*=.737+.217*lobe+.263*ripple;
  }
  if(id==57u){
    // Irregular reticulate scales on the sides of the toes and pads.
    // A spatial filter lets the separate scutes carry the long silhouette.
    let scute=v.uv.x>60.;
    let q=v.uv*select(vec2f(1.),vec2f(3.01,5.7),scute);
    let size=max(length(dx),length(dy))*select(1.,3.2,scute);
    let fade=1.-smoothstep(.186,.838,size);
    let grain=noise(q*7.163);
    let uneven=noise(q*.373);
    let moisture=(1.-smoothstep(.018,.182,v.p.y))*f.eagle.w;
    var center=vec2f(0.);
    var pore=0.;
    var height=0.;
    var closest=3.1;
    var edge=3.1;
    if(fade>.018){
      let cell=floor(q);
      let d=fract(q);
      for(var j=-1;j<2;j++){
        for(var i=-1;i<2;i++){
          let offset=vec2f(f32(i),f32(j));
          let coords=cell+offset;
          let jitter=vec2f(hash(coords),hash(coords+40.1))-.5;
          let point=d-offset-.5-jitter*.718;
          let r=dot(point,point);
          if(r<closest){
            edge=closest;closest=r;center=point;pore=hash(coords-33.1);
          }else{edge=min(edge,r);}
        }
      }
      height=(.51+.49*pore)*smoothstep(.018,.219,edge-closest);
    }
    let breakage=pow(1.-saturate(fract(v.uv.y*.607)),3.);
    let ridge=select(0.,breakage*.25,scute);
    pigment*=vec3f(.932,1.,1.12)*(.712+.306*uneven+.147*grain-ridge);
    pigment*=1.+fade*((height-.44)*.281+(pore-.48)*.133);
    perturbed=unit(n+(t*center.x+b*center.y)*fade*(.186+.212*height)-b*ridge);
    rough=.519+.136*(1.-height)-.287*moisture;
    pigment*=1.-.124*moisture;
  }
  if(id==58u){
    let angle=vec2f(v.uv.x*47.,v.uv.y*8.);
    let grooves=noise(angle);
    let stain=noise(angle*vec2f(.373,.926));
    let chalk=pow(saturate(1.-v.uv.y),7.);
    pigment=mix(pigment*(.476+stain*.534+.383*grooves),vec3f(.136,.072,.022),chalk*.312);
    rough=.208+.129*stain+.084*grooves;
    perturbed=unit(n+.039*(grooves-.5)*t);
  }
  if(id==56u){
    // Exposed end grain. Growth rings follow the cut across the trunk.
    let p=vec2f(v.uv.x,(1.-v.uv.y)-.22);
    let q=p*vec2f(.97,1.1)+.007*noise(p*4.1)+.0013*noise(p*26.);
    let r=length(q);
    let age=128.*r+2.*noise(p*7.81);
    let a=atan2(q.y,q.x);
    let grit=noise(p*231.);
    let strength=1.-smoothstep(.31,.78,128.*max(length(dx),length(dy)));
    let pores=noise(p*53.)-.5;
    let grooves=pow(.5+.5*cos(age*TAU),4.)*strength;
    let drying=noise(vec2f(166.*a,r*19.));
    let split=smoothstep(.66,.93,drying)*smoothstep(.087,.36,r);
    pigment*=vec3f(.514,.337,.184)*(.797+.291*grit+.347*pores-.42*grooves-.591*split);
    perturbed=unit(n+t*.21*(grit-.5)-b*pores*.119+(q.x*t+q.y*b)*sin(TAU*age)*strength*.34);
    rough=.756;
  }
  if(id==54u){
    let rock=carving(v.p,n,dpX,dpY);
    let lithic=rock.stone*vec3f(3.15,3.613,3.79);
    let uv=v.p.xy+v.p.z*vec2f(-.61,.547);
    let tide=noise(uv*1.3)*.52+.48*noise(uv*5.81);
    let grain=clamp(dot(lithic,luminance),0.,.87);
    let cut=1.-smoothstep(.451,.592,.34*tide+.296*rock.pit+.52*grain+.032*n.y);
    let loose=clamp(.382+grain*1.426+.289*tide,.28,1.33);
    pigment=mix(pigment*loose,lithic*.359,cut*.836);
    let transverse=rock.slope-n*dot(n,rock.slope);
    perturbed=unit(n+transverse*(1.29+.963*cut));
    rough=.389+.47*rock.matte;
    ao*=.486+.514*rock.pit;
  }
  if(id==53u){
    let local=traits(round(v.prior.z)+2165.);
    let pixel=max(length(dx),length(dy));
    let crisp=1.-smoothstep(.012,.082,pixel);
    let grain=spin(v.uv,.614)*vec2f(4.,22.)+local.xy*13.;
    let veins=noise(grain)-.5;
    let fleck=(noise(v.uv*54.+local.zw)-.5)*crisp;
    let mark=smoothstep(.229,.479,veins+fleck*.223)*crisp;
    pigment*=1.+.523*veins+.279*fleck;
    pigment=mix(pigment,pigment.ggg+vec3f(.149,.161,.082),.214*mark);
    perturbed=unit(n+.033*(veins*t+fleck*b));
    rough=clamp(.251+.111*fleck+.137*veins+.093*mark,.157,.427);
  }
  if(id==61u){
    let needles=straw(v.uv,max(abs(dx.x),abs(dy.x)));
    let sample=ig(v.h.xy+f.sun.w%16.);
    rejectPixel(needles.x*v.rim.x<.408+.118*sample);
    let q=vec2f(v.uv.x*.089,v.uv.y*.338);
    let blade=textureSampleGrad(atlas,repeatTex,q,5,dx*vec2f(.089,.338),dy*vec2f(.089,.338)).rgb;
    let dry=noise(vec2f(13.9*v.uv.x,4.31*v.uv.y));
    let fissure=1.-smoothstep(.183,.736,needles.x);
    let sheen=(1.022+.657*needles.y+.284*(dry-.5))*(1.-.434*fissure);
    // At the very ends, more pale marrow is exposed. The body
    // retains the same diffuse spectrum as a complete bundle.
    let tip=smoothstep(.54,.967,v.uv.y);
    pigment*=mix(vec3f(.267,.211,.143),blade*2.467,.889-.11*tip)*sheen;
    perturbed=unit(n+.628*needles.z*t+.17*needles.y*b);
    rough=.706-.182*needles.y;
    ao=.848+.147*smoothstep(.1,.68,v.uv.y);
  }
  if(id==52u){
    if(v.uv.x>1.67){
      let mass=selvage(v.uv,d);
      rejectPixel(mass<ig(v.h.xy+f.sun.w%16.));
    }
    let coord=vec2f(v.uv.x*4.,v.uv.y*147.+1.3*sin(17.*v.uv.x+9.*v.uv.y));
    let fine=1.-smoothstep(.31,3.,max(abs(dx.y),abs(dy.y))*147.);
    let groove=(noise(coord)-.5)*fine;
    let broad=noise(coord*vec2f(.482,.138))-.5;
    pigment*=.837+.817*groove+.32*broad;
    rough=.497+.197*broad+.108*groove;
    if(v.uv.x<-.019&&v.uv.x> -1.48){
      // The root of a fine filament picks up reflected skin colour.
      let edge=saturate(.5+.5*(groove+broad));
      let colour=traits(round(v.prior.z)+4913.);
      let grain=1.+.336*colour.x+.225*colour.z;
      let root=1.-smoothstep(-1.09,-.37,v.uv.x);
      pigment=pigment*grain+vec3f(.036,.019,.011)*(.079+.571*root+.26*edge);
      rough+=.187;
    }
    perturbed=unit(n+(groove*.397+broad*.179)*b);
  }
  if(deck&&n.y>.665){
    let finish=terrado(v.p,n,v.color,max(vec4f(0.),v.rim),d,id==63u,max(length(dpX),length(dpY)),coveredFloor(v.p));
    pigment=finish.colour;
    perturbed=finish.direction;
    ao*=finish.cavity;
    rough=finish.roughness;
  }else if(layer==3u&&n.y>.891&&f.paving.x>.5){
    let stone=pavers(v.p,eye,d,dpX.xz,dpY.xz,v.color);
    pigment=stone.colour;
    rough=stone.roughness;
    perturbed=stone.direction;
    ao*=stone.cavity;
  }else if(layer>0u){
    let cutTimber=layer==4u&&v.uv.x>47.;
    let albedoLayer=select(layer,textureNumLayers(atlas)-1u,cutTimber);
    let paint=textureSampleGrad(atlas,repeatTex,v.uv,i32(albedoLayer),dx,dy);
    let threshold=sprayOpacity(id,mode,v.uv,d,v.h.xy,v.p,cross(dpX,dpY));
    if(id==22u&&(v.uv.x>.5||v.uv.y>.5)){pigment*=select(1.286,1.014,v.uv.y>.5);}
    rejectPixel(paint.a<threshold);
    pigment*=paint.rgb;
    if(canopyMaterial(id)||id==16u){
      // Resolve coverage in linear space. Filtering between leaflets
      // conserves their energy and the gaps remain transparent.
      pigment/=max(.223,paint.a);
      let nearLeaf=1.-smoothstep(18.,51.,d);
      let face=select(-1.,1.,exposed);
      var growth=.704;
      if(canopyMaterial(id)&&nearLeaf>0.){
        let blade=textureSampleGrad(surface,repeatTex,v.uv,select(33,37,id==65u),dx,dy).rgb;
        let tilt=(blade.xy-.502)*1.68*nearLeaf;
        // Preserve the cell's radial normal on distant cutouts. On the
        // nearest shoots, roll each individual blade in its own frame.
        let tangent=t-n*dot(t,n);let chord=b-n*dot(b,n);
        perturbed=unit(n+tilt.x*tangent+tilt.y*chord);
        growth=mix(growth,blade.b,nearLeaf);
      }else if(id==16u){
        let structural=unit(cross(dpY,dpX));
        let dorsal=select(-structural,structural,dot(structural,n)>0.);
        // Use the bent geometry's surface direction for the fine tips.
        // The wider crown still supplies a fraction of the light.
        let fibre=clamp(dot(pigment,vec3f(1.36,1.29,.21)),.0,.32);
        let fold=noise(v.uv*184.)-.5;
        perturbed=unit(mix(n,dorsal,.289*nearLeaf)+(.123*fold+.234*(fibre-.12))*t);
        growth=.756;
      }
      let petiole=1.-smoothstep(.136,.49,growth);
      let lightBack=select(1.,.0,exposed);
      let willow=select(.0,1.,(id==25u&&v.uv.y>.25&&v.uv.y<.5)||(id==65u&&v.uv.y<.334));
      let scale=select(mix(.911,1.164,nearLeaf),1.253,id==16u);
      let silver=vec3f(.102,.119,.193)+willow*vec3f(.073,.097,.179);
      pigment*=scale*(1.+lightBack*silver)*mix(vec3f(.997,1.018,1.109),vec3f(1.397,.856,.752),petiole);
      // Broad sky scattered through the wax and hairs of the lower
      // epidermis reduces chroma, especially at the exposed margins.
      let chalk=(.146+.068*lightBack+.048*willow)*(1.-petiole);
      pigment=mix(pigment,vec3f(dot(pigment,luminance)),chalk);
      rough=.693-.149*growth+.086*petiole+.061*lightBack;
      // Two-sided thin film. Orient towards the eye only after choosing
      // the adaxial / abaxial colour and the radial crown gradient.
      perturbed*=face;n*=face;
    }
    if(id==26u){rough=.621;}
    if(mode==1u&&id==26u&&f.plumage.x>.0){
      // Fine, softer contour feathers carry their own grit, gloss and
      // optical depth instead of borrowing the shaft of a flight feather.
      fibre=textureSampleGrad(surface,repeatTex,v.uv,35,dx,dy);
      let relief=fibre.xy-.502;
      perturbed=unit(n+(t*relief.x+b*relief.y)*1.546*f.plumage.x);
      rough=fibre.z;
    }
    if(mode==1u&&id==9u&&v.uv.x<.875&&f.plumage.x>.0){
      fibre=textureSampleGrad(surface,repeatTex,v.uv,32,dx,dy);
      let strands=vaneRidges(v.uv,g.dx,g.dy);
      let across=unit(cross(n,t));
      let axis=across*sign(dot(across,b));
      let relief=(fibre.xy-.502)*1.493+strands.xy;
      perturbed=unit(n+(t*relief.x+axis*relief.y)*f.plumage.x);
      pigment*=1.+strands.z;
      rough=clamp(fibre.z-.423*strands.z,.201,.976);
    }
    if(layer>=17u&&layer<=20u){
      let pore=textureSampleGrad(surface,repeatTex,v.uv,i32(layer)+11,dx,dy);
      perturbed=unit(n+f.softness.y*.939*(t*(pore.x-.5)+b*(pore.y-.5)));
      fibre=vec4f(0.);
      rough=mix(.524,pore.b,f.softness.y);
      ao*=1.-.667*(1.-pore.a)*f.softness.y;
      // A 24 cm island fitted to the eyes, nose, cheeks and lips. The
      // two mipped pairs leave the original body textures untouched.
      let facial=(v.uv-vec2f(.746,.39683))/.24;
      let fade=smoothstep(vec2f(0.),vec2f(.114),min(facial,1.-facial));
      let area=fade.x*fade.y*f.softness.y;
      // Larger pores give a matte surface on the limbs. Break the broad
      // highlight over the shoulders with oil and tiny changes in slope.
      if(d<13.){
        let strength=f.softness.y*(1.-smoothstep(7.,13.,d));
        let style=traits(round(v.prior.z)+19491.);
        let seed=style.xy*42.76;
        let pixel=max(length(dx),length(dy));
        let cell=noise(v.uv*147.+seed+.937)-.5;
        // The body's UV is far less dense than the face. Use a
        // shorter, less saturated fleck on shoulders and upper arms.
        let detail=1.-smoothstep(.00063,.00216,pixel);
        let granule=(noise(v.uv*873.-seed*.891)-.5)*detail;
        let mottling=noise(v.uv*46.+seed*.073+.623)-.5;
        let fleck=smoothstep(.281,.493,granule+.17*cell);
        let change=.142*cell+.091*granule+.172*mottling-(.115+.087*area)*fleck;
        let shift=1.-.279*area;
        pigment*=1.+strength*shift*(vec3f(.871,1.07,1.28)*change-vec3f(.031,.045,.033));
        rough+=strength*(.063+.111*cell+.074*granule)*shift;
        perturbed=unit(perturbed+strength*shift*.114*(t*cell+b*granule));
      }
      if(area>.001&&d<24.){
        let age=i32(layer-17u)/2;
        let person=traits(round(v.prior.z)+2917.);
        let mirror=vec2f(1.,select(1.,-1.,person.z>.0));
        let du=dx*mirror/.24;let dv=dy*mirror/.24;
        let temple=smoothstep(.137,.31,length(facial-vec2f(.48,.5)));
        let pull=.0032+.014*temple;
        let station=(facial-.5)*mirror+.5+person.xy*pull;
        let veil=textureSampleGrad(atlas,repeatTex,station,41+age,du,dv);
        let shape=textureSampleGrad(surface,repeatTex,station,24+age,du,dv);
        let amount=area*(1.-smoothstep(15.,24.,d))*(.907+.091*person.w);
        let detail=(shape.xy-.502)*mirror*2.061;
        perturbed=unit(perturbed+amount*(t*detail.x+b*detail.y));
        rough=mix(rough,shape.z,amount*.918);
        rough=clamp(rough+.026+.047*person.y,.236,.897);
        // The grain of the cheek stays pale above a pore. Dark
        // creases receive the longer optical path through pigment.
        pigment*=mix(vec3f(1.),clamp(veil.rgb*2.942-.471,vec3f(.108),vec3f(1.38)),amount);
        ao*=1.-.674*(1.-shape.w)*amount;
        // The geometry chart is indexed by the fitted head. Do not
        // mirror this with the pigment or slide it under the eyelids.
        let model=v.flags.y>>24u;
        let tile=vec2f(vec2u(model&3u,model>>2u))*.25;
        let scale=248./1024.;
        let pos=tile+vec2f(4./1024.)+scale*facial;
        let path=textureSampleGrad(surface,repeatTex,pos,i32(textureNumLayers(surface))-3,dx*(scale/.24),dy*(scale/.24));
        let micro=path.r*path.r;
        let hollow=max(.0,path.g*path.g-micro);
        let convexity=clamp((path.a-.5)*2.,-1.,1.);
        // Only the last millimetres of the actual light path tint the
        // crease. The coarser field already attenuates the sky dome.
        let hold=area*(1.-smoothstep(10.,19.,d));
        let occlusion=saturate(1.32*micro+.438*hollow+.327*max(0.,-convexity));
        let thin=path.b*path.b;
        let arc=max(0.,convexity);
        let pathGain=clamp(thin+.178*arc,0.,1.);
        pigment*=mix(vec3f(1.),exp2(-vec3f(.88,1.21,1.37)*occlusion),hold);
        pigment*=1.+hold*(arc*vec3f(.041,.009,-.009)+thin*vec3f(.12,-.079,-.034));
        ao*=1.-.63*hold*occlusion;
        rough=clamp(rough+hold*(.061+.089*occlusion-.076*arc),.274,.877);
        fibre=vec4f(hold*pathGain,hold*occlusion,.0,.0);
        // Sparse follicles and a slightly cooler reflected colour on
        // the chin. The bound chart follows the lips when speaking.
        let q=(facial.yx-.5)*240.+vec2f(0.,29.);
        let lower=smoothstep(79.,91.,q.y);
        let side=smoothstep(21.,38.,abs(q.x));
        let mask=lower+side*(1.-lower)*smoothstep(43.,72.,q.y);
        let stubble=select(.0,(.63+.34*person.w)*mask,layer==17u||layer==19u);
        let whiskers=smoothstep(.597,.947,shape.z+abs(detail.y)*.94);
        let cool=vec3f(.119,.073,.017)+vec3f(.41,.37,.352)*whiskers;
        pigment*=1.-cool*(amount*stubble);
        pigment=mix(pigment,vec3f(dot(pigment,luminance)),amount*.034);
        // Work in millimetres on the facial island. Use distinct
        // frequencies for the uneven oil film and pigment under it.
        // Both travel with the skin when the mouth and eyelids move.
        if(d<6.81){
          let near=amount*(1.-smoothstep(3.8,6.81,d));
          let seed=person.xy*53.71;
          let pixel=1000.*max(length(dx),length(dy));
          let coarse=noise(q*.117+seed)-.5;
          let variation=noise(q*.361+seed.yx+coarse)-.5;
          let fine=(noise(q*1.117-seed)-.5)*(1.-smoothstep(.37,1.27,pixel));
          let cheeks=exp2(-(square((abs(q.x)-41.)/23.)+square((q.y-27.)/21.)));
          let eyeBay=exp2(-square((abs(q.x)-31.)/18.)-square((q.y-3.7)/10.6));
          let nose=exp2(-square(q.x/13.6)-square((q.y-26.)/18.));
          let lips=exp2(-square(q.x/19.6)-square((q.y-65.)/8.79));
          // Follow the upper bow and the fanned lower lip in UV mm.
          // The free edge is recessed. It catches less of the white sky.
          let radius=abs(q.x)/21.6;
          let upper=59.9-2.05*exp2(-square((abs(q.x)-5.4)/4.21))+7.37*radius*radius;
          let bottom=80.2-10.87*radius*radius;
          let lip=(1.-smoothstep(.829,1.116,radius))*smoothstep(upper-1.69,upper+1.42,q.y)*(1.-smoothstep(bottom-1.26,bottom+2.1,q.y));
          let blood=vec3f(1.016,.752,.823)+vec3f(.031,.057,.068)*variation;
          let shade=1.-.152*(1.-smoothstep(60.,65.,q.y));
          let valley=exp2(-square((q.y-69.)/3.71));
          let streak=sin(5.27*q.x+coarse*6.7+sin(.641*q.y));
          let line=lip*near*(.842+.078*person.w);
          pigment*=mix(vec3f(1.),blood*(shade-.154*valley+.043*streak),line);
          rough=clamp(rough-.058*line,.293,.903);
          let oil=clamp(.103+.473*nose+.162*cheeks+.274*lips+.286*coarse,.0,1.);
          let flush=cheeks*(.613+.319*person.y+.457*coarse)+.237*nose+.381*lips;
          let freckles=smoothstep(.287,.51,variation+.237*coarse+.593*fine);
          let bronze=vec3f(.23,.346,.472)*(.693*cheeks+.324)*freckles;
          let hue=vec3f(.024,-.014,.003)*flush-vec3f(.021,.057,.032)*eyeBay;
          let grit=vec3f(.184,.289,.306)*(.468*variation+.32*coarse+.329*fine);
          let hollow=exp2(-square((abs(q.x)-30.)/18.)-square((q.y-12.+.026*q.x)/5.33));
          let fold=vec3f(.104,.084,.029)*hollow*(1.-.457*variation);
          pigment*=1.+near*(hue+grit-bronze-fold);
          // Light caught in the two recessed folds around the mouth.
          // Do not flatten the cuticle as the lip moves across teeth.
          let rim=exp2(-square((abs(q.x)-18.2)/5.8)-square((q.y-68.)/3.88));
          let moist=line*exp2(-square((q.y-74.+1.77*radius)/3.17));
          pigment*=1.-near*rim*vec3f(.143,.216,.217);
          rough-=.071*moist*(.921+.5*coarse);
          let lobe=.044-.076*oil-.063*lips+.136*variation+.091*fine;
          rough=clamp(rough+near*lobe,.257,.869);
          perturbed=unit(perturbed+near*(t*(.047*variation+.101*fine)+b*(.027*coarse-.077*fine)));
        }
      }
    }
    if(layer==21u){
      let strength=f.softness.y;
      rough=mix(.501,.464+.104*noise(v.uv*442.),strength);
      // Small-scale variation across the anisotropic lobe breaks up
      // the reflection of the sky along a lock.
      let hair=textureSampleGrad(atlas,repeatTex,v.uv+vec2f(.001,0.),21,dx,dy);
      let tufts=clamp(log2((paint.r+.007)/(hair.r+.007))*.237,-.201,.201);
      perturbed=unit(n+strength*tufts*t);
      pigment+=vec3f(.016,.011,.008)*(1.-smoothstep(.282,.779,paint.a));
    }
    if(layer==22u){
      if(v.uv.x<.5&&v.uv.y<.5){
        // The iris lies behind the tear film. Refract towards the
        // recessed pigment. The sclera stays on the curved outer globe.
        let uv=v.uv;
        let centre=select(vec2f(.353,.149),vec2f(.145,.355),uv.y>.25);
        let lens=(uv-centre)/.058;
        let depth=.268*(1.-smoothstep(.27,1.39,length(lens)));
        let into=refract(-eye,n,.749);
        let q=lens+depth*vec2f(dot(into,t),dot(into,b));
        let r=length(q);
        let footprint=clamp(max(length(dx),length(dy))/.058,.031,.511);
        let band=.061+footprint*.432;
        let identity=traits(round(v.prior.z)+25.);
        let ring=.865+.029*identity.y;
        let iris=1.-smoothstep(ring-band,ring+band,r);
        let amber=clamp(dot(pigment,vec3f(.584,.317,.099)),.008,.124);
        let radial=q/max(.063,r);
        let fibre=noise(radial*47.1+r*1.83)-.5;
        let cloud=noise(radial*13.+r*1.7)-.5;
        let resolve=1.-smoothstep(.041,.237,footprint);
        let weave=1.+(.486*fibre+.437*cloud)*resolve;
        // Pigment between the fibres of the collarette has a longer
        // optical path. Small variations in hue are stable per actor.
        let amberBand=exp2(-square((r-.517-.093*cloud)/.103))*resolve;
        let amberDye=vec3f(1.036,.597,.312)+vec3f(.218,.127,.016)*amberBand;
        let irisBody=amberDye*(1.+.276*identity.z)*(.037+amber*.867);
        let flecks=1.+.303*smoothstep(.49,.707,r)*resolve;
        let eyeSize=.331+.036*identity.x-.068*f.sun.y;
        let pupil=smoothstep(eyeSize-band*.62,eyeSize+band*.62,r);
        let stria=mix(vec3f(.0013,.001,.00093),irisBody*weave*flecks,pupil);
        let rim=1.-.816*smoothstep(.627,.896,r);
        // The two distances follow the eyelids in head space while the
        // cornea rotates under them. The top lashes shade more strongly.
        let under=smoothstep(-.427,2.38,v.rim.x);
        let over=smoothstep(-.23,1.57,v.rim.y);
        let side=smoothstep(.572,1.02,abs(v.rim.z));
        let crease=min(under,over);
        let canthus=saturate(side*.833+(1.-crease)*.255);
        // The tear follows the lower lid in head space even when the
        // globe is rotating beneath it. Filter the meniscus in mm.
        let lidY=v.rim.y-.361;
        let width=.273+.941*footprint;
        let edge=(1.-smoothstep(.024,width,abs(lidY)))*(.311+.689*under);
        let toward=clamp(lidY/width,-1.,1.);
        let wet=edge*(1.-.676*side)*(1.-smoothstep(2.6,5.11,d));
        let edgeAxis=b-n*dot(n,b);
        perturbed=unit(n-wet*edgeAxis*(.163+.369*toward));
        let shell=clamp(pigment.rgb,vec3f(.115),vec3f(.404));
        let porcelain=mix(vec3f(.251,.238,.221),shell*vec3f(1.074,1.021,.992),.641);
        let haze=exp2(-square((r-.933)/.143));
        let rose=mix(porcelain,vec3f(.222,.102,.096),canthus)*(.984-.195*haze);
        let sclera=rose*(.642+.358*smoothstep(.877,1.154,r));
        let red=vec3f(.119,.024,.016)*smoothstep(.621,.996,-v.rim.z);
        pigment=mix(sclera+red,stria*rim,iris);
        pigment*=mix(vec3f(.737,.648,.591),vec3f(1.),crease)*(.878+.122*under);
        let field=.433+.567*v.rim.w;
        ao=field*(.573+.427*under)*(.891+.109*over)*(1.-.211*side);
        rough=.123+.058*(1.-under)-.087*edge*(1.-.7*side);
      }else{
        let lash=v.uv.y>.5;
        let skin=vec3f(.219,.104,.059)*complexion(round(v.prior.z));
        let strands=traits(round(v.prior.z)+2917.);
        // Resolve a bed of short hairs against the complexion instead
        // of a continuous black stripe under the separate arch fibres.
        let groups=noise(v.uv*vec2f(137.2,33.8)+strands.yw*3.17)-.5;
        let fringe=smoothstep(.156,.897,paint.a);
        let density=saturate((.671+.273*strands.z+.531*groups)*fringe);
        let shade=mix(skin*.609,max(pigment*.733,vec3f(.017,.009,.006)),density);
        pigment=select(shade,mix(skin*.327,vec3f(.013,.007,.005),density),lash);
        rough=.674;
      }
    }
    if(layer==24u){
      let bark=textureSampleGrad(surface,repeatTex,v.uv,9,dx,dy);
      perturbed=unit(n+(bark.x-.5)*t*1.84-(bark.y-.5)*b*1.84);
      rough=max(.55,bark.b);
      // A furrow in the bark remains sheltered by the tree. Retain
      // both the angular integral and the fine scale texture.
      ao=bark.a*select(1.,.358+.642*ao,mode==10u);
      if(mode==10u&&d<24.){
        // Pale scales, moisture in the low furrows, and a little
        // lichen on bark near the canal. The texture coordinates move
        // with the limb, also in its water reflection.
        let area=1.-smoothstep(9.,24.,d);
        let ridges=noise(v.uv*vec2f(21.,8.));
        let scale=noise(v.uv*vec2f(124.,98.));
        let dust=smoothstep(.38,.84,.741*ridges+.259*scale);
        let moss=(1.-smoothstep(1.68,2.56,v.p.y+.32*scale))*area;
        pigment*=1.+area*clamp(.126+.72*(ridges-.51)+.46*(scale-.5),-.28,.72);
        pigment=mix(pigment,pigment*vec3f(.526,.831,.578),moss);
        pigment+=vec3f(.068,.062,.038)*dust*dust*area*(.367+.77*moss);
        ao=mix(ao,sqrt(max(0.,ao)),.728*area);
        rough=clamp(rough+.125*dust*area-.16*moss,.431,.951);
      }
    }
    if((layer>=35u&&layer<=44u)||id==66u){
      let material=textureSampleGrad(surface,repeatTex,v.uv,select(i32(layer)-17,38,id==66u),dx,dy);
      let dv=2.*(material.xy-.5);
      perturbed=unit(n+dv.x*t+dv.y*b);
      ao*=.39+.61*material.a;
      rough=material.b;
      if(id==47u&&d<19.){
        // The exposed lip and burnished shoulder catch the sky. Soot
        // collects at the foot, with a broad matte band above it.
        let h=fract(4.*(1.-v.uv.y));
        let radius=max(length(dx),length(dy));
        let near=1.-smoothstep(.006,.016,radius);
        let rim=smoothstep(.913,.978,h)*near;
        let foot=1.-smoothstep(.054,.286,h);
        let shoulder=(1.-smoothstep(.013,.285,abs(h-.496)))*near;
        let gloss=smoothstep(.036,.218,paint.r);
        let response=vec3f(.213,.127,.057)*rim;
        let weight=1.-smoothstep(9.,19.,d);
        pigment+=weight*response*(.286+.321*gloss);
        rough=clamp(rough+weight*(.112*foot-.094*shoulder*gloss-.139*rim),.213,.86);
      }
    }
    if(mode==3u&&id==49u&&v.uv.x< -21.5){
      // Nested, tightly curled petals. The first row grows upwards
      // against the centre and the fringe rolls back toward the stem.
      let q=vec2f(fract(v.uv.x),saturate((1.-v.uv.y)/.19));
      let pixel=max(length(dx),length(dy));
      let sharp=1.-smoothstep(.009,.072,pixel);
      let rings=fract(q.y*3.67+.358*sin(q.x*56.549+.34));
      let turn=q.x*69.115+q.y*4.677+1.344*sin(q.x*37.7);
      let ribbon=sin(turn);
      let ripple=smoothstep(.412,.868,rings)-.49;
      let side=cos(turn);
      let tips=smoothstep(.08,.69,q.y);
      let pattern=sharp*(.263*ripple+.141*ribbon);
      pigment=mix(pigment,v.color*vec3f(.922,.876,.714),.354)*(.909+.354*tips+pattern);
      perturbed=unit(mix(n,perturbed,.416)+sharp*(t*.291*side+b*.427*ripple));
      rough=.639-pattern*.267;
      ao=mix(ao,1.,.276+.292*tips);
    }
    if(mode==11u&&id==23u&&d<12.){
      // The raised yarn of a rolled tie or tump strap. Preserve the
      // broad fold beneath the close, oblique fibre highlight.
      let pixel=max(length(dx),length(dy));
      let fade=1.-smoothstep(.002,.012,pixel);
      let warp=noise(v.uv*vec2f(307.,24.))-.5;
      let weft=noise(v.uv*vec2f(58.,419.)+.12*warp)-.5;
      let slub=noise(v.uv*vec2f(32.,9.))-.5;
      let grit=warp+.553*weft;
      pigment*=1.+.179*slub+.341*grit*fade;
      perturbed=unit(n+fade*(.38*warp*t+.361*weft*b)+.12*slub*b);
      rough=.716+.082*slub+.183*grit*fade;
    }
    if(mode==11u&&id==51u&&d<16.){
      // Small darning rectangles follow the yarn directions. Tint gently
      // sun-worn fibre and inhibit its specular response at the edge.
      let lot=traits(round(v.prior.z)+876.);
      let lengthwise=fract(v.uv.y*4.);
      let motif=traits(round(v.prior.z)+13542.);
      let st=vec2f(fract(v.uv.x),lengthwise);
      let edge=min(lengthwise,1.-lengthwise);
      let near=1.-smoothstep(5.4,16.,d);
      let grime=noise(st*vec2f(37.1,17.4)+.713*lot.zx);
      let dirty=1.-smoothstep(.024,.227,edge);
      let dust=dirty*(.059+.051*lot.y+.119*grime);
      let thread=noise(st*vec2f(121.7,17.9)+lot.zx*9.)-.481;
      let loom=noise(st*vec2f(8.,7.)+motif.wz*1.65);
      let load=.997+.123*thread+.126*(grime-.5)+.086*(loom-.5)-dust;
      // Blue and red embroidery age differently. At oblique angles
      // the weave is compressed and the raised borders scatter light.
      let red=saturate((paint.r-paint.g*1.41)*5.74);
      let blue=saturate((paint.b-paint.r)*5.72);
      let stitch=red*vec3f(.172,-.097,-.172)+blue*vec3f(-.16,.243,.271);
      let fade=mix(vec3f(1.),vec3f(load)+dust*vec3f(.312,-.065,-.261),near);
      pigment*=fade*(1.+.74*motif.y*stitch);
      rough=clamp(rough+near*(.091*grime-.072*(red+blue)),.422,.953);
      if(lot.w>.736){
        let band=fract(floor(v.uv.y*4.)*.367);
        let xy=st-(vec2f(.378+.338*band,.541)+vec2f(.316,.168)*lot.xy);
        let tear=.0018*thread+.0023*(grime-.5);
        let rect=abs(xy+vec2f(.073,-.169)*xy.yx)-vec2f(.021,.048)-tear;
        let outside=max(rect.x,rect.y*.476);
        let pixel=clamp(.739*max(length(dx),length(dy)),.00047,.021);
        let fill=1.-smoothstep(-pixel,pixel,outside);
        let seam=1.-smoothstep(.0006,.0016+pixel,abs(outside+.0047));
        let stitches=.5+.35*cos(dot(xy,vec2f(886.,376.)));
        let threadFade=1.-smoothstep(.001,.005,pixel);
        let hem=near*seam*threadFade;
        pigment=mix(pigment,pigment*vec3f(1.12,.954,.81)+vec3f(.033,.021,.012),near*fill*.519);
        pigment*=1.+hem*(stitches-.386);
        perturbed=unit(perturbed+.128*hem*sign(outside+.005)*(t*sign(xy.x)+b*sign(xy.y)));
      }
    }
    if(mode==16u&&(id==51u||id==23u||id==48u)&&d<93.){
      // Sun exposure and stains accumulate along the yarn. These use
      // cloth coordinates so a gust never slides dye over the surface.
      let uv=v.uv;
      let bloom=noise(uv*vec2f(12.789,19.812)+5.14);
      let cracks=noise(uv*vec2f(62.5,36.177)+1.953);
      let wisp=noise(uv*vec2f(313.61,173.31)+.71);
      let local=textureSampleGrad(atlas,repeatTex,uv*vec2f(9.,10.14),8,9.17*dx,9.17*dy).r;
      let mark=bloom*.419+cracks*.271+.194*wisp+1.611*local;
      let stain=1.-smoothstep(.23,.42,mark);
      let dust=saturate(.21+.683*(mark-.512));
      let pale=vec3f(.582,.404,.239);
      let face=mix(pigment,pale,dust*.301);
      let porosity=1.-smoothstep(.186,.63,341.*max(length(dx),length(dy)));
      let thread=noise(uv*vec2f(164.77,468.36))-.5;
      let fresh=face*(.853+.221*mark+.286*porosity*thread)*(1.-.246*stain);
      let influence=(1.-smoothstep(32.,93.,d));
      pigment=mix(pigment,fresh,influence);
      perturbed=unit(perturbed+influence*(t*thread*.117*porosity+b*(wisp-.5)*.087));
      rough=clamp(rough+.082*stain,.49,.948);
    }
    if(id==55u){
      // Cypress has two waterlines while rolling. The surface of the
      // lake cuts across the moving wood, leaving a dark band along
      // its original waterline. The upturned bottom stays wet.
      let uv=v.uv;
      let heel=1.-smoothstep(.194,.969,v.rim.z);
      let near=1.-smoothstep(19.,47.,d);
      let stria=noise(uv*vec2f(193.,22.));
      let flow=noise(uv*vec2f(43.,9.61));
      let strake=noise(uv*vec2f(17.36,1.41));
      let capillary=.068+.063*flow+.041*stria;
      let meniscus=hullLine(v,d);
      let wash=1.-smoothstep(meniscus-.013,max(meniscus+.018,capillary+.137),v.p.y);
      let sheen=1.-smoothstep(meniscus,max(meniscus+.025,capillary),v.p.y);
      let old=1.-smoothstep(-.021,.147,v.rim.y+.039*(flow-.49));
      let raised=smoothstep(-.031,.394,v.p.y-meniscus);
      let film=heel*old*(1.-.143*raised);
      let sat=max(wash,film);
      let lines=uv*vec2f(473.,23.);
      let scratch=(noise(lines)-.5)*(1.-smoothstep(.33,1.3,473.*max(abs(dx.x),abs(dy.x))));
      let flank=noise(uv*vec2f(11.,8.));
      let pore=noise(uv*vec2f(41.9,237.));
      let worn=mix(vec3f(.806,.76,.669),vec3f(1.27,1.185,1.133),strake);
      pigment*=.79+.414*flank+.401*scratch;
      pigment*=mix(vec3f(1.),worn,.763*near);
      // Only the pore layer below the outer water film absorbs here.
      // Leave the glossy interface and its angle to the second pass.
      pigment*=mix(vec3f(1.),vec3f(.691,.617,.532)+.073*heel*old,sat);
      rough=mix(rough,.257-.101*max(sheen,film),sat);
      perturbed=unit(perturbed+t*(.333*scratch-.159*(flow-.5))+b*(pore-.5)*.061);
      if(near*heel>.002){
        let down=t.y*uv.x+b.y*uv.y;
        // Advect by distance along the surface. Multiplying absolute
        // time by an instantaneous tangent makes the highlight jump
        // when the log rolls, especially late in a long session.
        let drift=.993*uv.y+.023*(strake-.5)+.008*(flow-.5);
        let broad=noise(vec2f(51.37*drift,6.81*uv.x+.207*f.eye.w));
        let lane=vec2f(162.*drift+1.119*broad,9.74*uv.x+.47*down+.448*f.eye.w+1.257*v.rim.w);
        let fine=1.-smoothstep(.431,1.19,162.*max(abs(dx.y),abs(dy.y)));
        let drops=noise(lane);
        let lip=noise(lane+vec2f(.676,.051));
        let trickle=smoothstep(.416,.817,.346*broad+.447*drops+.207*pore);
        let fall=max(film,trickle*heel*raised);
        let pool=noise(uv*vec2f(6.1,42.42)+2.76*broad);
        let seam=(drops-lip)*fine;
        let slope=.164*(pool-.5)+.058*seam;
        let still=unit(n+t*(.061*(stria-.5)+.072*(broad-.5))+b*slope);
        let glint=near*fall;
        perturbed=unit(mix(perturbed,still,.74*glint)+b*(seam*.211*glint));
        rough=mix(rough,.179+.173*(1.-trickle)-.029*pool+.029*(1.-fine),glint);
        pigment*=1.-.291*glint*(1.-sat);
      }
      let cut=1.-smoothstep(.025,.091,abs(v.p.y-meniscus));
      ao*=.731+.26*flow+.06*pore;
      pigment*=1.-.181*cut;
    }
    if(layer<=8u||(layer>=27u&&layer<=34u)){
      let baseLayer=select(i32(layer),i32(layer)-17,layer>=27u);
      let traceLayer=select(baseLayer,i32(textureNumLayers(surface))-1,cutTimber);
      let trace=textureSampleGrad(surface,repeatTex,v.uv,traceLayer,dx,dy);
      let normal=(trace.xy-.5)*2.;
      // Reconstruct the third tangent component of the measured normal.
      // A strongly raked flake loses most of its contrast if Z is fixed
      // at one. Reproject onto an orthonormal frame for sheared UVs.
      let sn=dot(normal,normal);
      let z=sqrt(max(.047,1.-sn));
      let tangent=unit(t-n*dot(n,t));
      let bitangent=cross(n,tangent)*sign(dot(cross(n,tangent),b));
      let scale=select(select(.885,.649,layer==1u||layer==3u),1.096,layer==5u);
      let detail=unit(n*z+normal.x*tangent-normal.y*bitangent);
      perturbed=unit(mix(n,detail,scale));
      ao*=mix(.25,1.,trace.a);
      rough=clamp(trace.b,.43,1.);
      pigment*=reflectance(layer);
      if(mode==16u&&id==4u&&d<29.){
        // Water on split cane wicks down the grain and stops at the
        // harder ring. Dirt and sun act on different spatial scales.
        let span=1.-smoothstep(14.,29.,d);
        let uv=v.uv;
        let pixel=max(length(dx),length(dy));
        let fleck=(noise(vec2f(51.,6.15)*uv)-.5)*(1.-smoothstep(.009,.037,pixel));
        let detail=1.-smoothstep(.004,.017,pixel);
        let vein=(noise(vec2f(134.,22.67)*uv+.624)-.5)*detail;
        let field=noise(v.p.xz*2.66+v.p.y*.42)-.5;
        let weather=noise(v.p.xz*1.076+v.p.y*1.42+1.3)-.5;
        let crown=abs(2.*fract(uv.y*3.09+.14*fleck)-1.);
        let crisp=1.-smoothstep(.034,.137,max(abs(dx.y),abs(dy.y)));
        let seam=(1.-smoothstep(.018,.109,crown))*crisp;
        let scar=smoothstep(.064,.493,field+.24*weather+.21*fleck);
        let wear=1.-smoothstep(.286,.537,trace.r+.13*vein);
        let grey=vec3f(.871,.994,1.312);
        let rain=mix(vec3f(1.),vec3f(.653,.603,.562),scar);
        let value=1.-.374*seam+.346*weather+.197*field+.192*fleck+.133*vein;
        let bark=span*mix(vec3f(1.),grey,wear)*rain;
        pigment*=vec3f(1.-span)+bark*value;
        let scratch=.18*vein-.098*fleck;
        perturbed=unit(perturbed+span*(scratch*t+b*(.12*seam+.052*fleck)));
        rough=clamp(rough+span*(.076*scar+.043*wear-.103*seam),.361,.927);
      }
      if(mode==21u&&id==5u){
        // The grass scan spans one mat. Short grooves and split straw
        // parallel to the grain are band limited by the pixel footprint.
        let fine=1.-smoothstep(.339,1.21,412.*max(abs(dx.x),abs(dy.x)));
        let chaff=noise(v.uv*vec2f(412.,8.7))-.5;
        let tow=noise(v.uv*vec2f(109.8,3.81))-.5;
        let dry=noise(v.p.xz*1.196+.79*v.p.y);
        let tan=mix(vec3f(.806,.872,.789),vec3f(1.191,1.206,1.188),dry);
        let strand=noise(v.uv*vec2f(54.21,1.449))-.5;
        let patches=noise(v.p.xz*.471-.627*v.p.y);
        let darken=smoothstep(.581,.889,patches+.331*strand+.24*tow);
        let mildew=mix(vec3f(1.02,1.,.981),vec3f(.376,.418,.324),darken*.737);
        pigment*=tan*mildew*(.998+.39*tow+.615*fine*chaff+.297*strand);
        perturbed=unit(mix(n,perturbed,.979)+t*(.121*tow+.268*fine*chaff+.107*strand));
        rough=mix(.824,rough,.47);
        ao*=.947+.106*(tow+.5);
      }
      let world=v.p;
      let sheet=select(select(world.xy,world.zy,abs(n.x)>abs(n.z)),world.xz,abs(n.y)>.73);
      let erosion=textureSampleLevel(atlas,repeatTex,sheet*.172+vec2f(.271,.615),8,clamp(log2(max(.02,d*.134)),0.,7.)).g*17.2;
      let coarse=textureSampleLevel(atlas,repeatTex,spin(sheet,.46)*.039,8,clamp(log2(max(.02,d*.038)),0.,7.)).r*15.3;
      if(id==46u){
        // Sandals polish the centre. Loose stone, water and packed earth
        // collect beside the raised curbs. Use the actual road section.
        let path=abs(v.rim.x+.062*(coarse-.9)+.04*(erosion-.71));
        let sand=textureSampleGrad(atlas,repeatTex,v.uv*.571,6,dx*.571,dy*.571);
        let gravel=textureSampleGrad(atlas,repeatTex,v.uv*1.837,32,dx*1.837,dy*1.837);
        let gravelTrace=textureSampleGrad(surface,repeatTex,v.uv*1.837,15,dx*1.837,dy*1.837);
        let edges=smoothstep(.184,.521,path+.046*(coarse+erosion-1.89)+.129*(sand.r-.5));
        let scuff=smoothstep(.174,.583,gravel.r+.157*coarse);
        let loose=mix(gravel.rgb*vec3f(1.46,1.48,1.57),sand.rgb*vec3f(.937,.99,1.06),scuff*.82);
        let firm=mix(pigment*vec3f(1.27,1.11,1.),sand.rgb*v.color*vec3f(1.13,1.37,1.66),smoothstep(.332,.617,sand.r));
        pigment=mix(firm,loose*v.color,edges);
        let slope=2.*(gravelTrace.xy-.5);
        let aggregate=unit(n+.841*(slope.x*t-slope.y*b));
        perturbed=unit(mix(perturbed,aggregate,edges));
        ao=mix(ao,gravelTrace.a,edges*.67);
        rough=mix(.76,.948,edges);
      }
      let age=clamp(.48+.295*coarse+.261*erosion,.56,1.21);
      let border=min(v.rim.xz,v.rim.yw);
      let chip=1.-smoothstep(.0,.069,min(border.x,border.y)*1.5);
      let damp=(1.-smoothstep(1.49,2.44,world.y+.55*(erosion-.91)))*(1.-abs(n.y)*.79);
      let wet=1.-smoothstep(.016,.64,world.y+.21*(erosion-1.));
      pigment*=age*mix(vec3f(1.),vec3f(.65,.585,.49),damp);
      pigment*=mix(vec3f(1.),vec3f(.383,.381,.267),wet);
      rough=mix(rough,.253,wet);
      if(mode==19u){
        // Each step covers one period. The integrated fundamental fades
        // continuously as the pixel footprint reaches one tread. Keep
        // the broad polished paths and occasional courses visible.
        let t=v.rim.x;
        let footprintWidth=clamp(footprint,.002,1.)*PI;
        let coverage=sin(footprintWidth)/footprintWidth;
        let stair=fract(t);
        let ledge=-cos(t*TAU)*coverage;
        let back=abs(stair-.5);
        let visibility=1.-smoothstep(.006,.067,v.rim.y);
        let close=1.-smoothstep(19.,61.,d);
        let x=abs(v.p.x)-12.;
        let horizontal=abs(x);
        let scuff=exp(-.169*square(x-.811*sin(.039*t)-.521))+.359*exp(-.876*square(x+6.1));
        let reach=1.-smoothstep(7.61,10.72,horizontal);
        let clean=(1.-smoothstep(.096,.376,back))*(1.-v.rim.z);
        let bed=noise(vec2f(x*.841,t*.051));
        let ash=noise(vec2f(x*.311,t*.127))*.337+coarse*.439+erosion*.221;
        let stain=clamp(.756+.332*ash+.14*bed,.733,1.23);
        let course=.779+.236*smoothstep(.193,1.076,abs((t-66.)/11.-round((t-66.)/11.))*4.2);
        let e=.827+.256*scuff+.157*reach;
        let grey=vec3f(1.21,1.224,1.206);
        let dull=mix(vec3f(.66,.573,.471),grey,.387+.593*reach);
        pigment*=dull*e*stain*course*(1.+.415*v.rim.z*ledge+.181*clean)*(1.053-.419*v.rim.z);
        ao*=1.-.238*visibility*close;
        rough=mix(rough,.513,scuff*clean*.66);
      }
      if(world.y<1.95&&f.shallows.y>.001){
        let axis=vec2f(world.x+world.z,world.y);
        let stone=id==2u||id==41u||id==45u;
        let spall=noise(axis*vec2f(4.37,11.36));
        let splash=noise(axis*vec2f(1.33,3.81))-.5;
        let stain=world.y+.11*(erosion-.89)+.24*splash+.079*(spall-.5);
        let film=1.-smoothstep(.008,.25,stain+.067*(.5-spall));
        let dry=smoothstep(.48,1.29,stain);
        let green=(1.-dry)*smoothstep(.29,.78,spall*.71+.32*coarse+.371*splash);
        let salts=exp(-square((stain-.424)*12.))*(.21+.79*spall);
        let algae=mix(vec3f(.365,.49,.217),vec3f(.668,.79,.456),spall);
        let newColor=pigment*mix(vec3f(1.),algae,green*select(.5,.867,stone));
        pigment=mix(pigment,newColor+(.036*salts+.003)*vec3f(1.,.913,.767),f.shallows.y);
        let stoneRough=mix(clamp(trace.b+.14,.63,.98),.357+.28*spall,film);
        rough=mix(rough,stoneRough,f.shallows.y);
      }
      if(f.lens.z>.001&&d<216.&&mode!=3u&&mode!=10u&&mode!=14u&&mode!=15u){
        let strength=f.lens.z*(1.-smoothstep(148.,216.,d));
        let near=abs(world.y-1.614);
        let axial=abs(n.y);
        let chalk=textureSampleLevel(atlas,repeatTex,sheet*vec2f(.374,.318)-.26,8,clamp(log2(max(.02,d*.31)),0.,6.)).g*16.8;
        let dust=clamp(.481*coarse+.339*erosion+.247*chalk,.17,1.6);
        let uvQ=spin(sheet,.582)*.271;
        let dd=vec2f(length(dpX),length(dpY));
        let mip=clamp(log2(max(.01,max(dd.x,dd.y)*287.)),0.,9.);
        let site=textureSampleLevel(districtUse,bilinear,(world.xz+.15*vec2f(erosion-.9,chalk-.83))/1408.+.5,0.);
        if(mode==18u&&world.y>9.&&axial<.712){
          // Fine runoff follows the fall line, even on the battered
          // walls. Broken limewash reveals rough pink aggregate.
          let wallUv=sheet*vec2f(.278,.061);
          let flow=textureSampleLevel(atlas,repeatTex,wallUv,8,mip-.71).g*18.;
          let dusting=textureSampleLevel(atlas,repeatTex,sheet*.292,31,mip+.138).rgb;
          let flake=textureSampleLevel(surface,repeatTex,sheet*.292,14,mip+.074);
          let run=vec2f(sheet.x*12.44,sheet.y*.63)+noise(sheet*.631)*.71;
          let tint=noise(run*vec2f(.39,1.))*.5+noise(run*vec2f(1.98,1.713))*.31+noise(sheet*4.67)*.19;
          let scar=.476*dust+.179*flow+.314*tint+.44*flake.a+.12*dusting.x;
          let lime=1.-smoothstep(.847,.946,scar);
          let pigmentDye=clamp(.756+.153*flow+.332*(tint-.27)+.117*(chalk-.724),.54,1.129);
          let ochre=vec3f(.326,.196,.128)*flow+dusting*vec3f(.612,.55,.37);
          let dustColor=mix(vec3f(.74,.605,.572),vec3f(1.034,1.,.99),smoothstep(.393,1.29,flow));
          let erosionColor=mix(dustColor*pigment*pigmentDye,ochre,lime*.526);
          pigment=mix(pigment,erosionColor,strength);
          let substrate=unit(n+1.557*(t*(flake.x-.5)-b*(flake.y-.5)));
          perturbed=unit(mix(perturbed,substrate,strength*(.12+.69*lime)));
          rough=mix(rough,mix(.781,flake.b,lime),.39*strength);
        }
        if(near<.173&&axial>.725&&(id==3u||id==6u||id==46u||id==2u||id==1u)){
          // Dust is polished away along the heavily used parts of the lane.
          // Moist soil, grit and organic material collect beside objects.
          let scuff=site.z;
          let dirt=site.r;
          let roots=site.g;
          let coast=textureSampleLevel(banks,bilinear,world.xz/6144.+.5,0.).x;
          let shore=smoothstep(.004,.077,coast);
          let trace=textureSampleLevel(surface,repeatTex,uvQ,15,mip);
          let grit=textureSampleLevel(atlas,repeatTex,uvQ,32,mip+.371).rgb;
          let clay=textureSampleLevel(atlas,repeatTex,uvQ*.536,33,mip-.412).rgb;
          let dry=clay*vec3f(1.03,1.113,1.279);
          let loose=grit*vec3f(1.197,1.156,1.09);
          let aggregate=mix(dry,loose,smoothstep(.252,.696,.45*grit.r+.34*erosion));
          let pattern=clamp(.37+.52*grit.r+.28*chalk+.331*coarse,.61,1.66);
          let edge=clamp(dirt+.57*roots+.34*shore,0.,1.);
          let weight=dust+.521*pattern;
          let track=smoothstep(.46,1.,scuff)*smoothstep(.87,1.56,weight);
          let bark=smoothstep(.28,.72,roots+.36*(1.438-weight)-.22*track);
          let ceremonial=(1.-smoothstep(100.,111.,max(abs(world.x),abs(world.z))));
          let deposition=.238*(1.-track)+.613*edge+.36*roots+.409*(1.38-weight)+.417*(1.-trace.a)-.107*ceremonial;
          let scatter=smoothstep(.391,.952,deposition);
          let mud=.23*roots+.56*bark;
          let grains=max(bark,scatter*.941);
          var albedo=mix(pigment*mix(vec3f(.889,.844,.777),vec3f(1.11,1.064,1.043),track),aggregate,grains);
          albedo*=mix(vec3f(1.),vec3f(.419,.438,.246),mud);
          let wet=clamp(1.-.227*shore-.337*dirt*dirt-.301*bark,.417,1.07);
          albedo*=wet*clamp(.63+.379*dust,.69,1.14);
          let slope=vec2f(trace.x-.5,trace.y-.5)*1.881;
          let ground=unit(vec3f(slope.x*.834+slope.y*.55,1.,-.55*slope.x+.834*slope.y));
          perturbed=unit(mix(perturbed,ground,grains*strength));
          pigment=mix(pigment,albedo,strength);
          ao*=mix(1.,(.816+.184*trace.a)*(1.-.48*pow(dirt,6.)),strength);
          rough=mix(rough,clamp(.959-.151*track-.251*shore,.53,1.),strength);
        }else if(layer==1u&&(mode>=64u||mode==20u||mode==25u)){
          let distanceToLip=min(border.x,border.y);
          let relief=textureSampleLevel(atlas,repeatTex,uvQ*.64,30,mip).rgb;
          let trace=textureSampleLevel(surface,repeatTex,uvQ*.64,13,mip-.443);
          let scratch=textureSampleLevel(atlas,repeatTex,sheet*vec2f(.92,.13),8,mip).g*18.;
          let hard=saturate(1.-distanceToLip*.761);
          let drip=saturate(.45*scratch+.35*chalk+.266*erosion);
          let leak=saturate(site.w+.44*hard)*axial;
          let rain=1.-smoothstep(1.754,3.18,world.y+.525*(chalk-.737));
          let erode=.672*chalk+.176*erosion+.289*coarse+.21*trace.a+.118*drip;
          let loss=.492*rain+.16*hard+.347*leak+.145*(1.-drip);
          let hole=(1.-smoothstep(.551,.678,erode-loss))*(1.-axial);
          let stone=relief*vec3f(1.588,1.844,2.144);
          let slope=(trace.xy-.5)*1.886;
          let exposed=unit(n+t*slope.x-b*slope.y);
          let grime=mix(vec3f(.307,.294,.238),vec3f(1.038,1.022,.991),saturate(.423+.574*dust-.278*loss-.18*rain-.154*hard*(1.-drip)));
          var albedo=mix(pigment,stone,hole*.927)*grime;
          let lower=1.-smoothstep(.0,1.,v.rim.z);
          let run=smoothstep(.46,.994,1.33-drip)*hard;
          albedo*=1.-.17*run-.24*lower*(1.-axial)-.147*leak;
          ao*=mix(1.,(1.-.316*leak-.19*lower*(1.-axial))*mix(1.,trace.a,hole),strength);
          perturbed=unit(mix(perturbed,exposed,hole*strength));
          if(axial<.731&&d<94.){
            let fall=wallCoat(world,n,v.rim,albedo,perturbed,mip);
            let coat=(1.-smoothstep(.372,.731,axial))*(1.-smoothstep(43.,94.,d))*(1.-.841*hole);
            albedo=mix(albedo,fall.colour,coat);
            ao*=mix(1.,fall.cavity,coat*strength);
            rough=mix(rough,fall.roughness,coat*strength);
            perturbed=unit(mix(perturbed,fall.direction,coat*strength));
          }
          pigment=mix(pigment,albedo,strength);
        }
      }
      if(layer==1u){
        let under=textureSampleGrad(atlas,repeatTex,v.uv*.73+vec2f(.164,.88),2,dx*.73,dy*.73).rgb;
        let scar=1.-smoothstep(.46,.688,.68*erosion+.32*coarse-.097*chip);
        pigment=mix(pigment,mix(under,vec3f(.44,.385,.315),.153),scar*.58+chip*.056);
      }
    }
  }
  if(mode==11u&&(v.flags.y&16711680u)!=0u){
    // A wet fibre darkens much more than skin. Small changes in
    // film thickness leave beads visible across the shoulder and hair.
    // Noise follows the real UVs while the person turns and climbs.
    let wet=f32((v.flags.y>>16u)&255u)/255.;
    let skin=layer>=17u&&layer<=20u;
    let hair=layer==21u;
    let cloth=id==51u||id==23u||id==48u;
    if(skin||cloth||hair){
      let ripple=noise(v.uv*vec2f(183.,57.));
      let bead=smoothstep(.67,.96,noise(v.uv*vec2f(306.,248.)+.29*ripple));
      let damp=wet*(.792+.208*ripple);
      let dye=select(select(.847,.579,hair),.483,cloth);
      pigment*=mix(1.,dye,damp);
      let finish=select(.231,.369,cloth)+.11*(ripple-.5)-.077*bead;
      rough=mix(rough,finish,damp);
      perturbed=unit(perturbed+(t*(ripple-.5)+b*(bead-.173))*.153*wet);
    }
  }
  if((mode==16u||mode==13u)&&id==0u&&d<18.){
    // Hand-shaped ears on the vessels and small turned goods. Their
    // tube charts follow the curve, including on an airborne sherd.
    let span=1.-smoothstep(8.,18.,d);
    let snub=vec2f(.62,.348);
    let q=v.uv*snub;
    let ware=textureSampleGrad(surface,repeatTex,q,18,dx*snub,dy*snub);
    let heat=textureSampleGrad(atlas,repeatTex,q*1.7,33,dx*snub*1.7,dy*snub*1.7).r;
    let glaze=saturate(.518+heat*.797);
    let score=2.*ware.xy-1.;
    pigment*=1.+span*clamp(2.35*(heat-.144),-.31,.308);
    perturbed=unit(perturbed+span*(t*score.x+b*score.y)*1.48);
    rough=mix(rough,mix(.756,ware.b,glaze),span);
  }
  if(mode==5u&&id==0u&&v.uv.x>=7.99){
    // Ridges are parallel to the leaf. Water loss and abrasion first
    // show on the raised lip and on the imprint of the previous blade.
    n=select(-n,n,exposed);
    let q=v.uv;
    let across=q.x-2.*floor((q.x+.01)*.5)-.5;
    let edge=abs(across)*2.08;
    let tip=smoothstep(.862,1.,q.y);
    let wear=smoothstep(.556,.921,edge);
    let extent=length(dx)+length(dy);
    let fine=1.-smoothstep(.012,.116,extent);
    let detail=1.-smoothstep(.0016,.021,extent);
    let stain=noise(q*vec2f(4.7,22.37));
    let side=noise(q*vec2f(21.39,14.73));
    let fibre=noise(q*vec2f(64.,7.12));
    let ridge=(1.-smoothstep(.012,.064,abs(edge+.113*sin(q.y*9.)-.654-.087*stain)))*fine;
    let white=(.071*ridge+.043*wear)*smoothstep(.091,.55,q.y);
    let scab=smoothstep(.71,.846,.59*stain+.41*side)*(wear+.25*tip)*fine;
    let score=(fibre-.5)*detail;
    let cloud=(stain-.5)*.41+(side-.5)*.153;
    pigment*=1.16+cloud*fine+.37*score;
    pigment+=vec3f(.974,1.033,1.167)*white;
    pigment=mix(pigment,vec3f(.146,.079,.037),scab*.78);
    perturbed=unit(n+t*(.237*score+.061*sign(across)*ridge+.223*scab)+b*(.087*cloud*fine));
    rough=.432+.077*wear+.104*cloud+.228*scab-.093*score;
    ao*=.719+.281*smoothstep(.016,.52,q.y);
  }
  if(mode==24u&&id==0u){
    let lightGate=1.-smoothstep(.023,.113,length(dx)+length(dy));
    if(v.uv.x>=3.99&&v.uv.x<=5.01){
      // Pale primary rib and tapering lateral veins, rolled lengthwise.
      let q=v.uv-vec2f(4.5,0.);
      let crease=1.-smoothstep(.004,.037,abs(q.x));
      let ribs=9.*(q.y+abs(q.x)*.486+q.x*q.x*.312);
      let lattice=1.-smoothstep(.0,.127,abs(fract(ribs)-.5));
      let vein=(crease*.416+lattice*.173)*lightGate;
      let stoma=noise(v.uv*vec2f(71.1,34.77))-.5;
      pigment*=vec3f(1.,1.,1.)+vein*vec3f(1.,.774,.409)+.173*stoma;
      perturbed=unit(n+lightGate*(t*(.22*sign(q.x)*crease+.187*stoma)+b*.109*lattice));
      rough=.606+.128*stoma+.128*vein;
    }else if(v.uv.x>=5.99){
      let bloom=noise(v.uv*27.8);
      pigment=mix(pigment,pigment*vec3f(1.416,1.267,1.594),bloom*.28);
      rough=.608+.183*bloom;
    }else{rough=.717;}
  }
  if(mode==1u&&(id==26u||(id==9u&&v.uv.x<.875))&&f.plumage.x>.0){
    let axes=webAxes(perturbed,b,t,v.uv,id==26u);
    return Coating(pigment,rough,ao,n,perturbed,axes[0],axes[1],fibre);
  }
  if((id==21u||id==52u)&&d<11.){
    // The braid uses U for length. On a flat lock the long axis is V.
    // Straighten each chart before following a clump down the head.
    let solid=id==52u;
    let cap=solid&&v.uv.x>1.67;
    let lone=solid&&v.uv.x<-.016;
    let grain=select(v.uv.yx,v.uv,solid);
    let sx=select(g.dx.yx,g.dx,solid);let sy=select(g.dy.yx,g.dy,solid);
    let lengthAxis=select(b,t,solid);let sideAxis=select(t,b,solid);
    let strength=f.softness.y*(1.-smoothstep(6.42,11.,d))*select(1.,.136,lone);
    // The outside row of a tied braid has many starts and ends. A
    // single twist has short adjoining bundles and irregular ridges.
    let rates=select(vec2f(25.,286.),select(vec2f(17.,97.),vec2f(6.7,517.),cap),solid);
    let pitch=rates*max(abs(sx),abs(sy));
    let reach=1.-smoothstep(.23,1.43,max(pitch.x,pitch.y));
    let group=1.-smoothstep(.28,2.27,max(pitch.x,pitch.y)*.201);
    let v0=grain*rates;
    let sweep=sin(v0.x*1.32+.281*v0.y)+.416*sin(.583*v0.y-.634*v0.x);
    let crossLock=v0.y+.362*sweep;
    let bundle=noise(vec2f(.671*v0.x,crossLock*.203))-.5;
    let thread=noise(vec2f(.154*v0.x,crossLock+bundle*.777))-.5;
    let fleck=noise(vec2f(1.394*v0.x,crossLock*1.842+.211*sweep))-.5;
    let glint=clamp((1.19*thread+.717*fleck)*reach+bundle*group,-.853,.984);
    let tilt=strength*(.401*thread*reach+.296*bundle*group+.069*group*sweep);
    let side=strength*(.522*glint+.116*group*sweep);
    let flow=unit(lengthAxis+tilt*sideAxis);
    perturbed=unit(perturbed+side*sideAxis+lengthAxis*(.336*tilt+.113*glint*strength));
    // Keep separate diffuse values for deep, overlapped locks and
    // bright flyaways. Roughness changes along each short fibre.
    let pale=smoothstep(.389,.826,glint);
    let lock=clamp(1.12+.79*glint+.421*bundle*group,.399,2.016);
    pigment=mix(pigment,pigment*lock+vec3f(.0038,.0027,.0021)*max(.0,.58+glint+pale),strength);
    rough=clamp(rough+strength*(.121-.238*glint+.094*group*bundle),.202,.914);
    return Coating(pigment,rough,ao,n,perturbed,select(flow,b,solid),select(t,flow,solid),fibre);
  }
  return mineralCoat(v,g,Coating(pigment,rough,ao,n,perturbed,b,t,fibre),eye,d);
}
fn highlandLight(v:VS,m:Coating)->vec3f{
  let id=v.flags.x;let mode=v.flags.y&65535u;
  let ray=f.eye.xyz-v.p;
  let eye=unit(ray);
  let d=length(ray);
  let n=m.n;
  if(id==30u){return mountain(v.p,n,v.uv,m.pigment,eye);}
  if(id==31u||id==40u){return distant(v.p,n,m.pigment,eye,d,id==40u||mode==12u);}
  if(id==33u){return vec3f(3.6,1.72,.213)*m.pigment;}
  {
    // Narrow flows and the settling pool at the end of the aqueduct.
    let coord=v.p.xz+vec2f(.37,-2.071)*v.p.y;
    let a=noise(coord*vec2f(7.4,11.7)+f.eye.w*vec2f(.156,3.1));
    let c=noise(coord*vec2f(13.1,8.5)+f.eye.w*vec2f(-1.5,2.6));
    let watern=unit(n+vec3f(a-.5,c*a-.25,c-.5)*.16);
    let r=reflect(-eye,watern);
    let lit=shadow(v.p,watern,false);
    let shallow=m.pigment*(.135+lit*sunColor()*.107)*(.731+.39*a);
    let fresnel=.033+.692*pow5(1.-saturate(dot(eye,watern)));
    let radiance=mix(shallow,skyColor(r)*(.45+.55*lit),fresnel);
    return aerial(radiance,-eye,d,(v.p.y+f.eye.y)*.5);
  }
}
fn avianLight(v:VS,m:Coating)->vec3f{
  let eye=unit(f.eye.xyz-v.p);
  // Feather and cornea share the geometric normal and the same
  // incident beam. Keep the whole shadow traversal before the fork.
  let sunlit=shadow(v.p,m.n,true);
  // Evaluate the lighting field once for the whole avian pass. Use the
  // iris axis behind the refracting shell, and the web on every feather.
  let optic=v.flags.x==36u;
  var n=m.perturbed;
  if(optic){n=cornealAxis(m.n,m.t,m.b,v.uv);}
  let access=skyAccess(v.p,select(m.n,n,optic));
  let ambient=mix(vec3f(.175,.119,.083),vec3f(.307,.408,.541),n.y*.5+.5);
  let reflectedLight=vec3f(1.,.698,.402)*(access.y*(.77-.38*n.y)+access.z*.16);
  let cornealFill=mix(vec3f(.112,.079,.051),vec3f(.423,.442,.472),access.x);
  let prior=select(ambient*access.x+reflectedLight,cornealFill,optic);
  // Istrian stone and water return light into the wing even when
  // the eagle drops into the shadow of the arch.
  let steps=basinStrength(v.p);
  let quay=vec3f(.211,.163,.124)*(.6+.4*n.y);
  let channel=vec3f(.064,.172,.136)*(.7-.3*n.y);
  let returnFlux=mix(quay,channel,1.-smoothstep(1.5,9.4,v.p.y));
  // The bright side of the cloud deck lifts the open dorsal plane
  // once the eagle is above the roofs. Keep the occluded roots dense.
  let layer=.346*smoothstep(13.,35.,v.p.y)+.654*smoothstep(84.,678.,v.p.y);
  let vault=vec3f(.156,.184,.207)*(.25+.75*max(.0,n.y));
  let warm=vec3f(.167,.137,.096)*max(0.,dot(n,unit(vec3f(.076,.82,-.57))));
  let highSky=(vault+warm)*layer*(.29+.71*m.ao);
  let sky=volumeIrradiance(v.p,n,m.n,1u,prior)*f.params.z+returnFlux*(steps*(.19+.77*(1.-sunlit)))+highSky;
  if(optic){
    let cornea=raptorEye(v.p,m.n,eye,m.t,m.b,v.uv,m.fibre.w,sunlit,sky);
    if(v.p.y<.23&&usePrism()){return belowLake(cornea,v.p,m.n,eye,cornea,1.,true);}
    return cornea;
  }
  let color=featherBSDF(v.p,m.perturbed,m.n,eye,m.pigment,m.rough,m.ao,m.b,m.t,v.uv,m.fibre,v.flags.x==26u,v.prior.z,sunlit,sky);
  return mediumLight(v,m,eye,color);
}
fn townLight(v:VS,m:Coating)->vec3f{
  let eye=unit(f.eye.xyz-v.p);
  let id=v.flags.x;let mode=v.flags.y&65535u;
  if(id>=17u&&id<=20u){skinOptics=m.fibre.xy;}
  var color=lighting(v.p,m.perturbed,m.n,eye,m.pigment,m.rough,m.ao,id,mode,select(m.b,m.t,id==52u),v.uv);
  if(venetianGlass){
    // Tetti L/H: a shaded coppi roof takes about half its light as warm bounce from the sunlit roofs and
    // walls around it (bounce/sky ~1, E_bounce ~2% of the sun's). The game's shaded roofs read grey-magenta.
    // A constant warm term is invisible under direct sun (~14x larger) and dominant in shade.
    // Walls too (Tetti L/N): shaded walls under eaves and in narrow gaps went near-black; bounce there is 1-8x the sky.
    let roofTile=id==74u||id==111u;
    let tile=mix(vec3f(dot(m.pigment,vec3f(.2126,.7152,.0722))),m.pigment,select(.6,.7,roofTile));
    // Paving already sees the open sky; the deficit is on vertical and downward faces.
    let open=select(1.-smoothstep(.3,.8,m.n.y),.55+.45*saturate(m.n.y),roofTile);
    color+=tile*sunColor()*vec3f(.30,.22,.18)*(select(4.,6.,roofTile)/14./3.14159)*mix(m.ao,1.,select(.6,0.,roofTile))*open;
  }
  if(venetianGlass&&id==116u){
    // Cycles (Luce C): a bridge soffit sees no sky. The crown goes near-black (29,15,5),
    // only the haunches near the water carry warm bounce (~5x crown). The probe fill is too even here.
    let down=smoothstep(.15,.9,-m.n.y);
    let low=1.-smoothstep(.5,2.8,v.p.y);
    color*=mix(1.,.2+.45*low,down)*mix(vec3f(1.),vec3f(1.04,.94,.8),down);
  }
  if(venetianGlass&&v.p.y<4.74&&v.p.y>-.152&&
      (id==116u||id==99u||id==73u||id==86u||id==115u||id==71u)){
    // The rio is in open shade. Its vault sees a strip of reflected
    // daylight from the mouth of the canal. Fold the ripples toward
    // both spandrels and attenuate the return under the first storey.
    let delta=v.p.xz-vec2f(4.445,-13.245);
    let u=dot(delta,vec2f(.76792365,.64054139));
    let q=dot(delta,vec2f(.64054139,-.76792365));
    let bank=q+122.736+.169*(u-52.);
    let court=smoothstep(14.,24.2,u)*(1.-smoothstep(43.,67.,u))*
      (1.-smoothstep(3.45,9.07,abs(bank)))*(1.-smoothstep(24.,49.,distance(v.p,f.eye.xyz)));
    if(court>.002){
      let t=f.eye.w;
      let h=max(0.,v.p.y);
      let broad=vec2f(u-.56*h,bank+.318*h);
      let flex=noise(broad*.842+vec2f(-.281,.168)*t);
      let swell=noise(broad*vec2f(1.397,.763)+vec2f(.247,-.379)*t+.496*flex);
      let focus=broad*vec2f(1.177,1.324)+vec2f(.298*swell,.497*flex);
      let a=dot(focus,vec2f(4.39,1.429))+2.26*t+1.39*swell;
      let b=dot(focus,vec2f(-2.46,3.293))-1.58*t+.779*cos(a*.833);
      let c=dot(focus,vec2f(1.91,-3.06))+1.13*t+1.173*sin(b*.49);
      let drift=.566*sin(a)+.298*cos(b)+.471*sin(c);
      let caustic=exp(-22.4*drift*drift)*(.286+.714*flex);
      let tilt=.32+.68*smoothstep(-.23,.92,-m.n.y);
      let datum=(1.-smoothstep(.428,4.61,h))*(1.-smoothstep(.28,.81,m.n.y));
      let seen=court*datum*tilt*m.ao*(1.-smoothstep(29.,74.,u)*.774);
      let wash=vec3f(.0039,.0103,.0121)*(.746+.581*swell);
      let ribbon=vec3f(.042,.052,.043)*caustic;
      color+=seen*(.361+1.279*m.pigment)*(wash+ribbon);
    }
  }
  if(id==76u||id==107u||id==126u){
    let fresnel=.061+.61*pow5(1.-saturate(dot(eye,m.n)));
    let r=reflect(-eye,m.perturbed);
    let glint=min(vec3f(1.347),skyColor(r))*(.22+.76*smoothstep(.017,.473,r.y));
    if(id==126u||(!venetianGlass&&id==76u&&v.uv.x>=32.)){
      // In a narrow street a pane reflects the house across the way
      // long before it can see blue sky. Use the local light probes'
      // measured opening and return radiance for that split.
      let facing=dot(r,skyWindow.xyz);
      let reach=1.-clamp(.093+skyWindow.w*.955,.077,.891);
      let opening=smoothstep(reach-.154,reach+.136,facing);
      let opposite=.861*min(wallReturn.xyz,vec3f(.66))+vec3f(.047,.041,.038);
      let sight=fieldTrust*(1.-smoothstep(46.,78.,distance(v.p,f.eye.xyz)));
      let mirror=mix(glint,mix(opposite,glint,opening),sight);
      let clean=1.-smoothstep(.339,.661,m.rough);
      color=mix(color,mirror,fresnel*.681*clean);
      if(id==126u){
        color+=m.pigment*vec3f(.37,.319,.266)*clean;
      }
    }else{
      color=mix(color,glint,fresnel*.741);
    }
  }
  if(id==83u){color+=vec3f(1.54,.634,.201)*m.pigment;}
  if(id==120u){
    // The lighter face looks through the sheet towards the sky. Sample
    // the transmitted daylight and retain exterior sky reflections.
    let facing=smoothstep(.19,.46,m.pigment.g);
    let rim=.061+.731*pow5(1.-saturate(dot(eye,m.n)));
    let r=reflect(-eye,m.perturbed);
    let outside=min(vec3f(2.),skyColor(r));
    let beam=directSky*saturate(-dot(m.n,f.sun.xyz));
    let through=m.pigment*(vec3f(.514,.622,.703)+beam*vec3f(.911,.668,.43));
    color=mix(.289*color+facing*through,outside,rim*(.68-.54*facing));
  }
  if(mode==1u&&(id==37u||id==57u||id==58u)){
    color+=keratinBounce(v.p,m.perturbed,eye,m.pigment,m.rough,m.ao,id,v.uv);
  }
  return mediumLight(v,m,eye,color);
}
fn mediumLight(v:VS,m:Coating,eye:vec3f,color:vec3f)->vec3f{
  let id=v.flags.x;let mode=v.flags.y&65535u;
  let d=distance(f.eye.xyz,v.p);
  let n=m.n;let perturbed=m.perturbed;let pigment=m.pigment;let ao=m.ao;
  // Preserve both axes. A meniscus can span the pores in stone. Keep
  // the rough surface beneath it so the two sets of highlights differ.
  if(f.screen.z==1.&&d<577.&&mode!=1u&&!((id==63u||id==41u||id==1u||id==6u||id==2u)&&coveredFloor(v.p))){
    let slope=directionCode(perturbed,12u);
    let plane=directionCode(n,8u);
    let rough=u32(round(31.*saturate(m.rough)));
    let sun=u32(round(63.*irradianceMask.x));
    let dome=u32(round(31.*irradianceMask.y));
    interfaces=vec2u(slope|((id+1u)<<24u),plane|(rough<<16u)|(sun<<21u)|(dome<<27u));
  }
  if(f.screen.z==1.&&d<236.){
    let thin=id==61u||id==66u||id==123u||mode==16u||mode==1u||mode==14u||canopyMaterial(id)||id==16u||mode==24u;
    let size=select(select(select(.416,.196,mode==11u||mode==13u||mode==17u),.082,thin),-.103,id>=17u&&id<=20u);
    let face=unit(mix(n,perturbed,.129));
    transfer=vec2u(pack4x8unorm(vec4f(sqrt(max(vec3f(0.),pigment)),diffuseShare)),
                   pack4x8snorm(vec4f(face,size)));
  }
  if(v.p.y<.26&&(usePrism()||f.focus.y<.22||f.dive.x>.001)){
    return belowLake(color,v.p,perturbed,eye,pigment,ao,mode==1u);
  }
  return aerial(color,-eye,d,(v.p.y+f.eye.y)*.5);
}
struct Film {
  @location(0) color:vec4f,
  @location(1) motion:vec4f,
}
struct OpaqueResult {
  @location(0) color:vec4f,
  @location(1) motion:vec4f,
  @location(2) material:vec2u,
  @location(3) interfaceBits:vec2u,
}
fn assemble(v:VS,g:Differentials)->OpaqueResult{
  let radiance=shade(v,g);
  let delta=ndcToUv(v.prior.xy/max(.0001,v.prior.w))-v.h.xy/f.screen.xy;
  return composeSurface(v,radiance,delta);
}
fn composeSurface(v:VS,radiance:vec3f,delta:vec2f)->OpaqueResult{
  // A fractional response coefficient travels beside the true motion
  // vector. Keep the water and spray at the fast end of the range.
  let mode=v.flags.y&65535u;
  let blade=mode==10u&&(v.flags.x==16u||canopyMaterial(v.flags.x));
  let actor=mode==11u||mode==13u||mode==17u;
  let response=select(select(select(.0,.18,mode==5u||blade||mode==22u),.125,actor),.0625,mode==1u);
  // The path field already knows about static neighbours. Retain the
  // short-range visibility of moving feet, skirts and birds above it.
  // Negative values identify receivers illuminated by the angular
  // field. Atmospheric layers preserve this channel through compositing.
  let influence=select(.922-.263*pathTrust,-localCone.w,localCone.w>.001&&pathTrust<.001);
  let nearby=select(influence,.53,mode==1u);
  if(f.nearby.w==4.){
    return OpaqueResult(vec4f(pathTrust,pathExposure,.17,.9),vec4f(delta,v.prior.w,response),transfer,interfaces);
  }
  if(f.nearby.w==5.){
    return OpaqueResult(vec4f(localCone.w,localAperture,.13,.9),vec4f(delta,v.prior.w,response),transfer,interfaces);
  }
  return OpaqueResult(vec4f(radiance,nearby),vec4f(delta,v.prior.w,response),transfer,interfaces);
}
@fragment fn opaque(v:VS)->OpaqueResult{return assemble(v,gradients(v));}
@fragment fn reflected(v:VS)->@location(0) vec4f{return vec4f(shade(v,gradients(v)),1.);}
@fragment fn sky(v:Screen)->Film{
  let p=projectBack(v.uv,0.);
  let ray=unit(p-f.eye.xyz);
  let prior=f.previous*vec4f(skyTravel(ray),0.);
  if(f.eye.y<-.327){
    return Film(vec4f(deepSky(ray),1.),vec4f(ndcToUv(prior.xy/prior.w)-v.uv,10000.,0.));
  }
  return Film(vec4f(skyColor(ray)*select(1.,1.105,f.sun.y>.6),1.),vec4f(ndcToUv(prior.xy/prior.w)-v.uv,10000.,0.));
}
@fragment fn mirrorSky(v:Screen)->@location(0) vec4f{
  let ray=unit(projectBack(v.uv,0.)-f.eye.xyz);
  let origin=f.eye.xyz+ray*clamp(-f.eye.y/max(.002,ray.y),.0,AIR_END);
  return vec4f(aboveWater(origin,ray),1.);
}
`,t0=`// Local materials share the physical light and exposure used for the
// eagle. Only this material decoder knows about the two building kits.
fn thinStrip(v:f32,r:f32,foot:f32)->f32{
  let a=max(.0003,foot*.74);
  return (1.-smoothstep(r-a,r+a,abs(v)))*min(1.,r/a+.081);
}
// A shallow view into the occupied houses beside the Thames. A single
// eye ray in the window frame intersects floor, exposed ceiling joists,
// back and side walls. These are optical details behind closed windows.
// Open rooms retain their real geometry and independent contacts.
fn throughQuarries(uv:vec2f,look:vec3f,blur:f32)->vec3f{
  let key=floor(uv.x);
  let a=hash(vec2f(key,31.31));
  let b=hash(vec2f(key,91.47));
  let aspect=floor(uv.y)*.125;
  let st=(fract(uv)-.5)/.926;
  let front=vec2f(st.x*aspect,st.y);
  let w=.5*aspect+.465+.513*a;
  let depth=1.91+1.33*b;
  let top=.907+.171*a;
  let wall=vec2f(select(-w,w,look.x>0.),select(-1.18,top,look.y>0.));
  let times=abs(wall-front)/max(abs(look.xy),vec2f(.001));
  let dist=min(min(times.x,times.y),depth/look.z);
  let hit=vec3f(front,0.)+look*dist;
  let end=hit.z>=depth-.002;
  let horizontal=times.y<times.x&&!end;
  let ceiling=horizontal&&look.y>.0;
  let s=select(hit.z,hit.x,end);
  let plaster=vec3f(.151,.119,.073)*(.471+.524*b);
  let dark=vec3f(.021,.012,.006);
  let short=min(w-abs(hit.x),min(top-hit.y,hit.y+1.18));
  let rolloff=(1.-.627*smoothstep(.0,depth,hit.z))*(.58+.42*smoothstep(.0,.27,max(.0,short)));
  let beam=thinStrip(fract(s*.871+a)-.5,.042,blur);
  let rail=thinStrip(hit.y-.42,.057,blur);
  let paint=mix(plaster,dark,max(rail,beam));
  let board=thinStrip(fract(hit.x*4.71)-.5,.023,4.71*blur);
  let join=thinStrip(fract(hit.z*1.747+.14)-.5,.102,blur*1.75);
  let oak=mix(vec3f(.083,.043,.017),dark,max(.663*board,join));
  var room=mix(paint,oak,select(0.,1.,horizontal));
  let shelf=smoothstep(.39,.51,b)*(1.-smoothstep(-.186,-.144,hit.y));
  let books=hash(vec2f(floor(s*9.3),key));
  let stock=mix(dark,vec3f(.156,.083,.032),books);
  room=mix(room,stock,shelf*select(1.,0.,horizontal));
  if(ceiling){room*=.39;}
  let glow=vec2f(hit.x-.15*aspect,hit.y+.135);
  let hearth=smoothstep(.796,.934,b)*exp(-dot(glow,glow)*2.37);
  room=room*rolloff+.92*hearth*select(vec3f(.312,.091,.018),vec3f(.098,.037,.019),horizontal);
  // Folds of dyed or undyed cloth lie just behind a few casements.
  // The drape stays anchored to the rail as viewing direction changes.
  let fold=front+look.xy*(.126/look.z);
  let pleat=.5+.5*sin(34.36*fold.x+1.472*sin(fold.x*9.+3.*fold.y));
  let hem=fold.x*select(-1.,1.,b>.51)+.134*fold.y;
  let shift=aspect*(.671-a*.766);
  let drawn=smoothstep(shift-.03,shift+.029,hem+.033*pleat);
  let cloth=mix(vec3f(.212,.144,.079),vec3f(.179,.044,.019),step(.48,b));
  let border=min(.5-abs(st.x),.5-abs(st.y));
  let light=.28+.72*smoothstep(.0,.119,border);
  return mix(room,cloth*(.44+.46*pleat),drawn*step(.334,a))*light;
}
// Venetian plaster palette (17 Dec). The generated districts carry pale, nearly grey lime
// colours; real Venice is ochre, salmon, rose, terracotta and cream. Each building's baked
// colour is distinct, so its quantised value is a stable per-building key without seams.
// Hand-dressed facades (already saturated) are untouched. Luminance is kept per entry.
fn venetianPlaster(c:vec3f,key:vec3f)->vec3f{
  let lw=vec3f(.2126,.7152,.0722);
  let l=dot(c,lw);
  // How the wall actually renders on average: the photo layer's bluish gain cools pale bases.
  let seen=key*vec3f(.917,1.,1.226);
  let hi=max(seen.r,max(seen.g,seen.b));let lo=min(seen.r,min(seen.g,seen.b));
  let sat=(hi-lo)/max(hi,1e-4);
  let grey=1.-smoothstep(.16,.40,sat);
  let q=floor(key*113.+.5);
  let h=fract(sin(dot(q,vec3f(12.9898,78.233,37.719)))*43758.5453);
  var pal=array<vec4f,10>(
    vec4f(.62,.44,.20,.93),vec4f(.64,.40,.30,.90),vec4f(.66,.47,.42,.95),vec4f(.55,.24,.16,.66),
    vec4f(.70,.62,.47,1.),vec4f(.62,.36,.19,.80),vec4f(.60,.58,.54,1.),vec4f(.70,.60,.36,.97),
    vec4f(.63,.42,.34,.88),vec4f(.66,.52,.33,.95));
  let e=pal[min(9u,u32(h*10.))];
  let tint=e.rgb/dot(e.rgb,lw);
  let goal=mix(vec3f(1.),tint,.8)*l*e.w;
  return mix(c,goal,grey*.8);
}
fn cityFinish(v:VS,g:Differentials,n:vec3f,eye:vec3f,d:f32)->Coating{
  let id=v.flags.x;
  let p=v.p;
  let wall=abs(n.y)<.551;
  var t=select(vec3f(1.,0.,0.),unit(vec3f(n.z,.0,-n.x)),wall);
  var b=unit(cross(n,t));t=unit(cross(b,n));
  var xy=vec2f(dot(t,p),dot(b,p));
  var dx=vec2f(dot(t,g.dpX),dot(b,g.dpX));
  var dy=vec2f(dot(t,g.dpY),dot(b,g.dpY));
  let px=max(length(dx),length(dy));
  let small=1.-smoothstep(90.,310.,d);
  let grain=vec2f(.76,1.18);
  var layer=1;
  var physical=1;
  var gain=vec3f(3.44,3.781,4.623);
  var rate=vec2f(.372);
  var amount=.811;
  var normalScale=.57;
  var base=v.color;
  var ao=clamp(.38+.62*v.rim.x,.38,1.);
  var rough=.816;
  let wood=id==75u||id==100u||id==109u;
  let hewn=id==75u&&v.uv.x>47.;
  let slate=id==85u;
  let fired=id==74u&&v.uv.x>8100.;
  let roof=id==74u||id==111u||slate;
  let trim=id==115u||id==116u||id==73u||id==86u||id==104u||id==102u;
  let walk=id==93u||id==79u;
  let course=id==121u||id==122u;
  let glazing=id==107u||id==76u||id==110u;
  let dirt=id==94u||id==87u||id==124u;
  let lime=id==114u||id==71u||id==103u||id==96u||id==97u;
  if(fired){
    // Actual overlapping channels each carry a continuous piece of
    // rough fired clay. The relief atlas is a plaster-grain sample.
    // Ignore the roof photograph here, or every cap gets extra grooves.
    xy=v.uv-vec2f(8192.,0.)+p.xz*.13;dx=g.dx+g.dpX.xz*.13;dy=g.dy+g.dpY.xz*.13;
    rate=vec2f(1.263,1.186);
    amount=.478;normalScale=.449;rough=.825;
  }else if(roof){
    // The direction of increasing slope runs up a continuous plane in
    // survey coordinates. Tile courses meet the eaves of the real polygon.
    if(id==74u){xy=v.uv;dx=g.dx;dy=g.dy;}
    if(id!=74u&&abs(n.y)>.07&&abs(n.y)<.997){
      t=unit(vec3f(n.z,0.,-n.x));b=unit(cross(n,t));
      xy=vec2f(dot(p,t),dot(p,b));
      dx=vec2f(dot(g.dpX,t),dot(g.dpX,b));dy=vec2f(dot(g.dpY,t),dot(g.dpY,b));
    }
    let coppi=id==74u;
    layer=select(53,51,coppi);physical=select(45,43,coppi);
    gain=select(vec3f(2.75,3.09,5.3),vec3f(2.32,3.29,5.42),coppi);
    rate=select(vec2f(.365,-.546),vec2f(.239,-.331),coppi);
    normalScale=1.236;amount=.956;
    rough=.782;
  }else if(id==72u||id==98u||id==113u){
    layer=52;physical=44;gain=vec3f(4.19,7.15,10.36);rate=vec2f(.791,-.791);
    amount=.827;normalScale=.978;
    if(id==113u){amount=.51;normalScale=.58;}
  }else if(wood){
    layer=4;physical=4;gain=vec3f(6.59,7.51,9.31);
    rate=select(vec2f(.432,1.126),vec2f(1.081,.371),wall&&id==109u);
    normalScale=.79;rough=.717;
  }else if(id==95u||id==92u){
    layer=7;physical=7;gain=vec3f(3.03,4.13,8.63);rate=vec2f(.331);
    if(id==95u){base*=textureSampleLevel(districtUse,bilinear,p.xz/8192.+.5,0.).xyz;}
  }else if(course){
    // The field has individually laid and chamfered bricks, cut stones
    // and a shaped mortar bed. A second photograph of joints would
    // cross each real joint. Use only the mineral grain in this pass.
    rate=vec2f(1.211,-1.052);
    xy+=vec2f(.447,-.643)*v.uv.y;
    amount=.637;normalScale=.539;
    if(id==122u){
      layer=2;physical=2;gain=vec3f(3.73,4.99,7.67);
      rate=vec2f(.697,-.673);amount=.588;normalScale=.521;
    }
  }else if(walk){
    layer=3;physical=3;gain=vec3f(4.9,5.75,8.46);rate=vec2f(.38);
    normalScale=select(.76,1.041,id==93u);
  }else if(dirt){
    layer=6;physical=6;gain=vec3f(2.,3.46,7.12);rate=vec2f(.319);normalScale=.823;
  }else if(trim||id==99u){
    layer=2;physical=2;gain=vec3f(3.73,4.99,7.67);
    rate=vec2f(.294,-.294);
    amount=select(select(.31,.139,id==86u),.873,id==104u||id==99u);
    normalScale=amount;rough=select(.741,.589,id==86u);
  }else if(!lime){
    amount=.061;normalScale=.08;
    if(id==78u||id==101u||id==77u||id==84u){rough=.348;amount=.285;normalScale=.26;}
    if(id==84u){base*=1.61;}
    if(id==80u||id==90u||id==91u){
      rate=vec2f(2.761);amount=.431;normalScale=.453;rough=.91;
    }
  }
  // Pin weave and the epidermal grain to the articulated pattern pieces.
  // A surface projection would otherwise slide over every moving wrist.
  let tailored=(v.flags.y&65535u)==11u;
  if(tailored&&(id==80u||id==90u||id==91u||id==82u||id==89u)){
    xy=v.uv;dx=g.dx;dy=g.dy;
    amount=.247;normalScale=.232;
    if(id==80u){base*=vec3f(.925,.932,.917);}
    if(id==82u){
      rate=vec2f(1.67,6.72);amount=.17;normalScale=.193;
      rough=.521;base*=vec3f(.878,.716,.675);
    }
  }
  if(hewn){
    // The timber field occupies the last layer above the packed probes.
    // Reconstruct both tangent directions, preserving mirrored returns.
    let det=g.dx.x*g.dy.y-g.dy.x*g.dx.y;
    if(abs(det)>1e-13){
      t=unit((g.dpX*g.dy.y-g.dpY*g.dx.y)*sign(det));
      b=unit((g.dpY*g.dx.x-g.dpX*g.dy.x)*sign(det));
    }
    xy=v.uv;dx=g.dx;dy=g.dy;rate=vec2f(1.);
    layer=i32(textureNumLayers(atlas))-1;
    physical=i32(textureNumLayers(surface))-1;
    gain=vec3f(2.902,3.643,4.759);
    amount=.941;normalScale=.878;
  }
  let matcap=textureSampleGrad(atlas,repeatTex,xy*rate,layer,dx*rate*.84,dy*rate*.84).rgb;
  let relief=textureSampleGrad(surface,repeatTex,xy*rate,physical,dx*rate*.84,dy*rate*.84);
  var albedo=base*mix(vec3f(1.),clamp(matcap*gain,vec3f(.124),vec3f(2.363)),amount);
  let delta=(relief.xy-.5)*2.*normalScale;
  var fine=unit(n+delta.x*t+select(1.,-1.,rate.y<0.)*delta.y*b);
  ao*=mix(1.,relief.a,.726*amount);
  rough=mix(rough,relief.z,amount*.496);
  if(venetianGlass&&id==74u&&p.y>6.3){
    // Lichen and soot gather in several generations of repairs. The
    // broad patterns are continuous above and below the 3-D pantiles.
    let joints=noise(p.xz*.168+vec2f(.16*p.y,.973));
    let smoke=noise(p.xz*.476+vec2f(2.619,.427));
    let scuff=noise(p.xz*1.641);
    let salt=.287*joints+.294*smoke+.218*scuff+.096*noise(p.xz*4.731)+.105*noise(p.xz*.056);
    let foot=max(length(g.dpX),length(g.dpY));
    let proximity=1.-smoothstep(.151,.523,foot);
    let variation=.756+.261*joints+.121*smoke+.123*scuff;
    let mark=smoothstep(.472,.76,salt);
    let weather=mix(vec3f(1.018,.947,.877),vec3f(.703,.901,.963),mark);
    let grout=smoothstep(.661,.829,salt)*(.073+.129*proximity);
    let mud=vec3f(.296,.211,.131);
    albedo=mix(albedo*weather*variation,mud,grout);
    // Separate kiln batches, slipped courses and repairs. Desaturate
    // the older sun-facing terracotta before long-range scattering.
    let lichen=noise(p.xz*.079+.241*joints+.119*smoke);
    let ware=noise(vec2f(p.y*1.831,37.118));
    let wear=smoothstep(.19,.779,.67*lichen+.185*smoke+.145*ware);
    let umber=mix(vec3f(.913,.829,.743),vec3f(.681,.828,.899),wear);
    let powder=dot(albedo,vec3f(.321,.591,.088));
    let field=noise(.0613*p.xz+.429*joints);
    let autumn=mix(vec3f(.743,.694,.637),vec3f(.457,.601,.632),.627*field+.373*wear);
    albedo=mix(albedo,vec3f(powder),.025+.089*wear)*umber*(.88+.194*ware)*autumn;
    albedo*=mix(.862,1.18,mark);
    albedo=mix(albedo,vec3f(.174,.103,.064),.23*wear+.084*field);
    rough=clamp(rough+.061*smoke,.613,.963);
    if(fired){
      // Avoid high contrast ridges when individual curved shoulders
      // project to a single pixel. Relief remains on the wide courses.
      let cover=smoothstep(9.,47.,d);
      fine=unit(mix(fine,vec3f(.0,1.,.0),.221*cover*max(.0,n.y)));
      albedo*=.967+.345*cover*(1.-max(.0,n.y));
    }else{
      let texel=xy*vec2f(4.633,2.762);
      let age=hash(floor(texel));
      let wave=cos(6.283*texel.x+.286*scuff);
      let lip=thinStrip(fract(texel.y)-.472,.073,foot*2.762);
      let cap=1.-smoothstep(.036,.158,foot);
      // Tetti L: coppi read from cap/channel relief with dark slits where caps sit on the pans,
      // and per-tile colour (kiln batches), not a brightness checker.
      let across=fract(texel.x);
      let slit=thinStrip(abs(across-.5)-.25,.035,foot*4.633)*cap;
      let batch=hash(floor(texel)+vec2f(17.,3.));
      let kiln=mix(vec3f(1.05,.96,.9),vec3f(.93,.96,1.02),batch);
      albedo*=(1.-.144*lip*cap+.2*wave*cap+.2*(age-.5)*proximity-.4*slit)*mix(vec3f(1.),kiln,proximity);
      let bedding=unit(vec3f(n.z+.0001,0.,-n.x));
      fine=unit(fine+bedding*cap*.296*sin(6.283*texel.x));
    }
  }
  if(course){
    let press=clamp(v.uv.x,0.,1.);
    let dust=noise(p.xz*2.587);
    let coarse=noise(p.xz*1.761+vec2f(.817,-217.216));
    let traffic=noise(p.xz*.382+vec2f(dust*.238,-.215));
    let grit=noise(p.xz*16.7);
    let ragged=.054*(grit-.3)+.118*(coarse-.381);
    let slick=smoothstep(.607,.784,traffic*.553+.192*dust+.192*press+ragged);
    let dry=1.-slick;
    let damp=vec3f(.483,.539,.526);
    albedo*=mix(damp,vec3f(1.),dry)*(.733+.243*coarse+.231*dust+.136*grit);
    let scour=smoothstep(.713,.884,dust*.41+grit*.4+press*.24+.094*coarse);
    albedo+=scour*vec3f(.131,.106,.079);
    rough=mix(.129+.133*dust,clamp(.866+.176*(dust-.5)-.424*press,.361,.913),dry);
    fine=unit(mix(fine,n,slick*.812));
    if(d<14.8){
      let limit=1.-smoothstep(.006,.045,px);
      let pit=noise(p.xz*72.7+vec2f(v.uv.y*33.13));
      let hairline=abs(noise(p.xz*vec2f(5.935,2.133)+vec2f(grit*.271,v.uv.y*4.44))-.532);
      let crack=thinStrip(hairline,.017,px*3.7)*smoothstep(.831,.981,v.uv.y);
      albedo*=1.-(.366*smoothstep(.727,.905,pit)+.617*crack)*limit;
      rough+=.033*(pit-.5)*limit;
    }
  }
  if(fired){
    let damp=noise(p.xz*.514+p.y*.279);
    let lime=noise(xy*15.11+floor(p.xz*.217)*.881);
    let mottled=smoothstep(.647,.927,.54*damp+.46*lime);
    albedo*=mix(vec3f(1.02),vec3f(.435,.614,.492),mottled);
    albedo+=vec3f(.09,.083,.064)*smoothstep(.799,.968,lime)*.855;
    rough=clamp(rough+.19*(lime-.49),.52,.953);
  }
  let viewFall=clamp(dot(eye,n),0.,1.);
  if(lime||id==72u||trim||id==99u||wood){
    let stain=noise(p.xz*.55+vec2f(13.78,.121)*p.y*.03);
    let warp=noise(vec2f(xy.x*.33,xy.y*.273));
    let coast=1.-smoothstep(.21,.87,p.y-.13*stain);
    albedo*=.843+.154*stain+.128*warp;
    if(id==99u||p.y<1.31){
      let wet=1.-smoothstep(.09,.73,p.y-.178*warp);
      albedo*=mix(vec3f(1.),vec3f(.23,.341,.236),coast);
      rough=mix(rough,.31,wet);
    }
    if(lime&&wall){
      let fleck=textureSampleGrad(atlas,repeatTex,xy*.141,31,dx*.144,dy*.144).rgb;
      let pigment=clamp(dot(fleck,vec3f(1.088,.951,.63)),.258,1.623);
      albedo*=.78+.239*pigment;
    }
  }
  if(venetianGlass&&venetianPalette&&lime&&wall){albedo=venetianPlaster(albedo,base);}
  if(venetianGlass&&id==73u){
    // Tetti N: sunlit Istrian reads B-R -63 against -41 for washed Istrian (.60,.56,.48).
    let y=dot(albedo,vec3f(.2126,.7152,.0722));
    albedo=vec3f(y)+(albedo-vec3f(y))*.6;
  }
  if(venetianGlass&&course){
    // Luce K / Tetti N: campo cotto is 30-40% dark and magenta (B>=G) against
    // Cycles albedo (.23,.11,.06); sunlit masegni read 0.5 stop dark.
    albedo*=select(1.4*vec3f(1.,1.03,.9),vec3f(1.35),id==122u);
  }
  if(venetianGlass&&lime&&wall){
    // Tetti L/N: strongly coloured lime walls read as candy red at street level
    // (B-R -40..-57 vs lime render .248,.153,.115). Pull only high-chroma bases toward it.
    let hi=max(albedo.r,max(albedo.g,albedo.b));let lo=min(albedo.r,min(albedo.g,albedo.b));
    let chroma=(hi-lo)/max(hi,1e-4);
    let k=1.-.45*smoothstep(.45,.75,chroma);
    let y=dot(albedo,vec3f(.2126,.7152,.0722));
    albedo=vec3f(y)+(albedo-vec3f(y))*k;
  }
  if(venetianGlass&&wall&&d<114.&&(id==103u||id==71u)){
    // Venetian lime. One real, metre-scaled area of brick, lime and
    // mortar is selectively revealed under the original pigment. Keep
    // courses level from pier to pier even on the inset window returns.
    let seed=dot(n,p)*.071;
    let pitch=vec2f(.535,-.629);
    let shift=vec2f(seed,seed*.729);
    var at=xy*pitch+shift;
    let ddx=dx*pitch;
    let ddy=dy*pitch;
    let index=i32(textureNumLayers(atlas))-2;
    var finish=textureSampleGrad(atlas,repeatTex,at,index,ddx,ddy);
    let close=1.-smoothstep(2.45,8.72,d);
    if(close>.001){
      let ray=vec2f(dot(eye,t),dot(eye,b))/max(.285,viewFall);
      let step=clamp((finish.a-.826)*.096,-.021,.006);
      at+=pitch*ray*(step*close);
      finish=textureSampleGrad(atlas,repeatTex,at,index,ddx,ddy);
    }
    let surfaceIndex=i32(textureNumLayers(surface))-4;
    let stucco=textureSampleGrad(surface,repeatTex,at,surfaceIndex,ddx,ddy);
    let wet=1.-smoothstep(.46,3.416,p.y);
    let mottle=noise(xy*.414+shift*.837);
    let pull=noise(xy*vec2f(2.71,.294)+shift);
    let breakage=noise(xy*1.32+.327*mottle+shift*.431);
    let swell=.521*mottle+.174*pull+.305*breakage+.114*wet;
    let eroded=smoothstep(.476,.693,swell);
    let brickHue=(finish.r-finish.g)/(.043+finish.r+finish.g);
    let firedEdge=smoothstep(.145,.367,brickHue);
    let recessed=1.-smoothstep(.702,.816,finish.a);
    let flake=saturate(firedEdge+recessed*.896);
    let distinct=1.-smoothstep(.061,.228,px);
    let near=(1.-smoothstep(62.,114.,d))*distinct;
    let wear=eroded*near;
    let clay=finish.rgb*vec3f(1.207,1.029,.936);
    let mineral=clamp(finish.rgb*vec3f(3.195,3.808,4.66),vec3f(.19),vec3f(1.84));
    let chalk=smoothstep(.464,.63,swell)*(1.-flake*.63);
    let broad=albedo*(.968+.094*mottle+.092*(pull-.47));
    let plaster=mix(broad,vec3f(.681,.562,.406)*mineral,.164*chalk*near);
    let aged=plaster*mix(vec3f(1.),mineral,.262+.322*eroded);
    let crust=mix(aged,clay,flake*eroded);
    albedo=mix(albedo,crust,near);
    let slope=stucco.xy*2.-1.;
    let normal=unit(n+t*slope.x+b*slope.y);
    fine=unit(mix(fine,normal,near*(.271+.706*eroded)));
    rough=mix(rough,stucco.b*.867+.092,.736*wear);
    ao*=1.-wear*(1.-stucco.a)*.896-.098*wet*near;
  }else if(wall&&d<98.&&(id==103u||id==71u||id==97u)){
    // Flaked lime, traces of exposed brick and mineral bloom above the
    // tide line. The loftier London walls mainly get fine rain staining.
    let cheek=noise(xy*vec2f(2.73,.319)+vec2f(.153,.62));
    let chip=noise(xy*vec2f(8.51,6.37));
    let plaster=noise(xy*vec2f(1.249,1.61)+.273*cheek+.151*chip);
    let under=saturate(1.34-.387*p.y+.341*cheek);
    let fade=1.-smoothstep(.017,.12,px);
    let weather=smoothstep(.64,.79,.27*cheek+.438*plaster+.292*chip+.091*under);
    let runs=smoothstep(.61,.923,.665*cheek+.335*plaster);
    let limeWash=smoothstep(.662,.825,.36*chip+.64*plaster);
    let area=(1.-smoothstep(58.,98.,d))*(1.-smoothstep(.16,.38,px));
    albedo*=1.-.215*area*runs;
    albedo=mix(albedo,vec3f(.732,.566,.397),area*limeWash*(.085+.139*under));
    let q=xy*vec2f(3.98,13.24)+chip*.132;
    let offset=vec2f(q.x+floor(q.y)*.495,q.y);
    let brick=fract(offset);
    let crack=1.-max(thinStrip(brick.x-.5,.466,px*3.45)*thinStrip(brick.y-.5,.393,px*11.57),.0);
    let clay=mix(vec3f(.298,.103,.057)*(.74+.477*hash(floor(offset))),vec3f(.366,.272,.206),crack);
    let exposed=area*fade*weather*smoothstep(.518,.814,plaster+.061*cheek)*select(.20,.844,id==103u);
    albedo=mix(albedo,clay,exposed);
    fine=unit(fine+(t-b)*exposed*.163*(crack-.5));
    ao*=1.-.224*exposed-.178*area*under;
  }
  if(wood&&!hewn&&d<51.){
    // Abraded grain and thin dark seams on the face of the boards.
    let f=1.-smoothstep(.013,.066,px);
    let scale=select(vec2f(.861,16.75),vec2f(16.75,.861),id==109u);
    let vein=noise(xy*scale+relief.rr*.285);
    let course=select(xy.y,xy.x,id==109u);
    let seam=thinStrip(fract(course*5.51+.019*vein)-.5,.013,px*5.51);
    let scratch=smoothstep(.757,.993,vein);
    albedo*=1.+f*(.221*(vein-.5)-.373*seam+.157*scratch);
    rough=clamp(rough+.128*(vein-.5)*f,.29,.962);
    ao*=1.-.267*seam*f;
  }
  if((id==80u||id==90u||id==91u)&&d<45.){
    let thread=xy*vec2f(116.,131.);
    let fade=1.-smoothstep(.002,.021,px);
    let warp=.5+.25*cos(thread.x*6.28318)+.25*sin(thread.y*6.28318);
    let mottling=noise(xy*7.03);
    albedo*=.885+.161*mottling+.224*fade*warp;
    if(tailored){
      let salt=noise(xy*vec2f(42.,29.));
      let seam=pow(abs(sin(23.*xy.x+2.*sin(4.18*xy.y)+salt*.61)),6.);
      albedo*=vec3f(.873,.886,.906)+.129*salt+.094*seam;
      fine=unit(mix(n,fine,.79));
    }
    rough=.813+.115*mottling;
    if(id==90u){
      let q=fract(xy*vec2f(7.26,5.37))-.5;
      let axis=max(abs(q.x*.71+q.y),abs(q.x*.71-q.y));
      let damask=thinStrip(axis-.253,.026,px*5.37)*thinStrip(q.x,.422,px);
      albedo*=1.+select(.184,.746,tailored)*damask*(1.-smoothstep(.015,.042,px));
    }
  }
  if(id==95u||id==92u||dirt){
    let v0=noise(.319*xy)+.211*noise(xy*1.631);
    let weeds=smoothstep(.31,.863,v0);
    let local=textureSampleGrad(atlas,repeatTex,xy*.146,6,dx*.146,dy*.146).rgb;
    let stain=mix(vec3f(.62,.674,.451),vec3f(1.019,.873,.64),weeds);
    if(dirt){
      albedo*=mix(vec3f(.716),vec3f(1.177,.989,.892),weeds);
      fine=unit(fine+t*(local.x-.41)*.16);
    }else{
      let worn=smoothstep(.638,.923,v0);
      albedo*=stain;
      albedo=mix(albedo,local*vec3f(.684,.969,.491)*base.g*1.8,worn*.381);
    }
    rough=.942;
  }
  if(id==124u){
    // The soil and the grass occupy a single graded patch of ground.
    // Vary their mixture with wear, weeds, runoff and fine erosion.
    let grain=noise(xy*27.761);
    let weed=noise(xy*8.248);
    let meters=v.uv.x+.23*(weed-.5)+.207*(grain-.5);
    let path=1.-smoothstep(-.189,.117,meters);
    let wet=clamp(v.uv.y*1.41-.29+.228*(weed-.5),0.,1.);
    let grass=textureSampleGrad(atlas,repeatTex,xy*.413,7,dx*.413,dy*.413).rgb;
    let bump=textureSampleGrad(surface,repeatTex,xy*.413,7,dx*.413,dy*.413);
    albedo=mix(base*mix(vec3f(.819),grass*vec3f(2.861,3.717,8.363),.741),albedo,path);
    albedo*=vec3f(1.-.199*path*wet)*(.863+.276*grain);
    let turf=unit(n+1.711*(bump.x-.5)*t+1.711*(bump.y-.5)*b);
    fine=unit(mix(turf,fine,path));
    fine=unit(mix(fine,n,.621*path*wet));
    ao*=.854+.146*mix(bump.a,1.,path);
    rough=mix(.961,.218,path*wet*wet);
  }
  if((id==93u||id==94u)&&!wall&&d<97.){
    // The survey mesh stores signed distance from the street axis in
    // half-widths, then cumulative distance in metres. Derive the width
    // from the UV Jacobian to keep drainage narrow in a broad market.
    let det=abs(dx.x*dy.y-dx.y*dy.x);
    let uvDet=abs(g.dx.x*g.dy.y-g.dx.y*g.dy.x);
    let hw=clamp(det/max(.00000001,uvDet),.82,14.);
    let grain0=noise(p.xz*12.77);
    let drag=noise(vec2f(v.uv.x*hw*3.7,v.uv.y*.71));
    let bend=noise(p.xz*.427);
    let fleck=noise(p.xz*45.3);
    let erosion=grain0*.051+bend*.089+drag*.026-.08;
    let lane=abs(v.uv.x*hw+erosion);
    let edge=smoothstep(.817,.998,abs(v.uv.x)+erosion*.74);
    let detail=(1.-smoothstep(.037,.159,px))*(1.-smoothstep(64.,96.,d));
    let drain=1.-smoothstep(.041,.118+.153*bend,lane);
    let trail=1.-smoothstep(.023,.13+.097*drag,abs(lane-min(.738,hw*.446)+.085*(drag-.5)));
    let moisture=.359*drag+.263*bend+.119*grain0+.456*drain+.211*trail;
    let puddle=smoothstep(.602,.827,moisture);
    let path=mix(vec3f(.132,.097,.071),vec3f(.281,.217,.149),.31*grain0+.69*drag);
    let dry=select(.385,.138,id==93u);
    let dirt0=mix(albedo,path,dry);
    let wetColor=mix(dirt0,vec3f(.039,.032,.023),puddle*.745);
    let ruts=1.-.247*drain-.171*trail+.162*(drag-.5);
    let smallStone=smoothstep(.688,.846,grain0*.55+.45*fleck);
    let top=wetColor*ruts*(.863+.311*fleck+.55*smallStone);
    albedo=mix(albedo,top,(.503+.497*detail)*(1.-smoothstep(68.,96.,d)));
    albedo=mix(albedo,path*vec3f(.91,1.065,.934),edge*.651*detail);
    fine=unit(mix(fine+t*(fleck-.5)*.187*detail+b*(grain0-.5)*.174*detail,n,puddle*.73));
    ao*=1.-.181*detail*drain;
    rough=mix(rough,.182+.116*grain0,puddle*(.52+.48*detail));
  }
  if(id==95u&&p.y>10.&&d<77.){
    // Well-trodden verge of the northeastern lanes. No road geometry
    // extends into these yards.
    let ward=(1.-smoothstep(92.,174.,length(p.xz-vec2f(421.,-1054.))));
    let dust=noise(p.xz*1.39);
    let sand=noise(p.xz*11.23);
    let mud=vec3f(.152,.107,.073)*(.673+.53*dust+.217*sand);
    albedo=mix(albedo,mud,ward*(.52+.331*dust)*(1.-smoothstep(47.,76.,d)));
  }
  if((id==73u||id==104u||id==99u)&&wall){
    // Coarser footings, limestone bedding seams with staggered joints,
    // local lime loss and long fine rain runs below projections.
    let u=xy*vec2f(1.568,3.921);
    let row=floor(u.y);
    let q=vec2f(u.x*mix(.811,1.253,hash(vec2f(73.,row)))+row*.521,u.y);
    let deco=hash(floor(q));
    let e=fract(q);
    let marker=min(e,1.-e);
    let joint=max(thinStrip(marker.y,.013,px*3.7),thinStrip(marker.x,.006,px*1.7));
    let variance=select(.048,.114,id==104u||id==99u);
    let chip=noise(xy*5.533+deco);
    let drip=noise(xy*vec2f(2.91,.162));
    let trace=noise(xy*.157+.451*drip);
    let streak=smoothstep(.651,.907,.44*trace+.56*drip);
    let weather=1.-.23*streak+variance*(chip-.647);
    let tone=.931+variance*deco-joint*.156;
    albedo*=mix(vec3f(weather),vec3f(weather*tone)*mix(vec3f(.961,.964,1.025),vec3f(1.04,.998,.971),deco),1.-smoothstep(.047,.416,px));
    fine=unit(fine+joint*.149*(sign(e.x-.5)*t+sign(e.y-.5)*b));
  }
  if(id==115u||id==116u){
    // The underside uses the actual curve of the 28 m span. Project the
    // joints by arc length so the stones follow its radius at both feet.
    let intrados=id==116u;
    var panel=xy;
    if(intrados){panel=vec2f(16.81667*asin(clamp(v.uv.x/16.81667,-.998,.998)),v.uv.y);}
    // Barrel courses run along the span axis on the intrados: long
    // Istrian blocks, about 0.46 m high on the curve, staggered per course.
    let layer=panel*select(vec2f(1.191,2.576),vec2f(2.17,.86),intrados);
    let key=select(vec2f(layer.x+.469*floor(layer.y),layer.y),vec2f(layer.x,layer.y+.37*floor(layer.x)+.21*hash(vec2f(floor(layer.x),7.))),intrados);
    let tile=hash(floor(key));
    let uv=fract(key);
    let s=min(uv,1.-uv);
    let seam=max(thinStrip(s.x,select(.011,.008,intrados),px*1.4),thinStrip(s.y,select(.017,.006,intrados),px*2.3));
    let chipped=noise(panel*18.29);
    let chalk=noise(panel*vec2f(2.383,.59));
    let stain=noise(panel*vec2f(4.791,.284)+chipped*.104);
    let bloom=noise(panel*vec2f(.71,.23)+3.1);
    let damp=select((1.-smoothstep(.64,3.4,p.y)),.356+.451*stain,intrados);
    let seamWeight=select(.313,.11,intrados);
    let soot=.81+select(.22,.3,intrados)*tile-seamWeight*seam+.127*(chalk-.491)+.057*(chipped-.5)+select(0.,.12*(bloom-.5),intrados);
    albedo*=mix(vec3f(.91),mix(vec3f(.976,.992,1.023),vec3f(1.022,.957,.929),tile)*soot,1.-smoothstep(.089,.51,px));
    albedo*=1.-(.074+.166*stain)*damp;
    ao*=1.-.186*damp-select(.211,.07,intrados)*seam;
    let bevel=(vec2f(.5)-uv)*(vec2f(1.)-smoothstep(vec2f(.009),vec2f(.047),s));
    fine=unit(fine+(select(.65,.28,intrados)*(t*bevel.x+b*bevel.y)+.082*(t-b)*(chalk-.48))*(1.-smoothstep(.009,.081,px)));
    rough=.688-.147*damp;
  }
  if(id==114u){
    let erosion=noise(xy*4.173)*.69+.31*noise(xy*18.4);
    albedo=mix(albedo,vec3f(.579,.336,.181),.426*smoothstep(.527,.802,erosion));
    rough=.919;
  }
  if(id==102u){
    // Two intertwined chains of rose lozenges on the palace, separated
    // by finer flushed courses and pale, weather-stained field stones.
    let q=vec2f(xy.x+xy.y,xy.x-xy.y)*.394;
    let f2=abs(fract(q)-.5);
    let m=max(f2.x,f2.y);
    let inset=1.-smoothstep(.302-px*.37,.302+px*.37,m);
    let boss=1.-smoothstep(.102-px*.34,.102+px*.34,m);
    let ink=clamp(1.-inset+.69*boss,.0,1.);
    let stone=mix(vec3f(1.,.962,.931),vec3f(.874,.524,.501),ink);
    let block=abs(fract(q*5.)-.5);
    let joint=thinStrip(.5-max(block.x,block.y),.011,px*2.);
    let tone=.912+.099*hash(floor(q*5.))-.088*joint;
    albedo*=mix(stone*tone,vec3f(.898,.774,.723),smoothstep(.34,.813,px));
  }
  if(id==113u){
    let xy2=vec2f(.916*p.x-.402*p.z,.402*p.x+.916*p.z);
    let unit2=xy2*7.32;
    let key=floor(unit2);
    let offset=(key.x-key.y)*.25;
    let code=fract(offset)*4.;
    let a=select(unit2,unit2.yx,code<2.);
    let t1=select(code-2.,1.-code,code<2.);
    let uv=fract(a)+vec2f(t1,0.);
    let m=min(min(uv.x,2.-uv.x),min(uv.y,1.-uv.y));
    let patina=mix(.843,1.136,hash(floor(a)-vec2f(t1,0.)));
    let edge=thinStrip(m,.026,px*7.);
    let clean=1.-smoothstep(.042,.19,px);
    albedo*=mix(.96,patina*(1.-edge*.35),clean);
    albedo*=.779+.256*noise(xy2*.117)+.127*noise(xy2*1.44);
    rough=.841;
  }
  if(id==105u){
    let q=xy*31.;
    let m=fract(q);
    let mosaic=hash(floor(q));
    let border=min(min(m.x,1.-m.x),min(m.y,1.-m.y));
    let tile=1.-thinStrip(border,.037,31.*px);
    albedo*=mix(1.,(.734+.54*mosaic)*(.647+.453*tile),1.-smoothstep(.02,.111,px));
    rough=.377;
  }
  if(id==97u||id==96u||id==103u){
    let q=fract(v.uv)-.5;
    let edge=max(length(g.dx),length(g.dy));
    let cell=floor(v.uv);
    let character=hash(cell+floor(p.xz*.041));
    let vertical=id==103u;
    let jamb=select(.322,.211,vertical);
    let h=select(.212,.291,vertical);
    let aperture=thinStrip(q.x,jamb,edge)*thinStrip(q.y-.013,h,edge);
    let opened=select(.0,1.,v.uv.y>0.);
    let colour=mix(vec3f(.028,.032,.031),vec3f(.134,.131,.107),character*.413);
    let casement=thinStrip(q.x,.018,edge)+thinStrip(q.y-.105,.028,edge);
    let shine=vec3f(.064,.097,.124)*smoothstep(-.16,.93,reflect(-eye,n).y)*(.73+.67*character);
    let glazing=mix(colour+shine,vec3f(.191,.156,.108),saturate(casement)*.611);
    if(vertical){
      let fade=smoothstep(48.,105.,d);
      albedo=mix(albedo,glazing,opened*fade*aperture);
      let shutter=thinStrip(abs(q.x)-.297,.08,edge)*thinStrip(q.y,.279,edge);
      albedo=mix(albedo,vec3f(.049,.067,.048),opened*fade*shutter*step(.267,character));
    }else{
      let timber=vec3f(.062,.0367,.024)*(.7+.58*character);
      let hor=thinStrip(abs(q.y)-.493,.058,edge);
      let vert=thinStrip(abs(q.x)-.486,.041,edge);
      let stud=thinStrip(abs(q.x)-.284,.023,edge);
      let crosses=thinStrip(abs(q.x)-abs(q.y)*.838,.027,edge);
      let lines=max(max(hor,vert),max(stud,crosses*step(.527,character)));
      albedo=mix(albedo,timber,lines*select(.364,.937,id==97u));
      albedo=mix(albedo,glazing,aperture*opened);
    }
    ao*=1.-.12*thinStrip(abs(q.y)-.459,.08,edge);
  }
  if(glazing){
    rough=select(.229,.967,id==110u);
    if(!venetianGlass&&id==110u&&v.uv.x>=160.&&wall&&d<80.){
      let look=vec3f(-dot(eye,t),-dot(eye,b),max(.048,dot(eye,n)));
      let shade=throughQuarries(v.uv,look,px*1.48);
      albedo=mix(albedo,shade*.86,1.-smoothstep(48.,80.,d));
    }
    if(id!=110u&&wall){
      // Glints vary with view and slight pane-to-pane differences in the
      // angle of the glass. Carry neither seams nor sparkle above Nyquist.
      let grid=vec2f(xy.x+xy.y*.787,xy.x-xy.y*.787)*5.418;
      let lead=fract(grid)-.5;
      let line=max(thinStrip(lead.x,.028,px*5.87),thinStrip(lead.y,.028,px*5.87));
      let one=hash(floor(grid+.5)); let two=hash(floor(grid+.5)+17.122);
      let cut=1.-smoothstep(.021,.125,px);
      let bend=vec2f(one-.5,two-.5)*cut*.071+vec2f(noise(xy*1.91)-.5,noise(xy*1.33)-.5)*.041;
      fine=unit(n+t*bend.x+b*bend.y);
      let ray=reflect(-eye,fine);
      let horizon=smoothstep(-.108,.596,ray.y);
      let glint=vec3f(.064,.098,.16)*horizon*(.576+.718*two*cut);
      let fog=vec3f(.032,.024,.014)*smoothstep(.383,.72,one+.114*two)*cut;
      let transmitted=albedo*mix(.449,.818,one*cut+.52*(1.-cut));
      albedo=mix(transmitted+glint+fog,vec3f(.018,.021,.024),.851*line*cut);
      rough=.194+.071*two*cut+.532*line*cut;
      ao*=.91+.087*horizon;
      if(!venetianGlass&&id==76u&&v.uv.x>=32.&&d<78.){
        let strength=1.-smoothstep(46.,78.,d);
        let look=vec3f(-dot(eye,t),-dot(eye,b),max(.048,dot(eye,n)));
        let dirt=noise(xy*vec2f(5.14,1.78)+two*.073);
        let flux=throughQuarries(v.uv,look,px*1.63);
        let dye=mix(vec3f(.84,1.04,.927),vec3f(1.053,.943,.784),two);
        let scene=flux*dye*(1.027+.568*one)+vec3f(.01,.013,.013)*(.397+dirt);
        let leaded=mix(scene,vec3f(.017,.015,.011),line*cut);
        albedo=mix(albedo,leaded,strength);
        let solder=thinStrip(lead.x,.043,px*5.87)*thinStrip(lead.y,.043,px*5.87);
        let wisp=vec2f(noise(xy*11.47),noise(xy*12.94+vec2f(3.1,6.12)))-.5;
        fine=unit(fine+(t*wisp.x+b*wisp.y)*.039*strength*cut);
        rough=mix(rough,.231+.136*dirt+.434*line*cut-.246*solder*cut,strength);
      }
      if(venetianGlass&&id==107u&&d<32.){
        // Venetian rulli. Curvature reverses at the pontil, the bubbles
        // are fixed in the glass and the reflection moves with the eye.
        let disc=xy*5.398;
        let st=fract(disc)-.5;
        let cell=floor(disc);
        let seed=hash(cell);
        let wobble=noise(32.*xy);
        let radius=length(st)+.018*(wobble-.5);
        let rim=thinStrip(radius-.486,.017,px*5.4);
        let hole=smoothstep(.452,.495,radius);
        let knob=1.-smoothstep(.037,.109,radius);
        let swirl=cos(61.*radius+3.01*seed+1.8*wobble)*.017;
        let sweep=smoothstep(.33,.487,radius);
        let s=(t*st.x+b*st.y)*(.091+.19*sweep-.58*knob+swirl);
        let flat=unit(n+t*(seed-.5)*.091+b*(wobble-.5)*.052);
        let curved=unit(flat+s);
        let highlight=smoothstep(-.12,.482,reflect(-eye,curved).y);
        let blue=vec3f(.057,.093,.123)*(.42+seed*.69);
        let edge=1.-.442*sweep-.241*knob;
        let light=(base*.558+blue*(.31+.84*highlight))*(edge+swirl);
        let bright=thinStrip(radius-.423,.011,px*5.4)*saturate(3.4*(st.x-st.y));
        let c=mix(light+vec3f(.142,.134,.12)*bright,vec3f(.034,.039,.037),max(.57*hole,rim));
        let on=(1.-smoothstep(19.,31.,d))*(1.-smoothstep(.019,.089,px));
        albedo=mix(albedo,c,on);
        fine=unit(mix(fine,curved,on));
        rough=mix(rough,.212+.112*wobble+.351*rim,on);
      }

    }
  }
  if(id==120u){
    // Round blown panes and their lead beds, set behind the stone reveal.
    let grid=xy*5.98;
    let tone=hash(floor(grid));
    let uv=fract(grid)-.5;
    let r=length(uv);
    let stamp=1.-smoothstep(.039,.109,r);
    let lead=thinStrip(r-.447,.019,px*6.);
    let wave=sin(53.*r+tone*4.)*.025;
    let clear=1.-smoothstep(.017,.059,px);
    let dye=vec3f(.893+.23*tone,.95+.103*tone,1.074-.122*tone);
    albedo=v.color*mix(vec3f(.856),dye*(1.-.861*lead-.261*stamp+wave),clear);
    fine=unit(n+(uv.x*t+uv.y*b)*(.27*r-.113*stamp+wave)*clear);
    rough=.187+clear*(.098*tone+.364*lead);
    ao=1.;
  }
  if(id==117u){
    // Worn oil on the actual coloured ground of each panel. The derivative
    // limit holds the gutters at distance before the sign leaves the LOD.
    let ink=textureSampleGrad(atlas,repeatTex,v.uv,54,clamp(g.dx,vec2f(-.0038),vec2f(.0038)),clamp(g.dy,vec2f(-.0038),vec2f(.0038)));
    let grain=noise(xy*vec2f(11.,98.));
    let fleck=noise(xy*161.);
    let chip=smoothstep(.714,.859,grain*.64+fleck*.36);
    albedo=mix(albedo,ink.rgb*(.842+.26*fleck),ink.a*(1.-.697*chip));
    rough=.533+.244*grain;
    ao*=.956+.05*grain;
  }
  if(id==126u){
    // Small crown discs held together in a leaded lattice. A separate
    // ray per fragment sees into the room. Parallax survives the mirror
    // camera, even as the reflection below the sill slides up the wall.
    let look=vec3f(-dot(eye,t),-dot(eye,b),max(.043,dot(eye,n)));
    let age=hash(vec2f(floor(v.uv.x),.273));
    let coarse=max(.0001,px*5.257);
    let grid=xy*5.257;
    let cell=floor(grid);
    let st=fract(grid)-.5;
    let tint=hash(cell+.354);
    let warp=noise(xy*18.);
    let r=length(st)+.023*(warp-.47);
    let pontil=1.-smoothstep(.032,.124,r);
    let broad=smoothstep(.31,.497,r);
    let edge=thinStrip(r-.484,.021,coarse);
    let solder=thinStrip(st.x,.011,coarse)+thinStrip(st.y,.011,coarse);
    let lead=saturate(edge+.638*solder*smoothstep(.45,.54,r));
    let large=1.-smoothstep(.084,.812,coarse);
    let fleck=sin(64.8*r+warp*2.+age*31.);
    let rib=thinStrip(r-.432,.012,coarse)*smoothstep(-.33,.442,st.x+.418*st.y);
    let curve=.147+.272*broad-.71*pontil+.023*fleck;
    let tilt=st*curve*large+(vec2f(tint,warp)-.5)*(.062*large);
    fine=unit(n+t*tilt.x+b*tilt.y);
    let room=throughQuarries(v.uv,look,px*1.13);
    let transmission=mix(vec3f(.86,1.07,.971),vec3f(1.089,.956,.73),tint);
    let reflection=vec3f(.033,.052,.069)*smoothstep(-.193,.54,reflect(-eye,fine).y);
    let panes=room*transmission*(.915+.346*age-.368*broad*large)+reflection+vec3f(.21,.203,.154)*rib*large;
    let away=mix(vec3f(.028,.032,.046),vec3f(.118,.083,.042),age);
    let fade=1.-smoothstep(52.,107.,d);
    albedo=mix(away,mix(panes,vec3f(.018,.023,.023),lead*large),fade);
    rough=.184+.077*age+.056*warp*large+.461*large*lead;
    ao*=.906+.082*age;
  }
  if(id==125u){
    let print=floor(v.uv.x*.5);
    let st=v.uv-vec2f(print*2.,0.);
    let broad=max(length(g.dx),length(g.dy));
    let q=abs(st-.5);
    let hem=.5-max(q.x,q.y);
    let fillet=thinStrip(hem-.049,.013,broad)+thinStrip(hem-.117,.009,broad);
    let arabesque=.574+.411*cos(73.83*max(q.x,q.y)+3.14*sin(hem*23.));
    let braid=thinStrip(hem-.084,.023,broad)*arabesque;
    let z=st-.5;
    let fold=abs(atan2(z.x,z.y+.00001));
    let r=length(q)*(1.+.134*cos(8.*fold));
    let centre=thinStrip(r-.244,.022,broad)+.78*thinStrip(r-.187,.012,broad);
    let lily=(.031+.051*abs(cos(fold*4.)));
    let rosette=thinStrip(r-.084,lily,broad);
    let lines=abs(fract((st+.047)*5.)-.5);
    let bud=thinStrip(lines.x+lines.y-.271,.066,broad*5.);
    let allover=(1.-smoothstep(.021,.128,broad))*smoothstep(.127,.151,hem)*bud*.457;
    let cut=select(centre*.9+rosette,.537*allover+thinStrip(q.x+q.y-.296,.029,broad),print==1.);
    let gold=vec3f(.994,.534,.106)*(.74+.417*noise(st*19.));
    let dye=saturate(fillet+braid+select(allover+cut,allover,print>1.));
    let weave=.741+.392*noise(133.*st);
    albedo=mix(base*1.211,gold,.891*dye)*mix(1.,weave,1.-smoothstep(.0,.027,broad));
    rough=.731-.286*dye;
  }
  if(venetianGlass&&id==101u&&v.uv.x>=239.95){
    // Oxidised lead, lightly hammered into shape. The flow down the
    // seams is fixed to sheets in the radial frame of each dome.
    let st=v.uv-vec2f(240.,0.);
    let f0=max(length(g.dx),length(g.dy));
    let individual=hash(floor(st));
    let bloom=noise(p.xz*.527+p.y*.216);
    let wear=noise(st*vec2f(3.21,1.124));
    let thumb=noise(st*vec2f(13.11,5.531));
    let casting=.491*bloom+.281*wear+.123*individual+.105*thumb;
    let fineSheet=1.-smoothstep(.086,.324,f0);
    let chalk=mix(vec3f(.041,.066,.073),vec3f(.208,.24,.229),casting);
    let lap=thinStrip(fract(st.y)-.913,.049,f0);
    let fold=thinStrip(fract(st.x)-.036,.033,f0);
    albedo=mix(albedo,chalk,.878)*mix(1.,1.-.346*lap-.272*fold,fineSheet);
    // White carbonate collects along a turned seam. Successive strips
    // came from different casts. Let a few newer repairs stand proud
    // against lead that has been matte in the rain for years.
    let run=noise(st*vec2f(8.63,.641)+.248*wear);
    let longStain=noise(st*vec2f(1.759,.459)+p.y*.116);
    let bead=noise(st*vec2f(18.73,11.27)+.317*run);
    let edge=abs(fract(st.x+.054*thumb)-.5);
    let channel=smoothstep(.266,.487,edge)*(.51+.47*run);
    let chalking=smoothstep(.566,.811,.29*bloom+.157*longStain+.274*run+.193*bead+.117*channel);
    let soot=smoothstep(.389,.716,.458*longStain+.319*wear+.223*run);
    let past=smoothstep(.53,.884,individual+.044*bead);
    let stain=vec3f(.698,.769,.796)+.124*(1.-past);
    albedo*=mix(vec3f(1.),stain,.756*soot+.166*channel);
    albedo*=.766+.264*individual+.187*run+.061*bead;
    albedo=mix(albedo,vec3f(.397,.377,.319),.33*chalking*fineSheet);
    rough=clamp(.333+.226*wear+.073*chalking-.107*past+.052*bead,.239,.824);
    let crease=(wear-.5)*.138+.079*(run-.5);
    fine=unit(mix(fine,n,.36)+t*crease+b*(thumb-.5)*.079*fineSheet);
  }
  if(venetianGlass&&id==78u&&v.uv.x>=81.75&&p.y>71.){
    // Copper sheets. Runoff follows the folds, independently from
    // the colour of the successive smelts. Fade details at distance.
    let uv=v.uv-vec2f(82.,0.);
    let seed=hash(floor(uv));
    let st=fract(uv);
    let coarse=noise(p.xz*.624+p.y*.173);
    let streak=noise(vec2f(uv.x*7.47,uv.y*.696));
    let foot=max(length(g.dx),length(g.dy));
    let detail=1.-smoothstep(.06,.387,foot);
    let oxide=.327*coarse+.334*streak+.162*seed+.177*noise(uv*4.41);
    let run=mix(vec3f(.182,.351,.238),vec3f(.068,.156,.122),smoothstep(.249,.752,oxide));
    let edge=thinStrip(st.y-.938,.063,foot)+.698*thinStrip(abs(st.x-.5)-.486,.058,foot);
    let rim=thinStrip(st.y-.068,.021,foot)*.758;
    let broken=noise(uv*19.7);
    albedo=mix(run,albedo,.347)*(.985+.21*seed)*mix(1.,1.-.132*edge+.141*rim+.227*(broken-.5),detail);
    fine=unit(mix(fine,n,.662)+t*.143*(streak-.5)*detail);
    rough=clamp(.333+.238*oxide+.151*coarse,.3,.816);
    ao*=1.-.196*min(1.,detail*edge);
  }
  if(id==84u&&p.y>65.){
    // Leaf gold around the crown reflects a hotter strip of sky.
    let ray=reflect(-eye,fine);
    let reflectance=pow(1.-max(0.,dot(eye,fine)),3.);
    let glint=pow(max(dot(ray,f.sun.xyz),.0),29.);
    let skySide=smoothstep(-.231,.39,ray.y);
    albedo=mix(albedo*.868,vec3f(.978,.52,.097),.31)*(.592+.772*skySide+.37*reflectance)
            +vec3f(1.231,1.084,.591)*(.721*glint+.147*reflectance);
    rough=.231;
  }
  // The bare, twice-fired brick has its own colour. The wall colour is
  // the wash remaining on the fired faces, not the colour of the mortar.
  // Scale the original scan to the hand-laid coursing. Broad variations
  // in washing, lime repairs and staining are tied to the street, even on
  // the smaller offsets where a wall has been lengthened or patched.
  if(venetianGlass&&(id==72u||id==98u)){
    let wallUV=vec2f(dot(t,p),dot(b,p));
    let at=wallUV*vec2f(.372,-.433)+.0792*dot(n,p);
    let ddx=dx*vec2f(.372,-.433);
    let ddy=dy*vec2f(.372,-.433);
    let raw=textureSampleGrad(atlas,repeatTex,at,52,ddx,ddy);
    let physicalBrick=textureSampleGrad(surface,repeatTex,at,44,ddx,ddy);
    let chalk=smoothstep(.057,.219,raw.g-raw.r*.178);
    let kiln=clamp(vec3f(.145,.057,.027)+1.09*raw.rgb,vec3f(.023),vec3f(.817));
    let localClay=vec3f(2.047,2.826,3.384)*raw.rgb*sqrt(clamp(base,vec3f(.041),vec3f(.638)));
    let angleSeed=vec2f(.24,.35)*dot(n,p);
    let brickRegion=wallUV*.367+angleSeed;
    let broad=noise(brickRegion);
    let streaks=noise(wallUV*vec2f(5.28,.337)+angleSeed+broad*.226);
    let chips=noise(wallUV*vec2f(4.61,5.13)+angleSeed*1.37+.138*streaks);
    let ragged=noise(wallUV*16.3+.451*chips);
    let darken=.619+.377*smoothstep(.22,.68,.684*broad+.316*streaks)+.111*ragged;
    let value=mix(localClay,kiln,.489);
    let body=mix(value,raw.rgb*vec3f(1.624,1.478,1.213),chalk*.841);
    let coated=mix(body,vec3f(.467,.388,.293)*min(vec3f(1.75),raw.rgb*vec3f(4.87,7.37,10.056)),.337*smoothstep(.538,.74,chips*.371+.461*broad+.168*ragged));
    let rawClay=unit(n+t*(physicalBrick.x*2.-1.)-b*(physicalBrick.y*2.-1.));
    let wallWeight=(1.-smoothstep(76.,253.,d))*.81+.19;
    albedo=mix(albedo,coated*darken,wallWeight);
    fine=unit(mix(fine,rawClay,wallWeight));
    rough=mix(rough,.18+.689*physicalBrick.b,wallWeight);
    ao=mix(ao,ao*physicalBrick.a,wallWeight*.536);
    let coverage=1.-smoothstep(35.,115.,d);
    if(wall&&coverage>.01){
      let rate2=vec2f(.509,-.546);
      let coordinate=wallUV*rate2+angleSeed+.062*vec2f(smoothstep(.281,.727,noise(wallUV*.546)),broad);
      let bx=dx*rate2;
      let by=dy*rate2;
      let mark=i32(textureNumLayers(atlas))-2;
      let profile=i32(textureNumLayers(surface))-4;
      var joint=textureSampleGrad(atlas,repeatTex,coordinate,mark,bx,by);
      let viewStep=vec2f(dot(eye,t),dot(eye,b))/max(.318,viewFall);
      let ht=clamp((joint.a-.819)*.097,-.025,.008)*(1.-smoothstep(5.,17.,d));
      let uv=coordinate+ht*rate2*viewStep;
      joint=textureSampleGrad(atlas,repeatTex,uv,mark,bx,by);
      let surface2=textureSampleGrad(surface,repeatTex,uv,profile,bx,by);
      let burst=.437*broad+.192*chips+.22*streaks+.151*ragged;
      let crust=coverage*smoothstep(.449,.61,burst+.091*(joint.a-.47))*.979;
      let slip=joint.rgb*vec3f(1.109,.914,.801)*(.638+.397*broad+.211*streaks);
      let edge=unit(n+(t*(surface2.x-.5)+b*(surface2.y-.5))*2.082);
      albedo=mix(albedo,slip,crust);
      fine=unit(mix(fine,edge,crust));
      rough=mix(rough,.147+.727*surface2.b,crust);
      ao*=1.-.937*crust*(1.-surface2.a);
    }
  }
  if(venetianGlass&&(trim||id==99u||id==71u||id==103u||id==115u||id==116u||id==121u||id==122u)){
    let strength=1.-smoothstep(65.,155.,d);
    let soft=1.-smoothstep(.032,.134,px);
    if(strength>.002){
      let localUV=vec2f(dot(t,p),dot(b,p));
      let off=dot(n,p)*vec2f(-.377,.157);
      let field=localUV*.483+off;
      let curl=noise(field);
      let rapid=noise(localUV*vec2f(4.82,.427)+off+.39*curl);
      let lead=noise(localUV*vec2f(27.9,1.37)+off+.13*rapid);
      let wash=.24*curl+.58*rapid+.18*lead;
      let runoff=smoothstep(.597,.831,wash);
      let UV=localUV*vec2f(.89,-.773)+off;
      let sampleStone=textureSampleGrad(atlas,repeatTex,UV,8,dx*.874,dy*.874);
      let roughStone=textureSampleGrad(surface,repeatTex,UV,8,dx*.896,dy*.896);
      let grab=clamp(dot(sampleStone.rgb,vec3f(9.87,10.26,8.39)),.116,1.774);
      let grain=textureSampleGrad(surface,repeatTex,localUV*1.524,i32(textureNumLayers(surface))-2,dx*1.524,dy*1.524);
      let dust=.758+.313*grab+.081*grain.b;
      let nearSill=smoothstep(.71,.982,n.y);
      let damage=smoothstep(.604,.933,.527*grain.r+.306*rapid+.167*curl);
      let chips=damage*soft;
      let hint=vec3f(.927,.921,.883);
      let damp=smoothstep(.571,.771,.56*curl+.223*grab+.217*noise(field*2.4))*nearSill;
      let moisture=vec3f(.43,.462,.32)*damp;
      let stained=vec3f(.789,.811,.866)+.323*curl+.059*lead;
      let rain=mix(stained,vec3f(.339,.297,.228),.697*runoff);
      let fineStone=mix(vec3f(1.),hint*dust*rain-moisture,.85);
      let factor=select(1.,.796,id==103u||id==71u);
      albedo*=mix(vec3f(1.),max(vec3f(.22),fineStone),strength*factor);
      let bleach=vec3f(.411,.383,.327);
      albedo=mix(albedo,bleach,chips*(.089+.12*nearSill)*strength);
      let micro=t*(roughStone.x*2.-1.)-b*(roughStone.y*2.-1.);
      fine=unit(fine+micro*strength*(.382+.339*damage));
      ao*=1.-strength*(.109*runoff+.137*chips);
      rough=clamp(rough+strength*(.055+.075*rapid-.187*damp),.23,.949);
      if(id==116u&&p.y<4.1){
        // Soft mineral deposits and isolated damp pits in brick vaults.
        // Calculate broad weather across the joints in world space.
        let arc=p.xz+p.y*vec2f(.411,.683);
        let porous=noise(arc*vec2f(2.147,1.193));
        let lime=noise(arc*vec2f(5.45,8.31)+.391*porous);
        let rust=noise(arc*vec2f(25.3,21.17)+.612*lime);
        let crust=smoothstep(.539,.839,.38*porous+.326*lime+.174*rust+.12*lead);
        let damp=smoothstep(.364,.771,.711*porous+.164*rust+.125*(1.-lead));
        let k=strength*(1.-smoothstep(2.8,4.1,p.y));
        albedo*=mix(vec3f(1.),vec3f(.827,.883,.91)*(.786+.387*porous+.27*lime)-.411*damp,k);
        albedo=mix(albedo,vec3f(.471,.412,.349),.396*k*crust);
        rough=mix(rough,.342+.239*rust,k*damp);
        ao*=1.-k*(.131*damp+.159*crust);
      }
    }
  }
  if(venetianGlass&&id==86u&&v.uv.x>=295.){
    // Pale casts over water, broken white calcite in the sunlight.
    // Faint veins, salt marks at the wet line and a low green reflex.
    let u=p.xy*.922+p.z*vec2f(.467,.186);
    let strata=noise(u*.681);
    let chalk=noise(4.731*u+.513*strata);
    let grit=noise(u*18.41+.62*chalk);
    let vein=1.-smoothstep(.003,.023,abs(strata-.465+.031*chalk+.017*grit));
    let wet=1.-smoothstep(.039,.389,p.y-.217*grit);
    let splash=1.-smoothstep(.275,1.16,p.y-.213*chalk);
    let shine=pow(1.-max(0.,dot(eye,n)),3.);
    let cold=vec3f(.661,.728,.738);
    let warm=vec3f(.944,.908,.823);
    let dust=mix(cold,warm,.393+.36*strata+.161*chalk);
    let strata2=noise(u*.351+strata*.224);
    let speckle=noise(p.xz*.972+p.y*.216);
    let runoff=noise(1.97*p.xz+vec2f(.12,.09)*p.y+speckle*.271);
    let fines=smoothstep(.43,.776,.371*strata2+.446*runoff+.183*chalk);
    let mineral=.739+.152*strata2+.091*grit-.117*vein-.121*fines;
    let foot=mix(.44,1.,smoothstep(.25,7.534,p.y));
    let stock=mix(dust,albedo,.306)*mineral*foot*(.593+.427*smoothstep(-.47,.57,n.y));
    albedo=stock*mix(vec3f(1.),vec3f(.342,.397,.275),.38*splash+.43*wet);
    albedo+=vec3f(.106,.094,.073)*shine+.11*(1.-smoothstep(.2,2.97,p.y))*vec3f(.214,.578,.474);
    fine=unit(mix(n,fine,.089)+.032*(grit-.5)*b+.016*(chalk-.5)*t);
    ao=ao*mix(.548,1.,ao)*(1.-.18*fines)*(1.-.243*(1.-smoothstep(.23,1.49,p.y)));
    rough=.547+.102*grit-.286*wet;
  }
  if(id==81u){ao*=.879;rough=.899;}
  if(id==123u){
    let u=abs(v.uv.x);
    let q=v.uv.y;
    let footprint=max(length(g.dx),length(g.dy));
    let rib=thinStrip(u,.034*(1.-q*.827),footprint);
    let secondary=thinStrip(fract((q-u*.105-u*u*.047)*8.04+.5)-.5,.023,footprint*8.);
    let mottled=noise(xy*31.43)*.66+noise(xy*8.741)*.34;
    let tip=smoothstep(.629,1.,q+u*.161);
    let edge=1.-smoothstep(.032,.186,footprint);
    let vein=(rib+.49*secondary*max(.0,1.-u))*edge;
    let bloom=smoothstep(.606,.969,mottled+tip*.166)*.21;
    albedo*=vec3f(.796+.356*mottled)*mix(vec3f(1.),vec3f(1.59,1.01,.52),bloom);
    albedo=mix(albedo,albedo*vec3f(1.66,1.279,.738)+vec3f(.038,.044,.016),vein*.93);
    fine=unit(fine+t*(mottled-.5)*.291+b*vein*.25);
    rough=.515+.123*mottled;
    ao*=.903+.087*q;
  }
  if(venetianGlass&&id==75u){
    // Cycles (Luce G): lagoon timber weathers silver-grey-brown, albedo ~(.20,.16,.12), rough .8,
    // not lacquer red. Keep the grain contrast; a wet band runs 0.3-0.5 m above the water.
    let l=dot(albedo,vec3f(.2126,.7152,.0722));
    let silver=vec3f(1.18,.95,.74)*clamp(l*2.1,.07,.26);
    albedo=mix(albedo,silver,.72);
    let wetBand=1.-smoothstep(.3,.55,p.y);
    albedo*=mix(1.,.55,wetBand*step(-.5,p.y));
    rough=mix(max(rough,.8),.45,wetBand);
  }
  return Coating(clamp(albedo,vec3f(.001),vec3f(1.27)),clamp(rough,.114,.96),ao,n,fine,b,t,vec4f(0.));
}
`,n0=`// Transform from each survey object's authored frame. All five forms run
// in the same vertex path for the shadow, flood light, mirror and camera.
fn districtWind(p:vec3f,o:Instance,mode:u32,phase:f32,t:f32)->vec3f{
  if(mode==28u){
    let y=clamp((p.y-o.motion.z)*.099,.0,1.3);
    let pulse=.812*sin(o.motion.y*.225+o.motion.w*.147+t*1.2)+.386*cos(.217*p.z+t*1.883);
    let spray=.07*sin(p.x*3.122+p.y*.887+t*2.735);
    return (y*y*pulse+y*spray)*vec3f(.106,-.017,.07);
  }
  if(mode==29u){
    let weight=smoothstep(.741,1.688,p.y-o.motion.z);
    return weight*vec3f(.021*sin(t*1.201+phase),.008*cos(t*1.866+phase),.014*cos(t*1.028+phase));
  }
  if(mode==31u){
    let edge=1.-smoothstep(1.94,2.63,p.y-o.motion.z);
    let pulse=sin(t*1.139+phase+p.z*.828)+.36*sin(3.743*t+p.x*6.3);
    return edge*vec3f(.026,.057,.081)*pulse;
  }
  if(mode==30u){
    let heave=.052*sin(t*1.645+phase)+.031*cos(t*2.248-.78*phase);
    return vec3f(.026*sin(.87*t+phase),heave,.014*cos(t*1.41+phase));
  }
  return vec3f(0.);
}
// A leaf is fixed at its petiole. The free end follows the same gust in
// the shadow, mirror, history sample and main pass.
fn petiole(p:vec3f,uv:vec2f,t:f32)->vec3f{
  let phase=dot(p,vec3f(.737,2.321,.441));
  let fan=sin(t*2.186+phase)+.457*sin(t*4.012+3.71*phase);
  let flex=uv.y*(.32+.68*uv.y);
  let ripple=uv.x*cos(p.z*12.58+2.386*p.x+t*5.11);
  return (flex*fan)*vec3f(.008,.0021+.0031*ripple,.0053);
}
// The fold geometry holds the short stiff pleats. Only the free hem
// moves, shared by the sun map, mirror, primary and previous poses.
fn linenAir(p:vec3f,t:f32,w:f32)->vec3f{
  let gust=t*1.668+dot(p,vec3f(.527,.419,-.794));
  let rise=sin(2.48*gust+p.y*6.317+p.z*1.784);
  let fall=.86*sin(gust)+.49*rise+.213*sin(3.027*gust-3.86*p.x);
  return w*vec3f(.041*sin(1.721*gust)+.039*fall,.043*rise+.021*fall,-.108*fall);
}
fn historical(m:Mesh,o:Instance,mode:u32,original:u32,color:vec3f)->Placed{
  let p=movePoint(o,m.p);
  let a=vec3f(o.x.x,o.y.x,o.z.x);
  let b=vec3f(o.x.y,o.y.y,o.z.y);
  let c=vec3f(o.x.z,o.y.z,o.z.z);
  let n=unit(m.n.x*cross(b,c)+m.n.y*cross(c,a)+m.n.z*cross(a,b));
  var mat=select(original,u32(o.motion.x),original==0u);
  var uv=m.uv;
  var cloth=color*o.tint.rgb;
  // London window boxes have their origin on the sill. Keep one room
  // coordinate through the whole pane, including its rear-facing twin.
  // Separate the seed and shape into whole UV units so interpolated
  // boundaries never change the room. The glass in actual breakable
  // openings is a separate mesh with its own coordinates.
  if(mode==26u&&mat==76u&&original==0u&&abs(m.n.z)>.91&&length(b)>.48&&length(a)>.43&&length(c)<.23){
    let sill=vec2f(o.x.w+o.y.w*4.87,o.z.w-o.y.w*2.75);
    let seed=fract(dot(fract(sill*.491),vec2f(47.134,31.73)));
    let ratio=round(clamp(length(a)/length(b),.25,5.)*8.);
    uv=vec2f(32.+floor(seed*101.),ratio)+.5+vec2f(m.p.x*sign(m.n.z),m.p.y-.5)*.926;
  }
  // Projecting rows encode the exact aspect and casement address
  // on the four corners. A second range denotes timber shutters.
  if(mode==26u&&(original==76u||original==88u)&&m.uv.y>=128.){
    let address=floor(m.uv.x*.5);
    let ratio=floor((m.uv.y-128.)*.5);
    let st=m.uv-vec2f(2.*address,128.+2.*ratio);
    let corner=vec2f(o.x.w,o.z.w)+vec2f(2.837,.031)*address;
    let seed=fract(dot(fract(corner*.491),vec2f(47.134,31.73)));
    let scale=length(a)/max(.01,length(b));
    uv=vec2f(select(32.,160.,original==88u)+floor(seed*101.),round(ratio*scale))+.5+(st-.5)*.926;
    if(original==88u){mat=110u;}
  }
  // One 9 × 9 page. Reduce the logical plate IDs before writing the G-buffer.
  if(mat>=117u&&mat<190u){
    let plate=mat-117u;
    let tile=vec2f(vec2u(plate%9u,plate/9u));
    uv=(tile+.03125+vec2f(m.uv.x,1.-m.uv.y)*.9375)/9.;
    mat=117u;
  }
  // Keep clear clerestory glass below the G-buffer's seven-bit limit.
  if(mat>=190u&&mat<=194u){mat-=70u;}
  if(mode==27u&&original==0u){
    let style=u32(o.motion.z);
    let across=abs(m.n.x)>abs(m.n.z);
    let bays=select(u32(o.motion.x)&255u,u32(o.motion.x)>>8u,across);
    let floors=o.motion.y;
    let jetty=(style&32u)!=0u;
    if(abs(m.n.y)<.413){
      mat=select(96u,97u,jetty);
      uv=vec2f(m.uv.x*f32(bays),m.uv.y*select(floors,1.,jetty&&(style&8u)==0u));
    }else{mat=75u;}
  }
  // A single cut follows each instanced beam, including rotated
  // London jetties and Venetian oar posts. Leave end grain on the
  // original atlas and assign a repeatable offset per piece.
  if(mode==26u&&mat==75u){
    let seed=fract(vec2f(o.x.w,o.z.w)*vec2f(1.383,1.741)+o.y.w*.417);
    if(original==0u){
      let span=vec3f(length(a),length(b),length(c));
      let side=abs(m.n.xyz);
      let face=select(select(2u,1u,side.y>.739),0u,side.x>.739);
      let long=max(span.x,max(span.y,span.z));
      if(dot(side,span)<.887*long&&long>.156&&long<31.){
        uv=splitTimber(m.p*span,span,face,seed);
      }
    }else if(uv.x>=48.){uv+=seed;}
  }
  // An iron strap and its leaf share the same pintle. Preserve both
  // transforms for the shadow, reflections and the motion samples.
  if(mode==26u&&abs(m.joint.w)==24973){
    let right=m.joint.w>0;
    let turn=select(o.motion.xz,o.motion.yw,right);
    if(any(turn!=vec2f(0.))){
      let cs=cos(turn);
      let sn=sin(turn);
      let pin=vec2f(select(-.524,.524,right),.128);
      let v=m.p.xz-pin;
      let x=pin.x+v.x*cs+v.y*sn;
      let z=pin.y+v.y*cs-v.x*sn;
      let axis=vec3f(cs.x*m.n.x+sn.x*m.n.z,m.n.y,cs.x*m.n.z-sn.x*m.n.x);
      let norm=unit(axis.x*cross(b,c)+axis.y*cross(c,a)+axis.z*cross(a,b));
      return Placed(movePoint(o,vec3f(x.x,m.p.y,z.x)),norm,uv,cloth,mat,mode,
                    movePoint(o,vec3f(x.y,m.p.y,z.y)));
    }
  }
  if(mat==195u||mat==196u){mat-=70u;}
  if(mat==197u||mat==198u){mat-=79u;}
  if(m.joint.x==24990){
    let flex=m.rim.y;
    let now=linenAir(p,f.eye.w,flex);
    let prev=linenAir(p,f.eye.w-f.screen.w,flex);
    let side=unit(vec3f(.618,.0,.78));
    let slope=(linenAir(p+side*.067,f.eye.w,flex)-now)/.067;
    let normal=unit(n-side*dot(slope,n)*.83);
    return Placed(p+now,normal,uv,cloth,mat,mode,p+prev);
  }
  if(mat==123u){
    return Placed(p+petiole(p,uv,f.eye.w),n,uv,cloth,mat,mode,
                  p+petiole(p,uv,f.eye.w-f.screen.w));
  }
  let phase=o.motion.y*3.411-o.motion.w*7.89;
  let offset=districtWind(p,o,mode,phase,f.eye.w);
  let prior=districtWind(p,o,mode,phase,f.eye.w-f.screen.w);
  return Placed(p+offset,n,uv,cloth,mat,mode,p+prior);
}
`,a0=`// Bounded shader for drivers which interrupt compilation of the full
// material library. All coverage and geometry still use the common path.
// Filtered shadow maps, the directional light volume and bent normals
// keep the shade of a street attached to its actual walls and eaves.
fn simpleSun(p:vec3f,n:vec3f,bird:bool)->f32{
  let close=shadowCoord(2u,p,n,.017);
  let near=coverageWeight(close);
  var lit=0.;
  if(near>0.){
    lit=near*visibility(closeSun,close,.83);
    if(f.aperture.x>0.&&f.screen.z==1.){
      let q=(f.foreground*lightOffset(p,n,.00177)).xyz;
      let amount=(1.-smoothstep(5.3,8.,distance(f.focus.xyz,p)))*coverageWeight(q)*f.aperture.x;
      if(amount>.001){lit=mix(lit,near*visibility(foregroundSun,q,.84),amount);}
    }
  }
  if(near<1.){
    let mid=shadowCoord(1u,p,n,.061);
    let amount=coverageWeight(mid);
    var far=0.;
    if(amount>0.){far=visibility(midSun,mid,.78)*amount;}
    if(amount<1.){
      let q=shadowCoord(0u,p,n,.226);
      let local=coverageWeight(q);
      let valley=(f.valleySun*vec4f(p+n*1.06+f.sun.xyz*.85,1.)).xyz;
      let outer=textureSampleCompareLevel(fixedSun,lightFilter,ndcToUv(valley.xy),1,valley.z);
      let city=textureSampleCompareLevel(fixedSun,lightFilter,ndcToUv(q.xy),0,q.z);
      far+=(1.-amount)*mix(outer,city,local);
    }
    lit+=(1.-near)*far;
  }
  directSky=sunThroughCloud(p);
  let key=eagleSun();
  let q=(f.shadow[3]*vec4f(p+select(vec3f(0.),.0012*n*sign(dot(key,n))+.00071*key,bird),1.)).xyz;
  if(max(abs(q.x),abs(q.y))<1.&&q.z>=0.){
    let shape=visibility(pinionSun,vec3f(q.xy,min(.999999,q.z)),.831);
    lit*=mix(select(.0,.083,bird),1.,shape);
  }
  return lit*directSky;
}

fn shade(v:VS,g:Differentials)->vec3f{
  portableCoverage(v);
  let id=v.flags.x;let mode=v.flags.y&65535u;
  if(id==33u){return vec3f(3.6,1.72,.213)*v.color;}
  let ray=f.eye.xyz-v.p;
  let eye=unit(ray);
  let d=length(ray);
  var n=unit(v.n);
  let exposed=dot(n,eye)>=0.;
  if(!exposed){n=-n;}
  let bird=mode==1u;
  let feather=bird&&(id==26u||(id==9u&&v.uv.x<.875));
  let leaf=canopyMaterial(id)||id==16u||id==40u||id==123u;
  let thin=feather||leaf||mode==5u||mode==16u||mode==14u;
  let span=paintWidth(id,mode);
  let dx=g.dx*span;let dy=g.dy*span;
  let det=sign(dx.x*dy.y-dy.x*dx.y);
  let t=unit((g.dpX*dy.y-g.dpY*dx.y)*det);
  let b=unit((g.dpY*dx.x-g.dpX*dy.x)*det);
  let layer=select(select(surfaceLayer(id),1u,id==62u||id==63u),25u,id==40u);
  var pigment=v.color;
  var rough=.83;
  var ao=1.;
  if(mode==10u){
    let face=select(v.rim.y,v.rim.x,exposed);
    ao=mix(.283+.717*face,1.,smoothstep(69.,149.,d));
  }
  var m=n;
  if(bird||mode==11u||mode==3u||mode==4u||mode==13u||mode==16u||mode==17u||mode==18u||mode==21u||mode==23u||mode==24u){
    let face=select(v.rim.yw,v.rim.xz,exposed);
    ao=mix(select(.208,.377,bird),1.,mix(face.x,face.y,.316));
  }
  if(id==30u){
    let q=v.p.xz+v.p.y*vec2f(.257,.463);
    let lod=clamp(log2(max(.25,d*.0121)),0.,7.);
    let rock=textureSampleLevel(atlas,repeatTex,q*.00584,27,lod-.54).rgb;
    let scrub=textureSampleLevel(atlas,repeatTex,q*.00321,28,lod-.94).rgb;
    let wild=mix(vec3f(.129,.098,.042),vec3f(.036,.061,.023),v.color.y);
    pigment=mix(wild*clamp(9.41*scrub.g,.34,1.63),rock*.78,smoothstep(.11,.57,1.-n.y));
    pigment=mix(pigment,vec3f(.746,.77,.79),smoothstep(4028.,4361.,v.uv.x));
  }else if(layer!=0u){
    let paint=textureSampleGrad(atlas,repeatTex,v.uv,i32(layer),dx,dy);
    pigment*=paint.rgb*reflectance(layer);
    if(leaf){pigment/=max(.223,paint.a);rough=.607;}
    var detail=-1;
    if(layer<=8u){detail=i32(layer);}
    if(layer>=17u&&layer<=20u){detail=i32(layer)+11;}
    if(layer==24u){detail=9;}
    if(layer>=27u){detail=i32(layer)-17;}
    if(id==65u){detail=37;}
    if(id==66u){detail=38;}
    if(id==70u){detail=-1;}
    if(feather){detail=select(32,35,id==26u);}
    if(detail>=0){
      let map=textureSampleGrad(surface,repeatTex,v.uv,detail,dx,dy);
      let y=select(-1.,1.,feather||layer>=35u||(layer>=17u&&layer<=24u));
      m=unit(n+1.54*(t*(map.x-.5)+y*b*(map.y-.5)));
      if(!feather){ao*=.34+.66*map.a;}
      rough=clamp(map.b,.264,1.);
    }
  }else if(id==36u){
    let pupil=length(v.uv);
    pigment=vec3f(.214,.078,.021)*smoothstep(.39,.487,pupil)*(1.-smoothstep(.81,.991,pupil))+.002;
    rough=.117;
  }else if(id==61u||id==52u){
    pigment*=.63+.51*noise(v.uv*vec2f(151.,83.));
  }
  if(bird||id==55u){
    let bottom=(1.-smoothstep(.194,.969,v.rim.z))*(1.-smoothstep(-.021,.147,v.rim.y));
    let wet=select(max(bottom,1.-smoothstep(.0,.117,v.p.y)),saturate(v.prior.z),bird);
    pigment*=1.-.29*wet;
    rough=mix(rough,.251,wet);
  }
  let sun=simpleSun(v.p,n,bird);
  let access=skyAccess(v.p,n);
  var sky=mix(vec3f(.175,.119,.083),vec3f(.307,.408,.541),m.y*.5+.5)*access.x+
          vec3f(1.,.698,.402)*(access.y*(.77-.38*m.y)+access.z*.16);
  let region=f.lightField.x*(1.-smoothstep(24.,34.,v.p.y))*(1.-smoothstep(661.,718.,max(abs(v.p.x),abs(v.p.z))));
  if(region>.001){
    let offset=n*select(1.24,.347,bird||mode==11u||mode==3u||mode==10u)*f.lightField.w+vec3f(0.,.173,0.);
    sky=mix(sky,volumeSample(cityLight,((v.p+offset).xzy-IslandStart)/IslandSpan,m),region);
  }
  let h=unit(f.sun.xyz+eye);
  let nl=dot(m,f.sun.xyz);let nv=saturate(dot(m,eye));
  let alpha=max(.001,square(square(rough)));
  let spec=alpha/(PI*max(.000001,square(square(saturate(dot(m,h)))*(alpha-1.)+1.)));
  let fresnel=mix(.0347,1.,pow5(1.-saturate(dot(eye,h))));
  let film=min(4.,spec*fresnel/max(.235,4.*nv)) * saturate(nl*4.);
  let forward=pow5(saturate(dot(-eye,f.sun.xyz)));
  let transmission=select(.0,saturate(-nl)*(.18+.39*forward),thin);
  let sheen=select(.0,(.017+.096*pow5(1.-nv))*saturate(1.-abs(dot(h,b))*3.1),feather);
  let cosine=saturate((nl+select(.016,.19,thin))/select(1.016,1.19,thin));
  let reflected=sky*(.013+.081*pow5(1.-nv))*(1.-rough);
  var rgb=(pigment*sky*f.params.z+reflected)*ao+sunColor()*sun*
          ((pigment*(cosine+transmission)/PI+sheen)*(.42+.58*ao)+film);
  if(f.screen.z==1.&&d<236.){
    let size=select(select(.416,.082,thin||bird),-.103,id>=17u&&id<=20u);
    transfer=vec2u(pack4x8unorm(vec4f(sqrt(max(vec3f(0.),pigment)),.931)),
                   pack4x8snorm(vec4f(n,size)));
  }
  if(v.p.y<.26&&(usePrism()||f.focus.y<.22||f.dive.x>.001)){
    let sub=1.-smoothstep(-.07,.09,v.p.y);
    rgb=mix(rgb,rgb*downwelling(-v.p.y,.824)+.17*deepSky(-eye)*pigment,sub);
    if(f.screen.z!=2.&&f.eye.y<.09){
      let fog=exp(-extinction()*d*(1.-smoothstep(-.09,.09,f.eye.y))*sub);
      return mix(deepSky(-eye),rgb,fog);
    }
    return rgb;
  }
  return aerial(rgb,-eye,d,(v.p.y+f.eye.y)*.5);
}
`,o0=`// Wind, slope and angular response of the lake. All inputs are in
// metres, seconds and linear radiance. The pressure and displacement
// solvers still own the geometry touched by the pilot, oars and boats.
struct CapillaryFilm {
  slope:vec2f,
  lost:vec2f,
  wind:vec2f,
  energy:f32,
  breeze:f32,
  scale:f32,
  openness:f32
}
fn crossing(axis:vec2f)->vec2f{return vec2f(-axis.y,axis.x);}
fn windTrain(q:vec2f,dx:vec2f,dy:vec2f,water:vec4f,lee:vec4f,bank:f32)->CapillaryFilm{
  return exposedTrain(q,dx,dy,water,lee,bank,vec2f(0.));
}
// An image pixel covers a slanted patch in world space. Across an exposure
// this patch sweeps along a third direction. Singular vectors of the joint
// footprint give one line to integrate and a short axis to band limit.
fn wavePrint(dx:vec2f,dy:vec2f,sweep:vec2f)->vec4f{
  let s=dx*dx+dy*dy+sweep*sweep;
  let p=2.*(dx.x*dx.y+dy.x*dy.y+sweep.x*sweep.y);
  let d=s.x-s.y;
  let r=length(vec2f(p,d));
  let v=select(vec2f(p,r-d),vec2f(r+d,p),d>=0.);
  let a=select(vec2f(1.,0.),v*inverseSqrt(max(1.e-25,dot(v,v))),r>1.e-11);
  return vec4f(a,sqrt(max(vec2f(.0),.5*(s.x+s.y+vec2f(r,-r)))));
}
fn exposedTrain(q:vec2f,dx:vec2f,dy:vec2f,water:vec4f,lee:vec4f,bank:f32,sweep:vec2f)->CapillaryFilm{
  let clock=f.eye.w;
  let lengthSq=max(dot(dx,dx),dot(dy,dy));
  let size=sqrt(lengthSq);
  let stream=normalize(vec2f(.914,.406));
  let side=crossing(stream);
  let qs=vec2f(dot(q,stream),dot(q,side));
  // Sheets of gusts advancing downwind. Obstructions bend a gust
  // towards the clear channel. Keep phase independent of that bend.
  let front=qs-clock*vec2f(1.293,.042);
  let open=noise(front*vec2f(.0053,.0191));
  let reach=front*vec2f(.0411,.114)+vec2f(.83,-.15)*open;
  let train=noise(reach);
  let flow=front*vec2f(.113,.331)+vec2f(train*.86,open*.47);
  let fleck=noise(flow+.411*water.xy);
  let skin=noise(flow*2.61+vec2f(2.18,7.34)*train);
  let gust=mix(.5,.738*fleck+.262*skin,1.-smoothstep(.714,6.2,size));
  let band=mix(.5,train,1.-smoothstep(5.2,39.,size));
  let swell=.523*open+.307*band+.323*gust;
  let wind=spin(stream,(lee.a-.5)*1.174+(open-.5)*.648+(band-.5)*.215);
  let strength=smoothstep(.312,.817,swell);
  let force=mix(.281,1.53,pow(strength,1.276));
  let wide=smoothstep(.31,.98,lee.g);
  let fetch=.37+.383*sqrt(lee.r)+.46*lee.r;
  let blast=water.w*1.61+.317*smoothstep(.041,.213,length(water.xy));
  let amplitude=clamp(force*fetch+blast,.132,1.87)*f.lake.x;
  let wall=.63+.37*smoothstep(.0,2.13,bank);
  let breeze=amplitude*wall;
  // For the visible ellipse, integrate the slope along its longest
  // direction. For the unresolved ellipse, restore its energy in the
  // reflection lobe. The transition spans the spectrum of each band.
  let area=abs(dx.x*dy.y-dx.y*dy.x);
  let thin=area/max(.0001,size);
  let measure=wavePrint(dx,dy,sweep);
  let axis=measure.xy*measure.z;
  let tangent=crossing(measure.xy);
  let exposed=mix(.139,1.37,wide)*(.317+.878*strength);
  let mixEnergy=.61+.466*lee.x;
  // The shelter of a quay and surface-active matter from the
  // banks damp the short capillary bands first. Restore them behind
  // a bow wave or where wind has reopened a lane in the film.
  let stir=smoothstep(.038,.423,blast);
  let reachWind=wide*(.527+.473*lee.r);
  let grime=smoothstep(.103,.819,lee.b);
  let still=saturate((1.-reachWind)*(.772+.416*grime)*(1.-stir));
  let persistence=1.-still*saturate(1.09-.517*strength);
  let damping=mix(vec4f(1.,.942,.433,.192),vec4f(1.),persistence);
  // A quiet film traps the shortest ripples first. Propagating bow
  // waves cut through it and restore the short spectrum in their wake.
  let current=estuaryAt(q);
  let film=saturate(current.w*.766+.413*current.z-.417*wide)*(1.-stir);
  let living=vec4f(.863,.997,1.079,1.111)-film*vec4f(.197,.463,.612,.695);
  let heights=vec4f(.0273*exposed,.0217*breeze,.0232*breeze,.0217*breeze)*damping*living;
  // Slope-weighted mean wavenumber and fraction along the principal
  // wind of each spectrum, measured from the actual four FFT seeds.
  let frequencies=vec4f(1.216,7.726,34.791,131.273);
  let fractions=vec4f(.711,.701,.675,.646);
  let orientation=square(dot(wind,measure.xy));
  let rotation=vec4f(.184,-.357,.261,-.115);
  let jitter=q+.062*vec2f(1.41*open+band,gust+.12*band)-.053*water.xy;
  var slope=vec2f(0.);
  var hidden=vec2f(0.);
  var sharp=.0;
  for(var j=0u;j<4u;j++){
    let k=frequencies[j];
    let along=k*measure.z;
    let transverse=k*measure.w;
    // Area under sinc^2 over each angular spectrum. The three points
    // along the major direction already perform its low-pass filtering.
    let longPower=mix(inverseSqrt(1.+.055*square(along)),1./(1.+.066*square(along)),orientation);
    let thinPower=1./(1.+mix(.066,.033,orientation)*square(transverse));
    let attenuation=sqrt(thinPower)*(1.-smoothstep(1.54,7.49,transverse))*(1.-smoothstep(4.08,12.41,along));
    let expected=vec2f(fractions[j],1.-fractions[j])*square(heights[j]);
    if(attenuation<.002){hidden+=expected;continue;}
    let point=spin(jitter,rotation[j]);
    var middle=surfaceBand(point,j);
    let overlap=smoothstep(.21,1.417,along);
    if(overlap>.002){
      let delta=spin(axis,rotation[j])*.376;
      let a=surfaceBand(point+delta,j);
      let b=surfaceBand(point-delta,j);
      middle+=overlap*(a+b-2.*middle)*.289;
    }
    let across=spin(middle.xy,-rotation[j]);
    let skew=1.+clamp(.147*middle.b+.171*middle.a,-.38,.737);
    let stretch=(1.+.168*square(dot(across,wind))/(.4+dot(across,across)));
    slope+=heights[j]*across*attenuation*skew*stretch;
    sharp+=.198*middle.a*attenuation;
    hidden+=expected*(1.-square(attenuation)*mix(1.,longPower,overlap));
  }
  let coherence=1.-smoothstep(.081,1.24,thin);
  let span=1.-smoothstep(.243,1.93,size);
  let tracking=1.-smoothstep(4.1,18.6,size);
  let across=dot(tangent,water.xy)*tangent;
  let transmission=mix(.0,.87,tracking)*(1.-span);
  let visibleWave=water.xy*span+across*transmission;
  let fronts=noise((qs-clock*vec2f(1.748,.097))*vec2f(.00883,.0336)+open*.741);
  let broadWind=fronts-.5;
  let striae=wind*(.024+.086*strength)*broadWind;
  slope+=striae*(1.-span);

  let wake=saturate(3.41*water.w+2.91*length(water.xy));
  let base=mix((.514+.624*sqrt(strength))*(.594+.59*sqrt(lee.x)),1.229,wake);
  let throughWake=mix(.821-.174*film,1.018,wake);
  let broad=visibleWave*(coherence*base*windExposure(bank)*mix(f.lake.x,.968,wake)*throughWake);
  let tail=vec2f(.00271,.00168)*square(mixEnergy)*saturate(1.-span*span);
  hidden+=tail*(.426+1.28*strength);
  let residual=(.000014+.000069*square(breeze))*vec2f(1.23,.77);
  let energy=clamp(length(slope)*4.3+strength*.37+sharp*.31,.0,1.);
  return CapillaryFilm(broad+slope,hidden+residual,wind,energy,breeze,size,wide);
}
// Smith masking for a Gaussian ensemble of facets.
fn escaping(mu:f32,alpha:f32)->f32{
  let a=saturate(mu);
  let x=a/max(.00001,alpha*sqrt(1.-a*a));
  let v=x*x;
  return select(saturate((3.535*x+2.181*v)/(1.+2.276*x+2.577*v)),1.,x>1.6);
}
// A directional slope PDF, including the finite area of the sun,
// unresolved capillaries and the elliptical footprint in the camera.
// A minority of rough, wind-torn facets catch the light well after
// the narrow central image of the sun has left the surface.
fn glitter(n:vec3f,v:vec3f,w:CapillaryFilm,moment:vec2f,foam:f32)->f32{
  let l=f.sun.xyz;
  let h=unit(l+v);
  let vn=saturate(dot(v,n));
  let ln=saturate(dot(l,n));
  let parallel=unit(vec3f(w.wind.x,-dot(w.wind,n.xz)/max(.21,n.y),w.wind.y));
  let tangent=cross(parallel,n);
  let hz=max(.01,dot(h,n));
  let plane=vec2f(dot(h,parallel),dot(h,tangent))/hz;
  // The direct disc is sampled here alone. A uniformly bright disc
  // of radius a has variance a²/4 along each diameter. Mapping a
  // change of the incoming direction through normalize(l+v) halves
  // the longitudinal extent and stretches the transverse one further
  // at grazing incidence. Keep the cross term in the wind basis.
  let disk=square(.00465*max(1.,f.air.x))*.0625;
  let axis=vec2f(dot(l,tangent),-dot(l,parallel));
  let cosHL=clamp(dot(l,h),.043,1.);
  let elongated=axis*(sqrt(disk)/cosHL);
  let varp=max(vec2f(.000012),moment*.706+disk+.00121*foam)+elongated*elongated;
  let off=elongated.x*elongated.y;
  let determinant=max(1.e-11,varp.x*varp.y-off*off);
  let radius=max(.0,(dot(plane*plane,varp.yx)-2.*plane.x*plane.y*off)/determinant);
  // Two slope populations. The thin core resolves bright flecks and
  // the broad tail draws extra energy only from disturbed water.
  // Both integrate to one, including the radial Jacobian.
  let foamShare=saturate(foam+.673*w.energy);
  let fraction=.036+.108*foamShare;
  let broad=.034+.048*foamShare;
  let D=mix(exp(-.5*radius),2.*broad/square(1.+broad*radius),fraction)
        /(TAU*sqrt(determinant)*square(hz*hz));
  let alpha=sqrt(varp.x+varp.y);
  let G=escaping(vn,alpha)*escaping(ln,alpha);
  let F=waterReflectance(cosHL);
  let transfer=F*G*D*.25/max(.021,vn);
  // The resolved glints contain substantially more energy than a
  // roof or a cloud. Retain a shoulder only for near-singular slopes.
  let limit=mix(57.3,31.7,smoothstep(.195,.6,f.sun.y));
  return limit*transfer/(1.038*limit+transfer);
}

// A ray transmitted towards the bed crosses layers with different
// irradiance. The instantaneous surface normal decides where we look.
// The normal where the light entered decides what is lit.
fn surfaceIllumination(q:vec2f,local:f32)->f32{
  let p=vec4f(q.x,.043,q.y,1.);
  let coord=(f.shadow[2]*p).xyz;
  let inside=1.-smoothstep(.931,.996,max(abs(coord.x),abs(coord.y)));
  if(inside<.001){return local;}
  let sun=textureSampleCompareLevel(closeSun,lightFilter,ndcToUv(coord.xy),coord.z-.000098);
  return mix(local,sun*sunThroughCloud(p.xyz),inside);
}
fn scatteredSun(q:vec2f,dir:vec3f,path:f32,sun:f32,fluid:LakeWater,near:f32)->vec3f{
  let axis=submergedSun();
  let fg=solarPatch(dir,axis);
  let cosine=max(.032,-dir.y);
  let reach=path*cosine;
  let depth=fluid.loss*reach/axis.y;
  let end=depth+fluid.loss*path;
  let average=axis.y/(axis.y+cosine);
  let far=vec3f(average*sun)*(1.-exp(-end));
  if(near<.001){return far;}
  // An exponential quadrature places points in front of the important
  // shadows. This also follows light that enters to one side of a hull.
  let places=vec4f(.078,.328,.663,.938);
  let widths=vec4f(.173,.326,.327,.174);
  let k=fluid.loss.g*(1.+cosine/axis.y);
  let included=1.-exp(-k*path);
  var integration=vec3f(0.);
  for(var i=0u;i<4u;i++){
    let s=-log(1.-places[i]*included)/k;
    let entry=q+fg*s;
    let local=surfaceIllumination(entry,sun);
    let column=sampleColumn(entry,s*cosine,local);
    let flux=mix(column.y,column.x,.427);
    let weight=widths[i]*flux*exp((vec3f(k)-fluid.loss*(1.+cosine/axis.y))*s);
    integration+=weight;
  }
  return mix(far,integration*fluid.loss*(included/k),near);
}
// Isotropic dome response of a water column. Solved offline with 56
// directions in elevation, 84 in azimuth and 132 layers. The upper
// boundary admits sky light through the critical cone. Upward light
// outside the cone reflects internally before the next scattering.
//
// A is the fraction of the energy removed on the way to the bed that
// is scattered by particles. r is one minus the transmittance to that
// point. The exiting Fresnel and 1/n² factors are still applied later.
fn lakeSkylight(A:vec3f,r:vec3f,c:f32)->vec3f{
  let u=saturate(1.-c);
  let a=r*A;
  let direct=.064179+.060859*u+r*(-.048258-.009888*u+.014974*r);
  let higher=a*(.221405+.088383*u-.227782*r+.175760*a);
  return a*(direct+higher);
}

fn travelLake(q:vec2f,n:vec3f,eye:vec3f,dist:f32,edge:vec2f,sun:f32,access:vec3f,film:CapillaryFilm)->vec3f{
  let dir=refract(-eye,n,.75019);
  let cosine=max(.219,-dir.y);
  var depth=-floorLevel(q);
  let near=1.-smoothstep(18.,47.,dist);
  if(near>.01){
    depth=mix(depth,-floorLevel(q+dir.xz*depth/cosine),.704*near);
  }
  var path=depth/cosine;
  let bottom=q+dir.xz*path;
  let wall=1.-smoothstep(-.386,.26,bank(bottom).x);
  let contact=smoothstep(-.01,1.11,edge.x);
  path=mix(path,clamp(edge.x/max(.081,length(dir.xz)),.105,path),wall);
  let end=q+dir.xz*path;
  let fluid=lakeWater(mix(q,end,.28));
  let trans=exp(-path*fluid.loss);
  let axis=submergedSun();
  let entry=end+axis.xz*(path*cosine/axis.y);
  let deepSun=mix(sun,surfaceIllumination(entry,sun),near);
  let flux=sampleBeam(entry,path*cosine,deepSun);
  let material=mix(bottomColour(end,path),vec3f(.052,.057,.025),wall);
  let solar=shaftColour(axis);
  let groundLight=exp(-fluid.loss*path*cosine/axis.y);
  let sky=throughWindow(vec3f(.0,1.,.0),access.x);
  let scene=skyLobe(stormCoordinate(q),0.).xyz;
  let diffuse=mix(sky,1.24*scene,.07+.83*smoothstep(17.,248.,dist));
  // Of the original diffuse flux .93358 enters after Fresnel.
  // The mean secant of the transmitted cone is about 1.2. Separate
  // this path to the bed from the sky scattered back up by the water.
  let soft=diffuse*exp(-fluid.loss*1.188*path*cosine)*access.x;
  let ground=material*(.93358*soft+solar*groundLight*(flux.x*axis.y/PI));
  let beam=scatteredSun(q,dir,path,sun,fluid,near);
  let phase=volumePhase(dot(dir,axis));
  let suspended=clamp(fluid.scatter,vec3f(.0),vec3f(.64));
  let column=1.-trans;
  let dome=diffuse*(.263+.737*access.x)*lakeSkylight(suspended,column,cosine);
  // Keep sunlight directional. Its visibility includes the displaced
  // entry point and concentration by the wave field. Additional
  // encounters with particles are broader than this first scattering.
  let a=column*suspended;
  let direct=beam*solar*suspended*(phase+a*(.021+.026*a));
  let multiple=dome+direct;
  // Light in the upper suspended layer can still escape above a darker
  // water column. Use only the first decimetres of the refracted beam.
  let upper=sampleBeam(q,.267,sun);
  let local=.247*upper.x+.281*upper.y+.472*beam.g;
  let nearVolume=mix(beam.g,local,near);
  let mud=solar*vec3f(.207,.176,.072)*fluid.clay*
    (.022+.057*fluid.clay)*saturate(nearVolume*1.12)*min(1.,path*1.79);
  // Thin crests facing away from the sun carry more transmitted
  // radiance towards the viewer. Their shadow on the bed is separate.
  let wrap=pow(saturate(-dot(eye,f.sun.xyz)+.182),4.);
  let crest=smoothstep(.018,.123,dot(-n.xz,normalize(f.sun.xz)));
  let backlit=fluid.scatter*solar*sun*wrap*crest*(.005+.021*film.energy);
  let occlusion=(.326+.674*contact)*(.472+.528*access.x);
  // Outward change of solid angle at the interface. Fresnel is applied
  // once, after any nearer refracted solids have been intersected.
  return (trans*ground+multiple+backlit+mud)*(.5627*occlusion);
}
`,r0=`@group(3) @binding(0) var reflection:texture_2d<f32>;
@group(3) @binding(1) var mirrorDepth:texture_depth_2d;
@group(3) @binding(2) var under:texture_2d<f32>;
@group(3) @binding(3) var underwaterDepth:texture_depth_2d;
// This is the same live palette used for the bird. The water pass
// already binds it, including when the camera is below the surface.
@group(1) @binding(2) var<storage,read> waterBones:array<mat4x4f>;
// Short-range displacement before the slower pressure wake arrives.
// The central dome and trough displace equal water volume. For
// s=r^2/R^2, integral((1-s)^3 (1-5s), s=0..1) is zero. Evaluate its
// exact slope for refraction as well as its height for the waterline.
fn pierceLake(q:vec2f,p:vec3f,radius:f32,rise:f32)->vec4f{
  let delta=q-p.xz;
  let rr=1./(radius*radius);
  let s=dot(delta,delta)*rr;
  if(s>=1.||p.y<-.181||p.y>.263){return vec4f(0.);}
  let lift=smoothstep(-.181,.027,p.y)*(1.-smoothstep(.048,.263,p.y));
  let shoulder=square(1.-s);
  let a=lift*rise*shoulder;
  let eta=a*(1.-s)*(1.-5.*s);
  let slope=(2.*rr*a*(20.*s-8.))*delta;
  let white=lift*shoulder*(.369+2.133*s);
  return vec4f(slope,eta,white);
}
fn releaseLake(q:vec2f)->vec4f{
  if(f.chase.w<=.0||f.dive.x<=.29||f.eagle.y>.68){return vec4f(0.);}
  let delta=q-f.eagle.xz;
  if(dot(delta,delta)>2.17){return vec4f(0.);}
  let a=waterBones[57]*vec4f(.0,.083,-.297,1.);
  let b=waterBones[6]*vec4f(-.444,.034,-.141,1.);
  let c=waterBones[31]*vec4f(.444,.034,-.141,1.);
  let pulse=pierceLake(q,a.xyz,.312,.038)+pierceLake(q,b.xyz,.371,.043)+pierceLake(q,c.xyz,.371,.043);
  let gain=smoothstep(.0,.155,f.chase.w)*smoothstep(.29,.872,f.dive.x);
  return gain*pulse;
}
struct WaterVertex{
  @builtin(position) h:vec4f,
  @location(0) p:vec3f,
  @location(1) collar:vec4f
}
@vertex fn lakeVertex(@builtin(vertex_index) i:u32)->WaterVertex{
  let a=f32(i%320u)*TAU/320.;
  let ring=f32(i/320u);
  var r=ring*.054+.000267*ring*ring+pow(max(0.,ring-160.)/64.,3.)*142.+pow(max(0.,ring-193.)/31.,4.)*9183.;
  // Conformal map of the unit circle. Denser near the forward ray, uniform
  // in a vertical dive. No choice of azimuth at the poles and no cut at pi.
  let dir=vec2f(cos(a),sin(a));
  let warp=vec2f(f.clip[0].w,f.clip[2].w)*.426;
  let w2=dot(warp,warp);
  let radial=warp+(dir+warp)*((1.-w2)/(1.+2.*dot(dir,warp)+w2));
  if(r<PORT_RADIUS&&abs(f.eye.y)<.36){
    // The inner rings end on the housing instead of leaving a gap at
    // the near clip plane. Only the innermost few rings need solving.
    let z=surfaceSample(f.eye.xz).z;
    let radius=sqrt(max(0.,square(PORT_RADIUS)-square(f.eye.y-z)));
    let height=surfaceSample(f.eye.xz+radial*radius).z;
    r=max(r,sqrt(max(0.,square(PORT_RADIUS)-square(f.eye.y-height))));
  }
  let q=f.eye.xz+r*radial;
  let distanceToEye=length(vec2f(r,f.eye.y));
  let water=waves(q,distanceToEye);
  let fade=1.-smoothstep(31.,87.,distanceToEye);
  let cap=releaseLake(q);
  var h=water.z*windExposure(bank(q).x);
  if(!tidalRiver&&distanceToEye<30.){
    let local=gondolaLocal(q);
    let focus=gondolaReach(local)*(1.-smoothstep(10.,30.,distanceToEye));
    if(focus>.001){h+=focus*(.113*grandSwell(local,f.eye.w)-.117*h);}
  }
  let p=vec3f(q.x,h*fade+cap.z,q.y);
  return WaterVertex(f.clip*vec4f(p,1.),p,cap);
}
// Air gathers in eddies and coalesces into patches separated by clear
// water. Carry the broad density in the advection grid. Resolve the
// thin borders between neighbouring cells only at close range.
fn whiteWater(q:vec2f,wave:vec4f,dx:vec2f,dy:vec2f,dist:f32)->vec3f{
  let air=wave.w;
  if(air<.001){return vec3f(.0,1.,.0);}
  let along=(q-lakeGrid.xy)*lakeGrid.z;
  let rim=1.-smoothstep(.41,.496,max(abs(along.x),abs(along.y)));
  let wake=textureSampleLevel(lakeWake,lakeSampler,along+.5,0.)*rim;
  let concentration=mix(air,min(air,1.153*wake.w+.198*air),saturate(5.1*wake.w));
  let close=1.-smoothstep(7.1,29.,dist);
  let broad=concentration*(.406+.513*concentration);
  if(close<.002){return vec3f(broad,.777,.0);}
  let current=q-vec2f(.064,.021)*f.eye.w-.026*wave.xy;
  let swirl=vec2f(noise(6.236*current),noise(7.831*current.yx+7.34));
  // The foam curls around a passing crest. Shear the wet tracers on
  // a longer scale than the cells, avoiding a rigid pair of white tracks.
  let eddy=vec2f(noise(current*2.58+.9),noise(current.yx*3.741-1.16));
  let local=current+.093*swirl+.148*(eddy-.5);
  let fleck=noise(local*43.714);
  let knit=noise(local.yx*107.91+.348*fleck);
  let reach=sqrt(max(dot(dx,dx),dot(dy,dy)));
  let mesh=1.-smoothstep(.00378,.0167,reach);
  let fret=mix(.5,knit,mesh);
  let salt=.19*swirl.x+.167*swirl.y+.303*fleck+.167*fret+.173*eddy.x;
  let threshold=.674-.443*sqrt(concentration);
  let patches=smoothstep(threshold-.167,threshold+.112,salt);
  var lace=.0;
  var normal=.5;
  if(mesh>.003){
    let p=local*57.2+.26*fleck;
    let center=floor(p);
    let point=fract(p);
    var first=2.;
    var second=2.;
    for(var i=-1;i<=1;i++){
      for(var j=-1;j<=1;j++){
        let cell=vec2f(f32(i),f32(j));
        let seed=cell+center;
        let jitter=vec2f(hash(seed),hash(seed.yx+73.743));
        let delta=point-cell-(.047+.906*jitter);
        let d=dot(delta,delta);
        second=min(second,max(first,d));
        first=min(first,d);
      }
    }
    let gap=sqrt(second)-sqrt(first);
    let limit=.073+min(.21,reach*13.);
    lace=1.-smoothstep(.012,limit,gap);
    normal=saturate(2.7*first);
  }
  let bead=(.371+.454*lace+.524*normal)*mesh+.726*(1.-mesh);
  // The air ribbon breaks up in rotating eddies behind the stern.
  // Away from a fresh impact the last bubbles drift in isolated rafts.
  let raft=smoothstep(.127,.689,swirl.x*.761+swirl.y*.239);
  let churn=smoothstep(.224,.667,.41*eddy.x+.24*eddy.y+.19*swirl.x+.16*swirl.y);
  let broken=mix(.069+.554*raft+.558*churn,.771+.223*churn,smoothstep(.621,1.,air));
  let volume=mix(concentration,1.-square(1.-min(.919,.734*concentration)),.37);
  let small=volume*(.139+.953*patches)*bead*broken;
  let coverage=mix(broad,small,close*smoothstep(.002,.117,air));
  return vec3f(saturate(coverage),.761+.467*salt,lace*mesh*close);
}
// Intersect a reflected ray with the depth of the object it reflects.
// A short ray to a nearby pier must deviate less from the planar sample
// than a ray that goes all the way into the clouds.
fn castMirror(uv:vec2f,p:vec4f,dir:vec4f)->vec3f{
  let size=vec2i(textureDimensions(mirrorDepth));
  let pos=clamp(vec2i(uv*vec2f(size)),vec2i(0),size-1);
  let depth=viewDepth(textureLoad(mirrorDepth,pos,0));
  let t=clamp((depth-p.w)/max(.1,dir.w),.07,1752.);
  let hit=p+dir*t;
  return vec3f(ndcToUv(hit.xy/hit.w),t);
}
// Jacobian of a reflected ray on a tilted water facet. Differentiate
// normalisation, the reflection and the perspective divide. The size
// of the ellipse shrinks continuously as the ray reaches a near pier.
fn opticalAxis(n:vec3f,eye:vec3f,stage:vec4f,depth:f32,axis:vec2f)->vec2f{
  let u=vec3f(axis.x,.0,axis.y);
  let dn=n.y*(u-n*dot(n,u));
  let dr=2.*(dn*dot(n,eye)+n*dot(dn,eye));
  let delta=f.mirror*vec4f(dr,0.);
  let s=max(.091,stage.w);
  let a=(delta.xy-stage.xy*(delta.w/s))*(depth/s)*vec2f(.5,-.5);
  // Bound a grazing cone as it crosses the far end of the mirror.
  return a*inverseSqrt(1.+1351.*dot(a,a));
}
// Resolve a projected Gaussian in the mirror's *pixel* metric. The two
// slope directions in the water plane are perpendicular. The corresponding
// image directions generally are not. Diagonalise C = A A^T to recover the
// ellipse actually projected by the camera and the far end of this ray.
fn reflectedCone(loc:vec2f,along:vec2f,across:vec2f,texel:vec2f,skew:vec2f)->vec4f{
  let u=.826*along/texel;
  let v=.826*across/texel;
  let variance=u*u+v*v;
  let twiceXY=2.*(u.x*u.y+v.x*v.y);
  let delta=variance.x-variance.y;
  let scale=variance.x+variance.y;
  let span=length(vec2f(delta,twiceXY));
  let wide=.5*(scale+span);
  let thin=max(.5*(scale-span),.051*wide);
  // At level k the filter contributes (4^k - 1)/4 pixels^2. Bilinear
  // reconstruction adds another 4^k/6 averaged over subpixel phase.
  let level=max(0.,.5*log2(2.4*(thin+.25)));
  let center=loc+.66*(skew.x*along+skew.y*across);
  let base=textureSampleLevel(reflection,bilinear,center,level);
  let tail=wide-max(.166667,thin);
  if(tail<=.015){return base;}
  let direction=select(vec2f(twiceXY,span-delta),vec2f(span+delta,twiceXY),delta>=0.);
  let stepUV=1.0401*direction*texel*sqrt(max(.0,tail)/max(1.e-12,dot(direction,direction)));
  let side=textureSampleLevel(reflection,bilinear,center-stepUV,level)
    +textureSampleLevel(reflection,bilinear,center+stepUV,level);
  let outer=textureSampleLevel(reflection,bilinear,center-2.*stepUV,level)
    +textureSampleLevel(reflection,bilinear,center+2.*stepUV,level);
  return .40262*base+.2442*side+.05449*outer;
}
fn radiance(p:vec3f,n:vec3f,eye:vec3f,dist:f32,h:vec2f,moment:vec2f,wind:vec2f)->vec3f{
  let m=f.mirror*vec4f(p,1.);
  let uv=ndcToUv(m.xy/m.w);
  let r=reflect(-eye,n);
  let along=f.mirror*vec4f(r,0.);
  let first=castMirror(uv,m,along);
  let second=castMirror(first.xy,m,along);
  let pull=smoothstep(.45,.91,second.z/first.z);
  let loc=mix(first.xy,second.xy,.163+.33*pull);
  let edge=smoothstep(.486,.504,max(abs(loc.x-.5),abs(loc.y-.5)));
  let far=smoothstep(14.,145.,dist);
  let path=mix(first.z,second.z,pull);
  let hit=m+along*path;
  let width=sqrt(moment)*mix(.538,.636,far);
  let texel=1./vec2f(textureDimensions(reflection));
  let plane=opticalAxis(n,eye,hit,path,wind*width.x);
  let transverse=opticalAxis(n,eye,hit,path,crossing(wind)*width.y);
  let minRadius=texel*(.523+.903*far);
  let longitudinal=plane+minRadius*plane*inverseSqrt(dot(plane,plane)+1.e-8);
  let normal=transverse+minRadius*transverse*inverseSqrt(dot(transverse,transverse)+1.e-8);
  // Correlate the area visible to the eye with the reflectance of
  // each half of the facet cone. Preserve unit integral on a constant
  // sky. Reflections stretch towards a receding wave slope.
  let facing=saturate(dot(n,eye));
  let grad=(eye.xz-n.xz*facing)*n.y;
  let components=vec2f(dot(grad,wind),dot(grad,crossing(wind)));
  let asymmetry=.174*components*width*(1./(.077+facing)-4.9*(1.-smoothstep(.31,.848,facing)));
  var reflected:vec4f;
  if(textureNumLevels(reflection)>1u){
    reflected=reflectedCone(loc,longitudinal,normal,texel,asymmetry);
  }else{
    reflected=textureSampleLevel(reflection,bilinear,loc,0.)*.156;
    let turn=mat2x2f(.70710678,.70710678,-.70710678,.70710678);
    var axis=vec2f(.973249,.229753);
    for(var i=0u;i<4u;i++){
      let inner=(i&1u)==0u;
      let shift=(longitudinal*axis.x+normal*axis.y)*select(1.653,.783,inner);
      let mass=select(.078,.133,inner);
      let balance=clamp(dot(asymmetry,axis)*select(1.653,.783,inner),-.397,.397);
      reflected+=mass*((1.+balance)*textureSampleLevel(reflection,bilinear,loc+shift,0.)
        +(1.-balance)*textureSampleLevel(reflection,bilinear,loc-shift,0.));
      axis=turn*axis;
    }
  }
  var result=reflected.rgb;
  // The same wave can touch both the frustum boundary and an empty
  // tile. Trace the fallback through the air once for that direction.
  var exterior=vec3f(0.);
  if(reflected.a<.9999||edge>.0){exterior=aboveWater(p,r);}
  if(reflected.a<.9999){
    // A very steep crest can bend a tap into a closed tile. The
    // original undistorted ray always lies in the open footprint.
    let straight=.5+(h/f.screen.xy-.5)/1.207;
    let stable=textureSampleLevel(reflection,bilinear,straight,0.);
    result+=(1.-reflected.a)*mix(exterior,stable.rgb,stable.a);
  }
  if(edge>.0){
    // Extreme spray slopes can see outside the padded frustum. Blend
    // towards the last valid ray first, so no white line outlines the lens.
    let tap=textureSampleLevel(reflection,bilinear,mix(uv,loc,.46),0.);
    let safe=tap.rgb+(1.-tap.a)*result;
    result=mix(result,mix(safe,exterior,.54*smoothstep(.13,.43,r.y)),edge);
  }
  return result;
}
fn waterReflectance(nv:f32)->f32{
  let ior=1.3333;
  let transmitted=sqrt(1.-(1.-nv*nv)/square(ior));
  let perpendicular=(nv-ior*transmitted)/(nv+ior*transmitted);
  let parallel=(transmitted-ior*nv)/(transmitted+ior*nv);
  return .5*(square(perpendicular)+square(parallel));
}
// Visible slopes have a different distribution from all slopes,
// particularly near the horizon. Project the measured covariance onto
// the viewing direction, weight each interval by its projected area and
// evaluate both polarizations at that incidence. Four-point quadrature
// for a standard normal. The second moment limits the reflected cone.
fn visibleSlopes(n:vec3f,eye:vec3f,wind:vec2f,moment:vec2f)->vec4f{
  let opening=dot(n,eye);
  let g=n.y*(eye.xz-n.xz*opening);
  let e=vec2f(dot(g,wind),dot(g,crossing(wind)));
  let covariance=e*moment;
  let variance=max(.0000001,dot(e,covariance));
  let sigma=sqrt(variance);
  let x=vec4f(-2.334414,-.741964,.741964,2.334414);
  let w=vec4f(.04587585,.45412415,.45412415,.04587585);
  // The reflected ray may strike a neighbouring crest before it
  // reaches a high wall. Smoothly mask this part of the hemisphere.
  let incidence=saturate(opening+x*sigma);
  let outY=2.*n.y*incidence-eye.y;
  let horizon=1.771*sigma+.002;
  let passed=smoothstep(vec4f(-horizon),vec4f(horizon),outY);
  let area=incidence*w;
  let support=area*(.167+.833*passed);
  let total=dot(support,vec4f(1.));
  let inv=1./max(.000031,total);
  let cosine=sqrt(1.-(1.-incidence*incidence)*.5625);
  let s=(incidence-1.33333*cosine)/(incidence+1.33333*cosine);
  let p=(cosine-1.33333*incidence)/(cosine+1.33333*incidence);
  let power=.5*(s*s+p*p);
  let a=dot(support,power);
  let center=dot(support*power,x)/max(.000031,a);
  let width=clamp(dot(support*power,x*x)/max(.000031,a)-center*center,.28,1.19);
  let shift=(wind*covariance.x+crossing(wind)*covariance.y)*(center/sigma);
  let peak=max(.0,.019+1.147*sigma-opening);
  let visible=mix(g*peak,shift,smoothstep(.0005,.017,total));
  let ratio=select(waterReflectance(clamp(opening+peak,.02,1.)),a*inv,total>.00031);
  return vec4f(visible,ratio,width);
}
// Follow a transmitted ray through the rendered depth of submerged
// geometry. Reject samples on the air side of the interface and fade
// into the analytic silty bed where the ray leaves the camera.
fn transmittedRay(v:WaterVertex,n:vec3f,eye:vec3f,dist:f32,bed:vec3f)->vec4f{
  let amount=f.shallows.x*(1.-smoothstep(13.,36.,dist));
  if(amount<.001){return vec4f(bed,0.);}
  let uv=v.h.xy/f.screen.xy;
  let depth=viewDepth(textureLoad(underwaterDepth,vec2i(v.h.xy),0));
  let here=1./v.h.w;
  let gap=depth-here;
  let shore=1.-smoothstep(.012,.091,gap);
  let forward=refract(-eye,n,.75);
  let path=f.clip*vec4f(forward,0.);
  let start=vec4f((uv*vec2f(2.,-2.)+vec2f(-1.,1.))*here,0.,here);
  let probes=array<f32,11>(.012,.049,.105,.222,.427,.83,1.13,1.53,2.01,2.63,3.46);
  let limit=select(6u,11u,f.dive.x>.001&&dist<7.);
  var prior=0.;
  for(var j=0u;j<limit;j++){
    var t=probes[j];
    var clip=start+t*path;
    let loc=ndcToUv(clip.xy/clip.w);
    if(any(abs(loc-.5)>vec2f(.499))){break;}
    let d=viewDepth(textureLoad(underwaterDepth,vec2i(loc*f.screen.xy),0));
    if(d>clip.w){prior=t;continue;}
    // Thin features in the foreground can cover the first test point.
    // Only admit hits on the submerged side of the estimated crossing.
    if(d<here-.021){break;}
    for(var k=0u;k<3u;k++){
      let test=.5*(prior+t);
      let b=start+test*path;
      let sample=ndcToUv(b.xy/b.w);
      let hit=viewDepth(textureLoad(underwaterDepth,vec2i(sample*f.screen.xy),0));
      if(hit<b.w){t=test;}else{prior=test;}
    }
    clip=start+t*path;
    let q=ndcToUv(clip.xy/clip.w);
    let depthBelow=textureLoad(underwaterDepth,vec2i(q*f.screen.xy),0);
    let actual=viewDepth(depthBelow);
    let confidence=1.-smoothstep(.014,.157,clip.w-actual);
    let fluid=lakeWater(v.p.xz);
    let loss=fluid.loss*mix(1.81,1.,smoothstep(.017,.523,t));
    // A rough, submerged foundation scatters the transmitted ray in
    // the silt. Let it die out before the last valid depth sample.
    // Otherwise the search radius reads as a cyan band along the pier.
    let foundation=(1.-smoothstep(.069,.447,t))*(1.-.583*smoothstep(.01,.062,t));
    let fadeOut=select(foundation,1.-smoothstep(1.193,3.41,t),limit>6u);
    let transmission=exp(-loss*t)*confidence*amount*fadeOut;
    let radiance=textureSampleLevel(under,bilinear,q,0.).rgb;
    let ratio=mix(.872,.451,smoothstep(.0,.246,t));
    return vec4f(mix(bed,radiance*ratio,transmission),amount*shore);
  }
  return vec4f(bed,amount*shore);
}
struct WaterFilm { @location(0) color:vec4f, @location(1) motion:vec4f }
@fragment fn lake(v:WaterVertex)->WaterFilm{
  shadowPixel=v.h.xy;
  let q=v.p.xz;
  let dx=dpdx(q);let dy=dpdy(q);
  let eye=unit(f.eye.xyz-v.p);
  let dist=distance(f.eye.xyz,v.p);
  let field=raceFacet(freeWave(q,dist),q,dist,dx,dy);
  let water=vec4f(field.xyz+v.collar.xyz,field.w);
  let edge=bank(q);
  // A narrow Venetian rio receives much less capillary energy than
  // the open lagoon. Channel two of the bank field integrates the
  // upwind reaches of the local shore. Bow waves still stir the film.
  let shelter=select(edge.y,0.,tidalRiver);
  let conditions=select(vec4f(1.-.752*shelter,.969-.769*shelter,.139+.413*shelter,.5),lakeConditions(q),tidalRiver);
  let prev=f.previous*vec4f(v.p,1.);
  let velocity=ndcToUv(prev.xy/max(.001,prev.w))-v.h.xy/f.screen.xy;
  // Transport screen motion into metres on this exact water facet.
  // Remove the subpixel sample jitter first. The time interval remains
  // constant across refresh rates. A camera cut has no integration path.
  let travel=(velocity+f.jitter.xy)*f.screen.xy;
  let dt=select(.0,f.post.z/max(1.,f.screen.w*60.),f.optic.w>.0&&f.screen.w>.001&&prev.w>.0);
  let sweep=(dx*travel.x+dy*travel.y)*(.911*dt);
  let streak=sweep*inverseSqrt(1.+5.76*dot(sweep,sweep));
  let facets=exposedTrain(q,dx,dy,water,conditions,edge.x,streak);
  let obstacle=shoreContact(q);
  let lip=obstacle.x;
  let occlusion=obstacle.y;
  let curl=obstacle.zw;
  let narrow=smoothstep(.02,.338,lip)*(1.-smoothstep(.438,.967,lip));
  let reach=select(boraSpread(q),0.,tidalRiver)*(1.-smoothstep(26.,47.,dist));
  let bridgePoint=gondolaLocal(q);
  let grande=select(gondolaReach(bridgePoint),0.,tidalRiver)*(1.-smoothstep(35.,64.,dist));
  let dolfin=dolfinTide(bridgePoint,f.eye.w,max(length(dx),length(dy)),dist);
  // Open bacino: fine wind chop never fully lies down (Cycles I/J, chop x1.8). Calm gust patches
  // kept a glassy mirror that drew coherent campanile/palace streaks to the lens.
  let openBay=(1.-smoothstep(.05,.45,shelter))*(1.-grande)*(1.-reach)*(1.-dolfin.z);
  let chop=1.+1.6*openBay*(1.-.6*facets.energy);
  var gravity=facets.slope*chop+dolfin.xy;
  if(grande>.001){
    let local=grandSlope(bridgePoint,f.eye.w,max(length(dx),length(dy)));
    let stir=smoothstep(.021,.272,water.w+length(water.xy));
    // Sheltered morning channel. The displacement from traffic still reaches
    // the eye, but the ambient field barely riffles the mirrored parapet.
    let glass=.168+.13*noise(bridgePoint*.158-f.eye.w*.067);
    let lee=1.-smoothstep(10.,34.,abs(bridgePoint.y));
    gravity+=grande*(glass*local-.386*lee*facets.slope*(1.-stir));
  }
  // Under Rialto the wakes rebound between the quays: steeper broken facets (Cycles A).
  gravity*=1.+.7*grande*(1.-smoothstep(12.,16.,abs(bridgePoint.x)))*(1.-smoothstep(9.,30.,abs(bridgePoint.y)));
  if(reach>.001){
    let footprint=max(length(dx),length(dy));
    let local=boraSlope(q,f.eye.w,footprint);
    let stir=smoothstep(.024,.28,water.w+length(water.xy));
    gravity+=reach*(.2*local-.494*facets.slope*(1.-stir));
  }
  // Two new obstructions at the palace landing. Measure both ellipses
  // against the actual wrist cross-sections where they pierce the water.
  // Refracted sky breaks at each lip. Return ripples expand downstream.
  let fromPalazzo=v.p.xz-vec2f(33.71378,-105.64838);
  let quayFrame=vec2f(dot(fromPalazzo,vec2f(.438198,.898878)),dot(fromPalazzo,vec2f(-.898878,.438198)));
  let pA=(quayFrame-vec2f(-14.148,13.572))*vec2f(.906,1.);
  let pB=(quayFrame-vec2f(-3.311,12.834))*vec2f(1.,.992);
  let gA=length(pA)-2.557;
  let gB=length(pB)-2.756;
  let lipGap=min(gA,gB);
  let radial=select(pB,pA,gA<gB);
  let outward=vec2f(.438198*radial.x-.898878*radial.y,.898878*radial.x+.438198*radial.y)/max(.1,length(radial));
  let ring=smoothstep(-.24,.177,lipGap)*(1.-smoothstep(.311,3.937,lipGap));
  let marbleCrest=sin(10.33*lipGap-3.297*f.eye.w+2.71*noise(v.p.xz*.92));
  let d=-gravity+curl*(.218*narrow+.057*lip)+outward*marbleCrest*ring*.047;
  let dxN=dpdx(d);let dyN=dpdy(d);
  let jitterX=vec2f(dot(dxN,facets.wind),dot(dxN,crossing(facets.wind)));
  let jitterY=vec2f(dot(dyN,facets.wind),dot(dyN,crossing(facets.wind)));
  let moment=facets.lost+min(vec2f(.00213),(jitterX*jitterX+jitterY*jitterY)*.0468);
  let variance=.5*(moment.x+moment.y);
  let normal=unit(vec3f(d.x,1.,d.y));
  // The near side of a reflected wave screens the back of the next
  // crest. Integrate only the facets the camera can actually see.
  let opening=dot(eye,normal);
  let spread=sqrt(variance);
  let ensemble=visibleSlopes(normal,eye,facets.wind,moment);
  let adjusted=unit(normal+vec3f(ensemble.x,.0,ensemble.y)*normal.y);
  let n=unit(adjusted+eye*max(.0,.014+.37*spread-dot(eye,adjusted)));
  var aeration=whiteWater(q,water,dx,dy,dist);
  if(lip>.019){
    let motes=noise(77.31*q-2.67*water.xy);
    let chaos=smoothstep(.053,.317,abs(water.z)+length(water.xy)*.811+.397*water.w);
    let wetting=narrow*(.264+1.04*chaos)*smoothstep(.421,.813,motes);
    aeration.x+=(1.-aeration.x)*wetting;
  }
  if(v.collar.w>.001){
    let fine=noise(133.79*q+.293*water.xy);
    let curl=noise(38.17*q-1.39*water.xy);
    let bubbles=smoothstep(.21,.813,.593*fine+.407*curl);
    aeration.x+=v.collar.w*(.273+.864*bubbles)*(1.-aeration.x);
  }
  let light=shadow(v.p,vec3f(0.,1.,0.),false);
  if(f.eye.y<.36&&portDistance(photonField,bilinear,-eye)<0.){
    return lowerSurface(v,eye,normal,aeration.x,light);
  }
  let projection=vec2f(dot(eye.xz,facets.wind),dot(eye.xz,crossing(facets.wind)));
  let cone=moment*mix(vec2f(1.),vec2f(ensemble.w),projection*projection);
  let mirror=radiance(v.p,n,eye,dist,v.h.xy,cone,facets.wind);
  let far=smoothstep(31.,194.,dist);
  let nv=saturate(dot(eye,n));
  let fresnel=ensemble.z;
  let rim=smoothstep(717.,779.,max(abs(q.x),abs(q.y)));
  let access=mix(skyAccess(v.p,vec3f(0.,1.,0.)),vec3f(1.,.0,.0),rim);
  let canopy=1.-.779*occlusion;
  let bed=travelLake(q,n,eye,dist,edge,light,access,facets)*canopy;
  let glints=glitter(n,eye,facets,moment,aeration.x);
  // Match spectral ratios at the water surface under a low sun.
  // The view path from the surface to the lens is handled by aerial.
  let disk=mix(vec3f(1.196,1.037,.828),vec3f(1.043,.976,.862),smoothstep(.195,.6,f.sun.y));
  let sheen=sunColor()*(light*glints)*disk;
  let below=transmittedRay(v,n,eye,dist,bed);
  let meniscus=below.a*.441;
  let dark=1.-saturate(.694*lip+.332*occlusion);
  // The reflection is nearly achromatic. A small share scatters
  // once in the surface film, more in narrow, sheltered channels.
  let filmBand=mix(vec3f(.971,.993,.986),vec3f(.941,.973,.987),facets.openness);
  let shade=smoothstep(.109,.673,shelter);
  let vesper=mix(vec3f(1.),vec3f(1.182,1.208,1.109),shade);
  let vessel=mirror*filmBand*f.lake.z*dark*vesper*(1.+reach*.24);
  let base=below.rgb*mix(vec3f(1.),vec3f(1.24,1.353,1.037),shade);
  let mineral=vec3f(.724,1.077,1.284);
  var backscatter=base*mineral;
  var reflected=vessel;
  if(grande>.001){
    // A deep channel under a stone canopy still receives scattered
    // light through the two mouths. Integrate the lit volume from
    // the sides while retaining the refracted skiff and shallow edge.
    let span=1.-smoothstep(12.,16.,abs(bridgePoint.x));
    let vault=span*(1.-smoothstep(6.3,16.8,abs(bridgePoint.y)));
    let tidal=smoothstep(.0,2.22,edge.x);
    // Cycles (Luce): shaded water under the arch is reflection-dominated and warm-neutral, not teal.
    // Wavy reflection of the sunlit arch exit and springing (the mirror pass misses it under the vault).
    let tint=mix(vec3f(.0052,.0118,.0112),vec3f(.0036,.0044,.0040),vault);
    let crest=dot(d,vec2f(-.862,.497));
    let column=(.821+.483*light+.733*crest)*(.66+.34*tidal)*(1.-.817*below.a);
    backscatter+=tint*(grande*column*canopy);
    // Cycles (Luce): the shaded approach and the vault read warm-grey (~54/51/46), lit by the
    // sunlit mouth and the plaster bounce. Fill the bridge's shadow band, not the sunlit reach.
    let mouth=span*(1.-smoothstep(9.,30.,abs(bridgePoint.y)))*(1.-.85*light);
    backscatter+=vec3f(.032,.025,.019)*grande*mouth*(.66+.34*tidal)*(1.-.817*below.a);
    // Facets tipped toward the lens send the ray low, under the crown, to the sunlit mouth:
    // dark troughs and bright broken crests rather than a flat milky sheet.
    let ray=reflect(-eye,n);
    let underCrown=smoothstep(.24,.12,ray.y)*mouth;
    let solar=vec3f(1.12,1.04,.93);
    reflected*=mix(vec3f(1.),solar,grande*(.617+.233*vault));
    reflected+=vec3f(.82,.62,.38)*grande*underCrown;
  }
  if(dolfin.z>.001){
    // In the rio the steep downward rays see suspended sediment and
    // blue skylight scattered by the upper column. A shallower ray
    // sees a nearly full-strength image of the opposite wall.
    let s=bridgePoint+.087*f.eye.w*vec2f(-1.,.317)+.473*d;
    let stratum=.686+.489*noise(s*.886)+.152*noise(s*2.237+3.91);
    let warm=cos(dot(s,vec2f(.264,1.392))+.52)*.5+.5;
    let window=.73+.27*smoothstep(.0,1.44,edge.x);
    let open=canopy*(1.-.881*below.a)*window*stratum*(1.-.797*dolfin.w);
    // Cycles (Luce C): rio water is a green-brown mirror (near 62,61,44), not teal.
    backscatter*=mix(vec3f(1.),vec3f(1.3,1.02,.66),dolfin.z);
    backscatter+=mix(vec3f(.0215,.0236,.0128),vec3f(.0300,.0318,.0158),warm)*open*dolfin.z;
    // Water continues into the face of the stone, so attenuate the
    // apparent bed near land without erasing the reflected wall.
    backscatter*=1.-.295*dolfin.z*(1.-smoothstep(.02,1.324,edge.x));
    reflected*=mix(vec3f(1.),vec3f(1.215,1.196,1.132)*(1.-.697*dolfin.w),dolfin.z);
  }
  // Silt and desaturated green shoals are visible from above at low
  // angles of refraction. The deeper scoured lanes appear bluer. The
  // slow current, cloud shade and reflected wind ripples are independent.
  let overhead=smoothstep(select(24.,8.,lagoonEdition),select(129.,62.,lagoonEdition),f.eye.y)*smoothstep(.014,.63,nv);
  if(overhead>.001){
    let tide=q-vec2f(.198,.13)*f.eye.w;
    let weave=spin(tide,.674);
    let shoal=noise(weave*.00317+vec2f(1.57,5.63));
    let jet=noise(weave*vec2f(.0047,.0098)+.968*shoal);
    let shoal2=noise(weave*vec2f(.0119,.0227)+1.027*jet);
    let silk=noise(weave*vec2f(.066,.159)+.144*shoal+.314*jet);
    let twill=noise(weave*vec2f(.164,.351)+.311*silk);
    let shallow=smoothstep(.312,.749,.427*shoal+.294*jet+.182*shoal2+.097*silk);
    let current=smoothstep(.169,.853,.32*shoal2+.397*silk+.283*twill);
    let surfaceWind=.744+.221*silk+.193*twill+.184*current;
    let channel=.41+.59*smoothstep(10.,48.,max(.0,edge.x));
    let depthFlow=spin(tide,-.327);
    let cove=noise(depthFlow*vec2f(.00131,.00336)+.34*jet);
    let clay=smoothstep(.346,.624,cove*.52+.28*shallow+.2*shoal2);
    // Cycles (Tetti): lagoon/canal body from above is grey-green, albedo ~(.03,.09,.09), not turquoise.
    let saline=mix(vec3f(.024,.080,.110),vec3f(.040,.125,.128),shallow*channel);
    let column=mix(saline,vec3f(.060,.140,.115),clay*.73*smoothstep(770.,2614.,length(q)));
    let skyBeam=sunThroughCloud(v.p);
    let incident=.473+.678*skyBeam+.119*light;
    // Thin milky sediment near stone walls. Slightly greener water over
    // submerged sand, with darker and faster ribbons at the channel core.
    let meander=.634*shoal2+.366*jet;
    let sands=(1.-smoothstep(1.1,29.+18.*meander,max(0.,edge.x)));
    let azurite=mix(column*vec3f(.791,1.142,1.196),vec3f(.042,.209,.163),.323*sands+.194*clay);
    let shoalLight=mix(column,azurite,smoothstep(110.,451.,f.eye.y));
    let lace=noise(weave*vec2f(.00692,.0917)+vec2f(.81*jet,1.78*shoal2));
    let currentLine=smoothstep(.624,.952,lace+.18*current);
    let bar=smoothstep(18.,118.,edge.x)*smoothstep(104.,752.,f.eye.y);
    // Quiet water stores narrow banks of silt. Pull the fine lines
    // around them rather than running the same comb across the lagoon.
    let banks=spin(tide,.358);
    let curl=noise(banks*vec2f(.00088,.00204)+.16*shoal);
    let mud=noise(banks*vec2f(.00243,.00725)+vec2f(.392,.843)*curl+.079*shallow);
    let fork=noise(banks*vec2f(.0104,.022)+vec2f(.117,.847)*mud+.21*shoal2);
    let ebb=smoothstep(.529,.756,.29*curl+.47*mud+.24*fork);
    let surge=1.-smoothstep(.078,.242,abs(.38*shallow+.45*mud+.17*fork-.495));
    let outer=smoothstep(720.,1985.,length(q))*smoothstep(321.,946.,f.eye.y);
    let sandTint=mix(shoalLight,vec3f(.085,.238,.202),.573*ebb*outer);
    let fineSpill=1.+outer*(-.11+.198*surge+.016*fork-.097*clay);
    let sediment=sandTint*(incident*mix(1.,.87+.223*fork,outer))*surfaceWind*(.74+.26*channel)*(1.+.223*bar*currentLine)*fineSpill;
    let caress=.796+.204*access.x;
    backscatter+=sediment*overhead*caress*(.71+.29*canopy)*(1.-.972*below.a);
    reflected*=mix(1.,.78+.263*current+.057*jet,overhead);
  }
  let aloft=select(1.,1.+1.4*smoothstep(8.,62.,f.eye.y),lagoonEdition);
  let result=mix(backscatter,reflected,saturate(fresnel*aloft*(1.-.088*far))*(1.-meniscus));
  let bubbleLight=vec3f(.277,.381,.417)*access.x+sunColor()*(.046+.202*saturate(dot(n,f.sun.xyz))+.091*aeration.z)*light;
  let bubbles=vec3f(.776,.914,.956)*bubbleLight*aeration.y;
  var color=mix((result+sheen*dark)*(1.-.356*meniscus),bubbles*(1.-.55*occlusion),aeration.x);
  if(edge.x<1.65&&dist<38.){
    let inlet=smoothstep(9.,22.,bridgePoint.x)*(1.-smoothstep(78.,126.,bridgePoint.x))*
                 (1.-smoothstep(7.,18.,abs(bridgePoint.y+118.)));
    let eddy=noise(q*7.44+.294*sin(f.eye.w*1.525+q.y));
    let depth=edge.x+.042*eddy+.46*dot(d,vec2f(.54,.838));
    let stain=(1.-smoothstep(.013,.661+.173*eddy,depth))*
                 (1.-smoothstep(14.,38.,dist))*inlet;
    color*=mix(vec3f(1.),vec3f(.619,.539,.482),stain);
  }
  if(lipGap<11.){
    let inward=1.-smoothstep(.01,6.97,lipGap);
    let stains=noise(q*2.813+vec2f(.22,.53)*f.eye.w);
    let foam=smoothstep(.48,.83,stains*.697+.124*marbleCrest+.21)*ring;
    let lapping=(1.-smoothstep(.031,.362,abs(lipGap)))*(.11+.526*stains);
    color*=mix(vec3f(1.),vec3f(.41,.573,.619),inward*inward);
    color+=vec3f(.241,.327,.309)*(foam*.326+lapping*.814);
  }
  if(f.dive.x>.004&&dist<8.6){
    // Keep the silhouette just below a disturbed surface. Let it
    // vanish progressively as the feather crosses into deeper water.
    let bird=textureLoad(under,vec2i(v.h.xy),0);
    if(abs(bird.a-.53)<.007){
      let separation=max(0.,viewDepth(textureLoad(underwaterDepth,vec2i(v.h.xy),0))-1./v.h.w);
      let weight=.76*exp(-4.37*separation)*(1.-.68*water.w)*(1.-.29*fresnel);
      color=mix(color,bird.rgb*vec3f(.793,.898,.879)+.135*bubbles*water.w,weight);
    }
  }
  return WaterFilm(vec4f(aerial(color,-eye,dist,f.eye.y*.5),.61),vec4f(velocity,prev.w,.91));
}
`,s0=`// Generated by Cycles/Rio/kiln/swell.py from the Lido wave spectrum.
const boraWave=array<vec4f,20>(
  vec4f(2.8456500,-1.2673643,6.2305846,5.5280437),
  vec4f(-1.4002516,3.2468099,1.4242832,5.8895692),
  vec4f(-1.0425066,3.8757296,0.6338050,6.2747378),
  vec4f(2.8943390,-3.5180046,0.6939354,6.6850957),
  vec4f(-2.6074119,4.4654369,5.3661972,7.1222903),
  vec4f(1.3178507,5.7195489,4.8391298,7.5880768),
  vec4f(6.6499280,-0.4044016,1.4649980,8.0843250),
  vec4f(-1.2871796,7.4517499,1.6209407,8.6130270),
  vec4f(3.4966169,7.8390637,1.9431596,9.1763053),
  vec4f(8.4633252,-4.8267319,6.2119261,9.7764211),
  vec4f(-2.8600711,10.6827397,1.8628229,10.4157836),
  vec4f(-6.4600996,10.7628396,2.0344657,11.0969593),
  vec4f(11.5574694,-8.3330050,4.3529196,11.8226828),
  vec4f(-0.4148763,16.1675502,5.7065347,12.5958675),
  vec4f(-2.4897145,18.1877866,5.1024823,13.4196173),
  vec4f(20.1443697,-5.3277803,3.1046496,14.2972390),
  vec4f(7.5064961,22.4287291,6.1805328,15.2322557),
  vec4f(-8.3220742,25.5237905,0.4632689,16.2284211),
  vec4f(25.7375871,-16.3140390,6.1551972,17.2897341),
  vec4f(-16.0846260,30.6210555,6.1523292,18.4204552));
const boraSize=array<vec2f,20>(
  vec2f(0.01348857,2.0170000),
  vec2f(0.00606253,1.7769770),
  vec2f(0.00912207,1.5655167),
  vec2f(0.00982564,1.3792202),
  vec2f(0.01102823,1.2150930),
  vec2f(0.00871576,1.0704970),
  vec2f(0.00589304,0.9431078),
  vec2f(0.00802293,0.8308780),
  vec2f(0.00799170,0.7320035),
  vec2f(0.00530154,0.6448951),
  vec2f(0.00287467,0.5681526),
  vec2f(0.00609298,0.5005424),
  vec2f(0.00465235,0.4409779),
  vec2f(0.00485039,0.3885015),
  vec2f(0.00199699,0.3422698),
  vec2f(0.00361074,0.3015397),
  vec2f(0.00390080,0.2656565),
  vec2f(0.00282298,0.2340434),
  vec2f(0.00316115,0.2061922),
  vec2f(0.00137009,0.1816553));

fn boraAxis(d:vec2f)->vec2f{
  return vec2f(-.93041757*d.x-.36650123*d.y,-.36650123*d.x+.93041757*d.y);
}
fn boraSpread(q:vec2f)->f32{
  let u=boraAxis(q-vec2f(-914.927,254.785));
  return (1.-smoothstep(9.36,16.452,abs(u.x)))*(1.-smoothstep(29.,51.,abs(u.y+8.)));
}
fn boraSlope(q:vec2f,clock:f32,footprint:f32)->vec2f{
  let p0=boraAxis(q-vec2f(-914.927,254.785));
  // Luce K: one shared envelope locked all 20 waves into a 7.7 m beat (the quilt). Warp ~1.5 m.
  let p=p0+3.*vec2f(noise(p0*.25+vec2f(3.1,7.7))-.5,noise(p0*.25+vec2f(11.3,1.9))-.5);
  var v=vec2f(0.);
  let e=vec2f(.729,-.363);
  let phase=dot(e,p);
  for(var i=0u;i<min(20u,u32(f.beam.w));i++){
    let a=boraWave[i];
    let b=boraSize[i];
    let band=(1.-smoothstep(.156,.57,footprint/b.y))*mix(.6,1.,smoothstep(.3,.6,b.y));
    let t=phase+1.482*a.z;
    let envelope=sin(t);
    let change=cos(t)*e;
    let u=dot(a.xy,p)+a.z-clock*a.w+.314*envelope;
    let amplitude=.91+.257*envelope;
    v+=b.x*band*(cos(u)*amplitude*(a.xy+.314*change)+sin(u)*.257*change);
  }
  let l=24.53*p.y-1.47*clock;
  let r=4.29*p.x+1.169*clock;
  v+=0.*.0026164*(1.-smoothstep(.043,.135,footprint))*vec2f(-4.29*sin(l)*sin(r),24.53*cos(l)*cos(r));
  return boraAxis(v);
}
`,i0=`// Generated by Cycles/Rialto/port/marea.py from the saved wave settings.
const gondolaWave=array<vec4f,26>(
  vec4f(1.5269157,-0.6800409,6.2305846,4.0489068),
  vec4f(-0.7513454,1.7421696,1.4242832,4.3140529),
  vec4f(-0.5593870,2.0796346,0.6338050,4.5963031),
  vec4f(1.5530412,-1.8876870,0.6939354,4.8969272),
  vec4f(-1.3990821,2.3960591,5.3661972,5.2171861),
  vec4f(0.7071309,3.0689891,4.8391298,5.5583832),
  vec4f(3.5682109,-0.2169934,1.4649980,5.9218929),
  vec4f(-0.6906734,3.9984516,1.6209407,6.3091753),
  vec4f(1.8762108,4.2062760,1.9431596,6.7217854),
  vec4f(4.5412416,-2.5899224,6.2119261,7.1613795),
  vec4f(-1.5346537,5.7321325,1.8628229,7.6297223),
  vec4f(-3.4663530,5.7751124,2.0344657,8.1286941),
  vec4f(6.2014939,-4.4713145,4.3529196,8.6602978),
  vec4f(-0.2226138,8.6751659,5.7065347,9.2266675),
  vec4f(-1.3359282,9.7591821,5.1024823,9.8300769),
  vec4f(10.8090433,-2.8587744,3.1046496,10.4729484),
  vec4f(4.0278272,12.0347823,6.1805328,11.1578626),
  vec4f(-4.4654492,13.6955268,0.4632689,11.8875691),
  vec4f(13.8102456,-8.7537687,6.1551972,12.6649972),
  vec4f(-8.6306706,16.4306116,6.1523292,13.4932680),
  vec4f(12.1478095,17.2111007,3.2300214,14.3757063),
  vec4f(23.8425875,-1.8188869,4.6537671,15.3158547),
  vec4f(9.5615515,25.4017784,4.1496823,16.3174873),
  vec4f(4.6135137,30.4604701,2.0538883,17.3846250),
  vec4f(34.0227593,8.0806588,4.9081178,18.5215519),
  vec4f(19.1806869,34.7506232,1.5773339,19.7328321));
const gondolaStrength=array<vec4f,26>(
  vec4f(0.018090724,3.7590000,0.9988673,0.9997231),
  vec4f(0.008130999,3.3116790,0.9997257,0.9981835),
  vec4f(0.012234422,2.9175892,0.9998479,0.9974123),
  vec4f(0.013178042,2.5703961,0.9988282,0.9978676),
  vec4f(0.014790944,2.2645190,0.9990490,0.9965658),
  vec4f(0.011689484,1.9950412,0.9997570,0.9943696),
  vec4f(0.007903690,1.7576313,0.9938237,0.9999718),
  vec4f(0.010760270,1.5484732,0.9997682,0.9904541),
  vec4f(0.010718379,1.3642049,0.9982901,0.9894392),
  vec4f(0.007110365,1.2018645,0.9900074,0.9959883),
  vec4f(0.003855477,1.0588426,0.9988558,0.9804408),
  vec4f(0.007565577,0.9328403,0.9941706,0.9801482),
  vec4f(0.005776758,0.8218323,0.9814137,0.9880713),
  vec4f(0.006022667,0.7240343,0.9999759,0.9555405),
  vec4f(0.002479631,0.6378742,0.9991329,0.9439371),
  vec4f(0.004483408,0.5619672,0.9441774,0.9951134),
  vec4f(0.004843577,0.4950931,0.9921341,0.9155009),
  vec4f(0.003505256,0.4361770,0.9903372,0.8914088),
  vec4f(0.003925155,0.3842719,0.9098523,0.9547423),
  vec4f(0.001701217,0.3385436,0.9641897,0.8460059),
  vec4f(0.002730891,0.2982569,0.9298087,0.8318253),
  vec4f(0.002927329,0.2627643,0.7457393,0.9980201),
  vec4f(0.001706913,0.2314954,0.9561568,0.6560156),
  vec4f(0.001164477,0.2039474,0.9896878,0.5299934),
  vec4f(0.001890343,0.1796777,0.5250931,0.9613562),
  vec4f(0.001955386,0.1582960,0.8305506,0.4184877));

fn gondolaAxis(d:vec2f)->vec2f{
  let a=vec2f(0.767923650,0.640541386);
  return vec2f(dot(a,d),dot(vec2f(a.y,-a.x),d));
}
fn gondolaLocal(q:vec2f)->vec2f{
  return gondolaAxis(q-vec2f(4.445000,-13.245000));
}
fn gondolaReach(p:vec2f)->f32{
  return (1.-smoothstep(23.41,38.89,abs(p.x)))*(1.-smoothstep(59.,84.,abs(p.y+5.)));
}
fn grandSwell(p:vec2f,t:f32)->f32{
  let phase=dot(p,vec2f(.729,-.363));
  var height=0.;
  for(var i=0u;i<min(13u,u32(f.beam.w));i++){
    let a=gondolaWave[i];
    let envelope=sin(phase+1.482*a.z);
    let u=dot(a.xy,p)+a.z-t*a.w+.314*envelope;
    height+=gondolaStrength[i].x*sin(u)*(.91+.257*envelope);
  }
  return height;
}
fn grandSlope(p:vec2f,t:f32,footprint:f32)->vec2f{
  let e=vec2f(.729,-.363);
  let phase=dot(e,p);
  var gradient=vec2f(0.);
  for(var i=0u;i<min(26u,u32(f.beam.w));i++){
    let a=gondolaWave[i];
    let b=gondolaStrength[i];
    let envelope=sin(phase+1.482*a.z);
    let change=cos(phase+1.482*a.z)*e;
    let u=dot(a.xy,p)+a.z-t*a.w+.314*envelope;
    let band=1.-smoothstep(.148,.524,footprint/b.y);
    gradient+=b.x*b.zw*band*(cos(u)*(.91+.257*envelope)*(a.xy+.314*change)+.257*sin(u)*change);
  }
  let l=24.53*p.y-1.47*t;
  let r=4.29*p.x+1.169*t;
  gradient+=0.001854690*(1.-smoothstep(.043,.135,footprint))*vec2f(-4.29*sin(l)*sin(r),15.52*cos(l)*cos(r));
  return gondolaAxis(gradient);
}

// Tide coming through the little stone arch. The banks are non-parallel.
// Resolve a pair of shallow wave trains and their weaker returns from
// the near wall. Derivatives are applied in metres, in canal coordinates.
const postsDolfin=array<vec2f,9>(
 vec2f(35.2857,-118.0716),vec2f(36.3349,-122.0616),vec2f(41.8854,-119.2462),
 vec2f(45.6478,-123.6745),vec2f(53.9209,-120.9814),vec2f(54.7358,-125.1332),
 vec2f(59.4127,-126.2098),vec2f(67.4745,-123.2568),vec2f(69.2180,-127.9153)
);
fn dolfinTide(p:vec2f,time:f32,span:f32,dist:f32)->vec4f{
  let bend=.5*(p.x-66.+sqrt(square(p.x-66.)+9.));
  let dv=p.y+122.736+.169*(p.x-52.)+.124*bend;
  let rio=smoothstep(22.,29.6,p.x)*(1.-smoothstep(110.,146.,p.x))*
    (1.-smoothstep(3.66,6.2,abs(dv)))*(1.-smoothstep(36.,89.,dist));
  if(rio<.001){return vec4f(.0);}
  let slope=.169+.124*smoothstep(60.,72.,p.x);
  let u=normalize(vec2f(1.,-slope));
  let v=vec2f(-u.y,u.x);
  let x=p.x-.189*dv;
  let a=vec2f(x,dv);
  let swell=sin(x*.361+.446*time+.867*dv);
  let slow=dot(a,vec2f(3.66,.891))-6.018*time+.751*swell;
  let roll=dot(a,vec2f(-7.06,3.59))-8.791*time-.672*swell;
  let along=dot(a,vec2f(18.74,-4.94))-13.818*time+.317*cos(dv*2.631+.974*time);
  let across=dot(a,vec2f(19.57,6.858))-14.277*time+.271*sin(x*.563-time);
  let wet=1.-smoothstep(.042,.179,span);
  let screen=1.-smoothstep(.169,.419,span);
  var d=u*(.00479*cos(slow)-.00352*cos(roll))+
             v*(.00119*cos(slow)+.00186*cos(roll));
  d+=wet*(u*(.00378*cos(along)+.00187*cos(across))+
          v*(.00103*cos(along)-.00162*cos(across)+.00235*sin(dv*21.04+.851*swell-14.33*time)));
  // Capillaries survive in mottled streaks near the two openings and
  // in the reflected chop on the windward wall. Suppress any frequency
  // narrower than two screen samples along the surface. Tangential
  // phase advances with the current. Crosswaves go both ways.
  let ripple=(1.-smoothstep(.009,.072,span))*wet;
  let edge=smoothstep(.419,2.167,abs(dv));
  if(ripple>.001){
    let long=noise(vec2f(.608*x-.117*time,.984*dv+.137*time));
    let catpaw=smoothstep(.281,.794,long);
    let s0=dot(a,vec2f(11.82,37.57))-19.95*time+2.16*swell;
    let s1=dot(a,vec2f(44.61,-16.71))-21.7*time+4.38*long;
    let s2=dot(a,vec2f(25.67,-62.13))-26.04*time+1.41*cos(3.26*x+1.026*time);
    let amp=ripple*(.274+.726*edge)*(.247+.753*catpaw);
    d+=amp*(u*(.0034*sin(s0)+.0061*cos(s1)+.0029*cos(s2))+
            v*(.0116*sin(s0)-.0027*cos(s1)-.0067*cos(s2)));
  }
  d+=wet*(.37+.713*edge)*(v*.00461*cos(dv*6.816+.711*x-8.233*time+.297*swell)
      +u*.00241*sin(x*9.372-dv*3.727+9.831*time+.383*swell));
  // Small intersecting rings at the nine mooring posts. The mass of
  // the canal carries the annular crests gently down the reach.
  var pole=.0;
  if(dist<22.&&wet>.001){
    for(var i=0u;i<9u;i++){
      let delta=p-postsDolfin[i];
      if(abs(delta.x)>1.87){continue;}
      let l=max(.014,length(delta));
      let h=max(.0,l-.127);
      let falloff=square(1.-smoothstep(.0,1.72,h));
      let pulse=sin(32.71*h-18.*time+3.11*f32(i)+1.6*delta.x);
      let train=sin(21.26*h-14.44*time-1.479*f32(i)+.7*delta.x);
      d+=.0296*falloff*wet*(.54*pulse+.46*train)*delta/l;
      pole=max(pole,1.-smoothstep(.096,.196,l));
    }
  }
  return vec4f(gondolaAxis(d)*screen*rio*1.172,rio,pole);
}
`,l0=`// Radiance in the shallows. Distances here are in metres. The field is
// aligned along refracted sunlight. It includes the projected area and
// Fresnel loss at entry, before absorption by the water and suspended silt.
fn prismUV(xz:vec2f,depth:f32)->vec3f{
  return vec3f((xz*16.+vec2f(128.,192.))/320.,clamp((depth-.096)/.409+.5,.5,11.5)/12.);
}
fn waterLevelAt(q:vec2f)->f32{
  return observedLevel(photonField,bilinear,q);
}
fn solarPatch(p:vec3f,s:vec3f)->vec2f{
  return p.xz-p.y*s.xz/s.y;
}
fn sampleColumn(q:vec2f,depth:f32,fallback:f32)->vec3f{
  let outside=vec3f(fallback,fallback,0.);
  if(f.shallows.z<.001||(!usePrism()&&f.focus.y>=7.97)){return outside;}
  let xz=q-prismCentre(submergedSun());
  let margin=max(abs(xz.x),abs(xz.y));
  if(margin>7.948){return outside;}
  let a=textureSampleLevel(photonField,bilinear,prismUV(xz,depth),0.);
  let high=1.-smoothstep(4.37,7.94,f.focus.y);
  let k=high*(1.-smoothstep(6.38,7.932,margin));
  return mix(outside,vec3f(a.rg*a.rg*5.02725,a.a),k);
}
fn sampleBeam(q:vec2f,depth:f32,fallback:f32)->vec2f{
  return sampleColumn(q,depth,fallback).xy;
}
// When the sun is low, the transmitted pencil lights a larger horizontal
// footprint and loses more power at the interface. Do not apply the
// loss twice. This factor converts horizontal irradiance to beam normal.
fn shaftColour(s:vec3f)->vec3f{
  return sunColor()*(f.sun.y/s.y);
}
// The suspended load of a reach follows its banks, neighbouring fields
// and depth. Distinguish the green absorption window of open water
// from the warmer mineral backscatter in the narrow channels.
// Overlapping lower-hemisphere strips, two rows of guards between them.
// R,G are the local drift, B is transported silt and A is plant matter.
fn estuaryAt(q:vec2f)->vec4f{
  let radius=max(abs(q.x),abs(q.y));
  let basin=vec4f(.7846,.6200,.172,.214);
  if(radius>=761.){return basin;}
  let uv=(.5+q/1536.)*1024.;
  let pixel=uv+select(vec2f(4096.,2559.),vec2f(5120.,2049.),uv.y>=512.);
  let encoded=textureSampleLevel(panorama,envFilter,pixel/vec2f(textureDimensions(panorama)),0.);
  let flow=vec4f((encoded.xy-.5)/.212,encoded.zw);
  return mix(flow,basin,smoothstep(710.,761.,radius));
}
struct LakeWater {loss:vec3f,scatter:vec3f,clay:f32}
fn lakeWater(q:vec2f)->LakeWater{
  let section=lakeConditions(q);
  let transport=estuaryAt(q);
  // Two overlapping travel intervals carry the fine streaks down the
  // locally deflected current. A parcel never travels beyond the cell
  // over which its velocity was estimated. All phases stay continuous.
  let clock=f.eye.w*.098;
  let phases=fract(vec2f(clock,clock+.5))-.5;
  let a=q-transport.xy*(1.427*phases.x);
  let b=q-transport.xy*(1.427*phases.y);
  let curve=spin(q,.56)*vec2f(.109,.184);
  let band=noise(curve+.226*noise(curve*1.617))-.5;
  let gust=spin(q,.033);
  let m=vec2f(-.128,.284);
  let e=vec2f(-m.y,m.x)*.288;
  let warp=band*vec2f(.62,1.173)+.093*transport.xy;
  let strandA=noise(vec2f(dot(a,m),dot(a,e))+warp);
  let strandB=noise(vec2f(dot(b,m),dot(b,e))+warp);
  let drift=mix(strandA,strandB,abs(phases.x)*2.);
  let veil=noise(spin(gust,.313)*vec2f(.024,.065)+.575*drift);
  // Concentrate fine particles at the mixing front. A broad amber
  // tongue from the shallows crosses the narrow lines of the current.
  // Keep this spectrum continuous through a dive and the return.
  let bar=noise(spin(q,.145)*vec2f(.033,.018)+.326*veil+.143*band);
  // Reconstruct absorption and scattering separately in inverse metres.
  // A turbid bank absorbs blue light quickly. The upper layer is bright
  // with suspended clay while the beam below it can be almost gone.
  let mixing=saturate(.5+1.731*(drift-.5)+.674*(bar-.5)+.962*band);
  let cloud=smoothstep(.326,.814,.736*transport.b+.347*section.b+.316*(mixing-.5));
  let bloom=smoothstep(.237,.791,transport.a+.147*(veil-.5)+.228*band+.145*(mixing-.5));
  let grit=saturate(.741*cloud+.259*section.b);
  let plant=saturate(.779*bloom+.221*transport.b);
  let edge=(1.-section.y)*(.274+.726*mixing);
  let scale=(.706+.281*plant+.327*grit+.207*edge)*(.562+.272*f.lake.y);
  let absorb=vec3f(.304+.072*plant,.102+.084*grit,.097+.092*plant+.118*grit);
  let scatter=vec3f(.033+.059*grit,.058+.018*plant+.012*grit,.081-.011*plant-.031*grit);
  let extinct=scatter+absorb;
  let body=scatter/extinct;
  let concentration=mix(.736,1.243,smoothstep(.177,.846,.83*mixing+.17*veil));
  let particles=body*concentration;
  // The tide carries a denser mineral load through the Pool. The
  // lagoon has a longer green transmission path through the upper layer.
  if(tidalRiver){
    let silt=mix(vec3f(.103,.126,.103),vec3f(.299,.217,.115),saturate(.586*mixing+.482*grit));
    return LakeWater(vec3f(.62,.54,.781)*(.847+.529*drift),silt*.794,.787);
  }
  let lagoon=mix(particles,vec3f(.117,.226,.196)*concentration,.483);
  return LakeWater(scale*extinct*vec3f(1.097,1.385,1.262),lagoon*.913,grit);
}
fn volumePhase(mu:f32)->f32{
  // Forward diffraction plus a weaker backward lobe from suspended
  // particles, normalized over solid angle.
  let d=max(.004,1.3844-1.24*mu);
  let g=max(.004,1.07784+.558*mu);
  return (.532*inverseSqrt(d)/d+.125*inverseSqrt(g)/g+.081)/12.566371;
}
fn downwelling(z:f32,cosine:f32)->vec3f{
  return exp(-vec3f(.337,.156,.213)*max(.0,z)/cosine);
}
fn extinction()->vec3f{
  return vec3f(.371,.191,.223)*(.535+.289*f.lake.y);
}
fn deepSky(dir:vec3f)->vec3f{
  let up=smoothstep(-.49,.91,dir.y);
  let cold=vec3f(.0087,.045,.051);
  let cloud=vec3f(.106,.283,.317);
  return mix(cold,cloud,up*(.41+.59*up))*(.853+.327*f.sun.y);
}
// Follow light down to a scattering site and out to the observer. The
// direct beam has its own direction, shadow and spectral path distinct
// from the line of sight. Integrate in optical depth so the fine shafts
// next to a post or below a passing boat do not jump with view range.
fn waterPath(rgb:vec3f,start:vec3f,dir:vec3f,range:f32)->vec3f{
  let span=min(19.,range);
  let axis=submergedSun();
  let origin=solarPatch(start,axis);
  let travel=solarPatch(dir,axis);
  let q=start.xz+.336*dir.xz*min(7.,span);
  let medium=lakeWater(q);
  let clay=medium.clay;
  let loss=mix(vec3f(.389,.177,.187),medium.loss,.36);
  let clear=exp(-loss*span)*(1.-smoothstep(14.,19.,span));
  let k=loss.g;
  let covered=1.-exp(-span*k);
  let colour=shaftColour(axis);
  let volume=mix(vec3f(.079,.342,.416),medium.scatter,.343);
  let angle=dot(dir,axis);
  let phase=volumePhase(angle);
  let values=array<f32,7>(.034,.158,.321,.5,.679,.842,.966);
  let weights=array<f32,7>(.085,.149,.176,.18,.176,.149,.085);
  let shade=skyLobe(stormCoordinate(q),0.).rgb;
  let up=smoothstep(-.533,.817,dir.y);
  let dome=shade*vec3f(.391,.806,.876)*(.186+.648*up);
  let far=.217+.143*f.sun.y;
  var mist=.0;
  var direct=vec3f(0.);
  var indirect=vec3f(0.);
  for(var i=0u;i<7u;i++){
    let d=-log(1.-covered*values[i])/k;
    let point=start+d*dir;
    let beneath=max(.0,-point.y);
    let entry=origin+d*travel;
    let photon=sampleColumn(entry,beneath,far);
    let lit=mix(photon.y,photon.x,.437);
    let source=lit*(.632+.937*min(2.38,lit));
    // Cross the silt blown from the banks and the colder central
    // reach. Particles move with the current. Neither term is a
    // screen-space veil.
    let p=point.xz-vec2f(.119,.067)*f.eye.w;
    let group=noise(p*vec2f(1.13,.747)+beneath*vec2f(.823,1.681));
    let eddy=noise(p*vec2f(3.77,4.311)-beneath*vec2f(2.789,2.019)+group*.747);
    let plume=smoothstep(.193,.871,.667*group+.419*eddy);
    let density=.675+.553*plume+.057*clay;
    let weight=weights[i]*exp((vec3f(k)-loss)*d);
    let down=exp(-loss*beneath/axis.y);
    direct+=weight*down*(density*source);
    indirect+=weight*sqrt(down)*(.506+.416*photon.y);
    mist+=weights[i]*photon.z;
  }
  // Forward scattering lights neighbouring shafts. A second, more
  // diffuse lobe carries their energy sideways after another collision.
  let paths=phase+(.023+.681*min(.157,phase));
  let shafts=direct*colour*paths;
  let multiple=volume*(indirect*dome+shafts);
  let light=multiple*(loss*(covered/k));
  var result=rgb*clear+light;
  if(mist>.00061){
    let foam=vec3f(.134,.212,.241)+colour*(.012+.117*direct);
    result=mix(result,foam,1.-exp(-3.136*mist*covered));
  }
  return result;
}
fn throughWater(rgb:vec3f,p:vec3f)->vec3f{
  let delta=p-f.eye.xyz;
  return waterPath(rgb,f.eye.xyz,unit(delta),length(delta));
}
// Return surface radiance in water before integrating towards a camera.
// This is also what a ray reflected internally at the ceiling receives.
var<private> trappedAir:f32=0.;
fn submergedMaterial(dry:vec3f,p:vec3f,n:vec3f,eye:vec3f,base:vec3f,ao:f32,bird:bool)->vec3f{
  let s=submergedSun();
  let z=max(0.,-p.y);
  let energy=sampleBeam(solarPatch(p,s),z,.466);
  let transmitted=downwelling(z,s.y);
  let direct=shaftColour(s)*transmitted*(energy.x/PI);
  let soft=vec3f(.197,.282,.315)*(.688+.369*n.y)*exp(-.143*z);
  let incidence=saturate(.078+.937*dot(s,n));
  let side=pow(1.-saturate(dot(n,eye)),3.);
  let scatter=vec3f(.067,.116,.099)*(side*.661+.089);
  var body=base*ao*(soft+direct*incidence);
  // Preserve the independently oriented webs, the shaft shadow on each
  // vane and forward scattering in the pale lining of the flight feathers.
  if(bird){
    // An unwetted layer of air in between the barbs reflects the
    // bright overhead hemisphere, strongly at glancing angles.
    let ray=reflect(-eye,n);
    let window=smoothstep(.481,.881,ray.y);
    // A water-to-air pocket becomes a mirror past the critical angle.
    // Integrate a spread of normals around the barb instead of a hard
    // ring. The dark side receives reflected bottom and moving shafts.
    let critical=1.-smoothstep(.469,.817,abs(dot(n,eye)));
    let glancing=.027+.43*side+critical*trappedAir;
    let horizon=smoothstep(-.431,.39,ray.y);
    let film=mix(vec3f(.027,.047,.043)+horizon*vec3f(.056,.128,.138),
      vec3f(.418,.614,.682),window);
    let sky=film*glancing*(.648+.47*energy.y)*transmitted;
    // Diffuse return from the silty bed. Use the broad irradiance
    // estimate for the first incident cosine, down and back through
    // the column. Air pockets mask a little of the returning light.
    let viewBed=saturate(.462-.529*n.y);
    let bottom=vec3f(.151,.14,.083)*exp(-vec3f(.46,.247,.313)*max(.0,4.17-z));
    let back=shaftColour(s)*bottom*viewBed*(.118+.342*energy.y);
    let volume=sqrt(transmitted)*(.736+.714*energy.y);
    body+=back*ao*base*(1.-critical*trappedAir);
    body=body*.984+dry*volume*(1.024-.38*trappedAir*critical);
    let grazing=pow(saturate(dot(ray,s)),26.);
    body+=sky+scatter*(.26+.534*incidence)+grazing*(.316+.677*trappedAir)*energy.x*transmitted;
  }else{
    body+=dry*transmitted*.119+scatter*.27*energy.y;
  }
  return max(vec3f(.0004),body);
}
fn belowLake(rgb:vec3f,p:vec3f,n:vec3f,eye:vec3f,base:vec3f,ao:f32,bird:bool)->vec3f{
  let level=select(0.,waterLevelAt(p.xz),p.y>-.37);
  let fraction=smoothstep(-.019,.019,level-p.y);
  // The wave height at a distant, intersecting wall is an estimate.
  // Keep the water path continuous right across the thin band where
  // the displaced triangles and that estimate disagree.
  if(p.y>level+.112){return rgb;}
  let immersed=submergedMaterial(rgb,p,n,eye,base,ao,bird);
  let surface=mix(rgb,immersed,fraction);
  if(f.screen.z==2.){return surface;}
  let camera=1.-smoothstep(-.014,.014,portDistance(photonField,bilinear,-eye));
  let cover=1.-smoothstep(.048,.112,p.y-level);
  if(camera*cover<.001){return surface;}
  return mix(surface,throughWater(surface,p),camera*cover);
}
`,{abs:nc,hypot:c0,sin:f0,cos:d0,PI:u0}=Math,Ya=[[.434,1e-4,.001,.012],[.413,.018,.032,.009],[.376,.037,.057,.008],[.321,.052,.078,.004],[.254,.064,.091,-.001],[.226,.064,.093,-.002],[.211,.061,.092,-.003],[.154,.069,.103,-.004],[.095,.071,.107,-.004],[.031,.066,.102,-.003],[-.037,.059,.09,0],[-.122,.045,.072,.005],[-.206,.03,.054,.008],[-.281,.018,.035,.009],[-.333,.014,.026,.011],[-.382,.01,.029,.011],[-.409,.001,.017,.012]];function h0(){const e=[],o=[];function n(r,l,s,d,u,h,f,i,p){const m=1/c0(d,u,h);return e.push(r,l,s,d*m,u*m,h*m,f,i,p),e.length/9-1}for(const[r,[l,s,d,u]]of Ya.entries()){const h=Ya[r-1]||Ya[r],f=Ya[r+1]||Ya[r];for(let i=0;i<=14;i++){const p=i*2*u0/14,m=f0(p),y=d0(p),x=m,v=y*s/d,g=(x*m*(f[1]-h[1])+v*(y*(f[2]-h[2])+f[3]-h[3]))/(h[0]-f[0]),w=n(s*m,u+d*y,l,x,v,g,i/14,l,0);if(r&&i){const b=w-14-1;o.push(b-1,b,w-1,b,w,w-1)}}}function t(r,l,s,d){let u;for(let h=0;h<l.length;h++){const f=h/(l.length-1),i=n(...r[h],...s,f,0,d);n(...l[h],...s,f,1,d),h&&o.push(u,i,u+1,u+1,i,i+1),u=i}}const c=(r,l)=>[0,r,l];for(const r of[-1,1]){const l=(d,u)=>c(.012+r*d,-u);t([0,.007,.016,.024,.026].map(d=>l(d,.361)),[l(0,.464),l(.018,.48),l(.048,.526),l(.09,.564),l(.107,.557)],[1,0,0],1);const s=(d,u,h)=>[r*d,u,h];t([s(.042,-.019,.221),s(.041,-.032,.197),s(.041,-.042,.169)],[s(.116,-.021,.093),s(.128,-.058,.047),s(.095,-.082,.059)],[r*.74,.61,.23],2),t([s(.022,-.067,.002),s(.015,-.06,-.029),s(.01,-.056,-.054)],[s(.065,-.13,-.068),s(.047,-.135,-.119),s(.028,-.109,-.108)],[r*.81,.3,-.21],2)}return t([c(.082,.047),c(.083,.024),c(.071,-.029),c(.062,-.087),c(.049,-.141)],[c(.153,-.01),c(.169,-.043),c(.134,-.082),c(.111,-.146),c(.073,-.158)],[1,0,0],1),t([c(-.046,-.123),c(-.041,-.156),c(-.026,-.226)],[c(-.106,-.174),c(-.094,-.203),c(-.044,-.249)],[1,0,0],1),{vertices:new Float32Array(e),indices:new Uint16Array(o)}}const p0=[0,1,2].map(e=>({shaderLocation:e,format:"float32x3",offset:12*e})),m0=Array.from({length:6},(e,o)=>({shaderLocation:3+o,format:"float32x4",offset:16*o})),v0=[{arrayStride:36,attributes:p0},{arrayStride:96,attributes:m0,stepMode:"instance"}],rs=256;function g0(e,o,a){const n=Nd(o),{vertices:t,indices:c}=h0(),r=e.buffer("Silverside cross sections",t,GPUBufferUsage.VERTEX),l=e.buffer("Silverside fins and flank",c,GPUBufferUsage.INDEX),s=new Float32Array(24*rs),d=e.buffer("Schools by the quay",s.byteLength,GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST);function u(h,f,i,p,m){const y=i.position,x=i.matrix,v=p.elapsed,g=v-m,w=y.y<.36,b=p.creel?.findLast(q=>q.at<=v&&(!q.release||q.release.at+q.release.duration+.21>=v)),k=o.plan&&p.p.y<1.45&&y.y<7;if(!w&&!k&&!b&&(!p.leaps?.length||v-p.leaps.at(-1).at>.81))return;let z=0;const S=q=>{const T=s[q],C=s[q+1],L=s[q+2],A=T*x[3]+C*x[7]+L*x[11]+x[15];return A<-.28||A>14.4||nc(T*x[0]+C*x[4]+L*x[8]+x[12])>A+.9||nc(T*x[1]+C*x[5]+L*x[9]+x[13])>A+.9};b&&Ni(s,0,b,v,a,p)&&(Ni(s,12,b,g,a,p),S(0)||z++),n.nearby(y.x,y.z,17,q=>{if(!w&&!k&&!p.leaps.some(C=>C.id===q.id&&v>=C.t&&v<C.at+C.flight+.14))return;const T=p.shoals?.findLast(C=>C.id===q.id&&C.at<=v);for(const[C,L]of q.feeders.entries()){if(z===rs)return;const A=p.leaps?.findLast(P=>P.id===q.id&&P.i===C&&P.t<=v);if(!w&&!A&&!(k&&L.surface)||p.creel?.some(P=>P.pool===q.id&&P.index===C&&P.at<=v&&v-P.at<17))continue;const j=24*z;hs(s,j,q,L,T,A,v),!(!w&&s[j+1]<-.26||S(j))&&(hs(s,j+12,q,L,T,A,g),z++)}if(w)for(const C of q.fish){if(z===rs)return;const L=24*z;Ti(s,L,q,C,T,v),!S(L)&&(Ti(s,L+12,q,C,T,g),z++)}}),z&&(e.write(d,s.subarray(0,24*z)),h.setPipeline(f),h.setVertexBuffer(0,r),h.setVertexBuffer(1,d),h.setIndexBuffer(l,"uint16"),h.drawIndexed(c.length,z))}return u}const{min:wa,max:x0,hypot:ir,abs:lr,sin:y0,cos:b0}=Math;function Kn(e){return Kt(e)?e.force>.976?2:1:!e?.fixed||e.submerged||e.y<.1||e.wet&&e.y<.613||lr(e.ny)>.47||!(e.force>.05)||!["wall","stone","wood","post","trestle","rail","bridge","trunk"].includes(e.surface)?0:e.kind==="scuff"?e.kick||e.push||e.talons&&e.force>.976||lr(e.force-.78)<.001?2:1:e.kind==="strike"&&e.closing>1.4?e.grade==="hard"||e.closing>=10.75?3:4:e.kind==="wing"&&e.closing>.74?5:0}function ei(e,o){if(e?.surface==="roof"||o?.surface==="roof")return Os(e,o);if(!!e?.talons!=!!o?.talons||e?.kind!=="scuff"||o?.kind!=="scuff"||Kn(e)!==1||!o.fixed||o.at<=e.at||o.at-e.at>.146||e.nx*o.nx+e.nz*o.nz<.988||e.side!==o.side||e.plane!==o.plane)return!1;const a=o.x-e.x,n=o.y-e.y,t=o.z-e.z,c=ir(a,n,t);return e.ahead!=null&&o.behind!=null&&a*e.tx+t*e.tz>e.ahead+o.behind+.012?!1:c>.028&&c<3.86&&lr(e.nx*a+e.nz*t)<.105&&a*e.vx+t*e.vz>.62*ir(e.vx,e.vz)*c}function w0(e,o,a,n,t,c,r){const l=Kn(t);if(!l)return 0;if(Kt(t))return qu(e,o,a,n,t,c,r);const s=ir(t.nx,t.nz);if(!(s>.78&&s<1.23)||!Number.isFinite(t.vx+t.vy+t.vz+t.x+t.y+t.z+c))return 0;const d=t.nx/s,u=t.nz/s,h=l===2,f=l===3,i=l===5,p=t.surface!=="wall"&&t.surface!=="stone",m=u*t.vx-d*t.vz,y=lr(m),x=m<0?-1:1,v=u*x,g=-d*x,w=l<=2&&ei(r,t),b=w?ir(t.x-r.x,t.z-r.z):0,k=ot(211807+(t.id||0)*4831),z=f?wa(1.2,.55+t.closing*.033):h?.91:i?.17:wa(.8,.17+t.force*.65),S=f?49:h?26:i?3:Math.round(7+b*6+z*8),q=t.glaze?0:f?9:h?3:i?0:b>1.1?2:1,T=wa(a,S+q);for(let C=0;C<T;C++){const L=o+(n+C)%a*12,A=C>=S,j=6.283185*k(),P=b0(j),F=y0(j),B=f||h&&C<12,R=w&&!B?A?(C-S+.38)/q:k():0,G=B?.014+(f?.172:.102)*k():.008+.044*k(),I=f?.84:h?.53:.27,U=z*(.764+4.49*k())*P,M=(t.plane?.614:.26)+z*(.52+4.93*k()**2)+(f?(A?1.28:wa(5,.26*t.closing))*(.37+.83*k()):0),_=(A?.069:.095+.36*k()**2)*wa(y,34)+U*(f?1.45:1),O=.092+t.vy*.15+F*(.68+3.78*z)*k()+I*k(),E=.015+.044*k();e[L]=t.x+(w?(r.x-t.x)*R:0)+d*E+v*P*G,e[L+1]=t.y+(w?(r.y-t.y)*R:0)+F*G-(A?.036:0),e[L+2]=t.z+(w?(r.z-t.z)*R:0)+u*E+g*P*G,e[L+3]=c-(w?(t.at-r.at)*R:0)+(B?.049:.016)*k()**3,e[L+4]=v*_+d*M,e[L+5]=A?x0(.13,O*.5):O,e[L+6]=g*_+u*M,e[L+7]=A?.24+.15*z+k()*.14:.36+.25*z+.27*k(),e[L+8]=A?(f?.072:0)+.056+z*(.057+.076*k()):(.005+.008*z+(.011+z*.031)*k()**3)*(p?1.88:f?.91+.221*k():1),e[L+9]=A?(p?.66:f?1.62:1)*(.125+z*(.162+.265*k())):.77+.23*k(),e[L+10]=k(),e[L+11]=A?6:p?5:9}return T}function k0(e,o,a,n,t,c,r){const l=t?.wallAim,s=t?.p;if(!l||!s||t.wall||l.wet||t.replay||t.lastPush&&t.elapsed-t.lastPush.at<.18||l.solid?.kind!=="wall"||!(l.skin>.68&&l.skin<1.39&&l.first<=0&&l.end>.12)||!(s.y>l.solid.lo&&s.y<l.solid.hi)||!(r>0&&r<.12))return 0;const d=Math.floor(t.elapsed*19);if(d===Math.floor((t.elapsed-r)*19))return 0;const u=t.vx*l.tx+t.vz*l.tz;if(!(u>11&&u<55)||!Number.isFinite(s.x+s.y+s.z+l.nx+l.nz))return 0;const h=ot(935813+d*173),f=wa(3,a);for(let i=0;i<f;i++){const p=o+(n+i)%a*12,m=l.skin-.039-.09*h();e[p]=s.x-l.nx*m,e[p+1]=s.y-.18+h()*.25,e[p+2]=s.z-l.nz*m,e[p+3]=c,e[p+4]=l.tx*u*.106+l.nx*.78,e[p+5]=h()*.76,e[p+6]=l.tz*u*.106+l.nz*.78,e[p+7]=.28,e[p+8]=.004+.006*h(),e[p+9]=.47,e[p+10]=h(),e[p+11]=9}return f}const z0=`// Ballistic droplets and soft, optically thin copal smoke. Signed extent
// separates the bright drop from the broad halo of atomised spray.
struct Particle{
  p:vec4f,   // spawn position, birth
  v:vec4f,   // initial velocity, lifetime
  style:vec4f // cross section, intensity, seed, plume
}
@group(1) @binding(0) var<storage,read> particles:array<Particle>;
@group(1) @binding(1) var front:texture_depth_2d;
struct Air{
  @builtin(position) h:vec4f,
  @location(0) uv:vec2f,
  @location(1) p:vec3f,
  @location(2) prior:vec4f,
  @location(3) style:vec4f,
  @location(4) @interpolate(flat) footprint:f32,
}
fn flightPoint(p:Particle,t:f32)->vec3f{
  let drag=select(1.21+1.92*p.style.z,2.23+2.817*(1.-p.style.z),p.style.w<0.);
  let advance=(1.-exp(-drag*t))/drag;
  let gravity=9.81*(t-advance)/drag;
  return p.p.xyz+p.v.xyz*advance-vec3f(0.,gravity,0.);
}
fn bubblePoint(p:Particle,t:f32)->vec3f{
  let drag=5.41+3.41*p.style.z;
  let fwd=(1.-exp(-drag*t))/drag;
  let lift=(t-fwd)*(.473+1.317*p.style.z);
  let curl=vec2f(sin(17.*t+TAU*p.style.z),cos(23.*t-14.*p.style.z))*.105*t;
  return p.p.xyz+p.v.xyz*fwd+vec3f(curl.x,lift,curl.y);
}
fn shed(p:Particle,uv:vec2f,t:f32)->vec4f{
  let wood=p.style.w>4.5&&p.style.w<9.5;
  let seed=p.style.z;
  let phase=TAU*seed+t*(6.12+9.12*seed);
  let heading=vec2f(sin(phase),cos(phase));
  let roll=phase*1.54+1.42*cos(.69*phase);
  let wide=vec3f(heading.y,0.,-heading.x);
  let tall=vec3f(heading.x*sin(roll),cos(roll),heading.y*sin(roll));
  let area=dot(cross(tall,wide),f.sun.xyz);
  let width=select(.366+.195*seed,select(.049,.313+.581*fract(seed*11.71),p.style.w==9.),wood);
  let offset=(wide*uv.x*width+tall*uv.y)*p.style.x;
  let drag=select(3.296+1.96*seed,select(1.213,2.97,p.style.w==8.),wood);
  let advance=(1.-exp(-drag*t))/drag;
  let settle=(t-advance)/drag;
  let flutter=select(saturate(t*6.)*.074,0.,wood);
  let drift=wide*flutter+vec3f(.78*settle*drag,flutter*cos(roll)-9.81*settle,.32*settle*drag);
  return vec4f(p.p.xyz+p.v.xyz*advance+drift+offset,area);
}
fn plume(origin:vec3f,t:f32,r:f32,seed:f32)->vec3f{
  let wind=t*t*(11.2+5.4*sin(.61*seed));
  let whirl=.186*t+1.67*t*t;
  let rise=t*(12.86-4.39*t);
  let dx=whirl*(.41*cos(seed*5.+t*9.)+.19*sin(t*22.+seed))+.42*wind;
  let dz=whirl*sin(seed*3.+t*7.)+.197*wind;
  return origin+r*vec3f(dx,rise,dz);
}
// A crown of thin accelerated water. Adjacent sectors evaluate the
// same edge at both simulation times. Focus the outward fan on the
// direction in which the body fell, away from the timber rail.
fn swellSheet(p:Particle,st:vec2f,t:f32)->vec3f{
  let a=st.x;let h=st.y;
  let lateral=p.v.xz;
  let salt=p.style.z*TAU;
  let petal=.476*sin(a*5.+salt)+.229*cos(9.*a-.7*salt)+.203*sin(17.*a+salt*.3)+.112*cos(31.*a+salt*2.1);
  let flank=cos(a);
  let normal=vec2f(cos(a)*lateral.x-sin(a)*lateral.y,sin(a)*lateral.x+cos(a)*lateral.y);
  let release=.018*(.91-petal);
  let age=max(0.,t-release);
  let power=p.v.y;
  let lift=power*(2.731+.731*petal+.313*flank);
  let drag=3.779;
  let advance=(1.-exp(-drag*age))/drag;
  let arc=lift*advance-9.81*(age-advance)/drag;
  let crown=.254+.047*flank+.036*petal;
  let wave=sin(11.*h+9.2*age+petal*3.81+salt)*.023;
  let spread=(.757+.445*h+.153*petal)*advance+.047*h*h-.039*sin(3.04*h)+wave;
  let drift=lateral*advance*(1.548+.211*h);
  let xz=p.p.xz+power*normal*(crown+spread)+drift;
  let y=p.p.y-.042+.053*h+max(-.078,arc)*h*mix(.591,1.,smoothstep(-1.,.3,flank));
  return vec3f(xz.x,y,xz.y);
}
// A ribbon of entrained water. The crest travels ballistically. At
// first it is joined to a slower patch on the lake. The whole sheet
// then peels free and stretches out behind the rising lip.
fn lipPoint(p:Particle,uv:vec2f,t:f32)->vec3f{
  let seed=p.style.z;
  let q=uv.x;
  let h=uv.y;
  let wall=1.-h;
  let phase=seed*17.18+4.86*h+t*8.701;
  let angle=seed*3.78+.539*sin(phase);
  let across=vec2f(cos(angle),sin(angle));
  let spread=p.style.y*(1.-h*.626)*(.718+.474*sin(phase*2.37)+.383*h);
  let shear=spread*(q+.539*sin(phase*1.83));
  let age=max(.0,t-wall*(.074+.061*seed));
  let drag=2.42+seed*1.271;
  let wind=(1.-exp(-drag*t))/drag;
  let peel=(1.-exp(-drag*age))/drag;
  let arc=(t-wind)/drag;
  let inner=wind*(.361+.428*seed);
  let curl=mix(inner,wind,smoothstep(.0,.963,h))+.149*q*wind;
  let side=p.p.xz+p.v.xz*curl+across*shear;
  let tall=mix(peel,wind,(.737+.263*h)*h);
  let height=p.p.y+(.943+.212*q*sin(phase))*p.v.y*tall-9.81*arc-.067*wall;
  return vec3f(side.x,height,side.y);
}
@vertex fn air(@builtin(instance_index) i:u32,@builtin(vertex_index) v:u32)->Air{
  var out:Air;
  out.h=vec4f(-2.,-2.,0.,1.);
  let p=particles[i];
  let corner=array<vec2f,6>(vec2f(-1.,-1.),vec2f(1.,-1.),vec2f(1.,1.),vec2f(-1.,-1.),vec2f(1.,1.),vec2f(-1.,1.))[v];
  let now=f.eye.w;
  var center=vec3f(0.);var prior=center;var line=vec3f(0.);
  let seed=p.style.z;
  var opacity=p.style.y;
  var radius=p.style.x;
  var kind=p.style.w;
  if(kind< -2.5){
    let t=now-p.p.w;
    if(t<0.||t>p.v.w){return out;}
    if(kind< -3.5){
      let uv=vec2f(corner.x,(p.style.x+.5*(corner.y+1.))/7.);
      let point=lipPoint(p,uv,t);
      out.p=point;
      out.uv=uv;
      out.h=f.clip*vec4f(point,1.);
      out.prior=f.previous*vec4f(lipPoint(p,uv,max(0.,t-f.screen.w)),1.);
      out.style=vec4f(smoothstep(.0,.018,t)*(1.-smoothstep(.072,.248,t)),seed,t,kind);
      return out;
    }
    let st=(p.style.xy+.5*(corner+1.))*vec2f(TAU/72.,1./3.);
    let point=swellSheet(p,st,t);
    out.p=point;
    out.uv=st;
    out.h=f.clip*vec4f(point,1.);
    out.prior=f.previous*vec4f(swellSheet(p,st,max(0.,t-f.screen.w)),1.);
    let fade=smoothstep(.0,.048,t)*(1.-smoothstep(.182,.476,t));
    out.style=vec4f(fade,seed,t,kind);
    return out;
  }
  if(kind==4.||kind==5.||kind==8.||kind==9.||kind==10.){
    let t=now-p.p.w;
    if(t<0.||t>p.v.w){return out;}
    let point=shed(p,corner,t);
    let h=f.clip*vec4f(point.xyz,1.);
    out.h=h;
    out.uv=corner;
    out.p=point.xyz;
    out.prior=f.previous*vec4f(shed(p,corner,max(0.,t-f.screen.w)).xyz,1.);
    let fade=smoothstep(.185,.518,h.w)*(1.-smoothstep(.73,1.,t/p.v.w));
    out.style=vec4f(opacity*fade,seed,point.w,kind);
    return out;
  }else if(kind==7.){
    let t=now-p.p.w;
    if(t<0.||t>p.v.w||f.eye.y>.17){return out;}
    center=bubblePoint(p,t);
    if(center.y>0.){return out;}
    prior=bubblePoint(p,max(0.,t-f.screen.w));
    line=bubblePoint(p,t+.0011);
    let depth=distance(f.eye.xyz,center);
    opacity*=smoothstep(.08,.48,depth)*(1.-smoothstep(3.,8.,depth));
    opacity*=smoothstep(.0,.024,-center.y)*(1.-smoothstep(.54,1.,t/p.v.w));
    radius*=.687+.65*smoothstep(0.,.23,t);
  }else if(kind<=0.){
    let t=now-p.p.w;
    if(t<0.||t>p.v.w||radius==0.){return out;}
    center=flightPoint(p,t);
    // Gravity is measured from the moving crest at take-off. Actual
    // wave intersection is still resolved by the depth attachment.
    let above=select(center.y,center.y-p.p.y,kind<0.);
    if(above<-.097){return out;}
    prior=flightPoint(p,max(0.,t-f.screen.w));
    let exposure=select(.00281,.00197,kind<0.);
    line=flightPoint(p,t+exposure);
    opacity*=smoothstep(-.088,-.012,above)*(1.-smoothstep(.54,1.,t/p.v.w));
    if(kind< -1.5){
      radius*=.723+3.1*t;
      opacity*=1.-smoothstep(.0,.192,t);
    }
  }else if(kind==1.){
    return plumeBounds(p,corner);
  }else if(kind==6.){
    return dustBounds(p,corner);
  }else if(kind>2.5){
    let d=distance(f.eye.xyz,p.p.xyz);
    if(d>69.){return out;}
    center=p.p.xyz+radius*vec3f(.311,2.377,.173);
    prior=center-vec3f(.073,.396,.042)*f.screen.w;
    line=center;
    opacity*=(1.-smoothstep(39.,68.,d))*smoothstep(.217,.799,d);
    radius*=3.31;
  }else{
    let pulse=crackle(p.p.xyz);
    center=p.p.xyz+radius*vec3f(0.,.382,0.);
    prior=center;line=center;
    opacity*=.956+.061*pulse;
    radius*=1.083;
  }
  let h=f.clip*vec4f(center,1.);
  if(h.w<=.039||any(abs(h.xy)>h.ww+radius*5.)){return out;}
  let dir=f.clip*vec4f(line,1.);
  let back=f.previous*vec4f(prior,1.);
  var travel=(dir.xy/dir.w-h.xy/h.w)*.5*f.screen.xy;
  // The exposure follows the pilot. A bead flying with a wing has
  // less apparent travel than a bead falling into the wake behind it.
  // Even a 0.6 ms interval covers several pixels beside the lens.
  // The offline recorder puts the angular shutter for a subexposure
  // into post.z, including the long closed interval before tap zero.
  let subframe=kind<=0.&&f.screen.w>.00001&&f.screen.w<.013&&back.w>.061;
  if(subframe){
    let flow=.5*(h.xy/h.w-back.xy/back.w)-vec2f(1.,-1.)*f.jitter.xy;
    let fraction=clamp(f.post.z/.61,0.,1.08);
    let formed=smoothstep(0.,max(.0001,f.screen.w),now-p.p.w);
    travel=flow*f.screen.xy*fraction*formed;
  }else if(kind<=0.&&(f.optic.w<=.0||f.screen.w<=.001)){travel=vec2f(0.);}
  else if(kind<=0.&&back.w>.061&&f.optic.w>.0&&f.screen.w>.001){
    let elapsed=clamp(f.screen.w,.003,.067);
    let track=.5*(h.xy/h.w-back.xy/back.w)-vec2f(1.,-1.)*f.jitter.xy;
    let stamp=select(.963,.673,kind<0.)*min(elapsed*.151,f.post.z/60.);
    let exposure=track*f.screen.xy*(stamp/elapsed);
    let valid=smoothstep(.002,elapsed,max(.0,now-p.p.w));
    travel=mix(travel,exposure,.833*valid);
  }
  let reach=length(travel);
  let u=select(vec2f(0.,1.),travel/max(.001,reach),reach>.01);
  let w=vec2f(-u.y,u.x);
  let near=select(h.w,max(.041,h.w-radius*.786),kind>1.5);
  let pixels=radius*f.optic.x/near;
  let coc=select(.0,2.67*max(.0,1./max(.39,near)-.411),subframe);
  let crossSection=max(.687,sqrt(pixels*pixels+coc*coc));
  let smear=select(min(reach*.5,crossSection*4.1),min(reach*.924,49.),subframe);
  let lengthPx=select(crossSection+smear,crossSection,kind>0.);
  if(kind<=0.){
    opacity*=pow(crossSection/lengthPx,select(.643,.931,subframe));
    if(subframe){
      let resolved=mix(.286,1.,smoothstep(.47,2.75,near));
      opacity*=resolved*pow(max(.687,pixels)/crossSection,1.81);
    }
    // Integrate unresolved highlights along the travel of a fast bead.
    out.footprint=select(pixels,-pixels,subframe&&reach>max(.91,.33*pixels));
  }
  let offset=(u*corner.y*lengthPx+w*corner.x*crossSection)*2./f.screen.xy;
  out.h=vec4f(h.xy+h.w*offset,h.zw);
  if(kind>1.5){
    let depth=f.optic.y*(f.optic.z-near)/(near*(f.optic.z-f.optic.y));
    out.h.z=h.w*saturate(depth);
  }
  out.uv=corner;
  out.p=center;
  out.prior=vec4f(back.xy+back.w*offset,back.zw);
  out.style=vec4f(opacity*min(1.,pixels/.687),seed,select(p.p.w,p.style.x,kind>1.5),kind);
  return out;
}
// March the actual chamber of each fire in 3D. The density field
// narrows with height and rises faster up the hot centre. All views
// see the same tongues of flame at the same moment.
fn sparkNoise(p:vec3f)->f32{
  let cell=floor(p.y);
  let xz=p.xz+vec2f(17.7,43.1)*cell;
  return mix(noise(xz),noise(xz+vec2f(17.7,43.1)),smoothstep(0.,1.,fract(p.y)));
}
fn combustion(a:Air,r2:f32,limit:f32)->vec4f{
  let k=a.style.z;
  let origin=a.p-vec3f(0.,.382*k,0.);
  let pulse=crackle(origin);
  let t=f.eye.w;
  let seed=a.style.y;
  let ray=unit(projectBack(a.h.xy/f.screen.xy,0.)-f.eye.xyz);
  let delta=(a.p-f.eye.xyz)/k;
  let near=dot(delta,ray);
  let root=near*ray-delta+vec3f(0.,.382,0.);
  let depth=max(.0,near*k);
  if(near-.93>limit/k){return vec4f(0.);}
  let reach=(1.-smoothstep(41.,85.,depth))*f.hearth.y;
  let flare=exp(-7.819*r2)*(1.-smoothstep(.219,.97,r2));
  let halo=vec3f(1.46,.27,.007)*flare*.014;
  var value=halo;
  var mass=.035*flare;
  let blur=1.-reach;
  if(reach>0.){
    let samples=select(9u,17u,depth<13.);
    let step=1.86/f32(samples);
    let jitter=ig(floor(a.h.xy)+f.sun.w%16.);
    for(var j=0u;j<samples;j++){
      let dist=-.93+(f32(j)+jitter)*step;
      if(near+dist>limit/k){break;}
      let p=root+ray*dist;
      if(p.y<-.048||p.y>1.298){continue;}
      let h=p.y+.042;
      let drift=vec2f(.104+.073*pulse,.03)*h*h;
      let curl=vec2f(sin(11.3*h-t*10.4+seed),cos(h*6.4-t*13.1+seed))*(.061+.041*h);
      let v=p.xz-curl-drift;
      let radius=length(v);
      let width=.473-h*.286;
      if(radius>width+.121){continue;}
      let domain=vec3f(v.x,p.y*.786-t*1.331,v.y);
      let slow=sparkNoise(domain*vec3f(6.18,3.63,6.18)+seed);
      let fast=sparkNoise(domain*vec3f(19.1,9.71,19.1)+vec3f(1.7,t*.316,-3.)*seed);
      let folds=sparkNoise(domain*vec3f(39.1,21.52,39.1)+seed*2.);
      let shape=.636*slow+.264*fast+.1*folds;
      let column=1.-radius/(.379-.158*h);
      let fuel=shape*1.27+column*.295+.039*pulse-.347*h-.23;
      let thick=smoothstep(.251,.524,fuel)*(1.-smoothstep(width-.156,width+.079,radius))*smoothstep(-.048,.051,p.y);
      let absorb=1.-exp(-step*thick*3.314);
      let ember=mix(vec3f(1.211,.084,.003),vec3f(5.4,.77,.034),smoothstep(.32,.561,fuel));
      let color=mix(ember,vec3f(10.38,4.17,.53),smoothstep(.577,.912,fuel));
      let add=(1.-mass)*absorb;
      value+=color*add;
      mass+=add;
      if(mass>.975){break;}
    }
  }
  if(blur>.0&&near<limit/k){
    let q=a.uv;
    let hot=exp(-6.3*(2.74*q.x*q.x+square(q.y+.148)));
    value=mix(value,vec3f(4.8,1.461,.081)*hot+halo,blur);
    mass=mix(mass,.76*hot+.039*flare,blur);
  }
  return vec4f(value/max(.003,mass),mass);
}
// Accumulate hot vapour in the ray segment from the eye to the nearest
// solid. Shear grows with height. The field ascends faster at the centre
// of the vessel and curls outward around the slower edges.
fn steam(v:Air,sceneDistance:f32,phase:f32)->vec4f{
  let t=f.eye.w;
  let scale=v.style.z;
  let seed=v.style.y;
  let dir=unit(projectBack(v.h.xy/f.screen.xy,0.)-f.eye.xyz);
  let eye=(f.eye.xyz-v.p)/scale;
  let closest=-dot(dir,eye);
  let d=length(eye)*scale;
  let a=eye+dir*closest;
  let l2=10.1-dot(a,a);
  if(l2<0.){return vec4f(0.);}
  let halfLen=sqrt(l2);
  let near=max(-halfLen,-closest+.002);
  let far=min(halfLen,sceneDistance/scale-closest);
  if(far<=near){return vec4f(0.);}
  let steps=select(5u,11u,d<8.);
  let step=(far-near)/f32(steps);
  let jitter=ig(v.h.xy+f.sun.w%8.);
  var tau=0.;
  var sparkle=0.;
  let drift=vec2f(.137,.044)+.041*vec2f(cos(t*1.07+seed),sin(t*.72+seed));
  let up=t*2.731;
  for(var j=0u;j<steps;j++){
    let h=near+step*(f32(j)+jitter);
    let p=a+dir*h+vec3f(.311,2.377,.173);
    if(p.y<.0||p.y>5.18){continue;}
    let rise=p.y*.176;
    let domain=p.y-up;
    let vapour=vec2f(cos(domain*1.361+seed),sin(domain*.773-seed))*(.088+.18*rise);
    let offset=p.xz-drift*(p.y*.496+.211*p.y*p.y)-vapour;
    let outer=dot(offset,offset);
    if(outer>2.23+.87*rise){continue;}
    let radius=sqrt(outer);
    let shift=domain*.686+.22*radius;
    let twist=spin(offset,domain*.17);
    let q=vec3f(twist+seed,shift+seed*.44);
    let swirl=sparkNoise(q*1.514);
    let fold=sparkNoise(q*3.41-vec3f(.16,.27,.38)*t+swirl*.617);
    var fibre=.48;
    if(d<12.){fibre=sparkNoise(q*7.39+fold*.86);}
    let mass=.449*swirl+.369*fold+.182*fibre;
    let dissipate=(1.-smoothstep(.45,5.18,p.y))*smoothstep(-.01,.439,p.y);
    let curve=1.-smoothstep(.176,.968+.49*rise,radius+.357*(.5-swirl));
    let density=(.034+1.47*smoothstep(.432,.761,mass))*dissipate*curve;
    tau+=step*density;
    sparkle+=step*density*fold;
  }
  let opacity=1.-exp(-tau*.374);
  let glint=sparkle/(.031+tau);
  let sun=visibility(midSun,shadowCoord(1u,v.p,vec3f(0.,1.,0.),.061),1.67);
  let radiance=vec3f(.323,.387,.443)+(.163+.669*pow(phase,11.)+.067*glint)*sunColor()*(.12+.88*sun);
  return vec4f(radiance,.82*opacity);
}
// Tiny moving mirrors integrate over a broad piece of sky. Retain
// the position of the solar highlight separately in the direct lobe.
fn spraySky(r:vec3f)->vec3f{
  let sky=skySpectrum(r);
  let horizon=smoothstep(-.411,.193,r.y);
  if(f.sun.y>.6){
    return mix(vec3f(.129,.171,.163),.728*sky+.731*measuredUpper(r),horizon);
  }
  let overhead=textureSampleLevel(panorama,envFilter,skyPath(r,f.eye.xyz),6.33).rgb;
  return mix(vec3f(.129,.171,.163),.71*sky+.68*overhead,horizon);
}
struct Mist { @location(0) color:vec4f,@location(1) motion:vec4f }
@fragment fn atmosphere(v:Air)->Mist{
  shadowPixel=v.h.xy;
  // Constant per sprite, but perspective interpolation can fall just
  // either side of the integer and turn a bubble into a wood chip.
  let kind=round(v.style.w);
  let surfaceNormal=cross(dpdx(v.p),dpdy(v.p));
  if(kind==1.){return incense(v);}
  if(kind==6.){return powder(v);}
  let uv=v.uv;
  let r2=dot(uv,uv);
  if(r2>1.&&kind<3.5&&kind> -2.5){discard;}
  let seed=v.style.y;
  let life=v.style.x;
  let dir=unit(v.p-f.eye.xyz);
  let phase=saturate(dot(dir,f.sun.xyz));
  // All surface particles at this fragment share a single cascaded
  // shadow query. Plumes and submerged air have their own integration.
  var vis=1.;
  if(kind<.5||(kind>3.5&&kind!=7.)){vis=shadow(v.p,vec3f(0.,1.,0.),false);}
  var alpha=life;var rgb=vec3f(0.);
  if(kind==7.){
    let bubble=bubbleImage(v,dir);
    rgb=bubble.rgb;alpha*=bubble.a;
  }else if(kind< -2.5){
    if(kind< -3.5){
      let film=drawnWater(v,dir,phase,surfaceNormal,vis);
      if(film.w*alpha<.001){discard;}
      let motion=ndcToUv(v.prior.xy/max(.0001,v.prior.w))-v.h.xy/f.screen.xy;
      return Mist(vec4f(film.rgb,film.w*alpha),vec4f(motion,v.prior.w,film.w*alpha));
    }
    // The fast edge frays into rivulets. At the base, small entrained
    // bubbles whiten the folds. Use the actual sun and underlying sky.
    let angle=uv.x;let height=uv.y;let age=v.style.z;
    let along=vec2f(sin(angle),cos(angle));
    let root=along*(6.73+1.424*height)+seed*16.;
    let zip=noise(root);
    let scale=v.p.xz+v.p.y*vec2f(.703,-.88);
    let filament=noise(root*2.7+height*2.97+age*.631);
    let pieces=noise(root*8.5+vec2f(height*14.9-2.36*age,2.91*age));
    let fragments=noise(scale*116.7+pieces*2.9);
    let lace=.213*zip+.227*filament+.32*pieces+.24*fragments;
    let broken=smoothstep(.096,.426,age);
    let holes=smoothstep(.418,.626,lace+.384*(.511-height)-.17*broken);
    let edge=smoothstep(.03,.311,1.-height+.18*(filament-.59))*smoothstep(-.013,.033,v.p.y);
    if(holes*edge<.002){discard;}
    let solar=sunColor()*vis;
    let water=unit(surfaceNormal);
    let pattern=vec3f(zip-.5,filament-.5,fragments-.5);
    let n=unit(water+pattern*.681);
    let reflection=reflect(dir,n);
    let rim=pow5(1.-abs(dot(n,dir)));
    let glint=pow(saturate(dot(reflection,f.sun.xyz)),86.);
    let thin=.047+.074*pow(phase,8.)+.164*pow(phase,24.);
    let aerated=smoothstep(.36,.703,lace+.319*height-.185*zip+.043*broken);
    let dark=mix(vec3f(.026,.083,.083),vec3f(.217,.331,.4),.51+.47*pattern.z);
    let sky=min(vec3f(1.5),spraySky(reflection))*(.31+.69*vis);
    let film=mix(dark,sky,.214+.468*rim);
    let foam=vec3f(.233,.319,.354)+solar*thin;
    rgb=mix(film,foam,.77*aerated)+solar*(glint*1.16+thin*.137);
    alpha*=holes*edge*(.251+.312*aerated+.148*rim);
  }else if(kind==10.){
    // A folded ray floret. Taper at the root and round off the broad
    // upper edge around two small lobes. Thin petals transmit sunlight.
    let along=uv.y*.5+.5;
    let centre=uv.x+.134*uv.y*uv.y-.083;
    let broad=.193+.793*smoothstep(.0,.737,along);
    let lobes=.941-.193*centre*centre+.063*sin(9.47*centre);
    let edge=max(abs(centre)-broad,uv.y-lobes);
    alpha*=1.-smoothstep(-.16,.047,edge);
    if(alpha<.008){discard;}
    let fold=.91+.089*sin(centre*9.17+seed+2.3*uv.y);
    let base=mix(vec3f(.753,.098,.003),vec3f(.99,.576,.027),seed);
    let dye=base*fold*(.49+.56*smoothstep(.014,.83,along));
    let light=vis;
    rgb=dye*(vec3f(.403,.416,.396)+sunColor()*light*(.126+.24*abs(v.style.z)+.148*phase));
  }else if(kind>3.5){
    let wood=kind>4.5;
    let tile=floor(seed*7.999);
    let base=vec2f(.2*(tile%5.),select(.5,0.,tile>=5.));
    let st=base+vec2f(.1,.25)+vec2f(.098,.247)*uv;
    let level=clamp(log2(68.*distance(v.p,f.eye.xyz)/f.optic.x),0.,4.);
    let paint=textureSampleLevel(atlas,repeatTex,st,16,level);
    var edge=select(smoothstep(.17,.66,paint.a),1.-smoothstep(.64,1.,abs(uv.x+.28*uv.y)),wood);
    var bevel=0.;
    if(kind==9.){
      // A flake of plaster has an uneven broken rim and a chalky
      // inner face. The visible edge turns with the sunlit face.
      let face=fract(vec3f(17.73,29.97,51.13)*seed)-.5;
      let a=abs(uv.x+uv.y*face.x*.83);
      let b=abs((.54*uv.x-.78*uv.y)+face.y*.37);
      let c=abs((.63*uv.x+.71*uv.y)+face.z*.48);
      let corner=abs(.831*uv.x-.29*uv.y+face.x*.53);
      let hull=max(max(a,b),max(c,max(.972*abs(uv.y),corner)));
      edge=1.-smoothstep(.859,1.,hull+.109*face.x);
      bevel=smoothstep(.687,.892,hull)*clamp(.713*uv.y+(.83*face.z-.273)*uv.x,-.92,.92);
    }
    alpha*=edge;
    if(alpha<.008){discard;}
    let tint=mix(vec3f(.37,.71,.39),vec3f(1.02,.87,.39),seed*seed);
    let straw=mix(vec3f(.202,.088,.027),vec3f(.652,.389,.121),seed);
    let core=mix(vec3f(.204,.105,.058),vec3f(.637,.522,.395),seed);
    let lime=core*(.773+.27*abs(v.style.z)+.677*bevel);
    let fibre=select(vec3f(.118,.062,.027),straw,kind==8.);
    let albedo=select(tint*paint.rgb,select(fibre,lime,kind==9.),wood);
    let light=vec3f(.333,.397,.446)+vis*sunColor()*(.073+.276*abs(v.style.z)+.23*phase*phase);
    rgb=albedo*light;
  }else if(kind<.5){
    let solar=sunColor()*vis;
    let spray=freeDrop(v,dir,solar,phase,kind);
    rgb=spray.rgb;alpha*=spray.a;
  }else{
    let depth=textureLoad(front,vec2i(v.h.xy),0);
    let limit=distance(f.eye.xyz,projectBack(v.h.xy/f.screen.xy,depth));
    if(kind>2.5){
      let vapor=steam(v,limit,phase);
      alpha*=vapor.w;rgb=vapor.xyz;
    }else{
      let hot=combustion(v,r2,limit);
      alpha=clamp(alpha*hot.a,0.,1.);rgb=hot.rgb;
    }
  }
  if(kind>1.5&&kind<3.5){alpha*=1.-smoothstep(.731,.974,r2);}
  if(alpha<.001){discard;}
  let delta=ndcToUv(v.prior.xy/max(.0001,v.prior.w))-v.h.xy/f.screen.xy;
  return Mist(vec4f(rgb,alpha),vec4f(delta,v.prior.w,alpha));
}
`,{sin:ss,cos:is,min:Us,max:Ms,exp:ac,hypot:ha,abs:S0,sqrt:Mo}=Math,Jc=112,oc=2*Jc,In=(e,o,a)=>Ms(o,Us(a,e));function T0(e,o,a){const n=o?.moments,t=o?.elapsed;if(!n?.length||!Number.isFinite(t))return 0;const c=Us(Jc,Math.floor(e.length/24));let r=0;for(let l=n.length-1;l>=0&&r<c;l--){const s=n[l];if(!s||s.glaze)continue;const d=t-s.at;if(!(d>=0&&d<1.55))continue;if(Kt(s)){let U;for(let M=l-1;M>=0;M--){if(n[M]?.kind==="scuff"){U=n[M];break}if(n[M]?.kind==="strike"||n[M]?.kind==="plant")break}r=Au(e,r,c,s,d,U);continue}const u=s.kind==="shutter",h=u?6:Kn(s);if(!h||!Number.isFinite(s.x+s.y+s.z+s.force))continue;const f=h===3,i=h===2,p=h===1,m=h===5,y=s.surface==="street"||s.surface==="wall"||s.surface==="stone",x=ot(314051+3119*(s.id||0)+199*h);let v,g,w,b,k,z,S,q,T,C,L=!1,A=!1;if(u){if(!(s.force>=7.25)||!Number.isFinite(s.closing))continue;const U=a?.find(H=>H.id===s.room);if(!U)continue;L=U.screenStyle==="glazing",A=U.screenStyle==="partition";const M=s.side>0?U.front:U.back;if(!M)continue;const _=U.c??is(U.face),O=U.s??ss(U.face),E=s.closing<0?-1:1;v=E*O,g=E*_,w=_,b=-O;const W=s.u||0;if(S=U.y+M.sill+.026-s.y,q=U.y+M.head-.026-s.y,T=-.5*M.width+.046-W,C=.5*M.width-.046-W,!(T<C&&S<q&&Number.isFinite(_+O+T+C+S+q)))continue;k=In(s.across||0,-24,24),z=In(s.up||0,-9,9)}else{const U=ha(s.nx,s.nz);if(!(U>.78&&U<1.23)||!Number.isFinite(s.vx+s.vy+s.vz))continue;v=s.nx/U,g=s.nz/U,w=g,b=-v,k=s.vx*w+s.vz*b,z=In(s.vy,-8,8)}let j=null;if(p||i)for(let U=l-1;U>=0;U--){const M=n[U];if(!M||s.at-M.at>.146||M.kind==="strike"||M.kind==="shutter"||M.kind==="push")break;if(M.kind==="scuff"){ei(M,s)&&(j=M);break}}const P=j?ha(s.x-j.x,s.y-j.y,s.z-j.z):0,F=j?s.at-j.at:0,B=j?Us(9,Math.ceil(P/.228)):0,R=L?7:u?14:f?15:i?8:m?1:p?j?1:3:5,G=In(f||u?S0(s.closing)/19:s.force,.12,1.33),I=L?.536:u?.969:f?1.34:i?.78:m?.27:p?.483:.73;if(!(d>=I))for(let U=0;U<R+B&&r<c;U++){const M=U>=R,_=p||M,O=M?(U-R+.34+.32*x())/B:0,E=5.37+47.6*x(),W=6.2831853*x(),H=is(W),D=ss(W),N=u?.232+.694*x():f?.036+.164*x():.033+.044*x();let ae=u?In(H*N,T,C):M?0:N*H,Q=u?In(D*N*.77,S,q):M?0:N*D;if(L&&(U%3===0?ae=In(-(s.u||0),T,C):Q=S+(q-S)*(U%3===1?.338:.668),ha(ae,Q)>1.24))continue;const ie=u?.011+.051*ha(ae,Q)+.016*x():M?0:f?.036*x()**2:.011*x(),$=d+F*O-ie,Y=I*(.716+.284*x()),K=f||i&&!M,te=(u?2.17+4.34*x():K?1.24+3.02*x():.32+.677*x())*Mo(G)*(u&&U%5===2?-.419:1),me=(u?.171:M?.12+.118*x():.086+.186*x())*k,re=(f?3.87:L?1.27:u?2.13:K?2.14:.664)*(.562+.824*x())*Mo(G),ge=me+H*re,be=D*re*(u?.67:1)+z*.11+(u?.02:.135),xe=3.19+2.718*x(),ue=(x()-.5)*7.4,je=_?Ce(.08,.93,.5+.5*is(7.357*E)):1,J=_?.037+.047*x():f?.073+.083*x():L?.042+.032*x():u?.082+.073*x():i&&!M?.079+.039*x():.051+.054*x(),_e=(.433+.293*x())*(_?.468:L?.636:u?.94:f?1.18:K?.873:.646),Te=.728+.526*x();if($<=0||$>=Y)continue;const Pe=ac(-xe*$),tt=(1-Pe)/xe,Xe=$-tt,Se=.147*ss(ue*$+W)*Xe,de=ge*tt+Se+.37*Xe*(w+.4*b),ye=te*tt+.126*Xe,Oe=s.x+(j?(j.x-s.x)*O:0)+v*(.023+ye)+w*(ae+de),Ke=s.y+(j?(j.y-s.y)*O:0)+Q+be*tt-Xe*(.177+.294*$),Ze=s.z+(j?(j.z-s.z)*O:0)+g*(.023+ye)+b*(ae+de),rt=J+_e*(Mo($+.026)-.1612),Re=ac(-1.984*$),he=(.046*ha(ge,be,te)*Re+.23*rt)*(_?.578:u||K?.62:.89),Fe=Ms(rt+.003,rt+he),ce=ge*Pe+.34,qe=v*(Pe*te+.12)+w*ce,we=be*Pe-.22*Xe,ke=g*(Pe*te+.12)+b*ce,Ee=1/Ms(1e-4,ha(qe,we,ke)),Le=f?.466:L?.024:A?.331:u?.312:i&&!M?.55:m?.135:_?.094+.471*je:.636,rn=(J/rt)**(f?1.24:1.36)*Le*Te*Mo(G)*Ce(0,.019,$)*(1-Ce(.24,1,$/Y))*(y?1:.798);if(rn<.003)continue;const Ue=r++*24;e[Ue]=Oe,e[Ue+1]=Ke,e[Ue+2]=Ze,e[Ue+3]=rt,e[Ue+4]=qe*Ee,e[Ue+5]=we*Ee,e[Ue+6]=ke*Ee,e[Ue+7]=Fe,e[Ue+8]=u?0:v,e[Ue+9]=0,e[Ue+10]=u?0:g,e[Ue+11]=u?1:.001-v*s.x-g*s.z,e[Ue+12]=rn,e[Ue+13]=W+$*ue,e[Ue+14]=E,e[Ue+15]=$,e[Ue+16]=_||i?.694:L?.773:y?.814:.729,e[Ue+17]=_||i?.522:L?.802:y?.673:.426,e[Ue+18]=_||i?.329:L?.717:y?.539:.192,e[Ue+19]=h,e[Ue+20]=Oe-s.x,e[Ue+21]=Ke-s.y,e[Ue+22]=Ze-s.z,e[Ue+23]=$/Y}}return r}function rc(e,o,a,n,t,c=!1){for(let r=0;r<t;r++){const l=o+12*((n+r)%a),s=e[l+11];s===6||c&&(s===8||s===5&&r%4!==1)?(e[l+7]=0,e[l+8]=0,e[l+11]=0):c&&s===5&&(e[l+8]*=.473)}}const q0=`@group(1) @binding(4) var behindSpray:texture_2d<f32>;
fn entrainment(p:vec3f)->f32{
  let q=floor(p);
  let a=fract(p);
  let x=a*a*(3.-2.*a);
  let offset=vec2f(37.,71.);
  let cell=q.xy+offset*q.z;
  let a0=mix(hash(cell),hash(cell+vec2f(1.,0.)),x.x);
  let a1=mix(hash(cell+vec2f(0.,1.)),hash(cell+1.),x.x);
  let next=cell+offset;
  let b0=mix(hash(next),hash(next+vec2f(1.,0.)),x.x);
  let b1=mix(hash(next+vec2f(0.,1.)),hash(next+1.),x.x);
  return mix(mix(a0,a1,x.y),mix(b0,b1,x.y),x.z);
}
// Two rippling faces of a thin liquid sheet. Read the lake and the
// body through the folds, with visibility against the opaque pass.
fn drawnWater(v:Air,ray:vec3f,sunPhase:f32,surfaceNormal:vec3f,vis:f32)->vec4f{
  let seed=v.style.y;
  let t=v.style.z;
  let h=v.uv.y;
  let q=vec2f(v.uv.x,h)+seed*31.29;
  let large=noise(q*vec2f(2.47,4.8)+vec2f(0.,-t*7.7));
  let lines=noise(q*vec2f(7.74,7.16)+large*.933);
  let foam=noise(q*vec2f(18.73,26.18)+lines*1.81-t*3.66);
  let swell=.646*large+.354*lines;
  let x=v.uv.x+.446*(swell-.5);
  let r=abs(x)-.726-.348*(swell-.427)-.157*(foam-.518);
  let torn=smoothstep(.033,.174,t);
  let end=1.-smoothstep(.836,.991,h+.14*(1.-swell)-.063*lines);
  // Sample the folds in space, too. Creases seen edge-on still
  // break up at the scale of the rolling aerated water.
  let mm=vec3f(v.uv.x*.137,h*.427,v.p.y*.362)+vec3f(seed*3.53,seed*.09,-t*.913);
  let spray=entrainment(mm*71.83+vec3f(lines,foam,swell)*.834);
  let billow=entrainment(mm*28.884+.719*spray);
  let breakup=.691*spray+.732*billow-.66;
  let body=.185*large+.261*lines+.181*foam+.394*breakup-.217*h-.366*torn;
  let edge=smoothstep(-.036,.06,v.p.y)*(1.-smoothstep(-.231,.137,r))*end;
  let cover=smoothstep(.162,.492,body)*edge;
  if(cover<.003){discard;}
  let dist=textureLoad(front,vec2i(v.h.xy),0);
  let depth=viewDepth(dist);
  let clip=f.clip*vec4f(v.p,1.);
  let st=v.h.xy/f.screen.xy;
  var n=unit(surfaceNormal);
  n=unit(n*select(1.,-1.,dot(n,ray)>.0)+vec3f(large-.5,foam-.5,lines-.5)*1.08);
  let bend=vec2f(dot(n,vec3f(f.clip[0].x,f.clip[1].x,f.clip[2].x)),
                -dot(n,vec3f(f.clip[0].y,f.clip[1].y,f.clip[2].y)));
  let go=clamp(st+bend*vec2f(.00381,.0051)*lines,vec2f(0.),vec2f(.9999));
  let far=viewDepth(textureLoad(front,vec2i(go*f.screen.xy),0));
  let passage=smoothstep(-.018,.086,min(depth,far)-clip.w);
  let beyond=textureSampleLevel(behindSpray,bilinear,mix(st,go,passage),0.).rgb;
  let rfl=reflect(ray,n);
  let rim=pow5(1.-saturate(abs(dot(ray,n))));
  let sky=min(vec3f(1.547),spraySky(rfl))*(.41+.59*vis);
  let water=mix(min(vec3f(3.1),beyond)*vec3f(.91,.969,.973),sky,.071+.84*rim);
  let scatter=sunColor()*vis;
  let beam=.029+.137*pow(sunPhase,8.)+.212*pow(sunPhase,26.);
  let glint=pow(saturate(dot(rfl,f.sun.xyz)),92.);
  let bubbles=vec3f(.251,.329,.381)+scatter*beam;
  let white=smoothstep(.133,.707,.311*lines+.251*foam+.139*swell+.123*torn+.437*breakup);
  let color=mix(water,bubbles,.776*white)+scatter*(.812*glint+.0051);
  return vec4f(color,cover*(.462+.19*rim+.322*white));
}
// The larger spray droplets are moving lenses. Trace refraction at entry
// and exit, rejecting rays that land on foreground silhouettes. Smaller
// drops integrate the sun and sky over their full footprint instead.
fn freeDrop(v:Air,dir:vec3f,solar:vec3f,phase:f32,kind:f32)->vec4f{
  let seed=v.style.y;
  let uv=v.uv;
  let scatter=.016+.061*phase*phase+.383*pow(phase,22.);
  if(kind< -1.5){
    let cloud=noise(uv*3.91+3.4*seed);
    let debris=noise(uv*12.36+seed*61.+.296*cloud);
    let spot=.634*cloud+.53*debris;
    let alpha=square(1.-dot(uv,uv))*smoothstep(.169,.847,spot);
    return vec4f(vec3f(.224,.283,.319)+solar*scatter,alpha);
  }
  // A bead passing the focal plane in less than one exposure cannot
  // resolve a separate mirrored image at every shutter sample. Retain
  // its lateral light gradient and integrated backlit fringe.
  if(v.footprint<.0){
    let r=dot(uv,uv);
    let focus=exp(-2.43*uv.x*uv.x)*(1.-smoothstep(.21,1.,r));
    let sky=mix(vec3f(.079,.132,.144),vec3f(.55,.616,.684),.41+.32*uv.x);
    let rim=exp(-6.1*square(uv.x-.24));
    let through=solar*(.073+.417*scatter+.184*rim)*(.621+.57*seed);
    return vec4f(sky+through,focus*.851);
  }
  let clip=f.clip*vec4f(v.p,1.);
  let h=(v.h.xy-ndcToUv(clip.xy/clip.w)*f.screen.xy)*vec2f(1.,-1.);
  let radius=v.footprint;
  let large=smoothstep(1.12,5.51,radius);
  let age=max(0.,f.eye.w-v.style.z);
  let roll=TAU*seed+age*(32.4+64.8*seed);
  // Stretched drops oscillate about a sphere before they pinch apart.
  // The local y direction follows their actual projected path.
  let rib=sin(roll)*.231;
  let swell=cos(roll*.736)*.197;
  let drop=uv+large*vec2f(uv.x*(.379+rib+swell*uv.y)+.182*uv.y*uv.y*sin(roll),
                       uv.y*(.063-.414*rib)+.147*uv.x*uv.x*cos(roll));
  let r2=dot(drop,drop);
  let edge=1.-smoothstep(.287+.468*large,1.,r2);
  if(edge<.002){discard;}
  let w=sqrt(max(.0,1.-r2));
  let right=unit(vec3f(f.clip[0].x,f.clip[1].x,f.clip[2].x));
  let up=unit(cross(right,dir));
  let axis=unit(cross(dir,up));
  let film=h*(sqrt(r2)/max(.018,length(h)));
  let n=unit(film.x*axis+film.y*up-dir*w);
  let r=reflect(dir,n);
  let inside=refract(dir,n,.75019);
  let exitNormal=n-2.*inside*dot(inside,n);
  let through=refract(inside,-exitNormal,1.333);
  let frontFresnel=.0204+.9796*pow5(1.-w);
  let lens=1.-square(1.-frontFresnel);
  let power=mix(12.7,93.,large);
  let spec=pow(saturate(dot(r,f.sun.xyz)),power);
  let focal=pow(saturate(dot(through,f.sun.xyz)),power*.683);
  let mirror=mix(vec3f(.037,.063,.051),vec3f(.539,.642,.737),smoothstep(-.176,.158,r.y));
  var light=mix(vec3f(.048,.098,.087),vec3f(.386,.546,.639),smoothstep(-.264,.357,through.y));
  let available=max(1.-smoothstep(1.46,2.,f.eagle.y),max(f.dive.w,f.dive.x));
  if(large*available>.006){
    let at=f.clip*vec4f(through,0.);
    let screen=ndcToUv(at.xy/max(.066,at.w));
    let coverage=(1.-smoothstep(.432,.513,max(abs(screen.x-.5),abs(screen.y-.5))))*smoothstep(.077,.237,at.w);
    if(coverage>.001){
      let sample=clamp(screen,vec2f(.0),vec2f(.99989));
      let depth=viewDepth(textureLoad(front,vec2i(sample*f.screen.xy),0));
      let clear=smoothstep(-.028,.16,depth-clip.w);
      let beyond=textureSampleLevel(behindSpray,bilinear,sample,0.).rgb;
      light=mix(light,min(beyond,vec3f(2.94)),coverage*clear*large*available);
    }
  }
  let glints=spec*(.389+1.673*large)+focal*(.091+.73*large);
  // Sunlight focused by a spherical droplet peaks in a small
  // solid angle. Broaden the lobe as the footprint gets smaller.
  let pin=pow(saturate(dot(r,f.sun.xyz)),mix(33.,135.,large));
  let white=solar*(glints+pin*(2.18+2.419*large)+scatter*(.576-.384*large));
  let crown=pow(saturate(.5+.5*r.y),3.);
  let air=mix(light,mirror,lens)*(.882+.174*seed)+crown*vec3f(.109,.148,.179);
  let opacity=edge*mix(.941,clamp(.378+.54*lens+.291*glints+.181*seed,.0,.989),large);
  return vec4f(air+white,opacity);
}

// A moving pocket of air inside the water. The annulus outside the
// critical angle acts as a curved mirror, with a much more transparent
// centre. Large entrained pockets flatten, wobble and pinch apart.
fn airPocket(local:vec2f,size:f32,seed:f32,light:vec3f,direction:vec3f,axis:vec3f,up:vec3f)->vec4f{
  let large=smoothstep(.0027,.016,size);
  let phase=seed*61.83+f.eye.w*(13.18+seed*17.64);
  let tilt=sin(phase)*.249+sin(seed*781.7)*.287;
  let q=spin(local,tilt)*vec2f(1.07,1.087+large*(.493+.263*sin(phase*.73)));
  let s=cos(phase*1.311);
  let t=sin(phase*.89);
  let k=large*vec2f(.264*s*q.y+.108*t*(q.y*q.y-.52),.31*s*q.x*q.x+.113*t*q.x);
  let uv=q+k;
  let r=dot(uv,uv);
  if(r>1.11){return vec4f(0.);}
  let w=sqrt(max(.0,1.-r));
  let a=spin(uv+vec2f(.41*large*s*uv.x*uv.y,.143*t*large*uv.y),-tilt);
  let normal=unit(axis*a.x+up*a.y-direction*w);
  let ray=reflect(direction,normal);
  let d=dot(ray,submergedSun());
  let critical=smoothstep(.463,.589,r);
  let overhead=smoothstep(.411,.717,ray.y);
  let lightBand=exp(-87.*square(ray.y-.652));
  let sky=mix(vec3f(.011,.031,.034),vec3f(.224,.411,.471),overhead);
  let horizon=vec3f(.067,.125,.137)*lightBand;
  let cloud=vec3f(.051,.143,.149)*smoothstep(-.65,.147,ray.y);
  // Integrate the sky band and the specular flash over small pockets.
  // On a sub-pixel sphere the critical ring otherwise vanishes as soon
  // as its last sample misses the half-width annulus.
  let small=1.-smoothstep(.0017,.009,size);
  let spot=pow(saturate(d),38.-small*21.)+.74*pow(saturate(-d),122.-small*54.);
  let reflection=(sky+horizon+cloud)*(.593+.472*light.g)+light*(spot*1.43+.033);
  let edge=1.-smoothstep(.827,1.074,r);
  let ring=exp(-48.*square(r-.456));
  let opacity=saturate(critical*.806+spot+.056+.206*ring+small*.292);
  let average=vec3f(.123,.239,.262)+light*.125;
  return vec4f(mix(reflection,average,.417*small),edge*opacity);
}
fn bubbleImage(v:Air,dir:vec3f)->vec4f{
  let seed=v.style.y;
  let radius=v.style.z;
  let at=f.clip*vec4f(v.p,1.);
  let h=(v.h.xy-ndcToUv(at.xy/at.w)*f.screen.xy)*vec2f(1.,-1.);
  let uv=h*(length(v.uv)/max(.0001,length(h)));
  if(dot(uv,uv)>1.61){discard;}
  let right=unit(vec3f(f.clip[0].x,f.clip[1].x,f.clip[2].x));
  let up=unit(cross(right,dir));
  let axis=unit(cross(dir,up));
  let sun=submergedSun();
  let d=max(.0,-v.p.y);
  let q=v.p.xz+d*sun.xz/sun.y-prismCentre(sun);
  let xyz=vec3f((q*16.+vec2f(128.,192.))/320.,clamp((d-.096)/.409+.5,.5,11.5)/12.);
  let flux=textureSampleLevel(photonField,bilinear,xyz,0.).g;
  let beam=sunColor()*(f.sun.y/sun.y)*exp(-vec3f(.373,.196,.237)*d)*(.076+4.612*flux*flux);
  let clustered=smoothstep(.009,.027,radius);
  var body=airPocket(uv*(1.027+clustered*1.448),radius,seed,beam,dir,axis,up);
  if(clustered>.026){
    let count=u32(3.+seed*6.);
    for(var j=0u;j<count;j++){
      let r=fract(seed*137.527+f32(j)*.61803399);
      let size=.069+.197*r*r;
      let theta=f32(j)*2.458+seed*13.791+f.eye.w*(.827+.638*seed);
      let offset=vec2f(cos(theta),sin(theta))*(.347+.419*fract(r*13.7));
      let bead=airPocket((uv-offset)/size,radius*size,r,beam,dir,axis,up);
      let a=bead.w*clustered;
      body=vec4f(mix(body.rgb,bead.rgb,saturate(a/(.001+a+body.w*(1.-a)))),a+body.w*(1.-a));
    }
  }
  let dist=distance(v.p,f.eye.xyz);
  let fade=exp(-vec3f(.33,.164,.226)*dist);
  let col=mix(vec3f(.026,.089,.103),body.rgb,fade);
  return vec4f(col,body.a*(.964+.871*clustered));
}
`,A0=`// Above a doorway the roll of a thermal can be thinner than one
// logarithmic step in the valley volume. Carry this part of the mass
// with moving parcels. Each parcel is a compact 3D ellipsoid. The
// rasterised rectangle only bounds the ray intersection.
@group(1) @binding(5) var chimneyAir:texture_3d<f32>;
// A parcel sees the integrated air up to its own depth. The background
// often extends to a distant peak or the sky beyond the same roofline.
fn throughAir(colour:vec3f,uv:vec2f,d:f32)->vec3f{
  let limit=.5/vec3f(textureDimensions(chimneyAir));
  let q=clamp(vec3f(uv,airSlice(d)),limit,1.-limit);
  let air=textureSampleLevel(chimneyAir,envFilter,q,0.);
  let path=smoothstep(116.,1618.,d);
  let trans=pow(vec3f(max(.000004,air.a)),1.+path*vec3f(-.098,0.,.164));
  return mix(colour,colour*trans+air.rgb,saturate(f.air.y));
}
@fragment fn stoveSmoke(v:Air)->@location(0) vec4f{
  shadowPixel=v.h.xy;
  return incense(v).color;
}
const THERMAL_STEPS=PARCEL_COUNTu;
struct Thermal{
  @builtin(position) h:vec4f,
  @location(0) @interpolate(flat) centre:vec4f,
  @location(1) @interpolate(flat) axis:vec4f,
  @location(2) @interpolate(flat) flow:vec4f,
  @location(3) @interpolate(flat) extinction:vec4f
}
@vertex fn convectionTail(@builtin(instance_index) slot:u32,@builtin(vertex_index) v:u32)->Thermal{
  return tailShape(slot,v,false);
}
fn tailShape(slot:u32,v:u32,sunward:bool)->Thermal{
  var out:Thermal;
  out.h=vec4f(-2.,-2.,0.,1.);
  let p=particles[slot/THERMAL_STEPS];
  if(p.style.w!=1.||f.embers.x<=0.){return out;}
  let size=p.style.x;
  let seed=p.style.z%64.;
  let family=floor(p.style.z/64.);
  let load=exhaustMass(family,seed);
  let t=f.eye.w;
  let fire=select(smoothstep(.466,.72,size),.85,family<1.);
  let range=length(p.p.xyz-f.eye.xyz);
  let endAt=mix(349.,797.,fire);
  if(range>endAt||p.p.y< -1.){return out;}
  let phase=t*.29-dot(p.p.xz,vec2f(.071,.049));
  let drift=vec2f(.84,.518)+vec2f(.073*sin(phase),.134*cos(.57*phase+seed*.39));
  let crosswind=vec2f(-drift.y,drift.x);
  let wind=drift*p.v.w;
  let rise=p.v.y;
  let rate=p.p.w;
  // Match the retarded time and tangent of the lower plume. Above
  // the first few metres vertical speed falls as the air cools. The
  // horizontal component remains, flattening the trail in the wind.
  let limit=1.847+.448*sin(seed*1.31)+.458*fire;
  let life=rise*limit*(1.+.48*limit)/rate;
  let index=f32(slot%THERMAL_STEPS);
  let u=fract(t/life+seed*.117+index/f32(THERMAL_STEPS));
  let age=u*life;
  let start=t-age;
  let hot=(sqrt(1.+1.92*age*rate/rise)-1.)/.96;
  let height=hot*rise;
  let slope=(1.+.96*hot);
  let speed=rate/slope;
  let fade=smoothstep(.126,.542,hot)*(1.-smoothstep(.394,1.,u));
  let power=.571+.442*sin(.793*seed+.187*start)+.165*cos(.391*start-seed);
  let strength=p.style.y*(.12+1.411*max(.0,power))*(1.-smoothstep(.651*endAt,endAt,range));
  if(strength*fade<.013){return out;}
  let roll=start*1.971+seed;
  let gust=sin(start*.666+seed*.22);
  let r=.124+.215*size+.213*height;
  let width=r*(1.077+.118*sin(roll)+.103*gust);
  let pushing=wind*height*(.489+.511*hot);
  let driftX=(.863*gust+.527*cos(roll*.39-seed)+.331*sin(roll*.863))*r;
  let axis=p.v.xz*(1.-exp(-5.7*height))+pushing+driftX*crosswind;
  let centre=p.p.xyz+vec3f(axis.x,height+.317*r*sin(roll),axis.y);
  let along=wind*(.489+1.022*hot);
  let flow=vec3f(along.x,1.,along.y)*speed;
  let tangent=unit(flow+vec3f(.217*sin(roll),.191*gust,.267*cos(roll)));
  let stride=length(flow)*life/f32(THERMAL_STEPS);
  let reach=max(1.164*width,1.056*stride);
  let corner=array<vec2f,6>(vec2f(0.),vec2f(1.,0.),vec2f(1.),vec2f(0.),vec2f(1.),vec2f(0.,1.))[v];
  if(sunward){
    let shear=f.sun.xz/f.sun.y;
    let loc=centre.xz-shear*centre.y;
    let skew=tangent.xz-shear*tangent.y;
    let broad=square(width)+1.4+.00174*square(centre.y);
    let major=square(reach/width);
    let size=sqrt(broad*(1.+shear*shear+(major-1.)*skew*skew));
    let cell=loc+size*(2.*corner-1.);
    out.h=vec4f(cell*vec2f(1./640.,-1./640.),.5,1.);
  }else{
    let clip=f.clip*vec4f(centre,1.);
    if(clip.w+reach<f.optic.y){return out;}
    let safe=max(f.optic.y,clip.w-reach);
    let far=max(safe,clip.w+reach);
    let extent=2.*f.optic.x*reach/f.screen.xy;
    let lo=clip.xy-extent;
    let hi=clip.xy+extent;
    let left=max(vec2f(-1.),min(lo/safe,lo/far));
    let right=min(vec2f(1.),max(hi/safe,hi/far));
    if(any(left>=right)){return out;}
    let depth=f.optic.y*(f.optic.z-safe)/(safe*(f.optic.z-f.optic.y));
    out.h=vec4f(mix(left,right,corner),saturate(depth),1.);
  }
  out.centre=vec4f(centre,width);
  out.axis=vec4f(tangent,width/reach-1.);
  out.flow=vec4f(flow,seed+start*.216);
  // Account for the changing parcel spacing. Conserve smoke as the
  // radius grows and parcels start to overlap along the same ray.
  let overlap=stride/reach;
  let dilution=(.841+.388*fire)/(1.+.071*height);
  let flux=fade*strength*overlap*dilution*f.embers.x*(1.612+.761*load);
  out.extinction=vec4f(flux,roll+age*.376,age,load);
  return out;
}
// For density (1 - r^2)^2 the integral has a closed form. Clip both
// endpoints, including the case where the observer is inside the core.
fn massTo(t:f32)->f32{
  let x=clamp(t,-1.,1.);
  let sq=x*x;
  return .5+.9375*x*(1.+sq*(-2./3.+.2*sq));
}
fn compressTail(p:vec3f,axis:vec4f)->vec3f{
  return p+axis.xyz*(axis.w*dot(axis.xyz,p));
}
@fragment fn risingSmoke(v:Thermal)->@location(0) vec4f{
  shadowPixel=v.h.xy;
  let uv=v.h.xy/f.screen.xy;
  let dir=unit(projectBack(uv,0.)-f.eye.xyz);
  let o=compressTail(f.eye.xyz-v.centre.xyz,v.axis);
  let d=compressTail(dir,v.axis);
  let inv=1./dot(d,d);
  let distanceToCentre=-dot(o,d)*inv;
  let r=v.centre.w;
  let q=(o+distanceToCentre*d)/r;
  let halfSq=1.-dot(q,q);
  if(halfSq<=0.){discard;}
  let span=r*sqrt(halfSq*inv);
  let depth=textureLoad(front,vec2i(v.h.xy),0);
  let scene=length(projectBack(uv,depth)-f.eye.xyz);
  let last=min(scene,distanceToCentre+span);
  let first=max(0.,distanceToCentre-span);
  if(first>=last){discard;}
  let near=massTo((first-distanceToCentre)/span);
  let far=massTo((last-distanceToCentre)/span);
  let depthToArc=(first+last)*.5;
  let point=f.eye.xyz+dir*depthToArc;
  let space=q+d*((depthToArc-distanceToCentre)/r);
  let phase=v.extinction.y;
  // Perturb the moving material in its own frame. At the edge of a
  // rolling parcel a small shear turns a fold back into the faster core.
  let cell=vec3f(spin(space.xz,.219*phase+space.y),space.y+dot(space.xz,space.xz)*.491);
  let field=cell*vec3f(2.811,2.674,1.921)+v.flow.w;
  let eddy=vortex(field+vec3f(.187,-.141,.209)*phase);
  let bend=vortex(field.zxy*2.374+eddy.yzx*1.48);
  let lace=vortex(field*5.897+1.727*eddy.xyz+bend.wxy*1.571);
  let plume=.436+eddy.w+.67*bend.x+.383*lace.z;
  let shell=halfSq*halfSq*(span/r)*(far-near);
  let amount=shell*(.038+.46*smoothstep(.0,.617,plume)+1.627*smoothstep(.28,1.22,plume));
  let tau=amount*v.extinction.x;
  if(tau<.0019){discard;}
  let lit=smokeLight(point);
  let mu=dot(dir,f.sun.xyz);
  let sunDir=compressTail(f.sun.xyz,v.axis);
  let facing=dot(space,sunDir);
  let center=-facing/dot(sunDir,sunDir);
  let closest=space+center*sunDir;
  let h2=max(.000001,1.-dot(closest,closest));
  let ht=sqrt(h2/dot(sunDir,sunDir));
  let path=h2*h2*ht*(1.-massTo(-center/ht));
  let transmission=exp(-(1.246*path+.236*tau)*v.extinction.x);
  let rim=.37/pow(max(.117,1.438-1.315*mu),1.42);
  let lobe=.049+.076*rim+.017*mu*mu;
  let direct=sunSpectrum()*f.params.y*lit*lobe;
  let diffuse=vec3f(.221,.282,.393)*(.919+.312*eddy.x-.158*path);
  // Soot attenuates the exterior skylight within the core. The
  // clean, sunlit edges carry the bright forward lobe of the steam.
  let back=pow(saturate(mu),6.);
  let albedo=vec3f(1.)-v.extinction.w*vec3f(.801,.866,.924);
  let primary=direct*mix(albedo,vec3f(1.,.963,.882),.58*back);
  let scatter=diffuse*albedo+primary*(.221+.836*transmission);
  let color=throughAir(scatter,uv,depthToArc);
  let opacity=1.-exp(-tau*.637);
  return vec4f(color,opacity);
}

// Solar optical depth above four different altitudes. A ray through the
// centre of a plume at dawn can terminate on a wall or a street several
// houses away. The calculation uses the same wind, buoyancy, release
// times and ellipsoids as the eye. Each layer clips a different length.
@vertex fn againstSun(@builtin(instance_index) slot:u32,@builtin(vertex_index) v:u32)->Thermal{
  return tailShape(slot,v,true);
}
@fragment fn soot(v:Thermal)->@location(0) vec4f{
  let loc=(v.h.xy/896.-.5)*1280.;
  let o=compressTail(vec3f(loc.x,.0,loc.y)-v.centre.xyz,v.axis);
  let d=compressTail(f.sun.xyz,v.axis);
  let inv=1./dot(d,d);
  let distanceToCentre=-dot(o,d)*inv;
  let width=v.centre.w;
  // Convolve with a receiver footprint and the penumbra of the sun.
  // Keep the integral of a thin plume as its support broadens.
  let r2=square(width)+1.394+.00173*square(v.centre.y);
  let chord=1.-dot(o+distanceToCentre*d,o+distanceToCentre*d)/r2;
  if(chord<=.0){discard;}
  let span=sqrt(chord*inv*r2);
  let mass=chord*chord*(span*width*width/(r2*sqrt(r2)));
  let s=(distanceToCentre-vec4f(1.,8.,17.,29.)/f.sun.y)/span;
  let x=clamp(s,vec4f(-1.),vec4f(1.));
  let value=.5+.9375*x*(1.+x*x*(-2./3.+.2*x*x));
  return value*(.439*v.extinction.x*mass);
}
`,Gs=18,P0=z0+Jd+A0.replace("PARCEL_COUNT",Gs)+Qd+e1+t1+q0+n1+a1(o1,gs+Yo)+r1.replace("RAIL_BASE",gs+Yo).replace("RAIL_COLS",s1),{min:Go,abs:L0,hypot:C0}=Math;function j0(e,o){const a=X2(o);return Zd(a),e.buffer("Incense light lists",a,GPUBufferUsage.STORAGE)}async function F0(e,o,a,n,t,c,r,l){const{shader:s,layout:d,pipelineLayout:u,group:h,buffer:f}=e,i=GPUShaderStage.FRAGMENT,p=d("Airborne matter",[[GPUShaderStage.VERTEX,"read-only-storage"],[i,"depth"],[i,"float",{viewDimension:"3d"}],[i,"filtering"],[i,"float"],[i,"float",{viewDimension:"3d"}]]),m=await s("Spray and incense",n+t+P0),y={operation:"add",srcFactor:"src-alpha",dstFactor:"one-minus-src-alpha"},w=[{format:"rgba16float",blend:{color:y,alpha:{operation:"add",srcFactor:"zero",dstFactor:"one"}}},{format:"rgba16float",blend:{color:y,alpha:{operation:"max",srcFactor:"one",dstFactor:"one"}}}],b=[{format:"rgba16float",blend:{color:y,alpha:{operation:"add",srcFactor:"one",dstFactor:"one-minus-src-alpha"}}}],k=u(o,p,a),z={operation:"add",srcFactor:"one",dstFactor:"one"},S="rgba8unorm-srgb",q=e.device.createTexture({label:"Light through cooking smoke",format:S,size:[896,896],usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_SRC}),[T,C,L,A,j,P,F,B,R,G,I]=await Promise.all([c("Soot at four heights",m,u(o,p),"againstSun","soot",[{format:S,blend:{color:z,alpha:z}}]),c("Breaking wave along rolling hull",m,k,"sheer","spindrift",w,{...r,depthWriteEnabled:!1}),c("Sheets released from wet plumage",m,k,"pullFilm","waterStrand",w,{...r,depthWriteEnabled:!1}),c("Droplets, copal smoke and fire",m,k,"air","atmosphere",w,{...r,depthWriteEnabled:!1}),c("Shedding sheets of water",m,k,"membrane","spindrift",w,{...r,depthWriteEnabled:!1}),c("Displaced hull water",m,k,"impactFan","impactFilm",w,{...r,depthWriteEnabled:!1}),c("Shattered spray",m,k,"impactDrops","impactScatter",w,{...r,depthWriteEnabled:!1}),c("Rising columns",m,k,"convectionTail","risingSmoke",b,{...r,depthWriteEnabled:!1}),c("Vents and incense",m,k,"air","stoveSmoke",b,{...r,depthWriteEnabled:!1}),c("Fine dust along a wall",m,k,"releaseDust","chalkLight",b,{...r,depthWriteEnabled:!1}),Hd(e,o,a,n,t,c,w,r)]),U=ot(6216),M=Yd(l);let _=0;for(;_<M.length/12&&M[_*12+11]===1;)_++;const O=Xd(e),E=3968,W=6144,H=768,D=new Float32Array(M.length+12*E);D.set(M);const N=D.length/12,ae=768,Q=N+ae,ie=Q+W,$=ie+H,Y=new Float32Array(12*Li),K=$+Li,X=K+oc,te=new Float32Array((X+qi+gs+Yo)*12),me=new Float32Array(oc*12);te.set(D);const re=f("Aerosols",te,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST),ge=v1(e,re,X+qi),be=Kd(e,re,X);let xe,ue;function je(Re){I.resize(Re),xe=h("Airborne matter",p,[re,Re.depth,...O,Re.underwater,Re.medium]),ue=h("Material behind dust",p,[re,Re.depth,...O,Re.color,Re.medium])}let J=0,_e=0,Te=-1;const Pe={sources:l.smoke.length,stoves:_,drops:0,flakes:I.stats};let tt=null,Xe=0,Se=null,de=null;const ye=F2();function Oe(Re,he,Fe,ce,qe,we,ke){const Ee=J;let Le=0;const Qn=L0(he-_e)>.167||he<_e;Qn&&(ge.reset(),Se=null,de=null,Te=-1,D.fill(0,M.length),e.write(re,te.subarray(M.length),M.length*4)),_e=he,I.advance(he,Qn),ge.update(ce,he,g1),Pe.fans=be.update(ce,he),Pe.quay=i1(ce,he,Y),Pe.quay&&e.write(re,Y.subarray(0,Pe.quay*12),$*48);const rn=kc(e,ce,ke);if(Pe.fines=T0(me,rn,l.flyThroughs),Pe.fines&&e.write(re,me.subarray(0,24*Pe.fines),K*48),Fe<=0&&!ce.replay)return;(tt!==rn.moments||Qn)&&(tt=rn.moments,Xe=0);const Ue=k0(D,M.length,E,J,ce,he,Fe);J=(J+Ue)%E,Le+=Ue;let Rn=null;for(const ee of tt||[]){const De=Rn;if(ee.kind==="scuff"?Rn=ee:ee.kind==="strike"&&(Rn=null),ee.id<=Xe)continue;Xe=ee.id;const Ae=ce.elapsed-ee.at;if(Ae>1.93)continue;if(ee.kind==="wing"||ee.kind==="strike"||ee.kind==="scuff"){const ze=ee.kind==="scuff"&&ee.wet&&ee.y<.613?Ai(D,M.length,E,J,ee,he-Ae):Kn(ee)?w0(D,M.length,E,J,ee,he-Ae,De):Pi(D,M.length,E,J,ee,he-Ae);Kn(ee)&&(rc(D,M.length,E,J,ze),I.add(D,M.length,E,J,ze,ee,Kn(ee))),J=(J+ze)%E,Le+=ze;continue}if(ee.kind==="timber"){const ze=Pi(D,M.length,E,J,ee,he-Ae);J=(J+ze)%E;const We=Ai(D,M.length,E,J,{...ee,y:.108},he-Ae);J=(J+We)%E,Le+=ze+We;continue}if(ee.kind==="bowl"||ee.kind==="plop"){const ze=l1(D,M.length,E,J,ee,he-Ae);J=(J+ze)%E,Le+=ze;continue}if(ee.kind==="plunge"||ee.kind==="breach"){const ze=C2(D,M.length,E,J,ee,he-Ae);J=(J+ze)%E,Le+=ze;continue}if(ee.kind==="branch"||ee.kind==="leaves"||ee.kind==="petals"){const We=(ee.kind==="petals"?c1:f1)(D,M.length,E,J,ee,he-Ae);J=(J+We)%E,Le+=We;continue}if(ee.kind==="shutter"){const ze=d1(D,M.length,E,J,ee,he-Ae,l.flyThroughs),We=l.flyThroughs?.find(Tt=>Tt.id===ee.room),gt=We?.screenStyle==="glazing";rc(D,M.length,E,J,ze,gt),gt||I.add(D,M.length,E,J,ze,ee,6,We),J=(J+ze)%E,Le+=ze;continue}if(ee.kind==="wreck"){let ze=u1(D,M.length,E,J,ee,he-Ae);ze+=h1(D,M.length,E,J,ze,ee,he-Ae),J=(J+ze)%E,Le+=ze;continue}if(ee.kind==="rock"||ee.kind==="spill"||ee.kind==="capsize"){const ze=p1(D,M.length,E,J,ee,he-Ae,ce);J=(J+ze)%E,Le+=ze;continue}const Vt=ee.kind==="splash";if(!Vt&&ee.kind!=="clamber")continue;const st=ot(43517+ee.id*1283),sn=Vt?826:105,ln=Vt?1:.43,dt=ee.side*Math.cos(ee.heading),lt=-ee.side*Math.sin(ee.heading);if(Vt){const ze=st(),We=(.847+.153*ee.force)*(ee.size||1);for(let gt=0;gt<3;gt++)for(let Tt=0;Tt<72;Tt++){const $e=M.length+J*12;D[$e]=ee.x,D[$e+1]=.003,D[$e+2]=ee.z,D[$e+3]=he-Ae-.019,D[$e+4]=dt,D[$e+5]=We,D[$e+6]=lt,D[$e+7]=.734,D[$e+8]=Tt,D[$e+9]=gt,D[$e+10]=ze,D[$e+11]=-3,J=(J+1)%E,Le++}}for(let ze=0;ze<sn;ze++){const We=st()*6.2831853,gt=Math.sin(We),Tt=Math.cos(We),$e=ze%7===0,cn=.079+.327*st(),fn=st(),La=.84+.26*Math.sin(6*We+.3)+.18*Math.cos(11*We),nt=ln*(.83+.17*ee.force),Zt=nt*(.53+1.94*st()),po=nt*(1.28+4.7*La*fn),wt=M.length+J*12;D[wt]=ee.x+cn*gt,D[wt+1]=ee.y+.047*st(),D[wt+2]=ee.z+cn*Tt,D[wt+3]=he-Ae-.012*st()+.127*st()**1.7,D[wt+4]=gt*Zt+dt*nt*.96,D[wt+5]=po,D[wt+6]=Tt*Zt+lt*nt*.96,D[wt+7]=$e?.244:Go(1.28,.209*po+.16),D[wt+8]=nt*($e?.033+.066*st():.0024+.0133*st()**2*(1-.78*fn)),D[wt+9]=$e?.251:.52+.423*st(),D[wt+10]=st(),D[wt+11]=$e?-2:0,J=(J+1)%E,Le++}}const uo=ye(D,M.length,E,J,ce,he,Fe,we);J=(J+uo)%E,Le+=uo;const ho=U2(D,M.length,E,J,ce,he,Fe,qe);if(J=(J+ho)%E,Le+=ho,Se!==ce.leaps){for(const ee of ce.leaps||[]){const De=ce.elapsed-ee.at;if(Se?.includes(ee)||De>ee.flight+.64)continue;const Ae=P2(D,M.length,E,J,ee,he-De);J=(J+Ae)%E,Le+=Ae}Se=ce.leaps}if(de!==ce.downwash){for(const ee of ce.downwash||[]){const De=ce.elapsed-ee.at;if(de?.includes(ee)||De>.87)continue;const Ae=m1(D,M.length,E,J,ee,he-De);J=(J+Ae)%E,Le+=Ae}de=ce.downwash}for(const ee of Re){if((ee.kind==="talon"||ee.kind==="wing")&&(Te=he+.31),Fe<=0||ee.kind!=="canoe")continue;const{x:De,z:Ae,fromX:Vt=De,fromZ:st=Ae}=ee,sn=De-Vt,ln=Ae-st,dt=C0(sn,ln);if(dt<.001||dt>3.96)continue;const lt=Go(55,dt/Fe),ze=Math.floor(U()+Go(7,31*Fe));for(let We=0;We<ze;We++){const gt=(We+U())/ze,Tt=(U()<.5?-1:1)*(.51+U()*.74),$e=lt*.714,cn=.82*U(),fn=.226,La=.0017+.0042*U()**2,nt=M.length+J*12;D[nt]=Vt+sn*gt+(U()-.5)*fn,D[nt+1]=.014,D[nt+2]=st+ln*gt+(U()-.5)*fn,D[nt+3]=he-Fe*(1-gt),D[nt+4]=(sn*$e-ln*Tt)/dt,D[nt+5]=cn,D[nt+6]=(ln*$e+sn*Tt)/dt,D[nt+7]=Go(.49,cn*.194),D[nt+8]=La,D[nt+9]=.27+U()*.58,D[nt+10]=U(),D[nt+11]=0,J=(J+1)%E,Le++}}const Pa=Eh(l.plan,he,Fe,ce.p,D,M.length,E,J);if(J=(J+Pa)%E,Le+=Pa,Pe.wheelSpray=Pa,Pe.drops=Le,!Le)return;function ea(ee,De){if(ee>=De)return;const Ae=M.length+12*ee;e.write(re,D.subarray(Ae,M.length+12*De),Ae*4)}Le>=E?ea(0,E):J<Ee?(ea(Ee,E),ea(0,J)):ea(Ee,J)}function Ke(Re,he,Fe,ce,qe,we){I.prepare(Re,Fe);const ke=Re.beginRenderPass({label:"Air, steam and spray",colorAttachments:[he.color,he.velocity].map(Le=>({view:Le.createView(),loadOp:"load",storeOp:"store"})),depthStencilAttachment:{view:he.depth.createView(),depthReadOnly:!0},...qe.mark("Vapour")});ke.setPipeline(A),ke.setBindGroup(0,Fe),ke.setBindGroup(2,ce),ke.setBindGroup(1,xe),Pe.quay&&(ke.setPipeline(j),ke.draw(36,Pe.quay,0,$),ke.setPipeline(A)),_e<Te&&(ke.setPipeline(j),ke.draw(36,H,0,ie),ke.setPipeline(L),ke.draw(84,x1),ke.setPipeline(A)),ge.render(ke,A,C),be.draw(ke,P,F),ke.setPipeline(A),ke.draw(6,ie-_,0,_),I.draw(ke,Fe,ce),ke.end();const Ee=Re.beginRenderPass({label:"Hearths and chimneys",colorAttachments:[{view:he.flue.createView(),loadOp:"clear",clearValue:[0,0,0,0],storeOp:"store"}],depthStencilAttachment:{view:he.depth.createView(),depthReadOnly:!0},...qe.mark("Plumes")});Ee.setBindGroup(0,Fe),Ee.setBindGroup(1,xe),Ee.setBindGroup(2,ce),_&&we&&(Ee.setPipeline(B),Ee.draw(6,_*Gs)),Ee.setPipeline(R),Ee.draw(6,_),Pe.fines&&(Ee.setPipeline(G),Ee.setBindGroup(1,ue),Ee.draw(6*Pe.fines,1,0,K)),Ee.end()}let Ze=!1;function rt(Re,he,Fe,ce,qe){const we=qe&&_>0;if(Ze&&!we)return;const ke=Re.beginRenderPass({label:"Chimney shadows",...ce.mark("Chimneys"),colorAttachments:[{view:q.createView(),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,0]}]});we&&(ke.setPipeline(T),ke.setBindGroup(0,he),ke.setBindGroup(1,xe),ke.draw(6,_*Gs)),ke.end(),Re.copyTextureToTexture({texture:q},{texture:Fe,origin:[1632,3008]},[896,896]),Ze=!we}return{update:Oe,resize:je,render:Ke,stats:Pe,shadow:rt,stream:re,bladeSlots:W,sheetSlots:H,bladeStart:Q,dustStart:N,dustSlots:ae,runoff:Yo}}const R0=`// Project the two ends of each mark conservatively. Recover the actual
// surface for every pixel. A passer-by, the bird or a second wall crossing
// behind a window should never inherit the displaced wall's texture.
struct Rub {
  mid:vec4f,
  face:vec4f,
  along:vec4f,
  time:vec4f,
}
@group(1) @binding(0) var<uniform> scrapes:array<Rub,RUB_CAPACITY>;
@group(1) @binding(1) var opaqueZ:texture_depth_2d;
@group(1) @binding(2) var skinIndex:texture_2d<u32>;
@group(1) @binding(3) var incoming:texture_2d<f32>;
struct Stamp{
  @builtin(position) h:vec4f,
  @location(0) @interpolate(flat) index:u32,
}
@vertex fn sweepBound(@builtin(instance_index) i:u32,@builtin(vertex_index) j:u32)->Stamp{
  let r=scrapes[i];
  let bridge=r.along.xyz*r.mid.w;
  let a=f.clip*vec4f(r.mid.xyz-bridge,1.);
  let b=f.clip*vec4f(r.mid.xyz+bridge,1.);
  let ring=r.face.w*2.14+.168;
  let first=min(a.w,b.w)-ring;
  if(max(a.w,b.w)< -ring||dot(f.eye.xyz-r.mid.xyz,r.face.xyz)< -.18){return Stamp(vec4f(2.,2.,.5,1.),i);}
  var lo=vec2f(-1.);
  var hi=vec2f(1.);
  if(first>.063){
    let A=a.xy/a.w;
    let B=b.xy/b.w;
    let span=(vec2f(2.*f.optic.x)/f.screen.xy+max(abs(A),abs(B)))*ring/first;
    lo=max(lo,min(A,B)-span);
    hi=min(hi,max(A,B)+span);
    if(any(lo>=hi)){return Stamp(vec4f(2.,2.,.5,1.),i);}
  }
  let bit=array<vec2f,6>(vec2f(0.),vec2f(0.,1.),vec2f(1.),vec2f(0.),vec2f(1.),vec2f(1.,0.));
  return Stamp(vec4f(mix(lo,hi,bit[j]),.5,1.),i);
}
fn scoredNormal(j:u32)->vec3f{
  let q=vec2f(vec2u(j,j>>8u)&vec2u(255u))*(2./255.)-1.;
  let z=1.-abs(q.x)-abs(q.y);
  let t=(1.-abs(q.yx))*select(vec2f(-1.),vec2f(1.),q>=vec2f(0.));
  return unit(vec3f(select(t,q,z>=0.),z));
}
fn scribe(y:f32,halfSize:f32,blur:f32)->f32{
  return 1.-smoothstep(max(0.,halfSize-blur),halfSize+blur,abs(y));
}
// Depth of the spalled shell in units of the contact width. Large plates
// delaminate on separate planes. The border is broken by coarse aggregate.
fn shellLoss(q:vec2f,salt:f32)->f32{
  let locus=q*vec2f(1.043,1.21)+vec2f(.039,-.053);
  let stratum=noise(locus*5.411+salt*.761)-.5;
  let sand=noise(locus*21.29+13.761)-.5;
  let x=locus.x+.124*locus.y;
  let y=locus.y-.121*locus.x;
  let diagonal=max(abs(.81*x+.553*y+.037),abs(.489*x-.887*y-.038));
  let body=max(diagonal-.512,max(abs(x)-.463,abs(y)-.479));
  let wedge=max(abs(x-y*.309-.255)-.231,abs(y+x*.334+.297)-.178);
  let chip=min(body,wedge+.031);
  let wall=chip+.286*stratum+.089*sand;
  let upper=1.-smoothstep(-.09,.051,wall);
  let lower=1.-smoothstep(-.177,-.083,wall+.096*stratum);
  let slab=.043*upper+.047*lower;
  return max(0.,slab*(.943+.539*stratum+.242*sand));
}
@fragment fn disturb(v:Stamp)->@location(0) vec4f{
  let pix=vec2i(v.h.xy);
  let data=textureLoad(skinIndex,pix,0);
  // Opaque Cycles charts opt into contact separately from the
  // glossy coating. Only the static receiver carries this marker.
  let chart=data.x==0u&&(data.y&0xfffe0000u)==0xa7500000u;
  if(!chart&&data.x==0u){discard;}
  let material=select(74u,75u,(data.y&65536u)!=0u);
  let id=select((data.x>>24u)-1u,material,chart);
  let wood=id==4u||id==24u||id==75u||id==100u||id==109u;
  let city=(id>=71u&&id<=74u)||id==79u||id==85u||id==86u||id==93u||
     id==98u||id==99u||(id>=102u&&id<=106u)||id==111u||id==113u||id==114u;
  let rock=(id<=3u||id==6u||id==8u||(id>=11u&&id<=14u)||id==27u||id==29u||
    id==32u||(id>=41u&&id<=46u)||id==60u||id==62u||id==63u||(id>=67u&&id<=70u)||city);
  let glass=id==76u||id==107u||id==110u;
  if(!wood&&!rock&&!glass){discard;}
  let record=scrapes[v.index];
  if(!glass&&record.time.z<-.5){discard;}
  let contactRoof=record.time.w>=7.&&record.face.y>.82;
  if(contactRoof&&id!=74u&&id!=85u&&id!=111u&&id!=1u&&id!=3u&&id!=6u){discard;}
  let surfaceNormal=scoredNormal(data.y);
  let facing=dot(surfaceNormal,record.face.xyz);
  if(facing<.626){discard;}
  let p=projectBack(v.h.xy/f.screen.xy,textureLoad(opaqueZ,pix,0));
  let local=p-record.mid.xyz;
  let off=abs(dot(record.face.xyz,local));
  let x=dot(record.along.xyz,local);
  let width=record.face.w;
  let crosswise=unit(cross(record.face.xyz,record.along.xyz));
  let t=dot(crosswise,local);
  let over=abs(x)-record.mid.w;
  if(off>.181||over>.86*width||abs(t)>width*1.98){discard;}
  let age=record.time.y;
  let seed=record.time.x;
  let widthInv=1./width;
  let contact=record.time.w;
  let d=length(f.eye.xyz-p);
  let blur=clamp(d*widthInv/(f.optic.x*max(.233,abs(dot((f.eye.xyz-p)/max(.02,d),surfaceNormal)))),.023,.48);
  let surfacePoint=p.xz+vec2f(.519,.891)*p.y;
  let grain=noise(surfacePoint*vec2f(178.,199.)+13.);
  let variance=noise(surfacePoint*37.614);
  // Use a continuous world coordinate across the individual wrist samples.
  let track=dot(record.along.xyz,p);
  let wrist=contact==1.||contact==2.;
  let drift=noise(vec2f(7.313*track,select(seed,0.,wrist)+3.31*t))-.5;
  let y=t*widthInv+drift*.158+.17*(grain-.5);
  let wear=noise(vec2f(x*14.93,19.6*t+seed));
  let dash=noise(vec2f(x*28.63+seed,83.*t));
  let drag=1.-smoothstep(-.85,.83,over*widthInv+.329*(variance-.5));
  let rust=select(1.,.65,record.time.z>.5);
  let lift=record.along.w*drag*smoothstep(.626,.944,facing)*(1.-smoothstep(.063,.181,off))*
     (1.-smoothstep(24.,38.,age))*(1.-smoothstep(21.,34.,d));
  let worn=scribe(y,.331+.339*wear,blur)*(.226+.571*variance);
  let ash=scribe(y,.738+.75*dash,.37+blur)*exp(-age*1.43)*.521;
  let cuts=scribe(y-.091,.095+.11*wear,blur)+.759*scribe(y+.388,.044+.086*dash,blur)
          +.64*scribe(y-.573,.061+.018*wear,blur);
  let ridge=scribe(y-.263,.066,blur)+.69*scribe(y+.263,.026,blur)+.54*scribe(y-.68,.047,blur);
  let snag=smoothstep(.541,.774,.458*dash+.285*grain+.379*wear)*scribe(y,.81,blur);
  let depth=saturate(.72*cuts+.34*worn+.66*snag);
  var coverage=saturate(ash+.721*worn+.803*depth+.715*ridge)*lift;
  let old=textureLoad(incoming,pix,0);
  if(abs(old.a-.61)<.003||abs(old.a-.928)<.003){discard;}
  let exposed=select(f32((data.y>>21u)&63u)/63.,0.,chart);
  let room=select(f32(data.y>>27u)/31.,.216,chart);
  let bounce=max(dot(old.rgb,vec3f(.213,.715,.072)),.024*room+.127*exposed);
  if(glass){
    // The static leaded lights are not flyable. A scrape flakes a small
    // part of the surface. The lead remains intact and each diamond
    // stops a fracture in its neighbour. Use the same physical layout
    // as the two building kits, in the contacted plane's coordinates.
    if(record.time.z>-.5||off>.048){discard;}
    let plane=unit(vec3f(record.face.z,0.,-record.face.x));
    let xy=vec2f(dot(plane,p),p.y);
    let diamond=vec2f(xy.x+.787*xy.y,xy.x-.787*xy.y)*5.418;
    let diamondDist=min(abs(fract(diamond.x)-.5),abs(fract(diamond.y)-.5));
    let disc=xy*5.398;
    let circle=length(fract(disc)-.5);
    let barrier=select(smoothstep(.03,.081,diamondDist),1.-smoothstep(.41,.49,circle),id==107u);
    let cell=select(floor(diamond+.5),floor(disc),id==107u);
    let pattern=hash(cell+vec2f(2.73,5.01));
    let spot=hash(cell+vec2f(7.27,11.77));
    let across=select(1.,-1.,crosswise.y<0.);
    let start=record.mid.w*select(.51,.881,wrist);
    let point=vec2f(x-start,t*across)*widthInv;
    let distanceToTip=length(point);
    let band=t*widthInv+.074*(grain-.5)+.033*drift+.103*(pattern-.5);
    let skips=smoothstep(.178,.656,.43*grain+.37*dash+.217*spot);
    let fresnel=pow(1.-saturate(dot(unit(f.eye.xyz-p),record.face.xyz)),4.);
    let trace=scribe(band-.139,.013+.024*wear,blur*.833)
      +.57*scribe(band+.079,.013+.022*variance,blur*.842)
      +spot*.48*scribe(band+.321,.019,blur);
    let bearing=atan2(point.y,point.x+.00001);
    let axis=cos(4.5*bearing+seed+.057*grain+.393*noise(vec2f(distanceToTip*21.,bearing+seed)));
    let fracture=scribe(axis*distanceToTip,.011+.014*variance,blur)*
      (1.-smoothstep(.051,select(1.134,.646,wrist),distanceToTip));
    let bloom=1.-smoothstep(.017,.134,distanceToTip+.034*grain);
    let pit=scribe(band,.18,blur)*smoothstep(.539,.762,dash*.739+grain*.412);
    let lightSource=max(.043,.111*room+1.349*bounce);
    let escape=.116*room+.072+.31*fresnel+.297*exposed;
    let reflection=vec3f(.846,.954,.992)*(lightSource*(1.53+fresnel)+escape);
    let shadow=old.rgb*vec3f(.214,.262,.276);
    let flash=saturate(.67*pattern+.63*grain+.337*skips);
    let highlight=mix(shadow,reflection*mix(.646,1.55,spot),flash);
    let scratch=min(1.,trace*skips*.44+1.17*fracture+.27*pit+.81*bloom);
    let cue=lift*scratch*barrier;
    return vec4f(highlight,min(.96,cue));
  }
  if(contact>=7.){
    // The two nail groups follow the posed stance, in surface metres.
    // The leading nail bears more load, the rear claw nicks each hard
    // overlap independently. Use the same spatial field across samples.
    let rake=abs(t)*widthInv-.5;
    let which=select(-1.,1.,t>0.);
    let bite=noise(vec2f(track*16.47+13.*which,t*9.+7.63));
    let flick=noise(vec2f(track*63.27+20.41*which,t*27.311));
    let tilt=noise(vec2f(.787*track,which*139.481));
    let path=rake+.119*(grain-.5)+.082*(bite-.5)+.118*(tilt-.5);
    let lip=noise(surfacePoint*34.59+9.11*which);
    let pressure=smoothstep(.182,.638,.317*bite+.383*flick+.419*lip);
    let kick=contact>7.5;
    let wound=select(1.,1.45,kick);
    let weld=.67+.421*pressure;
    let first=scribe(path,.041*weld*wound,.739*blur);
    let inside=scribe(path+.176,.023*wound,.821*blur);
    let outside=scribe(path-.204,.029*wound,.78*blur);
    let gouge=first+.624*inside+.714*outside;
    let bank=scribe(path-.069,.032*wound,.748*blur)+
      .693*scribe(path+.126,.026,.729*blur)+.371*scribe(path-.246,.017,.83*blur);
    let dragMark=scribe(rake,.179+.31*variance,.199+blur);
    let powder=dragMark*pow(saturate(.592*grain+.685*flick),1.62)*exp(-.754*age);
    let raw=step(.776,.481*bite+.654*grain)*scribe(path,.163+.132*flick,blur);
    let salt=select(vec3f(1.362,1.221,1.042),vec3f(1.486,.817,.519),contactRoof);
    let fibre=select(salt,vec3f(1.441,.872,.453),wood);
    let ridgeLight=fibre*max(.037*room,bounce)*(1.24+.818*lip);
    let shadowed=old.rgb*vec3f(.274,.219,.162)*(.472+.737*grain);
    let abrade=mix(old.rgb,ridgeLight,saturate(powder*.772+raw*.683+.697*dragMark*pressure));
    let slit=mix(abrade,shadowed,saturate(gouge*(.728+.613*pressure)));
    let wornLip=mix(slit,ridgeLight,saturate(bank*(.71+.77*lip)+.322*gouge*flick));
    let opacity=saturate(.469*powder+.364*raw+1.39*gouge+.918*bank+.517*dragMark*pressure);
    return vec4f(wornLip,min(.957,opacity*lift*select(1.428,1.63,kick)));
  }
  let lime=select(vec3f(1.136,1.039,.846),vec3f(1.363,.86,.416),wood);
  let fresh=lime*bounce*(1.132+grain*.567+.199*variance);
  let broken=mix(old.rgb,fresh,saturate((ridge+.39*worn+.634*snag+.391*ash)*rust));
  var exposedGroove=mix(broken,old.rgb*vec3f(.252,.204,.184),depth*(.894-.37*grain));
  if(wrist){
    // Two feet, three load-bearing claws on each. Keep a track stable
    // in metres through a reversal even when the fitted segment changes.
    // The toes spread as pressure rises and the center claw digs deeper.
    let sweep=record.along.xyz;
    let vertical=abs(sweep.y)>.824;
    let samplePoint=select(dot(record.face.xz,vec2f(-p.z,p.x)),p.y,vertical);
    let hand=select(1.,-1.,select(crosswise.y,dot(crosswise.xz,vec2f(-record.face.z,record.face.x)),vertical)<0.);
    let transverse=t*widthInv*hand;
    let shear=.036*sin(samplePoint*10.22)+.063*(variance-.5)+.068*(grain-.5);
    let fleck=hash(floor(surfacePoint*83.));
    let comb=transverse+shear;
    let load=saturate(.18+.8*record.along.w);
    let spread=.368+.132*load+.026*sin(samplePoint*5.43);
    let nearToe=abs(comb)-spread;
    let shoulder=.122+.067*load;
    let cutWidth=.034+.009*load+.017*dash;
    // Conserve energy across subpixel scratches. A solid dark furrow
    // paired with fresh lime stays legible across the motion filter.
    let soft=clamp(blur*.748,.018,.346);
    let foot=sign(comb);
    let facingUp=select(-1.,1.,dot(crosswise,f.sun.xyz)*hand>=0.);
    let crackle=1.-smoothstep(.734,.917,.437*grain+.493*fleck+.291*wear);
    let claw0=nearToe+.043*sin(7.34*samplePoint+.384*foot);
    let claw1=nearToe-shoulder+.038*sin(10.27*samplePoint);
    let claw2=nearToe+shoulder+.042*sin(6.94*samplePoint+foot*.712);
    let carve=scribe(claw0,cutWidth*1.29,soft)+.706*scribe(claw1,cutWidth,soft)+.733*scribe(claw2,cutWidth*.87,soft);
    let lightside=.089*foot*facingUp;
    let chisel=scribe(claw0-lightside,cutWidth*1.11,soft)+.737*scribe(claw1-lightside,cutWidth,soft)+.692*scribe(claw2-lightside,cutWidth,soft);
    let wristBand=scribe(nearToe,.173+.119*wear,.092+soft*.81);
    let freshCut=exp(-2.276*age);
    let chalk=select(vec3f(1.061,.959,.792),vec3f(1.173,.729,.389),wood);
    let scatter=max(min(.325,exposed*.36)+room*.051,bounce);
    let light=chalk*scatter*(1.76+.487*grain+.717*freshCut);
    let sharpened=old.rgb*vec3f(.232,.183,.151);
    let chalky=saturate((.871*chisel+.169*wristBand+.211*ash)*(.83+.22*variance));
    let deep=saturate(carve*(.924-.46*soft)*(.584+.473*crackle));
    let powder=saturate((.12+.31*freshCut)*wristBand*load+.093*ash+.059*worn);
    let line=mix(old.rgb,light,saturate((chalky+.36*powder)*rust));
    let leg=mix(line,sharpened,deep);
    // Space releases the load with a single broader chip at the heel.
    let heel=select(0.,1.-smoothstep(.13,.6,length(vec2f(x*widthInv*1.16,comb*1.71))+.194*grain),contact==2.);
    exposedGroove=mix(leg,mix(fresh*1.6,old.rgb*.18,variance),heel);
    // Lose pressure at a weathered joint, even on the return stroke.
    let gaps=.421+.579*smoothstep(.17,.67,.56*variance+.44*noise(surfacePoint*11.43+vec2f(17.1,3.4)));
    coverage=saturate(lift*gaps*(.882+.247*load)*(chisel+carve+.31*wristBand+.64*powder+heel));
  }
  if(contact==3.){
    // Trace through up to 31 mm of finish. A gaze along the face sees
    // the torn shoulder. The bottom appears only from a steeper angle.
    let dims=select(vec2f(1.,1.),vec2f(.616,1.68),wood);
    let q=vec2f(x,t)*widthInv*dims;
    let eye=unit(f.eye.xyz-p);
    let lean=vec2f(dot(record.along.xyz,eye),dot(crosswise,eye))*dims/max(.163,dot(eye,record.face.xyz));
    let incomingSun=vec2f(dot(record.along.xyz,f.sun.xyz),dot(crosswise,f.sun.xyz));
    let nl=saturate(dot(f.sun.xyz,record.face.xyz));
    let under=shellLoss(q,seed);
    var drop=0.;
    if(under>.001){
      var end=.126;
      for(var k=0;k<5;k++){
        let z=(drop+end)*.5;
        if(z<shellLoss(q-z*lean,seed)){drop=z;}
        else{end=z;}
      }
    }
    let tracePoint=q-drop*lean;
    let foot=max(.015,blur*.52);
    let dx=shellLoss(tracePoint+vec2f(foot,0.),seed)-shellLoss(tracePoint-vec2f(foot,0.),seed);
    let dy=shellLoss(tracePoint+vec2f(0.,foot),seed)-shellLoss(tracePoint-vec2f(0.,foot),seed);
    let slope=vec2f(dx,dy)*dims/(2.*foot);
    let slopeLength=length(slope);
    let fall=dot(incomingSun,slope);
    let exposedFace=saturate((nl+fall)*inverseSqrt(1.+dot(slope,slope)));
    let relief=under*(1.-smoothstep(.072,.284,blur));
    let sunOcclusion=1.-.791*smoothstep(.012,.053,drop-shellLoss(tracePoint+incomingSun*dims*.093,seed));
    // A few thin paths run out into the unbroken plaster. Only an open
    // fracture lets in a dark line. A loose chip has no luminous outline.
    let radius=length(q);
    let a=atan2(q.y,q.x+.00001);
    let ray=sin(3.*a+seed+.374*sin(6.*a+radius*4.)+.154*grain+.212*noise(surfacePoint*28.));
    let crack=scribe(ray*radius,.009+.024*variance,blur)*(1.-smoothstep(.46,1.17,radius));
    let scar=smoothstep(-.017,.046,relief+.013*(grain-.5))*smoothstep(.001,.012,under);
    let deep=smoothstep(.021,.085,drop);
    let rim=smoothstep(.21,.72,slopeLength);
    let chip=smoothstep(.664,.868,grain*.673+.418*wear)*scribe(radius-.454,.164,blur+.131);
    let attenuate=mix(.74,.428,deep)+.158*variance+.112*grain;
    let skyFill=.491+.424*room;
    let response=mix(skyFill,clamp((.28+exposedFace*sunOcclusion)/(.319+nl),.279,1.39),exposed);
    let ceramic=mix(old.rgb*vec3f(.801,.666,.53),bounce*vec3f(1.11,.923,.723),.349+.286*rim);
    let scraped=mix(ceramic,old.rgb*vec3f(1.07,.75,.481),select(0.,.672,wood));
    let cavity=scraped*(attenuate+.34*rim)*response;
    let piece=mix(old.rgb,cavity,saturate(scar+.75*chip));
    let veil=(.179+.138*grain)*ash+.071*rim*scar;
    let dry=mix(piece,fresh*.697,veil);
    exposedGroove=dry*(1.-saturate(.752*crack));
    coverage=saturate((1.14*scar+chip+crack+.398*ash)*lift);
  }
  return vec4f(exposedGroove,coverage);
}
`,{hypot:Ho,min:yn,max:U0,abs:Ja}=Math,M0=new Set(["wall","post","trestle","rail","bridge","trunk","stone","wood"]),Bs=40;function G0(e,o){return Kt(e)?e.at<=o&&e.at>o-38:e&&e.fixed&&!e.submerged&&e.y>.035&&e.at<=o&&e.at>o-38&&e.force>.052&&(e.kind==="strike"||e.kind==="wing"||e.kind==="scuff")&&M0.has(e.surface)&&(e.kind==="scuff"||e.closing>.74)&&Ja(e.ny)<.78}function sc(e,o,a,n,t,c,r,l,s,d,u,h,f,i,p,m,y){const x=Ho(s,d,u);if(!(x>.022&&x<4.7))return o;const v=o*16;return e[v]=a+s*.5,e[v+1]=n+d*.5,e[v+2]=t+u*.5,e[v+3]=x*.5,e[v+4]=c,e[v+5]=r,e[v+6]=l,e[v+7]=h,e[v+8]=s/x,e[v+9]=d/x,e[v+10]=u/x,e[v+11]=f,e[v+12]=i,e[v+13]=p,e[v+14]=m===-1?-1:m?1:0,e[v+15]=y,o+1}function B0(e,o,a){const n=o?.moments,t=o?.elapsed;if(!n?.length||!Number.isFinite(t))return 0;let c=0,r=null;for(let l=n.length-1;l>=0&&c<Bs;l--){const s=n[l];if(!G0(s,t))continue;const d=s.x,u=s.y,h=s.z;if(Ja(d-a.x)>42||Ja(h-a.z)>42||Ja(u-a.y)>36)continue;const f=Ho(s.nx,s.ny,s.nz);if(!(f>.71&&f<1.29)||!Number.isFinite(d+u+h+s.vx+s.vy+s.vz+s.force))continue;const i=s.nx/f,p=s.ny/f,m=s.nz/f,y=s.vx*i+s.vy*p+s.vz*m,x=s.vx-y*i,v=s.vy-y*p,g=s.vz-y*m,w=Ho(x,v,g),b=t-s.at,k=Kn(s),z=s.kind==="scuff",S=yn(1,(z?.19:.096)+yn(.8,s.force*.82)+yn(.14,w*.005))*(s.kind==="wing"?.758:1),q=s.talons&&!s.glaze?k+6:k,T=q>6?2*(s.tread??.074):k===3?.223+S*.105:k===2?.126+S*.064:.024+S*(z?.128:.121),C=(s.id??l)*97%193*.387,L=s.glaze?-1:s.wet;let A=!1;if(z&&ei(s,r)&&i*r.nx+p*r.ny+m*r.nz>.988){const j=r.x-d,P=r.y-u,F=r.z-h,B=Ho(j,P,F),R=i*j+p*P+m*F;if(B<3.86&&Ja(R)<.134&&x*j+v*P+g*F>.53*w*B){const G=yn(.052,s.behind??1/0,r.ahead??1/0)/U0(.12,B);c=sc(e,c,d-j*G,u-P*G,h-F*G,i,p,m,j*(1+G*2),P*(1+G*2),F*(1+G*2),T,S,C,b,L,q),A=!0}}if(!A){const j=yn(s.behind??1/0,k===3?T*.93:k===2?.31:z?.096:.161+.148*S),P=yn(s.ahead??1/0,k===3?j:k===2?.045:z?yn(1.57,b*w,.073*w):yn(.81,.113+.037*w,b*w+.035)),F=j+P,B=w>.17?x/w:m,R=w>.17?v/w:0,G=w>.17?g/w:-i;c=sc(e,c,d-B*j,u-R*j,h-G*j,i,p,m,B*F,R*F,G*F,T,S,C,b,L,q)}r=s}return c}async function I0(e,o,a,n){const t=GPUShaderStage.FRAGMENT,c=GPUShaderStage.VERTEX,r=e.layout("Contacted surfaces",[[c|t,"uniform"],[t,"depth"],[t,"uint"],[t,"float"]]),l=await e.shader("Lime and timber abrasions",a+R0.replace("RUB_CAPACITY",String(Bs))),s={color:{operation:"add",srcFactor:"src-alpha",dstFactor:"one-minus-src-alpha"},alpha:{operation:"add",srcFactor:"zero",dstFactor:"one"}},d=await n("Scored surfaces",l,e.pipelineLayout(o,r),"sweepBound","disturb",[{format:"rgba16float",blend:s}]),u=new Float32Array(16*Bs),h=e.buffer("Visible face marks",u.byteLength,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST);let f;return{setup(i){f=e.group("Collision material",r,[h,i.depth,i.facets,i.color])},mark(i,p,m,y,x){const v=x.abrasion!==0?B0(u,kc(e,m),y):0;e.info.faceMarks=v,v!==0&&(e.write(h,u.subarray(0,v*16)),i.setPipeline(d),i.setBindGroup(0,p),i.setBindGroup(1,f),i.draw(6,v))}}}const{max:ls,min:Xa,exp:cs,floor:fs,ceil:ds,sin:E0}=Math;function _0(e){const n=new Uint8Array(11796480);let t=0;function c(r,l,s,d,u,h=0,f=0){if(!Number.isFinite(r+l+s+d+h+f)||d<=0||u==="embers"||l>76||r>757||r<-757||s>757||s<-757)return;const i=ot(Math.imul(69317,Math.round(r*631.23))^Math.imul(5363,Math.round(s*505.09))),p=u==="steam",m=u==="vent"||u==="ridge",y=!p&&!m,x=.62+i()*.814,v=(p?10:y?18.2:21.8)*x,g=(.118+i()*.148)*(y?.866:1),w=(p?.464:y?.618:.823)*(.287+i()**2*1.188)*Xa(1.33,d/.424),b=(1.046+i()*.517)/x,k=i()*.462-.247,z=i()*6.28;t++;for(let S=ls(0,fs(l*.5));S<40;S++){const q=2*S+1-l;if(q<0||q>v*2.31)continue;const T=q/v,C=1-cs(-q/(p?2.7:5.58)),L=w*C*cs(-1.327*T*T);if(L<.009)continue;const A=q*b*(.614+.708*T),j=k*q+.119*q*E0(z+T*4.71),P=(r+h+.84*A-.518*j)*.25+384*.5-.5,F=(s+f+.518*A+.84*j)*.25+384*.5-.5,B=(2.37+q*g)*.25,R=ds(B*3),G=1/(B*B);for(let I=ls(1,fs(F)-R);I<=Xa(382,ds(F)+R);I++)for(let U=ls(1,fs(P)-R);U<=Xa(382,ds(P)+R);U++){const M=U-P,_=I-F,O=.84*M+.518*_,E=.84*_-.518*M,W=G*(.548*O*O+E*E);if(W>6.5)continue;const H=(U+384*(I+S*384))*2,D=249*L*cs(-W);n[H]=Xa(255,n[H]+Math.round(D*(p?.061:1))),n[H+1]=Xa(255,n[H+1]+Math.round(D*(p?1.13:.16+.52*T)))}}}for(const r of e?.smoke??[])c(...r);return{field:n,n:384,layers:40,sources:t}}function O0(e,o){const{device:a}=e,{field:n,n:t,layers:c,sources:r}=_0(o),l=a.createTexture({label:"Above the fires",size:[t,t,c],dimension:"3d",format:"rg8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});return a.queue.writeTexture({texture:l},n,{bytesPerRow:2*t,rowsPerImage:t},[t,t,c]),e.info.smokeColumn={sources:r,dimensions:[t,t,c],bytes:n.length},l}const D0=`// A second optical interface over the existing opaque radiance. The
// light solver has already cast the shadow, computed irradiance, included
// the object in the lake image and measured its unoccluded aperture.
// Trace what is reflected in the *other* direction, after the lake,
// people and boats are all visible to these rays.
@group(1) @binding(0) var eyeZ:texture_depth_2d;
@group(1) @binding(1) var energyMap:texture_2d<f32>;
@group(1) @binding(2) var facets:texture_2d<u32>;
@group(1) @binding(3) var pigment:texture_2d<u32>;
@group(1) @binding(4) var banks:texture_2d<f32>;
@group(1) @binding(5) var court:texture_2d<f32>;
@group(1) @binding(6) var traffic:texture_2d<f32>;
@group(1) @binding(7) var soft:sampler;
@group(1) @binding(8) var rooflines:texture_depth_2d;
@group(1) @binding(9) var coarse:sampler;
@group(1) @binding(10) var vaultDepth:texture_depth_2d;
@group(1) @binding(11) var<uniform> vaultView:mat4x4f;

// Recover the horizon of the luminous part of the sky around a point.
// A silhouette is a set of elevation intervals, rather than a shadow
// displaced by a constant radius. At the base of a pole or a heel the
// interval can cover the entire dome. At arm's length it shrinks rapidly.
// An open sector sees sky. A blocked one sees something closer.
// Integrate light radiated by that second surface as seen through the
// cloud-facing depth image. Decode back into the world coordinate
// frame and test parallax against the eye before borrowing its colour.
struct WindowLight {
  access:vec2f, flux:vec3f
}
fn visiblePatch(p:vec3f,d:vec3f)->vec3f{
  let proj=f.clip*vec4f(p+d,1.);
  if(proj.w<.119){return vec3f(0.);}
  let uv=ndcToUv(proj.xy/proj.w);
  if(any(abs(uv-.5)>vec2f(.497))){return vec3f(0.);}
  let at=vec2i(uv*f.screen.xy);
  let range=viewDepth(textureLoad(eyeZ,at,0));
  let tolerance=.062+min(.259,.0063*range);
  let test=1.-smoothstep(.011,tolerance,abs(range-proj.w));
  if(test<.01){return vec3f(0.);}
  let axis=fromOct(textureLoad(facets,at,0).y,8u);
  let incidence=saturate(.27-dot(axis,unit(d)));
  let source=textureLoad(energyMap,at,0).rgb;
  let attenuation=test*incidence/(1.+.671*dot(source,luminance));
  return source*attenuation;
}
fn vaultVisibility(p:vec3f,ng:vec3f,pixel:vec2f)->WindowLight{
  let none=WindowLight(vec2f(1.,0.),vec3f(0.));
  if(f.focus.w<.5||f.focus.y>77.55||f.focus.y<-.03){return none;}
  let clip=vaultView*vec4f(p,1.);
  let taper=(1.-smoothstep(.63,.951,max(abs(clip.x),abs(clip.y))))*(1.-smoothstep(57.,77.,f.focus.y));
  if(taper<.01){return none;}
  let dim=f32(textureDimensions(vaultDepth).x);
  let center=ndcToUv(clip.xy)*dim;
  let across=vec3f(vaultView[0].x,vaultView[1].x,vaultView[2].x)*22.;
  let down=vec3f(vaultView[0].y,vaultView[1].y,vaultView[2].y)*(-22.);
  let pole=vec3f(vaultView[0].z,vaultView[1].z,vaultView[2].z)*(-208.);
  let fit=vec2f(dot(ng,across),dot(ng,down));
  let front=dot(ng,pole);
  let pitch=44./dim;
  // A texel in this field cannot obscure a point farther away
  // than the reconstruction kernel along the projection axis.
  if(clip.z<-.006||clip.z>1.03){return none;}
  let phase=fract(ig(pixel)+.381966*(f.sun.w%8.));
  let a=.997*phase;
  var dir=vec2f(cos(a),sin(a));
  let turn=mat2x2f(.5,.8660254,-.8660254,.5);
  let spans=vec4f(.049,.156,.491,1.43);
  let rotation=vec4f(.38,.13,.27,.36);
  var occupied=.0;
  var flux=vec3f(0.);
  for(var j=0u;j<6u;j++){
    let jitter=fract(.293*phase+.2741*f32(j))-.5;
    let lengths=spans*(1.+1.27*jitter*rotation);
    var blocked=.0;
    var winner=vec3f(0.);
    for(var k=0u;k<4u;k++){
      let tile=floor(center+dir*lengths[k]/pitch);
      let sample=textureLoad(vaultDepth,vec2i(tile),0);
      let h=(clip.z-sample)*208.;
      let offset=(tile+.5-center)*pitch;
      let d2=dot(offset,offset)+h*h;
      let invR=inverseSqrt(d2+.0005);
      let towards=h*invR;
      let slope=(front*h+dot(offset,fit)-.016)*invR;
      let receive=smoothstep(.057,.637,slope);
      let covers=smoothstep(-.19,.872,towards);
      let near=1.-smoothstep(1.13,5.7,sqrt(d2));
      // Discard a distant wall seen right over the point, if no
      // neighbouring texel confirms that it covers any solid angle.
      let support=mix(.4,1.,smoothstep(.031,.388,dot(offset,offset)*invR*invR)+.0);
      let wide=(.39+.61*support)*near;
      let solid=covers*receive*wide;
      winner=select(winner,vec3f(offset,h),solid>blocked);
      blocked=max(blocked,solid);
    }
    if(blocked>.069){
      let d=across*winner.x+down*winner.y+pole*winner.z;
      flux+=blocked*visiblePatch(p,d);
    }
    occupied+=blocked;
    dir=turn*dir;
  }
  return WindowLight(vec2f(saturate(1.-.1666667*occupied),taper),flux*(taper/6.));
}

// Reflections sweep onto and off the image during a turn. Use the city's
// vertical depth field in world coordinates to recover the missing skyline.
// Use fractional coverage in the lobe, including along the skyline, so a
// single roof texel cannot flash in a moving image.
fn visibleLobe(p:vec3f,r:vec3f,a:f32)->f32{
  let size=vec2f(textureDimensions(rooflines));
  let field=p.xz/1536.+.5;
  let span=.5+a*2.71;
  var visible=1.;
  var d=1.161;
  for(var j=0u;j<10u;j++){
    let uv=field+r.xz*(d/1536.);
    let centre=fract(uv*size-.5);
    let z=textureGather(rooflines,coarse,uv);
    let height=112.-z*128.;
    let distance=p.y+r.y*d-height+.319+.083*d;
    let v=smoothstep(vec4f(-span-.14*d*a),vec4f(span+.649*d*a),distance);
    let light=mix(mix(v.w,v.z,centre.x),mix(v.x,v.y,centre.x),centre.y);
    visible=min(visible,mix(1.,light,smoothstep(.807,2.417,d)));
    d*=1.529;
  }
  return visible;
}

// Reconstruct how far the roof continues *outward* in front of
// the receiver, projected into its normal plane. A normal offset alone
// cannot tell the inside of an arcade from the sun-facing parapet above
// it. Integrate four strips of the roof field. Each represents a band of
// the sky above the doorway. Cross-fade the four neighbouring depth tests
// in visibility, so a narrow parapet does not turn into a tall ramp.
fn overhang(p:vec3f,n:vec3f)->f32{
  let axis=n.xz*inverseSqrt(.017+dot(n.xz,n.xz));
  let uv=p.xz/1536.+.5;
  let dim=vec2f(textureDimensions(rooflines));
  var blocked=.0;
  for(var k=0u;k<4u;k++){
    let distance=array<f32,4>(.573,1.297,2.347,3.931)[k];
    let test=uv+axis*(distance/1536.);
    let c=fract(test*dim-.5);
    let h=112.-textureGather(rooflines,coarse,test)*128.-p.y;
    let vis=smoothstep(vec4f(.176),vec4f(.96),h/(.83+distance));
    let trend=mix(mix(vis.w,vis.z,c.x),mix(vis.x,vis.y,c.x),c.y);
    blocked+=trend*array<f32,4>(.164,.323,.312,.201)[k];
  }
  return blocked;
}
fn fromOct(j:u32,bits:u32)->vec3f{
  let mask=(1u<<bits)-1u;
  let q=vec2f(vec2u(j,j>>bits)&vec2u(mask))*(2./f32(mask))-1.;
  let z=1.-abs(q.x)-abs(q.y);
  let t=(1.-abs(q.yx))*select(vec2f(-1.),vec2f(1.),q>=vec2f(0.));
  return unit(vec3f(select(t,q,z>=0.),z));
}
fn behind(q:vec4f)->f32{
  let uv=ndcToUv(q.xy/q.w);
  let pos=vec2i(uv*f.screen.xy);
  return q.w-viewDepth(textureLoad(eyeZ,pos,0));
}
// Trace in homogeneous coordinates. Refine a crossing of the front
// depth but reject the space below the light layer or behind a body.
// Increase the cone width with roughness, path length and magnification.
fn returnRay(p:vec3f,n:vec3f,r:vec3f,a:f32,foot:f32,phase:f32)->vec4f{
  let origin=f.clip*vec4f(p+n*(.018+.97*foot),1.);
  let step=f.clip*vec4f(r,0.);
  var t=.019+1.7*foot;
  var stride=.041+3.11*foot;
  var previous=.0;
  let start=ndcToUv(origin.xy/origin.w);
  let rayLimit=22.-13.*a;
  for(var i=0u;i<20u;i++){
    t+=stride*(.874+.251*phase);
    let test=origin+step*t;
    if(test.w<.12||t>rayLimit){break;}
    let uv=ndcToUv(test.xy/test.w);
    if(any(abs(uv-.5)>vec2f(.499))){break;}
    let diff=behind(test);
    if(diff>0.&&previous<.023){
      var low=t-stride;
      var high=t;
      for(var j=0u;j<4u;j++){
        let mid=.5*(low+high);
        if(behind(origin+step*mid)>.0){high=mid;}else{low=mid;}
      }
      let plane=origin+step*high;
      let residual=behind(plane);
      let tol=.039+.047*high+foot*4.;
      if(residual<tol*1.67&&high>.03){
        let at=ndcToUv(plane.xy/plane.w);
        let path=length((at-start)*f.screen.xy);
        let border=1.-smoothstep(.418,.497,max(abs(at.x-.5),abs(at.y-.5)));
        let w=(1.-smoothstep(.21*tol,1.67*tol,residual))*border*
             (1.-smoothstep(.518,1.,high/rayLimit))*smoothstep(1.1,6.3,path);
        if(w<.024){break;}
        let cone=clamp(.461*a*high*f.optic.x/plane.w,.38,11.3);
        let rad=cone/f.screen.xy;
        let alt=rad*vec2f(-.753,1.);
        let o=textureSampleLevel(energyMap,soft,at,0.).rgb;
        let mean=(textureSampleLevel(energyMap,soft,at+rad,0.).rgb+
                  textureSampleLevel(energyMap,soft,at-rad,0.).rgb+
                  textureSampleLevel(energyMap,soft,at+alt,0.).rgb+
                  textureSampleLevel(energyMap,soft,at-alt,0.).rgb)*.25;
        return vec4f(min(vec3f(8.),mix(o,mean,.703)),w);
      }
    }
    stride*=1.257;
    previous=diff;
  }
  return vec4f(0.);
}
// The incident field is chromatic. Wet stone sees the vault or a lit
// parapet. A downward facing surface sees the colour of its courtyard.
// Direct solar power is reserved for the distribution of microfacets.
fn ambientRay(r:vec3f,access:f32,up:f32,q:vec3f,vault:f32,level:f32)->vec3f{
  let ray=reflectedDome(r,level);
  let relief=up*(.192+.808*smoothstep(.064,.849,access));
  let horizon=vec3f(.096,.183,.297)*access;
  let sand=vec3f(.143,.083,.052)*(.536+.861*vault);
  let ground=mix(sand,horizon,.38+.27*r.y)+q*.359;
  return mix(ground,ray,relief);
}
fn lightLobe(n:vec3f,v:vec3f,roughSq:f32,f0:f32)->f32{
  let h=unit(f.sun.xyz+v);
  let nl=saturate(dot(n,f.sun.xyz));let nv=max(.034,dot(n,v));
  let nh=saturate(dot(n,h));
  let vh=saturate(dot(v,h));
  let a=roughSq*roughSq+.000031;
  let den=max(.00001,square(nh)*(a-1.)+1.);
  let D=a/(PI*den*den);
  let G=.5/max(.0001,nl*sqrt(nv*nv*(1.-a)+a)+nv*sqrt(nl*nl*(1.-a)+a));
  let F=mix(f0,1.,pow5(1.-vh));
  return D*G*F*nl;
}

@fragment fn glaze(v:Screen)->@location(0) vec4f{
  let pix=vec2i(v.h.xy);
  let input=textureLoad(energyMap,pix,0);
  let data=textureLoad(facets,pix,0);
  if(data.x==0u||abs(input.a-.61)<.003||abs(input.a-.928)<.003||
      f.shallows.y<=.0||f.nearby.w!=0.||f.eye.y<-.031){return input;}
  let id=(data.x>>24u)-1u;
  let z=textureLoad(eyeZ,pix,0);
  let p=projectBack(v.uv,z);
  if(p.y<.015){return input;}
  let toward=f.eye.xyz-p;
  let d=length(toward);let view=toward/d;let footprint=d/f.optic.x;
  if(d>=577.){return input;}
  let ng=fromOct(data.y,8u);
  let micro=fromOct(data.x,12u);
  let rough=f32((data.y>>16u)&31u)/31.;
  let sun=f32((data.y>>21u)&63u)/63.;
  let access=f32(data.y>>27u)/31.;
  // Survey assets encode their actual material above index 70.
  // A field should scatter the sky through grass tips, not hold a film
  // of water like marble. Timber, wool and leaf use their own responses.
  let districtStone=(id>=71u&&id<=74u)||id==79u||id==85u||id==86u||id==93u||
     id==98u||id==99u||(id>=102u&&id<=106u)||id==111u||id==113u||id==114u;
  let mineral=(id<=3u||id==6u||id==8u||id==11u||id==12u||id==13u||id==14u||
               id==27u||id==29u||id==32u||(id>=41u&&id<=46u)||id==60u||id==62u||id==63u||(id>=67u&&id<71u)||districtStone);
  let plant=id==81u||id==123u||id==16u||canopyMaterial(id)||id==15u||id==50u||id==7u||id==28u;
  let pot=id==47u||id==53u||id==54u||id==49u;
  let flesh=id==82u||(id>=17u&&id<=20u);
  let fibre=id==80u||id==90u||id==91u||id==10u||id==23u||id==51u||id==66u||id==61u;
  let glint=id==21u||id==52u;
  let hull=id==75u||id==109u||id==100u||id==55u||id==4u||id==24u;
  let straw=id==5u||id==48u;
  if(!(plant||mineral||pot||flesh||fibre||hull||glint||straw)){return input;}
  // Venice is a dry, clear evening: Cycles coppi (Tetti) are matte clay with sky sheen only on near crowns
  // at grazing view. The wet film made shaded roofs read as grey-blue slate from altitude.
  if(lagoonEdition&&(id==74u||id==111u)){return input;}
  let high=f.sun.y>.6;
  let daylight=sunThroughCloud(p);
  let close=1.-smoothstep(19.,72.,d);
  let fade=f.shallows.y*(1.-smoothstep(359.,577.,d))*smoothstep(.015,.13,p.y);
  let s=p.xz+vec2f(.873,-.619)*p.y;
  let chip=noise(s*2.77);
  let mottle=noise(s*.341+.235*chip);
  let moisture=noise(s*.093+mottle*.613);
  // Time spent in sunlight is advected with the rain-bearing air.
  // Shade raises retention, low pressure at the waterside slows loss.
  let history=lastSun(p);
  let reach=saturate(.12+.52*sun+.36*access);
  let evaporation=reach*(.348*history.x+.652*history.w);
  let sheltered=.371*history.z+.629*history.y;
  let cool=saturate(1.-evaporation+.43*(sheltered-.513));
  let retention=.37*moisture+.427*mottle+.203*chip+.273*(cool-.556);
  let normalVariance=saturate((1.-dot(ng,micro))*5.3);
  let loam=textureSampleLevel(court,soft,p.xz/1536.+.5,0.).xy;
  var stain=.0;
  var coat=.0;
  var film=.0;
  var polish=.40;
  var f0=.024;
  var tint=vec3f(1.);
  var slope=.613;
  let plane=saturate(ng.y);
  let wetHeight=1.-smoothstep(1.83,3.28,p.y);
  let water=textureSampleLevel(banks,soft,p.xz/6144.+.5,0.).xy;
  let shore=1.-smoothstep(.105,.943,-water.x*15.+1.);
  let perpendicular=1.-smoothstep(.1,.94,plane);
  if(mineral){
    let lane=textureSampleLevel(traffic,soft,p.xz/1408.+.5,0.);
    let paths=wetHeight*saturate(.13+lane.z*1.87+.711*lane.w-.73*lane.y);
    // Reflecting pools gather toward the lake and at low spots on flat
    // roofs. Small scale relief and scored joints break the reflected
    // image. The shaded low course stays dark long after the sun rises.
    let crown=smoothstep(.587,.948,plane);
    let chips=mix(.412,chip,1.-smoothstep(.056,.47,footprint));
    let speckle=noise(s*11.09+.673*chips);
    let pits=(speckle-.5)*.156*(1.-smoothstep(.016,.124,footprint));
    // Fill wheel-free footpaths in shallow basins. A broad wet
    // perimeter reaches beyond the shiny standing water. Roofs
    // exposed to the sky retain only the last pools in their hollows.
    let roof=select(.0,1.,id==62u||id==63u);
    let basin=noise(spin(s,.483)*vec2f(.223,.433)+vec2f(.347,.632)*(chip+moisture));
    let runoff=(basin-.537)*(.68+.16*roof)+.19*(mottle-.5);
    let openAir=smoothstep(.117,.532,access+.371*sun);
    let saturation=retention-select(0.,.124-.071*shore*wetHeight,districtStone)+.149*shore*wetHeight+.063*paths+.106*(.632-rough)
                  +.071*(.58-loam.x)*wetHeight+pits+select(.023,.012,high)
                  +crown*(runoff+.058*openAir-.17*(1.-openAir));
    let damp=smoothstep(.288,.722,saturation);
    let pooled=smoothstep(.645,.784,saturation-.137*normalVariance)*crown*openAir;
    let wick=(.193+shore*.703)*perpendicular*(1.-smoothstep(1.21,2.86,p.y+.609*chip));
    let condensation=.617*perpendicular*smoothstep(.301,.87,saturation);
    let rain=saturate(wick+condensation+.973*crown*damp);
    let pore=select(.941,.672,id==6u||id==29u||id==43u||id==44u);
    film=pooled*pore;
    stain=saturate(1.08*rain+.133*film);
    // Wick moisture changes the pigment long after the free surface
    // has drained. Only a continuous layer gives a wet reflection.
    // The upper faces can pool water. On vertical stone only the
    // waterline, pits and fresh splash still carry a complete layer.
    let strand=p.y+.243*(speckle-.5)+.146*(chips-.5);
    let splash=shore*(1.-smoothstep(.166,.864,strand));
    let openPore=smoothstep(.163,.7,rough);
    // A few exposed mineral grains break the water film. The
    // smooth glints remain confined to narrow runnels at the base,
    // and a second, rougher lobe escapes from the saturated stone.
    let rise=shore*(1.-smoothstep(1.611,2.86,strand));
    let flow=.309*chips+.173*mottle+.518*speckle-.21*normalVariance;
    let bead=smoothstep(.49,.647,flow);
    let beads=.083+(.204+.349*bead)*rise;
    let free=mix(1.,max(beads,splash),perpendicular*openPore);
    let skin=rain*free;
    coat=(.046+.535*skin*skin+.521*film)*pore;
    polish=mix(.533,.269,skin)-.142*film+.049*normalVariance;
    slope=mix(.92,.71,stain)*(1.-.965*film);
    f0=mix(.043,.0204,saturate(.73*skin+.27*stain));
  }else if(hull||straw){
    let wet=saturate((.167+.692*shore)*wetHeight+retention*.51+.113*(cool-.519));
    let adze=select(select(.737,.371,id==55u),.449,straw);
    stain=wet*adze;
    let structural=select(1.,.0,id==55u);
    let grain=(.127+.627*smoothstep(.162,.794,rough))*structural*perpendicular;
    let drain=grain*smoothstep(.178,.976,p.y+.347*(chip-.5));
    let skin=wet*(1.-drain);
    coat=adze*(.284+.756*skin)*(1.-.689*drain);
    polish=.426-.211*skin+.117*drain;
    slope=.941-.363*wet;
  }else if(plant){
    let young=(1.-smoothstep(.42,.811,rough));
    // The dry lamina already reflects in the light pass. Extra
    // specular here comes from moisture lodging on the upper face.
    let leaf=id==81u||id==123u||id==16u||canopyMaterial(id);
    let settled=smoothstep(.386,.88,retention+.184*ng.y);
    coat=(.228+.472*young+.127*retention)*select(1.,.14+.927*settled,leaf);
    polish=.489-.156*young-.086*settled;slope=.78;
    f0=.034;
    tint=vec3f(.934,1.029,.847);
  }else if(flesh){
    coat=.246;polish=.477-.173*(1.-rough);slope=.77;
    f0=.028;
  }else if(pot){
    coat=.317;polish=.216+.213*rough;slope=.693;
    f0=.037;
  }else if(fibre||glint){
    coat=select(.153,.281,glint);polish=select(.621,.36,glint);slope=.9;
    f0=.039;
  }
  // Broaden unresolved highlights while conserving their integrated
  // flux. The microscopic slope matters only where the top layer follows
  // it. A continuous puddle has its own normals, independent of the rock.
  let microSpread=normalVariance*slope*slope*(1.-film);
  let spread=mix(.007,.067,smoothstep(.004,.121,footprint))*microSpread;
  let roughSq=max(.012,polish*polish+spread+.024*smoothstep(.071,.58,footprint));
  var N=unit(mix(ng,micro,slope));
  if(film>.013){
    let wave=s*7.2+vec2f(.731,-.446)*f.eye.w;
    let tilt=vec2f(noise(wave),noise(wave*1.522+.741))-.5;
    N=unit(N+vec3f(tilt.x,0.,tilt.y)*(.046*film));
  }
  let nv=clamp(dot(N,view),.001,1.);
  let r=reflect(-view,N);
  let cone=.076+roughSq*1.1;
  let up=smoothstep(-cone,.067+cone,r.y);
  let albedo=unpack4x8unorm(textureLoad(pigment,pix,0).x);
  var entrance=up;
  if(up>.003&&r.y<.87&&coat>.058&&p.y<72.&&footprint<.55){
    let sky=visibleLobe(p,r,roughSq);
    let local=1.-smoothstep(.365,.55,footprint);
    entrance*=mix(1.,.124+.876*sky,local);
  }
  let environment=ambientRay(r,access,entrance,input.rgb,daylight,roughSq);
  var reflected=environment;
  if(close>.0&&coat>.184&&roughSq<.293&&dot(r,ng)>.011&&f.focus.w>.5){
    let phase=ig(v.h.xy);
    let hit=returnRay(p,ng,r,roughSq,footprint,phase);
    let trust=hit.w*close*(1.-smoothstep(.096,.299,roughSq));
    reflected=mix(environment,hit.rgb,trust);
  }
  let fresnel=mix(f0,1.,pow5(1.-nv));
  let visibility=1.-smoothstep(.22,.92,roughSq);
  let geometry=nv/(nv+.519*roughSq);
  let alreadyWet=id==55u;
  let gain=fade*coat*select(1.,.773,alreadyWet);
  let spec=gain*geometry*fresnel*visibility;
  let beam=lightLobe(N,view,roughSq,f0);
  let solar=sunSpectrum()*(sun*f.params.y*gain*beam/(1.+beam*.334));
  // Index matching removes the white pore scatter in damp stone.
  // A longer path through the grains gives the deeper tint.
  let pigmentDepth=clamp(vec3f(.921)-albedo.rgb,vec3f(.158),vec3f(.847));
  let vault=vaultVisibility(p,ng,v.h.xy);
  let disk=vault.access;
  let key=unit(vec3f(.571,1.,.444));
  let towardVault=dot(N,key);
  let softLight=saturate(.271+.729*towardVault);
  let skyAmount=.25+.75*albedo.w;
  let open=disk.x;
  let shade=max(.0,1.-open);
  let cosine=saturate(.52+.762*dot(ng,key));
  let strength=saturate(disk.y*skyAmount*(.379+.621*cosine));
  // Contact closes the blue sky before it closes the warm light
  // scattered by the floor. The disc itself can be a broad highlight
  // even well inside a building's direct solar shadow.
  // The sky disc can only hide the diffuse portion coming through
  // this aperture. It cannot occult the direct sun again or remove
  // the reflected light already integrated inside the enclosure.
  let skyShare=saturate(albedo.w*(.182+.679*access));
  let covered=exp(-vec3f(1.81,2.01,2.38)*strength*shade);
  var cover=mix(vec3f(1.),covered,skyShare);
  let side=1.-smoothstep(.09,.68,abs(ng.y));
  let beamHeight=smoothstep(1.33,2.75,p.y)*(1.-smoothstep(11.,27.,p.y));
  let nearZone=1.-smoothstep(73.,159.,d);
  let diffuseWeight=side*nearZone*beamHeight*albedo.w;
  if(diffuseWeight>.014&&(mineral||hull||fibre)){
    let hood=overhang(p,ng);
    // The fine sky estimate already represents deep recesses. Remove
    // only the light still arriving through each occluded sky strip.
    let strip=smoothstep(.053,.638,hood)*diffuseWeight*smoothstep(.021,.248,access);
    let separation=select(.447,.829,mineral);
    cover*=1.-strip*separation*vec3f(.941,1.,1.023);
  }
  let upward=saturate(.118+.609*ng.y+.296*access);
  let openColour=skyLobe(stormCoordinate(p.xz),1.).rgb*vec3f(.614,.883,1.23);
  let albedo2=albedo.rgb*albedo.rgb;
  let reflectedCloud=pow(saturate(dot(r,key)),mix(12.,3.13,roughSq));
  let veil=1.-smoothstep(.11,.937,sun);
  // Skylight from this direction is already integrated in the
  // diffuse light field. Only the directional excess over that mean
  // appears as a second, broad sky lobe. Do not apply the entire
  // hemisphere once more when the sun enters a cloud.
  let axial=throughWindow(key,.379);
  let excess=max(vec3f(0.),axial-.837*openColour);
  let cloudLight=excess*(.057+.449*veil)*disk.y*open*open;
  let rim=reflectedCloud*gain*fresnel*(.743+.317*upward);
  let diffuseReturn=cloudLight*albedo2*(.432*softLight*skyAmount*upward);
  // The broad field has already counted some of this exchange.
  // Limit the new return to the exposed area taken out of the sky
  // response and keep the Fresnel attenuation on the receiving side.
  let pigmentLight=albedo2*vault.flux;
  let correction=pigmentLight*skyShare*(.431+.271*shade);
  let additional=diffuseReturn+cloudLight*rim+correction;
  // Capillary moisture is already present in the measured stone.
  // Beer attenuation only applies to the additional rain layer. Its
  // depth tends to zero on a dry mineral and rises inside the pools.
  let depth=select(stain,stain*(.239+.617*film+.247*(1.-rough)),mineral);
  // A wet pore absorbs light along the path through the stone.
  // Where water has drained, the same path encounters air and
  // returns more diffuse light, particularly on the chalky face.
  let drained=select(.0,perpendicular*shore*wetHeight*
     smoothstep(.158,.772,p.y)*(1.-saturate(1.613*coat)),mineral);
  let column=depth*fade*(1.-.614*drained);
  let body=(input.rgb*cover+additional)*exp(-column*(.229+pigmentDepth*.494))*(1.-.844*spec);
  let lit=body+tint*(reflected*spec*1.237*cover+solar);
  return vec4f(max(vec3f(0.),lit),input.a);
}
`,W0=`fn skyline(skyPath:vec4f,rayEnd:f32,uvw:vec3f)->vec4f{
  var vapourPath=skyPath;
  // Shallow lines of sight pass through several kilometres of vapour
  // above the barrier islands. Approximate the second scattering lobe
  // along the stratum. Sample radiance in air at this depth only.
  // Rooftops, spires and islands retain their actual depth and detail.
  if(rayEnd>1273.&&f.eye.y>9.&&f.eye.y<616.){
    let direction=unit(projectBack(uvw.xy,.013)-f.eye.xyz);
    let grazing=1.-smoothstep(.023,.201,abs(direction.y-.016));
    let lifted=smoothstep(9.,29.,f.eye.y)*(1.-smoothstep(219.,616.,f.eye.y));
    let cloud=smoothstep(1273.,3892.,rayEnd)*grazing*lifted;
    let delta=vec3f(.0093,.00037,0.);
    let lateral=(textureSampleLevel(medium,linearSampler,uvw-delta*.65,0.)
                +textureSampleLevel(medium,linearSampler,uvw+delta*.65,0.)
                +textureSampleLevel(medium,linearSampler,uvw+delta*1.638,0.)
                +textureSampleLevel(medium,linearSampler,uvw-delta*1.638,0.)
                +textureSampleLevel(medium,linearSampler,uvw+delta*2.713,0.)
                +textureSampleLevel(medium,linearSampler,uvw-delta*2.713,0.))/6.;
    vapourPath=mix(skyPath,lateral,.816*cloud);
  }
  return vapourPath;
}
`,ic=`struct SunMeter {iris:vec4f,disc:vec4f}
@group(1) @binding(9) var calibration:texture_3d<f32>;
// Measurements of a synthetic spectrum in the reference camera. The
// centres of the 40 cells span sixteen stops of scene-linear radiance.
// Texture interpolation occurs in log-exposure space on all three axes.
fn recordedLight(light:vec3f)->vec3f{
  let shift=vec3f(1./1024.);
  let p=saturate((log2(light+shift)+10.)/16.);
  return textureSampleLevel(calibration,smoothTex,(39.*p+.5)/40.,0.).rgb;
}
@group(1) @binding(0) var linearFrame:texture_2d<f32>;
@group(1) @binding(1) var velocity:texture_2d<f32>;
@group(1) @binding(2) var smoothTex:sampler;
@group(1) @binding(3) var<storage,read> sensor:SunMeter;
@group(1) @binding(4) var tight:texture_2d<f32>;
@group(1) @binding(5) var mediumWide:texture_2d<f32>;
@group(1) @binding(6) var wide:texture_2d<f32>;
@group(1) @binding(7) var broad:texture_2d<f32>;
@group(1) @binding(8) var surfaceLevel:texture_3d<f32>;
// Adhesion at a moving contact line leaves a meniscus, then rivulets,
// then a few decaying lenses on the outside of the glass. Sample the
// real linear image behind them before veiling glare and exposure.
fn dropletImage(uv:vec2f,slant:vec2f,blur:f32)->vec3f{
  let shift=vec2f(f.screen.y/f.screen.x,1.)*slant;
  let at=clamp(uv+shift,vec2f(.0001),vec2f(.9999));
  let q=vec2f(.674,.738)*blur;
  let c=textureSampleLevel(linearFrame,smoothTex,at,0.).rgb;
  let r=textureSampleLevel(linearFrame,smoothTex,at+q+shift*.026,0.).rgb;
  let b=textureSampleLevel(linearFrame,smoothTex,at-q-shift*.026,0.).rgb;
  let diffuse=textureSampleLevel(tight,smoothTex,at,0.).rgb;
  return mix((c*2.+r+b+vec3f(r.r,c.g,b.b))*.2,diffuse,saturate(blur*142.));
}
// The height of a moving film and its two partial derivatives. Carry
// the slope through the same interpolation as the surface so its lens
// can reverse a reflection as a bead draws down into a thread.
fn wetSlope(p:vec2f)->vec3f{
  let i=floor(p);
  let k=fract(p);
  let u=k*k*(3.-2.*k);
  let du=6.*k*(1.-k);
  let a=hash(i);let b=hash(i+vec2f(1.,0.));
  let c=hash(i+vec2f(0.,1.));let d=hash(i+1.);
  let x=mix(a,b,u.x);let y=mix(c,d,u.x);
  return vec3f(mix(x,y,u.y),du*vec2f(mix(b-a,d-c,u.y),y-x));
}
// A pin line holds the trailing end of a drop while its centre falls.
// The compressed upper meniscus casts a thin shadow. The bright caustic
// at the foot samples the sky and scene above that particular drop.
fn filmBead(p:vec2f,scale:f32,age:f32)->vec4f{
  // Stagger paths across and down the glass. Variable slip speed
  // lets larger beads drag past pinning sites on their neighbours.
  let x=p.x*scale+.093*p.y;
  let slip=hash(vec2f(floor(x)+23.,23.41*scale));
  let grid=vec2f(x,p.y*scale-slip*(.927+.367*age*age*scale));
  let cell=floor(grid);
  let seed=hash(cell+47.);
  let place=vec2f(hash(cell.yx-67.),hash(cell-48.));
  let point=fract(grid)-.5-vec2f(.486,.358)*(place-.5);
  let size=hash(cell.yx+131.);
  let radius=(.044+.127*size*size)*max(.16,1.-age*(.41+.623*seed));
  let q=point/radius;
  let shear=(place.x-.5)*.35;
  let tip=saturate(-q.y);
  let belly=vec2f(q.x*(1.+tip*tip*.52)+q.y*(shear+.084*tip),q.y*(.863-.224*size+.193*age));
  let d=dot(belly,belly);
  let rim=smoothstep(.044,.858,d);
  let cover=(1.-smoothstep(.194,1.186,d))*smoothstep(.325+.718*age,.617+.784*age,seed);
  let lens=-belly*(.39+.61*rim)*cover;
  return vec4f(lens,cover,rim*cover*belly.y);
}
// Wet the housing only where the ballistic spray crosses the moving eye.
// Pinned beads drift slowly under gravity and the slipstream. The local
// light is sampled from the *current* untonemapped image under each one.
fn straysOnGlass(uv:vec2f,source:vec3f)->vec3f{
  let age=f.embers.y;
  let amount=f.embers.z;
  let t=min(age,.59);
  let fade=(1.-smoothstep(.148,.567,t))*smoothstep(-.006,.039,t);
  let aspect=f.screen.x/f.screen.y;
  let centre=(uv-.5)*vec2f(aspect,1.);
  let towardEdge=smoothstep(.037,.486,length(centre));
  let seed=f.embers.w;
  let up=f.clip*vec4f(0.,1.,0.,0.);
  let fall=unit(vec3f(-up.x*aspect,.141+up.y,.023)).xy;
  let q=centre*(1.-.109*t)+vec2f(.413*cos(seed),.473*sin(seed))-.179*t*t*fall;
  let coarse=filmBead(q,5.38,t*.91);
  let mist=filmBead(q*1.037+vec2f(.379,.229),13.17,t*1.15);
  let beads=coarse+.826*mist;
  let cover=saturate(beads.z)*fade*amount*(.138+.751*towardEdge);
  if(cover<.002){return source;}
  let shift=.104*beads.xy;
  let spot=dropletImage(uv,shift,.0028+.0094*beads.z);
  let sunward=textureSampleLevel(mediumWide,smoothTex,uv-.107*fall+shift*.91,0.).rgb;
  let edge=length(beads.xy);
  let glow=.071+max(0.,.49*beads.w)+.107*edge;
  let light=spot*(.918-.187*edge)+glow*sunward;
  return mix(source,light,cover);
}
fn onGlass(uv:vec2f,source:vec3f)->vec3f{
  let ray=unit(projectBack(uv,.013)-f.eye.xyz);
  let height=portDistance(surfaceLevel,smoothTex,ray);
  let abeam=1.-smoothstep(.0,.0185,abs(height));
  var result=source;
  if(abeam>.001){
    // The contact is fixed to the local wave on the curved housing.
    // Collimate the glint along it and turn the refraction at its lip.
    let q=(f.focus.xyz+PORT_RADIUS*ray).xz;
    // On a bank the lens normal follows the surface, not the rows
    // of the display. The broad slope gives the contact line its
    // orientation. Smaller ripples change the width of the reflection.
    let scale=vec2f(f.screen.y/f.screen.x,1.);
    let x=unit(projectBack(uv+vec2f(.009*scale.x,0.),.013)-f.eye.xyz);
    let y=unit(projectBack(uv+vec2f(.0,.009),.013)-f.eye.xyz);
    let gradient=vec2f(portDistance(surfaceLevel,smoothTex,x),portDistance(surfaceLevel,smoothTex,y))-height;
    let down=unit(vec3f(-gradient,.00017)).xy;
    let side=vec2f(down.y,-down.x);
    let p=vec2f(.817*q.x-.577*q.y,.577*q.x+.817*q.y);
    let curl=wetSlope(p*vec2f(43.7,58.13));
    let ripple=wetSlope((p+.00137*curl.yz)*vec2f(139.,103.));
    let crest=height+.00136*(curl.x-.5)+.00057*(ripple.x-.5);
    let rim=.0061+.0031*curl.x;
    let bend=crest/sqrt(crest*crest+rim*rim);
    let slant=abeam*(down*(.037*bend+.0041*curl.z+.0016*ripple.z)+side*(.003*curl.y+.002*ripple.y));
    let streak=dropletImage(uv,slant,.00211+.00373*abeam);
    let wideRay=textureSampleLevel(mediumWide,smoothTex,uv+.692*scale*slant,0.).rgb;
    let gleam=textureSampleLevel(mediumWide,smoothTex,uv-scale*down*(.048+.016*curl.x),0.).rgb;
    let line=exp2(-square((crest+.0022)/(.00147+.00126*curl.x)));
    let peel=smoothstep(-.0017,.0067,-crest);
    let focus=saturate(.493+.21*curl.y+.278*ripple.z+.392*curl.x);
    let water=mix(streak,wideRay,.331+.211*peel)*(.817+.07*bend)+gleam*(.077+(.142+.263*focus)*line);
    result=mix(source,water,abeam);
  }
  if(height<-.018||!(f.dive.w>0.||(f.chase.w>0.&&f.dive.x>.61))){return result;}
  // Anchor the seed to the actual release time. Before the exit event
  // the foam strength follows the rising crown even on a paused frame.
  let before=max(0.,.044+.104*(f.eagle.y-.236));
  let age=select(before,.044+(1.-f.dive.w)/1.62,f.dive.w>0.);
  let fade=1.-smoothstep(.217,.592,age);
  let aspect=f.screen.x/f.screen.y;
  let delta=(uv-.5)*vec2f(aspect,1.);
  let down=f.clip*vec4f(0.,-1.,0.,0.);
  let grav=unit(vec3f(down.x*aspect,.18-down.y,.013)).xy;
  let across=vec2f(grav.y,-grav.x);
  let exposed=max(.0,age-dot(delta,grav)*.041);
  let seed=f.eye.w-age;
  let pin=vec2f(sin(seed*.824),cos(seed*.711))*.817;
  let axis=vec2f(dot(delta,across),dot(delta,grav));
  let slide=exposed*exposed;
  // A faster ascent shears the water from the centre to the
  // rim. The pinned remnants then run at their own slip rates.
  let shear=.063*smoothstep(.008,.223,age);
  let p=axis*(1.-shear)+pin-vec2f(.017*age,.162*age+.32*slide);
  let wideLobe=wetSlope(6.27*p-vec2f(0.,.62)*age);
  let warp=vec2f(.084,.056)*(wideLobe.x-.5);
  let crest=wetSlope((p+warp)*vec2f(19.1,9.15)-vec2f(0.,2.16)*age);
  let fine=wetSlope((p+.42*warp)*vec2f(51.,24.8)+.561*crest.x);
  let body=.471*wideLobe+.369*crest+.16*fine;
  let offAxis=smoothstep(.058,.536,length(delta));
  let threshold=.247+.525*smoothstep(.019,.157,exposed)+.291*(1.-offAxis);
  let sheet=smoothstep(threshold-.051,threshold+.164,body.x);
  let rim=1.-smoothstep(.001,.099,abs(body.x-threshold-.024));
  let rivulet=filmBead(p+warp*.315,7.181,age);
  let pearls=filmBead(p+vec2f(.361,-.174+.209*slide),17.91,age);
  let bead=(rivulet+.682*pearls)*(.175+.754*offAxis);
  let cover=saturate((.351+.462*offAxis)*sheet+.136*rim+.771*bead.z);
  let strength=fade*cover*smoothstep(-.018,.024,height);
  if(strength>.003){
    let run=vec2f(.016,.028)*body.yz+vec2f(0.,.012*(body.x-.34));
    let slope=bead.xy*.061+run*(sheet+.572*rim);
    let slant=across*slope.x+grav*slope.y;
    let image=dropletImage(uv,slant,.00102+.0032*rim+.0067*bead.z+.014*length(slant));
    let light=textureSampleLevel(mediumWide,smoothTex,uv+slant*.5-grav*(.056+.045*offAxis),0.).rgb;
    let caustic=saturate(.32*bead.w-.044*rim*body.z);
    result=mix(result,image*(.958-.106*rim-.102*bead.z)+light*(.039+.037*rim+caustic),strength);
  }
  return result;
}
// A close pass puts most of the angular motion in the outer field.
// Extend the exposure there only for foreground scenery in a manual
// chase. Use the actual vector of the occluder, including in a turn.
// Keep the tracked bird, passersby and the distant opening clear.
fn slipstream(uv:vec2f,z:f32,tag:f32)->f32{
  if(f.chase.x<.5||z<=0.||z>=9.5||tag>.725||abs(tag-.125)<.004||abs(tag-.0625)<.003){return 0.;}
  let corner=(uv-.5)*vec2f(2.,1.62);
  let edge=smoothstep(.093,.883,dot(corner,corner));
  let near=1.-smoothstep(2.6,9.5,z);
  let rush=smoothstep(9.4,23.,f.params.w);
  return edge*near*rush*smoothstep(.0032,.0109,f.screen.w);
}
fn shutter(uv:vec2f,center:vec3f,z:f32)->vec3f{
  if(f.post.z<.0001||f.screen.w<.001||f.optic.w==0.){return center;}
  let size=f.screen.xy;
  let site=uv*size;
  let flow=textureLoad(velocity,vec2i(site),0);
  let feather=abs(flow.w-.0625)<.003;
  let actor=abs(flow.w-.125)<.004;
  let water=flow.w>.725;
  let vector=(flow.xy+f.jitter.xy)*size;
  // Expose the current instant symmetrically. At longer frame times
  // keep a fixed open duration, at high refresh limit it to part of
  // one frame. The subject stays sharp during a tracking pan.
  // In daylight a short exposure resolves the thin moving silhouette
  // of a hand against the wall behind it. Keep the original timing of
  // the tracked subject.
  let bright=smoothstep(-5.,-1.46,sensor.iris.y);
  // Shorten integration as the illuminated hemisphere fills the
  // meter. The maximum exposure interval at noon corresponds to a
  // fast photographic shutter. Keep the surface spray continuous.
  let survey=select(1.,.772,f.sun.y>.6);
  let response=smoothstep(-5.97,-2.867,sensor.iris.y);
  let exposure=mix(.747,.364*survey,max(bright,response));
  // A daylight exposure should not integrate a full second pixel
  // footprint over a specular image already convolved by the rough
  // surface. Retain a longer exposure for airborne spray.
  let lake=abs(flow.w-.91)<.003;
  let wetTime=select(1.,mix(.917,.573,response),lake);
  let duration=select(exposure,wetTime,feather||water);
  let rush=slipstream(uv,z,flow.w);
  let opening=(f.post.z*(duration+2.41*rush))/max(1.,60.*f.screen.w);
  let fraction=select(select(1.,.615,water),.918,feather);
  let lengthPx=length(vector)*opening*fraction;
  if(lengthPx<.712){return center;}
  let scale=clamp(size.y/1080.,.647,1.84);
  let cap=(select(select(select(8.13,4.26,water),7.83,actor),4.07,feather)+18.47*rush)*scale;
  let extent=min(cap,lengthPx);
  let line=vector*(extent/max(.01,length(vector)));
  let shift=.161*(ig(site)-.5);
  let samples=select(select(select(4,6,extent>3.56),8,extent>6.48),12,extent>12.4);
  let inv=1./max(.031,abs(z)*select(.023,.013,feather));
  var sum=.267*center;
  var mass=.267;
  for(var j=0;j<samples;j++){
    let time=(f32(j)+.5+shift)/f32(samples)-.5;
    let offset=time*line;
    let q=clamp(site+offset,vec2f(.501),size-.501);
    let tap=textureSampleLevel(linearFrame,smoothTex,q/size,0.);
    let gap=(tap.a-z)*inv;
    var coverage=1./(1.+1.741*gap*gap);
    // Surfaces at different depths often cross the sensor together.
    // A silhouette only contributes if its own motion can cover us.
    // Reject mixtures next to a locked wing. The historical depth is
    // signed by the resolved plumage, even where it meets the water.
    if(abs(gap)>.783&&!feather&&tap.a>.0){
      let neighbour=textureLoad(velocity,vec2i(q),0);
      let ray=(neighbour.xy+f.jitter.xy)*size*opening;
      let radius=max(.0001,dot(ray,ray));
      let at=dot(ray,offset)/radius;
      let dist=length(offset-at*ray);
      let crossing=(1.-smoothstep(.491,.634,abs(at)))*(1.-smoothstep(.242,.973,dist));
      let surface=select(.927,.994,tap.a<z);
      let depths=textureGather(3,linearFrame,smoothTex,q/size);
      if(all(depths>=vec4f(0.))){coverage=max(coverage,crossing*surface);}
      else{coverage=0.;}
    }
    let w=coverage*(1.-.246*time*time);
    sum+=tap.rgb*w;mass+=w;
  }
  return mix(center,sum/mass,smoothstep(.712,1.589,lengthPx));
}
// Finite aperture in sensor space. Depth is signed in the history
// surface so the silhouette of the bird is available at no extra cost.
// The fixed pattern is paired about the optical axis. Each pair spans
// opposite halves of the shutter, at the actual velocity of this pixel.
fn lensRadius(z:f32)->f32{
  let focal=f.optic.x;
  let lengthM=.036*focal/max(f.screen.x,f.screen.y);
  let focus=sensor.iris.w;
  // Stop down for an expansive flight view. Keep the closer long
  // lens open. The exposure control operates independently in EV.
  let flight=1.-smoothstep(.26,.58,focus);
  let stop=mix(2.68,6.11,smoothstep(.39,1.42,focus))+1.331*flight;
  let survey=smoothstep(9.,37.,f.eye.y)*smoothstep(7.,43.,z);
  let daylight=smoothstep(-5.78,-2.542,sensor.iris.y);
  let irisStop=stop+survey*5.664+select(6.611*daylight,.0,z<.0);
  let coefficient=.5*focal*lengthM/(irisStop*max(.64,1.-focus*lengthM));
  let defocus=max(0.,abs(1./max(.18,abs(z))-focus)-.009-.042*focus);
  let r=coefficient*defocus;
  // A close pass can bring the camera within the feather envelope.
  // Preserve the nearby wing and protect the flight path at such times.
  let limit=select(9.35,1.047,z<0.)*(f.screen.y/1080.);
  let roll=max(0.,r-.58*limit);
  return min(r,.58*limit)+roll/(1.+roll/(.42*limit));
}
fn aperture(uv:vec2f,src:vec4f,exposed:vec3f,r:f32)->vec3f{
  if(r<=.354||f.focus.w<.5){return exposed;}
  let z=abs(src.w);
  let bird=src.w<0.;
  let size=f.screen.xy;
  let flow=textureLoad(velocity,vec2i(uv*size),0);
  var line=(flow.xy+f.jitter.xy)*size*f.post.z/max(1.,60.*f.screen.w);
  let speed=length(line);
  let surface=flow.w>.725;
  let rush=slipstream(uv,src.w,flow.w);
  let cap=(select(select(7.26,3.8,surface),3.57,bird)+18.47*rush)*size.y/1080.;
  let open=select(.0,1.,f.screen.w>.001&&f.optic.w>.0);
  let day=smoothstep(-5.97,-2.867,sensor.iris.y);
  let wetTime=select(1.,mix(.917,.573,day),abs(flow.w-.91)<.003);
  let shutterScale=select(mix(.747,select(.364,.281,f.sun.y>.6),day),wetTime,bird||surface);
  line*=open*min(shutterScale+2.41*rush,cap/max(.001,speed))*select(1.,.62,surface);
  let slow=1.-smoothstep(.9,4.8,speed);
  let count=select(select(4,7,r>1.73),13,r>3.41);
  let rate=1./f32(count);
  let step=mat2x2f(-.73736888,.67549029,-.67549029,-.73736888);
  // Offset sub-pixel discs by the sensor response that is already in
  // the resolved image. Do not integrate the same footprint twice.
  // For a wide defocus disk let each quadrature site integrate over
  // an area of the image instead of resolving all the way to a pixel.
  let wide=smoothstep(3.02,6.62,r);
  let span=sqrt(max(.016,r*r-.117-4.61*wide));
  var axis=vec2f(.95949297,.28173256);
  var energy=exposed;
  var mass=1.;
  for(var k=0;k<count;k++){
    let j=(f32(k)+.657)*rate;
    let blade=axis*(span*sqrt(j));
    let time=fract(f32(k)*.38196601+.13)-.5;
    let pos=(blade+line*time)/size;
    axis=step*axis;
    for(var sign=-1;sign<=1;sign+=2){
      let q=uv+f32(sign)*pos;
      let tap=textureSampleLevel(linearFrame,smoothTex,q,0.);
      if((tap.w<0.)!=bird){continue;}
      let candidate=abs(tap.w);
      let gap=(candidate-z)/max(.05,z);
      var w=1.;
      if(abs(gap)>.061){
        // A near tap covers this ray only when its own footprint
        // reaches us. Far light cannot cross a focused foreground.
        let rt=lensRadius(tap.w);
        let reach=smoothstep(-.51,.59,rt-span*sqrt(j));
        let visible=smoothstep(.36,1.33,r);
        let support=select(.12+.88*visible,reach,gap<0.);
        w=mix(1.,support,smoothstep(.061,.29,abs(gap)));
      }
      var value=tap.rgb;
      if(wide>.0&&!bird){
        let mip=textureSampleLevel(tight,smoothTex,q,0.);
        let same=smoothstep(.0,.264,mip.w/max(.37,candidate));
        value=mix(value,mip.rgb,wide*same);
      }
      energy+=w*value;
      mass+=w;
    }
  }
  let strength=smoothstep(.402,1.33,r)*mix(.498+.292*slow,1.,smoothstep(1.07,2.376,r));
  return mix(exposed,energy/mass,strength);
}
fn spreadLight(uv:vec2f)->vec3f{
  let a=textureSampleLevel(tight,smoothTex,uv,0.).rgb;
  let b=textureSampleLevel(mediumWide,smoothTex,uv,0.).rgb;
  let c=textureSampleLevel(wide,smoothTex,uv,0.).rgb;
  let d=textureSampleLevel(broad,smoothTex,uv,0.).rgb;
  return a*.345+b*.345+c*.197+d*.113;
}
fn opticalEnergy(p:vec2f,c:vec3f)->vec3f{
  let a=textureSampleLevel(tight,smoothTex,p,0.).rgb;
  let b=textureSampleLevel(mediumWide,smoothTex,p,0.).rgb;
  let e=textureSampleLevel(wide,smoothTex,p,0.).rgb;
  let g=textureSampleLevel(broad,smoothTex,p,0.).rgb;
  // Higher short-wave scatter in the broad tail. Long-wave light
  // spreads slightly farther in the short-distance sensor response.
  let spread=a*vec3f(.424,.368,.343)+b*.254+e*.217+g*vec3f(.105,.161,.186);
  let subject=dot(c,luminance);
  let neighbour=dot(a*.723+b*.277,luminance);
  let local=clamp((subject-neighbour)/(.047+subject+neighbour),-.44,.533);
  let gain=1.+.128*local*(1.-smoothstep(.312,.825,abs(local)));
  return mix(c*gain,spread,f.post.w);
}
fn oldPrint(c:vec3f)->vec3f{
  let y=dot(c,luminance);
  var col=c*mix(vec3f(.94,.99,1.062),vec3f(1.023,.986,.942),smoothstep(.066,.62,y));
  col=(col*(2.28*col+.116))/(col*(2.17*col+.928)+.188);
  return col+vec3f(.0015,.0035,.005)*exp(-8.*y);
}
fn negative(light:vec3f)->vec3f{
  let y=dot(light,luminance);
  let col=light*mix(vec3f(.961,.993,1.064),vec3f(1.018,.993,.967),smoothstep(.039,.54,y));
  // Thin tails of the other two emulsion layers see each wavelength.
  // Undo this crosstalk after mapping exposure to density, holding
  // the colour of small, strongly saturated highlights on the shoulder.
  let contact=mix(col,vec3f(dot(col,luminance)),.22);
  let density=(contact*(1.93*contact+.233))/(contact*(1.898*contact+.821)+.205);
  let l=dot(density,luminance);
  let result=mix(vec3f(l),density,1.305-.159*smoothstep(.42,.92,l));
  return max(vec3f(0.),result)+vec3f(.0014,.00248,.0036)*exp(-10.*y);
}
// The colour filters on a camera sensor overlap. Let the exposures in
// each pair of neighbouring bands share the shoulder before returning
// to display primaries. This keeps ochres and the sunlit edge of a
// cloud in gamut through a wider range of exposure.
fn daylightResponse(light:vec3f)->vec3f{
  let l=dot(light,luminance);
  let white=mix(vec3f(1.003,1.,1.027),vec3f(.986,.998,1.058),smoothstep(.026,.617,l));
  let response=mat3x3f(vec3f(.768,.112,.036),vec3f(.189,.789,.168),vec3f(.043,.099,.796));
  let toDisplay=mat3x3f(vec3f(1.289,-.131,-.021),vec3f(-.249,1.238,-.218),vec3f(-.04,-.107,1.239));
  let x=response*(light*white);
  let density=(x*(x+.181))/(x*(x+.523)+.182);
  let toe=(1.-exp(-x*76.))*exp(-x*10.6);
  let exposure=toDisplay*(density+.0034*toe);
  let grainFloor=vec3f(.00108,.00147,.00193)*exp(-5.43*l);
  let y=dot(exposure,luminance);
  let purity=1.-.174*smoothstep(.517,.972,y);
  return max(vec3f(0.),mix(vec3f(y),exposure,purity))+grainFloor;
}
// Share headroom between the channels of strongly coloured objects.
// When red starts to saturate, keep some contrast in the red channel
// instead of forcing yellow into sunlit cloth, clay and skin.
fn chromaticResponse(light:vec3f)->vec3f{
  let sensor=light*vec3f(.994,.998,1.047);
  let y=dot(sensor,luminance);
  let key=(y*(y+.239))/(y*(y+.528)+.203);
  let chroma=(sensor-vec3f(y))*(key/max(.00001,y));
  let high=max(chroma.x,max(chroma.y,chroma.z));
  let cap=max(.0001,1.-key);
  let u=max(.0,high/cap-.674);
  let compress=(.674+u/(1.+3.07*u))/(.674+u);
  let full=key+chroma*compress*(.897+.024*smoothstep(.014,.21,y));
  let crosstalk=daylightResponse(light);
  let reflected=vec3f(.00167,.00231,.00302)*exp(-8.*y);
  return mix(crosstalk,full+reflected,.579+.26*smoothstep(.32,.963,key));
}
// The sensor first integrates over the imperfect focal spot. Its narrow
// core retains fine veins. The low-amplitude tail reaches well beyond a
// dark eave, carrying a little more red near the source than far from it.
fn lensFlux(p:vec2f,c:vec3f)->vec3f{
  let a=textureSampleLevel(tight,smoothTex,p,0.).rgb;
  let b=textureSampleLevel(mediumWide,smoothTex,p,0.).rgb;
  let e=textureSampleLevel(wide,smoothTex,p,0.).rgb;
  let g=textureSampleLevel(broad,smoothTex,p,0.).rgb;
  let spread=a*vec3f(.392,.353,.293)+b*.26+e*.188+g*vec3f(.16,.199,.259);
  let core=dot(c,luminance);
  let field=dot(a*.785+b*.215,luminance);
  let distant=dot(g,luminance);
  let fine=(core-field)/(.019+core+field);
  let separation=(field-distant)/(.141+field+distant);
  // Restore contrast over a few pixels instead of amplifying an
  // isolated bright shaft or the gaps between hairs. Use the integral
  // already computed for the first two scattering widths.
  let middle=(.082+1.231*f.post.y)*(1.-smoothstep(.239,.742,abs(fine)));
  let gain=1.+middle*fine+.119*separation;
  return mix(c*gain,spread,f.post.w);
}
fn captureResponse(light:vec3f)->vec3f{
  let low=f.sun.y<.6;
  let balance=select(vec3f(.956,1.009,1.058),vec3f(1.04,.984,.931),low);
  // The two gains share the exposure. Blend the higher gain into
  // the foot of the curve. Roll off at black and near middle grey.
  // Ease the iris closed as clear sky replaces the tall shaded walls.
  // In the cooler shadow of the cloud bank return to the canal stop.
  let iris=smoothstep(11.6,36.1,f.eye.y)*(1.-smoothstep(51.,84.4,f.eye.y));
  let roof=smoothstep(8.9,39.1,f.eye.y);
  let raw=balance*light*mix(1.,.743,iris)*mix(vec3f(1.),vec3f(.974,1.015,1.028),roof);
  let level=dot(raw,luminance);
  let shadow=smoothstep(.0013,.031,level);
  let lifted=1.+select(.235,.418,low)*shadow/(1.+square(8.32*level));
  let daylight=raw*lifted;
  let y=max(.00001,dot(daylight,luminance));
  // Broad colour sensitivities in the raw mosaic. Mix a little more
  // between channels near saturation. The density curve has a long
  // shoulder for the sun, wet shafts and reflections in open water.
  let mosaic=mat3x3f(vec3f(.724,.113,.056),vec3f(.231,.785,.176),vec3f(.045,.102,.768));
  let exposed=mosaic*daylight;
  let shoulder=smoothstep(.432,2.43,y);
  let x=mix(exposed,vec3f(y),.163*shoulder);
  let density=(x*(x+.104))/(x*(x+.292)+.177);
  let dye=mat3x3f(vec3f(1.359,-.171,-.048),vec3f(-.323,1.324,-.253),vec3f(-.036,-.153,1.301));
  let relative=dye*density;
  let grey=dot(relative,luminance);
  let colour=relative-grey;
  let extent=max(colour.x,max(colour.y,colour.z));
  let spread=max(.0001,grey-min(relative.x,min(relative.y,relative.z)));
  let saturation=extent/(.014+grey);
  let hold=1.-.178*smoothstep(.628,1.57,saturation);
  let rebuild=.792+.166*smoothstep(.014,.24,y);
  let scalar=y*(y+.104)/(y*(y+.292)+.177);
  let residual=(daylight-y)*(scalar/y);
  let film=mix(colour,residual,.188+.18*smoothstep(.128,.737,y));
  let toe=exp(-32.*y);
  let key=mix(grey,scalar,.326);
  let headroom=1.-key;
  let boost=min(1.12,key/spread);
  let peak=max(film.x,max(film.y,film.z))*hold;
  let over=max(.0,peak-.708*headroom);
  let compress=over/(max(.0001,.292*headroom)+over);
  let limiter=1.-over*compress/max(.0001,peak);
  let chroma=film*(hold*limiter*rebuild*boost);
  let floorColour=vec3f(.00067,.00112,.00155);
  let shade=roof*(1.-smoothstep(.012,.43,key));
  let warm=max(.0,chroma.r-.387*chroma.b);
  let ochre=chroma*vec3f(.972,1.,.943)+warm*vec3f(.022,.079,-.071);
  let stockColour=mix(chroma,ochre,.68*roof);
  let coolFill=mix(vec3f(1.),vec3f(.87,.992,1.089),shade);
  return max(vec3f(0.),key+stockColour)*coolFill+toe*floorColour;
}
// Venice print (game port of film grade v3, 17 Dec). Display-referred.
// Desaturates deep shade, tames candy reds/ochres and turquoise water,
// pulls cyan toward sea-green, gentle S-curve, warm highlight balance.
const VENICE_PRINT=1.;
fn hueBump(h:f32,centre:f32,width:f32)->f32{
  let d=abs(fract((h-centre)/360.+.5)-.5)*360.;
  return 1.-smoothstep(width*.5,width,d);
}
fn rgbHue(c:vec3f)->vec2f{
  let hi=max(c.r,max(c.g,c.b));let lo=min(c.r,min(c.g,c.b));let ch=hi-lo;
  if(ch<1e-5){return vec2f(0.,0.);}
  var h=0.;
  if(hi==c.r){h=60.*(((c.g-c.b)/ch)%6.);}
  else if(hi==c.g){h=60.*((c.b-c.r)/ch+2.);}
  else{h=60.*((c.r-c.g)/ch+4.);}
  return vec2f(fract(h/360.)*360.,ch/max(hi,1e-4));
}
fn satScale(c:vec3f,k:f32)->vec3f{let l=dot(c,luminance);return vec3f(l)+(c-l)*k;}
fn hueTurn(c:vec3f,deg:f32)->vec3f{
  let a=radians(deg);let k=vec3f(.57735);let ca=cos(a);let sa=sin(a);
  return c*ca+cross(k,c)*sa+k*dot(k,c)*(1.-ca);
}
fn venicePrint(c0:vec3f)->vec3f{
  var c=c0;
  let l0=dot(c,luminance);
  let shade=select(select(select(mix(.25,0.,(l0-.45)/.15),mix(.85,.25,(l0-.2)/.25),l0<.45),mix(1.,.85,l0/.2),l0<.2),0.,l0>=.6);
  var hs=rgbHue(c);
  // Warm bounce in shade (water/plaster) keeps its colour; cool and teal shade is desaturated.
  let warmShade=max(hueBump(hs.x,25.,70.),hueBump(hs.x,45.,50.));
  c=mix(c,satScale(c,mix(.62,.9,warmShade)),shade);
  hs=rgbHue(c);
  let warm=max(hueBump(hs.x,0.,60.),hueBump(hs.x,60.,60.))*smoothstep(.04,.2,hs.y);
  let cool=max(hueBump(hs.x,180.,60.),hueBump(hs.x,240.,60.))*smoothstep(.04,.2,hs.y);
  // Bright open sky keeps its blue (Luce G/I: the sky away from the sun read cream); water and shade still lose teal.
  let skyBlue=hueBump(hs.x,215.,45.)*smoothstep(.5,.75,l0);
  c=satScale(c,1.-.16*warm-.33*cool*(1.-skyBlue)+.25*skyBlue);
  c=(c-.5)*1.05+.5;
  c=satScale(c,.97);
  c=c-.0255*sin(6.2831853*clamp(c,vec3f(0.),vec3f(1.)));
  hs=rgbHue(c);
  let cyan=hueBump(hs.x,180.,50.)*smoothstep(.03,.15,hs.y);
  c=satScale(hueTurn(c,-14.*cyan),1.-.32*cyan);
  let l=dot(c,luminance);
  let hiW=smoothstep(.45,.95,l);let midW=1.-abs(l-.5)*2.;
  c+=(hiW*vec3f(.035,.01,-.035)*.5+midW*vec3f(.01,0.,-.01)*.5)*(1.-skyBlue);
  return clamp(c,vec3f(0.),vec3f(1.));
}
@fragment fn finish(v:Screen)->@location(0) vec4f{
  let px=vec2i(v.h.xy);
  let finalPixel=vec2i(f.screen.xy)-1;
  let src=textureLoad(linearFrame,px,0);
  let c1=textureLoad(linearFrame,max(vec2i(0),px-vec2i(1,0)),0).rgb;
  let c2=textureLoad(linearFrame,min(finalPixel,px+vec2i(1,0)),0).rgb;
  let c3=textureLoad(linearFrame,max(vec2i(0),px-vec2i(0,1)),0).rgb;
  let c4=textureLoad(linearFrame,min(finalPixel,px+vec2i(0,1)),0).rgb;
  let exposure=shutter(v.uv,src.rgb,src.a);
  let motion=dot(abs(src.rgb-exposure),luminance)/(.006+dot(src.rgb+exposure,luminance));
  let circle=select(0.,lensRadius(src.w),f.focus.w>=.5&&f.air.w>3.5);
  var col=aperture(v.uv,src,exposure,circle);
  let sampleLens=smoothstep(1.,2.,f.air.w);
  let glass=f.air.w>3.5;
  if(glass){
    // Transfer energy through the narrow core of the lens separately
    // along each axis. The radiance exchanged across two neighbouring
    // photosites depends on the same two levels in both directions.
    // Preserve the modulation within a weave or feather even along a
    // sharp silhouette, where the edge normal is already well defined.
    let levels=vec4f(dot(c1,luminance),dot(c2,luminance),dot(c3,luminance),dot(c4,luminance));
    let centre=dot(src.rgb,luminance);
    let ratio=abs(levels-centre)/(.016+centre+levels);
    let stop=smoothstep(vec4f(.132),vec4f(.471),ratio);
    let daylight=select(smoothstep(-6.,-2.62,sensor.iris.y),.0,src.w<.0);
    let strength=(1.-smoothstep(.027,.182+.067*daylight,motion))*
      (1.-smoothstep(.48+.114*daylight,1.39+daylight*.23,circle));
    let original=.083*stop-.242*f.post.y*(1.-stop);
    // Restore attenuated subject frequencies across the exposure
    // path. Preserve measured integration *along* that path. A strong
    // isolated step receives no inverse filter, to avoid ringing.
    let flow=textureLoad(velocity,px,0);
    let pixels=(flow.xy+f.jitter.xy)*f.screen.xy;
    let travel=square(length(pixels));
    let axis=pixels*pixels/(4.+travel);
    let impulse=abs(levels-levels.yxwz)/(.021+levels+levels.yxwz);
    let shape=1.-smoothstep(vec4f(.313),vec4f(.628),impulse);
    let across=1.-.64*axis.xxyy;
    let exposed=1.-smoothstep(.91,2.76,circle);
    let contrast=.918+.461*smoothstep(.0038,.12,centre);
    let hand=abs(flow.w-.125)<.004;
    // Opposing sensor samples of an edge rise on one side and
    // fall on the other. A lone bright mineral or a flickering wire
    // has a large Laplacian but almost no gradient. Recover only
    // attenuated, oriented contrast at the limit of the lens.
    let rise=abs(levels-levels.yxwz);
    let curvePower=abs(levels+levels.yxwz-2.*centre);
    let single=curvePower/(.0011+curvePower+rise);
    let compensation=select(.553,.891,hand)-select(.451,.331,hand)*smoothstep(vec4f(.34),vec4f(.864),single);
    let recovery=f.post.y*across*compensation*shape*contrast*exposed;
    let terrestrial=src.w>0.&&src.w<173.&&flow.w<.495;
    let inverse=select(vec4f(.388*f.post.y),recovery,terrestrial);
    // At a distance a repeating stepped roof or row of stems can beat
    // against the sampling grid. Slightly broaden the core, retaining
    // unit energy in a flat patch. Close carving keeps its full relief.
    let farField=smoothstep(22.,159.,src.w);
    let footprint=mix(.018,.103,farField)*(1.-.211*stop);
    let curve=select(.052*stop+footprint-inverse*(1.-stop),original,src.w<.0);
    let shift=(c1-src.rgb)*curve.x+(c2-src.rgb)*curve.y+
              (c3-src.rgb)*curve.z+(c4-src.rgb)*curve.w;
    col+=strength*clamp(shift,-.114*src.rgb,.664*src.rgb+.047);
    // Residual lateral colour in the outer field, in fractions of a
    // display pixel. Use the existing sampling footprint and limit the
    // differential at the edge of the silhouette of a bright cloud.
    let r=v.uv-.5;
    let grad=(c2-c1)*r.x+(c4-c3)*r.y;
    let lateral=grad*(.076+.213*dot(r,r))*vec3f(.63,0.,-.87);
    col+=clamp(lateral,-.093*col,.117*col)*(1.-smoothstep(.59,1.82,circle));
  }else{
    // Recover mid-tone texture on both sides of motion, with a rolloff
    // across silhouettes. A black gap in a line of reeds should never
    // draw a white line just outside it, even backlit by the sky.
    let bottom=min(min(c1,c2),min(c3,c4));
    let top=max(max(c1,c2),max(c3,c4));
    let modulation=dot(top-bottom,luminance)/(.021+dot(top+bottom,luminance));
    let gain=f.post.y*(1.-.837*smoothstep(.349,.913,modulation));
    let dev=4.*src.rgb-(c1+c2+c3+c4);
    let detail=clamp(dev,-.737*src.rgb,.821*src.rgb);
    col=exposure+detail*gain*(1.-smoothstep(.019,.162,motion));
  }
  if(abs(f.eye.y)<.36||f.dive.w>.0||(f.dive.z>.987&&f.dive.x>.78)){
    col=onGlass(v.uv,col);
  }
  if(f.embers.z>.0001&&f.eye.y>.026){col=straysOnGlass(v.uv,col);}
  if(f.post.w>.0001){
    if(glass){col=lensFlux(v.uv,col);}
    else if(sampleLens>.001){col=opticalEnergy(v.uv,col);}
    else{col=mix(col,spreadLight(v.uv),f.post.w);}
  }
  // The solar halo is driven by radiance in the image. A walk
  // behind a beam or wall blocks the disc in the optics as well.
  if(glass){
    let projected=f.clip*vec4f(f.sun.xyz,0.);
    let at=ndcToUv(projected.xy/max(.001,projected.w));
    let reach=max(abs(at.x-.5),abs(at.y-.5));
    if(reach<.5){
      let incident=textureSampleLevel(mediumWide,smoothTex,at,0.).rgb;
      // The small-angle point spread of a partly obscured source fades
      // with the actual energy still reaching the pupil. Integrating in
      // scene space preserves colour on the bright edge of a black leaf.
      let dawn=(1.-smoothstep(.213,.5,f.sun.y))*smoothstep(.12,.71,f.eye.y);
      let reading=sensor.disc;
      let open=reading.x*dawn;
      let leaf=reading.y;
      let light=mix(saturate((dot(incident,luminance)-2.1)*.106),
        .24*saturate((dot(incident,luminance)-1.77)*.146)+.87*reading.x,dawn);
      let boundary=1.-smoothstep(.475,.5,reach);
      let offset=(v.uv-at)*f.screen.xy/f.optic.x;
      let radius=dot(offset,offset);
      let tint=mix(vec3f(1.),sunSpectrum()/sunSpectrum().y,.592);
      let veil=light*(.000175/(radius+.000213)+.00295/(radius+.01973));
      let warmth=vec3f(1.162,.959,.659);
      // Small amounts of forward scatter survive as a wide shoulder.
      // Restrict the core to a narrow angle around the solar direction.
      let corona=open*(.374+1.39*leaf)*.00217/(.00335+radius);
      var stop=0.;
      if(radius<.033&&open>.001){
        // Six blade pairs. Distances to the aperture axes in radians.
        // A finite angular disc keeps the lobe width above pixel pitch.
        let p=mat2x2f(.979,.204,-.204,.979)*offset;
        let d=abs(vec3f(p.y,.5*p.y+.8660254*p.x,.5*p.y-.8660254*p.x));
        let g=abs(vec3f(p.x,.5*p.x+.8660254*p.y,.5*p.x-.8660254*p.y));
        let narrow=min(d,g);
        let width=.00216+.0109*sqrt(radius);
        let ray=saturate(1.-min(narrow.x,min(narrow.y,narrow.z))/width);
        stop=(.077+.251*leaf)*ray*ray*(.000781/(radius+.000398))*(1.-smoothstep(.006,.032,radius));
      }
      col+=boundary*(tint*veil*(.784+.216*(1.-smoothstep(.0,.61,radius)))+warmth*(corona+stop*open));
    }
  }
  let vignette=1.-f.lens.y*dot(v.uv-.5,v.uv-.5);
  col*=f.params.x*exp2(f.lens.x*sensor.iris.x)*vignette;
  col=max(vec3f(0.),col);
  let city=glass&&src.w>0.;
  let inSun=f.sun.y>.6;
  let photon=select(1.133,1.068,inSun);
  // Keep the exterior f-stop anchored on the illuminated world.
  // A dark object in front of the lens should not make the sky pulse.
  // Let the meter take over in a real deep shadow or during a plunge.
  let dark=smoothstep(.66,1.57,sensor.iris.x);
  let water=1.-smoothstep(-.15,.41,f.eye.y);
  let iso=select(.559,.184,inSun);
  let adaptation=mix(iso,1.,max(water,dark*(.691+.309*smoothstep(1.59,3.446,sensor.iris.x))));
  let drift=f.lens.x*max(.0,sensor.iris.x+.397);
  let corrected=exp2((adaptation-1.)*drift);
  // The broad exterior field uses a common exposure with the
  // reference camera. Keep the fast pull entering an interior,
  // and the separately metered underwater range.
  let dayGate=(1.-smoothstep(.198,.597,f.sun.y))*(1.-water)*(1.-dark);
  let factor=photon*(1.+.179*dayGate);
  let incident=col*(factor*corrected)/mix(1.,vignette,.674);
  var srgb=vec3f(0.);
  if(city){
    // Positive depth on the world uses the measured 3D response.
    // The separate feather response is needed only at the bird.
    // Hold texture in bright walls and in the haze above the sun.
    // Apply the shoulder in scene-linear light so that hot reflections
    // taper continuously into the same white as the sky.
    let incidentY=dot(incident,luminance);
    let high=smoothstep(.36,3.35,incidentY);
    let shoulder=1.+.109*max(.0,log2(1.+incidentY)-.59);
    srgb=recordedLight(incident*mix(1.,1./shoulder,high));
  }else{
    if(glass){col=captureResponse(col);}
    else if(f.air.w>2.5){col=chromaticResponse(col);}
    else if(sampleLens>0.){col=daylightResponse(col);}
    else{col=mix(oldPrint(col),negative(col),f.air.w);}
    srgb=select(col*12.92,1.055*pow(col,vec3f(1./2.4))-.055,col>vec3f(.0031308));
    if(glass&&sensor.iris.x>1.591){
      srgb=mix(srgb,recordedLight(incident),.774*smoothstep(1.591,3.357,sensor.iris.x));
    }
  }
  if(glass){
    // Restrained amber positive, with neutral mid-greys and denser blacks.
    let lum=dot(srgb,luminance);
    let cold=1.-smoothstep(.079,.427,lum);
    let copper=smoothstep(.5,.91,lum);
    let balance=vec3f(1.019,1.002,.981)+cold*vec3f(-.073,.003,.066)+copper*vec3f(.019,-.004,-.044);
    let print=mix(vec3f(lum),srgb,1.058)*balance;
    let density=lum*(1.-lum)*(.49-lum);
    let coated=print*1.043-.024+vec3f(.012,.014,.019)*cold-.238*density;
    let highlight=max(vec3f(.0),coated-.866);
    srgb=clamp(min(coated,vec3f(.866))+highlight/(1.+highlight*1.277),vec3f(0.),vec3f(1.));
    if(VENICE_PRINT>0.){srgb=mix(srgb,venicePrint(srgb),VENICE_PRINT);}
    let signal=saturate(dot(srgb,luminance));
    let seed=v.h.xy+vec2f(71.,191.)*(f.sun.w%128.);
    let shot=hash(seed)+hash(seed.yx+39.72)-1.;
    let read=ig(v.h.xy+seed.yx*.317)-.5;
    let grain=(shot*(1.282+1.493*signal)+read*.761)*(1.-smoothstep(.653,.993,signal));
    return vec4f(srgb+(grain*select(.628,1.,src.w<.0)+ig(v.h.xy)-.5)/255.,1.);
  }
  return vec4f(srgb+(ig(v.h.xy)-.5)/255.,1.);
}
`,$0=`struct SunMeter {iris:vec4f,disc:vec4f}
// One cooperative workgroup meters 8,192 points on the resolved image.
// Six bins per stop. The log key is centre weighted with the two tails
// trimmed, so a cloud, a glint or a dark wingtip cannot drive the sensor.iris.
@group(1) @binding(0) var cameraNegative:texture_2d<f32>;
@group(1) @binding(1) var<storage,read_write> sensor:SunMeter;
var<workgroup> histogram:array<atomic<u32>,96>;
var<workgroup> total:atomic<u32>;
// Use the negative depth tag from reconstruction to track the bird.
// Integrate inverse range, the quantity linear in lens displacement.
// The central range also works for eagle view and a hidden subject.
var<workgroup> nearMass:atomic<u32>;
var<workgroup> nearPower:atomic<u32>;
var<workgroup> birdMass:atomic<u32>;
var<workgroup> birdPower:atomic<u32>;
// The workgroup covers two concentric samples of the actual camera image.
// The inner 64 rays integrate the solar disc. The surrounding 64 quantify
// local screening by leaves and roof beams, independently of scene exposure.
var<workgroup> diskFlux:atomic<u32>;
var<workgroup> localScreen:atomic<u32>;
fn apertureProbe(id:u32){
  let pos=f.clip*vec4f(f.sun.xyz,0.);
  if(pos.w<=.16||f.sun.y>.51||f.eye.y<=.12){return;}
  let uv=ndcToUv(pos.xy/pos.w);
  if(any(abs(uv-.5)>vec2f(.54))){return;}
  let ix=f32(id%64u);
  let t=(ix+.5)/64.;
  let angle=ix*2.39996323;
  let pupil=vec2f(cos(angle),sin(angle));
  let radius=select(sqrt(.000136+.002011*t),.00516*sqrt(t),id<64u);
  let axis=(uv-.5)*f.screen.xy;
  let nose=axis*inverseSqrt(max(dot(axis,axis),.001));
  let stretch=pupil+nose*((1./pos.w-1.)*dot(pupil,nose));
  let point=vec2i(floor(uv*f.screen.xy+stretch*(radius*f.optic.x/pos.w)));
  if(any(point<vec2i(0))||any(point>=vec2i(f.screen.xy))){return;}
  let sample=textureLoad(cameraNegative,point,0);
  let value=dot(max(vec3f(0.),sample.rgb),luminance);
  if(id<64u){
    // Open sky in the outer lobe contributes some energy even with the
    // disc fully hidden. Exclude it using a conservative radiance floor.
    atomicAdd(&diskFlux,u32(round(4096.*saturate((value-3.28)/19.7))));
  }else{
    atomicAdd(&localScreen,u32(round(4096.*(1.-smoothstep(.203,1.079,value)))));
  }
}
@compute @workgroup_size(16,8)
fn expose(@builtin(local_invocation_id) thread:vec3u,
          @builtin(local_invocation_index) id:u32){
  apertureProbe(id);
  var mass=0u;
  var sumPower=vec2u(0);
  var sumWeight=vec2u(0);
  for(var i=0u;i<64u;i++){
    let cell=vec2u(i%8u,i/8u)*vec2u(16,8)+thread.xy;
    let uv=(vec2f(cell)+.5)/vec2f(128.,64.);
    let dist=dot(uv-.5,uv-.5);
    let weight=1u+u32(7.*square(saturate(1.-dist*4.29)));
    let sample=textureLoad(cameraNegative,vec2i(uv*f.screen.xy),0);
    let color=sample.rgb;
    let dioptre=u32(round(4096./max(.327,abs(sample.a))));
    // A central subject can occupy a small fraction of the visible
    // solid angle. Favour it over a distant roof or the horizon.
    let focusWeight=1./(1.+129.*dist);
    let rangeWeight=clamp(f32(dioptre)/4096.+.13,.217,1.);
    let centre=u32(round(32.*square(focusWeight)*rangeWeight));
    let centreBird=saturate(1.-dist*23.);
    let bird=select(0u,1u+u32(round(31.*square(centreBird))),sample.a<0.);
    sumWeight+=vec2u(centre,bird);
    sumPower+=vec2u(centre,bird)*dioptre;
    let ev=log2(max(.00098,dot(color,luminance)));
    let bin=u32(clamp((ev+10.)*6.,0.,95.));
    atomicAdd(&histogram[bin],weight);
    mass+=weight;
  }
  atomicAdd(&total,mass);
  atomicAdd(&nearMass,sumWeight.x);
  atomicAdd(&nearPower,sumPower.x);
  atomicAdd(&birdMass,sumWeight.y);
  atomicAdd(&birdPower,sumPower.y);
  workgroupBarrier();
  if(id!=0u){return;}
  let n=f32(atomicLoad(&total));
  var accepted=0.;
  var sum=0.;
  var before=0.;
  for(var i=0u;i<96u;i++){
    let after=before+f32(atomicLoad(&histogram[i]));
    let count=max(0.,min(n*.868,after)-max(n*.12,before));
    sum+=count*((f32(i)+.5)/6.-10.);
    accepted+=count;
    before=after;
  }
  let average=sum/max(1.,accepted);
  // With little direct light the camera has to follow a four-stop
  // transition within the length of one house. Allow an extra gain
  // stage only when the trimmed log key lies in true deep shade.
  // Retain the bounded outdoor pull during a dive or a backlit turn.
  let outside=clamp((-2.779-average)*.568,-.397,1.594);
  let interior=smoothstep(4.693,6.468,-average)*smoothstep(.11,1.08,f.eye.y);
  let indoor=clamp((-3.059-average)*1.081,1.594,4.907);
  let demand=mix(outside,indoor,interior);
  let old=sensor.iris.x;
  let dt=clamp(f.screen.w,0.,.058);
  let gain=max(interior,smoothstep(1.226,2.291,old));
  let speeds=mix(vec2f(2.672,4.187),vec2f(13.44,25.77),gain);
  let change=1.-exp(-dt*select(speeds.x,speeds.y,demand<old));
  let value=select(mix(old,demand,change),demand,sensor.iris.w==0.||f.lens.w==0.);
  let seen=f32(atomicLoad(&birdMass));
  let scene=f32(atomicLoad(&nearPower))/(4096.*max(1.,f32(atomicLoad(&nearMass))));
  let bird=f32(atomicLoad(&birdPower))/(4096.*max(1.,seen));
  let distance=(f.clip*vec4f(f.eagle.xyz,1.)).w;
  // Keep the subject through a one-frame occlusion. At portrait range
  // the visible feathers and eye are closer than the flight pivot.
  let lock=smoothstep(16.,248.,seen);
  let chase=f.chase.x*smoothstep(.54,1.17,distance);
  let range=mix(1./max(.31,distance),bird,lock*(1.-smoothstep(.68,2.68,distance)*.74));
  let centre=mix(clamp(scene,.032,.281),scene,1.-smoothstep(.33,.68,distance));
  let targetPower=clamp(mix(centre,range,max(lock,chase)),.027,2.971);
  let pull=1.-exp(-dt*mix(4.84,17.,max(chase,lock)));
  let snap=sensor.iris.w<=0.||f.lens.w==0.||dt==0.;
  let power=select(mix(sensor.iris.w,targetPower,pull),targetPower,snap);
  let current=f32(atomicLoad(&diskFlux))*(1./262144.);
  let shade=f32(atomicLoad(&localScreen))*(1./262144.);
  let earlier=sensor.disc.z;
  // The outgoing ray extinguishes immediately behind a solid. Smooth
  // only the onset over a fraction of one exposure to avoid a flash.
  let admitted=select(min(current,mix(earlier,current,1.-exp(-94.*dt))),current,snap);
  sensor.disc=vec4f(admitted,shade,current,0.);
  sensor.iris=vec4f(value,average,demand,power);
}
`,V0=`// A column per thread. Integrate the Beer-Lambert transmittance and the
// in-scattering from the eye outwards, in actual metres along the ray.
// Concentrate depth samples around the eye and between nearby roofs.
// ---- Shafts and luminous air (aria). Tune here; all world-space. ----
// SHAFT_DENSITY  extinction (1/m, x f.air.z) of the sunlit street/roof layer
// SHAFT_TOP      e-folding height (m) of that layer above the water
// SHAFT_AERIAL   thin high haze (1/m) reaching cloud base: cloud-gap beams
// SHAFT_HIGH     e-folding height (m) of the aerial haze
// SHAFT_G        forward lobe of the shaft aerosol (backlit glow)
// SHAFT_GAIN     direct-beam scattering gain of the shaft aerosol
// SHAFT_FILL     sky fill inside shaft air (lower = darker volume shadows)
// SHADOW_DEPTH   darkening of the stock haze emission inside volume shadow
// FAR_CONTRAST   0 = stock far-field beam contrast, 1 = hard cloud beams
// SHAFT_BREAKUP  0 = uniform layer, 1 = strongly patchy moving haze
const SHAFT_DENSITY=.00219;
const SHAFT_TOP=22.;
const SHAFT_AERIAL=.000427;
const SHAFT_HIGH=336.;
const SHAFT_G=.74;
const SHAFT_GAIN=1.973;
const SHAFT_FILL=.07;
const SHADOW_DEPTH=.55;
const FAR_CONTRAST=.7;
const SHAFT_BREAKUP=.85;
// AERIAL_FILL    sky fill of the high haze inside cloud shadow (lower = darker beams, greyer sky)
// CASCADE_GUARD  1 = street cascade also gates the local one (removes lit slabs)
const AERIAL_FILL=.42;
const CASCADE_GUARD=1.;
// ---- Low water mist (studies/lighting). Scaled by f.weather.y ('fog'
// control, default 0 = off, so the stock picture is unchanged). ----
// FOG_DENSITY  extinction (1/m) of the mist at the water surface, x fog
// FOG_TOP      e-folding height (m): most of it lies below ~2*FOG_TOP
// FOG_G        forward lobe of the droplets (backlit glow toward the sun)
// FOG_GAIN     direct-beam scattering gain (cut by building shadow maps)
// FOG_FILL     sky fill inside the mist where the sun is blocked
// FOG_FAR      far-field (beyond 541 m) share: lagoon layering
const FOG_DENSITY=.0035;
const FOG_TOP=2.6;
const FOG_G=.78;
const FOG_GAIN=1.35;
const FOG_FILL=.16;
const FOG_FAR=.6;
fn fogPhase(mu:f32)->f32{
  return .72*scattering(mu,FOG_G)+.28*scattering(mu,.15);
}
// Mean of exp(-y/FOG_TOP) along a ray segment, integrated analytically so
// a thin layer is not stepped over by the logarithmic depth slices.
fn fogColumn(y0:f32,dy:f32,len:f32)->f32{
  let a=max(y0,0.);
  let b=max(y0+dy*len,0.);
  let d=b-a;
  if(abs(d)<.02){return exp(-.5*(a+b)/FOG_TOP);}
  return FOG_TOP*(exp(-a/FOG_TOP)-exp(-b/FOG_TOP))/d;
}
fn shaftPhase(mu:f32)->f32{
  return .62*scattering(mu,SHAFT_G)+.3*scattering(mu,.28)+.08*scattering(mu,-.35);
}
@group(1) @binding(0) var worldLight:texture_depth_2d;
@group(1) @binding(1) var streetLight:texture_depth_2d;
@group(1) @binding(2) var localLight:texture_depth_2d;
@group(1) @binding(3) var sunTap:sampler_comparison;
@group(1) @binding(4) var medium:texture_storage_3d<rgba16float,write>;
@group(1) @binding(5) var channel:texture_2d<f32>;
@group(1) @binding(6) var smoothCoast:sampler;
fn transmission(p:vec3f)->f32{
  let b=vec4f(p,1.);
  // The local cascade only holds casters close to the eye. In dense air a
  // farther roof missing from it shows as a lit slab, so the street
  // cascade also has to see the sun where both cover the point.
  let near=(f.shadow[2]*b).xyz;
  let mid=(f.shadow[1]*b).xyz;
  let inMid=all(abs(mid.xy)<vec2f(.994))&&mid.z>0.&&mid.z<1.;
  var street=1.;
  if(inMid){street=textureSampleCompareLevel(streetLight,sunTap,ndcToUv(mid.xy),mid.z);}
  if(all(abs(near.xy)<vec2f(.994))&&near.z>0.&&near.z<1.){
    let fine=textureSampleCompareLevel(localLight,sunTap,ndcToUv(near.xy),near.z);
    return min(fine,mix(1.,street,CASCADE_GUARD));
  }
  if(inMid){return street;}
  let far=(f.shadow[0]*b).xyz;
  if(any(abs(far.xy)>vec2f(.999))){return 1.;}
  return textureSampleCompareLevel(worldLight,sunTap,ndcToUv(far.xy),far.z);
}
@group(1) @binding(7) var clearance:texture_2d<f32>;
@group(1) @binding(8) var courtyard:texture_2d<f32>;
@group(1) @binding(9) var lifted:texture_3d<f32>;
@group(1) @binding(10) var ridgeLight:texture_depth_2d;
// Cloud banks and ridges block the direct solar path independently.
// The same low bank that shades a boat can cast a visible shadow
// kilometres through the air when the sun comes over the mountains.
@group(1) @binding(11) var airborne:texture_3d<f32>;
// Along a rising trajectory, the disturbances released at the stove
// travel upward before turning east. The source itself stays anchored.
fn freeColumn(p:vec3f,t:f32,a:f32,b:f32,bank:f32,at:f32)->vec2f{
  if(p.y<=1.74||p.y>=80.||f.embers.x<=0.){return vec2f(0.);}
  let stretch=smoothstep(1.9,18.4,p.y);
  let offset=vec3f(a-.46,b-.48,bank-.44)*vec3f(10.1,8.32,7.22)*stretch;
  // The roofline shields the lower smoke, then the breeze turns it
  // downwind. Lean the top of each plume into the moving haze.
  let free=max(0.,p.y-17.8);
  let shear=smoothstep(2.,34.,free)*free;
  let carried=vec2f(1.127,.487)*shear*(.722+.335*bank);
  let station=p.xzy+offset-vec3f(carried,0.);
  let coord=station*vec3f(1./1536.,1./1536.,1./80.)+vec3f(.5,.5,0.);
  let s=textureSampleLevel(airborne,smoothCoast,coord,0.).rg;
  let age=t-.77*p.y;
  let wander=noise((station.xy-vec2f(1.43,.763)*age)*.068+.011*p.y);
  let curl=smoothstep(.126,.867,.463*a+.269*b+.37*wander);
  let veil=.187+1.669*curl*curl;
  let height=smoothstep(1.74,5.11,p.y)*(1.-smoothstep(34.,77.,p.y));
  let fine=1.-smoothstep(183.,473.,at);
  let weight=mix(.704,veil,fine);
  return s*(f.embers.x*height*weight*(1.-smoothstep(381.,541.,at)));
}
fn farBeam(p:vec3f)->f32{
  let projected=(f.valleySun*vec4f(p,1.)).xyz;
  let relief=textureSampleCompareLevel(ridgeLight,sunTap,ndcToUv(projected.xy),projected.z-.000105);
  return relief*sunThroughCloud(p);
}
fn valleyMist(p:vec3f,h:f32,t:f32)->vec3f{
  let w=p.xz-t*vec2f(1.947,.428);
  let origin=spin(w,.308);
  let thermal=noise(origin*vec2f(.000948,.00211));
  let gust=textureSampleLevel(lifted,smoothCoast,fract(
    vec3f(origin*vec2f(.000299,.000551)+.114*thermal,.142+h*.00234)),0.);
  let lift=gust.x;
  let pocket=noise(w*vec2f(.00211,.00269)+thermal-h*vec2f(.004,.003));
  let curling=noise(spin(w,-.077)*vec2f(.0067,.01197)+pocket+.015*h);
  let drift=noise(origin*vec2f(.0173,.0321)+.84*curling+.037*h);
  let body=.331*thermal+.352*pocket+.246*curling+.17*drift+.244*lift;
  let sponge=smoothstep(.218,.836,body);
  // Thermal inversion. Patchy suspended dust, steam at the shoreline
  // and the general moist layer each have a distinct falloff. A higher
  // layer filled by convective lift breaks apart in crosswinds.
  let line=21.+93.*thermal+36.*pocket+44.*lift;
  let edge=smoothstep(.438,.919,body);
  let inversion=(1.-smoothstep(line-22.,line+41.,h))*sponge;
  let veil=exp(-square((h-line)/33.))*edge*edge;
  let broken=exp(-h*.00369)*smoothstep(.056,.614,lift);
  let dry=exp(-h*.00481)*(.000141+.000114*sponge)+.000039*inversion;
  let wet=exp(-h*.0413)*(.000152+.000558*edge)+.000548*veil+
          .000136*inversion*inversion+.000397*broken;
  let gas=.000161*exp(-h*.001457);
  // Wind tears the upper lobe of the inversion into filaments. At
  // high incidence the camera crosses these before seeing the roofs.
  let m=spin(w,.74);
  let ridge=noise(m*vec2f(.0011,.0031)+.06*pocket);
  let breaks=noise(m*vec2f(.00263,.0063)+.33*ridge+.1*thermal);
  let trails=noise(m*vec2f(.0083,.0206)+.72*breaks+.27*curling);
  let filament=smoothstep(.566,.792,.421*ridge+.343*breaks+.236*trails);
  let level=252.+218.*thermal+83.*pocket+37.*trails;
  let windbreak=exp(-square((h-level)/(.361*level)))*filament;
  // Torn edges of lower cloud over the salt meadows. Integrate these
  // into the same sunlit volume so they have their own parallax.
  let gulf=smoothstep(748.,1780.,length(w));
  let curl2=noise(m*vec2f(.00277,.00394)+vec2f(.564,.31)*breaks);
  let eddy2=noise(m*vec2f(.0079,.0128)+curl2*.63+trails*.12);
  // Shredded edges at different heights drift across the sun shafts.
  // Valley moisture and high sea haze have different characteristic scales.
  let wisp=noise(spin(m,-.93)*vec2f(.0143,.0184)+.831*eddy2+vec2f(curl2,.163*trails));
  let edge2=smoothstep(.559,.79,thermal*.132+curl2*.392+eddy2*.243+trails*.117+wisp*.116);
  let tatters=gulf*exp(-square((h-548.-218.*ridge-104.*eddy2)/146.))*edge2;
  let filaments=windbreak*(.643+.713*wisp);
  return f.air.z*vec3f(gas*.711,dry*.832,wet*.781+.0011*filaments+.0*tatters);
}

// Metres of suspended material in a column. A connected band of humid
// air sits in the basin. At roof height both the low particles and their
// illumination depend on the spaces between the buildings. Damp lanes
// carry a much shallower bank of colder droplets drifting off the water.
// Light that has already struck a wave can enter a shadow from below.
// Read the same evolving, depth-resolved light planes used on the walls.
// At a glancing angle the forward lobe faces the observer on the quay.
@group(1) @binding(13) var canalSun:texture_3d<f32>;
// Estimate shelter from four parallel light paths through the leaves
// and pergolas. A shaded pocket can hold suspended moisture long after
// the open street warms up. The centre ray still has to see real sun.
fn shelterAt(p:vec3f,fraction:f32)->f32{
  if(fraction<.015){return .0;}
  let c=(f.shadow[2]*vec4f(p,1.)).xyz;
  let r=max(abs(c.x),abs(c.y));
  if(r>.95||c.z>=1.||c.z<=.0){return .0;}
  let uv=ndcToUv(c.xy);
  let a=vec2f(.0185,.0096);
  let b=vec2f(-.0096,.0185);
  let gap=(textureSampleCompareLevel(localLight,sunTap,uv+a,c.z)
          +textureSampleCompareLevel(localLight,sunTap,uv-a,c.z)
          +textureSampleCompareLevel(localLight,sunTap,uv+b,c.z)
          +textureSampleCompareLevel(localLight,sunTap,uv-b,c.z))*.25;
  return (1.-gap)*(1.-smoothstep(.78,.95,r))*fraction;
}
fn waterVeil(p:vec3f,ray:vec3f,lit:f32,weight:f32)->f32{
  if(weight<=.001||p.y<=.021||p.y>=5.96){return .0;}
  let flow=normalize(-f.sun.xz);
  let space=transpose(mat2x2f(vec2f(flow.y,-flow.x),flow));
  let cells=vec2f(.5,1.5);
  let zero=floor((space*f.focus.xz)/cells+.5)*cells;
  let coord=(space*p.xz-zero)/vec2f(40.,36.);
  let radius=max(abs(coord.x),abs(coord.y));
  if(radius>=.49){return .0;}
  let photon=reflectedPower(canalSun,smoothCoast,coord,p.y);
  // A finite angular footprint for rays reflected by a wind-roughened
  // surface. Use the measured mean elevation to separate it from the sun.
  let az=-dot(flow,ray.xz)*sqrt(max(.0,1.-photon.y*photon.y))-ray.y*photon.y;
  let fwd=.067+.643*scattering(clamp(az,-1.,1.),.548);
  let attenuation=(1.-smoothstep(.347,.49,radius))*(1.-smoothstep(2.41,5.96,p.y));
  return fwd*lit*weight*attenuation*photon.x/(.81+1.92*photon.x);
}
struct Suspension {dust:f32,drops:f32,open:f32,returning:f32,drift:f32}
fn particulates(p:vec3f,t:f32,h:f32,cell:f32,bank:f32)->Suspension{
  if(h>17.||p.y<-.19){return Suspension(0.,0.,1.,0.,0.);}
  let uv=p.xz/1536.+.5;
  let edge=textureSampleLevel(channel,smoothCoast,p.xz/6144.+.5,0.).xy;
  let wall=textureSampleLevel(clearance,smoothCoast,uv,0.).xy;
  let mark=textureSampleLevel(courtyard,smoothCoast,p.xz/1408.+.5,0.);
  let coast=smoothstep(-.71,1.39,edge.x*15.-1.);
  let opening=mix(wall.x,1.,smoothstep(2.31,11.87,h));
  let w=p.xz-vec2f(.71,.388)*t;
  let a=noise(w*vec2f(.136,.249)+p.y*vec2f(.238,-.441));
  let swirl=noise(spin(w,.24)*.644+vec2f(.048,.076)*t+a+.376*p.y);
  let curl=smoothstep(.413,.84,.331*cell+.317*a+.213*swirl+.186*bank);
  let cap=mix(.697,3.92,curl);
  let floor=1.-smoothstep(.029,cap,h);
  let heavy=coast*floor*(.019+1.126*curl*curl);
  let moisture=(1.-smoothstep(1.34,9.17,h))*(.131+.877*coast)*(.077+1.38*bank*bank*bank);
  let spray=f.weather.x*(.0149*heavy+.00296*moisture);
  let trail=saturate(.173+1.031*mark.b+.548*mark.w-.32*mark.g);
  let road=(1.-coast)*(1.-.746*edge.y)*smoothstep(1.22,1.963,h);
  let thick=(1.-smoothstep(2.17,4.83+5.73*curl,h))*(.051+1.863*curl*curl*curl);
  let prismatic=road*(.0138*trail*thick+.00142*(1.-smoothstep(3.5,12.4,h))*bank);
  let drift=vec3f(w.x*.028+.143*h,w.y*.024-.122*h,.521*a+.231*h);
  let haze=textureSampleLevel(lifted,smoothCoast,fract(drift),0.).x;
  let dust=f.air.z*(prismatic+.0089*haze*thick*road);
  let reflection=wall.y*(1.-smoothstep(1.63,9.92,h));
  // A thin, wind-driven layer over the canal and between the roofs.
  // Banks shed moisture into gaps in the moving canopy. The two cell
  // sizes are in world space. Air inside a house stays transparent.
  let height=1.-smoothstep(.71,4.08+5.43*bank,h);
  let low=1.-smoothstep(.221,.57,f.sun.y);
  let billow=smoothstep(.319,.814,.48*a+.29*swirl+.23*bank);
  let streak=smoothstep(.268,.839,.651*haze+.349*swirl);
  let wake=height*(.083+.724*billow+.667*streak*streak);
  let veil=low*f.weather.x*wake*(.483+.517*opening);
  let vapour=coast*(.000386+.005963*billow*billow*billow);
  let ribbon=coast*height*(.000114+.0051*pow(billow,3.)+.00341*streak*streak);
  let pollen=road*(.00144+.00381*trail);
  return Suspension(dust+veil*pollen,spray+veil*(vapour+ribbon),opening,reflection,veil*(.47+.53*coast));
}

@group(1) @binding(12) var solid:texture_depth_2d;
@compute @workgroup_size(8,8)
fn integrateAir(@builtin(global_invocation_id) gid:vec3u,@builtin(local_invocation_index) lane:u32,@builtin(workgroup_id) block:vec3u){
  let size=textureDimensions(medium);
  var finish=size.z;
  if(hiddenAir){finish=beamEnd(lane,vec2i(block.xy)*8,size.xy,size.z);}
  if(any(gid.xy>=size.xy)){return;}
  let pixel=vec2f(gid.xy);
  let uv=(pixel+.5)/vec2f(size.xy);
  let ray=unit(projectBack(uv,.00025)-f.eye.xyz);
  let mu=dot(f.sun.xyz,ray);
  let solar=sunSpectrum()*f.params.y;
  // Below a low sun the second path through the valley can cross
  // several hundred metres of smoke, vapour and suspended dust.
  // The ground light is already metered. These are excess columns
  // seen by the local phase function over the first city blocks.
  let slant=1./max(.092,f.sun.y);
  let twilight=1.-smoothstep(.195,.662,f.sun.y);
  let sunUp=f.sun.y>.6;
  // The overhead sky is also an extended source. Light reaching the
  // forward lobe through another aerosol layer has a less selective
  // spectrum than light straight from the sun. Integrate both terms
  // in the air volume so a solid can still stop the light.
  let forward=twilight*smoothstep(.484,.938,mu);
  let primary=vec3f(1.)+forward*vec3f(-.124,-.023,.122);
  let returnBeam=forward*vec3f(.543,.692,.881);
  // A broad molecular lobe, a fine forward peak for the humid layer,
  // and a warmer, less transparent return at the level of the stalls.
  let blue=vec3f(.387,.755,1.431);
  let zenith=vec3f(.164,.295,.511);
  let rayleigh=solar*(.05968*(1.+mu*mu))*blue;
  let bulk=solar*select(.397*scattering(mu,.68)+.066*scattering(mu,.857),
    .414*scattering(mu,.69)+.064*scattering(mu,.862),sunUp);
  let pollen=solar*vec3f(1.,.792,.561)*(.971*scattering(mu,.584)+.0094);
  let mist=solar*(.586*scattering(mu,.657)+.151*scattering(mu,.822));
  let ground=vec3f(.159,.127,.103)*select(.69,.96,sunUp);
  let dome=skyIrradiance(f.eye.xyz,ray);
  let ambient=mix(.389*zenith+.269*dome.rgb,ground,.367+.291*ray.y);
  // Above the city, secondary light arrives across an extended solid
  // angle. The upper hemisphere is bright sky and clouds. The lower
  // hemisphere is sky reflected off lake, roofs and green foothills.
  // Take the low harmonics of the phase function by separating the two
  // contributions. A clear gas and the forward peak of dust integrate
  // the same incident field with different weights.
  let vault=skyIrradiance(f.eye.xyz,vec3f(.0,1.,.0)).rgb;
  let surface=mix(vec3f(.119,.163,.165),vec3f(.32,.243,.153),sunThroughCloud(f.eye.xyz));
  let angular=mix(vault,dome.rgb,.449);
  let skyWindow=throughWindow(vec3f(.0,1.,.0),1.);
  let diffuse=mix(surface,mix(angular,skyWindow,.618),saturate(.5+.39*ray.y));
  let isotropic=.5*(skyWindow+surface);
  let wide=solar*scattering(mu,.411);
  let multiple=select(.668,.819,sunUp);
  var flux=vec3f(0.);
  var diffuseSun=vec3f(0.);
  var remaining=1.;
  var distance=0.;
  var jitter=fract(ig(pixel)+.618034*(f.sun.w%32.));
  let t=f.eye.w;
  let hazeColour=select(vec3f(1.,.688,.417),vec3f(1.,.958,.862),sunUp);
  let sky=vec3f(.149,.294,.663)*(.827+.554*mu*mu);
  let aerosolBeam=solar*(.368*scattering(mu,.586)+.037*scattering(mu,.816));
  let liquidBeam=solar*(.427*scattering(mu,.694)+.079*scattering(mu,.841)+.0081);
  for(var k=0u;k<finish;k++){
    let next=airDistance((f32(k)+.5)/f32(size.z));
    let step=next-distance;
    let at=distance+.5*step;
    let p=f.eye.xyz+ray*at;
    let h=max(0.,p.y);
    // The opaque interface consumes the eye integral at lake height.
    // Deeper refraction has its own attenuation in the water pass.
    // Carry a guard interval for the trilinear and cross-ray filter.
    if(f.eye.y>.34&&p.y< -1.37-.018*at){
      for(var z=k;z<finish;z++){
        textureStore(medium,vec3u(gid.xy,z),vec4f(flux,remaining));
      }
      return;
    }
    if(at>541.){
      // Use smaller stratified intervals for sunlight than for particle
      // density. A narrow opening between clouds can cross a whole cell.
      let quarter=ray*(step*.25);
      let centre=p+quarter*((jitter-.5)*.578);
      let solarPath=(farBeam(centre-1.5*quarter)+farBeam(centre-.5*quarter)+
         farBeam(centre+.5*quarter)+farBeam(centre+1.5*quarter))*.25;
      // The upper air in the anti-solar direction has a broad return
      // lobe. Incident skylight partly fills the underside of the banks.
      let backscatter=smoothstep(.09,.499,-mu)*smoothstep(.009,.102,ray.y);
      let illumination=mix(solarPath,.631,.68*backscatter);
      let far=valleyMist(p,h,t)*vec3f(1.,1.-.254*backscatter,1.-.544*backscatter);
      let density=far.x+far.y+far.z;
      let tau=density*step;
      let local=1.-exp(-tau);
      let gas=sky+rayleigh*(.081+.182*illumination);
      let dust=vec3f(.128,.221,.345)+illumination*(.131*hazeColour+aerosolBeam);
      let drops=vec3f(.103,.186,.286)+illumination*(.198*hazeColour+liquidBeam);
      // Integrate transmission between cloud and cell as well as the
      // observer path. Light removed from the beam partly fills the
      // diffuse lobes. Preserve large sun shafts at the inversion.
      let exposed=mix(mix(.645,.28,FAR_CONTRAST),1.,illumination);
      // The painted walls and lime paving under the observer occupy a
      // vanishing solid angle above the lake. Over the shore the lower
      // lobe sees a dark, green slope. A cloud above that slope, rather
      // than the one at the eye, controls the secondary solar radiance.
      let overHills=smoothstep(762.,2141.,length(p.xz));
      let lowField=mix(vec3f(.081,.159,.196),vec3f(.097,.176,.068),overHills);
      let skyReturn=mix(vec3f(.109,.144,.153),vec3f(.059,.096,.053),overHills);
      let lower=skyReturn*(.822+.178*illumination)+lowField*illumination;
      // Aerosols close to the ground absorb some of the light. Apply
      // single scattering albedo to the source only. Extinction must be
      // unchanged for a ray looking past the layer into clear sky.
      let nearSurface=exp(-h*.0057);
      let wetAlbedo=1.-vec3f(.138,.084,.107)*nearSurface;
      let dryAlbedo=1.-vec3f(.177,.121,.149)*nearSurface;
      let outside=smoothstep(541.,1644.,at)*(.891-.467*smoothstep(218.,867.,h));
      let lowerDelta=outside*(lower-surface);
      let isoAbove=isotropic+.5*lowerDelta;
      let upperHalf=diffuse+(.5-.39*ray.y)*lowerDelta;
      let colourAir=mix(gas,(isoAbove*exposed+rayleigh*illumination)*vec3f(.751,.928,1.037),multiple);
      let colourDust=mix(dust,(upperHalf*(.837+.163*exposed)+wide*illumination)*vec3f(.946,.95,.923),multiple);
      let colourWet=mix(drops,(upperHalf*.971+liquidBeam*illumination*1.71)*vec3f(.98,.991,1.),multiple);
      let color=(colourAir*far.x+colourDust*dryAlbedo*far.y+colourWet*wetAlbedo*far.z)/max(1e-8,density);
      // The upper valley receives the full diffuse bank. At high
      // altitudes the overhead optical depth falls away with height.
      // Most of the forward fill travels through moisture in the
      // first few tens of metres. The higher ridges see dry air.
      let halo=(1.-smoothstep(171.,1094.,h))*(1.-.802*smoothstep(26.,163.,h));
      // Thin aerial haze lit only through cloud gaps and over ridges.
      let descent=smoothstep(.37,.932,-ray.y);
      let aerialSigma=f.air.z*SHAFT_AERIAL*exp(-h/SHAFT_HIGH)*(1.-smoothstep(2000.,7000.,at))*(1.-.276*descent);
      let aerialLight=solar*vec3f(1.,.94,.84)*shaftPhase(mu)*SHAFT_GAIN*illumination*exposed
        +AERIAL_FILL*mix(isotropic,diffuse,.5);
      let fogSigma=f.weather.y*FOG_DENSITY*FOG_FAR*fogColumn(f.eye.y+ray.y*distance,ray.y,step)*(1.-smoothstep(3500.,7500.,at));
      let fogLight=solar*vec3f(1.,.94,.84)*fogPhase(mu)*FOG_GAIN*illumination*exposed+FOG_FILL*mix(isotropic,diffuse,.5);
      let both=density+aerialSigma+fogSigma;
      let taken=1.-exp(-both*step);
      let cover=mix(1.,.887+.143*illumination,descent);
      let mixed=(color*density*(primary+returnBeam*halo)*cover+aerialLight*aerialSigma+fogLight*fogSigma)/max(1e-9,both);
      flux+=remaining*taken*mixed;
      remaining*=1.-taken;
      textureStore(medium,vec3u(gid.xy,k),vec4f(flux,remaining));
      distance=next;
      jitter=fract(jitter+.41421356);
      continue;
    }
    let w=p.xz-vec2f(.693,.341)*t;
    let broad=noise(w*.0097+vec2f(.013,-.021)*h);
    let fine=noise(spin(w,.187)*.0573+vec2f(.073,.0361)*h+.173*broad);
    let eddy=smoothstep(.248,.89,broad*.62+fine*.473);
    let bank=smoothstep(.339,.827,.374*broad+.546*fine+.096*noise(w*.231+t*.067));
    let q=particulates(p,t,h,eddy,bank);
    // Concentrate the moving column at openings. The initial
    // metres stay transparent over a dry street, with a narrower
    // veil on a bright backlit canal.
    let gate=smoothstep(6.,64.,at);
    let dawn=1.-smoothstep(.221,.57,f.sun.y);
    let window=dawn*(1.-smoothstep(13.,42.,at));
    // Give a beam room between the crown and the ground. Fractional
    // shadow coverage comes from the geometry itself. Frame motion changes
    // the seen column, never its density at a fixed point.
    let shafts=window*min(1.,q.drift*1.96+q.open*.529);
    let pocket=shelterAt(p,shafts);
    // Dust separates from damp air at the quay. Backlight is strongest
    // in the foliage gaps. Disperse it above roof height, letting distant
    // silhouettes stay crisp even when a cooking fire is in the foreground.
    let edgeOfShade=smoothstep(.022,.875,pocket);
    let rayWork=window*(.016+4.168*edgeOfShade);
    let lowBeam=window*smoothstep(.34,1.361,h)*(1.-smoothstep(4.8,8.6,h));
    let setting=lowBeam*(.37+.63*bank)*(.53+.47*q.open);
    let pollenVeil=setting*edgeOfShade*(.00384+.0218*q.drift);
    let dust=q.dust*mix(.071,.441,gate)*(1.-.228*twilight)+q.dust*rayWork*.576+pollenVeil;
    // Strong daylight evaporates much of the suspended water
    // above the thin, continuously replenished sheet at the surface.
    let evaporation=select(1.,1.-.571*smoothstep(.34,2.29,h),sunUp);
    let vapor=q.drops*(mix(.217,.662,gate)*evaporation*(1.-.346*twilight)+.261*rayWork);
    // Tie the near extinction to the layered reference at this
    // height. Farther off the survey takes over in the same volume.
    let layer=twilight*(1.-smoothstep(21.,109.,h));
    let gas=f.air.z*mix(.000101+.000132*exp(-h*.0131),.000044,layer);
    let veil=exp(-h*.0487)*(.157+eddy*eddy*1.931);
    // A broad, humid boundary layer sits above the dusty streets. Its
    // top breaks up as the lake breeze meets warmer columns over land.
    // Keep the same extinction at the interface to the valley solver.
    let wisps=spin(p.xz-t*vec2f(1.947,.428),.308);
    let inversion=noise(wisps*vec2f(.0031,.0063)+.0028*h);
    let depth=1.-smoothstep(.0,63.+114.*inversion,h);
    let basin=depth*(.000178+.000663*inversion*inversion)*select(.624,1.,sunUp);
    // A shallow boundary layer is topped by drier free air. Local
    // moisture abuts the warm columns rising off the sunlit roofs.
    let clear=select(1.,.422+.689*(1.-smoothstep(6.,52.,h)),sunUp);
    let aerosol=f.air.z*(.000115+.000383*veil+basin)*clear*(1.-.178*layer);
    let field=freeColumn(p,t,broad,fine,bank,at);
    let ash=.0137*field.x;
    let silver=.0107*field.y;
    let density=gas+aerosol+dust+vapor+ash+silver;
    let removed=1.-exp(-density*step);
    let span=ray*(.25*step);
    let centre=p+span*((jitter-.5)*.623);
    // Integrate the fast, sharp change at the lip of a shadow.
    let local=(transmission(centre-1.5*span)+transmission(centre-.5*span)+
       transmission(centre+.5*span)+transmission(centre+1.5*span))*.25;
    // The light at the tip of a shaft can be an entire block away
    // from its centre. Integrate the cloud footprint along the ray,
    // just as for a narrow shadow on a floor.
    var sun=sunThroughCloud(p);
    if(step>17.){
      sun=sun*.294+.353*(sunThroughCloud(centre-1.413*span)+sunThroughCloud(centre+1.413*span));
    }
    // Integral of the overhead column for two droplet scales and
    // the mineral layer. Include a short extra path through the local
    // plume. Thick shafts should shade their own interior.
    let suspended=vec3f(.000148,.000432,.000521);
    let heights=vec3f(267.,38.,6.85);
    let column=dot(suspended*heights,exp(-h/heights));
    let stove=(ash+.72*silver)*4.6+(dust+vapor)*mix(9.3,3.54,dawn);
    let through=exp(-slant*f.air.z*column-min(.739,stove*slant));
    let visibility=local*sun*mix(1.,through,layer);
    let environment=ambient*(.186+.817*q.open)*(.486+.514*sun);
    let reflected=environment+ground*(.172+visibility*q.returning*2.35);
    let urban=ash*(.46*bulk+wide*.409)+silver*(.414*mist+.546*liquidBeam);
    let amber=mix(vec3f(1.08,1.,.88),vec3f(1.393,1.074,.749),window);
    let source=(rayleigh*gas+bulk*aerosol+amber*(pollen*dust+mist*vapor)+urban)/max(.000001,density);
    // Backlight reflected by nearby roofs and the ground also enters
    // the suspended layer, including inside a cast shadow. This is the
    // low angular frequency part of the field.
    if(k%5u==0u){
      diffuseSun=vec3f(0.);
      if(h<10.&&at<68.&&f.focus.w>.5){
        diffuseSun=reflectedSunlight(p,-ray,vec3f(0.)).rgb;
      }
    }
    let load=(dust+vapor+ash+silver)/max(.000001,density);
    let reflectedBeam=waterVeil(p,ray,sun,window*min(q.drift*1.19,1.));
    let glint=solar*vec3f(1.,1.083,1.193)*(reflectedBeam*load*f.shallows.z*3.61);
    // Close to a gap, warm dust sees the full sun through the actual
    // four sub-cell visibility samples. The same leaves and sagging mats
    // can occult it in flight. The opposite side remains open, cool shade.
    let scatteredEdge=pollen*visibility*max(.0,mu)*pollenVeil/max(.000001,density);
    let foreground=reflected+source*visibility*(1.+window*.79)+glint*1.53+diffuseSun*(.137+.644*load)+1.623*scatteredEdge;
    let altitude=1.-exp(-.027*h-.0037*at);
    let distanceLight=mix(isotropic,diffuse,.688)*(.743+.257*sun)+source*visibility;
    let emission=mix(foreground,distanceLight,multiple*altitude*(1.-.953*load));
    // Fraction of the forward lobe coupled to the longer sky path.
    // The first few metres admit almost no secondary contribution.
    let screenLayer=1.-.802*smoothstep(26.,163.,h);
    let reach=smoothstep(43.,164.,at)*(1.-smoothstep(171.,1094.,h))*screenLayer;
    // Sunlit aerosol whose only bright source is the direct beam.
    // Shadow maps cut it into shafts; shadowed air keeps a dim sky fill.
    let breakup=mix(1.,.25+1.5*bank*(.55+.45*eddy),SHAFT_BREAKUP);
    let streetLayer=exp(-h/SHAFT_TOP)*smoothstep(3.,16.,at)*(1.-smoothstep(300.,541.,at));
    let highLayer=(SHAFT_AERIAL/SHAFT_DENSITY)*exp(-h/SHAFT_HIGH)*smoothstep(40.,160.,at);
    let shaftSigma=f.air.z*SHAFT_DENSITY*(streetLayer*breakup+highLayer);
    let shaftLight=solar*vec3f(1.,.93,.81)*shaftPhase(mu)*SHAFT_GAIN*visibility
      +SHAFT_FILL*mix(isotropic,diffuse,.5)*(.55+.45*q.open);
    let shade=mix(1.-SHADOW_DEPTH,1.,visibility);
    // Low water mist: patchy (bank/eddy), absent in the first metres so
    // it never sits on the lens, lit by the same shadowed direct beam.
    let fogSigma=f.weather.y*FOG_DENSITY*fogColumn(f.eye.y+ray.y*distance,ray.y,step)
      *(.35+.65*bank*(.6+.4*eddy))*smoothstep(4.,18.,at);
    let fogLight=solar*vec3f(1.,.95,.86)*fogPhase(mu)*FOG_GAIN*visibility
      +FOG_FILL*mix(isotropic,diffuse,.5)*(.55+.45*q.open);
    let total=density+shaftSigma+fogSigma;
    let taken=1.-exp(-total*step);
    let mixed=(emission*shade*density*(primary+returnBeam*reach)+shaftLight*shaftSigma+fogLight*fogSigma)/max(1e-9,total);
    flux+=remaining*taken*mixed;
    remaining*=1.-taken;
    textureStore(medium,vec3u(gid.xy,k),vec4f(flux,remaining));
    distance=next;
    jitter=fract(jitter+.41421356);
  }
}
`,N0=new URLSearchParams(globalThis.location?.search).get("look")==="base",H0={abrasion:I0,suspension:O0,interfaceCode:D0,mistCode:V0,skyline:W0,meterCode:$0,filmCode:N0?ic.replace("const VENICE_PRINT=1.;","const VENICE_PRINT=0.;"):ic},lc={mexica:[[1199.25,533.25],[1082.25,6.75]],venice:[[677.25,1550.25],[1208.25,641.25],[263.25,92.25]],london:[[1527.75,155.25],[182.25,596.25],[11.25,1658.25]]},cc=339;function Y0(e,o,a){const[n,t,c]=o;if(!(t>.05&&Math.abs(Math.hypot(n,t,c)-1)<1e-5&&Object.hasOwn(lc,a)))throw Error("Invalid cloud illumination");const r=Ce(.164,.476,t),l=Sc(o),s=l?[11.86,9.34568,6.15534]:t>.6?[12.016,10.593,8.91]:[9.631+.579*r,5.94+2.196*r,2.898+2.963*r],[d,u]=l?[879.75,483.75]:lc[a][t>.6?1:t<.25&&a!=="mexica"?2:0];e.set([...s,26,d-cc*n/t,u-cc*c/t,n/t,c/t],304)}const fc="const lampMetres="+Zc.toFixed(1)+`;
`+lu+cu+Y2,X0=`const venetianGlass=true;
const venetianPalette=`+(new URLSearchParams(globalThis.location?.search||"").get("palette")==="off"?"false":"true")+`;
`,pa=e0.replace("fn shade(",X0+t0+`
fn shade(`),dc=`const tidalRiver=false;
`+l0,ft=Ac(globalThis.location?.search),mt=`const lagoonEdition=true;
`+V2+Z1,{round:ma}=Math,kn="depth32float",Is={format:kn,depthWriteEnabled:!0,depthCompare:"less"},jt={...Is,depthCompare:"greater"},uc={...jt,depthWriteEnabled:!1,depthCompare:"greater-equal"},_t={format:"rgba16float"},nn={format:"rgba16float"},En=e=>({view:e.createView({mipLevelCount:1}),loadOp:"clear",storeOp:"store"}),Bo=(e,o=1)=>({view:e instanceof GPUTexture?e.createView():e,depthClearValue:o,depthLoadOp:"clear",depthStoreOp:"store"}),K0=ru(.75019*ft[0],Math.sqrt(1-.75019**2*(1-ft[1]**2)),.75019*ft[2]);function bn(e,o,a,n,t=ft){return J1(e,o,a,n,t)}function hc(e,o,a,n,t=!1,c="full"){const r=a?"fn hullEdge(v:Placed)->f32{return waves(v.p.xz,distance(f.eye.xyz,v.p)).z;} fn hullLine(v:VS,d:f32)->f32{return v.rim.x;}":"fn hullEdge(v:Placed)->f32{return 0.;} fn hullLine(v:VS,d:f32)->f32{return waves(v.p.xz,d).z;}",l=gc+ou+N2+n0+r,s=mt+Rs+l+e+H2+K2+J2+Z2+Q2+dc;function d(f){if(c==="split")return pa+D2;if(c!=="portable")return pa;const i=pa.indexOf("fn shade("),p=pa.indexOf("struct Film {",i);if(i<0||p<i)throw Error("Missing material fragment boundary");const m="fn portableCoverage(v:VS){"+(f?"checkCoverage(v);":"")+`}
`;return pa.slice(0,i)+m+a0+`
`+pa.slice(p)}const u=c==="portable"?"Portable · ":c==="split"?"Split · ":"",h=[[u+"Direct radiance, shadows and poses",s+W1+`fn rejectPixel(a:bool){ if(a){discard;} }
`+d(!0)],[u+"Opaque city",(n?`enable clip_distances;
`:"")+s+`fn rejectPixel(a:bool){}
`+d(!1)+(n?$1:"")+(t?V1:"")],["Sky visibility",mt+N1],["Lake",mt+o+Rs+dc+o0+s0+i0+"fn raceFacet(w:vec4f,q:vec2f,d:f32,dx:vec2f,dy:vec2f)->vec4f{return w;}"+r0+H1+Y1+X1+K1(1)]];return{rig:l,modules:h}}async function Z0(e,o){const{device:a,layout:n}=e,t=GPUShaderStage.VERTEX,c=GPUShaderStage.FRAGMENT,r=GPUShaderStage.COMPUTE,l=t|c,s={viewDimension:"2d-array"},d=a.limits.maxSampledTexturesPerShaderStage<20,u=d?t:l,h=[[l|r,"uniform"],[c,"float",s],[c,"float",s],[c,"filtering"],[c|r,"float"],[l|r,"filtering"],[l,"uniform"],[u,"float"],[u,"float"],[l,"filtering"],[u,"float"],[u,"float"],[c,"read-only-storage"]],f=n("Camera, time and art",h),i=n("Lake camera",h.map((m,y)=>y===1||y===2?null:[4,7,8,10,11].includes(y)?[l|r,"float"]:[6,9].includes(y)?[l|r,m[1]]:m)),p=await t2(e,f,mt,o);return{compact:d,frameSlots:h,globals:f,waterFrame:i,painted:p}}async function J0(e,o,a,n,t,c,r,l=()=>{}){const{device:s,tex:d,buffer:u,layout:h,pipelineLayout:f,group:i,shader:p,info:m}=e,{roomCode:y,openRoomCode:x,chartFloats:v,writeCharts:g}=c.level.radiance,w=Ql+Fi+Ri+x+fc,b=Ql+Fi+Ri+y+fc,k=y1(e),[z,S,q]=await Promise.all([b1(e,a.filter),E2(e,t,c,o.pack.models.wings.tips,ft[1]),q2(e,c.boats)]),T=O2(e,c),C={...gp(e,S.water,q,T),buoyancy:nu};l("Stirring the crowds",.8);const L=await Fp(e,o,W2,k1+gc+$2+z1+S1+T1+q1,w1,c.occluders,uu,C,du,fu),{compact:A,frameSlots:j,globals:P,waterFrame:F,painted:B}=r;GPUShaderStage.VERTEX;const R=GPUShaderStage.FRAGMENT,G=GPUShaderStage.COMPUTE,I={viewDimension:"2d-array"},U=[R,"float",{viewDimension:"3d"}],M=[[R,"depth",I],[R,"depth"],[R,"depth"],[R,"depth"],[R,"comparison"],null,[R,"float"],[R,"filtering"],U,U,U,[R,"read-only-storage"],U,[R,"float"],[R,"float"],[R,"read-only-storage"],[R,"depth"],U,[R,"read-only-storage"]],_=fe=>fe.map((se,ne)=>ne<8||ne===12||ne===16?se:null),O=h("Sun and sky visibility",_(M)),E=h("Sun, sky and indirect radiance",M);m.hullSamples=A?"vertex":"fragment";const W=h("Planar reflection",[[R,"float"],[R,"depth"],[R,"float"],[R,"depth"]]),H=h("Horizon integration",[[G,"depth"],[G,"depth"],[G,"write-only",{format:"rgba16float"}]]),D=s.features.has("clip-distances"),N=m.lighting==="late"?A1(e,P,L.materials,E):null,ae=globalThis.location?.search,Q=P1(m,ae),ie=new URLSearchParams(ae).get("materials")==="split",$=N?Q==="portable"?Q:"full":ie?"split":Q,Y=fe=>fe.map((se,ne)=>ne===14?null:se),K=$==="split"?h("Light after materials",Y(M)):null,X=K?L1(e,j,P,L.materials,K,O):null;m.materials=$;const{rig:te,modules:me}=hc(b,w,A,D,!!N,$),[re,ge,be,xe]=await Promise.all(me.map(([fe,se])=>p(fe,se))),ue=f(P,L.materials);l("Casting light and shadow",.853);const je=f(P,L.materials,E),J=f(F,L.materials,O,W),_e=f(P);function Te(fe,se,ne,Ie,Z,le,Je,Qe){return s.createRenderPipelineAsync({label:fe,layout:ne,vertex:{module:se,entryPoint:Ie,buffers:Qe},fragment:{module:se,entryPoint:Z,targets:le},primitive:{topology:"triangle-list",cullMode:"none"},depthStencil:Je}).catch(Ve=>{const ct=Error(fe+" · "+Ve.message,{cause:Ve});throw ct.reason=Ve.reason,ct})}const Pe={...Is,depthBias:1,depthBiasSlopeScale:1.11,depthBiasClamp:63e-5},tt=new URLSearchParams(globalThis.location?.search).get("relay")!=="0",Xe=[{format:"r32uint"}],Se=[_t,nn,{format:"rg32uint"},{format:"rg32uint"}],de=[_t],ye={...jt,depthWriteEnabled:!1,depthCompare:"always"},Oe={...jt,depthCompare:"equal",depthWriteEnabled:!1},Ke=C1(m,async fe=>{let se=re,ne=ge;if(fe!==$){l("Refining the daylight",.87);const zt=hc(b,w,A,D,!!N,fe).modules.slice(0,2),Ne=await Promise.all(zt.map(([qt,At])=>p(qt,At)));se=Ne[0],ne=Ne[1]}const Ie=fe==="split",Z=Ie?X.targets:N?.targets??Se,le=Ie?X.targets:N?.targets??de,Je=(zt,Ne,qt,At,aa,oa=jt)=>Te(zt,N||qt?ne:se,je,Ne,N?qt?"recordSurface":"recordStrands":Ie?"atlasPaint":At,aa,oa,mn),Qe=(zt,Ne)=>!N&&Te(zt,ne,je,"vertex","fibreTest",Ne.map(qt=>({...qt,writeMask:0})),jt,mn),Ve=(zt,Ne,qt=!1)=>Ie&&Te(zt,ne,qt?X.highland:X.config,"full",zt,Ne,ye),ct=Je("Sunlit city","vertex",!1,"opaque",Z),Ht=!N&&Je("Visible fibres","vertex",!0,"opaque",Z,Oe),Jt=Qe("Fibre coverage",Z);return{"Opaque city":Je("Opaque city","vertex",!0,"opaque",Z),"Opaque reflections":D&&Je("Opaque reflections","clipToLake",!0,"reflected",le),"Sunlit city":ct,"City mirror":Ie?ct:Je("City mirror","vertex",!1,"reflected",le),"Visible fibres":Ht,"Sunlit fibre reflections":Ie?Ht:!N&&Je("Sunlit fibre reflections","vertex",!0,"reflected",le,Oe),"Fibre coverage":Jt,"Reflected fibre coverage":Ie?Jt:Qe("Reflected fibre coverage",le),"Resolve city":N&&Te("Resolve city",ne,N.config,"full","lightSurface",Se,ye),"Resolve mirror":N&&Te("Resolve mirror",ne,N.config,"full","lightReflection",de,ye),"Town light":Ve("lightTown",Se),"Wing light":Ve("lightWing",Se),"Highland light":Ve("lightHills",Se,!0),"Town reflection":Ve("mirrorTown",de),"Wing reflection":Ve("mirrorWing",de),"Highland reflection":Ve("mirrorHills",de,!0)}}),[[Ze,rt,Re,he,Fe,ce,qe,we,ke,Ee,...Le],Qn,rn,Ue,Rn,uo,ho,Pa,ea,ee,De,Ae,Vt,st,sn,ln]=await Promise.all([Ke,tt?Te("Diffuse reflectors",re,ue,"sunlightVertex","sunSolid",Xe,Pe,mn):null,tt?Te("Perforated reflectors",re,ue,"sunlightVertex","sunCutout",Xe,Pe,mn):null,s.createRenderPipelineAsync({label:"Solid depth",layout:ue,vertex:{module:ge,entryPoint:"depthOnly",buffers:mn},depthStencil:Pe}),Te("Shadow casting",re,ue,"shadowVertex","shadowDepth",[],Pe,mn),Te("Height cache",re,ue,"shadowVertex","shadowDepth",[],Is,mn),Te("Sky",re,_e,"full","sky",[_t,nn],uc),Te("Mirrored sky",re,_e,"full","mirrorSky",[_t],uc),Te("Tidal water",xe,J,"lakeVertex","lake",[_t,nn],jt),j1(e,P,mt,Te,k,{city:c,maps:a},H0),F0(e,P,O,mt,w,Te,jt,c),w2(e,P,L.materials,mn,mt+Rs,te),x2(e,P,mt,L.cast,o),m2(e,c,o),s.createComputePipelineAsync({label:"Static sky + bounce",layout:f(P,H),compute:{module:be,entryPoint:"integrate"}}),Te("Lake bed",xe,J,"full","floorOfLake",[_t,nn],jt)]),dt=m.materials==="split"?X:null,lt=dt??N,ze=lt?.targets??Se,We=lt?.targets??de,gt=dt?Le.slice(0,3):ke,Tt=dt?Le.slice(3):Ee;dt&&(m.lighting="split");const $e={operation:"add",srcFactor:"src-alpha",dstFactor:"one-minus-src-alpha"},cn={color:$e,alpha:{operation:"add",srcFactor:"zero",dstFactor:"one"}},fn={color:$e,alpha:{operation:"max",srcFactor:"one",dstFactor:"one"}},La=await o2(e,c,mt,P,Te,[{..._t,blend:cn},{...nn,blend:fn}],{...jt,depthWriteEnabled:!1}),nt=g0(e,c,t),Zt=await F1(e,xe,F,J,Te,[_t,nn],jt,f(F,L.materials,O),lt?We:null),[po,wt,Qc]=await Promise.all([Te("Submerged roots",xe,J,"macrophyte","stipule",[_t,nn],jt),Te("Canal silversides",xe,J,"shoalVertex","silverScale",[_t,nn],jt,v0),Te("Waterborne flecks",xe,J,"marineSnow","fleck",[{..._t,blend:cn},{...nn,blend:fn}],{...jt,depthWriteEnabled:!1})]),cr=[];for(let fe=0;fe<12;fe++)for(let se=0;se<7;se++){const ne=fe*16+se*2;cr.push(ne,ne+1,ne+2,ne+1,ne+3,ne+2)}const ef=u("Tapering ribbons",new Uint16Array(cr),GPUBufferUsage.INDEX),tf=[qe,Fe],nf=[we,ce];l("Casting light and shadow",.93);const fr=await R1(e,S.water,L.cast.bones,De,C),af=await U1(e,L.quills,C,De,fr.cursor,o.pack.models.wings),dr=await M1(e,L.cast,o.company,De);De.dustCursor=dr.cursor;const V={soot:1,thermals:1,airWork:Number(new URLSearchParams(ae).get("airwork")??2),districtAir:ft[1]>.6?.738:.612,skyCache:new URLSearchParams(ae).get("skycache")==="off"?0:1,exposure:1.07,direct:1.146,indirect:1.027,quality:1,actors:.792,pose:1,receivers:1,bundles:1,early:2,visibility:6,casters:1,plume:2,fibres:1,reflectedFibres:1,wear:1,aa:1,contact:2.069,sharpness:.213,shutter:.078,glow:.027,meter:.836,vignette:.486,grounding:1,gi:1,sky:.974,bounce:1.367,bias:1,penumbra:1.281,foreground:1,decorrelate:1,garments:1,shafts:1,aerosol:.614,grade:.556,ripples:.893,reedWater:1.556,reflectivity:1,fetch:1,refraction:1,wetStone:1,rebound:1.4,skylake:1.58,mist:1,horizon:1,fog:0,solar:1,panorama:1,localLight:1,returnLight:.677,thinness:1.061,visualize:0,contactRay:1,skin:1,cloth:1,shape:1,lamps:1,embers:1,inner:1,showInner:0,templeGI:1,marketGI:1,northGI:1,wakes:1.358,swirl:.518,paving:1,depthCuts:1,sediment:1,waterWear:1};Object.assign(V,{floating:1,barbs:1,gloss:1.254,passage:1.918,billow:1}),Object.assign(V,{grade:4,glow:.036,exposure:1.144,sharpness:.194,shutter:.183,sky:.958,bounce:1.274}),ft[1]>.6&&Object.assign(V,{mist:.762,aerosol:.459,sky:1.043,bounce:1.321}),Object.assign(V,ft[1]>.6?{direct:2.281,indirect:1.107,exposure:.523,penumbra:1.39,glow:.054}:{direct:1.801,indirect:1.143,exposure:ft[1]>.26?.751:.879,penumbra:1.29,glow:.051,aerosol:.526,sky:1.093,bounce:1.39}),Sc(ft)&&Object.assign(V,{direct:1.623,indirect:1.116,exposure:.684,penumbra:1.284,glow:.061,mist:.919,aerosol:.593,sky:1.043,bounce:1.309});const ti=new URLSearchParams(globalThis.location?.search||"").get("look");ti!=="base"&&Object.assign(V,{exposure:.74,meter:.675,direct:2.6,indirect:.75,penumbra:1.29,sky:.6,bounce:3.6,mist:1.15,aerosol:.62,glow:.048,fog:.7,ripples:.85,reflectivity:.993,solar:1.1,reedWater:1.086,rebound:1.3,districtAir:.7,wakes:1.463,swirl:.671,gloss:1.026,sharpness:.136,vignette:.532,plume:2,visibility:4});for(const fe of(new URLSearchParams(globalThis.location?.search||"").get("ctl")||"").split(",")){const[se,ne]=fe.split(":");se&&se in V&&isFinite(+ne)&&(V[se]=+ne)}m.sun=Array.from(ft);const of=su(),oe=new Float32Array(312);Y0(oe,ft,"venice");const ni=new URLSearchParams(globalThis.location?.search||"").get("cloud")??(ti==="base"?null:"150,-300");if(ni){const[fe,se]=ni.split(",").map(Number);Number.isFinite(fe)&&Number.isFinite(se)&&(oe[308]+=fe,oe[309]+=se)}const rf=iu(m),ur=new Float32Array(v),ai=u("Nearby buildings",ur.byteLength,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST),dn=m.display==="buffer"&&new URLSearchParams(location.search).get("sensor")==="linear"?{frame:new Float32Array(oe.length)}:null,oi=bn([0,20,0],7340,9180,4096);oe.set(oi,180);let Ca=0;const ri=ia(),ta=ia(),sf=G1(ia(),[1,-1,1]),mo=ia();B1(mo,[0,112,0],[0,0,0],[0,0,-1]),Ci(mo,I1(ia(),-768,768,-768,768,0,128),mo);const Nt=[bn([0,12,0],782,1230,4096),null,null,null],si=d("Banks and city shadows",4096,4096,kn,0,2);function It(fe,se,ne=0,Ie=-1,Z=null){const le=L.view(fe,se,Z?.reach,Z?.guard),Je=se===Ut&&ne===2048||se===tr,Qe=tt?ne:1,Ve=Je?d("Reflected sun",Qe,Qe,"r32uint",GPUTextureUsage.COPY_SRC):null,ct=Je&&tt,Ht=u(fe+" frame",oe.byteLength,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),{grid:Jt,windView:zt,wakeView:Ne,sampler:qt}=S.water,At=[Ht,a.material,a.physical,a.trilinear,a.sky,a.skySampler,Jt,zt,Ne,qt,T,q.map,ai],aa=i(fe,P,At),oa=se===Mt?i("Lake camera",F,At.map((it,at)=>at===1||at===2?null:it)):null,Fa=Ie>=0?si.createView({dimension:"2d",baseArrayLayer:Ie,arrayLayerCount:1}):ne?d(fe,ne,ne,kn):null,go=ia();function Ra(it,at,Lt=1,ht=1e4){const St=n.position;oe.set(at,0),oe.set(ji(go,at),16),oe[129]=se===Ft?-St.y:St.y,oe[136]=se===Ft?ve.mirror.width:ve.color.width,oe[137]=se===Ft?ve.mirror.height:ve.color.height,oe[138]=se,e.write(Ht,oe);const Ga=se===Ft&&St.y<.24?0:V.visibility===6&&St.y<3.87?3:V.visibility;le.classify(it,at,St,Lt,ht,Ga,(ne||oe[137])*V.actors,V.casters,V.plume,V.pose,V.receivers&&se===Ut&&(ne===2560||Z)?n.matrix:null,Z?.axis??ft)}const xo=se===Mt?tf:nf;let Ua,pe,Ma,Me,Pt;const Yt=se===Mt?Ze:se===Ft?rt:ct?Qn:se===Ut?Ue:null,Ge=se===Mt||se===Ft,Xt=se===Mt?Re:se===Ft?he:se===nr?uo:ct?rn:Rn;function ra(it,at,Lt,ht=0){at||it.setPipeline(Xt),it.setBindGroup(0,aa),Ge&&it.setBindGroup(2,di),le.draw(it,at,Xt,Lt,ht?xo:null,ht>1)}function pn(it,at,Lt=0){const ht=(se===Mt?ze:se===Ft?We:ct?Xe:[]).map(Ga=>Ga.format),St=s.createRenderBundleEncoder({label:fe,colorFormats:ht,depthStencilFormat:kn});return ra(St,it,at,Lt),[St.finish({label:fe})]}function bf(){Ua=pn(),Yt&&(pe=pn(Yt),Ma=pn(Yt,!0)),Ge&&Yt&&!N&&(Me=pn(Yt,!0,1),Pt=pn(Yt,!0,2))}function vi(it){const at=V.early>1,Lt=at&&Yt&&Ge&&!N?se===Mt?V.fibres:V.reflectedFibres:0;if(Ua&&V.bundles){const ht=Lt===2?Pt:Lt===1?Me:at?Ma:pe;it.executeBundles(V.early&&ht?ht:Ua)}else ra(it,V.early&&Yt,at,Lt)}function wf(it,at,Lt=1,ht=0){Ra(it,at,Lt);const St=it.beginRenderPass({label:fe,colorAttachments:ct?[En(Ve)]:[],depthStencilAttachment:Bo(Fa),...k.mark(fe)});ht&&St.setViewport(0,0,ht,ht,0,1),vi(St),St.end()}if(se===Ut&&ne===2048&&B){const{depth:it,frame:at,size:Lt}=B.travel,ht=[...At];ht[0]=at;const St=i("Raking light · projection",P,ht),Ga=le.bins.filter(Qt=>Qt.behavior===1||Qt.behavior===8||Qt.behavior===9||Qt.name.startsWith("E/street/")||Qt.name.startsWith("E/launch/")||Qt.name.startsWith("Camera/")||Qt.name.startsWith("E/flight")),yo=s.createRenderBundleEncoder({label:"Moving cast",colorFormats:[],depthStencilFormat:kn});yo.setPipeline(Rn),yo.setBindGroup(0,St),le.draw(yo,null,Rn,!1,null,!1,Ga);const zf=yo.finish(),sa=new Float32Array(oe.length);B.cast=(Qt,Un,br)=>{const gi=Math.hypot(Un.x-4.445,Un.z+13.245)<222;if(!gi&&Math.hypot(Un.x+914.927,Un.z-254.785)>222)return;const xi=qc(gi,c.plan.andito),Sf=[Un.x+br.x*10,Math.max(6,Un.y+br.y*10),Un.z+br.z*10],yi=bn(Sf,15.4,64,Lt,xi);sa.set(oe),sa.set(yi),sa.set(ji(go,yi),16),sa.set(xi,132),sa[138]=Ut,e.write(at,sa);const bi=Qt.beginRenderPass({label:"Moving cast",colorAttachments:[],depthStencilAttachment:Bo(it),...k.mark("Moving cast")});bi.executeBundles([zf]),bi.end()}}const kf=Ge&&dt?dt.header(At):null;return{subset:le,header:aa,lightingHeader:kf,lakeHeader:oa,depth:Fa,flux:Ve,prepare:Ra,cast:wf,record:bf,draw:vi}}const Be=It("Eye",Mt),un=It("Reflection",Ft),[lf,cf,ff,hr]=await Promise.all([c2(e,P,mt,a),E1(e,P,mt,{maps:a},!0),s2(e,P,mt,a),_1(e,mt,P,Be.subset.blockers,We)]),kt=[It("Island",Ic,4096,0),It("District",tr,3072),It("Local",Ut,2048),It("Feather",Ts,1024)],ii=It("Waterline",Ut,1024),[df,uf]=await Promise.all([O1(e,a,ii),D1(e,P,mt,a,kt)]),vo=It("Foreground",Ut,2560),li=Qa(eo(),[.571,1,.444]),pr=It("Vault shadow",Ut,1536,-1,{axis:li,reach:160,guard:2.1}),ci=u("Sky quadrature",64,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),hn=It("Rooflines",nr,2048),fi=It("Valley relief",Ap,4096,1),mr=d("Integrated irradiance",1536,1536,"rgba16float",GPUTextureUsage.STORAGE_BINDING),hf=i("Sky input",H,[hn.depth,kt[0].depth,mr]),vr=s.createSampler({compare:"less-equal",minFilter:"linear",magFilter:"linear"}),gr=await u2(e,P,mt,S.water,T,kt,vr,q),[pf,mf,vf,gf]=Ae.fields,xr=[si,...kt.slice(1).map(fe=>fe.depth),vr,null,mr,a.filter,pf,mf,vf,oh(e,o.pack),gr.field,T,st,j0(e,c),vo.depth,gf,rh(e,o.pack)],di=i("Direct and ambient",E,xr),ui=dt?i("Split incident lighting",K,Y(xr)):di,na=i("Lake atmosphere",O,_(xr));for(const fe of[Be,un,kt[1],kt[2],kt[3],vo,ii,pr])fe.record();let hi=!0,ja=0,ve=null,pi,ut=0,mi=-1/0;const yr=()=>{if(ve)for(const ct of Object.values(ve))ct.destroy();const fe=e.canvas.width,se=e.canvas.height,ne=V.quality,Ie=1,Z=ma(fe*Ie),le=ma(se*Ie);e.canvas.width=Z,e.canvas.height=le,n.aspect=Z/le,n.updateProjectionMatrix();const Je=[.58,.89,1.125][ne],Qe=GPUTextureUsage.COPY_SRC,Ve=GPUTextureUsage.COPY_DST;ve={facets:d("Optical interfaces",Z,le,"rg32uint"),material:d("Diffuse and surface direction",Z,le,"rg32uint"),color:d("Linear HDR",Z,le,"rgba16float",Qe),velocity:d("Motion",Z,le,"rgba16float",dn?Qe:0),underwater:d("Lake transmission",Z,le,"rgba16float",Ve),bedDepth:d("Underwater depth",Z,le,kn,Ve),depth:d("Depth",Z,le,kn,Qe),mirror:z.allocate(ma(Z*Je),ma(le*Je)),reflectedDepth:d("Reflected depth",ma(Z*Je),ma(le*Je),kn)},pi=i("Reflected and transmitted rays",W,[ve.mirror,ve.reflectedDepth,ve.underwater,ve.bedDepth]),ee.setup(ve,kt,vr,T,dn?Qe:0,gr.field,mr,st,a.cumulus,hn.depth,fi.depth,pr.depth,ci,ne),De.resize(ve),Vt.resize(ve,dr,st),hr.resize(ve.depth),lt?.resize(ve),ut=0,m.size=[Z,le]};yr();async function xf(){const fe=performance.now(),se=[],ne=()=>s.createCommandEncoder({label:"Sky and indirect light"});async function Ie(Ve,ct){const Ht=performance.now();return s.queue.submit([Ve.finish()]),await s.queue.onSubmittedWorkDone(),se.push([ct,performance.now()-Ht]),se.length%7===0&&l("Lighting the city",.931+.028*Math.min(1,se.length/71)),await new Promise(Jt=>setTimeout(Jt,5)),ne()}const Z=n.position;oe.set(Nt[0],48),oe.set([Z.x,Z.y,Z.z,0,...ft,0,0,0,0,0,Z.x,Z.y,Z.z,V.quality],128),oe.set([V.exposure,V.direct,V.indirect,0],148),oe.set([V.gi,V.sky,V.bounce,V.bias],164),oe.set([V.mist,V.fog,V.solar,V.panorama],176);let le=ne();fi.cast(le,oi,0),kt[0].cast(le,Nt[0],0),le=await Ie(le,"Banks and city"),hn.cast(le,mo,0),le=await Ie(le,"Roof heights");const Je=await l2(e,P,mt,le,hn.header,a,hn.depth,T);le=await Ie(le,"Wind shelter and bed"),Je.destroy(),le=await Ae.bake(le,hn,kt[0].depth,k,Ie);const Qe=le.beginComputePass({label:"Skylight"});Qe.setPipeline(sn),Qe.setBindGroup(0,hn.header),Qe.setBindGroup(1,hf),Qe.dispatchWorkgroups(192,192),Qe.end(),await Ie(le,"Skylight"),Ae.release(),m.lightBuild={batches:se,ms:performance.now()-fe}}await xf();function yf(fe,se,ne,Ie={}){(ve.color.width!==e.canvas.width||ve.color.height!==e.canvas.height)&&yr(),Ie.cut&&(ut=0);const Z=n.position,le=ne.p,Je=V.aa,Qe=ve.color.width,Ve=ve.color.height,ct=fe<mi||se<0||Math.hypot(oe[140]-Z.x,oe[141]-Z.y,oe[142]-Z.z)>6;mi=fe,ct&&(ut=0);const Ht=.5*Ve/Math.tan(n.fov*Math.PI/360);ut?oe.set([oe[140],oe[141],oe[142],oe[152],oe[144],oe[145],oe[146],oe[151]],248):oe.set([Z.x,Z.y,Z.z,Ht,le.x,le.y,le.z,ne.speed],248),oe.set([Ht,n.near,n.far,ut?Je:0],152),oe.set([V.contact,V.sharpness,V.shutter,V.glow],156),n.update((pc((Ie.fixedJitter??ut)%16+1,2)-.5)*2*Je/Qe,(pc((Ie.fixedJitter??ut)%16+1,3)-.5)*2*Je/Ve),Q1(n,oe,160),oe.set([V.gi,V.sky,V.bounce,V.bias],164),oe.set([V.penumbra,V.shafts,V.aerosol,V.grade],168),oe.set([V.ripples,V.reedWater,V.reflectivity,V.fetch],172),oe.set([V.mist,V.fog,V.solar,V.panorama],176);const Jt=Z.y<.36||ne.plunge>.001?1:V.quality?V.refraction*Math.min(1,Math.max(0,(28-Z.y)/11)):0,zt=V.quality?V.rebound*Math.min(1,Math.max(0,(21-Z.y)/11)):0;oe.set([Jt,V.wetStone,zt,V.skylake],196),oe.set([V.meter,V.vignette,V.wear,ut?1:0],200),oe.set([V.quality?V.localLight:0,V.returnLight,V.thinness,V.visualize],204),oe.set([V.contactRay,V.skin,V.cloth,V.shape],208),oe.set([V.lamps,V.embers,V.inner,V.showInner],212),oe.set([V.templeGI,V.marketGI,V.wakes,V.swirl],216),ut++,Ci(ta,n.matrix,sf);for(let Ge=0;Ge<16;Ge+=4)ta[Ge]/=1.207,ta[Ge+1]/=1.207;const Ne=n.getWorldDirection(),qt=11+Math.min(100,Math.max(0,Z.y-12)*1.12);Nt[1]=bn([Z.x+Ne.x*qt,Math.max(16,Z.y*.19),Z.z+Ne.z*qt],113,500,3072),Nt[2]=bn([Z.x+Ne.x*10,Math.max(6,Z.y+Ne.y*10),Z.z+Ne.z*10],24,160,2048);let At=ft;le.y<.013&&(At=eu(eo(),ft,K0,Ce(-.013,.339,-le.y)),Qa(At,At)),Nt[3]=bn(le.array(),1.51,3.2,1024,At);const aa=Math.min(Math.hypot(Z.x,Z.z+43),Math.hypot(Z.x+588,Z.z-373.5)),oa=Math.max(Ce(15,8,Z.y),Ce(10,5,ne.altitude),Ce(95,56,aa)*Ce(72,59,Z.y));Ca=se>0&&ut>1?Ca+(oa-Ca)*(1-Math.exp(-17.4*se)):oa;const Fa=V.quality&&Ca>.003?V.foreground*Ca:0,go=[Z.x+Ne.x*2.69,Z.y+Ne.y*2.69,Z.z+Ne.z*2.69],Ra=bn(go,3.84,160,2560);if(oe.set(Ra,220),oe.set([Fa,V.decorrelate,V.garments,V.northGI],236),oe.set([V.paving>.5?o.pack.civicMap??1:V.paving,V.depthCuts,V.sediment,V.waterWear],240),oe.set([V.barbs,V.gloss,V.passage,V.billow],244),tu(oe,256,ne,fe),oe[280]=ne.manual&&t.root.visible?1:0,oe[283]=0,ne.plunge>.38&&ne.wet>.87&&ne.vy>1.42&&le.y<.363&&le.y>-.29){const Ge=Ce(-.29,.169,le.y)*Ce(1.42,9.7,ne.vy);oe[281]=le.x+.006*ne.vx,oe[282]=le.z+.006*ne.vz,oe[283]=.798*Ge}if(ne.breach>0&&ne.moments)for(let Ge=ne.moments.length-1;Ge>=0;Ge--){const Xt=ne.moments[Ge],ra=ne.elapsed-Xt.at;if(ra>.63)break;if(Xt.kind!=="breach"||ra<0)continue;const pn=.119*(1-Math.exp(-2.87*ra));oe[281]=Xt.x+Xt.vx*pn,oe[282]=Xt.z+Xt.vz*pn,oe[283]=.74+.26*Xt.force;break}oe.copyWithin(288,284,288),oe.set([ne.plunge||0,ne.depth||0,ne.wet||0,ne.breach||0],284),ut<=1&&oe.copyWithin(288,284,288),g(ur,Z),e.write(ai,ur),oe.set(hi?n.matrix:ri,32);for(let Ge=0;Ge<Nt.length;Ge++)oe.set(Nt[Ge],48+Ge*16);oe.set(ta,112),oe.set([Z.x,Z.y,Z.z,fe,...ft,ja,0,0,0,se,Z.x,Z.y,Z.z,V.quality,le.x,le.y,le.z,ne.skim,V.exposure,V.direct,V.indirect,ne.speed],128);const xo=ut>1&&se>=0&&se<.147,Ua=of(oe,n,fe,xo,V.skyCache&&V.quality<2,ja);oe[300]=V.districtAir,rf(oe,ne,Z,V.glassSpray!==0),k.start(ja++,fe),L.update(t,ne);const pe=s.createCommandEncoder({label:"Flight "+ja});if(L.quills.simulate(pe,fe,se,ne,V.billow,ut<=1,k),q.step(pe,Z,fe,V.wakes,k,ne.replay?.boats),C.update(Z,V.wakes,V.fetch),S.prepare(pe,fe,k.mark("Wind").timestampWrites),af.step(pe,fe,se,ut<=1),L.animate(pe,V.garments,k),S.update(pe,se,fe,n,ne,k.mark("Water").timestampWrites,fr.dispatch),De.update(S.sources,fe,se,ne,t.vanes,t.palette,t.talons),dr.move(pe,se,ut<=1||se>.106),kt[1].cast(pe,Nt[1],1),kt[2].cast(pe,Nt[2]),B?.cast(pe,Z,Ne),kt[3].cast(pe,Nt[3]),Fa>0&&vo.cast(pe,Ra),V.quality>=1&&Z.y<78&&Z.y>-.032){const Ge=bn([Z.x+11*Ne.x,Z.y+11*Ne.y,Z.z+11*Ne.z],22,104,1536,li);e.write(ci,Ge),pr.cast(pe,Ge,.797)}V.quality>=1&&zt>0&&Z.y<(V.quality>=2?15:8.5)&&df(pe,n,k,V.quality>=2),Be.prepare(pe,n.matrix,1,Z.y<-.17?64:1e4),dn&&dn.frame.set(oe),De.shadow(pe,Be.header,a.sky,k,V.soot&&V.thermals&&V.districtAir&&V.quality),ff(pe,Be.header,k),Zt.step(pe,Be.lakeHeader,k,V.floating&&V.quality&&Math.abs(Z.y)<20.4),Ua&&(cf(pe,Be.header,k,xo,V.quality>=2),lf(pe,Be.header,k)),zt>0&&gr.draw(pe,Be.header,k,Z.y<7.97||ne.plunge>.001&&le.y<1.32),V.quality&&tt&&uf(pe,Be.header,k),V.airWork||ee.integrateLight(pe,Be.header,ve,0);const Ma=[En(ve.color),En(ve.velocity),En(ve.material),En(ve.facets)];let Me=lt?lt.eye.begin(pe,k.mark("Coverage")):pe.beginRenderPass({label:"Main camera",colorAttachments:Ma,depthStencilAttachment:Bo(ve.depth,0),...k.mark("Scene")});Be.draw(Me),Me.end(),lt&&lt.eye.shade(pe,Be,ui,Ma,k.mark("Scene"),gt,na).end(),B&&B(pe,Be.header,ve,Z,!1,ne,fe,n.matrix),V.visibility>1&&Z.y>=.24&&hr.generate(pe,Be.header),un.prepare(pe,ta,1.32,Z.y<-.014?27:1e4);let Pt=lt?lt.mirror.begin(pe,k.mark("Mirror cover")):pe.beginRenderPass({label:"Planar lake",colorAttachments:[En(ve.mirror)],depthStencilAttachment:Bo(ve.reflectedDepth,0),...k.mark("Reflection")});if((V.visibility===5&&Z.y>=.24||V.visibility>=6&&Z.y>=3.87)&&hr.limit(Pt,un.header),un.draw(Pt),Z.y>=-.014&&Zt.mirror(Pt,Be,na,!0),lt&&(Pt.end(),Pt=lt.mirror.shade(pe,un,ui,[En(ve.mirror)],k.mark("Reflection"),Tt,na)),Z.y>=-.014&&(Pt.setPipeline(Pa),Pt.setBindGroup(0,un.header),Pt.draw(3),Zt.mirror(Pt,Be,na)),Pt.end(),B&&B(pe,un.header,ve,Z,!0,ne,fe,ta),z.resolve(pe,k),Jt>0){const Ge=[Qe,Ve];pe.copyTextureToTexture({texture:ve.color},{texture:ve.underwater},Ge),pe.copyTextureToTexture({texture:ve.depth},{texture:ve.bedDepth},Ge)}Me=pe.beginRenderPass({label:"Lake surface and spray",colorAttachments:[ve.color,ve.velocity].map(Ge=>({view:Ge.createView(),loadOp:"load",storeOp:"store"})),depthStencilAttachment:{view:ve.depth.createView(),depthLoadOp:"load",depthStoreOp:"store"},...k.mark("Surface")}),Me.setBindGroup(0,Be.lakeHeader),Me.setBindGroup(1,Be.subset.subset),Me.setBindGroup(2,na),Me.setBindGroup(3,pi),Z.y<.36&&(Me.setPipeline(ln),Me.draw(3),Me.setPipeline(po),Me.setIndexBuffer(ef,"uint16"),Me.drawIndexed(cr.length,729)),(Z.y<.36||ne.leaps?.length||ne.creel?.length||ne.p.y<1.45)&&nt(Me,wt,n,ne,ct?0:se),Z.y<0&&Zt.draw(Me),Me.setPipeline(ea),S.draw(Me),Z.y>=0&&Zt.draw(Me),Z.y<.36&&(Me.setPipeline(Qc),Me.draw(6,1225*14)),Me.setPipeline(ho),Me.setBindGroup(0,Be.header),Me.draw(3),B?.lights?.(Me,Be.header,Z),La?.(Me,ne,Z),Me.end(),V.grounding&&Vt.draw(pe,Be.header,ve,k,Z),(le.y<2.01||ne.breach>0||ne.plunge>0)&&pe.copyTextureToTexture({texture:ve.color},{texture:ve.underwater},[Qe,Ve]),V.airWork&&ee.integrateLight(pe,Be.header,ve,V.airWork),De.render(pe,ve,Be.header,na,k,V.thermals);const Yt=ee.draw(pe,Be.header,ve,V,ne,Z);dn&&(dn.linear=Yt,dn.velocity=ve.velocity),Ie.after?.(pe,e.context.getCurrentTexture()),k.resolve(pe),s.queue.submit([pe.finish()]),k.read(),au(ri,n.matrix),hi=!1,m.frames=ja}return{render:yf,air:De,litter:Zt,sensor:dn,get depth(){return ve.depth},quills:L.quills,meter:ee.meter,actors:L.cast.bones,fabric:L.cast.cloth,agents:L.cast.agents,solved:L.cast.solved,fieldGI:Ae,lakeField:S,contact:fr,gravity:q,resetHistory(){ut=0},quality(fe){V.quality=fe,yr()},controls:V,info:m,views:{eye:Be,lakeEye:un,shadows:kt,height:hn,fine:vo}}}function pc(e,o){let a=1,n=0;for(;e>0;)a/=o,n+=e%o*a,e=Math.floor(e/o);return n}async function n3(e){const{gpu:o,progress:a,signal:n}=e,t=performance.now(),c=await bu({...e,progress:(M,_)=>a(M*.1,_)}),r={plan:performance.now()-t};c.radiance=zu(c.baked.layers);const[l,s]=await Promise.all([uh(o,c,M=>a(.1+M*.24,"Raising the palaces")),c.motion.flight()]);r.geometry=performance.now()-t,n.throwIfAborted();const d=jp(l),u=Tf(e,l.models.wings,M=>gm(d,M,c)),{camera:h,eagle:f,pilot:i,ground:p,city:m}=u,y=Jp(d,m,p),x=hu(d),v=qm(d,m,f),{state:g}=i,[,w,b,k,z,,S]=c.spawn;i.reset(w,b,k,z,S),r.scene=performance.now()-t;const[q,T]=await Promise.all([mh(o,l,c,M=>a(.34+.35*M,"Setting the glass and marble")).then(M=>(r.materials=performance.now()-t,M)),Z0(o,m).then(M=>(r.banks=performance.now()-t,M))]);n.throwIfAborted(),a(.76,"Opening the Grand Canal");const C=await J0(o,d,q,h,f,m,T,(M,_)=>a(_,M));r.lighting=performance.now()-t,n.throwIfAborted();const{fps:L,clockStart:A,duration:j}=s,P={...C.controls,...c.tuning};let F;function B(M,_){const O=s.pose(M);Object.assign(g,O.state),g.p.set(...O.pos),Object.assign(C.controls,O.light),f.root.visible=!0,f.root.position.set(...O.root.position),f.root.rotation.set(...O.root.rotation),f.update(_,{...g,time:M+A,above:[0,0]}),h.fov=O.camera.fov,h.position.set(...O.camera.position),h.rotation.set(...O.camera.rotation)}function R(M){F||(F=s.stageTraffic(m.boats)),Object.assign(C.controls,P,s.controls);const _=s.sample(M);i.reset(..._.pos,_.yaw,_.speed),B(M,1/L)}function G(M){F?.(),F=null,Object.assign(C.controls,P);const{pos:_,yaw:O,pitch:E,speed:W,bank:H,phase:D}=s.sample(M),N=h.fov;i.reset(..._,O,W),g.p.set(..._),Object.assign(g,{firstDive:!1,pitch:E,glide:E,slope:E,bank:H,phase:D%(Math.PI*2),airStart:M+A}),h.fov=N,Af(g,h,h.position.clone().sub(g.p))}function I(M,_,O){d.reset(),y.update(M,_,h,O),d.damage(O,h.position,_),v(O,h),x(f,[])}const U={fps:L,epoch:A,count:1+Math.round(L*j),seek:R,pose:B,take:G,paint:I,chapters:[["The Grand Canal",0],["Rialto",6],["Across the rooftops",20]],stats:()=>({boats:m.boats.length,starts:c.plan.starts.length,districts:o.info.geometry.districts})};return qf(e,u,C,U,r)}export{n3 as visit};
