const t={looseBins:{value:new Uint32Array(192)},looseLamps:{value:new Float32Array(128)},looseFlux:{value:new Float32Array(96)},looseGrid:{value:[-3,-5,6,14]}};function u({bins:e,centres:i,flux:r,grid:a}){t.looseBins.value=e,t.looseLamps.value=i,t.looseFlux.value=r,t.looseGrid.value=a}const n=`
  uniform highp uvec4 looseBins[48];
  uniform vec4 looseLamps[32];
  uniform vec3 looseFlux[32];
  uniform ivec4 looseGrid;
`,l="#include <lights_fragment_end>",c=`{
  vec3 at=cameraPosition+geometryPosition*mat3(viewMatrix);
  ivec2 bin=clamp(ivec2(floor(at.xz))-looseGrid.xy,ivec2(0),looseGrid.zw-1);
  int tile=bin.y*looseGrid.z+bin.x;
  highp uint mask=looseBins[tile>>2][tile&3];
  vec3 through=vec3(0.);
  while(mask!=0u){
    highp uint bit=mask&(~mask+1u);
    mask^=bit;
    int k=int(floatBitsToUint(float(bit))>>23u)-127;
    vec4 source=looseLamps[k];
    vec3 delta=source.xyz-at;
    float d2=dot(delta,delta),reach=d2*source.w;
    if(reach>=1.)continue;
    float cutoff=1.-reach*reach;
    // Their table top shades half of a room lamp. Without its field a
    // sliver would glow on the dark board it was torn from.
    vec3 power=looseFlux[k]*(.72*cutoff*cutoff);
    through+=power/(d2+.9);
    directLight.direction=mat3(viewMatrix)*(delta*inversesqrt(max(d2,.00001)));
    directLight.color=power/(d2+.03);
    directLight.visible=true;
    RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
  }
  // A thin flake is never black on the side turned away from its lamp.
  reflectedLight.indirectDiffuse+=material.diffuseColor*through*.075;
}
`;function f(e,i){if(!i)return e;const r=e.onBeforeCompile,a=e.customProgramCacheKey();return e.onBeforeCompile=(o,s)=>{if(r.call(e,o,s),!o.fragmentShader.includes(l))throw Error("Missing loose stock lighting pass");Object.assign(o.uniforms,t),o.fragmentShader=n+o.fragmentShader.replace(l,c+l)},e.customProgramCacheKey=()=>"lamps/"+a,e}export{f as c,u as f};
