export function contactoGLSL(t){const o=t?5:9;return`
 float sombra(vec3 v,vec3 n,float r){
  float d2=dot(v,v);
  // Los cambios bruscos de profundidad no deben te\xF1ir el fondo.
  float peso=max(0.,1.-d2*r);
  return max(0.,dot(n,v)*inversesqrt(d2+.000028)-.071)*peso*peso;
 }
 float oclusionBruta(vec3 p,float phase,out vec2 curvatura){
  vec3 hu=view(st+vec2(stepUV.x,0.))-p,hd=p-view(st-vec2(stepUV.x,0.));
  vec3 vu=view(st+vec2(0.,stepUV.y))-p,vd=p-view(st-vec2(0.,stepUV.y));
  bool up=abs(vu.z)<abs(vd.z),right=abs(hu.z)<abs(hd.z);
  // Una rampa cambia de cota pero conserva la pendiente. Medir el
  // cambio de pendiente en cada eje para no cruzar siluetas o bordillos.
  curvatura=abs(vec2(hu.z-hd.z,vu.z-vd.z));
  vec3 normal=cross(up?vu:vd,right?hu:hd);
  vec3 n=normal*inversesqrt(max(1.e-26,dot(normal,normal)));
  // Con las dos muestras libres de la normal detectamos las uniones cortas.
  float contacto=sombra(up?-vd:vu,n,14.)+sombra(right?-hd:hu,n,14.);
  float o=0.;
  // El hash de film avanza unas .556 y .309 vueltas por p\xEDxel. Hacer
  // que los vecinos de cada bloque exploren direcciones complementarias.
  phase=fract(phase+dot(mod(gl_FragCoord.xy,2.),vec2(-.055,.44)));
  vec2 rot=vec2(cos(phase*6.28),sin(phase*6.28));
  float px=2.*frustum.y*stepUV.y*p.z;
  // Las primeras muestras resuelven ranuras y suelas. Las \xFAltimas cubren
  // el encuentro de un muro con el and\xE9n, sin a\xF1adir lecturas de profundidad.
  float radio=clamp(1.16/px,2.,68.);
  for(int i=0;i<${o};i++){
   float k=(float(i)+.55)/${o}.;
   // La posici\xF3n reconstruida se centra en el texel de profundidad muestreado.
   vec2 duv=floor(.5+rot*(1.15+radio*k*k))*stepUV;
   vec2 tc=clamp(st+duv,stepUV*.5,1.-stepUV*.5);
   o+=sombra(view(tc)-p,n,.365);
   rot=mat2(-.7374,.67549,-.67549,-.7374)*rot;
  }
  float sombraTotal=o*(3.4/${o}.)+contacto*.295;
  return min(.74,sombraTotal);
 }
 float occlusion(vec3 p,float phase){
  vec2 curvatura=vec2(0.);
  float a=0.;
  if(p.z<58.)a=oclusionBruta(p,phase,curvatura);

  vec2 peso=clamp(1.5-curvatura*(270./p.z),0.,1.);
  // Alternar el signo convierte la diferencia entre fragmentos en la
  // suma de sus oclusiones. Restar dos veces el centro deja vecino-centro
  // independientemente de la orientaci\xF3n del eje Y. Las derivadas deben
  // evaluarse fuera de la rama de distancia. S\xF3lo se filtra la sombra.
  float tablero=a*(1.-2.*mod(gl_FragCoord.x+gl_FragCoord.y,2.));
  vec2 delta=abs(vec2(dFdx(tablero),dFdy(tablero)))-2.*a;
  a=clamp(a+.295*dot(delta,peso),0.,.74);
  return 1.-a*(1.-smoothstep(30.,58.,p.z));
 }
`}const n=[2.92,5.93],r=[1.61,1.25];export function planoContacto(t){const o=new t.PlaneGeometry(n[0]*r[0],n[1]*r[1]),a=o.attributes.uv;for(let e=0;e<a.count;e++)a.setXY(e,.5+(a.getX(e)-.5)*r[0],.5+(a.getY(e)-.5)*r[1]);return o}export function sombraContacto(t,o){const a=new t.ShadowMaterial({color:0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});return a.userData.contacto=!0,a.customProgramCacheKey=()=>"contactoAuto",a.onBeforeCompile=e=>{e.uniforms.manchaAuto={value:o},e.vertexShader=`varying vec2 vMancha;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vMancha=uv;`),e.fragmentShader=`uniform sampler2D manchaAuto;
varying vec2 vMancha;
`+e.fragmentShader.replace("void main() {",`
  float enSombra(){
   #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
    vec3 q=vDirectionalShadowCoord[0].xyz/vDirectionalShadowCoord[0].w;
    vec2 b=abs(q.xy*2.-1.);
    float dentro=1.-smoothstep(.84,1.,max(b.x,b.y));
    if(dentro<=0.||q.z>1.)return 0.;
    q.z+=directionalLightShadows[0].shadowBias;
    vec2 e=1.5/directionalLightShadows[0].shadowMapSize;
    float luz=texture2DCompare(directionalShadowMap[0],q.xy+e,q.z)+texture2DCompare(directionalShadowMap[0],q.xy-e,q.z)
     +texture2DCompare(directionalShadowMap[0],q.xy+vec2(e.x,-e.y),q.z)+texture2DCompare(directionalShadowMap[0],q.xy+vec2(-e.x,e.y),q.z);
    return (1.-.25*luz)*dentro;
   #else
    return 0.;
   #endif
  }
  void main() {`).replace("#include <tonemapping_fragment>",`
   // Cielo que tapa un costado de 1,4 m de alto a d metros, y casi todo debajo del piso del carro.
   float d=length(max(abs(vMancha-.5)*vec2(${n.map(s=>s.toFixed(2)).join()})-vec2(.93,2.24),vec2(0.)));
   float cielo=(.56*(1.-d/sqrt(d*d+2.))+.32*(1.-smoothstep(0.,.3,d)))*(1.-smoothstep(.5,1.4,d));
   float mancha=texture2D(manchaAuto,vMancha).a;
   gl_FragColor.a=mix(mancha,max(mancha,cielo),enSombra());
   #include <tonemapping_fragment>`)},a}
