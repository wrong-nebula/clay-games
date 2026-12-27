import{R as B,alcanceSombra as V}from"./nivelGrafico.js";import{penumbraGLSL as ue}from"./penumbra.js";import{soloProfundidad as pe,cotaDirecta as fe,cota as he}from"./soloProfundidad.js";import{instalarEnTodos as me,uniformsLejana as ve,mundoLejano as ge}from"./sombraLejana.js";export const adelantoSol=26;const I=`
 vec3 ejeU=normalize(cross(viewMatrix[1].xyz,directLight.direction));
 vec3 ejeV=cross(directLight.direction,ejeU);
 vec3 relativoSol=geometryPosition+vec3(0.,0.,${adelantoSol}.);
 vec2 plano=abs(vec2(dot(relativoSol,ejeU),dot(relativoSol,ejeV)));
 float limite=smoothstep(37.,52.,max(plano.x,plano.y));
 float solCalle=1.;
 if(receiveShadow&&directLight.visible){
  if(limite<1.)solCalle=getShadow(directionalShadowMap[ i ],directionalLightShadow.shadowMapSize,
   directionalLightShadow.shadowIntensity,directionalLightShadow.shadowBias,
   directionalLightShadow.shadowRadius,vDirectionalShadowCoord[ i ]);
  solCalle=mix(solCalle,.84,limite);
 }
`,xe=t=>t.replace("float limite=smoothstep(37.,52.,max(plano.x,plano.y));","float limite=receiveShadow?max(smoothstep(37.,52.,max(plano.x,plano.y)),(1.-directionalLightShadow.shadowIntensity)*ajusteLejano.x):ajusteLejano.x;").replace("if(receiveShadow&&directLight.visible","if(directLight.visible").replace("if(limite<1.)solCalle","if(limite<1.&&receiveShadow)solCalle").replace("solCalle=mix(solCalle,.84,limite);","if(limite>0.)solCalle=mix(solCalle,sombraDeLejos("+ge+"),limite);"),$=`uniform highp sampler2DShadow profundidadSol;
`,Se=$+`
 float solFiltrado(vec2 lado,float intensidad,float sesgo,vec4 coord){
  vec3 q=coord.xyz/coord.w;
  q.z+=sesgo;
  if(any(lessThan(q.xy,vec2(0.)))||any(greaterThan(q,vec3(1.))))return 1.;
  vec2 t=q.xy*lado+.5;
  vec2 f=fract(t),centro=floor(t)-.5;
  vec2 a=2.-f,b=1.+f;
  vec2 lo=(centro-1.+1./a)/lado;
  vec2 hi=(centro+1.+f/b)/lado;
  float luz=a.y*(a.x*texture(profundidadSol,vec3(lo,q.z))
                +b.x*texture(profundidadSol,vec3(hi.x,lo.y,q.z)))
           +b.y*(a.x*texture(profundidadSol,vec3(lo.x,hi.y,q.z))
                +b.x*texture(profundidadSol,vec3(hi,q.z)));
  return mix(1.,luz*(1./9.),intensidad);
 }
`;let H=null;function we(t,r,p,c){const{x:h,y:v}=p.mapSize;if(p.map||!r.capabilities.isWebGL2||r.shadowMap.type!==t.PCFSoftShadowMap||Math.max(h,v)>r.capabilities.maxTextureSize||new URLSearchParams(globalThis.location?.search).get("pcf")==="manual"||!c&&!(r.properties?.get&&r.initRenderTarget))return null;const g=r.getContext(),x=r.getRenderTarget(),d=new t.DepthTexture(h,v,t.UnsignedIntType);c&&(d.minFilter=d.magFilter=t.LinearFilter,d.compareFunction=t.LessEqualCompare);const f=new t.WebGLRenderTarget(h,v,{depthTexture:d,minFilter:t.NearestFilter,magFilter:t.NearestFilter});let L=!1;try{r.setRenderTarget(f),L=g.checkFramebufferStatus(g.FRAMEBUFFER)===g.FRAMEBUFFER_COMPLETE}catch{}finally{r.setRenderTarget(x),L||f.dispose()}return L?(p.camera.updateProjectionMatrix(),c||(H=fe(r,f),r.setRenderTarget(x),t.ShaderChunk.shadowmap_pars_fragment=t.ShaderChunk.shadowmap_pars_fragment.replace("unpackRGBAToDepth( texture2D( depths, uv ) )",he("texture2D( depths, uv )"))),f):null}const be=`
 uniform highp sampler2DShadow profundidadActor;
 uniform mat4 mapaActor;
 uniform float hayActores,sesgoActor;
 uniform vec2 alcanceActor;
 float solActor(vec3 p){
  vec2 delta=p.xz-cameraPosition.xz;
  float f=1.-smoothstep(alcanceActor.x,alcanceActor.y,dot(delta,delta));
  if(f<=0.||hayActores<.5)return 1.;
  vec3 q=(mapaActor*vec4(p,1.)).xyz*.5+.5;
  if(any(greaterThan(abs(q-.5),vec3(.497))))return 1.;
  // Margen para la suela sobre andenes inclinados. Cuatro comparaciones
  // bilineales en la GPU suavizan la silueta sin desenfocar el resto.
  q.z-=sesgoActor;
  vec2 a=vec2(.57/float(textureSize(profundidadActor,0).x),0.);
  float luz=texture(profundidadActor,q+a.xyy)+texture(profundidadActor,q-a.xyy)
           +texture(profundidadActor,q+a.yxy)+texture(profundidadActor,q-a.yxy);
  return mix(1.,luz*.25,f);
 }
`,ye=new Set(["road","paint","pavers","ladrilloVirrey","paving","grass","old","solid","cement","concretoFoto","adoquin93","losa93a"]),Me=new Set(["brick","ladrilloFoto","clay","urbano","travertino","rojo93","adoquinUsaquen"]);export function sombras(t,r,p,c,h,v=!1){const g=new URLSearchParams(globalThis.location?.search),x=(v||!h)&&we(t,r,c.shadow,v),d=v&&x,{camera:f}=c.shadow,L={value:new t.Vector2(f.right-f.left,f.far-f.near)},J=g.get("sol")!=="fijo"&&g.get("pcf")!=="manual",z=h?640:1024,s=new t.OrthographicCamera(-25,25,25,-25,.1,80),j=new t.DepthTexture(z,z,t.UnsignedIntType);j.compareFunction=t.LessEqualCompare,j.minFilter=j.magFilter=t.LinearFilter;const S=new t.WebGLRenderTarget(z,z,{depthTexture:j,format:t.RedFormat});S.texture.name="Siluetas en movimiento";const w=new t.Scene,b=new t.Vector3,q=new t.Vector3,_=new t.Vector3,C=new t.Vector3,R=new t.Frustum,y=new t.Sphere,K=new t.Matrix4;w.matrixWorldAutoUpdate=!1;const P=new t.MeshDepthMaterial({side:t.DoubleSide,colorWrite:!1}),E=P.clone(),m={profundidadActor:{value:j},mapaActor:{value:new t.Matrix4},hayActores:{value:0},sesgoActor:{value:42e-5},alcanceActor:V};let l=23,M=25;function Q(){if(l===B.sombraAutos)return;l=B.sombraAutos,M=l+2,V.value=[(l*.826)**2,l**2];const e=h?640:l<=25?1024:l<=60?2048:4096,a=Math.max(40,l*1.3);S.width!==e&&S.setSize(e,e),s.left=-M,s.right=M,s.top=M,s.bottom=-M,s.far=2*a,s.updateProjectionMatrix(),s.userData.hondo=a,m.sesgoActor.value=42e-5*80/s.far*(l>60?1.6:1),D=!1}const X=/directLight\.color \*= .*getShadow\( directionalShadowMap[^;]*;/,Y=t.ShaderChunk.lights_fragment_begin,W=!h&&r.capabilities.isWebGL2&&g.get("lejana")!=="0"&&me(t,adelantoSol),Z=W?xe:e=>e,k=d?I.replace("getShadow(directionalShadowMap[ i ],","solFiltrado(").replace("directionalLightShadow.shadowRadius,",""):I,G=I.replace("getShadow(directionalShadowMap[ i ],","sombraConPenumbra(directionalShadowMap[ i ],").replace("directionalLightShadow.shadowRadius,vDirectionalShadowCoord[ i ]);",`vDirectionalShadowCoord[ i ],
     nonPerturbedNormal,ejeU,ejeV,directLight.direction,dot(viewMatrix[1].xyz,directLight.direction));`).replace("receiveShadow&&directLight.visible","receiveShadow&&directLight.visible&&dot(geometryNormal,directLight.direction)>0."),T=`if(receiveShadow&&solCalle>0.&&dot(geometryNormal,directLight.direction)>0.)solCalle*=solActor(vW);
`,F=(e,a)=>Y.replace(X,Z(e)+(a?T:"")+"directLight.color*=solCalle;"),ee=F(k,!1),te=F(k,!0),ae=F(G,!1),oe=F(G,!0);function ie(e,a){const n=ye.has(a),u=J&&(n||Me.has(a));n&&Object.assign(e.uniforms,m),W&&Object.assign(e.uniforms,ve),d&&(e.uniforms.profundidadSol={value:d.depthTexture}),u&&(e.uniforms.volumenSol=L);const o=d?u?$:Se:"",i=u?n?oe:ae:n?te:ee;e.fragmentShader=o+(n?be:"")+e.fragmentShader.replace("#include <lights_fragment_begin>",i),u&&(e.fragmentShader=e.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+(d?`#define PROFUNDIDAD_SOL
`:"")+ue()))}let U=!0;function re(e=!0){if(Q(),H?.(),U=e,!U){m.hayActores.value=0;return}R.setFromProjectionMatrix(K.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse)),m.hayActores.value=0,N?.(p.position)}let N=null;function ne(e,a,n){if(!U)return;a.auto||(e.userData.sombraSol=1-t.MathUtils.smoothstep(n,...V.value));const u=l+5;if(y.center.copy(e.position),y.radius=a.radio??(a.auto?6.8:4.8),n>=(a.radio?(u+a.radio)**2:u**2)||!R.intersectsSphere(y)){a.sol&&(a.sol.visible=!1);return}if(A.has(e))return;const o=a.malla;if(!a.sol){const i=a.sol=o.clone(!1);i.material=i.isSkinnedMesh?E:P,i.matrixAutoUpdate=i.matrixWorldAutoUpdate=!1,i.matrixWorld=o.matrixWorld,i.isSkinnedMesh&&(i.bindMatrixInverse=o.bindMatrixInverse),w.add(i)}a.sol.geometry=a.silueta??o.geometry,a.sol.visible=!0,m.hayActores.value=1}function se(e,a){a.auto||(e.userData.sombraSol=0),a.sol&&w.remove(a.sol)}const A=new Map;function le(e,a){if(a){A.has(e)||A.set(e,new Map);return}for(const n of A.get(e)?.values()??[])w.remove(n);A.delete(e)}function ce(){if(U)for(const[e,a]of A){for(const o of a.values())o.visible=!1;const n=e.position,u=p.position;y.center.copy(n),y.radius=4.8,!(!e.visible||(n.x-u.x)**2+(n.z-u.z)**2>=(l+5)**2||!R.intersectsSphere(y))&&e.traverseVisible(o=>{if(!o.isMesh||o.isInstancedMesh&&!o.userData.silueta||o.material.transparent||o.userData.sinPiso)return;let i=a.get(o);i||(i=o.clone(!1),i.material=o.userData.silueta??(o.isSkinnedMesh?E:P),o.isInstancedMesh&&(i.instanceMatrix=o.instanceMatrix),i.matrixAutoUpdate=i.matrixWorldAutoUpdate=!1,i.matrixWorld=o.matrixWorld,i.layers.set(0),i.frustumCulled=!1,o.isSkinnedMesh&&(i.bindMatrixInverse=o.bindMatrixInverse),a.set(o,i),w.add(i)),i.geometry=o.geometry,i.visible=!0,o.isInstancedMesh&&(i.count=o.count),m.hayActores.value=1})}}let D=!1;r.domElement.addEventListener("webglcontextrestored",()=>{D=!1,r.shadowMap.needsUpdate=!0});function O(e){const a=b.dot(e),n=2*M/S.width;b.addScaledVector(e,Math.round(a/n)*n-a)}function de(){if(x&&!c.shadow.map&&(c.shadow.map=x,r.shadowMap.needsUpdate=!0),D&&!m.hayActores.value)return;b.copy(p.position),b.y-=1,C.subVectors(c.position,c.target.position).normalize(),q.set(0,1,0).cross(C).normalize(),_.crossVectors(C,q),O(q),O(_),s.position.copy(b).addScaledVector(C,s.userData.hondo??40),s.lookAt(b),s.updateMatrixWorld(),m.mapaActor.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);const e=r.getRenderTarget(),a=r.shadowMap.needsUpdate;try{r.shadowMap.needsUpdate=!1,pe(r,S),r.setRenderTarget(S),r.render(w,s),D=!0}finally{r.setRenderTarget(e),r.shadowMap.needsUpdate=a}}return{figura:le,figurar:ce,lejos:W,seguir(e){N=e},preparar:re,incluir:ne,retirar:se,instalar:ie,dibujar:de}}
