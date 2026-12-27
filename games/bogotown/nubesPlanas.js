const g=380,N=1820,u=`
 uniform sampler2D campoNubes;
 uniform vec4 derivaNubes;
 const float baseNubes=380.;
 const float escalaNubes=1./1820.;
`,b=u+`
 float pasoSolar(vec3 p){
  vec2 uv=p.xz*escalaNubes+derivaNubes.xy+(baseNubes-p.y)*derivaNubes.zw;
  float densidad=textureLod(campoNubes,uv,0.).r;
  return 1.-.34*smoothstep(.475,.925,densidad);
 }
`,x=u+`
 uniform samplerCube lejano;
 uniform vec3 sol;
 uniform float tarde,escalaFondo;
 varying vec3 rumbo;
 void main(){
  vec3 r=normalize(rumbo);
  vec3 foto=textureCube(lejano,r).rgb;
  vec2 uv=(cameraPosition.xz+r.xz*((baseNubes-cameraPosition.y)/max(.08,r.y)))*escalaNubes+derivaNubes.xy;
  // Giros enteros para mantener continuidad al completar cada periodo.
  float masa=textureLod(campoNubes,uv,0.).r;
 #ifdef NUBES_LIGERAS
  vec2 medio=texture2D(campoNubes,mat2(10.,-7.,7.,10.)*uv).rg-.5;
  float detalle=.355*medio.x;
 #else
  vec2 medio=textureLod(campoNubes,mat2(3.,2.,-2.,3.)*uv,0.).gb-.5;
  float fino=texture2D(campoNubes,mat2(10.,-7.,7.,10.)*uv).r-.5;
  float borde=texture2D(campoNubes,mat2(27.,31.,-31.,27.)*uv).g-.5;
  float detalle=.36*medio.x+.21*fino+.115*borde;
 #endif
  // Cerca del disco la masa predomina sobre el detalle filtrado, igual
  // que en la penumbra de calle. La fotosfera no cambia de direcci\xF3n.
  float angulo=clamp(dot(sol,r),0.,1.);
  float halo=1./(1.+45.*(1.-angulo));
  float vapor=masa+detalle*(1.-.42*halo);
  float banco=smoothstep(.53,.905,vapor)*smoothstep(.08,.31,r.y);
  float luz=1.-smoothstep(.65,1.17,vapor+.16*medio.y);
  vec3 gris=mix(vec3(.206,.245,.322),vec3(.102,.098,.129),tarde);
  vec3 blanco=mix(vec3(.81,.84,.87),vec3(.93,.61,.34),tarde);
  vec3 nube=mix(gris,blanco,luz*(.54+.46*angulo))*escalaFondo;
  gl_FragColor=vec4(mix(foto,nube,banco*(.81-.45*halo)),1.);
 }
`;export function prepararNubes(o,c,d,l,m=!1){const a=new o.Vector4,n={campoNubes:{value:d},derivaNubes:{value:a}},v=new o.ShaderMaterial({uniforms:{...n,...l,lejano:{value:c}},side:o.BackSide,depthWrite:!1,vertexShader:`varying vec3 rumbo;
  void main(){
   rumbo=position;
   gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;
   // El fondo es 1 en la profundidad corriente y 0 en la invertida (profundidad.js).
   if(projectionMatrix[2][2]>-.5)gl_Position.z=0.;
  }`,fragmentShader:(m?`#define NUBES_LIGERAS
`:"")+x}),t=new o.Mesh(new o.BoxGeometry(2,2,2),v);t.frustumCulled=!1,t.renderOrder=1e4;let i;function f(e){const s=i===void 0?0:Math.min(100,Math.max(0,e-i))*.001;i=e;const r=l.sol.value;a.set((a.x+7.1*s/1820)%1,(a.y-3.4*s/1820)%1,r.x/(Math.max(.01,r.y)*1820),r.z/(Math.max(.01,r.y)*1820))}function p(e){Object.assign(e.uniforms,n),e.fragmentShader=b+e.fragmentShader.replace("directLight.color*=solCalle;","directLight.color*=solCalle*pasoSolar(vW);")}return{cielo:t,avanzar:f,instalar:p}}
