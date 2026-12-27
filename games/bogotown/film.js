import{profundidadInvertida as ve}from"./profundidad.js";import*as o from"./three.module.min.js";import{contactoGLSL as xe}from"./contacto.js";import{fotometro as he,respuestaCamara as se}from"./respuestaCamara.js";import{aireGLSL as ge,uniformesAire as be,airePorPost as ye}from"./atmosfera.js";import{propio as we,propioGLSL as ze}from"./propio.js";import{reduccion as ce}from"./escala.js";import{secuenciaTemporal as qe,ocho as le,dieciocho as Le}from"./temporal.js";import{reconstruirGLSL as Te}from"./reconstruir.js";import{posproceso as Fe,composicionGLSL as je}from"./posproceso.js";const Ve=`varying vec2 st;
void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,Ae=`varying vec2 st;
flat varying vec2 iris;
uniform sampler2D irisTex;
void main(){st=uv;iris=texelFetch(irisTex,ivec2(0),0).rg;gl_Position=vec4(position.xy,0.,1.);}`,X="float hash(vec2 q){return fract(52.982*fract(dot(q,vec2(.06711056,.00583715))));}",ne=`
 void leerCruz(highp sampler2D mapa,vec2 paso,out vec3 c,out vec3 a,out vec3 b,out vec3 d,out vec3 e){
  ivec2 p=ivec2(gl_FragCoord.xy),limite=ivec2(1./paso+.5)-1;
  c=texelFetch(mapa,p,0).rgb;
  a=texelFetch(mapa,min(p+ivec2(1,0),limite),0).rgb;
  b=texelFetch(mapa,max(p-ivec2(1,0),ivec2(0)),0).rgb;
  d=texelFetch(mapa,min(p+ivec2(0,1),limite),0).rgb;
  e=texelFetch(mapa,max(p-ivec2(0,1),ivec2(0)),0).rgb;
 }`,ue=`uniform vec4 marcoUV;
vec2 recorte(vec2 uv){return min(uv*marcoUV.xy,marcoUV.zw);}`,Me=`
uniform sampler2D historia;
uniform float valido,reposo;
float codigoZ(float z){return clamp((log2(max(.0625,z))+4.)/18.25,0.,1.);}
vec3 acumular(vec3 c,float z,vec3 lo,vec3 hi,float eje){
 if(valido<.5)return c;
 // La profundidad corresponde a la muestra desplazada pero la historia
 // resuelta vive en el centro de p\xEDxel. No desplazarla con la secuencia.
 vec3 ojo=vec3((st*2.-1.)*frustum,-1.)*z;
 vec4 q=anterior*vec4(ojo,1.);
 if(q.w<min(distances.x,distances.y))return c;
 vec2 uv=.5+.5*q.xy/q.w;
 if(any(greaterThan(abs(uv-.5),vec2(.5))))return c;
 vec4 antes=textureLod(historia,recorte(uv),0.);
 vec2 flujo=(uv-st)/stepUV;
 float rapido=smoothstep(.25,100.,dot(flujo,flujo));
 float oclusion=smoothstep(.0028,.018,abs(antes.a-codigoZ(q.w)));
 // Evitar que el color de un actor siga en la pared tras su paso. Un
 // borde fino s\xED puede alternar entre dos profundidades del mismo barrio.
 lo=min(c,sqrt(graded(lo*exposicion)));
 hi=max(c,sqrt(graded(hi*exposicion)));
 vec3 rango=hi-lo;
 float borde=smoothstep(.025,.135,dot(rango,luma));
 vec3 margen=.016+.04*rango;
 vec3 acotado=clamp(antes.rgb,lo-margen,hi+margen);
 float exceso=dot(abs(antes.rgb-acotado),luma);
 float cambio=dot(abs(antes.rgb-c),luma);
 // El filtrado bilineal del hist\xF3rico suaviza m\xE1s cuando la posici\xF3n
 // anterior cae entre p\xEDxeles. All\xED conviene recuperar la muestra actual.
 vec2 f=fract(flujo);
 float entre=clamp(4.*dot(f,1.-f),0.,1.);
 float peso=mix(.82-.17*entre,.63,rapido);
 peso=mix(peso,.54,reposo);
 peso*=1.-.85*smoothstep(.025,.16,exceso);
 peso*=1.-mix(.70,.06,borde)*smoothstep(.065,.32,cambio);
 // La geometr\xEDa descubierta al moverse un actor no debe heredar
 // el borde anterior. El intervalo de alfa equivale a 13\u201340 m. En
 // movimiento, conservar las muestras de diagonales y cables lejanos.
 peso*=mix(1.,mix(.08,.94-.18*rapido,borde*(1.-reposo)),oclusion);
 peso*=1.-mix(.18*eje,.81,reposo)*oclusion*smoothstep(.16,.39,cambio)*(1.-smoothstep(.425,.51,antes.a));
 return mix(c,acotado,peso);
}`,Ce=`
uniform sampler2D historia;
uniform float valido,reposo,vuelta,ritmo;
float codigoZ(float z){return clamp((log2(max(.0625,z))+4.)/18.25,0.,1.);}
float zEn(ivec2 p){
 float d=texelFetch(depthTex,clamp(p,ivec2(0),ivec2(1./stepUV+.5)-1),0).r;
 return distances.x*distances.y/(distances.y-d*(distances.y-distances.x));
}
vec3 tomaHDR(ivec2 p){return texelFetch(frameTex,clamp(p,ivec2(0),ivec2(1./stepUV+.5)-1),0).rgb;}
vec4 blando(vec3 c){return vec4(c,1.)/(1.+dot(c,luma)*2.);}
// En reposo el punto cae en el centro de su texel. En movimiento Catmull-Rom
// conserva la nitidez; en Retina el p\xEDxel es tan fino que basta la bilineal.
vec4 previo(vec2 uv){
 vec4 c=textureLod(historia,recorte(uv),0.);
 if(reposo>.99||paso>2)return c;
 vec2 p=uv/stepUV,t=floor(p-.5)+.5,f=p-t;
 vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f);
 vec2 w=w1+w2,m=(t+w2/w)*stepUV,a=(t-1.)*stepUV,b=(t+2.)*stepUV;
 vec4 k=vec4(w0.x*w.y,w3.x*w.y,w.x*w0.y,w.x*w3.y);
 float o=w.x*w.y;
 c.rgb=max(vec3(0.),(textureLod(historia,recorte(m),0.).rgb*o+textureLod(historia,recorte(vec2(a.x,m.y)),0.).rgb*k.x+textureLod(historia,recorte(vec2(b.x,m.y)),0.).rgb*k.y
  +textureLod(historia,recorte(vec2(m.x,a.y)),0.).rgb*k.z+textureLod(historia,recorte(vec2(m.x,b.y)),0.).rgb*k.w)/(o+dot(k,vec4(1.))));
 return c;
}`;export function porTramos(a,t,L=4){const b=a.getContext(),C=a.renderBufferDirect;if(typeof b?.flush!="function"||!C)return null;let p=!1,v=0,r=0,y=0,x=0;return a.renderBufferDirect=function(e,_,P,D,V,i){return p&&e===t&&_&&++v===x&&(x=x+y<r?x+y:0,b.flush()),C.call(this,e,_,P,D,V,i)},{empezar(){const e=Math.min(L,Math.floor(v/80));r=v,v=0,y=x=e>1?Math.ceil(r/e):0,p=!0,b.flush()},acabar(){p=!1,b.flush()}}}export function film(a,t,L,b,{hemi:C}={}){const p=new URLSearchParams(globalThis.location?.search),v=ve(o,a),r=new o.WebGLRenderTarget(2,2,{type:a.extensions.has("EXT_color_buffer_float")?o.HalfFloatType:o.UnsignedByteType,depthTexture:new o.DepthTexture(2,2,v?o.FloatType:o.UnsignedIntType),minFilter:o.LinearFilter,magFilter:o.LinearFilter,samples:0}),y=new o.Scene,x=new o.OrthographicCamera(-1,1,1,-1,0,2);y.matrixAutoUpdate=x.matrixAutoUpdate=!1;const e={frameTex:{value:r.texture},depthTex:{value:r.depthTexture},stepUV:{value:new o.Vector2},frustum:{value:new o.Vector2},distances:{value:v?new o.Vector2(t.far,t.near):new o.Vector2(t.near,t.far)},fondoZ:{value:v?0:1},hour:{value:0},solVista:{value:new o.Vector3}},_=he();e.exposicion={value:1};const P=new o.Vector3,D=new o.Quaternion;Object.assign(e,{marcoUV:{value:new o.Vector4},historia:{value:null},anterior:{value:new o.Matrix4},valido:{value:0},muestra:{value:new o.Vector2},reposo:{value:0}}),Object.assign(e,be,{ojoMundo:{value:new o.Vector3},solMundo:{value:new o.Vector3},giroMundo:{value:new o.Matrix3}});const V=we(t),i=!L&&C&&p.get("post")!=="viejo"&&r.texture.type===o.HalfFloatType?Fe(a,e,{camera:t,sun:b,hemi:C,dibujar:fe,propio:V}):null;if(i){Object.assign(e,i.uniforms,V.uniforms,{vuelta:{value:0},ritmo:{value:1}});for(const[s,u]of[["ao","ao"],["brillo","brillo"],["rayosSol","rayos"],["iris","iris"]])p.get(s)==="0"&&(i.opciones[u]=0);i.opciones.brillo||(i.opciones.velo=0),a.domElement.addEventListener?.("webglcontextlost",()=>{i.soltar(),H()})}const T=qe(i?le:void 0),Y=L||p.get("tramos")==="0"?null:porTramos(a,t),B=`
 varying vec2 st;
 uniform sampler2D frameTex,depthTex;
 ${ue}
 uniform vec2 stepUV,frustum,distances,muestra;
 uniform vec3 solVista,ojoMundo,solMundo;
 uniform mat3 giroMundo;
 uniform float hour;
 uniform mat4 anterior;
 const vec3 luma=vec3(.2126,.7152,.0722);
 ${X}
 float zAt(vec2 tc){
  float d=texture2D(depthTex,recorte(tc)).r;
  return distances.x*distances.y/(distances.y-d*(distances.y-distances.x));
 }
 vec3 view(vec2 tc){return vec3((tc*2.-1.+muestra)*frustum,1.)*zAt(tc);}
 ${ge}
 #ifdef CONSOLA
 uniform vec3 colorVelo;
 uniform vec2 solEn;
 uniform float edad,hayAo,hayIris,hayLuces;
 flat varying vec2 iris;
 ${i?je:""}
 // El iris multiplica la exposici\xF3n del fot\xF3metro sin tocar su curva.
 uniform float exposicionBase;
 float exposicion;
 ${i?se.replace("uniform float exposicion;",""):""}
 #else
 ${xe(L)}
 ${se}
 #endif
 #ifdef AA_TEMPORAL
 ${ne}
 ${i?ze+Ce:Me}
 #endif
 ${L?"":`
 vec3 brillo(vec3 luz){
  float l=dot(luz,luma);
  return luz*(smoothstep(1.,2.2,l)/max(1.,l));
 }`}
 void main(){
  float noise=hash(gl_FragCoord.xy);
  vec3 p=view(st);
  #if defined(CONSOLA) && (defined(AA_TEMPORAL) || defined(COMPONER))
   vec2 pixel=gl_FragCoord.xy;
  #else
   // Aqu\xED el lienzo puede tener m\xE1s p\xEDxeles que la vista 3D.
   vec2 pixel=st/stepUV;
  #endif
  #ifdef CONSOLA
   exposicion=exposicionBase*exp2(hayIris*iris.x);
  #endif
  #ifdef COMPONER
   vec3 c=texelFetch(frameTex,ivec2(gl_FragCoord.xy),0).rgb;
  #else
  #ifdef AA_TEMPORAL
   vec3 c,ca,cb,cc,cd;
   leerCruz(frameTex,stepUV,c,ca,cb,cc,cd);
  #else
   // El filtro espacial s\xED toma muestras entre texeles.
   vec3 c=texture2D(frameTex,recorte(st)).rgb;
   // Sin historial tomar los vecinos completos, igual que en la cruz temporal.
   vec2 e=stepUV;
   vec3 ca=texture2D(frameTex,recorte(st+vec2(e.x,0.))).rgb,cb=texture2D(frameTex,recorte(st-vec2(e.x,0.))).rgb;
   vec3 cc=texture2D(frameTex,recorte(st+vec2(0.,e.y))).rgb,cd=texture2D(frameTex,recorte(st-vec2(0.,e.y))).rgb;
  #endif
  // Contraste relativo para que una arista en sombra se suavice
  // tambi\xE9n. La diferencia entre opuestos deja quieto el centro de un hilo.
  float contraste=dot(abs(ca-cb)+abs(cc-cd),luma);
  float edge=smoothstep(.055,.30,contraste/(.42+dot(c,luma)));
  #if defined(CONSOLA) && defined(AA_TEMPORAL)
   vec3 vecinos=(ca+cb+cc+cd)*.25;
  #else
   // La curva de alto contraste ensancha el lado claro de una diagonal.
   // Ponderar las cuatro muestras ya le\xEDdas, sin otra pasada de textura.
   vec4 pesos=1./(1.+8.*vec4(dot(ca,luma),dot(cb,luma),dot(cc,luma),dot(cd,luma)));
   vec3 vecinos=(ca*pesos.x+cb*pesos.y+cc*pesos.z+cd*pesos.w)/dot(pesos,vec4(1.));
  #endif
  // Si el centro coincide con sus dos vecinos a lo largo de una
  // arista, evitar mezclar el fondo transversal sobre ese detalle.
  // Mantener el filtro completo en esquinas, ruido y puntos aislados.
  float errorX=dot(abs(c-ca)+abs(c-cb),luma);
  float errorY=dot(abs(c-cc)+abs(c-cd),luma);
  float eje=1.-smoothstep(.025,.20,min(errorX,errorY)/max(.001,max(errorX,errorY)));
  vec3 paralelo=errorX<errorY?(ca+cb)*.5:(cc+cd)*.5;
  vecinos=mix(vecinos,paralelo,.94*eje);
  #ifdef AA_TEMPORAL
   #ifdef CONSOLA
    // Con historial basta un filtro ligero.
    c=mix(c,min(vecinos,c*1.85+.085),.18*edge);
   #else
   c=mix(c,min(vecinos,c*1.85+.085),mix(.18,.56,reposo)*edge);
   #endif
  #else
   c=mix(c,min(vecinos,c*1.85+.085),.55*edge);
  #endif
  #endif
  float l=dot(c,luma);
  #ifdef CONSOLA
   vec3 filtrado=c,f=vec3(1.);
   // Lo que emite o refleja muy fuerte no pierde luz por la oclusi\xF3n.
   vec4 q=anterior*vec4(vec3((st*2.-1.)*frustum,-1.)*p.z,1.);
   // Al girar, un punto puede estar sobre o detr\xE1s del plano del ojo previo.
   vec2 fue=q.w>min(distances.x,distances.y)?.5+.5*q.xy/q.w:st;
   #ifdef AA_TEMPORAL
   // El carro o la figura del jugador: manda el vecino m\xE1s cercano, para que
   // tambi\xE9n el p\xEDxel de fondo pegado al contorno siga al contorno.
   bool mio=false;
   float cerco=0.;
   if(all(greaterThan(st,marcoPropio.xy))&&all(lessThan(st,marcoPropio.zw))){
    ivec2 yo=ivec2(gl_FragCoord.xy),hacia=ivec2(0);
    float zm=p.z;
    for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){float zz=zEn(yo+ivec2(i,j));if(zz<zm){zm=zz;hacia=ivec2(i,j);}}
    vec4 v=vec4(vec3(((st+vec2(hacia)*stepUV)*2.-1.)*frustum,-1.)*zm,1.);
    if(all(lessThan(abs((cajaPropio*v).xyz),vec3(1.)))){
     vec4 k=anteriorPropio*vec4(vec3((st*2.-1.)*frustum,-1.)*zm,1.);
     if(k.w>min(distances.x,distances.y)){mio=true;q=k;fue=.5+.5*k.xy/k.w;}
    }else{
     // El suelo que lo rodea recibe una sombra que avanza con \xE9l: su memoria es
     // corta, o la sombra de antes se queda en jirones.
     vec3 b=(abs((cajaPropio*vec4(vec3((st*2.-1.)*frustum,-1.)*p.z,1.)).xyz)-1.)/(haloPropio-1.);
     cerco=marchaPropio*(1.-smoothstep(.55,1.,max(b.x,max(b.y,b.z))));
    }
   }
   #endif
   if(hayAo>.5)f=mix(factorLuz(pixel,p.z),vec3(1.),smoothstep(.9,2.6,l)*.7);
   c*=f;
  #else
  c*=mix(occlusion(p,noise),1.,smoothstep(.48,1.8,l)*.62);
  #endif
  // Perspectiva a\xE9rea. El cielo ya trae la suya.
  if(p.z<max(distances.x,distances.y)*.98){
   vec3 rayo=giroMundo*vec3(p.xy,-p.z);
   float metros=length(rayo);
   c=aplicarAire(c,rayo/metros,metros);
  }
  #ifdef CONSOLA
   if(hayLuces>.5){
    vec4 g=anterior*vec4((st*2.-1.)*frustum,-1.,0.);
    c+=luces(edad>.5&&g.w>0.?.5+.5*g.xy/g.w:st);
   }
   // Velo de la lente hacia el sol visible.
   vec2 aSol=(st-solEn)*vec2(frustum.x/frustum.y,1.);
   float lejosSol=dot(aSol,aSol);
   c+=colorVelo*(iris.y*(.003/(1.+14.*lejosSol)+.022/(1.+220.*lejosSol)));
  #else
  ${L?"":`
  // Difusi\xF3n muy localizada de brillos. Se omite en m\xF3viles y en software.
  // Usar la cruz HDR ya le\xEDda para el filtro. As\xED el resplandor
  // conserva la respuesta al brillo sin cuatro lecturas extra por p\xEDxel.
  vec3 glow=brillo(ca)+brillo(cb)+brillo(cc)+brillo(cd);
  c+=glow*mix(.005,.009,hour)*smoothstep(.012,.10,l);
  `}
  #endif
  #ifdef CONSOLA
   vec3 hdr=c;
  #endif
  c=revelar(c);
  vec2 ray=st-.5;
  c*=1.-.17*dot(ray,ray);
  #ifdef COMPONER
   // La imagen reducida ya terminada, en la ra\xEDz que usa el hist\xF3rico. El alfa
   // dice si el p\xEDxel es de gente o de un veh\xEDculo (render.js).
   gl_FragColor=vec4(sqrt(clamp(c,0.,1.))+(noise-.5)*(1./255.),texelFetch(frameTex,ivec2(gl_FragCoord.xy),0).a>1.5?1.:0.);
   return;
  #endif
  #ifdef AA_TEMPORAL
   vec3 lo=min(min(ca,cb),min(cc,cd)),hi=max(max(ca,cb),max(cc,cd));
   #ifdef CONSOLA
    vec3 m=sqrt(clamp(c,0.,1.)),antes=m;
    vec2 flujo=(fue-st)/stepUV;
    float ahora=codigoZ(q.w),z=ahora,peso=0.,ancho=0.;
    bool sirve=valido>.5&&q.w>min(distances.x,distances.y)&&all(lessThan(abs(fue-.5),vec2(.5))),duda=true;
    if(sirve){
     vec4 h=previo(fue);
     antes=h.rgb;z=h.a;
     // El intervalo sigue a su p\xEDxel: misma oclusi\xF3n y misma luz a\xF1adida.
     vec3 a=min(m,sqrt(graded(max(vec3(0.),hdr+(lo-filtrado)*f)*exposicion)));
     vec3 b=max(m,sqrt(graded((hdr+(hi-filtrado)*f)*exposicion)));
     vec3 rango=b-a,dentro=clamp(antes,a-.006-.04*rango,b+.006+.04*rango);
     ancho=dot(rango,luma);
     // Con pocos cuadros por segundo cada uno trae el mundo m\xE1s movido: la
     // memoria se mide en tiempo, no en cuadros.
     peso=pow(mix(.78-.06*smoothstep(1.,30.,length(flujo)),.94,reposo),ritmo)*(1.-.8*cerco*(1.-reposo));
     duda=dot(abs(antes-dentro),luma)>.004||!mio&&abs(z-ahora)>.0035||ancho>.03&&dot(abs(antes-m),luma)>.88*ancho;
     if(!duda)m=mix(m,dentro,peso);
    }
    if(duda){
     // Las esquinas completan los nueve vecinos.
     ivec2 aqui=ivec2(gl_FragCoord.xy);
     vec3 e1=tomaHDR(aqui+1),e2=tomaHDR(aqui-1),e3=tomaHDR(aqui+ivec2(1,-1)),e4=tomaHDR(aqui+ivec2(-1,1)),centro=tomaHDR(aqui);
     // Sin historial \xFAtil (un carro en marcha, lo que se destapa) su contorno y
     // sus rines quedar\xEDan con una sola muestra dura: reconstruir la arista,
     // pesada por brillo para que el claro no se coma al oscuro. El contraste es
     // relativo: a la sombra una arista blanca vale 0,1.
     vec4 cubre=4.*blando(centro)+2.*(blando(ca)+blando(cb)+blando(cc)+blando(cd))+blando(e1)+blando(e2)+blando(e3)+blando(e4);
     float duro=smoothstep(.12,.5,contraste/(.02+dot(centro+ca+cb+cc+cd,luma)*.2));
     vec3 suave=revelar(max(vec3(0.),hdr+(mix(centro,cubre.rgb/cubre.a,duro)-filtrado)*f))*(1.-.17*dot(ray,ray));
     suave=sqrt(clamp(suave,0.,1.));
     if(sirve){
      // Media de la cruz y el cuadrado: sin esquinas que dejen pasar estelas.
      lo=.5*(lo+min(lo,min(min(e1,e2),min(e3,e4))));hi=.5*(hi+max(hi,max(max(e1,e2),max(e3,e4))));
      lo=min(m,sqrt(graded(max(vec3(0.),hdr+(lo-filtrado)*f)*exposicion)));
      hi=max(m,sqrt(graded((hdr+(hi-filtrado)*f)*exposicion)));
      vec3 rango=hi-lo,margen=.006+.04*rango,acotado=clamp(antes,lo-margen,hi+margen);
      float fiel=1.-.95*smoothstep(.012,.1,dot(abs(antes-acotado),luma));
      if(!mio){
      vec4 zs=vec4(zEn(aqui+1),zEn(aqui-1),zEn(aqui+ivec2(1,-1)),zEn(aqui+ivec2(-1,1))),lejos=abs(zs-p.z)/p.z;
      vec2 planos=vec2(min(p.z,min(min(zs.x,zs.y),min(zs.z,zs.w))),max(p.z,max(max(zs.x,zs.y),max(zs.z,zs.w))))*(q.w/p.z);
      float solo=smoothstep(.04,.08,min(min(lejos.x,lejos.y),min(lejos.z,lejos.w)));
      // Lo que se destapa no hereda. En un borde fijo la profundidad alterna
      // entre dos planos que siguen a la vista; si el del hist\xF3rico ya no est\xE1
      // entre los vecinos, algo se movi\xF3.
      fiel*=1.-.97*smoothstep(.0035,.0065,max(codigoZ(planos.x)-z,z-codigoZ(planos.y)));
      // Y al rev\xE9s: si este plano no estaba cerca, algo acaba de cubrir el
      // punto. Un hilo de un p\xEDxel (solo) aparece y desaparece sin moverse.
      vec4 fueron=vec4(textureLod(historia,recorte(fue+vec2(1.5,0.)*stepUV),0.).a,textureLod(historia,recorte(fue-vec2(1.5,0.)*stepUV),0.).a,
       textureLod(historia,recorte(fue+vec2(0.,1.5)*stepUV),0.).a,textureLod(historia,recorte(fue-vec2(0.,1.5)*stepUV),0.).a);
      float zmin=min(z,min(min(fueron.x,fueron.y),min(fueron.z,fueron.w))),zmax=max(z,max(max(fueron.x,fueron.y),max(fueron.z,fueron.w)));
      fiel*=1.-.97*(1.-solo)*smoothstep(.0035,.0065,max(zmin-ahora,ahora-zmax));
      // En una arista fija el hist\xF3rico ya mezcla sus dos colores: de las ocho
      // posiciones, al menos una vio el otro. Si trae puro el contrario de esta
      // muestra, lo que hab\xEDa aqu\xED se movi\xF3 (la franja o el rin de un carro) y,
      // aunque quepa en el intervalo, dejar\xEDa puntos sueltos.
      ancho=dot(rango,luma);
      float puro=dot(abs(antes-m),luma)/max(.004,ancho);
      fiel*=1.-.9*(1.-solo)*smoothstep(.9,.98,puro)*smoothstep(.03,.08,ancho);
      }
      m=mix(mix(suave,m,smoothstep(.3,.8,fiel)),acotado,peso*fiel);
     }else m=suave;
    }
    // El hist\xF3rico guarda 8 bits. Con aportes tan peque\xF1os el redondeo
    // dejar\xEDa escalones fijos; un ruido de medio nivel lo vuelve exacto.
    m+=(hash(gl_FragCoord.xy+vuelta*vec2(5.588,3.714))-.5)*(1./255.);
    gl_FragColor=vec4(m,codigoZ(p.z));
   #else
   gl_FragColor=vec4(acumular(sqrt(clamp(c,0.,1.)),p.z,lo,hi,eje),codigoZ(p.z));
   #endif
  #else
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
   gl_FragColor.rgb+=(noise-.5)*.006;
  #endif
 }`,E={vertexShader:Ve,depthWrite:!1,depthTest:!1},N=i?{CONSOLA:1}:{},$=i?{vertexShader:Ae}:{};i&&(e.exposicionBase=e.exposicion);const Q=new o.ShaderMaterial({...E,...$,uniforms:e,fragmentShader:B,defines:N}),J=new o.ShaderMaterial({...E,...$,uniforms:e,fragmentShader:B,defines:{...N,AA_TEMPORAL:1}}),me=i&&new o.ShaderMaterial({...E,...$,uniforms:e,fragmentShader:B,defines:{...N,COMPONER:1}}),F=i&&new o.WebGLRenderTarget(2,2,{depthBuffer:!1,generateMipmaps:!1,minFilter:o.NearestFilter,magFilter:o.NearestFilter});i?Object.assign(e,{marcoHist:{value:new o.Vector4},pasoHist:{value:new o.Vector2}}):Object.assign(e,{marcoHist:e.marcoUV,pasoHist:e.stepUV});const G=i&&new o.ShaderMaterial({...E,uniforms:{...e,compTex:{value:F.texture}},fragmentShader:Te(X)}),W={value:null},K={value:new o.Vector2(1,1)},de=new o.ShaderMaterial({...E,uniforms:{imagen:W,marcoUV:e.marcoHist,stepUV:e.pasoHist,reposo:e.reposo,salida:K},fragmentShader:`
  varying vec2 st;
  uniform sampler2D imagen;
  ${ne}
  uniform vec2 stepUV,salida;
  uniform float reposo;
  ${ue}
  ${X}
  vec3 tomar(vec2 p){return textureLod(imagen,recorte(p*stepUV),0.).rgb;}
  void main(){
   vec3 c,a,b,d,e;
   if(salida.x<.999||salida.y<.999){
    // Vista 3D reducida: Catmull-Rom con nueve lecturas bilineales y el
    // resultado acotado por los cuatro texeles vecinos, sin halos.
    vec2 q=gl_FragCoord.xy*salida,t=floor(q-.5)+.5,f=q-t;
    vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f);
    vec2 w12=w1+w2,p0=t-1.,p12=t+w2/w12,p3=t+2.;
    c=(tomar(vec2(p0.x,p0.y))*w0.x+tomar(vec2(p12.x,p0.y))*w12.x+tomar(vec2(p3.x,p0.y))*w3.x)*w0.y
     +(tomar(vec2(p0.x,p12.y))*w0.x+tomar(p12)*w12.x+tomar(vec2(p3.x,p12.y))*w3.x)*w12.y
     +(tomar(vec2(p0.x,p3.y))*w0.x+tomar(vec2(p12.x,p3.y))*w12.x+tomar(p3)*w3.x)*w3.y;
    ivec2 k=ivec2(t),limite=ivec2(1./stepUV+.5)-1;
    a=texelFetch(imagen,min(k,limite),0).rgb;b=texelFetch(imagen,min(k+ivec2(1,0),limite),0).rgb;
    d=texelFetch(imagen,min(k+ivec2(0,1),limite),0).rgb;e=texelFetch(imagen,min(k+1,limite),0).rgb;
    // El mismo realce que a resoluci\xF3n nativa: la diferencia con la lectura
    // bilineal es el detalle que el reescalado tiende a perder.
    vec3 suave=tomar(q);
    c=clamp(c+(c-suave)*mix(.9,.35,reposo),min(min(a,b),min(d,e)),max(max(a,b),max(d,e)));
   }else{
    leerCruz(imagen,stepUV,c,a,b,d,e);
    // Limitar el realce al rango de la cruz evita halos.
    vec3 lo=min(c,min(min(a,b),min(d,e)));
    vec3 hi=max(c,max(max(a,b),max(d,e)));
    vec3 detalle=c-(a+b+d+e)*.25;
    c=clamp(c+clamp(detalle*mix(.61,.16,reposo),-.065,.065),lo,hi);
   }
   gl_FragColor=vec4(c*c,1.);
   #include <colorspace_fragment>
   gl_FragColor.rgb+=(hash(gl_FragCoord.xy)-.5)*.006;
  }`}),Z=new o.BufferGeometry;Z.setAttribute("position",new o.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3)),Z.setAttribute("uv",new o.Float32BufferAttribute([0,0,2,0,0,2],2));const z=new o.Mesh(Z,Q);z.frustumCulled=!1,z.matrixAutoUpdate=!1,z.userData.pantalla=!0,y.add(z);function fe(s,u,h=!1){const w=a.autoClear;z.material=s,a.setRenderTarget(u),a.autoClear=!h;try{a.render(y,x)}finally{a.autoClear=w}}let ee=0,c=!0,m=null,q=null;const oe=p.get("escala3d");let ae=!0,te=1,A=ce(oe,0),k=oe===null&&!!i&&p.get("reconstruir")!=="0";function H(){m?.dispose(),q?.dispose(),m=q=null,F?.setSize(2,2),e.historia.value=W.value=null,T.invalidar()}function pe(s,u){if(m?.width===s&&m.height===u||a.getContext().isContextLost?.())return;H();const h=a.getRenderTarget(),w=a.getContext(),j={type:o.UnsignedByteType,format:o.RGBAFormat,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1,minFilter:o.LinearFilter,magFilter:o.LinearFilter};let O=!1;try{m=new o.WebGLRenderTarget(s,u,j),q=new o.WebGLRenderTarget(s,u,j);for(const n of[m,q])if(a.setRenderTarget(n),w.checkFramebufferStatus(w.FRAMEBUFFER)!==w.FRAMEBUFFER_COMPLETE)return;O=!0}catch{}finally{a.setRenderTarget(h),O||(H(),c=!1)}}function I(s,u,h){s.viewport.set(0,0,u,h),s.scissor.set(0,0,u,h),s.scissorTest=s.width!==u||s.height!==h}function l(s,u,h){const w=a.domElement.width,j=a.domElement.height;k&&l.decidir();const O=c||!G||p.get("reconstruir")==="0"?A:1,n=Math.max(1,Math.round(w*O)),d=Math.max(1,Math.round(j*O));if(!n||!d){T.invalidar();return}let g=l.reconstruye;const S=g?w:n,U=g?j:d;if(K.value.set(S/w,U/j),T.usar(g?Le:i?le:void 0),(n>r.width||d>r.height||n*1.7<r.width||d*1.7<r.height)&&r.setSize(n,d),c&&pe(g?w:r.width,g?j:r.height),c||(g=!1),g&&(F.width!==r.width||F.height!==r.height)&&F.setSize(r.width,r.height),I(r,n,d),c&&I(q,S,U),g&&I(F,n,d),e.marcoUV.value.set(n/r.width,d/r.height,(n-.5)/r.width,(d-.5)/r.height),e.stepUV.value.set(1/n,1/d),i){const f=c&&m?m.width:r.width,M=c&&m?m.height:r.height;e.marcoHist.value.set(S/f,U/M,(S-.5)/f,(U-.5)/M),e.pasoHist.value.set(1/S,1/U)}e.hour.value=u,v?e.distances.value.set(t.far,t.near):e.distances.value.set(t.near,t.far),e.solVista.value.subVectors(b.position,b.target.position).transformDirection(t.matrixWorldInverse),e.solVista.value.z*=-1,e.ojoMundo.value.setFromMatrixPosition(t.matrixWorld),e.solMundo.value.subVectors(b.position,b.target.position).normalize(),e.giroMundo.value.setFromMatrix4(t.matrixWorld);const R=performance.now();if(e.exposicion.value=_(u,-t.matrixWorld.elements[9],e.solVista.value.z,R),e.frustum.value.set(1/t.projectionMatrix.elements[0],1/t.projectionMatrix.elements[5]),c){const f=T.preparar(t,n,d,u,R);V.preparar(f);const M=D.equals(t.quaternion)&&P.distanceToSquared(t.position)<25e-10;e.reposo.value=f.valido&&M?Math.min(1,e.reposo.value+.5):0,P.copy(t.position),D.copy(t.quaternion),i?(e.vuelta.value=(e.vuelta.value+1)%64,e.ritmo.value=Math.min(2.5,Math.max(1,(R-ee)*.04)),ee=R):f.desvio.multiplyScalar(1-e.reposo.value),e.historia.value=m.texture,e.anterior.value=f.anterior,e.valido.value=f.valido?1:0,e.muestra.value.set(2*f.desvio.x/n,2*f.desvio.y/d)}else e.muestra.value.set(0,0);try{try{c&&T.aplicar(t);const f=l.previa?.(t,n,d);try{a.setRenderTarget(r);const M=ye(s);try{const re=()=>a.info?.contarVista?a.info.contarVista(s,t):a.render(s,t),ie=()=>h?h.vista(a,re):re();Y?.empezar(),v?v(t,ie):ie()}finally{Y?.acabar(),M()}}finally{f?.()}}finally{c&&T.restaurar(t)}if(i&&i.preparar(r,n,d,c&&e.valido.value>0,R,g?A:1),c){g&&(z.material=me,a.setRenderTarget(F),a.render(y,x)),z.material=g?G:J,a.setRenderTarget(q),a.render(y,x);const f=m;m=q,q=f,W.value=m.texture,z.material=de}else z.material=Q}finally{a.setRenderTarget(null)}a.render(y,x),h?.("Suavizado y presentaci\xF3n")}return l.invalidar=()=>{T.invalidar(),i?.cortar()},l.consola=i,l.permitirReconstruccion=s=>{ae=s,l.decidir()},l.decidir=()=>{k&&(A=c&&ae?Math.max(.5,ce(null,a.domElement.width*a.domElement.height)*te):1)},l.parte=s=>{te=s,l.decidir()},Object.defineProperty(l,"admiteReconstruccion",{get:()=>k&&c}),l.material=J,l.propio=V.fijar,l.escala3d=s=>{if(s===void 0)return A;A=Math.min(1,Math.max(.5,s)),k=!1},l.activar=s=>{c!==!!s&&(c=!!s,c||H())},Object.defineProperty(l,"activo",{get:()=>c}),Object.defineProperty(l,"reconstruye",{get:()=>!!G&&c&&A<1&&p.get("reconstruir")!=="0"}),l}
