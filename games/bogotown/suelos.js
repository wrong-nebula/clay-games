import{brillo as z,darBrillo as j,rugosidadAsfalto as S}from"./brillo.js";export const tiposSuelo={road:1,grass:2,paving:3,old:4,pavers:5},sueloGLSL=`
uniform sampler2D variacionSuelo;
vec3 detalleSuelo(vec2 p){
 return texture2D(variacionSuelo,p/121.).rgb-.5;
}
vec2 uvSuelo(vec2 uv,vec3 d,int tipo){
 if(tipo==4)return uv+d.gb*.48;
 return uv;
}
float desgasteAsfalto(vec3 d){
 return smoothstep(-.16,.28,d.r-.22*d.g);
}
vec3 colorSuelo(vec3 base,vec3 d,int tipo){
 if(tipo==1){
  float a=desgasteAsfalto(d);
  float fisura=1.-smoothstep(.027,.088,dot(base,vec3(.2126,.7152,.0722)));
  base=mix(base,vec3(.088,.085,.081),fisura*(.22+.72*a));
  return base*(1.+.43*d.r+.26*d.b)*mix(vec3(.958,.987,1.025),vec3(1.02,1.,.97),a);
 }
 if(tipo==2){
  float verde=smoothstep(-.29,.30,d.r+.38*d.b);
  return base*(1.+.20*d.g+.22*d.b)*mix(vec3(1.14,.969,.85),vec3(.885,1.13,1.026),verde);
 }
 if(tipo==4)return base*(1.+.39*d.r+.29*d.b);
 // Los pigmentos cambian a lo largo de la acera sin mover las juntas.
 float tono=d.r+.37*d.b;
 if(tipo==5){
  // La foto del adoqu\xEDn casi no separa ladrillo de junta: de lejos era un plano liso.
  // En la junta el verde pesa m\xE1s frente al rojo; ah\xED va mortero, ni rojo ni verde.
  const vec3 medio=vec3(.176,.051,.032);
  float junta=smoothstep(.30,.385,base.g/max(base.r,.001));
  base=mix(medio*clamp(1.+(base.r/medio.r-1.)*2.6,.45,1.7),medio*vec3(.44,.52,.58),.85*junta);
  return base*(1.+tono*vec3(.46,.42,.36));
 }
 return base*(1.+tono*vec3(.33,.27,.17));
}
`;const C=`
// C\xE9sped. La foto de prado se repite cada 2,3 m fijada al mundo, y encima van
// manchas de 1 a 4 m con una lectura m\xE1s de la textura de variaci\xF3n: zonas
// secas y amarillas, otras tupidas y oscuras, y calvas de tierra pisada que
// asoman primero entre las hojas. tinte es el color de v\xE9rtice de la zona.
float altoCesped=0.;
vec3 parchesCesped(vec3 base,vec3 d,vec2 p,vec3 tinte){
 vec3 m=texture2D(variacionSuelo,p.yx/15.3).rgb-.5;
 float hoja=altoCesped;
 float seco=smoothstep(.0,.30,m.r+.45*d.g);
 float tupido=smoothstep(.04,.28,m.g-.35*m.r);
 base*=mix(vec3(1.),vec3(1.30,1.12,.60),.75*seco);
 base*=mix(vec3(1.),vec3(.66,.84,.78),.75*tupido);
 float calva=smoothstep(.38,.52,m.b+.32*m.r-.25*d.b);
 // El suelo de monte, que va m\xE1s oscuro, casi no tiene calvas.
 calva*=mix(.45,1.,smoothstep(.112,.15,tinte.r));
 float asoma=smoothstep(-.02,.03,.2*calva-hoja);
 vec3 tierra=vec3(.115,.072,.036)*(.5+4.1*hoja)/max(tinte,vec3(.12));
 return mix(base,tierra,.75*asoma);
}
`;export const texturaViaGLSL=`
// Tres gravas m\xE1s en una sola imagen, una por canal (source/granos_asfalto.py).
uniform sampler2D granosAsfalto;
const mat2 giroAsfalto=mat2(.951057,.309017,-.309017,.951057);
// La fase se fija al mundo, incluso al cambiar de sector. La variante
// triple combina tres giros y desplazamientos en cada tri\xE1ngulo.
struct Via {
 vec2 a,b,c;
 vec3 pesos;
 float arreglo;
 float junta;
 float mancha;
 // Rasgos que no salen de la foto: edad de la carpeta (-1 nueva, 1 gastada),
 // fisura abierta, sello de brea y bache.
 float edad,fisura,sello,bache;
 // Grava que reemplaza a la de la foto y cu\xE1nto la reemplaza.
 float grava,cambio;
};
vec3 azarVia(vec2 id){
 vec3 q=fract(id.xyx*vec3(.1031,.1030,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.xxy+q.yzz)*q.zyx);
}
// Distancia a un rect\xE1ngulo al azar dentro de cada lote de 'celda' metros. azar
// devuelve su sorteo; el lote deja margen para que ninguno se corte en el borde.
float corteVia(vec2 p,float celda,vec2 chico,vec2 grande,vec2 borde,out vec3 azar){
 vec2 lote=p/celda;
 azar=azarVia(floor(lote)+celda);
 vec2 tam=mix(chico,grande,azar.yx);
 if(azar.z*7.-floor(azar.z*7.)<.5)tam=tam.yx;
 vec2 delta=(fract(lote)-.5)*celda-(azar.xy-.5)*max(vec2(0.),celda-2.6*tam);
 float giro=(azar.x-.5)*.5;
 delta+=giro*vec2(-delta.y,delta.x);
 vec2 d=abs(delta)-tam+borde;
 return max(d.x,d.y);
}
// Una grieta larga por lote, a lo largo o a lo ancho. La curva depende solo del
// avance: serpentea pero nunca se cierra en anillo, y conserva el grosor.
// 'ancho' va en metros y se afina hacia las puntas; 'roce' la hace irregular.
float grietaVia(vec2 p,float celda,float ancho,float hay,float roce,float px){
 vec2 lote=p/celda;
 vec3 r=azarVia(floor(lote)+celda);
 if(r.z>hay)return 0.;
 vec2 d=(fract(lote)-.5)*celda;
 if(fract(r.x*5.)<.3)d=d.yx;
 float eje=d.x+(r.y-.5)*.36*d.y-(r.x-.5)*.5*celda;
 // La curva no se aparta m\xE1s de 1,4 m: lejos del eje no hay nada que dibujar.
 if(abs(eje)>1.7)return 0.;
 vec3 giro=d.y*vec3(.41,.97,2.3)*(.8+.4*r.y)+r*vec3(41.,67.,29.);
 vec3 alto=vec3(.62,.27,.07)*(.6+.8*r.x);
 float x=eje+dot(alto,sin(giro))+.05*roce;
 float sesgo=(r.y-.5)*.36+dot(alto*vec3(.41,.97,2.3),cos(giro));
 float largo=celda*mix(.27,.46,r.y),punta=clamp((largo-abs(d.y))/2.5,0.,1.);
 float medio=ancho*.5*(.5+.5*punta)*(1.+.7*roce);
 return (1.-smoothstep(medio-px*.5,medio+px*.5,abs(x)*inversesqrt(1.+sesgo*sesgo)))*min(1.,ancho/px)*smoothstep(0.,.25,punta);
}
Via distribuirVia(vec2 p,vec3 campo){
#ifdef ASFALTO_TRIPLE
 vec3 grano=texture2D(variacionSuelo,giroAsfalto*p/18.7).rgb-.5;
 vec2 q=mat2(1.,0.,-.57735,1.1547)*(p/4.7+grano.gb*.13);
 vec2 id=floor(q),f=fract(q);
 float t=step(1.,f.x+f.y);
 vec3 pesos=abs(vec3(1.-f.x-f.y,f.x-t,f.y-t));
 // En el tri\xE1ngulo superior los dos v\xE9rtices del borde intercambian peso.
 if(t>.5)pesos.yz=pesos.zy;
 pesos=pesos*pesos;
 pesos/=dot(pesos,vec3(1.));
#else
 vec3 grano=campo;
#endif
 // Reparaciones locales con bordes irregulares. El centro y el tama\xF1o
 // dejan margen suficiente para que nunca se corte una en el borde.
 vec2 lote=p/13.7;
 vec3 r=azarVia(floor(lote));
 vec2 delta=(fract(lote)-.23-.54*r.xy)*13.7;
 float giro=(r.x-.5)*.35;
 delta+=giro*vec2(-delta.y,delta.x);
 vec2 tam=mix(vec2(.31,.69),vec2(1.29,2.37),r.yx);
 if(r.y<.5)tam=tam.yx;
 vec2 borde=abs(delta)-tam+grano.gb*.22;
 float radio=.08+.29*r.x;
 float distancia=min(max(borde.x,borde.y)+radio,0.)+length(max(borde+radio,vec2(0.)))-radio;
 distancia+=.044*grano.r;
 float px=clamp(max(fwidth(p.x),fwidth(p.y)),.012,.36);
 float fuerza=smoothstep(.31,.82,r.z+campo.r*.41);
 float parche=(1.-smoothstep(-px,px,distancia))*fuerza;
 float junta=(1.-smoothstep(.0,.052+px,abs(distancia)))*min(1.,.048/px)*fuerza;
 // Usar tambi\xE9n la variaci\xF3n del contorno para simular dep\xF3sitos
 // de caucho dispersos sin aumentar el brillo.
 float mancha=smoothstep(.24,.56,grano.g+.55*campo.b-.34*grano.r);

 // Tres lecturas m\xE1s de la misma textura de ruido, a escalas que no coinciden:
 // no se repite a la vista ni pide otra descarga.
 vec3 zona=texture2D(variacionSuelo,mat2(.8,.6,-.6,.8)*p/37.).rgb-.5;
 vec3 onda=texture2D(variacionSuelo,mat2(.6,-.8,.8,.6)*p/17.3).rgb-.5;
 vec3 malla=texture2D(variacionSuelo,p.yx/3.1).rgb-.5;
 vec3 azar;
 // Carpetas repuestas: tramos de un carril, m\xE1s nuevas o m\xE1s viejas que el resto.
 float carpeta=corteVia(p,41.,vec2(1.5,5.),vec2(2.4,12.),onda.gb*.35+malla.r*.09,azar);
 float hayCarpeta=step(.30,azar.z),dentro=(1.-smoothstep(-px,px,carpeta))*hayCarpeta;
 float edad=clamp(.18+.80*zona.r+1.25*campo.b+.30*onda.g,-1.,1.);
 edad=mix(edad,azar.x<.62?-1.:.7,dentro);
 float costura=(1.-smoothstep(0.,.045+px,abs(carpeta)))*min(1.,.045/px)*hayCarpeta;
 // Cada carpeta repuesta trae su mezcla. Afuera, las cuatro gravas se turnan por
 // zonas. El giro y el periodo no coinciden con los de la foto.
 vec3 gravas=texture2D(granosAsfalto,mat2(.788,.616,-.616,.788)*p/5.1).rgb;
 vec3 turno=smoothstep(vec3(0.),vec3(.24),vec3(zona.b,onda.b+.5*zona.g,-zona.b));
 turno=mix(turno,step(vec3(.25,.50,.75),azar.yyy)*step(azar.yyy,vec3(.50,.75,1.)),dentro);
 float cambio=min(1.,dot(turno,vec3(1.))),grava=dot(gravas,turno)/max(.001,dot(turno,vec3(1.)));
 // Zanjas de redes: angostas, largas y siempre m\xE1s oscuras.
 float zanja=corteVia(p+vec2(17.,5.),29.,vec2(.28,3.),vec2(.46,8.5),malla.gb*.10,azar);
 float hayZanja=step(.45,azar.z);
 parche=max(parche,(1.-smoothstep(-px,px,zanja))*hayZanja);
 costura=max(costura,(1.-smoothstep(0.,.05+px,abs(zanja)))*min(1.,.05/px)*hayZanja);
 // Cordones de brea largos, que serpentean sin cerrarse, y muy pocas grietas
 // finas abiertas.
 float vieja=smoothstep(-.30,.45,edad);
 float sello=max(grietaVia(p,23.,.105,.60,malla.g,px),grietaVia(p+vec2(7.,13.),37.,.12,.62,malla.b,px));
 float fisura=grietaVia(p+vec2(11.,23.),43.,.022,.35,malla.r*4.,px);
 // Piel de cocodrilo en los tramos m\xE1s castigados: celdas de unos 17 cm. Casi
 // ning\xFAn p\xEDxel entra aqu\xED y no usa derivadas, as\xED que la condici\xF3n es segura.
 float cocodrilo=smoothstep(.20,.32,zona.b+.45*onda.r+.06*malla.g)*vieja;
 if(cocodrilo>.02&&px<.05){
  vec2 q=p/.17+malla.rg*1.6,id=floor(q);
  float d1=9.,d2=9.;
  for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){
   vec2 c=id+vec2(float(i),float(j));
   float d=length(c+.15+.7*azarVia(c).xy-q);
   if(d<d1){d2=d1;d1=d;}else d2=min(d2,d);
  }
  float ancho=.045+px*3.;
  fisura=max(fisura,.85*cocodrilo*(1.-smoothstep(.022,.05,px))*(1.-smoothstep(ancho*.4,ancho+.05,d2-d1)));
 }
 // De lejos el cuarteado queda como un tono m\xE1s oscuro, sin puntos sueltos.
 fisura=max(fisura,.16*cocodrilo);
 fisura*=1.-.85*parche;
 sello=max(sello*(1.-.8*parche)*(1.-dentro),.75*costura);
 // Un bache posible cada 23 m, solo donde la carpeta est\xE1 vieja.
 vec2 hoyo=p/23.;
 azar=azarVia(floor(hoyo)+7.);
 float radio2=length((fract(hoyo)-.2-.6*azar.xy)*23.*vec2(1.,.75+.5*azar.x))+.45*malla.r+.25*malla.b;
 float bache=(1.-smoothstep(-.06-px,.06+px,radio2-mix(.18,.48,azar.y)))*step(.62,azar.z)*vieja*(1.-parche);
#ifdef ASFALTO_TRIPLE
 return Via(azarVia(id+t).xy,azarVia(id+vec2(1.,0.)).xy,azarVia(id+vec2(0.,1.)).xy,pesos,parche,junta,mancha,edad,fisura,sello,bache,grava,cambio);
#else
 // Desplazar color y normal juntos. La fase cambia de manera continua,
 // con una sola lectura por mapa incluso en tel\xE9fonos.
 return Via(campo.gb*.45,vec2(0.),vec2(0.),vec3(1.,0.,0.),parche,junta,mancha,edad,fisura,sello,bache,grava,cambio);
#endif
}
vec4 muestraVia(sampler2D tex,vec2 uv,Via via,bool relieve){
 // Cada v\xE9rtice conserva su giro en los seis tri\xE1ngulos adyacentes.
 // Los gradientes se calculan antes de aplicar el salto de fase.
 vec2 dx=dFdx(uv),dy=dFdy(uv);
#ifdef ASFALTO_TRIPLE
 vec4 mezcla=vec4(0.);
 for(int i=0;i<3;i++){
  vec2 fase=i==0?via.a:i==1?via.b:via.c;
  vec2 eje=normalize(fase-vec2(.49999,.5));
  mat2 rot=mat2(eje,vec2(-eje.y,eje.x));
  vec4 muestra=textureGrad(tex,rot*uv+fase,rot*dx,rot*dy);
  if(relieve)muestra.xy=transpose(rot)*(muestra.xy-.5)+.5;
  mezcla+=muestra*via.pesos[i];
 }
 if(!relieve){
  // Recuperar contraste donde coinciden recortes sin quemar la gravilla.
  float grano=inversesqrt(dot(via.pesos,via.pesos));
  mezcla.rgb=max(vec3(.008),(mezcla.rgb-.118)*mix(1.,grano,.48)+.118);
 }
#else
 vec4 mezcla=textureGrad(tex,giroAsfalto*uv+via.a,giroAsfalto*dx,giroAsfalto*dy);
 if(relieve)mezcla.xy=transpose(giroAsfalto)*(mezcla.xy-.5)+.5;
#endif
 return mezcla;
}
// Primero se suavizan las grietas repetidas de la foto y despu\xE9s
// se sella el corte. El remiendo conserva su propio tono en firme viejo.
vec3 repararVia(vec3 color,Via via){

 color=mix(color,vec3(.098,.097,.091)*2.*via.grava,.85*via.cambio);
 // Gastado: el \xE1rido asoma y aclara a gris c\xE1lido, cerca del 9 % de
 // reflectancia. Nuevo: brea oscura y azulada, 3 a 4 %.
 float gastado=max(0.,via.edad),fresco=max(0.,-via.edad);
 color=mix(color,color*1.14+vec3(.024,.022,.020),gastado);
 color*=mix(vec3(.96),vec3(.70,.725,.76),fresco);
 color=mix(color,color*color*3.2+vec3(.006,.005,.004),.85*via.bache);
 vec3 nuevo=mix(color,vec3(.109,.111,.112),.36)*vec3(.53,.56,.59);
 float sello=clamp(.36-color.g*1.7,0.,.29)+.37;
 color=mix(color,nuevo,via.arreglo)*(1.-sello*via.junta)*(1.-.23*via.mancha);
 color*=1.-.78*via.fisura;
 return mix(color,vec3(.016,.016,.018),.86*via.sello);
}
`,texturaTripleGLSL=`#define ASFALTO_TRIPLE
`+texturaViaGLSL;const V=`
float lineaAnden(float d,float r,float aa){
 return 1.-smoothstep(max(0.,r-aa),r+aa,d);
}
vec3 pavimentoBogota(vec3 concreto,vec2 uv,vec3 polvo){
 float codigo=floor(uv.y)-12288.,tipo=mod(codigo,5.);
 vec2 p=vec2(uv.x,fract(uv.y))*2.9;
 vec2 px=max(fwidth(p),vec2(.0005));
 float aa=max(px.x,px.y)*.55;
 float cerca=1.-smoothstep(.018,.095,aa);
 float w=p.y-.202;
 float orilla=min(w,2.368-w);
 bool mixta=tipo>3.5;
 bool ladrillo=(tipo>2.5&&!mixta)||(mixta&&(w<.4||w>2.168));
 bool granito=tipo>1.5&&tipo<2.5;
 vec2 modulo=ladrillo?vec2(.202,.101):granito?vec2(.6,.39467):tipo<.5?vec2(1.25,.78933):vec2(.4,.39467);
 vec2 q=vec2(p.x,w)/modulo;
 if(ladrillo||granito)q.x+=.5*mod(floor(q.y),2.);
 vec2 pieza=floor(q),distancia=(fract(q)-.5)*modulo;
 vec2 juntas=modulo*.5-abs(distancia);
 float junta=min(juntas.x,juntas.y);
 float sesgo=juntas.x<juntas.y?sign(distancia.x):sign(distancia.y);
 vec3 hash=fract(vec3(pieza.xyx)*vec3(.1031,.1030,.0973));
 hash+=dot(hash,hash.yzx+33.33);
 float lote=fract((hash.x+hash.y)*hash.z)-.5;
 float grano=dot(concreto,vec3(.32,.56,.12));
 vec3 tono=ladrillo?vec3(.39,.155,.084):granito?vec3(.25,.277,.275):
           tipo<.5?vec3(.305,.297,.276):vec3(.327,.321,.295);
 tono*=clamp(.50+grano*.88,.61,1.34);
 tono*=1.+cerca*lote*(ladrillo?.58:.34);
 float labio=lineaAnden(junta,.009,aa),hendidura=lineaAnden(junta,ladrillo?.0035:.0026,aa);
 tono*=1.+cerca*(.14*sesgo*(labio-hendidura)-.58*hendidura);
 // Cintas de confinamiento, juntas de dilataci\xF3n y sombras del sardinel.
 if(orilla<.105){
  tono=mix(tono,vec3(.28,.256,.222)*(.47+grano),.82);
  tono*=1.-.48*cerca*lineaAnden(abs(fract(p.x/.5)-.5)*.5,.004,aa);
 }
 tono*=1.-.4*cerca*lineaAnden(abs(orilla-.105),.004,aa);
 // El sedimento se queda junto a la cinta y se extiende por
 // algunas juntas. La franja central recibe menos salpicaduras.
 float humedad=smoothstep(-.26,.41,polvo.g+.46*polvo.b);
 float resto=1.-smoothstep(.0,.37+.31*polvo.r,orilla);
 float suciedad=.47*resto+.38*cerca*(1.-smoothstep(.0,.068+.075*polvo.r+aa,junta));
 tono*=1.-vec3(.75,.83,.93)*suciedad*humedad;
 tono*=.71+.29*smoothstep(.0,.091,orilla);
 // Registro de servicio a ras, en la franja junto al bordillo. La tapa y
 // las ranuras siguen la misma interpolaci\xF3n que la superficie del and\xE9n.
 vec2 tapa=vec2(mod(p.x+15.95,31.9)-15.95,w-.627);
 vec2 margen=abs(tapa)-vec2(.435,.365);
 float radio=max(margen.x,margen.y);
 if(radio<.026){
  vec3 hierro=vec3(.081,.077,.071);
  float ranura=abs(fract((tapa.y+.25*tapa.x)*21.)-.5);
  vec3 placa=vec3(.185,.172,.147)*(.68+.49*grano);
  placa*=1.-cerca*.31*lineaAnden(ranura,.09,21.*aa);
  float cerrojo=length(abs(tapa)-vec2(.32,.245));
  placa=mix(placa,hierro,lineaAnden(cerrojo,.022,aa));
  vec3 marco=mix(hierro,placa,1.-smoothstep(-.047,-.037,radio));
  tono=mix(tono,marco,(1.-smoothstep(-.005,.004,radio))*cerca);
 }
 // Baldosa gu\xEDa de 30 cm con cuatro nervaduras, al lado del paso libre.
 float d=abs(p.y-1.667);
 if(codigo>=5.&&d<.17){
  float tramo=abs(fract(p.x/.3)-.5)*.3;
  float canal=abs(fract(d/.075)-.5)*.075;
  vec3 ocre=vec3(.79,.439,.081)*(.68+.55*grano);
  ocre*=1.+cerca*(.26*lineaAnden(canal,.014,aa)-.23*lineaAnden(abs(canal-.018),.004,aa)-.46*lineaAnden(tramo,.003,aa));
  tono=mix(tono,ocre,1.-smoothstep(.146,.154,d));
 }
 return tono;
}
// Coordenadas de ciudad.js en metros sobre la coronaci\xF3n y el bisel.
// Las juntas del prefabricado contin\xFAan por ambas caras.
vec3 sardinelBogota(vec3 color,vec2 uv,vec3 polvo){
 vec2 p=vec2(uv.x,uv.y+12289.)*1.42;
 float aa=max(.001,fwidth(p.x)*.5);
 float d=abs(fract(p.x)-.5);
 float cerca=1.-smoothstep(.013,.09,aa);
 float junta=lineaAnden(d,.006,aa);
 float mugre=smoothstep(-.25,.26,polvo.b-.62*polvo.g);
 float borde=1.-smoothstep(.0,.097+.071*polvo.r,p.y);
 return color*(1.-.61*cerca*junta)*(1.-vec3(.34,.39,.47)*mugre*(.43+borde));
}
`;export const asfaltoGLSL=`
float rugosidadVia(vec3 campo){
 return mix(.86,.62,desgasteAsfalto(campo));
}
vec3 brilloVia(vec3 luz,vec3 ojo,vec3 n,vec3 f0,float rugosidad){
 float nl=max(0.,dot(n,luz)),nv=max(0.,dot(n,ojo));
 if(nl<=0.||nv<=0.)return vec3(0.);
 vec3 suma=luz+ojo;
 vec3 h=suma*inversesqrt(max(dot(suma,suma),1e-8));
 float nh=clamp(dot(n,h),0.,1.);
 float a=rugosidad*rugosidad,a2=a*a;
 float d=1.+nh*nh*(a2-1.);
 float distribucion=RECIPROCAL_PI*a2/(d*d);
 float v=nl*sqrt(a2+(1.-a2)*nv*nv);
 float l=nv*sqrt(a2+(1.-a2)*nl*nl);
 float visibilidad=.5/max(v+l,1e-6);
 // El asfalto seco no debe recuperar el destello de los charcos en rasante.
 // Acotar GGX con el perfil mate anterior (Blinn-Phong, exponente 17).
 // La normal y el desgaste siguen variando, sin otra lectura de textura.
 float nh2=nh*nh,nh4=nh2*nh2,nh8=nh4*nh4;
 float mate=RECIPROCAL_PI*2.375*nh8*nh8*nh;
 float tope=mate*(1.62-rugosidad);
 // El \xE1rido rompe la reflexi\xF3n coherente incluso a contraluz. Conservar
 // el relieve fino, limitando la respuesta rasante del firme seco.
 return F_Schlick(f0,.006,clamp(dot(ojo,h),0.,1.))*min(distribucion*visibilidad,tope*.58);
}
`;function d(o,l,r){return r===1?`muestraVia(${o},uvVia,tramaVia,${o==="normalMap"})`:r===2?`textureGrad(${o},pCesped+campoSuelo.gb*.33,dFdx(pCesped),dFdy(pCesped))`:`textureGrad(${o},uvSuelo(${l},campoSuelo,${r}),dFdx(${l}),dFdy(${l}))`}const q=`Via tramaVia=distribuirVia(vW.xz,campoSuelo);
bool viaNueva=vMapUv.y<-4096.;
vec2 uvVia=viaNueva?vW.xz/6.3:vMapUv;
if(viaNueva){
 tramaVia.arreglo=0.;tramaVia.junta=0.;tramaVia.mancha*=.2;tramaVia.edad=-.55;
 tramaVia.fisura=0.;tramaVia.sello=0.;tramaVia.bache=0.;tramaVia.cambio*=.3;
 campoSuelo*=.3;
}
`;export function variarSuelos(o,l,r,m=!1,p){const v=m?texturaTripleGLSL:texturaViaGLSL,c={value:l};for(const[t,a]of Object.entries(tiposSuelo)){const i=o[t];if(!i)continue;const u=i.onBeforeCompile,n=t==="paving"?`
 if(abs(vMapUv.y)>=12288.){
  vec3 polvo=texture2D(variacionSuelo,vW.xz/5.86).rgb-.5;
  if(vMapUv.y>=12288.)sampledDiffuseColor.rgb=pavimentoBogota(sampledDiffuseColor.rgb,vMapUv,polvo);
  else sampledDiffuseColor.rgb=sardinelBogota(sampledDiffuseColor.rgb,vMapUv,polvo);
  float marca=smoothstep(.16,.59,polvo.r+.51*polvo.b+.44*campoSuelo.g);
  sampledDiffuseColor.rgb*=1.+.17*polvo.g-marca*vec3(.31,.33,.37);
 }
 `:"",f=a===1?q:a===2?`vec2 pCesped=vW.xz/2.3+vW.y*vec2(.31,.29);
`:"",g=a===1?"sampledDiffuseColor.rgb=repararVia(sampledDiffuseColor.rgb,tramaVia);":"",x=a===2?`altoCesped=dot(sampledDiffuseColor.rgb,vec3(.3,.59,.11));
 sampledDiffuseColor.rgb=parchesCesped(sampledDiffuseColor.rgb,campoSuelo,vW.xz,vColor.rgb);
 `:"",h=r.map_fragment.replace("texture2D( map, vMapUv )",a===3||a===5?"texture2D( map, vMapUv )":d("map","vMapUv",a)).replace("diffuseColor *= sampledDiffuseColor;",`${n}${x}${a===4?`// Tierra o recebo de un predio (V corrida en ciudad.js).
 if(vMapUv.y< -16384.)sampledDiffuseColor.rgb=2.9*mix(vec3(.185,.153,.102),sampledDiffuseColor.rgb,.7);
 `:""}sampledDiffuseColor.rgb=colorSuelo(sampledDiffuseColor.rgb,campoSuelo,${a});
 ${g}diffuseColor *= sampledDiffuseColor;`),s=t==="road"?r.normal_fragment_maps.replaceAll("texture2D( normalMap, vNormalMapUv )",d("normalMap","vNormalMapUv",a)).replace("mapN.xy *= normalScale;","mapN.xy *= normalScale*(1.-.31*desgasteAsfalto(campoSuelo)+.14*tramaVia.arreglo);"):null;i.onBeforeCompile=e=>{if(u(e),e.uniforms.variacionSuelo=c,a===1&&(e.uniforms.granosAsfalto={value:p}),e.fragmentShader=(n?V:"")+sueloGLSL+(a===1?v:a===2?C:"")+e.fragmentShader.replace("#include <map_fragment>",`vec3 campoSuelo=detalleSuelo(vW.xz);
`+f+h),a===2&&(e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 {
  vec3 sx=dFdx(vViewPosition),sy=dFdy(vViewPosition);
  vec2 dx=dFdx(vW.xz),dy=dFdy(vW.xz);
  float huella2=max(dot(dx,dx),dot(dy,dy));
  vec2 delta=vec2(dFdx(altoCesped),dFdy(altoCesped));
  // Calcular las derivadas antes de bifurcar. A distancia la normal no cambia.
  if(huella2<.009*.009){
   vec3 r1=cross(sy,normal),r2=cross(normal,sx);
   float det=dot(sx,r1);
   // Limitar la inclinaci\xF3n a ~20\xB0 incluso en el borde de una hoja.
   // Sin este l\xEDmite cada grupo de 2x2 puede alternar entre luz y sombra.
   vec3 g=.022*(delta.x*r1+delta.y*r2);
   float escala=sign(det)*inversesqrt(max(1.e-26,det*det+7.5*dot(g,g)));
   normal=normalize(normal-g*(escala*(1.-smoothstep(.003,.009,sqrt(huella2)))));
  }
 }`)),s&&z.activo)e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_maps>",s),j(e,r,t,"",S);else if(s){const b=r.lights_phong_pars_fragment.replace("float specularShininess;","float rugosidad;").replace("BRDF_BlinnPhong(","brilloVia(").replace("material.specularShininess","material.rugosidad"),y=r.lights_phong_fragment.replace("material.specularShininess = shininess;","material.rugosidad = rugosidadVia(campoSuelo)+.07*tramaVia.arreglo;");e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_maps>",s).replace("#include <lights_phong_pars_fragment>",asfaltoGLSL+b).replace("#include <lights_phong_fragment>",y)}}}if(o.paint){const t=o.paint.onBeforeCompile;o.paint.onBeforeCompile=a=>{t(a),a.uniforms.variacionSuelo=c,a.fragmentShader=`uniform sampler2D variacionSuelo;
`+a.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    // Tres escalas no coincidentes para zonas de frenado, desconchados
    // y \xE1rido. Los mipmaps suavizan la p\xE9rdida de pintura a distancia.
    vec3 roce=texture2D(variacionSuelo,vW.xz/14.7).rgb-.5;
    vec3 perdida=texture2D(variacionSuelo,vW.zx/1.19).rgb-.5;
    vec3 poro=texture2D(variacionSuelo,vW.xz/.191).rgb-.5;
    float desgaste=smoothstep(.27,.63,roce.b*.55+perdida.r+.88*poro.g);
    float pigmento=.78+.34*roce.r+.37*perdida.b+.44*poro.r;
    diffuseColor.rgb=mix(diffuseColor.rgb*min(1.,pigmento),vec3(.068,.065,.061),.94*desgaste);
   `)}}}
