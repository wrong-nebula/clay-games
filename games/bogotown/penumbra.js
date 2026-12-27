import{cota as e}from"./soloProfundidad.js";export const penumbraGLSL=()=>`
uniform vec2 volumenSol;

float separacionSol(sampler2D mapa,vec2 texel,vec2 pixel,vec3 receptor,vec2 pendiente){
 float z=${e("texture2D(mapa,(pixel+.5)*texel)")};
 return receptor.z+dot(pixel-receptor.xy,pendiente)-z;
}

float areaSol(sampler2D mapa,vec2 texel,vec2 p,vec3 receptor,vec2 pendiente){
 #ifdef PROFUNDIDAD_SOL
  // La comparaci\xF3n de hardware comparte una cota entre sus cuatro texeles.
  // Usar la menor cota del plano evita franjas sobre rampas y andenes.
  float z=receptor.z+dot(floor(p)-receptor.xy,pendiente)+dot(min(pendiente,vec2(0.)),vec2(1.));
  return texture(profundidadSol,vec3((p+.5)*texel,z));
 #else
  vec2 base=floor(p),f=fract(p);
  vec4 delta=vec4(separacionSol(mapa,texel,base,receptor,pendiente),
                  separacionSol(mapa,texel,base+vec2(1.,0.),receptor,pendiente),
                  separacionSol(mapa,texel,base+vec2(0.,1.),receptor,pendiente),
                  separacionSol(mapa,texel,base+vec2(1.),receptor,pendiente));
  vec4 luz=step(delta,vec4(0.));
  return mix(mix(luz.x,luz.y,f.x),mix(luz.z,luz.w,f.x),f.y);
 #endif
}

float sombraConPenumbra(sampler2D mapa,vec2 lado,float intensidad,float sesgo,vec4 coord,
                        vec3 n,vec3 u,vec3 v,vec3 sol,float alturaSol){
 vec3 p=coord.xyz/coord.w;
 if(p.z>1.||any(greaterThan(abs(p.xy-.5),vec2(.5))))return 1.;
 vec3 receptor=vec3(p.xy*lado-.5,p.z+sesgo);
 vec2 texel=1./lado;
 float paso=volumenSol.x*texel.x;
 // Compensar la pendiente del mismo plano receptor al abrir el filtro.
 float nd=max(dot(n,sol),.21);
 vec2 pendiente=clamp(vec2(dot(n,u),dot(n,v))/nd,vec2(-3.),vec2(3.))*(paso/volumenSol.y);
 float centro=areaSol(mapa,texel,receptor.xy,receptor,pendiente);

 float tarde=smoothstep(.24,.78,.99-alturaSol);
 // Las cuatro pruebas forman un rombo. El filtro cabe en su c\xEDrculo inscrito:
 // si las cuatro coinciden, coincide tambi\xE9n el filtro y la salida temprana no
 // corta la penumbra a la mitad con un borde dentado.
 float ancho=mix(.35,.65,tarde)/paso;
 vec2 x=vec2(.9239,.3827)*ancho,y=vec2(-x.y,x.x);
 vec2 base=receptor.xy+.5;
 vec4 d=vec4(separacionSol(mapa,texel,floor(base+x),receptor,pendiente),
             separacionSol(mapa,texel,floor(base-x),receptor,pendiente),
             separacionSol(mapa,texel,floor(base+y),receptor,pendiente),
             separacionSol(mapa,texel,floor(base-y),receptor,pendiente));
 // Un margen de unos 25 cm deja definidos los contactos del propio objeto.
 vec4 bloquea=step(vec4(.25/volumenSol.y),d);
 float muestras=dot(bloquea,vec4(1.));
 if(muestras<=0.||(muestras>=4.&&centro<=.001))return mix(1.,centro,intensidad);
 float metros=dot(d,bloquea)*volumenSol.y/max(1.,muestras);
 float radio=clamp(metros*mix(.0115,.020,tarde)/paso,0.,ancho*.72);
 if(radio<=1.)return mix(1.,centro,intensidad);

 // Centro y seis muestras bilineales sobre el disco solar.
 // Dos radios distintos evitan que todos los puntos se apoyen en el
 // contorno y formen una segunda silueta al ponerse el sol.
 vec2 a=vec2(.94,.22)*radio,b=vec2(.19,.81)*radio,c=vec2(-.61,.61)*radio,q=receptor.xy;
 float s=areaSol(mapa,texel,q+a,receptor,pendiente)+areaSol(mapa,texel,q-a,receptor,pendiente)
        +areaSol(mapa,texel,q+b,receptor,pendiente)+areaSol(mapa,texel,q-b,receptor,pendiente)
        +areaSol(mapa,texel,q+c,receptor,pendiente)+areaSol(mapa,texel,q-c,receptor,pendiente);
 float filtro=mix(centro,(s+centro*1.8)/7.8,smoothstep(1.,2.4,radio));
 return mix(1.,filtro,intensidad);
}
`;
