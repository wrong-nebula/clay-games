import{conPlazo as Q}from"./turnos.js";import{binario as X}from"./relieve.js";import{luzDelDia as Y}from"./luzDelDia.js";import{lejana as Z,cercoGLSL as ee}from"./sombraLejana.js";const L=768,q=new Set(["pielPopular","carpinteria","road","paving","old","pavers","ladrilloVirrey","paint","grass","solid","cement","concretoFoto","brick","ladrilloFoto","clay","urbano","losa93a","adoquin93","adoquinUsaquen","travertino","rojo93","mural15","banca93","perforado15","trunk"]),F=`
 // El vector de oclusi\xF3n apunta a la fachada cercana. Cuando el sol
 // queda al lado opuesto, su cara hacia la calle devuelve m\xE1s luz.
 // Corregir la intensidad sin borrar el color del material precalculado.
 float incidencia=clamp(-dot(cerco,solGI),-.55,.55);
 float pigmento=dot(rebote.rgb,vec3(.2126,.7152,.0722));
 rebote.rgb=max(vec3(0.),mix(vec3(pigmento),rebote.rgb,fuerzaRebote.y))*(1.+incidencia*.63);
 // El cielo se concentra hacia arriba. Los rayos que vienen de abajo
 // iluminan un muro o un alero, mientras que un and\xE9n recibe la luz
 // devuelta por las fachadas que se levantan a su alrededor.
 float perdida=clamp(oclusion*(.73+.13*vertical)+.82*haciaMuro,0.,.88);
 float angulo=max(.16,1.28-.53*abs(vertical)+1.26*haciaMuro+1.46*vertical*(rebote.a*2.-1.));
 float transporte=1.02+1.42*oclusion;
 vec3 luzRebotada=rebote.rgb*(1.35*angulo*transporte*fuerzaRebote.x);
 entornoGI=mix(entornoGI,vec4(cerco,oclusion,1.),local); reboteGI=luzRebotada*local;
 // Donde no llega el horneado (en altura, lejos o sin sector) queda el
 // cielo que dejan ver las fachadas del mapa lejano.
 return mix(cieloAbierto(irradiancia),irradiancia*(1.-perdida)+luzRebotada,local);`,ae=`
#define ENTORNO_GI
vec4 entornoGI=vec4(0.); vec3 reboteGI=vec3(0.);
uniform vec2 fuerzaRebote;
`,j={value:new Float32Array([1,1.12])};let O=0,P=1;function S(r){O=r;const t=Y(r);j.value[0]=.8*P*t.sol/(5.2-1.55*r)+.2*t.cielo/(1.36-.34*r),j.value[1]=1.12-.5*r}export function atenuarRebote(r){P=r,S(O)}export const luzDifusaGLSL=`
uniform sampler2D reboteCalle, horizonteCalle;
uniform float hayLuzDifusa;
uniform vec2 solGI;

vec3 iluminarCalle(vec3 irradiancia,vec3 punto,vec3 normalMundo){
 if(hayLuzDifusa<.5)return cieloAbierto(irradiancia);
 // Muestrear delante de la fachada evita tomar luz del patio de atr\xE1s.
 vec2 uv=(punto.xz+vec2(3073.,3188.)+normalMundo.xz*3.8)/6144.;
 vec2 margen=min(uv,1.-uv);
 float borde=min(margen.x,margen.y);
 if(borde<=0.)return cieloAbierto(irradiancia);
 vec4 horizonte=texture2D(horizonteCalle,uv);
 // Un metro de precisi\xF3n en la planicie y cuatro en el cerro.
 float cota=horizonte.b*255.;
 float sobreCalle=punto.y-(cota-5.+3.*max(0.,cota-80.));
 float local=(1.-smoothstep(4.,27.,sobreCalle))*smoothstep(-7.,-3.,sobreCalle)*
             smoothstep(0.,.004,borde)*min(1.,horizonte.a*5.);
 // Las sondas est\xE1n en la calle. Un techo toma el cielo de su propia altura.
 local*=1.-max(0.,normalMundo.y)*smoothstep(7.,10.,sobreCalle);
 if(local<=0.)return cieloAbierto(irradiancia);
 vec4 rebote=texture2D(reboteCalle,uv);
 float oclusion=max(0.,(horizonte.a-.2)*1.25);
 vec2 cerco=(horizonte.rg-.5)*2.;
 float haciaMuro=dot(normalMundo.xz,cerco);
 float vertical=normalMundo.y;
${F}
}
`;function V(r,t,d=L,c="GIV2"){const i=new Uint8Array(r,0,4);if(String.fromCharCode(...i)!==c)throw Error("Formato de iluminaci\xF3n");const a=new Uint8Array(r,4),m=d*4;for(let f=0;f<2;f++){const p=f*t,h=p+t;for(let n=p;n<p+m;n+=4)a[n]+=a[n+1],a[n+2]+=a[n+1];for(let n=p+m;n<h;n+=4){const o=n-m,l=a[n+1];a[n]+=l+a[o],a[n+1]+=a[o+1],a[n+2]+=l+a[o+2],a[n+3]+=a[o+3]}}for(let f=2*t+m;f<a.length;f++)a[f]+=a[f-m];return a}function T(r,t){r.uniforms.fuerzaRebote=j,t=(Z.instalada?`#define CERCO_APLICADO
`+ee:`#define cieloAbierto(x) (x)
#define RESERVA_GI vec4(0.)
`)+ae+t,r.fragmentShader=t+r.fragmentShader.replace("#include <lights_fragment_end>",`
   #if defined(RE_IndirectDiffuse)
    entornoGI=RESERVA_GI;
    vec2 desdeOjoGI=vW.xz-cameraPosition.xz;
    float distanciaGI=dot(desdeOjoGI,desdeOjoGI);
    if(distanciaGI<22500.){
     vec3 lejosGI=cieloAbierto(irradiance);
     vec3 localGI=iluminarCalle(irradiance,vW,inverseTransformDirection(nonPerturbedNormal,viewMatrix));
     irradiance=mix(localGI,lejosGI,smoothstep(8100.,22500.,distanciaGI));
    }else irradiance=cieloAbierto(irradiance);
   #endif
   #include <lights_fragment_end>
  `)}export function luzDifusa(r){const t={value:0},d={value:null},c={value:null},i={value:new r.Vector2};let a,m=0;function f(o,l){if(S(o),l&&i.value.set(l.x,l.z),o=o>.55?1:0,m=o,!a||d.value===a[o])return;const g=d.value;d.value=a[o],g?.dispose(),d.value.needsUpdate=!0}async function p(){try{const o=await X("iluminacion_v2"),l=L*L*4;if(o.byteLength!==l*3+4)throw Error("Dimensiones de iluminaci\xF3n");const g=V(o,l);a=[0,1,2].map(I=>{const x=new r.DataTexture(g.subarray(I*l,(I+1)*l),L,L);return x.name=["Rebote de d\xEDa","Rebote de tarde","Horizonte urbano"][I],x.minFilter=x.magFilter=r.LinearFilter,x}),c.value=a[2],c.value.needsUpdate=!0,f(m),t.value=1}catch(o){console.warn("Iluminaci\xF3n indirecta del barrio no disponible",o)}}function h(){return a?(t.value=1-t.value,t.value===1):null}return{cargar:p,cambiar:f,alternar:h,instalar:o=>{Object.assign(o.uniforms,{reboteCalle:d,horizonteCalle:c,solGI:i,hayLuzDifusa:t}),T(o,luzDifusaGLSL)},acepta:o=>q.has(o.split("-")[0])}}export const sectoresGLSL=`
uniform highp sampler2DArray luzSectores;
uniform vec3 clavesGI[9];
uniform float hayLuzDifusa,horaGI;
uniform vec2 solGI;
vec3 iluminarCalle(vec3 irradiancia,vec3 punto,vec3 normalMundo){
 if(hayLuzDifusa<.5)return cieloAbierto(irradiancia);
 vec2 posicion=(punto.xz+vec2(128.,243.)+normalMundo.xz)/256.;
 vec2 celda=floor(posicion);
 vec2 casilla=mod(celda,3.);
 int capa=int(casilla.x+3.*casilla.y);
 vec3 clave=clavesGI[capa];
 if(clave.z<=0.||any(notEqual(clave.xy,celda)))return cieloAbierto(irradiancia);
 // Los centros de los texeles exteriores pertenecen al sector vecino.
 vec2 uv=(fract(posicion)*128.+1.)/130.;
 vec4 horizonte=textureLod(luzSectores,vec3(uv.x,(uv.y+2.)/3.,float(capa)),0.);


 // Un metro de precisi\xF3n en la planicie y cuatro en el cerro.
 float cota=horizonte.b*255.;
 float sobreCalle=punto.y-(cota-5.+3.*max(0.,cota-80.));
 float local=(1.-smoothstep(4.,27.,sobreCalle))*smoothstep(-7.,-3.,sobreCalle)*
             clave.z*min(1.,horizonte.a*5.);
 // Las sondas est\xE1n en la calle. Un techo toma el cielo de su propia altura.
 local*=1.-max(0.,normalMundo.y)*smoothstep(7.,10.,sobreCalle);
 if(local<=0.)return cieloAbierto(irradiancia);

 // Las dos im\xE1genes de irradiancia tienen alturas independientes. Mezclar
 // colores, nunca coordenadas. En horas centrales se lee una sola imagen.
 vec4 rebote;
 if(horaGI>=1.)rebote=textureLod(luzSectores,vec3(uv.x,(uv.y+1.)/3.,float(capa)),0.);
 else{
  rebote=textureLod(luzSectores,vec3(uv.x,uv.y/3.,float(capa)),0.);
  if(horaGI>0.)rebote=mix(rebote,textureLod(luzSectores,vec3(uv.x,(uv.y+1.)/3.,float(capa)),0.),horaGI);
 }
 float oclusion=max(0.,(horizonte.a-.2)*1.25);
 vec2 cerco=(horizonte.rg-.5)*2.;
 float haciaMuro=dot(normalMundo.xz,cerco);
 float vertical=normalMundo.y;
${F}
}
`;const C=130,B=C*C*4,R=3*B,oe=24;async function re(r,t,d){const c=await fetch("ciudad/luz_v1/"+r+".bin?v="+d,{signal:t});if(!c.ok)throw Error("HTTP "+c.status);const i=await c.arrayBuffer(),a=new Uint8Array(i);if(a[0]!==31||a[1]!==139)return i;const m=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(m).arrayBuffer()}export async function prepararLuz(r,t){if(t!=="base")try{const c=await fetch("ciudad/luz_v1/indice.json",{cache:"no-cache",...Q(3500)});if(!c.ok)throw Error("HTTP "+c.status);const i=await c.json();if(!i?.["0_0"])throw Error("\xCDndice de iluminaci\xF3n incompleto");return luzSectores(r,i)}catch(c){console.warn("Se conserva el atlas general de iluminaci\xF3n",c)}const d=luzDifusa(r);return d.cargar(),d}export function luzSectores(r,t,d=re){const c=new Uint8Array(9*R),i=new r.DataArrayTexture(c,C,C*3,9);i.name="Luz de sectores pr\xF3ximos",i.minFilter=i.magFilter=r.LinearFilter,i.needsUpdate=!0;const a={value:1},m={value:0},f={value:new r.Vector2},p=Array.from({length:9},()=>new r.Vector3),h=new Map,n=new Map,o=new Map,l=new Map,g=e=>(e%3+3)%3;let I=1/0,x=1/0,E=0,U=0;function H(e){Object.assign(e.uniforms,{luzSectores:{value:i},clavesGI:{value:p},horaGI:m,solGI:f,hayLuzDifusa:a}),T(e,sectoresGLSL)}function _(e,u){c.set(u,e.k*R),p[e.k].set(e.i,e.j,.001),i.addLayerUpdate(e.k),i.needsUpdate=!0}async function N(e){const u=new AbortController;let z=!1;const D=setTimeout(()=>{z=!0,u.abort()},1e4);h.set(e.id,u);try{const y=await d(e.id,u.signal,t[e.id]);if(u.signal.aborted||!o.has(e.id))return;if(y.byteLength!==R+4)throw Error("Dimensiones de iluminaci\xF3n");const M=V(y,B,C,"GIS1");l.set(e.id,M),l.size>oe&&l.delete(l.keys().next().value),_(e,M),n.delete(e.id)}catch(y){(z||!u.signal.aborted)&&a.value&&o.has(e.id)&&(n.set(e.id,performance.now()+15e3),console.warn("Sin luz indirecta en "+e.id,y))}finally{clearTimeout(D),h.delete(e.id)}}function W(e,u,z=performance.now()){const D=Math.min(.08,Math.max(0,(z-E)/1e3));if(E=z,!a.value)return;for(const s of p)s.z>0&&s.z<1&&(s.z=Math.min(1,s.z+D*4));const y=Math.abs(e-I)+Math.abs(u-x);if(y>6||y>0&&z>=U){I=e,x=u,U=z+1e3;const s=Math.floor((e+128)/256),G=Math.floor((u+243)/256),w=[];for(let v=s-1;v<=s+1;v++)for(let b=G-1;b<=G+1;b++){const A=v+"_"+b,k=Math.hypot(Math.max(0,Math.abs(e-v*256)-128),Math.max(0,Math.abs(u+115-b*256)-128));k<=195&&t[A]&&w.push({i:v,j:b,id:A,d:k,k:g(v)+3*g(b)})}o.clear();for(const v of w.sort((b,A)=>b.d-A.d))o.set(v.id,v);for(const[v,b]of h)o.has(v)||b.abort();for(const v of n.keys())o.has(v)||n.delete(v)}let M=0;for(const s of o.values()){const G=p[s.k];if(G.z>0&&G.x===s.i&&G.y===s.j)continue;const w=l.get(s.id);if(w){if(M>=2)continue;l.delete(s.id),l.set(s.id,w),_(s,w),M++}else h.size<2&&!h.has(s.id)&&!(z<n.get(s.id))&&N(s)}}function $(){if(a.value=1-a.value,!a.value)for(const e of h.values())e.abort();return!!a.value}function J(){for(let e=0;e<p.length;e++)p[e].z>0&&i.addLayerUpdate(e);i.needsUpdate=!0}function K(e,u){S(e),m.value=e,u&&f.value.set(u.x,u.z)}return{instalar:H,actualizar:W,alternar:$,restaurar:J,cambiar:K,pendientes:()=>h.size,acepta:e=>q.has(e.split("-")[0])}}
