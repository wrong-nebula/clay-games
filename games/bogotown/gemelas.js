import{R}from"./nivelGrafico.js";const I=/^(Viaductos viales|Pasos inferiores viales)/,q=[[/^(Casas lejanas|Perfil |Panorámica|Torres en el horizonte|Fachadas lejanas)/,"ciudad"],[/^Copas lejanas/,"arboles"]];export function gemelas(o,c,h,M,x,b,y,S,u=null){const l=new Map,d=new Map,f=new WeakMap,g=`uniform vec3 base,frente,poniente,solRef,cieloRef,sueloRef;uniform vec2 faseSolar;uniform float tipoFijo;uniform mat4 vistaSol;
 varying vec3 rgb,directa,coord,proyeccion,rayoSecundario;
 void main(){
  vec4 q=vec4(position,1.);vec3 n=normal,tono=base*color.rgb;
  #ifdef USE_INSTANCING
  q=instanceMatrix*q;n=mat3(instanceMatrix)*n;
  #endif
  #ifdef USE_INSTANCING_COLOR
  tono*=instanceColor;
  #endif
  q=modelMatrix*q;n=normalize(mat3(modelMatrix)*n);
  rayoSecundario=q.xyz-cameraPosition;
  coord=vec3(uv,tipoFijo>6.5&&tipoFijo<7.5&&uv.y<0.&&uv.y>=-15.?0.:tipoFijo);
  proyeccion=(vistaSol*q).xyz;
  rgb=tono*mix(sueloRef,cieloRef,.5+.5*dot(n,poniente));
  directa=tono*max(0.,dot(vec2(dot(n,frente),dot(n,poniente)),faseSolar))*solRef;
  gl_Position=projectionMatrix*viewMatrix*q;
 }`;function n(e){if(Array.isArray(e))return e.map(n);let r=d.get(e);if(r)return r;const t=y(e),i=S.get(e)??[1,1,1];return r=new o.ShaderMaterial({uniforms:{...h,base:{value:new o.Vector3(e.color.r*i[0],e.color.g*i[1],e.color.b*i[2])},tipoFijo:{value:t},frente:{value:x},poniente:{value:b}},vertexShader:g,fragmentShader:M,side:o.DoubleSide,vertexColors:!0}),r.visible=e.visible&&!e.userData?.sinReflejo&&!!(t||!(e.transparent||e.alphaTest>0)),d.set(e,r),r}function s(e,r,t,i){const a=e.isInstancedMesh?new o.InstancedMesh(e.geometry,r,0):new o.Mesh(e.geometry,r);if(e.isInstancedMesh&&(a.instanceMatrix=e.instanceMatrix,a.instanceColor=e.instanceColor),e.updateWorldMatrix(!0,!1),a.matrixAutoUpdate=a.matrixWorldAutoUpdate=!1,a.matrixWorld=e.matrixWorld,a.frustumCulled=e.frustumCulled,a.renderOrder=e.renderOrder,a.layers.set(i),a.visible=!1,c.add(a),l.set(e,{c:a,pieza:t}),!u||Array.isArray(r)||!r.visible)return;const p=f.get(r)|0,m=e.isInstancedMesh?2:1;p&m||(f.set(r,p|m),u(a))}function C(e){const r=e.name||"";if(e.userData.enEspejo){const t=e.userData.enEspejo(6);return t.traverse(i=>i.layers.set(2)),c.add(t),l.set(e,{c:t,pieza:"cerros"}),!0}if(e.isGroup&&I.test(r)){for(const t of e.children)s(t,n(t.material),"puentes",0);return e.addEventListener("childadded",t=>s(t.child,n(t.child.material),"puentes",0)),e.addEventListener("childremoved",t=>v(t.child)),!0}if(r.startsWith("Pasarela"))return s(e,n(e.material),"puentes",0),!0;if(r==="Sem\xE1foros"){const t=e.material.isMeshBasicMaterial;return s(e,t?e.material:n(e.material),"semaforos",0),!0}if(r==="Torres reales")return s(e,n(e.material),"ciudad",2),!0;for(const[t,i]of q)if(t.test(r))return s(e,e.material,i,2),!0;return!1}function v(e){const r=l.get(e);return r?(c.remove(r.c),l.delete(e),!0):!1}function j(){for(const[e,{c:r,pieza:t}]of l)r.visible=!!R[t]&&e.visible&&e.parent?.visible!==!1,e.isInstancedMesh&&(r.count=e.count,r.instanceColor=e.instanceColor)}return{incluir:C,retirar:v,actualizar:j}}
