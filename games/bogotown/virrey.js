import{plan as ce}from"./planificador.js";import{ejeVirrey as S}from"./cauces.js";import{altura as P,cargarPagina as oe}from"./relieve.js";import{conRecorte as ue,recorteBase as le,recortesDe as fe}from"./recortes.js";import{occidental as X,oriental as W,arcosVirrey as de}from"./plazasVirrey.js";const{abs:M,ceil:D,cos:E,floor:R,max:B,min:z,sin:j}=Math,U=(e,o,r)=>e+(o-e)*r,q=e=>{const o=B(0,z(1,e));return o*o*(3-2*o)},V=S[0][0],F=S.at(-1)[0],_=441,O=542,Y=(e,o,r=0)=>e>V-r&&e<F+r&&o>_-r&&o<O+r,Z=[[-563,3.7],[60,3.7],[135,2.9],[180,2.8],[300,2.5],[450,2.1],[620,1.9],[1e3,1.75],[1157,1.9]];function me(e){let o=1;for(;o<Z.length-1&&e>Z[o][0];)o++;const[r,n]=Z[o-1],[t,l]=Z[o];return U(n,l,(e-r)/(t-r))}export function perfil(e){let o=1;for(;o<S.length-1&&e>S[o][0];)o++;const[r,n]=S[o-1],[t,l]=S[o],i=e<95?.38*q(1-M(e-X)/12):.05*q(1-M(e-W)/12),s=me(e)*(1+.07*j(e*.018)+.05*j(e*.046))*q(z(e-V,F-e)/6)*(1-i);return[U(n,l,(e-r)/(t-r)),s]}export function enCauceVirrey(e,o,r=0){if(!Y(e,o,r))return!1;const[n,t]=perfil(e);return t>0&&M(o-n)<t+r}export function sendaVirrey(e,o){return e===9&&o.length>1&&o.every(([r,n])=>r<V-.1||r>F+.1||n<_||n>O?!1:M(n-perfil(r)[0])<.24)}const T=[[-549.55,529.7,1.251,5.18,1],[-520.48,521.15,-1.87,5.18,1],[-502.12,515.73,-1.92,5.25,1],[-494.5,513.54,1.251,1.31],[-303.48,490.05,-1.285,1.24],[-102.06,488.69,1.909,1.2],[4.6,487.11,1.5,.62],[83.35,468.89,-1.604,1.38],[95.22,468.53,-1.604,5.18,1],[102.43,468.31,-1.557,1.42],[180.38,467.53,1.863,1.18],[344.88,464.93,-.992,1.19],[632.63,455.69,1.567,1.1],[635.18,455.56,1.578,3.6,1],[647.41,454.86,-1.584,1.42],[650.71,454.67,1.557,2.38,1],[654.48,454.45,-1.588,1.12],[911.97,453.63,-.785,1.25],[1007.34,452.75,1.64,1.09],[1011.6,452.92,-1.467,3.6,1]].map(([e,o,r,n,t=0])=>{const l=E(r),i=j(r),s=5.8/M(i);return{x:e,z:o,u:l,v:i,ancho:n,vial:t,largo:s}}),re=T.filter(e=>!e.vial);export const ejesPeatonalesVirrey=re.map(({x:e,z:o,u:r,v:n,largo:t})=>[[e-r*t,o-n*t],[e+r*t,o+n*t]]);const k=new Map,K=36;for(const e of T)for(let o=R((e.x-14)/K);o<=R((e.x+14)/K);o++)k.has(o)||k.set(o,[]),k.get(o).push(e);function te(e,o,r,n){const t=o-e.x,l=r-e.z,i=t*e.u+l*e.v;return M(i)<=e.largo+n&&M(l*e.u-t*e.v)<=e.ancho+(e.vial?0:.04)-n}const G=(e,o=0)=>e>=X+o&&e<=W-o;export function bloqueaVirrey(e,o,r,n=!1){if(!n&&G(e,r)||!enCauceVirrey(e,o,r))return!1;for(const t of k.get(R(e/K))||[])if((!n||t.vial)&&te(t,e,o,r))return!1;return!0}function ae(e,o,r){return U(o,r,e)+.17+.13*j(Math.PI*e)}function ne({x:e,z:o,u:r,v:n,largo:t}){return[P(e-r*t,o-n*t),P(e+r*t,o+n*t)]}export function apoyoVirrey(e,o){if(!Y(e,o,8)||G(e))return 0;for(const r of k.get(R(e/K))||[]){if(r.vial||!te(r,e,o,0))continue;const n=(e-r.x)*r.u+(o-r.z)*r.v,t=q((r.largo-M(n))/.94),[l,i]=ne(r);return(ae((1+n/r.largo)*.5,l,i)-P(e,o)-.315)*t}return 0}export function recortarVirrey(e,o){const r=["paving","pavers","grass","old","ladrilloVirrey"].map(s=>o[s]).filter(Boolean),n=new Map;let t;function l(){const s=D(F-V),g=(O-_)*2,v=new Uint8Array(s*g);for(let f=0;f<s;f++){const a=V+(f+.5)*(F-V)/s;if(G(a))continue;const[c,y]=perfil(a),d=B(0,R((c-y-_-1)*2)),b=z(g,D((c+y-_+1)*2));for(let m=d;m<b;m++){const u=y-M(_+(m+.5)*.5-c);v[m*s+f]=Math.round(255*B(0,z(1,.5+u)))}}t=new e.DataTexture(v,s,g,e.RedFormat),t.magFilter=t.minFilter=e.LinearFilter,t.needsUpdate=!0}function i(s){return t||l(),ue(e,s,{tipo:"virrey",textura:t,mapa:new e.Vector4(V,_,1/(F-V),1/(O-_))})}return(s,g,v)=>{if(g<-2||g>5||v<2||v>3)return;const f=new Map;for(const a of s.children){const c=a.material;if(!c?.customProgramCacheKey)continue;const y=fe(c);r.includes(c)?(n.has(c)||n.set(c,i(c)),a.material=n.get(c)):r.includes(le(c))&&y.length===1&&y[0].tipo==="carrilTM"&&(f.has(c)||f.set(c,i(c)),a.material=f.get(c))}if(f.size){const a=s.userData.liberarCorteTM;s.userData.liberarCorteTM=()=>{a?.();for(const c of f.values())c.dispose()}}}}function pe([e,,o]){if(G(e))return 1;let r=0;for(const n of k.get(R(e/K))||[]){const t=e-n.x,l=o-n.z,i=M(l*n.u-t*n.v),s=M(t*n.u+l*n.v),g=(1-q((i-n.ancho*.77)/1.75))*(1-q((s-n.largo+.55)/1.1));r=B(r,g)}return r}function ie(e){const o=[],r=[],n=[],t=[],l=new e.Color;function i(g,v,f,a,c,y=null){const d=o.length/3;for(const[b,m]of[g,v,f,a].entries())o.push(...m),l.setHex(Array.isArray(c)?c[b]:c),r.push(l.r,l.g,l.b),n.push(y?pe(m):0,y?.[b]??5);t.push(d,d+1,d+2,d,d+2,d+3)}function s(g,v){const f=new e.BufferGeometry;f.setAttribute("position",new e.Float32BufferAttribute(o,3)),f.setAttribute("color",new e.Float32BufferAttribute(r,3)),f.setAttribute("uv",new e.Float32BufferAttribute(n,2)),f.setIndex(t),f.computeVertexNormals();const a=new e.Mesh(f,g);return a.name=v,a.receiveShadow=!0,a}return{cara:i,malla:s}}const ee=new WeakMap;function ge(e,o,r,n,t,l,i,s){const g=r-1;for(let v=0,f=0;v<r;v++){let a=v*t+l;for(let c=0;c<r;c++,a+=n){const y=o[a&g];e[f++]+=y*i,e[f++]+=y*s}}}function ve(e){if(ee.has(e))return ee.get(e);const o=128,r=new Float32Array(o),n=new Float32Array(o*o*2);for(let i=0;i<o;i++)r[i]=j(2*Math.PI*i/o);for(let i=0;i<48;i++){const s=2.4*2**(i/12),g=1.12*j(i*2.4+.24),v=Math.round(s*E(g)),f=Math.round(s*j(g)),a=(1-.35*i/48)/Math.hypot(v,f);ge(n,r,o,v,f,i*i*23+i*17,v*a,f*a)}const t=new Uint8ClampedArray(n.length);for(let i=0;i<t.length;i++)t[i]=127.5+n[i]*14;const l=new e.DataTexture(new Uint8Array(t.buffer),o,o,e.RGFormat);return l.name="Pendientes del agua",l.wrapS=l.wrapT=e.RepeatWrapping,l.generateMipmaps=!0,l.minFilter=e.LinearMipmapLinearFilter,l.magFilter=e.LinearFilter,l.needsUpdate=!0,ee.set(e,l),l}export function materialAgua(e,o,r=0,n=null){const t=r===2,l=r===0,i=new e.MeshPhongMaterial({color:t?3427912:3295291,shininess:105,specular:5264978,opacity:t?.87:.8,transparent:!0,depthWrite:!1,side:e.DoubleSide});i.forceSinglePass=!0;const s=ve(e),g=n?.value?.isCubeTexture?n:null;return i.customProgramCacheKey=()=>"agua-superficial-"+r+(g?"-entorno":""),i.onBeforeCompile=v=>{v.uniforms.corrienteVirrey=o,v.uniforms.ondasAgua={value:s},g&&(v.uniforms.entornoAgua=g),v.vertexShader=`varying vec2 uvRio; varying vec3 mundoRio;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   mundoRio=(modelMatrix*vec4(position,1.)).xyz;
   // En estanques, distinguir los hilos de rebose por su normal sin
   // material ni lote adicional. La l\xE1mina horizontal no usa UV.
   uvRio=${t?"vec2(1.-smoothstep(.74,.94,abs(normal.y)),0.)":"uv"};`),v.fragmentShader=`
   uniform float corrienteVirrey;
   uniform sampler2D ondasAgua;
   ${g?"uniform samplerCube entornoAgua;":""}
   varying vec2 uvRio;
   varying vec3 mundoRio;
  `+v.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   float t=corrienteVirrey;
   vec2 p=mundoRio.xz;
   float orilla=${t?"0.":"smoothstep(.56,1.,abs(uvRio.y))"};
   float sombra=${l?"clamp(uvRio.x,0.,1.)":"0."};
   // Una capa sigue la corriente y otra atraviesa la primera con el viento.
   // Las velocidades completan ciclos enteros al reiniciarse el reloj.
   vec2 flujo=${l?"vec2(-p.x,uvRio.y*2.4)":t?"mat2(.8,.6,-.6,.8)*p":"vec2(uvRio.x,uvRio.y*2.)"};
   ${t?`
   // R\xE1fagas de viento sobre superficies extensas. El nivel de 32 \xD7 32
   // de la misma textura desv\xEDa las crestas antes de que se repitan.
   vec2 viento=textureLod(ondasAgua,p*(1./173.)-t*vec2(1.,-1.)/1800.,2.).rg-.5;
   flujo+=viento*2.8;`:""}
   float avance=flujo.x-t*${t?".16":".72"};
   vec2 largo=texture2D(ondasAgua,vec2(avance,flujo.y)*${t?".0625":".125"}).rg-.5;
   vec2 corto=texture2D(ondasAgua,mat2(.8,-.6,.6,.8)*p*.52+t*vec2(.045,-.025)).rg-.5;
   vec2 pendiente=(largo*${t?"(.255+.19*viento.x)":".365"}+corto.yx*.185)*(1.-.37*orilla);
   vec3 nAgua=normalize(vec3(pendiente.x,1.,pendiente.y));
   vec3 vistaAgua=normalize(cameraPosition-mundoRio);
   float rasante=1.-clamp(dot(nAgua,vistaAgua),0.,1.);
   float f2=rasante*rasante;
   float fresnel=.073+.81*f2*f2*rasante;
   float luzAgua=(1.-.50*orilla)*(1.-.72*sombra);
   diffuseColor.rgb*=luzAgua*(.97+.28*largo.y+.21*corto.x);
   ${t?`
   diffuseColor.rgb+=vec3(.21,.26,.28)*uvRio.x*(1.+corto.x);
   fresnel*=1.-.68*uvRio.x;`:`
   // Turbulencia discontinua junto a los taludes. Con los mipmaps
   // ambas pendientes tienden a cero y las motas desaparecen a distancia.
   float espuma=smoothstep(.30,.56,corto.y+.56*largo.x+.09*orilla);
   float borde=smoothstep(.89,.99,abs(uvRio.y)+largo.y*.095);
   diffuseColor.rgb+=vec3(.26,.29,.26)*(espuma*(.065+.55*orilla)+.19*borde)*luzAgua;`}
   diffuseColor.a+=fresnel*(1.-diffuseColor.a);
  `).replace("#include <normal_fragment_maps>",`
   #include <normal_fragment_maps>
   normal=mat3(viewMatrix)*nAgua;
  `).replace("#include <specularmap_fragment>",`
   #include <specularmap_fragment>
   specularStrength*=luzAgua;
  `).replace("#include <opaque_fragment>",`
   vec3 rAgua=reflect(-vistaAgua,nAgua);
   rAgua.y=max(.008,rAgua.y);
   vec3 reflejoAgua=${g?"textureLod(entornoAgua,rAgua,.78+.95*rasante).rgb":"vec3(.37,.52,.62)"};
   outgoingLight=mix(outgoingLight,reflejoAgua*luzAgua,fresnel);
   #include <opaque_fragment>
  `)},i}function ye(e){const[o,r]=perfil(e),t=(2*((P(e,o-r-1)+P(e,o+r+1))*.5)+P(e-5,o)+P(e+5,o))*.25-1.02-.15*j(e*.012),l=i=>{const s=P(e,o+i*(r+.55))+.143,g=B(s-.13,t+.57);return[[e,t-.26,o+i*r*.29],[e,t+.15,o+i*r*.68],[e,U(t,g,.73),o+i*r*.88],[e,g,o+i*r],[e,s,o+i*(r+.55)]]};return{x:e,z:o,w:r,nivel:t,bordes:[l(-1),l(1)]}}function he(e,o){const{x:r,z:n,u:t,v:l,ancho:i,largo:s}=o,[g,v]=ne(o),f=(m,u,p=0)=>[r+m*t-u*l,ae((1+m/s)*.5,g,v)+p,n+m*l+u*t];function a(m,u,p,h,x,w,A){const C=f(m,p,x),I=f(m,h,x),L=f(u,h,x),$=f(u,p,x),H=f(m,p,w),J=f(m,h,w),N=f(u,h,w),Q=f(u,p,w);e.cara(H,J,N,Q,A),e.cara(C,$,L,I,A),e.cara(C,H,Q,$,A),e.cara(I,L,N,J,A),e.cara(C,I,J,H,A),e.cara($,Q,N,L,A)}const c=D(2*s/2.35),y=2*s/c,d=2839111,b=i<.8;for(let m=0;m<c;m++){const u=-s+m*y,p=u+y;for(let h=0;h<4;h++)a(u+y*h/4,u+y*(h+1)/4,-i,i,-.2,0,b?10515813:m%3===1?11579297:12236971);if(m&&!b)for(const h of[-.11,.11])a(u+h-.1,u+h+.1,-i+.09,i-.09,-.001,.004,h>0?10117713:9197642);for(const h of[-1,1]){const x=h*(i-.055);for(const w of[.51,.97])for(let A=0;A<4;A++)a(u+y*A/4,u+y*(A+1)/4,x-.024,x+.024,w,w+.048,d);a(u-.034,u+.034,x-.034,x+.034,0,1.03,d),m===c-1&&a(p-.034,p+.034,x-.034,x+.034,0,1.03,d)}}for(const m of[-1,1]){const u=(s-1.4)*m;a(u-.23,u+.23,-i-.08,i+.08,-1.16,-.16,9013370)}}function be(e,[o,r,n]){const t=E(n),l=j(n),i=P(o,r)+.12,s=.024,g=(v,f,a)=>{const c=(.34+f)*E(v),y=(.34+f)*1.9*j(v);return[o+c*t-a*l,i+y,r+c*l+a*t]};for(let v=0;v<8;v++){const f=Math.PI*v/8,a=Math.PI*(v+1)/8;for(const[c,y,d,b]of[[s,-s,s,s],[s,s,-s,s],[-s,s,-s,-s],[-s,-s,s,-s]])e.cara(g(f,c,y),g(a,c,y),g(a,d,b),g(f,d,b),2839111)}}function se(e,o,r,n){const t=ie(e),l=ie(e),i=new e.Group,s=D((r-o)/3.25),g=new Set(Array.from({length:s+1},(a,c)=>U(o,r,c/s)));for(const[a]of S)a>o&&a<r&&g.add(a);for(const{x:a,v:c,ancho:y}of T)for(const d of[0,-y*M(c),y*M(c)])a+d>o&&a+d<r&&g.add(a+d);const v=[...g].sort((a,c)=>a-c).map(ye),f=[4868930,7691088,9071712,8415578,7374427];for(let a=1;a<v.length;a++){const c=v[a-1],y=v[a];t.cara(c.bordes[0][0],c.bordes[1][0],y.bordes[1][0],y.bordes[0][0],6446415,[-.26,-.26,-.26,-.26]);for(const b of[0,1]){const m=c.bordes[b],u=y.bordes[b];for(let p=1;p<f.length;p++){const h=f[p-1],x=f[p],w=[h,x,x,h],A=[x,h,h,x],C=m[p-1][1]-c.nivel,I=m[p][1]-c.nivel,L=u[p-1][1]-y.nivel,$=u[p][1]-y.nivel;b?t.cara(m[p-1],m[p],u[p],u[p-1],w,[C,I,$,L]):t.cara(m[p],m[p-1],u[p-1],u[p],A,[I,C,L,$])}}const d=(b,m)=>[b.x,b.nivel,b.z+b.w*.64*m];l.cara(d(c,-1),d(c,1),d(y,1),d(y,-1),16777215,[-1,1,1,-1])}for(const a of re)a.x>=o&&a.x<r&&!G(a.x)&&he(t,a);for(const a of de)a[0]>=o&&a[0]<r&&be(t,a);for(let a=X;a<W;a+=2){if(a<o||a>=r)continue;const c=(d,b)=>{const m=perfil(d)[0]+b*5;return[d,P(d,m)+.1,m]},y=z(a+2,W);t.cara(c(a,-1),c(a,1),c(y,1),c(y,-1),6843239)}return i.add(t.malla(n.suelo,"Orillas y puentes del Virrey"),l.malla(n.agua,"Quebrada del Virrey")),i}export function virrey(e,o,r={}){const n={value:0},t=new Map,l=148;r.corriente=materialAgua(e,n,1,r.sonda),r.estanque=materialAgua(e,n,2,r.sonda),r.piscina=materialAgua(e,n,2,r.sonda),r.piscina.color.setHex(3571600),r.piscina.opacity=.43;const i=new e.MeshLambertMaterial({vertexColors:!0});i.customProgramCacheKey=()=>"mamposteria-virrey",i.onBeforeCompile=d=>{const b=`varying vec3 muroVirrey; varying vec2 orillaVirrey;
`;d.vertexShader=b+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 muroVirrey=position; orillaVirrey=uv;`),d.fragmentShader=b+d.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 uvPiedra=vec2(muroVirrey.x+muroVirrey.z*.77,muroVirrey.y);
   vec2 hilada=uvPiedra*vec2(1.6,3.4);
   hilada.x+=.5*mod(floor(hilada.y),2.)+.058*sin(uvPiedra.y*23.);
   hilada.y+=.062*sin(uvPiedra.x*13.6)+.024*sin(uvPiedra.x*31.);
   vec2 junta=min(fract(hilada),1.-fract(hilada));
   float grano=sin(uvPiedra.x*59.7+sin(uvPiedra.y*117.))*sin(uvPiedra.y*97.+muroVirrey.z*67.);
   float luz=.77+.32*fract(sin(dot(floor(hilada),vec2(19.7,27.3)))*1783.);
   vec3 n=normalize(cross(dFdx(muroVirrey),dFdy(muroVirrey)));
   float muro=smoothstep(.42,.82,1.-abs(n.y));
   float agua=orillaVirrey.y-.047*sin(uvPiedra.x*2.6)-.023*sin(uvPiedra.x*12.1);
   float mojado=1.-smoothstep(.04,.31,agua);
   float borde=(1.-smoothstep(.013,.063,abs(agua-.052)))*(.64+grano*.25);
   float mortero=1.-smoothstep(.01,.047,min(junta.x,junta.y));
   diffuseColor.rgb*=1.+.061*grano+muro*(luz-1.-.17*mortero);
   diffuseColor.rgb*=mix(vec3(1.),vec3(.59,.68,.49),mojado)*(1.-.21*borde)*(1.-.42*orillaVirrey.x);
  `)};const s={suelo:i,agua:materialAgua(e,n,0,r.sonda)};let g=1/0,v=1/0,f=null;function a(d,b,m){n.value=(n.value+m)%1800,M(d-g)+M(b-v)>=16&&y(d,b);let u,p=1/0;for(const h of t.values()){if(!h.listo||h.grupo)continue;const x=M(d-h.c);x<p&&(u=h,p=x)}u&&(u.grupo=se(e,u.a,u.b,s),o.add(u.grupo))}function c(d,b){if(f&&Math.hypot(d-f.x,b-f.z)<1)return f.promise;y(d,b);let m,u,p=1/0;for(const[x,w]of t){const A=Math.hypot(d-w.c,b-perfil(w.c)[0]);A<p&&(m=x,u=w,p=A)}if(!u||p>408)return Promise.resolve();const h=Promise.all([u.a,u.c,u.b].map(x=>oe(x,perfil(x)[0]))).then(()=>{u.listo=!0,!u.grupo&&t.get(m)===u&&(u.grupo=se(e,u.a,u.b,s),o.add(u.grupo))}).catch(()=>{t.get(m)===u&&t.delete(m),g=1/0}).finally(()=>{f?.promise===h&&(f=null)});return f={x:d,z:b,promise:h},h}function y(d,b){g=d,v=b;const m=new Set,u=ce.lejos;if(Y(d,b,360+u))for(let p=B(0,R((d-V-330-u)/l));p<=z(D((F-V)/l)-1,R((d-V+330+u)/l));p++){const h=V+p*l,x=z(h+l,F),w=(h+x)*.5;if(Math.hypot(d-w,b-perfil(w)[0])>408+u||(m.add(p),t.has(p)))continue;const A={a:h,b:x,c:w,grupo:null,listo:!1};t.set(p,A),Promise.all([h,w,x].map(C=>oe(C,perfil(C)[0]))).then(()=>{A.listo=!0},()=>{t.get(p)===A&&(t.delete(p),g=1/0)})}for(const[p,h]of t)if(!m.has(p)){if(h.grupo){o.remove(h.grupo);for(const x of h.grupo.children)x.geometry.dispose()}t.delete(p)}}return{actualizar:a,preparar:c,anticipar:[i,s.agua]}}
