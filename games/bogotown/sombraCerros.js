import{fondo as S}from"./relieve.js";const t=701,l=1056,C=48,w=400,L=432,v=-9999,F=9999,y=-22,A=6;export const uniformsCerros={techoCerros:{value:null}},sombraCerrosGLSL=`
 uniform highp sampler2D techoCerros;
 float sobreCerro(vec3 p){return p.y-textureLod(techoCerros,(p.xz*(1./${C}.)+vec2(${w}.5,${L}.5))/vec2(${t}.,${l}.),0.).r;}
 float solCerros(vec3 p){return smoothstep(${y}.,${A}.,sobreCerro(p));}
`;export function techoSombra(e,f,n=new Float32Array(t*l)){const{x:o,y:u,z:s}=f;if(u<=.01)return n.fill(F);if(u>.8||Math.abs(o)<Math.abs(s))return n.fill(v);const d=Math.sign(o),p=s/Math.abs(o),_=C*u/Math.abs(o);for(let i=0;i<t;i++){const M=d>0?t-1-i:i;for(let m=0;m<l;m++){const r=m*t+M,a=Math.min(l-1.001,Math.max(0,m+p)),c=a|0,x=a-c,h=c*t+M+d;n[r]=i?Math.max(e[h],n[h])*(1-x)+Math.max(e[h+t],n[h+t])*x-_:v}}return n}const $=`
#if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
 varying float vSobreCerro;
#endif
`;export function sombraCerros(e){const{ShaderChunk:f,ShaderLib:n}=e,o=new Float32Array(t*l),u=new Uint16Array(t*l),s=new e.DataTexture(u.fill(e.DataUtils.toHalfFloat(v)),t,l,e.RedFormat,e.HalfFloatType);s.minFilter=s.magFilter=e.LinearFilter,s.needsUpdate=!0,s.isTexture=!1,uniformsCerros.techoCerros.value=s;const d="light.color = directionalLight.color;";if(f.lights_pars_begin.includes(d)){f.lights_pars_begin=$+f.lights_pars_begin.replace(d,`${d}
#if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
 light.color*=smoothstep(${y}.,${A}.,vSobreCerro);
#endif`),f.shadowmap_pars_vertex+=$.replace("varying",sombraCerrosGLSL+"varying"),f.shadowmap_vertex+=`
#if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
 vSobreCerro=sobreCerro(worldPosition.xyz);
#endif
`;for(const r of["phong","lambert","standard","physical","toon"])n[r]&&Object.assign(n[r].uniforms,uniformsCerros)}const p=new e.Vector3;let _=null;function i({x:r,y:a,z:c}){if(!_)return 1;const x=Math.min(t-1.001,Math.max(0,r/C+w)),h=Math.min(l-1.001,Math.max(0,c/C+L)),D=x|0,H=h|0,b=x-D,U=h-H,g=H*t+D;return e.MathUtils.smoothstep(a-(o[g]*(1-b)+o[g+1]*b)*(1-U)-(o[g+t]*(1-b)+o[g+t+1]*b)*U,y,A)}const M=new e.Vector3;function m(r){let a=0;for(const c of[0,400,900,1500,2200])a+=i(M.set(r.x+p.x*c,r.y,r.z+p.z*c));return a/5}return{techo:o,solEn:i,aireEn:m,actualizar(r){if(!(!S||_===S&&p.equals(r))){_=S,p.copy(r),techoSombra(S,r,o);for(let a=0;a<o.length;a++)u[a]=e.DataUtils.toHalfFloat(o[a]);s.needsUpdate=!0}}}}
