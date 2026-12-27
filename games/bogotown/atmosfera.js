const t=new URLSearchParams(globalThis.location?.search);export const cieloViejo=t.get("cielo")==="viejo";const i=.4,o=Number(t.get("bruma")?.trim()||i),c=o>=0&&o<=3?o:i;export const uniformesAire={aireCielo:{value:null},aireDatos:{value:null},solEnAire:{value:1}},luzAire={solAire:{value:null},cieloAire:{value:null},rumboSol:{value:null},brumaAire:{value:null},aireEnMaterial:{value:1}};export function prepararAire(e){uniformesAire.aireDatos.value??=new e.Vector4(-.889,.458,0,1);for(const a of["solAire","cieloAire","rumboSol","brumaAire"])luzAire[a].value??=new e.Vector3(0,1,0)}export function iluminarAire(e,a){luzAire.solAire.value.fromArray(e.colorSol).multiplyScalar(e.sol),luzAire.cieloAire.value.fromArray(e.colorCielo).multiplyScalar(e.cielo),luzAire.rumboSol.value.copy(a),luzAire.brumaAire.value.fromArray(e.bruma).multiplyScalar(.72),uniformesAire.aireDatos.value.z=e.tarde}const s=`
 uniform samplerCube aireCielo;
 uniform float solEnAire;
 uniform vec4 aireDatos;
 vec3 aplicarAire(vec3 color,vec3 dir,float metros){
  // Columna exacta de una capa de bruma que se adelgaza cada 420 m.
  float q=dir.y*metros*(1./420.);
  float capa=exp(-max(ojoMundo.y,-80.)*(1./420.))*(abs(q)>.004?(1.-exp(-q))/q:1.-.5*q);
  float poniente=max(0.,dot(dir.xz,aireDatos.xy));
  // La bruma baja cierra lo plano antes de donde deja de dibujarse. Los cerros
  // salen por encima: desde El Dorado se ven a 13 km, azulados.
  // Hasta 3 km nada cambia, y a los 24 se acaba el relieve. Desde lo alto tampoco
  // cambia: se ver\xEDa el vac\xEDo entre lo plano y los cerros del otro lado.
  vec3 tau=metros*aireDatos.w*(vec3(.000010,.000019,.000035)
   +vec3(.000046,.000050,.000055)*${c.toFixed(3)}*capa*(1.+.9*poniente+.35*aireDatos.z))
   +aireDatos.w*(max(0.,metros-7000.)*vec3(.00010,.00016,.00026)+max(0.,metros-8200.)*.0016);
  if(metros>3000.&&ojoMundo.y<240.){
   float monte=smoothstep(6.,46.,ojoMundo.y+dir.y*metros)*smoothstep(3000.,6000.,metros)*(1.-smoothstep(110.,240.,ojoMundo.y));
   tau=mix(tau,metros*aireDatos.w*(vec3(.000005,.0000095,.0000175)+vec3(.000023,.000025,.0000275)*capa)+aireDatos.w*max(0.,metros-15500.)*.00028,monte);
  }
  vec3 paso=exp(-tau);
  // El color del aire es el del cielo en ese mismo rumbo, a mip grueso: a
  // distancia infinita la ciudad termina exactamente en el horizonte.
  vec3 velo=textureLod(aireCielo,vec3(dir.x,max(dir.y,0.)+.045,dir.z),5.).rgb;
  // A la sombra del cerro, el aire de ese lado tampoco recibe sol.
  velo*=1.-.8*(1.-solEnAire)*smoothstep(.1,.9,dot(dir,solMundo));
  return color*paso+velo*(1.-paso);
 }`,n=`
 uniform vec4 aireDatos;
 vec3 aplicarAire(vec3 c,vec3 dir,float metros){
  float frente=smoothstep(.55,1.,dot(dir,solMundo)),aire=frente*smoothstep(38.,410.,metros);
  c*=mix(vec3(1.),mix(vec3(1.05,1.01,.96),vec3(1.24,.89,.69),aireDatos.z),aire);
  return c+aire*frente*mix(vec3(.035,.028,.019),vec3(.109,.044,.017),aireDatos.z);
 }`;export const aireGLSL=cieloViejo?n:s;let r=cieloViejo;export function apagarAire(){r=!0,uniformesAire.aireDatos.value&&(uniformesAire.aireDatos.value.w=0)}export function brumaEnAltura(e){r||(uniformesAire.aireDatos.value.w=1+.75*(1-Math.exp(-Math.max(0,e-10)/190)))}const u=()=>{};export function airePorPost(e){const a=e.fog;if(r||!a)return u;const l=a.density;return a.density=0,luzAire.aireEnMaterial.value=0,()=>{a.density=l,luzAire.aireEnMaterial.value=1}}export const aireSimpleGLSL=`
 uniform vec3 solAire,cieloAire,rumboSol,brumaAire;
 uniform float aireEnMaterial;
 vec3 aireSimple(vec3 c,float d){
  vec3 paso=exp(-d*aireEnMaterial*vec3(.000085,.000110,.000160));
  return c*paso+brumaAire*(1.-paso);
 }`,dispersionGLSL=`
 const float radioT=6371000.,cota=2600.,techoAire=62000.;
 const vec3 betaR=vec3(5.802e-6,13.558e-6,33.1e-6),betaO=vec3(.65e-6,1.881e-6,.085e-6);
 vec3 capasAire(float h){
  return vec3(exp(-h/8000.),exp(-(h-cota)/950.),max(0.,1.-abs(h-25000.)/15000.));
 }
 float salidaAire(vec3 o,vec3 d){
  float b=dot(o,d),r=radioT+techoAire;
  return -b+sqrt(max(0.,b*b-dot(o,o)+r*r));
 }
 vec3 extincion(vec3 c,float turbio){return betaR*c.x+vec3(turbio*1.1)*c.y+betaO*c.z;}
 vec3 pasoAire(vec3 o,vec3 d,float turbio){
  float fin=salidaAire(o,d);
  vec3 t=vec3(0.);
  for(int i=0;i<8;i++){
   float a=(float(i)+.5)/8.,s=a*a*fin,ds=2.*a*fin/8.;
   t+=extincion(capasAire(length(o+d*s)-radioT),turbio)*ds;
  }
  return exp(-t);
 }
 float faseMie(float mu,float g){
  float k=1.+g*g-2.*g*mu;
  return (1.-g*g)/(12.566371*k*sqrt(k));
 }
 // s: direcci\xF3n real del sol. sColor: la que ti\xF1e la luz, m\xE1s baja de tarde.
 vec3 cieloDespejado(vec3 r,vec3 s,vec3 sColor,float turbio){
  vec3 o=vec3(0.,radioT+cota+40.,0.);
  float fin=salidaAire(o,r),mu=dot(r,s);
  float faseR=.0596831*(1.+mu*mu);
  float faseM=mix(faseMie(mu,.80),faseMie(mu,.38),.45);
  vec3 tau=vec3(0.),luz=vec3(0.);
  for(int i=0;i<36;i++){
   float a=(float(i)+.5)/36.,t=a*a*fin,dt=2.*a*fin/36.;
   vec3 p=o+r*t,c=capasAire(length(p)-radioT);
   vec3 local=extincion(c,turbio)*dt;
   vec3 sol=pasoAire(p,sColor,turbio),visto=exp(-tau-.5*local);
   vec3 dR=betaR*c.x,dM=vec3(turbio)*c.y;
   luz+=visto*sol*(dR*(faseR+.042)+dM*(faseM+.045))*dt;
   tau+=local;
  }
  return luz;
 }`;
