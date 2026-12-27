var e=1024,t=12,n=4,r=globalThis.GPUBufferUsage??{COPY_DST:8,UNIFORM:64,STORAGE:128},i=globalThis.GPUShaderStage??{VERTEX:1,FRAGMENT:2,COMPUTE:4},a=Object.freeze({gain:1.05,glowAlpha:.22,lift:.25,toward:.9,pulseS:1.2,pulseGlow:.7,pulseAlpha:.38,pulseCore:.45,farNearM:60,farM:400,farGain:.9,minPx:1.5,metricFloor:.4}),o=e=>`diagnostic(off, derivative_uniformity);
${e}
@group(0) @binding(0) var<uniform> F: Frame;
@group(1) @binding(0) var<storage, read> SEG: array<vec4f>;
struct LV { @builtin(position) pos: vec4f, @location(0) across: f32, @location(1) along: f32, @location(2) @interpolate(flat) look: vec3f, @location(3) @interpolate(flat) col: vec4f, @location(4) @interpolate(flat) pulse: f32, @location(5) core: vec2f }
fn breath() -> f32 { return 0.5 + 0.5 * sin(F.wind.w * ${(2*Math.PI/a.pulseS).toFixed(6)}); }
fn unpackCol(u: u32) -> vec4f { return vec4f(f32(u & 255u), f32((u >> 8u) & 255u), f32((u >> 16u) & 255u), f32(u >> 24u)) / 255.0; }
// lifted a little and pulled toward the eye: the waves' crests never cut the line, a hull still passes in front
fn lifted(p: vec3f) -> vec3f { let q = p + vec3f(0.0, ${a.lift}, 0.0); return q + normalize(F.cam.xyz - q) * ${a.toward}; }
// a metric line's half width (px) and alpha share at clip point P: widthM at P's depth through the lens (the projection's y scale, the
// length of viewProj's second row, over the view depth w), at least the floor's width, with the alpha its covered share
fn metricCore(widthM: f32, P: vec4f, half: vec2f) -> vec2f {
  let fy = length(vec3f(F.viewProj[0][1], F.viewProj[1][1], F.viewProj[2][1]));
  let px = widthM * half.y * fy / max(P.w, 1e-3);
  let floorPx = ${a.minPx.toFixed(2)} * max(1.0, F.res.y / 720.0);
  return vec2f(0.5 * max(px, floorPx), clamp(sqrt(px / floorPx), ${a.metricFloor.toFixed(2)}, 1.0));
}
@vertex fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> LV {
  var o: LV;
  let s0 = SEG[3u * ii]; let s1 = SEG[3u * ii + 1u]; let s2 = SEG[3u * ii + 2u];
  var A = F.viewProj * vec4f(lifted(s0.xyz), 1.0); var B = F.viewProj * vec4f(lifted(s1.xyz), 1.0);
  let len = distance(s0.xyz, s1.xyz);
  var la = 0.0; var lb = len;
  let eps = 0.05;   // the near clip in w (reversed z: w is the view depth)
  if (A.w < eps && B.w < eps) { o.pos = vec4f(0.0, 0.0, -2.0, 1.0); return o; }
  if (A.w < eps) { let t = (eps - A.w) / (B.w - A.w); A = mix(A, B, t); la = len * t; }
  if (B.w < eps) { let t = (eps - B.w) / (A.w - B.w); B = mix(B, A, t); lb = len * (1.0 - t); }
  let half = F.res.xy * 0.5;
  let sa = A.xy / A.w * half; let sb = B.xy / B.w * half;
  var d = sb - sa; let dl = length(d); d = select(vec2f(1.0, 0.0), d / dl, dl > 1e-4);
  let n = vec2f(-d.y, d.x);
  let fl = u32(s2.w + 0.5); let isPulse = (fl & 1u) != 0u; let isFar = (fl & 2u) != 0u; let isMetric = (fl & 4u) != 0u;
  let pk = select(0.0, breath(), isPulse);
  var cs = array<vec2f, 6>(vec2f(0.0, -1.0), vec2f(1.0, -1.0), vec2f(0.0, 1.0), vec2f(0.0, 1.0), vec2f(1.0, -1.0), vec2f(1.0, 1.0));
  let k = cs[vi];
  var P = select(A, B, k.x > 0.5);
  var core = vec2f(0.5 * s0.w, 1.0);
  if (isMetric) { core = metricCore(s0.w, P, half); }
  let glowW = select(s1.w, max(s1.w, 4.0) * (1.0 + ${a.pulseGlow} * pk), isPulse); let wide = core.x + glowW + 1.0;
  let cap = select(min(wide, 3.0), 0.0, isMetric);   // a metric line's segments meet end to end: no cap, so a faint ring shows no beads at its joints
  let sc = select(1.0, 1.0 + ${a.farGain} * smoothstep(${a.farNearM.toFixed(1)}, ${a.farM.toFixed(1)}, P.w), isFar);   // far: wider with distance (the fragment works in unscaled px)
  let off = (n * k.y * wide * sc + d * (k.x * 2.0 - 1.0) * cap) / half;   // the quad's half width, and a short cap
  P = vec4f(P.xy + off * P.w, P.zw);
  o.pos = P; o.across = k.y * wide; o.along = mix(la, lb, k.x);
  o.look = vec3f(glowW, s2.y, s2.z); o.core = core;
  o.col = unpackCol(bitcast<u32>(s2.x));
  o.pulse = pk;
  return o;
}
@fragment fn fs(v: LV) -> @location(0) vec4f {
  let d = abs(v.across); let core = v.core.x; let glow = max(v.look.x, 1e-3);
  let aa = max(fwidth(v.across), 0.6);
  var a = 1.0 - smoothstep(core - aa, core + aa, d);
  if (v.look.x > 0.0) { let g = max(d - core, 0.0) / glow; a = max(a, (${a.glowAlpha} + ${a.pulseAlpha} * v.pulse) * exp(-3.0 * g * g)); }
  if (v.look.y > 0.0) {   // a dash: on for dashM, off for dashM (metres along the segment, perspective-correct)
    let u = fract((v.along + v.look.z) / (2.0 * v.look.y));
    let w = max(fwidth(v.along) / (2.0 * v.look.y), 1e-4);
    a *= 1.0 - smoothstep(0.5 - w, 0.5 + w, u) + smoothstep(1.0 - w, 1.0, u);
  }
  a *= v.col.a * v.core.y;
  let rgb = v.col.rgb * ${a.gain} * (1.0 + ${a.pulseCore} * v.pulse) / max(F.params.x, 1e-4);
  return vec4f(rgb * a, a);
}`;function s({device:t,reg:n,frameBGL:a,frameBG:s,U:c,frameStruct:l,hdrTarget:u,msaa:d=1,depthFormat:f=`depth32float`}){let p=e*12*4,m=t.createBuffer({label:`race-lines`,size:p,usage:r.STORAGE|r.COPY_DST}),h=t.createBindGroupLayout({label:`race-lines`,entries:[{binding:0,visibility:i.VERTEX,buffer:{type:`read-only-storage`}}]}),g=t.createBindGroup({layout:h,entries:[{binding:0,resource:{buffer:m}}]}),_=n.shader(`race-lines`,o(l)),v={color:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`},alpha:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`}};n.add(`race-lines`,{layout:t.createPipelineLayout({bindGroupLayouts:[a,h]}),vertex:{module:_,entryPoint:`vs`},fragment:{module:_,entryPoint:`fs`,targets:[{...u,blend:v}]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:f,depthWriteEnabled:!1,depthCompare:`greater`},multisample:{count:d}});let y={active:!1,count:0,uploads:0,draws:0,bytes:p};return{stats:y,get active(){return y.active},setActive(e){y.active=!!e,e||(y.count=0)},write(n,r){y.active&&(r=Math.max(0,Math.min(e,r|0)),r&&t.queue.writeBuffer(m,0,n.buffer,n.byteOffset,r*12*4),y.count=r,y.uploads++)},draw(e,t){y.active&&y.count&&(e.setPipeline(n.get(`race-lines`)),e.setBindGroup(0,s,[c.byteOffset]),e.setBindGroup(1,g),e.draw(6,y.count),t.calls++,t.triangles+=2*y.count,y.draws++)}}}export{t as a,o as i,n,s as o,e as r,a as t};