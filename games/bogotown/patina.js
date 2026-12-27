export const patinaActiva=new URLSearchParams(globalThis.location?.search).get("texturas")!=="0",fachadasNuevas=new URLSearchParams(globalThis.location?.search).get("fachadas")!=="antes",muros=new Set(["solid","cement","brick","clay","ladrilloVirrey","travertino"]);const e=`
vec3 manchaMuro(vec2 p){return texture2D(campoNubes,p/vec2(23.,31.)).rgb-.5;}
vec3 lluviaMuro(vec2 p){return texture2D(campoNubes,vec2(p.x/3.7,p.y/47.)).rgb-.5;}
// Lectura con nivel expl\xEDcito: se puede saltar por distancia dentro de un if.
vec3 granoMuro(vec2 p,float d){return textureLod(campoNubes,p.yx/1.13,max(0.,log2(d*.11))).rgb-.5;}
`;export const murosGLSL=patinaActiva?`
{
 vec3 nP=abs(inverseTransformDirection(normal,viewMatrix));
 vec2 pP=vec2(nP.x>nP.z?vW.z:vW.x,vW.y);
 vec3 mP=manchaMuro(pP),eP=lluviaMuro(pP),gP=vec3(0.);
 float dP=length(vViewPosition);
 if(dP<70.)gP=granoMuro(pP,max(dP,.1))*(1.-smoothstep(52.,70.,dP));
 float pared=1.-smoothstep(.35,.7,nP.y);
 float sucio=smoothstep(-.02,.38,eP.r+.55*mP.g)*pared;
 outgoingLight*=(1.+(.10+.18*pared)*mP.r+.17*gP.r+.10*gP.b)*(1.-sucio*vec3(.14,.155,.18));
}
`:"",camposMuro=patinaActiva?e:"";const t=patinaActiva?`
 vec2 pP=metros+vec2(serie*7.3,serie*3.1);
 vec3 mP=manchaMuro(pP),eP=lluviaMuro(pP);
 bool ciego=modo>1.5||altura<0.;
`:"",s=patinaActiva?`
 {
  // El agua cae desde la coronaci\xF3n y se seca en los primeros pisos.
  float caida=1.-smoothstep(.0,ciego?2.7:1.3,coronacionU+1.6*eP.b);
  float chorro=smoothstep(-.06,.34,eP.r+.4*mP.g);
  float humedad=(1.-smoothstep(.1,.62,altura+.5*mP.b))*smoothstep(-.3,.3,mP.g);
  float lavado=ciego?.62:.5;
  outgoingLight*=1.+(ciego?.24:.20)*mP.r+.10*eP.g;
  outgoingLight*=1.-lavado*chorro*(.22+.78*caida)*vec3(.40,.43,.47);
  outgoingLight*=1.-humedad*vec3(.24,.23,.27);
 }
`:"",r=patinaActiva?`
   if(q.y<base&&dU.x>-.03){
    float bajoP=1.-smoothstep(.0,.21,base-q.y+.12*eP.b);
    float bordeP=1.-smoothstep(.0,.17,abs(dU.x)+.13*eP.r);
    outgoingLight*=1.-finezaU*bajoP*(.12+.27*bordeP)*vec3(.92,1.,1.1);
   }
`:"";export const hojaGLSL=patinaActiva?`
    float dHoja=length(vViewPosition);
    if(dHoja<65.&&diffuseColor.a>0.&&(vMapUv.x<.5||vMapUv.y>.349)){
      float detalleP=1.-smoothstep(48.,65.,dHoja);
      float nivelP=log2(max(.01,dHoja*.32));
      vec3 hojaP=textureLod(campoNubes,vMapUv*vec2(17.,19.),max(0.,nivelP)).rgb-.5;
      vec3 ramaP=textureLod(campoNubes,vMapUv.yx*5.3,max(0.,nivelP-1.8)).rgb-.5;
      diffuseColor.a=max(0.,diffuseColor.a-detalleP*max(0.,.62*hojaP.r+.42*ramaP.b)*(1.-smoothstep(.55,1.02,diffuseColor.a+.35*ramaP.g)));
      float luzP=1.+1.05*hojaP.r+.55*ramaP.b;
      diffuseColor.rgb*=mix(vec3(1.),luzP*mix(vec3(.88,.98,1.06),vec3(1.16,1.06,.78),clamp(.5+hojaP.g+.6*hojaP.r,0.,1.)),detalleP);
    }
`:"";const c=patinaActiva?`
   {
    float cercaP=1.-smoothstep(.10,.42,pasoH.y);
    float hP=fract(hilada.y);
    float sombraP=franjasU(hP-.945,.045,max(.07,pasoH.y)),filoP=franjasU(hP-.115,.035,max(.07,pasoH.y));
    float quemaP=mP.b;
    float piezaP=fract(colorPieza*9.73);
    materialU*=1.+cercaP*(.17*filoP-.38*sombraP);
    materialU*=1.+(.42*quemaP-.36*step(.86,piezaP+.3*quemaP))*(1.-smoothstep(.25,.84,max(pasoH.x,pasoH.y)));
   }
`:"",l=patinaActiva?`
   if(modo>1.5&&altura>.05&&pisosU<9.&&uso!=2.&&uso!=6.&&uso!=7.&&(serie==1.||serie==4.||serie==6.)){
    vec2 bP=metros*vec2(3.03,4.35);
    bP.x+=.5*mod(floor(bP.y),2.);
    vec2 pasoB=pasoM*vec2(3.03,4.35);
    float mortero=max(franjasU(fract(bP.x)-.03,.03,max(.05,pasoB.x)),franjasU(fract(bP.y)-.045,.045,max(.06,pasoB.y)));
    float piezaB=mix(fract(sin(dot(floor(bP),vec2(12.99,78.23)))*437.58),.5,smoothstep(.25,.84,max(pasoB.x,pasoB.y)));
    vec3 arcilla=mix(vec3(.265,.112,.062),vec3(.42,.205,.118),clamp(piezaB+.7*mP.r,0.,1.));
    arcilla=mix(arcilla,vec3(.29,.272,.245),mortero*.8);
    float marcoB=max(1.-smoothstep(.075-aa.y,.075+aa.y,min(q.y,1.-q.y)),1.-smoothstep(.036,.04+aa.x,costura));
    vec3 pigmentoB=mix(arcilla,vec3(.31,.30,.28)*(.8+.5*vetaU),marcoB);
    outgoingLight*=pigmentoB/max(diffuseColor.rgb*(.42+.58*materialU),vec3(.05));
    visibleU*=.35;
   }
`:"",i=patinaActiva?`
   if(modo>1.5&&altura>.05&&oficina&&!ladrillo&&pisosU>=5.&&max(pasoM.x*.86,pasoM.y*1.62)<.84){
    vec2 lP=metros*vec2(.86,1.62);
    lP.x+=.5*mod(floor(lP.y),2.);
    vec2 pasoL=pasoM*vec2(.86,1.62);
    float piezaL=fract(sin(dot(floor(lP),vec2(12.99,78.23)))*437.58)-.5;
    float verL=1.-smoothstep(.25,.84,max(pasoL.x,pasoL.y));
    float juntaL=max(franjasU(fract(lP.x)-.012,.012,max(.02,pasoL.x)),franjasU(fract(lP.y)-.02,.02,max(.035,pasoL.y)));
    // De lejos cada placa mide pocos p\xEDxeles: el contraste entre piezas se
    // apaga antes que las juntas para que el muro no parezca pixelado.
    float lejosL=1.-smoothstep(.06,.30,max(pasoL.x,pasoL.y));
    outgoingLight*=1.+lejosL*vec3(.17,.18,.22)*piezaL;
    outgoingLight*=1.-.42*juntaL*verL;
   }
`:"",m={campos:t,ladrillo:c,desgaste:s,bloque:l,placas:i,alfeizar:r};export const conPatina=a=>a.replace(/\/\/patina:(\w+)/g,(p,o)=>m[o]);
