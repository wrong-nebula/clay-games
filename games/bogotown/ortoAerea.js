import{ortoIndice as k,ortoGlobal as $}from"./ortoIndice.js";const c=1280,v=1024,a=4;export const ortoGLSL=`
 uniform float ortoHay;uniform sampler2D ortoMapa;uniform vec4 ortoCaja;
 uniform highp sampler2DArray ortoCerca;uniform vec3 ortoCasilla[${a*a}];
 // rgb lineal y cobertura. El mapa general respalda a la tesela mientras llega.
 vec4 ortoEn(vec2 p){
  if(ortoHay<=0.)return vec4(0.);
  vec2 g=(p-ortoCaja.xy)/ortoCaja.zw;
  vec4 c=all(greaterThan(g,vec2(0.)))&&all(lessThan(g,vec2(1.)))?texture2D(ortoMapa,g):vec4(0.);
  vec2 t=p/${c}.,k=floor(t),m=mod(k,${a}.);
  int capa=int(m.x+.5)+${a}*int(m.y+.5);
  // Las derivadas del plano entero: dentro de la tesela saltan en el borde.
  vec2 dx=dFdx(t),dy=dFdy(t);
  vec3 q=vec3(0.);
  for(int i=0;i<${a*a};i++)if(i==capa)q=ortoCasilla[i];
  if(q.z>0.&&abs(q.x-k.x)+abs(q.y-k.y)<.5){
   vec2 f=clamp(fract(t),${(.5/v).toFixed(6)},${(1-.5/v).toFixed(6)});
   c=mix(c,vec4(textureGrad(ortoCerca,vec3(f,float(capa)),dx,dy).rgb,1.),q.z);
  }
  c.a*=ortoHay;
  return c;
 }
`,verdorGLSL=`
 float ortoVerdor(vec2 p){
  vec2 g=(p-ortoCaja.xy)/ortoCaja.zw;
  vec3 c=texture2D(ortoMapa,g,2.5).rgb;
  return smoothstep(-.004,.016,c.g-max(c.r,c.b));
 }
`;export function ortoAerea(t,A,G){const m=Array.from({length:a*a},()=>new t.Vector3(1e6,1e6,0)),y=new t.DataArrayTexture(new Uint8Array(4),1,1,1);y.needsUpdate=!0;const l={ortoHay:{value:0},ortoMapa:{value:null},ortoCaja:{value:new t.Vector4(...$.caja)},ortoCerca:{value:y},ortoCasilla:{value:m}},x=new Map(k.map(([e,o,u])=>[e+"_"+o,u]));let i=0,r=null,g=!1,M=0,b,C;const S=async e=>{const o=await fetch(e,{priority:"low"});if(!o.ok)throw Error(e+" "+o.status);return createImageBitmap(await o.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"})};async function z(){i=1;try{const e=new t.Texture(await S("ciudad/orto/global.webp?v="+$.version));e.colorSpace=t.SRGBColorSpace,e.flipY=!1,e.anisotropy=8,e.minFilter=t.LinearMipmapLinearFilter,e.generateMipmaps=!0,e.onUpdate=()=>{e.image?.close?.(),e.onUpdate=null},e.needsUpdate=!0,l.ortoMapa.value=e,i=2}catch(e){console.warn("Sin foto a\xE9rea",e),i=M++<3?0:-1}}function D(){r=new t.DataArrayTexture(null,v,v,a*a),r.colorSpace=t.SRGBColorSpace,r.format=t.RGBAFormat,r.minFilter=t.LinearMipmapLinearFilter,r.magFilter=t.LinearFilter,r.generateMipmaps=!0,r.anisotropy=8,r.source.dataReady=!1,r.needsUpdate=!0,l.ortoCerca.value=r}async function H(e,o){g=!0;const u=(e%a+a)%a+a*((o%a+a)%a),d=m[u];try{const s=await S(`ciudad/orto/${e}_${o}.webp?v=${x.get(e+"_"+o)}`);if(i<2||Math.abs((e+.5)*c-b)>c*2||Math.abs((o+.5)*c-C)>c*2){s.close();return}r||D();const p=new t.Texture(s);p.colorSpace=t.SRGBColorSpace,p.flipY=!1,d.set(1e6,1e6,0),A.copyTextureToTexture(p,r,null,new t.Vector3(0,0,u)),s.close(),p.dispose(),d.set(e,o,.001)}catch(s){M++<12?console.warn("Tesela a\xE9rea",e,o,s):x.delete(e+"_"+o)}finally{g=!1}}function U(){l.ortoMapa.value?.dispose(),l.ortoMapa.value=null,l.ortoCerca.value=y,r?.dispose(),r=null;for(const e of m)e.set(1e6,1e6,0);i=0,l.ortoHay.value=0}let h=0;return{uniformes:l,actualizar(e,o,u,d){if(h=u?0:h+d,!u){i>1&&h>20&&U();return}if(b=e,C=o,!i)return void z();if(i<2||(l.ortoHay.value=Math.min(1,l.ortoHay.value+d),G))return;for(const n of m)n.z&&(n.z=Math.min(1,n.z+d*1.4));if(g)return;const s=Math.round(e/c)-a/2,p=Math.round(o/c)-a/2;let w=null,q=1e9;for(let n=s;n<s+a;n++)for(let f=p;f<p+a;f++){if(!x.has(n+"_"+f))continue;const F=m[(n%a+a)%a+a*((f%a+a)%a)];if(F.x===n&&F.y===f)continue;const L=Math.hypot((n+.5)*c-e,(f+.5)*c-o);L<q&&(q=L,w=[n,f])}w&&H(...w)}}}
