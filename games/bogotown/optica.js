import{topeEspejos as i,conSliders as n,R as c}from"./nivelGrafico.js";import{telefono as d}from"./telefono.js";import{luzReflejo as p,sereno as s}from"./luzDelDia.js";import{lejana as u}from"./sombraLejana.js";export const ESPEJOS=d&&!n?Math.min(i,c.espejos):i;export function datosEspejos(a){const e=ESPEJOS,o=r=>Array.from({length:e},r);return{imagen:{value:null},plano:{value:o(()=>new a.Vector4(0,0,1,1e6))},vista:{value:o(()=>new a.Matrix4)},peso:{value:o(()=>0)},escala:{value:o(()=>new a.Vector2(1,1))},corrido:{value:o(()=>new a.Vector3)}}}export const caminoReflejo=(a=!1)=>s.value[2]?`#define SIN_PASADA_RT
#define `+(a===!0?"REFLEJO_PROPIO":"REFLEJO_SERENO")+`
`:"";export function conectar(a,e,o=!1){const r=e.espejos||{imagen:{value:null},plano:{value:[]},vista:{value:[]},peso:{value:Array(ESPEJOS).fill(0)},escala:{value:[]}};Object.assign(a.uniforms,{calleViva:e,solEscena:e.sol||{value:[0,1,0]},cieloCalle:e.cielo||e,mallaCalle:e.triangulos||{value:null},trazado:e.trazado||{value:[0,0,0,0]},cristales:r.imagen,planoEspejo:r.plano,vistaEspejo:r.vista,aporteEspejo:r.peso,escalaEspejo:r.escala,corridoEspejo:r.corrido||{value:Array.from({length:ESPEJOS},()=>[0,0,0])},cotaCalle:e.suelo,ojoCalle:e.ojo||{value:[0,0,0,-1]},serenoRef:s,vivoSiempre:{value:o===!0?1:0}},p);const l=(o?e.rt?.propio:e.rt)||{modo:{value:0},imagen:{value:null},marco:{value:[1,1,1,1]}},t=e.rt?.historia||{vista:{value:[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]},peso:{value:0}};Object.assign(a.uniforms,{modoRT:l.modo,reflejoRT:l.imagen,marcoRT:l.marco,vistaRT:t.vista,memoriaRT:t.peso}),a.fragmentShader=a.fragmentShader.replace(/\}\s*$/,`
#ifndef SIN_PASADA_RT
 if(modoRT>.5&&(modoRT<1.5||modoRT>2.5))gl_FragColor=salidaRT;
#endif
}
#ifndef REFLEJO_SERENO
`+m(u.instalada)+`#endif
`)}const m=a=>`float solImpacto(vec3 p){
 ${a?"return ajusteLejano.x<.5?.86:mix(.04,1.,solLejano(p));":"return .86;"}
}
`;export const vidrioGLSL=`#define ESPEJOS ${ESPEJOS}
uniform samplerCube calleViva;
// Un espejo por capa. Con una textura por espejo no cab\xEDan m\xE1s de tres: el
// navegador da 16 por material.
uniform highp sampler2DArray cristales;
uniform vec2 escalaEspejo[ESPEJOS];
// Cu\xE1nto se movi\xF3 el ojo reflejado desde que se pint\xF3 cada espejo.
uniform vec3 corridoEspejo[ESPEJOS];
uniform vec4 planoEspejo[ESPEJOS];
uniform mat4 vistaEspejo[ESPEJOS];
uniform float aporteEspejo[ESPEJOS],cotaCalle;
// Un texel por v\xE9rtice de la malla de la calle. Los dos primeros
// texeles de cada nodo contienen su caja, su salto y su n\xFAmero de caras.
uniform highp sampler2D mallaCalle;
uniform samplerCube cieloCalle;
uniform vec4 trazado;
uniform vec3 solEscena;
uniform vec3 solRef,cieloRef,sueloRef;
uniform float topeRef;
// Desde d\xF3nde se captur\xF3 el cubo (puede ser del cuadro anterior) y, en w, la
// marcha: 0 a pie, 1 desde unos 40 km/h. Negativo: el cubo es de este ojo.
uniform vec4 ojoCalle;
uniform vec4 serenoRef;
uniform float vivoSiempre;
#ifndef REFLEJO_SERENO
float solImpacto(vec3 p);
#endif
vec3 ojoCubo(){return ojoCalle.w<0.?cameraPosition:ojoCalle.xyz;}
// 0: trazar aqu\xED. 1: pasada reducida, el material escribe salidaRT.
// 2: leer el impacto de la pasada reducida. 3: pasada reducida para un
// material que traza por su cuenta: no traza y no deja dato.
// En la imagen: rgb, luz del impacto; a, distancia m\xE1s dos (0 sin dato,
// 1 recorrido incompleto, 2 sin impacto, m\xE1s de 2 impacto a a-2 metros).
uniform float modoRT;
uniform sampler2D reflejoRT;
uniform vec4 marcoRT;
// Pasada reducida anterior: su c\xE1mara y cu\xE1nto pesa.
uniform mat4 vistaRT;
uniform float memoriaRT;
vec4 salidaRT=vec4(0.);
#ifndef SIN_PASADA_RT
// Lectura ligera, en l\xEDnea recta y sin bucles: una versi\xF3n con bucle y
// prueba de profundidad por vecino costaba casi lo mismo que trazar (presi\xF3n
// de registros en un programa ya grande). Los texeles con dato del bloque 2\xD72
// se reparten con pesos bilineales entre los que tocaron algo y los que
// salieron al cielo. Elegir uno solo hac\xEDa saltar el borde de un edificio
// reflejado de texel en texel (cuatro p\xEDxeles) al avanzar.
vec4 texelRT(vec2 texel){return texelFetch(reflejoRT,ivec2(clamp(texel,vec2(0.),1./marcoRT.zw-1.)),0);}
void leerRT(out float t,out vec3 luz,out float cobertura){
 vec2 q=gl_FragCoord.xy*marcoRT.xy-.5,b=floor(q),f=q-b;
 vec4 m00=texelRT(b),m10=texelRT(b+vec2(1.,0.)),m01=texelRT(b+vec2(0.,1.)),m11=texelRT(b+1.);
 vec4 a=vec4(m00.a,m10.a,m01.a,m11.a);
 vec4 w=vec4((1.-f.x)*(1.-f.y),f.x*(1.-f.y),(1.-f.x)*f.y,f.x*f.y)+1.e-4;
 float datos=dot(w,step(vec4(1.5),a));
 w*=step(vec4(2.015),a);
 float total=dot(w,vec4(1.));
 luz=vec3(0.);cobertura=0.;t=datos>0.?0.:-1.;
 if(total>0.){
  luz=(m00.rgb*w.x+m10.rgb*w.y+m01.rgb*w.z+m11.rgb*w.w)/total;
  t=dot(a,w)/total-2.;
  cobertura=total/datos;
 }
}
// Los rayos reducidos se acumulan. En un vidrio plano la imagen de un punto fijo
// tambi\xE9n es un punto fijo, detr\xE1s del vidrio: proyectarlo con la c\xE1mara
// anterior da el texel exacto donde estaba, a cualquier velocidad.
vec3 acumularRT(vec3 luz,vec3 mirada,float d,float t){
 if(memoriaRT<=0.)return luz;
 vec4 q=vistaRT*vec4(cameraPosition+mirada*(d+t),1.);
 vec2 s=.5+.5*q.xy/max(q.w,1.e-4);
 if(q.w<=0.||any(greaterThan(abs(s-.5),vec2(.499))))return luz;
 vec4 antes=textureLod(reflejoRT,s*marcoRT.xy,0.);
 if(antes.a<2.015)return luz;
 return mix(luz,antes.rgb,memoriaRT*(1.-smoothstep(.04,.12,abs(antes.a-2.-t)/(4.+t))));
}
#endif
// Seguir el rayo desde el cristal hasta la primera pared, techo o suelo
// de una habitaci\xF3n unitaria. Desplegar las caras en el panorama existente.
// En las esquinas las dos proyecciones coinciden. Z aten\xFAa los encuentros.
vec3 salaInterior(vec2 ventana,vec2 rayo,float centro){
 vec2 p=clamp(ventana,0.,1.)-.5;
 vec2 salida=(.5-sign(rayo)*p)/max(abs(rayo),vec2(.0001));
 float t=min(1.,min(salida.x,salida.y));
 vec2 punto=p+t*rayo;
 vec2 uv=punto*vec2(.236,.366)*(2.-t)+vec2(.24+centro*.52,.49);
 float lateral=1.-smoothstep(.0,.12,salida.x-t);
 float suelo=1.-smoothstep(.0,.12,salida.y-t);
 float ganancia=.98-.29*lateral-.38*suelo*(.5-punto.y);
 return vec3(uv,ganancia*(.72+.28*t));
}
#ifndef REFLEJO_SERENO
vec4 leerCalle(int i){
 return texelFetch(mallaCalle,ivec2(i&1023,i>>10),0);
}
// Devuelve la primera intersecci\xF3n del rayo lanzado desde el vidrio.
// Un valor negativo indica recorrido incompleto, no se acepta un
// resultado parcial porque podr\xEDa haber una superficie m\xE1s cercana.
float primerImpacto(vec3 p,vec3 r,vec3 normalVidrio,float limite,out vec3 color,out vec3 normalHit,out float tipo){
 color=vec3(0.);normalHit=vec3(0.);tipo=0.;
 vec3 inv=mix(vec3(-1.),vec3(1.),greaterThanEqual(r,vec3(0.)))/max(abs(r),vec3(1.e-8));
 int k=0,fin=int(trazado.x);
 float mejor=limite;
 for(int paso=0;paso<256;paso++){
  if(k>=fin)break;
  vec4 lo=leerCalle(k),hi=leerCalle(k+1);
  vec3 a=(lo.xyz-p)*inv,b=(hi.xyz-p)*inv;
  vec3 ini=min(a,b),sal=max(a,b);
  float t0=max(max(ini.x,ini.y),max(.023,ini.z));
  float t1=min(min(sal.x,sal.y),min(mejor,sal.z));
  if(t0>t1){k=int(lo.w);continue;}
  k+=2;
  int cantidad=int(hi.w);
  for(int j=0;j<6;j++){
   if(j>=cantidad)break;
   vec4 A=leerCalle(k),B=leerCalle(k+1),C=leerCalle(k+2);
   k+=3;
   vec3 ab=B.xyz-A.xyz,ac=C.xyz-A.xyz;
   vec3 q=cross(r,ac),s=p-A.xyz;
   float det=dot(ab,q);
   if(abs(det)<1.e-7)continue;
   float u=dot(s,q)/det;
   if(u<-.00001||u>1.00001)continue;
   vec3 h=cross(s,ab);
   float v=dot(r,h)/det;
   if(v<-.00001||u+v>1.00001)continue;
   float t=dot(ac,h)/det;
   if(t<=.023||t>=mejor)continue;
   vec3 n=normalize(cross(ab,ac))*sign(det);
   float clase=floor(A.w*.25);
   if(clase==8.&&t*abs(dot(r,normalVidrio))<.50&&abs(dot(n,normalVidrio))>.995)continue;
   mejor=t;normalHit=n;tipo=clase;
   color=vec3(A.w-4.*clase,B.w,C.w);
  }
 }
 if(k<fin)return -1.;
 return mejor<limite?mejor:0.;
}
// Media de red_bricks_04, la textura que entorno.js pone en esas caras. El
// \xEDndice de rayos no guarda UV: sin ella el ladrillo sal\xEDa unas 15 veces m\xE1s
// claro que en el espejo y que en el cubo.
const vec3 ladrilloMedio=vec3(.126,.050,.019);
// Mismo sombreado que entorno.js, con cada textura reemplazada por su media.
// Cuando la superficie tambi\xE9n es visible desde el ojo, la captura aporta el
// detalle, s\xF3lo si la profundidad coincide.
vec3 luzImpacto(vec3 punto,float recorrido,vec3 r,vec3 n,vec3 color,float tipo){
 float luz=trazado.z;
 if(tipo==4.)color*=ladrilloMedio;
 float directo=max(0.,dot(n,normalize(solEscena)));
 if(directo>.004)directo*=solImpacto(punto+.9*normalize(solEscena));
 vec3 c=color*(mix(sueloRef,cieloRef,.5+.5*n.y)+directo*solRef);
 // Ventanas del lote urbano: 45,9 % de la fachada.
 if(tipo==7.)c=.594*c+vec3(.042,.059,.072)+luz*vec3(.043,.025,.008);
 if(tipo==8.||tipo==11.){
  vec3 otra=reflect(r,n);
  c=vec3(.025,.042,.062)+.27*c+min(textureLod(cieloCalle,otra,1.15).rgb,vec3(4.))*
    mix(vec3(.61,.78,.91),vec3(.39,.34,.52),luz)*smoothstep(-.01,.32,otra.y)*(.39+.46*pow(1.-clamp(abs(dot(r,n)),0.,1.),2.));
 }
 c=min(c,vec3(topeRef));
 vec3 desdeOjo=punto-ojoCubo();
 float d=length(desdeOjo);
 if(d>=.02){
  // Al mirar la superficie casi de canto desde el ojo, un solo texel
  // del cubo cubre varios metros. No alternar su color con el del impacto.
  float frente=smoothstep(.045,.32,abs(dot(n,desdeOjo))/d);
  vec4 vista=textureLod(calleViva,desdeOjo,0.);
  float error=abs(vista.a-d/(16.+d));
  c=mix(c,min(vista.rgb,vec3(4.)),frente*(1.-smoothstep(.003,.010,error)));
 }
 // El \xEDndice llega a 175 m de su centro y se rehace al avanzar. Fundir lo \xFAltimo con
 // el horizonte para que las torres no aparezcan de golpe dentro del vidrio.
 float lejos=smoothstep(140.,190.,recorrido);
 if(lejos>0.)c=mix(c,textureLod(cieloCalle,vec3(r.x,max(r.y,.03),r.z),3.).rgb,lejos);
 return c;
}
#endif
// Inversa de la distancia radial codificada en entorno.js. El cielo da cero.
float inversaCalle(float a){return (1.-a)/max(16.*a,.4);}
vec2 uvCalle(vec3 r,mat4 vista){
 vec4 q=vista*vec4(r,0.);
 return q.w>.0001?.5+.5*q.xy/q.w:vec2(-1.);
}
float margenCalle(vec2 st){
 vec2 borde=min(st,1.-st);
 return smoothstep(.002,.037,min(borde.x,borde.y));
}
// Elegir por geometr\xEDa y cobertura antes de leer ninguna textura.
// datos.xy guarda la proyecci\xF3n, z la separaci\xF3n y w el peso de mezcla.
float candidatoVidrio(vec3 p,vec3 n,vec3 r,vec3 v,vec4 plano,float aporte,mat4 vista,out vec4 datos){
 datos=vec4(0.);
 vec3 N=plano.xyz;
 float salida=dot(r,N);
 if(aporte>.001&&salida>.0001&&dot(v,N)<0.){
  // Un espejo s\xF3lo vale en su propia cara. Los vidrios algo adelantados
  // se excluyeron del pase planar hasta 50 cm, los dem\xE1s podr\xEDan verse a s\xED mismos.
  float paralelo=smoothstep(.996,.9999,abs(dot(n,N)));
  float h=dot(plano,vec4(p,1.));
  // En una fachada urbana, la mamposter\xEDa comparte malla con el vidrio.
  // All\xED s\xF3lo se garantiza el recorte de los primeros 23 mm.
  #ifdef VIDRIO_URBANO
   float limite=smoothstep(.008,.022,h);
  #else
   float limite=smoothstep(.30,.49,h);
  #endif
  float peso=aporte*paralelo*(1.-limite)*(1.-smoothstep(1.48,2.05,-h));
  if(peso>.001){
   vec2 st=uvCalle(r,vista);
   // Un pa\xF1o desplazado puede ver un punto dentro de la captura aunque
   // la direcci\xF3n sin corregir caiga fuera. Reservarlo como \xFAltimo recurso.
   float margen=margenCalle(st);
   bool propio=abs(h)<=.022&&paralelo>.999;
   float score=peso*(propio?1.8*margen:max(margen,.02));
   if(score>.001){
    datos=vec4(st,h,peso);
    return score-.0002*abs(h);
   }
  }
 }
 return 0.;
}
// trayectoria = distancia ojo-vidrio, distancia vidrio-impacto y peso del BVH.
vec4 proyectarVidrio(vec4 datos,vec3 r,vec3 v,vec3 trayectoria,vec4 plano,mat4 vista,int capa,vec2 escala,out float apoyo){
 vec2 st=datos.xy;
 vec3 corrido=corridoEspejo[capa];
 bool viejo=dot(corrido,corrido)>1.e-8;
 float peso=datos.w;
 float t=trayectoria.y,rt=t>0.?trayectoria.z:0.;
 float rango=trayectoria.x+t;
 bool desplazado=abs(datos.z)>.022;
 apoyo=0.;
 if(desplazado){
  vec3 N=plano.xyz;
  // Vector del ojo virtual al vidrio. Al sumar el tramo trazado se
  // obtiene la posici\xF3n de la primera superficie, incluso en una esquina.
  vec3 origen=v+2.*dot(plano,vec4(cameraPosition,1.))*N;
  vec3 objetivo=origen+r*t;
  if(rt>0.)rango=length(objetivo);
  if(rt>.999){
   // Una superficie entre dos hojas queda detr\xE1s del recorte de la
   // c\xE1mara auxiliar. Conservar el impacto trazado en vez de su fondo.
   if(datos.z+t*dot(r,N)<=.023)return vec4(0.);
   st=uvCalle(objetivo,vista);
  }else{
   float margen=margenCalle(st);
   if(margen<=.001)return vec4(0.);
   peso*=margen;
   float alfa=textureLod(cristales,vec3(st*escala,float(capa)),0.).a;
   // Sin impacto disponible, aproximar el objeto por una pared lateral
   // al mirar de rasante y por un frente paralelo al mirar de frente.
   // La antigua divisi\xF3n por cos(\xE1ngulo) diverg\xEDa en las esquinas.
   float coseno=dot(r,N);
   float largo=mix(trayectoria.x,dot(origen,N)/max(.2,coseno),smoothstep(.2,.57,coseno));
   vec3 dir=r+(origen-r*largo)*inversaCalle(alfa);
   if(viejo)dir+=corrido*inversaCalle(alfa);
   if(rt>0.)dir=mix(normalize(dir),objetivo/max(.001,rango),rt);
   st=uvCalle(dir,vista);
  }
 }
 else if(viejo){
  // La imagen tiene uno o m\xE1s cuadros: su alfa dice a qu\xE9 distancia est\xE1 lo que se ve, y con eso se corrige
  // la direcci\xF3n. Sin esto el reflejo avanzaba a saltos al manejar.
  float alfa=textureLod(cristales,vec3(st*escala,float(capa)),0.).a;
  st=uvCalle(normalize(r)+corrido*inversaCalle(alfa),vista);
 }
 peso*=margenCalle(st);
 if(peso<=.001)return vec4(0.);
 vec4 muestra=textureLod(cristales,vec3(st*escala,float(capa)),0.);
 if(t>0.){
  float error=muestra.a-rango/(16.+rango);
  // Una captura exacta conserva tr\xE1fico y vegetaci\xF3n delante de la
  // arquitectura. Una vista desplazada requiere coincidencia de profundidad.
  apoyo=peso*(1.-smoothstep(.005,.019,desplazado?abs(error):error));
 }
 return vec4(muestra.rgb,peso);
}
// El espejo que mejor cubre este punto. Devuelve su puntaje; capa=-1 si ninguno.
float elegirEspejo(vec3 p,vec3 n,vec3 r,vec3 v,out vec4 datos,out int capa){
 float mejor=0.;
 datos=vec4(0.);capa=-1;
 for(int i=0;i<ESPEJOS;i++){
  // Descartar por peso y orientaci\xF3n antes de proyectar.
  if(aporteEspejo[i]<=.001||abs(dot(n,planoEspejo[i].xyz))<.99)continue;
  vec4 q;
  float s=candidatoVidrio(p,n,r,v,planoEspejo[i],aporteEspejo[i],vistaEspejo[i],q);
  if(s>mejor){mejor=s;datos=q;capa=i;}
 }
 return mejor;
}
#ifndef REFLEJO_SERENO
vec3 reflejoVivo(vec3 p,vec3 n,vec3 r){
 vec3 v=p-cameraPosition;
 float d=length(v),apoyo=0.;
 vec4 a,espejo=vec4(0.);
 int capa;
 // S\xF3lo el propio pa\xF1o puede puntuar m\xE1s de 1. Su proyecci\xF3n no
 // depende del impacto. Leerla una sola vez antes de recorrer el BVH.
 float mejor=elegirEspejo(p,n,r,v,a,capa),profundidad=1.;
 float pesoRT=trazado.y*(1.-smoothstep(115.,165.,d));
 if(mejor>1.){
  vec4 muestra=textureLod(cristales,vec3(a.xy*escalaEspejo[capa],float(capa)),0.);
  profundidad=muestra.a;
  espejo=vec4(muestra.rgb,mejor/1.8);
  // Mezclar al entrar/salir de la captura en vez de conmutar de golpe.
  // En completo conservar rayos para completar el fondo lejano y el
  // cielo. En alfa, 56 y 84 m se codifican como 56/72 y 84/100.
  float cerca=trazado.w>1.5?1.-smoothstep(56./72.,.84,profundidad):1.;
  pesoRT*=1.-cerca*smoothstep(1.08,1.798,mejor);
  if(pesoRT<.001&&espejo.a>.999)return espejo.rgb;
 }
 float t=-1.,clase=0.,cobertura=1.;
 vec3 albedo=vec3(0.),N=vec3(0.),luzRT=vec3(0.);
 bool conLuz=false;
 if(pesoRT>.001&&abs(n.y)<.08
 #ifndef SIN_PASADA_RT
  &&modoRT<2.5
 #endif
 ){
  r=normalize(r);
  // Con la pasada reducida nunca se traza aqu\xED: los pocos fragmentos sin
  // dato (una malla reci\xE9n llegada) frenaban a toda la vista. Usan el
  // respaldo del cubo hasta el siguiente marcado (trazoReducido.js).
  #ifdef SIN_PASADA_RT
  t=primerImpacto(p,r,n,225.,albedo,N,clase);
  #else
  if(modoRT>1.5){leerRT(t,luzRT,cobertura);conLuz=t>0.;}
  else{
   t=primerImpacto(p,r,n,225.,albedo,N,clase);
   if(modoRT>.5&&modoRT<1.5){
    if(t>0.){luzRT=acumularRT(luzImpacto(p+r*t,t,r,N,albedo,clase),v/d,d,t);conLuz=true;}
    salidaRT=vec4(luzRT,t+2.);
   }
  }
  #endif
 }
 if(mejor>1.){
  if(t>0.)apoyo=espejo.a*(1.-smoothstep(.005,.019,profundidad-(d+t)/(16.+d+t)));
 }else{
  if(capa>=0)espejo=proyectarVidrio(a,r,v,vec3(d,t,pesoRT),planoEspejo[capa],vistaEspejo[capa],capa,escalaEspejo[capa],apoyo);
 }
 if(t>=0.){
  vec3 dirRT=r;
  if(t>0.){
   if(apoyo>.999)return espejo.rgb;
   vec3 impacto=conLuz?luzRT:luzImpacto(p+dirRT*t,t,dirRT,N,albedo,clase);
   vec3 resultado=mix(impacto,espejo.rgb,apoyo);
   float toque=pesoRT*cobertura;
   if(toque>.999)return resultado;
   espejo.a=mix(espejo.a,1.,toque);
   espejo.rgb=mix(espejo.rgb,resultado,toque/max(.0001,espejo.a));
  }else cobertura=0.;
  if(cobertura<.999&&dirRT.y>.04&&espejo.a<.999){
   // Un rayo que sale por encima de las cubiertas ve el cielo en su
   // direcci\xF3n real. No arrastrar el \xE1rbol que est\xE1 al lado del jugador.
   // Cerca del horizonte quedan los cerros y la ciudad m\xE1s all\xE1 del BVH.
   float peso=(1.-espejo.a)*pesoRT*(1.-cobertura)/max(.0001,1.-pesoRT*cobertura)*smoothstep(.04,.30,dirRT.y);
   vec3 fondo=textureLod(cieloCalle,dirRT,.4).rgb;
   espejo.a+=peso;
   espejo.rgb=mix(espejo.rgb,fondo,peso/max(.0001,espejo.a));
  }
 }
 if(espejo.a>.999)return espejo.rgb;
 // Otros frentes. Estimar el fondo desde la sonda de este cuadro, por
 // encima del tr\xE1fico y con filtrado espacial. Proyectar el rayo del vidrio
 // contra ese frente o contra la rasante si la alcanza primero.
 vec3 dir=r;
 if(abs(n.y)<.08){
  // Paralaje respecto al punto donde se captur\xF3 el cubo: si se reutiliza un
  // cuadro, a 50 km/h la imagen vibraba 23 cm uno s\xED y otro no.
  vec3 vc=p-ojoCubo();
  vec3 frente=dot(vc,n)<0.?n:-n;
  vec3 eje=vec3(normalize(frente.xz)*.96,.28).xzy;
  float alfa=textureLod(calleViva,eje,3.).a;
  float invK=inversaCalle(alfa)/.96;
  float invT=max(0.,dot(frente,r))*invK/(1.-dot(frente,vc)*invK);
  float piso=max(0.,-r.y)/max(.2,p.y-cotaCalle);
  float pesoLocal=1.-smoothstep(.12,.58,r.y);
  dir+=vc*(max(invT,piso)*pesoLocal);
 }
 // El cubo no tiene suavizado: en marcha, un mip m\xE1s grueso promedia los
 // bordes que se arrastran de texel en texel.
 vec3 ambiente=min(textureLod(calleViva,dir,.14+1.3*max(0.,ojoCalle.w)+smoothstep(42.,175.,d)*1.65).rgb,vec3(4.));
 return mix(ambiente,espejo.rgb,espejo.a);
}
#endif
// Con la luz entera del entorno las fachadas parec\xEDan espejos; muy abajo se ve\xEDan
// apagadas. Lo oscuro baja algo m\xE1s que las nubes, para que el vidrio tenga fondo.
vec3 moderar(vec3 c){
 float k=serenoRef.w,l=dot(c,vec3(.2126,.7152,.0722));
 return c*k*mix(mix(.84,1.02,smoothstep(.10,1.1,l)),1.,smoothstep(.8,1.,k));
}
// Reflejo de una fachada sin espejo: el cielo con sus nubes, a distancia infinita, y
// los edificios de enfrente como silueta. Sale s\xF3lo de la ventana, el \xE1ngulo y la
// luz. Aqu\xED no entra el cubo que rodea al jugador: arrastraba el \xE1rbol que uno tiene
// al lado a vidrios de media cuadra m\xE1s all\xE1, y cambiaba con cada paso.
// tono es la misma vista sin detalle: el color que el cielo le da al vidrio.
#ifndef REFLEJO_PROPIO
vec3 reflejoSereno(vec3 p,vec3 n,vec3 r,float d,out vec3 tono){
 r=normalize(r);
 float plano=max(.001,length(r.xz)),haciaFrente=abs(dot(r.xz,n.xz))/(plano*max(.05,length(n.xz)));
 // El frente opuesto queda a unos 22 m; de canto, el rayo llega mucho m\xE1s lejos.
 float largo=22./max(.14,haciaFrente);
 // La cota de la calle es la del jugador: lejos de \xE9l s\xF3lo cuenta el \xE1ngulo.
 float alto=mix(p.y-cotaCalle,5.,smoothstep(60.,200.,d))+r.y/plano*largo;
 // El rayo que baja nunca llega al cielo: si pasa por encima del frente, cae en las
 // cubiertas de m\xE1s all\xE1. Desde el aire los pisos altos se volv\xEDan celestes al acercarse.
 alto=mix(alto,min(alto,2.),smoothstep(0.,.10,-r.y/plano));
 vec3 rumboR=vec3(r.x,max(r.y,.02),r.z),sol=normalize(solEscena);
 vec3 cielo=textureLod(cieloCalle,rumboR,.7*max(0.,ojoCalle.w)).rgb;
 vec3 bruma=textureLod(cieloCalle,vec3(r.x,.10*plano,r.z),5.).rgb;
 vec3 frente=vec3(.075,.072,.07)*(mix(sueloRef,cieloRef,.5)+.45*max(0.,-dot(r.xz,sol.xz)/plano)*solRef)+.07*bruma;
 vec3 piso=vec3(.04,.04,.039)*(cieloRef+.45*max(0.,sol.y)*solRef);
 vec3 c=mix(cielo,frente,1.-smoothstep(2.,13.,alto));
 c=mix(c,piso,1.-smoothstep(-4.,1.5,alto));
 tono=mix(textureLod(cieloCalle,rumboR,6.).rgb,mix(frente,piso,1.-smoothstep(-4.,1.5,alto)),.75*(1.-smoothstep(0.,16.,alto)));
 return min(c,vec3(4.));
}
// El espejo de la fachada de al lado, sin rayos ni cubo detr\xE1s. Alfa: cu\xE1nto vale.
vec4 espejoCercano(vec3 p,vec3 n,vec3 r,float d){
 vec3 v=p-cameraPosition;
 vec4 a;
 int capa;
 float nada;
 elegirEspejo(p,n,r,v,a,capa);
 if(capa<0)return vec4(0.);
 return proyectarVidrio(a,r,v,vec3(d,-1.,0.),planoEspejo[capa],vistaEspejo[capa],capa,escalaEspejo[capa],nada);
}
#endif
// Al alejarse de una ventana la nitidez baja una sola vez: espejo hasta 250 m,
// fundido hasta 450 y de ah\xED en adelante el sereno. La velocidad no lo cambia.
// Los veh\xEDculos conservan el vivo: est\xE1n junto al cubo.
#ifdef REFLEJO_PROPIO
vec3 reflejarCalle(vec3 p,vec3 n,vec3 r){return reflejoVivo(p,n,r);}
#else
vec3 reflejarCalle(vec3 p,vec3 n,vec3 r){
 #ifndef REFLEJO_SERENO
 if(vivoSiempre>.5)return reflejoVivo(p,n,r);
 if(serenoRef.x>1.e5)return moderar(reflejoVivo(p,n,r));
 #endif
 float d=distance(p,cameraPosition);
 vec3 tono,c=reflejoSereno(p,n,r,d,tono);
 float cerca=(1.-smoothstep(serenoRef.x,serenoRef.y,d));
 if(cerca>.002){
  vec4 e=espejoCercano(p,n,r,d);
  c=mix(c,min(e.rgb,vec3(4.)),e.a*cerca);
 }
 // Un vidrio de ventana no es un espejo: parte de lo que devuelve es s\xF3lo color.
 return moderar(mix(c,min(tono,vec3(4.)),.2));
}
#endif
// Las luces de adentro se prenden cuando oscurece, no a media tarde: con el sol
// alto, un cuarto alumbrado se ve\xEDa como una ventana pintada de amarillo.
float prendidas(float tarde){return tarde*(1.-smoothstep(.04,.28,normalize(solEscena).y));}
// Los locales del primer piso s\xED tienen la luz prendida de d\xEDa.
float prendidasLocal(float tarde,float y){return mix(tarde,prendidas(tarde),smoothstep(4.2,5.4,y-cotaCalle));}
`;
