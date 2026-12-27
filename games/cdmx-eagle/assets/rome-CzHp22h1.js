import{j as an}from"./journey-C7x8cUBT.js";import{B as on,c5 as sn,bc as ln,c6 as At,b_ as cn,b$ as fn,c7 as un,c8 as dn,aP as pn,bv as vn,bp as It,y as mn,c9 as Et,ca as jt,cb as gn,bP as hn,bN as yn,cc as xn,cd as bn,ce as wn,a9 as tt,aa as nt,cf as kn,cg as zn}from"./index-BSH4rIXA.js";function Sn(t,r,{eagle:c,camera:n}){const e=new Float64Array(t.stride),f=(t.count-1)/t.fps;function a(g){const p=Math.max(0,Math.min(t.count-1,g*t.fps)),v=Math.min(t.count-2,Math.floor(p)),h=p-v,m=v*t.stride;for(let o=0;o<e.length;o++)e[o]=r[m+o]*(1-h)+r[m+t.stride+o]*h;return e}function d(g,p,v=a(p)){const[h,m,o,P,s,M,x,w,l,k,T,I,D,B,U,G,j,R,i,y]=v;return c.root.position.set(h,m,o),c.root.rotation.set(P+.035,s,M),c.update(g,{time:p,elapsed:p,speed:x,pitch:P,bank:M,yawRate:w,altitude:l,phase:k,strokePower:T,tuck:I,liftG:y,skim:0,cadence:2.564,gust:.13*Math.sin(2*p)+.09*Math.sin(3.21*p),load:Math.max(0,y-1),shear:.06*Math.cos(1.3*p)}),n.position.set(D,B,U),n.rotation.set(G,j,R),n.fov=i,n.update(),e}function u(g){c.reset();for(let p=Math.min(78,Math.round(g*60));p>=0;p--)d(1/60,Math.max(0,g-p/60))}return{rig:c,camera:n,at:a,pose:d,seek:u,duration:f,route:t}}async function Pn(t,r,c=()=>{}){let n=0;async function e(j){const R=await t(j);return n+=R.byteLength,c(n),new Uint8Array(R.buffer??R,R.byteOffset??0,R.byteLength)}async function f(j){return JSON.parse(new TextDecoder().decode(await e(j)))}const[a,d,u,g]=await Promise.all(["rome/city","rome/light","eagle/bird","rome/route"].map(j=>f(j+".json"))),p=async j=>{const R=await e("art/"+j+".bin.gz"),i=new Blob([R]).stream().pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(i).arrayBuffer())},[v,h,m,o,P,s,M,x,w]=await Promise.all([...["city.v","city.e","radiance.rgba","flight.f32","matter.rgba","agx.half","bounce.rgba"].map(j=>e("rome/"+j)),p("convection"),p("entrainment")]);if(a.nv*a.stride!==v.length||a.ne*4!==h.length)throw Error("Incomplete city mesh");if(!M.length||M.length%16384||M.length>4096*16384)throw Error("Invalid surface lighting");const l=new Float32Array(o.buffer,o.byteOffset,g.count*g.stride),k=await Promise.all(Object.entries(u.models).map(async([j,R])=>{const[i,y]=await Promise.all(["v","e"].map(A=>e("eagle/"+j+"."+A)));return{name:j,v:i,e:y,count:R.ne}})),T=await Promise.all(["plumage","down","trace_plumage","trace_down"].map(j=>e("eagle/"+j+".webp"))),[I,D,B,U,G]=await Promise.all([f("rome/citizens.json"),e("rome/folk.v"),e("rome/folk.e"),e("rome/motion.bin"),e("rome/irradiance.f32")]);return I.irradiance=new Float32Array(G.buffer,G.byteOffset,G.byteLength/4),{people:I,folkV:D,folkE:B,gestures:U,city:a,light:d,eagle:u,route:g,flight:l,v,e:h,radiance:m,bounce:M,mass:x,detail:w,matter:P,agx:s,bird:k,feathers:T,guide:Sn(g,l,r(u.models.wings))}}async function _n(t,r,c){const{device:n,tex:e,shader:f}=t,{matter:a,agx:d}=r,u=(x,w,l,k,T="rgba8unorm")=>n.createTexture({label:x,size:[w,l,k],format:T,mipLevelCount:Math.floor(Math.log2(w))+1,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_DST}),g=u("Barbs and down",1536,1536,4),p=u("Stone, timber and plaster",768,768,7),v=e("Surface irradiance",4096,r.bounce.byteLength/16384,"rgba8unorm",GPUTextureUsage.COPY_DST),h=n.createTexture({label:"AgX • display transform",dimension:"3d",format:"rgba16float",size:[64,64,64],usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),m=(x,w,l,k,T,I=4,D=0)=>n.queue.writeTexture({texture:x,origin:[0,0,D]},w,{bytesPerRow:l*I,rowsPerImage:k},[l,k,T]);m(v,r.bounce,4096,r.bounce.byteLength/16384,1),m(h,d,64,64,64,8),m(p,a,768,768,7),await Promise.all(r.feathers.map(async(x,w)=>{{const l=await createImageBitmap(new Blob([x],{type:"image/webp"}),{colorSpaceConversion:"none",premultiplyAlpha:"none"});n.queue.copyExternalImageToTexture({source:l},{texture:g,origin:[0,0,w],premultipliedAlpha:!1},[1536,1536]),l.close()}}));const o=await f("Minification",`
    @group(0) @binding(0) var t:texture_2d<f32>;
    @group(0) @binding(1) var s:sampler;
    struct Out { @builtin(position) p:vec4f, @location(0) uv:vec2f }
    @vertex fn vs(@builtin(vertex_index) idx:u32)->Out{
      let p=vec2f(f32((idx<<1u)&2u),f32(idx&2u));
      return Out(vec4f(p*vec2f(2.,-2.)+vec2f(-1.,1.),0.,1.),p);
    }
    @fragment fn fs(i:Out)->@location(0) vec4f{return textureSample(t,s,i.uv);}
  `),P=n.createRenderPipeline({layout:"auto",vertex:{module:o,entryPoint:"vs"},fragment:{module:o,entryPoint:"fs",targets:[{format:"rgba8unorm"}]}}),s=n.createSampler({minFilter:"linear",magFilter:"linear"}),M=n.createCommandEncoder();for(const x of[g,p])for(let w=0;w<x.depthOrArrayLayers;w++){const l=k=>x.createView({dimension:"2d",baseMipLevel:k,mipLevelCount:1,baseArrayLayer:w,arrayLayerCount:1});for(let k=1;k<x.mipLevelCount;k++){const T=M.beginRenderPass({colorAttachments:[{view:l(k),loadOp:"clear",storeOp:"store"}]}),I=n.createBindGroup({layout:P.getBindGroupLayout(0),entries:[{binding:0,resource:l(k-1)},{binding:1,resource:s}]});T.setPipeline(P),T.setBindGroup(0,I),T.draw(3),T.end()}}return n.queue.submit([M.finish()]),{plumage:g,stuff:p,look:h,masonry:v}}const dt=`// The curved depth scale follows the shared eye-ray integral. Keep the
// detailed atmosphere near the city, then integrate clear air to the edge
// of the physical volume analytically. A dome pixel can be kilometres away.
const AIR_NEAR=3.;
const AIR_RATE=6.;
const AIR_END=189.;
fn airDistance(t:f32)->f32{return AIR_NEAR*(exp2(t*AIR_RATE)-1.);}
fn airSlice(s:f32)->f32{return log2(1.+min(AIR_END,s)/AIR_NEAR)/AIR_RATE;}
fn viewDepth(depth:f32)->f32{
  return .077/(depth+(1.-depth)*.077/f.optic.z);
}
fn density(y:f32)->f32{return f.optics.y*exp(-y/72.);}
fn thickness(d:f32,y:f32,alt:f32)->f32{
  let s=d*alt/72.;
  if(abs(s)<.01){return d*density(y)*(1.-.5*s);}
  return (density(y)-density(y+d*alt))*(72./alt);
}
fn above(y:f32)->f32{
  return exp(-max(0.,(density(y)-density(269.))*(72./f.light.y)));
}
fn uvz(p:vec3f,idx:u32)->vec3f{
  let h=f.sunView[idx]*vec4f(p,1.);
  return vec3f(h.xy*vec2f(.5,-.5)+.5,h.z);
}
fn border(uv:vec2f)->f32{return max(abs(uv.x-.5),abs(uv.y-.5));}
const hazeTone=vec3f(.89,.91,.94);
`,Ln=`// This pass uses the same logarithmic, depth-bounded air columns as the
// canal and lake districts. Integrate illumination at each interval, so a
// column or a moving figure changes the light all the way to the viewer.
@group(0) @binding(1) var solid:texture_depth_2d;
@group(0) @binding(2) var nearMap:texture_depth_2d;
@group(0) @binding(3) var farMap:texture_depth_2d;
@group(0) @binding(4) var smp:sampler_comparison;
@group(0) @binding(5) var medium:texture_storage_3d<rgba16float,write>;
@group(0) @binding(6) var trodden:texture_2d<f32>;
@group(0) @binding(7) var footprintSampler:sampler;
@group(0) @binding(8) var skyMask:texture_2d<f32>;

fn airSun(p:vec3f)->f32{
  let a=uvz(p,0u);
  if(border(a.xy)<.495&&a.z>0.&&a.z<1.){return textureSampleCompareLevel(nearMap,smp,a.xy,a.z);}
  let b=uvz(p,1u);
  if(border(b.xy)<.495&&b.z>0.&&b.z<1.){return textureSampleCompareLevel(farMap,smp,b.xy,b.z);}
  return .79;
}
fn litter(p:vec3f,t:f32)->f32{
  if(p.y>38.){return 0.;}
  let uv=(vec2f(576.,512.)+p.xz*vec2f(1.,-1.))/1024.;
  let land=textureSampleLevel(trodden,footprintSampler,uv,0.).rg;
  let h=p.y+16.-land.y*64.;
  if(h<-.35||h>8.8||land.x<.002){return 0.;}
  // Two wind speeds break the updraft into small drifting pockets.
  // This world-space field is registered with the render scene.
  let wind=vec3f(p.x,-p.z,h);
  let w=sin(dot(wind,vec3f(.447,.754,.592))-.592*t);
  let a=sin(dot(wind,vec3f(.935,-.248,-1.166))-.311*t+.87*w);
  let b=sin(dot(wind,vec3f(-1.652,.739,.747))+.937*t+.611*a);
  let fog=.5+.241*w+.177*a+.082*b;
  let wave=fog*fog;
  let depth=1.-smoothstep(1.01,3.5+5.22*wave,h);
  return .015*land.x*(.151+1.849*wave)*depth*smoothstep(-.35,.51,h)*f.optic.w;
}
@compute @workgroup_size(8,8)
fn integrateAir(@builtin(global_invocation_id) gid:vec3u,@builtin(local_invocation_index) lane:u32,@builtin(workgroup_id) block:vec3u){
  let size=textureDimensions(medium);
  let finish=beamEnd(lane,vec2i(block.xy)*8,size.xy,size.z);
  if(any(gid.xy>=size.xy)){return;}
  let pixel=vec2f(gid.xy);
  let uv=(pixel+.5)/vec2f(size.xy);
  let ray=unit(unproject(uv,.00025)-f.eye.xyz);
  let solar=f.light.w*f.sunlight.rgb;
  let mu=clamp(dot(f.light.xyz,ray),-1.,1.);
  let bulk=solar*scattering(mu,f.optics.z);
  let pollen=solar*scattering(mu,.611);
  let s=1./f32(size.z);
  let seed=noise12(pixel+f.clock.y*5.31);
  var sum=vec3f(0.);
  var transmission=1.;
  var prev=0.;
  for(var k=0u;k<finish;k++){
    let d=airDistance((f32(k)+.5)*s);
    let span=d-prev;
    let mid=f.eye.xyz+ray*(prev+span*.5);
    let a=airSun(f.eye.xyz+ray*(prev+span*seed*.5));
    let b=airSun(f.eye.xyz+ray*(prev+span*(.507+.477*fract(seed+.71))));
    let sun=.5*(a+b)*above(mid.y)*sunOpening(mid,skyMask,footprintSampler);
    let dust=litter(mid,f.eye.w);
    let gas=density(mid.y);
    let total=gas+dust;
    let incident=hazeTone*((f.air.rgb+bulk*sun)*gas);
    let particles=vec3f(.936,.819,.652)*((vec3f(.15,.146,.147)+pollen*sun)*dust);
    let step=exp(-total*span);
    sum+=(incident+particles)*(transmission*(1.-step)/total);
    transmission*=step;
    textureStore(medium,vec3u(gid.xy,k),vec4f(sum,transmission));
    prev=d;
  }
}
`,{cos:Ee,sin:ge,PI:ve,min:Mn,max:Tn}=Math;function An(t){return t<-64?Tn(-12,-4.1+.041*(t+64)):t<3?(t-3)*4.1/67:t<13?0:-Mn(6.8,(t-13)*.041)}function it(t,r,c,n,e){let f=t[4],a=t[5],d=t[6],u=t[7];const g=t[8];if(g>=0){const[p,v,h,m,o,P,s]=c[g],M=f+r*t[9];let x,w,l;if(s===2){const k=(m-o)/(m+o),T=ve*(m+o)*(1+k*k/4+k**4/64),I=2*ve*M/T,D=I+k*.5*ge(2*I)+k*k*.3125*ge(4*I),B=a+.179*ge(t[3]*9+M*.459);x=(m+B)*Ee(D),w=(o+B)*ge(D),l=Math.atan2((o+B)*Ee(D),-(m+B)*ge(D))}else{const k=2*(m+ve*o),T=(M%k+k)%k;if(T<m?(x=T,w=-o,l=0):T<m+ve*o?(l=(T-m)/o,x=m+o*ge(l),w=-o*Ee(l)):T<2*m+ve*o?(x=2*m+ve*o-T,w=o,l=ve):(l=ve+(T-2*m-ve*o)/o,x=o*ge(l),w=-o*Ee(l)),a){const I=a+.121*ge(2*ve*(t[3]+Math.round(k/12.5)*M/k));x-=I*ge(l),w+=I*Ee(l)}}f=p+Ee(h)*x-ge(h)*w,a=v+ge(h)*x+Ee(h)*w,u=h+l+(t[9]<0?ve:0),d=P+(s===1?An(f):0)}n[e]=f,n[e+1]=d,n[e+2]=-a,n[e+3]=u-ve/2}function In({members:t,paths:r,lighting:c,irradiance:n}){const{routes:e,fixed:f,count:a}=c;if(e.length!==r.length||!Number.isInteger(a)||a*24!==n.length)throw Error("Incomplete street lighting");let d=0;for(const[p,v,h]of e){if(p!==d||!Number.isInteger(v)||v<2||!Number.isFinite(h)||h<=0)throw Error("Invalid street lighting path");d+=v}if(d!==f)throw Error("Missing street lighting");const u=new Int32Array(t.length);for(let p=0;p<t.length;p++){const v=t[p][8];if(v<0)u[p]=d++*24;else if(!e[v])throw Error("Unknown street")}if(d!==a)throw Error("Missing fixed lights");const g=new Float32Array(n.length);for(let p=0;p<g.length;p+=12)for(let v=0;v<3;v++)for(let h=0;h<4;h++)g[p+v*4+h]=n[p+h*3+v];return function(v,h,m,o){const P=t[v],s=P[8];if(s<0){const M=u[v];for(let x=0;x<24;x++)m[o+x]=g[M+x]}else{const[M,x,w]=e[s],l=(P[4]+P[9]*h)/w,k=(l-Math.floor(l))*x,T=Math.min(x-1,Math.floor(k)),I=(M+T)*24,D=(M+(T+1)%x)*24,B=k-T;for(let U=0;U<24;U++)m[o+U]=g[I+U]+(g[D+U]-g[I+U])*B}}}function En(t,r,c,n,e,f,a,d,u){const{models:g,members:p,paths:v}=t,h=In(t),m=44,o=m*p.length,P=new Float32Array(o*3),s=new Uint32Array(P.buffer),M=r("Clothing and skin",a,c.VERTEX),x=r("Figures",d,c.INDEX),w=r("Measured gestures",u,c.STORAGE),l=r("City life",P.byteLength,c.STORAGE|c.COPY_DST),k=[0,1,2].map(()=>g.map(()=>new Int32Array(p.length))),T=k.map(()=>new Int32Array(g.length)),I=k.map(()=>new Int32Array(g.length)),D=new Float32Array(8*p.length),B=new Uint8Array(p.map(j=>+(j[11]==="Cavea")));function U(j,R,i,y,A){const L=[e(y[0]),e(y[1]),e(A)],N=(i[0]-303.5)**2+(i[2]+91.2)**2,b=N>234**2||i[1]<21&&N>78**2;for(const _ of T)_.fill(0);for(let _=0;_<p.length;_++){if(B[_]&&b)continue;const E=p[_],V=_*8;it(E,j,v,D,V);const Q=D[V],K=D[V+1]+.923,ne=D[V+2],q=(Q-i[0])**2+(K-i[1])**2+(ne-i[2])**2;if(q>485**2)continue;it(E,R,v,D,V+4);const Z=2*E[0]+(q>38**2?1:0);for(let W=0;W<3;W++)W===1&&q>254**2||f(L[W],Q,K,ne,1.34)&&(k[W][Z][T[W][Z]++]=_)}let z=0;for(let _=0;_<k.length;_++)for(let E=0;E<g.length;E++){const V=T[_][E];if(!V)continue;I[_][E]=z;const[Q,K,,,ne,q,Z]=g[E],W=k[_][E];for(let Y=0;Y<V;Y++){const ae=W[Y],re=p[ae],me=ae*8,$=z++*m;for(let fe=0;fe<8;fe++)P[$+fe]=D[me+fe];const he=re[10];P[$+8]=he[0],P[$+9]=he[1],P[$+10]=he[2],P[$+11]=re[1],s[$+12]=Q,s[$+13]=K,s[$+14]=ne,s[$+15]=q,P[$+16]=re[3]+j*re[2]/Z,P[$+17]=re[3]+R*re[2]/Z,_===2&&h(ae,j,P,$+20)}}z&&n.write(l,P.subarray(0,z*m))}function G(j,R,i,y){R.setPipeline(i),R.setBindGroup(0,y),R.setVertexBuffer(0,M),R.setIndexBuffer(x,"uint32");let A=0,L=0;for(let N=0;N<g.length;N++){const b=T[j][N];if(!b)continue;const[z,,_,E]=g[N];R.drawIndexed(E,b,_,z,I[j][N]),A+=b,L+=E*b}return[A,L/3]}return{samples:w,instances:l,plan:U,draw:G}}const Ce=1024;function jn({members:t,paths:r,lighting:c}){const n=Ce,e=new Float32Array(n*n),f=new Float32Array(n*n),{round:a,max:d,min:u,exp:g,abs:p}=Math;function v(s,M,x,w,l){if(!Number.isFinite(s+M+x+w)||w<0)throw Error("Invalid dust source");const k=s+575.5,T=511.5-x,I=Math.ceil(l*3.3),D=-.5/(l*l),B=a(k),U=a(T);for(let G=d(1,U-I);G<=u(n-2,U+I);G++){const j=(G-T)*(G-T);for(let R=d(1,B-I);R<=u(n-2,B+I);R++){const i=g(D*((R-k)*(R-k)+j))*w;e[R+G*n]+=i,f[R+G*n]+=M*i}}}const h=new Float32Array(r.length);for(const s of t){const M=s[8];M>=0?h[M]+=p(s[9]):s[11]!=="Cavea"&&v(s[4],s[6],-s[5],.174,2.45)}const m=[0,0,0,0],o=[0,1,1,0,0,0,0,0,0,1];for(let s=0;s<r.length;s++){if(!h[s])continue;const M=c.routes[s][2];if(!(M>0&&M<1e5))throw Error("Invalid pedestrian path length");const x=Math.ceil(M/1.62),w=h[s]/x;o[8]=s;for(let l=0;l<x;l++)it(o,l*M/x,r,m,0),v(m[0],m[1],m[2],w,3.24)}const P=new Uint8Array(n*n*2);for(let s=0;s<e.length;s++)e[s]>1e-5&&(P[2*s]=a(255*(1-g(-.551*e[s]))),P[2*s+1]=a(255*u(1,d(0,(f[s]/e[s]+16)/64))));return P}const Be=`struct Frame {
  clip : mat4x4f,
  inverse : mat4x4f,
  previous : mat4x4f,
  sunView : array<mat4x4f,3>,
  eye : vec4f,
  light : vec4f,
  sunlight : vec4f,
  screen : vec4f,
  body : vec4f,
  clock : vec4f,
  optic : vec4f,
  jitter : vec4f,
  bank : vec4f, // origin and horizontal wind in metres per second
  optics : vec4f, // cloud scale, valley density, anisotropy, penumbra
  air : vec4f, // diffuse air light and clock selection
  sky : vec4f, // radiometric calibration and daylight weight
}
@group(0) @binding(0) var<uniform> f : Frame;
const INV_PI : f32 = .31830988618379067;
const PI=3.14159265;
fn weatherTime()->f32{return select(f.eye.w,0.,f.air.w<.5);}
fn deckAddress(xz:vec2f,t:f32)->vec2f{
  return (xz+f.bank.xy-f.bank.zw*t)/(f.optics.x*1728.);
}
fn sunOpening(p:vec3f,penumbra:texture_2d<f32>,point:sampler)->f32{
  let rise=max(0.,339.*f.optics.x-p.y);
  let q=deckAddress(p.xz+f.light.xz*(rise/f.light.y),weatherTime());
  let flux=textureSampleLevel(penumbra,point,(2.+fract(q)*384.)/388.,0.).r;
  return 1.-f.sky.w*(1.-f.optics.w)*(1.-flux);
}
fn unit(x:vec3f)->vec3f{return x*inverseSqrt(max(1e-16,dot(x,x)));}
fn noise12(p:vec2f)->f32 {
  return fract(52.982*fract(dot(p,vec2f(.06711056,.00583715))));
}
fn unproject(uv:vec2f,z:f32)->vec3f {
  let h=f.inverse*vec4f(uv*vec2f(2.,-2.)+vec2f(-1.,1.),z,1.);
  return h.xyz/h.w;
}
fn toUV(p:vec4f)->vec2f {
  return p.xy/max(.0001,p.w)*vec2f(.5,-.5)+vec2f(.5);
}
struct FS { @builtin(position) pixel:vec4f, @location(0) uv:vec2f }
@vertex fn canvas(@builtin(vertex_index) i:u32)->FS {
  let st=vec2f(f32((i<<1u)&2u),f32(i&2u));
  return FS(vec4f(st*vec2f(2.,-2.)+vec2f(-1.,1.),0.,1.),st);
}
`,Rn=`// Survey every direction the lens and the reflective surfaces can see.
// The hemisphere wraps at the meridian. Keep one extra column at each
// end so the standard clamp sampler filters through the seam.
@group(0) @binding(1) var cumulus:texture_3d<f32>;
@group(0) @binding(2) var parcel:sampler;
@group(0) @binding(3) var eddy:texture_3d<f32>;
@group(0) @binding(4) var skyPoint:sampler;
@group(0) @binding(5) var airColumn:texture_2d<f32>;
@group(0) @binding(6) var result:texture_storage_2d<rgba16float,write>;

const STORM_BASE=339.;
const STORM_DEPTH=216.;
const STORM_SPAN=1728.;
const lagoonDrops=false;
fn valleyColumn(d:vec3f,axis:vec3f)->vec3f{
  let uv=sqrt(saturate(vec2f(.5-.5*dot(d,axis),d.y)));
  let encoded=textureSampleLevel(airColumn,skyPoint,(.5+uv*vec2f(383.,255.))/vec2f(384.,256.),0.).rgb;
  return encoded/max(vec3f(.009),1.-encoded)*vec3f(.763,.934,1.124);
}
fn valleySky(d:vec3f,seed:f32)->vec3f{
  let air=valleyColumn(d,f.light.xyz);
  if(d.y<.074||f.sky.w==0.){return air;}
  let eye=f.eye.xyz;
  let scale=f.optics.x;
  let first=eye.xz+d.xz*((STORM_BASE*scale-eye.y)/d.y);
  let t=weatherTime();
  let address=deckAddress(first,t);
  let cloud=deckLight(d,eye/scale,f.light.xyz,f.sunlight.rgb*f.light.w,address,1.,t/scale,seed);
  return air*(1.-cloud.a)+cloud.rgb;
}
@compute @workgroup_size(8,8)
fn survey(@builtin(global_invocation_id) id:vec3u){
  // One full hemisphere on a cut. Then refresh a quarter a frame in
  // world directions so a fast bank does not uncover empty history.
  var p=id.xy;
  if(f.clock.w>=0.){
    let n=u32(f.clock.w);
    p=2u*p+vec2u(n&1u,((n>>1u)^n)&1u);
  }
  let size=vec2f(textureDimensions(result));
  let uv=(vec2f(p)+vec2f(-.5,.5))/(size-vec2f(2.,0.));
  let lon=(.5-uv.x)*2.*PI;
  let lat=uv.y*.5*PI;
  let d=vec3f(cos(lon)*cos(lat),sin(lat),-sin(lon)*cos(lat));
  let field=valleySky(d,noise12(vec2f(p)));
  textureStore(result,p,vec4f(field*f.sky.rgb,1.));
}
`;async function Fn(t,{light:r,mass:c,detail:n},e){const{device:f}=t,a=GPUTextureUsage;if(n.byteLength!==96**3*4)throw Error("Incomplete cloud detail");const d=f.createTexture({label:"Fine turbulence",dimension:"3d",size:[96,96,96],format:"rgba8unorm",usage:a.TEXTURE_BINDING|a.COPY_DST});f.queue.writeTexture({texture:d},n,{bytesPerRow:384,rowsPerImage:96},[96,96,96]);const u=f.createSampler({addressModeU:"repeat",addressModeV:"repeat",addressModeW:"repeat",minFilter:"linear",magFilter:"linear"}),g=f.createSampler({minFilter:"linear",magFilter:"linear"}),p=f.createTexture({label:"Moving daylight",size:[2048,512],format:"rgba16float",usage:a.STORAGE_BINDING|a.TEXTURE_BINDING}),v=f.createCommandEncoder({label:"Sun path"}),[h,m]=await Promise.all([on(t,v,null,c,r.weather.station,r.sun),t.shader("Sky over Rome",Be+sn+Rn).then(s=>f.createComputePipelineAsync({label:"Daylight field",layout:"auto",compute:{module:s,entryPoint:"survey"}}))]),o=t.group("Illuminated droplets",m.getBindGroupLayout(0),[e,h.weather,u,d,g,h.upper,p]);f.queue.submit([v.finish()]),h.release();function P(s,M,x){const w=x?8:16,l=s.beginComputePass({label:"Moving sky",...M.mark("Weather")});l.setPipeline(m),l.setBindGroup(0,o),l.dispatchWorkgroups(p.width/w,p.height/w),l.end()}return{dome:p,disc:h.disc,draw:P}}const Cn=`// A single material-independent depth path and a colour path. All geometric
// animation, including the bill and secondary feathers, is shared between them.
struct Affine { a:vec4f, b:vec4f, c:vec4f, lighting:vec4u, origin:vec4f, step:vec4f }
@group(0) @binding(1) var<storage,read> object:array<Affine>;
@group(0) @binding(2) var<storage,read> bones:array<mat4x4f>;
@group(0) @binding(3) var feather:texture_2d_array<f32>;
@group(0) @binding(4) var surface:texture_2d_array<f32>;
@group(0) @binding(5) var fabric:sampler;
@group(0) @binding(6) var<storage,read> incident:array<u32>;
@group(0) @binding(9) var diffuseMap:texture_2d<f32>;
// Every connected surface uses one representation. Small details have
// RGB and seven bits of local visibility. A flat wall interpolates a pair
// of subtexel coordinates instead, so dark corners cannot shade its centre.
fn receiver(v:u32)->vec4f {
  if((v&0x80000000u)!=0u){
    let px=vec2f(f32(v&65535u)/16.,f32((v>>16u)&32767u)/8.);
    return vec4f(px+.5,0.,-1.);
  }
  return vec4f(unpack4x8unorm(v).xyz,f32(v>>24u)/127.);
}
struct Stone {
 @location(0) p:vec4u,
 @location(1) normal:vec4f,
 @location(2) color:vec4f,

}
struct Vane {
 @location(0) p:vec3f,
 @location(1) normal:vec4f,
 @location(2) uv:vec2f,
 @location(3) color:vec4f,
 @location(4) joint:vec4i,
 @location(5) rim:vec4f,
}
struct Point {
 @builtin(position) at:vec4f,
 @location(0) world:vec3f,
 @location(1) normal:vec3f,
 @location(2) color:vec3f,
 @location(3) finish:vec3f,
 @location(4) @interpolate(flat) kind:u32,
 @location(5) last:vec4f,
 @location(6) uv:vec2f,
 @location(7) diffuse:vec4f,
}
fn xform(v:Affine,p:vec4u)->vec3f {
  let h=vec4f(v.origin.xyz+v.step.xyz*vec3f(p.xyz),1.);
  return vec3f(dot(v.a,h),dot(v.b,h),dot(v.c,h));
}
fn cofactor(a:vec3f,b:vec3f,c:vec3f)->mat3x3f {
  return mat3x3f(cross(b,c),cross(c,a),cross(a,b));
}
fn gust(p:vec3f,w:f32,t:f32)->vec3f {
  let phase=dot(p,vec3f(.83,.5,-1.33))-1.65*t;
  let eddy=dot(p,vec3f(4.59,2.,1.2))-4.57*t;
  return w*vec3f(.054*cos(phase)+.022*sin(eddy),.036*sin(phase)+.012*cos(eddy),-.112*sin(phase+.7)+.021*sin(eddy+1.1));
}
@vertex fn city(m:Stone,@builtin(instance_index) id:u32,@builtin(vertex_index) vid:u32)->Point {
  let v=object[id];
  let p=xform(v,m.p);
  let q=p+gust(p,m.normal.w,f.eye.w);
  let old=p+gust(p,m.normal.w,f.clock.x);
  let light=receiver(incident[v.lighting.x+vid]);
  let n=unit(m.normal.xyz*cofactor(v.a.xyz,v.b.xyz,v.c.xyz));
  return Point(f.clip*vec4f(q,1.),q,n,m.color.rgb*m.color.rgb,vec3f(f32(m.p.w&255u)/255.,f32(m.p.w>>8u)/255.,1.),u32(round(m.color.a*255.)),f.previous*vec4f(old,1.),vec2f(0.),light);
}
fn bind(m:Vane,i:u32)->mat4x4f {
  let t=f32(m.joint.z)/16384.;
  return bones[u32(m.joint.x)+i]*(1.-t)+bones[u32(m.joint.y)+i]*t;
}
fn rest(m:Vane,k:u32)->vec3f {
  if(k==64u){
    let core=vec3f(m.uv,f32(-1-m.joint.w)*(.001/29.)-.32);
    let radius=f.optic.x*.0035*m.normal.w/max(.5,f.optic.y);
    return mix(core,m.p,smoothstep(.46,1.475,radius));
  }
  return m.p;
}
@vertex fn eagle(m:Vane)->Point {
  let a=bind(m,0u);
  let k=u32(round(m.color.a*255.));
  let p=vec4f(rest(m,k),1.);
  let q=a*p;
  let n=cofactor(a[0].xyz,a[1].xyz,a[2].xyz)*m.normal.xyz;
  return Point(f.clip*q,q.xyz,n,m.color.rgb*m.color.rgb*4.,m.rim.xyz,k,f.previous*(bind(m,86u)*p),m.uv,vec4f(0.,0.,0.,1.));
}
override plane:u32=0u;
@vertex fn cityDepth(m:Stone,@builtin(instance_index) id:u32)->@builtin(position) vec4f {
  let p=xform(object[id],m.p);
  return f.sunView[plane]*vec4f(p+gust(p,m.normal.w,f.eye.w),1.);
}
struct Quill { @builtin(position) at:vec4f, @location(0) uv:vec2f, @location(1) @interpolate(flat) k:u32 }
@vertex fn eagleDepth(m:Vane)->Quill {
  let k=u32(round(m.color.a*255.));
  return Quill(f.sunView[plane]*(bind(m,0u)*vec4f(rest(m,k),1.)),m.uv,k);
}
@fragment fn quill(q:Quill) {
  let a=textureSampleLevel(feather,fabric,q.uv,select(0,1,q.k==26u),0.).a;
  if((q.k==9u||q.k==26u)&&a<.352){discard;}
}
struct Layer {
 @location(0) pigment:vec4f,
 @location(1) normal:vec4f,
 @location(2) motion:vec4f,
 @location(3) bounce:vec4f,
}
fn layers(p:Point,albedo:vec3f,n:vec3f,r:f32,metal:f32,ambient:f32,kind:u32)->Layer {
   let uv=p.at.xy*f.screen.zw;
   var light=p.diffuse;
   if(light.w<0.){
     let st=light.xy/vec2f(textureDimensions(diffuseMap));
     light=textureSampleLevel(diffuseMap,fabric,st,0.);
   }
   // Both terms modulate the same indirect light. Store the product
   // once and free a full-precision channel for last frame's depth.
   light.a*=(.29*ambient);
   light.a+=.71*ambient;
   // Negative tags retain continuous metalness. Positive values mark
   // geometry with a distinct reconstruction footprint.
   let vane=kind==26u||kind==27u;
   let coverage=select(select(-metal,.15625,metal==0.&&(kind==14u||kind==10u)),.0625,vane);
   return Layer(vec4f(sqrt(max(vec3f(0),albedo)),f32(kind)/255.),
      vec4f(n*.5+.5,r),vec4f(toUV(p.last)-uv,p.last.w,coverage),light);
}
@fragment fn plumage(p:Point,@builtin(front_facing) front:bool)->Layer {
   let down=p.kind==26u;
   let vane=p.kind==9u||down;
   let layer=select(0,1,down);
   let t=textureSample(feather,fabric,p.uv,layer);
   let tr=textureSample(feather,fabric,p.uv,layer+2);
   let du=dpdx(p.uv);let dv=dpdy(p.uv);
   let dx=dpdx(p.world);let dy=dpdy(p.world);
   if(vane&&t.a<.352){discard;}
   let normal=unit(p.normal);
   var n=normal;
   var c=p.color;
   var rough=.59;
   if(vane){
      let tangent=unit(dx*dv.y-dy*du.y);
      let bitangent=unit(dy*du.x-dx*dv.x);
      let sg=sign(du.x*dv.y-dv.x*du.y);
      let slope=tr.rg*2.-1.;
      n=unit(n+.67*sg*(tangent*slope.x-bitangent*slope.y));
      let dye=pow((t.rgb+vec3f(.055))/1.055,vec3f(2.4));
      c*=select(dye,(.3+.7*dye)*vec3f(1.35,1.29,1.19),down);
      rough=.55+.12*tr.b;
   }else if(p.kind==36u){
      let r=length(p.uv);
      c=mix(vec3f(.012,.008,.005),vec3f(.37,.125,.021),smoothstep(.32,.39,r)*(1.-smoothstep(.53,.91,r)));
      rough=.085;
   }else if(p.kind==37u||p.kind==58u||p.kind==64u){rough=.28;}
   return layers(p,c,select(-n,n,dot(n,f.eye.xyz-p.world)>.0),rough,0.,1.,select(27u,26u,vane));
}
// Group and phase speeds follow the deep-water gravity wave dispersion
// relation. Point sources in the basin give short, radial splash waves.
fn wave(p:vec2f,k:vec2f,t:f32,steep:f32)->vec2f {
  let v=length(k);
  return (k/v)*(steep*cos(dot(p,k)-sqrt(9.81*v)*t));
}
fn waterSlope(a:vec3f,t:f32)->vec3f {
  let p=a.xz-vec2f(191.8,-13.2);
  var s=wave(p,vec2f(16.43,28.21),t,.026)+wave(p,vec2f(4.9,-57.1),t,.021)
       +wave(p,vec2f(76.2,14.1),t,.017)+wave(p,vec2f(14.4,6.44),t,.039);
  let theta=round((atan2(p.x,p.y)-.16703)*1.27323954)*.78539816+.16703;
  let delta=p-5.39*vec2f(sin(theta),cos(theta));
  let r=length(delta)+.001;
  let splash=(.129*cos(r*35.-t*18.53)+.071*cos(r*78.-t*27.66));
  s+=delta*(splash*exp(-.887*r)/r);
  return unit(vec3f(-s.x,1.,-s.y));
}
@fragment fn masonry(p:Point,@builtin(front_facing) front:bool)->Layer {
   let k=p.kind;
   let n=select(-unit(p.normal),unit(p.normal),front);
   let dominant=abs(n);
   let top=dominant.y>=max(dominant.x,dominant.z);
   let side=!top&&dominant.x>dominant.z;
   var axis=select(vec3f(1.,0.,0.),vec3f(0.,0.,1.),side);
   axis=unit(axis-n*dot(axis,n));
   let vertical=unit(cross(n,axis));
   let a=p.world;
   let chart=select(select(a.xy,a.zy,side),a.xz,top);
   let wood=k==7u;let cloth=k==10u;let ma=k==1u;
   let rind=select(select(0,3,wood),5,k==8u);
   let m=textureSample(surface,fabric,chart*select(.34,.91,wood),rind);
   let pores=textureSample(surface,fabric,chart*1.85,0);
   let fine=textureSample(surface,fabric,chart*.119,0);
   let grain=(m.b-.5)*.98+(pores.b-.5)*.31+(fine.b-.5)*.76;
   let l=select(select(.6,1.41,k==19u||k==13u||wood),.31,ma||cloth);
   var tint=p.color*max(.19,1.+grain*l);
   var slope=((m.rg-.5)*1.26+(pores.rg-.5)*.75)*l;
   if(ma){
      let s=sin((chart.x*.78+chart.y)*4.6+fine.b*28.+m.b*3.5);
      tint*=1.-.119*smoothstep(.72,1.,s);
   }
   if(k==20u){
      if(p.finish.y<.023){
         let w=waterSlope(a,f.eye.w);
         return layers(p,p.color,w,p.finish.x,0.,1.,k);
      }
      // Optical distortion advected along the falling arcs.
      let speed=3.2+2.62*clamp(-a.y-2.5,0.,1.);
      let A=dot(a,vec3f(16.1,13.5,-11.4))+speed*12.3*f.eye.w;
      let B=dot(a,vec3f(41.6,-18.5,21.4))-speed*15.82*f.eye.w;
      let stream=unit(n+.114*axis*cos(A)+.097*vertical*sin(B));
      return layers(p,p.color,stream,p.finish.x,0.,1.,k);
   }
   if(k==14u){slope*=.27;}
   let normal=unit(n+axis*slope.x+vertical*slope.y);
   let rough=clamp(p.finish.x+(m.a-.68)*.137+grain*.08,.09,.96);
   return layers(p,tint,normal,rough,p.finish.y,p.finish.z,k);
}

// The same two clock samples drive visible geometry, cast shadows and motion.
struct Citizen {
  root:vec4f,
  last:vec4f,
  dye:vec4f,
  address:vec4u,
  clock:vec4f,
  ankle:mat3x4f,
  shoulder:mat3x4f,
}
@group(0) @binding(7) var<storage,read> gestures:array<vec2u>;
@group(0) @binding(8) var<storage,read> persons:array<Citizen>;
struct Coat { @location(0) color:vec4f, @location(1) finish:vec4f }
fn act(r:Citizen,id:u32,cycle:f32)->vec3u {
   let k=fract(cycle)*f32(r.address.w);
   let i=u32(k)%r.address.w;
   let j=(i+1u)%r.address.w;
   let base=r.address.z+(id-r.address.x);
   return vec3u(base+i*r.address.y,base+j*r.address.y,bitcast<u32>(fract(k)));
}
fn gesturePosition(v:vec2u)->vec3f {
   return vec3f(unpack2x16snorm(v.x),unpack2x16snorm(v.y).x)*1.6+vec3f(0.,.94,0.);
}
fn gestureNormal(v:vec2u)->vec3f {
   let s=unpack4x8snorm(v.y).zw;
   let y=1.-abs(s.x)-abs(s.y);
   let flip=(1.-abs(s.yx))*select(vec2f(-1.),vec2f(1.),s>=vec2f(0.));
   return unit(vec3f(select(flip,s,y>=0.),y));
}
fn swivel(v:vec3f,heading:f32)->vec3f {
   let a=cos(heading);let b=sin(heading);
   return vec3f(a*v.x+b*v.z,v.y,a*v.z-b*v.x);
}
fn bodyVertex(t:vec3u,root:vec4f,h:f32)->vec3f {
   let a=gesturePosition(gestures[t.x]);
   let b=gesturePosition(gestures[t.y]);
   return root.xyz+swivel(mix(a,b,bitcast<f32>(t.z))*h,root.w);
}
@vertex fn players(m:Coat,@builtin(instance_index) i:u32,@builtin(vertex_index) id:u32)->Point {
  let r=persons[i];
  let at=act(r,id,r.clock.x);
  let prior=act(r,id,r.clock.y);
  let p=bodyVertex(at,r.root,r.dye.w);
  let old=bodyVertex(prior,r.last,r.dye.w);
  let n=swivel(unit(mix(gestureNormal(gestures[at.x]),gestureNormal(gestures[at.y]),bitcast<f32>(at.z))),r.root.w);
  let c=m.color.rgb*m.color.rgb*mix(vec3f(1.),r.dye.rgb,m.color.a);
  // The direct sun is shadowed at draw time. Interpolate only the indirect
  // light from the sky, paving, open stalls, canopy and surrounding masonry.
  let height=clamp((p.y-r.root.y-.27)/1.21,0.,1.);
  let band=vec4f(1.,n);
  let light=mix(band*r.ankle,band*r.shoulder,height);
  let average=mix(vec4f(1.,0.,0.,0.)*r.ankle,vec4f(1.,0.,0.,0.)*r.shoulder,height);
  let bounce=sqrt(max(.06*average,light)*.625);
  return Point(f.clip*vec4f(p,1.),p,n,c,m.finish.yzw,u32(round(m.finish.x*255.)),f.previous*vec4f(old,1.),vec2f(0.),vec4f(bounce,.94));
}
@vertex fn playerDepth(@builtin(instance_index) i:u32,@builtin(vertex_index) id:u32)->@builtin(position) vec4f{
  let r=persons[i];
  let pos=bodyVertex(act(r,id,r.clock.x),r.root,r.dye.w);
  return f.sunView[plane]*vec4f(pos,1.);
}
@fragment fn dyed(p:Point,@builtin(front_facing) front:bool)->Layer {
   let n=unit(p.normal);
   let cloth=p.kind==32u;
   let skin=p.kind==33u;
   let facing=select(-n,n,dot(n,f.eye.xyz-p.world)>.0);
   let falloff=1.-max(.0,dot(facing,unit(f.eye.xyz-p.world)));
   let color=p.color*(1.+select(.0,.1*falloff,cloth));
   return layers(p,color,facing,p.finish.x,p.finish.y,p.finish.z,p.kind);
}
`,Nn=`@group(0) @binding(1) var base:texture_2d<f32>;
@group(0) @binding(2) var slope:texture_2d<f32>;
@group(0) @binding(3) var flow:texture_2d<f32>;
@group(0) @binding(4) var depth:texture_depth_2d;
@group(0) @binding(5) var nearMap:texture_depth_2d;
@group(0) @binding(6) var farMap:texture_depth_2d;
@group(0) @binding(7) var wingMap:texture_depth_2d;
@group(0) @binding(8) var smp:sampler_comparison;
@group(0) @binding(9) var dome:texture_2d<f32>;
@group(0) @binding(10) var skySampler:sampler;
@group(0) @binding(11) var crossedLight:texture_2d<f32>;
@group(0) @binding(12) var<storage,read> oil:array<vec4f>;

@group(0) @binding(13) var medium:texture_3d<f32>;
@group(0) @binding(14) var skyMask:texture_2d<f32>;

fn sky(d:vec3f)->vec3f {
  let size=vec2f(textureDimensions(dome));
  let u=.5-atan2(-d.z,d.x)*.5*INV_PI;
  let uv=vec2f((1.+u*(size.x-2.))/size.x,asin(saturate(d.y))*2.*INV_PI);
  let bg=textureSampleLevel(dome,skySampler,uv,0.).rgb;
  let ca=max(0.,dot(d,f.light.xyz));
  let disc=smoothstep(.999977,.999995,ca);
  let corona=vec3f(1.,.734,.387)*(.37*pow(ca,69.)+.68*pow(ca,347.)+2.1*pow(ca,2436.)+disc*62.);
  return bg+corona*sunOpening(f.eye.xyz,skyMask,skySampler);
}
fn pcf(t:texture_depth_2d,h:vec3f,r:f32)->f32 {
  let a=textureSampleCompareLevel(t,smp,h.xy+vec2f(.37,-.92)*r,h.z);
  let b=textureSampleCompareLevel(t,smp,h.xy+vec2f(-.88,.26)*r,h.z);
  let c=textureSampleCompareLevel(t,smp,h.xy+vec2f(.71,.68)*r,h.z);
  let d=textureSampleCompareLevel(t,smp,h.xy+vec2f(-.14,-.12)*r,h.z);
  return .25*(a+b+c+d);
}
fn sunlight(p:vec3f,n:vec3f,d:f32)->f32 {
  let orientation=select(-n,n,dot(n,f.light.xyz)>0.);
  let q=uvz(p+orientation*.027+f.light.xyz*.013,0u);
  let edge=max(border(q.xy),d/113.);
  var v=1.;
  if(edge<.5){v=pcf(nearMap,q,.00051);}
  if(edge>.437){
    let w=uvz(p+orientation*.124+f.light.xyz*.072,1u);
    var farLight=.78;
    if(border(w.xy)<.5){farLight=pcf(farMap,w,.00044);}
    v=mix(v,farLight,smoothstep(.437,.5,edge));
  }
  let e=uvz(p+orientation*.00374+f.light.xyz*.00173,2u);
  if(border(e.xy)<.499&&e.z>0.&&e.z<1.){v*=pcf(wingMap,e,.00082);}
  return v*sunOpening(p,skyMask,skySampler);
}
fn visibility(p:vec3f,n:vec3f,uv:vec2f,depthM:f32,seed:f32)->f32 {
  var axis=vec2f(cos(seed*6.283),sin(seed*6.283));
  let spin=mat2x2f(-.73737,.67549,-.67549,-.73737);
  var occ=0.;
  let step=clamp(.98*f.optic.x/max(depthM,.3),6.,74.);
  for(var j=0;j<10;j++){
     let span=(f32(j)+.95)/10.;
     let st=uv+axis*(2.+step*span*span)*f.screen.zw;
     axis=spin*axis;
     let ij=vec2i(st*f.screen.xy);let z=textureLoad(depth,ij,0);
     let q=unproject((vec2f(ij)+.5)*f.screen.zw,z);
     let delta=q-p;let r2=dot(delta,delta);
     let w=max(0.,dot(n,delta)*inverseSqrt(max(.000001,r2))-.083);
     occ+=w*max(0.,1.-r2*.47);
  }
  return clamp(1.-.168*occ,.18,1.);
}
// Trace a reflected ray through the actual current depth buffer. Use a
// fresh diffuse estimate at a hit so a bright wall stays visibly warm in the
// basin. Missing geometry outside the camera falls back to the same sky.
fn poolLight(p:vec3f,ray:vec3f,environment:vec3f)->vec3f {
   var dist=.072;
   var prev=.042;
   for(var i=0;i<30;i++){
      let pt=p+ray*dist;
      let clip=f.clip*vec4f(pt,1.);
      let uv=toUV(clip);
      let borderFade=1.-smoothstep(.43,.498,border(uv));
      if(clip.w<.014||borderFade==0.){break;}
      let ij=vec2i(uv*f.screen.xy);
      let z=textureLoad(depth,ij,0);
      let hitPoint=unproject(uv,z);
      let delta=length(pt-f.eye.xyz)-length(hitPoint-f.eye.xyz);
      if(delta>=0.&&delta<.14+(dist-prev)*1.54){
         let B=textureLoad(base,ij,0);
         let kind=u32(round(255.*B.a));
         if(kind!=20u){
             let L=textureLoad(crossedLight,ij,0);
             let n=unit(textureLoad(slope,ij,0).xyz*2.-1.);
             let irradiance=L.rgb*L.rgb*1.6+f.sunlight.rgb*(INV_PI*f.light.w*above(hitPoint.y)*max(0.,dot(n,f.light.xyz))*sunlight(hitPoint,n,dist));
             return mix(environment,irradiance*B.rgb*B.rgb,borderFade);
         }
      }
      prev=dist;
      dist=dist*1.183+.043;
   }
   return environment;
}
fn material(p:vec3f,d:f32,view:vec3f,uv:vec2f,ij:vec2i,seed:f32)->vec3f {
  let ink=textureLoad(base,ij,0);let albedo=ink.rgb*ink.rgb;
  let kind=u32(round(ink.w*255.));
  let info=textureLoad(slope,ij,0);
  let n=unit(info.xyz*2.-1.);
  let props=textureLoad(flow,ij,0);
  let metal=max(.0,-props.w);
  let sun=f.light.xyz;
  let NoL=dot(n,sun);let NoV=max(.017,dot(n,view));
  let h=unit(sun+view);
  let NoH=max(.0,dot(n,h));let VoH=max(.0,dot(view,h));
  let trans=kind==10u||kind==14u||kind==26u;
  let incident=select(max(NoL,0.),.75*max(NoL,0.)+.31*max(-NoL,0.),trans);
  let ray=sunlight(p,n,d);
  let ao=visibility(p,n,uv,d,seed);
  let F0=select(mix(vec3f(.037),albedo,metal),vec3f(.02037),kind==20u);
  let gloss=info.w*info.w;
  let a2=max(.0006,gloss*gloss);
  let dist=ggxDensity(NoH,a2,1e-9);
  let fresnel=F0+(1.-F0)*pow(max(0.,1.-VoH),5.);
  let spec=dist*fresnel*(.5/max(.01,smithDenominator(NoV,max(.001,NoL),a2)))*max(0.,NoL);
  let diffuse=albedo*(1.-metal)*INV_PI;
  let direct=(diffuse*incident+spec)*f.sunlight.rgb*f.light.w*ray*above(p.y);
  let upper=.5+.5*n.y;
  let light=textureLoad(crossedLight,ij,0);
  let mobile=kind==26u||kind==27u;
  let skyFill=select(1.6*light.rgb*light.rgb,mix(vec3f(.134,.093,.054),vec3f(.219,.241,.324),upper),mobile);
  let contact=light.a;
  let reflection=reflect(-view,n);
  let skySpec=mix(skyFill,sky(reflection),pow(1.-info.w,3.)*smoothstep(-.18,.22,reflection.y));
  // The weight of a single mirror ray is unsuitable for broad reflections
  // along the street. Integrate over the visible GGX normals at this angle.
  let coat=F0+(max(F0,vec3f(1.-gloss))-F0)*pow(1.-NoV,5.);
  let response=lightResponse(NoV,info.w);
  let single=interfaceReflection(F0,response);
  let lost=max(.0,1.-response.x-response.y);
  let average=F0+(1.-F0)/21.;
  let extra=single*lost*average/max(vec3f(.01),1.-lost*average);
  let flexible=mobile||kind==20u;
  let film=select(single,coat,flexible);
  let multiple=select(extra,vec3f(0.),flexible);
  let illum=albedo*skyFill*(1.-metal)+skySpec*film+skyFill*multiple;
  var rgb=direct+illum*contact*ao;
  if(kind==20u){
     let env=mix(skyFill,sky(reflection),smoothstep(-.08,.12,reflection.y));
     let pool=albedo.r<.16;
     var specLight=env;
     if(d<74.&&pool&&reflection.y>.0){
        specLight=poolLight(p+n*.023,reflection,env);
     }
     let absorbed=select(albedo,mix(albedo,vec3f(.035,.163,.122),1.-NoV),pool);
     let illumination=skyFill+vec3f(.047)+f.sunlight.rgb*(ray*max(.0,NoL)*f.light.w*INV_PI*above(p.y));
     rgb=absorbed*illumination*(1.-film)*ao+specLight*film+spec*f.sunlight.rgb*ray*f.light.w*above(p.y);
  }
  if(kind==26u||kind==27u){
     let sheen=pow(1.-NoV,3.)*vec3f(.17,.114,.059);
     rgb+=sheen*(.4+ray)+albedo*.047*ao;
  }
  return rgb;
}
fn haze(c:vec3f,d:f32,view:vec3f,uv:vec2f)->vec3f {
  let va=(vec3f(-2140.,-35.,-1900.)-f.eye.xyz)/(view+vec3f(1e-10));
  let vb=(vec3f(2060.,269.,1900.)-f.eye.xyz)/(view+vec3f(1e-10));
  let span=max(va,vb);
  let dist=min(d,max(.0,min(span.x,min(span.y,span.z))));
  let integrated=textureSampleLevel(medium,skySampler,vec3f(uv,airSlice(dist)),0.);
  var far=c;
  let stop=airDistance(1.-.5/f32(textureDimensions(medium).z));
  if(dist>stop){
    let entry=f.eye.y+stop*view.y;
    let optical=thickness(dist-stop,entry,view.y);
    let open=.74+.26*smoothstep(.017,.18,view.y);
    let probe=f.eye.xyz+view*(stop+.37*min(dist-stop,648.));
    let sun=f.light.w*f.sunlight.rgb*scattering(dot(f.light.xyz,view),f.optics.z);
    let source=hazeTone*(f.air.rgb+sun*(above(probe.y)*open*sunOpening(probe,skyMask,skySampler)));
    far=mix(source,c,exp(-optical));
  }
  return integrated.xyz+integrated.w*far;
}
@fragment fn expose(i:FS)->@location(0) vec4f {
  let ij=vec2i(i.pixel.xy);
  let z=textureLoad(depth,ij,0);
  let p=unproject(i.uv,z);
  let delta=p-f.eye.xyz;
  let d=length(delta);let direction=unit(delta);
  let seed=noise12(i.pixel.xy+f.clock.y*5.31);
  if(z<.000001){return vec4f(haze(sky(direction),6000.,direction,i.uv),5999.);}
  let c=material(p,d,-direction,i.uv,ij,seed);
  return vec4f(haze(c,d,direction,i.uv),d);
}
`,Dn=`@group(0) @binding(1) var source:texture_2d<f32>;
@group(0) @binding(2) var prior:texture_2d<f32>;
@group(0) @binding(3) var motion:texture_2d<f32>;
@group(0) @binding(4) var linearSampler:sampler;
@group(0) @binding(5) var agx:texture_3d<f32>;
@group(0) @binding(6) var mainDepth:texture_depth_2d;
const isolateVanes=false;
fn historyCeiling()->f32{return 64.;}
fn readAt(ij:vec2i)->vec3f{return textureLoad(source,ij,0).rgb;}

@fragment fn accumulate(i:FS)->@location(0) vec4f {
  let pos=vec2i(i.pixel.xy);
  if(f.clock.z<0.){return textureLoad(source,pos,0);}
  let z=textureLoad(mainDepth,pos,0);
  let distance=viewDepth(z);
  let flow=textureLoad(motion,pos,0);
  var vector=vec4f(flow.xyz,max(.0,flow.w));
  if(z<.000001){
    let last=f.previous*vec4f(unproject(i.uv,0.),1.);
    vector=vec4f(toUV(last)-i.uv,f.optic.z,0.);
  }
  // The portico's scattering is already integrated in linear light.
  return reconstructFilm(pos,i.uv,distance,vector,readAt(pos),vec3f(1.),vec3f(0.),f.clock.z,0.);
}
@fragment fn grade(i:FS)->@location(0) vec4f {
  let ij=vec2i(i.pixel.xy);
  let x=readAt(ij)*f.sunlight.w;
  let v=(clamp((log2(max(x,vec3f(.000061035)))+14.)/21.,vec3f(0.),vec3f(1.))*63.+.5)/64.;
  let c=textureSampleLevel(agx,linearSampler,v,0.);
  return vec4f(c.rgb,1.);
}
`,Xt=(t,r)=>[{arrayStride:t,attributes:r.map(([c,n],e)=>({offset:c,format:n,shaderLocation:e}))}],Rt=Xt(16,[[0,"uint16x4"],[8,"snorm8x4"],[12,"unorm8x4"]]),Ft=Xt(8,[[0,"unorm8x4"],[4,"unorm8x4"]]),Ct=(t,r="clamp-to-edge")=>t.createSampler({minFilter:"linear",magFilter:"linear",mipmapFilter:"linear",addressModeU:r,addressModeV:r}),Nt=t=>({view:t,loadOp:"clear",storeOp:"store"}),Dt=(t,r)=>({view:t,depthClearValue:r,depthLoadOp:"clear",depthStoreOp:"store"}),On=[[0,-1/6],[-.25,1/6],[.25,-7/18],[-.375,-1/18],[.125,5/18],[-.125,-5/18],[.375,1/18],[-.4375,7/18]];function pt(t,r,c,n,e){return yn(t,c/2,e/2,n,r)}function Ot(t){return[[3,0,1],[3,0,-1],[3,1,1],[3,1,-1],[3,2,-1],[2,2,0]].map(([r,c,n])=>{const e=[0,4,8,12].map(a=>t[r+a]+t[c+a]*n),f=Math.hypot(...e.slice(0,3));return e.map(a=>a/f)})}function Vt(t,r,c,n,e){for(const f of t)if(r*f[0]+c*f[1]+n*f[2]+f[3]<-e)return!1;return!0}async function Vn(t,r,c){const{canvas:n}=t,{device:e,context:f,buffer:a,tex:d,shader:u,group:g,layout:p,pipelineLayout:v,info:h,format:m}=t,o=ln(t),{guide:P,city:s,bird:M,light:x}=r,w=new Float32Array(144),l=a("Sun and lens",w.byteLength,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),[k,T,I,D,B,U]=await Promise.all([u("Form and shadow",Be+Cn),u("Morning light",Be+dt+At+cn+fn+Nn),u("Lens and exposure",Be+dt+un+Dn),_n(t,r),u("Dust in the portico",Be+dt+At+dn+Ln),Fn(t,r,l)]),G=GPUShaderStage.VERTEX,j=GPUShaderStage.FRAGMENT,R=GPUBufferUsage,i=[G|j,"uniform"],y=[G,"read-only-storage"],A=[j,"float"],L=[j,"depth"],N=[j,"filtering"],b=p("Shared rig",[i,y,y,[j,"float",{viewDimension:"2d-array"}],[j,"float",{viewDimension:"2d-array"}],N,y,y,y,A]),z=p("Surface and air",[i,A,A,A,L,L,L,L,[j,"comparison"],A,N,A,[j,"read-only-storage"],[j,"float",{viewDimension:"3d"}],A]),_=GPUShaderStage.COMPUTE,E=p("Street atmosphere",[[_,"uniform"],[_,"depth"],[_,"depth"],[_,"depth"],[_,"comparison"],[_,"write-only",{format:"rgba16float",viewDimension:"3d"}],[_,"float"],[_,"filtering"],[_,"float"]]),V=new URLSearchParams(globalThis.location?.search),Q=V.get("dust")==="off"?0:1,K=V.get("reconstruction")==="off",ne=V.get("weather"),q=x.weather;w.set([...q.offset,...q.wind,q.scale,q.density,q.phase,q.beam,...q.ambient,ne==="still"?0:1,...q.tone,ne==="clear"?0:1],128);const Z=e.createTexture({label:"Street levels and foot traffic",size:[Ce,Ce],format:"rg8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});e.queue.writeTexture({texture:Z},jn(r.people),{bytesPerRow:Ce*2},[Ce,Ce]);const W=p("Reconstruction",[i,A,A,A,N,[j,"float",{viewDimension:"3d"}],L]),Y=(S,C,F,H,oe)=>e.createRenderPipelineAsync({label:S,layout:v(C),vertex:F,fragment:H,depthStencil:oe}),ae=(S,C,F=[],H={})=>({module:S,entryPoint:C,buffers:F,constants:H}),re=(S,C,...F)=>({module:S,entryPoint:C,targets:F.map(H=>({format:H}))}),me=(S,C,F,H)=>Y(S,b,ae(k,C,H),re(k,F,"rgba8unorm","rgba8unorm","rgba16float","rgba8unorm"),{format:"depth32float",depthCompare:"greater",depthWriteEnabled:!0}),$=(S,C)=>Y("Sun "+S+" "+(C?"wings":"walls"),b,ae(k,C?"eagleDepth":"cityDepth",C?It:Rt,{plane:S}),C?re(k,"quill"):void 0,{format:"depth32float",depthCompare:"less",depthWriteEnabled:!0,depthBias:1,depthBiasSlopeScale:.87}),he=S=>Y("Citizens • shadow "+S,b,ae(k,"playerDepth",Ft,{plane:S}),void 0,{format:"depth32float",depthCompare:"less",depthWriteEnabled:!0,depthBias:1,depthBiasSlopeScale:.87}),[fe,Ne,De,Ge,at,qe,Xe,Pe,We,ot,_e,yt,Oe,Le]=await Promise.all([me("Marble and pigment","city","masonry",Rt),me("Golden eagle","eagle","plumage",It),Y("Light and air",z,ae(T,"canvas"),re(T,"expose","rgba16float")),Y("Temporal resolve",W,ae(I,"canvas"),re(I,"accumulate","rgba16float")),Y("AgX",W,ae(I,"canvas"),re(I,"grade",m)),$(0,!1),$(1,!1),$(2,!1),$(0,!0),$(2,!0),me("The people","players","dyed",Ft),he(0),he(1),e.createComputePipelineAsync({label:"Eye-ray integrals",layout:v(E),compute:{module:B,entryPoint:"integrateAir"}})]),st=(S,C,F,H,oe,J=e.limits.maxBufferSize)=>mn(C,[],[F],J,oe).map(({streams:pe},ue)=>a(S+" "+ue,pe[0],H)),lt=s.meshes.map(([S,C])=>({v:S,nv:C})),xt=s.meshes.map(([,,S,C])=>({v:S,nv:C})),bt=st("Streets",lt,r.v,R.VERTEX,s.stride),wt=st("Street topology",xt,r.e,R.INDEX,4),Ht=M.map(S=>({v:a(S.name,S.v,R.VERTEX),e:a(S.name,S.e,R.INDEX),n:S.count})),ct=a("Original Eagle pose pairs",P.rig.palette.byteLength*2,R.STORAGE|R.COPY_DST),$e=[];let ft=0;if(s.version!==2||s.stride!==16)throw Error("Wrong stone layout");const Ve=new Float32Array(s.draws.length*24),Qt=new Uint32Array(Ve.buffer);if(s.draws.forEach((S,C)=>{const F=s.meshes[S[0]],H=F[1],oe=C*24;Ve.set(S.slice(8,20),oe),$e.push({v:ft,nv:H}),Ve.set(F.slice(5,8),oe+16),Ve.set(F.slice(8,11),oe+20),ft+=H}),ft*4!==r.radiance.byteLength)throw Error("Light and stone disagree");const kt=st("Diffuse transport",$e,r.radiance,R.STORAGE,4,e.limits.maxStorageBufferBindingSize);$e.forEach((S,C)=>{Qt[C*24+12]=S.vertexOffset-lt[s.draws[C][0]].vertexOffset});const Jt=a("Marble placements",Ve,R.STORAGE);h.geometry={vertices:s.nv,triangles:s.ne/3,pages:[bt.length,wt.length,kt.length]};const zt=new Float32Array(Et*Et*4);pn(zt);const Kt=a("Visible microsurfaces",zt,R.STORAGE),Ue=En(r.people,a,R,t,Ot,Vt,r.folkV,r.folkE,r.gestures),Zt=Ct(e,"repeat"),St=kt.map(S=>g("Shape",b,[l,Jt,ct,D.plumage,D.stuff,Zt,S,Ue.samples,Ue.instances,D.masonry])),ut=St[0],Pt=e.createSampler({compare:"less-equal",minFilter:"linear",magFilter:"linear"}),Ye=Ct(e),He=[2048,2048,1024],Qe=He.map((S,C)=>d(["Portico","Hill","Primaries"][C],S,S,"depth32float"));let Je,Re=0,Me=0,Ke=0,Fe=-100,_t=P.rig.palette.slice(),Lt=vn(),Ze=0;function en(S,C){if(Re===S&&Me===C)return;if(Re=S,Me=C,Je)for(const ee of Je.all)ee.destroy();const F=(ee,ke="rgba16float")=>d(ee,S,C,ke),H=F("Pigment","rgba8unorm"),oe=F("Relief","rgba8unorm"),J=F("Screen motion"),ce=F("Distance","depth32float"),pe=F("Indirect radiance","rgba8unorm"),ue=[H,oe,J,pe].map(ee=>ee.createView()),se=F("Linear light"),ye=[F("Even"),F("Odd")],ze=Math.min(54,Math.ceil(S/48)),de=Math.min(33,Math.ceil(C/48)),xe=e.createTexture({label:"Integrated street light",dimension:"3d",format:"rgba16float",size:[ze*8,de*8,80],usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING}),Te=g("Criss-crossing shadows",E,[l,ce,Qe[0],Qe[1],Pt,xe,Z,Ye,U.disc]),le=g("Sun visibility",z,[l,H,oe,J,ce,...Qe,Pt,U.dome,Ye,pe,Kt,xe,U.disc]),be=ye.map(ee=>g("Temporal history",W,[l,se,ee,J,Ye,D.look,ce])),we=ye.map(ee=>g("Print",W,[l,ee,se,J,Ye,D.look,ce]));Je={colors:ue,depth:ce,source:se,past:ye,mat:le,average:be,look:we,nx:ze,ny:de,air:Te,all:[H,oe,J,pe,ce,se,xe,...ye]},Fe=-100}function Mt(S,C,F){const H=Ot(F);S.setPipeline(C);let oe=0,J=0,ce=-1,pe=-1,ue=-1;for(let se=0;se<s.draws.length;se++){const[ye,,ze,de,xe,Te,le,be]=s.draws[se];if(!Vt(H,ze,de,xe,Te+.22))continue;if(le){const Ae=s.draws[se],X=P.camera.position;if((X.x-Ae[20])**2+(X.y-Ae[21])**2+(X.z-Ae[22])**2<be*be!==(le===1))continue}const we=lt[ye],ee=xt[ye],ke=$e[se].vertexPage;ce!==we.vertexPage&&(ce=we.vertexPage,S.setVertexBuffer(0,bt[ce])),pe!==ee.vertexPage&&(pe=ee.vertexPage,S.setIndexBuffer(wt[pe],"uint32")),ue!==ke&&(ue=ke,S.setBindGroup(0,St[ue])),S.drawIndexed(ee.nv,1,ee.vertexOffset,we.vertexOffset,se),oe+=ee.nv,J++}return[J,oe/3]}function Tt(S,C){S.setPipeline(C),S.setBindGroup(0,ut);for(const F of Ht)S.setVertexBuffer(0,F.v),S.setIndexBuffer(F.e,"uint32"),S.drawIndexed(F.n)}function tn(S,C={}){en(n.width,n.height);const{camera:F,rig:{palette:H,root:oe}}=P,J=C.cut||S<Fe||Math.abs(S-Fe)>.17;J&&(Ze=0);const ce=C.fixedJitter??Ze%8,pe=C.sharp||K?[0,0]:On[ce];F.aspect=Re/Me,F.far=6e3,F.near=.077,F.update(pe[0]*2/Re,pe[1]*2/Me);const ue=oe.position.array(),se=F.position.array(),ye=F.getWorldDirection().array(),ze=[pt(jt([],ue,ye,11),x.sun,46,He[0],820),pt(jt([],ue,ye,62),x.sun,315,He[1],1050),pt(ue,x.sun,3.03,He[2],5.71)];w.set(F.matrix),w.set(F.inverse,16),w.set(J?F.matrix:Lt,32);for(let X=0;X<3;X++)w.set(ze[X],48+16*X);w.set([...se,S,...x.sun,x.power,...x.tint,2**x.exposure,Re,Me,1/Re,1/Me,...ue,1,J?S:Fe,Ze%64,K?-1:J?0:1,J?-1:ce,Me*.5/Math.tan(F.fov*Math.PI/360),gn(se,ue),F.far,Q],96),hn(F,w,124,!J),t.write(l,w),t.write(ct,H),t.write(ct,J?H:_t,H.byteLength),Ue.plan(S,J?S:Fe,se,ze,F.matrix),_t.set(H),Lt.set(F.matrix),Fe=S,o.start(Ke,S);const de=e.createCommandEncoder({label:"Sacra Via "+Ke});U.draw(de,o,J);let xe=[],Te=[];for(let X=0;X<3;X++){const Ie=de.beginRenderPass({label:"Shadow "+X,colorAttachments:[],depthStencilAttachment:Dt(Qe[X].createView(),1),...o.mark("shadow"+X)});X<2&&xe.push(Mt(Ie,[qe,Xe,Pe][X],ze[X])),X<2&&Te.push(Ue.draw(X,Ie,X===0?yt:Oe,ut)),X!==1&&!C.cityOnly&&Tt(Ie,X===0?We:ot),Ie.end()}const le=Je,be=de.beginRenderPass({label:"G-buffer",colorAttachments:le.colors.map(Nt),depthStencilAttachment:Dt(le.depth.createView(),0),...o.mark("opaque")});xe.push(Mt(be,fe,F.matrix)),Te.push(Ue.draw(2,be,_e,ut)),C.cityOnly||Tt(be,Ne),be.end();function we(X,Ie,nn,rn){const et=de.beginRenderPass({label:X,colorAttachments:[Nt(Ie.createView())],...o.mark(X)});et.setPipeline(nn),et.setBindGroup(0,rn),et.draw(3),et.end()}const ee=Ke%2,ke=de.beginComputePass({label:"Airlight",...o.mark("Airlight")});ke.setPipeline(Le),ke.setBindGroup(0,le.air),ke.dispatchWorkgroups(le.nx,le.ny),ke.end(),we("air",le.source,De,le.mat),we("persistence",le.past[ee],Ge,le.average[1-ee]);const Ae=f.getCurrentTexture();return we("display",Ae,at,le.look[ee]),o.resolve(de),C.after&&C.after(de,Ae,m),e.queue.submit([de.finish()]),o.read(),Ke++,Ze++,h.draws=xe,h.characters=Te,Ae}return{draw:tn,guide:P,device:e,format:m,info:h,g:t}}const{min:ie,max:O,sqrt:Wt,hypot:Ut,abs:te}=Math,Bt=12,$t=()=>[1/0,1/0,1/0,-1/0,-1/0,-1/0];function rt(t,r,c,n){t[0]=ie(r,t[0]),t[1]=ie(c,t[1]),t[2]=ie(n,t[2]),t[3]=O(r,t[3]),t[4]=O(c,t[4]),t[5]=O(n,t[5])}function mt(t,r,c,n,e,f,a){return t[0]<=e&&t[1]<=f&&t[2]<=a&&t[3]>=r&&t[4]>=c&&t[5]>=n}function Un(t,r){const c=$t();for(let n=0;n<8;n++){const e=t[5]+(n&1?65535*t[8]:0),f=t[6]+(n&2?65535*t[9]:0),a=t[7]+(n&4?65535*t[10]:0);rt(c,e*r[8]+f*r[9]+a*r[10]+r[11],e*r[12]+f*r[13]+a*r[14]+r[15],e*r[16]+f*r[17]+a*r[18]+r[19])}return c}function Yt(t,r,c,n){const e=$t();if(n-c<=Bt*3){for(let d=c;d<n;d++){const u=r[d]*3;rt(e,t[u],t[u+1],t[u+2])}return{bounds:e,a:c,b:n}}const f=[],a=ie(5,Math.ceil((n-c)/(Bt*3)));for(let d=0;d<a;d++){const u=c+3*Math.floor(d*(n-c)/(a*3)),g=c+3*Math.floor((d+1)*(n-c)/(a*3)),p=Yt(t,r,u,g),v=p.bounds;rt(e,v[0],v[1],v[2]),rt(e,v[3],v[4],v[5]),f.push(p)}return{bounds:e,parts:f}}function Gt(t,r,c){const{mesh:n,draw:e}=t,[f,a,d,u,g]=n,p=new Float32Array(a*3),v=c.subarray(d,d+u);for(let m=0;m<a;m++){const o=(f+m)*8,P=r[o]*n[8]+n[5],s=r[o+1]*n[9]+n[6],M=r[o+2]*n[10]+n[7];p[m*3]=P*e[8]+s*e[9]+M*e[10]+e[11],p[m*3+1]=P*e[12]+s*e[13]+M*e[14]+e[15],p[m*3+2]=P*e[16]+s*e[17]+M*e[18]+e[19]}const h=Yt(p,v,0,v.length);t.bounds=h.bounds,t.tree={pts:p,idx:v,tree:h,margin:g?.162:0}}function Bn(t,r,c,n,e,f,a,d){const{tree:u,idx:g,pts:p,margin:v}=t.tree;function h(m){if(mt(m.bounds,r,c,n,e,f,a))if(m.parts)for(let o=0;o<m.parts.length;o++)h(m.parts[o]);else for(let o=m.a;o<m.b;o+=3)d(p,g[o]*3,g[o+1]*3,g[o+2]*3,v)}h(u)}function gt(t,r,c,n){const e=O(0,t[0]-r,r-t[3]),f=O(0,t[1]-c,c-t[4]),a=O(0,t[2]-n,n-t[5]);return e*e+f*f+a*a}function ht(t,r,c,n){const e=t.distance+n;if(e<=0||gt(c.bounds,t.x,t.y,t.z)>=e*e)return;const f=c.parts;if(f){let a=-1,d=e*e;for(let u=0;u<f.length;u++){const g=gt(f[u].bounds,t.x,t.y,t.z);g<d&&(d=g,a=u)}if(a<0)return;ht(t,r,f[a],n);for(let u=0;u<f.length;u++)u!==a&&ht(t,r,f[u],n)}else{const{pts:a,idx:d}=r;for(let u=c.a;u<c.b;u+=3)t.triangle(a,d[u]*3,d[u+1]*3,d[u+2]*3,n)}}function vt(t,r,c,n,e,f,a){const d=ie(1,O(0,((t.x-r)*e+(t.y-c)*f+(t.z-n)*a)/O(1e-16,e*e+f*f+a*a)));t.record(r+d*e,c+d*f,n+d*a)}class Gn{reset(r,c,n,e){return this.x=r,this.y=c,this.z=n,this.r=e,this.distance=e,this.pad=0,this.hit=null,this}record(r,c,n){const e=this.x-r,f=this.y-c,a=this.z-n,d=e*e+f*f+a*a;if(d>=(this.distance+this.pad)**2)return;const u=Wt(d);u<1e-8||(this.distance=u-this.pad,this.nx=e/u,this.ny=f/u,this.nz=a/u,this.hit=this.object)}triangle(r,c,n,e,f){this.pad=f;const a=r[c],d=r[c+1],u=r[c+2],g=r[n],p=r[n+1],v=r[n+2],h=r[e],m=r[e+1],o=r[e+2],P=this.distance+f;if(P<=0||ie(a,g,h)>this.x+P||O(a,g,h)<this.x-P||ie(d,p,m)>this.y+P||O(d,p,m)<this.y-P||ie(u,v,o)>this.z+P||O(u,v,o)<this.z-P)return;const s=g-a,M=p-d,x=v-u,w=h-a,l=m-d,k=o-u,T=this.x-a,I=this.y-d,D=this.z-u,B=s*s+M*M+x*x,U=s*w+M*l+x*k,G=w*w+l*l+k*k,j=T*s+I*M+D*x,R=T*w+I*l+D*k,i=B*G-U*U,y=G*j-U*R,A=B*R-U*j;if(i>1e-16&&y>=0&&A>=0&&y+A<=i){this.record(a+(s*y+w*A)/i,d+(M*y+l*A)/i,u+(x*y+k*A)/i);return}(y<=0||i<=1e-16)&&vt(this,a,d,u,w,l,k),(A<=0||i<=1e-16)&&vt(this,a,d,u,s,M,x),(y+A>=i||i<=1e-16)&&vt(this,g,p,v,h-g,m-p,o-v)}}function qn({city:t,v:r,e:c,people:n}){const e=new Uint16Array(r.buffer,r.byteOffset,r.byteLength/2),f=new Uint32Array(c.buffer,c.byteOffset,c.byteLength/4),a=[];for(const i of t.draws){if(i[6]===2)continue;const y=t.meshes[i[0]];a.push({mesh:y,draw:i,bounds:Un(y,i),tree:null,stamp:0})}const d=[],u=[],g=new Gn;let p=1/0,v=1/0,h=1/0,m=0,o=0;const P=n.members,s=new Float32Array(4),M=P.filter(i=>i[11]!=="Cavea"),x=P.filter(i=>i[11]==="Cavea");let w=[];const l=[];function k(i){if(!(O(te(i.x-p),te(i.y-v),te(i.z-h))<4)){m++,p=i.x,v=i.y,h=i.z,d.length=0;for(const y of a){const[,,A,L,N,b]=y.draw;(A-p)**2+(L-v)**2+(N-h)**2>(b+27)**2||mt(y.bounds,p-12,v-16,h-12,p+12,v+12,h+12)&&(y.stamp=m,d.push(y))}if(u.length>190)for(let y=u.length-1;y>=0;y--)u[y].stamp+4<m&&(u[y].tree=null,u.splice(y,1));if(w=M.slice(),(p-303.5)**2+(h+91.2)**2<147**2)for(const y of x)te(y[4]-p)<14&&te(y[5]+h)<14&&te(y[6]-v)<15&&w.push(y)}}function T(i,y,A,L,N,b,z){for(let _=0;_<d.length;_++){const E=d[_];mt(E.bounds,i,y,A,L,N,b)&&(E.tree||(Gt(E,e,f),u.push(E),o++),g.object=E.draw[1],Bn(E,i,y,A,L,N,b,z))}}function I(i){k(i);const{x:y,y:A,z:L}=i;let N=A-11;return T(y,N,L,y,A,L,(b,z,_,E)=>{const V=b[_]-b[z],Q=b[_+2]-b[z+2],K=b[E]-b[z],ne=b[E+2]-b[z+2],q=V*ne-Q*K;if(te(q)<1e-10)return;const Z=y-b[z],W=L-b[z+2],Y=(Z*ne-W*K)/q,ae=(W*V-Z*Q)/q;if(Y<0||ae<0||Y+ae>1)return;const re=b[z+1]+Y*(b[_+1]-b[z+1])+ae*(b[E+1]-b[z+1]);re<A-.03&&(N=O(N,re))}),N}function D(i,y){if(l.length=0,!(i.y>58))for(let A=0;A<w.length;A++){const L=w[A];if(L[8]<0&&(te(L[4]-i.x)>8||te(L[5]+i.z)>8)||(it(L,y,n.paths,s,0),te(s[0]-i.x)>8||te(s[2]-i.z)>8||te(s[1]-i.y)>9))continue;const N=(L[11]==="Cavea"?1.41:1.76)*L[1];l.push(s[0],s[1],s[2],N)}}function B(i,y,A,L,N=!0){g.reset(i,y,A,L);for(let b=0;b<d.length;b++){const z=d[b],_=g.distance+(z.mesh[4]?.162:0);_<=0||gt(z.bounds,i,y,A)>=_*_||(z.tree||(Gt(z,e,f),u.push(z),o++),g.object=z.draw[1],ht(g,z.tree,z.tree.tree,z.tree.margin))}if(N){g.object="Crowd",g.pad=.39;for(let b=0;b<l.length;b+=4)g.record(l[b],ie(l[b+1]+l[b+3]-.282,O(l[b+1]+.26,y)),l[b+2])}return g}function U(i,y){const A=i.p,L=i.manual?i.vx:-Math.sin(i.yaw)*i.speed*Math.cos(i.pitch),N=i.manual?i.vy:i.speed*Math.sin(i.pitch),b=i.manual?i.vz:-Math.cos(i.yaw)*i.speed*Math.cos(i.pitch),z=Ut(L,b);if(z<2)return{steer:0,vertical:0,dive:!1,clear:!1};const _=-b/z,E=L/z,V=ie(7.79,i.speed*.72),Q=V/i.speed,K=O(3,Math.ceil(V/.791)),ne=-12.82*Math.sin(i.bank+.067*i.bankRate);let q=-1,Z=1,W=-1,Y=1,ae=0,re=!0,me=y.steer||0,$=y.vertical||0;for(let he=1;he<=K;he++){const fe=Q*he/K,Ne=.5*fe*fe,De=.5*O(0,fe-.234)**2,Ge=(Ne-De)*ne+De*me*12.1,at=N*fe+$*6.4*Ne,qe=B(A.x+L*fe+_*Ge,A.y+at,A.z+b*fe+E*Ge,1.77,!1);if(!qe.hit)continue;const{nx:Xe,ny:Pe,nz:We,distance:ot}=qe,_e=_*Xe+E*We;if(-(Xe*L+We*b)/z<-.64)continue;const Oe=1.72-ot;if(!(Oe<0)){if(te(_e)>.27&&te(_e)>te(Pe)*.29){const Le=me+Math.sign(_e)*Oe/(O(.38,te(_e))*O(.147,De*12.1));_e>0?q=O(q,Le):Z=ie(Z,Le),me=O(-1,ie(1,q<=Z?ie(Z,O(q,me)):.5*(q+Z)))}else if(te(Pe)>.57){const Le=$+Math.sign(Pe)*Oe/(te(Pe)*O(.33,6.4*Ne));Pe<0?(Y=ie(Y,Le),ae=1):(W=O(W,Le),re=!1),$=O(-1,ie(1,W<=Y?ie(Y,O(W,$)):.5*(W+Y)))}}}return{steer:me,vertical:$,dive:re,clear:!ae}}function G(i,y,A){const L=i.p;k(L),D(L,y);const N=(i.manual?i.vx:-Math.sin(i.yaw)*i.speed)*.37,b=(i.manual?i.vz:-Math.cos(i.yaw)*i.speed)*.37,z=O(.01,N*N+b*b);let _=A+.43;for(let E=0;E<l.length;E+=4){const V=l[E]-L.x,Q=l[E+2]-L.z,K=O(0,ie(1,(V*N+Q*b)/z)),ne=(V-K*N)**2+(Q-K*b)**2;ne<5.76&&l[E+1]<L.y+.38&&(_=O(_,l[E+1]+l[E+3]+.14-.25*O(0,ne-2)))}return _}function j(i,y,A){const L=i.p;k(L);const N=1.383;for(let b=0;b<6;b++){const z=B(L.x,L.y,L.z,N,!1);let _=N-z.distance;if(!z.hit){let V=-1;for(let Q=0;Q<l.length;Q+=4){const K=L.x-l[Q],ne=L.z-l[Q+2],q=K*K+ne*ne;if(q>2.91)continue;const Z=l[Q+1]+l[Q+3],W=.64+.51*te(Math.sin(i.bank))+.26*i.strokePower,Y=Z+W-.28*q;L.y>l[Q+1]+.19&&L.y<Y&&(V=O(V,Y-L.y))}if(V<=0)break;L.y+=V+8e-4,i.vy=O(.33,i.vy);continue}if(_<=0)break;L.x+=z.nx*(_+4e-4),L.y+=z.ny*(_+4e-4),L.z+=z.nz*(_+4e-4);const E=i.vx*z.nx+i.vy*z.ny+i.vz*z.nz;if(E<0){E<-1&&i.hitCount++;const V=-E*1.125;i.vx+=V*z.nx,i.vy+=V*z.ny,i.vz+=V*z.nz}}}function R(i,y){k(i);const A=y[0]-i.x,L=y[1]-i.y,N=y[2]-i.z,b=Ut(A,L,N);if(b<.1)return;let z=0;for(let _=0;_<32;_++){const E=B(i.x+A*z/b,i.y+L*z/b,i.z+N*z/b,.62).distance;if(E<.205){z=O(0,z-.19);break}if(z===b)break;z=ie(b,z+Wt(E*E-.194*.194))}if(z<b){const _=z/b;y[0]=i.x+A*_,y[1]=i.y+L*_,y[2]=i.z+N*_}}return{floor:I,prepare:G,forecast:U,contact:j,boom:R,nearest:B,refresh:k,life:D,stats:()=>({built:o,active:d.length,cache:u.length})}}const{max:qt,min:Xn,hypot:Wn,sin:Se,cos:je,atan2:$n,PI:Yn}=Math;function Hn(t,r,c,n,e){const f=.22*Se(.67*e+r*.053)+.12*je(.81*e+n*.122);t.south=.61+f,t.east=-.42+.135*je(1.32*e+r*.041),t.gust=.052*Se(r*.255+e*3.1)+.091*je(n*.54+r*.187+e*2.64),t.shear=.146*Se(e*.81+n*.122),t.draft=.11+f*.48}function Qn({guide:t},r){const{rig:c,camera:n}=t;let e,f,a,d,u;function g(v){const[h,m,o,P,s,M,x,w,l,k,T,I]=t.at(v);e={p:new kn(h,m,o),yaw:s,pitch:P,brake:0,bank:M,flap:0,tuck:I,skim:0,speed:x,altitude:l,turn:0,yawRate:w,glide:P,near:0,market:0,distance:0,elapsed:0,bestSkim:0,under:0,skimLength:0,dive:0,phase:k%(2*Yn),strokePower:T,pressure:0,beats:0,draft:0,gust:0,shear:0,load:0,wind:0,slip:0,slope:P,arm:1,flightRadius:660,instinct:!1},zn(e),e.airStart=v,f=n.rotation.y,u=Wn(h-n.position.x,m-n.position.y,o-n.position.z),a={x:n.position.x-h,y:n.position.y-m,z:n.position.z-o},d=0}function p(v,h,m){const o=e.p,P=qt(1,Math.ceil(v*120-1e-8));let s;for(let T=0;T<P;T++){const I=v/P;let D=r.floor(o);const B=r.prepare(e,h-v+T*I,D),U=o.y-B+Xn(0,e.vy)*.284,G=nt((1.71-U)*1.75,0,1);e.windowFold=m.tuck?1-G:0,T%3||(s=r.forecast(e,m)),e.lateral=s.steer,e.vertical=s.vertical;const j=e.speed<8.01||e.speed<11.56&&G>.14&&!m.brake,R={...m,steer:s.steer,vertical:qt(s.vertical,.313*G+(G?0:-1)),brake:m.brake&&e.speed>7,stoop:m.stoop&&!G&&s.dive&&e.speed>=7.5,soar:s.clear&&(m.soar||j)};bn(e,I,R,B+.62,Hn),o.x+=e.dx,o.y+=e.dy,o.z+=e.dz,r.contact(e,I,h-v+(T+1)*I),D=r.floor(o),wn(e,I,D),c.root.position.copy(o),c.root.rotation.set(e.glide+.012*Se(h*2.1),e.yaw+e.slip,e.bank+.013*Se(h*1.65)+.031*e.shear),c.update(I,{...e,pitch:e.glide,time:h-v+(T+1)*I})}const M=$n(Se(e.yaw-f),je(e.yaw-f));d=tt(d,1,8,v),f+=M*(1-Math.exp(-7.47*v)),u=tt(u,3.74+.045*nt(e.speed-10,0,20),4.3,v);const x=nt(.78*e.slope,-.83,.84),w=[Se(f)*u*je(x),.7-u*Se(x),je(f)*u*je(x)],l=[o.x+a.x*(1-d)+w[0]*d,o.y+a.y*(1-d)+w[1]*d,o.z+a.z*(1-d)+w[2]*d];r.boom(o,l),n.position.set(...l);const k=n.rotation.z;n.lookAt(o),n.rotation.x+=.104,n.rotation.z=tt(k,e.bank*.216,6.45,v),n.fov=tt(n.fov,46.5+nt((e.speed-12)*.291,-1.5,6.5),3.52,v),n.update()}return{take:g,step:p,beat:()=>xn(e),get state(){return e}}}async function Jn({read:t,player:r,progress:c}){return Pn(t,r,n=>c(Math.min(.76,n/51e7),"Crossing the Forum"))}async function er(t){const r=performance.now(),c=await Jn(t),n=performance.now()-r;t.signal.throwIfAborted(),t.progress(.79,"Lighting the Sacred Way");const e=await Vn(t.gpu,c);t.progress(.95,"Opening the sky");const f=qn(c),a=Qn(c,f);return an(t,{guide:c.guide,view:e,world:f,flight:a,loads:{assets:n,setup:performance.now()-r}})}export{Jn as loadLevel,er as visit};
