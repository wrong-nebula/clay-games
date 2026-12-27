import{altura as ie}from"./relieve.js";import{soloProfundidad as je}from"./soloProfundidad.js";export const lejana={textura:{value:null},matriz:{value:new Float32Array(16)},ajuste:{value:new Float32Array([0,.4,3072,.84])},cerco:{value:null},caja:{value:new Float32Array([0,0,1/1280,0])},instalada:!1},uniformsLejana={mapaLejano:lejana.textura,matrizLejana:lejana.matriz,ajusteLejano:lejana.ajuste,cercoLejano:lejana.cerco,cajaCerco:lejana.caja},solLejanoGLSL=`
uniform highp sampler2DShadow mapaLejano;
uniform highp mat4 matrizLejana;
uniform highp vec4 ajusteLejano;
// Una sola lectura: 1 al sol, 0 en sombra. Fuera del mapa, al sol.
float solLejano(vec3 mundo){
 vec3 q=(matrizLejana*vec4(mundo,1.)).xyz;
 if(ajusteLejano.x<.5||any(greaterThan(abs(q-.5),vec3(.499))))return 1.;
 return textureLod(mapaLejano,q,0.);
}
`,sombraLejanaGLSL=solLejanoGLSL+`
float sombraDeLejos(vec3 mundo,vec3 normalMundo){
 vec3 q=(matrizLejana*vec4(mundo+normalMundo*(ajusteLejano.y*1.5),1.)).xyz;
 vec2 margen=abs(q.xy-.5);
 float fuera=smoothstep(.45,.495,max(margen.x,margen.y));
 if(ajusteLejano.x<.5||fuera>=1.)return ajusteLejano.w;
 float lado=ajusteLejano.z;
 vec2 t=q.xy*lado+.5;
 vec2 f=fract(t),centro=floor(t)-.5;
 vec2 a=2.-f,b=1.+f;
 vec2 lo=(centro-1.+1./a)/lado;
 vec2 hi=(centro+1.+f/b)/lado;
 float luz=a.y*(a.x*textureLod(mapaLejano,vec3(lo,q.z),0.)
               +b.x*textureLod(mapaLejano,vec3(hi.x,lo.y,q.z),0.))
          +b.y*(a.x*textureLod(mapaLejano,vec3(lo.x,hi.y,q.z),0.)
               +b.x*textureLod(mapaLejano,vec3(hi,q.z),0.));
 return mix(luz*(1./9.),ajusteLejano.w,fuera);
}
`,mundoLejano="(vec4(geometryPosition,0.)*viewMatrix).xyz+cameraPosition,inverseTransformDirection(nonPerturbedNormal,viewMatrix)";const k="defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0",se=[`
#if ${k}
 uniform highp sampler2D cercoLejano;
 uniform highp vec4 cajaCerco;
 varying float vCercoL;
#endif
`,`
#if ${k}
 {
  vCercoL=0.;
  // Tres metros por delante del muro: la celda de la calle, no la del techo.
  vec2 uvL=(worldPosition.xz+inverseTransformDirection(transformedNormal,viewMatrix).xz*3.-cajaCerco.xy)*cajaCerco.z;
  vec2 bordeL=min(uvL,1.-uvL);
  float dentroL=cajaCerco.w*smoothstep(0.,.06,min(bordeL.x,bordeL.y));
  if(dentroL>0.){
   vec4 cL=textureLod(cercoLejano,uvL,0.);
   // Cerca, a media fuerza: ah\xED el horneado trae tambi\xE9n el rebote del muro de
   // enfrente, y donde le falta una sonda no debe quedar una mancha oscura.
   vCercoL=dentroL*cL.r*clamp(1.-(worldPosition.y-cL.g)/max(4.,cL.b),0.,1.)
          *mix(.5,1.,smoothstep(60.,150.,distance(worldPosition.xyz,cameraPosition)));
  }
 }
#endif
`];export const cercoGLSL=`
#ifndef CERCO_L
#define CERCO_L
#if ${k}
 varying float vCercoL;
#else
 const float vCercoL=0.;
#endif
#define RESERVA_GI vec4(0.,0.,vCercoL,1.)
vec3 cieloAbierto(vec3 cielo){return cielo*mix(vec3(1.),vec3(.30,.275,.245),vCercoL);}
#endif
`;const F=512;let $=null;function le(t,n,d){const i=new t.DepthTexture(n,n,t.UnsignedShortType);i.minFilter=i.magFilter=t.LinearFilter,i.compareFunction=t.LessEqualCompare,i.name=d;const v=new t.WebGLRenderTarget(n,n,{depthTexture:i,format:t.RedFormat,minFilter:t.NearestFilter,magFilter:t.NearestFilter});return v.texture.name=d+" \xB7 color",v}function be(t,n){if($)return;const d=le(t,n,"Sombra lejana"),i=new t.WebGLRenderTarget(F,F,{type:t.HalfFloatType,depthBuffer:!1,minFilter:t.LinearFilter,magFilter:t.LinearFilter});i.texture.name="Cielo tapado",d.depthTexture.isTexture=i.texture.isTexture=!1,lejana.textura.value=d.depthTexture,lejana.cerco.value=i.texture,lejana.ajuste.value[2]=n,$={frente:d,cerco:i,lado:n}}const we=/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? (getShadow\( directionalShadowMap[^;]*\)) : 1\.0;/;export function instalarEnTodos(t,n,d=3072){const{ShaderChunk:i,ShaderLib:v}=t;if(be(t,d),i.lights_pars_begin.includes("mapaLejano"))return!0;const x=i.lights_fragment_begin.replace(we,(b,w)=>`
  if(directLight.visible&&dot(geometryNormal,directLight.direction)>0.){
   vec3 ejeUL=normalize(cross(viewMatrix[1].xyz,directLight.direction));
   vec3 desdeL=geometryPosition+vec3(0.,0.,${n}.);
   vec2 planoL=abs(vec2(dot(desdeL,ejeUL),dot(desdeL,cross(directLight.direction,ejeUL))));
   float lejosL=receiveShadow?max(smoothstep(37.,52.,max(planoL.x,planoL.y)),(1.-directionalLightShadow.shadowIntensity)*ajusteLejano.x):1.;
   float solL=1.;
   if(lejosL<1.)solL=${w};
   if(lejosL>0.&&ajusteLejano.x>.5)solL=mix(solL,sombraDeLejos(${mundoLejano}),lejosL);
   directLight.color*=solL;
  }`);if(x===i.lights_fragment_begin)return!1;i.lights_fragment_begin=x,i.lights_pars_begin+=sombraLejanaGLSL+cercoGLSL,i.shadowmap_pars_vertex+=se[0],i.shadowmap_vertex+=se[1],i.lights_fragment_end=`
 #if defined(RE_IndirectDiffuse)&&!defined(CERCO_APLICADO)
  irradiance=cieloAbierto(irradiance);
 #endif
 `+i.lights_fragment_end,lejana.instalada=!0;for(const b of["phong","lambert","standard","physical","toon"])v[b]&&Object.assign(v[b].uniforms,uniformsLejana);return!0}const Me=["road","adoquinUsaquen","paint","ladrilloVirrey","pavers","old","grass","paving","corriente","estanque","piscina","senalSitp","vidrioSitp"],l=640,ce=48,Ce=95,Se=350,ue=800,m=65,ze=`
precision highp float;
uniform highp sampler2D alturas,terreno;
uniform float cima;
varying vec2 uvC;
float cota(vec2 uv){
 float d=textureLod(alturas,uv,0.).r;
 return d<1.?cima-d*${ue}.:textureLod(terreno,(uv*${m-1}.+.5)/${m}.,0.).r;
}
void main(){
 // La calle se extiende una celda y media bajo las fachadas: un muro se lee
 // desde sus esquinas y ninguna debe caer en la azotea del vecino.
 float base=cota(uvC),tapado=0.,alto=0.;
 for(int i=0;i<8;i++){
  float a=float(i)*.78539816;
  base=min(base,cota(uvC+vec2(cos(a),sin(a))*1.5/float(textureSize(alturas,0).x)));
 }
 for(int i=0;i<16;i++){
  float a=(float(i)+.5)*.39269908;
  vec2 v=vec2(cos(a),sin(a))/${2*l}.;
  float s=0.,h=0.;
  for(int k=0;k<6;k++){
   float r=k==0?4.:k==1?8.:k==2?14.:k==3?23.:k==4?38.:62.;
   float dh=cota(uvC+v*r)-base-1.;
   if(dh>s*r){s=dh/r;h=dh;}
  }
  float t=s*s/(1.+s*s);
  tapado+=t;alto+=t*h;
 }
 gl_FragColor=vec4(tapado*.0625,base,alto/max(tapado,.001),1.);
}`;export function sombraLejana(t,n,d,i,v){const{frente:x,cerco:b,lado:w}=$,M=le(t,w,"Sombra lejana en obra"),q=new t.WebGLRenderTarget(F,F,{depthTexture:new t.DepthTexture(F,F,t.UnsignedShortType),format:t.RedFormat,minFilter:t.NearestFilter,magFilter:t.NearestFilter}),_=new t.DataTexture(new Uint16Array(m*m),m,m,t.RedFormat,t.HalfFloatType);_.minFilter=_.magFilter=t.LinearFilter;const N={alturas:{value:q.depthTexture},terreno:{value:_},cima:{value:0}},C=new t.OrthographicCamera(-l,l,l,-l,0,ue);C.rotation.x=-Math.PI/2,C.scale.y=-1;const H=new t.Mesh(new t.PlaneGeometry(2,2),new t.ShaderMaterial({uniforms:N,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 uvC;void main(){uvC=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:ze}));H.frustumCulled=!1;const R=new t.Group;R.add(H),R.matrixWorldAutoUpdate=!1;const S=new t.Vector2;let L=0;const f=new t.OrthographicCamera(-l,l,l,-l,0,2800),D=new t.Group;D.matrixWorldAutoUpdate=D.matrixAutoUpdate=!1;const V=new t.MeshDepthMaterial({side:t.DoubleSide,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.5,polygonOffsetUnits:2}),O=new Map,U=[];function de(e){if(!(e.alphaTest>0)||!e.map)return V;let o=O.get(e.map);return o||(o=V.clone(),o.map=e.map,o.alphaTest=e.alphaTest*.55,O.set(e.map,o),e.map.addEventListener("dispose",()=>{O.delete(e.map),o.dispose()})),o}const g=new t.Vector3,B=new t.Vector3,p=new t.Vector3,P=new t.Vector3(1/0,0,0),E=new t.Vector3,J=new t.Vector3,K=new t.Frustum,Q=new t.Matrix4,y={ciclos:0,mallas:0,triangulos:0,repetidas:0,tandas:0};let h=null,j=0,G=-1e9,A=0,X=.4,W=!1,Y=0;n.domElement.addEventListener("webglcontextrestored",()=>{W=!1,h=null});const fe=e=>e&&Me.some(o=>Object.hasOwn(v,o)&&v[o]===e);function Z(e,o){const a=e.material;return!e.isMesh||e.isSkinnedMesh||!a||Array.isArray(a)||!e.geometry?.attributes?.position?!1:o||e.castShadow?e.castShadow:!a.userData?.sinSombra&&!a.userData?.sueloSeptima&&!a.userData?.normalesSuelo&&!a.isMeshBasicMaterial&&!a.isShaderMaterial&&!(a.transparent&&a.opacity<.9)&&!fe(a)}function T(){g.copy(d.userData.reloj.rumbo).normalize(),B.copy(g),P.copy(i.position),E.set(0,1,0).cross(g).normalize(),J.crossVectors(g,E);const e=Math.min(l,l*g.y+Ce*Math.sqrt(1-g.y*g.y));f.top=e,f.bottom=-e,f.updateProjectionMatrix(),p.copy(i.position),p.y=ie(p.x,p.z)+20;for(const[a,r]of[[E,2*l/w],[J,2*e/w]]){const c=p.dot(a);p.addScaledVector(a,Math.round(c/r)*r-c)}X=Math.max(2*l,2*e)/w,f.position.copy(p).addScaledVector(g,1400),f.up.set(0,1,0),f.lookAt(p),f.updateMatrixWorld(),K.setFromProjectionMatrix(Q.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse));const o=2*l/F;S.set(Math.round(p.x/o)*o-l,Math.round(p.z/o)*o-l),C.position.set(S.x+l,p.y+Se,S.y+l),C.updateMatrixWorld(),N.cima.value=C.position.y,ee(te())}function ee(e){L=0,h=e,j=0,Y=0,y.mallas=y.triangulos=0}const me=e=>e.castShadow&&!e.isInstancedMesh&&(e.matrixWorld.equals(ae)||/^Estación /.test(e.parent.name+" "+e.parent.parent?.name));function te(){const e=[];A=0;const o=a=>{a.geometry.boundingSphere||a.geometry.computeBoundingSphere(),K.intersectsObject(a)&&(e.push(a),A=A+Math.imul(a.geometry.id,2654435761)|0)};for(const a of d.children)if(a.visible)if(a.userData.calleFija){const r=a.isMesh?[a]:a.children,c=r.some(s=>s.castShadow);for(const s of r)s.visible&&Z(s,c)&&o(s)}else a.matrixWorld.equals(ae)&&a.traverseVisible(r=>{Z(r,!0)&&me(r)&&o(r)});return e}const ae=new t.Matrix4,pe=e=>{for(;e;e=e.parent)if(e===d)return!0;return!1};function he(e,o){let a=0,r=0;const c=j;for(;j<h.length&&a<e&&(r<o||!a);){const s=h[j++];if(!pe(s))continue;const u=U[a]??=Object.assign(new t.Mesh,{matrixAutoUpdate:!1,matrixWorldAutoUpdate:!1,frustumCulled:!1});u.parent!==D&&D.add(u),u.geometry=s.geometry,u.matrixWorld=s.matrixWorld,u.material=de(s.material),u.visible=!0;const I=s.geometry;r+=(I.index?I.index.count:I.attributes.position.count)/3,a++}for(let s=a;s<U.length;s++)U[s].visible=!1;return[a,r,c]}function z(e,o,a,r=f){const c=n.getRenderTarget(),s=n.shadowMap.needsUpdate,u=n.autoClear;try{n.shadowMap.needsUpdate=!1,n.autoClear=!1,(e===x||e===M)&&je(n,e),n.setRenderTarget(e),o&&n.clear(!1,!0,!1),a&&n.render(a,r)}finally{n.setRenderTarget(c),n.autoClear=u,n.shadowMap.needsUpdate=s}}function oe(e,o){const a=j===0,[r,c,s]=he(e,o);if(z(M,a,r?D:null),y.tandas++,r&&n.info.render.calls<r&&Y++<40){j=s,y.repetidas++;return}for(const u of U)u.material!==V&&(u.visible=!1);z(q,a,r?D:null,C),y.mallas+=r,y.triangulos+=c}function re(e){const o=_.image.data;for(const a=Math.min(m,L+e);L<a;L++)for(let r=0;r<m;r++)o[L*m+r]=t.DataUtils.toHalfFloat(ie(S.x+r*20,S.y+L*20));L===m&&(_.needsUpdate=!0)}function ve(){const e=(o,a,r)=>{const c=n.properties.get(o),s=n.properties.get(a),u=c[r];c[r]=s[r],s[r]=u};e(x.depthTexture,M.depthTexture,"__webglTexture"),e(x,M,"__webglFramebuffer")}const xe=new t.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function ne(){h.length||(z(M,!0,null),z(q,!0,null)),z(b,!1,R,C),lejana.caja.value.set([S.x,S.y,.5/l,1]),ve(),Q.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse).premultiply(xe).toArray(lejana.matriz.value);const e=lejana.ajuste.value;e[0]=1,e[1]=X,e[2]=w,e[3]=.72,h=null,W=!0,G=performance.now(),y.ciclos++;for(const o of U)o.visible=!1,o.geometry=Le}const Le=new t.BufferGeometry;function ge(){const e=d.userData.reloj.rumbo;if(W||(z(x,!0,null),z(M,!0,null),lejana.ajuste.value[0]=0),!W||e.distanceToSquared(B)>1e-8||i.position.distanceToSquared(P)>62500){T();for(let a=0;j<h.length&&a<400;a++)oe(200,1e6);re(m),ne();return}if(!h){const a=performance.now(),r=i.position.x-P.x,c=i.position.z-P.z;if(r*r+c*c<ce*ce){if(a-G<1500)return;G=a;const s=A,u=te();if(A===s)return;ee(u);return}T();return}j<h.length?oe(20,7e4):L<m?re(13):ne()}function ye(){for(const e of[x,M,q,b])e.dispose();_.dispose()}return{actualizar:ge,datos:y,liberar:ye,ojo:f,recortados:O,lejana,cerco:b,planta:q,rehacer(){W=!1,h=null}}}
