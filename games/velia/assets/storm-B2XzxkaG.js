import{t as e}from"./exposure-DjIb99VE.js";import{n as t,o as n}from"./sky-gQhDnwh9.js";import{i as r,l as i,n as a,t as o}from"./storm-B2iwDTMJ.js";var s=globalThis.GPUBufferUsage??{COPY_DST:8,UNIFORM:64,STORAGE:128,VERTEX:32,INDEX:16},c=globalThis.GPUShaderStage??{VERTEX:1,FRAGMENT:2,COMPUTE:4},l=`
fn hashS(seed: u32, k: u32, salt: u32) -> f32 {
  var h = seed * 374761393u + k * 668265263u + salt * 2246822519u;
  h = (h ^ (h >> 13u)) * 1274126177u;
  h = h ^ (h >> 16u);
  return f32(h) / 4294967296.0;
}`,u=r=>`diagnostic(off, derivative_uniformity);
${r}
@group(0) @binding(0) var<uniform> F: Frame;
${t}
${n}
struct RainU { t: f32, vx: f32, vz: f32, amount: f32, dark: f32, cvx: f32, cvy: f32, cvz: f32 }   // cv: the camera's own velocity (m/s)
@group(2) @binding(0) var<uniform> R: RainU;
${l}
struct RV { @builtin(position) pos: vec4f, @location(0) uv: vec2f, @location(1) a: f32, @location(2) col: vec3f }
const BOX = vec3f(${a.box.map(e=>e.toFixed(1)).join(`, `)}); const FALL_MS = ${a.fallMs.toFixed(1)};
@vertex fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> RV {
  var corners = array<vec2f, 6>(vec2f(-1.0, 0.0), vec2f(1.0, 0.0), vec2f(-1.0, 1.0), vec2f(-1.0, 1.0), vec2f(1.0, 0.0), vec2f(1.0, 1.0));
  let c = corners[vi];
  let d = vec4f(hashS(7u, ii, 1u), hashS(7u, ii, 2u), hashS(7u, ii, 3u), hashS(7u, ii, 4u));
  let cam = F.cam.xyz;
  // the drop's place: hashed, falling, drifting with the wind; wrapped into the box round the camera
  let fall = vec3f(R.vx, -FALL_MS, R.vz);
  let p0 = d.xyz * BOX + fall * (R.t + d.w * 3.0);
  let rel = (fract((p0 - cam) / BOX) - 0.5) * BOX;
  let p = cam + rel;
  // a motion-blurred streak along the drop's motion past the camera (≈ 0.6 m; ported from web-ocean-3d's src/sky/Weather.ts, MIT:
  // the drops stay in the world and the camera moves through them, so a following wind stands the streaks up and a head wind or
  // a fast boat lays them back), the near ones longer, wider and fainter, the far ones fine
  let dist = length(rel);
  let rv = fall - vec3f(R.cvx, R.cvy, R.cvz); let axis = rv / max(length(rv), 1e-3); let toCam = normalize(cam - p);
  let side = normalize(cross(axis, toCam));
  let near = 1.0 - smoothstep(2.0, 7.0, dist);
  let len = mix(0.45, 1.0, near) * (d.w * 0.4 + 0.8);
  let wid = max(dist * 0.0009, 0.0035) + near * 0.008;   // #18 r2: v1's (src/weather/rain.js)
  let pos = p + axis * ((c.y - 0.5) * len) + side * (c.x * wid);
  var o: RV; o.pos = F.viewProj * vec4f(pos, 1.0); o.uv = c;
  // none inside 1 m (no drop in the lens), gone by the box's edge (no wrap pop); the soft ends and cross-section are the fragment's (from the corner)
  o.a = smoothstep(1.0, 2.5, dist) * (1.0 - smoothstep(14.0, 21.0, dist)) * mix(0.24, 0.09, near) * mix(0.6, 1.0, d.x) * (R.amount * 0.5 + 0.5);   // #18 r2: v1's
  // grey: the drops show the overcast sky behind them, never brighter. #18 r2: v1's colour exactly (src/weather/rain.js,
  // storm.js): the tint × 1.6 × v1's hand-set light (its sunlit white, 0.6 / exposure, × the daylight × (1 − 0.4 × dark)), so
  // the same level reaches the tonemap
  let light = min(1.0, (max(normalize(F.sun.xyz).y, 0.0) + ${e.floor.toFixed(3)}) / ${(Math.sin(8.5*Math.PI/180)+e.floor).toFixed(6)});
  o.col = vec3f(0.62, 0.66, 0.72) * 1.6 * (0.6 * light / max(F.params.x, 1e-6)) * (1.0 - 0.4 * R.dark);
  return o;
}
@fragment fn fs(v: RV) -> @location(0) vec4f {
  let across = 1.0 - abs(v.uv.x); let along = clamp(1.0 - abs(v.uv.y - 0.5) * 2.0, 0.0, 1.0);
  let a = v.a * across * sqrt(along);
  return vec4f(v.col * a, a);
}`,d=e=>`diagnostic(off, derivative_uniformity);
${e}
@group(0) @binding(0) var<uniform> F: Frame;
struct BoltU { glow: f32, light: f32, core: f32, width: f32 }
@group(1) @binding(0) var<uniform> B: BoltU;
struct BV { @builtin(position) pos: vec4f, @location(0) x: f32, @location(1) taper: f32 }
@vertex fn vs(@location(0) p: vec3f, @location(1) along: vec3f, @location(2) side: vec2f) -> BV {
  let axis = cross(along, F.cam.xyz - p);
  let across = axis * inverseSqrt(max(dot(axis, axis), 1e-8));
  // Reserve a filter footprint even for distant leaders. Attenuate their
  // energy instead of letting subpixel segments break into dotted lines.
  let radius = max(B.width * side.y, distance(F.cam.xyz, p) * 0.0016);
  let base = select(900.0, F.track.w, F.track.w > 0.0);
  let visibility = 1.0 - smoothstep(base * 0.62, base * 1.08, p.y);
  var o: BV; o.pos = F.viewProj * vec4f(p + across * (side.x * radius), 1.0);
  o.x = side.x; o.taper = visibility * sqrt(side.y) * (B.width * side.y / radius); return o;
}
@fragment fn fs(v: BV) -> @location(0) vec4f {
  let x = abs(v.x);
  var light = vec3f(0.46, 0.58, 1.0) * exp(-5.0 * x) * 1.6;
  if (B.core > 0.5) {
    let width = clamp(fwidth(v.x) * 0.42, 0.14, 0.58);
    light = vec3f(0.93, 0.96, 1.0) * (1.0 - smoothstep(0.42 - width, 0.42 + width, x)) * 32.0;
  }
  return vec4f(light * B.glow * B.light * v.taper, 1.0);
}`;function f({device:e,reg:t,frameBGL:n,frameBG:a,U:l,frameStruct:f,sky:p,hdrTarget:m,msaa:h=1,depthFormat:g=`depth32float`,pixels:_=2e6,bolts:v=!0}){let y=i(_),b=new Float32Array(8),x=e.createBuffer({label:`storm-rain`,size:32,usage:s.UNIFORM|s.COPY_DST}),S=e.createBindGroupLayout({label:`storm-rain`,entries:[{binding:0,visibility:c.VERTEX,buffer:{type:`uniform`}}]}),C=e.createBindGroup({layout:S,entries:[{binding:0,resource:{buffer:x}}]}),w=v?e.createBuffer({label:`storm-bolt-verts`,size:o.maxVerts*32,usage:s.VERTEX|s.COPY_DST}):null,T=v?e.createBuffer({label:`storm-bolt-index`,size:o.maxVerts*12,usage:s.INDEX|s.COPY_DST}):null,E=[new Float32Array([0,o.light,0,o.glowM]),new Float32Array([0,o.light,1,o.coreM])],D=v?E.map((t,n)=>{let r=e.createBuffer({label:`storm-bolt-${n}`,size:16,usage:s.UNIFORM|s.COPY_DST});return e.queue.writeBuffer(r,0,t),r}):[],O=v?e.createBindGroupLayout({label:`storm-bolt`,entries:[{binding:0,visibility:c.VERTEX|c.FRAGMENT,buffer:{type:`uniform`}}]}):null,k=D.map(t=>e.createBindGroup({layout:O,entries:[{binding:0,resource:{buffer:t}}]})),A=v?{verts:new Float32Array(o.maxVerts*8),index:new Uint32Array(o.maxVerts*3),nv:0,ni:0}:{nv:0,ni:0},j={color:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`},alpha:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`}},M={color:{srcFactor:`one`,dstFactor:`one`,operation:`add`},alpha:{srcFactor:`zero`,dstFactor:`one`,operation:`add`}},N=t.shader(`storm-rain`,u(f));t.add(`storm-rain`,{layout:e.createPipelineLayout({bindGroupLayouts:[n,p.skyBGL,S]}),vertex:{module:N,entryPoint:`vs`},fragment:{module:N,entryPoint:`fs`,targets:[{...m,blend:j}]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:g,depthWriteEnabled:!1,depthCompare:`greater`},multisample:{count:h}});let P=v?t.shader(`storm-bolt`,d(f)):null;v&&t.add(`storm-bolt`,{layout:e.createPipelineLayout({bindGroupLayouts:[n,O]}),vertex:{module:P,entryPoint:`vs`,buffers:[{arrayStride:32,attributes:[{shaderLocation:0,offset:0,format:`float32x3`},{shaderLocation:1,offset:12,format:`float32x3`},{shaderLocation:2,offset:24,format:`float32x2`}]}]},fragment:{module:P,entryPoint:`fs`,targets:[{...m,blend:M}]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:g,depthWriteEnabled:!1,depthCompare:`greater`},multisample:{count:h}});let F={drops:0,maxDrops:y,vx:0,vz:0,bolt:null,boltGlow:0,builds:0,bolts:!!v};return{stats:F,update({rain:t=0,vx:n=0,vz:i=0,cvx:a=0,cvy:o=0,cvz:s=0,t:c=0,dark:l=0,strike:u=null,flash:d=0,groundY:f=0}){F.drops=Math.round(y*Math.min(1,Math.max(0,t))),F.vx=n,F.vz=i,F.drops>0&&(b[0]=c,b[1]=n,b[2]=i,b[3]=t,b[4]=l,b[5]=a,b[6]=o,b[7]=s,e.queue.writeBuffer(x,0,b));let p=v&&!!u&&d>.002&&u.bolt;if(p&&u.id!==F.bolt){let t=r(u,f,A.verts,A.index);A.nv=t.nv,A.ni=t.ni,e.queue.writeBuffer(w,0,A.verts,0,A.nv*8),e.queue.writeBuffer(T,0,A.index,0,A.ni),F.bolt=u.id,F.builds++}if(F.boltGlow=p?Math.min(1.5,d):0,p)for(let t=0;t<2;t++)E[t][0]=F.boltGlow,e.queue.writeBuffer(D[t],0,E[t])},draw(e,n,r){if(F.drops>0&&(e.setBindGroup(1,r.skyBG),e.setBindGroup(2,C),e.setPipeline(t.get(`storm-rain`)),e.draw(6,F.drops),n.calls++,n.triangles+=F.drops*2),F.boltGlow>0&&A.ni>0){e.setPipeline(t.get(`storm-bolt`)),e.setVertexBuffer(0,w),e.setIndexBuffer(T,`uint32`);for(let t=0;t<2;t++)e.setBindGroup(1,k[t]),e.drawIndexed(A.ni),n.calls++,n.triangles+=A.ni/3}}}}export{d as BOLT_WGSL,u as RAIN_WGSL,f as createStormDraw};