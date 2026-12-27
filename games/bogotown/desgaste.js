import{cars as oe,traffic as te}from"./cars.js";const T=[oe,te],I=4,k=64,{abs:ae,cos:Q,sin:F,sqrt:ne,hypot:N,min:B,max:L,exp:re}=Math,se=(n,m,d)=>L(m,B(n,d)),ie=[[.91,.9,1.451,-1.02,-.16,1.83,.93],[.96,1.06,1.708,-1.03,-.27,2.065,1.493],[.91,.885,1.563,-1.25,-.294,2.093,1.485],[1.02,.84,1.29,-.86,-.2,1.77,.77]];function le([n,m,d,w,h,c,p]){const M=d-m,f=n*.22/M,S=(h-w)/M,v=(c-p)/M;return[[[1,0,0,n],[-1,0,0,n],[0,1,0,m],[0,-1,0,-.15],[0,0,-1,2.29],[0,0,1,2.25],[.55,.66,-.28,.55*n+.66*m+.28*1.58],[-.55,.66,-.28,.55*n+.66*m+.28*1.58]],[[1,f,0,n+f*m],[-1,f,0,n+f*m],[0,1,0,d],[0,-1,0,-m],[0,S,-1,-w+S*m],[0,v,1,c+v*m]]]}const ce=ie.map(le),ee=`
  varying vec3 desgastePos;
  uniform vec4 desgastePunto[${I}];
  uniform vec4 desgasteNormal[${I}];
`,fe=`
  desgastePos = position;
  for (int i = 0; i < ${I}; i++) {
    vec4 marca = desgastePunto[i];
    if (marca.w == 0.) continue;
    vec4 plano = desgasteNormal[i];
    vec3 d = position - marca.xyz;
    float h = dot(d, plano.xyz);
    float radio = length(d + plano.xyz * h * .85) / marca.w;
    float forma = max(0., 1. - radio * radio);
    transformed -= plano.xyz * plano.w * forma * forma;
  }
`,ue=`
  for (int i = 0; i < ${I}; i++) {
    vec4 marca = desgastePunto[i];
    if (marca.w == 0.) continue;
    vec4 plano = desgasteNormal[i];
    vec3 d = (desgastePos - marca.xyz) / marca.w;
    float h = dot(d, plano.xyz);
    if (dot(d, d) > 1.65 || abs(h) > .62) continue;
    vec3 u = normalize(cross(plano.xyz, abs(plano.y) < .86 ? vec3(0, 1, 0) : vec3(0, 0, 1)));
    vec2 q = vec2(dot(d, u), dot(d, cross(plano.xyz, u)));
    float r = length(q);
    float borde = (1. - smoothstep(.42, 1.16, r)) * (1. - smoothstep(.18, .62, abs(h)));
    float fuerza = clamp(plano.w * 7.5, .19, 1.);
    float a = atan(q.y, q.x);
    #ifdef DESGASTE_LUNA
      float rama = abs(sin(3.5 * a + 2. * r + sin(8. * a + 13. * r) * .34)) * r;
      float arco = abs(r - .56 - .09 * sin(8. * a) - .041 * sin(16. * a));
      float linea = min(rama, arco + .012);
      float grieta = (1. - smoothstep(.012, .031, linea)) * borde;
      float centro = 1. - smoothstep(.015, .12 + .08 * fuerza, r);
      float opaco = (1. - smoothstep(.08, .56, r)) * fuerza;
      outgoingLight = mix(outgoingLight, vec3(.34, .48, .53), min(.9, .73 * grieta + .46 * centro + .29 * opaco));
      diffuseColor.a = max(diffuseColor.a, min(.94, .9 * grieta + .78 * centro + .64 * opaco));
    #else
      q.y += .22 * q.x;
      float tejido = sin(13. * q.x + 11. * q.y) * sin(39. * q.y - 6. * q.x);
      float metal = (1. - smoothstep(.035, .18, abs(q.y + .062 * sin(12. * q.x)))) * (.45 + .55 * tejido);
      float desconchado = smoothstep(.11, .48, metal) * borde;
      float surco = (1. - smoothstep(.03, .20, abs(q.y + .16))) * (1. - smoothstep(.08, .94, abs(q.x)));
      vec3 chapa = mix(vec3(.085, .078, .072), vec3(.48, .43, .35), smoothstep(.29, .76, metal));
      outgoingLight *= 1. - borde * (.27 + fuerza * .22);
      outgoingLight = mix(outgoingLight, chapa, borde * fuerza * .69 * surco + desconchado * .57);
    #endif
  }
  float foco = 1. - smoothstep(.08, .9, distance(desgastePos, desgasteBrillo.xyz));
  outgoingLight += vec3(1.15, .63, .31) * foco * desgasteBrillo.w;
`;function me(n,m,d){const w=n.clone(),h=n.customProgramCacheKey();return w.customProgramCacheKey=()=>`${h}-desgaste-${m?"luna":"chapa"}`,w.onBeforeCompile=function(c,p){n.onBeforeCompile.call(this,c,p),c.uniforms.desgastePunto=d.puntos,c.uniforms.desgasteNormal=d.normales,c.uniforms.desgasteBrillo=d.brillo,c.vertexShader=ee+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
${fe}`),c.fragmentShader=(m?`#define DESGASTE_LUNA
`:"")+ee+`uniform vec4 desgasteBrillo;
`+c.fragmentShader.replace("#include <opaque_fragment>",`${ue}
#include <opaque_fragment>`)},w}function de(n,m){const d=new Float32Array(k*3),w=new Float32Array(k*4),h=new n.InstancedBufferAttribute(d,3).setUsage(n.DynamicDrawUsage),c=new n.InstancedBufferAttribute(w,4).setUsage(n.DynamicDrawUsage),p=new n.InstancedBufferGeometry;p.setAttribute("position",new n.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),p.setAttribute("centro",h),p.setAttribute("nube",c),p.setIndex([0,1,2,0,2,3]),p.instanceCount=0;const M=new n.ShaderMaterial({transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec3 centro;
      attribute vec4 nube;
      varying vec2 forma;
      varying vec2 aspecto;
      void main() {
        forma = position.xy;
        aspecto = nube.zw;
        vec4 p = modelViewMatrix * vec4(centro, 1.);
        p.xy += (mat2(nube.x, nube.y, -nube.y, nube.x) * position.xy) * vec2(1., .87);
        gl_Position = projectionMatrix * p;
      }
    `,fragmentShader:`
      varying vec2 forma;
      varying vec2 aspecto;
      void main() {
        float r = dot(forma, forma);
        float masa = 1. - smoothstep(.04, .99, r);
        float grano = sin(forma.x * 12. + 3. * forma.y) * sin(forma.y * 9. - 3. * forma.x);
        float nucleo = exp(-6. * dot(forma + vec2(.32, -.13), forma + vec2(.32, -.13)));
        float tono = mix(.39, .074, aspecto.y) * (.62 + .35 * nucleo + .10 * grano);
        gl_FragColor = vec4(tono * vec3(1.02, 1.03, 1.07), aspecto.x * masa * masa * (.84 + .16 * grano));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),f=new n.Mesh(p,M);f.name="Humo de aver\xEDa",f.frustumCulled=!1,f.renderOrder=4,f.visible=!1,m.add(f);const S=Array.from({length:k},()=>({origen:new n.Vector3,due\u00F1o:null})),v=[];let V=0;return{emitir(C,P,l,y){const g=S[V++%k];g.due\u00F1o=C,g.origen.copy(P),g.edad=0,g.vida=1.2+l*.95+.35*F(y),g.giro=6.28*F(y*.41),g.dx=.24+.29*F(y*2.4),g.dz=.11+.31*Q(y*2.4),g.intensidad=l},quitar(C){for(const P of S)P.due\u00F1o===C&&(P.due\u00F1o=null)},animar(C,P){v.length=0;for(const l of S){if(!l.due\u00F1o)continue;if(l.edad+=C,l.edad>=l.vida){l.due\u00F1o=null;continue}const y=(l.origen.x-P.x)**2+(l.origen.z-P.z)**2;y>74**2||(l.d2=y,v.push(l))}if(p.instanceCount=v.length,f.visible=v.length>0,!!f.visible){v.sort((l,y)=>y.d2-l.d2);for(let l=0;l<v.length;l++){const{origen:y,edad:g,vida:W,intensidad:_,giro:U,dx:K,dz:X,d2:Y}=v[l],$=g/W,E=.22+$*(.61+.48*_),o=B(1,$*8)*(1-$)**1.35*(.38+.38*_),t=U+g*.57;h.setXYZ(l,y.x+g*K,y.y+g*(.61+.53*_),y.z+g*X),c.setXYZW(l,E*Q(t),E*F(t),o*se((74-ne(Y))/16,0,1),_)}for(const l of[h,c])l.clearUpdateRanges(),l.addUpdateRange(0,v.length*l.itemSize),l.needsUpdate=!0}},limpiar(){m.remove(f),p.dispose(),M.dispose()}}}export function desgaste(n,m){const d=new Map,w=new n.Matrix4,h=new n.Vector3,c=new n.Vector3,p=new n.Vector3,M=new n.Vector3,f=new n.Vector3,S=new n.Raycaster,v=[];let V,C,P=0;function l(o,t,e,a,r,u,s){o.obj.updateWorldMatrix(!0,!1),w.copy(o.obj.matrixWorld).invert(),h.set(t,e,a).applyMatrix4(w),c.set(r,u,s).applyMatrix4(w).sub(h);const i=w.elements;f.set(N(i[0],i[4],i[8]),N(i[1],i[5],i[9]),N(i[2],i[6],i[10]))}function y(o,t){let e=0,a=1,r=null;for(const u of o){const[s,i,x,z]=u,b=s*h.x+i*h.y+x*h.z-z-t*N(s*f.x,i*f.y,x*f.z),j=s*c.x+i*c.y+x*c.z;if(ae(j)<1e-7){if(b>0)return 1/0;continue}const q=-b/j;if(j<0&&q>e?(e=q,r=u):j>0&&(a=B(a,q)),e>a)return 1/0}return r?M.set(r[0],r[1],r[2]).normalize():c.lengthSq()>1e-10?M.copy(c).normalize().negate():M.set(0,1,0),e}function g(o,t,e,a){const r=o.sport?[o.silueta]:o.lejos||[];if(!r.length)return;const u=.38+a*L(f.x,f.y,f.z);S.ray.origin.copy(t).addScaledVector(e,.34),S.ray.direction.copy(e).negate(),S.far=.34+u;let s;for(const i of r)if(i?.geometry?.attributes.position){C??=new n.Mesh(i.geometry,i.material),C.geometry=i.geometry,C.material=i.material,C.raycast(S,v);for(const x of v)(!s||x.distance<s.distance)&&(s=x);v.length=0}s&&(t.copy(s.point),s.face.normal.dot(e)>.22&&e.copy(s.face.normal))}function W(o,t){for(const e of t.mallas.keys())e.parent!==o.obj&&_(t,e);for(const e of o.obj.children){if(!e.isMesh||t.mallas.has(e))continue;const a=o.sport&&e.material.color?.getHex(),r=e.name==="luna"||a===988696,u=e===o.lejos?.[0]||e.name==="chapa"||e===o.silueta||a===11538437;if(!r&&!u)continue;const s=e.material;let i=t.materiales.get(s);i||(i={material:me(s,r,t),usos:0},t.materiales.set(s,i)),i.usos++,t.mallas.set(e,s),e.material=i.material}}function _(o,t){const e=o.mallas.get(t),a=o.materiales.get(e);t.material=e,o.mallas.delete(t),!--a.usos&&(a.material.dispose(),o.materiales.delete(e))}function U(o,t){for(const e of t.mallas.keys())_(t,e);V?.quitar(o),d.delete(o),o.salud=100}function K(o,t,e,a){if(!Number.isFinite(a)||a<=0)return;let r=d.get(o);r&&o.salud>=100&&(U(o,r),r=void 0);const u=o.salud??100;o.salud=L(0,u-a),u>0&&o.salud===0&&(o.desplazado=!0,o.marcha=0),r||(r={puntos:{value:Array.from({length:I},()=>new n.Vector4(0,0,0,0))},normales:{value:Array.from({length:I},()=>new n.Vector4(0,1,0,0))},brillo:{value:new n.Vector4(0,0,0,0)},cuenta:0,destello:0,espera:0,mallas:new Map,materiales:new Map,x:o.x,z:o.z,hijos:-1,primero:null},d.set(o,r));const{puntos:s,normales:i,brillo:x}=r;let z=s.value.findIndex(({x:D,y:A,z:J,w:R})=>R>0&&(D-t.x)**2+(A-t.y)**2+(J-t.z)**2<.2**2);z<0&&(z=r.cuenta++%I);const b=s.value[z],j=i.value[z],q=B(1,a/35),G=1-o.salud/100,H=b.w>0&&N(b.x-t.x,b.y-t.y,b.z-t.z)<.2,Z=B(1.09,.21+.37*q+.4*G+(H?b.w*.25:0)),O=B(.18,.018+.045*q+.065*G+(H?j.w*.61:0));b.set(t.x,t.y,t.z,Z),j.set(e.x,e.y,e.z,O),x.value.set(t.x,t.y,t.z,.55+q*.4),r.destello=x.value.w,W(o,r),r.hijos=o.obj.children.length,r.primero=o.obj.children[0]}function X(o,t,e,a,r,u,s=0,i){if(![o,t,e,a,r,u,s].every(Number.isFinite))return null;s=L(0,s);let x=1/0,z,b,j;const q=3.05+s,G=B(o,a)-q,H=L(o,a)+q,Z=B(e,u)-q,O=L(e,u)+q;for(const D of T)for(const A of D)if(!(A===i||!A.obj.visible||A.x<G||A.x>H||A.z<Z||A.z>O)){l(A,o,t,e,a,r,u);for(const J of ce[A.sport?3:A.id??0]){const R=y(J,s);R>=x||(x=R,z=A,b??=new n.Vector3,j??=new n.Vector3,b.copy(h).addScaledVector(c,x),j.copy(M))}}return z?{t:x,golpe(D){l(z,o,t,e,a,r,u),g(z,b,j,s),K(z,b,j,D)}}:null}function Y(o,t){o=L(0,o||0);for(const[e,a]of d){if(e.salud>=100||e.reincorporar||!T.some(s=>s.includes(e))||N(e.x-a.x,e.z-a.z)>20){U(e,a);continue}if(a.x=e.x,a.z=e.z,a.destello*=re(-o*23),a.brillo.value.w=a.destello<.016?0:a.destello,(a.hijos!==e.obj.children.length||a.primero!==e.obj.children[0])&&(W(e,a),a.hijos=e.obj.children.length,a.primero=e.obj.children[0]),e.salud>=46||!e.obj.visible&&t.seat!==e||(e.x-t.x)**2+(e.z-t.z)**2>64**2||!o||(a.espera-=o,a.espera>0))continue;const r=1-e.salud/46;V??=de(n,m);const u=++P*2.39996;p.set(.19*F(u),e.suv?1.02:.87,-1.48+.15*Q(u)),e.obj.localToWorld(p),V.emitir(e,p,r,u),a.espera=.37-r*.24}!d.size&&V?(V.limpiar(),V=void 0):V?.animar(o,t)}function $(){for(const[o,t]of d)U(o,t);V?.limpiar(),V=void 0,C=void 0,P=0}function E(o){const t=d.get(o);t?U(o,t):o.salud=100}return{tocarAuto:X,actualizar:Y,limpiar:$,reparar:E}}
