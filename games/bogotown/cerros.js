import{perfilUrbano as Ta}from"./perfilUrbano.js";import{lejosIndice as Pa,sueloLejos as ia}from"./lejosIndice.js";import{arbolesIndice as Ga}from"./arbolesIndice.js";import{selloColores as Ba}from"./lejosColores.js";import{aspectoEdificio as ca}from"./edificios.js";import{torresLejanas as Va,relevados as ka}from"./torresLejanas.js";import{material as _e,lote as Oa,repartir as Ra,copas as Ha,quedanCasas as Ja,CAPA_LEJANA as Te}from"./lejania.js";import{ortoAerea as Wa,ortoGLSL as Ya,verdorGLSL as Ka}from"./ortoAerea.js";import{fachadasLejanas as Qa,material as Xa}from"./fachadasLejanas.js";import{torresReales as Za}from"./torresReales.js";import{topografia as $a}from"./topografia.js";import{T as i,scene as b,camera as h,software as me,mobile as de,renderer as ua,enVuelo as I,mats as fa}from"./render.js";import{fondo as eo,binario as O,lejana as w}from"./relieve.js";import{sombraNubesGLSL as Pe,uniformesNubes as ma}from"./nubes.js";import{aireSimpleGLSL as Ge,luzAire as da,brumaEnAltura as ao}from"./atmosfera.js";import{sombraCerrosGLSL as Be,uniformsCerros as pa}from"./sombraCerros.js";const va=Pe+Be+Ge+Ya+Ka+`
 varying vec3 mundo;
 varying vec3 normalCerro;
 uniform float noche;
 uniform sampler2D sueloLejano;
 uniform vec4 cajaSuelo;
 uniform float aparece;
 #ifdef VUELO
 uniform float enVuelo;
 uniform sampler2D cuadras;
 #endif
 void main(){
  float d=distance(mundo.xz,cameraPosition.xz);
  // Desde el aire, esta ret\xEDcula de 48 m asoma sobre las calles ya montadas.
  // A pie, el suelo de las cuadras deja de pintarse a 525 m de la c\xE1mara (render.js); en vuelo llega hasta
  // la \xFAltima cuadra armada, y de ah\xED en adelante sigue la foto a\xE9rea.
  #ifdef VUELO
  // En los bordes del mapa hay sectores sin malla. Conservar el relieve
  // de respaldo si la cuadra todav\xEDa no est\xE1 publicada.
  if(enVuelo>.5){
   bool puesta=d<1450.&&texture2D(cuadras,(mundo.xz+vec2(128.,243.))/4096.).r>.5;
   #ifdef FUNDIDO
   // La segunda capa: la foto a\xE9rea sobre las cuadras ya puestas, cada vez m\xE1s transparente al acercarse.
   if(!puesta||d<600.)discard;
   #else
   if(puesta)discard;
   #endif
  }else
  #endif
  if(d<215.)discard;
  // El relieve de la terminal sigue hasta 24 km. La bruma de la
  // ciudad ya se encarga del suelo plano por debajo de los cerros.
  if(d>21500.&&fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))<smoothstep(21500.,23500.,d))discard;
  vec3 n=normalize(normalCerro);
  // El campo de las nubes sirve de monte: lomas, rodales y copas. Los mips
  // apagan cada escala cuando deja de distinguirse.
  vec2 st=mundo.xz+vec2(.37,.58)*mundo.y;
  vec3 loma=texture2D(campoNubes,st*(1./2900.)).rgb;
  vec3 rodal=texture2D(campoNubes,mat2(.8,.6,-.6,.8)*st*(1./610.)).rgb;
  vec2 fino=mat2(.6,-.8,.8,.6)*st*(1./173.);
  vec3 copa=texture2D(campoNubes,fino).rgb;
  // Relieve de las copas: la diferencia hacia el sol alumbra un lado y
  // oscurece el otro sin otra malla.
  float contra=texture2D(campoNubes,fino+normalize(rumboSol.xz+1e-4)*.021).r;
  float v=loma.r*.46+rodal.g*.33+copa.r*.21;
  float selva=smoothstep(24.,96.,mundo.y+v*54.-17.);
  float ladera=1.-n.y;
  vec3 monte=mix(vec3(.015,.034,.007),vec3(.047,.078,.015),smoothstep(.30,.70,v));
  // Eucalipto y pino m\xE1s oscuros y azulados que el matorral nativo.
  monte=mix(monte,vec3(.015,.034,.013),smoothstep(.54,.74,rodal.b));
  monte=mix(monte,vec3(.050,.055,.021),smoothstep(.62,.84,loma.g+.75*(rodal.r-.5))*.6);
  // Arenisca y tierra en los cortes empinados.
  monte=mix(monte,vec3(.10,.085,.06),smoothstep(.24,.42,ladera+.20*(rodal.r-.5)+.14*(copa.g-.5))*smoothstep(.56,.80,rodal.b*.5+copa.r*.5)*.6);
  vec3 plano=mix(vec3(.095,.125,.05),vec3(.045,.072,.032),smoothstep(.34,.62,v));
  vec2 uv=(mundo.xz-cajaSuelo.xy)/cajaSuelo.zw;
  if(aparece>0.&&all(greaterThan(uv,vec2(0.)))&&all(lessThan(uv,vec2(1.)))){
   vec4 suelo=texture2D(sueloLejano,uv);
   // El mapa pinta de un verde claro y parejo todo lo que no es calle ni
   // techo. En la ladera manda el monte; v\xEDas y techos s\xED se conservan.
   float verdor=smoothstep(-.004,.035,suelo.g-max(suelo.r,suelo.b));
   plano=mix(plano,suelo.rgb*mix(vec3(.62),vec3(.50,.55,.42),verdor),suelo.a*aparece);
   selva*=1.-suelo.a*aparece*.8*(1.-verdor);
  }
  // En vuelo, la foto a\xE9rea manda en lo plano y en los barrios de ladera. El bosque conserva su monte.
  vec4 foto=ortoEn(mundo.xz);
  if(foto.a>0.)foto.a*=1.-smoothstep(26.,64.,mundo.y)*ortoVerdor(mundo.xz);
  plano=mix(plano,foto.rgb,foto.a);selva*=1.-foto.a;
  float relieve=((copa.r-contra)*1.5+(rodal.r-texture2D(campoNubes,mat2(.8,.6,-.6,.8)*(st+rumboSol.xz*16.)*(1./610.)).r)*1.1)*selva;
  float sol=max(0.,dot(n,rumboSol)+relieve*(.3+dot(n,rumboSol)))*pasoSolar(mundo)*solCerros(mundo);
  // Entre copas y rodales hay sombra propia, tambi\xE9n con el sol alto.
  sol*=mix(1.,.26+.80*smoothstep(.22,.72,copa.r*.62+rodal.r*.38),selva);
  // Las ca\xF1adas reciben menos cielo.
  float abierto=(.62+.38*n.y)*(1.-.45*selva*(1.-smoothstep(.2,.62,copa.r*.6+rodal.r*.4)));
  vec3 color=mix(plano,monte,selva)*(solAire*sol+cieloAire*abierto)*.3183;
  gl_FragColor=vec4(aireSimple(color,d),1.);
  #ifdef FUNDIDO
  gl_FragColor.a=smoothstep(600.,980.,d);
  #endif
 }`;export function cerros(R,ha=()=>!1,g=null){fa.enVuelo=I;const H={value:0},pe=Wa(i,ua,de||me||!g),ba={value:b.userData?.reloj?.rumbo||new i.Vector3(0,1,0)},_=$a(i,eo,H,g?`#define VUELO
`+va:va,ba),y={value:0},J={value:2850},x={value:null},ve={value:0},T=g?new Uint8Array(256):null,P={value:T&&new i.DataTexture(T,16,16,i.RedFormat)};T&&(P.value.wrapS=P.value.wrapT=i.RepeatWrapping,P.value.needsUpdate=!0),_.malla.material&&Object.assign(_.malla.material.uniforms,pe.uniformes,ma,pa,da,{aparece:ve,enVuelo:I,cuadras:P,sueloLejano:x,cajaSuelo:{value:new i.Vector4(...ia.caja)}});const Ve=g&&_.fundir?.();let f=!1,G=!1,S=!1,W=!1,he=0,be=!1,B=!1,Y=0;function ga(r,t){const s=w(r,t);let a=0;for(let o=0;o<8;o++){const e=Math.cos(o*Math.PI/4),n=Math.sin(o*Math.PI/4);a=Math.max(a,s-(w(r+e*700,t+n*700)+w(r+e*1300,t+n*1300)+w(r+e*2100,t+n*2100))/3)}return a}const ke=[5e3,1e4,2e4];let ge=0,K=0;function xe(){ge=0,K=0}function xa(){if(x.value||W||ge>ke.length||K&&performance.now()<K||globalThis.navigator?.onLine===!1)return;W=!0;const r="ciudad/lejos/suelo.webp?v="+ia.version,t=o=>(o.colorSpace=i.SRGBColorSpace,o.flipY=!1,o.anisotropy=8,o),s=o=>{if(W=!1,xe(),globalThis.removeEventListener?.("online",xe),!S&&!B){o.onUpdate?.(),o.dispose();return}x.value=t(o)},a=()=>{W=!1;const o=ke[ge++];o!==void 0&&(K=performance.now()+o),globalThis.addEventListener?.("online",xe,{once:!0})};typeof createImageBitmap=="function"&&b.userData.subirImagen?wa(r,t).then(s,a):new i.TextureLoader().load(r,s,void 0,a)}async function wa(r,t){const s=await fetch(r,de?void 0:{priority:"low"});if(!s.ok)throw Error("Suelo lejano "+s.status);const a=await createImageBitmap(await s.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),o=t(new i.Texture(a)),e=()=>{o.onUpdate=null,a.close()};return await new Promise(n=>{b.userData.subirImagen(o,c=>{c?e():o.onUpdate=e,n()})||(o.onUpdate=e,o.needsUpdate=!0,n())}),o}ua?.domElement?.addEventListener?.("webglcontextrestored",()=>{const r=x.value;r?.image&&!r.image.width&&(r.dispose(),x.value=null)}),b.add(_.malla);let Oe=!1,z=null;const A={value:1},Re={value:1},ya={value:520},we={value:1250},ye={value:260},Ma={value:1500},La={value:320},Me={sombraNubesGLSL:Pe+Be,aireSimpleGLSL:Ge},Q={...pe.uniformes,...ma,...pa,...da,ahora:A,noche:H},X=new i.BoxGeometry,ja=new i.PlaneGeometry;X.setIndex([...X.index.array].filter((r,t)=>t<18||t>=24));const Sa=_e(i,{...Me,uniformes:{...Q,alcance:J,franja:ya,visible:Re}}),Z={value:0},He=_e(i,{...Me,uniformes:{...Q,alcance:we,franja:ye,visible:Z}}),za=_e(i,{...Me,arbol:1,uniformes:{...Q,alcance:Ma,franja:La,visible:Re}});h.layers?.enable(Te);const C=Array.from({length:64},()=>new Map),Le=new Map,D=new Map,$=Va(i,w,ca,H);b.add($.malla);{const r=new Float32Array($.activa.array.length).fill(.001),t={cambio:r,marcar(s){$.activa.array[s]=r[s]>0?1:0}};for(const[s,a]of $.registro)C[s&63].set(s>>>0,{lote:t,i:a,usos:0})}const V=new Map,je=1e3;let Je=-1,Aa=null;const Ca=()=>Aa??=O("lejos/colores",Ba).then(r=>{const t=new DataView(r),s=new Map;for(let a=0;a<t.byteLength;a+=23)s.set(t.getUint32(a,!0),new Uint8Array(r,a+4,19));return s}).catch(r=>(console.warn(r),new Map));function We(r,t,s){for(let a=C[r&63].get(r>>>0);a;a=a.otra)a.usos=Math.max(0,a.usos+(t?1:-1)),!(t?a.usos!==1:a.usos)&&(a.lote.cambio[a.i]=t?s?-.001:-A.value:.001,a.lote.marcar(a.i))}function Se(r,t,s){const[a,o]=r.split("_").map(Number),e=Le.get(Math.floor(a/8)+"_"+Math.floor(o/8)),n=e?.celdas.get(r);n?.[1]&&(e.cambio.fill(t?s?-.001:-A.value:.001,n[0],n[0]+n[1]),e.marcar(n[0],n[1]))}function Da(){if(!R||Je===R.revision)return;Je=R.revision;const r=R.activos;if(g){T.fill(0);for(const t of r.values())T[(t.j&15)*16+(t.i&15)]=255;P.value.needsUpdate=!0}for(const[t,s]of D)if(!r.has(t)){D.delete(t);for(const a of s)We(a,!1);Se(t,!1)}for(const[t,s]of r)if(!D.has(t)){const a=s.d.ids??s.d[1].map(o=>o[0]);D.set(t,a);for(const o of a)We(o,!0);Se(t,!0)}}async function ee(r,t=!1,s=null,a=t?[-1.4375,-1.49365234375,12]:null){const o=s||new DataView(await O(r)),e=o.byteLength/13,n=await Ca(),c=new Float32Array(e*8),L=new Uint8Array(e*20),le=new Float32Array(e).fill(.001),j=new Uint32Array(e),{orden:ta,inicios:q}=a?Ra(e,a[0]*2048,a[1]*2048,l=>[o.getInt16(l*13,!0),o.getInt16(l*13+2,!0)],a[2]):{},Ee=new i.Box3,E=a?[]:null;if(a)for(let l=0;l<q.length-1;l++)q[l+1]>q[l]&&E.push([q[l],q[l+1]-q[l],new i.Box3]);const F=(l,p)=>Math.min(255,Math.round(Math.sqrt(l*p)*255)),ie=new i.Color;for(let l=0,p=0;l<e;l++){t&&l>0&&l%640===0&&await new Promise(requestAnimationFrame);const u=(ta?ta[l]:l)*13,v=l*8,U=l*20,ce=o.getInt16(u,!0),ue=o.getInt16(u+2,!0),Ue=o.getUint8(u+7),Ie=o.getUint32(u+9,!0),ra=o.getUint8(u+8),sa=n.get(Ie);if(sa)L.set(sa,U),c[v+7]=2;else{const d=Math.round(Ue/[3.05,3.14,3.54,3.65,3.54,2.94,4.72,4.21][ra]),Fe=ca(Ie,ra,d),Ne=Fe.color;ie.setHex(Fe.azotea);for(let k=0;k<16;k+=4)L[U+k]=F(Ne.r,.4),L[U+k+1]=F(Ne.g,.4),L[U+k+2]=F(Ne.b,.4);L[U+16]=F(ie.r,.66),L[U+17]=F(ie.g,.66),L[U+18]=F(ie.b,.66),c[v+7]=Fe.uso===2?1:0}j[l]=Ie;const na=o.getUint8(u+4),la=o.getUint8(u+5),qe=w(ce,ue)-8;c[v]=ce,c[v+1]=qe,c[v+2]=ue,c[v+3]=o.getUint8(u+6)*Math.PI/128,c[v+4]=na,c[v+5]=Ue+8,c[v+6]=la;const fe=(na+la)*.5;if(E)for(;l>=E[p][0]+E[p][1];)p++;for(const d of E?[Ee,E[p][2]]:[Ee])d.min.x=Math.min(d.min.x,ce-fe),d.max.x=Math.max(d.max.x,ce+fe),d.min.z=Math.min(d.min.z,ue-fe),d.max.z=Math.max(d.max.z,ue+fe),d.min.y=Math.min(d.min.y,qe),d.max.y=Math.max(d.max.y,qe+Ue+8)}const N=Oa(i,{nombre:s?a?"Casas lejanas":"Perfil de Bogot\xE1":t?"Panor\xE1mica de las cuadras":"Perfil urbano lejano",geometria:X,material:a&&s?He:Sa,materialTeselas:He,forma:c,tono:L,cambio:le,caja:Ee,teselas:E,capa:a?Te:0});N.ids=j;for(let l=0;l<e;l++){if(ka.has(j[l])){le[l]=-.001;continue}const p=C[j[l]&63],u=p.get(j[l]),v=V.has(j[l]);v&&(le[l]=-.001),p.set(j[l],{lote:N,i:l,usos:v?je:0,otra:u})}const _a=new Set(j);for(const l of D.values())for(const p of l)if(_a.has(p>>>0))for(let u=C[p&63].get(p>>>0);u;u=u.otra)u.lote===N&&!u.usos++&&(le[u.i]=-.001);t&&!s&&(z=N);for(const l of N.mallas)a&&(l.visible=!1),b.add(l);return N}const ae=new Map;let Ye=!1,ze,Ea,oe=[],Ke=1/0,Qe=1/0,Ae=!1,Ce=[],te=!1;const m=new Map,M=new Map;let De=[],re=!1,se=null;function ne(r){for(const t of r.ids??[]){const s=C[t&63];let a=s.get(t),o=null,e=null;for(;a;a=a.otra)a.lote!==r&&(o?o.otra=a:e=a,o=a);o&&(o.otra=void 0),e?s.set(t,e):s.delete(t)}r.soltar()}const Xe={registrar(r){const t=new Set;for(const s of D.values())for(const a of s)t.add(a>>>0);r.ids.forEach((s,a)=>{const o=C[s&63];if(!V.has(s)){V.set(s,r);for(let n=o.get(s);n;n=n.otra)n.usos||(n.lote.cambio[n.i]=-A.value,n.lote.marcar(n.i)),n.usos+=je}const e=t.has(s);e?r.cambio[a]=-.001:r.cambio[a]=A.value,o.set(s,{lote:r,i:a,usos:e?1:0,otra:o.get(s)})})},olvidar(r){for(const t of new Set(r.ids)){const s=C[t&63];let a,o;for(let e=s.get(t);e;e=e.otra)e.lote!==r&&(o?o.otra=e:a=e,o=e);if(o&&(o.otra=void 0),a?s.set(t,a):s.delete(t),V.get(t)===r){V.delete(t);for(let e=a;e;e=e.otra)e.usos-=je,e.usos<=0&&(e.usos=0,e.lote.cambio[e.i]=.001,e.lote.marcar(e.i))}}}},Ua=g&&!de&&!me?Qa({T:i,scene:b,suelo:w,cubo:X,...Xe,fabrica:()=>Xa(i,{sombraGLSL:Pe+Be,aireSimpleGLSL:Ge,uniformes:Q})}):null,Ia=de||me?null:Za({T:i,scene:b,mats:fa,...Xe}),Ze=(r,t,s,a)=>Math.hypot(Math.max(0,Math.abs(r-s)-1024),Math.max(0,Math.abs(t-a)-1024));function qa(r,t){const s=([e,n])=>Ze(r,t,e*2048+1024,n*2048+1024),a=S?4600:f?1500:0;for(const[e,n]of m)s(e)>a+600&&(m.delete(e),n&&ne(n));Ce=a?Pa.filter(e=>!m.has(e)&&s(e)<a).sort((e,n)=>s(e)-s(n)):[];const o=([e,n])=>Ze(r,t,e*2048+896,n*2048+781);for(const[e,n]of M)(!f||o(e)>2400)&&(M.delete(e),Le.delete(e[0]+"_"+e[1]),n?.soltar());De=f?Ga.filter(e=>!M.has(e)&&o(e)<1750).sort((e,n)=>o(e)-o(n)):[]}function Fa(){if(se){const{paso:o,bloque:e}=se,n=o.next();if(!n.done)return;if(se=null,re=!1,!M.has(e))return n.value.soltar();M.set(e,n.value),Le.set(e[0]+"_"+e[1],n.value);for(const c of D.keys())Math.floor(c.split("_")[0]/8)===e[0]&&Se(c,!0,!0);for(const c of n.value.mallas)b.add(c);return}if(De.length&&!re){const o=De.shift();re=!0,M.set(o,null),O("arboles/"+o[0]+"_"+o[1],o[2]).then(e=>{se={bloque:o,paso:Ha(i,e,o[0],o[1],w,ja,za)}}).catch(e=>{M.delete(o),re=!1,console.warn(e)})}if(!(S||f)||!Ce.length||te)return;const r=Ce.shift(),[t,s,a]=r;te=!0,m.set(r,null),O("lejos/"+t+"_"+s,a).then(o=>m.has(r)?ee(null,!0,new DataView(o),[t,s,4]):null).then(o=>{o&&(m.has(r)?m.set(r,o):ne(o))}).catch(o=>{m.delete(r),console.warn(o)}).finally(()=>{te=!1})}function Na(r,t){if(Math.abs(Ke-r)+Math.abs(Qe-t)>125||f!==Ye){Ke=r,Qe=t,Ye=f;const a=Math.max(ga(r,t),g?.()||0);S=a>(S?22:30),G=a>(G?35:45),qa(r,t);const o=([e,n])=>Math.hypot(Math.max(0,Math.abs(r-e)-1024),Math.max(0,Math.abs(t-n)-1024));for(const[e,n]of ae)o(e)<(G?5200:3350)||(ae.delete(e),ne(n));oe=Ta.filter(e=>!ae.has(e)&&o(e)<(G?4600:3050)),oe.sort((e,n)=>o(e)-o(n))}if((S||B)&&xa(),Fa(),!oe.length||Ae)return;if(!ze){Ea??=O("urbana/perfil").then(a=>{ze=a}).catch(console.warn);return}const s=oe.shift();Ae=!0,ee(null,!1,new DataView(ze,s[2],s[3])).then(a=>{ae.set(s,a)}).catch(console.warn).finally(()=>{Ae=!1})}function $e(r,t){const{min:s,max:a}=r.geometry.boundingBox,{x:o,z:e}=h.position;return Math.hypot(Math.max(0,s.x-o,o-a.x),Math.max(0,s.z-e,e-a.z))<t}ee("siluetas").catch(console.warn);const ea={value:560},aa={value:120};let oa=0;return(r,t=1/60)=>{const s=h.position?.y||0,a=Math.min(.1,Math.max(0,t));if(A.value+=a,g){const e=g();if(I.value=e>8?1:0,Ve&&(Ve.visible=I.value>0),ao(e),Number.isFinite(h.position?.x)){const{x:n,z:c}=h.position;pe.actualizar(n,c,I.value>0,a),Ua?.actualizar(n,c,I.value>0)}}Y=ha()?Y+a:0,B=Y>3.2,be=Y>4,f=be&&!me,Number.isFinite(h.position?.x)&&(Na(h.position.x,h.position.z),Ia?.actualizar(h.position.x,h.position.z,f||I.value>0)),!Oe&&(s>43||f)&&(Oe=!0,ee("siluetasMedias",!0).catch(console.warn));const o=G&&(!te||m.size>3);y.value=Math.min(1,Math.max(0,y.value+a*(o?.6:-1.2))),ve.value=x.value?Math.min(be?1:y.value,ve.value+a*.6):0,J.value=2850+1750*y.value,Z.value=f?1:y.value,we.value=f?1250+(J.value-1250)*y.value:J.value,ye.value=260+260*y.value,ea.value=Z.value>.5?we.value:560,aa.value=Z.value>.5?ye.value:120,oa<5&&(oa+=a)>=5&&globalThis.__clayImport("./mariposaLejana.js").then(e=>{const n=e.mariposaLejana(i,w,{alcance:ea,franja:aa});n.layers.set(Te),b.add(n)}).catch(console.warn),Da(),z&&(z.entero.visible=s>(z.entero.visible?24:32));for(const e of z?[z,...m.values()]:m.values())if(e){e!==z&&(e.entero.visible=y.value>0);for(const n of e.partes)n.visible=f&&!e.entero.visible&&$e(n,1250)&&Ja(n,A.value)}for(const e of M.values())if(e)for(const n of e.partes)n.visible=$e(n,1500);if(he=S?0:he+a,he>8&&(x.value&&!B||m.size&&!f)&&(B||(x.value?.dispose(),x.value=null),!f)){for(const e of m.values())e&&ne(e);m.clear()}H.value=r,_.seleccionar(h)}}
