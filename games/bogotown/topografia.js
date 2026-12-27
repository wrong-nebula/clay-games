const K=701,L=1056,Q=16,X=48,V=[-400,-432],O=5300,z=9700,_=24e3,W=12;function J({min:e,max:c},g){let y=!0;for(const{normal:{x:b,y:d,z:u},constant:s}of g.planes){const p=b>0,h=d>0,v=u>0;if(b*(p?c.x:e.x)+d*(h?c.y:e.y)+u*(v?c.z:e.z)+s<0)return-1;y&&b*(p?e.x:c.x)+d*(h?e.y:c.y)+u*(v?e.z:c.z)+s<0&&(y=!1)}return y?1:0}const k=`
 uniform highp sampler2D cotas;
 attribute vec2 inicio;
 varying vec3 mundo;
 varying vec3 normalCerro;
 const ivec2 fin=ivec2(700,1055);
 float altura(ivec2 i){return texelFetch(cotas,clamp(i,ivec2(0),fin),0).r;}
 vec3 normalEn(ivec2 i,float a){
  // Misma diagonal y mismas caras incidentes que PlaneGeometry.
  float e=altura(i+ivec2(1,0))-a,w=altura(i-ivec2(1,0))-a;
  float s=altura(i+ivec2(0,1))-a,n=altura(i-ivec2(0,1))-a;
  float so=altura(i+ivec2(-1,1))-a,ne=altura(i+ivec2(1,-1))-a;
  bool E=i.x<fin.x,O=i.x>0,S=i.y<fin.y,N=i.y>0;
  vec3 v=vec3(0.);
  if(E&&S)v+=vec3(-e,48.,-s);
  if(O&&S)v+=vec3(so-s+w,96.,w-so-s);
  if(O&&N)v+=vec3(w,48.,n);
  if(E&&N)v+=vec3(n-ne-e,96.,ne-e+n);
  return normalize(v);
 }
 void main(){
  ivec2 original=ivec2(position.xy+inicio),i=min(original,fin);
  vec2 delta=vec2(i-ivec2(400,432))*48.-cameraPosition.xz;
  float d=length(delta),mezcla=0.;
  if(position.z>0.&&d>${O-1150}.){
   int paso=d>${z-1150}.?4:2;
   float limite=paso==4?${z}.:${O}.;
   mezcla=smoothstep(limite-1150.,limite-550.,d);
   ivec2 destino=min((original/paso)*paso,fin);
   if(mezcla>=1.)i=destino;
  }
  float a=altura(i);
  mundo=vec3(float(i.x-400)*48.,a,float(i.y-432)*48.);
  normalCerro=normalEn(i,a);
  if(mezcla>0.&&mezcla<1.){
   int paso=d>${z-1150}.?4:2;
   ivec2 j=min((original/paso)*paso,fin);
   if(any(notEqual(i,j))){
    float y=altura(j);
    mundo=mix(mundo,vec3(float(j.x-400)*48.,y,float(j.y-432)*48.),mezcla);
    normalCerro=mix(normalCerro,normalEn(j,y),mezcla);
   }
  }
  mundo.y-=.15+21.*(1.-smoothstep(145.,380.,d));
  vec3 sitio=mundo;
  #ifdef FUNDIDO
  // Hacia el ojo por el mismo rayo: cae en el mismo p\xEDxel, pero delante de la calle y no de las fachadas.
  sitio+=(cameraPosition-mundo)*.008;
  #endif
  gl_Position=projectionMatrix*modelViewMatrix*vec4(sitio,1.);
 }`;function E(e,c,g,y,b){const d=new e.InstancedBufferGeometry,u=new Uint16Array((c+1)*(g+1)*3),s=new Uint16Array(c*g*6);let p=0;for(let h=0;h<=g;h++)for(let v=0;v<=c;v++){const f=h*(c+1)+v,M=f+c+1;u[f*3]=v*y,u[f*3+1]=h*y,u[f*3+2]=y<=4?1:0,!(v===c||h===g)&&(s[p++]=f,s[p++]=M,s[p++]=f+1,s[p++]=M,s[p++]=M+1,s[p++]=f+1)}return d.boundingSphere=new e.Sphere(new e.Vector3(-2400,0,4600),32e3),d.setAttribute("position",new e.BufferAttribute(u,3)),d.setAttribute("inicio",new e.InstancedBufferAttribute(new Uint16Array(2*b),2)),d.setIndex(new e.BufferAttribute(s,1)),d.instanceCount=b,d}export function topografia(e,c,g,y,b){if(c.length!==701*1056)throw Error("Dimensiones del relieve");const d=new e.DataTexture(c,701,1056,e.RedFormat,e.FloatType);d.needsUpdate=!0;const u=new e.ShaderMaterial({uniforms:{noche:g,solEscena:b,cotas:{value:d}},side:e.DoubleSide,vertexShader:k,fragmentShader:y}),s=[];for(let o=0;o<1055;o+=16)for(let n=0;n<700;n+=16){let i=1/0,a=-1/0;const t=Math.min(n+16,700),m=Math.min(o+16,1055);for(let r=o;r<=m;r++)for(let l=n;l<=t;l++){const w=c[r*701+l];w<i&&(i=w),w>a&&(a=w)}const x=(r,l,w)=>new e.Vector3((r+V[0])*48,l,(w+V[1])*48);s.push({x:n,z:o,caja:new e.Box3(x(n,i-22,o),x(t,a+1,m))})}const p=[];for(let o=0;o<s.length;o+=8){const n=Math.min(o+8,s.length),i=new e.Box3;for(let a=o;a<n;a++)i.union(s[a].caja);p.push({caja:i,desde:o,hasta:n})}const h=E(e,16,16,1,s.length),v=h.attributes.inicio;v.setUsage(e.DynamicDrawUsage);const f=new e.Mesh(h,u),M=new e.Frustum,C=new e.Matrix4,I=new e.Matrix4;function q(o,n){const i=E(e,16/o,16/o,o,s.length),a=i.attributes.inicio;a.setUsage(e.DynamicDrawUsage);const t=new e.Mesh(i,u);return t.name=n,t.frustumCulled=!1,t.renderOrder=10,f.add(t),{b:a,objeto:t}}const U={b:v,objeto:f},N=q(2,"Cerros intermedios"),P=q(4,"Cerros lejanos"),B=[U,N,P];let $=!1;f.name="Cerros de Bogot\xE1 \xB7 IDECA y SRTM",f.frustumCulled=!1,f.renderOrder=10;function H(){const o=new e.ShaderMaterial({uniforms:u.uniforms,defines:{FUNDIDO:1},vertexShader:k,fragmentShader:y,side:e.DoubleSide,transparent:!0,depthWrite:!1,blending:e.CustomBlending,blendSrc:e.SrcAlphaFactor,blendDst:e.OneMinusSrcAlphaFactor,blendSrcAlpha:e.ZeroFactor,blendDstAlpha:e.OneFactor}),n=new e.Mesh(h,o);return n.name="Foto a\xE9rea sobre las cuadras",n.frustumCulled=!1,n.renderOrder=11,n.visible=!1,f.add(n),n}f.userData.enEspejo=o=>{o=Math.max(6,o);const n=new e.Group,i=o*22;for(let a=0;a<1055;a+=i)for(let t=0;t<700;t+=i){const m=E(e,Math.ceil(Math.min(i,700-t)/o),Math.ceil(Math.min(i,1055-a)/o),o,1),x=new e.Box3;m.attributes.inicio.array.set([t,a]);for(const l of s)l.x<t+i&&l.x+32>t&&l.z<a+i&&l.z+32>a&&x.union(l.caja);m.boundingSphere=x.getBoundingSphere(new e.Sphere);const r=new e.Mesh(m,u);r.renderOrder=10,n.add(r)}return n};function Z(o){if(o.updateMatrixWorld(),C.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),$&&I.equals(C))return;$=!0,I.copy(C),M.setFromProjectionMatrix(C);const n=o.position.x,i=o.position.z,a=o.position.y<240?_:z;for(const t of B)t.n=0,t.primero=1/0,t.fin=0;for(const{caja:t,desde:m,hasta:x}of p){const r=t.max.y<W?z:a;if(i<t.min.z-r||i>t.max.z+r||n<t.min.x-r||n>t.max.x+r)continue;const l=J(t,M);if(!(l<0))for(let w=m;w<x;w++){const j=s[w],R=n-j.caja.min.x-384,G=i-j.caja.min.z-384,A=R*R+G*G;if(A>z**2&&(A>a**2||j.caja.max.y<W)||l===0&&!M.intersectsBox(j.caja))continue;const S=A>z**2?P:A>O**2?N:U,F=S.b.array,D=S.n;(F[D]!==j.x||F[D+1]!==j.z)&&(F[D]=j.x,F[D+1]=j.z,S.primero=Math.min(S.primero,D),S.fin=D+2),S.n+=2}}for(const{b:t,primero:m,fin:x}of B)if(x>m){const r=t.updateRanges[0];if(r){const l=Math.min(m,r.start);r.count=Math.max(x,r.start+r.count)-l,r.start=l}else t.addUpdateRange(m,x-m);t.needsUpdate=!0}for(const t of B)t.objeto.geometry.instanceCount=t.n/2,t!==U&&(t.objeto.visible=t.n>0)}return{fundir:H,malla:f,seleccionar:Z}}
