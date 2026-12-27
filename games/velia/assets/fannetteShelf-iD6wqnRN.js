import{n as e,o as t}from"./sky-gQhDnwh9.js";import{t as n}from"./rng-CjMInbdP.js";import{c as r,yt as i}from"./terrain-BdmzmllW.js";var a=Math.PI*2;function o(e){let t=n(35924),r=(e,n)=>e+(n-e)*t(),i=[],o,s,c=e=>{o=[],s=[],i.push({kind:e,model:o,instances:s})},l=(e,t,n,r)=>o.push(...e,...t,...n,...n,...t,...r),u=(t,n)=>{let r=e(t,n);return r<-2.1&&r>-22?r:null},d=[[56.4,-8,1.1],[56.3,-4.3,.53],[55.3,.5,1.3],[58,1.8,1],[57.3,6.8,1.55],[59.8,9.9,1.4],[56.8,13.3,1.65],[61,14.8,1.9],[62,-14,2.3],[59,-20,2.6],[61.3,-23.5,3.1],[57.2,-25,2.1],[58,-29,2.4],[59.2,-9.2,1.2]];for(let e=0;e<3;e++){c(`granite`);let n=[[-1.35,.62],[.12,1],[.68,.83],[.92,.45],[1,0]],i=7+e,o=Array.from({length:i},()=>r(.72,1.18)),f=(t,r)=>{let[s,c]=n[t],l=r%i*a/i+.14*t,u=c*o[r%i];return[u*Math.cos(l),s+u*(.23*Math.sin(l+e)+.11*Math.cos(l*4+e)),u*Math.sin(l),0,u*Math.cos(l),u*Math.sin(l),s,0]};for(let e=0;e<4;e++)for(let t=0;t<i;t++)l(f(e,t),f(e,t+1),f(e+1,t),f(e+1,t+1));for(let[e,n,i]of d)for(let o=0;o<44;o++){let c=r(0,a),l=o===0?.32:.8+t()*1.9,d=e+Math.cos(c)*i*l,f=n+Math.sin(c)*i*l,p=u(d,f);if(p===null||Math.hypot(d-59,f+2.5)<1.55)continue;let m=i*(o===0?r(.57,1):o<6?r(.17,.5):r(.035,.16)),h=Math.min(-p-1.25,m*r(.58,1.22));s.push(d,p-.05*m,f,m,r(0,a),h,r(.6,1.26),r(-.22,.22),0,r(.44,1.23),r(0,12),0)}}c(`pine`);let f=(e,n,i,o)=>{let c=Math.hypot(...e.map((e,t)=>n[t]-e));c&&s.push(...e,i,...n,o,1,r(.65,1.16),t()*a,c)},p=e=>[55.2+5.6*e,-3.45-1.75*e+.49*Math.sin(e*3.6),7.5-7.1*e];if(u(55.2,7.5)!==null&&u(60.8,.4)!==null)for(let e=0;e<12;e++){let t=e/12;f(p(t),p(t+1/12),.32-.22*t,.32-.22*(t+1/12));for(let n=0;n<4;n++){let i=p(t+.04),o=r(0,a),s=r(.24,1.28),c=[.68*Math.cos(o)+.24,Math.sin(o),.63*Math.cos(o)-.37],l=i.map((e,t)=>e+c[t]*s),u=r(.023,.062),d=i.map((t,r)=>t+c[r]*s*.54+.058*Math.sin(e*75+n*5+r*3));f(i,d,u,u*.54),f(d,l,u*.54,u*.13),s>1&&f(d,[l[0]-.25,l[1]+.25,l[2]-.12],u*.44,.009)}}let m=(e,t)=>{let n=t*a/9;return[Math.cos(n),e,Math.sin(n),0,e,t/9,0,0]};for(let e=0;e<9;e++){l(m(0,e),m(0,e+1),m(1,e),m(1,e+1));for(let t of[0,1])o.push(...m(t,e),...m(t,e+1),0,t,0,0,t,.5,0,0)}c(`pondweed`);for(let e=0;e<19;e++){let t=e/20,n=e*2.4,r=Math.cos(n),i=Math.sin(n),a=.12*(1-.54*t),o=.019*(1-.32*t),s=(e,s)=>{let c=s*o*Math.sin(Math.PI*e)*(1-.36*e),l=t+(.135+.04*Math.sin(n))*e+.041*Math.sin(e*3.53);return[r*a*e-i*c+.13*l*l,l,i*a*e+r*c,0,e,s,l,n]};for(let e=0;e<4;e++)l(s(e/4,-1),s(e/4,1),s((e+1)/4,-1),s((e+1)/4,1));let c=(e,t)=>[.13*e*e+.006*t,e,.004*t,0,e,t,e,0];l(c(t,-1),c(t,1),c(t+.05,-1),c(t+.05,1))}for(let[e,n,i]of[[56,-5,1],[56.88,-2.88,1.59],[59.42,-2.42,1.63],[56.1,3,.97],[58.7,5.1,1.4],[57.4,11,1],[60.7,-7.5,1.34],[57,-14,1.38],[59.9,-16,1.1],[56.77,-3.91,1.33],[59.67,-3.42,1.44]])for(let o=0;o<42;o++){let o=r(0,a),c=Math.sqrt(t()),l=e+1.03*c*Math.sin(o),d=n+1.38*c*Math.cos(o),f=u(l,d);if(f===null||f<-9||Math.hypot(l-59,d+2.5)<1.25)continue;let p=r(.45,1.27)*i*(1.15-.55*c);s.push(l,f-.1,d,p,r(0,a),0,0,0,2,r(.47,1.15),t()*a,0)}c(`shiners`);let h=[[0,.008],[.16,.075],[.36,.092],[.57,.078],[.81,.021]],g=(e,t)=>[h[e][0],h[e][1]*Math.cos(a*t/6),.58*h[e][1]*Math.sin(a*t/6),0,0,0,0,0];for(let e=0;e<4;e++)for(let t=0;t<6;t++)l(g(e,t),g(e,t+1),g(e+1,t),g(e+1,t+1));for(let e of[-1,1])l([.76,0,0,1,0,0,0,0],[.8,.023*e,0,1,0,0,0,0],[.93,0,0,1,0,0,0,0],[1,.108*e,0,1,0,0,0,0]);for(let[n,i,o,c,l]of[[58.55,-3.31,-.05,1.1,56],[61,-2.88,7.7,4,49],[62,-3.6,-8,2,65],[64.8,-2.34,-11.6,4.3,61],[66.2,-2.91,-5.6,1.6,63],[59,-2.05,-1.8,2.7,34]])for(let u=0;u<l;u++){let l=r(0,a),u=Math.sqrt(t()),d=n+Math.cos(l)*1.43*u,f=o+Math.sin(l)*1.35*u,p=i+r(-.62,.62)*(1-.34*u);e(d-1,f)>p-.42||e(d,f)>p-.6||s.push(d,p,f,r(.078,.125),c+r(-.25,.25),r(.78,1.1),t()*a,0,3,r(.7,1.2),0,0)}return i.filter(e=>e.instances.length).map(({kind:e,model:t,instances:n})=>({kind:e,model:new Float32Array(t),instances:new Float32Array(n)}))}var s=`
@vertex fn detail(@location(0) point: vec4f, @location(1) uv: vec4f,
  @location(2) root: vec4f, @location(3) shape: vec4f, @location(4) attr: vec4f) -> Out {
  var o: Out;
  let t=F.cam.w; let s=root.w;
  var p=root.xyz;
  let a=shape.x;
  let axis=vec3f(cos(a),0.0,sin(a)); let crossAxis=vec3f(-axis.z,0.0,axis.x);
  o.q=uv; o.param=attr;
  if (attr.x>3.5) { p=point.xyz; o.param.w=point.w; } else if (attr.x < 0.5) {
    p+=s*(axis*(point.x+point.y*shape.w)+crossAxis*point.z*shape.z);
    p.y+=point.y*shape.y;
    o.q=vec4f(axis*uv.x+crossAxis*uv.y+vec3f(0,uv.z,0),uv.z);
  } else if(attr.x<1.5) {
    let dir=normalize(shape.xyz-root.xyz);
    let u=normalize(cross(dir,vec3f(0,1,0))); let v=cross(u,dir);
    let bark=1.+.066*sin(uv.y*37.7);
    p=mix(root.xyz,shape.xyz,point.y)+(u*point.x+v*point.z)*mix(s,shape.w,point.y)*bark;
    o.q=vec4f(uv.xy,point.xz);
  } else if (attr.x<2.5) {
    let drift=sin(t*.81+p.z*.69+p.x*.92)+.38*sin(1.4*t+attr.z+uv.w);
    p+=s*(axis*(point.x+.21*uv.z*uv.z*sin(attr.z))+crossAxis*point.z+vec3f(.092*drift*uv.z*uv.z,point.y,.08*drift*uv.z));
  } else {
    let time=t*.48+a;
    let dir=normalize(vec3f(cos(time)*1.05,.07*sin(time*3.+shape.z),-.46*sin(time)));
    p+=vec3f(1.05*sin(time),.14*sin(2.0*time+shape.z),.46*cos(time))*shape.y;
    let flick=.16*sin(shape.z+t*22.-point.x*6.)*point.x*point.x;
    p+=s*(dir*(.4-point.x)+vec3f(0.,point.y,0.)+vec3f(-dir.z,0.,dir.x)*(point.z+flick));
    o.q=point;
  }
  o.p=p; o.pos=F.viewProj*vec4f(p,1.);
  return o;
}
fn fleck(p: vec3f) -> f32 {
  var q=fract(p*.1031);
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
fn stoneNoise(p:vec3f) -> f32 {
  let a=floor(p); let f=fract(p); let u=f*f*(3.-2.*f);
  let x=vec3f(1,0,0); let y=vec3f(0,1,0); let z=vec3f(0,0,1);
  return mix(mix(mix(fleck(a),fleck(a+x),u.x),mix(fleck(a+y),fleck(a+y+x),u.x),u.y),
    mix(mix(fleck(a+z),fleck(a+x+z),u.x),mix(fleck(a+y+z),fleck(a+y+x+z),u.x),u.y),u.z);
}
@fragment fn habitatFS(i: Out) -> @location(0) vec4f {
  let p=i.p; let v=normalize(F.cam.xyz-p); let f=normalize(cross(dpdx(p),dpdy(p)));
  let n=select(-f,f,dot(f,v)>0.); let d=max(0.,-p.y); let t=F.cam.w;
  let u=p.xz+umSunU().xz*d;
  let line=sin(7.*u.x+1.7*t+sin(u.y*6.4-t))+sin(6.5*u.y-t*1.1+sin(5.*u.x+t));
  let lens=stoneNoise(vec3f(u*2.29,t*.63));
  let sun=.68+1.98*exp(-abs(line+1.9*(lens-.5))*4.);
  let q=i.q; let attr=i.param;
  var albedo:vec3f; var glow=vec3f(0.);
  var normal=n;
  if(attr.x>3.5) {
    let kind=attr.w;
    let coord=select(select(q.xyz,q.zyx,kind>.5),q.yzx,kind>1.5 && kind<2.5);
    let knot=stoneNoise(coord.xyz*vec3f(.9,3.,2.));
    let grainPos=coord*vec3f(1.4,38.,37.)+knot*1.62;
    let fibres=stoneNoise(grainPos);
    let pits=stoneNoise(q.xyz*82.);
    let stain=stoneNoise(q.xyz*3.3);
    let split=1.-smoothstep(.08,.22,abs(sin(81.*(coord.y+.77*coord.z)+knot*5.+fibres*1.6)));
    let board=select(floor(coord.z*6.25),floor(q.x/.347+.17),kind>2.5);
    let age=clamp(.46*stain+.34*knot+.23*fibres+.12*sin(17.*board),0.,1.);
    let wood=mix(vec3f(.055,.026,.012),vec3f(.48,.295,.151),smoothstep(.2,.81,age));
    let moss=mix(vec3f(.075,.09,.028),vec3f(.24,.246,.096),stain);
    albedo=mix(wood,moss,smoothstep(.46,.75,knot)*.77)*(.64+.56*pits+.24*fibres-.33*split);
    let silt=clamp(.26+.42*stain+.33*knot,0.,1.)*smoothstep(.47,.96,n.y);
    albedo=mix(albedo,vec3f(.31,.25,.151)*(.5+pits),silt*.61);
    if(kind>3.5){ albedo=mix(vec3f(.033,.019,.01),vec3f(.31,.095,.025),stain*pits); }
    let open=smoothstep(.12,1.79,q.y);
    let shade=.19+.81*open;
    let channel=abs(fract(q.z/1.6+.5)-.5);
    let crevice=smoothstep(.0,.13,channel+.07*open);
    albedo*=shade*mix(.44,1.,max(crevice,open));
    normal=normalize(n+.21*vec3f(fibres-.5,stain-.5,pits-.5));
    glow=albedo*.036*(.42+sun);
  } else if(attr.x<.5) {
    let fractures=stoneNoise(p*3.);
    let patches=stoneNoise(p*1.5+fractures*.63);
    let mineral=stoneNoise(p*48.+patches*4.);
    let grain=mix(stoneNoise(p*132.),.5,smoothstep(.002,.015,length(fwidth(p))));
    let weather=mix(vec3f(.096,.101,.063),vec3f(.48,.425,.348),smoothstep(.21,.76,patches));
    let quartz=smoothstep(.65,.79,grain)*.17;
    let stain=stoneNoise(p*9.);
    let broken=stoneNoise(p*17.);
    let layer=abs(sin(dot(p,vec3f(3.2,19.2,5.))+patches*3.+.6*stain));
    let ao=.37+.63*smoothstep(-.41,.55,q.w);
    albedo=(weather*(.04+.63*mineral+.97*grain+.32*broken)+quartz+.07*(1.-smoothstep(0.,.25,layer)))*ao;
    normal=normalize(mix(n,normalize(q.xyz),.56)+.65*vec3f(grain-.5,broken-.5,mineral-.5));
    glow=albedo*.053*(.35+max(normal.y,0.));
  } else if(attr.x<1.5) {
    let fibre=stoneNoise(vec3f(q.x*attr.w*3.,q.y*110.,attr.z));
    let grain=stoneNoise(vec3f(q.x*attr.w*9.,q.y*250.,attr.z));
    let knot=stoneNoise(p*6.);
    let wood=mix(vec3f(.041,.025,.011),vec3f(.36,.236,.114),smoothstep(.17,.83,fibre+.34*(knot-.5)));
    albedo=wood*(.27+grain+.35*knot);
    if (dot(q.zw,q.zw)<.84) { albedo=vec3f(.19,.116,.061)*(.89+.11*cos(length(q.zw)*71.)); }
  } else if(attr.x<2.5) {
    let vein=1.-smoothstep(.015,.16,abs(q.y));
    let edge=smoothstep(.78,1.,abs(q.y));
    albedo=mix(vec3f(.024,.043,.008),vec3f(.34,.46,.038),smoothstep(.05,1.,q.z))*(.84+.31*vein+.19*edge+.12*sin(q.w));
    glow=albedo*(.095+.15*max(dot(-n,umSunU()),0.))*sun;
    normal=normalize(n+vec3f(q.y*.28,.31,.17*sin(q.w+q.x*3.)));
  } else {
    albedo=mix(vec3f(.73,.76,.66),vec3f(.059,.081,.047),smoothstep(-.023,.044,q.y));
    albedo=mix(albedo,vec3f(.16,.13,.079),q.w);
    let flash=pow(max(dot(reflect(-v,n),umSunU()),0.),12.);
    glow=vec3f(.22*exp(-abs(q.y)*50.)+.39*flash)*(1.-q.w);
  }
  let col=umLit(albedo*attr.y,normal,d,sun)+glow*umEd(d)*umKeep();
  return vec4f(umFog(col,p),1.);
}`,c=[[57,-12],[58,-8],[56,-4],[59,-2],[57,1],[60,4],[57,7],[59,9],[56,11],[55,14]],l=[[60,-1,3.76,7,1.12],[61.7,3,3.29,6,-1.08],[62.7,-8,4.31,5,-1.5],[58,8,2.49,5,1.5]],u=14,d=11,f=5,p=12;function m(e){let t=c.length*u*d*f*6,r=l.reduce((e,t)=>e+t[3]*384,0),i=new Float32Array((t+r)*p),a=n(721),o=Math.PI*2,s=0,m=(e,t,n)=>{i.set(e,s),i.set(t,s+12),i.set(n,s+24),s+=36},h=(e,t,n,r)=>{m(e,t,n),m(n,t,r)};for(let[t,n]of c)for(let r=0;r<u;r++){let r=t+(a()-.5)*1.9,i=n+(a()-.5)*3.4;if(Math.hypot(r-58.6,i+2.45)<1.02)continue;let s=e(r,i);if(!(s<-2&&s>-9))continue;let c=.29+a()**1.5*.6,l=.64+a()*.44;for(let e=0;e<d;e++){let t=e*2.4+a(),n=Math.cos(t),u=Math.sin(t),d=c*(.62+a()*.53),p=.12+a()*.92,m=.009+a()*.014,g=a()*o;function _(e,t){let a=m*t*(1-e**2.6),o=d*(p*e*e+Math.sin(g+4*e)*e*.19)+.025;return[r+n*o-u*a,s-.11+e*d,i+u*o+n*a,-1,n,e,u,g,l,t,0,0]}for(let e=0;e<f;e++){let t=e/f,n=(e+1)/f;h(_(t,-1),_(t,1),_(n,-1),_(n,1))}}}let g=s/12;for(let[t,n,r,i,s]of l)for(let c=0;c<i;c++){let l=t+(a()-.5)*1.27,u=n+(c-i/2)*.49,d=-r+(a()-.5)*.83,f=.18+a()*.22,p=a()*o;if(e(l,u)>d-.6)continue;let g=(e,t,n,r=0)=>[l,d,u,f,e,t,n,p,r,s,0,0],_=[[0,.004],[.095,.059],[.22,.095],[.39,.106],[.58,.082],[.72,.042],[.82,.024]];function v(e,t){let[n,r]=_[e],i=o*t/10;return g(n,r*Math.sin(i),r*Math.cos(i)*.62)}for(let e=0;e<_.length-1;e++)for(let t=0;t<10;t++)h(v(e,t),v(e,t+1),v(e+1,t),v(e+1,t+1));for(let e of[-1,1]){let t=(e,t,n=0)=>g(e,t,n,1);h(t(.78,0),t(.8,.026*e),t(.936,0),t(1,.116*e)),m(t(.24,-.02,.052*e),t(.32,-.03,.058*e),t(.43,-.09,.12*e))}m(g(.32,.089,0,1),g(.46,.174,0,1),g(.56,.075,0,1)),m(g(.53,-.064,0,1),g(.68,-.122,0,1),g(.64,-.05,0,1))}return{vertices:i.subarray(0,s),plantVertices:g}}var h=n=>`diagnostic(off, derivative_uniformity);
${n}
@group(0) @binding(0) var<uniform> F: Frame;
${e}
${t}
${r}
${i}
struct Out { @builtin(position) pos: vec4f, @location(0) p: vec3f, @location(1) q: vec4f, @location(2) param: vec4f }
@vertex fn vs(@location(0) root: vec4f, @location(1) local: vec4f, @location(2) attr: vec4f) -> Out {
  var o: Out;
  let t = F.cam.w; let u = local.x; let phase = local.w;
  var p = root.xyz;
  if (root.w < 0.0) {
    let h = local.y;
    p += vec3f(0.047, 0.0, 0.029) * h * h * (sin(t * 1.3 + p.x * 0.6 + p.z + h) + 0.46 * sin(phase + t * 1.6));
  } else {
    let a = t * 0.25 + attr.y * 1.57 + 0.17 * sin(phase + t*.48);
    let bearing = select(0.0, 0.74, abs(attr.y) < 1.25);
    let along = vec3f(sin(bearing),0.0,cos(bearing)); let outward = vec3f(along.z,0.0,-along.x);
    let fw = normalize(along * (2.3 * sin(a)) + outward * (0.63 * cos(a)));
    let lateral = vec3f(fw.z,0.0,-fw.x);
    p += outward * (0.63 * sin(a)) - along * (2.3 * cos(a));
    let flick = sin(phase + 13.0 * t - 5.8 * u) * u * u * 0.12;
    p += root.w * (fw * (0.4 - u) + lateral * (local.z + flick) + vec3f(0.0,local.y,0.0));
    p.y += 0.09 * sin(t * 1.8 + phase);
  }
  o.p = p; o.q = local; o.param = vec4f(root.w, attr.xyz); o.pos = F.viewProj * vec4f(p,1.0);
  return o;
}
@fragment fn fs(i: Out) -> @location(0) vec4f {
  let v = normalize(F.cam.xyz - i.p); let q = i.q;
  let f = normalize(cross(dpdx(i.p), dpdy(i.p)));
  let n = select(-f,f,dot(f,v)>0.0); let d = max(0.0,-i.p.y);
  let w = i.p.xz + umSunU().xz * d;
  let shimmer = 1.0 + 0.28 * sin(w.x * 7.0 + F.cam.w * 1.7 + sin(w.y * 6.4 - F.cam.w));
  var lit: vec3f;
  if (i.param.x < 0.0) {
    let rib = 1.0 - smoothstep(0.0,0.19,abs(i.param.z));
    let alb = mix(vec3f(0.036,0.084,0.008),vec3f(0.33,0.46,0.038),q.y) * i.param.y * (0.92 + 0.32 * rib);
    lit = umLit(alb, normalize(n + vec3f(0.0,0.45,0.0)),d,shimmer) + alb * umEd(d) * umKeep() * q.y * 0.22;
  } else {
    let stripe = smoothstep(-0.03,0.045,q.y);
    let eye = distance(q.xy,vec2f(0.113,0.017));
    let gill = abs(q.x - 0.20 + q.y * q.y * 3.6);
    var alb = mix(vec3f(0.63,0.67,0.59),vec3f(0.068,0.106,0.079),stripe);
    alb *= (0.73 + 0.27 * smoothstep(0.0,0.013,gill)) * (0.88 + 0.12 * cos(q.x*67.0));
    alb = mix(alb,vec3f(0.13,0.119,0.064),i.param.y);
    alb = mix(vec3f(0.004),alb,smoothstep(0.015,0.023,eye));
    let flash = pow(max(0.0,dot(reflect(-v,n),umSunU())),16.0);
    let flank = exp(-abs(q.y)*49.0) * smoothstep(0.02,0.06,eye) * (1.0-i.param.y);
    lit = umLit(alb,n,d,shimmer) + umEd(d) * umKeep() / PI * (flash*0.34 + flank * 0.52);
  }
  return vec4f(umFog(lit,i.p),1.0);
}
${s}`;function g({device:e,frameBGL:t,sky:n,frameStruct:r,hdrTarget:i,depthFormat:a,height:s,errors:c,detailGroups:l}){let u=e.createShaderModule({label:`Fannette shelf`,code:h(r)}),d=l?null:m(s).vertices;if(!l&&!d.length)return()=>{};function f(t){let n=e.createBuffer({size:t.byteLength,usage:GPUBufferUsage.VERTEX,mappedAtCreation:!0});return new Float32Array(n.getMappedRange()).set(t),n.unmap(),n}let p=d&&f(d),g=(l??o(s)).map(({model:e,instances:t})=>({model:f(e),instances:f(t),n:e.length/8,count:t.length/12})),_=new Map;return function(r,o,s){if(!_.has(s)){let r=[0,1,2].map(e=>({shaderLocation:e,offset:e*16,format:`float32x4`}));_.set(s,null);let o={label:`Fannette shelf`,layout:e.createPipelineLayout({bindGroupLayouts:[t,n.skyBGL]}),vertex:{module:u,entryPoint:`vs`,buffers:[{arrayStride:48,attributes:r}]},fragment:{module:u,entryPoint:`fs`,targets:[i]},depthStencil:{format:a,depthCompare:`greater`,depthWriteEnabled:!0},multisample:{count:s}},l=e=>({shaderLocation:e,offset:(e<2?e:e-2)*16,format:`float32x4`}),d={...o,vertex:{module:u,entryPoint:`detail`,buffers:[{arrayStride:32,attributes:[0,1].map(l)},{arrayStride:48,stepMode:`instance`,attributes:[2,3,4].map(l)}]},fragment:{...o.fragment,entryPoint:`habitatFS`}};Promise.all([o,d].map(t=>e.createRenderPipelineAsync(t))).then(e=>_.set(s,e)).catch(e=>c.push(`Fannette shader: `+e.message))}if(_.get(s)){r.setBindGroup(1,n.skyBG),p&&(r.setPipeline(_.get(s)[0]),r.setVertexBuffer(0,p),r.draw(d.length/12),o.calls++,o.triangles+=d.length/36),r.setPipeline(_.get(s)[1]);for(let e of g)r.setVertexBuffer(0,e.model),r.setVertexBuffer(1,e.instances),r.draw(e.n,e.count),o.calls++,o.triangles+=e.n*e.count/3}}}export{m as n,o as r,g as t};