import{autoCentro as go}from"./autoCentro.js";import{autoNorte as bo}from"./autoNorte.js";import{autoSur as Uo}from"./autoSur.js";import{fichaAuto as Za,frenteAuto as Zo}from"./frentesAuto.js";import{obraQuince as yo}from"./obraQuince.js";import{clinicaCountry as Mo}from"./clinicaCountry.js";import{frente85 as jo}from"./frentes85.js";import{dibujarLiceo as Jo}from"./revision100.js";import{idEstacion as $o,estacion69 as Po}from"./estacion69.js";import{perfilCorredor as to,relieveFrente as Qo}from"./corredores.js";import{cinemania as zo}from"./detalleNorte.js";import{andino as Ko,unilago as ae,noroccidente as oe,hacienda as Lo,santafe as qo,edificioBonaventto as No}from"./sedes.js";import{torre as ee,torreGenerica as Co,pielTorre as te,aspectoTorre as ne,azoteaTorre as ie}from"./torres.js";import{T as ra,mats as ha,addMat as ce}from"./render.js";import{brillo as se}from"./brillo.js";import{perfilNorte as no,vestirNorte as re}from"./fachadasNorte.js";import{altura as Ta}from"./relieve.js";import{fachadasNuevas as Do,patinaActiva as Ao}from"./patina.js";const le=`
float bandaU(float distancia,float radio,float paso){
 return clamp(min(2.*radio,radio+.5*paso-abs(distancia))/paso,0.,1.);
}
float franjasU(float fase,float radio,float paso){
 // Integral de un pulso de ancho 2*radio en los dos extremos del p\xEDxel.
 float ancho=2.*radio;
 vec2 extremos=fase+radio+vec2(-.5,.5)*paso;
 vec2 area=floor(extremos)*ancho+min(fract(extremos),vec2(ancho));
 float cobertura=clamp((area.y-area.x)/paso,0.,1.);
 return mix(cobertura,ancho,smoothstep(.34,.85,paso));
}
`,fe=`
vec3 ladrilloReal(vec2 m,vec2 paso,vec3 pigmento,float grano,float mancha){
 vec2 h=m*vec2(4.,14.286),w=paso*vec2(4.,14.286);
 h.x+=.5*mod(floor(h.y),2.);
 float a=fract(sin(dot(mod(floor(h),512.),vec2(12.99,78.23)))*437.58),b=fract(a*57.31);
 float ver=1.-smoothstep(.3,.9,max(w.x,w.y));
 // Una de cada diez piezas sale tiz\xF3n: m\xE1s oscura y menos roja.
 float tizon=step(.9,b+.25*mancha);
 vec3 tono=mix(vec3(1.),(.88+.24*a)*mix(vec3(1.06,.97,.88),vec3(.95,1.02,1.1),fract(b*7.1))*mix(vec3(1.),vec3(.68,.71,.78),tizon),ver);
 tono*=(.84+.16*grano)*(1.-.26*ver*franjasU(fract(h.y)-.96,.04,max(.1,w.y)));
 float jx=franjasU(fract(h.x)-.02,.02,max(.05,w.x)),jy=franjasU(fract(h.y)-.07,.07,max(.13,w.y));
 vec3 mortero=vec3(.35,.325,.29)/max(pigmento,vec3(.045));
 return mix(tono*.9,mortero,.62*(jy+jx*(1.-jy)));
}
`,So=typeof Do>"u"||Do,ue=8192,de=`
if(vModulo.y>=0.){
 float pisosU=floor(vModulo.y/512.);
 ${So?"bool nuevaU=pisosU>=16.;if(nuevaU)pisosU-=16.;":"const bool nuevaU=false;"}
 float tipo=floor(mod(vModulo.y,512.)/16.);
 float uso=floor(tipo*.25), acabado=mod(tipo,4.);
 float altura=mod(vModulo.y,16.)-.25;
 float modo=mod(floor(vModulo.x/256.),4.), serie=mod(floor(vModulo.x/1024.),8.);
 float eje=mod(vModulo.x,256.)-128.;
 // En ladera la altura se codifica desde el plano de los pisos,
 // con margen para el muro de contenci\xF3n bajo la planta baja.
 if(vModulo.x>=32768.)altura=2.*altura-12.;
 float nivelU=floor(altura), bahia=floor(eje);
 vec2 q=fract(vec2(eje,altura));
 vec2 pasoU=max(fwidth(vec2(vModulo.x,altura)),vec2(.001));
 vec2 aa=clamp(pasoU*.6,vec2(.00065),vec2(.16));
 vec3 nU=inverseTransformDirection(normal,viewMatrix);
 vec2 metros=vec2(dot(vW.xz,vec2(-nU.z,nU.x)),nuevaU?vW.y:altura*3.12);
 vec2 pasoM=max(fwidth(metros),vec2(.0001));
 float distanciaU=length(vW-cameraPosition);
 vec3 vista=(vW-cameraPosition)/max(distanciaU,.001);
 bool frente=modo<.5;
 bool oficina=uso==2.;
 bool industrial=uso==6.;
 bool vivienda=uso<2.||uso==5.;
 bool tienda=(uso==3.||oficina)&&frente&&nivelU==0.;
 bool puerta=frente&&nivelU==0.&&bahia==0.;
 bool garaje=frente&&nivelU==0.&&(vivienda||industrial)&&bahia==1.&&vModulo.x<16384.;
 bool balcon=uso<2.&&frente&&nivelU>0.&&mod(bahia+12.+acabado,3.)==0.;
 bool ladrillo=(vivienda&&acabado!=3.)||(uso==4.&&acabado<2.)||(uso==3.&&acabado==0.);
 // Oficinas pintadas con pigmento de ladrillo: Allianz, Bavaria y vecinas.
 if(oficina&&acabado==0.&&vColor.r>2.3*vColor.b)ladrillo=true;
 // En las gen\xE9ricas el pigmento decide: lo rojizo es ladrillo y lo dem\xE1s, pa\xF1ete.
 if(nuevaU)ladrillo=!oficina&&!industrial&&vColor.r>2.6*vColor.b;
 bool cinta=(oficina&&serie!=1.)||(uso==4.&&acabado==2.);
 float grupoU=mod(bahia+serie+8.,4.);
 bool torreU=pisosU>=5.;
 bool nucleoU=vivienda&&torreU&&grupoU==0.&&serie!=1.&&!balcon&&nivelU>0.;
 float finezaU=1.-smoothstep(.014,.074,max(aa.x,aa.y));
 float coronacionU=pisosU-altura;
 vec3 materialU;
 // Luz que llega al muro, para las piezas de concreto de otro color.
 vec3 luzMuroU=outgoingLight/max(diffuseColor.rgb,vec3(.03));
 //patina:campos
 if(ladrillo&&nuevaU){
   materialU=ladrilloReal(metros,pasoM,diffuseColor.rgb,texture2D(cementoU,metros*.61).g*5.8,${typeof Ao>"u"||Ao?"mP.b":"0."});
 }else if(ladrillo){
   vec2 tc=metros*vec2(.36,.38);
   if(acabado==1.)materialU=texture2D(arcillaU,tc).rgb*vec3(3.4,5.2,6.1);
   else materialU=texture2D(ladrilloU,tc).rgb*vec3(3.7,5.3,6.5);
   materialU=clamp(materialU*.58+.45,vec3(.35),vec3(1.8));
   materialU=mix(materialU,vec3(dot(materialU,vec3(.3,.56,.14))),.61);
   vec2 hilada=metros*vec2(4.15,12.);
   hilada.x+=.5*mod(floor(hilada.y),2.);
   vec2 pasoH=pasoM*vec2(4.15,12.);
   float juntasX=franjasU(fract(hilada.x)-.0147,.0147,max(.039,pasoH.x));
   float juntasY=franjasU(fract(hilada.y)-.03675,.03675,max(.097,pasoH.y));
   float junta=(juntasY+juntasX*(1.-juntasY))*(1.-smoothstep(.003,.016,aa.y));
   // El tono de cada pieza converge al promedio antes de llegar al subp\xEDxel.
   vec2 hiladaEntera=floor(hilada);
   float colorPieza=fract((hiladaEntera.x+hiladaEntera.y*.321)*(.611+.08*fract(hiladaEntera.y*.73)));
   materialU*=1.+(.244*colorPieza-.122)*(1.-smoothstep(.25,.84,max(pasoH.x,pasoH.y)));
   materialU=mix(materialU,vec3(1.19,1.48,1.62),junta*.63);
 //patina:ladrillo
 }else{
   materialU=texture2D(cementoU,metros*.37).rgb;
   materialU=nuevaU?.80+materialU*.66:.66+materialU*1.36;
 }
 outgoingLight*=materialU*(.61+.39*smoothstep(.03,.51,altura));
 //patina:desgaste
 // Cadenas de amarre y dinteles. Las sombras tambi\xE9n se ven en el LOD
 // intermedio, donde los balcones f\xEDsicos ya no forman parte de la malla.
 if(nuevaU&&nivelU>0.&&coronacionU>.1&&!oficina&&!industrial){
  // Canto de la placa a la vista, en concreto, o dilataci\xF3n del pa\xF1ete.
  float placaN=franjasU(q.y-.036,.036,max(.012,pasoU.y));
  if(mod(serie,4.)<2.)outgoingLight=mix(outgoingLight,luzMuroU*vec3(.36,.345,.315)*(ladrillo?.92:materialU.g),.86*placaN);
  outgoingLight*=1.-(mod(serie,4.)<2.?.34:.22)*franjasU(q.y-(mod(serie,4.)<2.?.988:.012),.012,max(.012,pasoU.y));
 }
 if(nucleoU&&!nuevaU)outgoingLight*=serie<4.?vec3(.67,.64,.62):vec3(.43,.48,.5);
 if(torreU&&vivienda){
  float chapaU=1.-smoothstep(.082,.132,min(q.y,1.-q.y));
  float vueloU=1.-smoothstep(.715,.971,q.y);
  if(serie==2.||serie==6.)outgoingLight*=1.-.18*chapaU;
  if(balcon)outgoingLight*=.69+.31*vueloU;
 }
 if(coronacionU<.36){
  float canal=1.-smoothstep(.008,.204,coronacionU);
  float albardilla=1.-smoothstep(-.043-aa.y,-.04+aa.y,coronacionU);
  outgoingLight*=1.-.48*canal+.35*albardilla;
 }
 if(altura<.22){
   float pie=nuevaU?0.:1.-smoothstep(.135+.018*mod(serie,4.),.147+.018*mod(serie,4.),altura);
   outgoingLight=mix(outgoingLight,outgoingLight*.17+vec3(.065,.063,.058)*(1.-.65*timeOfDay),pie);
 }
 if(nuevaU&&altura<.4){
   // Z\xF3calo: enchape de piedra, o la franja pintada de las casas de barrio.
   float altoN=.15+.045*mod(serie,4.),pieN=1.-smoothstep(altoN-aa.y,altoN+aa.y,altura);
   vec3 zocaloN=ladrillo||serie<3.?luzMuroU*mix(vec3(.17,.165,.155),vec3(.27,.255,.23),step(4.,serie))*(ladrillo?.9:materialU.g):outgoingLight*vec3(.44,.42,.42);
   outgoingLight=mix(outgoingLight,zocaloN,pieN);
 }
 // En una medianera se conservan los pa\xF1os ciegos. Las juntas, el
 // cambio de material al pie y los rastros de humedad dejan leer su escala.
 if(modo>1.5||altura<0.){
   float ladoU=metros.x/(3.45+.19*serie)+.13*serie;
   float costura=min(fract(ladoU),1.-fract(ladoU));
   float placaU=min(q.y,1.-q.y);
   float visibleU=1.-smoothstep(.017,.068,max(aa.x,aa.y));
   float vigaU=1.-smoothstep(.016,.031,placaU);
   float pilarU=1.-smoothstep(.016,.034,costura);
   float vetaU=texture2D(cementoU,vec2(metros.x*.64,metros.y*.082)).g;
 //patina:bloque
 //patina:placas
   outgoingLight*=.86+.27*vetaU+.057*fract(floor(ladoU)*.618+serie);
   outgoingLight*=1.-visibleU*(.16*vigaU+.13*pilarU);
   outgoingLight*=1.-.21*(1.-smoothstep(.0,.16,q.y))*visibleU;
   if(altura<.92)outgoingLight*=mix(vec3(.54,.61,.63),vec3(1.),smoothstep(.66,.68,altura));
   // Los muros de servicio que dan al espacio p\xFAblico llevan respiraderos
   // altos y bajantes. Los locales y medianeras cortas siguen siendo ciegos.
   if(modo>2.5&&altura>0.){
    float apoyo=mod(bahia+serie+2.,3.);
    float grupo=step(.5,apoyo);
    vec2 bordeU=vec2(.31-abs(q.x-.5),.091-abs(q.y-.724));
    vec2 panoU=smoothstep(-aa,aa,bordeU);
    float lumbrera=panoU.x*panoU.y*grupo;
    float celosia=franjasU(28.*q.y-.5,.35,max(.1,28.*pasoU.y));
    vec3 huecoU=vec3(.029,.043,.05)*(.97-.63*timeOfDay);
    outgoingLight=mix(outgoingLight,huecoU+outgoingLight*(.106+.42*celosia*finezaU),lumbrera);
    float gotero=1.-smoothstep(.011-aa.x,.017+aa.x,abs(q.x-.11));
    outgoingLight*=1.-.54*gotero*finezaU*(1.-grupo);
   }
 }
 if(modo<1.5&&altura>=0.){
   float azar=fract(sin(dot(vec2(bahia,nivelU),vec2(12.51,37.22))+tipo*4.37+serie*5.91+1.7)*712.24);
   float margen=oficina?.015:uso==7.?.3:acabado==0.?.18:acabado==1.?.095:.145;
   float base=industrial?.59:uso==7.?.17:acabado==1.?.22:.31;
   float tope=industrial?.8:uso==7.?.89:.806+mod(serie,3.)*.024;
   if(vivienda){
     if(serie==1.||serie==5.)margen+=.063;
     if(serie==6.||serie==3.){margen=.05;base=.24;}
     if(mod(serie,2.)==0.&&mod(bahia+8.,3.)==1.){margen+=.05;base+=.081;}
     if(nivelU==0.)base=max(base,.34);
     if(nivelU>0.&&serie==3.&&q.y<.106)outgoingLight*=.66;
   }
   if(cinta){margen=.012;base=serie==0.||serie==4.?.12:.216;tope=serie==6.?.878:.894;}
   if(!frente){
    margen=max(margen,oficina?.16:.235);base=max(.34,base);
    if(vivienda){
     if(grupoU==2.){margen=torreU?.121:.156;base=.264;tope=.844;}
     if(grupoU==1.&&serie!=5.){margen=.306;base=.547;tope=.799;}
     if(grupoU==3.&&serie<4.){margen=.174;base=.277;tope=.805;}
     if(serie>4.&&grupoU==0.)outgoingLight*=.746;
    }
    if(oficina&&torreU&&serie!=1.){margen=.031;base=.269;tope=.832;}
    // Oficinas de ladrillo: ventana corrida y antepecho macizo a mitades.
    if(oficina&&torreU&&ladrillo){base=.42;tope=.86;}
   }
   if(nucleoU&&nivelU>1.){margen=.296;base=.157;tope=.863;}
   if(oficina&&torreU&&nivelU>0.){
    float entrepiso=1.-smoothstep(base-.064,base,q.y);
    float viga=1.-smoothstep(.017,.112,min(q.y,1.-q.y));
    outgoingLight*=1.-.37*viga;
    if(serie==0.||serie==4.)outgoingLight*=mix(vec3(1.),vec3(.27,.36,.41),entrepiso);
    if(serie==6.&&grupoU==0.)outgoingLight*=vec3(.76,.78,.8);
   }
   if(balcon){base=.038;margen=.092;}
   if(tienda||garaje||puerta){margen=puerta?.145:garaje?.066:.035;base=.044;tope=.806;}
   vec2 dU=vec2(.5-abs(q.x-.5)-margen,min(q.y-base,tope-q.y));
   // Desplazamiento del vidrio detr\xE1s de la mamposter\xEDa al mirar en
   // diagonal. Las ventanas cuyo vidrio est\xE1 hundido en la malla usan 0.
   float angulo=1.-max(0.,dot(nU,-vista));
   float tangente=dot(vista.xz,vec2(-nU.z,nU.x));
   float fondoU=(puerta||mod(vModulo.x,16384.)>=8192.)?0.:(oficina?.021:nuevaU?.062:.049);
   vec2 vidrioU=q+vec2(tangente,vista.y)*fondoU/max(.19,1.-angulo);
   vec2 retiroU=vec2(.5-abs(vidrioU.x-.5)-margen,min(vidrioU.y-base,tope-vidrioU.y));
   vec2 visibleXY=smoothstep(-aa,aa,retiroU);
   float visibleV=min(visibleXY.x,visibleXY.y);
   vec2 borde=smoothstep(-aa,aa,dU);
   float hueco=borde.x*borde.y;
 //patina:alfeizar
   float marca=1.-smoothstep(.0,.022+aa.y,abs(q.y-.925));
   if(cinta||industrial||acabado==3.)outgoingLight*=1.-.29*marca;
   if(uso==4.&&acabado==3.)outgoingLight*=mix(vec3(1.),vec3(.35,.7,.78),step(.86,q.y));
   if(tienda&&q.y>.81)outgoingLight*=vec3(.17,.21,.23);
   outgoingLight*=mix(nuevaU?.78:.46,1.,smoothstep(.0,.04,-min(dU.x,dU.y)));
   float resalte=(1.-smoothstep(.013,.07,aa.x))*step(0.,dU.x+.026);
   if(nuevaU){
    // Alf\xE9izar de concreto, filtrado, y s\xF3lo bajo las ventanas.
    if(!balcon&&!puerta&&!garaje&&!tienda)outgoingLight=mix(outgoingLight,luzMuroU*vec3(.37,.355,.325),resalte*bandaU(q.y-base+.0155,.0155,max(.004,pasoU.y)));
   }else if(!balcon&&q.y<base&&q.y>base-.031)outgoingLight=mix(outgoingLight,vec3(.21,.19,.17)*(1.-.7*timeOfDay),resalte);
   // Dintel fundido sobre los vanos de media familia de fachadas.
   if(nuevaU&&vivienda&&!balcon&&mod(serie,2.)==0.)outgoingLight=mix(outgoingLight,luzMuroU*vec3(.34,.325,.295),.8*resalte*bandaU(q.y-tope-.03,.03,max(.008,pasoU.y)));
   if(q.y>base-.067&&q.y<base-.031)outgoingLight*=1.-resalte*.37;
   // Los pa\xF1os coplanares comparten la normal del vidrio.
   // Las superficies opacas conservan la iluminaci\xF3n de su material.
   if(hueco>.001){
   float solU=clamp(reflectedLight.directDiffuse.g/max(.014,diffuseColor.g),0.,1.);
   vec3 perfilU=(acabado==0.&&vivienda)?vec3(.32,.31,.29):vec3(.027,.035,.041);
   if(nuevaU){float p=mod(serie+acabado,4.);if(oficina)p=1.+step(2.5,p);perfilU=p<1.?vec3(.37,.37,.355):p<2.?vec3(.045,.047,.05):p<3.?(oficina?vec3(.13,.135,.14):vec3(.25,.255,.26)):vec3(.10,.062,.04);}
   vec3 cristal;
   // En las casas las hojas de madera o l\xE1mina dejan un fijo lateral
   // y una sobreluz. S\xF3lo el vidrio consulta el reflejo de la calle.
   bool porton=puerta&&uso==5.&&serie>1.&&serie!=4.&&abs(q.x-.5)<.277&&q.y<.65;
   if(porton){
     vec2 veta=vec2(metros.x*1.26,metros.y*.113);
     float fibra=texture2D(cementoU,veta).r;
     float junta=franjasU((q.y-.13)*10.,.033,max(.046,10.*pasoU.y));
     float luzPuerta=1.-smoothstep(.018-aa.x,.024+aa.x,abs(q.x-.5));
     vec3 chapa=serie==5.?vec3(.043,.054,.061):vec3(.103,.056,.031);
     cristal=chapa*(.62+.91*fibra)*(.61+.49*solU)*(1.-.78*timeOfDay)+outgoingLight*.067;
     cristal*=1.-.61*luzPuerta-.42*finezaU*junta;
     if(q.y<.136||q.y>.63)cristal=perfilU*.41;
   }else if(!garaje){
   vec3 rayoU=reflect(vista,nU);
   if(nuevaU){
    // Ning\xFAn vidrio corriente queda a plomo: cada hoja se inclina y ondula.
    float ondaN=.0035*sin(metros.x*4.7+azar*31.)+.003*sin(metros.y*6.1+azar*17.);
    rayoU=normalize(rayoU+vec3(-nU.z,0.,nU.x)*((azar-.5)*.05+ondaN)+vec3(0.,(fract(azar*9.7)-.5)*.045+ondaN,0.));
   }
   vec3 entorno=reflejarCalle(vW,nU,rayoU);
   float lateralU=angulo*angulo;
   float fresnelU=lateralU*lateralU*angulo;
   float capaU=nuevaU?(oficina?.125:tienda?.085:.055):oficina?.235:tienda?.157:.114;
   float reflejo=mix(capaU+.038*azar,nuevaU?.62:.84,fresnelU)+(nuevaU?.05:.094)*lateralU;
   vec3 tinteU=oficina?vec3(.69,.86,.96):vec3(.82,.92,.97);
   if(nuevaU){
    // Recoger las luces altas: el cielo reflejado no puede brillar m\xE1s que el cielo.
    entorno/=1.+.55*dot(entorno,vec3(.2126,.7152,.0722));
    if(oficina)tinteU=serie<2.?vec3(.86,.78,.68):serie<4.?vec3(.72,.88,.82):vec3(.72,.83,.92);
   }
   vec3 cieloU=min(entorno,vec3(1.6))*tinteU*(.83+.17*solU);
${se.activo?`  // Cada hoja queda girada unas mil\xE9simas: el sol salta de ventana en ventana.
  cieloU=cieloU*(1.+.35*timeOfDay)+directLight.color*destelloVidrio(normalize(rayoU+vec3(nU.z,1.,-nU.x)*(azar-.5)*.022),solEscena)*(nuevaU?.55:1.);`:""}
   float persiana=puerta||tienda?0.:smoothstep(.61,.79,azar)*smoothstep(.95-.62*azar-aa.y,.96-.62*azar+aa.y,q.y);
   float luzU=step(.61,fract(azar*7.4))*prendidas(timeOfDay);
   // Conservar la luminancia media cuando ya no se resuelven las lamas.
   float contraste=1.-smoothstep(.15,.62,pasoM.y*10.);
   float lineas=(1.-smoothstep(.016,.09,aa.y))*(.5+.5*contraste*sin(metros.y*62.8));
   cristal=mix(vec3(.014,.023,.028),vec3(.165,.15,.129)*(.72+lineas*.45),persiana);
   if(nuevaU&&!tienda&&!puerta){
    // De d\xEDa se alcanza a ver el cuarto, y casi toda ventana tiene velo,
    // blackout o cortina de otro color.
    float telaN=fract(azar*13.7);
    vec3 panoN=telaN<.45?vec3(.40,.385,.35):telaN<.7?vec3(.33,.28,.21):telaN<.88||oficina?vec3(.22,.225,.23):vec3(.23,.17,.125);
    cristal=mix(oficina?vec3(.034,.041,.045):vec3(.036,.037,.035),panoN*(oficina?.62:.8)*(1.+.25*lineas),persiana);
    if(vivienda&&nivelU>0.){
     float xN=mix(vidrioU.x,1.-vidrioU.x,step(.5,azar)),anchoN=telaN<.3?2.:.2+.35*fract(azar*3.71);
     float veloN=step(.18,azar)*(1.-smoothstep(anchoN-.012,anchoN+.02,xN));
     float pliegueN=.84+.16*mix(cos(xN*113.),0.,smoothstep(.12,.5,18.*pasoU.x));
     cristal=mix(cristal,panoN*pliegueN*(telaN<.3?.62:.9),veloN*(1.-persiana));
    }
   }else if(vivienda&&nivelU>0.){
    // Las cortinas se recogen hacia un lado y quedan detr\xE1s de la perfiler\xEDa.
    float xTela=mix(vidrioU.x,1.-vidrioU.x,step(.5,azar));
    float anchoTela=.13+.29*fract(azar*3.71);
    float vela=smoothstep(.17,.42,azar)*(1.-smoothstep(anchoTela-.012,anchoTela+.028,xTela));
    float relieve=smoothstep(.09,.55,abs(fract(xTela*18.)-.5));
    float pliegue=.78+.21*mix(relieve,.36,smoothstep(.22,.72,18.*pasoU.x))*finezaU;
    cristal=mix(cristal,vec3(.265,.222,.185)*pliegue,vela*(1.-persiana));
   }else if(oficina&&!tienda){
    float techoU=bandaU(vidrioU.y-.748-.053*vista.y,.020,max(.018,pasoU.y));
    float difusor=techoU*step(.3,azar)*finezaU;
    cristal+=vec3(.198,.205,.202)*difusor;
    cristal*=.74+.4*fract(floor(bahia*.33)*.497+nivelU*.891);
   }
   cristal*=(.82+.46*solU)*(1.-.81*timeOfDay);
   cristal+=vec3(.43,.25,.105)*luzU*(.38+.62*azar)*(.76+.24*lineas);
   if((nivelU<2.&&distanciaU<133.)||(distanciaU<64.&&finezaU>0.)){
     float giroU=tangente/(1.22-angulo);
     // En una vitrina el fondo contin\xFAa detr\xE1s de varios vidrios.
     float ejeSala=tienda?eje*.124+serie*.147:(q.x-.5)*.211+azar;
     vec2 mirada=vec2(clamp(giroU,-1.58,1.58)*.108+ejeSala,.47+(q.y-.36)*.28+vista.y*.12);
     // Cada vano alto comparte el plano de su piso. Conservar vitrinas
     // corridas y puertas, que pueden abarcar m\xE1s de un m\xF3dulo.
     float volumen=(tienda||puerta||industrial)?0.:finezaU*(1.-smoothstep(38.,64.,distanciaU));
     float luzSala=1.;
     if(volumen>0.){
       vec3 pared=salaInterior(vidrioU,vec2(tangente,vista.y)*vec2(.88,1.09)/max(.09,1.-angulo),azar);
       mirada=mix(mirada,pared.xy,volumen);
       luzSala=mix(1.,pared.z,volumen);
     }
     float mip=clamp(log2(max(.5,242.*max(pasoU.x,pasoU.y))),0.,7.);
     vec3 sala=textureLod(map,mirada,mip).rgb*luzSala;
     sala=mix(sala,vec3(dot(sala,vec3(.3,.58,.12))),.44);
     float intensidad=(puerta?.145:tienda?.115+.026*azar:oficina?.047:.081)*(1.-smoothstep(67.,133.,distanciaU));
     if(nivelU>=2.)intensidad*=volumen;
     cristal+=sala*(1.-persiana)*intensidad*(.65+.5*azar+.59*luzU)*(1.+1.25*volumen);
     if(tienda)cristal=mix(cristal,vec3(.33,.34,.33),.5*bandaU(q.y-.374,.011,pasoU.y));
   }
   float dintelU=smoothstep(.0,.143,min(dU.x,tope-q.y));
   cristal*=.56+.44*dintelU;
   cristal=mix(cristal,cieloU*(1.-.26*timeOfDay),reflejo);
   float parteluz=abs(vidrioU.x-.5);
   if(!puerta&&(tienda||oficina||balcon))parteluz=abs(parteluz-.16);
   if(vivienda&&nivelU>0.&&!balcon&&grupoU==2.)parteluz=abs(vidrioU.x-.379);
   if(nucleoU)parteluz=.5;
   if(oficina&&serie==1.)parteluz=abs(vidrioU.x-.5);
   if(uso==7.)parteluz=.5;
   float grosor=puerta?.016:.009;
   vec2 bordes=1.-smoothstep(vec2(grosor)-aa,vec2(grosor)+aa,retiroU);
   vec2 marco=vec2(bandaU(parteluz,grosor,pasoU.x),bandaU(vidrioU.y-(tope-.145),grosor/1.32,pasoU.y));
   vec2 perfiles=max(bordes,marco)*(1.-.8*smoothstep(vec2(.018),vec2(.12),aa));
   float metal=max(perfiles.x,perfiles.y);
   vec3 aluminioU=perfilU*(.77+.41*solU)*(1.-.77*timeOfDay)+outgoingLight*.08;
   cristal=mix(cristal,aluminioU+cieloU*(.018+.051*lateralU),metal);
   if(vivienda&&nivelU==0.&&!garaje&&!puerta&&serie<4.){
     float barrote=franjasU(q.x*12.-.5,.0725,max(.065,12.*pasoU.x));
     cristal=mix(cristal,vec3(.038,.035,.03),barrote*(1.-smoothstep(.002,.016,aa.x)));
   }
   }else{
     float liston=serie>3.?metros.y*8.:metros.x*5.6;
     float pasoListon=serie>3.?pasoM.y*8.:pasoM.x*5.6;
     float canal=(1.-smoothstep(.0,.021,aa.x))*franjasU(fract(liston)-.925,.075,max(.08,pasoListon));
     cristal=(acabado==1.?vec3(.104,.059,.033):vec3(.049,.059,.061))*(1.-.5*timeOfDay);
     cristal=(cristal+outgoingLight*.18)*(1.-.74*canal)*(.59+.41*smoothstep(.04,.17,q.y));
   }
   // Luz indirecta bajo los dinteles y el vuelo de los balcones.
   float sombraU=smoothstep(.01,.135,min(retiroU.x,tope-vidrioU.y));
   cristal*=.65+.35*sombraU;
   if(puerta){
     cristal*=.57+.35*smoothstep(.0,.23,min(dU.x,tope-q.y));
     if(q.y<.129)cristal=perfilU*.53;
   }
   if(balcon&&q.y<.12)outgoingLight*=.62+.38*smoothstep(.015,.12,.12-q.y);
   vec3 cantoU=outgoingLight*(.55+.23*step(.5,q.x));
   outgoingLight=mix(outgoingLight,mix(cantoU,cristal,visibleV),hueco);
   }
   outgoingLight*=.59+.41*smoothstep(.032,.143,altura);
 }
}
${te}
else if(vModulo.y<= -12. && vModulo.y> -13.5){
 // Teja de barro del Liceo. Cada plano orienta las canales aguas abajo.
 vec2 teja=vec2(vModulo.x,(-vModulo.y-12.)*(10./.365));
 vec2 pasoT=max(fwidth(teja),vec2(.0001));
 float canal=.5+.5*cos(6.283185*teja.x);
 float traslapo=franjasU(teja.y,.044,pasoT.y);
 float grano=fract(sin(dot(floor(teja),vec2(17.13,43.7)))*1489.);
 float detalleT=1.-smoothstep(.24,.85,max(pasoT.x,pasoT.y));
 outgoingLight*=.94-.32*traslapo+detalleT*(.34*(canal-.5)+.22*(grano-.5));
}
else if(vModulo.y< -9.5){
 // Rejilla y tapajuntas del cuarto de m\xE1quinas.
 vec2 stA=vec2(vModulo.x,vModulo.y+11.);
 float viseraA=1.-smoothstep(.86,.915,stA.y);
 float rejillaA=step(.22,stA.x)*step(stA.x,.78)*step(.248,stA.y)*step(stA.y,.741);
 outgoingLight*=.61+.39*viseraA-.39*rejillaA;
}
else if(vModulo.y< -7.5){
 float tejaU=fract(vModulo.x),limiteU=1.-smoothstep(.3,.81,fwidth(vModulo.x));
 outgoingLight*=.915+.085*limiteU*sin(tejaU*6.28318);
}
// S\xF3lo las caras del acceso del nivel cercano reciben esta fila de UV.
// Cada ranura se integra sobre la huella del p\xEDxel para evitar centelleos.
else if(vModulo.y>=-5.01&&vModulo.y<=-3.99){
 vec2 p=vec2(vModulo.x,vModulo.y+5.);
 vec2 dp=max(fwidth(p),vec2(.0001));
 if(p.x>3.5){
   // Juntas y goter\xF3n del enchape. Los m\xF3dulos cierran a ambos extremos.
   float junta=franjasU(p.x,.006,dp.x);
   float gotero=bandaU(p.y-.911,.017,dp.y);
   float tono=fract(floor(p.x)*.618);
   outgoingLight*=(.94+.12*tono)*(1.-.56*junta-.51*gotero)*(.71+.29*smoothstep(.01,.46,p.y));
 }else if(p.x>1.5){
   // Acanalado vertical en las dos jambas del zagu\xE1n.
   float ranura=franjasU(p.x*5.,.106,dp.x*5.);
   float canto=franjasU(p.x*5.-.16,.056,dp.x*5.);
   outgoingLight*=.98-.65*ranura+.91*canto;
   outgoingLight+=vec3(.039,.04,.041)*canto*(1.-.61*timeOfDay);
 }else{
   // Portero el\xE9ctrico de 13 a 17 cm, con altavoz, lente y teclado.
   vec2 q=abs(p-vec2(.5,.84))*vec2(.5,1.);
   float fino=1.-smoothstep(.055,.25,dp.x);
   float lente=1.-smoothstep(.047-.37*dp.y,.047+.37*dp.y,length(q));
   float rejilla=franjasU(p.y*45.,.22,dp.y*45.);
   float altavoz=bandaU(p.y-.669,.065,dp.y)*bandaU(p.x-.5,.35,dp.x);
   vec2 teclas=vec2(3.8,8.9);
   float teclado=bandaU(p.y-.285,.224,dp.y)*bandaU(p.x-.5,.393,dp.x)
     *(1.-franjasU((p.x-.5)*teclas.x-.5,.125,dp.x*teclas.x))
     *(1.-franjasU((p.y-.285)*teclas.y,.118,dp.y*teclas.y));
   float led=bandaU(p.x-.5,.19,dp.x)*bandaU(p.y-.554,.012,dp.y);
   outgoingLight*=.82+.22*p.x+.23*teclado-.79*max(altavoz*rejilla,lente);
   outgoingLight+=vec3(.018,.32,.199)*led+vec3(.057,.081,.095)*lente*fino;
 }
}
else if(vModulo.y< -1.5)outgoingLight*=.65+texture2D(cementoU,vW.xz*.24).rgb;
`;export function preparar(){if(ha.urbano)return;const a=ce("urbano","wooden_lounge",{},de,{reflejoU:ha.sonda,ladrilloU:ha.brick.map,arcillaU:ha.clay.map,cementoU:ha.cement.map});a.userData.espejo=a.userData.urbano=!0,a.defines={...a.defines,VIDRIO_URBANO:1};const s=a.onBeforeCompile;a.onBeforeCompile=t=>{s(t),t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",""),t.vertexShader=`varying vec2 vModulo;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vModulo=uv;`),t.fragmentShader=le+fe+`varying vec2 vModulo;
`+t.fragmentShader}}const me=[[10384480,11368792,8804425,12695978],[11699561,9659219,10912370,13355456],[11119528,6382951,13027007,8619392],[10252632,13748663,9146511,12895423],[11238499,9134415,11841439,14737371],[11241841,9790277,11434331,12958901],[9278354,12369333,13814981,9474966],[11112819,13153684,11183512,13484453]],xe=[[9795946,8808026,7238775,10064776],[8939862,8484718,6845050,10064774],[7501692,7827562,5924980,10263959],[9399392,8749171,6385784,9736330],[9664868,9266002,7503224,10787726],[10117197,9334101,8670274,7897216],[7635327,9271135,6582652,10921116],[9270621,8942694,7104362,10457963]],pe=[12221788,11563090,10378310,11827800,9855054,11701353,8410954,12420966],ve=[14472646,14868438,14207140,13219218,11842478,14736850,11118239,11911342,11451072,14071708,14403224,13617338],he=[.56,.74,0,.36,.6,.46,0,.4];function ge(a,s){return So&&!$a.has(a)&&!Pa.has(a)&&!ro.has(a)&&(Math.round(s)<16||typeof Co=="function"&&Co(a))&&a!==704565217&&a!==331177648&&a!==1140360789&&!(typeof no=="function"&&no(a))&&!(typeof to=="function"&&to(a)?.hito)&&!(typeof Za=="function"&&Za(a))}const To=[3.05,3.14,3.54,3.65,3.54,2.94,4.72,4.21],be=[3.45,3.86,3.18,4.15,3.52,3.09,5.32,3.3],Eo=[8860973,1985351,2178646,11235369,3556161,7879985],io=[0,-2,0,-2,0,-2],na=[0,-1,0,-1,0,-1,0,-1],Sa=3159095,Wa=7633529,Ja=12236461,Oo=new Set([1687462590,796570190,705440057,1393267786,788200080,2092582005,742116589,1078847998,1564771979,1876997733,1671919547,187437072,1768127719,2106643848,837423392]),Ue=me.map(a=>a.map(s=>Array.from({length:16},(t,U)=>new ra.Color(s).multiplyScalar(.74+U*.029)))),co=(a,s)=>Math.round(s)>=16||a===704565217||a===331177648||a===1140360789,$a=new Map([[1515339189,[2,11315115,1]],[986306374,[2,8420480,0]],[893183812,[0,7236723,0]],[1879735192,[1,7169123,0]],[1407383443,[2,7696755,1]],[1172759830,[2,12434368,1]],[1881099570,[1,7105394,0]],[266629384,[2,11447731,1]],[2002843989,[1,11315888,0]],[410776696,[0,8748670,0]],[2131910598,[1,8159857,0]],[1992465580,[1,8546151,0]],[1266026359,[0,6706262,0]],[2085387751,[2,11513266,0]],[1353938323,[2,8551292,0]],[1305873997,[2,9004394,0]],[659025687,[2,9143691,0]],[1013282188,[1,5920861,0]],[1820844274,[2,8617344,1]],[1179027839,[2,10657444,0]],[120420242,[1,6771027,0]],[1263241280,[2,7038828,0]],[347641997,[1,7038310,0]],[602841192,[1,10656925,0]],[568555704,[1,7169638,0]],[147564116,[2,11711163,1]],[656472263,[2,7235431,0]],[1096768166,[0,6709345,0]],[48599742,[1,7497056,0]],[1948091810,[2,7826545,0]],[206869833,[2,9406859,0]],[761908817,[2,6117208,0]],[623537536,[1,7958131,0]],[2106830133,[2,7625820,0]],[1523226473,[2,9867410,0]],[1371697611,[0,7564913,0]],[1004380577,[0,9734534,0]],[1482474279,[0,6775656,0]],[1773345105,[0,7433325,0]],[2142941149,[2,7424591,0]],[639309220,[0,7301740,0]],[880364155,[2,6972775,0]],[278742029,[1,9010551,0]],[2092724732,[1,7433325,0]],[63681315,[0,6639447,0]],[239822384,[0,11972270,0]],[653996717,[1,11710132,0]],[2031092557,[2,10590874,0]],[1808493463,[1,9275270,0]],[1747863626,[0,8484725,0]],[1468778677,[1,7170154,0]],[206677306,[1,7633011,0]],[62924537,[1,8222327,0]],[359584359,[0,6051417,0]],[577064873,[0,6841188,0]],[2051671937,[2,8025980,0]],[79903484,[2,5987935,0]],[1166627302,[0,6906984,0]],[1832522256,[2,6836052,0]],[1301543024,[0,9143947,0]],[29967181,[1,11512492,0]],[2043887097,[0,6578017,0]],[337623532,[2,12696768,0]],[233702304,[2,6117725,0]],[715137667,[1,10920615,0]],[1363643099,[0,10261136,0]],[874759838,[0,6312537,0]],[482274149,[0,10130840,0]],[1546959366,[1,12368838,0]],[1567419414,[1,6841189,0]],[1589572063,[1,11643824,0]],[1622120490,[1,7433325,0]],[206875306,[0,9998738,0]],[272432096,[1,11841203,0]],[1752992431,[1,6906726,0]],[931028077,[0,6246491,0]],[169258306,[2,7301737,0]],[1880657390,[0,5986137,0]],[1490340657,[0,6643810,0]],[2122456437,[2,7761518,0]],[303527428,[1,7425360,0]],[15016204,[1,7891045,0]],[1871602450,[1,7498862,0]],[1947812939,[0,8286315,0]],[606547402,[0,6182744,0]],[1584545294,[1,7038570,0]],[1794815629,[2,6314847,0]],[362796275,[0,11380394,0]],[973300166,[2,9340814,0]],[506869701,[0,8355451,0]],[1967117248,[2,12697278,1]],[1844581708,[1,7893880,0]],[1732939058,[2,7497063,0]],[1550344326,[2,6446431,0]],[765407885,[2,7500156,0]],[262041418,[1,10525601,0]]]),Pa=new Map([[54616444,[1,5724762,0]],[54610181,[1,10057330,0]],[54605954,[1,10122097,0]],[54605952,[1,9662574,0]],[54597533,[1,10055532,0]],[54597862,[1,9924462,0]],[54598117,[1,8937309,0]],[54617816,[1,9266002,0]],[54616930,[1,9266002,0]],[54598112,[1,8946566,0]],[54618125,[1,9266002,0]],[177919271,[1,11643302,0]],[752153979,[1,6249312,0]]]);export function entrepiso(a,s){return To[s===2&&Oo.has(a)?1:s]}export function aspectoEdificio(a,s,t=0){const U=s===2&&Oo.has(a)?1:s,n=Math.imul(a|0,2654435761)>>>0,b=$a.get(a)??Pa.get(a),p=b?b[0]:n>>>30,e=n>>>20&7,L=b?.[2]&&e===1?2:e,d=co(a,t)?ne(a,U):null,f=ge(a,t),B=Math.imul(a^1540483477,2246822507)>>>0,S=(B>>>8&1023)<he[U]*1024,X=S?pe:ve,W=d?.tinte!==void 0?new ra.Color(d.tinte):f&&U!==2&&U!==6?new ra.Color(X[(B>>>18)%X.length]).multiplyScalar(.84+(n>>>12&15)*.018):Ue[U][p][n>>>12&15],H=d?ie:b?b[1]:xe[U][p],Y=f&&U!==2&&U!==6?S:d?[6,7,8,11].includes(d.tipo):(U<=1||U===5)&&p!==3||U===4&&p<2||U===3&&p===0;return{uso:U,semilla:n,estilo:p,serie:L,color:W,azotea:H,ladrillo:Y,generico:f}}const so=[.76,-14,.76,-14,.76,-14,.76,-14],wo=na.slice(0,6),ro=new Set([1207644048,676873370,1901016592,1479487751]),ye=[0,-5,0,-4,1,-4,1,-5],Me=[2,-5,2,-4,3,-4,3,-5],lo=[4,-5,4,-4,0,-4,0,-5];function je(a,s,t,U,n,b,p,e,L,d){if(p===5&&e<4&&s.length===4){const l=((d<0?0:d)+(e&1))%4,h=s[l],y=s[(l+1)%4],m=s[(l+2)%4],M=s[(l+3)%4],ea=(ca,la)=>Math.hypot(ca[0]-la[0],ca[1]-la[1]),Na=(ca,la,fa)=>(la[0]-ca[0])*(fa[1]-ca[1])-(la[1]-ca[1])*(fa[0]-ca[0]),ga=ea(h,y),ja=ea(y,m),ta=ea(m,M);if(ga>3&&ga<19&&ja>3&&ja<31&&ta>ga*.67&&ta<ga*1.51&&Na(h,y,m)>1&&Na(y,m,M)>1&&Na(m,M,h)>1&&Na(M,h,y)>1){const ca=[h[0],t,h[1]],la=[y[0],t,y[1]],fa=[m[0],t,m[1]],La=[M[0],t,M[1]],sa=t+Math.min(1.46,.31+.082*Math.min(ga,ta)),Ma=[(h[0]+y[0])*.5,sa,(h[1]+y[1])*.5],Ba=[(M[0]+m[0])*.5,sa,(M[1]+m[1])*.5],Oa=e===0?6446680:e===1?8935497:e===2?7030336:9589822,Ua=Math.round(ja/.193);a.face("urbano",[ca,Ma,la],U,io),a.face("urbano",[fa,Ba,La],U,io),a.face("urbano",[ca,La,Ba,Ma],Oa,[0,-9,Ua,-9,Ua,-8,0,-8]),a.face("urbano",[Ma,Ba,fa,la],Oa,[0,-8,Ua,-8,Ua,-9,0,-9]);return}}const f=ra.ShapeUtils.triangulateShape(s.map(([l,h])=>new ra.Vector2(l,h)),[]),B=L&&(b>=9||L===2&&b>=5&&e!==4);let S=0,X,W,H,Y;for(const[l,h,y]of f){const m=s[l],M=s[h],ea=s[y],Na=M[0]-m[0],ga=M[1]-m[1],ja=Math.abs(Na*(ea[1]-m[1])-ga*(ea[0]-m[0]));if(ja<1e-5||(a.face("urbano",[[ea[0],t,ea[1]],[M[0],t,M[1]],[m[0],t,m[1]]],n,io),!B))continue;const ta=Math.hypot(M[0]-ea[0],M[1]-ea[1]),ca=Math.hypot(ea[0]-m[0],ea[1]-m[1]),la=Math.hypot(Na,ga),fa=ta+ca+la;ja/fa<=S||(S=ja/fa,X=(m[0]*ta+M[0]*ca+ea[0]*la)/fa,W=(m[1]*ta+M[1]*ca+ea[1]*la)/fa,H=Na/la,Y=ga/la)}if(S<1.12)return;const N=Math.min(S,p===2?7.4:4.7),aa=.72*N,Q=.58*N,G=t+.718+.197*(e%3)+Math.min(1.49,N*.24),I=(l,h,y)=>[X+l*H+h*Y,y,W+l*Y-h*H],O=I(-aa,Q,G),x=I(aa,Q,G),g=I(aa,-Q,G),z=I(-aa,-Q,G),R=[O,x,g,z],D=p===2?5660778:e%2?9012091:10591379;for(let l=0;l<4;l++){const h=R[l],y=R[(l+1)%4];a.face("urbano",[[h[0],t,h[2]],h,y,[y[0],t,y[2]]],D,[0,-11,0,-10,1,-10,1,-11])}a.face("urbano",[z,g,x,O],6185571,na)}const ze=new Set([25500050,84659995,141620804,146556583,227105222,239906388,289871753,351931429,355879870,361750222,450555801,452021716,516122786,522888770,605215017,667797153,708169225,711974785,712873031,727706331,731305988,732879757,784951722,800899119,812421505,814947440,824843906,826015652,870184153,941650350,999218773,1033896048,1052459804,1087394541,1088897175,1163207867,1246855456,1272561135,1312978599,1326633414,1347323515,1348448346,1360947749,1363913662,1394978603,1411061571,1412076294,1420856478,1429087948,1444294287,1446482453,1574780185,1652291195,1800521611,1815056044,1831007461,1844206666,1846838131,1881490053,1890284366,1959893521,2050967278,2062427860]),ko=new WeakMap,Xa=42,Le=new Uint8Array(128),Bo=(a,s)=>Math.floor(a/Xa)+Math.floor(s/Xa)*4096;function fo(a,s,t,U,n,b,p,e){const L=Math.floor((U-e)/Xa),d=Math.floor((b+e)/Xa),f=Math.floor((n-e)/Xa),B=Math.floor((p+e)/Xa);for(let S=f;S<=B;S++)for(let X=L;X<=d;X++){const W=X+S*4096;let H=a.get(W);H||(H={lotes:[],vias:[],bordes:[],arboles:[]},a.set(W,H)),H[s].push(t)}}function Io(a,s,t=!1){let U=1/0,n=-1/0,b=1/0,p=-1/0;for(let e=0;e<s.length;e++){const L=s[e][0],d=s[e][1];U=Math.min(U,L),n=Math.max(n,L),b=Math.min(b,d),p=Math.max(p,d)}fo(a,"lotes",{a:U,c:b,e:n,h:p,r:s,acceso:t},U,b,n,p,13)}function Ro(a,s){let t=ko.get(a);if(t)return t;t=new Map;for(const n of s[1])Io(t,n[3]);for(const n of s[3])fo(t,"arboles",n,n[0],n[1],n[0],n[1],12);const U=(n,b,p)=>{for(let e=1;e<n.length;e++){const L=n[e-1][0],d=n[e-1][1],f=n[e][0],B=n[e][1],S=f-L,X=B-d,W=Math.sqrt(S*S+X*X);W<.01||fo(t,b,{a:L,h:d,u:S/W,v:X/W,l:W,w:p},Math.min(L,f),Math.min(d,B),Math.max(L,f),Math.max(d,B),13+p)}};for(const n of s[0])U(n[3],"vias",n[0]*.01);for(const n of s[2])n[0]===7&&U(n[1],"vias",1.3);for(const n of s[4])U(n,"bordes",2.55);if(s[1].some(n=>n[0]===597275023))for(const n of s[2])n[0]===6&&U(n[1],"bordes",.812);return ko.set(a,t),t}function qe(a,s,t){const[U,n]=a[s],[b,p]=a[(s+1)%a.length],e=b-U,L=p-n,d=Math.sqrt(e*e+L*L);if(d<3.11)return 1;const f=(U+b)*.5,B=(n+p)*.5,S=e/d,X=L/d,W=Math.min(d*.344,7.86),H=7.66,Y=t.get(Bo(f,B));if(!Y)return 1;let N=2;for(const aa of Y.lotes){if(aa.acceso||aa.a>f+12||aa.c>B+12||aa.e<f-12||aa.h<B-12)continue;const Q=aa.r;let G=(Q[0][0]-f)*S+(Q[0][1]-B)*X,I=(Q[0][0]-f)*X-(Q[0][1]-B)*S;for(let O=0;O<Q.length;O++){const x=Q[(O+1)%Q.length],g=x[0]-f,z=x[1]-B,R=g*S+z*X,D=g*X-z*S;if((a!==Q||s!==O)&&Math.max(R,G)>-W&&Math.min(R,G)<W&&Math.max(I,D)>-.129&&Math.min(I,D)<H){const l=R-G,h=Math.abs(l)<.001?0:Math.max(0,(-W*Math.sign(l)-G)/l),y=Math.abs(l)<.001?1:Math.min(1,(W*Math.sign(l)-G)/l),m=I+(D-I)*h,M=I+(D-I)*y;if(Math.max(m,M)>-.129&&Math.min(m,M)<H){if(Math.min(m,M)<.54&&Math.max(m,M)>-.129&&a!==Q)return 0;N=1}}G=R,I=D}}return N}function Ne(a,s,t,U,n){const b=a.length,[p,e]=a[s],[L,d]=a[(s+1)%b],f=(L-p)/t,B=(d-e)/t,S=(I,O,x)=>{const g=Math.sqrt(I*I+O*O),z=(I*B-O*f)/(g-x*(I*f+O*B));return Number.isFinite(z)?Math.min(1.31,Math.max(-1.31,z))*U:0},X=(s+b-1)%b,W=(s+1)%b,[H,Y]=a[X],[N,aa]=a[(s+2)%b],Q=n[X]===3?S(H-p,Y-e,1):0,G=n[W]===3?S(N-L,aa-d,-1):0;return[Q,t-G]}function Xo(a,s,t,U,n,b,p,e,L){const d=p-.213,f=d+.219,[B,S]=Ne(t,n,b,e,U),X=s(B,d,e),W=s(S,d,e);a.face("urbano",[X,s(B,f,e),s(S,f,e),W],L,na),a.face("urbano",[s(0,d,0),X,W,s(b,d,0)],L,na)}function Ce(a,s,t,U,n){if(t<8.9||n%3===1)return;const b=U-.213,p=n%2?t-.316:.194,e=p+.119;a.face("urbano",[s(p,.097,.1),s(p,b,.1),s(e,b,.1),s(e,.097,.1)],4408129,na);const L=n%2?e:p,d=n%2?.1:0;a.face("urbano",[s(L,.097,d),s(L,b,d),s(L,b,.1-d),s(L,.097,.1-d)],6052952,na)}function Ho(a,s,t,U,n,b,p,e,L=!1){if(!a||!s||t>-107&&t<176&&U>-243&&U<18)return;let d=8.8,f,B;const S=Ro(s,a),X=S.get(Bo(t,U));if(!X)return;for(const x of X.bordes){if(L!==x.w<1)continue;const g=n*x.u+b*x.v;if(g<.76)continue;const z=b*x.u-n*x.v,R=((U-x.h)*x.u-(t-x.a)*x.v-x.w)/g;if(R<-.37||R>=d)continue;const D=(t-x.a)*x.u+(U-x.h)*x.v+R*z;D<0||D>x.l||(d=R,f=z/g,B=Math.min(D,x.l-D)*g)}if(f===void 0||d<.79||B<p||d-p*Math.abs(f)<.38)return;for(const[x,g]of X.arboles){const z=n*(x-t)+b*(g-U);if(Math.abs(z)>p+.85)continue;const R=b*(x-t)-n*(g-U);if(R>-.85&&R<d+z*f+.85*Math.hypot(1,f))return}const W=t+b*d*.5,H=U-n*d*.5,Y=1.3+Math.hypot(p,d*.5+p*Math.abs(f));for(const x of X.vias){const g=W-x.a,z=H-x.h,R=Math.min(x.l,Math.max(0,g*x.u+z*x.v));if((g-R*x.u)**2+(z-R*x.v)**2<(Y-1.3+x.w)**2)return}for(const x of X.lotes){if(x.a>W+Y||x.c>H+Y||x.e<W-Y||x.h<H-Y)continue;const g=x.r;let z=!1,R,D;for(let l=-1;l<g.length;l++){const[h,y]=g[l<0?g.length-1:l],m=n*(h-t)+b*(y-U),M=b*(h-t)-n*(y-U);if(R!==void 0&&(m>0!=R>0&&M+(D-M)*m/(m-R)>d*.5&&(z=!z),Math.max(M,D)>.001&&Math.min(m,R)<p&&Math.max(m,R)>-p&&Math.min(M-m*f,D-R*f)<d))return;R=m,D=M}if(z)return}const N=[t-n*p,U-b*p],aa=[t+n*p,U+b*p];Io(S,[N,aa,[aa[0]+b*(d+p*f),aa[1]-n*(d+p*f)],[N[0]+b*(d-p*f),N[1]-n*(d-p*f)]],!0),L||(s.accesos??=[]).push([t,U,n,b,p,d,f,e]);const Q=Math.ceil(d/(t>880?1.48:4.15)),G=(x,g,z)=>[t+n*x+b*(d+x*f)*g,z,U+b*x-n*(d+x*f)*g],I=e?10334149:12571882,O=L?-.066:.043;for(let x=0;x<Q;x++){const g=x/Q,z=(x+1)/Q,R=G(-p,g,.223+O*g),D=G(p,g,.223+O*g),l=G(-p,z,.223+O*z),h=G(p,z,.223+O*z);s.face("paving",[l,R,D,h],I,[0,d*z/3,0,d*g/3,2*p/3,d*g/3,2*p/3,d*z/3]),s.face("paving",[G(-p,g,.018),R,l,G(-p,z,.018)],8556965),s.face("paving",[G(p,z,.018),h,D,G(p,g,.018)],8556965)}}function Wo(a,s,t,U){const n=s[0],b=s[2],p=t[0]-n,e=t[2]-b,L=n>1070?5.61:n>640?9.12:12.62,d=Math.ceil(U/L);if(d<=1)return;const f=Ta(n,b),B=Ta(n+p,b+e)-f;let S=0;for(let W=1;W<d;W++){const H=W/d;S=Math.max(S,f+H*B-Ta(n+H*p,b+H*e))}if(S<(n>1070?.098:.189))return;const X=-S-(n>640?.59:.38);X>s[1]-.02||a.face("urbano",[[n,X,b],s,t,[t[0],X,t[2]]],5590857,na)}function De(a,{pieza:s,panel:t,cornisa:U,L:n,n:b,entrada:p,inicio:e,ancho:L,paso:d,plantas:f,alto:B,dintel:S,franjas:X,id:W}){if(n<4.5||!b||a.hito)return;const H=Math.imul(W,1540483477)>>>24,Y=[2503739,4277059,6049603,3160123][H%4],N=[13879219,12038051,11047550,13749700][(H>>3)%4],aa=[8672052,6177844,11302992][H%3],Q=["torre","cristal","bandas"].includes(a.tipo),G=(I,O,x,g,z,R,D=0)=>s(I,O,x,g,z,R,D,!0);if(!X.length&&e>=0&&L>1.34){const I=Math.min(4.6,L*.94,2*Math.min(p,n-p)-.04),O=Q?1.52:1.04+.11*(H%3);G(p,S+.184,I,.124,O,Y);for(let g=0;g<5;g++)G(p,S+.11,I*.94,.035,O*(g+1)/5,aa,O*(g+.1)/5);for(const g of[-1,1]){const z=p+g*L*.403;G(z,1.97,.135,.37,.439,Y,.11),t(z-.044,z+.044,1.87,2.07,.445,16772543)}const x=p-L*.403;G(x,1.354,.17,.3,.4,5593435,.14),t(x-.062,x+.062,1.36,1.466,.404,1384996);for(let g=-1;g<=1;g++)t(x-.048,x+.048,1.287+g*.025,1.297+g*.025,.405,12040367)}if(!(f<2))if(Q){const I=Math.min(12,b);for(let O=0;O<I;O++){const x=(O+.5)*n/I;s(x,(B+d)*.5,.059,B-d-.44,.197,Y)}for(let O=1;O<f;O++){const x=.16+O*d;U(.09,n-.09,x+.34,.074,.39,Y),(O+H)%3===0&&U(.09,n-.09,x+d*.78,.084,.66,N)}G(n/2,B-.12,n,.16,.64,N)}else{const I=Math.max(1,Math.ceil(b/5)),O=H%I;for(let x=O;x<b;x+=I){const g=(x+.5)*L,z=L*.76;if(a.detalle==="balcones"&&(g<5||g>n-5))continue;const R=(x+H)%3===0;for(let D=1;D<f;D++){const l=.16+D*d;if(G(g,l+.55,z,.106,.29,N),R)s(g-z*.46,l+d*.53,.085,d*.68,.24,Y),s(g+z*.46,l+d*.53,.085,d*.68,.24,Y),U(g-z*.5,g+z*.5,l+d*.85,.12,.32,N);else if((D+x+H)%3===0){G(g,l+.81,z*.76,.39,.49,aa,.18);for(let h=-2;h<=2;h++){const y=.19+(D+h+H)%4*.065;s(g+h*z*.14,l+1+y*.5,z*.158,y,.42,[5334583,7241285,4085302][(h+2+D)%3],.18,!0)}}}}if(f>=3){const x=H&1?.24:n-.24;s(x,(B+d)/2,.086,B-d-.13,.39,Y,.24);for(let g=1;g<f;g+=2)G(x,.16+g*d+.22,.157,.051,.42,Y)}}}export function edificios(a,s,t,U=[],n,b,p=!1){preparar();for(const[e,L,d,f,B]of s){if(f.length<3)continue;if(e>=54597533&&e<=54618125){const q=Jo(a,e,L,f,t,ra,p&&s.length===1);if(q===!0)continue;if(q)return q}const S=p&&s.length===1,X=typeof Mo=="function"&&Mo(ra,ha,a,e,t,f,S)||typeof yo=="function"&&yo(ra,ha,a,e,t,f,S)||typeof Uo=="function"&&Uo(ra,ha,a,e,t,f,S)||typeof bo=="function"&&bo(ra,ha,a,e,t,f,S)||typeof go=="function"&&go(ra,ha,a,e,t,f,S)||typeof jo=="function"&&jo(ra,ha,a,e,t,S);if(X===!0)continue;if(X)return X;if(e===$o){Po(a,t);continue}if(e===147818341&&typeof zo=="function"&&zo(ra,ha,a,e,f,t))continue;const W=typeof Lo=="function"&&Lo(ra,ha,a,e,L,f,t,B,S);if(W===!0)continue;if(W)return W;if(typeof qo=="function"&&qo(ra,ha,a,e,L,f,t)||typeof No=="function"&&No(a,e,f,t))continue;const H=oe?.(ra,ha,a,e,L,f,t,S);if(H===!0)continue;if(H)return H;if(e===290958839||e===1021602355||e===1371193890||e===1906796595){const F=(e===290958839||e===1021602355?Ko:ae)(ra,ha,a,e,f,t,p&&s.length===1);if(F)return F;continue}const Y=aspectoEdificio(e,d,L),{uso:N,semilla:aa,azotea:Q}=Y,G=$a.has(e)||Pa.has(e)||ro.has(e)||co(e,L),I=G?null:to(e),O=G?null:no(e),x=typeof Za=="function"&&!G&&!I?.hito&&!O?Za(e):null,g=I?.hito,z=g?I:O,R=z?new ra.Color(z.color).multiplyScalar(z.intensidad):Y.color,D=z?.acabado??Y.estilo,l=z?.piel===2&&Y.serie===1?4:Y.serie,h=Math.max(1,Math.min(127,Math.round(L))),y=To[N];if(co(e,h)){ee(ra,a,e,h,N,f,B,t,R,l,ha,Y.generico);continue}const m=.16,M=m+y*h+.27,ea=h*512+(Y.generico?ue:0)+((z?.piel??N)*4+D)*16+.25,Na=ea+(M-m)/y,ga=t===2?-.361:t?-.638:-1.456,ja=ea-Math.min(.219,(.019-ga)/y);let ta=-1,ca=0;for(const q of B){const[F,P]=f[q],[ba,ma]=f[(q+1)%f.length],j=(ba-F)**2+(ma-P)**2;j>ca&&(ta=q,ca=j)}je(a,f,M,R,Q,h,N,l,t,ta);const la=t===2&&n&&b?Ro(b,n):null,fa=la&&ta===-1&&h>1&&N!==6,La=t===2?f.length<=128?Le:new Uint8Array(f.length):null;if(La)for(let q=0;q<f.length;q++){const[F,P]=f[q],[ba,ma]=f[(q+1)%f.length],j=(ba-F)**2+(ma-P)**2;if(j>=4.41&&B.includes(q)){La[q]=3;continue}const wa=la&&j>12.25?qe(f,q,la):1;La[q]=wa===2&&j>44.89&&h>1?3:wa,!(!fa||j<17.6||j<=ca||wa!==2)&&(ta=q,ca=j)}fa&&ta>=0&&(ze.has(e)?(La[ta]=0,ta=-1):e===1261788210||e===1018919777||e===729207836?ta=-1:La[ta]=3);const sa=N===2&&h>=4,Ma=D===2?Sa:Ja,Ba=sa?.314:N===5?.37:.14+.047*(l%4);let Oa,Ua;if(t===2&&f[0][0]>850){let q=1/0,F=-1/0;for(const[P,ba]of f){const ma=Ta(P,ba);q=Math.min(q,ma),F=Math.max(F,ma)}F-q>1.87&&(Oa=(q+F)*.5,Ua=Math.max(3.4,Math.min(L*2.9,F-q+1.4)))}for(let q=0;q<f.length;q++){const[F,P]=f[q],[ba,ma]=f[(q+1)%f.length],j=Math.hypot(ba-F,ma-P);if(j<.001)continue;const wa=(B.includes(q)||fa&&q===ta)&&j>=2.1,oa=Math.max(1,Math.min(110,Math.round(j/(z?.modulo??be[N]*(.84+.046*l))))),xa=q!==ta?-2:oa<=2?0:Math.floor(oa*(aa&1024?.61:.33)),Go=j>=4.8&&((q+D)%3||h>=5&&j>9.4)||h>=5&&N<=1&&j>2.84&&q%3!==0,Ga=La?La[q]:1,uo=sa&&Ga===3&&!wa&&j>10&&(fa||B.includes((q+1)%f.length)),Vo=wa||uo?0:Ga===0?2:Go||Ga>=2?1:j>8.8&&N!==7?3:2,Ha=fa||e===597275023&&q===51,Ia=(Ha?16384:0)+l*1024+Vo*256+128-xa,Qa=Ia+oa,Va=x?.caras.includes(q);if(Va&&Zo(a,t,x.tipo,F,P,(ba-F)/j,(ma-P)/j,j,h,y,M),t<2||!wa){if(Ua){const i=j>20?-6.92:-2.68,c=Ia+32768,o=Qa+32768,u=Ta(F,P)-Oa,v=Ta(ba,ma)-Oa,C=Math.max(0,1-(M-m)/Ua),w=V=>ea+6+(M-m+V*C)*.5/y,_=V=>ea+Math.max(0,6+(V+i-m)*.5/y);a.face("urbano",[[F,i,P],[F,M,P],[ba,M,ma],[ba,i,ma]],R,[c,_(u),c,w(u),o,w(v),o,_(v)])}else{const i=[F,ga,P],c=[ba,ga,ma];a.face("urbano",[i,[F,M,P],[ba,M,ma],c],R,[Ia,ja,Ia,Na,Qa,Na,Qa,ja]),j>(t?5.61:13.2)&&(t||F>640)&&Wo(a,i,c,j)}if(Ga===3&&!Va){const i=(ba-F)/j,c=(ma-P)/j,o=(u,v,C)=>[F+i*u+c*C,v,P+c*u-i*C];if(Xo(a,o,f,La,q,j,M,Ba,Ma),Ce(a,o,j,M,l),uo&&!Ua){const u=m+y*.816,v=o(0,u,.281),C=o(j,u,.281);a.face("urbano",[v,o(0,u+.349,.281),o(j,u+.349,.281),C],Sa,na),a.face("urbano",[o(0,u,0),v,C,o(j,u,0)],Sa,na)}}continue}const Ca=(ba-F)/j,Da=(ma-P)/j,A=j/oa,Z=(xa+.5)*A,mo=Ua?Ta(F,P):0,Yo=Ua?(Ta(ba,ma)-mo)/j:0,r=(i,c,o)=>{const u=F+Ca*i+Da*o,v=P+Da*i-Ca*o;if(Ua&&c>m+.43&&c<m+Ua){const C=Ta(u,v),w=mo+i*Yo-C,_=Math.min(.77,w/Math.max(.5,Ua+Oa-C))*(Ua+m-c);c+=Math.max(-.58*(c-m),_)}return[u,c===m?.019:c,v]},Ea=[];for(const[i,c,o,u]of U){if(Math.abs((i-F)*Da-(c-P)*Ca)>.74||Math.cos(o)*Ca+Math.sin(o)*Da<.98)continue;const v=(i-F)*Ca+(c-P)*Da;v>-.2&&v<j+.2&&Ea.push([v,u])}const Ya=(i,c)=>Ea.some(([o,u])=>Math.abs(i-o)<(u+c)*.5+.05),ua=xa>=0?-Math.min(.84,A*.246,.49+.095*(l%4)):0,ya=(i,c,o,u,v=0,C=!1)=>{if(c-i<.001)return;const w=Ia+(C?8192:0),_=w+i/A,V=w+c/A,k=o===m?ja:ea+(o-m)/y,E=ea+(u-m)/y,T=r(i,o,v),J=r(c,o,v);o===m&&(T[1]=J[1]=ga),a.face("urbano",[T,r(i,u,v),r(c,u,v),J],R,[_,k,_,E,V,E,V,k]),o===m&&c-i>5.61&&Wo(a,T,J,c-i)},Ka=xa>=0&&h>1&&oa<=7&&(N<2||N===5),qa=Ka?m+y:M;if(Ka){const i=qa+y,c=R.clone().multiplyScalar(.57);for(let o=0;o<oa;o++){const u=o-xa,v=o*A,C=v+A;if(N!==5&&(u+12+D)%3===0){ya(v,C,qa,i);continue}let w=[.18,.095,.145,.145][D],_=D===1?.22:.31;(l===1||l===5)&&(w+=.063),(l===6||l===3)&&(w=.05,_=.24),l%2===0&&(u+8)%3===1&&(w+=.05,_+=.081);const V=v+w*A,k=C-w*A,E=qa+_*y,T=qa+(.806+l%3*.024)*y,J=-.167;ya(v,C,qa,E),ya(v,C,T,i),ya(v,V,E,T),ya(k,C,E,T),ya(V,k,E,T,J,!0),a.face("urbano",[r(V,E,0),r(V,T,0),r(V,T,J),r(V,E,J)],c,na),a.face("urbano",[r(k,E,J),r(k,T,J),r(k,T,0),r(k,E,0)],c,na),a.face("urbano",[r(V,T,J),r(V,T,0),r(k,T,0),r(k,T,J)],Sa,na),a.face("urbano",[r(V,E,.082),r(V,E,J),r(k,E,J),r(k,E,.082)],Ja,na)}ya(0,j,i,M)}if(Ea.length){const i=Math.min(m+y,qa);qa>i+.01&&ya(0,j,i,qa);for(let c=0;c<oa;c++){const o=c*A;if(!Ya(o+A/2,A-.06)){ya(o,o+A,m,i);continue}const u=Ia+c+512,v=u+1,C=ea+(i-m)/y;a.face("urbano",[r(o,ga,0),r(o,i,0),r(o+A,i,0),r(o+A,ga,0)],R,[u,ja,u,C,v,C,v,ja])}}else if(xa<0)ya(0,j,m,qa);else{const i=Z-A*.355,c=Z+A*.355,o=m+y*.806,u=Math.min(m+y,qa);ya(0,i,m,u),ya(c,j,m,u),ya(i,c,o,u),ya(i,c,m,o,ua),qa>u+.01&&ya(0,j,u,qa),a.face("urbano",[r(i,m,0),r(i,o,0),r(i,o,ua),r(i,m,ua)],Wa,na),a.face("urbano",[r(c,m,ua),r(c,o,ua),r(c,o,0),r(c,m,0)],Wa,na),a.face("urbano",[r(i,o,ua),r(i,o,0),r(c,o,0),r(c,o,ua)],Ja,na)}const ia=(i,c,o=na)=>a.face("urbano",i,c,o),pa=(i,c,o,u,v,C,w=na)=>ia([r(i,o,v),r(i,u,v),r(c,u,v),r(c,o,v)],C,w),Aa=(i,c,o,u,v,C)=>{pa(i,c,o,o+u,v,C),ia([r(i,o,0),r(i,o,v),r(c,o,v),r(c,o,0)],C)},da=(i,c,o,u,v,C,w=0,_=!1,V=na)=>{const k=i-o*.5,E=i+o*.5,T=c-u*.5,J=c+u*.5,$=r(k,T,v),va=r(k,J,v),za=r(E,J,v),Ra=r(E,T,v),ka=r(k,T,w),po=r(k,J,w),vo=r(E,J,w),ho=r(E,T,w);ia([$,va,za,Ra],C,V),ia([ka,po,va,$],C),ia([Ra,za,vo,ho],C),_&&(ia([va,po,vo,za],C),ia([ka,$,Ra,ho],C))},K=m+.806*y,_a=N===3||N===2,_o=g&&h>1&&["franjas","balcones","aletas"].includes(I.detalle),ao=O&&(q===(O.frente<0?ta:O.frente)||e===1155321583&&(q===3||q===7||q===11)||e===759592110&&(q===4||q===6)||e===1850989635&&q===8||e===265130075&&q===5||e===1332542490&&j>6),xo=!Va&&I&&q===I.frente&&(g||!ao)&&(!Ea.length||_o);xo&&Qo(I,{id:e,cara:ia,punto:r,pieza:da,panel:pa,cornisa:Aa,L:j,n:oa,paso:y,plantas:h,alto:M,entrada:Z,estilo:D,serie:l,acceso:xa>=0});const Fa=!ro.has(e);if(Xo(a,r,f,La,q,j,M,Ba,Ma),!Ea.length&&xa>=0){!fa&&(N<2||N===5)&&e!==469596227&&e!==1494699634&&e!==828664263&&(Ho(n,b,F+Ca*Z,P+Da*Z,Ca,Da,Math.min(1.19,A*.374),!1,Ha),!Ha&&xa+1<oa&&Ho(n,b,F+Ca*(Z+A),P+Da*(Z+A),Ca,Da,Math.min(1.85,A*.425),!0));const i=D===1?5717552:Sa,c=A*.71,o=Z-c*.5,u=o+c,v=h>=5&&l%2===0,C=v?.29:.143,w=v?.36:.191,_=F+Ca*Z,V=P+Da*Z,k=!fa&&N<=2&&h>=5&&c>=2.08&&V>-335&&V<58&&_>652&&_<1158+Math.max(0,-V-55)*.186,E=Math.min(sa?.98:.891,c*.38);for(const $ of[-1,1])if(da(Z+$*(c*.5+C*.33),(K+.064)*.5,C,K-.064,w,i,0,!1,Fa?Me:na),da(Z+$*.09,1.39,.032,.56,ua+.071,Wa,ua),k){const va=Z+E*$,za=K-.409,Ra=sa?5266274:D===1?7887169:3883074;da(va,(za+.378)*.5,.057,za-.378,ua+.064,Ra,ua);const ka=Z+E*$*.5;pa(ka-E*.452,ka+E*.452,.389,.558,ua+.034,Ra),pa(ka-E*.452,ka+E*.452,1.218,1.267,ua+.021,11251370),pa(va-.016,va+.016,za-.39,za-.098,ua+.071,16770226,so)}const T=sa?1.29:_a?.94:h>2?.72+.08*(l%4):.47,J=v?.28:.16;if(da(Z,K+.061,c+2*J,.144,T,i,0,!0),pa(o-J,u+J,K+.083,K+.123,T+.018,Ma),ia([r(Z-.47,K-.019,.143),r(Z-.47,K-.019,.284),r(Z+.47,K-.019,.284),r(Z+.47,K-.019,.143)],16770226,so),ia([r(Z-.62,.383,.194),r(Z-.62,.383,ua+.064),r(Z+.62,.383,ua+.064),r(Z+.62,.383,.194)],3157802),pa(o,u,K-.455,K-.403,ua+.052,i),da(Z,.198,c+.142,.358,.396,9867914,ua,!0),Fa){const $=u+C*.33,va=v?.087:.065;pa($-va,$+va,1.382,1.713,w+.016,Sa),pa($-va+.008,$+va-.008,1.392,1.703,w+.024,9212049,ye)}else{const $=u+(v?.333:.21);pa($-.079,$+.079,1.406,1.695,.052,Sa),pa($-.054,$+.054,1.597,1.67,.059,10002079)}}const Fo=l%2?6840150:5461077,oo=(i,c)=>{if(c-i<=.18)return;const o=_a?.271:.493+.045*(l%3);lo[4]=lo[6]=4+Math.max(1,Math.round((c-i)/(sa?1.29:.862))),pa(i,c,.011,o,.074,Fo,Fa?lo:na),ia([r(i,o,.074),r(i,o,0),r(c,o,0),r(c,o,.074)],8551798)};if(xa<0?oo(0,j):(oo(0,Z-A*.38),oo(Z+A*(!Ha&&(N<2||N===5||N===6)?1.48:.38),j)),q===ta&&($a.has(e)||Pa.has(e))){const i=sa&&l!==1||N===4&&D===2,c=[5068376,5723992,7238770,3621705][l%4];if(!Ea.length&&A>2.28){const o=sa?1.29:_a?.94:h>2?.72+.08*(l%4):.47;for(const u of[-1,1]){const v=Z+u*A*.283;da(v,K+.29,.047,.336,.08,c,0,!0);const C=K+.134,w=C+.29,_=o*.85;for(const E of[-.019,.019]){const T=[r(v+E,w,.054),r(v+E,w+.04,.054),r(v+E,C+.04,_),r(v+E,C,_)];ia(E>0?T:T.reverse(),c)}const V=v-.081,k=v+.081;ia([r(V,K-.015,_-.14),r(V,K-.015,_),r(k,K-.015,_),r(k,K-.015,_-.14)],16770482,so)}}if(i){const o=m+y+.05;if(h>1){for(let u=1;u<oa;u++)l%3===0&&u%2||sa&&oa>4&&(u===1||u===oa-1)||da(u*A,(o+M)*.5,.064,M-o,.104,c);for(let u=1;u<h;u++){const v=m+y*(u+(l===0||l===4?.12:.216));Aa(.045,j-.045,v-.077,.075,.117,c)}}}else if(N===3&&h>1){for(let o=1;o<h;o++){const u=m+y*o;da(j*.5,u+.14,j-.08,.16,.25,c,0,!0),pa(.04,j-.04,u+.167,u+.202,.26,Wa)}for(let o=1;o<oa;o+=2){const u=m+y+.24;da(o*A,(u+M)*.5,.091,M-u,.138,c)}}else if(N<2||N===5)for(let o=0;o<oa;o++){const u=o-xa,v=(o+.5)*A;if(N!==5&&(u+12+D)%3===0){const k=A*(l%2?.858:.947),E=.626+.099*(l%4);for(let T=1;T<Math.min(h,10);T++){const J=m+y*(T+.038)+1.046;da(v,J,k+.045,.058,E+.002,c,E-.077,!0)}continue}let w=[.18,.095,.145,.145][D],_=D===1?.22:.31;(l===1||l===5)&&(w+=.063),(l===6||l===3)&&(w=.05,_=.24),l%2===0&&(u+8)%3===1&&(w+=.05,_+=.081);const V=Math.min(A-.05,A*(1-2*w)+.138);if(!(h>=5&&(u+l+8)%4===0&&l!==1))for(let k=Ka?2:1;k<Math.min(h,7);k++)da(v,m+y*(k+_)-.045,V,.086,.122,D===1?12695978:10066842,0,!0)}}if(Va)continue;const eo=ao&&O.eje?O:I?.eje&&q===I.frente?I:null;if(eo&&Fa&&(eo.eje!==7||P>=-2950&&P<=2780)&&De(eo,{pieza:da,panel:pa,cornisa:Aa,L:j,n:oa,entrada:Z,inicio:xa,ancho:A,paso:y,plantas:h,alto:M,dintel:K,franjas:Ea,id:e}),!xo){if(ao){re(O,{id:e,cara:ia,punto:r,pieza:da,panel:pa,cornisa:Aa,L:j,n:oa,paso:y,plantas:h,alto:M,entrada:Z,acceso:xa>=0,locales:Ea.length});continue}if(h>2&&l%3===0)for(let i=1;i<oa;i+=2)da(i*A,(M+m+y)*.5,sa?.29:.16,M-m-y,.171,l===0?Sa:Ja);if(_a){const i=Eo[(aa>>>9)%Eo.length];if(Aa(0,j,K+.143,.384,sa?.344:.173,sa||l%2===0?Sa:i),sa&&l!==1){const c=l===2||l===6?1:3;for(let o=2;o<h;o+=c)Aa(0,j,m+y*o-.181,.122,.345,Ma);if(oa>4)for(const o of[1,oa-1])da(o*A+.14,(M+m+y)*.5,.225,M-m-y,.43,Ma)}for(let c=0;c<oa;c++){const o=(c+.5)*A;if(!sa&&c!==xa&&l!==4&&l!==1&&!Ya(o,A)){const u=o-A*.448,v=o+A*.448,C=K+.089,w=C-.308,_=.589+.095*(l%3),V=r(u,C,0),k=r(v,C,0),E=r(v,w,_),T=r(u,w,_);ia([T,V,k,E],i),ia([E,k,V,T],i),pa(u,v,w-.128,w,_,i),ia([r(u,w-.128,0),V,T],i,wo),ia([r(v,w-.128,0),E,k],i,wo)}c>0&&!Ya(c*A,.12)&&da(c*A,(.033+K)*.5,sa?.264:.126,K-.033,sa?.311:.187,Wa)}}else if(N<=1||N===5){if(h>1&&(l%2||h<3)&&Aa(0,j,m+y-.09,.132,.186,Ma),(l===2||l===6)&&h>2)for(let i=1;i<Math.min(h,10);i++)Aa(0,j,m+y*i-.074,.15,.202,Ma);!Ha&&xa>=0&&xa+1<oa&&!Ya(Z+A,A)&&Aa(Z+A*.538,Z+A*1.462,K,.17,.21,D===1?5717552:Sa);for(let i=0;i<oa;i++){if((i-xa+12+D)%3!==0||N===5)continue;const c=(i+.5)*A,o=A*(l%2?.858:.947),u=c-o*.5,v=c+o*.5,C=.626+.099*(l%4),w=C-.042,_=Math.max(2,Math.round(o/1.196)),V=D===1?6120030:5531499,k=Y.generico?1024:0;for(let E=1;E<Math.min(h,10);E++){const T=m+y*(E+.038),J=T+1.026;Aa(u,v,T-.154,.154,C,Ma),pa(u,v,T,J,w,V,[k,-7,k,-6,k+_,-6,k+_,-7]);for(const[$,va,za]of[[u,0,w],[v,w,0]])ia([r($,T,va),r($,J,va),r($,J,za),r($,T,za)],V,[k,-7,k,-6,k+1,-6,k+1,-7]),ia([r($,T-.154,va),r($,T,va),r($,T,za),r($,T-.154,za)],Ma)}}}else if(N===7||N===4)for(let i=1;i<oa;i++)da(i*A,(M+.029)*.5,.232,M-.029,.196,Ma)}}}}
