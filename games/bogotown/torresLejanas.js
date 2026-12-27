import{torres as j,inexistentes as K}from"./torresAltasDatos.js";import{santuarios as U}from"./santuariosLejanos.js";import{sombraNubesGLSL as Q,uniformesNubes as W}from"./nubes.js";import{aireSimpleGLSL as X,luzAire as Y}from"./atmosfera.js";import{sombraCerrosGLSL as Z,uniformsCerros as T}from"./sombraCerros.js";export const relevados=new Set([...j.map(v=>v[0]).filter(Boolean),...K]);export function torresLejanas(v,_,O,R={value:0}){const z=[],L=[],M=[],k=[],E=[],F=[],h=new v.Color,H=new v.Color,P=new Float32Array(j.length+U.length).fill(1),y=new Map;for(const[x,[t,g,A,m,u,G,b,n]]of j.entries()){const C=O(t,g,A),N=_(m,u);b===null?h.copy(C.color):h.setHex(b),H.setHex(C.azotea),t&&!y.has(t)&&y.set(t,x),t||(P[x]=2);const J=t?y.get(t):x,D=(e,i,l,f)=>{const s=z.length/3,o=[1,2].map(r=>e[r].map((d,p)=>d-e[0][p])),c=[o[0][1]*o[1][2]-o[0][2]*o[1][1],o[0][2]*o[1][0]-o[0][0]*o[1][2],o[0][0]*o[1][1]-o[0][1]*o[1][0]],a=Math.hypot(...c);e.forEach((r,d)=>{z.push(...r),L.push(...c.map(p=>p/a)),M.push(l.r,l.g,l.b),k.push(i[d][0],i[d][1],f,J),E.push(m,u)});for(let r=1;r<e.length-1;r++)F.push(s,s+r,s+r+1)},I=(e,i,l,f)=>{let s=0;for(let a=0;a<e.length;a++){const[r,d]=e[a],[p,w]=e[(a+1)%e.length];s+=r*w-d*p}s>0&&(e=e.toReversed());const o=N+i,c=N+l;for(let a=0;a<e.length;a++){const[r,d]=e[a],[p,w]=e[(a+1)%e.length],q=Math.hypot(p-r,w-d)/2;D([[m+r,o,u+d],[m+p,o,u+w],[m+p,c,u+w],[m+r,c,u+d]],[[-q,l-i],[q,l-i],[q,0],[-q,0]],h,f)}D(e.map(([a,r])=>[m+a,c,u+r]),e.map(()=>[0,0]),H,-1)};n.forEach(([e,i],l)=>{const f=[];for(let s=0;s<i.length;s+=2)f.push([i[s],i[s+1]]);if(I(f,l<n.length-1?n[l+1][0]:-6,e,G),n.length===1){const s=[0,1].map(o=>f.reduce((c,a)=>c+a[o],0)/f.length);I(f.map(o=>o.map((c,a)=>s[a]+(c-s[a])*.45)),e,e+4,-1)}})}for(const[x,t]of U.entries()){const g=j.length+x;y.set(t.id,g),t.dibujar((A,m,u,G)=>{const b=z.length/3;h.set(m),A.forEach((n,C)=>{z.push(...n),L.push(...u),M.push(h.r,h.g,h.b),k.push(G[C],t.y,3+(t.realce??1),g),E.push(t.x,t.z)});for(let n=1;n<A.length-1;n++)F.push(b,b+n,b+n+1)},_)}const B=new v.BufferGeometry,V=(x,t,g)=>B.setAttribute(x,new v.Float32BufferAttribute(t,g));V("position",z,3),V("normal",L,3),V("tono",M,3),V("dato",k,4),V("centro",E,2),B.setIndex(F);const $=new v.ShaderMaterial({uniforms:{...W,...T,...Y,noche:R,activas:{value:P}},vertexShader:Q+Z+`attribute vec3 tono;attribute vec4 dato;attribute vec2 centro;
   uniform vec3 solAire,cieloAire,rumboSol;
   uniform float activas[${j.length+U.length}];
   varying vec3 tonoV,luzV;varying vec3 datoV;varying float distancia;
   void main(){
    distancia=length(centro-cameraPosition.xz);
    float estado=activas[int(dato.w+.5)];
    if(estado<.5||(estado>1.5&&distancia<310.)){gl_Position=vec4(2.,2.,2.,1.);return;}
    // Un santuario mide 60 m: a 7 km ser\xEDan cuatro p\xEDxeles. Crece desde su base con la distancia, de modo que
    // de 5 km en adelante se vea casi del mismo tama\xF1o; de cerca, donde lo releva el modelo, va a su medida.
    vec3 punto=position;
    float crece=min(6.2,1.+.0004*max(0.,distancia-800.)),sale=smoothstep(700.,1700.,distancia);
    // Una estatua sola crece un poco m\xE1s: dato.z trae 3 m\xE1s su realce.
    if(dato.z>4.01)crece*=1.+(dato.z-4.)*smoothstep(1450.,2900.,distancia);
    if(dato.z>3.5&&dato.x<-1.5){
     // El monte de atr\xE1s: una loma arbolada siempre al otro lado del templo, para que el blanco se recorte contra verde y
     // no contra una nube. Se alza lo que haga falta para asomar por encima visto desde abajo. Hacia ac\xE1 de 1.700 m se
     // hunde, mientras salen los \xE1rboles sembrados, que son los del modelo de cerca.
     vec2 v=normalize(centro-cameraPosition.xz);
     float s=position.x-centro.x,atras=45.*crece;
     punto=vec3(centro.x-v.y*s*crece+v.x*atras,dato.y+(position.y-dato.y-60.*(1.-sale))*crece+max(0.,dato.y-cameraPosition.y)*atras/distancia,centro.y+v.x*s*crece+v.y*atras);
    }else if(dato.z>3.5&&dato.x<-1.1)punto.y-=60.*sale;
    else if(dato.z>3.5)punto=mix(vec3(centro.x,dato.y,centro.y),position,crece);
    float sol=max(dot(normal,rumboSol),0.);
    if(sol>0.)sol*=pasoSolar(position)*solCerros(position);
    luzV=(solAire*sol+cieloAire*(normal.y>.5?1.:.68))*.3183;
    tonoV=tono;datoV=dato.xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(punto,1.);
   }`,fragmentShader:X+`uniform float noche;varying vec3 tonoV,luzV;varying vec3 datoV;varying float distancia;
   // Franja que se vuelve su promedio cuando ya no cabe en un p\xEDxel.
   float franja(float v,float lleno){
    float w=fwidth(v);
    return mix(1.-smoothstep(lleno*.5-w,lleno*.5+w,abs(fract(v)-.5)),lleno,smoothstep(.35,.9,w));
   }
   void main(){
    vec3 c=tonoV*.34;
    float r=datoV.z,u=datoV.x,bajo=datoV.y;
    // Santuario: su color entero, y de noche el ba\xF1o de los reflectores.
    // Un ba\xF1o negativo es monte: de lejos se oscurece para que el blanco se recorte contra \xE9l.
    if(r>3.5)c=mix(tonoV,min(tonoV,vec3(.017,.031,.012)),u<0.?smoothstep(600.,1700.,distancia):0.)*(luzV+noche*max(u,0.)*vec3(.24,.205,.15)*(1.+2.*smoothstep(700.,4000.,distancia)));
    else if(r>-.5){
     float piso=franja(bajo/3.5,.62),modulo=franja(u/3.2+.5,.66);
     vec3 vidrio=vec3(.025)*luzV+cieloAire*.055;
     if(r<.5)c=mix(c*luzV,vidrio,piso*modulo*.8);
     else if(r<1.5)c=mix(c*luzV,vidrio,piso*.62);
     // Colpatria: nervios claros de arriba abajo y corona encendida.
     else if(r<2.5){c=mix(vidrio*.7,vec3(.40,.385,.35)*luzV,franja(u/3.1,.34));if(bajo<7.)c=vec3(.62,.61,.58)*luzV;}
     // Atrio: vidrio claro con el arriostre rojo.
     else{
      c=mix(c*luzV,vidrio*1.25,.55);
      float z=abs(fract(bajo/66.)-.5)*2.,d=abs(abs(u)/19.-z)*19.,w=max(fwidth(u),fwidth(bajo));
      c=mix(c,vec3(.27,.05,.03)*luzV,(1.-smoothstep(.9,.9+w,d))*min(1.,1.8/max(w,.01)));
     }
    }else c*=luzV;
    // De muy lejos quedan de dos p\xEDxeles de ancho y del mismo azul del cerro. El sol
    // en la fachada es lo que las separa: se refuerza a partir de 5 km.
    if(r>3.5){
     // Al santuario se le quita parte de la bruma: el blanco se separa del cerro y la teja del cielo.
     gl_FragColor=vec4(aireSimple(c,distancia*(u<0.?.25:.35)),1.);return;
    }
    c=mix(c,(c+vec3(.10)*luzV)*2.3,smoothstep(5000.,10500.,distancia));
    gl_FragColor=vec4(aireSimple(c,distancia),1.);
   }`}),S=new v.Mesh(B,$);return S.name="Torres en el horizonte",S.renderOrder=8,S.frustumCulled=!1,{malla:S,registro:y,activa:{array:P,needsUpdate:!1}}}
