(function(){let e={attention:{rate:7,angle:.012,glow:.7,seam:.4},ring:{at:.05,rate:9,damping:.82,turn:Math.PI/2,lands:.42},bars:{low:.36,high:.46,takes:.32,power:1.8,bounce:.05,bounceRate:13,bounceSpeed:20},strain:{at:.84,holds:.22,rate:5,angle:.026,tremble:.0016,tremors:[31,47]},swing:{rate:3.1,angle:1.4},walk:{after:.26,rate:2.7,from:-17,to:1.4},cross:{passes:{lobby:.58,mist:.74},takes:{lobby:1.7,mist:1.02},clearFrom:.48,clearTo:1.48,mistFrom:.16,mistTo:1},thin:{takes:1.2,slows:1.6},rush:{farShutter:.012,nearShutter:.026,farEye:-14,nearEye:-6.5,nearest:1.6,arch:.2,most:.085},back:{takes:1.7,walkRate:3.6,swingAfter:.12,swingRate:4.2,clearTo:.55,barsAfter:1.05,ringAfter:1.1,ringRate:9},fill:{rate:8,finishRate:12,fullFrom:.996,flash:2.5,kindle:.1},focus:{take:.96,closer:.042,release:.85},light:{eye:.55,seam:1,dawn:1,swell:.75},shake:{fade:9,across:38,up:53,ring:.02,bar:.012,part:.034}},t={pressed:null,parted:null,thinned:null,returned:null,ending:`lobby`};function n(e,t=0,n=1){return Math.min(n,Math.max(t,e))}function r(e,t,r){let i=n((r-e)/(t-e));return i*i*(3-2*i)}function i(t){let{takes:r,slows:i}=e.thin;return 1-(1-n(t/r))**i}function a(e,t,n=1){if(e<=0)return 0;let r=Math.exp(-n*t*e);if(n>=1)return 1-(1+t*e)*r;let i=t*Math.sqrt(1-n*n);return 1-r*(Math.cos(i*e)+n*t/i*Math.sin(i*e))}let o={level:0,speed:0,fullAt:null};function s(e){return{level:e,speed:0,fullAt:e>=1?-1/0:null}}function c(t,n,r,i){let{rate:a,finishRate:o,fullFrom:s}=e.fill,c=n>=1?o:a,l=t.level-n,u=t.speed+c*l,d=Math.exp(-c*i),f=Math.max(0,(t.speed-c*u*i)*d),p=Math.max(t.level,Math.min(n,n+(l+u*i)*d));return n<1||p<s?{level:p,speed:f,fullAt:null}:{level:1,speed:0,fullAt:t.fullAt??r}}function l(t,n){if(t.fullAt===null)return 0;let{flash:i,kindle:a}=e.fill,o=n-t.fullAt;return r(0,a,o)*Math.exp(-i*Math.max(0,o-a))}function u(t,n){if(t===null)return 1;let{take:i,closer:a,release:o}=e.focus;return 1+a*r(0,i,t)*(1-r(0,o,n??0))}function d(t){let{takes:n,power:r,bounce:i,bounceRate:a,bounceSpeed:o}=e.bars;if(t<=0)return 0;if(t<n)return(t/n)**r;let s=t-n;return 1-i*Math.exp(-a*s)*Math.abs(Math.sin(o*s))}function f(t){let{ring:n,bars:r,shake:i}=e,a=t.pressed===null?[]:[{at:t.pressed+n.lands,power:i.ring},{at:t.pressed+r.low+r.takes,power:i.bar},{at:t.pressed+r.high+r.takes,power:i.bar}];return t.parted===null?a:[...a,{at:t.parted,power:i.part}]}function p(t,n){let{fade:r,across:i,up:a}=e.shake;return f(t).reduce((e,t)=>{let o=n-t.at;if(o<=0)return e;let s=t.power*Math.exp(-r*o);return[e[0]+s*.5*Math.sin(i*o),e[1]+s*Math.sin(a*o)]},[0,0])}function m(t){let{attention:n,walk:r}=e;return{ring:0,low:0,high:0,angle:n.angle*t,eye:r.from,rush:0,across:0,up:0,glow:n.glow*t,seam:n.seam*t,dawn:0,clear:0,mist:0}}function h(t,n,i){let{walk:a,rush:o}=e;if(t<=0)return 0;let s=(a.to-a.from)*n*n*t*Math.exp(-n*t),c=o.farShutter+(o.nearShutter-o.farShutter)*r(o.farEye,o.nearEye,i);return Math.min(o.most,c*s/Math.max(o.nearest,Math.abs(o.arch-i)))}function g(t,n){let{back:i,swing:o,walk:s,ring:c}=e,l=m(n),u=a(t,i.walkRate),f=a(t-i.swingAfter,i.swingRate),p=1-d(t-i.barsAfter),g=s.to+(s.from-s.to)*u;return{...l,ring:c.turn*(1-a(t-i.ringAfter,i.ringRate,c.damping)),low:p,high:p,angle:o.angle*(1-f)+l.angle*f,eye:g,rush:h(t,i.walkRate,g),glow:Math.max(l.glow,1-a(t-i.ringAfter,i.ringRate)),seam:Math.max(l.seam,1-f),dawn:1-f,clear:1-r(0,i.clearTo,t)}}function _(t){let{strain:n}=e,r=a(t,n.rate),[i,o]=n.tremors;return n.angle*r+n.tremble*r*Math.sin(i*t)*Math.sin(o*t)}function v(t,o,s){if(t.returned!==null)return g(o-t.returned,s);let c=m(s);if(t.pressed===null)return c;let{ring:l,bars:u,strain:f,swing:v,walk:y,cross:b,light:x}=e,S=o-t.pressed,C=t.parted===null?0:Math.max(0,o-t.parted),w=a(C,v.rate),[T,E]=p(t,o),D=Math.max(c.angle,_(S-f.at)),O=r(0,f.at,S),k=t.thinned===null?0:i(o-t.thinned),A=y.from+(y.to-y.from)*a(C-y.after,y.rate),j=t.ending===`mist`?n((C-b.mistFrom)/(b.mistTo-b.mistFrom)):0;return{ring:l.turn*a(S-l.at,l.rate,l.damping),low:d(S-u.low),high:d(S-u.high),angle:D+(v.angle-D)*w,eye:A,rush:h(C-y.after,y.rate,A),across:T,up:E,glow:Math.max(c.glow,x.eye+(1-x.eye)*O),seam:Math.max(c.seam,O*x.seam),dawn:x.dawn*r(0,x.swell,C),clear:Math.max(t.ending===`lobby`?r(b.clearFrom,b.clearTo,C):0,k),mist:j*(1-k)}}function y(t,n){let{at:r,holds:i}=e.strain;return t.pressed!==null&&n-t.pressed>=r+i}function b(t,n){return t.parted!==null&&n-t.parted>=e.cross.passes[t.ending]}function x(t){return t.parted===null?null:t.parted+e.cross.takes[t.ending]}function S(e,t){let n=x(e);return n!==null&&t>=n}function C(t,n){return t.returned===null?t.thinned!==null&&n-t.thinned>=e.thin.takes:n-t.returned>=e.back.takes}let w={longestStep:.05,attendRate:7,fire:{takes:.9},storm:{first:5.5,every:13,spread:9,flashes:[0,.11,.34],powers:[.7,1,.45],fade:7}};function T(e){let{flashes:t,powers:n,fade:r}=w.storm;return t.reduce((t,i,a)=>{let o=e-i;return o<0?t:t+(n[a]??0)*Math.min(1,o/.02)*Math.exp(-r*o)},0)}function E(e){let n={level:0,speed:0,target:0},r=0,u=t,d=[0,0,0],f=o,p=0,m=!1,h=w.storm.first,g=/* @__PURE__ */ new Set,_=(t,n)=>{n&&!g.has(t)&&(g=/* @__PURE__ */ new Set([...g,t]),e.say(t))},E=e=>{u=e,g=new Set(g.has(`drawn`)?[`drawn`]:[])},D=e=>{let t=w.attendRate;n.speed+=(t*t*(n.target-n.level)-2*t*n.speed)*e,n.level=Math.min(1,Math.max(0,n.level+n.speed*e))},O=()=>{let t=r-h;return t>1.5&&(h=r+w.storm.every+e.chance()*w.storm.spread),t<0?0:T(t)};return{order(e){switch(e.kind){case`attend`:n.target=+!!e.held;break;case`load`:p=Math.max(p,e.share),!m&&(p<1||e.restored===!0||g.has(`drawn`))&&(f=s(p)),m=!0;break;case`press`:d=e.colour,E({...t,pressed:r,ending:e.ending});break;case`part`:u={...u,parted:r};break;case`thin`:u={...u,thinned:Math.max(r,x(u)??r)};break;case`back`:E({...t,returned:r});break;case`rest`:E(t)}},frame(o){let s=Math.min(w.longestStep,Math.max(0,o));r+=s,D(s),f=c(f,p,r,s);let m=v(u,r,n.level);e.draw({pose:m,time:r,fire:a(r,1/w.fire.takes*4),bolt:O(),fill:f.level,flash:l(f,r),sinceRelease:u.pressed===null?null:r-u.pressed,sincePart:u.parted===null?null:r-u.parted,mistAlone:u.thinned===null||r<u.thinned?null:i(r-u.thinned),mistColour:d}),_(`drawn`,!0),_(`turned`,u.returned!==null),_(`strained`,y(u,r)),_(`passing`,b(u,r)),_(`passed`,S(u,r)),C(u,r)&&(_(`settled`,!0),u.returned!==null&&E(t))}}}let D={url:`https://raw.githubusercontent.com/marginsystems/the-lost-storm/8b9c2b249f865ae014f367e7c86b2d4d9fc1e5c6/src/title-gate/scene/sky.webp`,pitch:11.14275024,centre:.5126994556,width:4096,height:2048,drift:.006},O={width:1280,height:1536},k={size:128,seed:9151},A=[{cells:8,weight:.6},{cells:16,weight:.27},{cells:32,weight:.13}];function j(e,t,n){let r=e.createShader(t);if(r===null)throw Error(`The gate could not make a shader`);return e.shaderSource(r,n),e.compileShader(r),r}function ee(e,t,n){let r=e.createProgram(),i=[j(e,e.VERTEX_SHADER,t),j(e,e.FRAGMENT_SHADER,n)];return i.forEach(t=>e.attachShader(r,t)),e.bindAttribLocation(r,0,`a_spot`),e.bindAttribLocation(r,1,`a_seed`),e.linkProgram(r),{program:r,parts:i}}function te(e,t){let{program:n,parts:r}=t;if(e.getProgramParameter(n,e.LINK_STATUS)!==!0){let t=r.map(t=>e.getShaderInfoLog(t));throw Error(`The gate could not build a shader: ${[e.getProgramInfoLog(n),...t].filter(e=>e!==null&&e!==``).join(` `)}`)}r.forEach(t=>e.deleteShader(t));let i=/* @__PURE__ */ new Map;return{program:n,spot(t){let r=i.get(t);if(r!==void 0)return r;let a=e.getUniformLocation(n,t);return i.set(t,a),a}}}function ne(e){let t=e.createVertexArray();return e.bindVertexArray(t),t}function M(e,t,n,r,i){e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,r,e.STATIC_DRAW),e.enableVertexAttribArray(t),e.vertexAttribPointer(t,n,e.FLOAT,!1,n*4,0),e.vertexAttribDivisor(t,i)}function re(e,t){let n=new Float32Array((e+1)*(t+1)*2);for(let r=0;r<=t;r+=1)for(let i=0;i<=e;i+=1){let a=(r*(e+1)+i)*2;n[a]=i/e,n[a+1]=r/t}return n}function ie(e,t){let n=new Uint32Array(e*t*6);for(let r=0;r<t;r+=1)for(let t=0;t<e;t+=1){let i=r*(e+1)+t,a=i+e+1;n.set([i,i+1,a+1,i,a+1,a],(r*e+t)*6)}return n}function N(e,t,n){let r=ne(e);M(e,0,2,re(t,n),0),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer());let i=ie(t,n);return e.bufferData(e.ELEMENT_ARRAY_BUFFER,i,e.STATIC_DRAW),e.bindVertexArray(null),{array:r,count:i.length}}function ae(e,t){let n=t;return Float32Array.from({length:e*4},()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296))}function P(e,t,n,r){let i=ne(e);return r&&M(e,0,2,new Float32Array([0,0,1,0,0,1,1,1]),0),M(e,1,4,ae(t,n),+!!r),e.bindVertexArray(null),{array:i,count:t}}function oe(e,t,n,r){let i=e.createTexture();if(e.bindTexture(e.TEXTURE_2D,i),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.texImage2D(e.TEXTURE_2D,0,n?e.R8:e.RGBA8,n?e.RED:e.RGBA,e.UNSIGNED_BYTE,t),r){e.generateMipmap(e.TEXTURE_2D);let t=e.getExtension(`EXT_texture_filter_anisotropic`);if(t!==null){let n=e.getParameter(t.MAX_TEXTURE_MAX_ANISOTROPY_EXT);typeof n==`number`&&e.texParameterf(e.TEXTURE_2D,t.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n,16))}}return e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,r?e.LINEAR_MIPMAP_LINEAR:e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),{texture:i}}function se(e,t){let n=e.createTexture(),r=[0,0],i=!1,a=()=>{e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,n)};return{resize(e,t){r=[e,t],i=!1},take(){a(),i?e.copyTexSubImage2D(e.TEXTURE_2D,0,0,0,0,0,r[0],r[1]):(e.copyTexImage2D(e.TEXTURE_2D,0,e.RGBA,0,0,r[0],r[1],0),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),i=!0)}}}function ce(e){return e*e*(3-2*e)}function le(e=k.size){let t=A.map(({cells:e,weight:t},n)=>{let r=ae(e*e,k.seed+n*77),i=(t,n)=>r[n%e*e+t%e]??0;return(n,r)=>{let[a,o]=[Math.floor(n*e),Math.floor(r*e)],[s,c]=[ce(n*e-a),ce(r*e-o)],l=i(a,o)*(1-s)+i(a+1,o)*s,u=i(a,o+1)*(1-s)+i(a+1,o+1)*s;return(l*(1-c)+u*c)*t}});return Uint8Array.from({length:e*e},(n,r)=>{let i=t.reduce((t,n)=>t+n(r%e/e,Math.floor(r/e)/e),0);return Math.round(Math.min(1,Math.max(0,(i-.5)*1.5+.5))*255)})}function ue(e){let t=e.createTexture();return e.bindTexture(e.TEXTURE_2D,t),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.texImage2D(e.TEXTURE_2D,0,e.R8,k.size,k.size,0,e.RED,e.UNSIGNED_BYTE,le()),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),{texture:t}}let F={exposure:1.6,gamma:2.2,gap:[.62,.82,1],bolt:[.7,.82,1],fire:[1,.47,.17],moon:[.49,.69,1],tint:{least:.25,most:.95,floor:.0015},shed:{soft:.045,share:.7,knee:.9,near:4.5,floor:.004,least:.25,most:1.9,plain:.25},dawn:[.5,.7,.95],mistSettles:.55,sky:D,crisp:-.5},I=F.crisp.toFixed(2),L=e=>`vec3(${e.map(e=>e.toFixed(4)).join(`, `)})`,R=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,z=`
uniform mat4 u_lens;
uniform vec3 u_camera;
uniform vec4 u_window;
uniform vec4 u_doorWindow;
uniform float u_time;
uniform float u_release;
uniform float u_part;
uniform float u_ring;
uniform float u_angle;
uniform float u_glow;
uniform float u_fill;
uniform float u_flash;
uniform float u_seam;
uniform float u_dawn;
uniform float u_fire;
uniform float u_bolt;
uniform float u_clear;
uniform float u_mist;
uniform vec3 u_mistColour;
uniform vec2 u_size;
uniform sampler2D u_noise;
const float REACH = 17.0;
const float EYE = 1.55;
const float PLANE = 1.2;
const float HALF = 3.5;
const float SEAL = 3.17;
const float TURN = 6.28318530718;
const float CATCH = ${e.ring.lands.toFixed(3)};
const float LOW = ${(e.bars.low+e.bars.takes).toFixed(3)};
const float HIGH = ${(e.bars.high+e.bars.takes).toFixed(3)};
const vec3 GAP = ${L(F.gap)};
const vec3 BOLT = ${L(F.bolt)};
const vec3 FIRE = ${L(F.fire)};
const vec3 MOON = ${L(F.moon)};
const vec3 DAWN = ${L(F.dawn)};
vec4 project(vec3 world) {
  return u_lens * vec4(world.x - u_camera.x, world.y - u_camera.y, world.z - u_camera.z, 1.0);
}
vec2 spot(vec4 frame, vec3 world) {
  float share = REACH / (world.y + REACH);
  return vec2((world.x * share - frame.x) / (frame.y - frame.x), (EYE + (world.z - EYE) * share - frame.z) / (frame.w - frame.z));
}
float noise(vec2 at) {
  return texture(u_noise, at).r;
}
float clouds(vec2 at) {
  return noise(at) * 0.55 + noise(at * 2.13 + 0.37) * 0.28 + noise(at * 4.41 + 0.71) * 0.17;
}
float impulse(float age, float attack, float fall) {
  return smoothstep(0.0, attack, age) * exp(-max(0.0, age - attack) * fall);
}
float wind() {
  return impulse(u_part, 0.36, 2.8);
}
vec2 cell(vec2 at, vec2 tile, vec2 tiles) {
  vec2 inset = vec2(0.002);
  return (tile + clamp(at, inset, 1.0 - inset)) / tiles;
}
float misted() {
  return smoothstep(${F.mistSettles.toFixed(2)}, 1.0, u_mist);
}
float gapWidth() {
  return HALF * (1.0 - cos(u_angle));
}
float hole(vec2 plane) {
  float away = 0.2 - u_camera.y;
  if (away < 0.02) return 1.0;
  vec2 wall = plane * away / REACH + u_camera.xz;
  return 1.0 - smoothstep(3.7, 4.0, length(vec2(wall.x, max(wall.y - 3.2, 0.0))));
}
float spill(vec3 at) {
  float share = clamp((PLANE - at.y) / (9.5 - at.y), 0.0, 1.0);
  float middle = at.x * (1.0 - share);
  float reach = HALF * share + 0.02;
  float gap = gapWidth();
  float seen = max(0.0, min(middle + reach, gap) - max(middle - reach, -gap));
  return smoothstep(0.0, 1.0, seen / (2.0 * reach));
}
`,B=`
vec3 unpack(vec3 shown) {
  return -log(1.0 - min(pow(max(shown, vec3(0.0)), vec3(${F.gamma.toFixed(1)})), vec3(0.995))) / ${F.exposure.toFixed(2)};
}
vec3 pack(vec3 light) {
  return pow(max(1.0 - exp(-${F.exposure.toFixed(2)} * max(light, vec3(0.0))), vec3(0.0)), vec3(${(1/F.gamma).toFixed(5)}));
}
vec3 struck(vec3 light, float warm, float bolt) {
  vec3 lamp = mix(MOON, FIRE, clamp(warm, 0.0, 1.0));
  vec3 own = light / lamp + ${F.tint.floor.toFixed(4)};
  own /= max(own.r, max(own.g, own.b));
  return BOLT * bolt * bolt * u_bolt * (${F.tint.least.toFixed(2)} + ${F.tint.most.toFixed(2)} * own);
}
vec4 shown(vec3 light, float alpha) {
  float grain = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
  return vec4((pack(light) + grain) * alpha, alpha);
}
`,de=`${R}${z}
in vec2 a_spot;
uniform sampler2D u_depth;
uniform vec2 u_depthRange;
out vec2 v_spot;
out vec3 v_world;
void main() {
  vec2 stored = texelFetch(u_depth, ivec2(a_spot * vec2(textureSize(u_depth, 0) - 1) + 0.5), 0).rg;
  float near = (stored.r * 65280.0 + stored.g * 255.0) / 65535.0;
  float away = 1.0 / mix(u_depthRange.x, u_depthRange.y, near);
  vec2 flat_ = vec2(mix(u_window.x, u_window.y, a_spot.x), mix(u_window.z, u_window.w, a_spot.y) - EYE);
  vec3 world = vec3(flat_.x * away / REACH, away - REACH, flat_.y * away / REACH + EYE);
  v_spot = a_spot;
  v_world = world;
  gl_Position = project(world);
}
`,fe=`
uniform sampler2D u_plate;
uniform sampler2D u_shares;
uniform sampler2D u_posts;
const vec2 FRONT_TILES = vec2(2.0, 2.0);
const float POST = 4.434;
vec2 postCell(vec2 plane) {
  float side = step(0.0, plane.x);
  float across = (plane.x - (side * 2.0 - 1.0) * POST) / 1.6 + 0.5;
  return vec2((clamp(across, 0.004, 0.996) + side) * 0.5, clamp((plane.y + 0.4) / 2.85, 0.004, 0.996));
}
float shed(vec2 at, vec3 light) {
  vec2 off = vec2(${F.shed.soft.toFixed(3)}) / vec2(u_window.y - u_window.x, u_window.w - u_window.z);
  float sharp = texture(u_shares, cell(at, vec2(1.0, 0.0), FRONT_TILES)).r;
  float round_ = texture(u_shares, cell(at + off, vec2(1.0, 0.0), FRONT_TILES)).r + texture(u_shares, cell(at - off, vec2(1.0, 0.0), FRONT_TILES)).r;
  round_ += texture(u_shares, cell(at + vec2(off.x, -off.y), vec2(1.0, 0.0), FRONT_TILES)).r + texture(u_shares, cell(at + vec2(-off.x, off.y), vec2(1.0, 0.0), FRONT_TILES)).r;
  float held = mix(sharp, round_ * 0.25, ${F.shed.share.toFixed(2)});
  float level = held * held;
  const vec3 EYES = vec3(0.3, 0.55, 0.15);
  float around = dot(unpack(textureLod(u_plate, at, ${F.shed.near.toFixed(1)}).rgb), EYES);
  float grain = clamp((dot(light, EYES) + ${F.shed.floor.toFixed(4)}) / (around + ${F.shed.floor.toFixed(4)}), ${F.shed.least.toFixed(2)}, ${F.shed.most.toFixed(2)});
  return level / (1.0 + level * ${F.shed.knee.toFixed(2)}) * mix(grain, 1.0, ${F.shed.plain.toFixed(2)});
}
vec3 lit(vec2 at, vec3 world, vec3 light) {
  float warm = texture(u_shares, cell(at, vec2(0.0, 0.0), FRONT_TILES)).r;
  float gap = u_dawn + u_seam > 0.001 ? shed(at, light) : 0.0;
  float bolt = texture(u_shares, cell(at, vec2(0.0, 1.0), FRONT_TILES)).r;
  float side = world.x < 0.0 ? 0.0 : 0.37;
  float flicker = u_fire * (0.86 + 0.34 * noise(vec2(u_time * 0.21 + side, side)));
  vec3 struckLight = struck(light, warm, bolt) * 1.7;
  light *= 1.0 - warm + warm * flicker;
  light += GAP * gap * 0.62 * spill(world) * u_dawn;
  float path = exp(-abs(world.x) * 0.9);
  float tide = impulse(u_part + min(world.y, 0.0) * 0.042, 0.32, 4.5);
  light += GAP * gap * (0.2 * u_seam + 1.05 * tide) * path;
  light += struckLight;
  float low = max(world.z + 0.8, 0.0);
  float drift = clouds(vec2(world.x * 0.045 + u_time * 0.006, world.y * 0.05 + world.z * 0.03 - u_time * 0.003));
  float fog = smoothstep(0.38, 0.78, drift) * exp(-low * 1.25) * 0.34;
  vec3 air = vec3(0.028, 0.045, 0.075) + BOLT * u_bolt * 0.12 + GAP * 0.4 * spill(world) * u_dawn;
  return mix(light, air, fog * smoothstep(0.6, 3.0, world.y - u_camera.y));
}
`,pe=`${R}${z}${B}${fe}
in vec2 v_spot;
in vec3 v_world;
out vec4 o_colour;
void main() {
  float cover = smoothstep(0.12, 0.88, texture(u_shares, cell(v_spot, vec2(1.0, 1.0), FRONT_TILES)).r);
  if (cover < 0.004) discard;
  vec2 plane = vec2(mix(u_window.x, u_window.y, v_spot.x), mix(u_window.z, u_window.w, v_spot.y));
  vec2 aside = vec2(abs(abs(plane.x) - POST), abs(plane.y - 1.025)) / vec2(0.8, 1.425);
  float behind = (1.0 - smoothstep(0.9, 0.99, aside.x)) * (1.0 - smoothstep(0.93, 0.99, aside.y));
  vec3 painted = mix(texture(u_plate, v_spot, ${I}).rgb, texture(u_posts, postCell(plane), ${I}).rgb, behind);
  o_colour = shown(lit(v_spot, v_world, unpack(painted)), cover * (1.0 - smoothstep(0.8, 1.0, u_clear)));
}
`,me=`${R}${z}
in vec2 a_spot;
uniform vec2 u_post;
out vec2 v_plane;
out vec3 v_world;
void main() {
  float share = REACH / (u_post.y + REACH);
  vec2 plane = vec2(u_post.x * share + (a_spot.x - 0.5) * 1.6, a_spot.y * 2.85 - 0.4);
  v_plane = plane;
  v_world = vec3(plane.x / share, u_post.y, EYE + (plane.y - EYE) / share);
  gl_Position = project(v_world);
}
`,he=`${R}${z}${B}${fe}
in vec2 v_plane;
in vec3 v_world;
out vec4 o_colour;
void main() {
  float cut = texture(u_posts, postCell(v_plane)).a;
  if (cut < 0.004) discard;
  vec2 at = vec2((v_plane.x - u_window.x) / (u_window.y - u_window.x), (v_plane.y - u_window.z) / (u_window.w - u_window.z));
  o_colour = shown(lit(at, v_world, unpack(texture(u_plate, at, ${I}).rgb)), cut * (1.0 - smoothstep(0.8, 1.0, u_clear)));
}
`,V=`${R}
in vec2 a_spot;
out vec2 v_screen;
void main() {
  v_screen = a_spot;
  gl_Position = vec4(a_spot * 2.0 - 1.0, 0.0, 1.0);
}
`,ge=`${R}${z}${B}
in vec2 v_screen;
uniform sampler2D u_sky;
uniform sampler2D u_far;
uniform vec4 u_view;
out vec4 o_colour;
void main() {
  vec2 plane = vec2(mix(u_view.x, u_view.y, v_screen.x), mix(u_view.z, u_view.w, v_screen.y));
  vec2 strip = vec2((plane.x + 13.0) / 26.0, (plane.y - 5.0) / 5.6);
  vec4 far = texture(u_far, strip) * vec4(1.0, 1.0, 1.0, step(strip.y, 1.0));
  const float pitch = radians(${F.sky.pitch});
  float height = plane.y - EYE;
  float forward = REACH * cos(pitch) - height * sin(pitch);
  float up = REACH * sin(pitch) + height * cos(pitch);
  vec2 at = vec2(${F.sky.centre} + atan(plane.x, forward) / TURN, 0.5 + 2.0 * atan(up, length(vec2(plane.x, forward))) / TURN);
  at.x += ${F.sky.drift} * sin(0.098 * u_time);
  vec2 fullSize = vec2(${F.sky.width}.0, ${F.sky.height}.0);
  vec2 crop = (at - 0.5) * fullSize / vec2(textureSize(u_sky, 0)) + 0.5;
  vec3 light = unpack(texture(u_sky, crop).rgb);
  float flash = exp(-length((plane - vec2(5.2, 9.0)) * vec2(0.22, 0.32)));
  light += BOLT * u_bolt * (0.05 + flash * 0.75) * (0.35 + clouds(at * 1.7 + 0.2));
  light = mix(light, unpack(far.rgb) + BOLT * u_bolt * 0.02, far.a);
  o_colour = shown(light, 1.0 - smoothstep(0.0, 0.2, u_clear) * hole(plane - vec2(0.0, EYE)));
}
`,_e=`${R}${z}${B}
in vec2 v_screen;
uniform vec4 u_view;
out vec4 o_colour;
void main() {
  vec2 plane = vec2(mix(u_view.x, u_view.y, v_screen.x), mix(u_view.z, u_view.w, v_screen.y) - EYE);
  float away = 5.05 - u_camera.y;
  if (away < 0.05) discard;
  vec2 at = plane * away / REACH + u_camera.xz;
  float roll = clouds(vec2(at.x * 0.05 + u_time * 0.012, at.y * 0.06 - u_time * 0.02));
  float core = exp(-length((at - vec2(0.0, 3.1)) * vec2(0.46, 0.36)));
  float wisp = clouds(vec2(at.x * 0.13 - u_time * 0.02, at.y * 0.09 + u_time * 0.015));
  vec2 screen = (v_screen - 0.5) * vec2(u_size.x / u_size.y, 1.0);
  float bank = length(screen * vec2(1.45, 0.72)) + (wisp - 0.5) * 0.35 + (roll - 0.5) * 0.45;
  float edge = clamp(bank, 0.0, 1.0);
  float parted = smoothstep(0.04 + 0.38 * edge, 0.57 + 0.43 * edge, u_clear);
  float beam = exp(-abs(at.x + (at.y - 3.1) * 0.09) * 1.35);
  vec3 light = DAWN * (0.055 + core * 0.92 + beam * 0.62) * (0.14 + roll * 0.74 + wisp * 0.88) * max(u_dawn, u_seam * 0.55);
  light += GAP * wind() * (0.22 + 0.54 * beam) * wisp;
  light = mix(light, u_mistColour, misted());
  o_colour = shown(light, (1.0 - parted) * hole(plane));
}
`,ve=`${R}${z}
in vec2 a_spot;
uniform vec4 u_passageWindow;
uniform float u_passageEye;
out vec2 v_spot;
out vec3 v_world;
void main() {
  float round_ = abs(a_spot.x - 0.5) * 2.0;
  float side = a_spot.x < 0.5 ? -1.0 : 1.0;
  float turn = min(round_ / 0.28, 1.0) * 1.5708;
  vec2 at = vec2(sin(turn) * 3.78, 3.2 + cos(turn) * 3.78);
  if (round_ > 0.28) at = vec2(3.78, 3.2 * (1.0 - min((round_ - 0.28) / 0.32, 1.0)));
  if (round_ > 0.6) at = vec2(3.78 * (1.0 - (round_ - 0.6) / 0.4), 0.0);
  vec3 world = vec3(at.x * side, mix(PLANE, 5.05, a_spot.y), at.y);
  float share = -u_passageEye / (world.y - u_passageEye);
  v_spot = vec2((world.x * share - u_passageWindow.x) / (u_passageWindow.y - u_passageWindow.x), (EYE + (world.z - EYE) * share - u_passageWindow.z) / (u_passageWindow.w - u_passageWindow.z));
  v_world = world;
  gl_Position = project(world);
}
`,ye=`${R}${z}${B}
in vec2 v_spot;
in vec3 v_world;
uniform sampler2D u_passage;
out vec4 o_colour;
void main() {
  vec3 light = unpack(texture(u_passage, v_spot).rgb) * (0.04 + 0.36 * max(u_dawn, u_seam * 0.3));
  light = mix(light, DAWN * u_dawn * 0.42, 0.35 * smoothstep(1.2, 5.05, v_world.y));
  light = mix(light, u_mistColour, misted());
  o_colour = shown(light, 1.0 - smoothstep(0.35, 1.0, u_clear));
}
`,H=`
uniform float u_side;
uniform sampler2D u_relief;
const vec2 DOOR_TILES = vec2(3.0, 2.0);
const vec2 DOOR_FLAT = vec2(7.0, 6.7);
vec2 turned(vec2 flat_) {
  vec2 from = flat_ - vec2(0.0, SEAL);
  float reach = length(from);
  float inside = step(0.6, reach) * step(reach, 1.01);
  float turn = u_ring * inside;
  float c = cos(turn), s = sin(turn);
  return vec2(c * from.x - s * from.y, s * from.x + c * from.y) + vec2(0.0, SEAL);
}
vec4 part(vec2 flat_, vec2 tile) {
  return texture(u_relief, cell(vec2(flat_.x / DOOR_FLAT.x + 0.5, flat_.y / DOOR_FLAT.y), tile, DOOR_TILES));
}
float relief(vec2 flat_) {
  return part(flat_, vec2(2.0, 0.0)).r * 0.34 - 0.04;
}
vec3 swung(vec3 local) {
  float hinge = u_side * HALF;
  float c = cos(u_angle), s = sin(u_angle);
  vec2 from = vec2(local.x - hinge, local.y - PLANE);
  return vec3(hinge + from.x * c + u_side * s * from.y, PLANE - u_side * s * from.x + from.y * c, local.z);
}
`,be=`${R}${z}${H}
in vec2 a_spot;
out vec2 v_flat;
out vec3 v_world;
void main() {
  vec2 flat_ = vec2(u_side * HALF * (1.0 - a_spot.x), a_spot.y * DOOR_FLAT.y);
  float high = relief(turned(flat_));
  vec3 world = swung(vec3(flat_.x, PLANE - high, flat_.y));
  v_flat = flat_;
  v_world = world;
  gl_Position = project(world);
}
`,xe=`
vec3 facing(vec3 local) {
  float c = cos(u_angle), s = sin(u_angle);
  return vec3(local.x * c + local.y * s * u_side, -local.x * s * u_side + local.y * c, local.z);
}
float flame(vec3 at, vec3 normal) {
  vec3 left = vec3(-3.98, -1.74, 2.05) - at;
  vec3 right = vec3(3.98, -1.74, 2.05) - at;
  return max(dot(normal, normalize(left)), 0.0) / dot(left, left) + max(dot(normal, normalize(right)), 0.0) / dot(right, right);
}
float flicker(vec3 at) {
  float side = at.x < 0.0 ? 0.0 : 0.37;
  return u_fire * (0.86 + 0.34 * noise(vec2(u_time * 0.21 + side, side)));
}
`,Se=`${R}${z}${B}${H}${xe}
in vec2 v_flat;
in vec3 v_world;
uniform sampler2D u_doors;
out vec4 o_colour;
void main() {
  vec2 looked = turned(v_flat);
  float high = relief(looked);
  float inside = (1.0 - smoothstep(3.47, 3.52, length(vec2(v_flat.x, max(v_flat.y - 3.2, 0.0)))));
  if (inside < 0.01) discard;
  vec2 at = spot(u_doorWindow, vec3(looked.x, PLANE - high, looked.y));
  vec3 light = unpack(texture(u_doors, at, ${I}).rgb);
  float warm = part(looked, vec2(0.0, 1.0)).r;
  float glow = part(looked, vec2(1.0, 1.0)).r;
  float bolt = part(looked, vec2(2.0, 1.0)).r;
  vec2 tilt = vec2(part(looked, vec2(0.0, 0.0)).r, part(looked, vec2(1.0, 0.0)).r) * 2.0 - 1.0;
  vec2 from = v_flat - vec2(0.0, SEAL);
  float reach = length(from);
  float turn = -u_ring * step(0.6, reach) * step(reach, 1.01);
  tilt = vec2(cos(turn) * tilt.x - sin(turn) * tilt.y, sin(turn) * tilt.x + cos(turn) * tilt.y);
  vec3 still = normalize(vec3(tilt.x, -sqrt(max(1.0 - dot(tilt, tilt), 0.04)), tilt.y));
  vec3 normal = facing(still);
  vec3 closed = vec3(v_flat.x, PLANE - high, v_flat.y);
  float fired = clamp((flame(v_world, normal) + 0.006) / (flame(closed, still) + 0.006), 0.0, 1.8);
  vec3 moon = normalize(vec3(-0.56, -0.72, 0.62));
  float cooled = clamp((max(dot(normal, moon), 0.0) + 0.35) / (max(dot(still, moon), 0.0) + 0.35), 0.0, 1.6);
  vec3 lit = light * ((1.0 - warm) * cooled + warm * fired * flicker(v_world));
  vec3 beyond = vec3(0.0, 9.5, 4.0) - v_world;
  vec3 view = normalize(u_camera - v_world);
  float graze = max(dot(normal, normalize(beyond)), 0.0);
  float gleam = pow(max(dot(reflect(-view, normal), normalize(beyond)), 0.0), 14.0);
  float strength = dot(light, vec3(0.333)) / (dot(light, vec3(0.333)) + 0.05);
  float open = smoothstep(0.3, 0.8, -still.y);
  lit += GAP * u_dawn * (graze * 0.38 + gleam * 0.5) * (0.2 + strength * 0.8) * open;
  float seam = abs(v_flat.x);
  float run = abs(from.y) + (from.y > 0.0 ? HIGH - LOW : 0.0) * 6.0;
  float split = smoothstep(0.0, 0.19, u_release - CATCH * 0.62 - run * 0.14);
  float leak = exp(-seam * 65.0) * 1.55 + exp(-seam * 8.0) * 0.09;
  float jag = 0.65 + 0.35 * noise(vec2(v_flat.y * 0.31, u_time * 0.35));
  float rim = 1.0 + split * (0.45 + 0.18 * sin(u_time * 4.2 - run)) + 3.2 * wind();
  lit += GAP * leak * min(u_seam, max(0.4, split)) * jag * rim;
  float pulse = 0.8 + 0.2 * sin(u_time * 1.3 + reach * 5.0);
  float around = fract(atan(from.x, from.y) / 6.2832 + 1.0);
  float channel = smoothstep(0.6, 0.66, reach) * (1.0 - smoothstep(0.96, 1.01, reach));
  float filled = u_fill >= 1.0 ? 1.0 : (1.0 - smoothstep(u_fill - 0.012, u_fill + 0.003, around)) * step(0.0005, u_fill);
  float lead = filled * exp(-max(u_fill - around, 0.0) * 34.0) * (1.0 - smoothstep(0.97, 1.0, u_fill));
  float wake = impulse(u_release - CATCH + 0.055, 0.065, 5.5);
  float centre = 1.0 - smoothstep(0.28, 0.62, reach);
  float held = channel * (filled * 0.8 + lead * 1.7) + u_flash + wake;
  held += centre * smoothstep(0.9, 1.0, u_fill) * 0.55;
  vec3 ice = vec3(0.18, 0.56, 1.0);
  lit += ice * glow * max(u_glow * rim, held) * pulse * 2.2;
  float tipped = 0.12 + strength * 0.6 + 0.32 * (1.0 + still.y);
  float pool = exp(-reach * reach * 1.7) * (u_flash + u_glow * 0.54 + wake);
  float travel = reach * 0.118 + (0.16 - high) * 0.26;
  float chase = impulse(u_release - CATCH - travel, 0.105, 8.0);
  float cut = max(dot(tilt, -from / max(reach, 0.01)), 0.0);
  float inlay = strength * (0.09 + 0.5 * cut + 0.65 * strength);
  lit += ice * (tipped * (pool * 0.45 + lead * channel * 0.5) + chase * inlay * 0.65);
  float glint = exp(-abs(from.x) * 2.0 - abs(from.y) * 47.0);
  lit += GAP * glint * (wake + u_flash) * 0.95;
  lit += struck(light, warm, bolt) * 1.5;
  o_colour = shown(lit, inside * (1.0 - smoothstep(0.8, 1.0, u_clear)));
}
`,Ce=`${R}${z}${H}
in vec2 a_spot;
uniform vec4 u_bar;
uniform float u_slide;
out vec2 v_spot;
out vec3 v_closed;
out vec3 v_world;
void main() {
  vec2 flat_ = vec2(mix(u_bar.x, u_bar.y, a_spot.x), mix(u_bar.z, u_bar.w, a_spot.y));
  float out_ = PLANE - 0.19;
  vec2 share = vec2(REACH / (out_ + REACH));
  vec3 rest = vec3(flat_.x / share.x, out_, EYE + (flat_.y - EYE) / share.y);
  v_spot = a_spot;
  v_closed = rest + vec3(u_side * u_slide, 0.0, 0.0);
  v_world = swung(v_closed);
  gl_Position = project(v_world);
}
`,we=`${R}${z}${B}
uniform float u_side;
${xe}
in vec2 v_spot;
in vec3 v_closed;
in vec3 v_world;
uniform sampler2D u_bars;
uniform vec4 u_barCell;
out vec4 o_colour;
void main() {
  vec4 bar = texture(u_bars, mix(u_barCell.xz, u_barCell.yw, v_spot), ${I});
  if (bar.a < 0.01) discard;
  vec3 still = vec3(0.0, -1.0, 0.0);
  float fired = clamp((flame(v_world, facing(still)) + 0.006) / (flame(v_closed, still) + 0.006), 0.0, 1.8);
  vec3 light = unpack(bar.rgb) * (0.3 + 0.7 * fired * flicker(v_world)) * (1.0 + u_bolt * 1.4);
  float knock = impulse(u_release - (u_side < 0.0 ? LOW : HIGH) + 0.045, 0.052, 9.0);
  float ridge = smoothstep(0.018, 0.26, max(light.r, light.b));
  light += FIRE * (0.04 + ridge) * knock * 1.3;
  light += GAP * u_seam * exp(-abs(v_closed.x) * 5.0) * (0.025 + ridge * 0.62);
  o_colour = shown(light, bar.a * (1.0 - smoothstep(0.8, 1.0, u_clear)));
}
`,U={rate:.42,far:.62,octaves:2.1,dawns:.7},W={edge:.5,reach:.85,roll:.32,wisp:.55,door:-.08},G={low:.12,high:.92,dark:.36,gain:1.2},Te=W.edge+W.reach+W.roll+W.wisp,Ee=`${R}${z}
in vec2 a_spot;
uniform vec2 u_post;
out vec2 v_spot;
void main() {
  vec3 world = vec3(u_post.x + (a_spot.x - 0.5) * 2.6, u_post.y, 0.6 + a_spot.y * 2.7);
  v_spot = a_spot;
  gl_Position = project(world);
}
`,De=`${R}${z}${B}
in vec2 v_spot;
uniform vec2 u_post;
out vec4 o_colour;
void main() {
  float own = u_post.x * 0.13;
  vec2 at = vec2((v_spot.x - 0.5) * 3.467, v_spot.y * 1.543 - 0.434);
  float rise = u_time * 0.42;
  float sway = ((noise(vec2(own, u_time * 0.09)) - 0.5) * 0.7 + sign(u_post.x) * 0.58 * wind()) * at.y;
  float torn = (noise(vec2(at.x * 0.13 + own, at.y * 0.16 - rise)) - 0.5) * (0.25 + at.y * 1.15) + (noise(vec2(at.x * 0.31 + own, at.y * 0.36 - rise * 1.9)) - 0.5) * (0.1 + at.y * 0.55);
  float x = at.x - sway + torn * 0.55;
  float tall = 0.62 + 0.26 * noise(vec2(own + 0.4, u_time * 0.16)) + 0.1 * u_dawn - 0.22 * wind();
  float up = at.y / tall;
  float wide = 0.44 * pow(clamp(1.0 - up, 0.0, 1.0), 0.7) * smoothstep(-0.02, 0.16, at.y + 0.06);
  float body = (1.0 - smoothstep(wide * 0.15 - 0.03, wide, abs(x))) * (1.0 - smoothstep(0.35, 1.02, up + torn * 0.6));
  body *= smoothstep(0.0, 0.05, at.y) * (1.0 - smoothstep(0.8, 1.0, at.y));
  body *= 0.62 + 0.75 * noise(vec2(at.x * 0.2 + own, at.y * 0.2 - rise * 1.3));
  float core = smoothstep(0.35, 1.1, body) * (1.0 - smoothstep(0.0, 0.75, up));
  vec3 light = mix(vec3(0.75, 0.13, 0.015), vec3(1.0, 0.42, 0.08), smoothstep(0.1, 0.6, body)) * body * 2.3 + vec3(1.0, 0.72, 0.32) * core * 2.6;
  float halo = exp(-length(vec2(at.x * 1.5, (at.y - 0.24) * 1.9)) * 3.1);
  vec3 glow = FIRE * halo * 0.34 * (0.8 + 0.4 * noise(vec2(u_time * 0.21 + (u_post.x < 0.0 ? 0.0 : 0.37), u_post.x < 0.0 ? 0.0 : 0.37)));
  float kept = 1.0 - smoothstep(0.12, 0.96, length((v_spot - vec2(0.5, 0.463)) * 2.0));
  vec3 colour = pack(light * u_fire) + pack(glow * u_fire) * kept * kept;
  o_colour = vec4(colour, max(colour.r, max(colour.g, colour.b)) * smoothstep(0.2, 0.9, body) * 0.7) * (1.0 - u_clear);
}
`,Oe=`${R}${z}
in vec4 a_seed;
uniform int u_kind;
uniform float u_since;
uniform float u_scale;
out float v_power;
out vec3 v_tint;
void main() {
  vec3 world = vec3(0.0);
  float size = 0.02;
  v_power = 0.0;
  v_tint = FIRE;
  if (u_kind == 0) {
    float life = 1.6 + a_seed.w * 2.2;
    float age = fract(u_time / life + a_seed.z);
    float side = a_seed.x < 0.5 ? -1.0 : 1.0;
    float turn = a_seed.y * 6.2832;
    world = vec3(side * 3.98 + cos(turn) * 0.24 * (1.0 + age * 1.6) + sin(age * 7.0 + a_seed.w * 9.0) * 0.12, -1.74 + sin(turn) * 0.24, 1.7 + age * (1.3 + a_seed.w * 1.9));
    world.x += side * age * wind() * 1.4;
    size = mix(0.036, 0.013, age);
    v_power = smoothstep(0.0, 0.12, age) * pow(max(1.0 - age, 0.0), 1.4) * step(0.45, a_seed.y) * u_fire * 1.6;
    v_tint = mix(vec3(1.0, 0.62, 0.22), vec3(1.0, 0.24, 0.05), age);
  } else if (u_kind == 3) {
    float side = a_seed.x < 0.5 ? -1.0 : 1.0;
    float age = u_since - (side < 0.0 ? LOW : HIGH) - a_seed.y * 0.06;
    float life = 0.24 + a_seed.z * 0.48;
    if (age > 0.0 && age < life) {
      float lift = a_seed.w * 3.4 - 0.8;
      float speed = 1.1 + abs(a_seed.x - 0.5) * 6.0;
      float high = side < 0.0 ? 1.18 : 5.13;
      world = vec3(side * (1.4 + speed * age), 0.78 - age * (0.5 + 2.0 * a_seed.y), high + lift * age - 4.9 * age * age);
      size = mix(0.026, 0.088, a_seed.y) * (1.0 - age / life);
      v_tint = mix(vec3(1.0, 0.78, 0.42), vec3(1.0, 0.25, 0.03), age / life);
      v_power = 1.9 * (1.0 - smoothstep(0.1, 1.0, age / life));
    }
  } else if (u_kind == 4) {
    float age = fract(a_seed.x + u_time * (0.22 + 0.19 * a_seed.w));
    float push = smoothstep(0.0, 1.16, u_since);
    float turn = a_seed.y * TURN + age * 2.6 + u_ring + push * 0.75;
    float radius = mix(1.26 + 1.3 * a_seed.z, 0.46, age) + push * (1.0 + 2.6 * a_seed.w);
    float depth = 0.58 - (1.0 - age) * 2.6 * a_seed.z - push * (1.2 + 4.2 * a_seed.z);
    world = vec3(sin(turn) * radius, depth, SEAL + cos(turn) * radius);
    float caught = smoothstep(0.04, 0.38, age) * (1.0 - smoothstep(0.72, 1.0, age));
    float light = 0.21 * u_fill + 0.56 * u_glow + 0.62 * u_flash + 0.54 * wind();
    v_power = caught * light * (0.24 + 0.76 * a_seed.w) * smoothstep(0.7, 3.0, depth - u_camera.y);
    size = mix(0.018, 0.071, a_seed.w) * (1.0 + 0.7 * push);
    v_tint = mix(vec3(0.29, 0.66, 1.0), vec3(0.95, 0.91, 0.78), a_seed.z);
  } else {
    float wait = a_seed.w * 0.5;
    float age = u_since - wait;
    float fade = 0.9 + a_seed.z * 1.5;
    if (age > 0.0 && age < fade) {
      float share = age / fade;
      if (u_kind == 1) {
        float turn = (a_seed.x - 0.5) * 3.0;
        world = vec3(sin(turn) * 3.6, 0.7 + a_seed.y * 0.7, 3.2 + cos(turn) * 3.6);
        world.z -= 0.35 * age + 1.1 * age * age * (0.4 + a_seed.y * 0.6);
        world.x += (a_seed.z - 0.5) * age * 0.3;
        size = mix(0.012, 0.07, a_seed.y * a_seed.y) * (1.0 + share * 2.2);
        v_power = 0.16;
      } else {
        world = vec3((a_seed.x - 0.5) * 6.4, 1.0 - age * (1.6 + a_seed.y * 2.6) * exp(-share), 0.06 + a_seed.z * 0.5 * share + a_seed.y * 0.3 * age);
        size = mix(0.1, 0.42, a_seed.y) * (0.6 + share * 1.8);
        v_power = 0.07;
      }
      v_power *= smoothstep(0.0, 0.1, share) * pow(max(1.0 - share, 0.0), 1.5);
      v_tint = mix(vec3(0.34, 0.3, 0.28), GAP * 1.5, u_dawn * 0.8);
    }
  }
  v_power *= 1.0 - u_clear;
  gl_Position = v_power > 0.0 ? project(world) : vec4(2.0, 2.0, 2.0, 1.0);
  gl_PointSize = clamp(size * u_scale / max(gl_Position.w, 0.4), 1.5, 220.0);
}
`,ke=`${R}
in float v_power;
in vec3 v_tint;
uniform int u_kind;
out vec4 o_colour;
void main() {
  float away = length(gl_PointCoord - 0.5) * 2.0;
  bool luminous = u_kind == 0 || u_kind >= 3;
  float soft = luminous ? exp(-away * away * 5.0) - 0.007 : pow(max(1.0 - away, 0.0), 1.6);
  if (soft <= 0.0) discard;
  float power = soft * v_power;
  o_colour = vec4(v_tint * power, luminous ? 0.0 : power * 0.5);
}
`,Ae=`${R}${z}
in vec2 a_spot;
in vec4 a_seed;
out float v_power;
out vec2 v_spot;
void main() {
  float y = mix(-15.2, 0.0, pow(a_seed.z, 0.6));
  float away = y + REACH;
  float reach = away * 0.72;
  float speed = 9.0 + a_seed.w * 3.5;
  float fall = fract(a_seed.y + u_time * speed / 16.0);
  vec3 low = vec3((a_seed.x * 2.0 - 1.0) * reach, y, 13.0 - fall * 16.0);
  float tall = 0.42 + a_seed.w * 0.3;
  float wide = 0.0022 + away * 0.00028;
  float blast = wind() * smoothstep(-9.0, 0.0, y) * tanh(low.x * 0.6);
  low.x += blast * (0.4 + fall);
  vec3 world = low + vec3((a_spot.x - 0.5) * wide * 2.0 + a_spot.y * tall * 0.07, 0.0, a_spot.y * tall);
  float fired = exp(-length(vec2(abs(world.x) - 3.98, world.z - 2.0)) * 0.55);
  v_power = 0.05 + fired * 0.16 * u_fire + u_bolt * 0.22 + u_dawn * 0.1 * exp(-abs(world.x) * 0.5);
  v_power *= 1.0 - u_clear;
  v_spot = a_spot;
  gl_Position = project(world);
}
`,je=`${R}
in float v_power;
in vec2 v_spot;
out vec4 o_colour;
void main() {
  float power = v_power * smoothstep(0.0, 0.5, v_spot.x) * (1.0 - smoothstep(0.5, 1.0, v_spot.x)) * smoothstep(0.0, 0.3, v_spot.y) * (1.0 - smoothstep(0.4, 1.0, v_spot.y));
  o_colour = vec4(vec3(0.72, 0.82, 1.0) * power, 0.0);
}
`,Me=`${R}${z}${B}
in vec2 v_screen;
uniform vec4 u_view;
out vec4 o_colour;
void main() {
  vec2 plane = vec2(mix(u_view.x, u_view.y, v_screen.x), mix(u_view.z, u_view.w, v_screen.y) - EYE) / REACH;
  float sum = 0.0;
  float start = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  for (int index = 0; index < 10; index += 1) {
    float y = PLANE - 0.1 - (float(index) + start) * 0.75;
    float ahead = step(0.3, y - u_camera.y);
    float away = max(y - u_camera.y, 0.3);
    vec3 at = vec3(plane.x * away + u_camera.x, y, plane.y * away + u_camera.z);
    float tall = 3.2 + sqrt(max(HALF * HALF - at.x * at.x, 0.0)) + (at.y - PLANE) * 0.2;
    float dusty = 0.45 + 1.1 * noise(vec2(at.x * 0.11 + u_time * 0.013, at.z * 0.09 + at.y * 0.05 - u_time * 0.03));
    sum += ahead * spill(at) * (1.0 - smoothstep(tall - 1.0, tall + 0.9, at.z)) * dusty * exp((at.y - PLANE) * 0.2);
  }
  float rays = 0.62 + 0.66 * noise(vec2(plane.x * 4.0 - plane.y * 0.72, u_time * 0.045));
  float bright = rays * (0.017 * u_dawn + 0.026 * wind());
  vec3 light = pack(GAP * sum * bright * (1.0 - smoothstep(0.0, 0.72, u_clear)) * (1.0 - u_mist));
  o_colour = vec4(light, dot(light, vec3(0.3333)));
}
`,Ne=`${R}${z}
in vec2 v_screen;
uniform vec4 u_view;
uniform float u_rush;
uniform sampler2D u_frame;
out vec4 o_colour;
void main() {
  vec2 ahead = vec2(-u_view.x / (u_view.y - u_view.x), (EYE - u_view.z) / (u_view.w - u_view.z));
  float early = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  float shutter = u_rush * mix(0.14, 0.64, smoothstep(0.12, 0.64, length(v_screen - 0.5)));
  vec4 sum = vec4(0.0);
  for (int at = 0; at < 14; at++) {
    float along = (float(at) + early) / 14.0 - 0.5;
    sum += texture(u_frame, mix(ahead, v_screen, 1.0 + along * shutter));
  }
  o_colour = sum / 14.0;
}
`,Pe=`${R}${z}${B}
in vec2 v_screen;
uniform vec4 u_view;
uniform float u_thin;
uniform float u_waited;
out vec4 o_colour;
float streamed(vec2 at) {
  float sum = 0.0;
  float power = 0.0;
  for (int layer = 0; layer < 2; layer++) {
    float age = u_time * ${U.rate.toFixed(3)} + float(layer) * 0.5;
    float share = fract(age);
    float weight = 1.0 - abs(2.0 * share - 1.0);
    vec2 shift = vec2(0.37, 0.61) * floor(age) + float(layer) * 0.29;
    sum += (clouds(at * ${U.far.toFixed(3)} * exp2(-${U.octaves.toFixed(3)} * share) + shift) - 0.5) * weight;
    power += weight * weight;
  }
  return clamp(0.5 + sum / sqrt(power), 0.0, 1.0);
}
float poured(vec2 at, float roll, float wisp) {
  vec2 door = vec2(0.0, ${W.door.toFixed(3)});
  float reach = length(at - door) / length(vec2(0.5 * u_size.x / u_size.y, 0.5) - door);
  float held = reach * ${W.reach.toFixed(3)} + smoothstep(0.25, 0.75, roll) * ${W.roll.toFixed(3)} + wisp * ${W.wisp.toFixed(3)};
  return smoothstep(0.0, ${W.edge.toFixed(3)}, u_mist * ${Te.toFixed(3)} - held);
}
void main() {
  vec2 at = (v_screen - 0.5) * vec2(u_size.x / u_size.y, 1.0);
  float settled = u_thin >= 0.0 ? 1.0 : misted();
  float roll = clouds(at * 0.16 + vec2(u_time * 0.02, -u_time * 0.013));
  float wisp = streamed(at);
  float kept = 1.0 - smoothstep(0.0, 0.5, u_thin * 1.7 - max(roll * 0.6 + wisp * 0.35 - 0.25, 0.0) - length(at) * 0.25);
  vec3 bright = DAWN * (0.5 + 0.7 * exp(-dot(at, at) * 2.4));
  float banks = ${G.dark.toFixed(3)} + ${G.gain.toFixed(3)} * smoothstep(${G.low.toFixed(3)}, ${G.high.toFixed(3)}, wisp) * (0.6 + roll);
  vec3 light = mix(bright, u_mistColour * (0.86 + (0.4 + ${U.dawns.toFixed(3)} * (1.0 - exp(-u_waited))) * exp(-dot(at, at) * 2.0)), settled) * mix(0.72 + 0.62 * wisp * (0.6 + roll), banks, settled);
  float alpha = u_thin >= 0.0 ? kept : poured(at, roll, wisp);
  o_colour = shown(light, alpha);
}
`,K={y:-17,z:1.55},q={wide:{left:-12.6,right:12.6,low:-3.1,high:11.075},tall:{left:-5.3,right:5.3,low:-7.2,high:15.74},door:{left:-3.75,right:3.75,low:-.2,high:7},passage:{left:-3.2,right:3.2,low:.1,high:6.4}},J={tallBelow:.7,near:.2,far:160,keystone:8.88,middle:4.35,head:{from:.155,fades:.08,atAspect:16/9},aside:{above:2.12,lowAbove:1.95,lowBelow:840,head:.07}};function Fe(e,t){let{above:n,lowAbove:r,lowBelow:i}=J.aside,a=e/Math.max(1,t);return a>=n||a>=r&&t<=i}function Ie(e,t,n){let{keystone:r,middle:i,head:a,aside:o}=J,s=e/Math.max(1,t),c=Fe(e,t)?o.head:a.from-a.fades*(s-a.atAspect);return Math.min(q.wide.high,r+c*n,i+n/2)}function Le(e,t,n){let r=e/Math.max(1,t),i=n??(r<=J.tallBelow?`tall`:`wide`),a=q[i],o=a.right-a.left,s=a.high-a.low,c=Math.max(e/o,t/s),l=e/c/2,u=t/c/2,d=i===`tall`?(a.low+a.high)/2+u:Ie(e,t,u*2);return{name:i,window:{left:-l,right:l,low:d-2*u,high:d}}}function Re(e,t){if(t===1)return e;let n=(e.low+e.high)/2;return{left:e.left/t,right:e.right/t,low:n+(e.low-n)/t,high:n+(e.high-n)/t}}function ze(e){let{near:t,far:n}=J,r=-K.y,i=e.right-e.left,a=e.high-e.low,o=e.high+e.low-2*K.z;return new Float32Array([2*r/i,0,0,0,-(e.right+e.left)/i,-o/a,(n+t)/(n-t),1,0,2*r/a,0,0,0,0,-2*n*t/(n-t),0])}let Y={plateGrid:{wide:[420,238],tall:[210,450]},leafGrid:[120,220],passageGrid:[50,12],embers:90,sparks:96,currents:172,dust:260,puffs:70,rain:420,slide:1.4,shaftFrom:.02,rushFrom:.002,frameUnit:11,posts:[-3.98,3.98],post:-1.74,depth:[.009,.25],bars:{low:[-1.37,1.37,.94,1.5],high:[-1.37,1.37,4.65,5.21]},barCells:{low:[0,1,0,.5],high:[0,1,.5,1]}};function Be(e){return e.mistAlone===null&&e.pose.mist<1&&e.pose.clear<1}let Ve={sky:[V,ge],beyond:[V,_e],passage:[ve,ye],leaf:[be,Se],bar:[Ce,we],plate:[de,pe],post:[me,he],shaft:[V,Me],flame:[Ee,De],mote:[Oe,ke],rain:[Ae,je],rush:[V,Ne],mist:[V,Pe]},He={u_noise:0,u_plate:1,u_shares:2,u_depth:3,u_sky:4,u_doors:5,u_relief:6,u_bars:7,u_passage:8,u_far:9,u_posts:10};function Ue(e){let t=[`sky`,`beyond`,`passage`,`leaf`,`bar`,`plate`,`post`,`shaft`,`flame`,`mote`,`rain`,`rush`,`mist`].map(t=>[t,ee(e,Ve[t][0],Ve[t][1])]);return()=>new Map(t.map(([t,n])=>[t,te(e,n)]))}function We(e,t){let{gl:n,programs:r}=e,i={u_noise:ue(n),u_plate:t.plate,u_shares:t.shares,u_depth:t.depth,u_sky:t.sky,u_doors:t.doors,u_relief:t.relief,u_bars:t.bars,u_passage:t.passage,u_far:t.far,u_posts:t.posts},a=[`u_noise`,`u_plate`,`u_shares`,`u_depth`,`u_sky`,`u_doors`,`u_relief`,`u_bars`,`u_passage`,`u_far`,`u_posts`];a.forEach(e=>{n.activeTexture(n.TEXTURE0+He[e]),n.bindTexture(n.TEXTURE_2D,i[e].texture)}),r.forEach(e=>{n.useProgram(e.program),a.forEach(t=>n.uniform1i(e.spot(t),He[t]))})}function X(e){return[e.left,e.right,e.low,e.high]}function Ge(t,n,r,i){We({gl:t,programs:i},n);let[a,o]=Y.plateGrid[r],s=N(t,1,1),c=N(t,a,o),l=N(t,Y.leafGrid[0],Y.leafGrid[1]),d=N(t,Y.passageGrid[0],Y.passageGrid[1]),f=P(t,Y.embers,71,!1),p=P(t,Y.sparks,151,!1),m=P(t,Y.currents,571,!1),h=P(t,Y.dust,402,!1),g=P(t,Y.puffs,977,!1),_=P(t,Y.rain,1311,!0),v=se(t,Y.frameUnit),y=[1,1],b=Le(1,1),x=b.window,S=ze(x),C=(n,a)=>{let o=i.get(n);if(o===void 0)throw Error(`The gate has no ${n} program`);let{pose:s}=a;return t.useProgram(o.program),t.uniformMatrix4fv(o.spot(`u_lens`),!1,S),t.uniform3f(o.spot(`u_camera`),s.across,s.eye,K.z+s.up),t.uniform4f(o.spot(`u_window`),...X(q[r])),t.uniform4f(o.spot(`u_doorWindow`),...X(q.door)),t.uniform4f(o.spot(`u_passageWindow`),...X(q.passage)),t.uniform1f(o.spot(`u_passageEye`),-6),t.uniform4f(o.spot(`u_view`),...X(x)),t.uniform1f(o.spot(`u_release`),a.sinceRelease??-1),t.uniform1f(o.spot(`u_part`),a.sincePart??-1),t.uniform2f(o.spot(`u_size`),y[0],y[1]),t.uniform1f(o.spot(`u_time`),a.time),t.uniform1f(o.spot(`u_ring`),s.ring),t.uniform1f(o.spot(`u_angle`),s.angle),t.uniform1f(o.spot(`u_glow`),s.glow),t.uniform1f(o.spot(`u_fill`),a.fill),t.uniform1f(o.spot(`u_flash`),a.flash),t.uniform1f(o.spot(`u_seam`),s.seam),t.uniform1f(o.spot(`u_dawn`),s.dawn),t.uniform1f(o.spot(`u_fire`),a.fire),t.uniform1f(o.spot(`u_bolt`),a.bolt),t.uniform1f(o.spot(`u_clear`),s.clear),t.uniform1f(o.spot(`u_mist`),s.mist),t.uniform1f(o.spot(`u_thin`),a.mistAlone??-1),t.uniform1f(o.spot(`u_waited`),Math.max(0,(a.sincePart??0)-e.cross.takes.mist)),t.uniform3f(o.spot(`u_mistColour`),...a.mistColour),o},w=e=>{t.bindVertexArray(e.array),t.drawElements(t.TRIANGLES,e.count,t.UNSIGNED_INT,0)},T=e=>{e?t.enable(t.DEPTH_TEST):t.disable(t.DEPTH_TEST)},E=e=>{let n=C(`leaf`,e);[-1,1].forEach(e=>{t.uniform1f(n.spot(`u_side`),e),w(l)}),T(!1);let r=C(`bar`,e);[{side:-1,name:`low`,slide:e.pose.low},{side:1,name:`high`,slide:e.pose.high}].forEach(({side:e,name:n,slide:i})=>{t.uniform1f(r.spot(`u_side`),e),t.uniform1f(r.spot(`u_slide`),i*Y.slide),t.uniform4fv(r.spot(`u_bar`),Y.bars[n]),t.uniform4fv(r.spot(`u_barCell`),Y.barCells[n]),w(s)}),T(!0)},D=(e,n)=>{let r=C(e,n);Y.posts.forEach(e=>{t.uniform2f(r.spot(`u_post`),e,Y.post),w(s)})},O=(e,n,r,i)=>{let a=C(`mote`,e);t.uniform1i(a.spot(`u_kind`),n),t.uniform1f(a.spot(`u_since`),i),t.uniform1f(a.spot(`u_scale`),y[0]*-K.y/(x.right-x.left)),t.bindVertexArray(r.array),t.drawArrays(t.POINTS,0,r.count)},k=e=>{if(e.pose.rush<Y.rushFrom)return;v.take();let n=C(`rush`,e);t.uniform1f(n.spot(`u_rush`),e.pose.rush),t.uniform1i(n.spot(`u_frame`),Y.frameUnit),t.disable(t.BLEND),w(s),t.enable(t.BLEND)},A=e=>{e.pose.dawn>Y.shaftFrom&&e.pose.clear<1&&(C(`shaft`,e),w(s)),D(`flame`,e),O(e,0,f,0),e.sinceRelease!==null&&O(e,3,p,e.sinceRelease),O(e,4,m,e.sincePart??-1),e.sinceRelease!==null&&O(e,1,h,e.sinceRelease),e.sincePart!==null&&O(e,2,g,e.sincePart),C(`rain`,e),t.bindVertexArray(_.array),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,_.count)};return t.disable(t.CULL_FACE),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.depthFunc(t.LEQUAL),t.clearColor(0,0,0,0),{resize(e,n){y=[e,n],b=Le(e,n,r),v.resize(e,n),t.viewport(0,0,e,n)},draw(e){if(t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),e.pose.clear>=1&&e.pose.mist<=0)return;x=Re(b.window,u(e.sinceRelease,e.sincePart)),S=ze(x);let n=t=>C(t,e);if(T(!1),Be(e)){n(`sky`),w(s),n(`beyond`),w(s),T(!0),n(`passage`),w(d),E(e);let r=n(`plate`);t.uniform2f(r.spot(`u_depthRange`),...Y.depth),w(c),t.depthMask(!1),D(`post`,e),A(e),t.depthMask(!0),T(!1),k(e)}e.pose.mist>0&&(n(`mist`),w(s)),t.bindVertexArray(null)}}}let Z={scales:[1,.8,.64,.5],slowMs:24,slowFrames:24,fastFrames:150,hitch:3,longestMs:100,blend:.08,helped:.85,tries:2,givesUp:2};function Q(){let e=Z.scales.length-1,t=0,n=0,r=0,i=0,a=0,o=!1,s=0,c=null,l=e=>{let n=e!==t;return t=e,r=0,i=0,n},u=()=>{if(o&&(n=Math.min(e,t+1)),o=!1,(c===null||a<c.mean*Z.helped)&&(c={level:t,mean:a}),t-c.level<Z.tries&&t<e)return l(t+1);let r=c.level;return c=null,r!==t&&(s+=1),l(r)},d=()=>(c=null,o=t>n,l(Math.max(n,t-1)));return{scale:()=>Z.scales[t]??1,frame(e){let n=Math.min(e,Z.longestMs),o=n>Z.slowMs;return a=a===0?n:a+(n-a)*Z.blend,r=o?r+1:Math.max(0,r-1),i=o?Math.max(0,i-Z.fastFrames/Z.hitch):i+1,r>Z.slowFrames?s<Z.givesUp?u():l(t):i>Z.fastFrames&&d()}}}let $={context:{alpha:!0,antialias:!0,depth:!0,premultipliedAlpha:!0,powerPreference:`high-performance`,preserveDrawingBuffer:!1},decode:{imageOrientation:`flipY`,premultiplyAlpha:`none`,colorSpaceConversion:`none`}};async function Ke(e){let t=await fetch(e);if(!t.ok)throw Error(`The gate picture ${e} answered ${t.status}`);return t.blob()}async function qe(e,t){if(t===null)return createImageBitmap(e,$.decode);let n=(D.width-t.width)/2,r=(D.height-t.height)/2;try{return await createImageBitmap(e,n,r,t.width,t.height,$.decode)}catch{return createImageBitmap(e,$.decode)}}async function Je(e,t,n,r){let i=Promise.resolve(),a=(e,a,o,s=null)=>t(e).then(e=>{let t=i.then(async()=>{let t=await n(e,s);try{return r(t,a,o)}finally{t.close()}});return i=t,t}),[o,s,c,l,u,d,f,p,m,h]=await Promise.all([a(e.plate,!1,!0),a(e.shares,!0,!1),a(e.depth,!1,!1),a(e.sky,!1,!0,O),a(e.far,!1,!0),a(e.posts,!1,!0),a(e.doors,!1,!0),a(e.relief,!0,!0),a(e.bars,!1,!0),a(e.passage,!1,!0)]);return{plate:o,shares:s,depth:c,sky:l,far:u,posts:d,doors:f,relief:p,bars:m,passage:h}}function Ye(e,t,n){t<e.width&&(e.width=t),n!==e.height&&(e.height=n),t>e.width&&(e.width=t)}function Xe(e){let t=null,n=null,r=[],i=e=>{t===null||n===null?r.push(e):e.kind===`size`?n(e.width,e.height):t.order(e)},a=(a,o,s,c)=>{let l=[s,c],u=Q(),d=null,f=!0;n=(e,t)=>{(e!==l[0]||t!==l[1])&&(l=[e,t],u=Q(),f=!0)};let p=E({draw:e=>o.draw(e),say:e.say,chance:Math.random});t=p,r.forEach(i),r.length=0;let m=t=>{let n=d===null?0:t-d;if(d=t,f||n>0&&u.frame(n)){f=!1;let e=u.scale();Ye(a,Math.max(1,Math.round(l[0]*e)),Math.max(1,Math.round(l[1]*e))),o.resize(a.width,a.height)}p.frame(n/1e3),e.nextFrame(m)};e.nextFrame(m)},o=async t=>{let n=t.canvas.getContext(`webgl2`,$.context);if(n===null)throw Error(`The gate has no WebGL 2`);t.canvas.addEventListener(`webglcontextlost`,()=>e.say(`failed`));let r=Ue(n),i=await Je(t.urls,Ke,qe,(e,t,r)=>oe(n,e,t,r));a(t.canvas,Ge(n,i,t.plate,r()),t.width,t.height)};return{hear(t){t.kind===`start`?o(t).catch(()=>e.say(`failed`)):i(t)}}}let Ze=Xe({say:e=>self.postMessage(e,{}),nextFrame:e=>void self.requestAnimationFrame(e)});self.addEventListener(`message`,e=>Ze.hear(e.data))})();