import{prepararNubes as E,uniformesNubes as j,radioSolar as C}from"./nubes.js";import{prepararNubes as _}from"./nubesPlanas.js";import{cieloViejo as B,dispersionGLSL as N,uniformesAire as P,iluminarAire as V,prepararAire as k,apagarAire as A}from"./atmosfera.js";import{luzDelDia as D}from"./luzDelDia.js";export function relojSolar(e){const a=4.68*Math.PI/180,o=new e.Vector3(-.889,0,.4579).normalize(),l=new e.Vector3(o.z*Math.sin(a),Math.cos(a),-o.x*Math.sin(a)),v=new e.Vector3,p=new e.Vector2;function d(m){const s=(m-12)*Math.PI/12;return p.set(Math.sin(s),Math.cos(s)),v.copy(o).multiplyScalar(p.x).addScaledVector(l,p.y),Math.min(1,Math.max(0,(Math.abs(m-12)-3)/2)**1.6)}return{oeste:o,cenit:l,rumbo:v,fase:p,fijar:d}}export function leerHora(e){if(e==="tarde")return 17;if(e==="dia")return 12;const a=Number(e);return e!=null&&String(e).trim()&&a>=0&&a<24?Math.min(23.5,Math.round(a*2)/2):16}export const fragmentoCielo=`
uniform sampler2D atlas;
uniform vec3 sol;
uniform float tarde,escalaFondo;
uniform vec2 pendiente;
varying vec3 rumbo;
void main(){
 vec3 r=normalize(rumbo);
 float azimut=atan(r.z*sol.x-r.x*sol.z,dot(r.xz,sol.xz));
 vec2 altura=atan(max(0.,r.y)*pendiente,vec2(max(.00001,length(r.xz))));
 // Cada mitad conserva su horizonte. Se funden una sola vez al cambiar la hora.
 vec2 v=clamp(.5-altura/3.14159265,.00049,.49951);
 float u=.5+azimut/6.2831853;
 vec3 foto=mix(texture2D(atlas,vec2(u,v.x)).rgb,texture2D(atlas,vec2(u,.5+v.y)).rgb,tarde)*1.8;
 float haciaSol=max(0.,dot(r,sol));
 float horizonte=1.-smoothstep(.015,.52,r.y);
 vec3 poniente=mix(vec3(.55,.58,.74),vec3(.87,.52,.31),haciaSol*haciaSol);
 vec3 balance=mix(vec3(.78,.94,1.15),poniente,tarde);
 vec3 cielo=foto*balance;
 cielo+=tarde*horizonte*mix(vec3(.031,.026,.057),vec3(.18,.052,.009),haciaSol*haciaSol);
 // Medir la cuerda conserva precisi\xF3n cerca del
 // centro. El ancho de un texel del cubo suaviza el borde al hornearlo.
 cielo*=escalaFondo;
 float cuerda=length(r-sol);
 float borde=max(.0002,.5*fwidth(cuerda));
 float disco=1.-smoothstep(${C}-borde,${C}+borde,cuerda);
 // Preservar contraste contra las nubes claras sin agrandar la fotosfera.
 // La dispersi\xF3n se calcula s\xF3lo al generar el cubo, no por cuadro.
 float aureola=1./(1.+18500.*cuerda*cuerda);
 float velo=1./(1.+105.*cuerda*cuerda);
 cielo*=1.-.23*velo;
 cielo+=mix(vec3(1.,.94,.80),vec3(1.,.64,.31),tarde)*(11.*disco+.86*aureola+smoothstep(.62,1.,escalaFondo)*(1.55*aureola+.26*velo));
 // El hemisferio inferior s\xF3lo se ve bajo el terreno o en los reflejos.
 cielo=mix(cielo,mix(vec3(.16,.18,.17),vec3(.10,.071,.065),tarde),smoothstep(-.018,.04,-r.y));
 gl_FragColor=vec4(cielo,1.);
}`;export function sinPuerta(e,a){const o=e.puertaProgramas,l=o?.activa;o&&(o.activa=!1);try{return a()}finally{o&&(o.activa=l)}}function R(e,a,o,l,v){o.flipY=!1,o.wrapS=e.RepeatWrapping,o.generateMipmaps=!1,o.minFilter=e.LinearFilter,o.needsUpdate=!0;const p=a.extensions.has("EXT_color_buffer_float"),d=new e.WebGLCubeRenderTarget(l?384:512,{type:p?e.HalfFloatType:e.UnsignedByteType,depthBuffer:!1,generateMipmaps:!0,minFilter:e.LinearMipmapLinearFilter});d.texture.name="Cielo de Bogot\xE1";const m=new e.CubeCamera(.1,5,d),s=new e.Scene,i={atlas:{value:o},sol:{value:new e.Vector3},tarde:{value:0},pendiente:{value:new e.Vector2},escalaFondo:{value:p?1:.62}},b=new e.ShaderMaterial({uniforms:i,depthTest:!1,depthWrite:!1,side:e.BackSide,vertexShader:`varying vec3 rumbo;
  void main(){rumbo=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:fragmentoCielo});s.add(new e.Mesh(new e.BoxGeometry(2,2,2),b));const x=()=>sinPuerta(a,()=>m.update(a,s));a.domElement.addEventListener("webglcontextrestored",x);const u=_(e,d.texture,v,{sol:i.sol,tarde:i.tarde,escalaFondo:i.escalaFondo},l);for(const n in j)j[n].value=u.cielo.material.uniforms[n].value;return{textura:d.texture,nubes:u,cambiar(n,z){i.sol.value.copy(n),i.tarde.value=z;const h=D(z,n.y);V(h,n),i.escalaFondo.value=(p?1:.62)*(.035+.965*h.claridad);const M=Math.hypot(n.x,n.z)/Math.max(.01,n.y),g=S=>Math.max(.67,Math.min(2.2,Math.tan((512-S)*Math.PI/1024)*M));i.pendiente.value.set(g(239.6),g(267.4)),x()}}}const G=N+`
 uniform sampler2D campoNubes;
 uniform vec3 sol,solColor,energia,luzCirro;
 uniform vec2 oeste;
 uniform float tarde;
 varying vec3 rumbo;
 float velos(vec2 p){
  // Velos altos: el mismo campo, plegado sobre su versi\xF3n ancha.
  vec2 t=textureLod(campoNubes,p*.37,0.).gb-.5;
  p+=.9*t;
  float a=0.,k=.5;
  for(int i=0;i<5;i++){a+=k*(textureLod(campoNubes,p,0.)[i%3]-.5);p=mat2(1.5,1.32,-1.32,1.5)*p+.37;k*=.56;}
  return smoothstep(.40,.86,textureLod(campoNubes,p*.021+vec2(.21,.63),0.).b)*smoothstep(-.06,.42,a);
 }
 void main(){
  vec3 r=normalize(rumbo),alto=normalize(vec3(r.x,max(r.y,.0),r.z));
  float poniente=max(0.,dot(normalize(alto.xz+1e-5),oeste))*(1.-alto.y);
  float lado=.5+.5*dot(normalize(alto.xz+1e-5),normalize(sol.xz+1e-5));
  // El oro baja por el lado del sol; el cielo opuesto conserva su azul.
  vec3 tinte=normalize(mix(sol,solColor,.15+.85*lado*lado));
  vec3 cielo=cieloDespejado(alto,sol,tinte,(4.6e-6)*(1.+1.9*poniente+.9*tarde))*energia;
  // Los rebotes sucesivos pesan m\xE1s arriba cuando el sol baja.
  cielo*=1.+.85*alto.y*alto.y*(1.-sol.y);
  // Rosa hacia el sol poniente; enfrente y arriba queda el azul.
  float ocaso=tarde*pow(1.-alto.y,3.);
  cielo*=mix(vec3(1.),mix(vec3(1.04,.92,1.07),vec3(1.16,.84,.80),lado),ocaso);
  float mu=dot(alto,sol);
  if(alto.y>.05){
   vec2 p=alto.xz/(alto.y+.09);
   p=vec2(p.x*.82+p.y*.57,p.y*.82-p.x*.57);
   float v=velos(p*.21+.18)*smoothstep(.05,.3,alto.y);
   cielo=mix(cielo,cielo*.55+luzCirro*(.062+.5*faseMie(mu,.72)),.30*v);
  }
  // Bajo el horizonte, suelo en bruma.
  vec3 suelo=mix(vec3(.10,.105,.095),vec3(.085,.066,.058),tarde)*dot(energia,vec3(.2))*.55;
  cielo=mix(cielo,suelo,smoothstep(.02,.32,-r.y));
  gl_FragColor=vec4(min(cielo,vec3(24.)),1.);
 }`,W=e=>e+`
 uniform float parte;
 uniform samplerCube limpio;
 varying vec3 rumbo;
 void main(){
  vec3 r=normalize(rumbo);
  float cuerda=length(r-sol),borde=max(.0002,.5*fwidth(cuerda));
  vec3 disco=luzDisco*(.55*(1.-smoothstep(${C}-borde,${C}+borde,cuerda))+.035/(1.+18500.*cuerda*cuerda));
  gl_FragColor=vec4(cubrir(textureLod(limpio,r,0.).rgb,disco,r,smoothstep(0.,.03,r.y),cuerda),parte);
 }`;export function prepararCielo(e,a,o,l,v,p=!1){if(k(e),B||p||!a.extensions.has("EXT_color_buffer_float"))return A(),R(e,a,o,l,v);const d=(r,c)=>{const t=new e.WebGLCubeRenderTarget(r,{type:e.HalfFloatType,depthBuffer:!1,generateMipmaps:!0,minFilter:e.LinearMipmapLinearFilter});return t.texture.name=c,{cubo:t,captura:new e.CubeCamera(.1,5,t)}},m=d(l?256:512,"Cielo despejado"),s=d(l?256:512,"Cielo de Bogot\xE1"),i={value:new e.Vector3(0,1,0)},b={value:0},x={campoNubes:{value:v},sol:i,solColor:{value:new e.Vector3},energia:{value:new e.Vector3},luzCirro:{value:new e.Vector3},oeste:{value:new e.Vector2(-.889,.458)},tarde:b},u=E(e,m.cubo.texture,v,{sol:i,tarde:b},l,a,sinPuerta),n=(r,c,t=!1)=>{const f=new e.Scene;return f.add(new e.Mesh(new e.BoxGeometry(2,2,2),new e.ShaderMaterial({uniforms:r,fragmentShader:c,transparent:t,depthTest:!1,depthWrite:!1,side:e.BackSide,vertexShader:`varying vec3 rumbo;
void main(){rumbo=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`}))),f},z=n(x,G),h={value:1},M=n({...u.uniformes,parte:h,limpio:{value:m.cubo.texture}},W(u.cubrirGLSL),!0),g=()=>sinPuerta(a,()=>{m.captura.update(a,z),u.rehacer(),h.value=1,s.captura.update(a,M)}),S=u.avanzar;let F=0;return l||(u.avanzar=r=>{if(S(r),++F%12)return;const c=F/12%6,t=s.cubo.texture,f=a.getRenderTarget(),y=a.getActiveCubeFace(),L=a.getActiveMipmapLevel(),w=a.autoClear;sinPuerta(a,()=>{try{a.autoClear=!1,t.generateMipmaps=c===5,h.value=.5,u.mirarDesde(),a.setRenderTarget(s.cubo,c),a.render(M,s.captura.children[c])}finally{a.autoClear=w,t.generateMipmaps=!0,a.setRenderTarget(f,y,L)}})}),a.domElement.addEventListener("webglcontextrestored",g),P.aireCielo.value=m.cubo.texture,{textura:s.cubo.texture,limpio:m.cubo.texture,nubes:u,cambiar(r,c){const t=D(c,r.y);i.value.copy(r),b.value=c;const f=t.claridad,y=Math.sin(Math.asin(r.y)*(1-.62*c)),L=Math.hypot(r.x,r.z)||1,w=Math.sqrt(1-y*y)/L;x.solColor.value.set(r.x*w,y,r.z*w),x.energia.value.setScalar(t.sol*(1.62+.8*c)*f),V(t,r),x.luzCirro.value.fromArray(t.colorSol).lerp(new e.Vector3(1,1,1),.35).multiplyScalar(t.sol*f),u.iluminar(t,f),g()}}}
