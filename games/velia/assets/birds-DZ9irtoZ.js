import{a as e,n as t}from"./math-CNYu5XaC.js";import{r as n}from"./birdAudio-Dpl61iMU.js";import{n as r,o as i,t as a}from"./sky-gQhDnwh9.js";import{t as o}from"./rng-CjMInbdP.js";import{et as s,tt as c}from"./terrain-BdmzmllW.js";import{_ as l,c as u,i as d,n as f,p,s as m,v as h}from"./birds-_7lX9AV8.js";import{n as g,t as _}from"./kayaks-splash-BjtGD7sG.js";import{n as v,r as y,t as b}from"./creature-map-BzOL7VW5.js";var x={position:0,normal:3,colTop:6,colBot:9,bw:12,fx:15,fb:19,fc:23,shp:27,ao:31},S={body:0,secondary:1,primary:2,tail:3,bill:4,eye:5,foot:6,fish:7,covert:8},C=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],w=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],T=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],E=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],D=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],O=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},k=(e,t,n)=>e+(t-e)*n,A=(e,t,n)=>[k(e[0],t[0],n),k(e[1],t[1],n),k(e[2],t[2],n)],j=e=>{let t=e*2654435761>>>0;return t^=t>>>15,t=Math.imul(t,2246822519)>>>0,t^=t>>>13,(t>>>0)/4294967296},M=class{constructor(){this.v=[],this.i=[]}get count(){return this.v.length/32}vert(e,t,n,r,i,a,o=[0,0,0,0],s=[0,0,0,0],c=[0,0,0,1],l=1){return this.v.push(...e,...t,...n,...r,...i,...a,...o,...s,...c,l),this.count-1}tri(e,t,n){this.i.push(e,t,n)}quad(e,t,n,r){this.i.push(e,t,n,e,n,r)}mirror(e,t,n,r){let i=new Map;for(let n=e;n<t;n++){let e=this.v.slice(n*32,(n+1)*32);e[x.position]=-e[x.position],e[x.normal]=-e[x.normal],e[x.fb]=-e[x.fb],e[x.fx+3]=-e[x.fx+3],this.v.push(...e),i.set(n,this.count-1)}for(let e=n;e<r;e+=3)this.i.push(i.get(this.i[e]),i.get(this.i[e+2]),i.get(this.i[e+1]))}closed(e,t,n,r){this.smoothNormals(e,t,n,r);let i=[0,0,0];for(let n=e;n<t;n++)for(let r=0;r<3;r++)i[r]+=this.v[n*32+r]/(t-e);let a=0;for(let n=e;n<t;n++){let e=n*32;a+=(this.v[e]-i[0])*this.v[e+3]+(this.v[e+1]-i[1])*this.v[e+4]+(this.v[e+2]-i[2])*this.v[e+5]}if(a<0){for(let e=n;e<r;e+=3){let t=this.i[e+1];this.i[e+1]=this.i[e+2],this.i[e+2]=t}this.smoothNormals(e,t,n,r)}}align(e,t){for(let n=e;n<t;n+=3){let[e,t,r]=[this.i[n],this.i[n+1],this.i[n+2]],i=e=>this.v.slice(e*32,e*32+3),a=e=>this.v.slice(e*32+3,e*32+6),o=D(w(i(t),i(e)),w(i(r),i(e))),s=C(C(a(e),a(t)),a(r));o[0]*s[0]+o[1]*s[1]+o[2]*s[2]<0&&(this.i[n+1]=r,this.i[n+2]=t)}}smoothNormals(e,t,n,r){let i=new Float64Array((t-e)*3);for(let a=n;a<r;a+=3){let[n,r,o]=[this.i[a],this.i[a+1],this.i[a+2]],s=e=>this.v.slice(e*32,e*32+3),c=D(w(s(r),s(n)),w(s(o),s(n)));for(let a of[n,r,o])if(a>=e&&a<t)for(let t=0;t<3;t++)i[(a-e)*3+t]+=c[t]}for(let n=e;n<t;n++){let t=O([i[(n-e)*3],i[(n-e)*3+1],i[(n-e)*3+2]]);for(let e=0;e<3;e++)this.v[n*32+x.normal+e]=t[e]}}};function N(e,t){let n=[],r=t=>e[Math.min(e.length-1,Math.max(0,t))];for(let i=0;i<e.length-1;i++)for(let e=0;e<t;e++){let a=e/t,o=a*a,s=o*a;n.push(r(i).map((e,t)=>.5*(2*r(i)[t]+(-r(i-1)[t]+r(i+1)[t])*a+(2*r(i-1)[t]-5*r(i)[t]+4*r(i+1)[t]-r(i+2)[t])*o+(-r(i-1)[t]+3*r(i)[t]-3*r(i+1)[t]+r(i+2)[t])*s)))}return n.push(e.at(-1)),n}function P(t,n,r,i,a){let o=t.colours,s=Math.sin(r),c=t.body.map(e=>e[0]),l=c[0],u=c.at(-1),d=(n-l)/(u-l),f=Math.abs(Math.cos(r)),p=(j(Math.round(n*400)*131+Math.round(r*30))-.5)*.12,m=(e,t=p)=>e.map(e=>e*(1+t));switch(t.name){case`osprey`:{let i=e(.66,.74,d),a=A(o.belly,o.back,e(-.15,.25,s));d>.42&&d<.62&&s<-.1&&(a=A(a,o.breastBand,.55*e(-.1,-.5,s)*(j(Math.round(n*900)+Math.round(r*50))>.4?1:.4)));let c=A(o.head,o.crown,e(.55,.9,s)*.85),l=e(.24,.08,Math.abs(s-Math.sin(t.eye.a)*.9));return c=A(c,o.stripe,Math.min(1,l*1.4)*f),a=A(a,c,i),m(a)}case`bald eagle`:{let t=e(.6,.66,d);return m(A(A(o.belly,o.back,e(-.3,.3,s)),o.head,t),t>.5?p*.3:p)}case`California gull`:{let t=e(.35,.7,s)*e(.82,.6,d);return m(A(o.belly,o.back,t),p*.3)}case`Canada goose`:{let t=e(.38,.44,d),r=A(o.breastBand,o.back,e(-.2,.4,s));d<.12&&s<.2&&(r=A(r,o.vent,e(.12,.04,d)));let i=.5+.5*Math.sin(n*260);s>-.2&&(r=A(r,A(r,o.belly,.45),e(.7,.95,i)*e(-.2,.3,s))),r=A(r,o.neck,t);let a=e(.84,.86,d)*e(.97,.94,d)*e(.2,-.3,s);return r=A(r,o.chin,a),m(r,p*.5)}}return o.back}function F(n,{lod:r=0}={}){let i=h[n];if(!i)throw Error(`no species ${n}`);let a=new M,o=r===0,s=i.colours,c=i.body.map(e=>e[0]),l=c[0],u=c.at(-1),d=k(l,u,i.name===`Canada goose`?.42:.68),f=t=>e(d-.03,d+.03,t);{let t=N(i.body,o?3:1),n=o?18:8,r=a.count,c=a.i.length;for(let r=0;r<t.length;r++){let[o,s,c,d]=t[r];for(let t=0;t<=n;t++){let r=-Math.PI/2+t/n*2*Math.PI,p=Math.cos(r),m=Math.sin(r),h=.85,g=s*Math.sign(p)*Math.abs(p)**h,_=d+c*Math.sign(m)*Math.abs(m)**h*(m<0?.95:1),v=P(i,o,r,_-d,g),y=(o-l)/(u-l),b=k(.78,1,e(-.9,.2,m))*k(.85,1,e(0,.12,y));a.vert([g,_,o],[p,m,0],v,v,[1,0,0],[t/n,y,S.body,g>=0?1:-1],[0,0,0,0],[0,0,0,f(o)],[0,0,0,1],b)}}for(let e=0;e+1<t.length;e++)for(let t=0;t<n;t++){let i=r+e*(n+1)+t,o=i+n+1;a.quad(i,i+1,o+1,o)}let d=a.vert([0,t[0][3],t[0][0]-.01],[0,0,-1],s.belly,s.belly,[1,0,0],[0,0,S.body,1]);for(let e=0;e<n;e++)a.tri(d,r+e+1,r+e);a.closed(r,a.count,c,a.i.length)}{let[e,t,n,r]=i.body.at(-1),s=i.bill,c=o?7:3,l=o?8:4,u=a.count,d=a.i.length;for(let i=0;i<=c;i++){let o=i/c,u=e-.004+s.len*o,d=s.hook*s.depth*.9*o**3,f=r-n*.15-d-(s.flat?.004*o:0),p=k(t*.75,s.flat?t*.45:.0015,s.flat?o*.5:o**1.2),m=k(s.depth*.5,.0012,o**(s.hook?.8:1.3))*(s.flat?.55:1);for(let e=0;e<=l;e++){let t=e/l*2*Math.PI,n=Math.cos(t),r=Math.sin(t),i=o<.25?s.cere:s.colour;s.spot&&o>.7&&o<.9&&r<-.2&&(i=[.55,.05,.03]),s.spot&&o>.6&&o<.72&&r<-.1&&(i=[.03,.03,.03]),a.vert([p*n,f+m*r,u],[n,r,0],i,i,[1,0,0],[e/l,o,S.bill,n>=0?1:-1],[0,0,0,0],[0,0,0,1])}}for(let e=0;e<c;e++)for(let t=0;t<l;t++){let n=u+e*(l+1)+t,r=n+l+1;a.quad(n,r,r+1,n+1)}a.closed(u,a.count,d,a.i.length)}if(o){let e=i.eye,[,t,n,r]=N(i.body,6).reduce((t,n)=>Math.abs(n[0]-e.z)<Math.abs(t[0]-e.z)?n:t),o=e.a??.35,s=Math.cos(o),c=Math.sin(o),l=t*s**.85,u=r+n*c**.85,d=O([s,c*.6,e.fwd??.3]),f=O(D(d,[0,1,0])),p=D(f,d),m=a.count,h=a.i.length,g=C([l,u,e.z],T(d,.0012+e.r*.3)),_=a.vert(g,d,e.iris,e.iris,[1,0,0],[0,0,S.eye,1],[0,0,0,0],[0,0,0,1]);for(let t=0;t<=12;t++){let n=t/12*2*Math.PI,r=C(T(f,Math.cos(n)*e.r),T(p,Math.sin(n)*e.r));a.vert(C(C([l,u,e.z],T(d,8e-4)),r),O(C(d,T(r,.6/e.r))),e.iris,e.iris,[1,0,0],[1,0,S.eye,1],[0,0,0,0],[0,0,0,1])}for(let e=0;e<12;e++)a.tri(_,_+1+e,_+2+e);a.align(h,a.i.length),a.mirror(m,a.count,h,a.i.length)}let p=i.wing,m=p.semispan,g=p.shoulder,_=[m*p.arm,g[1],g[2]+p.wristForward],v=[m,g[1]-.01*p.crook,g[2]-p.tipBack],y=e=>k(p.rootChord,p.wristChord,t((e-g[0])/(_[0]-g[0]))),b=e=>{let n=t((e-g[0])/(_[0]-g[0]));return[e,g[1]+.012*p.crook*Math.sin(Math.PI*n),k(g[2],_[2],Math.sin(n*Math.PI/2))]},x=e=>{let n=t((e-g[0])/.06);return[1-n,n,0]},F=a.count,I=a.i.length;{let n=o?8:3,r=o?5:2,c=E(_,v,.42),l=o?[0,.03,.1,.22,.38,.55]:[0,.12,.5],u=a.count,d=a.i.length,f=[];for(let o=0;o<=n+r;o++){let u,d,h,v=0;if(o<=n){let e=o/n,t=k(g[0]-.01,_[0],e);u=b(t),d=y(t)*.62,h=o===n?[0,.5,.5]:x(t)}else{let e=(o-n)/r;u=E(_,c,e),u[2]+=.01*Math.sin(Math.PI*e),d=k(p.wristChord*.62,p.wristChord*.32,e),h=[0,0,1],v=1}let C=k(.034,.012,t((u[0]-g[0])/(m*.6)))*(i.massKg>3?1.2:1),w=[],T=[];for(let e of l)T.push([e,1]);for(let e of[...l].reverse().slice(1,-1))T.push([e,-1]);for(let t=0;t<T.length;t++){let[c,l]=T[t],f=.35*C*Math.sin(Math.PI*Math.min(1,c/.6)),p=C*.5*Math.sqrt(Math.max(0,c/.04<1?c/.04:1))*(1-c*.9),y=u[1]+f+l*Math.max(p,c===0?0:.0015),b=[u[0],y,u[2]-c*d],x=o<=n?0:(o-n)/r,E=A(s.wingTop,s.back,e(.15,0,(u[0]-g[0])/m)*.6),D=s.wingUnder;s.carpal&&i.name===`osprey`&&(D=A(D,s.carpal,e(.08,.02,Math.hypot(u[0]-_[0],u[2]-c*d-(_[2]-.05)))*(v||o>n-2?1:0))),i.name===`California gull`&&v&&(E=A(E,s.tip,e(.5,1,x)*.5));let O=k(.82,1,e(0,.12,u[0]-g[0]));w.push(a.vert(b,[0,l,0],l>0?E:D,l>0?E:D,h,[c,o/(n+r),S.covert,1],[0,0,0,0],[0,0,0,0],[0,0,0,1],O))}f.push(w)}for(let e=0;e+1<f.length;e++){let t=f[e],n=f[e+1],r=t.length;for(let e=0;e<r;e++){let i=(e+1)%r;a.quad(t[e],t[i],n[i],n[e])}}a.closed(u,a.count,d,a.i.length)}let L=(t,n,r,{kind:i,bw:s,ct:c,cb:l,fan:u=0,curl:d=0,emarg:f=0,bar:p=[0,0],ctTip:m=null,cbTip:h=null,tipFrom:g=.7,lift:_=0,aoBase:v=.8})=>{let y=o?5:2,b=a.i.length,x=w(n,t),E=Math.hypot(...x),j=O(x),M=O(D([0,1,0],j));Number.isFinite(M[0])||(M=[1,0,0]);let N=O(D(j,M)),P=[];for(let n=0;n<=y;n++){let b=n/y,w=C(t,T(x,b)),D=r*(i===S.primary?k(.8,1,e(0,.3,b)):1)*.5,O=[];for(let n of[-1,0,1]){let r=C(C(w,T(M,n*D)),T(N,(n===0?.0025:-5e-4*Math.abs(n))*!!o+_*b*b)),y=e(g,Math.min(1,g+.12),b),x=m?A(c,m,y):c,S=h?A(l,h,y):l;O.push(a.vert(r,N,x,S,s,[n,b,i,1],[...t,u],[d*b*b*E,0,0,0],[f,p[0],p[1],1],k(v,1,e(0,.5,b))))}P.push(O)}for(let e=0;e<y;e++)for(let t=0;t<2;t++)a.quad(P[e][t],P[e][t+1],P[e+1][t+1],P[e+1][t]);a.align(b,a.i.length)};{let t=o?p.secondaries:5;for(let e=0;e<t;e++){let n=(e+.5)/t,r=k(g[0]+.01,_[0],n),a=b(r),o=y(r),c=[r,a[1]-.002,a[2]-o*.3],l=[r+.012,a[1]-.004,a[2]-o*(1+.03*Math.sin(n*9))],u=(_[0]-g[0])/t*1.9,d=i.name===`California gull`?s.mirror:null;L(c,l,u,{kind:S.secondary,bw:n<.12?[.5,.5,0]:[0,1,0],ct:s.wingTop,cb:s.flightUnder,bar:i.name===`osprey`?[5.5,.55]:[0,0],ctTip:d??(i.name===`Canada goose`?s.tip:null),cbTip:d,tipFrom:d?.82:.6,fan:0})}let n=o?p.primaries:5,r=[_[0]+.01,_[1],_[2]-p.wristChord],a=[k(v[0],r[0],.25*(1-p.crook*.3)),v[1],k(r[2],v[2],p.fingers>3?.35:.75)],c=e=>{let t=(1-e)**2,n=2*e*(1-e),i=e*e;return[t*r[0]+n*a[0]+i*v[0],t*r[1]+n*a[1]+i*v[1],t*r[2]+n*a[2]+i*v[2]]},l=e=>E(E(_,v,.04),E(_,v,.5),e);for(let t=0;t<n;t++){let r=t/(n-1),a=C(l(r),[0,-.003,-.03]),u=k(.08,1,r**.9);p.fingers>3&&t===n-1&&(u=.9);let d=c(u);p.fingers>3&&t===n-1&&(d[0]-=.06*m,d[2]+=.02);let f=t>=n-Math.max(p.fingers,0)&&p.fingers>0,h=(f?.085:.12)*m*(o?1:1.6)*k(1,.8,r),g=i.name===`California gull`,_=g?t>=n-2||t>=n-6?s.tip:null:i.name===`osprey`?A(s.wingTop,[.01,.01,.01],.6):i.name===`Canada goose`?s.tip:null,v=g?t>=n-6?s.tip:null:i.name===`osprey`?s.carpal:null,y=g?k(.75,.35,e(n-7,n-1,t)):.72;L(a,d,h,{kind:S.primary,bw:[0,0,1],ct:(g&&n-6,s.wingTop),cb:s.flightUnder,fan:r,curl:f?1:.35*r,emarg:f?p.emarg:0,bar:i.name===`osprey`?[6,.5]:[0,0],ctTip:_,cbTip:v,tipFrom:y,lift:f?.004:0}),g&&t>=n-2&&o&&L(C(E(a,d,.86),[0,.0015,0]),C(E(a,d,.95),[0,.0015,0]),h*.6,{kind:S.primary,bw:[0,0,1],ct:s.mirror,cb:s.mirror,fan:r,curl:.35*r})}}a.mirror(F,a.count,I,a.i.length);{let e=i.tail,t=o?e.feathers:4;a.count;let n=l+.03,r=i.body[0][3]+.004;for(let a=0;a<t;a++){let c=(a-(t-1)/2)/((t-1)/2),l=c*e.width*.28,u=c*.16,d=e.len*(e.shape===`wedge`?1-.14*c*c:e.shape===`round`?1-.25*c*c:1-.02*c*c);L([l,r-.002*Math.abs(c),n],[l+Math.sin(u)*d,r-.01,n-Math.cos(u)*d],e.width/t*2.3*(o?1:1.5),{kind:S.tail,bw:[1,0,0],ct:s.tailTop,cb:s.tailUnder,fan:c,bar:e.bars?[e.bars,.45]:[0,0],ctTip:i.name===`osprey`?s.tailUnder.map(e=>e*.7):null,tipFrom:.9})}}{let e=i.legs,t=a.count,n=a.i.length,r=[i.body[2][1]*.45,i.body[2][3]-i.body[2][2]*.55,0],c=C(r,[.005,-e.len*.3,.01]),l=C(c,[0,-e.len*.6,.02]),u=(e,t,n,i,s=o?6:3)=>{let c=O(w(t,e)),l=O(D(Math.abs(c[1])>.9?[1,0,0]:[0,1,0],c)),u=D(c,l),d=a.count;for(let[o,c]of[[e,n],[t,n*.7]])for(let e=0;e<=s;e++){let t=e/s*2*Math.PI,n=C(T(l,Math.cos(t)),T(u,Math.sin(t)));a.vert(C(o,T(n,c)),n,i,i,[1,0,0],[e/s,0,S.foot,1],[...r,0],[0,1,0,0],[0,0,0,1],.9)}let f=a.i.length;for(let e=0;e<s;e++)a.quad(d+e,d+e+1,d+s+2+e,d+s+1+e);a.closed(d,a.count,f,a.i.length)},d=i.name!==`Canada goose`&&i.name!==`California gull`;u(r,c,i.massKg>3?.026:.019,d?(i.name,s.belly):e.colour),u(c,l,i.massKg>3?.011:.008,e.colour);let f=i.name===`Canada goose`||i.name===`California gull`?[[-.4,1],[0,1.1],[.4,1]]:[[-.5,1],[0,1.1],[.5,.95],[Math.PI,.7]];for(let[t,n]of f){let r=[Math.sin(t)*.6,-.08,Math.cos(t)],i=e.len*.32*n,a=C(l,T(O(r),i));u(l,a,.006,e.colour,o?4:3),d&&o&&u(a,C(a,[r[0]*.012,-.018,r[2]*.01]),.004,e.talon,3)}a.mirror(t,a.count,n,a.i.length)}if(i.name===`osprey`){let e=a.count,t=a.i.length,n=o?10:4,r=o?8:4,i=-.165,s=[.03,.06,.06],c=[.42,.44,.43],l=[.3,.24,.22];for(let e=0;e<=n;e++){let t=e/n,o=-.28*.55+.28*t,u=Math.sin(Math.PI*Math.min(1,t*1.05+.04))**.7,d=.022*u,f=.04*u;for(let n=0;n<=r;n++){let u=n/r*2*Math.PI,p=Math.cos(u),m=Math.sin(u),h=j(e*31+n*7)>.8&&m>0?.4:1,g=m>.3?s.map(e=>e*h):m>-.2?l:c;a.vert([d*p,i+f*m,o],[p,m*.7,0],g,g,[1,0,0],[n/r,t,S.fish,1],[0,i,0,0],[0,0,1,0],[0,0,0,1])}}for(let t=0;t<n;t++)for(let n=0;n<r;n++){let i=e+t*(r+1)+n,o=i+r+1;a.quad(i,o,o+1,i+1)}let u=a.count;for(let[e,t]of[[0,-.28*.55],[.035,-.196],[-.035,-.196]])a.vert([0,i+e,t],[1,0,0],s,s,[1,0,0],[.5,0,S.fish,1],[0,i,0,0],[0,0,1,0]);a.tri(u,u+1,u+2),a.closed(e,a.count,t,a.i.length)}return{data:new Float32Array(a.v),index:new Uint32Array(a.i),info:{species:n,lod:r,vertices:a.count,triangles:a.i.length/3,wrist:_,tip:v,shoulder:g,neckZ:d,hip:[i.body[2][1]*.45,i.body[2][3]-i.body[2][2]*.55,0]}}}var I=Object.freeze({density:1,max:480,minPx:1.5,colour:[.93,.95,.96],rough:.85,white:.8,extent:32,ringLife:7,slapLife:3,patchR:.45,patchS:2.6});function L({seed:e=1}={}){let t=I,n=g({seed:(e|0)+7177,max:t.max}),r=o(Math.imul(e|0,131)+7>>>0),i=(e,t)=>e+(t-e)*r(),a=e=>Math.max(1,Math.round(e*t.density)),s=[],c=[],l=[],u=0,d=null,f={strikes:0,lifts:0,slaps:0,shakes:0},p=(e,t,r,i,a,o,c,l,d,f)=>{e>0?s.push({at:u+e,a:[t,r,i,a,o,c,l,d,f]}):n.spawn(t,r,i,a,o,c,l,d,f)},m=(e,t,n,r,i=0)=>c.push({x:e,z:t,born:u+i,amp:n,life:r});function h(e){if(e.species!==`osprey`)return;let[t,n,o]=e.pos,s=e.gain??1;switch(e.kind){case`plunge`:f.strikes++,d=[t,o];for(let e=0;e<a(40);e++){let e=i(0,6.283),n=i(1,2.2);p(0,t+Math.cos(e)*.3,.05,o+Math.sin(e)*.3,Math.cos(e)*n,i(1.8,3.2),Math.sin(e)*n,i(.06,.11),i(.22,.36),0)}for(let e=0;e<a(200);e++){let e=i(0,6.283),n=i(.8,3);p(0,t+Math.cos(e)*i(.3,.45),.05,o+Math.sin(e)*i(.3,.45),Math.cos(e)*n,i(1.4,4),Math.sin(e)*n,i(.016,.034),1.6,0)}for(let e=0;e<a(150);e++){let e=i(0,6.283),n=i(0,.06),r=i(0,.3);p(i(.16,.34),t+Math.cos(e)*n,0,o+Math.sin(e)*n,Math.cos(e)*r,i(2,5),Math.sin(e)*r,i(.014,.03),1.8,0)}m(t,o,1,I.ringLife),m(t,o,.55,I.ringLife,.35),l.push({x:t,z:o,born:u,life:I.patchS+1.4});break;case`lift`:{f.lifts++,d??=[t,o];let r=Math.sin(e.yaw??0),s=Math.cos(e.yaw??0);for(let e=0;e<a(80);e++){let e=i(-.85,.85);p(0,t+s*e,Math.max(n,0)+i(-.1,.25),o-r*e,s*e*i(.2,1.2),i(-.2,1.8),-r*e*i(.2,1.2),i(.016,.032),1.4,0)}for(let e=0;e<a(10);e++){let e=i(-.7,.7);p(0,t+s*e,Math.max(n,0),o-r*e,s*e,i(.6,1.6),-r*e,i(.05,.09),i(.2,.32),0)}m(t,o,.6,I.ringLife);break}case`wingslap`:if(n>1.2)return;f.slaps++;for(let e=0;e<a(22)*s;e++){let e=r()<.5?-1:1,a=i(.3,1)*.8;p(0,t+e*a,Math.max(n-.1,0),o+e*a*.3,e*i(.2,1.2),i(-.8,1.6),e*i(.1,.5),i(.014,.028),1.4,0)}m(t,o,.35*s,I.slapLife);break;case`shake`:f.shakes++;for(let e=0;e<a(14);e++){let e=i(0,6.283),r=i(2,4);p(0,t,n,o,Math.cos(e)*r,i(-1,1.5),Math.sin(e)*r,i(.012,.024),2.2,0)}}}function _(e){if(e>0&&y.live){u+=e;for(let e=s.length-1;e>=0;e--)s[e].at<=u&&(n.spawn(...s[e].a),s.splice(e,1));n.update(e,()=>null);for(let e=c.length-1;e>=0;e--)u-c[e].born>c[e].life&&c.splice(e,1);for(let e=l.length-1;e>=0;e--)u-l[e].born>l[e].life&&l.splice(e,1);!c.length&&!l.length&&(d=null)}}function v(){let e=[],t=[];for(let t of c){let n=u-t.born;n>=0&&e.push([t.x,t.z,n,t.amp])}for(let e of l){let n=1-(u-e.born)/e.life;n>0&&t.push([e.x,e.z,I.patchR*n-.6*(1-n),0])}return{rings:e.slice(-b.maxR),contacts:t.slice(0,b.maxC)}}let y={sim:n,emit:h,step:_,sources:v,stats:f,rings:c,patches:l,get centre(){return d},get now(){return u},get marks(){return c.length>0||l.length>0},get live(){return n.count>0||s.length>0||c.length>0||l.length>0},get count(){return n.count}};return y}function R({device:e,reg:t,frameBGL:n,frameStruct:r,sky:i,shadow:a,hdrTarget:o,msaa:s=1,depthFormat:c=`depth32float`,wake:l=null,seed:u=1}){let d=L({seed:u}),f=_({device:e,reg:t,frameBGL:n,frameStruct:r,sky:i,shadow:a,hdrTarget:o,msaa:s,depthFormat:c,label:`bird-splash`,max:I.max,minPx:I.minPx,colour:I.colour,rough:I.rough,white:I.white,sim:d.sim}),p=new Float32Array(v*4),m=l?.sizes?.creature??0,h=null,g=null,x=!1;if(m){let n=GPUShaderStage.COMPUTE;g=e.createBuffer({label:`bird-water`,size:p.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});let r=e.createBindGroupLayout({label:`bird-water`,entries:[{binding:0,visibility:n,buffer:{type:`uniform`}},{binding:1,visibility:n,buffer:{type:`storage`}}]});h=e.createBindGroup({layout:r,entries:[{binding:0,resource:{buffer:g}},{binding:1,resource:{buffer:l.mapsBuffer}}]}),t.add(`bird-water`,{layout:e.createPipelineLayout({bindGroupLayouts:[r]}),compute:{module:t.shader(`bird-water`,y({size:m,offset:l.creatureOffset})),entryPoint:`main`}})}let S={drops:0,rings:0,owned:!1,ms:0,...d.stats},C=()=>globalThis.performance?.now?.()??0;return{fx:d,stats:S,step(e,t){if(!t.length&&!d.live){S.ms=0;return}let n=C();for(let e of t)d.emit(e);d.step(e),Object.assign(S,d.stats),S.drops=d.count,S.rings=d.rings.length,S.ms=C()-n},fill(t=1e3){let n=C();f.fill(t);let r=l&&(l.creature.writer==null||l.creature.writer===`birds`);if(x=!!(h&&r&&d.marks&&d.centre),l&&!x&&l.creature.writer===`birds`&&(l.creature.on=0,l.creature.writer=null),S.owned=x,!x){S.ms+=C()-n;return}let i=I.extent,a=i/m,o=d.centre,s=Math.round((o[0]-i/2)/a)*a,c=Math.round((o[1]-i/2)/a)*a;l.creature.on=1,l.creature.writer=`birds`,l.creature.x0=s,l.creature.z0=c,l.creature.extent=i;let{rings:u,contacts:_}=d.sources();p.fill(0),p.set([s,c,i,0,0,u.length,_.length,d.now],0),u.forEach((e,t)=>p.set(e,8+(b.maxK+t)*4)),_.forEach((e,t)=>p.set(e,8+(b.maxK+b.maxR+t)*4)),e.queue.writeBuffer(g,0,p),S.ms+=C()-n},runWater(e,n){if(!x)return;e.setBindGroup(0,h),e.setPipeline(t.get(`bird-water`));let r=Math.ceil(m/8);e.dispatchWorkgroups(r,r),n.dispatches++},draw(e,t){f.draw(e,t)}}}var z=[`position`,`normal`,`colTop`,`colBot`,`bw`,`fx`,`fb`,`fc`,`shp`,`ao`],B={position:3,normal:3,colTop:3,colBot:3,bw:3,fx:4,fb:4,fc:4,shp:4,ao:1};function V(e,t){let n=F(e,{lod:t});return{data:n.data,index:n.index,indexCount:n.index.length,triangles:n.info.triangles,info:n.info,stride:128,attributes:z.map((e,t)=>({shaderLocation:t,offset:x[e]*4,format:B[e]===1?`float32`:`float32x${B[e]}`}))}}function H(){let e=new Float32Array(m.length*16);return m.forEach((t,n)=>{let r=h[t],i=F(t,{lod:0}).info,a=n*16,o=Math.max(...r.body.map(e=>e[1]))-i.shoulder[0]+.006;e.set([...i.shoulder,0,...i.wrist,0,0,r.body.at(-3)[3],i.neckZ,o,0,r.body[0][3],r.body[0][0]+.03,0],a)}),e}var U=e=>`diagnostic(off, derivative_uniformity);
${e}
@group(0) @binding(0) var<uniform> F: Frame;
${r}
${i}
${a}
${c}
fn sunAt(h: f32, s: vec3f) -> vec3f {
  let r = Rg + F.sky.z + h * 0.001 - F.cam.y * 0.001;
  return F.sky.x * transAt(r, s.y) * step(0.0, raySphere(vec3f(0.0, r, 0.0), s, Rg) * -1.0) * F.storm.y;   // × the storm cell's shade (1 fair): the land under the deck, as the water and the boat (v1's sunShade)
}
fn throughAir(col: vec3f, px: vec2f, p: vec3f) -> vec3f {
  var out = aerial(col, px, p);
  let toP = p - F.cam.xyz; let dist = length(toP);
  if (dist * 0.001 > cloudDistKm(toP / max(dist, 1e-3))) { let k = stormKeyOver(cloudAt(toP / max(dist, 1e-3)), toP / max(dist, 1e-3)); out = out * k.a + k.rgb; }
  return out;
}`,W=(e,t)=>`${U(e)}
@group(2) @binding(0) var<storage, read> REC: array<vec4f>;   // 6 vec4 a bird: pos+scale, quat, poseA, poseB, poseC, poseD
@group(2) @binding(1) var<storage, read> SPC: array<vec4f>;   // 4 vec4 a species: shoulder, wrist, neck + foldOut, tail root
@group(2) @binding(2) var tShadowB: texture_depth_2d;
@group(2) @binding(3) var sShadowB: sampler_comparison;
@group(2) @binding(4) var<uniform> SH: Shadow;
${s(`tShadowB`,`sShadowB`)}
struct VIn { @location(0) p: vec3f, @location(1) n: vec3f, @location(2) colTop: vec3f, @location(3) colBot: vec3f, @location(4) bw: vec3f,
  @location(5) fx: vec4f, @location(6) fb: vec4f, @location(7) fc: vec4f, @location(8) shp: vec4f, @location(9) ao: f32 }
struct VOut { @builtin(position) pos: vec4f, @location(0) world: vec3f, @location(1) n: vec3f, @location(2) colTop: vec3f, @location(3) colBot: vec3f,
  @location(4) fx: vec4f, @location(5) shp: vec4f, @location(6) fade: f32, @location(7) ao: f32 }
fn rotY(v: vec3f, a: f32) -> vec3f { let c = cos(a); let s = sin(a); return vec3f(v.x * c + v.z * s, v.y, v.z * c - v.x * s); }
fn rotZ(v: vec3f, a: f32) -> vec3f { let c = cos(a); let s = sin(a); return vec3f(v.x * c - v.y * s, v.x * s + v.y * c, v.z); }
fn rotX(v: vec3f, a: f32) -> vec3f { let c = cos(a); let s = sin(a); return vec3f(v.x, v.y * c - v.z * s, v.y * s + v.z * c); }
fn qrot(q: vec4f, v: vec3f) -> vec3f { let t = 2.0 * cross(q.xyz, v); return v + t * q.w + cross(q.xyz, t); }
@vertex fn vs(a: VIn, @builtin(instance_index) ii: u32) -> VOut {
  let b = ii * 6u;
  let iPos = REC[b]; let iQuat = REC[b + 1u]; let pA = REC[b + 2u]; let pB = REC[b + 3u]; let pC = REC[b + 4u]; let pD = REC[b + 5u];
  let sb = u32(pD.z + 0.5) * 4u;
  let S = SPC[sb].xyz; let Wr = SPC[sb + 1u].xyz; let neck = SPC[sb + 2u].xyz; let foldOut = SPC[sb + 2u].w; let tailRoot = SPC[sb + 3u].xyz;
  let side = a.fx.w; let kind = a.fx.z; let M = vec3f(side, 1.0, 1.0);
  // the body's own parts in the true frame: the tail's fan and pitch, the legs, the fish, the head
  var pb = a.p; var nb = a.n;
  if (abs(kind - ${S.tail}.0) < 0.5) {
    // Tail tips point down -Z, so +Y rotation would fold the right
    // vanes toward the midline. Keep adjacent tips overlapping at full fan.
    let ang = -a.fb.w * pB.z * 0.24; let tp = -pD.y;
    pb = rotX(rotY(pb - tailRoot, ang), tp) + tailRoot; nb = rotX(rotY(nb, ang), tp);
  }
  if (a.fc.y > 0.5) {
    let hip = a.fb.xyz; let legs = pC.x;
    let an = (1.0 - legs) * select(1.1, 1.65, legs < 1.0);
    let k = mix(0.3, 1.0, clamp(legs, 0.0, 1.0));
    pb = rotX((pb - hip) * k, an) + hip; nb = rotX(nb, an);
  }
  if (a.fc.z > 0.5) { pb = a.fb.xyz + (pb - a.fb.xyz) * pC.y; }
  let hw = a.fc.w;
  if (hw > 0.001) {
    let r = rotY(rotX(pb - neck, pD.x), pC.z) + neck;
    pb = mix(pb, r, hw); nb = mix(nb, rotY(rotX(nb, pD.x), pC.z), hw);
  }
  // the wing, in the right wing's frame (the left mirrored in and out)
  var pr = a.p * M; var nr = a.n * M;
  let fold = pB.x;
  if (abs(kind - ${S.primary}.0) < 0.5) {
    let base = a.fb.xyz * M; let an = (pB.y - 0.6) * a.fb.w * -0.55;
    pr = rotY(pr - base, an) + base; nr = rotY(nr, an);
  }
  pr.y += a.fc.x * pB.w;
  let k = mix(1.0, 0.3, fold);
  let wx = S.x + (Wr.x - S.x) * k;
  let wh = a.bw.z;
  pr.x = mix(S.x + (pr.x - S.x) * k, pr.x + (wx - Wr.x), wh);
  pr.z = S.z + (pr.z - S.z) * mix(1.0, 0.5, fold);
  let Wp = vec3f(wx, Wr.y, Wr.z);
  let handSweep = pA.w + fold * 0.55; let handDih = pA.y * (1.0 - fold);
  let armSweep = pA.z + fold * 1.25; let flap = mix(pA.x, 1.15, fold);
  let H = rotZ(rotY(pr - Wp, handSweep), handDih) + Wp;
  let nH = rotZ(rotY(nr, handSweep), handDih);
  let lift = vec3f(fold * foldOut, fold * 0.035, 0.0);
  let pw = ((rotZ(rotY(pr - S, armSweep), flap) + S) * a.bw.y + (rotZ(rotY(H - S, armSweep), flap) + S) * a.bw.z + lift * (a.bw.y + a.bw.z)) * M;
  let nw = (rotZ(rotY(nr, armSweep), flap) * a.bw.y + rotZ(rotY(nH, armSweep), flap) * a.bw.z) * M;
  let pos = pb * a.bw.x + pw;
  let nrm = normalize(nb * a.bw.x + nw);
  let wp = qrot(iQuat, pos * iPos.w) + iPos.xyz;
  var o: VOut;
  o.pos = F.viewProj * vec4f(wp, 1.0); o.world = wp; o.n = qrot(iQuat, nrm);
  o.colTop = a.colTop; o.colBot = a.colBot; o.fx = a.fx; o.shp = a.shp; o.fade = pC.w; o.ao = a.ao;
  return o;
}
@fragment fn fs(v: VOut, @builtin(front_facing) front: bool) -> @location(0) vec4f {
  let u = v.fx.x; let fv = v.fx.y; let kind = v.fx.z;
  let feather = kind > 0.5 && kind < 3.5;
  // the feather's outline (the rounded tip, the emarginated outer primaries' slots), cut per pixel
  let tipR = sqrt(clamp(1.0 - pow(max((fv - 0.72) / 0.28, 0.0), 2.0), 0.0, 1.0));
  let em = v.shp.x;
  let outer = select(mix(1.0, 1.0 - em * 0.3, smoothstep(0.5, 0.64, fv)), mix(1.0, 1.0 - em * 0.62, smoothstep(0.38, 0.55, fv)), u > 0.0);
  let halfW = tipR * outer * select(1.0, 1.0 - smoothstep(0.9, 1.0, fv) * 0.25 * step(abs(u), 0.15), abs(kind - ${S.secondary}.0) < 0.5);
  if (feather && abs(u) > halfW) { discard; }
  // the per-bird fade: an interleaved-gradient dither (the near and far meshes are complements)
  let ign = fract(52.9829189 * fract(v.pos.x * 0.06711056 + v.pos.y * 0.00583715));
  ${t?`if (ign < 1.0 - v.fade) { discard; }`:`if (ign >= v.fade) { discard; }`}
  var col = select(v.colBot, v.colTop, front);
  if (feather) {
    let bars = smoothstep(0.25, 0.75, abs(fract(fv * v.shp.y) - 0.5) * 2.0) * v.shp.z * select(1.0, 0.3, front) * step(0.5, v.shp.y);
    col *= 1.0 - bars * 0.55;
    let rachis = (1.0 - smoothstep(0.02, 0.07, abs(u))) * smoothstep(0.0, 0.1, fv);
    col = mix(col, col * 1.22 + 0.006, rachis * 0.32);
    col *= mix(1.0, 0.82, smoothstep(0.55, 1.0, abs(u) / max(halfW, 0.05)));
    // Darker overlapped edges and a softer, irregular vane grain.
    let vane = sin(fv * 71.0 + abs(u)*12.0 + sin(fv*19.0));
    col *= (0.96 + 0.04*vane) * (1.0 - 0.16*smoothstep(0.5,0.98,abs(u)));
  }
  if (abs(kind - ${S.body}.0) < 0.5) {
    let g = vec2f(u * 64.0, fv * 36.0); let row = fract(g.y * 0.5) > 0.5;
    let cell = fract(vec2f(g.x + select(0.0, 0.5, row), g.y));
    let edge = smoothstep(0.6, 1.0, cell.y) * 0.5 + smoothstep(0.35, 0.5, abs(cell.x - 0.5)) * 0.2;
    let id = fract(sin(floor(g.x) * 12.9898 + floor(g.y) * 78.233) * 43758.5);
    col *= (1.0 - edge * 0.22) * (0.93 + id * 0.14);
  }
  if (abs(kind - ${S.covert}.0) < 0.5) {
    let g = vec2f(fv * 46.0, u * 9.0); let row = fract(g.y) > 0.5;
    let cell = fract(vec2f(g.x + select(0.0, 0.5, row), g.y));
    let fringe = smoothstep(0.7, 0.98, cell.y) * (1.0 - smoothstep(0.2, 0.5, abs(cell.x - 0.5)));
    col = mix(col, col * 1.18 + 0.006, fringe * 0.4);
    col *= 0.92 + fract(sin(cell.x + floor(g.x) * 12.9898 + floor(g.y) * 78.233) * 43758.5) * 0.16;
  }
  if (abs(kind - ${S.eye}.0) < 0.5) { col = select(select(col, vec3f(0.02), u > 0.86), vec3f(0.004), u < 0.45); }
  col *= v.ao;
  // the light: v1's translucent vanes (the shading normal bent toward the sun by the light through a back-lit vane)
  let p = v.world; let s = normalize(F.sun.xyz); let V = normalize(F.cam.xyz - p);
  var n = normalize(v.n);
  let facing = n * sign(dot(n, V) + 1e-6);
  let behind = max(-dot(facing, s), 0.0);
  let pale = dot(select(v.colTop, v.colBot, front), vec3f(0.3, 0.55, 0.15));
  let kt = select(select(0.0, 0.25, abs(kind - ${S.covert}.0) < 0.5), mix(0.19, 0.58, smoothstep(0.05, 0.6, pale)), feather);
  n = normalize(facing + s * behind * kt);
  let nl = max(dot(n, s), 0.0);
  let sh = shadowAt(p, nl);
  let sun = sunAt(p.y, s);
  // the sky above, and the light the lake and the shore send back up under the wings (v1's environment light lit the
  // undersides: a pale gull's belly read pale against the cloud): the level ground's sun and sky × an albedo of 0.2
  let E = sun * nl * sh + LIGHT.sky.rgb * (0.5 + 0.5 * n.y) + (LIGHT.sun.rgb + LIGHT.sky.rgb) * 0.2 * (0.5 - 0.5 * n.y);
  // feathers are matte: a weak, broad specular (v1: a plastic's 4 % made a dark eagle's wings read white)
  let isEye = abs(kind - ${S.eye}.0) < 0.5; let isFish = abs(kind - ${S.fish}.0) < 0.5; let isBill = abs(kind - ${S.bill}.0) < 0.5;
  let rough = select(select(select(0.82, 0.55, abs(kind - ${S.foot}.0) < 0.5), 0.22, isFish), select(0.38, 0.05, isEye), isEye || isBill);
  let specI = select(select(0.045, 0.37, isBill), 1.0, isEye || isFish);
  let hh = normalize(s + V); let a2 = max(rough * rough, 0.002); let a4 = a2 * a2;
  let nh = max(dot(n, hh), 0.0); let dd = nh * nh * (a4 - 1.0) + 1.0;
  let spec = sun * nl * sh * specI * 0.04 * a4 / (PI * dd * dd) * 0.25;
  // Chalk-white feather tips still absorb light. Preserve the bright
  // corneal glint and wet fish scales while rolling off pale plumage.
  let plumage = feather || abs(kind - ${S.body}.0) < 0.5 || abs(kind - ${S.covert}.0) < 0.5;
  let pigment = select(col, col / (1.0 + 0.78 * col), plumage);
  let lit = pigment * E / PI + spec;
  return vec4f(throughAir(lit, v.pos.xy, p), 1.0);
}`,G=e=>`${U(e)}
@group(2) @binding(2) var tShadowB: texture_depth_2d;
@group(2) @binding(3) var sShadowB: sampler_comparison;
@group(2) @binding(4) var<uniform> SH: Shadow;
${s(`tShadowB`,`sShadowB`)}
struct SOut { @builtin(position) pos: vec4f, @location(0) world: vec3f, @location(1) n: vec3f, @location(2) c: vec3f }
@vertex fn vs(@location(0) p: vec3f, @location(1) n: vec3f, @location(2) c: vec3f) -> SOut {
  var o: SOut; o.pos = F.viewProj * vec4f(p, 1.0); o.world = p; o.n = n; o.c = c; return o;
}
@fragment fn fs(v: SOut) -> @location(0) vec4f {
  let p = v.world; let n = normalize(v.n); let s = normalize(F.sun.xyz);
  let A = v.c * mix(0.86, 1.08, sin(p.y * 23.0 + p.x * 41.0) * 0.5 + 0.5);
  let nl = max(dot(n, s), 0.0);
  let E = sunAt(p.y, s) * nl * shadowAt(p, nl) + LIGHT.sky.rgb * (0.5 + 0.5 * n.y);
  return vec4f(throughAir(A * E / PI, v.pos.xy, p), 1.0);
}`,K=e=>`${e}
@group(0) @binding(0) var<uniform> F: Frame;
@group(1) @binding(0) var<storage, read> SR: array<vec4f>;   // 3 vec4 a shadow: centre + opacity, span axis + half + stretch, body axis + half + edge
struct QOut { @builtin(position) pos: vec4f, @location(0) uv: vec2f, @location(1) @interpolate(flat) ii: u32 }
const QP = array<vec2f, 6>(vec2f(-1.0, -1.0), vec2f(1.0, 1.0), vec2f(1.0, -1.0), vec2f(-1.0, -1.0), vec2f(-1.0, 1.0), vec2f(1.0, 1.0));
@vertex fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> QOut {
  let q = QP[vi]; let A = SR[ii * 3u]; let B = SR[ii * 3u + 1u]; let C = SR[ii * 3u + 2u];
  let w = A.xyz + vec3f(B.x, 0.0, B.y) * B.z * q.x + vec3f(C.x, 0.0, C.y) * C.z * q.y;
  var o: QOut; o.pos = F.viewProj * vec4f(w, 1.0); o.uv = q; o.ii = ii; return o;
}
@fragment fn fs(v: QOut) -> @location(0) vec4f {
  let A = SR[v.ii * 3u]; let B = SR[v.ii * 3u + 1u]; let C = SR[v.ii * 3u + 2u]; let q = v.uv;
  let wingBar = (1.0 - smoothstep(0.6, 1.0, abs(q.x))) * (1.0 - smoothstep(0.0, B.w, abs(q.y + 0.1)));
  let body = (1.0 - smoothstep(0.08, C.w, abs(q.x))) * (1.0 - smoothstep(0.7, 1.0, abs(q.y)));
  let a = max(wingBar, body) * A.w;
  return vec4f(0.0, 0.0, 0.0, a);   // premultiplied black: the water under it × (1 − a)
}`;function q({device:e,reg:t,frameBGL:n,frameStruct:r,sky:i,shadow:a,sim:o,hdrTarget:s,msaa:c=1,depthFormat:l=`depth32float`}){let u=GPUShaderStage.VERTEX,d=GPUShaderStage.FRAGMENT,f={},p=0;for(let t of m)for(let n of[0,1]){let r=V(t,n),i=e.createBuffer({label:`bird-${t}-${n}-v`,size:r.data.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});e.queue.writeBuffer(i,0,r.data);let a=e.createBuffer({label:`bird-${t}-${n}-i`,size:r.index.byteLength,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST});e.queue.writeBuffer(a,0,r.index),f[`${t}${n}`]={vb:i,ib:a,count:r.indexCount,triangles:r.triangles,layout:{arrayStride:r.stride,attributes:r.attributes}},p+=r.data.byteLength+r.index.byteLength}let h={},g=0;for(let e of[0,1])for(let t of m)h[`${t}${e}`]=g,g+=o.counts[t];let _=new Float32Array(g*24),v=e.createBuffer({label:`bird-records`,size:_.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),y=H(),b=e.createBuffer({label:`bird-species`,size:y.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});e.queue.writeBuffer(b,0,y);let x=e.createBuffer({label:`bird-shadows`,size:576,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),S=o.snag,C=(t,n)=>{let r=e.createBuffer({label:n,size:t.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});return e.queue.writeBuffer(r,0,t),r},w=C(S.pos,`snag-pos`),T=C(S.nrm,`snag-nrm`),E=C(S.col,`snag-col`),D=!1,O=e.createBuffer({label:`snag-idx`,size:S.idx.byteLength,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST});e.queue.writeBuffer(O,0,S.idx);let k=(e,t)=>({binding:e,visibility:t,buffer:{type:`read-only-storage`}}),A=e.createBindGroupLayout({label:`birds-draw`,entries:[k(0,u),k(1,u),{binding:2,visibility:d,texture:{sampleType:`depth`}},{binding:3,visibility:d,sampler:{type:`comparison`}},{binding:4,visibility:d,buffer:{type:`uniform`}}]}),j=e.createBindGroup({layout:A,entries:[{binding:0,resource:{buffer:v}},{binding:1,resource:{buffer:b}},{binding:2,resource:a.view},{binding:3,resource:a.sampler},{binding:4,resource:{buffer:a.buffer}}]}),M=e.createBindGroupLayout({label:`birds-snag`,entries:[{binding:2,visibility:d,texture:{sampleType:`depth`}},{binding:3,visibility:d,sampler:{type:`comparison`}},{binding:4,visibility:d,buffer:{type:`uniform`}}]}),N=e.createBindGroup({layout:M,entries:[{binding:2,resource:a.view},{binding:3,resource:a.sampler},{binding:4,resource:{buffer:a.buffer}}]}),P=e.createBindGroupLayout({label:`birds-shadow`,entries:[k(0,u|d)]}),F=e.createBindGroup({layout:P,entries:[{binding:0,resource:{buffer:x}}]}),I=(...t)=>e.createPipelineLayout({bindGroupLayouts:t}),L=f.osprey0.layout,R={format:l,depthWriteEnabled:!0,depthCompare:`greater`};for(let e of[!1,!0]){let a=t.shader(`birds-${e?`far`:`near`}`,W(r,e));t.add(`birds-${e?`far`:`near`}`,{layout:I(n,i.skyBGL,A),vertex:{module:a,entryPoint:`vs`,buffers:[L]},fragment:{module:a,entryPoint:`fs`,targets:[s]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:R,multisample:{count:c}})}let z=e=>({arrayStride:12,attributes:[{shaderLocation:e,offset:0,format:`float32x3`}]}),B=t.shader(`birds-snag`,G(r));t.add(`birds-snag`,{layout:I(n,i.skyBGL,M),vertex:{module:B,entryPoint:`vs`,buffers:[z(0),z(1),z(2)]},fragment:{module:B,entryPoint:`fs`,targets:[s]},primitive:{topology:`triangle-list`,cullMode:`back`,frontFace:`ccw`},depthStencil:R,multisample:{count:c}});let U=t.shader(`birds-shadow`,K(r)),q={color:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`},alpha:{srcFactor:`zero`,dstFactor:`one`,operation:`add`}};t.add(`birds-shadow`,{layout:I(n,P),vertex:{module:U,entryPoint:`vs`},fragment:{module:U,entryPoint:`fs`,targets:[{...s,blend:q}]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:l,depthWriteEnabled:!1,depthCompare:`greater`},multisample:{count:c}});let J={draws:0,birds:0,triangles:0,geoBytes:p,records:g,snagTriangles:S.triangles},Y=[],X=0;return{stats:J,setSim(t){if(t.snag.idx.length!==S.idx.length)throw Error(`snag topology`);o=t,e.queue.writeBuffer(w,0,t.snag.pos),D=!t.tier?.only},upload(){Y.length=0;let t=0;for(let[e,n]of[[0,o.draw.near],[1,o.draw.far]])for(let r of m){let i=n[r];if(!i.n)continue;let a=`${r}${e}`,o=h[a];_.set(i.data.subarray(0,i.n*24),o*24);for(let e=0;e<i.n;e++)_[(o+e)*24+22]=m.indexOf(r);Y.push([a,o,i.n,e]),t=Math.max(t,(o+i.n)*24)}t&&e.queue.writeBuffer(v,0,_,0,t),X=o.draw.shadows.n,X&&e.queue.writeBuffer(x,0,o.draw.shadows.data,0,X*12)},draw(e,n){if(e.setBindGroup(1,i.skyBG),e.setBindGroup(2,N),D&&(e.setPipeline(t.get(`birds-snag`)),e.setVertexBuffer(0,w),e.setVertexBuffer(1,T),e.setVertexBuffer(2,E),e.setIndexBuffer(O,`uint32`),e.drawIndexed(S.idx.length),n.calls++,n.triangles+=S.triangles),!Y.length){J.draws=1,J.birds=0;return}e.setBindGroup(2,j);let r=-1,a=0,o=0;for(let[i,s,c,l]of Y){l!==r&&(e.setPipeline(t.get(l?`birds-far`:`birds-near`)),r=l);let u=f[i];e.setVertexBuffer(0,u.vb),e.setIndexBuffer(u.ib,`uint32`),e.drawIndexed(u.count,c,0,0,s),n.calls++,n.triangles+=u.triangles*c,a+=c,o+=u.triangles*c}J.draws=Y.length+1,J.birds=a,J.triangles=o},drawAfterWater(e,n){X&&(e.setBindGroup(1,F),e.setPipeline(t.get(`birds-shadow`)),e.draw(6,X),n.calls++,n.triangles+=2*X)}}}function J({tier:e=`high`,sound:t=null,wake:r=null,dive:i=!0,seed:a=1,...o}){let s=f[e]??f.high,c={counts:{osprey:3,eagle:3,gull:s.gulls,goose:s.geese,hawk:u.n,jay:d.max},snag:l({terrain:{heightAt:()=>0},at:[0,0]}),draw:null},m=q({...o,sim:c}),h=i?R({...o,wake:r,seed:a}):null,g=null,_=null,v=n();return{render:m,stats:m.stats,splash:h,get sim(){return g},make(t){return g=p({tier:e,...t}),m.setSim(g),g},frame(e,n,r,i,a,o=0,s=null,c=1e3){if(!g)return;g.setShelter(o),g.setDaylight(a.elevDeg,[a.x,a.y,a.z]),g.update(e,n,s),m.upload();let l=_==null?0:Math.min(.25,Math.max(0,e-_));_=e,h&&(h.step(l,g.events),h.fill(c)),t&&g.events.length&&t.update(g.events,v.set(n,r,i),e)},draw(e,t){g&&(m.draw(e,t),h?.draw(e,t))},runWater(e,t){g&&h?.runWater(e,t)},drawAfterWater(e,t){g&&m.drawAfterWater(e,t)}}}export{W as BIRD_DRAW_WGSL,K as SHADOW_DRAW_WGSL,G as SNAG_DRAW_WGSL,V as birdGeometry,J as createBirds,q as createBirdsRender,H as speciesConsts};