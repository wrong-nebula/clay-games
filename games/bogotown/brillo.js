export const brillo={activo:new URLSearchParams(globalThis.location?.search).get("brilloFisico")!=="0"},acabados={road:[.82,0,1,.24],paint:[.6,0,1,.24],paving:[.76,.16,.3,.24],old:[.8,.14,.24,.2],pavers:[.8,.14,.1,.18],cement:[.8,.12,.17,.24],concretoFoto:[.8,.12,.17,.24],travertino:[.55,.1,.17,.34],losa93a:[.7,.14,.24,.32],adoquin93:[.74,.12,.17,.28],adoquinUsaquen:[.74,.12,.17,.28],brick:[.84,.1,.06,.2],ladrilloFoto:[.84,.1,.06,.2],clay:[.84,.1,.09,.2],ladrilloVirrey:[.82,.08,.22,.2],rojo93:[.78,.1,.17,.22],urbano:[.78,0,1,.24],solid:[.62,0,1,.3],mural15:[.68,0,1,.26],banca93:[.58,0,1,.32],pielPopular:[.82,0,1,.22],perforado15:[.48,0,1,.42],trunk:[.9,.08,.12,.16],grass:[.8,0,1,.035]};const d=[.78,0,1,.24],l={cement:[3.6,3.6,4.1],brick:[2.7,3.7,4.6],clay:[1.4,1.7,2],pavers:[1.7,3.05,3.6]};export function corregirAlbedo(a,o){brillo.activo&&l[o]&&a.color.setRGB(...l[o])}export const hojaClara="if(vMapUv.x<.5||vMapUv.y>.349)diffuseColor.rgb*=vec3(1.95,1.8,1.8);";const s=`
uniform vec4 acabado;
float rugosidadB=.8,rasanteB=.24;
// Smith GGX con la visibilidad aproximada de Hammon: una sola divisi\xF3n.
float lobuloB(float nl,float nv,float nh,float rugosidad){
 float a=rugosidad*rugosidad,a2=a*a,d=nh*nh*(a2-1.)+1.;
 return RECIPROCAL_PI*a2/(d*d)*.5/max(1.e-4,mix(2.*nl*nv,nl+nv,a));
}
vec3 especularSol(vec3 l,vec3 v,vec3 n,float nl){
 float nv=max(.03,dot(n,v));
 vec3 h=normalize(l+v);
 float f=1.-clamp(dot(v,h),0.,1.),f2=f*f;
 float f0=min(.02,rasanteB*.09);
 return vec3((f0+(rasanteB-f0)*f2*f2*f)*lobuloB(nl,nv,clamp(dot(n,h),0.,1.),rugosidadB));
}
`,f=`
#if NUM_HEMI_LIGHTS > 0 && NUM_DIR_LIGHTS > 0
vec3 cieloB(vec3 r,vec3 sol,vec3 colorSol,float rugosidad){
 float alto=dot(r,viewMatrix[1].xyz),ancho=.06+.42*rugosidad*rugosidad;
 vec3 cenit=hemisphereLights[0].skyColor*RECIPROCAL_PI;
 #ifdef USE_FOG
 vec3 borde=fogColor*.86;
 #else
 vec3 borde=cenit*1.4;
 #endif
 float haciaSol=max(0.,dot(r,sol));haciaSol*=haciaSol;haciaSol*=haciaSol;
 vec3 cielo=mix(borde,cenit*1.15,sqrt(clamp(alto,0.,1.)))+colorSol*(.045*haciaSol);
 vec3 suelo=hemisphereLights[0].groundColor*RECIPROCAL_PI*.8;
 vec3 pared=suelo;
 float tapado=.36;
 #ifdef ENTORNO_GI
  vec2 rumboR=vec2(dot(r,viewMatrix[0].xyz),dot(r,viewMatrix[2].xyz));
  float muro=clamp(entornoGI.z*.62+dot(rumboR,entornoGI.xy)*.85,0.,.94);
  tapado=mix(tapado,muro,entornoGI.w);
  pared=max(pared*.6,reboteGI*.30);
 #endif
 cielo=mix(cielo,pared,tapado*(1.-smoothstep(.05,.45+ancho,alto)));
 return mix(suelo,cielo,smoothstep(-ancho,ancho,alto));
}
#endif
`,m=`
 #if NUM_HEMI_LIGHTS > 0 && NUM_DIR_LIGHTS > 0
 {
  // De lejos el reflejo no se distingue del color: se funde y deja de calcularse.
  float cercaB=1.-smoothstep(19600.,40000.,dot(geometryPosition,geometryPosition));
  if(cercaB>0.){
  float nvB=max(.0,dot(geometryNormal,geometryViewDir));
  // Mirada de canto, la rugosidad fina deja de verse y la superficie se alisa.
  float rB=rugosidadB*mix(.78,1.,smoothstep(.0,.42,nvB));
  vec4 kB=rB*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);
  float aB=min(kB.x*kB.x,exp2(-9.28*nvB))*kB.x+kB.y;
  float fB=min(.02,rasanteB*.09)*(-1.04*aB+kB.z)+min(1.,rasanteB*2.)*max(0.,1.04*aB+kB.w);
  vec3 reflejoB=reflect(-geometryViewDir,geometryNormal);
  reflectedLight.indirectSpecular+=(cercaB*fB)*cieloB(reflejoB,directionalLights[0].direction,directionalLights[0].color,rB);
  }
 }
 #endif
`,g=` rasanteB*=.25+.75*min(1.,dot(diffuseColor.rgb,vec3(.2126,.7152,.0722))*22.);
`,c=` rugosidadB=acabado.x;rasanteB=acabado.w;
`,p=c+`
 #ifdef USE_MAP
 {
  float granoB=clamp(dot(sampledDiffuseColor.rgb,vec3(.2126,.7152,.0722))/acabado.z,.3,1.7);
  rugosidadB=clamp(rugosidadB-acabado.y*(granoB-1.),.35,.96);
  rasanteB*=.45+.55*min(1.,granoB);
 }
 #endif
`,u=`
 // Hoja transl\xFAcida. La luz envuelve el volumen de la copa y, a contraluz, la
 // que atraviesa la l\xE1mina sale m\xE1s verde y amarilla que la reflejada. El mapa
 // de sombras no distingue la propia copa: una parte pasa entre las hojas.
 {
  float contra=max(0.,-dot(geometryViewDir,directLight.direction));
  float envuelta=max(0.,(dot(geometryNormal,directLight.direction)+.4)*.7143);
  reflectedLight.directDiffuse+=max(0.,.9*envuelta*envuelta-dotNL)*directLight.color*BRDF_Lambert(material.diffuseColor);
  vec3 lamina=material.diffuseColor*vec3(1.32,1.25,.45);
  float pasoHoja=.20*(1.-dotNL)+1.05*contra*contra*contra;
  // M\xE1s all\xE1 del mapa solar la copa no se da sombra a s\xED misma.
  pasoHoja*=1.-.5*smoothstep(900.,3600.,dot(geometryPosition,geometryPosition));
  reflectedLight.directDiffuse+=pasoHoja*mix(directLight.color,directionalLights[0].color,.12)*RECIPROCAL_PI*lamina;
 }
`,v=a=>`
 {
  float cieloCopa=mix(.50,1.12,smoothstep(-.75,.85,dot(normal,viewMatrix[1].xyz)));
  ${a==="follaje"?`if(vMapUv.x<.5||vMapUv.y>.5){
   vec2 centroCopa=fract(vMapUv*2.)-.5;
   float dentro=1.-smoothstep(.02,.20,dot(centroCopa,centroCopa));
   cieloCopa*=1.-.46*dentro;
   reflectedLight.directDiffuse*=1.-.40*dentro;
  }`:""}
  reflectedLight.indirectDiffuse*=cieloCopa;
 }
`,h=`
 // C\xE9sped a contraluz: las puntas transmiten la luz.
 {
  float contra=max(0.,-dot(geometryViewDir,directLight.direction));
  float canto=1.-clamp(dot(geometryNormal,geometryViewDir),0.,1.);
  reflectedLight.directDiffuse+=(1.15*contra*contra*canto*canto)*directLight.color*RECIPROCAL_PI*material.diffuseColor*vec3(1.35,1.15,.45);
 }
`;export const destelloGLSL=`
float destelloVidrio(vec3 r,vec3 sol){
 float s=max(0.,dot(r,sol)),v=s*s;v*=v;v*=v;v*=v;v*=v;
 return 3.2*pow(s,1500.)+.05*v;
}
`;const x=/reflectedLight\.directSpecular \+=[^;]+;/;export function darBrillo(a,o,r,e="",t){const i=acabados[r.split("-")[0]]??d;t??=i[1]>0?p:c,e!=="hoja"&&(a.uniforms.acabado={value:i});const n=e==="hoja"?u:`if(irradiance.r>0.)reflectedLight.directSpecular+=irradiance*especularSol(directLight.direction,geometryViewDir,geometryNormal,dotNL);${e==="cesped"?h:""}`;a.fragmentShader=a.fragmentShader.replace("#include <lights_phong_pars_fragment>",(e==="hoja"?"":s+f)+o.lights_phong_pars_fragment.replace(x,n)),e==="hoja"?r!=="briznas"&&(a.fragmentShader=a.fragmentShader.replace("#include <aomap_fragment>",v(r)+"#include <aomap_fragment>")):a.fragmentShader=a.fragmentShader.replace("#include <lights_phong_fragment>",`#include <lights_phong_fragment>
`+t+(e==="cesped"?"":g)).replace("#include <aomap_fragment>",m+"#include <aomap_fragment>")}export const rugosidadAsfalto=`
 rugosidadB=clamp(acabado.x+.05*tramaVia.edad-.10*desgasteAsfalto(campoSuelo)
  -.24*tramaVia.sello-.08*tramaVia.mancha+.05*tramaVia.arreglo+.18*max(tramaVia.bache,tramaVia.fisura),.42,.95);
 rasanteB=acabado.w*(1.-.7*max(tramaVia.bache,tramaVia.fisura))*(1.+.8*tramaVia.sello)
  *(.35+.65*clamp(dot(sampledDiffuseColor.rgb,vec3(.2126,.7152,.0722))*11.,.2,1.6));
`;export function orientarCielo(a){const o=a.lights_pars_begin,r=/irradiance = mix\( hemiLight\.groundColor, hemiLight\.skyColor, hemiDiffuseWeight \);/;return!r.test(o)||o.includes("ladoCielo")?!1:(a.lights_pars_begin=o.replace(r,e=>e+`
 #if NUM_DIR_LIGHTS > 0
  vec3 ladoCielo=directionalLights[0].direction;
  float haciaCielo=dot(normal,ladoCielo)-dotNL*dot(ladoCielo,hemiLight.direction);
  irradiance*=mix(vec3(1.),haciaCielo>0.?vec3(1.30,1.20,1.08):vec3(.70,.80,.95),abs(haciaCielo));
  irradiance+=directionalLights[0].color*(.022*max(0.,haciaCielo));
 #endif
 `),!0)}
