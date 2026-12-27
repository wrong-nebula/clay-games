export const SEGUNDOS=.45,CAPA_LEJANA=4,TESELA=512;import{radioCopas as _}from"./nivelGrafico.js";import{ortoGLSL as H}from"./ortoAerea.js";const E=8,I=20,L=(1/SEGUNDOS).toFixed(3),P=Math.fround(L);export function quedanCasas(a,x){const u=a.geometry,{data:s,offset:l}=u.attributes.cambio,i=a.userData;if(i.versionCambio!==s.version){let m=0;for(let t=l,h=t+u.instanceCount;t<h;t++){const y=s.array[t];if(y>=0){m=1/0;break}m=Math.max(m,-y)}i.ultimoRetiro=m,i.versionCambio=s.version}return Math.fround(Math.fround(x)-i.ultimoRetiro)*P<=1}export function material(a,{sombraNubesGLSL:x,aireSimpleGLSL:u,uniformes:s,arbol:l=0,radioArbol:i=476}){return new a.ShaderMaterial({uniforms:{...s,arbol:{value:l},radioCopas:_},vertexShader:x+`
   uniform float radioCopas;
   attribute vec4 lugar,talla,muroE,muroO,muroS,muroN,techo;
   attribute float cambio;
   uniform vec3 solAire,cieloAire,rumboSol;
   uniform float alcance,franja,ahora,arbol,ortoHay;
   varying vec3 tono,luzV,baseV;
   varying vec4 forma;
   varying float distancia,planta,oficina,modulo,fundido;
   varying vec4 lugarV;
   void main(){
    distancia=length(lugar.xz-cameraPosition.xz);
    // cambio>0: a la vista desde ese instante. cambio<0: retir\xE1ndose desde ese instante.
    float t=clamp((ahora-abs(cambio))*${L},0.,1.);
    fundido=cambio>0.?t:1.-t;
    float atras=cambio<0.?1.:0.;
    // La copa cercana se deshace con el mismo patr\xF3n entre ${i-48} y ${i} m (render.js):
    // la lejana ocupa justo los p\xEDxeles que aqu\xE9lla suelta.
    if(arbol>.5)fundido=max(fundido,smoothstep(radioCopas-48.,radioCopas,distancia));
    // En la ladera el terreno ya trae pintado su bosque: all\xED las copas terminan donde terminaban.
    if(arbol>.5)fundido*=1.-smoothstep(20.,59.,lugar.y)*smoothstep(476.,640.,distancia);
    if(fundido<=0.||distancia>alcance){gl_Position=vec4(2.,2.,2.,1.);return;}
    // En el l\xEDmite se hunden en el terreno: fundirlos con un color de
    // cielo dejaba bloques pastel delante de los cerros.
    float hundido=smoothstep(alcance-franja,alcance-10.,distancia);
    vec3 p,n;
    forma=vec4(0.);baseV=vec3(0.);oficina=-1.;planta=modulo=0.;
    if(arbol>.5){
     vec2 haciaOjo=normalize(cameraPosition.xz-lugar.xz+1e-4);
     vec3 derecha=vec3(haciaOjo.y,0.,-haciaOjo.x);
     p=lugar.xyz+derecha*position.x*2.1*talla.x;
     p.y+=(position.y+.5)*talla.y*(1.-hundido);
     n=vec3(0.,1.,0.);
     float centro=(talla.z+talla.y)*.5,alto=(talla.y-talla.z)*.54;
     forma=vec4(position.x*2.1,((position.y+.5)*talla.y-centro)/alto,talla.w,talla.x);
     tono=muroE.rgb*muroE.rgb;baseV=techo.rgb*techo.rgb;
     planta=pasoSolar(p)*solCerros(p);
     luzV=vec3(smoothstep(20.,59.,p.y),haciaOjo);
    }else{
     float c=cos(lugar.w),s=sin(lugar.w);
     vec3 q=position*talla.xyz;
     p=vec3(c*q.x-s*q.z,q.y+talla.y*(.5-hundido),s*q.x+c*q.z)+lugar.xyz;
     n=vec3(c*normal.x-s*normal.z,normal.y,s*normal.x+c*normal.z);
     float sol=max(dot(n,rumboSol),0.);
     if(sol>0.)sol*=pasoSolar(p)*solCerros(p);
     // Las calles angostas tapan parte del cielo hacia la base.
     float abierto=n.y>.5?1.:mix(.42,.74,position.y+.5);
     luzV=(solAire*sol+cieloAire*abierto)*.3183;
     vec4 muro=normal.x>.5?muroE:normal.x<-.5?muroO:normal.z>.5?muroS:muroN;
     tono=n.y>.5?techo.rgb*techo.rgb:muro.rgb*muro.rgb;
     // Desde el aire, la pared en sombra recibe tambi\xE9n la calle y el edificio de enfrente:
     // con s\xF3lo cielo tira a morado.
     if(n.y<.5&&ortoHay>0.){
      vec3 gris=vec3(dot(cieloAire,vec3(.2126,.7152,.0722)));
      luzV=mix(luzV,(solAire*sol+mix(cieloAire,gris,.55)*abierto*.92)*.3183+solAire*vec3(.060,.048,.034)*(1.-sol)*(.8-.4*position.y),ortoHay);
     }
     bool medido=talla.w>1.5;
     // De lejos se mezclan ventanas, balcones y mugre: menos croma. Junto a las
     // cuadras cargadas conserva el suyo, que es el que tendr\xE1 al detallarse.
     tono*=mix(vec3(1.),n.y>.5?vec3(1.):vec3(.93,.82,.72),ortoHay);
     tono=mix(tono,vec3(dot(tono,vec3(.2126,.7152,.0722))),mix(medido?.18:.38,medido?.08:.16,ortoHay)*smoothstep(450.,1700.,distancia));
     planta=(position.y-.5)*talla.y*.314;
     oficina=n.y>.5?-1.:medido?2.+muro.a:talla.w;
     modulo=abs(normal.z)>.5?position.x*talla.x:position.z*talla.z;
     modulo=modulo*.3+.327;
    }
    // La foto a\xE9rea se inclina con la altura: en las torres el techo queda corrido.
    lugarV=vec4(p.xz,lugar.x*.013+lugar.z*.029,1.-smoothstep(28.,52.,talla.y));
    vec4 vista=viewMatrix*vec4(p,1.);
    // Al retirarse, por delante de la fachada real y en el mismo p\xEDxel.
    vista.xyz*=1.-atras*min(.012,4./max(1.,-vista.z));
    gl_Position=projectionMatrix*vista;
   }`,fragmentShader:u+H+`
   varying vec4 lugarV;
   varying vec3 tono,luzV,baseV;
   varying vec4 forma;
   varying float distancia,planta,oficina,modulo,fundido;
   uniform float visible,arbol,noche;
   void main(){
    float f=fundido*visible;
    if(f<1.&&fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>=f)discard;
    vec3 color;
    if(arbol>.5){
     vec2 e=forma.xy;
     float r=dot(e,e),fase=forma.z*6.283;
     // Racimos: dos ondas cruzadas, distintas en cada \xE1rbol, muerden el borde y sombrean el interior.
     float hoja=.5+.25*sin(e.x*5.1+fase)*sin(e.y*4.3+fase*2.7)+.25*sin(e.x*9.7-e.y*3.1+fase*1.9)*sin(e.y*8.9+e.x*2.3+fase*.7);
     bool copa=r<1.12-.62*hoja;
     if(!copa&&(e.y>-.2||abs(e.x)*forma.w>.16))discard;
     if(copa){
      vec3 ojo=vec3(luzV.y,0.,luzV.z),derecha=vec3(ojo.z,0.,-ojo.x);
      vec3 n=normalize(derecha*e.x*.72+vec3(0.,.83+.43*e.y,0.)+ojo*.35*sqrt(max(0.,1.-r)));
      color=mix(baseV,tono,smoothstep(-.45,.1,e.y))*vec3(.154,.260,.065)*(.62+.62*hoja);
      color*=(solAire*max(dot(n,rumboSol),0.)*planta+cieloAire*(.55+.45*n.y))*.3183;
     }else color=vec3(.060,.045,.030)*(solAire*.25*planta+cieloAire*.6)*.3183;
    }else{
     color=tono*luzV;
     if(oficina<0.){
      vec4 o=ortoEn(lugarV.xy);
      color=mix(color,o.rgb*luzV,o.a*lugarV.w*.94);
     }
     float huella=fwidth(planta),huellaX=fwidth(modulo);
     if(oficina>=0.){
      float bandas=smoothstep(.17,.29,abs(fract(planta)-.5));
      float ventana=mix(bandas,.54,smoothstep(.12,.85,huella));
      float hueco=1.-smoothstep(.22,.38,abs(fract(modulo)-.5));
      hueco=mix(hueco,.6,smoothstep(.16,.9,huellaX));
      // El vidrio lejano devuelve sobre todo cielo.
      if(ortoHay>0.){
       // Desde el aire: vanos marcados hasta m\xE1s lejos, cada uno con su reflejo, y losas entre pisos.
       ventana=mix(bandas,.54,smoothstep(.34,1.25,huella));
       hueco=mix(1.-smoothstep(.22,.38,abs(fract(modulo)-.5)),.6,smoothstep(.34,1.25,huellaX));
       float azar=fract(sin(dot(floor(vec2(modulo,planta))+lugarV.z,vec2(12.9898,78.233)))*43758.5453);
       azar=mix(azar,.45,smoothstep(.3,1.1,max(huella,huellaX)));
       vec3 vidrio=mix(vec3(.02)*luzV+cieloAire*.012,vec3(.09)*luzV+cieloAire*.10,azar*azar*azar);
       color*=1.+.16*smoothstep(.40,.47,abs(fract(planta)-.5))*(1.-smoothstep(.2,.7,huella));
       float g=oficina-2.;
       color=mix(color,vidrio,oficina<1.5?ventana*mix(hueco*.95,.88,oficina):min(.92,ventana*hueco*(.7+g)));
      }else if(oficina<1.5)color=mix(color,vec3(.03)*luzV+cieloAire*.085,ventana*mix(hueco*.77,.83,oficina));
      else{
       // El mismo dibujo de vanos, con la parte de vidrio que tiene el modelo.
       float g=oficina-2.,q=ventana*hueco;
       color=mix(color,vec3(.03)*luzV+cieloAire*.28,g<.32?q*g*3.1:1.-(1.-q)*(1.-g)*1.47);
      }
     }
    }
    gl_FragColor=vec4(aireSimple(color,distancia),1.);
    // El mismo oscurecido de las copas de ladera que lleva la cercana (render.js).
    if(arbol>.5)gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(vec3(.098,.165,.135),vec3(.041,.049,.069),noche),smoothstep(140.,365.,distancia)*luzV.x*(1.-ortoHay));
   }`})}export function lote(a,{nombre:x,geometria:u,material:s,materialTeselas:l=s,forma:i,tono:m,cambio:t,caja:h,teselas:y,capa:e=0}){const c=t.length,g=new a.InstancedInterleavedBuffer(i,E),B=new a.InstancedInterleavedBuffer(m,I),w=new a.InstancedInterleavedBuffer(t,1).setUsage(a.DynamicDrawUsage);function q(o,r,n,b,U){const d=new a.InstancedBufferGeometry;d.setIndex(u.index);for(const p of["position","normal"])d.setAttribute(p,u.attributes[p]);d.setAttribute("lugar",new a.InterleavedBufferAttribute(g,4,o*E)),d.setAttribute("talla",new a.InterleavedBufferAttribute(g,4,o*E+4)),["muroE","muroO","muroS","muroN","techo"].forEach((p,z)=>d.setAttribute(p,new a.InterleavedBufferAttribute(B,4,o*I+z*4,!0))),d.setAttribute("cambio",new a.InterleavedBufferAttribute(w,1,o)),d.instanceCount=r,d.boundingBox=n,d.boundingSphere=n.getBoundingSphere(new a.Sphere);const f=new a.Mesh(d,U);return f.name=b,f.renderOrder=8,f.matrixAutoUpdate=!1,e&&f.layers.set(e),f}const V=h?q(0,c,h,x,s):null,S=y?y.map(([o,r,n])=>q(o,r,n,x+" \xB7 tesela",l)):[];return{n:c,cambio:t,entero:V,partes:S,mallas:V?[V,...S]:S,marcar(o,r=1){const n=w.updateRanges[0];if(n){const b=Math.min(n.start,o);n.count=Math.max(n.start+n.count,o+r)-b,n.start=b}else w.addUpdateRange(o,r);w.needsUpdate=!0},soltar(){for(const o of this.mallas)o.removeFromParent(),o.geometry.dispose()}}}export function repartir(a,x,u,s,l=4){const i=new Uint32Array(l*l+1),m=new Uint8Array(a),t=new Uint32Array(a),h=e=>Math.max(0,Math.min(l-1,Math.floor(e/TESELA)));for(let e=0;e<a;e++){const[c,g]=s(e);m[e]=h(g-u)*l+h(c-x),i[m[e]+1]++}for(let e=0;e<l*l;e++)i[e+1]+=i[e];const y=i.slice();for(let e=0;e<a;e++)t[y[m[e]]++]=e;return{orden:t,inicios:i}}export function*copas(a,x,u,s,l,i,m){const t=new DataView(x),h=(x.byteLength-128)/11,y=u*2048-384,e=s*2048-499,c=new Float32Array(h*E),g=new Uint8Array(h*I),B=new Float32Array(h).fill(.001),w=new Map,q=[],V=(o,r)=>{const n=o/r,b=n<=.04045?n/12.92:((n+.055)/1.055)**2.4;return Math.round(Math.sqrt(b)*255)};for(let o=0,r=0;o<64;o++){const n=t.getUint16(o*2,!0),b=o>>2;w.set(u*8+(b&3)*2+(o&1)+"_"+(s*8+(b>>2)*2+(o>>1&1)),[r,n]),o&3||q.push([r,0,new a.Box3]);const U=q[b];for(const d=r+n;r<d;r++){const f=128+r*11,p=y+t.getUint16(f,!0)*.1,z=e+t.getUint16(f+2,!0)*.1,C=l(p,z)-.2,F=t.getUint8(f+4)*.1,A=t.getUint8(f+6)*.1,j=r*E;c[j]=p,c[j+1]=C,c[j+2]=z,c[j+4]=A,c[j+5]=F,c[j+6]=t.getUint8(f+5)*.1,c[j+7]=(p*7.31+z*3.17)%1;for(let M=0;M<2;M++){const O=t.getUint16(f+7+M*2,!0),D=r*I+M*16;g[D]=V(O>>11,31),g[D+1]=V(O>>5&63,63),g[D+2]=V(O&31,31)}const v=U[2];U[1]++,p-A<v.min.x&&(v.min.x=p-A),p+A>v.max.x&&(v.max.x=p+A),z-A<v.min.z&&(v.min.z=z-A),z+A>v.max.z&&(v.max.z=z+A),C<v.min.y&&(v.min.y=C),C+F>v.max.y&&(v.max.y=C+F),r%640===639&&(yield)}}const S=lote(a,{nombre:"Copas lejanas",geometria:i,material:m,forma:c,tono:g,cambio:B,teselas:q.filter(o=>o[1]),capa:CAPA_LEJANA});return S.celdas=w,S}
