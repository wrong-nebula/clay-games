import{n as e}from"./kayaks-IH-9bx_A.js";import{t}from"./rng-CjMInbdP.js";var n=Object.freeze({max:320,g:9.81,minPx:.9,colour:[.82,.86,.88]});function r({seed:e=1,max:r=n.max}={}){let i=t(Math.imul(e|0,97)+31>>>0),a=[],o=[];function s(e,t,n,i,o,s,c,l,u){a.length>=r&&a.shift(),a.push({x:e,y:t,z:n,vx:i,vy:o,vz:s,size:c,life:l,water:u})}return{P:a,spawn:s,catch(e,t,n=1){let r=Math.round(4+10*Math.min(1.5,n));for(let a=0;a<r;a++){let r=i()*Math.PI*2,a=.8+1.4*i()*n,o=i(),c=i();s(e[0],t+.01,e[2],Math.cos(r)*.35*o,a,Math.sin(r)*.35*c-.15,.006+.008*i(),1.2,t)}},exit(e,t,n=1){o.push({key:e,left:.7,every:.07/Math.max(.5,n),acc:0,water:t})},update(e,t){for(let n of o){n.left-=e,n.acc+=e;let r=t(n.key);for(;n.acc>=n.every;)n.acc-=n.every,r?s(r[0],r[1],r[2],(i()-.5)*.1,-.2*i(),(i()-.5)*.1,.004+.004*i(),1.5,n.water):i()}for(let e=o.length-1;e>=0;e--)o[e].left<=0&&o.splice(e,1);for(let t of a)t.vy-=n.g*e,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,t.life-=e;for(let e=a.length-1;e>=0;e--)(a[e].life<=0||a[e].y<a[e].water&&a[e].vy<0)&&a.splice(e,1)},get count(){return a.length},get drips(){return o.length}}}var i=(t,r=n.colour,i=.15,a=0)=>`${e(t)}
struct DV { @builtin(position) pos: vec4f, @location(0) world: vec3f, @location(1) uv: vec2f, @location(2) right: vec3f, @location(3) up: vec3f }
@vertex fn vsDrop(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> DV {
  let h = FAR[0u]; let d = FAR[1u + ii];
  let k = vi % 6u;
  let uv = vec2f(select(-1.0, 1.0, k == 1u || k == 2u || k == 4u), select(-1.0, 1.0, k == 2u || k == 4u || k == 5u));
  let toCam = F.cam.xyz - d.xyz; let dist = max(length(toCam), 0.05);
  let fwd = toCam / dist;
  let right = normalize(cross(vec3f(0.0, 1.0, 0.0), fwd)); let up = cross(fwd, right);
  let rad = max(d.w, h.y * dist / max(h.x, 1.0));
  let wp = d.xyz + (right * uv.x + up * uv.y) * rad;
  var o: DV; o.pos = F.viewProj * vec4f(wp, 1.0); o.world = wp; o.uv = uv; o.right = right; o.up = up; return o;
}
@fragment fn fsDrop(v: DV) -> @location(0) vec4f {
  let r2 = dot(v.uv, v.uv);
  if (r2 > 1.0) { discard; }
  let toCam = normalize(F.cam.xyz - v.world);
  let n = normalize(v.right * v.uv.x + v.up * v.uv.y + toCam * sqrt(1.0 - r2));
  var c = shade(v.world, n, vec3f(${r.join(`, `)}), ${i.toFixed(2)}, 0.0, 0.0);
  // white (the osprey's): a churned spray scatters every colour, and the whole sky dome's light (its upward irradiance), so in
  // a shaded evening bay it still reads pale against the dark water
  let dome = vec3f(${r.join(`, `)}) * ambientAt(vec3f(0.0, 1.0, 0.0)) / PI * 1.6;
  c = mix(c, max(vec3f(dot(c, vec3f(0.2126, 0.7152, 0.0722))) * 1.15, vec3f(dot(dome, vec3f(0.2126, 0.7152, 0.0722)))), ${a.toFixed(2)});
  return finish(c, v.pos.xy, v.world);
}`;function a({device:e,reg:t,frameBGL:a,frameStruct:o,sky:s,shadow:c,hdrTarget:l,msaa:u=1,depthFormat:d=`depth32float`,seed:f=1,label:p=`kayak-splash`,max:m=n.max,minPx:h=n.minPx,colour:g=n.colour,rough:_=.15,white:v=0,sim:y=null}){let b=y??r({seed:f,max:m}),x=GPUShaderStage.VERTEX,S=GPUShaderStage.FRAGMENT,C=e.createBuffer({label:p,size:(m+1)*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),w=new Float32Array((m+1)*4),T=e.createBindGroupLayout({label:p,entries:[{binding:0,visibility:x,buffer:{type:`read-only-storage`}},{binding:2,visibility:S,texture:{sampleType:`depth`}},{binding:3,visibility:S,sampler:{type:`comparison`}},{binding:4,visibility:S,buffer:{type:`uniform`}}]}),E=e.createBindGroup({layout:T,entries:[{binding:0,resource:{buffer:C}},{binding:2,resource:c.view},{binding:3,resource:c.sampler},{binding:4,resource:{buffer:c.buffer}}]}),D=t.shader(p,i(o,g,_,v));t.add(p,{layout:e.createPipelineLayout({bindGroupLayouts:[a,s.skyBGL,T]}),vertex:{module:D,entryPoint:`vsDrop`},fragment:{module:D,entryPoint:`fsDrop`,targets:[l]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:d,depthWriteEnabled:!0,depthCompare:`greater`},multisample:{count:u}});let O=0,k={drops:0,drips:0,catches:0,exits:0};return{sim:b,stats:k,step(e,t){let n=t?.tips;for(let e of t?.splash?.splice(0)??[])e.type===`catch`?(b.catch(e.at,e.water,e.s),k.catches++):(b.exit(e.key,e.water,e.s),k.exits++);b.update(e,e=>n?.get(e)??null),k.drops=b.count,k.drips=b.drips},fill(t=1e3){O=Math.min(m,b.P.length),w[0]=t,w[1]=h,w[2]=0,w[3]=0;for(let e=0;e<O;e++){let t=b.P[e],n=(1+e)*4;w[n]=t.x,w[n+1]=t.y,w[n+2]=t.z,w[n+3]=t.size}O&&e.queue.writeBuffer(C,0,w,0,(1+O)*4)},draw(e,n){O&&(e.setPipeline(t.get(p)),e.setBindGroup(1,s.skyBG),e.setBindGroup(2,E),e.draw(6,O),n.calls+=1,n.triangles+=2*O)}}}export{r as n,a as t};