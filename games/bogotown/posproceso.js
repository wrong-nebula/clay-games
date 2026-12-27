import*as a from"./three.module.min.js";import{uniformsLejana as Y,solLejanoGLSL as he}from"./sombraLejana.js";import{propioGLSL as ge}from"./propio.js";import{uniformesAire as be}from"./atmosfera.js";import{cota as ze}from"./soloProfundidad.js";const we="void main(){gl_Position=vec4(position.xy,0.,1.);}",Se=`
 uniform sampler2D origen;
 uniform vec4 util;
 vec4 leer(vec2 p){return textureLod(origen,min(p*util.xy,util.zw),0.);}`;export const composicionGLSL=`
 uniform sampler2D oclusionTex,lucesTex;
 uniform vec4 utilLuces,utilOclusion;
 uniform int paso;
 uniform ivec2 ultimo;
 vec3 factorLuz(vec2 px,float z){
  // Una lectura bilineal basta si los texeles que rodean al p\xEDxel est\xE1n en su
  // mismo plano. Si no, los cuatro por separado, pesados por cercan\xEDa en
  // pantalla y en profundidad para no cruzar siluetas.
  vec2 q=(px-.5-float(paso/2))/float(paso);
  vec4 junto=textureLod(oclusionTex,min((q+.5)*utilOclusion.xy,utilOclusion.zw),0.);
  if(abs(junto.a-z)<.006*z)return junto.rgb;
  vec2 b=floor(q),f=q-b;
  ivec2 i=ivec2(b);
  vec4 A=texelFetch(oclusionTex,clamp(i,ivec2(0),ultimo),0);
  vec4 B=texelFetch(oclusionTex,clamp(i+ivec2(1,0),ivec2(0),ultimo),0);
  vec4 C=texelFetch(oclusionTex,clamp(i+ivec2(0,1),ivec2(0),ultimo),0);
  vec4 D=texelFetch(oclusionTex,clamp(i+1,ivec2(0),ultimo),0);
  vec4 w=vec4((1.-f.x)*(1.-f.y),f.x*(1.-f.y),(1.-f.x)*f.y,f.x*f.y)+.02;
  vec4 d=abs(vec4(A.a,B.a,C.a,D.a)-z)/z;
  w/=.004+d;
  // Sin ning\xFAn texel del mismo plano (un cable, o algo que se movi\xF3 desde el
  // cuadro que calcul\xF3 la oclusi\xF3n) es mejor no oscurecer que inventar.
  float cerca=min(min(d.x,d.y),min(d.z,d.w));
  return mix((A.rgb*w.x+B.rgb*w.y+C.rgb*w.z+D.rgb*w.w)/dot(w,vec4(1.)),vec3(1.),smoothstep(.03,.12,cerca));
 }
 vec3 luces(vec2 uv){return textureLod(lucesTex,min(uv*utilLuces.xy,utilLuces.zw),0.).rgb;}`;const ue=`
 #include <packing>
 uniform sampler2D mapaSol;
 uniform mat4 vistaASol,vistaAMundo;
 uniform float haySol;
 uniform vec3 solVista;
 ${he}
 // x: al sol, y: confianza (0 fuera de los mapas). q en el mapa cercano,
 // m en el mundo.
 vec2 alSol(vec3 q,vec3 m){
  vec2 b=abs(q.xy-.5);
  float dentro=haySol*(1.-smoothstep(.43,.49,max(b.x,b.y)));
  vec2 r=vec2(0.);
  if(dentro>0.)r=vec2(step(q.z,unpackRGBAToDepth(textureLod(mapaSol,q.xy,0.))),dentro);
  if(dentro<1.&&ajusteLejano.x>.5)r=vec2(mix(solLejano(m),r.x,dentro),1.);
  return r;
 }`,Le=`
 uniform sampler2D frameTex,depthTex;
 uniform vec2 stepUV,frustum,distances,muestra;
 uniform vec3 arriba,luzCielo,luzSuelo,luzSol;
 uniform int paso;
 uniform ivec2 limite,ultimo;
 uniform float fase,fuerza,rebote,radio;
 ${ue}
 const vec3 luma=vec3(.2126,.7152,.0722);
 vec3 ojo(ivec2 p,float z){return vec3(((vec2(p)+.5)*stepUV*2.-1.+muestra)*frustum,1.)*z;}
 vec3 fino(ivec2 p){
  p=clamp(p,ivec2(0),limite);
  float d=texelFetch(depthTex,p,0).r;
  return ojo(p,distances.x*distances.y/(distances.y-d*(distances.y-distances.x)));
 }
 // Una farola o un destello no alumbran el suelo como si fueran un muro claro.
 vec3 rebotable(vec3 c){return c*min(1.,.75/max(.75,dot(c,luma)));}
 float cuenta(uint v){
  v-=(v>>1u)&0x55555555u;
  v=(v&0x33333333u)+((v>>2u)&0x33333333u);
  return float((((v+(v>>4u))&0x0F0F0F0Fu)*0x01010101u)>>24u);
 }
 void main(){
  ivec2 yo=ivec2(gl_FragCoord.xy),c0=min(yo*paso+paso/2,limite);
  vec3 p=fino(c0);
  float cerca=1.-smoothstep(170.,340.,p.z);
  if(cerca<=0.){gl_FragColor=vec4(1.,1.,1.,p.z);return;}
  // Normal con el vecino m\xE1s parecido de cada eje, a resoluci\xF3n completa.
  vec3 hu=fino(c0+ivec2(1,0))-p,hd=p-fino(c0-ivec2(1,0)),vu=fino(c0+ivec2(0,1))-p,vd=p-fino(c0-ivec2(0,1));
  vec3 n=cross(abs(vu.z)<abs(vd.z)?vu:vd,abs(hu.z)<abs(hd.z)?hu:hd);
  n*=inversesqrt(max(1.e-26,dot(n,n)));
  if(dot(n,p)>0.)n=-n;
  vec3 V=-normalize(p);
  vec3 base=p+(n+V)*(.0012*p.z+.007);
  // Radio en texeles reducidos. De cerca se limita para no saltar la cach\xE9.
  float px=1./(2.*frustum.y*stepUV.y*float(paso)*p.z);
  // A pocos metros el radio completo rodea a una persona con un cerco de dos pasos.
  float alcance=clamp(radio*mix(.3,1.,smoothstep(4.,20.,p.z))*px,3.,float(ultimo.y)*.17);
  float grosor=.55+.012*p.z;
  // Nueve fases ordenadas: la limpieza de 3\xD73 las promedia completas.
  ivec2 m=yo%3;
  float orden=float((m.x*4+m.y*7)%9),otro=float((m.x*2+m.y*3+1)%9);
  float giro=(orden/9.+fase)*PI/float(CORTES),corre=fract(otro/9.+fase*7.31+.05);
  float visto=0.,pesos=0.;
  vec3 color=vec3(0.);
  for(int i=0;i<CORTES;i++){
   float phi=giro+float(i)*PI/float(CORTES);
   vec2 dir=vec2(cos(phi),sin(phi));
   vec3 lado=vec3(dir,0.);
   lado=normalize(lado-V*dot(lado,V));
   vec3 eje=cross(lado,V);
   vec3 plano=n-eje*dot(n,eje);
   float largo=length(plano)+1.e-5;
   float cn=dot(plano,V)/largo,sn=dot(plano,lado)/largo;
   uint tapado=0u;
   vec3 trae=vec3(0.);
   for(int s=0;s<2;s++){
    float signo=s==0?1.:-1.;
    for(int j=0;j<PASOS;j++){
     float t=(float(j)+corre)/float(PASOS);
     ivec2 q=yo+ivec2(floor(.5+dir*signo*(1.+alcance*t*t)));
     if(any(lessThan(q,ivec2(0)))||any(greaterThan(q,ultimo)))break;
     ivec2 donde=min(q*paso+paso/2,limite);
     vec3 v=fino(donde)-base,atras=v-V*grosor;
     vec2 co=vec2(dot(v,V)*inversesqrt(dot(v,v)+1.e-9),dot(atras,V)*inversesqrt(dot(atras,atras)+1.e-9));
     vec2 si=signo*sqrt(max(vec2(0.),1.-co*co));
     vec2 a=si*cn-co*sn,b=co*cn+si*sn;
     a=.5+.5*vec2(b.x<0.?signo:a.x,b.y<0.?signo:a.y);
     float desde=min(a.x,a.y),hasta=max(a.x,a.y);
     uint ancho=uint((hasta-desde)*32.+.5);
     if(ancho==0u)continue;
     uint sectores=(ancho>=32u?0xFFFFFFFFu:((1u<<ancho)-1u))<<uint(min(31.,desde*32.));
     uint nuevos=sectores&~tapado;
     tapado|=sectores;
     if(nuevos!=0u)trae+=rebotable(texelFetch(frameTex,donde,0).rgb)*cuenta(nuevos);
    }
   }
   visto+=largo*(1.-cuenta(tapado)/32.);
   color+=trae*(largo/32.);
   pesos+=largo;
  }
  float ao=pow(clamp(visto/pesos,0.,1.),fuerza);
  // Pierde luz la parte que llega del cielo: en sombra la oclusi\xF3n se nota
  // entera y al sol queda un cuarto, lo justo para asentar un contacto.
  vec3 ambiente=mix(luzSuelo,luzCielo,.5+.5*dot(n,arriba));
  float directo=max(0.,dot(n,solVista));
  if(directo>0.){
   vec4 w=vec4(p.xy+n.xy*.06,-(p.z+n.z*.06),1.);
   vec2 s=alSol((vistaASol*w).xyz-vec3(0.,0.,.0006),(vistaAMundo*w).xyz);
   // Fuera de los mapas decide el brillo del propio p\xEDxel.
   directo*=s.y<1.?mix(smoothstep(.22,.75,dot(texelFetch(frameTex,c0,0).rgb,luma)),s.x,s.y):s.x;
  }
  float amb=dot(ambiente,luma);
  float parte=amb/(amb+dot(luzSol,luma)*directo);
  parte=mix(.22,1.,parte);
  vec3 f=vec3(ao)+rebote*PI*(color/pesos)/ambiente;
  gl_FragColor=vec4(mix(vec3(1.),min(f,vec3(2.)),parte*cerca),p.z);
 }`,je=`
 ${ge}
 uniform sampler2D cruda,previa;
 uniform vec4 utilPrevia;
 uniform vec2 stepUV,frustum;
 uniform mat4 anterior;
 uniform float valido,memoria;
 uniform int paso;
 uniform ivec2 ultimo;
 void main(){
  ivec2 yo=ivec2(gl_FragCoord.xy);
  vec4 c=texelFetch(cruda,yo,0);
  vec3 suma=vec3(0.),lo=c.rgb,hi=c.rgb;
  float pesos=0.;
  vec3 cuadrado=vec3(0.);
  for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){
   vec4 q=texelFetch(cruda,clamp(yo+ivec2(i,j),ivec2(0),ultimo),0);
   float w=max(0.,1.-abs(q.a-c.a)*(14./c.a))+.0001;
   suma+=q.rgb*w;cuadrado+=q.rgb*q.rgb*w;pesos+=w;
   if(w>.3){lo=min(lo,q.rgb);hi=max(hi,q.rgb);}
  }
  suma/=pesos;
  // Lo que se aparta de la media de los vecinos es de otro momento: el suelo
  // que un carro o una persona acaba de dejar no conserva su mancha.
  vec3 margen=.9*sqrt(max(vec3(0.),cuadrado/pesos-suma*suma))+.02;
  lo=max(lo,suma-margen);hi=min(hi,suma+margen);
  if(valido>.5){
   vec2 st=(vec2(yo*paso+paso/2)+.5)*stepUV;
   vec4 v=vec4(vec3((st*2.-1.)*frustum,-1.)*c.a,1.),q=anterior*v;
   // Alrededor del carro o la figura del jugador la oclusi\xF3n viaja con ellos:
   // all\xED el hist\xF3rico es fiable y promedia el ruido en vez de recortarlo.
   float viaja=0.;
   if(all(greaterThan(st,marcoPropio.xy))&&all(lessThan(st,marcoPropio.zw))&&all(lessThan(abs((cajaPropio*v).xyz),haloPropio))){q=anteriorHalo*v;viaja=1.;}
   vec2 uv=.5+.5*q.xy/q.w;
   if(q.w>0.&&all(lessThan(abs(uv-.5),vec2(.5)))){
    // Centro del texel reducido, no de la vista completa.
    vec2 r=(uv/stepUV-float(paso/2)-.5)/float(paso)+.5;
    vec4 h=textureLod(previa,clamp(r*utilPrevia.xy,.5*utilPrevia.xy,utilPrevia.zw),0.);
    float igual=1.-smoothstep(.02,.07,abs(h.a-q.w)/q.w);
    suma=mix(suma,clamp(h.rgb,lo-.1*viaja,hi+.1*viaja),mix(memoria,.9,viaja)*igual);
   }
  }
  gl_FragColor=vec4(suma,c.a);
 }`,qe=ee=>`
 layout(location=0) out highp vec4 nivel;
 layout(location=1) out highp vec4 haz;
 uniform sampler2D origen,depthTex;
 uniform vec4 util;
 uniform vec2 distances;
 uniform int paso;
 uniform ivec2 limite;
 vec4 leer(vec2 p){return min(textureLod(origen,min(p*util.xy,util.zw),0.),vec4(24.));}
 ${ee}
 uniform vec2 umbral;
 float peso(vec3 c){return 1./(1.+max(c.r,max(c.g,c.b)));}
 vec3 filtrar(vec3 c){
  float l=max(c.r,max(c.g,c.b));
  float s=clamp(l-umbral.x+umbral.y,0.,2.*umbral.y);
  return c*(max(s*s/(4.*umbral.y+1.e-4),l-umbral.x)/max(l,1.e-4));
 }
 void main(){
  vec2 p=gl_FragCoord.xy*2.;
  vec3 a=leer(p+vec2(-2.,2.)).rgb,b=leer(p+vec2(0.,2.)).rgb,c=leer(p+vec2(2.,2.)).rgb;
  vec3 d=leer(p+vec2(-2.,0.)).rgb,e=leer(p).rgb,f=leer(p+vec2(2.,0.)).rgb;
  vec3 g=leer(p+vec2(-2.,-2.)).rgb,h=leer(p+vec2(0.,-2.)).rgb,i=leer(p+vec2(2.,-2.)).rgb;
  vec3 j=leer(p+vec2(-1.,1.)).rgb,k=leer(p+vec2(1.,1.)).rgb,l=leer(p+vec2(-1.,-1.)).rgb,m=leer(p+vec2(1.,-1.)).rgb;
  vec3 A=(j+k+l+m)*.25,B=(a+b+d+e)*.25,C=(b+c+e+f)*.25,D=(d+e+g+h)*.25,E=(e+f+h+i)*.25;
  float pa=.5*peso(A),pb=.125*peso(B),pc=.125*peso(C),pd=.125*peso(D),pe=.125*peso(E);
  nivel=vec4(filtrar((A*pa+B*pb+C*pc+D*pd+E*pe)/(pa+pb+pc+pd+pe)),
   log2(clamp(dot(A,vec3(.2126,.7152,.0722)),.01,4.)));
  float z=texelFetch(depthTex,min(ivec2(p)*paso,limite),0).r;
  z=distances.x*distances.y/(distances.y-z*(distances.y-distances.x));
  // El cielo ya trae su propia luz dispersa.
  haz=vec4(haces(z)*(z>9000.?.3:1.),1.);
 }`,Te=`
 ${Se}
 void main(){
  vec2 p=gl_FragCoord.xy*4.;
  vec4 s=vec4(0.);
  for(int j=0;j<4;j++)for(int i=0;i<4;i++){
   vec2 o=vec2(i,j)*2.-3.;
   s+=leer(p+o)*exp(-.09*dot(o,o));
  }
  gl_FragColor=s/7.3853;
 }`,Fe=`
 uniform sampler2D n0,n1,n2,rayos;
 uniform vec4 u0,u1,u2;
 uniform vec3 pesos;
 uniform float hayRayos;
 vec3 leer(sampler2D t,vec4 u,vec2 p){return textureLod(t,min(p*u.xy,u.zw),0.).rgb;}
 vec3 suave(sampler2D t,vec4 u,vec2 p){
  p-=.5;
  vec2 b=floor(p),f=p-b,g=1.-f;
  vec2 w0=g*g*g/6.,w1=2./3.-.5*f*f*(2.-f),w3=f*f*f/6.,w2=1.-w0-w1-w3;
  vec2 a=w0+w1,c=w2+w3,x=b-.5+w1/a,y=b+1.5+w3/c;
  return (leer(t,u,x)*a.x+leer(t,u,vec2(y.x,x.y))*c.x)*a.y+(leer(t,u,vec2(x.x,y.y))*a.x+leer(t,u,y)*c.x)*c.y;
 }
 void main(){
  vec2 p=gl_FragCoord.xy;
  vec3 c=leer(n0,u0,p)*pesos.x+suave(n1,u1,p*.25)*pesos.y+suave(n2,u2,p*.0625)*pesos.z;
  if(hayRayos>.5)c+=.25*(leer(rayos,u0,p+1.5)+leer(rayos,u0,p+vec2(-.5,1.5))+leer(rayos,u0,p+vec2(1.5,-.5))+leer(rayos,u0,p-.5));
  gl_FragColor=vec4(c,1.);
 }`,Ve=`
 uniform vec2 pasoVista,frustum;
 uniform vec3 colorRayo;
 uniform float densidad,alcanceRayo;
 ${ue}
 vec3 haces(float z){
  if(colorRayo.g<=0.)return vec3(0.);
  vec2 st=gl_FragCoord.xy*pasoVista;
  vec3 r=vec3((st*2.-1.)*frustum,1.);
  float largo=length(r),fin=min(z*largo,alcanceRayo);
  vec3 d=r/largo;
  // Henyey-Greenstein g=.62 m\xE1s un fondo bajo a los lados.
  float mu=dot(d,solVista),faseSol=.0493/pow(1.3844-1.24*mu,1.5)+.004;
  vec4 e=vec4(d.xy,-d.z,0.);
  vec3 a=vistaASol[3].xyz,b=(vistaASol*e).xyz,A=vistaAMundo[3].xyz,B=(vistaAMundo*e).xyz;
  ivec2 k=ivec2(gl_FragCoord.xy)&3;
  int c=k.x^k.y;
  float trama=(float((c&1)*8+(k.y&1)*4+(c&2)+(k.y>>1))+.5)/16.;
  float suma=0.;
  for(int i=0;i<HACES;i++){
   // Tramos crecientes: el detalle cercano manda en la pantalla.
   float u=(float(i)+trama)/float(HACES),s=fin*u*(.35+.65*u);
   vec2 x=alSol(a+b*s,A+B*s);
   suma+=x.x*x.y*(.35+1.3*u);
  }
  // La perspectiva a\xE9rea ya cuenta un aire todo al sol. Aqu\xED se resta buena
  // parte de ese fondo: queda el contraste entre el haz y la sombra, no bruma.
  suma=max(0.,suma/float(HACES)-mix(.62,.52,smoothstep(.75,.98,mu)));
  return colorRayo*(faseSol*(1.-exp(-densidad*suma*fin)));
 }`,Ae=`
 uniform sampler2D origen,previa;
 uniform vec4 util;
 uniform vec2 ritmo,limites;
 uniform float referencia,ganancia,ritmoSol;
 uniform sampler2D frameTex,depthTex;
 uniform vec4 marcoUV;
 uniform float fondoZ;
 uniform vec3 solEn;
 uniform vec2 frustum;
 void main(){
  float suma=0.,pesos=0.;
  for(int j=0;j<6;j++)for(int i=0;i<9;i++){
   vec2 q=vec2((float(i)+.5)/9.,(float(j)+.5)/6.);
   vec2 d=(q-vec2(.5,.42))*vec2(1.7,1.9);
   float w=exp(-dot(d,d))*mix(1.,.22,smoothstep(.5,.72,q.y));
   suma+=w*textureLod(origen,q*util.zw,0.).a;pesos+=w;
  }
  float meta=clamp((referencia-suma/pesos)*ganancia,limites.x,limites.y);
  float antes=texelFetch(previa,ivec2(0),0).r;
  // Abre despacio y cierra m\xE1s r\xE1pido, como el ojo. Un cambio menor de un
  // vig\xE9simo de paso (un carro que cruza) no mueve nada.
  float falta=meta-antes;
  falta=sign(falta)*max(0.,abs(falta)-.05*(1.-step(1.,ritmo.x)));
  float sol=0.;
  vec2 borde=(1.-smoothstep(vec2(.42),vec2(.5),abs(solEn.xy-.5)))*solEn.z;
  if(borde.x*borde.y>0.)for(int i=0;i<12;i++){
   float a=float(i)*2.4,r=.0028*sqrt(float(i)+.3);
   vec2 q=min((solEn.xy+r*vec2(cos(a)*frustum.y/frustum.x,sin(a)))*marcoUV.xy,marcoUV.zw);
   // El plano lejano: all\xED la profundidad es pr\xE1cticamente 1.
   sol+=min(1.,dot(textureLod(frameTex,q,0.).rgb,vec3(.04)))*step(abs(textureLod(depthTex,q,0.).r-fondoZ),.00001);
  }
  float solAntes=texelFetch(previa,ivec2(0),0).g;
  gl_FragColor=vec4(antes+falta*(falta>0.?ritmo.x:ritmo.y),mix(solAntes,sol*borde.x*borde.y/12.,ritmoSol),suma/pesos,1.);
 }`;export function posproceso(ee,l,{camera:V,sun:x,hemi:R,dibujar:L,propio:ve}){const me={type:a.HalfFloatType,format:a.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1},_={minFilter:a.NearestFilter,magFilter:a.NearestFilter},A={minFilter:a.LinearFilter,magFilter:a.LinearFilter},c={ao:1,brillo:1,rayos:.5,iris:1,velo:1},n={paso:{value:2},limite:{value:new a.Vector2},ultimo:{value:new a.Vector2},mapaSol:{value:null},vistaASol:{value:new a.Matrix4},vistaAMundo:{value:V.matrixWorld},haySol:{value:0},solVista:l.solVista,frustum:l.frustum,mapaLejano:Y.mapaLejano,matrizLejana:Y.matrizLejana,ajusteLejano:Y.ajusteLejano},ae="textureLod(mapaSol,q.xy,0.)",C=(e,t,r={})=>new a.ShaderMaterial({vertexShader:we,fragmentShader:e.replace(`unpackRGBAToDepth(${ae})`,ze(ae)),uniforms:t,depthTest:!1,depthWrite:!1,...r}),y=()=>({value:new a.Vector4}),B=C(`#include <common>
`+Le,{...n,frameTex:l.frameTex,depthTex:l.depthTex,stepUV:l.stepUV,distances:l.distances,muestra:l.muestra,arriba:{value:new a.Vector3},luzCielo:{value:new a.Color},luzSuelo:{value:new a.Color},luzSol:{value:new a.Color},fase:{value:0},fuerza:{value:2.1},rebote:{value:.36},radio:{value:3.6}},{defines:{CORTES:1,PASOS:4}}),D=C(je,{...ve?.uniforms,cruda:{value:null},previa:{value:null},utilPrevia:y(),stepUV:l.stepUV,frustum:l.frustum,anterior:null,valido:{value:0},memoria:{value:.8},paso:n.paso,ultimo:n.ultimo}),k=C(qe(Ve),{...n,origen:l.frameTex,depthTex:l.depthTex,distances:l.distances,util:y(),umbral:{value:new a.Vector2(1.05,.45)},pasoVista:{value:new a.Vector2},colorRayo:{value:new a.Color},densidad:{value:8e-4},alcanceRayo:{value:220}},{glslVersion:a.GLSL3,defines:{HACES:8}}),I=[0,1].map(()=>C(Te,{origen:{value:null},util:y()})),$=C(Fe,{n0:{value:null},n1:{value:null},n2:{value:null},u0:y(),u1:y(),u2:y(),pesos:{value:new a.Vector3},rayos:{value:null},hayRayos:{value:1}}),H=C(Ae,{origen:{value:null},previa:{value:null},util:y(),ritmo:{value:new a.Vector2(1,1)},limites:{value:new a.Vector2(-.45,.45)},referencia:{value:-3.85},ganancia:{value:.36},ritmoSol:{value:1},frameTex:l.frameTex,depthTex:l.depthTex,fondoZ:l.fondoZ,marcoUV:l.marcoUV,solEn:{value:new a.Vector3},frustum:l.frustum}),s={oclusionTex:{value:null},lucesTex:{value:null},utilLuces:y(),utilOclusion:y(),paso:n.paso,ultimo:n.ultimo,hayAo:{value:1},irisTex:{value:null},hayIris:{value:1},hayLuces:{value:1},solEn:{value:new a.Vector2},colorVelo:{value:new a.Color},edad:{value:0}},oe=new a.Matrix4,le={value:new a.Matrix4};D.uniforms.anterior=le;let o=null,h=null,W=0,pe=0,U=!1,G=!1,te=0,j=!0;const g=(e,t,r,b,z=1)=>{const w=new a.WebGLRenderTarget(e,t,{...me,...r,count:z});return w.texture.name=b,w};function fe(){o?.todos.forEach(e=>e.dispose()),h?.forEach(e=>e.dispose()),o=h=null,U=G=!1,j=!0}let re=1;function de(e,t){const r=e*t/re,b=r>5e6?4:r>26e5?3:2;if(o&&o.W===e&&o.H===t&&o.paso===b)return;o?.todos.forEach(i=>i.dispose()),U=G=!1;const z=Math.ceil(e/b),w=Math.ceil(t/b),u=i=>Math.max(1,Math.ceil(i/2)),f=i=>Math.max(1,Math.ceil(i/4)),p=u(z),v=u(w);o={W:e,H:t,paso:b,cruda:g(z,w,_,"Oclusi\xF3n"),a:g(z,w,A,"Oclusi\xF3n limpia"),b:g(z,w,A,"Oclusi\xF3n limpia"),n0:g(p,v,A,"Destellos y haces",2),n1:g(f(p),f(v),A,"Resplandor"),n2:g(f(f(p)),f(f(v)),A,"Resplandor"),luces:g(p,v,A,"Luces sumadas")};for(const i of[o.n0.textures[1],o.luces.texture])i.format=a.RGBFormat,i.internalFormat="R11F_G11F_B10F";o.todos=["cruda","a","b","n0","n1","n2","luces"].map(i=>o[i]),h||(h=[g(1,1,_,"Iris"),g(1,1,_,"Iris")],j=!0)}function M(e,t,r){e.viewport.set(0,0,t,r),e.scissor.set(0,0,t,r),e.scissorTest=e.width!==t||e.height!==r,e.util=(e.util||new a.Vector4).set(1/e.width,1/e.height,(t-.5)/e.width,(r-.5)/e.height),e.w=t,e.h=r}function xe(e,t,r,b,z,w=1){re=w,de(e.width,e.height);const{paso:u,cruda:f,n0:p,n1:v,n2:i,luces:q}=o,ie=!W++,N=Math.ceil(t/u),Z=Math.ceil(r/u),J=Math.ceil(N/2),K=Math.ceil(Z/2);for(const m of[f,o.a,o.b])M(m,N,Z);M(p,J,K),M(q,J,K),M(v,Math.ceil(J/4),Math.ceil(K/4)),M(i,Math.ceil(v.w/4),Math.ceil(v.h/4)),n.paso.value=u,n.limite.value.set(t-1,r-1),n.ultimo.value.set(N-1,Z-1),n.mapaSol.value=x.shadow.map?.texture??null,n.haySol.value=n.mapaSol.value?x.shadow.intensity??1:0;const Q=c.ao>0||ie,se=c.brillo>0||c.rayos>0||c.iris>0||c.velo>0||ie,ce=Q,X=se&&(W&1||!b||!G||!Q);if((ce||X)&&n.vistaASol.value.multiplyMatrices(x.shadow.matrix,V.matrixWorld),ce){const m=B.uniforms,F=D.uniforms;m.arriba.value.set(0,1,0).transformDirection(V.matrixWorldInverse),m.arriba.value.z*=-1,m.luzCielo.value.copy(R.color).multiplyScalar(R.intensity),m.luzSuelo.value.copy(R.groundColor).multiplyScalar(R.intensity),m.luzSol.value.copy(x.color).multiplyScalar(x.intensity),m.fase.value=++pe*.61803399%1,L(B,f),le.value.multiplyMatrices(oe,V.matrixWorld),oe.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),F.cruda.value=f.texture,F.previa.value=o.a.texture,F.utilPrevia.value.copy(o.a.util),F.valido.value=b&&U?1:0,L(D,o.b);const O=o.a;o.a=o.b,o.b=O,s.oclusionTex.value=o.a.texture,s.utilOclusion.value.copy(o.a.util)}U=Q;const T=l.solVista.value,ne=l.frustum.value;if(T.z>.05?s.solEn.value.set(.5+.5*T.x/(T.z*ne.x),.5+.5*T.y/(T.z*ne.y)):s.solEn.value.set(-1,-1),X){const m=k.uniforms;m.util.value.set(u/e.width,u/e.height,l.marcoUV.value.z,l.marcoUV.value.w),m.pasoVista.value.set(2*u/t,2*u/r),m.colorRayo.value.copy(x.color).multiplyScalar(x.intensity*c.rayos*be.solEnAire.value),L(k,p);const F=(d,P,E)=>{d.uniforms.origen.value=P.texture,d.uniforms.util.value.copy(P.util),L(d,E)};F(I[0],p,v);let O=0;if(j||W&2){F(I[1],v,i);const d=H.uniforms,P=Math.min(1e3,Math.max(0,z-te))/1e3,E=ye=>j?1:Math.min(.99,1-Math.exp(-P/ye));te=z,d.origen.value=i.texture,d.util.value.copy(i.util),d.previa.value=h[0].texture,d.ritmo.value.set(E(.52),E(.22)),d.ritmoSol.value=E(.07),d.solEn.value.set(s.solEn.value.x,s.solEn.value.y,T.z>.05?1:0),L(H,h[1]),h.reverse(),O=j?0:1,j=!1}s.irisTex.value=h[O].texture;const S=$.uniforms;S.n0.value=p.textures[0],S.rayos.value=p.textures[1],S.n1.value=v.texture,S.n2.value=i.texture,S.u0.value.copy(p.util),S.u1.value.copy(v.util),S.u2.value.copy(i.util),S.pesos.value.set(.035,.045,.05).multiplyScalar(c.brillo),S.hayRayos.value=c.rayos>0?1:0,L($,q),s.lucesTex.value=q.texture,s.utilLuces.value.set(t/(2*u*q.width),r/(2*u*q.height),q.util.z,q.util.w)}G=se,s.edad.value=X?0:1,s.colorVelo.value.copy(x.color).multiplyScalar(T.z>.05?x.intensity*c.velo:0),s.hayAo.value=c.ao,s.hayIris.value=c.iris,s.hayLuces.value=c.brillo>0||c.rayos>0?1:0}return{preparar:xe,soltar:fe,dibujar:L,uniforms:s,opciones:c,cortar(){j=!0},pases:{ocluir:B,limpiar:D,destellos:k,bajadas:I,sumar:$,medir:H},get base(){return o},get ojos(){return h}}}
