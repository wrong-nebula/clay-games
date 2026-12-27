import{a as e,i as t,n}from"./math-CNYu5XaC.js";import{s as r}from"./timeOfDay-eLtk7O2G.js";import{b as i,r as a,x as o}from"./night-Bn8TCJQg.js";import{d as s,f as c,n as l,o as u,r as d,s as f,t as p}from"./exposure-DjIb99VE.js";import"./sail-shifts-h8goTPjl.js";import{t as m}from"./weatherMenu-DdMf2muY.js";import{a as h,i as g,n as _,t as v,u as y}from"./water-spectrum-OysKleic.js";import{a as b}from"./state-D2_S4_-2.js";import{t as x}from"./rng-CjMInbdP.js";var S=4096,C=25;function w(e,t,n,r){let i=w.tmp?.length===e.length?w.tmp:w.tmp=new Float32Array(e.length);for(let[a,o,s,c]of[[e,i,1,n],[i,t,n,1]])for(let e=0;e<n;e++){let t=e*c,i=0;for(let e=-r;e<=r;e++)i+=a[t+Math.min(n-1,Math.max(0,e))*s];for(let e=0;e<n;e++)o[t+e*s]=i/(2*r+1),i+=a[t+Math.min(n-1,e+r+1)*s]-a[t+Math.max(0,e-r)*s]}return t}var T=(()=>{let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}return{floatView:t,uint32View:n,baseTable:r,shiftTable:i}})();function E(e){e=Math.min(65504,Math.max(-65504,e)),T.floatView[0]=e;let t=T.uint32View[0],n=t>>23&511;return T.baseTable[n]+((t&8388607)>>T.shiftTable[n])}function D(e,t){return e.at(t),{t,adv:e.advection(t),seed:e.seed,dayMs:e.dayMs,day:!!e.day,base:{...e.base},gust:{...e.gust},shift:{...e.shift},first:e.first?{...e.first}:null,...Object.fromEntries(e.modifiers.map(t=>[t.key,e[t.key]?{...e[t.key]}:null])),lv:e.lv?JSON.parse(JSON.stringify(e.lv)):null,shifts:e.shifts?JSON.parse(JSON.stringify(e.shifts.o)):null,sailShifts:e.sailShifts?e.sailShifts.state():null,pattern:!!e.pattern}}function O(e,t,n,r,i=k()){let a=e.toTexture(256,S,t,n,r);for(let e=0;e<a.length;e++)i.wind[e]=E(a[e]);for(let e=0;e<i.speed.length;e++)i.speed[e]=Math.hypot(a[2*e],a[2*e+1]);w(i.speed,i.meanF,256,C);for(let e=0;e<i.mean.length;e++)i.mean[e]=E(i.meanF[e]);return i}function k(){let e=65536;return{wind:new Uint16Array(e*2),mean:new Uint16Array(e),speed:new Float32Array(e),meanF:new Float32Array(e)}}var A=({headless:e=!1,filmui:t=!1}={})=>!e&&t!==!0;function j({field:e,live:t=!1,makeWorker:n=null,terrain:r=null,seed:i=1}={}){let a=65536,o=k(),s=new Uint16Array(a*4),c=[NaN,NaN],l=!1,u=0,d=-1/0,f=0,p=null,m=!1,h=null,g=0,_=0,v=1,y=0,b=0,x=[0,0],C=[[NaN,NaN],[NaN,NaN]],w={w:1,slot:0,prev:1,off:[0,0],fills:0},T=e=>b>0&&e>=y?Math.min(1,(e-y)/b):1,E=(e,t)=>!(f>0)||Math.abs(e-c[0])>512||Math.abs(t-c[1])>512,A=(e,t,n,r)=>{let i=E(n,r),a=v;v=1-v,x[v]=t,C[v][0]=n,C[v][1]=r;let o=t-x[a];y=e,b=i||!(o>0)||o>8?0:o,c[0]=n,c[1]=r,f++,l=!0},j=(e,t)=>{for(let n=0;n<a;n++)s[4*n]=e[2*n],s[4*n+1]=e[2*n+1],s[4*n+2]=t[n]},M=(t,n,r)=>{O(e,t,n,r,o),j(o.wind,o.mean),A(t,t,n,r)},N=e=>p.postMessage({type:`return`,wind:e.wind,mean:e.mean},[e.wind.buffer,e.mean.buffer]);if(t&&n){try{p=n()}catch{p=null}p&&(p.onmessage=({data:e})=>{m=!1,e.error?console.warn(`wind worker:`,e.error):(h&&N(h),h=e,h.t=_)},p.postMessage({type:`init`,seed:i,H:r?.heightScale??null}),r?.onSlot?.(({k:e,grid:t,codes:n})=>p.postMessage({type:`slot`,k:e,grid:{x0:t.x0,z0:t.z0,step:t.step,w:t.w,h:t.h,variant:t.variant??null},codes:n})))}return{get centre(){return c},get fills(){return f},get packed(){return s},get slot(){return v},update(t,n,r){u++;let i=Math.round(n/512)*512,a=Math.round(r/512)*512;t<y&&(b=0);let o=T(t)>=.999;if(p){if(h&&(o||E(h.cx,h.cz))){let e=h;h=null,j(e.wind,e.mean),A(t,e.t,e.cx,e.cz),N(e)}m||(m=!0,_=t,p.postMessage({type:`req`,key:++g,state:D(e,t),cx:i,cz:a}))}else(E(i,a)||o&&u-d>=30)&&(M(t,i,a),d=u);return l},upload(e,t){return l?(e.writeBuffer(Array.isArray(t)?t[v]:t,0,s.buffer,0,s.byteLength),l=!1,!0):!1},blend(e){w.w=f<2?1:T(e),w.slot=v,w.prev=1-v,w.fills=f;let t=S/256,n=C[1-v];return w.off[0]=Number.isFinite(n[0])?Math.round((c[0]-n[0])/t):0,w.off[1]=Number.isFinite(n[1])?Math.round((c[1]-n[1])/t):0,w},stop(){p?.terminate?.(),p=null}}}var M=.28,N=-.36,ee=Object.freeze({...m,clear:N,rate:.065,stormDeck:!0});function te({flag:e=null,card:t=null,explicit:n=!1,storm:r=!1}={}){return e===`fair`||e===`clear`||e===`wave`?e:t===`fair`||t===`clear`||t===`wave`?t:n||r?`fair`:`clear`}var ne=Object.freeze({coverage:M,type:.35,base:700,thickness:900,density:.04}),re=Object.freeze({edge:.35}),P=Object.freeze({desktop:[2048,512],phone:[1024,256],phonePx:6e5,layers:3,cycleFrames:60,steps:64,lightSteps:3,maxDistance:3e4,shapeM:5e3,detailM:700,weatherM:24e3,noise:64,weather:256,driftMul:1.5,cutM:100,jumpM:1e3,detailFadeM:[24,60],detailFar:.6}),ie=e=>e<P.phonePx?P.phone:P.desktop;function ae({rows:e,cycleFrames:t=P.cycleFrames,layers:n=P.layers}={}){if(!(e>0)||n<3)throw Error(`key schedule: rows > 0 and 3 layers`);let r=Math.ceil(e/t),i={cur:0,prev:0,next:1,row:0,fade:1,cycles:0,perFrame:r,rows:e},a={layer:1,row0:0,rows:0,swapped:!1,cur:0,prev:0,fade:1},o=()=>{i.prev=i.cur,i.cur=i.next,i.next=[0,1,2].find(e=>e!==i.cur&&e!==i.prev),i.row=0,i.cycles++};return{get state(){return i},step(t=!1){return a.layer=i.next,a.swapped=!1,t?(a.row0=0,a.rows=e,o(),i.prev=i.cur,a.swapped=!0):(a.row0=i.row,a.rows=Math.min(r,e-i.row),i.row+=a.rows,i.row>=e&&(o(),a.swapped=!0)),a.cur=i.cur,a.prev=i.prev,a.fade=i.row/e,i.fade=a.fade,a}}}function oe(e,t,n,r=P.driftMul){let i=t*Math.PI/180;return[-Math.sin(i)*e*r*n,Math.cos(i)*e*r*n]}var se=Object.freeze({sun:1.4,sky:10,chroma:.5,dayDeg:[-2,10]}),ce=Object.freeze({sun:1.85,sky:7.7,chroma:1.05,dayDeg:[-2,10]}),le=se.sun/ce.sun,F=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},ue=Object.freeze({deg:[10,3,-.5,-2.5],soften:.42,sun:2,sky:.5,chroma:1.5}),de=(e,t=ue)=>(1-F(t.deg[1],t.deg[0],e))*F(t.deg[3],t.deg[2],e);function fe(e,t=ce,n=ue){let i=Math.min(1,r(e)/6/(d(6,e)/s(e)/u())),a=F(t.dayDeg[0],t.dayDeg[1],e),o=c(e),f=de(e,n);return[Math.min(t.sun,(1+a*(t.sun*i-1))*(1+f*(n.sun-1))),Math.max(1+a*(t.sky*i-1),1+o*(l.cloudSky-1))*(1+f*(n.sky-1)),(1+a*(t.chroma-1))*(1+f*(n.chroma-1)),f*n.soften]}var pe=Object.freeze({deg:[11,5,-6.5,-9],cover:[.02,.24],drift:2.5,lakeKm:1.897,alto:Object.freeze({km:4.6,tileM:[64e3,6e3,2100,900],mix:[.45,.35,.2],cells:[.36,.74,.35],depthW:.45,warpM:[3e4,900],tau:5,lo:.46,hi:.96}),cirrus:Object.freeze({km:8.2,tileM:[6e4,26e3],fineM:[2e4,6e3],breakM:3500,streak:[.42,.78],warpM:[7e4,3500],turn:.5,tau:.4,lo:.52,hi:.92}),gap:Object.freeze({tint:[.58,.7,1],mu:[.02,.35]}),open:Object.freeze({mu:[.03,.08],field:.07,cells:.09,depth:.6}),edgePow:1.1,sun:.035,last:[.06,.012],arch:[.03,.009,.014],body:1.7,bodyTint:[.7,.79,.97],coreDim:.72,bodyOut:2,litCover:2,litPow:1.6,away:.5,awayTint:[2,1,.8],awaySoft:.6,afterK:.3,rim:Object.freeze({m:260,km:12,k:.8,floor:.1,away:.3,after:.3,afterMirror:.5,at:[1,2.5],gain:1.3,cone:.35}),thin:[2,2.3],edgeWarm:[1.12,.94,.6],hue:Object.freeze({mu:[.06,.02,0,-.025],col:[[2.3,.85,.02],[2.4,.66,0],[2.5,.5,.02],[1.9,.6,.9]]}),fwd:[1,4],farKm:170,px:.0012,mirrorPx:60,mirrorEdge:.12,mirrorK:.15});function me(e,t,n=!1,r=pe){return n?0:(1-F(r.deg[1],r.deg[0],e))*F(r.deg[3],r.deg[2],e)*F(r.cover[0],r.cover[1],t)}function he(e,n=1){let r=new Float32Array(e*e*4),i=new Float32Array(e*e);for(let a=0;a<4;a++){i.fill(0);for(let r=0,o=.5;r<5;r++,o*=.5){let s=4<<r,c=new Float32Array(s*s),l=new Float32Array(e),u=new Int32Array(e);for(let e=0;e<s;e++)for(let t=0;t<s;t++)c[e*s+t]=we(t,e,7,n*32+a*8+r);for(let t=0;t<e;t++){let n=t/e*s;u[t]=Math.floor(n),l[t]=Ee(n-u[t])}for(let n=0;n<e;n++){let r=u[n]*s,a=Te(u[n]+1,s)*s,d=l[n];for(let f=0;f<e;f++){let p=u[f],m=Te(p+1,s);i[n*e+f]+=o*t(t(c[r+p],c[r+m],l[f]),t(c[a+p],c[a+m],l[f]),d)}}}let o=1/0,s=-1/0;for(let e=0;e<i.length;e++)o=Math.min(o,i[e]),s=Math.max(s,i[e]);for(let e=0;e<i.length;e++)r[e*4+a]=(i[e]-o)/(s-o)}return r}var ge=new Float32Array(1),_e=new Uint32Array(ge.buffer);function ve(e){ge[0]=e;let t=_e[0],n=(t>>23&255)-112;return n<=0?0:t>>16&32768|n<<10|t>>13&1023}function ye(e,t,n,r){let i=new Uint16Array(n*r*4);for(let a=0;a<r;a++)for(let r=0;r<n;r++){let o=(a%t*t+r%t)*4,s=(a*n+r)*4;for(let t=0;t<4;t++)i[s+t]=ve(e[o+t])}return i}function be(e,t){let n=t>>1,r=new Float32Array(n*n*4);for(let i=0;i<n;i++)for(let a=0;a<n;a++)for(let o=0;o<4;o++){let s=(2*i*t+2*a)*4+o;r[(i*n+a)*4+o]=.25*(e[s]+e[s+4]+e[s+t*4]+e[s+t*4+4])}return r}function xe(e,{cur:t=0,prev:n=0,fade:r=1,on:i=1,deck:a=ne,drift:o=[0,0],t:s=0,row0:c=0,layer:l=0,weather:u=null,seed:d=1,night:f=0,match:p=[1,1,1,0],air:m=null,near:h=0,high:g=0,cubic:_=!1}){let v=u??Se;return e[0]=t,e[1]=n,e[2]=r,e[3]=i,e[4]=a.coverage,e[5]=a.type,e[6]=m?m.baseM:a.base,e[7]=m?m.thickM:a.thickness,e[8]=o[0],e[9]=o[1],e[10]=s,e[11]=c,e[12]=v.cell[0],e[13]=v.cell[1],e[14]=Math.max(v.cell[2],1),e[15]=v.on?v.cover:0,e[16]=v.on?v.slab:0,e[17]=v.on?v.shade:0,e[18]=a.density,e[19]=l,e[20]=d,e[21]=f,e[22]=0,e[23]=i?g:0,e[24]=p[0],e[25]=p[1],e[26]=p[2],e[27]=p[3]??0,e[28]=v.on&&v.dir?v.dir[0]:0,e[29]=v.on&&v.dir?v.dir[1]:0,e[30]=m?h:0,e[31]=v.on?v.tall:0,e[32]=+!!m,e[33]=m?m.cx:0,e[34]=m?m.cz:0,e[35]=m?m.weight:0,e[36]=m&&_?1:0,e[37]=m&&v.on?v.shelfDrop??0:0,e[38]=0,e[39]=0,e}var Se=b(),Ce=e=>e>>>0;function we(e,t,n,r){let i=Ce(Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,2147483647)+Math.imul(r,1442695041));return i=Ce(Math.imul(i^i>>>13,1274126177)),Ce(i^i>>>16)/4294967296}var Te=(e,t)=>(e%t+t)%t,Ee=e=>e*e*e*(e*(e*6-15)+10),De=Object.freeze({shape:[.73,.92],detail:[.2,.75],weather:[-.4,.37]}),I=Object.freeze({cellM:500,lattice:125,minH:15,landMin:13,cycleS:[1500,2100],lifeS:[300,1200],fadeS:60,gapS:120,birthS:120,pFire:[.35,.5],wPeak:3,ziLo:500,ziHi:1400,ceilM:1100,ceilFadeM:150,minDepthM:300,trigger:[9.75,11.25],dusk:[16.5,20],windBreak:{from:7,to:13,cut:.6},lean:{max:.5,atMs:8},releaseDrift:.8,pin:{lifeS:900,w:[4,5],elevDeg:[3,15],zi:900,max:4,floorQ:.2},cover:{rock:1,alpine:.9,open:.7,forest:.55,snow:.2,steep:1,openSteep:.12,openH:60},snowMsl:3e3,northDrop:300,treelineMsl:2900,lakeMsl:1897.89,noonElevDeg:73.8,memoMax:4096,pool:16}),Oe=[.14,.25,.36,.47,.58,.69,.8],ke=[[1.5352,2.5826,-.0113,-.195],[1.5265,3.6054,-.0176,-.1265],[1.4866,4.8356,-.032,-.0818],[1.2042,7.7904,.0848,-.0445],[.8816,13.972,.3404,-.0216],[.7067,23.994,.5689,-.0099],[.6189,42.7965,.7157,-.0033]];function Ae(t,n=I){return e(n.trigger[0],n.trigger[1],t)*(1-e(n.dusk[0],n.dusk[1],t))}var je=(e,t,n=I)=>e.k*Math.max(0,e.nx*t.x+e.ny*t.y+e.nz*t.z)/Math.sin(n.noonElevDeg*Math.PI/180);function Me(t,n,r=I){return t.kind===`launch`||t.kind===`anchor`?t.zi:t.zi*e(t.born-r.fadeS,t.born+r.birthS,n)}function Ne(t,n,r,i,a=I.cellM*I.cellM){let o=r-t.sy;if(!(o>0)||!(t.wStar>0))return 0;let s=o/t.zi;if(s>=1||o>t.zTop||o<t.zRel)return 0;let c=t.cx+t.leanX*o,l=t.cz+t.leanZ*o,u=Math.hypot(n-c,i-l),d=Math.max(s,t.floorQ??0),f=Math.cbrt(d),p=t.wStar*f*(1-1.1*d),m=t.width>1?1+(t.width-1)*e(100,350,o):1;a*=m*m;let h=m*Math.max(10,.102*f*(1-.25*d)*t.zi),g=h<600?h*(.0011*h+.14):.8*h,_=d>.5&&d<=.9?2.5*(d-.5):0,v=Math.PI*h*h,y=Math.min(0,-(v*p*(1-_))/(a-v)),b=u/h;if(b>2.2)return y;let x=3*p*(h*h*h-h*h*g)/(h*h*h-g*g*g),S=g/h,C=0;for(;C<6&&S>=.5*(Oe[C]+Oe[C+1]);)C++;let[w,T,E,D]=ke[C],O=Math.max(0,1/(1+(w*Math.abs(b+E))**+T)+D*b),k=u>g&&b<2?Math.PI/6*Math.sin(Math.PI*b):0,A=x*O+Math.min(0,_*k)*p,j=u<=g?A:A*(1-y/x)+y;return j>0&&t.ceil!=null?j*(1-e(t.ceil-I.ceilFadeM,t.ceil,r)):j}function Pe(e,t,n,r){let i=Math.imul(e|0,668265261)^Math.imul(t|0,374761393)^Math.imul(n|0,2654435761)^Math.imul(r|0,2246822507);return i=Math.imul(i^i>>>15,739982445),i=Math.imul(i^i>>>12,695872825),(i^i>>>15)>>>0}function Fe({seed:t=1,height:r,anchors:i=[],T:a=I}){let o=new Map,s={cells:0,memoHits:0,visited:0},c=[],l=Array.from({length:a.pool},()=>({})),u=a.cover,d=a.lattice,f=a.cellM/d+1,p=new Float64Array(f*f),m=Math.sin(a.noonElevDeg*Math.PI/180),h=Math.cos(a.noonElevDeg*Math.PI/180);function g(e,t,n,r){if(r>=u.steep)return u.rock;let i=e+a.lakeMsl,o=-n>Math.abs(t)&&r>.05;return i>a.snowMsl-(o?a.northDrop:0)?u.snow:i>a.treelineMsl?u.alpine:r<u.openSteep&&e<u.openH?u.open:u.forest}function _(e,t,n,i){let a=(r(e+d,t)-r(e-d,t))/(2*d),o=(r(e,t+d)-r(e,t-d))/(2*d),s=Math.hypot(a,1,o),c=-a/s,l=1/s,u=-o/s,f=g(n,c,u,Math.hypot(a,o));return{sx:e,sz:t,sy:n,nx:c,ny:l,nz:u,k:f,hmax:f*Math.max(0,l*m+u*h)/m,score:f*(.6+.4*i)}}function v(e,i){let c=e*65536+i;if(o.has(c)){s.memoHits++;let e=o.get(c);return o.delete(c),o.set(c,e),e}o.size>=a.memoMax&&o.delete(o.keys().next().value);let l=e*a.cellM,u=i*a.cellM,m=0;for(let e=0;e<f;e++)for(let t=0;t<f;t++){let n=r(l+t*d,u+e*d);p[e*f+t]=n,n>=a.minH&&m++}let h=null;if(m>=a.landMin)for(let e=1;e<f-1;e++)for(let t=1;t<f-1;t++){let r=p[e*f+t];if(r<a.minH)continue;let i=(p[e*f+t-1]+p[e*f+t+1]+p[(e-1)*f+t]+p[(e+1)*f+t])/4,o=_(l+t*d,u+e*d,r,n((r-i)/40));(!h||o.score>h.score)&&(h=o)}if(h){let n=x(Pe(e,i,-1,t));h.period=a.cycleS[0]+n()*(a.cycleS[1]-a.cycleS[0]),h.phase=n()*h.period}return o.set(c,h),s.cells++,h}let y=(e,t)=>Math.floor((t+e.phase)/e.period),b=(e,t,n,r)=>S(e,t,n,y(n,r));function S(e,n,r,i){let o=x(Pe(e,n,i,t)),s=a.lifeS[0]+o()*(a.lifeS[1]-a.lifeS[0]),c=r.period-s-2*a.fadeS-a.gapS,l=a.gapS/2+o()*c;return o()<a.pFire[0]+a.pFire[1]*r.hmax?{c:i,born:i*r.period-r.phase+l+a.fadeS,L:s}:null}let C=(t,n,r)=>e(t-a.fadeS,t,r)*(1-e(t+n,t+n+a.fadeS,r));function w(t,n,r,i,o,s,c,l,u,d,f,p){let m=Ae(d,a),h=l===1/0?1:C(c,l,u);if(!(h>0))return!1;let g=p?.ceilM??a.ceilM;if(g-s.sy<a.minDepthM)return!1;let _=p?.windAt?p.windAt(s.sx,s.sz):null,v=_?Math.hypot(_.vx,_.vz):0,y=1-a.windBreak.cut*e(a.windBreak.from,a.windBreak.to,v),b=p?.shade?p.shade(s.sx,s.sy,s.sz):1,x=p?.rainAt?p.rainAt(s.sx,s.sz):0,S=e(.3,.9,b)*(1-e(.1,.4,x)),w=a.wPeak*m*je(s,f,a)*y*S*h,T=a.ziLo+(a.ziHi-a.ziLo)*m;if(n===`launch`&&f.elevDeg>=a.pin.elevDeg[0]){let t=a.pin.w[0]+(a.pin.w[1]-a.pin.w[0])*e(a.pin.elevDeg[0],a.pin.elevDeg[1],f.elevDeg);w=Math.max(w,t*h),T=Math.max(T,a.pin.zi)}if(!(w>0))return!1;let E=a.lean.max*Math.min(1,v/a.lean.atMs),D=v>0?_.vx/v:0,O=v>0?_.vz/v:0,k=l!==1/0&&u>c+l,A=k?u-(c+l):0,j=a.releaseDrift*v*A;t.id=r,t.kind=n,t.i=i,t.j=o,t.sx=s.sx,t.sz=s.sz,t.sy=s.sy,t.width=s.width??1,t.born=c,t.life=l,t.amp=h,t.wStar=w,t.zi=T,t.ceil=g,t.floorQ=n===`launch`?a.pin.floorQ:0;let M=n===`launch`&&p?.drift?p.drift(r):null;return t.leanX=D*E,t.leanZ=O*E,t.cx=s.sx+D*j+(M?.x??0),t.cz=s.sz+O*j+(M?.z??0),t.releasing=k,t.zRel=A*.5*w,t.zTop=Me(t,u,a),!0}let T=i.map(([e,t])=>_(e,t,r(e,t),0)),E=(e,t)=>[Math.floor(e/a.cellM),Math.floor(t/a.cellM)],D=(e,t,n,r,i,a,o,s,c,l,u,d,f)=>{let p=e[t]??(e[t]={});return w(p,n,r,i,a,o,s,c,c===1/0?l:Math.min(Math.max(l,s),s+c),u,d,f)?(p.ended=c===1/0?-1/0:l-(s+c),p.hmax=o.hmax,!0):!1};return{T:a,stats:s,cell:v,pin({x:e,z:t,tReal:n,minLifeS:i=a.pin.lifeS,width:o=1}){let[s,l]=E(e,t),u=v(s,l)??_(e,t,r(e,t),0),d=u.period?b(s,l,u,n)?.L??0:0,f=((s+128)*256+(l+128))*4096+4095;return c.length>=a.pin.max&&c.shift(),c.push({id:f,i:s,j:l,row:o===1?u:{...u,width:o},born:n-a.fadeS,L:Math.max(i,d)}),f},pinSource(e){let t=c.find(t=>t.id===e);return t?{x:t.row.sx,z:t.row.sz}:null},unpin(e){let t=c.findIndex(t=>t.id===e);t>=0&&c.splice(t,1)},clearPins(){c.length=0},near(e,t,n,r,i,o,u,d){let f=0,p=(...e)=>{f<d.length&&w(d[f]??(d[f]=l[f]),...e)&&f++};for(let a=0;a<T.length;a++){let s=T[a];if(Math.hypot(s.sx-e,s.sz-t)<=n){let[e,t]=E(s.sx,s.sz);p(`anchor`,-1-a,e,t,s,-1/0,1/0,r,i,o,u)}}for(let s of c){let c=u?.drift?u.drift(s.id):null,l=s.row.sx+(c?.x??0),d=s.row.sz+(c?.z??0);Math.hypot(l-e,d-t)<=n+a.cellM&&p(`launch`,s.id,s.i,s.j,s.row,s.born,s.L,r,i,o,u)}let m=Math.floor((e-n)/a.cellM),h=Math.floor((e+n)/a.cellM),g=Math.floor((t-n)/a.cellM),_=Math.floor((t+n)/a.cellM);s.visited=0;for(let l=g;l<=_;l++)for(let d=m;d<=h;d++){if(s.visited++,c.some(e=>e.i===d&&e.j===l)||T.some(e=>Math.floor(e.sx/a.cellM)===d&&Math.floor(e.sz/a.cellM)===l))continue;let f=v(d,l);if(!f||Math.hypot(f.sx-e,f.sz-t)>n)continue;let m=b(d,l,f,r);m&&p(`house`,((d+128)*256+(l+128))*4096+(m.c%4095+4095)%4095,d,l,f,m.born,m.L,r,i,o,u)}return f},lives(e,t,n,r,i,o,s,l,u){let d=0;for(let a=0;a<T.length;a++){let c=T[a];if(Math.hypot(c.sx-e,c.sz-t)>n)continue;let[u,f]=E(c.sx,c.sz);D(l,d,`anchor`,-1-a,u,f,c,-1/0,1/0,r,i,o,s)&&d++}for(let f of c){let c=s?.drift?s.drift(f.id):null,p=f.row.sx+(c?.x??0),m=f.row.sz+(c?.z??0);Math.hypot(p-e,m-t)<=n+a.cellM&&r-(f.born+f.L)<u&&D(l,d,`launch`,f.id,f.i,f.j,f.row,f.born,f.L,r,i,o,s)&&d++}let f=Math.floor((e-n)/a.cellM),p=Math.floor((e+n)/a.cellM),m=Math.floor((t-n)/a.cellM),h=Math.floor((t+n)/a.cellM);for(let g=m;g<=h;g++)for(let m=f;m<=p;m++){if(c.some(e=>e.i===m&&e.j===g)||T.some(e=>Math.floor(e.sx/a.cellM)===m&&Math.floor(e.sz/a.cellM)===g))continue;let f=v(m,g);if(!f||Math.hypot(f.sx-e,f.sz-t)>n)continue;let p=y(f,r),h=S(m,g,f,p);h&&r<h.born-a.fadeS&&(h=null),h??=S(m,g,f,p-1),h&&r-(h.born+h.L)>=u&&(h=null),h&&D(l,d,`house`,((m+128)*256+(g+128))*4096+(h.c%4095+4095)%4095,m,g,f,h.born,h.L,r,i,o,s)&&d++}return d}}}var Ie=Object.freeze({reachM:1e4,spacingM:1500,strength:Object.freeze([.4,.58]),depthM:40,growS:180,decayS:300,rM:Object.freeze([280,600]),topM:Object.freeze([300,900]),thickM:900,cover:.8,erode:Object.freeze({spanM:1200,k:.3}),max:96,minW:.1,map:Object.freeze({side:256,spanM:2e4}),fadeM:Object.freeze([6500,9e3]),refreshS:1,hourStep:.05}),Le=Ie,Re=e=>n((e-N)/(M-N)),ze=Le.map.spanM/Le.map.side,Be=(e,t)=>[Math.round(e/ze)*ze,Math.round(t/ze)*ze],Ve=[];function He(t,n,{ceilM:r=I.ceilM,tReal:i},a,o=Le){Ve.length=0;for(let a=0;a<n;a++){let n=t[a],s=n.wStar/I.wPeak,c=e(o.strength[0],o.strength[1],s)*e(-o.depthM,o.depthM,n.sy+n.zi-r);if(!(c>0))continue;let l=c*(n.kind===`house`?e(n.born-I.fadeS,n.born+o.growS,i):1)*(1-e(0,o.decayS,n.ended));if(!(l>0))continue;let u=r-n.sy;Ve.push({id:n.id,x:n.cx+n.leanX*u,z:n.cz+n.leanZ*u,w:l,s:Math.min(1,s),rank:n.kind===`launch`?1/0:n.hmax})}Ve.sort((e,t)=>t.rank-e.rank||e.id-t.id);let s=0;for(let t=0;t<Ve.length&&s<o.max;t++){let n=Ve[t],r=n.w;for(let t=0;t<s&&r>0;t++){let i=a[t],s=Math.hypot(i.x-n.x,i.z-n.z);r*=1-i.w*(1-e(.85*o.spacingM,o.spacingM,s))}if(r<o.minW)continue;let i=a[s]??(a[s]={}),c=e(o.strength[0],1,n.s);i.id=n.id,i.x=n.x,i.z=n.z,i.w=r,i.strength=n.s,i.rM=o.rM[0]+(o.rM[1]-o.rM[0])*c,i.topM=o.topM[0]+(o.topM[1]-o.topM[0])*c,s++}return s}function Ue(t,n,r,i,a,o=Le){let s=o.map.side,c=o.map.spanM/2,l=o.map.spanM/s;a.fill(0);for(let u=0;u<n;u++){let n=t[u],d=Math.imul(n.id??0,2654435761)>>>0,f=(d>>>16)*(2*Math.PI/65536),p=Math.cos(f),m=Math.sin(f),h=.65+.25*(d&255)/255,g=Math.max(1,Math.floor((n.x-n.rM-r+c)/l)),_=Math.min(s-2,Math.ceil((n.x+n.rM-r+c)/l)),v=Math.max(1,Math.floor((n.z-n.rM-i+c)/l)),y=Math.min(s-2,Math.ceil((n.z+n.rM-i+c)/l));for(let t=v;t<=y;t++)for(let u=g;u<=_;u++){let d=(r-c+(u+.5)*l-n.x)/n.rM,f=(i-c+(t+.5)*l-n.z)/n.rM,g=Math.hypot(d,f);if(g>=1)continue;let _=n.w*o.cover*(1-e(.3,1,g)),v=2*(t*s+u);if(_*255<=a[v])continue;a[v]=Math.round(_*255);let y=p*d+m*f,b=p*f-m*d,x=Math.max(.28,1-2.8*g*g,h-3.6*((y-.5)**2+(b+.12)**2),.64-3*((y+.29)**2+(b-.41)**2));a[v+1]=Math.round(255*Math.min(1,n.topM/o.thickM*x))}}return a}var L=P.layers,We=`
struct CloudU { a: vec4f, b: vec4f, c: vec4f, d: vec4f, e: vec4f, f: vec4f, g: vec4f, h: vec4f, i: vec4f, j: vec4f }
// a: cur layer, prev layer, fade prev→cur, on   b: coverage, type, base (m), thickness (m)   c: drift x, z (m), time, row0
// d: the storm cell x, z, radius (m), its cover   e: the cell's slab (m), its shade, density (/m), the layer being baked
// f: seed, the night floor, rows this dispatch, the evening's high deck (0–1: sim/clouds.js highDeckShare)   g: the light as v1's camera shows it: sun gain, sky gain, sky chroma, the low sun's softening
// (sim/clouds.js cloudLightMatch)   h: the storm cell's drift x, z, the near march's hand-over (m; air mode, 0 off), #18 the towers' growth (0–1)
// i: air mode (1), the sun and thermal maps' centre x, z, the thermal clouds' weight   j: the thermal map's read (1 the cubic B-spline, 0 bilinear), shelf drop (m), sun map active, 0`,Ge=(e=pe)=>{let t=e=>Number.isInteger(e)?e.toFixed(1):String(e),n=e=>`vec2f(${e.map(t).join(`, `)})`,r=e=>`vec3f(${e.map(t).join(`, `)})`,i=`mat2x2f(${Math.cos(e.cirrus.turn).toFixed(5)}, ${Math.sin(e.cirrus.turn).toFixed(5)}, ${(-Math.sin(e.cirrus.turn)).toFixed(5)}, ${Math.cos(e.cirrus.turn).toFixed(5)})`;return`
// the tile at q (m) with a period per (m): rd the ray's bearing on the shell, fR and fT the footprint along and across it (m). The
// tile lies in the key's layer ${L+1}, repeated across (the sampler wraps there) and twice down (it clamps there: the
// read keeps to the middle period, a half period of the tile on either side)
fn highTap(q: vec2f, per: vec2f, rd: vec2f, fR: f32, fT: f32) -> vec4f {
  let sz = vec2f(textureDimensions(tKey)); let k = vec2f(0.5 * sz.y / sz.x, 0.5);
  let uv = q / per;
  return textureSampleGrad(tKey, sView, vec2f(fract(uv.x) * k.x, 0.25 + fract(uv.y) * 0.5), ${L+1}, rd * fR / per * k, vec2f(-rd.y, rd.x) * fT / per * k);
}
// the deck's share this frame: the params' (the sun's height, the weather), with the sun in the west (the evening's deck: the
// morning's low sun keeps its clear sky)
fn highShare() -> f32 { return CL.f.w * smoothstep(0.0, 0.3, -normalize(F.sun.xyz).x); }
fn highAlto(q0: vec2f, rd: vec2f, fR: f32, fT: f32, k: f32, e: f32, op: f32) -> vec2f {
  let q = q0 + (highTap(q0, vec2f(${t(e.alto.warpM[0])}), rd, fR, fT).ba - 0.5) * ${t(e.alto.warpM[1])};
  let field = smoothstep(${t(e.alto.lo)} - e, ${t(e.alto.hi)} + e, highTap(q, vec2f(${t(e.alto.tileM[0])}), rd, fR, fT).r + 0.25 * (k - 1.0) - ${t(e.open.field)} * op);
  let cells = ${t(e.alto.mix[0])} * highTap(q + vec2f(3100.0, 700.0), vec2f(${t(e.alto.tileM[1])}), rd, fR, fT).g + ${t(e.alto.mix[1])} * highTap(q.yx, vec2f(${t(e.alto.tileM[2])}), rd.yx, fR, fT).b
    + ${t(e.alto.mix[2])} * highTap(q + vec2f(900.0, 5300.0), vec2f(${t(e.alto.tileM[3])}), rd, fR, fT).a;
  let c = cells + ${t(e.alto.cells[2])} * (field - 0.5) - ${t(e.open.cells)} * op;
  // x: the cell's density (its soft edge), y: its depth (rising slowly into the core: the brightness inside a cell follows it)
  return field * vec2f(smoothstep(${t(e.alto.cells[0])} - e, ${t(e.alto.cells[1])} + e, c), smoothstep(${t(e.alto.cells[0])}, ${t(e.alto.cells[0]+e.alto.depthW)}, c));
}
fn highCirrus(q0: vec2f, rd0: vec2f, fR: f32, fT: f32, k: f32, e: f32) -> vec2f {
  let wq = highTap(q0, vec2f(${t(e.cirrus.warpM[0])}), rd0, fR, fT).gb - 0.5;
  let q = ${i} * (q0 + wq * ${t(e.cirrus.warpM[1])}); let rd = ${i} * rd0;
  let field = smoothstep(${t(e.cirrus.lo)} - e, ${t(e.cirrus.hi)} + e, highTap(q0 + vec2f(41000.0, 9000.0), vec2f(${t(e.cirrus.tileM[0])}), rd0, fR, fT).a + 0.25 * (k - 1.0));
  let streak = 0.5 * highTap(q, ${n(e.cirrus.tileM)}, rd, fR, fT).r + 0.3 * highTap(q, ${n(e.cirrus.fineM)}, rd, fR, fT).g + 0.2 * highTap(q0, vec2f(${t(e.cirrus.breakM)}), rd0, fR, fT).b;
  return vec2f(field * smoothstep(${t(e.cirrus.streak[0])} - e, ${t(e.cirrus.streak[1])} + e, streak));
}
// one shell hKm over the lake (kind 0 the altocumulus, 1 the cirrus) along d, laid over acc
fn highShell(d: vec3f, hKm: f32, kind: i32, tau: f32, pxK: f32, acc: vec4f) -> vec4f {
  let k = highShare();
  let r = Rg + F.sky.z; let rs = Rg + ${t(e.lakeKm)} + hKm;
  if (rs <= r + 0.2) { return acc; }
  let t = -r * d.y + sqrt(max(r * r * (d.y * d.y - 1.0) + rs * rs, 0.0));   // km to the shell
  let nrm = (vec3f(0.0, r, 0.0) + d * t) / rs; let ci = max(dot(d, nrm), 0.03);
  let hd = normalize(d.xz + vec2f(1e-6, 0.0));
  let q = F.cam.xz + d.xz * (t * 1000.0) - CL.c.xy * ${t(e.drift)};
  let fT = t * 1000.0 * ${t(e.px)} * pxK; let fR = fT / ci;
  let s = normalize(F.sun.xyz); let sh = normalize(s.xz + vec2f(1e-6, 0.0));
  // the deck at the film's opening light (the sun over open[1]'s sine) broken into cells over the blue: fewer, smaller thick masses
  let op = smoothstep(${t(e.open.mu[0])}, ${t(e.open.mu[1])}, s.y);
  // the sun's way through the deck (rq: rim.m toward it, wider with the distance by rim.km, so a far cell keeps a lit edge a few
  // pixels wide), cone-filtered: two reads at rim.at × rq, each over a footprint rim.cone of the step (the tile's coarser mips: the
  // field's mean over the cone, not a point of it), × rim.gain. The light left at a point
  // is e^(−rim.k × the density on the way): the sun-facing edge of every mass lit, its far side and its core in the mass's own
  // shade, falling off smoothly (point taps of the thresholded field stepped at each shifted edge: a dark contour inside every cell)
  let rq = sh * (${t(e.rim.m)} * (1.0 + t / ${t(e.rim.km)}));
  let cone = length(rq) * ${t(e.rim.cone)}; let fRw = max(fR, cone); let fTw = max(fT, cone);
  var dd = vec2f(0.0); var way = 0.0;
  let e = select(0.0, ${t(e.mirrorEdge)}, pxK > 1.0);
  if (kind == 0) {
    dd = highAlto(q, hd, fR, fT, k, e, op);
    way = ${t(e.rim.gain)} * (highAlto(q + rq * ${t(e.rim.at[0])}, hd, fRw, fTw, k, e, op).x + highAlto(q + rq * ${t(e.rim.at[1])}, hd, fRw, fTw, k, e, op).x);
  } else { dd = highCirrus(q, hd, fR, fT, k, e); way = 3.0 * highCirrus(q + rq, hd, fRw, fTw, k, e).x; }
  let dn = dd.x; let depth = dd.y * (1.0 - ${t(e.open.depth)} * op);
  // its cover: the optical depth's own soft rise (no stencil cut), the thin edges and the gaps between see through to the blue
  let a = (1.0 - exp(-pow(dn, ${t(e.edgePow)}) * tau)) * k * exp(-t / ${t(e.farKm)}) * select(1.0, ${t(e.mirrorK)}, pxK > 1.0);   // the lake's mirror: the waves mix the deck with the blue between
  if (a <= 0.001) { return acc; }
  // the sun at the shell: its sine there (the planet's curve along the sun's bearing), through the air from the shell's height
  let muS = s.y + dot(d.xz * t, sh) / rs;
  let dip = -sqrt(max(1.0 - (Rg / rs) * (Rg / rs), 0.0));
  var sunC = max(transAt(rs, max(muS, dip)), vec3f(${e.arch.map(t).join(`, `)})) * smoothstep(dip - ${t(e.last[0])}, dip + ${t(e.last[1])}, muS) * (F.sky.x * ${t(e.sun)} * F.storm.y);
  // the photos' arc by the sun's sine at the shell: gold, orange, coral, rose (the model's clean air has no dust to draw it so)
  let hue = mix(mix(mix(${r(e.hue.col[3])}, ${r(e.hue.col[2])}, smoothstep(${t(e.hue.mu[3])}, ${t(e.hue.mu[2])}, muS)), ${r(e.hue.col[1])}, smoothstep(${t(e.hue.mu[2])}, ${t(e.hue.mu[1])}, muS)), ${r(e.hue.col[0])}, smoothstep(${t(e.hue.mu[1])}, ${t(e.hue.mu[0])}, muS));
  // away from the sun the lit sides a softer peach (awayTint, by awaySoft of the way round): the east's cells, never a saturated orange
  let toward = 0.5 + 0.5 * dot(hd, sh);
  sunC = mix(hue, vec3f(${e.awayTint.map(t).join(`, `)}), ${t(e.awaySoft)} * (1.0 - toward)) * dot(sunC, vec3f(0.2126, 0.7152, 0.0722));
  // the light through the deck: the sun's share left on its way in (way) and by the point's own depth; a thick core takes none of the
  // sun (no dim orange: brown) and keeps the zenith's slate, a thin cell is lit through
  // toward the sun the eye sees a cell's shaded underside, lit at its sun-facing edge; away from it, the side the sun lights faces the
  // eye (the way's share there: rim.away): the east's cells glow through, never an orange outline round a dark core
  let gone = 1.0 - smoothstep(-0.03, 0.0, s.y);   // the sun gone from the lake: the afterglow lights the deck through, from the arch too
  let lit = smoothstep(${t(e.rim.floor)}, 1.0, exp(-${t(e.rim.k)} * mix(1.0, ${t(e.rim.after)}, gone * select(1.0, ${t(e.rim.afterMirror)}, pxK > 1.0)) * (way + ${t(e.thin[0])} * depth) * mix(${t(e.rim.away)}, 1.0, toward)));   // under rim.floor: the shade's blue, no dim orange
  // the sun's colour fades with its share into the shade (a dim gold reads brown): the deep parts take its light as a grey on the slate
  let warm = mix(vec3f(dot(sunC, vec3f(0.2126, 0.7152, 0.0722))) / max(sunC, vec3f(1e-4)), mix(vec3f(1.0), vec3f(${e.edgeWarm.map(t).join(`, `)}), lit), sqrt(lit));
  // the sun's side of the sky the lit edges brightest; away from it they read softer (away: the share left at the sun's back)
  let fwd = (1.0 + ${t(e.fwd[0])} * pow(max(dot(d, s), 0.0), ${t(e.fwd[1])}) * lit) * mix(${t(e.away)}, 1.0, toward);
  // its body: the zenith's slate blue grey, darker into a thick core; the lit parts the sun's colour, not the sun's and the blue's (a salmon)
  let body = dot(LIGHT.sky.rgb, vec3f(0.2126, 0.7152, 0.0722)) * vec3f(${e.bodyTint.map(t).join(`, `)}) * (${(e.body/Math.PI).toFixed(5)} * mix(1.0, ${t(e.coreDim)}, depth) * (1.0 + ${t(e.afterK)} * gone) * (1.0 - min(${t(e.bodyOut)} * lit, 1.0)));
  // a lit edge hides the sky behind it (its light, not the blue's: a gold rim, not a salmon one); it tapers with the density, no cut
  let cov = a + (1.0 - a) * min(${t(e.litCover)} * lit, 1.0) * smoothstep(0.0, 0.22, dn) * k * select(1.0, ${t(e.mirrorK)}, pxK > 1.0);
  return vec4f(acc.rgb * (1.0 - cov) + (sunC * warm * (pow(lit, ${t(e.litPow)}) * fwd * ${t(e.thin[1])}) + body) * cov, acc.a * (1.0 - cov));
}
// pxK: the footprint's gain over a pixel's (1 the sky draw; the water's mirror reads it blurred)
fn highDeck(d: vec3f, pxK: f32) -> vec4f {
  var o = vec4f(0.0, 0.0, 0.0, 1.0);
  if (highShare() <= 0.0 || d.y < -0.02) { return o; }
  o = highShell(d, ${t(e.cirrus.km)}, 1, ${t(e.cirrus.tau)}, pxK, o);
  return highShell(d, ${t(e.alto.km)}, 0, ${t(e.alto.tau)}, pxK, o);
}
// c, the sky along d, with the high deck over it
// the sky between the deck's cells as the photos' exposure for the lit clouds shows it: a deeper blue overhead (gap: its tint, by the
// view's sine over gap.mu), the evening's deck only
fn skyUnderHigh(d: vec3f, c: vec3f, pxK: f32) -> vec3f {
  let h = highDeck(d, pxK);
  let g = mix(vec3f(1.0), vec3f(${e.gap.tint.map(t).join(`, `)}), highShare() * smoothstep(${t(e.gap.mu[0])}, ${t(e.gap.mu[1])}, d.y) * step(pxK, 1.0));   // the sky draw only: the lake's mirror keeps its own
  return c * g * h.a + h.rgb;
}`},Ke=(e=1)=>`${We}
@group(${e}) @binding(7) var<uniform> CL: CloudU;
@group(${e}) @binding(8) var tKey: texture_2d_array<f32>;
@group(${e}) @binding(9) var tKeyD: texture_2d_array<f32>;
@group(${e}) @binding(10) var sDist: sampler;
// Intersect the sun ray with cloud base, including a backwards projection
// inside the slab. Interpolate the remaining light up to clear sky at the top.
fn cloudSunAt(point: vec3f, sun: vec3f) -> f32 {
  if (CL.j.z < 0.5 || point.y >= CL.b.z + CL.b.w) { return 1.0; }
  let delta = point.xz - CL.i.yz + sun.xz * ((CL.b.z - point.y) / max(sun.y, 0.1));
  let weight = (1.0 - smoothstep(6500.0, 9000.0, length(delta))) * smoothstep(0.11, 0.3, sun.y);
  if (weight <= 0.0) { return 1.0; }
  let dims = vec2f(textureDimensions(tKey, 1));
  let uv = (delta / ${Ie.map.spanM}.0 + 0.5) * dims.y / dims;
  let tr = textureSampleLevel(tKey, sLin, uv, 0, 1.0);
  let height = clamp((point.y - CL.b.z) / CL.b.w, 0.0, 1.0) * 4.0;
  let layer = min(i32(height), 3);
  let next = vec4f(tr.yzw, 1.0);
  return mix(1.0, mix(tr[layer], next[layer], height - f32(layer)), weight);
}
// Broken cloud returns some blocked sunlight as diffuse light. Approximate
// that local fill on matte ground and trees. A clear column stays unchanged,
// and lake glints still use direct transmission alone.
fn cloudLandLight(point: vec3f, sun: vec3f) -> f32 {
  return mix(0.22, 1.0, cloudSunAt(point, sun));
}
// the key's direction mapping: u the azimuth, v = sqrt(elevation / 90°): the texels packed at the horizon. In air mode (CL.i.x 1) the
// key holds the full sphere, so a glider sees clouds level and below: v = 0.5 ± 0.5 sqrt(|elevation| / 90°), the horizon mid-key; the
// readers' guard d.y <= -2 CL.i.x is Sail's "nothing under the horizon" and never true in air mode (one compare, no branch: the
// Metal compiler failed on the glider's shader with the guard as a second condition)
fn cloudV(e: f32) -> f32 { let s = sqrt(max(e, 0.0) / (PI * 0.5)); let n = sqrt(max(-e, 0.0) / (PI * 0.5)); return select(s, 0.5 + 0.5 * (s - n), CL.i.x > 0.5); }
fn cloudUV(d: vec3f) -> vec2f { let e = asin(clamp(d.y, -1.0, 1.0)); return vec2f(atan2(d.z, d.x) / (2.0 * PI) + 0.5, cloudV(e)); }
// the cloud along d from the eye: rgb its light (premultiplied, HDR scale), a its transmittance; the two keys cross-faded
// (the speed pass: the cross-fade is made once a frame into the key's layer ${L}, render/clouds.js BLEND_WGSL)
// the objects bar: a Catmull-Rom cubic over the key (nine bilinear taps, the standard fast form: M. Pettineo's) in place of one
// bilinear tap: a near cloud low over the water, its key texels ten screen pixels wide at 4K, read as pixel blocks and diamonds;
// the cubic is smooth across them and keeps the edges' sharpness. In air mode the cubic B-spline in the same nine taps: a far
// cumulus over the horizon is a few key texels, each one opaque or clear (a point of the cloud per texel), and through a film's long
// lens (a texel 7-10 px) Catmull-Rom, which passes through every texel, drew its outline as rounded squares; the B-spline does not
fn cloudAt(d: vec3f) -> vec4f {
  if (CL.a.w < 0.5 || d.y <= -2.0 * CL.i.x) { return vec4f(0.0, 0.0, 0.0, 1.0); }
  let sz = vec2f(textureDimensions(tKey));
  let sp = cloudUV(d) * sz; let tp = floor(sp - 0.5) + 0.5; let f = sp - tp;
  let cr = CL.i.x < 0.5;   // Sail: Catmull-Rom; air mode: the cubic B-spline
  let g = 1.0 - f;
  let w0 = select(g * g * g / 6.0, f * (-0.5 + f * (1.0 - 0.5 * f)), cr); let w1 = select((4.0 + f * f * (-6.0 + 3.0 * f)) / 6.0, 1.0 + f * f * (-2.5 + 1.5 * f), cr);
  let w2 = select((1.0 + f * (3.0 + f * (3.0 - 3.0 * f))) / 6.0, f * (0.5 + f * (2.0 - 1.5 * f)), cr); let w3 = select(f * f * f / 6.0, f * f * (-0.5 + 0.5 * f), cr);
  let w12 = w1 + w2; let o12 = w2 / w12;
  let t0 = (tp - 1.0) / sz; let t3 = (tp + 2.0) / sz; let t12 = (tp + o12) / sz;
  var r = vec4f(0.0);
  r += textureSampleLevel(tKey, sView, vec2f(t0.x, t0.y), ${L}, 0.0) * w0.x * w0.y;
  r += textureSampleLevel(tKey, sView, vec2f(t12.x, t0.y), ${L}, 0.0) * w12.x * w0.y;
  r += textureSampleLevel(tKey, sView, vec2f(t3.x, t0.y), ${L}, 0.0) * w3.x * w0.y;
  r += textureSampleLevel(tKey, sView, vec2f(t0.x, t12.y), ${L}, 0.0) * w0.x * w12.y;
  r += textureSampleLevel(tKey, sView, vec2f(t12.x, t12.y), ${L}, 0.0) * w12.x * w12.y;
  r += textureSampleLevel(tKey, sView, vec2f(t3.x, t12.y), ${L}, 0.0) * w3.x * w12.y;
  r += textureSampleLevel(tKey, sView, vec2f(t0.x, t3.y), ${L}, 0.0) * w0.x * w3.y;
  r += textureSampleLevel(tKey, sView, vec2f(t12.x, t3.y), ${L}, 0.0) * w12.x * w3.y;
  r += textureSampleLevel(tKey, sView, vec2f(t3.x, t3.y), ${L}, 0.0) * w3.x * w3.y;
  return vec4f(max(r.rgb, vec3f(0.0)), clamp(r.a, 0.0, 1.0));   // the cubic's small overshoot clamped
}
// the same, blurred: the blended layer's mip chain at level lod (the storm's soft overcast, render/sky.js STORM_OVERCAST)
fn cloudAtLod(d: vec3f, lod: f32) -> vec4f {
  if (CL.a.w < 0.5 || d.y <= -2.0 * CL.i.x) { return vec4f(0.0, 0.0, 0.0, 1.0); }
  return textureSampleLevel(tKey, sView, cloudUV(d), ${L}, lod);
}
// the same at azimuth u (0–1, cloudUV's) and elevation e (rad): no direction's trig (the water mirror's taps share u)
fn cloudAtUE(u: f32, e: f32) -> vec4f {
  if (CL.a.w < 0.5 || e <= -2.0 * CL.i.x) { return vec4f(0.0, 0.0, 0.0, 1.0); }
  return textureSampleLevel(tKey, sView, vec2f(u, cloudV(e)), ${L}, 0.0);
}
// the same filtered over a footprint of the key (fix(v2) the far water's shimmer: the blended layer's mip chain,
// render/clouds.js KEY_MIP_WGSL): g.x the azimuth's span, g.y the elevation's (key uv units); the view sampler's
// anisotropy (KEY_ANISO : 1, render/sky.js) keeps the azimuth sharper than the elevation (water-aa.js cloudTapGrad, in the upper
// half's mapping: air mode's full-sphere key halves the elevation's span)
fn cloudAtUEGrad(u: f32, e: f32, g: vec2f) -> vec4f {
  if (CL.a.w < 0.5 || e <= -2.0 * CL.i.x) { return vec4f(0.0, 0.0, 0.0, 1.0); }
  return textureSampleGrad(tKey, sView, vec2f(u, cloudV(e)), ${L}, vec2f(g.x, 0.0), vec2f(0.0, g.y * (1.0 - 0.5 * CL.i.x)));
}
// the cloud's mean distance along d, km (1000 where there is none): a surface farther than it stands behind the cloud
fn cloudDistKm(d: vec3f) -> f32 {
  if (CL.a.w < 0.5 || d.y <= -2.0 * CL.i.x) { return 1000.0; }
  // the objects bar: bilinear over the four nearest texels (one nearest texel stepped the cloud's edge across a far ridge in
  // key-texel stairs); each tap's distance capped at 60 km so an empty texel (1000) does not drag a near edge out to the horizon
  let sz = vec2i(textureDimensions(tKeyD)); let t = cloudUV(d) * vec2f(sz) - 0.5; let i = vec2i(floor(t)); let f = t - floor(t);
  // Gather at the shared corner so hardware subtexel rounding cannot shift the
  // four selected distances. Retain full precision for the original interpolation.
  let q = (vec2f(i) + 1.0) / vec2f(sz);
  let taps = min(textureGather(0, tKeyD, sDist, q, i32(CL.a.x)), vec4f(60.0));
  let v = mix(mix(taps.w, taps.z, f.x), mix(taps.x, taps.y, f.x), f.y);
  return select(v, 1000.0, v >= 59.9);
}
${Ge()}
// the sky along d with its clouds over it (the sky draw, the water's mirror)
fn skyWithClouds(d: vec3f) -> vec3f { let k = cloudAt(d); return skyRadiance(d) * k.a + k.rgb; }`,R=Object.freeze({N:256,floor:5e-4,ssGain:.5,ssMax:.02,cox:[.00512,.003],coxShare:.5,minWind:1.5,capMul:4,roughK:.9}),qe=Object.freeze({land:Object.freeze({offsets:[-1.6,-.8,0,.8,1.6],weights:[.1,.25,.3,.25,.1]}),cloud:Object.freeze({offsets:[-1.6,-.8,0,.8,1.6],weights:[.1,.25,.3,.25,.1]})});qe.cloud.offsets[1]-qe.cloud.offsets[0];var Je=9e3,Ye=`
const AA_FLOOR = ${R.floor}; const AA_SS_GAIN = ${R.ssGain}; const AA_SS_MAX = ${R.ssMax};
const AA_COX_A = ${R.cox[0]}; const AA_COX_B = ${R.cox[1]}; const AA_COX_SHARE = ${R.coxShare}; const AA_MIN_WIND = ${R.minWind};
const AA_CAP_MUL = ${R.capMul}.0; const AA_ROUGH_K = ${R.roughK};
const LUMA = vec3f(0.2126, 0.7152, 0.0722);
fn footprintLod(fpM: f32, L: f32) -> f32 { return log2(max(fpM * ${R.N}.0 / L, 1.0)); }
fn screenVariance(dsx: vec2f, dsy: vec2f) -> f32 { return min(AA_SS_GAIN * 0.5 * (dot(dsx, dsx) + dot(dsy, dsy)), AA_SS_MAX); }
fn glintSigma2(sigma2: f32, windMs: f32) -> f32 { return max(2.0 * sigma2, AA_COX_SHARE * (AA_COX_A * max(windMs, AA_MIN_WIND) + AA_COX_B)); }
fn rollOff(c: vec3f, cap: f32) -> vec3f { let L = max(dot(c, LUMA), 1e-6); return c * (1.0 / (1.0 + L / (2.0 * cap))); }
fn keyV(e: f32) -> f32 { return sqrt(max(e, 0.0) / 1.5707963); }
// the cloud tap's gradients (cloudTapGrad): du, dv in key uv units
fn cloudTapGrad(e: f32, dE: f32) -> vec2f { let s = ${(qe.cloud.offsets[1]-qe.cloud.offsets[0]).toFixed(4)} * dE; return vec2f(s / 6.2831853, keyV(e + 0.5 * s) - keyV(e - 0.5 * s)); }
fn roughFresnel(nv: f32, sigma2: f32) -> f32 { let c = clamp(nv + AA_ROUGH_K * sqrt(sigma2), 0.0, 1.0); return 0.02 + 0.98 * pow(1.0 - c, 5.0); }`,z=Object.freeze({baySlope:2,tileSlope:Object.freeze([2,1.5]),boostReach:Object.freeze([2,2]),mtf:2.2,mtfLo:.35,mtfHi:2.2,nearRay:Object.freeze([.02,.12]),maskFloor:.45,foamScale:Object.freeze([.11,.031]),foamOff:.37,foamMix:Object.freeze([.65,.35]),foamBias:Object.freeze([1.05,1.3]),monahan:Object.freeze([384e-8,3.41]),coverK:.4,onset:Object.freeze([4,8]),lightCap:Object.freeze([5,9,.6]),foamSpan:.05,foamRec:.1,longK:.25,foamTint:Object.freeze([.62,.78,.82]),foamBright:.85,sssPeak:1.6,crestM:3,thin:2.2,crest:Object.freeze({g:.72,wrap:.45,thin:.22,thick:4.2,hsMin:.05,hue:Object.freeze([.16,.64,.95]),k:1.6,wind:Object.freeze([1.5,7])}),jelly:Object.freeze({relief:3,reliefClamp:Object.freeze([.4,1.6]),trough:.3,glow:.9,peak:Object.freeze([.12,.75]),cross:.32,blend:.32,lift:1,max:.5}),glintFloor:.015,facets:2e4,rate:.4,mMax:3,cellLog:2,glitterNear:Object.freeze([4,30]),glitterFull:6,spark:Object.freeze({cell:2,rot:.55,r:.26,rMin:.4,soft:.7,softMax:.1,stretch:1.5,dense:Object.freeze([3,20]),gainMax:400,rate:.8,rateJit:.4,litW:.15,sharp:.55,res:1,waveMax:10}),foldCell:6.1,foldRot:.55,foldEdge:.08,foldCycle:Object.freeze([3,7]),foldOpen:Object.freeze([.2,.6,.2]),foldFar:Object.freeze([.3,1.5,.5]),foldShare:.065,capLaw:Object.freeze([7.7,1]),j0Every:4,j0Ease:.3,stormCrest:Object.freeze([.28,.58,.085,3])}),Xe=e=>z.monahan[0]*Math.max(e,0)**+z.monahan[1],Ze=(e,t,n=1)=>t+(e-t)*(1-z.j0Ease)**Math.max(0,n),Qe=e=>z.coverK/z.foldShare*Xe(z.capLaw[0])*(Math.max(e,0)/z.capLaw[0])**+z.capLaw[1],$e=Object.freeze({lo:.3,hi:1,bins:700});function et(e,t,n,r,i,a){let{lo:o,hi:s,bins:c}=$e,l=c/(s-o);a.fill(0);let u=0;for(let i=0;i<n;i+=r){u++;let n=e[t+i*4+3];n<s&&a[Math.max(0,Math.floor((n-o)*l))]++}let d=i*u,f=0;for(let e=0;e<c;e++){let t=a[e];if(t>0&&f+t>=d)return o+(e+(d-f)/t)/l;f+=t}return s}var tt=`
const SU_MTF = ${z.mtf.toFixed(3)}; const SU_MTF_LO = ${z.mtfLo.toFixed(3)}; const SU_MTF_HI = ${z.mtfHi.toFixed(3)};
const SU_NEAR0 = ${z.nearRay[0].toFixed(3)}; const SU_NEAR1 = ${z.nearRay[1].toFixed(3)};
const SU_FS0 = ${z.foamScale[0].toFixed(4)}; const SU_FS1 = ${z.foamScale[1].toFixed(4)}; const SU_FOFF = ${z.foamOff.toFixed(3)};
const SU_FM0 = ${z.foamMix[0].toFixed(3)}; const SU_FM1 = ${z.foamMix[1].toFixed(3)};
const SU_LONGK = ${z.longK.toFixed(3)}; const SU_SCREST = vec4f(${z.stormCrest.map(e=>e.toFixed(3)).join(`, `)});
const SU_FB0 = ${z.foamBias[0].toFixed(3)}; const SU_FB1 = ${z.foamBias[1].toFixed(3)}; const SU_FSPAN = ${z.foamSpan.toFixed(4)};
const SU_ON0 = ${z.onset[0].toFixed(2)}; const SU_ON1 = ${z.onset[1].toFixed(2)};
const SU_LIGHT = vec3f(${z.lightCap.map(e=>e.toFixed(2)).join(`, `)});
const SU_FTINT = vec3f(${z.foamTint.map(e=>e.toFixed(3)).join(`, `)}); const SU_FBRIGHT = ${z.foamBright.toFixed(3)};
const SU_SSS = ${z.sssPeak.toFixed(3)}; const SU_CREST = ${z.crestM.toFixed(3)}; const SU_THIN = ${z.thin.toFixed(3)};
const CR_G = ${z.crest.g.toFixed(4)}; const CR_NORM = ${(4*Math.PI*(1-z.crest.g)**3/(1-z.crest.g**2)).toFixed(6)}; const CR_WRAP = ${z.crest.wrap.toFixed(3)};
const CR_THIN = ${z.crest.thin.toFixed(3)}; const CR_THICK = ${z.crest.thick.toFixed(3)}; const CR_HSMIN = ${z.crest.hsMin.toFixed(3)}; const CR_K = ${z.crest.k.toFixed(4)};
const CR_HUE = vec3f(${z.crest.hue.map(e=>e.toFixed(3)).join(`, `)}); const CR_W0 = ${z.crest.wind[0].toFixed(2)}; const CR_W1 = ${z.crest.wind[1].toFixed(2)};
const JE_RELIEF = ${z.jelly.relief.toFixed(3)}; const JE_RLO = ${z.jelly.reliefClamp[0].toFixed(3)}; const JE_RHI = ${z.jelly.reliefClamp[1].toFixed(3)}; const JE_TROUGH = ${z.jelly.trough.toFixed(3)};
const JE_GLOW = ${z.jelly.glow.toFixed(4)}; const JE_P0 = ${z.jelly.peak[0].toFixed(3)}; const JE_P1 = ${z.jelly.peak[1].toFixed(3)}; const JE_CROSS = ${z.jelly.cross.toFixed(3)};
const JE_BLEND = ${z.jelly.blend.toFixed(4)}; const JE_LIFT = ${z.jelly.lift.toFixed(3)}; const JE_MAX = ${z.jelly.max.toFixed(3)};
const SU_GFLOOR = ${z.glintFloor.toFixed(4)}; const SU_FACETS = ${z.facets.toFixed(1)}; const SU_RATE = ${z.rate.toFixed(3)};
const SU_MMAX = ${z.mMax.toFixed(2)}; const SU_CELL = ${z.cellLog.toFixed(1)};
const SP_CELL = ${z.spark.cell.toFixed(1)}; const SP_R = ${z.spark.r.toFixed(3)}; const SP_RMIN = ${z.spark.rMin.toFixed(3)};
const SP_SOFT = ${z.spark.soft.toFixed(3)}; const SP_EMAX = ${z.spark.softMax.toFixed(3)}; const SP_GMAX = ${z.spark.gainMax.toFixed(1)};
const SP_D0 = ${z.spark.dense[0].toFixed(2)}; const SP_D1 = ${z.spark.dense[1].toFixed(2)};
const SP_ROT_C = ${Math.cos(z.spark.rot).toFixed(6)}; const SP_ROT_S = ${Math.sin(z.spark.rot).toFixed(6)}; const SP_STRETCH = ${z.spark.stretch.toFixed(3)};
const SP_RATE = ${z.spark.rate.toFixed(3)}; const SP_RJIT = ${z.spark.rateJit.toFixed(3)}; const SP_LITW = ${z.spark.litW.toFixed(3)};
const SP_COX_A = ${R.cox[0]}; const SP_COX_B = ${R.cox[1]}; const SP_MINW = ${R.minWind.toFixed(2)};
const SP_SHARP = ${z.spark.sharp.toFixed(3)}; const SP_RES = ${z.spark.res.toFixed(3)}; const SP_LWMAX = ${Math.log(z.spark.waveMax).toFixed(5)};
const SU_GFULL = ${z.glitterFull.toFixed(2)}; const SU_GN0 = ${z.glitterNear[0].toFixed(1)}; const SU_GN1 = ${z.glitterNear[1].toFixed(1)}; const SU_MASK = ${z.maskFloor.toFixed(3)};
const SU_FCELL = ${z.foldCell.toFixed(3)}; const SU_FR_C = ${Math.cos(z.foldRot).toFixed(6)}; const SU_FR_S = ${Math.sin(z.foldRot).toFixed(6)}; const SU_FEDGE = ${z.foldEdge.toFixed(3)};
const SU_FCY0 = ${z.foldCycle[0].toFixed(2)}; const SU_FCY1 = ${z.foldCycle[1].toFixed(2)}; const SU_FO0 = ${z.foldOpen[0].toFixed(3)}; const SU_FO1 = ${z.foldOpen[1].toFixed(3)}; const SU_FOF = ${z.foldOpen[2].toFixed(3)};
const SU_FFAR0 = ${z.foldFar[0].toFixed(3)}; const SU_FFAR1 = ${z.foldFar[1].toFixed(3)}; const SU_FFARK = ${z.foldFar[2].toFixed(3)};
struct Surf { hs: vec4f, share: vec4f, reach: vec4f }   // hs.xyz each displacement tile's Hs at the boat (m), hs.w the parts on (SURF_BITS; 0: the water before); share.xyz the boat's bay shares, share.w the whitecaps' J0; reach.xy the slope gain's reach on the 85 and 12 m tiles (m of footprint)
fn suOn(bit: u32) -> bool { return (u32(SU.hs.w) & bit) != 0u; }`,nt=Object.freeze({boost:1,mtf:2,near:4,mask:8,glint:16,glitter:32,foam:64,sss:128,boostMirror:256,crest:512,jelly:1024,air:2048}),rt=Object.values(nt).reduce((e,t)=>e|t,0),it=rt&~nt.boostMirror,at=`
// web-ocean-3d's scattering lobe (MIT, notice above): Henyey-Greenstein at CR_G, normalised so its peak (looking straight into
// the sun) is 1; its tail keeps a little glow off-axis, so the term never snaps off as the sun leaves the frame's back half
fn crestPhase(cosT: f32) -> f32 { let gg = CR_G * CR_G; let d = max(1.0 + gg - 2.0 * CR_G * cosT, 1e-4); return (1.0 - gg) / (4.0 * 3.14159265 * d * sqrt(d)) * CR_NORM; }
fn slopeBoost(s: f32, k2m1: f32) -> f32 { return sqrt(1.0 + k2m1 * clamp(s, 0.0, 1.0)); }   // k2m1: the gain² − 1 (SU.reach.zw)
fn mtfMod(eta: f32, hs: f32) -> f32 { return clamp(1.0 + SU_MTF * eta / max(hs, 0.03), SU_MTF_LO, SU_MTF_HI); }
// v1's Smith masking for Beckmann slopes on the mirror (src/water.js: Λ by Abramowitz–Stegun 7.1.26's erf), floored at 0.45 (the
// light a facet masks still leaves the surface off the next wave); m2 the total mean-square slope
fn smithMask(nv: f32, m2: f32) -> f32 {
  let am = max(nv, 0.001) / (sqrt(max(1.0 - nv * nv, 1e-6)) * sqrt(max(m2, 1e-6)));
  let t = 1.0 / (1.0 + 0.3275911 * am);
  let ex = exp(-am * am);
  let erf = 1.0 - t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429)))) * ex;
  let lam = (erf - 1.0) * 0.5 + ex / (am * 3.5449077);
  return max(1.0 / (lam + 1.0), SU_MASK);
}
fn capDens(jS: f32, open: f32, jL: f32, j0: f32) -> f32 { return clamp((j0 - (jS + SU_LONGK * (jL - 1.0))) / SU_FSPAN, 0.0, 1.0) * open; }   // capDensity's twin
// stormCapDensity's twin
fn stormCapDens(jS: f32, open: f32, jL: f32, j0: f32, eta: f32, hs: f32) -> f32 {
  return capDens(jS, open, jL, j0 + SU_SCREST.z) * smoothstep(SU_SCREST.x, SU_SCREST.y, eta / max(hs, 0.05));
}
fn crestStretch(p: vec2f, wd: vec2f) -> vec2f { let a = dot(p, wd); let c = (wd.x * p.y - wd.y * p.x) / SU_SCREST.w; return vec2f(a * wd.x - c * wd.y, a * wd.y + c * wd.x); }   // crestStretch's twin
fn foamCover(d: f32, p: f32) -> f32 { return select(0.0, smoothstep(SU_FB0 - d, SU_FB1 - d, p) * sqrt(d), d > 0.0); }
// Ultra's sun lobe: its height-correlated Smith visibility, Schlick and floor (α ≥ 0.015: the sun a small area light) over
// the total mean-square slope a2; the distribution v1's Beckmann, not Ultra's GGX: GGX's long tails greyed the whole noon sea
// round the path (the follow camera's near deep water left the navy: hue −79° → −84°, chroma 31.5 → 28.1; frameLook.page.mjs)
fn glintGGX(n: vec3f, v: vec3f, l: vec3f, a2in: f32) -> vec4f {
  let a2 = max(a2in, SU_GFLOOR * SU_GFLOOR);
  // nv floored at 0.1 (v1's glint: a grazing facet's 1 / nv lit single pixels at dusk, the path's jumps)
  let h = normalize(l + v); let nh = max(dot(n, h), 1e-3); let nl = max(dot(n, l), 0.0); let nv = max(dot(n, v), 0.1); let vh = max(dot(v, h), 0.0);
  let nh2 = nh * nh; let D = exp(-(1.0 - nh2) / (nh2 * a2)) / (PI * a2 * nh2 * nh2);
  let vis = 0.5 / (nl * sqrt(nv * nv * (1.0 - a2) + a2) + nv * sqrt(nl * nl * (1.0 - a2) + a2) + 1e-5);
  let fs = 0.02 + 0.98 * pow(1.0 - vh, 5.0);
  return vec4f(min(D * vis * fs * nl, 40.0), D, nh, vh);
}
fn suHash12(p: vec2f) -> f32 { var p3 = fract(vec3f(p.x, p.y, p.x) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
// Ultra's Poisson count with mean lam from one uniform number (inverse CDF; a logistic normal for large means)
fn suPoisson(lam: f32, u: f32) -> f32 {
  if (lam > 6.0) { return max(0.0, lam + sqrt(lam) * log(u / (1.0 - u)) / 1.702); }
  var p = exp(-lam); var F = p; var n = 0.0;
  for (var k = 0; k < 14; k++) { if (u <= F) { break; } n += 1.0; p *= lam / n; F += p; }
  return n;
}
// one cell's glitter gain: its facet count over the mean lam (capped), shown in proportion to lam under SU_GFULL facets a cell
// (SURF.glitterFull: a cell that expects under a facet drew as a flat tile); glitterGain is its JS twin
fn suGlitterGain(count: f32, lam: f32) -> f32 { return mix(1.0, min(count / max(lam, 1e-4), SU_MMAX), min(lam / SU_GFULL, 1.0)); }
// Ultra's glitter: the lobe as a finite number of facets per cell (mean 1, the energy kept); the twinkle smoothed (SURF)
fn glitter(xz: vec2f, fw: f32, D: f32, nh: f32, vh: f32, t: f32) -> f32 {
  let lf = log2(max(fw, 1e-3)) + 1.0 + SU_CELL; let l0 = floor(lf);
  let per = SU_FACETS * D * nh * 6.8e-5 / (4.0 * max(vh, 0.05));
  var m = 0.0;
  for (var j = 0; j < 2; j++) {
    let l = l0 + f32(j); let sz = exp2(l); let cell = floor(xz / sz); let lam = per * sz * sz;
    let tt = t * SU_RATE + suHash12(cell + l * 17.17) * 64.0; let it = floor(tt);
    let n0 = suPoisson(lam, clamp(suHash12(cell * 1.31 + it * 3.7), 1e-4, 0.9999));
    let n1 = suPoisson(lam, clamp(suHash12(cell * 1.31 + (it + 1.0) * 3.7), 1e-4, 0.9999));
    m += select(lf - l0, 1.0 - (lf - l0), j == 0) * suGlitterGain(mix(n0, n1, smoothstep(0.0, 1.0, tt - it)), lam);
  }
  return m;
}
// the facets a square metre that mirror the sun toward the eye: the lobe's D over the sun's solid angle (6.8e-5 sr)
fn suFacetsPer(D: f32, nh: f32, vh: f32) -> f32 { return SU_FACETS * D * nh * 6.8e-5 / (4.0 * max(vh, 0.05)); }
// the sun's facets (SURF.spark; sunSparkAt is its JS twin): the gain on the lobe's mean at world xz (m) for a footprint fw (m),
// per facets a square metre, time t (s), vd the view's horizontal direction, gz the grazing share; mean 1 over cells. Two cell
// sizes blended by the footprint; a pixel reads its cell and the 3 nearest (a spot sits anywhere in its cell: no lattice)
fn suLitMean(c: f32) -> f32 {
  let w = SP_LITW;
  if (c < w) { return (c + w) * (c + w) / (4.0 * w); }
  if (c > 1.0 - w) { return 1.0 - (1.0 + w - c) * (1.0 + w - c) / (4.0 * w); }
  return c;
}
fn sunSpark(xz: vec2f, fw: f32, per: f32, t: f32, vd: vec2f, gz: f32) -> f32 {
  let lf = log2(max(fw, 1e-3)) + SP_CELL; let l0 = floor(lf);
  let rp = vec2f(xz.x * SP_ROT_C + xz.y * SP_ROT_S, -xz.x * SP_ROT_S + xz.y * SP_ROT_C);
  let vq = vec2f(vd.x * SP_ROT_C + vd.y * SP_ROT_S, -vd.x * SP_ROT_S + vd.y * SP_ROT_C); let st = 1.0 + (SP_STRETCH - 1.0) * gz;
  var m = 0.0;
  for (var j = 0; j < 2; j++) {
    let l = l0 + f32(j); let sz = exp2(l); let p = rp / sz; let lam = per * sz * sz;
    let cov = max(1.0 - exp(-lam), 1e-6); let dense = smoothstep(SP_D0, SP_D1, lam); let lm = suLitMean(cov);
    let e = clamp(SP_SOFT * fw / sz, 0.02, SP_EMAX); let b = floor(p - 0.5);
    var g = 0.0;
    for (var k = 0; k < 4; k++) {
      let cell = b + vec2f(f32(k & 1), f32(k >> 1)); let key = cell + l * 17.17;
      let tt = t * SP_RATE * (1.0 + SP_RJIT * (2.0 * suHash12(key * 0.91 + 2.3) - 1.0)) + suHash12(key) * 64.0;
      let it = floor(tt); let sn = sin(3.14159265 * (tt - it)); let env = 2.0 * sn * sn;
      let hk = key + it * vec2f(3.7, 5.3);
      let lit = clamp((cov - suHash12(hk * 1.31)) / (2.0 * SP_LITW) + 0.5, 0.0, 1.0);
      if (lit <= 0.0) { continue; }
      let c = vec2f(suHash12(hk + 0.7), suHash12(hk * 0.77 + 3.1));
      let r = SP_R * mix(SP_RMIN, 1.0, suHash12(hk * 1.91 + 5.3));
      let wt = pow(-log(max(suHash12(hk * 2.31 + 1.9), 1e-3)), 1.5) / 1.32934;
      let d = p - cell - c; let da = dot(d, vq); let db = d.y * vq.x - d.x * vq.y;
      let spot = (1.0 - smoothstep(r - e, r + e, length(vec2f(da / st, db)))) / (3.14159265 * (r * r + 0.2 * e * e) * st);
      g += lit * min(spot * wt * env / lm, SP_GMAX);
    }
    m += select(lf - l0, 1.0 - (lf - l0), j == 0) * mix(g, 1.0, dense);
  }
  return m;
}
// the sparks on the waves (SURF.spark, sparkWave's twin): the gain that turns the broad lobe (mean-square slope a2) into one
// SP_SHARP × as narrow over the pixel's normal (nh = n · h; hy = h's height), the two lobes' means matched over the resolved
// slopes (the clean sea's per-axis variance less the unresolved s2), so the light sits on the facets turned to the sun
fn sparkWave(nh: f32, hy: f32, a2: f32, s2: f32, windMs: f32) -> f32 {
  let as2 = SP_SHARP * a2;
  let sr = max(SP_RES * (0.5 * (SP_COX_A * max(windMs, SP_MINW) + SP_COX_B) - s2), 0.0);
  let t2n = (1.0 - nh * nh) / max(nh * nh, 1e-4); let t20 = (1.0 - hy * hy) / max(hy * hy, 1e-4);
  let lg = -t2n * (1.0 / as2 - 1.0 / a2) + log(a2 / as2) + log((as2 + 2.0 * sr) / (a2 + 2.0 * sr)) + t20 * (1.0 / (as2 + 2.0 * sr) - 1.0 / (a2 + 2.0 * sr));
  return exp(min(lg, SP_LWMAX));
}
// the whitecaps' fold on the 12 m tile (SURF.foldCell): x the turbulence at the cell's own place in the tile (1: no fold),
// y the weight on its foam's density (0 at the cell's edges and while its clock holds the fold back, 1 open); xz the warped
// point, L the tile (m), gx gy its derivatives, damp the depth's calm, t the time (s)
fn foldGate(id: vec2f, t: f32) -> f32 {
  let u = fract(t / mix(SU_FCY0, SU_FCY1, suHash12(id * 0.79 + 19.3)) + suHash12(id * 2.31 + 5.7));
  return smoothstep(SU_FO0 - SU_FOF, SU_FO0, u) * (1.0 - smoothstep(SU_FO1, SU_FO1 + SU_FOF, u));
}
fn foldCells(xz: vec2f, L: f32, layer: i32, gx: vec2f, gy: vec2f, damp: f32, t: f32) -> vec2f {
  let q = vec2f(SU_FR_C * xz.x - SU_FR_S * xz.y, SU_FR_S * xz.x + SU_FR_C * xz.y) / SU_FCELL;
  let id = floor(q); let f = q - id;
  let off = vec2f(suHash12(id + 0.37), suHash12(id * 1.73 + 11.1)) * L;
  let e = min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y));
  let tb = textureSampleGrad(tDisp, sRep, (xz + off) / L, layer, gx / L, gy / L).w;
  return vec2f(mix(1.0, tb, damp), smoothstep(0.0, SU_FEDGE, e) * foldGate(id, t));
}`,ot=e=>`
@group(0) @binding(0) var dst: texture_storage_2d_array<rgba16float, write>;
fn hash22(p: vec2f) -> vec2f { var p3 = fract(vec3f(p.x, p.y, p.x) * vec3f(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
fn modp(x: vec2f, p: f32) -> vec2f { return x - p * floor(x / p); }
fn voronoi(p: vec2f, period: f32) -> vec2f {
  let i = floor(p); let f = fract(p); var f1 = 8.0; var f2 = 8.0;
  for (var y = -1; y <= 1; y++) { for (var x = -1; x <= 1; x++) {
    let g = vec2f(f32(x), f32(y)); let o = hash22(modp(i + g, period)); let d = length(g + o - f);
    if (d < f1) { f2 = f1; f1 = d; } else if (d < f2) { f2 = d; }
  } }
  return vec2f(f1, f2);
}
// cauliflower whitewater: every Voronoi cell bulges (a dome over the distance to its edge, creased where cells meet), three scales
fn billow(uv: vec2f) -> f32 {
  let a = voronoi(uv * 7.0 + 0.3, 7.0); let b = voronoi(uv * 17.0 + 0.7, 17.0); let c = voronoi(uv * 41.0 + 0.1, 41.0);
  return 0.5 * sqrt(clamp((a.y - a.x) * 2.2, 0.0, 1.0)) + 0.32 * sqrt(clamp((b.y - b.x) * 2.2, 0.0, 1.0)) + 0.18 * sqrt(clamp((c.y - c.x) * 2.2, 0.0, 1.0));
}
@compute @workgroup_size(8, 8, 1) fn main(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= 256u || g.y >= 256u) { return; }
  let uv = (vec2f(g.xy) + 0.5) / 256.0;
  let a = voronoi(uv * 9.0, 9.0); let b = voronoi(uv * 23.0 + 0.5, 23.0); let c = voronoi(uv * 61.0, 61.0);
  let lace = 1.0 - smoothstep(0.0, 0.22, a.y - a.x);
  let fine = 1.0 - smoothstep(0.0, 0.16, b.y - b.x);
  let bubbles = 1.0 - smoothstep(0.15, 0.55, c.x);   // GLSL smoothstep(0.55, 0.15, x): the edges in order (WGSL)
  let v = lace * 0.55 + fine * 0.3 + bubbles * 0.25 + (1.0 - a.x) * 0.25;
  let e = 1.0 / 1024.0;
  let gr = vec2f(billow(uv + vec2f(e, 0.0)) - billow(uv - vec2f(e, 0.0)), billow(uv + vec2f(0.0, e)) - billow(uv - vec2f(0.0, e))) / (2.0 * e);
  textureStore(dst, vec2i(g.xy), ${e}, vec4f(clamp(v * 0.85, 0.0, 1.0), billow(uv), clamp(0.5 + gr / 64.0, vec2f(0.0), vec2f(1.0))));
}`,B=Object.freeze({sheet:Object.freeze([.06,.18]),mid:Object.freeze([.025,.07]),fine:Object.freeze([.008,.022]),mean:Object.freeze({m1:.62,m2:.67,b3:.75,fine:.84,fineD:.5}),hole:Object.freeze([.45,.1,.38,.88]),lo:.085,span:1.3}),V=Object.freeze({along:3.2,across:.55,binDeg:10,fade:Object.freeze([.35,.65]),fp:Object.freeze([.18,.55]),lo:.1,span:1.8,edge:Object.freeze([.08,.9])}),st=`
fn fpHash(c: vec2f, s: u32) -> f32 {
  var h = (bitcast<u32>(i32(c.x)) * 0x8da6b343u) ^ (bitcast<u32>(i32(c.y)) * 0xd8163841u) ^ (s * 0xcb1ab31fu);
  h = (h ^ (h >> 16u)) * 0x7feb352du; h = (h ^ (h >> 15u)) * 0x846ca68bu; h = h ^ (h >> 16u);
  return f32(h) * 2.3283064e-10;
}
fn fpNoise(p: vec2f) -> f32 {
  let i = floor(p); let f = p - i; let u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  let a0 = fpHash(i, 7u) * 6.2831853; let a1 = fpHash(i + vec2f(1.0, 0.0), 7u) * 6.2831853;
  let a2 = fpHash(i + vec2f(0.0, 1.0), 7u) * 6.2831853; let a3 = fpHash(i + vec2f(1.0, 1.0), 7u) * 6.2831853;
  let g0 = dot(vec2f(cos(a0), sin(a0)), f); let g1 = dot(vec2f(cos(a1), sin(a1)), f - vec2f(1.0, 0.0));
  let g2 = dot(vec2f(cos(a2), sin(a2)), f - vec2f(0.0, 1.0)); let g3 = dot(vec2f(cos(a3), sin(a3)), f - vec2f(1.0, 1.0));
  return mix(mix(g0, g1, u.x), mix(g2, g3, u.x), u.y);
}
fn fpFbm(p0: vec2f, oct: i32) -> f32 { var s = 0.0; var a = 0.5; var p = p0; for (var o = 0; o < oct; o++) { s += fpNoise(p) * a; p *= 2.0; a *= 0.5; } return s; }
fn fpBubbles(p: vec2f, salt: f32, rMin: f32, rMax: f32) -> f32 {
  let q = p + 0.9 * vec2f(fpNoise(p * 0.5 + vec2f(salt, 0.0)), fpNoise(p * 0.5 + vec2f(17.0 + salt, 17.0)));
  let c = floor(q); let l = q - c; var v = 9.0;
  for (var j = -1; j <= 1; j++) { for (var i = -1; i <= 1; i++) {
    let o = vec2f(f32(i), f32(j)); let h = c + o + vec2f(salt, 0.0);
    let r = mix(rMin, rMax, fpHash(h, 3u));
    v = min(v, length(o + vec2f(fpHash(h, 1u), fpHash(h, 2u)) * 0.9 + 0.05 - l) / r);
  } }
  return smoothstep(0.8, 1.25, v);
}
// the whitecaps' pattern at world xz (m) for a footprint fp (m a pixel), on the baked lace's scale
fn foamProc(p: vec2f, fp: f32) -> f32 {
  let u = p * 0.23;
  let dens = fpFbm(u * 4.0, 3) * 0.5 + 0.5;
  var m1 = ${B.mean.m1.toFixed(3)}; var m2 = ${B.mean.m2.toFixed(3)}; var b3 = ${B.mean.b3.toFixed(3)};
  var fine = ${B.mean.fine.toFixed(3)}; var fineD = ${B.mean.fineD.toFixed(3)};
  let kS = 1.0 - smoothstep(${B.sheet[0].toFixed(3)}, ${B.sheet[1].toFixed(3)}, fp);
  let kM = 1.0 - smoothstep(${B.mid[0].toFixed(3)}, ${B.mid[1].toFixed(3)}, fp);
  let kF = 1.0 - smoothstep(${B.fine[0].toFixed(3)}, ${B.fine[1].toFixed(3)}, fp);
  if (kS > 0.001) {
    let w = vec2f(fpFbm(u * 5.0, 2), fpFbm(u * 5.0 + vec2f(3.7, 9.1), 2));
    m1 += (smoothstep(-0.14, 0.06, fpFbm(u * 10.0 + w * 1.4, 3)) - m1) * kS;
  }
  if (kM > 0.001) {
    let w = vec2f(fpNoise(u * 12.0 + 1.3), fpNoise(u * 12.0 + 7.9));
    m2 += (smoothstep(-0.16, 0.04, fpFbm(u * 27.0 + w * 0.45, 3)) - m2) * kM;
    b3 += (fpBubbles(u * 29.0, 0.0, 0.06, 0.45) - b3) * kM;
  }
  if (kF > 0.001) {
    let v = p * 0.71;
    let g3 = fpBubbles(v * 29.0 + vec2f(5.3, 1.7), 0.0, 0.06, 0.45); let g4 = fpBubbles(v * 61.0, 31.0, 0.05, 0.42);
    fine += (g3 * (g4 * 0.3 + 0.7) * 0.55 + 0.45 - fine) * kF;
    fineD += (fpFbm(v * 16.0, 2) * 0.5 + 0.5 - fineD) * kF;
  }
  let big = m1 * (m2 * 0.45 + 0.55) * (b3 * 0.25 + 0.75);
  let raw = clamp(big * 0.6 + dens * 0.4, 0.0, 1.0) * 0.78 + clamp(fine * 0.8 + fineD * 0.2, 0.0, 1.0) * 0.22;
  return clamp((raw - ${B.lo.toFixed(3)}) / ${B.span.toFixed(3)}, 0.0, 1.0);
}
// the whitecaps' streaks (CAP_BREAK, capStreak's twin): 0-1, mean 0.5
fn capStreak(p: vec2f, rad: f32, fp: f32) -> f32 {
  let k = 1.0 - smoothstep(${V.fp[0].toFixed(3)}, ${V.fp[1].toFixed(3)}, fp);
  if (k <= 0.0) { return 0.5; }
  let bin = ${(V.binDeg*Math.PI/180).toFixed(8)}; let fb = rad / bin; let fk = floor(fb);
  let w1 = smoothstep(${V.fade[0].toFixed(3)}, ${V.fade[1].toFixed(3)}, fb - fk); let w0 = 1.0 - w1;
  var st = 0.0;
  for (var j = 0; j < 2; j++) {
    let wj = select(w0, w1, j == 1);
    if (wj > 0.0) {
      let a = (fk + f32(j)) * bin; let dr = vec2f(cos(a), sin(a));
      st += fpFbm(vec2f(dot(p, dr) / ${V.along.toFixed(3)}, (p.y * dr.x - p.x * dr.y) / ${V.across.toFixed(3)}), 2) * 1.6 * wj;
    }
  }
  st = st / sqrt(w0 * w0 + w1 * w1);
  return 0.5 + (smoothstep(-0.5, 0.5, st) - 0.5) * k;
}
// a whitecap's cover (capCoverSoft's twin): the pattern's erosion near, the pattern's expected share (a soft edge) where it has faded
fn capCoverSoft(d: f32, p: f32, fp: f32) -> f32 {
  if (d <= 0.0) { return 0.0; }
  let kS = 1.0 - smoothstep(${B.sheet[0].toFixed(3)}, ${B.sheet[1].toFixed(3)}, fp);
  return mix(smoothstep(${V.edge[0].toFixed(3)}, ${V.edge[1].toFixed(3)}, d), smoothstep(SU_FB0 - d, SU_FB1 - d, p), kS) * sqrt(d);
}
fn foamHoles(cover: f32, pat: f32, fp: f32) -> f32 {
  let kS = 1.0 - smoothstep(${B.sheet[0].toFixed(3)}, ${B.sheet[1].toFixed(3)}, fp);
  let h = ${B.hole[0].toFixed(3)} + ${(1-B.hole[0]).toFixed(3)} * smoothstep(${B.hole[1].toFixed(3)}, ${B.hole[2].toFixed(3)}, pat);
  return min(cover * mix(${B.hole[3].toFixed(3)}, h, kS) / ${B.hole[3].toFixed(3)}, 1.0);
}`,H=Object.freeze({gain:1.45,crisp:[1.05,1.075],crispW:.9,rag:.012,ragM:9,edgeM:28,edge:.5,edgeRatio:[.03,.12],slope:1.1,glint:.8,lumDown:.1,lumUp:.09,skyUp:.6,dark:.6,fres:.3}),ct=Object.freeze([30,60]),lt=Object.freeze({dark:.12,rip:.55,slope2:.006,meanPos:.205}),ut=Object.freeze([0,y(5),y(.9),y(.2)]),dt=Object.freeze({tex:1,gust:2,lanes:4,caps:8,streaks:16}),U=e=>Number.isInteger(e)?`${e}.0`:String(e),ft=(e=14)=>`
// a storage buffer, not a texture (the water's fragment stage is at the 16 sampled textures' limit): per texel two words,
// pack2x16float(wind x, z) and pack2x16float(mean, 0), read bilinear by hand
@group(2) @binding(${e}) var<storage, read> bWind: array<vec2u>;
const WT_N = ${U(256)}; const WT_EXT = ${U(S)};
fn wfxOn(b: u32) -> bool { return (u32(F.windfx.z + 0.5) & b) != 0u; }
fn wtTexel(i: i32, j: i32) -> vec3f { let q = bWind[u32(j) * u32(WT_N) + u32(i)]; return vec3f(unpack2x16float(q.x), unpack2x16float(q.y).x); }
// the texels bilinear at a point (texel centres at (i + 0.5) × 16 m from the square's corner; clamped at the edge)
fn wtSample(xz: vec2f) -> vec3f {
  let f = clamp(((xz - F.windfx.xy) / WT_EXT + 0.5) * WT_N - 0.5, vec2f(0.0), vec2f(WT_N - 1.0));
  let i0 = vec2i(min(floor(f), vec2f(WT_N - 2.0))); let t = f - vec2f(i0);
  let a = wtTexel(i0.x, i0.y); let b = wtTexel(i0.x + 1, i0.y); let c = wtTexel(i0.x, i0.y + 1); let d = wtTexel(i0.x + 1, i0.y + 1);
  return mix(mix(a, b, t.x), mix(c, d, t.x), t.y);
}
// v1's windEdge: the texture fades to the mean over its outer 15 % (its clamped edge smeared kilometre-long lines)
fn wtEdge(xz: vec2f) -> f32 { let q = abs(xz - F.windfx.xy) * (2.0 / WT_EXT); return 1.0 - smoothstep(0.82, 0.97, max(q.x, q.y)); }
fn wtMean() -> vec2f { return vec2f(cos(F.wind.y), sin(F.wind.y)) * F.wind.x; }
// the local wind vector (m/s) and the mean speed round it at a point; without a fill, the frame's wind everywhere
fn windLocal(xz: vec2f) -> vec3f {
  if (!wfxOn(${dt.tex}u)) { return vec3f(wtMean(), F.wind.x); }
  let s = wtSample(xz); let e = wtEdge(xz);
  let wv = mix(wtMean(), s.xy, e);
  return vec3f(wv, max(mix(length(wv), s.z, e), 0.3));
}`,pt=(e=14)=>`${ft(e)}
const WIND_RESP = array<f32, 4>(${ut.map(e=>e.toFixed(4)).join(`, `)});
// v1's rippleFactor at the local wind over the mean's (the composed sea already carries the mean's): the short cascades follow a gust
fn ripRel(localU: f32) -> f32 {
  let m = smoothstep(${U(h[0])}, ${U(h[1])}, F.wind.x);
  if (m < 1e-3) { return 1.0; }
  return smoothstep(${U(h[0])}, ${U(h[1])}, localU) / m * pow(localU / max(F.wind.x, 0.1), 1.5);
}
// W1: v1's gust weight at the displaced point xz (world), from the local wind wv (m/s), its speed and the mean round it
// fp: the pixel's footprint (m), aa: the ratio's change across the pixel (fwidth; the JS twin's filtering)
// the soft patch and its crisp contour (gustBody)
fn gustBody(r: f32, localU: f32, h: f32, rag: f32) -> f32 {
  let soft = (smoothstep(${v[0]} - h, ${v[1]} + h, r) * 0.7 + clamp((r - ${v[1]}) / ${(_-v[1]).toFixed(4)}, 0.0, 1.0) * 0.3)
    * smoothstep(${g[0]}, ${g[1]}, localU);
  let crisp = smoothstep(${H.crisp[0]} - h, ${H.crisp[1]} + h, r + rag) * smoothstep(1.0, 2.0, localU);
  return max(soft * ${H.gain}, crisp * ${H.crispW});
}
// from height (gustAirWeight): one read of the ratio, no downwind read
fn gustAir(localU: f32, aroundU: f32, aa: f32) -> f32 {
  let r = localU / aroundU; let h = 0.5 * aa;
  if (r <= ${v[0]} - h) { return 0.0; }
  return clamp(gustBody(r, localU, h, 0.0), 0.0, 1.0);
}
fn gustWeight(xz: vec2f, wv: vec2f, localU: f32, aroundU: f32, fp: f32, aa: f32) -> f32 {
  let r = localU / aroundU; let h = 0.5 * aa;
  if (r <= ${v[0]} - h) { return 0.0; }   // every term needs the local wind 3 % over the mean (rag: ± 1.2 %)
  let wd = wv / max(localU, 0.1);
  let downU = length(windLocal(xz + wd * ${U(H.edgeM)}).xy);   // the wind just downwind: still the old air at a front
  let fresh = r - downU / aroundU;
  let onset = smoothstep(1.0, 2.0, localU);
  let front = smoothstep(${H.edgeRatio[0]} - h, ${H.edgeRatio[1]} + h, fresh) * smoothstep(1.03 - h, 1.08 + h, r) * onset;
  let rag = spNoise(xz / ${U(H.ragM)}) * ${H.rag} * (1.0 - smoothstep(${U(.25*H.ragM)}, ${U(H.ragM)}, fp));
  return clamp(gustBody(r, localU, h, rag) + front * ${H.edge}, 0.0, 1.0);
}
// the gust weight averaged over a far pixel's footprint (the far water's shimmer fix): ax the footprint's major axis on the water
// (world m, the screen derivative of the point along the longer of the pixel's two sides), four taps over it (a box). A far row
// spans hundreds of metres at grazing, several gusts (~180 m): one sample at its centre flipped between a patch and the clear
// water as a camera heaved a few cm; the mean over the row is steady
fn gustBox(xz: vec2f, ax: vec2f, fp: f32, aa: f32) -> f32 {
  var g = 0.0;
  for (var k = 0; k < 4; k++) {
    let p = xz + ax * (f32(k) * 0.25 - 0.375);
    let wl = windLocal(p);
    g += 0.25 * gustWeight(p, wl.xy, length(wl.xy), wl.z, fp, aa);
  }
  return g;
}
// W1: the patch's fine ripples' slope gain (the gust's own 7 m and 23 m noise, no tiling)
// each noise faded to its mean (0) where the footprint fp (m) outgrows its scale (a far row read one point of it: a flicker)
fn gustFine(rest: vec2f, fp: f32) -> f32 { return max((spNoise(rest / 7.0) * 0.55 * (1.0 - smoothstep(1.75, 7.0, fp)) + spNoise(rest / 23.0 + 4.1) * 0.35 * (1.0 - smoothstep(5.75, 23.0, fp)) + 1.0) * ${H.slope}, 0.2); }
// W1: the sky a patch mirrors: its luminance toward the open sky above, capped, the hue kept (Tahoe stays navy)
fn gustSky(sky: vec3f, w: f32, open: vec3f) -> vec3f {
  let L = vec3f(0.2126, 0.7152, 0.0722); let Ls = max(dot(sky, L), 1e-5);
  let bright = smoothstep(0.8, 1.25, Ls / max(dot(open, L), 1e-5));
  let goal = dot(mix(open, sky * ${H.dark}, bright), L) / Ls;
  return sky * mix(1.0, clamp(goal, ${1-H.lumDown}, ${1+H.lumUp}), w);
}`,mt=`
struct Blend { w: f32, ox: i32, oz: i32, n: u32 }
@group(0) @binding(0) var<uniform> B: Blend;
@group(0) @binding(1) var<storage, read> prev: array<vec2u>;
@group(0) @binding(2) var<storage, read> cur: array<vec2u>;
@group(0) @binding(3) var<storage, read_write> dst: array<vec2u>;
fn texel(q: vec2u) -> vec4f { return vec4f(unpack2x16float(q.x), unpack2x16float(q.y)); }
@compute @workgroup_size(8, 8, 1) fn main(@builtin(global_invocation_id) g: vec3u) {
  let n = B.n;
  if (g.x >= n || g.y >= n) { return; }
  let i = g.y * n + g.x;
  let c = texel(cur[i]);
  // the previous fill's texel at the same world point (its centre a snap away: whole texels); outside it, the newest alone
  let p = vec2i(g.xy) + vec2i(B.ox, B.oz);
  var v = c;
  if (all(p >= vec2i(0)) && all(p < vec2i(i32(n)))) { v = mix(texel(prev[u32(p.y) * n + u32(p.x)]), c, B.w); }
  dst[i] = vec2u(pack2x16float(v.xy), pack2x16float(v.zw));
}`;function ht({device:e,reg:t,out:n,n:r=256}){let i=globalThis.GPUBufferUsage,a=globalThis.GPUShaderStage,o=r*r*8,s=[0,1].map(t=>e.createBuffer({label:`water-wind-fill-${t}`,size:o,usage:i.STORAGE|i.COPY_DST})),c=e.createBuffer({label:`water-wind-blend`,size:16,usage:i.UNIFORM|i.COPY_DST}),l=a.COMPUTE,u=e.createBindGroupLayout({label:`water-wind-blend`,entries:[{binding:0,visibility:l,buffer:{type:`uniform`}},{binding:1,visibility:l,buffer:{type:`read-only-storage`}},{binding:2,visibility:l,buffer:{type:`read-only-storage`}},{binding:3,visibility:l,buffer:{type:`storage`}}]}),d=[0,1].map(t=>e.createBindGroup({label:`water-wind-blend-${t}`,layout:u,entries:[{binding:0,resource:{buffer:c}},{binding:1,resource:{buffer:s[1-t]}},{binding:2,resource:{buffer:s[t]}},{binding:3,resource:{buffer:n}}]}));t.add(`water-wind-blend`,{layout:e.createPipelineLayout({bindGroupLayouts:[u]}),compute:{module:t.shader(`water-wind-blend`,mt),entryPoint:`main`}});let f=new ArrayBuffer(16),p=new Float32Array(f),m=new Int32Array(f),h=new Uint32Array(f),g=!1,_=0,v=-1,y={runs:0,w:1};return{slots:s,stats:y,set(t){if(y.w=t.w,g=!1,!(t.fills>0))return;let n=t.w>=1?t.fills:-1;n>=0&&n===v||(g=!0,v=n,_=t.slot,p[0]=Math.min(1,Math.max(0,t.w)),m[1]=t.off[0],m[2]=t.off[1],h[3]=r,e.queue.writeBuffer(c,0,f))},run(e,n){g&&(e.setPipeline(t.get(`water-wind-blend`)),e.setBindGroup(0,d[_]),e.dispatchWorkgroups(Math.ceil(r/8),Math.ceil(r/8)),n&&n.dispatches++,y.runs++)}}}var gt=dt.tex|dt.gust|dt.caps;function _t({view:e,layout:{offsets:t}}){let n=t.night,r=t.storm,i=t.rain;return e[n]===0&&e[n+1]===0&&e[n+2]===0&&e[n+3]===0&&e[r]===0&&e[r+1]===1&&e[r+2]===0&&e[r+3]===0&&e[i]===0&&e[i+1]===0&&e[i+2]===0&&e[i+3]===0&&e[t.mist]===0&&e[t.mist+1]===0&&e[t.windfx+2]===gt}function vt(e){return e.replace(/\bF\.(storm\.[xzw]|rain\.[xyzw]|night\.[xyzw]|mist\.[xy])\b/g,`0.0`).replace(/\bF\.storm\.y\b/g,`1.0`).replace(/\bF\.windfx\.z\b/g,gt+`.0`)}function yt(e,t,n,r,i=!1){if(e.phoneLoad)return;let a=e.group(`water-alt`),o=vt(r),s=e.shader(t,i?St(o).replaceAll(`CL.f.w`,`0.0`):o);e.add(t,{...n,vertex:{...n.vertex,module:s},fragment:{...n.fragment,module:s}}),e.group(a)}function bt(e,t){return t===0||e.view[e.layout.offsets.sun]>=0}function xt(e){let t=e.layout.offsets;return e.view[t.skyNoon]===1&&e.view[t.sun+1]>=.6}function St(e){return e.replaceAll(`F.skyNoon.x`,`1.0`).replaceAll(`LOW_SUN_POSSIBLE = true`,`LOW_SUN_POSSIBLE = false`)}var Ct={on:!1,tier:`none`,split:!1},wt=(e,t)=>Ct.on&&e.has?.(`${t}-under`)?`${t}-under`:t,Tt=(e,t)=>Ct.on&&e.has?.(`${t}-under-up`)?`${t}-under-up`:null,Et=`
fn scudHash(q: vec2f) -> f32 {
  var p = fract(q.xyx * vec3f(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}
fn scudNoise(q: vec2f) -> f32 {
  let p = floor(q); let f = fract(q); let u = f * f * (3.0 - 2.0 * f);
  return mix(mix(scudHash(p), scudHash(p + vec2f(1,0)), u.x),
             mix(scudHash(p + vec2f(0,1)), scudHash(p + vec2f(1,1)), u.x), u.y);
}
fn rainBase(c: vec3f, ray: vec3f, fog: vec3f) -> vec3f {
  let base = select(900.0, F.track.w, F.track.w > 0.0);
  if (ray.y <= 0.03 || F.cam.y >= base) { return c; }
  // At a dry eye only shade the part of the ceiling reached by this ray.
  let hit = F.cam.xz + ray.xz * ((base - F.cam.y) / ray.y);
  let bank = F.track.z * (1.0 - smoothstep(0.48, 1.15, distance(hit, F.cell.xy) / max(F.cell.z, 1.0)));
  let wet = max(smoothstep(0.03, 0.43, F.rain.x), bank) * (1.0 - smoothstep(base - 250.0, base, F.cam.y));
  if (wet <= 0.0) { return c; }
  // Resolve the distant lip on the same world plane as the shaft. Cap
  // the projected distance near the horizon so high octaves cannot crawl.
  let pos = F.cam.xz + ray.xz * min((base - F.cam.y) / ray.y, 12000.0);
  let q = (pos - F.track.xy * F.bow.w * 7.0) * 0.0014;
  let n = scudNoise(q);
  let billow = scudNoise(q * 2.31 + n);
  let folds = scudNoise(q * 5.7 + billow);
  let detail = scudNoise(q * 13.7 + folds);
  let f = 0.42*n + 0.27*billow + 0.2*folds + 0.11*detail;
  let lip = ray.y + (f - 0.5) * 0.17;
  let w = wet * smoothstep(0.032, 0.148, lip);
  var under = fog * (0.065 + 0.68 * f * f);
  if (F.rain.y > 0.0 && any(F.skyNoon.zw != vec2f(0.0))) {
    let strikeDir = vec3f(F.skyNoon.z, base * 0.88, F.skyNoon.w) - F.cam.xyz;
    let delta = (ray - normalize(strikeDir)) * 4.6;
    let halo = exp(-dot(delta, delta));
    let scatter = halo * (1.2 + 2.8 * halo * halo) * (0.25 + f);
    under += vec3f(0.65, 0.74, 1.0) * min(F.rain.y, 0.55) * scatter / max(F.params.x, 1e-6);
  }
  return mix(c, under, 0.985 * w);
}`,Dt=Object.freeze([[`viewProj`,`mat4x4f`,16],[`invViewProj`,`mat4x4f`,16],[`sun`,`vec4f`,4],[`cam`,`vec4f`,4],[`res`,`vec4f`,4],[`params`,`vec4f`,4],[`wind`,`vec4f`,4],[`water`,`vec4f`,4],[`sky`,`vec4f`,4],[`grid`,`vec4f`,4],[`moon`,`vec4f`,4],[`night`,`vec4f`,4],[`storm`,`vec4f`,4],[`rain`,`vec4f`,4],[`cell`,`vec4f`,4],[`front`,`vec4f`,4],[`bow`,`vec4f`,4],[`look`,`vec4f`,4],[`spume`,`vec4f`,4],[`windfx`,`vec4f`,4],[`under`,`vec4f`,4],[`underK`,`vec4f`,4],[`track`,`vec4f`,4],[`mist`,`vec4f`,4],[`skyNoon`,`vec4f`,4],[`hero`,`vec4f`,4]]);function Ot(e=Dt,t=256){let n={},r=0;for(let[t,,i]of e)n[t]=r,r+=i;let i=r*4,a=Math.ceil(i/t)*t;return Object.freeze({offsets:n,floats:r,bytes:i,stride:a,align:t})}function kt(e=Dt,t=`Frame`){return`struct ${t} {\n${e.map(([e,t])=>`  ${e}: ${t},`).join(`
`)}\n}`}function At({fields:e=Dt,slots:t=3,align:n=256}={}){let r=Ot(e,n),i=new Float32Array(r.stride/4*t),a=Array.from({length:t},(e,t)=>i.subarray(r.stride/4*t,r.stride/4*t+r.floats)),o=Object.fromEntries(e.map(([e,,t])=>[e,t])),s=-1,c=-1,l=a[0],u=null,d=e=>{let t=r.offsets[e];if(t==null)throw Error(`uniforms: no field "${e}"`);return t};return{layout:r,slots:t,data:i,get slot(){return s},get byteOffset(){return u??s*r.stride},pin(e=null){u=e},get view(){return l},begin(){return c++,s=c%t,l=a[s],s},set(e,t){let n=d(e),r=o[e];if(t.length!==r)throw Error(`uniforms: "${e}" takes ${r} floats, got ${t.length}`);for(let e=0;e<r;e++)l[n+e]=t[e]},set4(e,t,n=0,r=0,i=0){let a=d(e);l[a]=t,l[a+1]=n,l[a+2]=r,l[a+3]=i},mat4(e,t){this.set(e,t)},upload(e,t){e.writeBuffer(t,this.byteOffset,i.buffer,this.byteOffset,r.stride)},wgsl:()=>kt(e)}}var jt=`
struct NightU { m0: vec4f, m1: vec4f, m2: vec4f, p: vec4f, q: vec4f }
// m0..m2: the rows of the J2000 → world rotation (v2/sim/moon.js skyMatrix)   p: the band's HDR scale, the stars' scale, the faint stars' sigma (px), the twinkle's time
// q: the stars' count, the lights' count, the lights' radiance, the brightest stars' sigma (px)`,Mt=e=>`vec3f(${e.map(e=>e.toFixed(4)).join(`, `)})`,Nt=(e=2,t=0)=>`${jt}
@group(${e}) @binding(${t}) var<uniform> NU: NightU;
@group(${e}) @binding(${t+1}) var tMW: texture_2d<f32>;
@group(${e}) @binding(${t+2}) var tMWt: texture_2d<f32>;
@group(${e}) @binding(${t+3}) var sMW: sampler;
const MW_LOG1K = ${Math.log2(1+o).toFixed(6)}; const MW_K = ${o}.0; const MW_CONTRAST = ${a.bandContrast}; const MW_SAT = ${a.bandSaturation};
const MW_OUTER = ${Mt(a.bandOuter)};
fn toJ2000(d: vec3f) -> vec3f {
  return vec3f(NU.m0.x * d.x + NU.m1.x * d.y + NU.m2.x * d.z, NU.m0.y * d.x + NU.m1.y * d.y + NU.m2.y * d.z, NU.m0.z * d.x + NU.m1.z * d.y + NU.m2.z * d.z);
}
fn milkyWayUV(d: vec3f) -> vec2f {
  let e = toJ2000(d);
  let ra = atan2(e.y, e.x); let dec = asin(clamp(e.z, -1.0, 1.0));
  return vec2f(fract(0.5 - ra / 6.2831853), 0.5 - dec / 3.14159265);
}
fn milkyWay(d: vec3f) -> vec3f {
  if (NU.p.x <= 0.0) { return vec3f(0.0); }
  let uv = milkyWayUV(d);
  let en = textureSampleLevel(tMW, sMW, uv, 0.0).r;
  let x0 = (exp2(en * MW_LOG1K) - 1.0) / MW_K;
  let x = pow(x0, MW_CONTRAST);
  let tint = textureSampleLevel(tMWt, sMW, uv, 0.0).rgb * (255.0 / 127.5);
  let hue = mix(tint * MW_OUTER, tint, smoothstep(0.03, 0.3, x0));
  return mix(vec3f(1.0), hue, MW_SAT) * x * NU.p.x;
}`,W=Object.freeze({lum:.53,sat:1.6,dayDeg:[2,12]}),Pt=Object.freeze({size:17,pivot:50,slope:1.06,liftMid:-2,chroma:{blue:1.25,cyan:1.3,green:1.15,warm:1.06},blueTurn:-10,subtractive:.18,shoulder:[86,96],split:{shadowB:-2.5,highB:1.5},night:.35,dayDeg:[-4,6]}),Ft=[[.4124564,.3575761,.1804375],[.2126729,.7151522,.072175],[.0193339,.119192,.9503041]],It=[[3.2404542,-1.5371385,-.4985314],[-.969266,1.8760108,.041556],[.0556434,-.2040259,1.0572252]],Lt=[.95047,1,1.08883],Rt=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,zt=e=>e<=.0031308?12.92*e:1.055*e**(1/2.4)-.055;function Bt([e,t,n]){let r=[Rt(e),Rt(t),Rt(n)],i=e=>e>(6/29)**3?Math.cbrt(e):e/(3*(6/29)**2)+4/29,a=Ft.map((e,t)=>i((e[0]*r[0]+e[1]*r[1]+e[2]*r[2])/Lt[t]));return[116*a[1]-16,500*(a[0]-a[1]),200*(a[1]-a[2])]}function Vt([e,t,n]){let r=(e+16)/116,i=r+t/500,a=r-n/200,o=6/29,s=e=>e>o?e**3:3*o*o*(e-4/29),c=[s(i)*Lt[0],s(r),s(a)*Lt[2]];return It.map(e=>zt(Math.min(1,Math.max(0,e[0]*c[0]+e[1]*c[1]+e[2]*c[2]))))}var Ht=(e,t,n)=>{let r=Math.abs((e-t+540)%360-180);return Math.cos(Math.min(r/n,1)*Math.PI/2)**2};function Ut(e,t=Pt){let[n,r,i]=Bt(e),a=(n-t.pivot)/50,o=t.pivot+50*Math.tanh(a*t.slope)/Math.tanh(t.slope);o+=t.liftMid*Math.exp(-(((n-50)/28)**2));let s=Math.hypot(r,i),c=(Math.atan2(i,r)*180/Math.PI+360)%360,l=Ht(c,265,55),u=Ht(c,205,40),d=Ht(c,140,50),f=Math.max(0,1-l-u-d),p=1+((l*t.chroma.blue+u*t.chroma.cyan+d*t.chroma.green+f*t.chroma.warm)/Math.max(l+u+d+f,1e-6)-1)*Math.min(1,s/6),m=Math.min(s*p,80),h=t.lightTurn,g=h?h.turn*Gt(h.L[0],h.L[1],n)*Gt(h.C[0],h.C[1],s):0,_=c+(t.blueTurn+g)*l*Math.min(1,s/6);o-=t.subtractive*(m-s);let[v,y]=t.shoulder;o>v&&(o=v+(y-v)*Math.tanh((o-v)/(y-v)));let b=Math.min(1,Math.max(0,o/100)),x=m*Math.cos(_*Math.PI/180),S=m*Math.sin(_*Math.PI/180)+t.split.shadowB*(1-b)**2+t.split.highB*b*b;return Vt([Math.min(100,Math.max(0,o)),x,S])}function Wt(e=Pt){let t=e.size,n=new Uint8Array(t*t*t*4);for(let r=0;r<t;r++)for(let i=0;i<t;i++)for(let a=0;a<t;a++){let o=Ut([a/(t-1),i/(t-1),r/(t-1)],e),s=4*(a+t*(i+t*r));n[s]=Math.round(o[0]*255),n[s+1]=Math.round(o[1]*255),n[s+2]=Math.round(o[2]*255),n[s+3]=255}return n}var Gt=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},Kt=Object.freeze({turn:22,L:[25,35],C:[18,32],steps:32}),qt=(e,t=Pt,n=Kt)=>e>0?{...t,lightTurn:{turn:n.turn*Math.min(1,e),L:n.L,C:n.C}}:t,Jt=(e,t=Kt)=>Math.round(Math.min(1,Math.max(0,e))*t.steps)/t.steps;function Yt(e,t,n=Pt){let r=-1,i=i=>{let a=Jt(i);a!==r&&(r=a,e.queue.writeTexture({texture:t},Wt(qt(a,n)),{bytesPerRow:n.size*4,rowsPerImage:n.size},[n.size,n.size,n.size]))};return i(0),i}function Xt(e,t=Pt){let n=e.createTexture({label:`grade-lut`,size:[t.size,t.size,t.size],dimension:`3d`,format:`rgba8unorm`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});return{bake:Yt(e,n,t),view:n.createView({dimension:`3d`}),sampler:e.createSampler({label:`grade-lut`,magFilter:`linear`,minFilter:`linear`})}}var Zt=(e,t=Pt)=>t.night+(1-t.night)*Gt(t.dayDeg[0],t.dayDeg[1],e),Qt=(e,t=W)=>Gt(t.dayDeg[0],t.dayDeg[1],e),$t=[[.6274,.0691,.0164],[.3293,.9195,.088],[.0433,.0113,.8956]],en=[[1.6605,-.1246,-.0182],[-.5876,1.1329,-.1006],[-.0728,-.0083,1.1187]],tn=[[.856627153315983,.137318972929847,.11189821299995],[.0951212405381588,.761241990602591,.0767994186031903],[.0482516061458583,.101439036467562,.811302368396859]],nn=[[1.1271005818144368,-.1413297634984383,-.14132976349843826],[-.11060664309660323,1.157823702216272,-.11060664309660294],[-.016493938717834573,-.016493938717834257,1.2519364065950405]],rn=-12.47393,an=e=>`mat3x3f(${e.map(e=>e.map(e=>e.toFixed(9)).join(`, `)).join(`, `)})`,on=`
fn agxContrast(x: vec3f) -> vec3f { let x2 = x * x; let x4 = x2 * x2;
  return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232; }
fn agx(x0: vec3f) -> vec3f {
  var c = ${an(tn)} * (${an($t)} * x0);
  c = clamp((log2(max(c, vec3f(1e-10))) - ${rn}) / ${16.499999.toFixed(6)}, vec3f(0.0), vec3f(1.0));
  c = pow(max(${an(nn)} * agxContrast(c), vec3f(0.0)), vec3f(2.2));
  return clamp(${an(en)} * c, vec3f(0.0), vec3f(1.0));
}`,sn=Object.freeze({lum:1.62/W.lum,sat:1.2/W.sat,dayDeg:[-2,8],noon:Object.freeze({lum:.9/W.lum,sat:1.3/W.sat,deg:[20,40]})}),cn=(e,t=sn)=>Gt(t.noon.deg[0],t.noon.deg[1],e);function ln(e,t=sn,n=l){let r=Math.max(Gt(t.dayDeg[0],t.dayDeg[1],e),n.sky*c(e,n));return r>0?r:-(1-n.night)*f(e,n)}var un=Object.freeze({full:.15,none:.5}),dn=`
fn skyCurve(c: vec3f, lum: f32, sat: f32, k: f32) -> vec3f {
  let Y = max(dot(c, vec3f(0.2126, 0.7152, 0.0722)), 1e-6);
  return mix(c, max(vec3f(Y) + (c - vec3f(Y)) * sat, vec3f(0.0)) * lum, k);
}
// v2's sky radiance as v1's sky (SKY_MATCH), the polariser's day fade
// < 0: the night's dim (TWILIGHT.night), full overhead and lighter toward the horizon (TWILIGHT.horizon of it at the horizon,
// § 8.1's "a deep blue at the zenith, lighter toward the horizon"; the tree line stays a silhouette against the low sky); dy: the view's sine
fn skyMatch(c: vec3f, dy: f32) -> vec3f {
  if (F.look.w < 0.0) { return c * (1.0 + F.look.w * mix(${l.horizon.toFixed(2)}, 1.0, smoothstep(0.0, ${l.horizonSin.toFixed(2)}, dy))); }
  return skyCurve(c, matchLum(), matchSat(), F.look.w);
}
fn matchLum() -> f32 { return mix(${sn.lum.toFixed(4)}, ${sn.noon.lum.toFixed(4)}, F.skyNoon.x); }
fn matchSat() -> f32 { return mix(${sn.sat.toFixed(4)}, ${sn.noon.sat.toFixed(4)}, F.skyNoon.x); }
// the water's mirror: the match at grazing rays, none toward the vertical (MIRROR_SKY: the reflected ray's elevation sine); ÷ the
// water's keep (F.look.x, sim/exposure.js waterKeep): the mirror shows the drawn sky at the frame's exposure. With the sun high
// (F.skyNoon.x) it takes the polariser's curve too, so a grazing reflection is the sky as drawn (v1 mirrored its sky without
// the polariser, which under the noon fit left the far water a pale grey under a deep sky)
fn mirrorSky(c: vec3f, ry: f32) -> vec3f { let g = 1.0 - smoothstep(${un.full.toFixed(3)}, ${un.none.toFixed(3)}, ry);
  let m = skyCurve(c, matchLum() / select(1.0, F.look.x, F.look.x > 0.0), matchSat(), max(F.look.w, 0.0) * g);
  return skyCurve(m, ${W.lum.toFixed(2)}, ${W.sat.toFixed(2)}, F.look.z * g * F.skyNoon.x); }
// v1's polariser on the true sky: Y × lum, chroma round Y × sat, at F.look.z (main.js: skyStrength by the sun's height;
// 0 under ?grade=0 | lut)
fn polarSky(c: vec3f) -> vec3f { return skyCurve(c, ${W.lum.toFixed(2)}, ${W.sat.toFixed(2)}, F.look.z); }`,fn=dn,pn=Object.freeze({on:[.5,-6],recolour:.85,warm:[1,.48,.18],pale:[1,.85,.68],blue:[.26,.4,1],warmDeg:[[-1,70],[-6,50],[-12,30]],warmH:[[-1,.18],[-6,.1],[-12,.045]],stops:[.3,1.3,1.6,4],fill:.064,fillOn:[-2,-7],fillTau:2.9,fillOff:[-15,-18],fillSun:.35,fillLow:[.7,.4,.3]}),mn=e=>.2126*e[0]+.7152*e[1]+.0722*e[2],hn=e=>{let t=mn(e);return e.map(e=>e/t)},gn=Object.freeze({azDeg:299,b0:-16500,stripM:2500,lowDeg:[6,9],nearDeg:[10,25],soft:[30,.0047],earthM:636e4,strips:Object.freeze([[467,0],[1014,-150],[1063,-750],[1040,-600],[1042,-750],[878,-600],[886,-3750],[881,-1950],[739,-4350],[710,-13800],[710,-13800],[758,-18600],[637,-17100],[751,-24900],[652,-25350],[729,-28800],[652,-17550],[708,-18450],[599,-17700],[460,-15300],[549,-750],[961,-9150],[1052,-7500]].map(Object.freeze))}),_n=Math.PI/180,vn=(e=gn)=>({sun:[Math.sin(e.azDeg*_n),-Math.cos(e.azDeg*_n)],across:[Math.cos(e.azDeg*_n),Math.sin(e.azDeg*_n)]}),G=Object.freeze({deg:[2,5],gain:1.2,last:3,lastDeg:[1.5,-.5],soften:.3}),yn=.6,bn=Object.freeze({near:.45,far:.75,band:.3,gain:1.6,lod:2}),K=Object.freeze({zen:.4,hor:1,cover:.9,cloudK:.85,deckM:900,eyeK:.8,ridge:Object.freeze({base:ne.base,band:260,k:.92})}),xn=Object.freeze({a:15e-5,b:20,gain:22,mistK:.35}),Sn=xn.a,Cn=xn.b,q=Object.freeze({Rg:6360,Rt:6460,rayleigh:[.005802,.013558,.0331],rayleighH:8,mie:.003996,mieAbs:.0044,mieH:1.2,mieG:.8,ozone:[65e-5,.001881,85e-6],ozoneCentre:25,ozoneWidth:15,albedo:.1}),J=Object.freeze({trans:[256,64],ms:[32,32],view:[256,128],transSteps:40,msSteps:20,msDirs:8,viewSteps:32,format:`rgba16float`}),Y=Object.freeze({size:32,slices:32,maxKm:64,substeps:4}),X=Object.freeze({bands:8,az:8}),wn=`struct Light { sky: vec4f, sun: vec4f, irrR: vec4f, irrG: vec4f, irrB: vec4f }`,Tn=Object.freeze({terrain:1.1,forest:.75,desat:.6,nightDeg:[-6,2]}),Z=Object.freeze({hazeK:.15,mistK:.35,mistGain:2,tint:{near:[600,2200],far:[2500,14e3],farK:.55,rich:1.5,value:.85},slate:[.0252,.0612,.1274],treeFar:[.0908,.1413,.1946],treeHaze:{far:[1500,11e3],farK:.7,colour:[.105,.158,.172]},albedoK:.35,albedoNear:6e3,albedoFar:18e3,farRock:{tint:[.6,.76,1],far:[4e3,16e3],dayDeg:[0,6]},cavitySky:.8,rough:.9,coverRough:.5,coverGraze:[.15,.45]}),Q=Object.freeze({near:1500,L:18e3,H:1500,dusk:0,sun:1,lobe:4,lowDeg:[4,25],max:.55,up:.04,shade:[.34,.45,.8],shadeK:.85,shadeDim:.8,shadeDeg:[1,5],goneDeg:[-2,0],goneK:.45}),En=Object.freeze({illuminance:18,discDeg:.2665,discCos:Math.cos(.2665*Math.PI/180),lakeAltKm:1.897}),Dn=e=>{let t=Math.min(1,Math.max(0,(-2-e)/12));return t*t*(3-2*t)},[On,kn]=J.trans,[An,jn]=J.ms,[Mn,Nn]=J.view,$=e=>`vec3f(${e.map(e=>e.toFixed(4)).join(`, `)})`;function Pn(e=pn){let t=e=>e.toFixed(5),n=e=>t(Math.sin(e*Math.PI/180)),r=e=>`select(mix(${t(e[1][1])}, ${t(e[2][1])}, clamp((${t(e[1][0])} - e) / ${t(e[1][0]-e[2][0])}, 0.0, 1.0)), mix(${t(e[0][1])}, ${t(e[1][1])}, clamp((${t(e[0][0])} - e) / ${t(e[0][0]-e[1][0])}, 0.0, 1.0)), e > ${t(e[1][0])})`;return`
const LOW_SUN_POSSIBLE = true;
fn twilightSky(d: vec3f, c: vec3f) -> vec3f {
  if (!LOW_SUN_POSSIBLE) { return c; }
  let s = normalize(F.sun.xyz);
  let k = (1.0 - smoothstep(${n(e.on[1])}, ${n(e.on[0])}, s.y)) * ${t(e.recolour)};   // in as the sun sinks (WGSL's smoothstep needs low < high)
  if (k <= 0.0) { return c; }
  let e = asin(clamp(s.y, -1.0, 1.0)) * 57.29578;
  let fl = (1.0 - smoothstep(${n(e.fillOn[1])}, ${n(e.fillOn[0])}, s.y)) * exp(min(0.0, e - ${t(e.fillOn[1])}) / ${t(e.fillTau)}) * smoothstep(${n(e.fillOff[1])}, ${n(e.fillOff[0])}, s.y) * ${t(e.fill*a.airglow)};
  let h = max(d.y, 0.0);
  let ca = dot(normalize(vec3f(d.x, 0.0, d.z) + vec3f(1e-5, 0.0, 0.0)), normalize(vec3f(s.x, 0.0, s.z) + vec3f(1e-5, 0.0, 0.0)));
  let hdeg = ${r(e.warmDeg)}; let hw = ${r(e.warmH)};
  let lobe = pow(max(ca, 0.0), log(0.5) / log(cos(hdeg * 0.0174533)));
  let u = h / max(hw * lobe, 1e-4);   // the arch: the band's height × the lobe, so it lowers and thins away from the sun's bearing
  let wW = 1.0 - smoothstep(${t(e.stops[0])}, ${t(e.stops[1])}, u); let wB = smoothstep(${t(e.stops[2])}, ${t(e.stops[3])}, u);
  let tint = ${$(hn(e.warm))} * wW + ${$(hn(e.pale))} * max(1.0 - wW - wB, 0.0) + ${$(hn(e.blue))} * wB;
  let Y = dot(c, vec3f(0.2126, 0.7152, 0.0722));
  let shape = (1.0 + ${t(e.fillSun)} * ca) * (${t(e.fillLow[0])} + ${t(e.fillLow[1])} * exp(-h / ${t(e.fillLow[2])}));
  return mix(c, Y * tint, k) + tint * (fl * shape);
}`}var Fn=`
const AIR_Z = ${$(a.airColour)}; const AIR_H = ${$(a.airHorizon)}; const DOME_C = ${$(a.domeColour)};
const AIRGLOW = ${a.airglow}; const DOME_K = ${(a.band*a.domes).toFixed(4)}; const MOON_HALO = ${a.moonHalo}; const MOON_SKY = ${a.moonSky.toFixed(1)};
fn vanRhijn(cosZ: f32) -> f32 { return 1.0 / sqrt(1.0 - 0.9724 * (1.0 - cosZ * cosZ)); }
fn moonShare() -> f32 { return pow(clamp(F.moon.w, 0.0, 1.0), 1.2) * smoothstep(-2.0, 10.0, asin(clamp(F.moon.y, -1.0, 1.0)) * 57.29578); }
// v1's NIGHT_LAND (round 5, 2026-11-07: "land not pure black"): a cool light on the land and the lake's body by night, as an
// irradiance added to the sky's (the terrain, the forest, the boulders, the water's body); 0 by day, × the moon's lift
// fix/snowline: v1's starlit lift at the drawn sky's share of the airglow (NIGHT.airSky), as the world's sky light (skyRad): one
// source, so the land, the trees, the props and the lake's body are never lit by more night sky than the sky shows
fn nightLand() -> vec3f { return ${$(a.landColour)} * (${(a.landLift*a.airSky).toFixed(5)} * F.night.x); }
// fix/night-trees: the far forest's starlit lift (NIGHT.farTree): once the night's share of the airglow (the drawn sky's) put the far
// crowns at pure black under the darker night, the tree line stopped reading against the water and the sky. A small cool light on the
// crowns past farTree.near m only (the near trees and the ground keep nightLand), × the night's level squared (dusk unchanged)
fn farTreeNight(p: vec3f) -> vec3f {
  let k = clamp(F.night.x, 0.0, 1.0);
  return ${$(a.landColour)} * (${a.farTree.lift.toFixed(4)} * k * k * smoothstep(${a.farTree.near[0].toFixed(1)}, ${a.farTree.near[1].toFixed(1)}, length(p - F.cam.xyz)));
}
// airK: the airglow's weight. The light the sky casts (the world's sky light, the clouds, the haze) takes all of it; the sky
// as drawn, and as the water mirrors it, takes NIGHT.airSky (nightSkyShown: v1's dark zenith, so the stars and the band read)
fn nightSky(d: vec3f) -> vec3f { return nightSkyK(d, 1.0); }
// fix/v2-night-town-glow: the towns' domes in the drawn sky at NIGHT.domeSky, as the airglow at airSky (both were v1's ratio in the
// light the sky casts; the drawn sky cut only the airglow, so the domes stood 12 × over it and the clear night read orange-brown
// over South Lake Tahoe and Reno up to 30° high): a faint warm glow a few degrees over the towns' bearings
fn nightSkyShown(d: vec3f) -> vec3f { return nightSkyKD(d, ${a.airSky.toFixed(3)}, ${a.domeSky.toFixed(3)}); }
fn nightSkyK(d: vec3f, airK: f32) -> vec3f { return nightSkyKD(d, airK, 1.0); }
// the towns' light domes alone (HDR): by the direction's true bearing and height, so they stay low over the towns
fn nightDomes(d: vec3f) -> vec3f {
  // the bearing: atan2(0, 0) is indeterminate in WGSL (straight up, as the clouds' key asks: it gave NaN on Metal), so it is 0 there
  let az = select(atan2(d.x, -d.z) * 57.29578, 0.0, abs(d.x) + abs(d.z) < 1e-6); let alt = max(asin(clamp(d.y, -1.0, 1.0)) * 57.29578, 0.0);
  var dome = 0.0;
${i.map(e=>`  { let da0 = abs(az - ${e.az.toFixed(1)}); let da = min(da0, 360.0 - da0); dome += ${e.a} * exp(-(da / ${e.w.toFixed(1)}) * (da / ${e.w.toFixed(1)})) * exp(-alt / ${e.h.toFixed(1)}); }`).join(`
`)}
  return DOME_C * dome * DOME_K * F.night.y * AIRGLOW;
}
// domeK: the domes' weight (the clouds' haze takes NIGHT.cloudDomes of them, at the cloud's own height: render/clouds.js)
fn nightSkyKD(d: vec3f, airK: f32, domeK: f32) -> vec3f {
  let vr = vanRhijn(max(d.y, 0.0));
  let air = mix(AIR_Z, AIR_H, smoothstep(2.5, 5.5, vr)) * sqrt(vr) * (F.night.x * airK);
  // the moon's glow: the airglow's own level without the moon's lift, × the moon's share, a wide and a tight lobe
  let c = max(dot(d, F.moon.xyz), 0.0);
  let halo = AIR_Z * MOON_HALO * moonShare() * F.night.x / (1.0 + MOON_SKY * moonShare()) * (0.1 + pow(c, 24.0) * 2.0 + pow(c, 200.0) * 6.0);
  return (air + halo) * AIRGLOW + nightDomes(d) * domeK;
}
${Pn()}`,In=`
const PI = 3.14159265359;
const Rg = ${q.Rg.toFixed(1)}; const Rt = ${q.Rt.toFixed(1)};
const RAYLEIGH = vec3f(${q.rayleigh.join(`, `)});
const MIE_S = ${q.mie}; const MIE_A = ${q.mieAbs}; const MIE_G = ${q.mieG};
const OZONE = vec3f(${q.ozone.join(`, `)});
const ALBEDO = ${q.albedo};
const TW = ${On}.0; const TH = ${kn}.0; const MW = ${An}.0; const MH = ${jn}.0; const VW = ${Mn}.0; const VH = ${Nn}.0;
struct Medium { sR: vec3f, sM: f32, ext: vec3f }
fn medium(r: f32) -> Medium {
  let h = max(r - Rg, 0.0);
  let dR = exp(-h / ${q.rayleighH.toFixed(1)}); let dM = exp(-h / ${q.mieH}); let dO = max(0.0, 1.0 - abs(h - ${q.ozoneCentre.toFixed(1)}) / ${q.ozoneWidth.toFixed(1)});
  var m: Medium; m.sR = RAYLEIGH * dR; m.sM = MIE_S * dM; m.ext = m.sR + vec3f((MIE_S + MIE_A) * dM) + OZONE * dO; return m;
}
// the nearest t >= 0 where the ray meets the sphere of radius R about the origin, or -1
fn raySphere(o: vec3f, d: vec3f, R: f32) -> f32 {
  let b = dot(o, d); let c = dot(o, o) - R * R; let disc = b * b - c;
  if (disc < 0.0) { return -1.0; }
  let s = sqrt(disc); let t0 = -b - s; let t1 = -b + s;
  if (t0 >= 0.0) { return t0; } if (t1 >= 0.0) { return t1; } return -1.0;
}
fn transUV(r: f32, mu: f32) -> vec2f {
  let H = sqrt(Rt * Rt - Rg * Rg); let rho = sqrt(max(r * r - Rg * Rg, 0.0));
  let d = max(0.0, -r * mu + sqrt(max(r * r * (mu * mu - 1.0) + Rt * Rt, 0.0)));
  let dmin = Rt - r; let dmax = rho + H;
  return vec2f((d - dmin) / (dmax - dmin), rho / H);
}
fn uvToRMu(uv: vec2f) -> vec2f {
  let H = sqrt(Rt * Rt - Rg * Rg); let rho = H * uv.y; let r = sqrt(rho * rho + Rg * Rg);
  let dmin = Rt - r; let dmax = rho + H; let d = dmin + uv.x * (dmax - dmin);
  var mu = 1.0; if (d > 0.0) { mu = (H * H - rho * rho - d * d) / (2.0 * r * d); }
  return vec2f(r, clamp(mu, -1.0, 1.0));
}
fn phaseR(c: f32) -> f32 { return 3.0 / (16.0 * PI) * (1.0 + c * c); }
fn phaseM(c: f32) -> f32 { let g = MIE_G; let g2 = g * g; return 3.0 / (8.0 * PI) * (1.0 - g2) * (1.0 + c * c) / ((2.0 + g2) * pow(1.0 + g2 - 2.0 * g * c, 1.5)); }
fn horizonElev(r: f32) -> f32 { return -acos(min(1.0, Rg / r)); }
fn skyViewV(e: f32, eh: f32) -> f32 {
  if (e > eh) { let s = sqrt((e - eh) / (PI * 0.5 - eh)); return (1.0 - s) * 0.5; }
  let s = sqrt((eh - e) / (PI * 0.5 + eh)); return (1.0 + s) * 0.5;
}
fn skyViewElev(v: f32, eh: f32) -> f32 {
  if (v < 0.5) { let s = 1.0 - 2.0 * v; return eh + (PI * 0.5 - eh) * s * s; }
  let s = 2.0 * v - 1.0; return eh - (PI * 0.5 + eh) * s * s;
}
fn skyViewUV(d: vec3f, eh: f32) -> vec2f {
  let e = asin(clamp(d.y, -1.0, 1.0)); let az = atan2(d.z, d.x);
  return vec2f(az / (2.0 * PI) + 0.5, skyViewV(e, eh));
}`,Ln=`
fn transAt(r: f32, mu: f32) -> vec3f {
  var uv = transUV(r, mu);
  uv = (vec2f(0.5) + clamp(uv, vec2f(0.0), vec2f(1.0)) * vec2f(TW - 1.0, TH - 1.0)) / vec2f(TW, TH);
  return textureSampleLevel(tT, sLin, uv, 0.0).rgb;
}
// the sun's transmittance at p, zero when the planet stands between
fn sunT(p: vec3f, s: vec3f) -> vec3f {
  let r = length(p);
  if (raySphere(p, s, Rg) >= 0.0) { return vec3f(0.0); }
  return transAt(r, dot(p, s) / r);
}`,Rn=`${In}
@group(0) @binding(0) var outT: texture_storage_2d<rgba16float, write>;
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= ${On}u || g.y >= ${kn}u) { return; }
  let uv = vec2f(f32(g.x) / (TW - 1.0), f32(g.y) / (TH - 1.0));
  let rm = uvToRMu(uv); let r = rm.x; let mu = rm.y;
  let o = vec3f(0.0, r, 0.0); let d = vec3f(sqrt(max(1.0 - mu * mu, 0.0)), mu, 0.0);
  // to the top of the air: the table's rays never meet the ground (x = 1 is the ray tangent to it, transUV clamps every lower one
  // there and each reader zeroes them with its own planet test). A ground stop here made the tangent column a half path (f32 at
  // the tangent hits the ground or not by rounding): the sun 0.04° over the dip read twice the light, a flash on the boat and the
  // forest as a moving sun set (the day clock, 2026-11-13)
  let tEnd = raySphere(o, d, Rt);
  let ds = max(tEnd, 0.0) / ${J.transSteps}.0;
  var od = vec3f(0.0);
  for (var i = 0; i < ${J.transSteps}; i++) { let p = o + d * ((f32(i) + 0.5) * ds); od += medium(length(p)).ext * ds; }
  textureStore(outT, vec2i(g.xy), vec4f(exp(-od), 1.0));
}`,zn=`${In}
@group(0) @binding(0) var tT: texture_2d<f32>;
@group(0) @binding(1) var sLin: sampler;
@group(0) @binding(2) var outM: texture_storage_2d<rgba16float, write>;
${Ln}
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= ${An}u || g.y >= ${jn}u) { return; }
  let u = (f32(g.x) + 0.5) / MW; let v = (f32(g.y) + 0.5) / MH;
  let mus = u * 2.0 - 1.0; let r = clamp(Rg + v * (Rt - Rg), Rg + 0.01, Rt - 0.01);
  let o = vec3f(0.0, r, 0.0); let s = vec3f(sqrt(max(1.0 - mus * mus, 0.0)), mus, 0.0);
  var L2 = vec3f(0.0); var Fm = vec3f(0.0);
  const SQ = ${J.msDirs};
  for (var i = 0; i < SQ; i++) { for (var j = 0; j < SQ; j++) {
    let th = PI * (f32(i) + 0.5) / f32(SQ); let ph = 2.0 * PI * (f32(j) + 0.5) / f32(SQ);
    let d = vec3f(sin(th) * cos(ph), cos(th), sin(th) * sin(ph));
    let w = sin(th) * (PI / f32(SQ)) * (2.0 * PI / f32(SQ));
    let tTop = raySphere(o, d, Rt); let tG = raySphere(o, d, Rg);
    var tEnd = tTop; if (tG >= 0.0) { tEnd = tG; }
    let ds = max(tEnd, 0.0) / ${J.msSteps}.0;
    var T = vec3f(1.0); var l = vec3f(0.0); var f = vec3f(0.0);
    for (var k = 0; k < ${J.msSteps}; k++) {
      let p = o + d * ((f32(k) + 0.5) * ds); let m = medium(length(p));
      let sc = m.sR + vec3f(m.sM); let ext = max(m.ext, vec3f(1e-6)); let Ts = exp(-m.ext * ds);
      let S1 = sc * sunT(p, s) / (4.0 * PI);
      l += T * (S1 - S1 * Ts) / ext;
      f += T * (sc - sc * Ts) / ext;
      T *= Ts;
    }
    if (tG >= 0.0) { let pg = o + d * tG; let n = normalize(pg); l += T * ALBEDO / PI * sunT(pg, s) * max(dot(n, s), 0.0); }
    L2 += l * w; Fm += f * w;
  } }
  L2 /= 4.0 * PI; Fm /= 4.0 * PI;
  textureStore(outM, vec2i(g.xy), vec4f(L2 / max(vec3f(1.0) - Fm, vec3f(1e-3)), 1.0));
}`,Bn=`
fn msAt(r: f32, mus: f32) -> vec3f {
  let uv = vec2f(mus * 0.5 + 0.5, clamp((r - Rg) / (Rt - Rg), 0.0, 1.0));
  return textureSampleLevel(tM, sLin, uv, 0.0).rgb;
}`,Vn=e=>`${e}
@group(0) @binding(0) var<uniform> F: Frame;
${In}
@group(1) @binding(0) var tT: texture_2d<f32>;
@group(1) @binding(1) var tM: texture_2d<f32>;
@group(1) @binding(2) var sLin: sampler;
@group(1) @binding(3) var outV: texture_storage_2d<rgba16float, write>;
${Ln}${Bn}
// M5e: the storm's haze (v1: the fog's density × (1 + 22 × haze), steel grey): extra Mie at the lake, decaying over
// 0.8 km of height, in the marches that have the frame (the sky view and the aerial perspective; the LUT bakes have none)
fn mediumHaze(r: f32) -> Medium { return medium(r); }   // #18 r2: the rain's haze is v1's height fog now (AP_READ stormFog), not extra Mie
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) g: vec3u) {
  if (g.x >= ${Mn}u || g.y >= ${Nn}u) { return; }
  let u = (f32(g.x) + 0.5) / VW; let v = (f32(g.y) + 0.5) / VH;
  let rCam = Rg + F.sky.z; let eh = horizonElev(rCam);
  let e = skyViewElev(v, eh); let az = (u - 0.5) * 2.0 * PI;
  let d = vec3f(cos(e) * cos(az), sin(e), cos(e) * sin(az));
  let o = vec3f(0.0, rCam, 0.0); let s = normalize(F.sun.xyz);
  let tTop = raySphere(o, d, Rt); let tG = raySphere(o, d, Rg);
  var tEnd = tTop; if (tG >= 0.0) { tEnd = tG; }
  let ds = max(tEnd, 0.0) / ${J.viewSteps}.0;
  let c = dot(d, s); let pR = phaseR(c); let pM = phaseM(c);
  var T = vec3f(1.0); var L = vec3f(0.0);
  for (var k = 0; k < ${J.viewSteps}; k++) {
    let p = o + d * ((f32(k) + 0.5) * ds); let rp = length(p); let m = mediumHaze(rp);
    let ext = max(m.ext, vec3f(1e-6)); let Ts = exp(-m.ext * ds);
    let S = (m.sR * pR + vec3f(m.sM * pM)) * sunT(p, s) * F.storm.y + (m.sR + vec3f(m.sM)) * msAt(rp, dot(p, s) / rp);
    L += T * (S - S * Ts) / ext;
    T *= Ts;
  }
  if (tG >= 0.0) { let pg = o + d * tG; let n = normalize(pg); L += T * ALBEDO / PI * sunT(pg, s) * max(dot(n, s), 0.0); }
  textureStore(outV, vec2i(g.xy), vec4f(L, 1.0));
}`,Hn=e=>`${e}
@group(0) @binding(0) var<uniform> F: Frame;
${In}
@group(1) @binding(0) var tT: texture_2d<f32>;
@group(1) @binding(1) var tM: texture_2d<f32>;
@group(1) @binding(2) var sLin: sampler;
@group(1) @binding(3) var outS: texture_storage_3d<rgba16float, write>;
@group(1) @binding(4) var outT: texture_storage_3d<rgba16float, write>;
@group(1) @binding(5) var tV: texture_2d<f32>;
@group(1) @binding(6) var sView: sampler;
${wn}
@group(1) @binding(7) var<storage, read_write> LIGHT: Light;
${Ln}${Bn}
// M5e: the storm's haze (v1: the fog's density × (1 + 22 × haze), steel grey): extra Mie at the lake, decaying over
// 0.8 km of height, in the marches that have the frame (the sky view and the aerial perspective; the LUT bakes have none)
fn mediumHaze(r: f32) -> Medium { return medium(r); }   // #18 r2: the rain's haze is v1's height fog now (AP_READ stormFog), not extra Mie
${Fn}
fn skyRad(d: vec3f) -> vec3f { return twilightSky(d, textureSampleLevel(tV, sView, skyViewUV(d, horizonElev(Rg + F.sky.z)), 0.0).rgb * F.sky.x) + nightSkyShown(d); }   // fix/snowline: the world's sky light is the sky as drawn (NIGHT.airSky of the airglow, NIGHT.domeSky of the domes), one source: the land never outshines the sky behind it
// fix(v2) terrain shadow: the sky's irradiance on a face of any normal, as v1's environment map gives it (its diffuse:
// the whole sky cube, the bright horizon and the sun's own side included; a ray under the horizon reads the horizon's
// haze, as render/towns.js envAt), projected once a frame onto L1 spherical harmonics: ${X.bands} bands of equal solid
// angle × ${X.az} azimuths, one sample a thread of the first workgroup (a band under the horizon reads the horizon in
// its azimuth), summed by halves in workgroup memory. E(n) = a + b · n per channel (a = Σ L dω / 4, b = Σ L ω dω / 2: the cosine
// lobe's L1 convolution), so a uniform sky gives π L to every face and nothing to a face turned from a lit upper half.
// The readers (SKY_READ skyIrrN) pay three dot products a pixel.
var<workgroup> shA: array<vec3f, ${X.bands*X.az}>; var<workgroup> shX: array<vec3f, ${X.bands*X.az}>;
var<workgroup> shY: array<vec3f, ${X.bands*X.az}>; var<workgroup> shZ: array<vec3f, ${X.bands*X.az}>;
fn shDir(k: u32) -> vec3f {
  let i = k % ${X.bands}u; let j = k / ${X.bands}u;
  let ph = (f32(j) + 0.5) * 2.0 * PI / ${X.az}.0; let y = 1.0 - (f32(i) + 0.5) * 2.0 / ${X.bands}.0;
  let r = sqrt(max(1.0 - y * y, 0.0));
  return vec3f(cos(ph) * r, y, sin(ph) * r);
}
fn skyIrradianceSH(li: u32) {
  let d = shDir(li);
  var L: vec3f;
  if (d.y > 0.03) { L = skyRad(d); } else { let h = normalize(vec2f(d.x, d.z)); L = skyRad(normalize(vec3f(h.x, 0.03, h.y))); }
  shA[li] = L; shX[li] = L * d.x; shY[li] = L * d.y; shZ[li] = L * d.z;
  // the sums by halves (6 steps for 64)
  for (var h = ${X.bands*X.az/2}u; h > 0u; h = h >> 1u) {
    workgroupBarrier();
    if (li < h) { shA[li] += shA[li + h]; shX[li] += shX[li + h]; shY[li] += shY[li + h]; shZ[li] += shZ[li + h]; }
  }
  if (li == 0u) {
    let dw = 4.0 * PI / ${X.bands*X.az}.0;
    let a = shA[0] * dw * 0.25; let bx = shX[0] * dw * 0.5; let by = shY[0] * dw * 0.5; let bz = shZ[0] * dw * 0.5;
    LIGHT.irrR = vec4f(a.r, bx.r, by.r, bz.r); LIGHT.irrG = vec4f(a.g, bx.g, by.g, bz.g); LIGHT.irrB = vec4f(a.b, bx.b, by.b, bz.b);
  }
}
const APN = ${Y.size}u; const APS = ${Y.slices}u; const APMAX = ${Y.maxKm.toFixed(1)}; const SUB = ${Y.substeps}u;
// M5e: the storm's haze is lit by the sky as a whole (v1's fog colour: a steel grey at 0.62 of the sunlit level), not only by the
// shaded sun: the extra Mie's share of the medium scatters the sky's mean radiance
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) g: vec3u, @builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_index) li: u32) {
  if (wid.x == 0u && wid.y == 0u) { skyIrradianceSH(li); }   // fix(v2) terrain shadow: the sky's harmonics (the first workgroup)
  if (g.x >= APN || g.y >= APN) { return; }
  if (g.x == 0u && g.y == 0u) {
    // the frame's light on a level surface at the lake, once for every shader (render/sky.js SKY_READ LIGHT): the sky's
    // irradiance (four 45° samples × π) and the sun's (its transmittance at the camera)
    LIGHT.sky = vec4f(PI * 0.25 * (skyRad(vec3f(0.7071, 0.7071, 0.0)) + skyRad(vec3f(-0.7071, 0.7071, 0.0)) + skyRad(vec3f(0.0, 0.7071, 0.7071)) + skyRad(vec3f(0.0, 0.7071, -0.7071))), 1.0);
    let rC = Rg + F.sky.z; let sd = normalize(F.sun.xyz);
    LIGHT.sun = vec4f(F.sky.x * transAt(rC, sd.y) * max(sd.y, 0.0) * step(0.0, raySphere(vec3f(0.0, rC, 0.0), sd, Rg) * -1.0) * F.storm.y, 1.0);   // M5e: the storm cell's shade at the eye
  }
  let uv = (vec2f(g.xy) + 0.5) / f32(APN);
  let ndc = vec2f(uv.x * 2.0 - 1.0, 1.0 - uv.y * 2.0);
  let a = F.invViewProj * vec4f(ndc, 1.0, 1.0); let b = F.invViewProj * vec4f(ndc, 0.0, 1.0);   // the far plane: f32-safe (render/shaders.js viewDir)
  let d = normalize(b.xyz / b.w - a.xyz / a.w);
  let rCam = Rg + F.sky.z; let o = vec3f(0.0, rCam, 0.0); let s = normalize(F.sun.xyz);
  let c = dot(d, s); let pR = phaseR(c); let pM = phaseM(c);
  var T = vec3f(1.0); var L = vec3f(0.0); var t0 = 0.0;
  for (var k = 0u; k < APS; k++) {
    let w = f32(k + 1u) / f32(APS); let t1 = APMAX * w * w;
    let ds = (t1 - t0) / f32(SUB);
    for (var q = 0u; q < SUB; q++) {
      let p = o + d * (t0 + (f32(q) + 0.5) * ds); let rp = length(p); let m = mediumHaze(rp);
      let ext = max(m.ext, vec3f(1e-6)); let Ts = exp(-m.ext * ds);
      let S = (m.sR * pR + vec3f(m.sM * pM)) * sunT(p, s) * F.storm.y + (m.sR + vec3f(m.sM)) * msAt(rp, dot(p, s) / rp);
      L += T * (S - S * Ts) / ext;
      T *= Ts;
    }
    t0 = t1;
    textureStore(outS, vec3i(i32(g.x), i32(g.y), i32(k)), vec4f(L * F.sky.x, 1.0));
    textureStore(outT, vec3i(i32(g.x), i32(g.y), i32(k)), vec4f(T, 1.0));
  }
}`,Un=`fn stormFogColour() -> vec3f {
  let e = normalize(F.sun.xyz).y;
  let light = min(1.0, (max(e, 0.0) + ${p.floor.toFixed(3)}) / ${(Math.sin(8.5*Math.PI/180)+p.floor).toFixed(6)});
  // v1's MIST (night 0x3a4452, dawn 0xd9cfc2, day 0xc8d3dc, linear) by the sun's sine
  var mist = mix(vec3f(0.693, 0.624, 0.540), vec3f(0.578, 0.651, 0.716), clamp((e - 0.08) / 0.3, 0.0, 1.0));
  if (e < 0.08) { mist = mix(vec3f(0.0423, 0.0578, 0.0844), vec3f(0.693, 0.624, 0.540), clamp((e + 0.05) / 0.13, 0.0, 1.0)); }
  let steel = vec3f(0.86, 0.92, 1.0) * 0.62;
  // A distant shaft lives beneath the anvil, in shade, even when
  // the eye is still in sunlight outside the local haze.
  let shaft = F.track.z * (1.0 - smoothstep(0.0, 0.8, F.rain.z));
  return mix(mix(mist * 2.0, steel, 0.85 * F.rain.z), steel * 0.52, shaft) * (0.6 * light / max(F.params.x, 1e-6));
}`,Wn=`
// Slanted rain shaft seen from land, lake or air. Clip the eye-to-surface segment to the
// underside of the deck and the lake, then to a wind-sheared cylinder.
// Its crosswind bands travel with the cell, including on a clear approach.
// x is optical depth, y is its illuminated fraction near the channel.
fn shaftDepth(dir: vec3f, rangeM: f32) -> vec2f {
  if (F.track.z <= 0.0) { return vec2f(0.0); }
  let top = F.track.w;
  let drift = F.track.xy;
  let slope = 0.32 * drift;
  let origin = F.cam.xz - F.cell.xy - slope * (top - F.cam.y);
  let v = dir.xz + slope * dir.y;
  let radius = max(F.cell.z * 0.94, 1.0);
  let vv = max(dot(v, v), 1e-7);
  let t = -dot(origin, v) / vv;
  let offset = origin + t * v;
  let halfPath = sqrt(max(0.0, (radius * radius - dot(offset, offset)) / vv));
  var first = max(0.0, t - halfPath);
  var last = min(rangeM, t + halfPath);
  if (abs(dir.y) > 1e-6) {
    let y = (vec2f(0.0, top) - F.cam.y) / dir.y;
    first = max(first, min(y.x, y.y));
    last = min(last, max(y.x, y.y));
  } else if (F.cam.y < 0.0 || F.cam.y > top) { return vec2f(0.0); }
  if (last <= first) { return vec2f(0.0); }
  // Integrate several parcels through the chord. A band evaluated at
  // the midpoint alone pivots with the eye and projects as radial lines.
  let ds = (last - first) * 0.25;
  var path = 0.0;
  var lit = 0.0;
  let pulse = F.rain.y > 0.0 && any(F.skyNoon.zw != vec2f(0.0));
  for (var i = 0; i < 4; i++) {
    let tM = first + (f32(i) + 0.5) * ds;
    let parcel = origin + tM * v;
    let along = dot(parcel, drift);
    let crossM = dot(parcel, vec2f(-drift.y, drift.x));
    let fold = sin(crossM * 0.0038 + along * 0.0016);
    // Wind-aligned sheets share the cell frame. A soft margin and
    // denser inner curtains keep an approach readable against water.
    let sheet = sin(along * 0.0013 + crossM * 0.012 + fold * 1.5);
    let rain = 0.82 + 0.21 * fold + 0.16 * sheet;
    let density = rain * (1.0 - smoothstep(0.28, 1.0, length(parcel) / radius));
    path += density;
    if (pulse) {
      let delta = (F.cam.xz - F.skyNoon.zw + dir.xz * tM) / 1150.0;
      lit += density * exp(-dot(delta, delta));
    }
  }
  return vec2f(0.00045 * F.track.z * path * ds, lit / max(path, 1e-5));
}

// #18 r2: v1's storm haze (src/core/sky.js valley mist, src/core/farLook.js, src/weather/storm.js, src/daylight.js): an
// exponential height fog, density A·exp(−y / B) integrated along the view ray (Quilez). v1's A is FOG_A × mistK (0.35, the
// far look) × (1 + 22 × haze); its fair share is v2's aerial perspective, so A here is the storm's share, FOG_A × 0.35 × 22
// × haze; B = FOG_B. The colour, no phase: v1's mist by the sun's height × lum × light × mistGain (2), moved 0.85 × haze of
// the way to the storm's steel grey (0.62 of a sunlit white × light × (0.86, 0.92, 1)); lum is a sunlit white at 0.6 on
// screen, so here ÷ the exposure factor. 0 with no storm.
fn stormPath(p: vec3f) -> vec2f {
  if (F.storm.x < 0.5 || (F.rain.z <= 0.0 && F.track.z <= 0.0)) { return vec2f(0.0); }
  let A = ${Sn} * ${xn.mistK} * ${xn.gain.toFixed(1)} * F.rain.z; let invB = ${(1/Cn).toFixed(6)};
  // the fog is in the air: a point under the water (the lake bed seen through it) is fogged only to where its ray meets the
  // surface. Integrated on down, exp(−y / B) grows under y = 0 and the shallows' bed went a pale sheet round the dark deep
  // water: the "hole" in the storm water (2026-11-18)
  var q = p;
  if (p.y < 0.0 && F.cam.y > 0.0) { q = F.cam.xyz + (p - F.cam.xyz) * (F.cam.y / (F.cam.y - p.y)); }
  let ray = q - F.cam.xyz; let dist = max(length(ray), 1e-3);
  var dy = ray.y / dist; if (abs(dy) < 1e-3) { dy = 1e-3; }
  let integral = A / invB * exp(-invB * F.cam.y) * (1.0 - exp(-invB * dy * dist)) / dy;
  let shaft = shaftDepth(ray / dist, dist);
  return vec2f(max(0.0, integral + shaft.x), shaft.y * shaft.x / max(integral + shaft.x, 1e-5));
}
fn stormFog(p: vec3f) -> f32 { return 1.0 - exp(-stormPath(p).x); }
${Un}
fn shaftColour(lit: f32) -> vec3f {
  return stormFogColour() + vec3f(0.62, 0.74, 1.0) * (lit * min(F.rain.y, 0.55) * 3.0 / max(F.params.x, 1e-6));
}
fn throughStorm(c: vec3f, path: vec2f) -> vec3f {
  return mix(c, shaftColour(path.y), 1.0 - exp(-path.x));
}
// the overcast's grey (the storm mist x STORM_OVERCAST.gain): the deck above the horizon and the storm foam's white take it
fn stormMurkColour() -> vec3f { return stormFogColour() * ${bn.gain.toFixed(2)}; }
// the storm deck's grey seen at elevation sine e (dark overhead, lighter toward the horizon's rain): STORM_DECK
fn stormDeckColour(e: f32) -> vec3f { return stormFogColour() * mix(${K.hor.toFixed(2)}, ${K.zen.toFixed(2)}, smoothstep(0.0, 0.6, e)); }
// how much of the dark deck a view direction d sees: v1's cellMask (F.cell: x, z, radius, cover) where d meets the deck
// (STORM_DECK.deckM m up; the horizon's rays capped at 40 km), x the storm's dark ramp, gone in the clearing's gold; 0 fair
fn stormDeckK(d: vec3f) -> f32 {
  let t = min(max(${K.deckM.toFixed(1)} - F.cam.y, 50.0) / max(d.y, 0.02), 40000.0);
  // the view's own cell, or, under the core (the eye in the cell: the rain overhead), most of the sky dark whatever the view (eyeK)
  return max(stormCellAt(F.cam.xz + d.xz * t), stormCellAt(F.cam.xz) * ${K.eyeK.toFixed(2)});
}
// v1's cellMask at q (F.cell: x, z, radius, cover; the trailing side stretched) x the storm's dark ramp, gone in the gold; 0 fair
fn stormCellAt(q: vec2f) -> f32 {
  if (F.storm.x < 0.5) { return 0.0; }
  let rel = q - F.cell.xy; let a = rel.x * F.track.x + rel.y * F.track.y;   // the cell's drift: the frame's track row (v2/sim/storm.js)
  let rel2 = rel + F.track.xy * (min(a, 0.0) * -0.45);
  let m = (1.0 - smoothstep(0.38, 1.0, length(rel2) / max(F.cell.z, 1.0))) * F.cell.w;
  return clamp(m, 0.0, 1.0) * smoothstep(0.25, 0.75, F.storm.z) * (1.0 - F.storm.w);
}
// a cloud of the key that lies over the land or the water (premultiplied light, a its transmittance), seen along d, under the
// storm (2026-12-01): its light taken to the deck's grey as the sky draw takes the key, by the view's cell (stormDeckK) or the
// sky's overcast ramp, the larger. The key's far clouds carry the clear sky's haze (clouds.js cloudHazeSky); laid raw over the
// far peaks they stood as bright blue slivers above the ridge under a dark storm sky. 0 fair: the key unchanged
fn stormKeyOver(k: vec4f, d: vec3f) -> vec4f {
  if (F.storm.x < 0.5) { return k; }
  let w = max(stormDeckK(d), smoothstep(0.4, 1.0, F.storm.z) * (1.0 - F.storm.w));
  return vec4f(mix(k.rgb, stormDeckColour(max(d.y, 0.0)) * (1.0 - k.a), w * ${K.cover.toFixed(2)}), k.a);
}
// the cloud on the ridges: land above the deck's base is inside the deck (STORM_DECK.ridge), its edge ragged with the height
// (a slow value of x and z, no texture), as dark as the deck there; under the cell only (stormDeckK along the view), 0 fair
fn stormRidge(p: vec3f) -> f32 {
  if (F.storm.x < 0.5) { return 0.0; }
  let rag = (sin(p.x * 0.0021 + sin(p.z * 0.0017) * 2.0) + sin(p.z * 0.0029 + p.x * 0.0008)) * 70.0;
  let inC = smoothstep(${(K.ridge.base-K.ridge.band).toFixed(1)}, ${K.ridge.base.toFixed(1)}, p.y + rag);
  return inC * stormCellAt(p.xz) * ${K.ridge.k.toFixed(2)};
}
`,Gn=`
${Wn}
fn aerial(col: vec3f, px: vec2f, p: vec3f) -> vec3f { return throughStorm(aerialAir(col, px, p), stormPath(p)); }
fn aerialAir(col: vec3f, px: vec2f, p: vec3f) -> vec3f {
  let dk = length(p - F.cam.xyz) * 0.001;
  let w = sqrt(min(dk, ${Y.maxKm.toFixed(1)}) / ${Y.maxKm.toFixed(1)});
  let uvw = vec3f(px * F.res.zw, max(w - ${(.5/Y.slices).toFixed(6)}, ${(.5/Y.slices).toFixed(6)}));
  let near = min(w * ${Y.slices}.0, 1.0);   // nearer than the first slice: fade in from no air
  let S = textureSampleLevel(tS, sLin, uvw, 0.0).rgb * near;
  let T = mix(vec3f(1.0), textureSampleLevel(tTr, sLin, uvw, 0.0).rgb, near);
  return col * T + S;
}
// fix(v2) mountains: the land's air as v1's (src/core/post.js: mix(lit, aerial, hazeK); src/core/sky.js: the valley mist, the
// far look's mistK and mistGain): the aerial perspective kept at LAND_LOOK.hazeK, v1's fair mist over it, the storm's on top
fn fairMist(p: vec3f) -> f32 {
  let A = ${Sn} * ${xn.mistK}; let invB = ${(1/Cn).toFixed(6)};
  let ray = p - F.cam.xyz; let dist = max(length(ray), 1e-3);
  var dy = ray.y / dist; if (abs(dy) < 1e-3) { dy = 1e-3; }
  let integral = A / invB * exp(-invB * F.cam.y) * (1.0 - exp(-invB * dy * dist)) / dy;
  // Only distant low terrain and its trees collect wisps. Fade with the
  // endpoint elevation and the eye so a climb never reveals a flat sheet.
  if (F.mist.y <= 0.0 || dist < 140.0 || p.y > 44.0 || F.cam.y > 210.0) {
    return clamp(1.0 - exp(-integral), 0.0, 1.0);
  }
  let q = p.xz - F.mist.zw * 0.35;
  let folds = sin(dot(q, vec2f(0.009, 0.013)) + sin(q.x * 0.021)) * 0.5
            + sin(dot(q, vec2f(0.036, -0.023))) * 0.22;
  let low = 1.0 - smoothstep(2.0, 28.0 + folds * 20.0, p.y);
  let veil = F.mist.y * low * smoothstep(140.0, 850.0, dist) * (1.0 - smoothstep(25.0, 210.0, F.cam.y));
  return clamp(1.0 - exp(-integral - veil * (0.18 + folds * 0.17)), 0.0, 1.0);
}
fn fairMistColour() -> vec3f {
  let e = normalize(F.sun.xyz).y;
  let light = min(1.0, (max(e, 0.0) + ${p.floor.toFixed(3)}) / ${(Math.sin(8.5*Math.PI/180)+p.floor).toFixed(6)});
  var mist = mix(vec3f(0.693, 0.624, 0.540), vec3f(0.578, 0.651, 0.716), clamp((e - 0.08) / 0.3, 0.0, 1.0));
  if (e < 0.08) { mist = mix(vec3f(0.0423, 0.0578, 0.0844), vec3f(0.693, 0.624, 0.540), clamp((e + 0.05) / 0.13, 0.0, 1.0)); }
  return mist * ${Z.mistGain.toFixed(1)} * (0.6 * light / max(F.params.x, 1e-6));
}
// the day's light for v1's constant far colours (1 by day, v1's daylight f.light: the sky's light under the knee)
fn dayLight() -> f32 { return min(1.0, (max(normalize(F.sun.xyz).y, 0.0) + ${p.floor.toFixed(3)}) / ${(Math.sin(8.5*Math.PI/180)+p.floor).toFixed(6)}); }
// 2026-12-02 (the clear-water round): the far ridges' layering. The air above kept its strength at LAND_LOOK.hazeK (v1's mountains),
// so ridge behind ridge stood as one flat dark hump. LAND_HAZE: a share of the horizon sky as drawn in that azimuth (its low sun's
// band and glow too), by the distance past near m (1 − e^(−(d − near) / L)), thinner with the height of the land (e^(−y / 2H): the
// ray's mean height over the lake), stronger at the golden hour (× 1 + dusk × duskW) and toward a low sun (× 1 + sun × the
// bearing's lobe), at most max; none nearer than near m (the approved near shores) and none under the storm (its own mist)
fn landHaze(col: vec3f, p: vec3f) -> vec3f {
  let ray = p - F.cam.xyz; let d = length(ray);
  if (d <= ${Q.near.toFixed(1)} || F.storm.x > 0.5) { return col; }
  let dh = normalize(vec3f(ray.x, 0.0, ray.z) + vec3f(1e-5, 0.0, 0.0));
  let s = normalize(F.sun.xyz); let sh = normalize(vec3f(s.x, 0.0, s.z) + vec3f(1e-5, 0.0, 0.0));
  let low = 1.0 - smoothstep(${Math.sin(Q.lowDeg[0]*Math.PI/180).toFixed(5)}, ${Math.sin(Q.lowDeg[1]*Math.PI/180).toFixed(5)}, s.y);
  let gone = smoothstep(${Math.sin(Q.goneDeg[0]*Math.PI/180).toFixed(5)}, ${Math.sin(Q.goneDeg[1]*Math.PI/180).toFixed(5)}, s.y);   // 1 with the sun up, 0 once it is gone from the land's air
  let lobe = pow(max(dot(dh, sh), 0.0), ${Q.lobe.toFixed(1)}) * low * gone;
  var k = (1.0 - exp(-(d - ${Q.near.toFixed(1)}) / ${Q.L.toFixed(1)})) * exp(-max(p.y, 0.0) / ${(2*Q.H).toFixed(1)});
  k = min(k * (1.0 + ${Q.dusk.toFixed(2)} * duskW() + ${Q.sun.toFixed(2)} * lobe), ${Q.max.toFixed(2)}) * mix(${Q.goneK.toFixed(2)}, 1.0, gone);
  // Low valleys hold more air than exposed crests. Restore separation
  // between the second and third ridges when looking down from a wing.
  let valley = F.skyNoon.y * smoothstep(280.0, 920.0, F.cam.y) * (1.0 - smoothstep(120.0, 1250.0, p.y));
  k += (1.0 - k) * 0.14 * valley * smoothstep(2600.0, 13500.0, d) * gone;
  let hd = normalize(vec3f(dh.x, ${Q.up.toFixed(3)}, dh.z));
  // away from a low sun, and everywhere once it has set, the air over the land stands in the earth's shadow: its blue, not the band's glow
  let hz = duskGlow(hd, skyRadianceShown(hd)); let sd = 1.0 - smoothstep(${Math.sin(Q.shadeDeg[0]*Math.PI/180).toFixed(5)}, ${Math.sin(Q.shadeDeg[1]*Math.PI/180).toFixed(5)}, s.y);
  let away = max(pow(max(-dot(dh, sh), 0.0), 1.5) * sd, 1.0 - gone) * duskW() * ${Q.shadeK.toFixed(2)};
  let shade = vec3f(${Q.shade.map(e=>(e/(.2126*Q.shade[0]+.7152*Q.shade[1]+.0722*Q.shade[2])).toFixed(4)).join(`, `)}) * (dot(hz, vec3f(0.2126, 0.7152, 0.0722)) * ${Q.shadeDim.toFixed(2)});
  return mix(col, mix(hz, shade, away), k);
}
fn aerialLand(col: vec3f, px: vec2f, p: vec3f) -> vec3f {
  let a = landHaze(mix(col, aerialAir(col, px, p), ${Z.hazeK.toFixed(3)}), p);
  return mix(throughStorm(mix(a, fairMistColour(), fairMist(p)), stormPath(p)), stormDeckColour(normalize(p - F.cam.xyz).y), stormRidge(p));   // the ridges' cloud (STORM_DECK.ridge), the deck's grey at that elevation (it meets the sky behind)
}
// v1's depth tint (src/terrain-mesh.js depthTint): within tint.near a little darker and richer, past tint.far toward far
fn depthTint(col: vec3f, p: vec3f, far: vec3f) -> vec3f {
  let d = length(p - F.cam.xyz);
  let near = 1.0 - smoothstep(${Z.tint.near[0].toFixed(1)}, ${Z.tint.near[1].toFixed(1)}, d);
  let farW = smoothstep(${Z.tint.far[0].toFixed(1)}, ${Z.tint.far[1].toFixed(1)}, d);
  let lum = dot(col, vec3f(0.3, 0.55, 0.15));
  let rich = mix(vec3f(lum), col, ${Z.tint.rich.toFixed(2)}) * ${Z.tint.value.toFixed(2)};
  return mix(mix(col, max(rich, vec3f(0.0)), near), far, farW * ${Z.tint.farK.toFixed(2)});
}
// T3: the forest's depth tint (the cards and the canopy): the near richness as depthTint's, then toward LAND_LOOK.treeHaze
fn depthTintTree(col: vec3f, p: vec3f) -> vec3f {
  let H = LAND_LOOK_TREE_HAZE;
  let d = length(p - F.cam.xyz);
  let near = 1.0 - smoothstep(${Z.tint.near[0].toFixed(1)}, ${Z.tint.near[1].toFixed(1)}, d);
  let farW = smoothstep(${Z.treeHaze.far[0].toFixed(1)}, ${Z.treeHaze.far[1].toFixed(1)}, d);
  let lum = dot(col, vec3f(0.3, 0.55, 0.15));
  let rich = mix(vec3f(lum), col, ${Z.tint.rich.toFixed(2)}) * ${Z.tint.value.toFixed(2)};
  // fix/snowline: the haze a far forest fades into is never brighter than the sky light it stands under (LIGHT.sky, which is the
  // sky as drawn: one source). dayLight()'s floor kept a quarter of the noon haze through the night, so under the night's long
  // exposure the far forested slopes glowed pale blue-white over a dark sky (they read as snow at 21:23); by day the sky light
  // is many times the haze and nothing changes
  let hz = H * min(dayLight(), dot(LIGHT.sky.rgb, vec3f(0.2126, 0.7152, 0.0722)) / (${Math.PI.toFixed(5)} * max(dot(H, vec3f(0.2126, 0.7152, 0.0722)), 1e-6)));
  return mix(mix(col, max(rich, vec3f(0.0)), near), hz, farW * ${Z.treeHaze.farK.toFixed(2)});
}
const LAND_LOOK_TREE_HAZE = vec3f(${Z.treeHaze.colour.map(e=>e.toFixed(4)).join(`, `)});
fn aerialParts(px: vec2f, p: vec3f, Tout: ptr<function, vec3f>) -> vec3f {
  let dk = length(p - F.cam.xyz) * 0.001;
  let w = sqrt(min(dk, ${Y.maxKm.toFixed(1)}) / ${Y.maxKm.toFixed(1)});
  let uvw = vec3f(px * F.res.zw, max(w - ${(.5/Y.slices).toFixed(6)}, ${(.5/Y.slices).toFixed(6)}));
  let near = min(w * ${Y.slices}.0, 1.0);
  let path = stormPath(p);
  let f = 1.0 - exp(-path.x);
  *Tout = mix(vec3f(1.0), textureSampleLevel(tTr, sLin, uvw, 0.0).rgb, near) * (1.0 - f);
  return textureSampleLevel(tS, sLin, uvw, 0.0).rgb * near * (1.0 - f) + shaftColour(path.y) * f;
}`,Kn=Object.freeze({deg:[-6,-1.5,6,12],low:[10,2.5],orange:[1,.36,.07],gold:[1,.6,.16],goldDeg:[1,5],ember:[1,.25,.07],emberDeg:[-3.5,-.5],peach:[1,.76,.44],warmH:.1,warmReach:.45,warmK:.9,warmLobe:2,warmKnee:.42,rose:[1,.5,.6],violet:[.6,.47,1],roseDeg:[.5,-2,-4.5,-6.5],roseH:[.05,.2,.34,.75],roseMix:[.18,.5],roseK:.55,roseLift:1.15,roseLobe:1.5,zenith:[.22,.42,1],zenithK:.85,zenithH:[.03,.3],warm:[1,.62,.36],sunTint:.75,aureole:2,aureoleK:900,halo:.3,haloK:140,glow:.4,glowPow:4,glowH:.1,pink:[1,.5,.62],belt:.75,beltDeg:[4,0,-3.5,-6],beltH:.11,beltLift:1.1,shadow:[.34,.45,.8],shadowK:.75,shadowDim:.72,shadowMin:.012}),qn=e=>.2126*e[0]+.7152*e[1]+.0722*e[2],Jn=`
@group(1) @binding(0) var tT: texture_2d<f32>;
@group(1) @binding(1) var tV: texture_2d<f32>;
@group(1) @binding(2) var sLin: sampler;
@group(1) @binding(3) var sView: sampler;
@group(1) @binding(4) var tS: texture_3d<f32>;
@group(1) @binding(5) var tTr: texture_3d<f32>;
${wn}
@group(1) @binding(6) var<storage, read> LIGHT: Light;   // the frame's sky and sun irradiance on level ground (the aerial pass)
// fix(v2) terrain shadow: the sky's irradiance on a face of normal n (the aerial pass's L1 harmonics: v1's environment diffuse)
fn skyIrrN(n: vec3f) -> vec3f { let v = vec4f(1.0, n); return max(vec3f(dot(LIGHT.irrR, v), dot(LIGHT.irrG, v), dot(LIGHT.irrB, v)), vec3f(0.0)); }
// the land's sky light (the terrain's faces, the boulders, the forest's cards): v1's two sky terms (the atmosphere light's
// level-ground irradiance by the face's tilt, the environment's diffuse) × k, its blue drawn desat of the way to its own grey
// (v1's land in shade reads a dark grey green under its sky, not v2's deep blue). With the sun under the horizon it returns
// to the tilted level sky alone over ${Tn.nightDeg[1]}° → ${Tn.nightDeg[0]}°: the twilight's bright horizon would lift the night's tree
// line out of its silhouette (v1's night is NIGHT_LAND's lift alone)
// fix(v2) mountains: the ground's specular as v1's (three's MeshStandardMaterial on v1's terrain: F0 0.04, roughness ≈ 0.9):
// the sun's broad GGX lobe (eSun: its irradiance on the face, shadowed) and the sky's reflection (the rough lobe ≈ the
// sky's irradiance about the bent reflected ray / π, three's DFGApprox). At a grazing view it greys and lifts a slope
// toward the sky's colour: v1's pale granite faces, where v2's diffuse alone left the photo's olive
fn landDfg(rough: f32, nv: f32) -> vec2f {
  let r = rough * vec4f(-1.0, -0.0275, -0.572, 0.022) + vec4f(1.0, 0.0425, 1.04, -0.04);
  let a004 = min(r.x * r.x, exp2(-9.28 * nv)) * r.x + r.y;
  return vec2f(-1.04, 1.04) * a004 + r.zw;
}
fn coverG1(c: f32) -> f32 { let x = max(c, 0.0); let a2 = ${(Z.coverRough**2).toFixed(4)}; return 2.0 * x / (x + sqrt(a2 + (1.0 - a2) * x * x) + 1e-6); }
fn coverMask(nv: f32, nl: f32) -> f32 { let off = smoothstep(${Z.coverGraze[0].toFixed(3)}, ${Z.coverGraze[1].toFixed(3)}, min(nv, nl)); return mix(coverG1(nv) * coverG1(nl), 1.0, off); }   // (coverMask in JS)
fn landSpec(n: vec3f, V: vec3f, s: vec3f, eSun: vec3f, rough: f32) -> vec3f {
  let nv = clamp(dot(n, V), 1e-4, 1.0);
  let H = normalize(V + s); let nh = clamp(dot(n, H), 0.0, 1.0); let vh = clamp(dot(V, H), 0.0, 1.0); let nl = clamp(dot(n, s), 0.0, 1.0);
  let a2 = rough * rough * rough * rough;
  let dd = nh * nh * (a2 - 1.0) + 1.0; let D = a2 / (PI * dd * dd);
  let Vis = 0.5 / max(nl * sqrt(a2 + (1.0 - a2) * nv * nv) + nv * sqrt(a2 + (1.0 - a2) * nl * nl), 1e-6);
  let Fs = 0.04 + 0.96 * exp2((-5.55473 * vh - 6.98316) * vh);
  let Rd = normalize(mix(reflect(-V, n), n, rough * rough));
  let ab = landDfg(rough, nv);
  return eSun * Fs * (Vis * D) + skyIrrN(Rd) / PI * (0.04 * ab.x + ab.y);
}
// Approximate the return from sunlit granite and dry ground in the lee
// of the ridge. Use horizontal solar irradiance, so twilight loses this
// bounce with the sun. Keep the cool skylight as a separate source.
fn leeFill(sunY: f32, visibility: f32) -> f32 {
  return (1.0 - visibility) * (1.0 - F.storm.x) * smoothstep(0.01, 0.16, sunY) * (1.0 - smoothstep(0.33, 0.60, sunY));
}
fn groundReturn(fill: f32) -> vec3f {
  return LIGHT.sun.rgb * vec3f(0.24, 0.18, 0.11) * fill;
}
fn landSky(n: vec3f, k: f32, desat: f32) -> vec3f {
  let lvl = LIGHT.sky.rgb * (0.5 + 0.5 * n.y);
  let e = (skyIrrN(n) + lvl) * k;
  let day = smoothstep(${Math.sin(Tn.nightDeg[0]*Math.PI/180).toFixed(5)}, ${Math.sin(Tn.nightDeg[1]*Math.PI/180).toFixed(5)}, normalize(F.sun.xyz).y);
  return mix(lvl, mix(e, vec3f(dot(e, vec3f(0.2126, 0.7152, 0.0722))), desat), day);
}
${Ln}
${Fn}
${(()=>{let e=e=>Math.sin(e*Math.PI/180).toFixed(5),t=(e,t=1)=>`vec3f(${e.map(e=>(e*t).toFixed(4)).join(`, `)})`,n=e=>t(e,1/qn(e)),r=Kn;return`
// the low sun's look (DUSK): 0 by day and by night
fn duskW() -> f32 { if (!LOW_SUN_POSSIBLE) { return 0.0; } let e = normalize(F.sun.xyz).y; return smoothstep(${e(r.deg[0])}, ${e(r.deg[1])}, e) * (1.0 - smoothstep(${e(r.deg[2])}, ${e(r.deg[3])}, e)); }
// the sky colour c along d with the low sun's warm band and aureole, the Belt of Venus and the earth's shadow laid on it
fn duskGlow(d: vec3f, c: vec3f) -> vec3f {
  let w = duskW();
  if (w <= 0.0) { return c; }
  let s = normalize(F.sun.xyz);
  let Y = dot(c, vec3f(0.2126, 0.7152, 0.0722));
  let h = max(d.y, 0.0);
  let hz = normalize(vec3f(d.x, 0.0, d.z) + vec3f(1e-5, 0.0, 0.0)); let sz = normalize(vec3f(s.x, 0.0, s.z) + vec3f(1e-5, 0.0, 0.0));
  let ca = dot(hz, sz); let mu = dot(d, s);
  let low = 1.0 - smoothstep(${e(r.low[1])}, ${e(r.low[0])}, s.y);
  let kb = w * low * pow(0.5 + 0.5 * ca, ${r.warmLobe.toFixed(1)}) * exp(-h / ${r.warmReach.toFixed(4)}) * ${r.warmK.toFixed(3)};
  let roll = 1.0 / (1.0 + kb * Y * F.params.x / ${r.warmKnee.toFixed(3)});
  let hot = mix(mix(${n(r.ember)}, ${n(r.orange)}, smoothstep(${e(r.emberDeg[0])}, ${e(r.emberDeg[1])}, s.y)), ${n(r.gold)}, smoothstep(${e(r.goldDeg[0])}, ${e(r.goldDeg[1])}, s.y));
  let band = mix(hot, ${n(r.peach)}, smoothstep(0.0, ${(2.5*r.warmH).toFixed(4)}, h)) * Y;
  var o = mix(mix(c, ${n(r.zenith)} * Y, w * low * ${r.zenithK.toFixed(3)} * smoothstep(${r.zenithH[0].toFixed(3)}, ${r.zenithH[1].toFixed(3)}, h)), band, kb) * roll;
  let wr = (1.0 - smoothstep(${e(r.roseDeg[1])}, ${e(r.roseDeg[0])}, s.y)) * smoothstep(${e(r.roseDeg[3])}, ${e(r.roseDeg[2])}, s.y);
  let kr = wr * pow(max(0.5 + 0.5 * ca, 0.0), ${r.roseLobe.toFixed(2)}) * smoothstep(${r.roseH[0].toFixed(3)}, ${r.roseH[1].toFixed(3)}, h) * (1.0 - smoothstep(${r.roseH[2].toFixed(3)}, ${r.roseH[3].toFixed(3)}, h)) * ${r.roseK.toFixed(3)};
  o = mix(o, mix(${n(r.rose)}, ${n(r.violet)}, smoothstep(${r.roseMix[0].toFixed(3)}, ${r.roseMix[1].toFixed(3)}, h)) * (dot(o, vec3f(0.2126, 0.7152, 0.0722)) * ${r.roseLift.toFixed(3)}), kr);
  let hs = max(-s.y, 0.0) + ${r.shadowMin.toFixed(4)}; let anti = (0.5 - 0.5 * ca) * (0.5 - 0.5 * ca);
  let wb = (1.0 - smoothstep(${e(r.beltDeg[1])}, ${e(r.beltDeg[0])}, s.y)) * smoothstep(${e(r.beltDeg[3])}, ${e(r.beltDeg[2])}, s.y);
  let kv = wb * anti * exp(-max(h - hs, 0.0) / ${r.beltH.toFixed(4)}) * ${r.belt.toFixed(3)};
  o = mix(o, ${n(r.pink)} * (Y * ${r.beltLift.toFixed(3)}), kv);
  let ks = wb * smoothstep(0.0, ${e(1.5)}, -s.y) * anti * (1.0 - smoothstep(0.6 * hs, 1.3 * hs, h)) * ${r.shadowK.toFixed(3)};
  o = mix(o, ${n(r.shadow)} * (Y * ${r.shadowDim.toFixed(3)}), ks);
  let sunT = max(transAt(Rg + F.sky.z, max(s.y, 0.0)), vec3f(1e-4));
  let tint = mix(${n(r.warm)}, sunT / dot(sunT, vec3f(0.2126, 0.7152, 0.0722)), ${r.sunTint.toFixed(3)});
  let glow = pow(max(ca, 0.0), ${r.glowPow.toFixed(1)}) * exp(-h / ${r.glowH.toFixed(3)}) * ${r.glow.toFixed(3)} + ${r.aureole.toFixed(3)} / (1.0 + ${r.aureoleK.toFixed(1)} * max(1.0 - mu, 0.0)) + ${r.halo.toFixed(3)} / (1.0 + ${r.haloK.toFixed(1)} * max(1.0 - mu, 0.0));
  o += tint * (dot(o, vec3f(0.2126, 0.7152, 0.0722)) * glow * w);
  return o;
}`})()}
${((e=gn)=>{let{sun:t,across:n}=vn(e),r=e=>e.toFixed(5),i=e=>Math.sin(e*Math.PI/180).toFixed(5),a=e=>Math.cos(e*Math.PI/180).toFixed(5),o=e.strips.length;return`
const CREST_N = ${o};
const CREST_T = array<vec2f, ${o}>(${e.strips.map(([e,t])=>`vec2f(${e.toFixed(1)}, ${t.toFixed(1)})`).join(`, `)});
fn crestEdge(k: i32, a: f32, y: f32, tanE: f32) -> f32 {
  let c = CREST_T[clamp(k, 0, CREST_N - 1)]; let d = a - c.y;
  if (d <= 0.0) { return 1.0; }
  let top = c.x - d * tanE - d * d / ${(2*e.earthM).toFixed(1)}; let sw = ${e.soft[0].toFixed(1)} + ${e.soft[1]} * d;
  return smoothstep(top - sw, top + sw, y);
}
fn crestLit(p: vec3f, s: vec3f) -> f32 {
  if (!LOW_SUN_POSSIBLE) { return 1.0; }
  let sl = max(length(s.xz), 1e-4); let sunB = vec2f(${r(t[0])}, ${r(t[1])});
  let w = (1.0 - smoothstep(${i(e.lowDeg[0])}, ${i(e.lowDeg[1])}, s.y)) * smoothstep(${a(e.nearDeg[1])}, ${a(e.nearDeg[0])}, dot(s.xz, sunB) / sl);
  if (w <= 0.0) { return 1.0; }
  let a = -dot(p.xz, sunB); let fk = (dot(p.xz, vec2f(${r(n[0])}, ${r(n[1])})) - ${e.b0.toFixed(1)}) / ${e.stripM.toFixed(1)}; let k = i32(floor(fk));
  let tanE = s.y / sl;
  return 1.0 - w * (1.0 - mix(crestEdge(k, a, p.y, tanE), crestEdge(k + 1, a, p.y, tanE), fk - floor(fk)));
}
// the land's sun light c with the alpenglow on it (sim/crestShade.js ALPENGLOW; lowSunLand there is the JS twin)
fn lowSunLand(c: vec3f, s: vec3f) -> vec3f {
  if (!LOW_SUN_POSSIBLE) { return c; }
  let w = 1.0 - smoothstep(${i(G.deg[0])}, ${i(G.deg[1])}, s.y);
  let g = mix(${G.last.toFixed(3)}, ${G.gain.toFixed(3)}, smoothstep(${i(G.lastDeg[1])}, ${i(G.lastDeg[0])}, s.y));
  return mix(c, vec3f(dot(c, vec3f(0.2126, 0.7152, 0.0722))), ${G.soften.toFixed(3)} * w) * (1.0 + (g - 1.0) * w);
}
// the sun on a world point p of the land and what stands on it (the towns, the rocks, the harbours, the landmarks): through the air
// from p's height, under the storm cell's shade, with the alpenglow and the west crest's shadow
fn sunLand(p: vec3f, s: vec3f) -> vec3f {
  let r = Rg + F.sky.z + (p.y - F.cam.y) * 0.001;
  return lowSunLand(F.sky.x * transAt(r, s.y) * step(0.0, raySphere(vec3f(0.0, r, 0.0), s, Rg) * -1.0) * F.storm.y, s) * crestLit(p, s);
}`})()}
// the sky's radiance along d, in the scene's HDR scale (no sun disc)
fn skyRadiance(d: vec3f) -> vec3f {
  let eh = horizonElev(Rg + F.sky.z);
  return twilightSky(d, textureSampleLevel(tV, sView, skyViewUV(d, eh), 0.0).rgb * F.sky.x) + nightSky(d);
}
// the sky as the eye sees it (the sky draw): the night's airglow at NIGHT.airSky (look/v2-night-look), through the air's
// transmittance along d as v1's (its airglow and domes sit in the sky's stars term: feat/v2-sky-v1-grade), so the low sky
// goes from deep blue to v1's dim green-amber over the ridges instead of a lighter blue band
fn skyRadianceShown(d: vec3f) -> vec3f {
  let eh = horizonElev(Rg + F.sky.z);
  return twilightSky(d, textureSampleLevel(tV, sView, skyViewUV(d, eh), 0.0).rgb * F.sky.x) + nightSkyShown(d) * transAt(Rg + F.sky.z, max(d.y, 0.0));
}
// the sky in the water's mirror: the airglow at NIGHT.airMirror (the long exposure's sheen on the waves: at the drawn sky's
// share the night water read as one flat navy and its waves were lost)
// The low sun's band and warm glow (DUSK) are part of the sky the eye sees (the sky draw lays them on), so the mirror shows them
// too: without them the golden hour's water mirrored a colder, darker sky than the one drawn above it (0 by day and by night)
fn skyRadianceMirror(d: vec3f) -> vec3f {
  let eh = horizonElev(Rg + F.sky.z);
  return skyUnderHigh(d, duskGlow(d, twilightSky(d, textureSampleLevel(tV, sView, skyViewUV(d, eh), 0.0).rgb * F.sky.x)) + nightSkyK(d, ${a.airMirror.toFixed(3)}), ${pe.mirrorPx.toFixed(1)});
}
// the sun's radiance seen from the camera along s (the disc's own brightness × the air's transmittance), HDR scale
fn sunRadiance() -> vec3f {
  let rCam = Rg + F.sky.z; let s = normalize(F.sun.xyz);
  let th = acos(F.sky.w);
  return F.sky.x * transAt(rCam, s.y) / (PI * th * th) * step(0.0, raySphere(vec3f(0.0, rCam, 0.0), s, Rg) * -1.0) * F.storm.y;
}
// the sun's irradiance on a horizontal surface at the camera (the glint's and the foam's light), HDR scale
fn sunIrradiance() -> vec3f {
  let rCam = Rg + F.sky.z; let s = normalize(F.sun.xyz);
  return F.sky.x * transAt(rCam, s.y) * max(s.y, 0.0) * step(0.0, raySphere(vec3f(0.0, rCam, 0.0), s, Rg) * -1.0) * F.storm.y;
}
${Ke(1)}`,Yn=`
const MOON_RAD = ${(.26*a.moonScale*Math.PI/180).toFixed(7)}; const MOON_DISC = ${a.moonDisc};
fn moonDisc(d: vec3f) -> vec3f {
  let m = F.moon.xyz; let c = dot(d, m);
  if (c < cos(MOON_RAD * 1.3) || m.y < -0.03) { return vec3f(0.0); }
  let ang = acos(clamp(c, -1.0, 1.0));
  let r = ang / MOON_RAD;
  let u = (d - m * c) / max(sin(MOON_RAD), 1e-6);
  let n = normalize(u - m * sqrt(max(1.0 - min(r * r, 1.0), 0.0)));
  let lit = max(dot(n, normalize(F.sun.xyz)), 0.0) * 0.98 + 0.02;
  let edge = 1.0 - smoothstep(0.985, 1.02, r);
  let rCam = Rg + F.sky.z;
  return vec3f(MOON_DISC * mix(1.0, ${a.moonNight.toFixed(2)}, clamp(F.night.x, 0.0, 1.0))) * lit * edge * transAt(rCam, m.y) * step(0.0, raySphere(vec3f(0.0, rCam, 0.0), m, Rg) * -1.0);
}`,Xn=(e,t)=>`diagnostic(off, derivative_uniformity);
${e}
@group(0) @binding(0) var<uniform> F: Frame;
${t}
${In}
${Jn}
${Nt(2,0)}
${Yn}
${fn}
${Wn}
${Et}
@fragment fn fs(v: VOut) -> @location(0) vec4f {
  let d = viewDir(v.ndc);
  var c = skyMatch(skyRadianceShown(d), d.y);   // fix(v2) frame look: v2's sky radiance as v1's (render/grade.js SKY_MATCH), then its polariser below
  let s = normalize(F.sun.xyz); let mu = dot(d, s);
  let rCam = Rg + F.sky.z;
  if (mu > F.sky.w - 4e-6 && raySphere(vec3f(0.0, rCam, 0.0), d, Rg) < 0.0) {
    c += sunRadiance() * smoothstep(F.sky.w - 4e-6, F.sky.w + 1e-6, mu);
  }
  // M5e: the Milky Way beyond the air (its transmittance along d dims the band into the horizon's haze), the moon
  if (F.night.z > 0.0 && d.y > -0.02) { c += milkyWay(d) * transAt(rCam, max(d.y, 0.0)); }
  c += moonDisc(d);
  // fix(v2) frame look: under the horizon the sky draw only shows where the far water lets the floor through and the terrain
  // draws no bed (a node wholly under 60 m: the bay's mouth past the sill from cam E); in a storm that hole is the water
  // where the ray meets it, so it takes the storm's mist there (it showed as a black band across the mouth)
  if (d.y < 0.0 && F.storm.x > 0.5) { let tw = max(F.cam.y, 0.5) / max(-d.y, 1e-4); c = mix(c, stormFogColour(), stormFog(F.cam.xyz + d * min(tw, 60000.0))); }
  // fix(v2) frame look, the storm: v1's cell goes overcast round the eye (its deck at coverage 0.82 turns soft and continuous)
  // where v2's keeps clear gaps; under the storm's dark the clear sky between takes the storm's steel mist (STORM_SKY of it)
  if (F.storm.x > 0.5) { c = mix(c, stormFogColour(), F.storm.z * ${yn.toFixed(2)}); }
  c = polarSky(c);   // fix(v2) frame look: v1's sky-only polariser (render/grade.js), on the true sky before the deck, as v1's post
  c = skyUnderHigh(d, duskGlow(d, c), 1.0);   // the low sun's band and glow (DUSK), then the evening's high deck over the sky and the discs; both 0 by day and by night
  // fix(v2) frame look: the deck stands above the horizon; under it the key's clamped bottom row (a storm's thick, dark base)
  // was laid over the hole in the water (above): the black band across the bay's mouth from cam E
  var k = cloudAt(d);
  // the v1 grade (2026-11-18): under the storm's dark the deck reads soft (v1's per-pixel deck in its fog), not the key's hard
  // cauliflower clumps: the key's mip chain (STORM_OVERCAST.lod) takes over as the storm darkens, gone in the clearing's gold
  if (F.storm.x > 0.5) { k = mix(k, cloudAtLod(d, ${bn.lod.toFixed(1)}), smoothstep(0.3, 0.9, F.storm.z) * (1.0 - F.storm.w)); }
  k = mix(vec4f(0.0, 0.0, 0.0, 1.0), k, max(smoothstep(-0.004, 0.0, d.y), step(0.5, CL.i.x)));   // M5a: the deck over the sky and the discs (its light is premultiplied; a its transmittance); air mode's key holds the clouds under the horizon too
  // #18: a storm's thick deck seals the sun's disc and the low sun's glow (v1's cloudSeal: under 1.5 % of the light through it, none)
  var Ta = k.a; if (F.storm.x > 0.5) { Ta = k.a * mix(1.0, smoothstep(0.015, 0.05, k.a), F.cell.w); }
  var o = c * Ta + k.rgb;
  // the v1 grade (2026-11-18): under the storm's dark v1's deck reads as one soft, lit grey
  // overcast (its per-pixel march, the cell's coverage and its fog on the clouds), where the key kept fair-weather clumps, white
  // over dark gaps. The deck and the sky between are drawn together toward the overcast's grey (STORM_OVERCAST: the storm mist ×
  // its gain), more toward the horizon (the far deck in the rain's haze); from half the dark (the front keeps its clouds), gone in the
  // clearing's gold (the rainbow's sky stays clear); 0 with no storm, so a fair sky is untouched. v1's approach: the sky above the
  // horizon only (under it this draw is the water's floor hole, fogged above as the water is)
  if (F.storm.x > 0.5 && d.y > 0.0) {
    // the sky and the mountains (2026-11-18): under the cell a dark, heavy deck (STORM_DECK), lighter past its edge and in the gold
    let wd = stormDeckK(d);
    o = mix(o - k.rgb * (${K.cloudK.toFixed(2)} * wd), stormDeckColour(d.y), wd * ${K.cover.toFixed(2)});
    let w = smoothstep(0.4, 1.0, F.storm.z) * (1.0 - F.storm.w) * (1.0 - wd) * (${bn.near.toFixed(2)} + ${(bn.far-bn.near).toFixed(2)} * (1.0 - smoothstep(0.0, ${bn.band.toFixed(2)}, d.y)));
    o = mix(o, stormMurkColour(), w);
  }
  if (F.track.z > 0.0) {
    o = throughStorm(o, shaftDepth(d, 40000.0));
  }
  if (F.storm.x > 0.5) { o = rainBase(o, d, stormFogColour()); }
  return vec4f(o, 1.0);
}`;function Zn({device:e,reg:t,frameBGL:n,frameBG:r,U:i,frameStruct:a=kt(),fullscreen:o,hdrTarget:s,msaa:c=1,depthFormat:l=`depth32float`,clouds:u,night:d}){let f=(t,[n,r])=>e.createTexture({label:t,size:[n,r],format:J.format,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),p=f(`sky-transmittance`,J.trans),m=f(`sky-multiscat`,J.ms),h=f(`sky-view`,J.view),g=p.createView(),_=m.createView(),v=h.createView(),y=t=>e.createTexture({label:t,size:[Y.size,Y.size,Y.slices],dimension:`3d`,format:J.format,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),b=y(`sky-aerial-scatter`),x=y(`sky-aerial-trans`),S=b.createView({dimension:`3d`}),C=x.createView({dimension:`3d`}),w=e.createSampler({label:`lut-clamp`,magFilter:`linear`,minFilter:`linear`,addressModeU:`clamp-to-edge`,addressModeV:`clamp-to-edge`}),T=e.createSampler({label:`lut-view`,magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`,maxAnisotropy:4,addressModeU:`repeat`,addressModeV:`clamp-to-edge`}),E=GPUShaderStage.COMPUTE,D=GPUShaderStage.FRAGMENT|GPUShaderStage.VERTEX,O={access:`write-only`,format:J.format,viewDimension:`2d`},k=e.createBindGroupLayout({label:`sky-trans`,entries:[{binding:0,visibility:E,storageTexture:O}]}),A=e.createBindGroupLayout({label:`sky-ms`,entries:[{binding:0,visibility:E,texture:{}},{binding:1,visibility:E,sampler:{}},{binding:2,visibility:E,storageTexture:O}]}),j=e.createBindGroupLayout({label:`sky-view`,entries:[{binding:0,visibility:E,texture:{}},{binding:1,visibility:E,texture:{}},{binding:2,visibility:E,sampler:{}},{binding:3,visibility:E,storageTexture:O}]}),M={access:`write-only`,format:J.format,viewDimension:`3d`},N=e.createBindGroupLayout({label:`sky-aerial`,entries:[{binding:0,visibility:E,texture:{}},{binding:1,visibility:E,texture:{}},{binding:2,visibility:E,sampler:{}},{binding:3,visibility:E,storageTexture:M},{binding:4,visibility:E,storageTexture:M},{binding:5,visibility:E,texture:{}},{binding:6,visibility:E,sampler:{}},{binding:7,visibility:E,buffer:{type:`storage`}}]}),ee=e.createBuffer({label:`sky-light`,size:80,usage:GPUBufferUsage.STORAGE}),te=e.createBindGroupLayout({label:`sky-read`,entries:[{binding:0,visibility:D,texture:{}},{binding:1,visibility:D,texture:{}},{binding:2,visibility:D,sampler:{}},{binding:3,visibility:D,sampler:{}},{binding:4,visibility:D,texture:{viewDimension:`3d`}},{binding:5,visibility:D,texture:{viewDimension:`3d`}},{binding:6,visibility:D,buffer:{type:`read-only-storage`}},...u.bind.layout]}),ne=e.createBindGroup({layout:k,entries:[{binding:0,resource:g}]}),re=e.createBindGroup({layout:A,entries:[{binding:0,resource:g},{binding:1,resource:w},{binding:2,resource:_}]}),P=e.createBindGroup({layout:j,entries:[{binding:0,resource:g},{binding:1,resource:_},{binding:2,resource:w},{binding:3,resource:v}]}),ie=e.createBindGroup({layout:N,entries:[{binding:0,resource:g},{binding:1,resource:_},{binding:2,resource:w},{binding:3,resource:S},{binding:4,resource:C},{binding:5,resource:v},{binding:6,resource:T},{binding:7,resource:{buffer:ee}}]}),ae=e.createBindGroup({layout:te,entries:[{binding:0,resource:g},{binding:1,resource:v},{binding:2,resource:w},{binding:3,resource:T},{binding:4,resource:S},{binding:5,resource:C},{binding:6,resource:{buffer:ee}},...u.bind.entries]}),oe=t.shader(`sky-transmittance`,Rn),se=t.shader(`sky-multiscat`,zn),ce=t.shader(`sky-view`,Vn(a)),le=Xn(a,o),F=t.shader(`sky`,le),ue=t.shader(`sky-aerial`,Hn(a));t.add(`sky-aerial`,{layout:e.createPipelineLayout({bindGroupLayouts:[n,N]}),compute:{module:ue,entryPoint:`main`}}),t.add(`sky-transmittance`,{layout:e.createPipelineLayout({bindGroupLayouts:[k]}),compute:{module:oe,entryPoint:`main`}}),t.add(`sky-multiscat`,{layout:e.createPipelineLayout({bindGroupLayouts:[A]}),compute:{module:se,entryPoint:`main`}}),t.add(`sky-view`,{layout:e.createPipelineLayout({bindGroupLayouts:[n,j]}),compute:{module:ce,entryPoint:`main`}});let de={layout:e.createPipelineLayout({bindGroupLayouts:[n,te,d.bgl]}),vertex:{module:F,entryPoint:`vs`},fragment:{module:F,entryPoint:`fs`,targets:[s]},primitive:{topology:`triangle-list`},depthStencil:{format:l,depthWriteEnabled:!1,depthCompare:`greater-equal`},multisample:{count:c}};t.add(`sky`,de),yt(t,`sky-day`,de,le,!0);let fe=([e,t])=>[Math.ceil(e/8),Math.ceil(t/8)],pe=!1;return{get highDeck(){return u.params[23]},skyBGL:te,skyBG:ae,textures:{tT:p,tM:m,tV:h,tS:b,tTr:x},samplers:{sLin:w,sView:T},lightBuf:ee,bakeOnce(){if(pe)return;let n=e.createCommandEncoder({label:`sky-bake`}),r=n.beginComputePass({label:`sky-bake`});r.setPipeline(t.get(`sky-transmittance`)),r.setBindGroup(0,ne),r.dispatchWorkgroups(...fe(J.trans)),r.setPipeline(t.get(`sky-multiscat`)),r.setBindGroup(0,re),r.dispatchWorkgroups(...fe(J.ms)),r.end(),e.queue.submit([n.finish()]),pe=!0},runView(e,n){e.setPipeline(t.get(`sky-view`)),e.setBindGroup(0,r,[i.byteOffset]),e.setBindGroup(1,P),e.dispatchWorkgroups(...fe(J.view)),n.dispatches++},runAerial(e,n){e.setPipeline(t.get(`sky-aerial`)),e.setBindGroup(0,r,[i.byteOffset]),e.setBindGroup(1,ie),e.dispatchWorkgroups(Y.size/8,Y.size/8),n.dispatches++},draw(e,n){e.setBindGroup(1,ae),e.setBindGroup(2,d.bg),e.setPipeline(t.get(!Ct.split&&!Ct.on&&_t(i)&&xt(i)&&bt(i,u.params[23])&&t.has?.(`sky-day`)?`sky-day`:`sky`)),e.draw(3),n.calls++,n.triangles+=1}}}export{R as $,vt as A,j as At,V as B,Et as C,xe as Ct,yt as D,ie as Dt,Tt as E,he as Et,H as F,rt as G,st as H,lt as I,at as J,nt as K,ft as L,St as M,dt as N,bt as O,te as Ot,ct as P,et as Q,pt as R,kt as S,ae as St,wt as T,me as Tt,$e as U,ot as V,z as W,Qe as X,tt as Y,Ze as Z,ln as _,le as _t,Fn as a,Be as at,Nt as b,oe as bt,Wn as c,Re as ct,Zn as d,Fe as dt,Ye as et,Dn as f,Ae as ft,Zt as g,P as gt,Xt as h,re as ht,Tn as i,Ie as it,xt as j,A as jt,_t as k,be as kt,En as l,I as lt,dn as m,M as mt,In as n,qe as nt,Jn as o,He as ot,on as p,ne as pt,it as q,Z as r,We as rt,Un as s,Ue as st,Gn as t,Je as tt,Ln as u,Ne as ut,cn as v,De as vt,Ct as w,ye as wt,At as x,fe as xt,Qt as y,ee as yt,ht as z};