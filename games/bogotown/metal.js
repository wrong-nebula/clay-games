import{vidrioGLSL as f,conectar as c,caminoReflejo as d}from"./optica.js";import{brillo as s}from"./brillo.js";import{ShaderChunk as v}from"./three.module.min.js";const m=`
#ifdef USE_ENVMAP
 {
  vec3 nCalle=inverseTransformDirection(normal,viewMatrix);
  vec3 incidente=normalize(vWorldPosition-cameraPosition);
  vec3 entorno=reflejarCalle(vWorldPosition,nCalle,reflect(incidente,nCalle));
  float borde=1.-clamp(abs(dot(incidente,nCalle)),0.,1.);
  #ifdef BARNIZ_AUTO
  // La pintura conserva su color en sombra. Mezclar el entorno solo
  // una vez y comprimir sus altas luces antes de aplicar el barniz.
  // reflectivity regula el frente tanto en los lotes como en cada auto.
  float rasante=borde*borde;
  float capa=reflectivity+.035*rasante+.24*rasante*rasante*borde;
  vec3 brillo=entorno/(1.+.58*entorno);
  outgoingLight=mix(outgoingLight,brillo,capa);
  #else
  float peso=mix(reflectivity,.94,pow(borde,5.)*smoothstep(.05,.19,reflectivity));
  outgoingLight=mix(outgoingLight,entorno,specularStrength*peso);
  #endif
 }
#endif
`,p=`
vec3 destelloMetal(vec3 l,vec3 v,vec3 n,vec3 f0,float exponente){
 float nl=max(0.,dot(n,l)),nv=max(.04,abs(dot(n,v)));
 vec3 h=normalize(l+v),du=dFdx(n),dv=dFdy(n);
 #ifdef BARNIZ_AUTO
  exponente*=5.;
 #else
  exponente*=2.;
 #endif
 float a2=2./(exponente+2.)+min(.18,.5*(dot(du,du)+dot(dv,dv)));
 float nh=clamp(dot(n,h),0.,1.),d=nh*nh*(a2-1.)+1.;
 float f=1.-clamp(dot(v,h),0.,1.),f2=f*f;
 return (f0+(1.-f0)*(f2*f2*f))*(RECIPROCAL_PI*a2/(d*d)*.5/max(1.e-4,mix(2.*nl*nv,nl+nv,sqrt(a2))));
}
`,u=()=>p+v.lights_phong_pars_fragment.replace("BRDF_BlinnPhong(","destelloMetal(");export function reflejar(e,t,a=!1,n=!1){if(!t?.value||!e?.envMap)return e;e.userData.espejo=!0;const l=e.onBeforeCompile,r=e.customProgramCacheKey();return e.customProgramCacheKey=()=>r+(a?"-barniz":"-calle")+(n===!0?"-propio":""),e.onBeforeCompile=function(o,i){l.call(this,o,i),c(o,t,n),o.fragmentShader=(a?`#define BARNIZ_AUTO
`:"")+d(n)+f+`
`+o.fragmentShader.replace("#include <envmap_fragment>",m),s.activo&&(o.fragmentShader=o.fragmentShader.replace("#include <lights_phong_pars_fragment>",u()))},e}
