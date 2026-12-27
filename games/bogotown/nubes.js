const se=1020,ne=560,ce=4600,ie=.58,O=`
 uniform sampler2D campoNubes;
 uniform vec4 derivaNubes;
 const float baseNubes=1020.;
 const float escalaNubes=1./4600.;
`;export const uniformesNubes={campoNubes:{value:null},derivaNubes:{value:null}},sombraNubesGLSL=O+`
 float pasoSolar(vec3 p){
  vec2 uv=p.xz*escalaNubes+derivaNubes.xy+(baseNubes-p.y)*derivaNubes.zw;
  // La segunda lectura, tres veces m\xE1s ancha, junta las nubes en bancos.
  float densidad=textureLod(campoNubes,uv,0.).r+.5*(textureLod(campoNubes,uv*(1./3.),0.).g-.5);
  return 1.-.74*smoothstep(${(.58+.01).toFixed(3)},${(.58+.15).toFixed(3)},densidad);
 }
`;const U=`
 vec2 aMapa(vec3 d){
  float s=abs(d.x)+abs(d.z)+d.y;
  vec2 p=d.xz/s;
  float l=abs(p.x)+abs(p.y);
  p*=l>1e-4?(1.-pow(max(0.,1.-l),.7))/l:.7;
  return .5+.5*vec2(p.x+p.y,p.x-p.y);
 }
 vec3 deMapa(vec2 uv){
  uv=uv*2.-1.;
  vec2 p=vec2(uv.x+uv.y,uv.x-uv.y)*.5;
  float l=min(1.,abs(p.x)+abs(p.y));
  float m=1.-pow(1.-l,1./.7);
  p*=l>1e-4?m/l:1./.7;
  return normalize(vec3(p.x,1.-m,p.y));
 }
`,oe=`
 uniform float capa;
 varying vec2 st;
 vec3 azar(vec3 p,float n){
  p=mod(p,n);
  p=fract(p*vec3(.1031,.1030,.0973)+.137*n);p+=dot(p,p.yxz+33.33);
  return fract((p.xxy+p.yxx)*p.zyx);
 }
 float celdas(vec3 p,float n){
  p*=n;vec3 i=floor(p),f=fract(p);float d=1.;
  for(int z=-1;z<=1;z++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
   vec3 o=vec3(x,y,z),q=o+azar(i+o,n)-f;d=min(d,dot(q,q));
  }
  return 1.-sqrt(d);
 }
 void main(){
  vec3 p=vec3(st,capa);
  gl_FragColor=vec4(celdas(p,4.)*.58+celdas(p,9.)*.28+celdas(p,18.)*.14,0.,0.,1.);
 }`,te=`
 uniform sampler2D campoNubes;
 varying vec2 st;
 vec4 pesos(float f){float g=1.-f;return vec4(g*g*g,4.-6.*f*f+3.*f*f*f,4.-6.*g*g+3.*g*g*g,f*f*f)/6.;}
 void main(){
  vec2 p=st*128.-.5,i=floor(p),f=p-i;
  vec4 a=pesos(f.x),b=pesos(f.y);
  vec3 c=vec3(0.);
  for(int y=0;y<4;y++)for(int x=0;x<4;x++)c+=a[x]*b[y]*textureLod(campoNubes,(i+vec2(x-1,y-1)+.5)/128.,0.).rgb;
  gl_FragColor=vec4(c,1.);
 }`,re=(e,w)=>O+U+`
 uniform highp sampler3D ruidoNubes;
 uniform highp sampler2D masaNubes;
 uniform vec3 centro,sol;
 uniform vec2 fase;
 uniform float grano;
 varying vec2 st;
 const float techo=baseNubes+560.;
 // Positivo dentro de la nube. La masa del campo levanta la c\xFApula: donde
 // hay m\xE1s, la nube es m\xE1s alta. La base queda casi plana. rasgo guarda el
 // relieve fino, que despu\xE9s muerde s\xF3lo el borde.
 float rasgo=0.,grieta=.5;
 float cuerpo(vec3 p,float detalle){
  float alto=(p.y-baseNubes)*(1./560.);
  if(alto<0.||alto>1.)return -1.;
  vec2 uv=p.xz*escalaNubes+fase;
  float ancha=textureLod(masaNubes,uv*(1./3.),0.).g;
  float m=clamp((textureLod(masaNubes,uv,0.).r+.5*(ancha-.5)-${.58})*(1./.32),-1.,1.);
  // C\xFApula: sube pronto desde el borde y se aplana hacia el centro.
  m=m>0.?m*(2.-m):m*1.6;
  float f=m-.06-alto*alto*(1.05+1.9*(1.-ancha));
  if(f<-.34||detalle<.5)return f;
  // Enteros por periodo: el viento da la vuelta sin saltos.
  vec3 q=vec3(uv.x*8.,p.y*(8./4600.),uv.y*8.);
  float ancho=textureLod(ruidoNubes,q,0.).r-.60;
  // Fuera de la masa el ruido s\xF3lo quita: no deja piedritas sueltas.
  float dentro=smoothstep(-.05,.35,m);
  f+=(ancho>0.?ancho*dentro:ancho)*(.72+.44*smoothstep(0.,.16,alto))-(1.-smoothstep(0.,.16,alto))*(.12-.9*ancho);
  if(detalle>1.5&&f>-.12){
   // Jirones: el ruido fino se lee torcido por el ancho.
   vec3 g=q.zxy*4.+vec3(1.7,-1.1,1.4)*ancho+.31;
   float fino=textureLod(ruidoNubes,g,0.).r;
   float hilo=textureLod(ruidoNubes,g.yzx*3.+.8*fino,0.).r;
   rasgo=fino*.62+hilo*.38;
   grieta=clamp(.5+1.4*(fino-.60)+.9*ancho,0.,1.);
   f+=((fino-.58)*.62+(hilo-.58)*.22)*dentro;
  }else rasgo=.60;
  return f;
 }
 // El borde se deshace a lo largo de unos 60 a 120 m: rampa larga y ruido
 // que resta m\xE1s cuanto menos densa es la nube.
 float densidad(float f,float alto){
  float d=smoothstep(-.02,.52,f);
  d=clamp((d-(1.-rasgo)*1.25*(1.-d))/(1.-.42*(1.-d)),0.,1.);
  return d*sqrt(d)*(.22+.78*smoothstep(0.,.20,alto));
 }
 float fase1(float mu,float g){float k=1.+g*g-2.*g*mu;return (1.-g*g)/(12.566371*k*sqrt(k));}
 void main(){
  vec3 r=deMapa(st);
  float baja=max(r.y,.018);
  float t=max(0.,(baseNubes-centro.y)/baja),fin=(techo-centro.y)/baja;
  float limite=34000.;
  if(t>limite){gl_FragColor=vec4(0.);return;}
  fin=min(fin,limite+4000.);
  float mu=dot(r,sol);
  // Tres \xF3rdenes de dispersi\xF3n: cada uno penetra m\xE1s y pierde direcci\xF3n.
  vec3 fases=vec3(mix(fase1(mu,.82),fase1(mu,-.18),.42),.55*mix(fase1(mu,.50),fase1(mu,-.1),.5),.42*.0796);
  float grueso=max(30.,(fin-t)/60.),T=1.,S=0.,A=0.;
  // Tramado fijo del mapa: rompe las capas sin que el ruido camine.
  vec3 q=fract(gl_FragCoord.xyx*.1031);q+=dot(q,q.yzx+33.33);
  float azar=fract((q.x+q.y)*q.z+grano);
  float lejos=t,fuera=t;
  bool entrando=true;
  t+=grueso*azar;
  for(int i=0;i<${e};i++){
   if(t>fin||T<.012)break;
   vec3 p=vec3(centro.x+r.x*t,centro.y+baja*t,centro.z+r.z*t);
   float f=cuerpo(p,t<9000.?2.:1.);
   float fino=max(9.,t*.0038);
   if(f<=-.02){fuera=t;entrando=true;t+=f<-.40?grueso:max(fino,min(grueso,-f*105.));continue;}
   if(entrando){
    // Afinar el borde de entrada: con pasos largos saldr\xEDa en capas.
    entrando=false;
    float a=fuera,b=t;
    for(int k=0;k<4;k++){float m=.5*(a+b);if(cuerpo(centro+r*vec3(m,m*baja/max(r.y,1e-4),m),2.)>-.02)b=m;else a=m;}
    t=b+fino*(.45+.1*azar);
    p=vec3(centro.x+r.x*t,centro.y+baja*t,centro.z+r.z*t);
    f=max(-.019,cuerpo(p,2.));
   }
   float alto=clamp((p.y-baseNubes)*(1./560.),0.,1.),d=densidad(f,alto);
   // El tramo hacia el sol cambia con cada paso, no con cada texel: promedia
   // los escalones sin dejar grano.
   float tau=0.,s=0.,hueco=grieta,vario=11.+9.*fract(float(i)*.618);
   if(d<.004){t+=fino;continue;}
   for(int j=0;j<${w};j++){
    float ds=vario*pow(1.8,float(j));
    vec3 l=p+sol*(s+.5*ds);s+=ds;
    float g=cuerpo(l,j<4?2.:1.);
    if(g>-.02)tau+=densidad(g,1.)*ds;
   }
   tau*=.030;
   // Lo que tapa el cielo por encima: da volumen tambi\xE9n a la sombra.
   float techoN=0.;
   float g1=cuerpo(p+vec3(0.,45.,0.),1.),g2=cuerpo(p+vec3(20.,150.,-15.),1.);
   techoN=(densidad(g1,1.)*70.+densidad(g2,1.)*150.)*.034;
   // Dispersi\xF3n m\xFAltiple por octavas (Wrenninge): cada orden aten\xFAa la mitad
   // o menos y se vuelve m\xE1s parejo. El polvo oscurece los bordes de cara.
   vec4 orden=exp(-tau*vec4(1.,.42,.15,.045));
   float polvo=mix(1.,1.-.62*exp(-(tau+techoN)*1.6-3.*d),clamp(.75-.5*mu,0.,1.));
   float luz=(dot(orden.xyz,fases)+orden.w*.016)*polvo*(.76+.40*hueco);
   float cielo=((.20+.80*exp(-.42*techoN))*(.42+.58*smoothstep(0.,.8,alto))+.10*(1.-alto))*(.74+.42*hueco);
   float sigma=.045*d,queda=exp(-sigma*fino),toma=T*(1.-queda);
   S+=toma*luz;A+=toma*cielo;
   lejos=mix(lejos,t,toma/(1.-T*queda+1e-4));
   T*=queda;t+=fino;
  }
  // Lo que queda por debajo del corte es opaco: el disco no lo cruza.
  float alfa=min(1.,(1.-T)*(1./.985));
  // El aire borra las nubes del horizonte y las lleva al color del cielo.
  float claro=exp(-lejos*(1./15500.))*smoothstep(.012,.075,r.y);
  gl_FragColor=vec4(sqrt(clamp(S*claro*1.6,0.,1.)),A*claro,0.,alfa*claro);
 }`;export const radioSolar=.0105;const H=U+`
 uniform sampler2D mapaA,mapaB;
 uniform vec4 marcoA,marcoB;
 uniform float relevo;
 uniform vec3 sol,luzDisco,solNube,cieloNube;
 vec4 mapaNubes(sampler2D mapa,vec4 marco,vec3 r){
  // Punto del rayo a media nube, visto desde donde se calcul\xF3 el mapa.
  float alto=max(80.,1190.-cameraPosition.y);
  vec3 d=vec3(cameraPosition.xz-marco.xy+r.xz*(alto/max(r.y,.004)),marco.z).xzy;
  return textureLod(mapa,aMapa(normalize(d)),0.);
 }
 // alSol: qu\xE9 parte del disco deja pasar la nube.
 vec3 conNubes(vec3 fondo,vec3 r,float hay,float cerca,out float alSol){
  alSol=1.;
  if(hay<=0.)return fondo;
  vec4 a=mapaNubes(mapaA,marcoA,r),b=mapaNubes(mapaB,marcoB,r);
  a.r*=a.r;b.r*=b.r;
  // Delante del sol la nube se adelgaza: se ve arder a trav\xE9s de ella.
  vec4 n=mix(a,b,relevo)*hay*mix(.22,1.,smoothstep(.015,.13,cerca));
  // El aire aclara las nubes lejanas pero no las hace transparentes al sol.
  float paso=1.-n.a;
  alSol=paso*paso;
  return fondo*paso+solNube*n.r*(1./1.6)+cieloNube*n.g;
 }
 vec3 cubrir(vec3 fondo,vec3 disco,vec3 r,float hay,float cuerda){
  float alSol;
  vec3 c=conNubes(fondo,r,hay,cuerda,alSol);
  return c+disco*alSol;
 }
`,le=H+`
 uniform samplerCube lejano;
 varying vec3 rumbo;
 void main(){
  vec3 r=normalize(rumbo);
  vec3 cielo=textureLod(lejano,r,0.).rgb;
  // Con el lente ancho del juego el disco real apenas ocupa cuatro p\xEDxeles.
  float cuerda=length(r-sol),ancho=fwidth(cuerda);
  vec3 disco=luzDisco*((1.-smoothstep(${radioSolar}-ancho,${radioSolar}+ancho,cuerda))+.055/(1.+2200.*cuerda*cuerda));
  float alSol;
  vec3 c=conNubes(cielo,r,smoothstep(.004,.02,r.y),cuerda,alSol);
  // Alrededor del sol el cielo no llega a blanco: as\xED el disco se recorta.
  float l=max(c.r,max(c.g,c.b)),junto=1.-smoothstep(.02,.42,cuerda);
  c*=mix(1.,min(1.,.52/max(l,.001)),junto);
  gl_FragColor=vec4(c+disco*alSol,1.);
 }
`,_=`varying vec2 st;
void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`;export function prepararNubes(e,w,S,L,N=!1,l=null,k=(q,v)=>v()){const q=new e.Vector4;uniformesNubes.campoNubes.value=S,uniformesNubes.derivaNubes.value=q;const v={campoNubes:uniformesNubes.campoNubes,derivaNubes:uniformesNubes.derivaNubes},b=N?512:1280,g=8,M=N?32:16,y=g*M,n=l?[0,1,2].map(a=>{const o=new e.WebGLRenderTarget(b,b,{type:e.UnsignedByteType,depthBuffer:!1,generateMipmaps:!1,minFilter:e.LinearFilter,magFilter:e.LinearFilter});return o.texture.name="Nubes "+a,{rt:o,marco:new e.Vector4,viento:new e.Vector2}}):[],c={mapaA:{value:null},mapaB:{value:null},marcoA:{value:new e.Vector4},marcoB:{value:new e.Vector4},relevo:{value:1},sol:L.sol,luzDisco:{value:new e.Vector3},solNube:{value:new e.Vector3},cieloNube:{value:new e.Vector3}},J=new e.ShaderMaterial({uniforms:{...v,...c,lejano:{value:w}},side:e.BackSide,depthWrite:!1,vertexShader:`varying vec3 rumbo;
  void main(){
   rumbo=position;
   gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;
   // El fondo es 1 en la profundidad corriente y 0 en la invertida (profundidad.js).
   if(projectionMatrix[2][2]>-.5)gl_Position.z=0.;
  }`,fragmentShader:le}),z=new e.Mesh(new e.BoxGeometry(2,2,2),J);z.frustumCulled=!1,z.renderOrder=1e4;const r={x:0,y:2,z:300};z.onBeforeRender=(a,o,t)=>{const s=t.matrixWorld.elements;r.x=s[12],r.y=s[13],r.z=s[14]};const i=new e.Vector2,j=new e.Vector2(1.62,2.38);let F,I=0,m=0,K=0,u=null;const A=new e.Vector2(NaN,NaN);let R=-1;l?.domElement?.addEventListener?.("webglcontextlost",()=>{R=-1});function E(){const a=L.sol.value;q.set((j.x+i.x/4600)%3,(j.y+i.y/4600)%3,a.x/(Math.max(.01,a.y)*4600),a.z/(Math.max(.01,a.y)*4600))}function Q(){const a=new e.Scene,o=new e.OrthographicCamera(-1,1,1,-1,0,2),t=new e.PlaneGeometry(2,2);a.matrixAutoUpdate=o.matrixAutoUpdate=!1;const s=new e.ShaderMaterial({vertexShader:_,fragmentShader:oe,uniforms:{capa:{value:0}},depthTest:!1,depthWrite:!1}),p=64,f=new e.WebGL3DRenderTarget(p,p,p,{format:e.RedFormat,type:e.UnsignedByteType,depthBuffer:!1,generateMipmaps:!1});Object.assign(f.texture,{minFilter:e.LinearFilter,magFilter:e.LinearFilter,wrapS:e.RepeatWrapping,wrapT:e.RepeatWrapping,wrapR:e.RepeatWrapping,name:"Relieve de nubes"});const h=new e.WebGLRenderTarget(512,512,{format:e.RGBAFormat,type:e.HalfFloatType,depthBuffer:!1,generateMipmaps:!1,minFilter:e.LinearFilter,magFilter:e.LinearFilter,wrapS:e.RepeatWrapping,wrapT:e.RepeatWrapping});h.texture.name="Masa de nubes";const D=new e.ShaderMaterial({vertexShader:_,fragmentShader:te,uniforms:{campoNubes:v.campoNubes},depthTest:!1,depthWrite:!1}),d=new e.ShaderMaterial({vertexShader:_,fragmentShader:re(N?64:150,N?4:7),depthTest:!1,depthWrite:!1,uniforms:{...v,ruidoNubes:{value:f.texture},masaNubes:{value:h.texture},sol:L.sol,centro:{value:new e.Vector3},fase:{value:new e.Vector2},grano:{value:0}}}),W=new e.Mesh(t,d);W.frustumCulled=!1,a.add(W);function $(x,ee,ae){W.material=ae,l.setRenderTarget(x,ee),l.render(a,o)}function T(){$(h,0,D);for(let x=0;x<p;x++)s.uniforms.capa.value=(x+.5)/p,$(f,x,s)}return{mapa:d,dibujar:$,hornearRuido:T}}function C(a){const o=u.mapa.uniforms;a.marco.set(r.x,r.z,1190-r.y,0),a.viento.copy(i),o.centro.value.set(r.x,r.y,r.z),o.fase.value.set((j.x+i.x/4600)%3,(j.y+i.y/4600)%3),o.grano.value=.5*(K++%2)}function G(a,o,t){const s=a.rt,p=l.getRenderTarget(),f=l.getActiveCubeFace(),h=l.getActiveMipmapLevel(),D=l.autoClear;l.autoClear=!1;try{if(o===0&&t===y)s.scissorTest=!1,u.dibujar(s,0,u.mapa);else for(let d=o;d<t;d++)s.scissorTest=!0,s.scissor.set(d%g*b/g,Math.floor(d/g)*b/M,b/g,b/M),u.dibujar(s,0,u.mapa)}finally{l.autoClear=D,l.setRenderTarget(p,f,h)}}function B(){const[a,o]=n;c.mapaA.value=a.rt.texture,c.mapaB.value=o.rt.texture;for(const[t,s]of[[a,"marcoA"],[o,"marcoB"]])c[s].value.set(t.marco.x-(i.x-t.viento.x),t.marco.y-(i.y-t.viento.y),t.marco.z,0);c.relevo.value=m/y}function P(){l&&(E(),k(l,()=>{if(u||(u=Q()),R!==S.version){const a=l.getRenderTarget(),o=l.getActiveCubeFace(),t=l.getActiveMipmapLevel();try{u.hornearRuido(),R=S.version}finally{l.setRenderTarget(a,o,t)}}for(const a of[n[0],n[1]])C(a),G(a,0,y);C(n[2])}),m=0,B())}function X(a){const o=F===void 0?0:Math.min(100,Math.max(0,a-F))*.001;if(F=a,i.x+=7.1*o,i.y-=3.4*o,E(),!u)return;const t=n[1].marco,s=Math.hypot(r.x-t.x,r.z-t.y),p=Math.hypot(r.x-A.x,r.z-A.y);if(A.set(r.x,r.z),!(p<=90)&&s>420||s>1200){P();return}if(I++&1){B();return}const f=Math.min(y,m+(s>240?2:1));k(l,()=>G(n[2],m,f)),m=f,m===y&&(n.push(n.shift()),m=0,C(n[2])),B()}function Y(a,o=1){const t=new e.Vector3(...a.colorSol);c.luzDisco.value.copy(t).multiplyScalar(24*o/Math.max(t.x,t.y,t.z)),c.solNube.value.copy(t).lerp(new e.Vector3(1,1,1),.22).multiplyScalar(a.sol*2.7*o),c.cieloNube.value.fromArray(a.colorCielo).multiplyScalar(a.cielo*.6).add(new e.Vector3(...a.colorSol).multiplyScalar(a.sol*.012)).multiplyScalar(.07+.93*o)}function Z(a){Object.assign(a.uniforms,v),a.fragmentShader=sombraNubesGLSL+a.fragmentShader.replace("directLight.color*=solCalle;","directLight.color*=solCalle>0.?solCalle*pasoSolar(vW):0.;")}const V={value:new e.Vector3};return{cielo:z,avanzar:X,instalar:Z,iluminar:Y,rehacer(){V.value.set(r.x,r.y,r.z),P()},mirarDesde(){V.value.set(r.x,r.y,r.z)},uniformes:{...c,ojoFijo:V},cubrirGLSL:`uniform vec3 ojoFijo;
`+H.replaceAll("cameraPosition","ojoFijo")}}
