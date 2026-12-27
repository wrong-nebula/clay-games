import{enCauceVirrey as te}from"./virrey.js";import{brillo as oe}from"./brillo.js";const ne=`
 uniform float tiempoViento;
 vec2 rafaga(vec3 p){
   float frente=dot(p.xz,vec2(.39,-.21))-.97*tiempoViento;
   float filo=dot(p,vec3(1.21,.81,-1.93))-2.73*tiempoViento;
   float onda=sin(frente);
   return vec2(.79,-.41)*(.26+.58*onda+.28*sin(filo))+
          vec2(.12,.25)*sin(.54*frente+.42*p.y-.37*tiempoViento);
 }
`,ae=`
 float peso=0.;
 if(uv.x<.5||uv.y>.349){
   float punta=uv.y>.50?(uv.y-.5)*2.:uv.x<.5?uv.y*2.:(uv.y-.349)*6.7;
   peso=.038*smoothstep(.10,.82,punta);
 }else if(uv.y<.068){
   if(uv.x>.76)peso=.048*smoothstep(.763,.98,uv.x);
   else if(uv.y<.039){
     peso=.027*smoothstep(.006,.037,uv.y);
     vColor.rgb*=mix(vec3(1.),vec3(.51,.59,.47),cerca);
   }
 }
`,re=e=>oe.activo?`${e}{
   float arbol=sin(lugar.x*.23+1.7*sin(lugar.z*.13))*sin(lugar.z*.21+1.3*sin(lugar.x*.11));
   vColor.rgb*=vec3(1.)+arbol*vec3(.30,.13,-.10);
 }
 `:"",ie=(e,f)=>`
 vec3 lugar=(modelMatrix*vec4(position,1.)).xyz;
 vec3 delta=lugar-cameraPosition;
 float d2=dot(delta,delta);
 ${f}if(d2<4900.){
   float cerca=1.-smoothstep(625.,4900.,d2);
   ${e}
   if(peso>0.){
     vec2 empuje=rafaga(lugar)*peso*cerca;
     float brote=sin(dot(lugar,vec3(.72,.49,.23)))*cerca;
     transformed.xz+=empuje;
     vColor.rgb*=vec3(1.)+brote*vec3(.23,.076,-.13)+empuje.x*vec3(1.8,.9,-.3);
   }
 }
`,se=e=>`
 vec3 base=instanceMatrix[3].xyz;
 vec3 delta=base-cameraPosition;
 float escala=1.-smoothstep(${e*e*.29},${e*e}.,dot(delta,delta));
 float flexion=max(position.y,0.);
 vec2 soplo=rafaga(base);
 // Deshacer el giro de la mata para conservar el rumbo del viento.
 mat2 giro=mat2(instanceMatrix[0].xz,instanceMatrix[2].xz);
 transformed.xz+=soplo*giro*(1.45*flexion*flexion);
 transformed*=escala;
`;function ce(e){const f=new e.BufferGeometry,I=[],z=[],V=[],g=[];for(let c=0;c<16;c++){let a=function(i,_,s,t){I.push(i*h-s*d,_,i*d+s*h),z.push(h*.48,.877,d*.48),V.push(U.r*t,U.g*t,U.b*t)};const o=2.39996*c,h=Math.cos(o),d=Math.sin(o),D=c/16,v=.06+.103*D+.028*Math.sin(c*13.67),m=.14-.124*D,C=.0085+.0035*Math.cos(c*2),r=I.length/3,p=c===3?10126917:c%3?5860401:8225846,U=new e.Color(p),l=c<7?m:.55*m;if(a(l,-.014,-C,.062),a(l,-.014,C,.089),c<10){a(l+.71*m,v,-.19*m,1.12),g.push(r,r+1,r+2);continue}a(.83*m,v*.63,-.67*C,.58),a(.83*m,v*.63,.67*C,.74),a(2.21*m,v,.18*m,1.21),g.push(r,r+1,r+2,r+2,r+1,r+3,r+2,r+3,r+4)}return f.setAttribute("position",new e.Float32BufferAttribute(I,3)),f.setAttribute("normal",new e.Float32BufferAttribute(z,3)),f.setAttribute("color",new e.Float32BufferAttribute(V,3)),f.setIndex(g),f}export function vegetacion(e,f,I,z){const V={value:0},g=z?4:6,c=z?640:1664,o=new e.InstancedMesh(ce(e),I,c);o.instanceMatrix.setUsage(e.DynamicDrawUsage),o.setColorAt(0,new e.Color),o.instanceColor.setUsage(e.DynamicDrawUsage),o.name="Briznas cercanas",o.userData.anticiparMateriales=!0,o.frustumCulled=!1,o.boundingSphere=new e.Sphere(new e.Vector3,g+2),o.receiveShadow=!0,o.visible=!1,f.add(o);const h=new Set,d=new e.Vector3(1/0,1/0,1/0),D=new e.Matrix4,v=new e.Color;function m(a,l,i,_=1/0){const s=l===f;if(!s&&!i?.length)return;const t=s?a:l,u=a.geometry,x=u.attributes.position.array,n=u.index.array.constructor,S=s?u.index.array:new n(i),R={g:u,p:x,i:S,inicioRaices:_};t.addEventListener("added",()=>{h.add(R),d.x=1/0}),t.addEventListener("removed",()=>{h.delete(R),d.x=1/0})}function C(a,l){a.uniforms.tiempoViento=V;const i=l==="briznas"?se(g):ie(l==="follaje"?ae:"float peso=.046*uv.y;",re(l==="follaje"?"if(uv.x<.5||uv.y>.349)":""));a.vertexShader=ne+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+i),l==="briznas"&&(a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal*=faceDirection;`))}let r;function p(){return r=Math.imul(r,1664525)+1013904223>>>0,r/4294967296}function U(a,l){if(V.value=l,d.distanceToSquared(a)<.36)return;d.copy(a),o.boundingSphere.center.copy(d);const{x:i,y:_,z:s}=d,t=g+.65;let u=0;e:for(const{g:x,p:n,i:S,inicioRaices:R}of h){const $=x.boundingBox;if(!($&&(i<$.min.x-t||i>$.max.x+t||s<$.min.z-t||s>$.max.z+t)))for(let j=0;j<S.length;j+=3){const E=3*S[j],b=3*S[j+1],y=3*S[j+2],A=n[E],G=n[E+1],B=n[E+2];if(A<i-t&&n[b]<i-t&&n[y]<i-t||A>i+t&&n[b]>i+t&&n[y]>i+t||B<s-t&&n[b+2]<s-t&&n[y+2]<s-t||B>s+t&&n[b+2]>s+t&&n[y+2]>s+t)continue;const L=n[b]-A,Z=n[b+2]-B,k=n[y]-A,P=n[y+2]-B,H=(Z*k-L*P)*.5;if(H<.013)continue;r=Math.imul(Math.round(A*100),10619863)^Math.imul(Math.round(B*100),25712977)^Math.imul(Math.round((L+P)*100),97892339);const J=j>=R,K=Math.min(160,Math.floor(H*(z?8:11)*(J?2.68:1)+p()));for(let X=0;X<K;X++){let M=(X+p())/K,w=p();M+w>1&&(M=1-M,w=1-w);const F=A+M*L+w*k,N=G+M*(n[b+1]-G)+w*(n[y+1]-G),q=B+M*Z+w*P,O=p()*6.283185,Q=p(),W=p();if((F-i)**2+(N-_)**2+(q-s)**2>t*t||te(F,q,.27))continue;const Y=(.65+.58*Q)*(.98+.19*Math.sin(2.04*F+3.47*q)),T=Math.cos(O)*Y,ee=Math.sin(O)*Y;if(D.set(T,0,-ee,F,0,Y,0,N,ee,0,T,q,0,0,0,1),o.setMatrixAt(u,D),v.setRGB(.69+W*.44,.82+Q*.18,1.08-W*.47),J&&v.multiplyScalar(.59+.41*(M+w)),o.setColorAt(u,v),++u===c)break e}}}if(o.count=u,o.visible=!!u,u)for(const x of[o.instanceMatrix,o.instanceColor])x.clearUpdateRanges(),x.addUpdateRange(0,u*x.itemSize),x.needsUpdate=!0}return{instalar:C,registrar:m,actualizar:U}}
