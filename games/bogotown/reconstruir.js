import{propioGLSL as w}from"./propio.js";export function marcarActores(c,n,h,r,v){const f=new WeakMap,p=new WeakSet,m=new WeakSet,l=new Set,y=new Set(["auto","windows"]);let k=0;const u=(e,o)=>{Array.isArray(e.material)?e.material.forEach(o):e.material&&o(e.material)},z=e=>!!h.properties?.get(e)?.currentProgram,g=()=>{for(const e of Object.keys(r))!y.has(e)&&r[e]?.isMaterial&&m.add(r[e])},i=e=>{!e?.isMaterial||p.has(e)||m.has(e)||e.isShaderMaterial||e.transparent||(p.add(e),e.defines={...e.defines,ACTOR:1},z(e)&&(e.needsUpdate=!0))},x=e=>e.userData.auto||e.userData.peaton||e.userData.ride||e.userData.figuraSol;n.addEventListener("childadded",({child:e})=>{v()&&x(e)&&e.traverse(o=>{o.isMesh&&u(o,i)})});const b=()=>{if(!(k++%30)){g();for(const e of n.children)e.userData.calleFija&&e.traverse(o=>{o.isMesh&&u(o,a=>m.add(a))});for(const e of n.children){if(!e.visible||e.userData.calleFija)continue;const o=x(e);e.traverseVisible(a=>{if(!a.isMesh)return;let d=o||a.isSkinnedMesh||a.isBatchedMesh||a.isInstancedMesh&&a.instanceMatrix.usage!==c.StaticDrawUsage;if(!d){const t=a.matrixWorld.elements,s=f.get(a);s?Math.abs(s[0]-t[12])+Math.abs(s[1]-t[13])+Math.abs(s[2]-t[14])>.05&&(d=!0):f.set(a,[t[12],t[13],t[14]])}d&&u(a,t=>l.add(t))})}l.forEach(i),l.clear()}};return b.marcar=e=>{g(),e.forEach(i)},Object.defineProperty(r,"marcarActor",{configurable:!0,value:e=>{v()&&i(e)}}),b}export const reconstruirGLSL=c=>`
varying vec2 st;
uniform sampler2D compTex,historia;
uniform highp sampler2D depthTex;
uniform vec4 marcoHist;
uniform vec2 stepUV,pasoHist,frustum,distances,muestra;
uniform mat4 anterior;
uniform float valido,reposo,vuelta,ritmo;
const vec3 luma=vec3(.2126,.7152,.0722);
${c}
${w}
ivec2 tope;
vec2 enHist(vec2 uv){return min(uv*marcoHist.xy,marcoHist.zw);}
vec4 antesEn(vec2 uv){return textureLod(historia,enHist(uv),0.);}
vec4 toma(ivec2 p){return texelFetch(compTex,clamp(p,ivec2(0),tope),0);}
float codigoZ(float z){return clamp((log2(max(.0625,z))+4.)/18.25,0.,1.);}
float zEn(ivec2 p){
 float d=texelFetch(depthTex,clamp(p,ivec2(0),tope),0).r;
 return distances.x*distances.y/(distances.y-d*(distances.y-distances.x));
}
// Catmull-Rom con cinco lecturas: sin \xE9l, moverse ablanda la memoria.
vec3 nitido(vec2 uv){
 vec2 p=uv/pasoHist,t=floor(p-.5)+.5,f=p-t;
 vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f);
 vec2 w=w1+w2,m=(t+w2/w)*pasoHist,a=(t-1.)*pasoHist,b=(t+2.)*pasoHist;
 vec4 k=vec4(w0.x*w.y,w3.x*w.y,w.x*w0.y,w.x*w3.y);
 float o=w.x*w.y;
 return max(vec3(0.),(antesEn(m).rgb*o+antesEn(vec2(a.x,m.y)).rgb*k.x+antesEn(vec2(b.x,m.y)).rgb*k.y
  +antesEn(vec2(m.x,a.y)).rgb*k.z+antesEn(vec2(m.x,b.y)).rgb*k.w)/(o+dot(k,vec4(1.))));
}
void main(){
 tope=ivec2(1./stepUV+.5)-1;
 // La muestra m\xE1s cercana al centro de este p\xEDxel, contando su desv\xEDo.
 vec2 en=(st-.5*muestra)/stepUV,g;
 ivec2 yo=ivec2(floor(en));
 g=en-vec2(yo)-.5;
 vec2 lejos=g*stepUV/pasoHist;
 float aporta=exp(-1.6*dot(lejos,lejos)),pz=zEn(yo);
 vec4 k0=toma(yo),ka=toma(yo+ivec2(1,0)),kb=toma(yo-ivec2(1,0)),kc=toma(yo+ivec2(0,1)),kd=toma(yo-ivec2(0,1));
 vec3 m=k0.rgb,lo=min(m,min(min(ka.rgb,kb.rgb),min(kc.rgb,kd.rgb))),hi=max(m,max(max(ka.rgb,kb.rgb),max(kc.rgb,kd.rgb)));
 bool actor=max(k0.a,max(max(ka.a,kb.a),max(kc.a,kd.a)))>.5,mio=false;
 vec4 q=anterior*vec4(vec3((st*2.-1.)*frustum,-1.)*pz,1.);
 vec2 fue=q.w>min(distances.x,distances.y)?.5+.5*q.xy/q.w:st;
 float cerco=0.;
 // El carro o la figura del jugador: manda el vecino m\xE1s cercano.
 if(all(greaterThan(st,marcoPropio.xy))&&all(lessThan(st,marcoPropio.zw))){
  ivec2 hacia=ivec2(0);
  float zm=pz;
  for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){float zz=zEn(yo+ivec2(i,j));if(zz<zm){zm=zz;hacia=ivec2(i,j);}}
  vec4 v=vec4(vec3((((vec2(yo+hacia)+.5)*stepUV*2.-1.)+muestra)*frustum,-1.)*zm,1.);
  if(all(lessThan(abs((cajaPropio*v).xyz),vec3(1.)))){
   vec4 k=anteriorPropio*vec4(vec3((st*2.-1.)*frustum,-1.)*zm,1.);
   if(k.w>min(distances.x,distances.y)){mio=true;q=k;fue=.5+.5*k.xy/k.w;}
  }else{
   vec3 b=(abs((cajaPropio*vec4(vec3((st*2.-1.)*frustum,-1.)*pz,1.)).xyz)-1.)/(haloPropio-1.);
   cerco=marchaPropio*(1.-smoothstep(.55,1.,max(b.x,max(b.y,b.z))));
  }
 }
 bool sirve=valido>.5&&q.w>min(distances.x,distances.y)&&all(lessThan(abs(fue-.5),vec2(.5)));
 float ancho=dot(hi-lo,luma);
 vec4 h=sirve?antesEn(fue):vec4(m,0.);
 vec2 flujo=(fue-st)/pasoHist;
 float peso=pow(mix(.78-.06*smoothstep(1.,30.,length(flujo)),.94,reposo),ritmo)*(1.-.8*cerco*(1.-reposo));
 // El tr\xE1fico no descansa cuando la c\xE1mara para: su memoria no crece.
 float quieto=actor&&!mio?0.:reposo;
 peso=max(0.,1.-(1.-(quieto<reposo?pow(.78,ritmo):peso))*mix(1.25,1.7,quieto)*aporta);
 // Camino corto: una zona lisa cuya memoria cabe en lo que se ve ahora y no
 // viene de algo que estaba delante.
 if(sirve&&ancho<.03&&h.a>codigoZ(q.w)-.004&&all(greaterThan(h.rgb,lo-.012))&&all(lessThan(h.rgb,hi+.012)))m=mix(m,h.rgb,peso);
 else{
  vec4 k1=toma(yo+1),k2=toma(yo-1),k3=toma(yo+ivec2(1,-1)),k4=toma(yo+ivec2(-1,1));
  vec3 e=vec3(-1.,0.,1.),gx=exp(-1.1*(e-g.x)*(e-g.x)),gy=exp(-1.1*(e-g.y)*(e-g.y));
  gx/=gx.x+gx.y+gx.z;gy/=gy.x+gy.y+gy.z;
  vec3 media=(k0.rgb*gx.y+ka.rgb*gx.z+kb.rgb*gx.x)*gy.y+(kc.rgb*gx.y+k1.rgb*gx.z+k4.rgb*gx.x)*gy.z+(kd.rgb*gx.y+k3.rgb*gx.z+k2.rgb*gx.x)*gy.x;
  if(!sirve)m=media;
  else{
   vec3 cl=min(lo,min(min(k1.rgb,k2.rgb),min(k3.rgb,k4.rgb))),cu=max(hi,max(max(k1.rgb,k2.rgb),max(k3.rgb,k4.rgb)));
   vec3 antes=reposo>.99?h.rgb:nitido(fue);
   if(actor&&!mio){
    // Gente y veh\xEDculos se mueven por su cuenta: su memoria no es detalle.
    lo=.5*(lo+cl);hi=.5*(hi+cu);
    vec3 r=hi-lo,cabe=clamp(antes,lo-.006-.04*r,hi+.006+.04*r);
    // Una placa o un rin cambian de sitio dentro del mismo carro: si la memoria
    // trae puro el color contrario, no es de este punto.
    float puro=dot(abs(antes-m),luma)/max(.004,dot(r,luma));
    float fiel=(1.-.9*smoothstep(.9,.98,puro)*smoothstep(.03,.08,dot(r,luma)))*(1.-.95*smoothstep(.012,.1,dot(abs(antes-cabe),luma)))*(1.-.97*smoothstep(.0035,.0065,abs(h.a-codigoZ(q.w))));
    m=mix(mix(media,m,smoothstep(.3,.8,fiel)),cabe,peso*fiel);
   }else{
    vec2 o=1.15*pasoHist;
    vec3 mediaH=.28*h.rgb+.18*(antesEn(fue+o).rgb+antesEn(fue-o).rgb+antesEn(fue+vec2(o.x,-o.y)).rgb+antesEn(fue+vec2(-o.x,o.y)).rgb);
    vec3 r=cu-cl;
    // Lo que un carro destapa trae la profundidad del carro: ah\xED, y s\xF3lo ah\xED,
    // exigir m\xE1s. Un cable tambi\xE9n alterna de plano, pero su promedio no cambia.
    float cerca=min(pz,min(min(zEn(yo+1),zEn(yo-1)),min(zEn(yo+ivec2(1,-1)),zEn(yo+ivec2(-1,1)))));
    float destapa=smoothstep(.003,.008,codigoZ(cerca*(q.w/pz))-h.a);
    float tol=mix(.02+.34*min(dot(r,luma),.5),.004+.03*dot(r,luma),destapa),firme=1.-smoothstep(tol,2.4*tol,dot(abs(media-mediaH),luma));
    m=mix(mix(media,m,firme),clamp(antes,cl-.012-.12*r,cu+.012+.12*r),peso*firme);
   }
  }
 }
 // El hist\xF3rico guarda 8 bits: un ruido de medio nivel evita escalones fijos.
 m+=(hash(gl_FragCoord.xy+vuelta*vec2(5.588,3.714))-.5)*(1./255.);
 gl_FragColor=vec4(m,codigoZ(pz));
}`;
