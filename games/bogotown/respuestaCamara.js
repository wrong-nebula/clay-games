export function fotometro(){let t,e;return function(n,i,l,r){const a=Math.max(0,Math.min(1,(l-.52)/.48)),c=Math.log2(1.12+.36*n)-.17*a*a-.16*i,o=r-t;return t=r,o>=0&&o<1e3?e+=(c-e)*(1-Math.exp(-o/(c<e?230:410))):e=c,2**e}}export const respuestaCamara=`
 uniform float exposicion;
 vec3 graded(vec3 c){
  c=clamp(c,0.,32.);
  return c*(c+.0250)/(c*(1.0186*c+.1615)+.0604);
 }
 vec3 revelar(vec3 c){
  float l=dot(c,luma);
  c=graded(mix(vec3(l),c,.94)*exposicion);
  // El refuerzo se anula en los extremos para evitar recortar primarios.
  c+=.68*c*(1.-c)*(c-dot(c,luma));
  c*=mix(vec3(.970,.994,1.018),vec3(1.020,1.006,.952),smoothstep(.06,.87,l));
  return c+vec3(.0021,.0025,.0034);
 }`;
