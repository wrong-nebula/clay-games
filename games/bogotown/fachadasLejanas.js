import{fachadasIndice as sa}from"./fachadasIndice.js";import{binario as la}from"./relieve.js";import{SEGUNDOS as ca}from"./lejania.js";const M=2048,q=20,h=.85;export function material(e,{sombraGLSL:y,aireSimpleGLSL:V,uniformes:x}){return new e.ShaderMaterial({uniforms:{...x,lamina:{value:null},tamano:{value:new e.Vector2}},side:e.DoubleSide,vertexShader:y+`
   attribute vec4 sitio,ejes,ancho,alto,hoja;attribute vec3 techoHoja;attribute float cambio;
   uniform vec3 solAire,cieloAire,rumboSol;uniform float ahora;uniform vec2 tamano;
   varying vec2 uvV;varying vec3 luzV;varying float distancia,fundido;
   void main(){
    float t=clamp((ahora-abs(cambio))*${(1/ca).toFixed(3)},0.,1.);
    fundido=cambio>0.?t:1.-t;
    if(fundido<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
    vec3 k=position+.5;
    float x=mix(ancho.x,ancho.y,k.x),z=mix(ancho.z,ancho.w,k.z),y=mix(alto.x,alto.y,k.y);
    vec3 p=vec3(sitio.x+ejes.x*x+ejes.z*z,sitio.y+y-(k.y<.5?6.:0.),sitio.z+ejes.y*x+ejes.w*z);
    vec2 d=normalize(ejes.xy),f=normalize(ejes.zw);
    vec3 n=vec3(d.x*normal.x+f.x*normal.z,normal.y,d.y*normal.x+f.y*normal.z);
    distancia=length(p.xz-cameraPosition.xz);
    // Orden en la l\xE1mina: frente, derecha, fondo, izquierda. El techo va aparte.
    float W=hoja.z,D=hoja.w,H=alto.z;vec2 o;
    if(normal.y>.5)o=techoHoja.xy+vec2(x,z)/${h};
    else{
     float u=normal.z<-.5?x/${h}:normal.x>.5?W+z/${h}:normal.z>.5?W+D+x/${h}:2.*W+D+z/${h};
     o=hoja.xy+vec2(u,(H-y)/${h});
    }
    uvV=o/tamano;
    float sol=max(dot(n,rumboSol),0.);
    if(sol>0.)sol*=pasoSolar(p)*solCerros(p);
    float abierto=n.y>.5?1.:mix(.42,.78,k.y);
    luzV=(solAire*sol+cieloAire*abierto)*.3183;
    // La misma luz de sombra que las cajas del perfil (lejania.js).
    if(n.y<.5){
     vec3 gris=vec3(dot(cieloAire,vec3(.2126,.7152,.0722)));
     luzV=(solAire*sol+mix(cieloAire,gris,.55)*abierto*.92)*.3183+solAire*vec3(.060,.048,.034)*(1.-sol)*(1.-.4*k.y);
    }
    vec4 vista=viewMatrix*vec4(p,1.);
    vista.xyz*=1.-(cambio<0.?1.:0.)*min(.012,4./max(1.,-vista.z));
    gl_Position=projectionMatrix*vista;
   }`,fragmentShader:V+`
   uniform sampler2D lamina;varying vec2 uvV;varying vec3 luzV;varying float distancia,fundido;
   void main(){
    if(fundido<1.&&fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>=fundido)discard;
    vec4 c=texture2D(lamina,uvV);
    if(c.a<.5)discard;
    gl_FragColor=vec4(aireSimple(c.rgb*luzV,distancia),1.);
   }`})}export function fachadasLejanas({T:e,scene:y,suelo:V,cubo:x,fabrica:N,registrar:Q,olvidar:Y}){const s=new Map;let U=!1;const g=([o,l],m,f)=>Math.hypot(Math.max(0,Math.abs(m-(o+.5)*M)-M/2),Math.max(0,Math.abs(f-(l+.5)*M)-M/2));async function J(o){const[l,m,f,n]=o;U=!0,s.set(o,null);try{const t=`edificios/lejos/${l}_${m}`,[K,B]=await Promise.all([la("../"+t,f),fetch(t+".webp?v="+f,{priority:"low"})]);if(!B.ok)throw Error(t+" "+B.status);const D=await createImageBitmap(await B.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"});if(!s.has(o)){D.close();return}const $=new DataView(K),O=[],k=[];for(let a=0;a<$.byteLength;a+=q*4)k.push($.getUint32(a,!0)),O.push(Array.from({length:q-1},(u,p)=>$.getFloat32(a+4+p*4,!0)));const j=k.length,r=new e.InstancedBufferGeometry,C=new e.Box3,i={sitio:4,ejes:4,ancho:4,alto:4,hoja:4,techoHoja:3};for(const a in i)i[a]=new Float32Array(j*i[a]);const P=new Float32Array(j).fill(.001),X=new e.Vector3;O.forEach(([a,u,p,F,H,I,b,A,Z,L,S,z,T,aa,ea,oa,ta,ia,na],v)=>{const W=V(a+p*(b+A)/2+H*(S+z)/2,u+F*(b+A)/2+I*(S+z)/2)+.16;i.sitio.set([a,W,u,0],v*4),i.ejes.set([p,F,H,I],v*4),i.ancho.set([b,A,S,z],v*4),i.alto.set([Z,L,ta,0],v*4),i.hoja.set([T,aa,ea,oa],v*4),i.techoHoja.set([ia,na,0],v*3);for(const G of[b,A])for(const R of[S,z])for(const ra of[-6,L])C.expandByPoint(X.set(a+p*G+H*R,W+ra,u+F*G+I*R))}),r.setIndex(x.index);for(const a of["position","normal"])r.setAttribute(a,x.attributes[a]);for(const a in i)r.setAttribute(a,new e.InstancedBufferAttribute(i[a],a==="techoHoja"?3:4));const E=new e.InstancedBufferAttribute(P,1).setUsage(e.DynamicDrawUsage);r.setAttribute("cambio",E),r.instanceCount=j,r.boundingBox=C,r.boundingSphere=C.getBoundingSphere(new e.Sphere);const c=new e.Texture(D);c.colorSpace=e.SRGBColorSpace,c.flipY=!1,c.anisotropy=8,c.onUpdate=()=>{D.close(),c.onUpdate=null},c.needsUpdate=!0;const w=N();w.uniforms.lamina.value=c,w.uniforms.tamano.value.set(2048,n);const d=new e.Mesh(r,w);d.name="Fachadas lejanas",d.renderOrder=8,d.matrixAutoUpdate=!1;const _={n:j,ids:k,cambio:P,mallas:[d],marcar(a,u=1){E.addUpdateRange(a,u),E.needsUpdate=!0},soltar(){y.remove(d),r.dispose(),w.dispose(),c.dispose()}};s.set(o,_),Q(_),y.add(d)}catch(t){s.delete(o),o.fallas=(o.fallas||0)+1,console.warn(t)}finally{U=!1}}return{montados:s,actualizar(o,l,m){for(const[n,t]of s)(!m||g(n,o,l)>4300)&&(s.delete(n),t&&(Y(t),t.soltar()));if(!m||U)return;const f=sa.filter(n=>!s.has(n)&&!(n.fallas>2)&&g(n,o,l)<3700).sort((n,t)=>g(n,o,l)-g(t,o,l))[0];f&&J(f)}}}
