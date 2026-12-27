import{reflejar as Z1}from"./metal.js";import{altura as E1}from"./relieve.js";import{sigma as G1,torre90 as R1,teleport as J1,jardineras as K1,columnasW as Q1}from"./sedes.js";export const pielTorre=`
else if(vModulo.y< -15.){
 float tipoT=floor(vModulo.x/256.), columna=mod(vModulo.x,256.);
 // Las torres sin modelo propio suman 32 al tipo (ver fachadasNuevas).
 bool nuevaT=tipoT>=32.;if(nuevaT)tipoT-=32.;
 float pisoT=-16.-vModulo.y;
 vec2 cuad=vec2(columna,pisoT),f=fract(cuad);
 vec2 pasoT=max(fwidth(vModulo),vec2(.0015));
 vec2 filtro=clamp(pasoT*.65,vec2(.001),vec2(.22));
 vec2 sep=.5-abs(f-.5);
 vec2 celdaT=floor(cuad);
 float variacion=fract(sin(dot(celdaT,vec2(127.1,311.7)))*43758.54);
 bool bloqueT=tipoT==8.||tipoT==11.||tipoT==12.||tipoT==14.;
 bool viviendaT=(tipoT>=5.&&tipoT<10.)||bloqueT;
 bool acceso=pisoT<1.12;
 bool hotel=tipoT==4.;
 bool pedregalT=tipoT==15.;
 bool museoT=tipoT==16.;
 bool hiltonT=tipoT==17.;
 bool wtcT=tipoT==18.;
 bool cintaHotel=hotel&&(pisoT<3.||pisoT>=10.&&pisoT<12.||pisoT>=16.);
 bool placa=(viviendaT||hotel&&!cintaHotel)&&!acceso;
 vec3 nT=inverseTransformDirection(normal,viewMatrix);
 vec3 dirT=normalize(vW-cameraPosition);
 float lateral=1.-clamp(dot(-dirT,nT),0.,1.);
 // Fresnel de Schlick sobre vidrio revestido. Se filtra la leve variaci\xF3n
 // por hoja al alejarse, antes de consultar el cubo de entorno.
 float visibleT=1.-smoothstep(.044,.184,max(filtro.x,filtro.y));
 float hojaT=(variacion-.5)*visibleT;
 float rasanteT=lateral*lateral;
 float fresnelT=.055+.945*rasanteT*rasanteT*lateral;
 vec3 tangenteT=vec3(nT.z,0.,-nT.x);
 vec3 rayoT=reflect(dirT,nT);
 if(nuevaT)rayoT=normalize(rayoT+visibleT*(tangenteT*((variacion-.5)*.03)+vec3(0.,(fract(variacion*9.7)-.5)*.03,0.)));
 vec3 paisaje=reflejarCalle(vW,nT,rayoT);
 paisaje/=1.+.84*max(max(paisaje.r,paisaje.g),paisaje.b);
 // La luz ambiental y la sombra de la geometr\xEDa afectan m\xE1s al interior
 // que a la imagen reflejada. Se conserva la luz propia de ventanas de noche.
 float luzT=dot(outgoingLight,vec3(.2126,.7152,.0722));
 float albedoT=max(.044,dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)));
 float exposicionT=smoothstep(.13,1.41,luzT/albedoT);
 float diaT=1.-.83*timeOfDay;
 vec3 tinte=tipoT==1.?vec3(.046,.078,.119):tipoT==3.?vec3(.035,.06,.082):vec3(.065,.091,.108);
 if(tipoT==0.||tipoT==10.)tinte=vec3(.101,.139,.154);
 if(tipoT==13.)tinte=vec3(.027,.04,.044);
 if(pedregalT)tinte=vec3(.09,.126,.127);
 if(museoT)tinte=vec3(.082,.174,.164);
 if(tipoT==19.)tinte=vec3(.018,.113,.146);
 if(hiltonT)tinte=vec3(.023,.035,.05);
 if(wtcT)tinte=vec3(.033,.086,.16);
 if(tipoT==1.)tinte*=vec3(.69,.81,.85);
 if(placa)tinte=vec3(.053,.052,.047);
 else if(nuevaT)tinte=vec3(.066,.080,.086);
 vec3 interiorT=tinte*(.63+.37*exposicionT+.12*hojaT)*diaT;
 float persianaT=smoothstep(.62,.84,variacion)*smoothstep(.923-variacion*.47-filtro.y,.955-variacion*.47+filtro.y,f.y);
 if(placa&&nuevaT){
  // Velos y cortinas de vivienda, cada una a su altura y de su color.
  float telaT=fract(variacion*13.7);
  vec3 panoT=telaT<.45?vec3(.29,.278,.25):telaT<.75?vec3(.235,.2,.155):vec3(.15,.155,.16);
  float corridaT=smoothstep(.62-filtro.x,.62+filtro.x,abs(f.x-step(.5,variacion))+.45*fract(variacion*5.1));
  interiorT=mix(interiorT,panoT*(.6+.4*exposicionT)*diaT,mix(.4,max(persianaT,.75*corridaT),visibleT));
 }else if(nuevaT&&!acceso)interiorT=mix(interiorT,vec3(.17,.172,.165)*diaT,persianaT*.24*visibleT);
 else if(placa)interiorT=mix(interiorT,vec3(.216,.201,.175)*diaT,persianaT*.81);
 // En oficinas la iluminaci\xF3n agrupa varios m\xF3dulos. S\xF3lo los primeros
 // pisos usan la textura de fondo. Se mira al interior seg\xFAn el \xE1ngulo.
 float oficinaT=fract(floor(celdaT.x*.25)*.381966+celdaT.y*.73607+tipoT*.091);
 if(pisoT<3.4&&visibleT>.02){
  float tangT=dot(dirT,tangenteT);
  vec2 salaT=vec2(.119*columna,.284+.408*f.y)
            +vec2(.159*tangT,.115*dirT.y)/max(.39,1.-lateral);
  salaT.x+=.38*celdaT.y+.14*tipoT;
  vec3 salaColorT=texture2D(map,salaT).rgb;
  float aporteSala=visibleT*(acceso?.141:.054)*(1.-persianaT*.72);
  interiorT+=salaColorT*aporteSala*(.31+.52*exposicionT);
 }
 float encendidaT=step(.713,placa?variacion:oficinaT)*prendidas(timeOfDay);
 if(!placa&&!acceso){
  float antepecho=1.-smoothstep(.081-filtro.y,.081+filtro.y,sep.y);
  float lampara=bandaU(f.y-.781-.055*dirT.y,.016,max(.002,pasoT.y));
  float difusor=smoothstep(.095,.201,sep.x)*lampara*visibleT;
  interiorT*=mix(.824,1.153,oficinaT)*(1.-.39*antepecho);
  interiorT+=vec3(1.,.92,.74)*difusor*(.053*step(.38,oficinaT)+.81*encendidaT);
  encendidaT*=.51*(1.-antepecho);
 }
 interiorT+=mix(vec3(.27,.193,.123),vec3(.39,.252,.133),f.y)*encendidaT;
 float capaT=(pedregalT?.412:museoT?.35:wtcT?.405:hiltonT?.213:tipoT==3.?.219:placa?.176:.266)+.03*hojaT;
 if(nuevaT)capaT=(placa?.075:.095)+.05*hojaT;
 float brilloT=mix(capaT,nuevaT?.64:.81,fresnelT)*(.7+.3*exposicionT);
 vec3 vidrioT=interiorT*(1.-.78*fresnelT)+paisaje*vec3(.84,.927,1.)*brilloT*(1.-.39*timeOfDay);
 // El vidrio corrido remata contra el canto opaco de la losa. Las franjas
 // de sombra quedan en el interior aun si la fachada devuelve cielo claro.
 if(tipoT==1.||tipoT==2.||tipoT==13.){
  float alturaT=tipoT==13.?.177:tipoT==1.?.104:.079;
  float sueloT=1.-smoothstep(alturaT-filtro.y,alturaT+filtro.y,sep.y);
  float caraT=fract(celdaT.y*.342+tipoT*.11);
  vec3 bordeT=tipoT==13.?vec3(.028,.032,.033):vec3(.042,.061,.074);
  vidrioT=mix(vidrioT,bordeT*diaT+vidrioT*.33,sueloT*(.88+.12*caraT));
  vidrioT*=.86+.21*smoothstep(.075,.24,sep.y);
  if(tipoT==1.)vidrioT*=.81+.19*smoothstep(.07,.38,fract(pisoT*.1666667));
 }
 float grosorT=placa?.021:.015;
 // La junta ocupa la misma fracci\xF3n del pa\xF1o al cruzar el l\xEDmite de un p\xEDxel.
 vec2 unionT=1.-vec2(franjasU(f.x,grosorT,pasoT.x),franjasU(f.y,grosorT,pasoT.y));
 vec3 metalT=vec3(.018,.023,.026)*diaT+min(outgoingLight,vec3(.52))*.09;
 vidrioT=mix(metalT,vidrioT,unionT.x*unionT.y);
 if(museoT||tipoT==19.){
  // Perfiles de aluminio sobre cristal verde y paneles opacos entre apartamentos.
  vec3 aluminio=vec3(.37,.435,.423)*diaT;
  float cortina=step(.77,variacion)*smoothstep(.05,.18,sep.x);
  vidrioT=mix(vidrioT,vec3(.29,.41,.39)*diaT,.52*cortina);
  vidrioT=mix(vidrioT,aluminio,.82*max(1.-unionT.x,franjasU(f.y-.081,.014,pasoT.y)));
 }
 if(pedregalT)vidrioT*=.96+.04*unionT.x;
 if(!acceso){
  if(tipoT==0.){
   float bandaT=1.-smoothstep(.19-filtro.y,.19+filtro.y,sep.y);
   vidrioT*=1.-.51*bandaT;
  }
  if(tipoT==3.){
   float lama=franjasU(f.y*4.-.5,.044,pasoT.y*4.);
   vidrioT=mix(vidrioT,metalT,lama*.94);
  }
  if(placa){
   vec2 vanoT=tipoT==5.?vec2(.015,.211):hotel?vec2(.194,.249):vec2(.138,.186);
   if(tipoT==9.)vanoT=vec2(.342,.235);
   float crujiaT=mod(celdaT.x,4.);
   if(bloqueT){
    // Vanos estrechos del n\xFAcleo de escaleras, alcobas pareadas y logias.
    if(tipoT==11.)vanoT=vec2(.162,.193);
    else if(tipoT==12.)vanoT=vec2(.033,.082);
    else if(crujiaT==0.)vanoT=vec2(.301,.128);
    else if(crujiaT==2.)vanoT=vec2(.059,.108);
    else vanoT=tipoT==14.?vec2(.125,.238):vec2(.115,.172);
   }
   if(tipoT==7.&&mod(floor(columna),3.)==1.)vanoT=vec2(.061,.106);
   vec2 v=smoothstep(vanoT-filtro,vanoT+filtro,sep);
   float sombraT=smoothstep(vanoT.y-.06,vanoT.y,sep.y);
   vec3 baseT=outgoingLight*(.8+.2*sombraT);
   if(tipoT==6.||tipoT==7.)baseT*=.72+.76*texture2D(arcillaU,vec2(columna*1.21,pisoT*1.38)).rgb;
   if(bloqueT){
    vec2 distanciaT=sep-vanoT;
    float bordeHuecoT=min(distanciaT.x,distanciaT.y);
    float pasoPerfil=distanciaT.x<distanciaT.y?pasoT.x:pasoT.y;
    float perfilT=bandaU(bordeHuecoT,.0175,max(.011,pasoPerfil));
    float reflejoMarcoT=bandaU(f.y-.694,.012,max(.012,pasoT.y));
    float pendienteT=1.-smoothstep(-.009,.147,distanciaT.y);
    vidrioT*=.78+.22*visibleT-.29*pendienteT;
    vidrioT=mix(vidrioT,metalT,reflejoMarcoT*.64*visibleT);
    if(nuevaT){
     if(vColor.r>2.6*vColor.b)baseT*=ladrilloReal(vec2(dot(vW.xz,tangenteT.xz),vW.y),max(fwidth(vec2(dot(vW.xz,tangenteT.xz),vW.y)),vec2(.0001)),diffuseColor.rgb,1.,0.);
     baseT=mix(baseT,outgoingLight/max(diffuseColor.rgb,vec3(.03))*vec3(.33,.315,.29),.85*franjasU(f.y-.03,.03,pasoT.y));
    }else if(tipoT==11.||tipoT==8.)baseT*=.78+.54*texture2D(arcillaU,vec2(columna*1.23,pisoT*1.16)).rgb;
    if(tipoT==12.||crujiaT==0.&&tipoT!=11.)baseT=mix(baseT,metalT*1.42,.86);
    if(tipoT==14.)baseT*=mix(.79,1.12,step(.17,sep.y));
    baseT*=1.-.39*perfilT*visibleT;
    vidrioT*=1.-.43*perfilT*visibleT;
   }
   if(!hotel)vidrioT*=1.-.4*bandaU(f.x-.5,.008,pasoT.x);
   if(tipoT==5.)baseT*=.55+.45*smoothstep(.014,.053,abs(f.y-.14));
   vidrioT=mix(baseT,vidrioT,v.x*v.y);
  }
 }
 outgoingLight=vidrioT;
}
// Barandas de vidrio gris con pasamanos y montantes. Toda la divisi\xF3n
// comparte una cara del lote urbano, sin pol\xEDgonos por cada varilla.
else if(vModulo.y>=-7.01&&vModulo.y<=-5.99){
 vec2 uvB=vec2(vModulo.x,vModulo.y+7.);
 vec2 pasoB=max(fwidth(uvB),vec2(.001));
 vec2 aaB=clamp(.57*pasoB,vec2(.001),vec2(.22));
 float tuboB=franjasU(fract(uvB.x),.014,pasoB.x);
 float rielB=smoothstep(.913-aaB.y,.919+aaB.y,uvB.y);
 float pieB=1.-smoothstep(.073-aaB.y,.08+aaB.y,uvB.y);
 vec3 barandaB=outgoingLight*(.47+.34*uvB.y)+vec3(.016,.027,.038)*(1.-.69*timeOfDay);
 vec3 vistaB=vW-cameraPosition;
 // Los balcones gen\xE9ricos suman 1024 al pa\xF1o: vidrio menos espejado.
 float mateB=vModulo.x>=1000.?.5:1.;
 float pesoB=1.-smoothstep(37.,74.,length(vistaB));
 if(pesoB>.001){
   vistaB=normalize(vistaB);
   vec3 normalB=inverseTransformDirection(normal,viewMatrix);
   float angB=1.-clamp(dot(-vistaB,normalB),0.,1.);
   vec3 paisajeB=reflejarCalle(vW,normalB,reflect(vistaB,normalB));
   barandaB=mix(barandaB,min(paisajeB,vec3(1.17))*vec3(.76,.87,.94),
     pesoB*mateB*(.218+.48*angB*angB)*(1.-.23*timeOfDay));
 }
 vec3 tuboColorB=vec3(.018,.021,.026)*(1.-.72*timeOfDay)+.12*outgoingLight;
 outgoingLight=mix(barandaB,tuboColorB,max(max(tuboB,pieB),rielB));
 outgoingLight+=vec3(.09,.097,.098)*smoothstep(.964-aaB.y,.982+aaB.y,uvB.y);
}
// Perfiles LED del acceso. El signo de U distingue azul fr\xEDo y blanco c\xE1lido.
else if(vModulo.y< -13.5){
 vec3 luzAcceso=vModulo.x<0.?vec3(.058,.193,1.):vec3(1.,.81,.61);
 outgoingLight+=luzAcceso*abs(vModulo.x)*timeOfDay;
}
`;const H1=new Map;for(const[u,z]of[[2,[1143187344]],[0,[1104197653]],[1,[1673392210,1373921335,710998736,566870216,442500872,417684513]],[3,[1559119938,1776668749,1258164935]],[4,[577342218]],[5,[2087977615,1271902904,406274527]],[6,[1381744442,363033016,275390283]],[7,[2097167899,1778442208,1446634557,671733431]],[19,[1524035820]],[17,[331177648]],[18,[1140360789]]])for(const B of z)H1.set(B,u);const _1=[9871788,4875124,5988193,6056304,5525589,14013391,11636850,13208421],$1=new Set([1399195166,1300921932,1434505048,595031758,704565217,1546875844,2106459775,1698965284]);export const torreGenerica=u=>!H1.has(u)&&!$1.has(u),azoteaTorre=8487552;export function aspectoTorre(u,z){const B=H1.get(u)??(z===2||z===3?2:8),S=B===19?3694960:B===17?3359566:B===18?5011873:u===1399195166?11894885:u===1300921932?11704972:u===1434505048?10065813:u===595031758?11769722:_1[B];return{tipo:B,tinte:S}}const I1=[0,-1,0,-1,0,-1,0,-1],F1=[0,-2,0,-2,0,-2],s1=2567735,J=11318200,q1=([u,z],[B,S])=>Math.hypot(u-B,z-S),m1=(u,z)=>q1(u[z],u[(z+1)%u.length]);export function obstaculosTorres(u,z,B){if(u!==1546875844&&u!==704565217&&u!==1104197653&&u!==577342218&&u!==1559119938&&u!==1776668749&&u!==1258164935&&u!==417684513)return;const S=M=>{const[h,j]=z[M],[n,_]=z[(M+1)%z.length],$=m1(z,M),Y=(n-h)/$,f1=(_-j)/$,b=Math.atan2(f1,Y);return(r1,X,P,l1)=>B(h+Y*r1+f1*X,j+f1*r1-Y*X,P,l1,b)};if(u===1546875844){const M=S(0);M(13.45,1.865,1.3,.31);for(const h of[15.6,19.3,23])M(h,1.63,3.65,.92);for(const[h,j]of[[2.45,.89],[10.6,.76],[13.23,.76],[23.7,1.06]])M(h,j,.78,.68);return}if(u===704565217){for(const M of[0,1])S(0)(m1(z,0)*.584+M*2.374,2.148,.225,.225);return}if(u===417684513){const h=m1(z,0)*.4375,j=5.83;for(const n of[-1,1])S(0)(h+8.36*n,j+.12,4.752,1.652);return}if(u===1104197653){const M=S(4);for(const h of[2.28,9.84,16.83,24.55])M(h,1.71,1.76,1.61);M(18.16,4.99,17.84,1.02)}else if(u===577342218){const M=S(7),h=S(9),j=m1(z,7),n=m1(z,0);M(32.952,1.029,2.566,.567),M(35.02,1.079,1.276,.319),M(27.17,1.29,.711,.62);for(let _=-1;_<=1;_++)M(26.74+_*5.146,.369,.334,.772);M(10.145,1.376,19.81,.62),M((j+34.78)*.5,1.376,j-35.04,.62),S(0)(n*.5,1.376,n-.28,.62),h(1.43,2.04,2.62,.62),h(3.915,1.87,1.93,.87)}else if(u===1258164935)for(let M=0;M<2;M++){const h=m1(z,M),j=M?.646:.904,n=Math.min(5.42,h*.252);h>9&&S(M)((h+n)*.5,j*.5,h-n,j)}else{const M=u===1559119938,h=S(1);if(K1(M,(j,n)=>B(j,n,1.47,4.32)),M){h(30.55,.467,4.92,.888);for(const j of Q1){const n=j<31?.738:1.09;h(j,n*.5,1.079,n)}h(63.4,.238,46,.476)}else{const j=m1(z,1),n=j*.563;h((n-2.67)*.5,.399,n-2.67,.798),h((n+2.67+j)*.5,.399,j-n-2.67,.798)}}}function Y1(u,z){let B=0,S;for(const[M,h,j]of z){const n=u[M],_=u[h],$=u[j],Y=q1(_,$),f1=q1(n,$),b=q1(n,_),r1=Y+f1+b,X=Math.abs((_[0]-n[0])*($[1]-n[1])-(_[1]-n[1])*($[0]-n[0]))/r1;X>B&&(B=X,S=[(n[0]*Y+_[0]*f1+$[0]*b)/r1,(n[1]*Y+_[1]*f1+$[1]*b)/r1,Math.min(X,6)])}return S}function oo(u,z,B,S=!1){let M=1/0,h=-1/0;for(const[r1,X]of z){const P=E1(r1,X);M=Math.min(M,P),h=Math.max(h,P)}const j=Math.min(B*2.9,h-M+1.4),n=(M+h)*.5;if(j<4.5)return u;const _=[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],$=_.slice(0,3);let Y,f1,b;return{face(r1,X,P,l1,w1){const L1=X.length===4?_:$;for(let g1=0;g1<X.length;g1++){const M1=X[g1],o1=M1[0],i1=M1[1],F=M1[2],p1=L1[g1];if(p1[0]=o1,p1[1]=i1,p1[2]=F,!(i1<=.16||i1>=j+.16)){if(S&&i1<4.64){const k=n-E1(o1,F);p1[1]=i1-.16>=j+k?i1-k:.16+(i1-.16)*j/(j+k);continue}if(Y!==o1||f1!==F){Y=o1,f1=F;const k=Math.max(0,n-E1(o1,F));b=k/(j+k)}p1[1]-=(i1-.16)*b*Math.min(1,(j+.16-i1)/(j-4.04))}}u.face(r1,L1,P,l1,w1)}}}function ao(u,z,B,S){if(B){u(z,0,1,!1),u([[897.4,62.8],[926.6,62.7],[926.7,94.7],[897.5,94.9]],1,14,!1),u([[898.9,64.5],[924.8,64.4],[924.9,87.1],[926.2,87.1],[926.2,94.7],[899,94.8]],14,15,!1);for(const[M,h]of[[16,82.5],[17,86.1],[18,90.3]])u([[901.6,68.5],[923.3,68.5],...M===18?[[923.4,94.7]]:[[923.4,87.2],[926.1,87.2],[926.1,94.7]],[899.1,94.8],[899.1,h],[901.7,h]],M-1,M,!1);u([[901.7,68.6],[923.2,68.6],[923.3,89.6],[918.7,89.6],[918.7,94.6],[901.8,94.7]],18,21,!0)}else S?(u(z,0,6,!1),u([[1068,98.98],[1069.5,76.9],[1101,85.31],[1101.1,80.73],[1121.38,86.16],[1121.43,98.95]],6,10,!1),u([[1073.1,79.5],[1078.4,80.9],[1098.1,85.2],[1121.3,90.2],[1121.4,98.9],[1071.6,99]],10,19,!1),u([[1097.8,85.3],[1121.2,90.3],[1121.3,98.8],[1097.8,98.8]],19,21,!0)):(u(z,0,1,!1),u([[759.8,-409.3],[780.1,-409.3],[779.9,-349.1],[759.5,-349.2]],1,7,!1),u([[759.9,-404.8],[780,-404.7],[779.8,-349.2],[759.6,-349.3]],7,16,!1),u([[760,-404.7],[776.6,-404.6],[776.4,-349.3],[759.7,-349.4]],16,19,!0))}export function torre(u,z,B,S,M,h,j,n,_,$,Y,f1=!1){if(B===2106459775||B===1698965284)return;const{tipo:b,tinte:r1}=aspectoTorre(B,M);if(b===1&&B!==417684513)return;const X=B===1399195166,P=B===1300921932,l1=B===1434505048,w1=X||P||l1,L1=b===17,g1=b===18;(b===3||b===1||P)&&(z=oo(z,h,S,b===1||P));const M1=B===704565217,o1=B===595031758,i1=r1??_,F=L1?3.42:g1?3.68:b===4?3.43:b<4?3.62:3.09,p1=j.reduce((w,T)=>m1(h,T)>m1(h,w)?T:w,j[0]??0),k=w=>.16+F*w,q=(w,T,W=I1)=>z.face("urbano",w,T,W);function t1([w,T],W,c1,n1,T1,p,r,x1){const b1=(f,I)=>[w+(W*f*n1+c1*I*T1)*.5,T+(c1*f*n1-W*I*T1)*.5],y1=[b1(-1,1),b1(1,1),b1(1,-1),b1(-1,-1)];for(let f=0;f<4;f++){const[I,u1]=y1[f],[v1,U1]=y1[(f+1)%4];q([[I,p,u1],[I,p+r,u1],[v1,p+r,U1],[v1,p,U1]],x1)}q(y1.slice().reverse().map(([f,I])=>[f,p+r,I]),x1),T1>.22&&r<.4&&q(y1.map(([f,I])=>[f,p,I]),x1)}function Z(w,T,W,c1,n1=!1){const T1=u.ShapeUtils.triangulateShape(w.map(([f,I])=>new u.Vector2(f,I)),[]),p=k(T),r=k(W);if(M1&&T)for(const[f,I,u1]of T1)q([f,I,u1].map(v1=>[w[v1][0],p-.184,w[v1][1]]),11776681,F1);for(const[f,I,u1]of T1)q([u1,I,f].map(v1=>[w[v1][0],r,w[v1][1]]),azoteaTorre,F1);for(let f=0;f<w.length;f++){const[I,u1]=w[f],[v1,U1]=w[(f+1)%w.length],o=m1(w,f);if(o<.04)continue;const h1=(v1-I)/o,j1=(U1-u1)/o,D1=(t,e)=>[I+h1*t+j1*e,u1+j1*t-h1*e],v=(t,e,a,i,s,m,d)=>t1(D1(t,e),h1,j1,a,i,s,m,d),V1=n===2&&!T&&(b===0&&f===4?4.53:b===4&&f===7?5.48:f===1&&B===1559119938?5.6:f===1&&B===1776668749?4.1:f===0&&B===1258164935?3.919:0),z1=V1||p,N1=(t,e,a,i,s,m,d,D,U,V=!0)=>{const L=(x,l,g)=>{const[H,A]=D1(x,g);return[H,l,A]},K=(x,l,g,H,A,e1)=>q([L(x,g,A),L(x,g+H,A),L(l,g+H,A),L(l,g,A)],e1),G=(x,l,g,H,A,e1,Q=0)=>q([L(x,A,g),L(x,A,H),L(l,A,H),L(l,A,g)],e1,Q?[Q,-14,Q,-14,Q,-14,Q,-14]:I1),a1=a+i;K(t,e,a,i,-m,D);const C=b===3&&!V?4:1,E=(e-t)/C,y=(s+m)/C;for(let x=0;x<C;x++)for(let l=0;l<C;l++)G(t+x*E,t+(x+1)*E,s-l*y,s-(l+1)*y,a,d);G(t,e,-m,s,a1,U,B===1559119938?-.067:0);for(const[x,l,g]of[[t,s,-m],[e,-m,s]])q([L(x,a,l),L(x,a1,l),L(x,a1,g),L(x,a,g)],D);return V&&(Y.lobbyTorre||(Y.lobbyTorre=Z1(new u.MeshPhongMaterial({color:7570576,vertexColors:!0,transparent:!0,opacity:.296,depthWrite:!1,specular:7633017,shininess:104,envMap:Y.env,reflectivity:.71}),Y.sonda)),z.face("lobbyTorre",[L(t,a,s),L(t,a1,s),L(e,a1,s),L(e,a,s)],16777215)),{pared:K,losa:G}},N=(t,e,a,i=0,s=z1,m=r,d=i1)=>{const D=a===19?1.49:a===15?1.12:a===16||a===17?1.74:a===18?2.05:a<=3||a===10||a===13?1.45:a===11?2.61:a===12?2.12:a===4?4.28:a===5?3.26:a===9?2.83:3.12,U=(a+(f1?32:0))*256+1,V=U+Math.max(1,Math.min(250,Math.round((e-t)/D))),L=-16-T-(s-p)/F,K=m===r?-16-W:-16-T-(m-p)/F;if(a===1&&!T){const l=Math.ceil((e-t)/(n===2?3.4:n?6:12)),g=n===2?-.086:n?-.194:-.492;for(let H=0;H<l;H++){const A=t+H*(e-t)/l,e1=A+(e-t)/l,Q=U+(V-U)*H/l,R=Q+(V-U)/l;q([c(A,g,i),c(A,r,i),c(e1,r,i),c(e1,g,i)],i1,[Q,L,Q,K,R,K,R,L])}return}const[G,a1]=D1(t,i),[C,E]=D1(e,i),y=[G,s,a1],x=[C,s,E];if(q([y,[G,m,a1],[C,m,E],x],d,[U,L,U,K,V,K,V,L]),!T&&!V1&&s===z1){const l=I>640?-2.74:-1.39;q([[G,l,a1],y,x,[C,l,E]],5592922)}},c=(t,e,a)=>[I+h1*t+j1*a,e,u1+j1*t-h1*a],O=(t,e,a,i,s,m,d=!1)=>{if(q([c(t,a,s),c(t,a+i,s),c(e,a+i,s),c(e,a,s)],m),q([c(t,a,0),c(t,a,s),c(e,a,s),c(e,a,0)],m),d)for(const[D,U,V]of[[t,0,s],[e,s,0]])q([c(D,a,U),c(D,a+i,U),c(D,a+i,V),c(D,a,V)],m)},d1=(t,e,a,i,s)=>{const m=Math.max(2,Math.round((e-t)/1.32));q([c(t,a,i),c(t,a+.946,i),c(e,a+.946,i),c(e,a,i)],s,[0,-7,0,-6,m,-6,m,-7])};if(b===19){const t=f===1&&T>=14,e=t?-1.14:0;if(N(0,o,19,e),t)for(const[a,i,s]of[[0,0,e],[o,e,0]])q([c(a,p,i),c(a,r,i),c(a,r,s),c(a,p,s)],6714490);if(o<3)continue;if(n){for(let a=T+1;a<=W;a++){const i=k(a);t?(v(o/2,-.56,o,1.24,i-.185,.18,7964298),d1(.04,o-.04,i-F+.018,.02,4355715)):n===2&&O(0,o,i-.155,.133,.07,11516345)}if(!T&&f===2){const a=o*.63;v(a,.205,6.8,.512,3.01,.21,5859181);for(const i of[-1,1])v(a+i*2.67,.152,.23,.318,.14,2.82,J)}}if(n&&(T?f!==2:f===1||f===2||f===8)){for(const a of[.016,o-.506])q([c(a,p,e+.043),c(a,r,e+.043),c(a+.49,r,e+.043),c(a+.49,p,e+.043)],8160648);if((T?f===0:f===1)&&n===2)for(const a of[.335,.67])v(a*o,.04,.17,.128,p,r-p,5399664);n&&!c1&&W>1&&d1(.08,o-.08,r,.007,5273474)}continue}if(L1){if(N(0,o,17),o<3)continue;const t=3750717;if(O(0,o,p,k(2)-p,.091,3027251),n&&j.includes(f)&&o>10){const a=o*.12,i=o*.85;N(a,i,17,.125,p+.28,k(1)-.16,3489857);const s=k(1)-.036;q([c(a,s-.006,.115),c(a,s-.006,1.7),c(i,s-.006,1.7),c(i,s-.006,.115)],11673392),O(a,i,s,.254,1.7,s1,!0)}const e=o>11?Math.min(1.15,o*.064):o*.13;for(const a of[0,o-e])O(a,a+e,k(2),r-k(2),.13,t);if(o>10){const a=o*(f%2?.29:.21),i=o*(f%2?.94:.76),s=o*(f%2?.61:.55);for(const[m,d,D]of[[0,i,3],[a,o,7],[0,s,10],[a,o,13]])O(m,d,k(D)-.21,.62,.143,t);for(const[m,d,D]of[[a,3,8],[s,7,13],[i,3,11]])O(m,m+e*.85,k(d),k(D)-k(d),.148,t);if(f===5||f===8){const m=o*.321,d=Math.min(o-.1,m+2.36);O(m,d,k(7)-1.27,2.68,.164,11809837,!0)}}O(0,o,r-.49,.516,.198,3619644);continue}if(g1){if(N(0,o,18),!T||n1)for(let t=T+1;t<=W;t++){const e=k(t)-(n1?1.43:.54);O(0,o,e,n1?1.23:.42,.14,12896458)}else O(0,o,r-.52,.558,.168,3819603),(h1<-.9||h1>.9)&&o>17&&O(o*.14,o*.14+1.53,r-1.66,1.18,.181,12202302,!0);continue}if(w1){const t=h1<-.94,e=h1>.91,a=j1<-.94,i=P?12691866:l1?11644065:9658703,s=P?6846837:l1?4146246:4930870,m=X?11:l1?14:5,d=(C,E,y,x,l,g,H)=>q([c(C,y,l),c(C,x,l),c(E,x,l),c(E,y,l)],g,H),D=(C,E,y,x=r)=>{for(const[l,g,H]of[[C,0,y],[E,y,0]])q([c(l,p,g),c(l,x,g),c(l,x,H),c(l,p,H)],i)};if(P&&e&&o>15){const C=I>1090,E=12043971,y=T>=10||T===6&&C,x=y?C?1.29:.36:.61,l=o-(y&&!C?1.29:.48),g=y&&C,H=g?x:l-(l-x)*.31,A=g?x+(l-x)*.31:l,e1=n?-1.54:0;if(d(0,x,p,r,0,14134681),d(l,o,p,r,0,14134681),y?(N(g?A:x,g?l:H,16,n?-.18:0),N(H,A,16,e1),n&&D(H,A,e1)):(N(x,l,16,e1),n&&D(x,l,e1)),!n)continue;for(let Q=T;Q<W;Q++){const R=k(Q),S1=y?H:x,W1=y?A:l,O1=y?.27:Q<6?.97:.81;if(d(x,l,R,R+O1,0,y?7837332:13873310),!(n<2)){if(q([c(S1,R,e1),c(S1,R,0),c(W1,R,0),c(W1,R,e1)],s),y){d1(S1,W1,R+.27,-.065,9613739),d(x,l,R+.24,R+.317,-.009,E);const k1=C?l-2.33:x;for(let C1=1;C1<4;C1++)d(k1,k1+2.33,R+F*C1/4,R+F*C1/4+.082,-.055,E)}else if(d(x,l,R+O1,R+O1+.078,-.009,E),Q>=6&&C){const k1=x+(l-x)*.62;d(k1,l,R+.06,R+.97,-.025,7705230),d(k1-.055,k1+.055,R,R+F,-.013,E)}}}if(n===2&&(d1(x,l,r,-.085,8627618),y)){const Q=g?A:H;d(Q-.079,Q+.079,p,r,0,E)}continue}if(P&&T>=10&&f===0&&o<7){d(0,o,p,r,0,14134940);continue}if(!T&&(X?f===10:P?f===3:f===5)&&n){const C=o*(X?.49:P?.413:.526),E=X?3.25:P?5.73:4.31,y=C-E,x=C+E,l=P?-1.98:-1.37,g=P?k(2)-.24:r-.14;N(0,y,m),N(y,x,13,l,p,g),N(x,o,m),D(y,x,l,g),P&&N(y,x,m,0,g+.127),q([c(y,p,0),c(y,p,l),c(x,p,l),c(x,p,0)],i),q([c(y,g,l),c(y,g,0),c(x,g,0),c(x,g,l)],s),d(y,x,g,P?g+.127:r,0,s);for(const H of[-1,1]){const A=C+(E-.248)*H;if(v(A,-.264,.41,.498,p,g-p,i),n<2)continue;const e1=C+H*1.31;v(e1,l+.094,.109,.168,p,2.57,s),v(C+H*.111,l+.16,.034,.059,1.04,.93,J),d(A-.028,A+.028,.58,g-.285,-.009,16771781,[.76,-14,.76,-14,.76,-14,.76,-14])}n===2&&(d(y,x,2.71,2.838,l+.201,s),d(C-.033,C+.033,p,2.71,l+.103,s),d(y,x,.211,.345,l+.088,s));continue}const V=P?e&&o>15?T?Math.ceil(o/25):1:t?2:0:l1?a?3:t?1:0:t&&o>12||j1>.94&&o>17?1:0;if(!V||!T&&!P||o<10||!n&&W-T<=2){N(0,o,o<6?9:m);continue}const L=o/V,K=L*(P?T?.375:.36:l1?.265:.219),G=n?P?-1.59:l1?-1.08:-.93:0;let a1=0;for(let C=0;C<V;C++){const E=L*(C+(X?.587:.5)),y=E-K,x=E+K;if(N(a1,y,m),N(y,x,P?16:12,G,z1,r,P?6655110:i1),a1=x,!!n){D(y,x,G);for(let l=T;l<W;l++){const g=k(l);d(y,x,g,g+(P&&!T?.739:.209),0,i),n===2&&(q([c(y,g,G),c(y,g,0),c(x,g,0),c(x,g,G)],s),d1(y,x,g+.205,-.078,P?7702916:5201255))}}}N(a1,o,m);continue}if(o1&&T&&o>19){const t=o>38?3:2;O(.034,1.085,p,r-p,.129,3420728,!0),O(o-1.085,o-.034,p,r-p,.129,3420728,!0);for(let e=0;e<t;e++){const a=e*o/t,i=(e+1)*o/t,s=a+(i-a)*(f===3?.565:.618);N(a,s,11),N(s,i,12);const m=Math.min(1.76,(i-a)*.125),d=s-m*.5;O(d-m*.5,d+m*.5,p,r-p,.115,3420728,!0);for(let D=T;D<W;D++){const U=k(D);n===2?(O(s,i,U-.122,.16,.884,4539974,!0),d1(s,i,U+.031,.829,4938592)):n&&d1(s,i,U,.29,4938592)}}}else if(b===0&&(f===2||f===3)){const t=o*(f===2?.66:.34);N(0,t,f===2?0:10),N(t,o,f===2?10:0),v(t,.095,.27,.26,p,r-p-1.8,s1)}else if(b===1&&T){const t=o>20?Math.min(1.76,o*.043):0;if(N(t,o-t,15,0,z1,r,8886421),t)for(const[e,a]of[[0,t],[o-t,o]]){q([c(e,p,-.63),c(e,r,-.63),c(a,r,-.63),c(a,p,-.63)],3751486);for(let i=T;i<W;i++)O(e,a,k(i),.265,.024,8356476)}}else N(0,o,o1?T?11:13:b===8&&$%2?14:(b===6||b===7)&&o<6?9:b);if(o1){if(T)o>7&&(O(0,o,r-.32,.456,.51,3291194),n&&O(0,o,r+.164,.138,.572,12038307));else if(o>7&&(O(0,o,k(1)+.55,r-k(1)-.508,.294,12039338,!0),n&&(d1(.1,o-.1,r+.034,.168,5399391),O(0,o,k(1)-.17,.236,.458,6710105),n===2))){const t=Math.ceil(o/7.27);for(let e=0;e<t;e++)v((e+.5)*o/t,.165,.283,.416,p,r-p-.596,3749430)}}else if(b===8&&o>11&&n){const t=Math.max(1,Math.round(o/3.12)),e=o/t;if(c1&&O(0,o,r-.458,.45,.36,$%2?J:s1),f===p1||j.includes(f)&&o>26){for(let a=3;a<t;a+=4)v(a*e,.095,.31,.314,p+F,r-p-F,s1);if(n===2&&t>2){const a=(t>6?5:1)*e;for(let i=T+1;i<W;i++){const s=k(i);O(a,a+e,s+.183,.154,.682,s1,!0),d1(a,a+e,s+.331,.642,5727592)}}}}if(M1){if(T){if(O(0,o,p-.213,.34,.244,3884618),O(0,o,r-.619,.694,.232,3226430),n){O(0,o,r+.091,.19,.235,J);for(const e of[.091,o-.091])v(e,.069,.153,.148,p,r-p,5858152);if(n===2)for(let e=2;e<W;e++)O(0,o,k(e)-.094,.116,.105,4476496);const t=o>25?5:3;for(let e=0;e<t;e++){const a=(e+.5)*o/t;v(a,-.753,.665,.716,.024,p-.172,14342607),n===2&&v(a,-.753,.758,.808,.022,.331,7039847)}if(n===2&&f===0)for(const e of[0,1]){const a=o*.584+e*2.374;v(a,2.148,.074,.074,.075,6.457,J),v(a,2.148,.225,.225,.049,.355,5592660);const i=(s,m)=>c(a-s*1.923,6.404-m*1.338-.189*s,2.148+.125*Math.sin(8*s));for(const[s,m,d]of e?[[0,.5,12265260],[.5,1,2646850]]:[[0,.5,16565267],[.5,.75,1193333],[.75,1,12201268]])for(let D=0;D<4;D++){const U=.25*D,V=U+.25,L=[i(V,m),i(V,s),i(U,s),i(U,m)];q(L,d),q(L.reverse(),d)}}}}else if(n===2){for(const t of[.08,o-.08])v(t,.07,.127,.179,.029,r-.082,7237222);if(f===0){const t=o*.837;v(t,1.34,5.76,2.921,2.954,.152,5987416),v(t,2.801,5.807,.057,3.017,.099,14145226),v(t,.131,3.44,.148,2.619,.154,s1),v(t,.08,.061,.144,.16,2.452,s1);for(const e of[-1,1])v(t+e*1.616,.11,.176,.205,.077,2.742,7961978),v(t+e*.128,.173,.046,.088,.972,.997,J);q([c(t-1.961,2.946,1.924),c(t-1.961,2.946,2.064),c(t+1.961,2.946,2.064),c(t+1.961,2.946,1.924)],16771525,[.88,-14,.88,-14,.88,-14,.88,-14])}}continue}if(!T&&(B===417684513&&f===0||o1&&f===6)){const t=o*(o1?.5:.4375),e=5.83;if(o1&&n){const a=k(1)-.416;v(t,.705,6.67,1.63,a,.197,3617587),v(t,1.531,6.67,.039,a+.099,.091,9595223);for(const i of[-1,1])v(t+i*1.617,.116,.164,.263,.027,a-.027,3617587),v(t+i*.117,.147,.056,.113,1.038,.82,J);if(v(t,.068,.07,.114,.173,a-.182,3946805),n===2)for(const i of[-1,1]){const s=t+i*1.644;q([c(s-.026,.723,.251),c(s-.026,2.712,.251),c(s+.026,2.712,.251),c(s+.026,.723,.251)],14800052,[.91,-14,.91,-14,.91,-14,.91,-14])}}if(!o1&&n)for(const a of[-1,1]){const i=t+8.36*a;if(v(i,e,4.64,1.29,.027,.667,9143417),v(i,e+.755,4.54,.37,.5,.124,9790276),n!==2)continue;v(i,e,4.752,1.407,.693,.103,11841447),v(i,e,4.468,1.122,.795,.032,4798765);const s=[.004,.004,.496,.004,.496,.496,.004,.496],m=[4612426,5464897,10333041,11320194],d=[0,1,0],D=[d,d,d,d];for(let U=-2;U<=2;U++){const V=i+.839*U,L=1.49+.117*Math.cos(U*4.41+a);for(const[K,G]of[[.67,.243],[.395,-.472]])z.face("follaje",[c(V-K,.814,e-G),c(V+K,.814,e+G),c(V+K*.913,L,e+G*.94),c(V-K*.913,L+.095,e-G*.94)],m,s,D)}}if(!o1&&n===2)for(let i=-5;i<5;i++)for(let s=0;s<4;s++){const m=t+i*2.34,d=m+2.34,D=s*10.89*.25,U=D+10.89*.25,V=.179+.024*Math.min(1,s*.5),L=.179+.024*Math.min(1,(s+1)*.5),K=m*.29,G=d*.29,a1=D*.29,C=U*.29;if(z.face("paving",[c(m,L,U),c(m,V,D),c(d,V,D),c(d,L,U)],i===-5||i===4||s===3?9408908:12960179,[K,C,K,a1,G,a1,G,C]),i===-5||i===4){const E=i<0?m:d,y=[c(E,.02,D),c(E,V,D),c(E,L,U),c(E,.02,U)];q(i<0?y:y.reverse(),7632242)}s===3&&q([c(m,.02,U),c(m,L,U),c(d,L,U),c(d,.02,U)],7961207)}}if(b===1){if(T){if(O(0,o,r-.217,.293,.286,7698800),n){for(const e of[.58,1.32])v(o*.5,.053,o,.061,r+e,.066,8883073);const t=Math.ceil(o/3.44);for(let e=0;e<t;e++)v(o*e/t,.053,.066,.076,r,1.388,7436401)}}else{const t=Math.max(2,Math.round(o/7.68));if(O(0,o,r-.62,.675,.474,2504257),n){O(0,o,r+.071,.147,.539,J);for(let e=1;e<t;e++)v(e*o/t,.146,.319,.404,.016,r-.651,6383724);if(n===2&&o>16){for(let e=1;e<t*3;e++)if(e%3){const a=e*o/(t*3);q([c(a,.021,.065),c(a,r-.62,.065),c(a+.104,r-.62,.065),c(a+.104,.021,.065)],8426139)}if(f===0||f===3){const e=o*(f===0?.4375:.5),a=Math.min(12.96,o*.245),i=p+3.86;v(e,.871,a,1.842,i,.328,2503483),v(e,1.81,a,.061,i+.221,.069,J);for(const s of[-1,1])v(e+s*a*.41,.272,.504,.641,.014,i-.014,6448484),v(e+s*1.47,.166,.132,.166,.018,i-.018,J),v(e+s*.113,.177,.057,.112,1.043,.953,J);v(e,.109,3.11,.222,i-.853,.149,s1),v(e,.115,.055,.18,.122,i-.981,s1),q([c(e-2.31,i-.016,.998),c(e-2.31,i-.016,1.159),c(e+2.31,i-.016,1.159),c(e+2.31,i-.016,.998)],16508873,[.95,-14,.95,-14,.95,-14,.95,-14])}}}}continue}if(b===3&&o>16){const t=Math.ceil(o/12);for(let e=1;e<t;e++)v(o*e/t,.105,.184,.31,z1,r-z1,J)}if((b===5&&o>6||b===8&&!o1&&o>12)&&(v(.306,.096,.61,.3,p,r-p,i1),b===5&&n&&o>7))for(let t=T+2;t<W;t++)v(o*.5,.17,o,.36,k(t)-.42,.28,12961218);if(n&&o>7&&b===7&&f===p1)for(let t=T+1;t<W;t++)v(o*.5,.48,o*.76,.99,k(t),.2,14012353),v(o*.5,.93,o*.76,.091,k(t)+.19,.81,5464681);o>6&&(b===4||b===0||b===3||n&&o>=12)&&v(o*.5,.054,o,.19,r-.36,.39,b===5?J:s1);const A1=b===0?G1:b===3?J1:b===4?R1:null;if(A1&&A1({T:u,b:z,mats:Y,id:B,ring:h,r:w,i:f,L:o,p:D1,pieza:v,cara:q,bajo:p,alto:r,paso:F,altura:k,desde:T,hasta:W,principal:p1,nivel:n,frentes:j,portal:N1}))continue;const X1=B===755579528&&f===29;if(n<2||T||!X1&&f!==p1||!j.length||o<4.8)continue;const P1=Math.min(9,o*.79),B1=o*.5;v(B1,.81,P1+.31,1.84,p+F*.974,.17,s1),v(B1,1.709,P1+.36,.07,p+F*1.02,.052,J);for(const t of[-1,1])v(B1+t*P1*.43,1.42,.196,.196,p,F*.978,J),v(B1+t*1.05,.071,.101,.117,p,F*.92,s1),v(B1+t*.09,.186,.04,.061,p+1.01,.86,J);v(B1,.042,.064,.093,p,F*.954,s1),v(B1,.37,2.69,.75,p+.086,.083,11973546)}if(!c1)return;if(b===19){if(t1([1050.4,482.5],1,0,5.22,4.2,r,3.95,5529189),t1([1038.2,481.7],1,0,8.8,5.6,r,1.24,8358025),n===2)for(let f=1;f<13;f++)t1([1050.4,480.38],1,0,5.21,.08,r+f*.292,.058,J);return}if(w1){if(l1){if(t1([768,-376.8],1,0,8.15,41.3,r,.62,14078406),n)for(const f of[-393.1,-360.4])t1([768,f],1,0,5.94,6.51,r+.62,.61,10591381)}else if(P){if(t1([1103.8,94.6],1,0,10.3,5.5,r,2.08,12691866),n){t1([1116.6,94.8],1,0,5.3,4.9,r,3.5,13154217),t1([1105.1,94.6],1,0,6.52,3.42,r+3.81,.14,8540728);for(const[f,I]of[[1102.1,93.1],[1108.1,93.1],[1102.1,96.1],[1108.1,96.1]])t1([f,I],1,0,.13,.13,r+2.08,1.58,6641223)}}else if(t1([911.4,76.9],1,0,5.13,5.77,r,.92,5533839),n)for(let f=-2;f<=2;f++)t1([911.4+f,76.9],1,0,.092,5.77,r+.92,.121,J);return}const x1=Y1(w,T1);if(!x1||x1[2]<.5)return;const b1=x1[2],y1=b===4?.55:1.1+$*.133;t1(x1,1,0,b1*1.48,b1*1.04,r,y1,b===5?J:6909555),(b===0||b===3||b===2&&$%3===0)&&(t1(x1,1,0,b1*.88,b1*.69,r+y1,.74,J),t1(x1,1,0,.165,.165,r+y1+.74,3.6+$*.49,5792620))}if(b===19){Z(h.map(([T,W])=>[T>1055&&T<1056?T+.22:1044+(T-1044)*.976,482+(W-482)*.978]),0,1,!1);const w=(T,W,c1,n1)=>[[T,c1],[W,c1],[W,n1],[T,n1]];Z(w(1026.75,1064.6,470.88,492.67),1,14,!1),Z(w(1027.71,1064.1,471.37,491.95),14,16,!1),Z(w(1029.7,1062.66,472.1,491.23),16,18,!1),Z(w(1032.2,1060.82,473,490.7),18,19,!0)}else if(w1)ao(Z,h,X,P);else if(M1)Z(h.map(([w,T])=>[990.6+(w-990.6)*.762,-823.65+(T+823.65)*.886]),0,1,!1),Z(h,1,S,!0);else if(b===1){const w=[[1183.7,-1127.5],[1183.4,-1190.9],[1194.3,-1194.9],[1254.8,-1196.8],[1251.6,-1127.6],[1218,-1126.4]],T=(W,c1)=>w.map(([n1,T1])=>[1218+W*(n1-1218),-1161+c1*(T1+1161)]);Z(w,0,3,!1),Z(T(.966,.889),3,S,!0)}else if(g1)Z(h,0,2,!1),Z([[924.2,-957.8],[951.3,-956.8],[966.7,-947.4],[1005.6,-946.7],[1005.1,-919.8],[923.9,-918.1]],2,15,!0,!0),Z([[1010,-953.6],[1037.8,-953.2],[1034.5,-920.3],[1009.8,-920.4]],2,11,!0);else if(o1)Z(h,0,2,!1),Z([[-1573,-660],[-1559.45,-664.43],[-1549,-632.34],[-1562.5,-627.9]],2,S,!0),Z([[-1565,-678.7],[-1525,-691],[-1521.8,-681.2],[-1561.8,-668.9]],2,S,!0);else if(b===4){let w=0;for(const[T,W,c1]of[[10,1,1],[12,.914,.84],[16,.817,.73],[18,.734,.66],[19,.625,.52]])Z(h.map(([n1,T1])=>[-36+(n1+36)*W,267+(T1-267)*c1]),w,T,T===S),w=T}else B===1559119938?(Z(h,0,13,!1),Z(h.map(([w,T])=>[982+(w-982)*.94,-2447+(T+2445)*.565]),13,S,!0)):Z(h,0,S,!0)}
