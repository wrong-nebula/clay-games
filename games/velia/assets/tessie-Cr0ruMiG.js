import{a as e,i as t,o as n,r}from"./math-CNYu5XaC.js";import{t as i}from"./filterParams-yEbpQSqM.js";import{i as a}from"./skipper-CtSTAnPr.js";import{Ft as o,d as s,ft as c}from"./kayaks-IH-9bx_A.js";import{T as l,n as u,o as d,t as f}from"./sky-gQhDnwh9.js";import{t as p}from"./rng-CjMInbdP.js";import{c as m,et as h,tt as g,yt as _}from"./terrain-BdmzmllW.js";import{i as v,n as y,r as b}from"./gltf-HJ6AJKE1.js";import{o as x}from"./curious-CWTG8H8e.js";import{t as S}from"./figureRig-frQ_rSho.js";import{n as C}from"./tessieWaves-BRXCj-A3.js";import{n as w,r as T,t as E}from"./creature-map-BzOL7VW5.js";import{c as D,o as ee,r as O,s as k,u as A}from"./tessie-CU6vmIFX.js";import{a as j,i as M,n as te,r as ne,s as N,t as P}from"./tessieMoments-DhS-RSO-.js";import{n as F}from"./areas-DbcqU6i1.js";var I=Object.freeze({skull:.75,chin:.5,palate:.25,floor:0});function L(e,{hinge:t,jawY:[n,r]}){let{POSITION:i,NORMAL:a,COLOR_0:o}=e.attributes;if(!e.indices||!a||o?.size!==4)return e;let s=Array.from(i.array),c=Array.from(a.array),l=Array.from(o.array),u=e.indices.array,d=[],f=e=>s[3*e+1]-n-r*s[3*e],p=e=>l[4*e+2]===0,m=new Map,h=[];function g(e,t){let n=Math.min(e,t)*i.count+Math.max(e,t);if(m.has(n))return m.get(n);let r=f(e)/(f(e)-f(t)),a=(n,i,a)=>n[i*e+a]*(1-r)+n[i*t+a]*r,o=s.length/3;for(let e of[I.skull,I.chin]){for(let e=0;e<3;e++)s.push(a(s,3,e)),c.push(a(c,3,e)),l.push(a(l,4,e));l.push(e)}return m.set(n,o),o}for(let e=0;e<i.count;e++)p(e)&&s[3*e]<t&&(l[4*e+3]=f(e)<0?I.chin:I.skull);for(let e=0;e<u.length;e+=3){let n=u[e],r=u[e+1],i=u[e+2];if(!p(n)||Math.min(s[3*n],s[3*r],s[3*i])>=t||f(n)<0==f(r)<0&&f(n)<0==f(i)<0){d.push(n,r,i);continue}let a=[],o=[],c,l;for(let[e,t]of[[n,r],[r,i],[i,n]]){let n=f(e)<0;if((n?o:a).push(e),n===f(t)<0)continue;let r=g(e,t);a.push(r),o.push(r+1),n?c=r:l=r}for(let e of[a,o])d.push(e[0],e[1],e[2]),e.length===4&&d.push(e[0],e[2],e[3]);h.push([c,l])}if(!h.length)return e;let _=new Set(h.map(([e])=>e)),v=new Set(h.map(([,e])=>e)),y=[..._].filter(e=>!v.has(e)),b=[...v].filter(e=>!_.has(e));if(y.length!==1||b.length!==1)return e;h.push([b[0],y[0]]);for(let e of[I.palate,I.floor]){let i=e===I.floor?1:-1;function a(t,n,a,o){let u=s.length/3;return s.push(t,n,a),c.push(-r*i,i,0),l.push(o,0,0,e),u}let o=t*.54,u=n+r*o,f=a(o,u-i*.032,0,1),p=new Map;for(let[e]of h){let t=s[3*e],n=s[3*e+1],r=s[3*e+2];p.set(e,a(t,n,r,0)),a(t+(o-t)*.12,n+(u-n)*.12-i*.009,r*.88,.12)}for(let[e,t]of h){let n=p.get(i>0?t:e),r=p.get(i>0?e:t);d.push(n,r,n+1,n+1,r,r+1,n+1,r+1,f)}}let x=(e,t)=>({...e,array:t,count:t.length/e.size});return{...e,indices:{...e.indices,array:d,count:d.length},attributes:{...e.attributes,POSITION:x(i,s),NORMAL:x(a,c),COLOR_0:x(o,l)}}}var R=Object.freeze({maxDrops:900,maxMists:24,g:9.81,shadowDepth:14,shadowK:.55}),z=Object.freeze({ns:28,nq:14,floats:8,max:2,launchS:.35,up:10.5,upEdge:.5,inb:5,inbMid:1.6,spread:1.4,lifeS:1.6,edgeRate:380,flareV:3,runS:Object.freeze([.9,2.2]),runRate:220,scupperM:2.2,scupperY:.9}),re=()=>(z.ns-1)*(z.nq-1)*6;function ie({seed:t=1,bedAt:n=()=>-30,L:r=19.6,skillK:i=1}={}){let a=p(Math.imul(t|0,131)+7>>>0),o=[],s=[],c=[],l=new Float32Array(256),u=0,d=0,f=0,m=[],h=[],g={spawned:0,events:{},skills:{}};function _(e,t,n,r,i,a,s,c=3){o.length>=R.maxDrops&&o.shift(),o.push({x:e,y:t,z:n,vx:r,vy:i,vz:a,r:s,life:c}),g.spawned++}function v(e,t,n,r,i=.35,a=1.6,o=.6,c=0,l=0){s.length>=R.maxMists&&s.shift(),s.push({x:e,y:t,z:n,r:r*.6,r1:r,a0:i,a:i,life:a,age:0,vy:o,vx:c,vz:l})}let y=0,b=0,x=e=>Math.max(0,Math.round(e*i));function S(e,t,n,r,i,o=.5,s=[.02,.05]){for(let c=0;c<n;c++){let n=a()*Math.PI*2,c=.4+.6*a(),l=o*(.7+.5*a()),u=a();_(e+Math.cos(n)*l,.05,t+Math.sin(n)*l,Math.cos(n)*i*c,r*(.5+.7*a()),Math.sin(n)*i*c,s[0]+(s[1]-s[0])*u*u*u,1.2+1.2*a())}}function C(e,t,n,r,i,o){for(let s=0;s<n;s++){let n=a()*Math.PI*2,s=.6+.4*a(),c=a();_(e+Math.cos(n)*o,.1,t+Math.sin(n)*o,Math.cos(n)*i*s,r*(.6+.6*a()),Math.sin(n)*i*s,.01+.05*c*c,1.4)}}let w=(e,t)=>{let n=t*8,r=Math.max(0,t-1)*8,i=Math.min(63,t+1)*8,a=e[i]-e[r],o=e[i+2]-e[r+2],s=Math.hypot(a,o)||1;return a/=s,o/=s,{x:e[n],y:e[n+1],z:e[n+2],lx:-o,lz:a}},T=(e,t)=>{let n=Math.sin(e.seed*12.9898+t*78.233)*43758.5453;return n-Math.floor(n)},E=(e,t,n)=>{let r=(t+1)*4.5,i=Math.floor(r),a=r-i,o=a*a*(3-2*a);return T(e,i+Math.floor(n*3)*17)*(1-o)+T(e,i+1+Math.floor(n*3)*17)*o};function ee(e,t,n,r){let i=e.age,a=n*Math.min(i,z.launchS),o=Math.max(0,i-a),s=Math.cos(t*Math.PI/2),c=z.up*(z.upEdge+(1-z.upEdge)*s)*(.92+.16*T(e,Math.round((t+1)*7))),l=z.inb+z.inbMid*s,u=t*z.spread,d=c*c-2*R.g*Math.max(0,e.railY-.15),f=e.railY>0?d>0?(c-Math.sqrt(d))/R.g:1/0:0,p=Math.max(0,o-f),m=Math.min(o,f),h=t*e.len/2+u*o,g=-e.off-e.flare*m*(1-.5*m/Math.max(f,.001))+l*p;r.x=e.x+e.vx*i+e.tx*h+e.nx*g,r.z=e.z+e.vz*i+e.tz*h+e.nz*g,r.y=.15+c*o-.5*R.g*o*o;let _=p>0?l:-e.flare*(1-Math.min(o,f)/Math.max(f,.001));r.vx=e.vx+e.tx*u+e.nx*_,r.vz=e.vz+e.tz*u+e.nz*_,r.vy=c-R.g*o;let v=.03+.5*Math.min(1,Math.max(0,(i-.4)/1))*(.5+.8*E(e,t,0)),y=1-Math.min(1,Math.max(0,(Math.abs(t)-.84-.1*E(e,t,1))/.14)),b=Math.min(1,Math.max(0,(n-v)/.16)),x=1-Math.min(1,Math.max(0,(i-.95)/(z.lifeS-.95)));return r.k=b*y*x*+(r.y>0),r.white=Math.min(1,Math.max(0,1-(n-v)/.22))*.8+.35*Math.min(1,Math.max(0,(i-.7)/.8))+(n>.9&&i<z.launchS+.1?.5:0),r.thr=v,r}let O={x:0,y:0,z:0,vx:0,vy:0,vz:0,k:0,white:0,thr:0};function k(e){for(let t of c){if(t.age+=e,t.age>.12&&t.age<1.25)for(t.edgeAcc+=e*z.edgeRate*i*t.s;t.edgeAcc>=1;){--t.edgeAcc;let e=(a()*2-1)*.9;if(ee(t,e,O.thr||.05,O),ee(t,e,Math.min(1,ee(t,e,.05,O).thr+.02*a()),O),O.y<.3)continue;let n=a();_(O.x,O.y,O.z,O.vx+(a()-.5)*1.6,O.vy+(a()-.5)*1.6,O.vz+(a()-.5)*1.6,.035+.12*n*n,2)}let[n,r]=z.runS;if(t.age>n&&t.age<r&&t.edges.length)for(t.runAcc+=e*z.runRate*i*t.s*(1-(t.age-n)/(r-n));t.runAcc>=1;){--t.runAcc;let e=a()<.35,n=e?Math.round((a()-.5)*t.len/z.scupperM)*z.scupperM:(a()-.5)*t.len*.9,r=e?z.scupperY:t.edges[Math.floor(a()*t.edges.length)],i=e?.9+.5*a():.25+.35*a(),o=t.x+t.vx*t.age+t.tx*n-t.nx*.15,s=t.z+t.vz*t.age+t.tz*n-t.nz*.15,c=a();_(o,r,s,t.vx-t.nx*i,-.2-.4*a(),t.vz-t.nz*i,.02+.04*c*c,1.6)}}for(let e=c.length-1;e>=0;e--)c[e].age>=z.lifeS&&c.splice(e,1)}let A=new Float32Array(z.ns*z.nq*6);function j(e){let{ns:t,nq:n,floats:r}=z,i=Math.floor(e.length/r),a=0;for(let o of c){if(a+re()>i)break;for(let e=0;e<n;e++)for(let r=0;r<t;r++){ee(o,-1+2*r/(t-1),e/(n-1),O);let i=(e*t+r)*6;A[i]=O.x,A[i+1]=Math.max(0,O.y),A[i+2]=O.z,A[i+3]=O.k,A[i+4]=Math.min(1,O.white)}let s=(e,r)=>(Math.min(n-1,Math.max(0,r))*t+Math.min(t-1,Math.max(0,e)))*6,c=(t,n)=>{let i=s(t,n),o=s(t+1,n),c=s(t-1,n),l=s(t,n+1),u=s(t,n-1),d=A[o]-A[c],f=A[o+1]-A[c+1],p=A[o+2]-A[c+2],m=A[l]-A[u],h=A[l+1]-A[u+1],g=A[l+2]-A[u+2],_=f*g-p*h,v=p*m-d*g,y=d*h-f*m,b=Math.hypot(_,v,y)||1,x=a*r;e[x]=A[i],e[x+1]=A[i+1],e[x+2]=A[i+2],e[x+3]=A[i+3],e[x+4]=_/b,e[x+5]=v/b,e[x+6]=y/b,e[x+7]=A[i+4],a++};for(let e=0;e<n-1;e++)for(let n=0;n<t-1;n++)c(n,e),c(n+1,e),c(n+1,e+1),c(n,e),c(n+1,e+1),c(n,e+1)}return a}let M={drops:o,mists:s,sheets:c,shadow:l,stats:g,sheetMesh:j,get nShadow(){return u},skill(e,t={}){if(!(i>0))return 0;let n=g.spawned,{x:r=0,z:o=0}=t,s=t.s??1;if(g.skills[e]=(g.skills[e]??0)+1,e===`boil`){for(let e=0,t=x(90*s);e<t;e++){let e=a()*Math.PI*2,t=2.2*Math.sqrt(a()),n=.3+.7*a();_(r+Math.cos(e)*t,.05,o+Math.sin(e)*t,Math.cos(e)*1.4*n,1+1.6*a(),Math.sin(e)*1.4*n,.012+.03*a()*a(),1.2)}v(r,.35,o,2.6*s,.22,1.3,.25)}else if(e===`bow`){let e=Math.sin(t.psi??0),n=-Math.cos(t.psi??0),s=-n,c=e,l=t.speed??10,u=t.r??.45;for(y+=(t.dt??1/60)*170*i*Math.min(1.5,l/10);y>=1;){--y;let t=a()<.5?-1:1,i=1.6+2.6*a(),d=l*(.25+.35*a()),f=a();_(r+s*t*u-e*.3*a(),.1+.2*a(),o+c*t*u-n*.3*a(),s*t*i+e*(l-d),1.4+2.2*a(),c*t*i+n*(l-d),.014+.045*f*f,1)}}else if(e===`hop`){let e=(t.tx??r)-r,n=(t.tz??o)-o,i=Math.hypot(e,n)||1,s=2.2+1*a();_(r,.08,o,e/i*s,3+.8*a(),n/i*s,.1+.04*a(),1.4);for(let t=0,c=x(12);t<c;t++)_(r+(a()-.5)*.3,.05,o+(a()-.5)*.3,e/i*s*.4+(a()-.5)*.8,.8+1.2*a(),n/i*s*.4+(a()-.5)*.8,.01+.015*a(),.9)}else if(e===`shimmer`){let e=t.r0??4,n=t.r1??16;for(b+=(t.dt??1/60)*70*i;b>=1;){--b;let t=a()*Math.PI*2,i=e+(n-e)*Math.sqrt(a());_(r+Math.sin(t)*i,.03,o-Math.cos(t)*i,-Math.sin(t)*.5,.6+.7*a(),Math.cos(t)*.5,.02+.02*a(),.6)}}else if(e===`crest`){let e=t.r??10,n=x(t.n??24),i=t.speed??20;for(let t=0;t<n;t++){let t=a()*Math.PI*2,n=Math.sin(t),s=-Math.cos(t),c=a();_(r+n*e,.25,o+s*e,n*i*(.35+.25*a()),1.2+1.8*a(),s*i*(.35+.25*a()),(.025+.07*c*c)*(1+e/40),.8)}}else if(e===`hull`){let e=r-(t.fx??r),n=o-(t.fz??o),c=Math.hypot(e,n)||1,l=e/c,u=n/c;for(let e=0,t=x(70*s);e<t;e++){let e=(a()-.5)*6,t=a();_(r-l*1.4+-u*e,.2,o-u*1.4+l*e,l*(1+2*t)+(a()-.5),3+3.5*a(),u*(1+2*t)+(a()-.5),.015+.05*a()*a(),1.6)}i>=1&&v(r-l*1.2,1,o-u*1.2,3,.3,1.8,.5,l*1.5,u*1.5)}else if(e===`sheet`){let e=t.nx??0,n=t.nz??1,i={x:r,z:o,nx:e,nz:n,tx:-n,tz:e,len:t.len??14,vx:t.vx??0,vz:t.vz??0,edges:t.edges??[],railY:t.railY??0,off:t.railY?.4:0,flare:t.railY?z.flareV:0,age:0,seed:a()*100,edgeAcc:0,runAcc:0,s};c.length>=z.max&&c.shift(),c.push(i);for(let t=0,c=x(220*s);t<c;t++){let t=(a()-.5)*i.len,s=a();_(r+i.tx*t-e*.3,.1,o+i.tz*t-n*.3,i.vx-e*(.8+2.2*a())+i.tx*(a()-.5),2+3.5*a(),i.vz-n*(.8+2.2*a())+i.tz*(a()-.5),.03+.08*s*s,1.2)}}else if(e===`column`){for(let e=0,t=x(260*s);e<t;e++){let e=a()*Math.PI*2,t=2.4*Math.sqrt(a()),n=a();_(r+Math.cos(e)*t,.2,o+Math.sin(e)*t,Math.cos(e)*(.6+1.4*n),4.5+5*a()*a(),Math.sin(e)*(.6+1.4*n),.03+.08*a()*a(),3)}C(r,o,x(160*s),2.6,5.5,3),v(r,1.2,o,4,.55,2.4,2.2),v(r,2.8,o,4.5,.5,2.6,2.6),v(r,4.5,o,5,.4,2.8,2.2),v(r,.8,o,8,.32,2.8,.3)}return g.spawned-n},step(t,i,c=[0,1,0]){if(!(t>0))return M;if(i?.visible){for(let e of i.events??[]){g.events[e.type]=(g.events[e.type]??0)+1;let t=e.s??1;if(e.type===`break`)S(e.x,e.z,Math.round(18+30*t),2.2+1.5*t,1.1,e.r??.6),t>.6&&v(e.x,.6,e.z,1.6+t,.22);else if(e.type===`under`)S(e.x,e.z,Math.round(10+14*t),1.4,.7,e.r??.5,[.015,.035]);else if(e.type===`flick`)for(let t=0;t<70;t++)_(e.x+(a()-.5)*.6,e.y,e.z+(a()-.5)*.6,(a()-.5)*2.2,2.5+3*a(),(a()-.5)*2.2,.015+.03*a());else e.type===`slap`?(S(e.x,e.z,140,4.2,2.2,.8,[.02,.06]),v(e.x,.8,e.z,3.2,.4)):e.type===`dive`?(S(e.x,e.z,50,2.6,1.4,.9),v(e.x,.5,e.z,2.2,.25)):e.type===`breach`?(S(e.x,e.z,160,4.5,1.8,1,[.012,.07]),C(e.x,e.z,120,2.2,3.2,1.6),v(e.x,1,e.z,3,.25)):e.type===`fall`&&(S(e.x,e.z,220,6,3,1.6,[.012,.08]),C(e.x,e.z,200,3,4.5,2.4),v(e.x,1.2,e.z,5,.35,2.4,.9))}let e=i.spine;for(let n of i.rising??[]){let[i,o,s,c,l]=n;if(c<.08)continue;f+=t*c*l*30;let u=Math.max(0,Math.min(63,Math.round(Math.hypot(i-e[0],s-e[2])/(r/63)))),d=w(e,u);for(;f>=1;){--f;let e=a()<.5?-1:1,t=Math.max(.05,o-l*(.3+.5*a()));_(i+d.lx*e*l*.95,t,s+d.lz*e*l*.95,d.lx*e*(.3+.5*a()),c*.6-.2*a(),d.lz*e*(.3+.5*a()),.012+.02*a(),2)}}let n=i.water?.contacts??[];for(let e=0;e<n.length;e++){let r=n[e];if(!(r[3]>.25))continue;let i=Math.floor(r[3]/8),o=r[3]-i*8-Math.PI-.5,s=i/16,c=Math.cos(o),l=Math.sin(o),u=!0;for(let t=0;t<n.length;t++){if(t===e)continue;let i=n[t][0]-r[0],a=n[t][1]-r[1],o=i*c+a*l;if(o>.05&&o<1&&Math.abs(i*l-a*c)<r[2]){u=!1;break}}if(!u||s<.35)continue;let d=(s-.35)/.65;for(m[e]=(m[e]??0)+t*28*d*d*Math.min(1.2,r[2]);m[e]>=1;){--m[e];let t=a()<.5?-1:1,n=(.55+.6*a())*t,i=c*Math.cos(n)-l*Math.sin(n),o=l*Math.cos(n)+c*Math.sin(n),u=a(),f=1.6*s*(.4+.4*a());_(r[0]+i*r[2]*.95,.03+.05*a(),r[1]+o*r[2]*.95,i*f-c*.3,.5+.8*a()*d,o*f-l*.3,(.006+.016*u*u)*(.6+.4*d),.6)}h[e]=(h[e]??0)+t*.8*d,h[e]>=1&&(--h[e],v(r[0]+c*r[2],.12,r[1]+l*r[2],.7+.5*d,.08,.7,.15))}let o=.25+.75*Math.exp(-(i.wetAge??0)/12),s=(i.rising??[]).filter(e=>e[5]>.05);for(d+=t*s.length*6*o;d>=1&&s.length;){--d;let[e,t,n,,r]=s[Math.floor(a()*s.length)],i=a()<.5?-1:1,o=a()*Math.PI;_(e+Math.cos(o)*r*.8*i,Math.max(.05,t-r*(.4+.6*a())),n+Math.sin(o)*r*.8*i,0,-.1*a(),0,.008+.01*a(),2)}s.length===0&&(d=0)}k(t);for(let e of o)e.vy-=R.g*t,e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.life-=t;for(let e=o.length-1;e>=0;e--)(o[e].life<=0||o[e].y<0&&o[e].vy<0)&&o.splice(e,1);for(let e of s)e.age+=t,e.y+=e.vy*t,e.vx&&(e.x+=e.vx*t,e.z+=e.vz*t),e.vy*=1-t*.8,e.r+=(e.r1-e.r)*Math.min(1,t*1.5),e.a=e.a0*Math.max(0,1-e.age/e.life);for(let e=s.length-1;e>=0;e--)s[e].age>=s[e].life&&s.splice(e,1);if(u=0,i?.visible&&c[1]>.12){let t=i.spine,a=Math.hypot(c[0],c[1],c[2]),o=c[0]/a,s=c[1]/a,d=c[2]/a,f=!1;for(let i=0;i<32;i++){let a=Math.round(i*63/31),c=w(t,a),u=a*r/63,p=n(c.x,c.z),m=(c.y-p)/s,h=c.x-o*m,g=c.z-d*m;p=n(h,g),m=(c.y-p)/s,h=c.x-o*m,g=c.z-d*m;let _=-p,v=D(u,r)*1.1+.2,y=c.y<p+.3?0:R.shadowK*(1-e(R.shadowDepth*.5,R.shadowDepth,_))*e(.12,.35,s)*(_>.3)*Math.min(1,v*2);y>.01&&(f=!0);for(let e=0;e<2;e++){let t=i*8+e*4,r=e?v:-v,a=h+c.lx*r,o=g+c.lz*r;l[t]=a,l[t+1]=(y>0?n(a,o):p)+.08,l[t+2]=o,l[t+3]=y}}u=f?32:0}return M}};return M}var ae=64,oe=524,B=Object.freeze({fore:Object.freeze([5,-.25,.56]),hind:Object.freeze([10.2,-.28,.64]),split:7.6,sweep:.35,hinge:.95,mouth:.44,corner:.2,cheekW:.36,jawY:Object.freeze([-.03,-.05]),back:.15,crease:.03,dark:.6,gapeMax:15}),V=Object.freeze({breathS:5.6,inhale:.4,swell:.035,swellSwim:.015,chest:Object.freeze([3.4,10]),calmV:Object.freeze([.7,2])});function se(e){let[t,n]=V.calmV,r=Math.min(1,Math.max(0,((e??0)-t)/(n-t)));return 1-r*r*(3-2*r)}var ce=w,H=Object.freeze({keel:.1,keelMax:.045,taper:.72,brow:.035,flankIn:.24,flankBreak:.045,neckThin:.76}),U=Object.freeze({step:.34,h:.045,neckStep:.24,neckH:.025}),W=Object.freeze({top:Object.freeze([.056,.052,.036]),side:Object.freeze([.095,.084,.058]),belly:Object.freeze([.135,.118,.086]),freck:Object.freeze([.15,.135,.09]),scute:.012,wetRough:.28}),G=Object.freeze({a:.85,d:.9,bub:2.2}),le=e=>`diagnostic(off, derivative_uniformity);
${e}
@group(0) @binding(0) var<uniform> F: Frame;
${u}
${d}
${f}
${m}
${c}
${g}
@group(2) @binding(1) var tShadowK: texture_depth_2d;
@group(2) @binding(2) var sShadowK: sampler_comparison;
@group(2) @binding(3) var<uniform> SH: Shadow;
${h(`tShadowK`,`sShadowK`)}
fn sunPerp() -> vec3f { let rC = Rg + F.sky.z; let s = normalize(F.sun.xyz); return F.sky.x * transAt(rC, s.y) * step(0.0, raySphere(vec3f(0.0, rC, 0.0), s, Rg) * -1.0); }
${o}
fn ambientAt(n: vec3f) -> vec3f {
  let up = clamp(n.y, -1.0, 1.0);
  let side = 1.0 - abs(up);
  let dir = normalize(vec3f(n.x, max(n.y, 0.06), n.z));
  let sky = LIGHT.sky.rgb * (0.5 + 0.5 * up) + skyRadiance(dir) * PI * 0.5 * side;
  let lake = (LIGHT.sky.rgb + LIGHT.sun.rgb) * 0.04 * (0.5 - 0.5 * up);
  return max(sky, vec3f(0.0)) + lake;
}
fn finish(col: vec3f, px: vec2f, world: vec3f) -> vec3f {
  var Tair = vec3f(1.0);
  let inS = aerialParts(px, world, &Tair);
  var out = col * Tair + inS;
  let toP = world - F.cam.xyz; let dist = length(toP);
  if (dist * 0.001 > cloudDistKm(toP / max(dist, 1e-3))) { let k = stormKeyOver(cloudAt(toP / max(dist, 1e-3)), toP / max(dist, 1e-3)); out = out * k.a + k.rgb; }
  return out;
}`,ue=e=>`${le(e)}
struct TessU { sp: array<vec4f, 128>, p: vec4f, q: vec4f, r: vec4f }
@group(2) @binding(0) var<uniform> TU: TessU;
const NS = ${ae}u;
// play as Tessie: her rest pose posed before the spine bends it. The flippers (part 0.33) paddle about their roots (an axis along her
// spine: the stroke up and down, the left and right together, the fore and hind pairs half a stroke apart, a little fore-aft feathering);
// the jaw: the head under the jaw's line and behind the mouth's line swings down about its hinge by the gape (the skin stretched closed)
const PO_FORE = vec3f(${B.fore.map(e=>e.toFixed(3)).join(`, `)}); const PO_HIND = vec3f(${B.hind.map(e=>e.toFixed(3)).join(`, `)});
const PO_SPLIT = ${B.split.toFixed(3)}; const PO_SWEEP = ${B.sweep.toFixed(3)};
const JAW_HINGE = ${B.hinge.toFixed(3)}; const JAW_MOUTH = ${B.mouth.toFixed(3)}; const JAW_CORNER = ${B.corner.toFixed(3)}; const JAW_W = ${B.cheekW.toFixed(3)};
const JAW_Y0 = ${B.jawY[0].toFixed(3)}; const JAW_Y1 = ${B.jawY[1].toFixed(3)}; const JAW_BACK = ${B.back.toFixed(3)}; const JAW_CREASE = ${B.crease.toFixed(3)}; const JAW_DARK = ${B.dark.toFixed(3)};
fn mouthX(z: f32) -> f32 { let a = min(abs(z) / JAW_W, 1.0); return JAW_MOUTH + JAW_CORNER * a * a; }
// the jaw's share at a rest point (0 the snout and the skull, 1 the lower jaw), soft across the mouth's line and the jaw's line
fn jawK(p: vec3f) -> f32 {
  let behind = smoothstep(mouthX(p.z) - 0.02, mouthX(p.z) + 0.04, p.x);
  let below = 1.0 - smoothstep(JAW_Y0 + JAW_Y1 * p.x - 0.03, JAW_Y0 + JAW_Y1 * p.x + 0.03, p.y);
  return behind * below * (1.0 - smoothstep(JAW_HINGE - 0.15, JAW_HINGE, p.x));
}
struct Posed { p: vec3f, n: vec3f }
// the body's sculpt over the Blender rest pose. Round 3 (the humps read as dark keeled rocks, the head as a rubber seal): one
// animal's skin, not stones. The back a low keel (a dorsal ridge on the midline, the flanks drawn in a little above the waterline,
// so a hump's cross-section is an eel's or a crocodile tail's soft arch, not a half circle), the girth uneven along her (two
// octaves of a 1D noise), the neck slimmer toward the head; the scutes are small and many (the material's bump, a crocodile's
// rows), never plates in the geometry. The head: a reptile's, narrower toward the snout, a brow over each eye, the nostrils
// raised a little at the snout's top; the barbels folded away. The body and the eyes (m.b under 0.8; never the fins); the normal
// follows by finite differences. Rest metres: x along the spine from the snout, y up, z left
const CR_STEP = ${U.step.toFixed(3)}; const CR_H = ${U.h.toFixed(3)}; const CR_NSTEP = ${U.neckStep.toFixed(3)}; const CR_NH = ${U.neckH.toFixed(3)};
const KEEL_H = ${H.keel.toFixed(3)}; const KEEL_MAX = ${H.keelMax.toFixed(3)}; const FLANK_IN = ${H.flankIn.toFixed(3)}; const FLANK_BREAK = ${H.flankBreak.toFixed(3)}; const NECK_THIN = ${H.neckThin.toFixed(3)}; const HEAD_TAPER = ${H.taper.toFixed(3)}; const HEAD_BROW = ${H.brow.toFixed(3)}; const BARBEL_FOLD = vec3f(0.42, -0.12, 0.0);
const SCUTE_H = ${W.scute.toFixed(4)}; const WET_ROUGH = ${W.wetRough.toFixed(3)};
const SKIN_TOP = vec3f(${W.top.map(e=>e.toFixed(4)).join(`, `)}); const SKIN_SIDE = vec3f(${W.side.map(e=>e.toFixed(4)).join(`, `)});
const SKIN_BELLY = vec3f(${W.belly.map(e=>e.toFixed(4)).join(`, `)}); const SKIN_FRECK = vec3f(${W.freck.map(e=>e.toFixed(4)).join(`, `)});
const EYE_IRIS = vec3f(0.075, 0.050, 0.018);
const TOUCH_K = 1.0; const MI_SWAY = 0.16; const MI_STRETCH = 0.3; const MI_A = 0.6;
const STIR_A = ${G.a.toFixed(3)}; const STIR_D = ${G.d.toFixed(3)}; const STIR_BUB = ${G.bub.toFixed(3)};
fn scH(x: f32) -> f32 { return fract(sin(x * 127.1 + 311.7) * 43758.5453); }
fn scN(x: f32) -> f32 { let i = floor(x); let f = fract(x); let u = f * f * (3.0 - 2.0 * f); return mix(scH(i), scH(i + 1.0), u); }
fn headAt(p: vec3f) -> vec3f {
  let x = p.x;
  if (x > 1.5) { return p; }
  var q = p;
  // the snout narrows (a reptile's wedge, not a seal's muzzle), most at its tip and low down (the jaws), the skull keeps its width
  let taper = mix(HEAD_TAPER, 1.0, smoothstep(0.0, 1.15, x)) ;
  q.z = q.z * mix(taper, 1.0, smoothstep(-0.05, 0.3, p.y) * 0.35);
  // the brow over each eye (the eyes sit at x 0.6–0.72, y 0.03–0.14, |z| about 0.35)
  let az = abs(q.z);
  q.y = q.y + HEAD_BROW * exp(-pow((x - 0.62) / 0.16, 2.0)) * exp(-pow((az - 0.27) / 0.09, 2.0)) * smoothstep(0.08, 0.2, p.y);
  // the nostrils: two small raised rims near the snout's top
  q.y = q.y + 0.018 * exp(-pow((x - 0.11) / 0.05, 2.0)) * exp(-pow((az - 0.065) / 0.035, 2.0)) * smoothstep(0.0, 0.08, p.y);
  return q;
}
fn sculptAt(p: vec3f) -> vec3f {
  let x = p.x;
  let ph = headAt(p);
  let body = smoothstep(0.9, 1.6, x) * (1.0 - smoothstep(17.0, 19.0, x));   // none on the head or the tail's tip
  if (body <= 0.0) { return ph; }
  let rad = max(length(p.yz), 0.05);
  let torso = smoothstep(2.6, 4.2, x);   // 0 the neck, 1 the back and tail
  // the girth: uneven along her (±6 %, ±3 %), the neck slimmer toward the head (to −12 % at the throat)
  var g = 1.0 + 0.12 * (scN(x * 0.55 + 3.0) - 0.5) + 0.06 * (scN(x * 1.9 + 11.0) - 0.5);
  g = g * mix(mix(NECK_THIN, 1.0, smoothstep(1.2, 3.8, x)), 1.0, torso);   // the neck tapers toward the head
  var q = vec3f(x, select(p.y, p.y * g, p.y < 0.0), p.z * g);   // (the top line stays: the girth swells her flanks and belly)
  // the keel: above the waterline line the flanks come in, the midline rises (a soft ridge, its height uneven along her)
  let up = clamp(p.y / rad, 0.0, 1.0);
  let mid = exp(-pow(p.z / (0.22 * rad), 2.0));
  let ridgeH = min(rad * mix(0.04, KEEL_H, torso), KEEL_MAX) * (0.7 + 0.6 * scN(x * 0.8 + 5.0));
  q.y = q.y + ridgeH * mid * up * up;
  // the flanks drawn in above the waterline (head-on a hump is a low peaked back, not a round cap), and a break down each flank: a
  // soft shoulder where the dorsal armour meets the side (a crocodile's), the hide stepping out and then in below it
  let ang = atan2(abs(p.z), p.y);   // 0 on the dorsal line, pi/2 at the side
  q.z = q.z * (1.0 - FLANK_IN * pow(up, 1.4) * torso);
  let brk = exp(-pow((ang - 1.05) / 0.16, 2.0)) - 0.6 * exp(-pow((ang - 1.32) / 0.14, 2.0));
  q = q + vec3f(0.0, p.y, p.z) / rad * rad * FLANK_BREAK * brk * torso;
  // the crest: a serrated row of keeled scutes on the dorsal line (a crocodile's tail crest, lower), so her back's outline is
  // toothed against the water and the sky, never a smooth dome; each its own size
  let cs = mix(CR_NSTEP, CR_STEP, torso); let cu = x / cs; let ci = floor(cu); let cf = cu - ci;
  let tooth = pow(max(1.0 - abs(cf - 0.45) / 0.45, 0.0), 1.6) * (0.7 + 0.6 * scH(ci * 3.7 + 1.0));
  let cw = exp(-pow(p.z / (0.07 + 0.05 * rad), 2.0)) * up * up;
  q.y = q.y + mix(CR_NH, CR_H, torso) * mix(1.0, 0.6, smoothstep(13.0, 17.5, x)) * tooth * cw * smoothstep(1.6, 2.4, x);
  return mix(ph, q, body);
}
// the flippers' vertices (the part tag m.b: the body 0, the fins, the eyes, the barbels from 0.8)
fn isFin(m: vec4f) -> bool { return m.b > 0.2 && m.b <= 0.5; }
fn sculpt(p: vec3f, n: vec3f, m: vec4f) -> Posed {
  var o: Posed; o.p = p; o.n = n;
  if (m.b >= 0.8) { o.p = BARBEL_FOLD; return o; }   // the barbels folded into the jaw (a degenerate triangle: nothing drawn)
  if (isFin(m)) { return o; }
  if (m.b >= 0.5) { o.p = headAt(p); return o; }   // the eyes ride the head's sculpt
  let e = 0.03;
  let c = sculptAt(p);
  // the normal: the displacement's gradient along the surface (two tangents off the normal), by finite differences
  let t1 = normalize(cross(n, select(vec3f(1.0, 0.0, 0.0), vec3f(0.0, 1.0, 0.0), abs(n.x) > 0.9)));
  let t2 = cross(n, t1);
  let a = sculptAt(p + t1 * e) - c; let b = sculptAt(p + t2 * e) - c;
  var nn = normalize(cross(a, b));
  if (dot(nn, n) < 0.0) { nn = -nn; }
  o.p = c; o.n = nn;
  return o;
}
const LF_BREATH = ${V.breathS.toFixed(3)}; const LF_IN = ${V.inhale.toFixed(3)}; const LF_SWELL = ${V.swell.toFixed(4)}; const LF_SWELL_SWIM = ${V.swellSwim.toFixed(4)};
const LF_CHEST0 = ${V.chest[0].toFixed(3)}; const LF_CHEST1 = ${V.chest[1].toFixed(3)};
// the breath's swell at a time (0 out, 1 in; an inhale over LF_IN of the cycle, a longer exhale; smooth at both turns)
fn breathK(t: f32) -> f32 { let u = fract(t / LF_BREATH); return select(1.0 - smoothstep(LF_IN, 1.0, u), smoothstep(0.0, LF_IN, u), u < LF_IN); }
// her breath on the posed rest point (fins ride their root's swell: they stay on the flank)
fn life(o: Posed, m: vec4f) -> Posed {
  if (TU.q.y < 0.5) { return o; }   // only the played Tessie: a sighting's approved swim is drawn as it was
  var q = o;
  let calm = TU.r.y; let t = TU.p.w; let fin = isFin(m);
  let x = select(o.p.x, select(PO_HIND.x, PO_FORE.x, o.p.x < PO_SPLIT), fin);
  let chest = smoothstep(LF_CHEST0 - 1.0, LF_CHEST0 + 1.0, x) * (1.0 - smoothstep(LF_CHEST1 - 1.5, LF_CHEST1 + 1.5, x));
  let s = mix(LF_SWELL_SWIM, LF_SWELL, calm) * chest * breathK(t);
  if (fin) {
    let root = select(PO_HIND, PO_FORE, o.p.x < PO_SPLIT);
    q.p.z = q.p.z + sign(o.p.z) * root.z * s; q.p.y = q.p.y + root.y * s;
  } else { q.p.z = q.p.z * (1.0 + s); q.p.y = q.p.y * (1.0 + s); }
  return q;
}
fn pose(p0: vec3f, n0: vec3f, m: vec4f) -> Posed {
  let sp = sculpt(p0, n0, m); let p = sp.p; let n = sp.n;
  var o: Posed; o.p = p; o.n = n;
  let amp = TU.q.w; let gape = TU.r.x;
  if (amp > 0.0 && isFin(m)) {
    let fore = p.x < PO_SPLIT;
    let root = select(PO_HIND, PO_FORE, fore);
    let ph = TU.q.z + select(3.14159265, 0.0, fore);
    let sg = sign(p.z);
    let a = amp * sin(ph) * sg;   // + the tip down on her left (z > 0), mirrored on her right
    let rel = vec2f(p.y - root.y, p.z - sg * root.z);
    let c = cos(a); let s = sin(a);
    o.p.y = root.y + rel.x * c - rel.y * s;
    o.p.z = sg * root.z + rel.x * s + rel.y * c;
    o.p.x = p.x + (abs(p.z) - root.z) * PO_SWEEP * amp * cos(ph);   // the stroke feathers fore and aft a little (a paddle, not a wing)
    o.n = vec3f(n.x, n.y * c - n.z * s, n.y * s + n.z * c);
  }
  if (gape > 0.0 && p.x < JAW_HINGE) {
    // The near skin and lining rotate together, fading into the throat.
    // The distant models retain the inexpensive closed-skin deformation.
    if (m.a < 0.9) {
      let moving = abs(m.a - ${I.chin.toFixed(2)}) < 0.01 || m.a < 0.01;
      if (moving) {
        let angle = gape * (1.0 - smoothstep(JAW_HINGE - 0.22, JAW_HINGE, p.x));
        let pivot = vec2f(JAW_HINGE, JAW_Y0 + JAW_Y1 * JAW_HINGE);
        let turn = mat2x2f(cos(angle), sin(angle), -sin(angle), cos(angle));
        o.p = vec3f(pivot + turn * (p.xy - pivot), p.z);
        o.n = vec3f(turn * n.xy, n.z);
      }
      return life(o, m);
    }
    let k = jawK(p);
    let arm = JAW_HINGE - p.x;
    o.p.y = o.p.y - sin(gape) * arm * k;
    o.p.x = o.p.x + (1.0 - cos(gape)) * arm * k + JAW_BACK * sin(gape) * k * (1.0 - arm);
  }
  return life(o, m);
}
// the mouth's crease darkens as the jaw opens (the fragment's share: 0 closed)
fn creaseDark(p: vec3f) -> f32 {
  if (TU.r.x <= 0.0 || p.x > JAW_HINGE) { return 0.0; }
  let below = 1.0 - smoothstep(JAW_Y0 + JAW_Y1 * p.x, JAW_Y0 + JAW_Y1 * p.x + 0.06, p.y);
  return JAW_DARK * clamp(TU.r.x / ${(B.gapeMax*Math.PI/180).toFixed(4)}, 0.0, 1.0) * exp(-pow((p.x - mouthX(p.z)) / JAW_CREASE, 2.0)) * below;
}
fn spP(i: i32) -> vec3f {
  // the frame's position; past either end, extrapolated (the Catmull-Rom's outer points)
  if (i < 0) { return 2.0 * TU.sp[0].xyz - TU.sp[2].xyz; }
  if (i >= i32(NS)) { return 2.0 * TU.sp[(NS - 1u) * 2u].xyz - TU.sp[(NS - 2u) * 2u].xyz; }
  return TU.sp[u32(i) * 2u].xyz;
}
struct Frm { p: vec3f, t: vec3f, up: vec3f, left: vec3f }
fn frameAt(s: f32) -> Frm {
  let f = clamp(s / TU.p.x, 0.0, 1.0) * f32(NS - 1u);
  let i = min(i32(floor(f)), i32(NS) - 2); let u = f - f32(i);
  let p0 = spP(i - 1); let p1 = spP(i); let p2 = spP(i + 1); let p3 = spP(i + 2);
  let a = 2.0 * p0 - 5.0 * p1 + 4.0 * p2 - p3; let b = -p0 + 3.0 * p1 - 3.0 * p2 + p3;
  var o: Frm;
  o.p = 0.5 * (2.0 * p1 + (p2 - p0) * u + a * u * u + b * u * u * u);
  o.t = normalize(0.5 * ((p2 - p0) + 2.0 * a * u + 3.0 * b * u * u) + vec3f(1e-6, 0.0, 0.0));
  let up0 = mix(TU.sp[u32(i) * 2u + 1u].xyz, TU.sp[u32(i + 1) * 2u + 1u].xyz, u);
  o.up = normalize(up0 - o.t * dot(up0, o.t));
  o.left = cross(o.t, o.up);
  return o;
}
struct BV { @builtin(position) pos: vec4f, @location(0) world: vec3f, @location(1) n: vec3f, @location(2) rest: vec3f, @location(3) nr: vec3f, @location(4) m: vec4f, @location(5) oy: f32, @location(6) air: vec3f }   // world: where she is (her light); air: the eye ray's surface crossing (the air's path)
fn place(p0: vec3f, n0: vec3f, m: vec4f, flip: bool) -> BV {
  let po = pose(p0, n0, m); let p = po.p; let n = po.n;
  let fr = frameAt(p.x);
  var wp = fr.p + fr.up * p.y + fr.left * p.z;
  var wn = fr.t * n.x + fr.up * n.y + fr.left * n.z;
  var o: BV; o.oy = wp.y;
  var drawn = wp; o.air = wp;
  if (flip) { wp.y = -wp.y; wn.y = -wn.y; drawn = wp; o.air = wp; }
  else if (wp.y < 0.0) {
    // under the surface: the refraction's sway (the shape seen through the moving surface), growing with depth and with the
    // wind's slopes; then drawn where the refracted eye ray finds her (render/underwater.js): farther along the ray than the
    // surface crossing, so the water's surface is always in front of her
    let dd = min(-wp.y, 5.0); let tt = F.cam.w; let sw = mix(UW_SWAY0, UW_SWAY1, uwWindK());
    wp.x += sw * dd * sin(wp.z * 0.9 + tt * 1.7) ; wp.z += sw * dd * sin(wp.x * 0.8 - tt * 1.3);
    let ap = uwApparent(wp); drawn = ap.p; o.air = ap.air;
  }
  o.pos = F.viewProj * vec4f(drawn, 1.0); o.world = wp; o.n = wn; o.rest = p0; o.nr = n0; o.m = m; return o;
}
@vertex fn vs(@location(0) p: vec3f, @location(1) n: vec4f, @location(2) m: vec4f) -> BV { return place(p, n.xyz, m, false); }
// the mirror image wobbles and stretches as the ripples tilt (more the deeper the mirrored point: the farther the ray travels
// off the surface), so her reflection breaks into a moving streak, not a second copy of her
@vertex fn vsMirror(@location(0) p: vec3f, @location(1) n: vec4f, @location(2) m: vec4f) -> BV {
  var o = place(p, n.xyz, m, true);
  let dd = max(-o.world.y, 0.0); let tt = F.cam.w;
  let w = vec3f(MI_SWAY * (1.0 - 0.6 * (1.0 - smoothstep(1.5, 4.5, F.wind.x))) * dd * sin(o.world.y * 4.1 + tt * 2.3 + o.world.x * 0.6), -MI_STRETCH * dd, MI_SWAY * (1.0 - 0.6 * (1.0 - smoothstep(1.5, 4.5, F.wind.x))) * dd * sin(o.world.y * 3.3 - tt * 1.9 + o.world.z * 0.7));
  o.pos = F.viewProj * vec4f(o.world + w, 1.0);
  return o;
}

fn hash3(p: vec3f) -> f32 { var q = fract(p * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
fn vnoise3(p: vec3f) -> f32 {
  let i = floor(p); let f = fract(p); let u = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash3(i), hash3(i + vec3f(1, 0, 0)), u.x), mix(hash3(i + vec3f(0, 1, 0)), hash3(i + vec3f(1, 1, 0)), u.x), u.y),
             mix(mix(hash3(i + vec3f(0, 0, 1)), hash3(i + vec3f(1, 0, 1)), u.x), mix(hash3(i + vec3f(0, 1, 1)), hash3(i + vec3f(1, 1, 1)), u.x), u.y), u.z);
}
fn fbm3(p: vec3f) -> f32 { return 0.5 * vnoise3(p) + 0.3 * vnoise3(p * 2.03 + 1.7) + 0.2 * vnoise3(p * 4.11 + 3.1); }

// the skin (round 3: the granite plates read as rocks; references: a crocodile's dorsal osteoderm rows, an eel's and a sea
// snake's mottled wet skin, a sea lion's sheen as it swims): one animal's hide, dark olive-grey-brown, mottled in irregular blotches
// with a few pale freckles, lighter down the flanks and a pale warm throat and belly; rows of small keeled scutes down the back
// (seven on the trunk, three up the neck) and loose folds between them, all as a bump; wet, its sheen sharp and broken by that
// bump (it follows the skin's relief and the drips, not a plastic gloss); the head a reptile's: a dark lip line, the nostrils, a lid
// round the eye. Rest metres (x from the snout, y up, z left)
fn scuteH(rp: vec3f) -> f32 {
  let x = rp.x;
  let ang = atan2(rp.z, max(rp.y, -0.2) + 0.02);   // 0 on the dorsal line, ± down the flanks
  let neck = 1.0 - smoothstep(2.6, 4.2, x);
  let on = smoothstep(1.3, 1.8, x) * (1.0 - smoothstep(17.6, 19.2, x));
  if (on <= 0.0 || abs(ang) > 0.95) { return 0.0; }
  let sx = mix(0.16, 0.10, neck); let sa = mix(0.17, 0.26, neck);
  let rows = mix(3.5, 1.5, neck);   // the rows each side of the line (with the line's own)
  let w = ang / sa; let wi = floor(w + 0.5);
  if (abs(wi) > rows) { return 0.0; }
  let stag = select(0.0, 0.5, abs(wi) % 2.0 > 0.5);
  let u = x / sx + stag; let ui = floor(u);
  let fu = u - ui - 0.5; let fw = w - wi;
  let jit = scH(ui * 7.0 + wi * 13.0);
  let r2 = pow(fu / (0.42 + 0.05 * jit), 2.0) + pow(fw / 0.40, 2.0);
  let dome = sqrt(max(1.0 - r2, 0.0)) * smoothstep(0.0, 0.25, 1.0 - r2);   // a low bony plate in the hide (a flat top drew rings, a soft one vanished)
  let keel = max(1.0 - abs(fw) / 0.12, 0.0) * max(1.0 - abs(fu) / 0.45, 0.0);
  let size = select(1.0 - 0.12 * abs(wi), 1.3, abs(wi) < 0.5) * (0.75 + 0.5 * jit) * mix(1.0, 0.6, neck) * mix(1.0, 0.55, smoothstep(12.0, 17.5, x));
  return SCUTE_H * size * (0.6 * dome + 0.6 * keel * keel) * on;
}
fn skinH(rp: vec3f, fineK: f32) -> f32 {
  let fold = (fbm3(rp * vec3f(2.2, 5.0, 5.0)) - 0.5) * 0.016;   // loose folds in the hide
  // the fine grain: two noises on turned lattices, averaged (one lattice's cells showed as a checker)
  let q1 = vec3f(rp.x * 0.8 + rp.y * 0.6, rp.y * 0.8 - rp.x * 0.6, rp.z) * 21.0; let q2 = vec3f(rp.x, rp.y * 0.6 + rp.z * 0.8, rp.z * 0.6 - rp.y * 0.8) * 27.0 + 5.3;
  let grain = (vnoise3(q1) + vnoise3(q2) - 1.0) * 0.0018 * fineK;
  return scuteH(rp) * mix(0.35, 1.0, fineK) + fold + grain;
}
struct Mat { alb: vec3f, rough: f32, n: vec3f, f0: f32, wet: f32 }
fn material(v: BV, nW: vec3f, sharp: f32) -> Mat {   // sharp: the image's share left under the water (1 above it): the fine detail goes first
  var o: Mat;
  let rp = v.rest; let nr = normalize(v.nr); let m = v.m;
  let part = m.b;
  let fw = length(fwidth(rp));
  let fineK = (1.0 - smoothstep(0.02, 0.09, fw)) * sharp * sharp;   // the fine detail fades before it shimmers (a pixel over 2–9 cm), and under the water as her image scatters
  if (m.a < 0.35) {
    // Oral lining falls into shadow toward the throat. Only a narrow wet
    // rim catches light. No skin scales, whitewater or teeth in the mouth.
    let rim = 1.0 - smoothstep(0.0, 0.14, m.r);
    let light = (1.0 - smoothstep(0.1, JAW_HINGE, rp.x)) * (1.0 - smoothstep(0.0, 0.65, m.r));
    o.alb = vec3f(0.009, 0.004, 0.005) + vec3f(0.085, 0.028, 0.025) * light;
    o.rough = mix(0.62, 0.23, rim); o.f0 = 0.013 * light; o.n = nW; o.wet = rim;
    return o;
  }
  let fr = frameAt(rp.x);
  // the relief: the gradient of the skin's height in rest metres, carried to the world through her frame
  let e = 0.012;
  let h0 = skinH(rp, fineK);
  let gH = vec3f(skinH(rp + vec3f(e, 0.0, 0.0), fineK) - h0, skinH(rp + vec3f(0.0, e, 0.0), fineK) - h0, skinH(rp + vec3f(0.0, 0.0, e), fineK) - h0) / e;
  let G = fr.t * gH.x + fr.up * gH.y + fr.left * gH.z;
  var n = normalize(nW - (G - nW * dot(G, nW)) * sharp);
  let sc = scuteH(rp) / SCUTE_H;   // 0 between the scutes, about 1 on a crest
  // the colour: the dorsal tone to the flanks', blotched (domain-warped noise, round not banded), freckled, the throat and belly pale
  let wp = rp * vec3f(1.1, 1.6, 1.6) + vec3f(0.0, 2.0 * vnoise3(rp * 0.9 + 3.0), 2.0 * vnoise3(rp * 0.9 + 9.0));
  let blot = smoothstep(0.46, 0.62, fbm3(wp)) * (0.75 + 0.25 * smoothstep(0.3, 0.7, vnoise3(rp * 0.45 + 4.0)));
  let side = 1.0 - smoothstep(-0.5, 0.2, nr.y);   // the flanks' share
  var alb = mix(SKIN_TOP, SKIN_SIDE, 1.0 - smoothstep(0.05, 0.75, nr.y)) * (0.85 + 0.3 * vnoise3(rp * 3.1 + 1.0));
  // Broken ochre marbling just below the dorsal ridge. Keep it in
  // rest coordinates so it follows the neck when she turns.
  let flank = (1.0 - smoothstep(0.12, 0.44, abs(nr.y - 0.18 + 0.21 * (blot - 0.5)))) * smoothstep(0.7, 1.8, rp.x);
  alb = mix(alb, SKIN_BELLY * vec3f(0.54, 0.57, 0.46), flank * (0.18 + 0.41 * blot));
  alb = alb * mix(1.0, 0.54, blot);
  let fc = floor(rp * 11.0); let fq = fract(rp * 11.0) - 0.5;
  let freck = step(0.93, hash3(fc)) * (1.0 - smoothstep(0.18, 0.34, length(fq))) * fineK * (0.4 + 0.6 * side);
  alb = mix(alb, SKIN_FRECK, freck * 0.8);
  // the scutes: worn keratin on their crests, a shade greyer and lighter; dark crevices between them
  let wear = smoothstep(0.31, 0.93, sc) * (0.48 + 0.33 * blot);
  alb = mix(alb, vec3f(0.18, 0.154, 0.108), wear);
  alb = alb * mix(1.0, 0.75, (1.0 - smoothstep(0.0, 0.05, sc)) * step(0.001, scuteH(rp + vec3f(0.06, 0.0, 0.0)) + scuteH(rp - vec3f(0.06, 0.0, 0.0))));
  // the throat and belly: pale and warm, the edge mottled (a crocodile's countershading)
  let belly = 1.0 - smoothstep(-0.55, -0.15, nr.y + 0.25 * (vnoise3(rp * 2.3) - 0.5));
  alb = mix(alb, SKIN_BELLY * (0.85 + 0.3 * vnoise3(rp * 4.0)), belly);
  // the head: a dark lip line along the jaw, the nostrils, a paler lower jaw, the eyelid's ring and the socket's shadow
  if (rp.x < 1.3) {
    let jy = JAW_Y0 + JAW_Y1 * rp.x;
    let lip = exp(-pow((rp.y - jy) / 0.014, 2.0)) * smoothstep(0.0, 0.08, rp.x) * (1.0 - smoothstep(0.9, 1.1, rp.x));
    alb = alb * (1.0 - 0.7 * lip);
    alb = mix(alb, SKIN_BELLY * 0.8, (1.0 - smoothstep(jy - 0.1, jy - 0.02, rp.y)) * 0.6);
    let az = abs(rp.z);
    let nos = exp(-pow((rp.x - 0.11) / 0.022, 2.0)) * exp(-pow((az - 0.065) / 0.016, 2.0)) * step(0.0, rp.y);
    alb = alb * (1.0 - 0.9 * nos);
    let ed = length(vec2f(rp.x - 0.66, rp.y - 0.085)) + max(0.30 - az, 0.0) * 2.0;
    alb = mix(alb, alb * 0.5, (1.0 - smoothstep(0.06, 0.075, ed)) * 0.6);
    alb = mix(alb, SKIN_SIDE * 1.25, smoothstep(0.062, 0.07, ed) * (1.0 - smoothstep(0.075, 0.09, ed)) * 0.35);
  }
  alb = mix(mix(SKIN_TOP, SKIN_SIDE, 0.5) * 0.9, alb, sharp);   // under the water the mottling blurs into her mean tone
  var rough = mix(0.55, 0.7, sc) + (vnoise3(rp * 3.0) - 0.5) * 0.1;
  // the parts: small dark eyes (a wet highlight), fins in the skin's colour, darker
  if (m.a > 0.9) { alb = alb * (1.0 - creaseDark(rp)); }   // the mouth's crease darkens as the jaw opens
  if (part > 0.5 && part < 0.8) {
    // the eye: a dark bronze iris round a black vertical slit (a reptile's), wet
    let ec = vec2f(rp.x - 0.66, rp.y - 0.085);
    let iris = 1.0 - smoothstep(0.034, 0.042, length(ec));
    let pupil = (1.0 - smoothstep(0.006, 0.011, abs(ec.x))) * (1.0 - smoothstep(0.024, 0.032, abs(ec.y)));
    alb = mix(vec3f(0.010, 0.008, 0.006), EYE_IRIS * (0.75 + 0.5 * vnoise3(rp * 90.0)), iris * (1.0 - pupil));
    rough = 0.04; n = nW;
  }
  else if (isFin(m)) { alb = alb * 0.85; rough = 0.6; }
  // wet: a film near the waterline, in drip streaks and just after she surfaces, drying over seconds; a lake animal's skin stays damp
  // Wetting runs in a broken band. A slow neck lift leaves mostly clear water.
  let churnV = TU.r.z;
  let flow = vnoise3(vec3f(v.world.xz * 4.7, TU.p.w * 1.65));
  let h = v.oy - (flow - .5) * (.064 + .045 * churnV);
  let wl = 1.0 - smoothstep(0.0, 0.45, h);
  let drip = smoothstep(0.60, 0.78, vnoise3(vec3f(rp.x * 7.0, rp.y * 0.7 - TU.p.w * 0.25, rp.z * 7.0))) * smoothstep(0.0, 0.5, h);
  let fresh = exp(-TU.p.z / 24.0);
  var wet = clamp(max(wl, max(fresh * 0.85, drip * mix(0.4, 0.95, fresh))), 0.0, 1.0);
  wet = max(wet, mix(0.55, 0.9, TU.q.y) * smoothstep(-0.2, 0.2, h));
  if (part > 0.5 && part < 0.8) { wet = 1.0; }
  // the fold where the neck meets the water: soft creases just over the waterline
  let fold = (1.0 - smoothstep(0.0, 0.28, h)) * smoothstep(-0.05, 0.05, h) * (1.0 - smoothstep(3.0, 4.5, rp.x)) * smoothstep(1.4, 2.0, rp.x);
  n = normalize(n + fr.t * fold * 0.28 * sin(h * 34.0 + 5.0 * vnoise3(rp * 3.0)) * (0.6 + 0.4 * vnoise3(rp * 6.0)) * sharp);
  // (far off, the relief the pixel cannot resolve is roughness: the sheen stays broken, never one smooth highlight)
  o.alb = alb * (1.0 - 0.35 * wet); o.rough = mix(rough, WET_ROUGH + 0.08 * sc + 0.22 * (1.0 - fineK), wet); o.n = n; o.f0 = 0.02; o.wet = wet;
  // Thin runoff breaks up the broad wet reflection on the lifted neck.
  let runoff = drip * fineK * wet * (1.0 - smoothstep(1.2, 3.8, rp.x));
  if (part < 0.2) {
    // Break the reflection on newly exposed hide, keeping the thin rivulets glossy.
    let hide = vnoise3(rp * 17.0) - 0.5;
    let exposed = smoothstep(0.0, 0.4, h);
    o.rough = mix(o.rough + exposed * (0.089 + 0.14 * hide), 0.13, runoff * 0.48);
    o.alb *= 1.0 + 0.48 * hide * fineK * exposed;
    o.n = normalize(mix(o.n, nW, runoff * 0.42));
  }
  // the water she pushes: on the faces toward her head a ragged band of churned white climbs her skin at the waterline (a bow
  // wave against a swimming seal's or a sea lion's chest), a clear sheet of water above it running back and down; low on her lee
  let fh = normalize(vec3f(-fr.t.x, 0.0, -fr.t.z) + vec3f(1e-4, 0.0, 0.0));
  let push = smoothstep(-0.35, 0.75, dot(nW, fh)) * TOUCH_K * churnV;
  let tw = TU.p.w;
  let wn = vnoise3(vec3f(rp.x * 5.0 + tw * 1.3, rp.y * 8.0 - tw * 2.2, rp.z * 5.0));
  let bandH = (0.014 + 0.125 * push) * (0.5 + 1.0 * wn);
  let churnB = (1.0 - smoothstep(0.3 * bandH, bandH, h)) * smoothstep(-0.15, -0.02, h);
  let sheet = (1.0 - smoothstep(bandH, bandH + 0.15 + 0.3 * push, h)) * smoothstep(-0.1, 0.0, h);
  // the churn torn into froth: bubbles and lace, streaks running down her skin, whitest at the water
  let f1 = vnoise3(vec3f(rp.x * 18.0, rp.y * 30.0 - tw * 5.0, rp.z * 18.0)); let f2 = vnoise3(vec3f(rp.x * 40.0 + tw, rp.y * 40.0, rp.z * 40.0));
  let fl = smoothstep(.55,.81,f1*.48 + f2*.24 + flow*.28 + .09*push);
  if (part < 0.5) {
    o.wet = max(o.wet, sheet); o.rough = mix(o.rough, .135 + .086 * flow, sheet);
    let fo = churnB * fl * sharp * (.12 + .82*churnV) * (.44 + .56*push);
    o.alb = mix(o.alb, vec3f(0.62, 0.66, 0.66), fo); o.rough = mix(o.rough, 0.5, fo); o.wet = mix(o.wet, 0.3, fo);
  }
  return o;
}
fn shade(world: vec3f, M: Mat) -> vec3f {
  let V = normalize(F.cam.xyz - world);
  let n = M.n; let s = normalize(F.sun.xyz);
  let nl = max(dot(n, s), 0.0);
  let eSun = sunPerp() * shadowAt(world, nl);
  let eSky = ambientAt(n);
  let f0 = vec3f(M.f0);
  let diff = M.alb / PI * (eSun * nl + eSky);
  var R = reflect(-V, n); R = normalize(vec3f(R.x, max(R.y, 0.02), R.z));
  let fres = f0 + (1.0 - f0) * pow(1.0 - max(dot(n, V), 0.0), 5.0);
  // the dry skin's reflection is broken by its roughness (a dull sheen at grazing); the wet film's is the water's own
  let env = skyRadiance(R) * fres * mix(0.15 * (1.0 - M.rough), 0.85, M.wet) * mix(1.0, 0.55, smoothstep(0.15, 0.4, M.rough));   // a rough wet skin's mirror is blurred and dimmer
  let spec = ggxSpec(n, V, s, M.rough, f0) * eSun;
  // Skylight scattered back from the lake fills the lower jaw and flanks.
  let bounce = M.alb / PI * ambientAt(vec3f(0.0,1.0,0.0)) * vec3f(0.17,0.33,0.39) * (1.0 - nl);
  return diff + bounce + env + spec + flashLit(world, M, V);
}
// M3: the lightning neck: a storm's flash (F.bow.z, the frame's flash lift: render/shaders.js FLASH_ADD) lights
// her skin and rims her outline, so the flash catches her neck and her silhouette against the bay (0 with no flash: no cost then
// but a multiply)
fn flashLit(world: vec3f, M: Mat, V: vec3f) -> vec3f {
  let f = F.bow.z;
  if (f <= 0.0) { return vec3f(0.0); }
  let rim = pow(1.0 - clamp(abs(dot(M.n, V)), 0.0, 1.0), 2.0);
  return (M.alb * (0.5 + 0.5 * max(M.n.y, 0.0)) + vec3f(0.55, 0.6, 0.7) * rim) * f * 0.42;
}
// under the surface (render/underwater.js; the bed's optics, render/bed.js): the light left at her depth (K down the refracted
// sun; the sky's light from above, Snell's window: a flank or a belly gets little; the water's upwelling under her), no
// gloss (a wet skin in water barely reflects: the indices nearly match), then her radiance carried up the refracted view
// and lost into the water's own body (its backscatter R∞ under the same light) at K plus the image's scatter and the
// weather's; WUP the share that crosses the surface (the bed's); the water's blend then covers her with its Fresnel
struct UwC { lit: vec3f, column: vec3f }
fn underwater(v: BV, M: Mat, d: f32) -> UwC {
  let s = normalize(F.sun.xyz);
  let sdy = uwSunDownY();
  let sunU = normalize(vec3f(s.x / NW, sdy, s.z / NW));
  let n = M.n;
  let sunDown = exp(-WK * d / sdy);
  let skyDown = exp(-WK * d);
  let eTop = 0.98 * (LIGHT.sun.rgb + LIGHT.sky.rgb);   // the light entering the water (the bed's E)
  let eSun = sunPerp() * F.storm.y * shadowAt(v.world, max(dot(n, s), 0.0)) * sunDown * 0.98;
  let fD = smoothstep(0.0, 0.35, s.y) * UW_DSHARE;
  let up01 = 0.5 + 0.5 * n.y;
  let eSky = LIGHT.sky.rgb * 0.98 * skyDown * up01 * up01 + eTop * skyDown * RINF * (1.0 - up01) * UW_UPWELL * 4.0;
  let lit = M.alb / PI * (eSun * max(dot(n, sunU), 0.0) * mix(0.6, 1.0, fD) + eSky);
  let column = eTop * RINF / PI;   // the water's own body between her and the surface (the bed's column: E R∞ (1 − T))
  let keep = select(1.0, F.look.x, F.look.x > 0.0);   // the water's and the bed's exposure keep (sim/exposure.js waterKeep)
  return UwC(WUP * keep * lit, WUP * keep * column);
}
@fragment fn fs(v: BV, @builtin(front_facing) ff: bool) -> @location(0) vec4f {
  let nW = normalize(select(-v.n, v.n, ff));
  let d = max(-v.world.y, 0.0);
  if (d <= 0.0) {
    let M = material(v, nW, 1.0);
    return vec4f(finish(shade(v.world, M), v.pos.xy, v.world), 1.0);
  }
  // the refracted path from the surface crossing to her (m), the image's share left at the surface per channel
  let path = max(distance(v.world, v.air), d);
  let sc = uwScatter();
  let img = exp(-(WK + vec3f(sc)) * path);
  let M = material(v, nW, exp(-sc * path * 1.5));
  let c = underwater(v, M, d);
  // the air's part as the bed takes it (render/terrain.js finishes the bed at its drawn point, the straight ray's): her image at
  // her drawn point, the water's body in front of her as the bed behind her is finished (the straight ray on to the bed's
  // depth under her, TU.q.x), so as her image fades she becomes the lake the bed shows round her, in any weather
  let k = d / max(F.cam.y, 0.05);
  let drawn = v.air + (v.air - F.cam.xyz) * k;
  let behind = v.air + (v.air - F.cam.xyz) * (max(TU.q.x, d) / max(F.cam.y, 0.05));
  // the water she stirs (a swimming body churns the top of the lake: bubbles and the wash's turbulence): within STIR_D of the
  // surface her image clouds into a pale, churned green, so the water round a hump is never clear glass; deeper, the clear lake
  let churn = 0.55 + 0.7 * vnoise3(vec3f(v.world.x * 1.4, v.world.z * 1.4 + F.cam.w * 0.6, F.cam.w * 0.9));
  let aer = clamp(STIR_A * (.21 + .79 * TU.r.z) * (1.0 - smoothstep(0.0, STIR_D, d)) * churn, 0.0, 0.94);
  let lake = finish(c.column, v.pos.xy, behind);   // the lake's own body where she is hidden
  let lakeNear = finish(c.column, v.pos.xy, drawn);   // the same at her own distance (the stirred cover: through the far point's air the dusk haze drew a salmon band at her waterline)
  let seen = finish(c.lit, v.pos.xy, drawn) * img + lake * (1.0 - img);
  let bub = finish(c.column * STIR_BUB, v.pos.xy, drawn);   // a fleck of bubbles: the lake's own light, brighter (the surface's warm dusk light read as a pink band)
  let fleck = smoothstep(0.62, 0.9, vnoise3(vec3f(v.world.x * 3.1, v.world.z * 3.1 - F.cam.w * 0.5, F.cam.w * 1.3))) * (1.0 - smoothstep(0.0, 0.35, d));
  return vec4f(mix(mix(seen, lakeNear, aer), bub, fleck * 0.6 * aer), 1.0);
}
struct MOut { @location(0) c: vec4f, @builtin(frag_depth) depth: f32 }
@fragment fn fsMirror(v: BV, @builtin(front_facing) ff: bool) -> MOut {
  if (v.oy < 0.01) { discard; }   // only what stands above the water is mirrored
  let nW = normalize(select(-v.n, v.n, !ff));
  let M = material(v, nW, 1.0);
  // shaded where she is (the mirrored point's own light: y flipped back)
  let src = vec3f(v.world.x, -v.world.y, v.world.z);
  let col = finish(shade(src, M), v.pos.xy, v.world);
  // the surface point along the view (its depth: the boat, her body and the waves' crests in front still hide the mirror)
  let eye = F.cam.xyz; let dir = v.world - eye;
  let k = (eye.y - 0.12) / max(eye.y - v.world.y, 1e-3);
  let hit = eye + dir * k;
  let cp = F.viewProj * vec4f(hit, 1.0);
  let cosV = abs(normalize(dir).y);
  let fres = 0.02 + 0.98 * pow(1.0 - cosV, 5.0);
  // dimmed, fading as the mirrored point lies deeper, and torn into the ripples' horizontal bands
  // (the first few decimetres under her waterline are left to the foam and the bow's churn, which no mirror survives)
  let band = smoothstep(0.4, 0.8, vnoise3(vec3f((v.world.x + v.world.z) * 1.3, v.world.y * 11.0, F.cam.w * 2.1))) * smoothstep(0.3, 0.7, vnoise3(vec3f((v.world.x - v.world.z) * 2.3, v.world.y * 4.0 + 7.0, F.cam.w * 1.3)));
  let calm = 1.0 - smoothstep(1.5, 4.5, F.wind.x);   // a calm lake keeps her reflection whole, a breeze tears it
  let a = fres * MI_A * exp(-v.oy / mix(2.5, 4.0, calm)) * mix(band, 0.8 + 0.2 * band, calm) * smoothstep(0.35, 0.8, v.oy);   // (the froth band and the water sheet on her skin are never mirrored: their reflection drew a pale salmon band at dusk)
  var o: MOut; o.c = vec4f(col * a, a); o.depth = cp.z / cp.w; return o;
}`,K=Object.freeze({rim:2.1,fwd:2,sheen:.66,alb:1.67}),q=()=>`
${_}
const UB_RIM = ${K.rim.toFixed(3)}; const UB_FWD = ${K.fwd.toFixed(3)}; const UB_SHEEN = ${K.sheen.toFixed(3)}; const UB_ALB = ${K.alb.toFixed(3)};
@vertex fn vsUnder(@location(0) p0: vec3f, @location(1) n: vec4f, @location(2) m: vec4f) -> BV {
  let po = pose(p0, n.xyz, m); let p = po.p;   // the paddle and the gape
  let fr = frameAt(p.x);
  let wp = fr.p + fr.up * p.y + fr.left * p.z;
  let wn = fr.t * po.n.x + fr.up * po.n.y + fr.left * po.n.z;
  var o: BV; o.oy = wp.y; o.air = wp;
  o.pos = F.viewProj * vec4f(wp, 1.0); o.world = wp; o.n = wn; o.rest = p0; o.nr = n.xyz; o.m = m; return o;
}
@fragment fn fsUnder(v: BV, @builtin(front_facing) ff: bool) -> @location(0) vec4f {
  let nW = normalize(select(-v.n, v.n, ff));
  let d = max(-v.world.y, 0.0);
  // The medium already removes contrast through umFog. Only soften the
  // high frequencies here, so the ridges and blotches survive the dive.
  let M = material(v, nW, select(1.0, exp(-UM_IMG * distance(v.world, F.cam.xyz) * 0.38), d > 0.0));
  let s = normalize(F.sun.xyz);
  if (d <= 0.0) { return vec4f(shade(v.world, M), 1.0); }   // over the water: behind the surface (its window)
  // 2c (she read as a near-silhouette): the light of the window above her caught on her back and round her edges (the
  // water's own light looking up, brightest on a face turned up and toward the eye's edge), the sun's forward scatter when the eye looks
  // toward it past her, a soft wet sheen of the window on her back; her granite a touch lighter wet (UB_ALB). Believable, never a glow:
  // each term is the water's own light at her depth, so it fades with depth, at dusk and at night as the water does
  let V = normalize(F.cam.xyz - v.world);
  let ndv = clamp(dot(nW, V), 0.0, 1.0);
  let up = smoothstep(-0.25, 0.7, nW.y);
  let top = umLinf(vec3f(0.0, 1.0, 0.0), d);
  let mu = max(dot(-V, umSunU()), 0.0);
  let rim = top * UB_RIM * pow(1.0 - ndv, 2.5) * (0.35 + 0.65 * up) * (1.0 + UB_FWD * mu * mu * mu * mu);
  let sheen = top * UB_SHEEN * pow(max(dot(nW, normalize(V + vec3f(0.0, 1.0, 0.0))), 0.0), 18.0) * up;
  // Project the travelling light field along the refracted sun.
  let su = umSunU();
  let st = v.world.xz + su.xz * d / max(0.1, su.y);
  let waves = vnoise3(vec3f(st * 1.35, F.cam.w * 0.39)) + 0.36 * vnoise3(vec3f(st * 3.4, F.cam.w * 0.56));
  let net = 1.0 - smoothstep(0.0, 0.082, abs(waves - 0.69));
  let caust = 1.0 + (net * 1.22 - 0.18) * exp(-0.093 * d);
  // Broad reflection of the surface window along the raised scales.
  // Use their perturbed normals and the irradiance at her actual depth.
  let reflected = reflect(-V,M.n);
  let window = smoothstep(0.48,0.86,reflected.y);
  let grazing = pow(1.0-ndv,3.0);
  // Wet hide reflects less light under water. The small cornea still catches the bright window.
  let eye = v.m.b > 0.5 && v.m.b < 0.8;
  let glint = umEd(d) / PI * window * (select(0.014, 0.135, eye) + 0.065 * grazing) * umKeep();
  let grain = vnoise3(v.rest * 19.0) - 0.5;
  let scales = vnoise3(v.rest * vec3f(5.0, 9.0, 9.0)) - 0.5;
  let relief = 1.0 - smoothstep(0.015, 0.06, length(fwidth(v.rest)));
  let skin = 1.0 + select((grain * 0.57 + scales * 0.48) * relief, 0.0, eye);
  let sunCatch = pow(max(dot(M.n, normalize(V + su)), 0.0), select(32.0, 145.0, eye));
  let visibility = shadowAt(v.world, max(dot(nW, s), 0.0));
  let highlight = sunCatch * visibility * umEd(d) * umKeep() / PI * select(0.035, 0.5, eye);
  let lit = umLit(M.alb * UB_ALB * skin, M.n, d, visibility * caust) + rim + sheen * skin * 0.55 + glint + highlight;
  return vec4f(umFog(lit, v.world), 1.0);
}`,J=Object.freeze({shadow:32,drops:900,mists:24,minPx:.9,streakS:.012}),de=1,fe=de+J.shadow*2,pe=fe+J.drops*2,me=pe+J.mists*2,he=e=>`${le(e)}
@group(2) @binding(0) var<storage, read> FXB: array<vec4f>;
fn fxHash(p: vec3f) -> f32 { var q = fract(p * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
fn fxNoise(p: vec3f) -> f32 {   // smooth value noise (the mist's torn edge: no cells)
  let i = floor(p); let f = fract(p); let u = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(fxHash(i), fxHash(i + vec3f(1, 0, 0)), u.x), mix(fxHash(i + vec3f(0, 1, 0)), fxHash(i + vec3f(1, 1, 0)), u.x), u.y),
             mix(mix(fxHash(i + vec3f(0, 0, 1)), fxHash(i + vec3f(1, 0, 1)), u.x), mix(fxHash(i + vec3f(0, 1, 1)), fxHash(i + vec3f(1, 1, 1)), u.x), u.y), u.z);
}
struct SV { @builtin(position) pos: vec4f, @location(0) a: f32, @location(1) u: f32 }
@vertex fn vsShadow(@builtin(vertex_index) vi: u32) -> SV {
  let seg = vi / 6u; let k = vi % 6u;
  // Two complete triangles per bed segment, sharing the right-to-left diagonal.
  let side = select(0u, 1u, k == 1u || k == 4u || k == 5u);
  let next = select(0u, 1u, k == 2u || k == 3u || k == 5u);
  let q = FXB[${de}u + (seg + next) * 2u + side];
  // on the bed as the bed is seen (render/underwater.js): drawn where the refracted eye ray lands on it; its contrast lost to
  // the weather's turbidity down the sun to the bed and up the view (the clear water's own fade is the CPU's: living/tessie-fx.js),
  // and gone under the storm cell's shade (no sun, no shadow)
  let ap = uwApparent(q.xyz);
  let dep = max(-q.y, 0.0);
  let turb = uwScatter() - UW_BIG;
  let lost = F.storm.y * exp(-turb * (dep / uwSunDownY() + max(distance(q.xyz, ap.air), dep)));
  // An underwater eye sees the bed directly, with the shadow fading into the surrounding water.
  let wet = F.underK.x > 0.5;
  let transmission = select(lost, F.storm.y * exp(-uwScatter() * distance(q.xyz, F.cam.xyz)), wet);
  var o: SV; o.pos = F.viewProj * vec4f(select(ap.p, q.xyz, wet), 1.0); o.a = q.w * transmission; o.u = select(-1.0, 1.0, side == 1u); return o;
}
@fragment fn fsShadow(v: SV) -> @location(0) vec4f {
  let a = v.a * (1.0 - smoothstep(0.25, 1.0, abs(v.u)));
  return vec4f(0.0, 0.0, 0.0, a);   // premultiplied: the bed under her darkened by a (its sun share)
}
struct DV { @builtin(position) pos: vec4f, @location(0) world: vec3f, @location(1) uv: vec2f, @location(2) right: vec3f, @location(3) up: vec3f, @location(4) a: f32 }
fn disc(c: vec4f, vi: u32, minPx: f32) -> DV {
  let k = vi % 6u;
  let uv = vec2f(select(-1.0, 1.0, k == 1u || k == 2u || k == 4u), select(-1.0, 1.0, k == 2u || k == 4u || k == 5u));
  let toCam = F.cam.xyz - c.xyz; let dist = max(length(toCam), 0.05);
  let fwd = toCam / dist;
  let right = normalize(cross(vec3f(0.0, 1.0, 0.0), fwd)); let up = cross(fwd, right);
  let rad = max(c.w, minPx * dist / max(FXB[0].w, 1.0));
  let wp = c.xyz + (right * uv.x + up * uv.y) * rad;
  var o: DV; o.pos = F.viewProj * vec4f(wp, 1.0); o.world = wp; o.uv = uv; o.right = right; o.up = up; o.a = 1.0; return o;
}
// a drop: a streak along its flight on the screen (its own motion over streakS), thin and soft-edged, fading with its life
@vertex fn vsDrop(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> DV {
  let c = FXB[${fe}u + ii * 2u]; let vel = FXB[${fe}u + ii * 2u + 1u];
  let k = vi % 6u;
  let uv = vec2f(select(-1.0, 1.0, k == 1u || k == 2u || k == 4u), select(-1.0, 1.0, k == 2u || k == 4u || k == 5u));
  let toCam = F.cam.xyz - c.xyz; let dist = max(length(toCam), 0.05); let fwd = toCam / dist;
  var ax = vel.xyz - fwd * dot(vel.xyz, fwd);
  let sp = length(ax);
  if (sp < 1e-3) { ax = vec3f(0.0, 1.0, 0.0) - fwd * fwd.y; } else { ax = ax / sp; }
  ax = normalize(ax);
  let side = normalize(cross(ax, fwd));
  let px = dist / max(FXB[0].w, 1.0);
  let w = max(c.w * 0.75, ${J.minPx} * px); let len = max(c.w, ${J.minPx} * px) + max(sp * ${J.streakS} - 1.5 * px, 0.0);
  let wp = c.xyz - ax * sp * ${J.streakS} * 0.5 + (side * uv.x * w + ax * uv.y * len);
  // its coverage: a drop smaller than the pixel it is drawn in is that share of it (a 1 cm drop 60 m off is a faint fleck, never a
  // bright dash), and a drop is mostly clear water
  let cover = clamp(c.w / (${J.minPx} * px), 0.0, 1.0);
  var o: DV; o.pos = F.viewProj * vec4f(wp, 1.0); o.world = wp; o.uv = uv; o.right = side; o.up = ax; o.a = clamp(vel.w * 2.5, 0.0, 1.0) * cover * sqrt(cover) * clamp(c.w / max(len, 1e-4) * 2.0, 0.45, 1.0); return o;
}
fn lightAt(world: vec3f, n: vec3f) -> vec3f { let s = normalize(F.sun.xyz); return sunPerp() * max(dot(n, s), 0.0) + ambientAt(n); }
@fragment fn fsDrop(v: DV) -> @location(0) vec4f {
  // soft across (a rounded cross-section) and tapered at both ends: water in flight, never a hard ball
  let across = 1.0 - v.uv.x * v.uv.x; let along = 1.0 - smoothstep(0.35, 1.0, abs(v.uv.y));
  let a = v.a * across * along * 0.6;
  if (a < 0.004) { discard; }
  let toCam = normalize(F.cam.xyz - v.world);
  let n = normalize(v.right * v.uv.x * 0.9 + toCam * sqrt(max(0.0, 1.0 - 0.81 * v.uv.x * v.uv.x)));
  // water drops: a pale lit body, the sky in their rim and a glint toward the sun (the kayaks' splash, brighter)
  let s = normalize(F.sun.xyz);
  let fres = 0.02 + 0.98 * pow(1.0 - max(dot(n, toCam), 0.0), 5.0);
  var R = reflect(-toCam, n); R = normalize(vec3f(R.x, max(R.y, 0.02), R.z));
  // (clear water: little body of its own, the sky in it and round its rim, a small glint; no white)
  let col = vec3f(0.42, 0.50, 0.52) * lightAt(v.world, n) / PI * 0.45 + skyRadiance(R) * (0.25 + 0.75 * fres) * 0.7 + sunPerp() * pow(max(dot(R, s), 0.0), 80.0) * 0.06;
  return vec4f(finish(col, v.pos.xy, v.world) * a, a);
}
// a struck hull's sheet of water (living/tessie-fx.js sheetMesh: x y z integrity, normal, white): thin clear water, the sky in it
// by its Fresnel and the hull through it, a hard sun glint; torn into holes and a ragged edge where its integrity falls (a noise in
// the world), white only where it breaks
struct WV { @builtin(position) pos: vec4f, @location(0) world: vec3f, @location(1) n: vec3f, @location(2) k: f32, @location(3) white: f32 }
@vertex fn vsSheet(@location(0) p: vec4f, @location(1) q: vec4f) -> WV {
  var o: WV; o.pos = F.viewProj * vec4f(p.xyz, 1.0); o.world = p.xyz; o.n = q.xyz; o.k = p.w; o.white = q.w; return o;
}
@fragment fn fsSheet(v: WV) -> @location(0) vec4f {
  let toCam = normalize(F.cam.xyz - v.world);
  var n = normalize(v.n); if (dot(n, toCam) < 0.0) { n = -n; }
  // ripples on the sheet: its normal rocked by a fine noise (light breaks on it in streaks along its flow)
  let rip = vec3f(fxNoise(v.world * vec3f(2.6, 0.9, 2.6)) - 0.5, 0.0, fxNoise(v.world * vec3f(2.6, 0.9, 2.6) + 17.0) - 0.5);
  n = normalize(n + rip * 0.55);
  // the tear: holes open and the edge goes ragged as its integrity falls (two octaves; droplet-sized at the fine one)
  let hole = fxNoise(v.world * 1.7) * 0.6 + fxNoise(v.world * 6.5) * 0.4;
  let keep = smoothstep(1.02 - v.k, 1.1 - v.k, hole);
  if (keep * v.k < 0.01) { discard; }
  let s = normalize(F.sun.xyz);
  let fres = 0.02 + 0.98 * pow(1.0 - max(dot(n, toCam), 0.0), 5.0);
  var R = reflect(-toCam, n); R = normalize(vec3f(R.x, max(R.y, 0.02), R.z));
  let body = vec3f(0.10, 0.26, 0.30) * lightAt(v.world, n) / PI * 0.9;   // the lake's own green-blue in the water's body
  let glint = sunPerp() * (pow(max(dot(R, s), 0.0), 140.0) * 0.9 + pow(max(dot(R, s), 0.0), 18.0) * 0.05);
  var col = body + skyRadiance(R) * (0.18 + 0.82 * fres) * 0.85 + glint;
  // the broken water: white foam lit by the sun and the sky (only where it tears and where it falls back late)
  // aerated streaks down the flow (a thrown sheet is laced with air: silver-white lines in the clear water)
  let streak = smoothstep(0.55, 0.85, fxNoise(v.world * vec3f(3.2, 0.35, 3.2) + vec3f(0.0, v.world.y * 0.2, 0.0)));
  let w = clamp(v.white * (0.6 + 0.4 * fxNoise(v.world * 4.0)) + streak * 0.45 * v.k, 0.0, 1.0);
  col = mix(col, vec3f(0.9) * lightAt(v.world, vec3f(0.0, 1.0, 0.0)) / PI * 1.1, w);
  // clear where it faces the eye (the hull and the lake through it), denser at a graze and where white
  let a = keep * clamp(v.k * 1.4, 0.0, 1.0) * mix(0.42 + 0.5 * fres, 0.9, w);
  return vec4f(finish(col, v.pos.xy, v.world) * a, a);
}
@vertex fn vsMist(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> DV {
  var o = disc(FXB[${pe}u + ii * 2u], vi, 2.0); o.a = FXB[${pe}u + ii * 2u + 1u].x; return o;
}
@fragment fn fsMist(v: DV) -> @location(0) vec4f {
  let r2 = dot(v.uv, v.uv);
  if (r2 > 1.0) { discard; }
  // a soft, broken puff: the falloff cubed, torn by a smooth noise (no cells), and faded into the water below it and near the eye, so
  // it never meets the surface, a hull or the lens in a straight edge
  let nz = fxNoise(vec3f(v.uv * 2.3, v.a * 7.0) + v.world * 0.35);
  let low = smoothstep(0.0, 1.4, v.world.y);
  let near = smoothstep(2.0, 9.0, distance(F.cam.xyz, v.world));
  let a = v.a * 0.45 * pow(1.0 - r2, 3.0) * (0.55 + 0.45 * nz) * low * near;
  let col = finish(vec3f(0.75) * lightAt(v.world, vec3f(0.0, 1.0, 0.0)) / PI * 1.15, v.pos.xy, v.world);
  return vec4f(col * a, a);
}`,ge=Object.freeze({r:60,y:.35,holeL:6.5,holeB:3.2}),_e=e=>`${e}
@group(0) @binding(0) var<uniform> F: Frame;
@group(1) @binding(0) var<uniform> G: array<vec4f, 2>;
struct GV { @builtin(position) pos: vec4f, @location(0) uv: vec2f }
const GQ = array<vec2f, 6>(vec2f(-1.0, -1.0), vec2f(1.0, 1.0), vec2f(1.0, -1.0), vec2f(-1.0, -1.0), vec2f(-1.0, 1.0), vec2f(1.0, 1.0));
@vertex fn vs(@builtin(vertex_index) vi: u32) -> GV {
  let q = GQ[vi]; let r = G[1].x;
  var o: GV; o.pos = F.viewProj * vec4f(G[0].x + q.x * r, G[1].y, G[0].y + q.y * r, 1.0); o.uv = q * r; return o;
}
@fragment fn fs(v: GV) -> @location(0) vec4f {
  // the boat's frame: f along her bow (sin h, −cos h), s to starboard (cos h, sin h)
  let h = G[0].z; let f = v.uv.x * sin(h) - v.uv.y * cos(h); let sd = v.uv.x * cos(h) + v.uv.y * sin(h);
  let e = length(vec2f(f / ${ge.holeL}, sd / ${ge.holeB}));   // 1 at the hull's ellipse
  let d = length(v.uv);
  let a = G[0].w * smoothstep(1.0, 2.2, e) * (1.0 - smoothstep(G[1].x * 0.3, G[1].x, d));
  return vec4f(0.0, 0.0, 0.0, a);
}`;function ve(e){let t=b(e),n=v(t).filter(e=>e.mesh!=null),r=[],i=0,a=0;for(let e of n)for(let n of y(t,e.mesh)){if(n.mode!==4)continue;let t=/^lod0$/i.test(e.name)?L(n,B):n;r.push({nd:e,pr:t}),i+=t.attributes.POSITION.count,a+=t.indices?t.indices.count:t.attributes.POSITION.count}let o={};if(!i)throw Error(`tessie: no triangles in the GLB`);let s=new ArrayBuffer(i*20),c=new Float32Array(s),l=new Int8Array(s),u=new Uint8Array(s),d=i>65535?new Uint32Array(a):new Uint16Array(a),f=0,p=0,m=1/0,h=-1/0;for(let{nd:e,pr:t}of r){let n=e.world,r=t.attributes.POSITION,i=t.attributes.NORMAL,a=t.attributes.COLOR_0;for(let e=0;e<r.count;e++){let t=r.array[e*3],o=r.array[e*3+1],s=r.array[e*3+2],d=n[0]*t+n[4]*o+n[8]*s+n[12],p=n[1]*t+n[5]*o+n[9]*s+n[13],g=n[2]*t+n[6]*o+n[10]*s+n[14],_=(f+e)*5;c[_]=d,c[_+1]=p,c[_+2]=g,m=Math.min(m,d),h=Math.max(h,d);let v=0,y=1,b=0;if(i){let t=i.array[e*3],r=i.array[e*3+1],a=i.array[e*3+2];v=n[0]*t+n[4]*r+n[8]*a,y=n[1]*t+n[5]*r+n[9]*a,b=n[2]*t+n[6]*r+n[10]*a;let o=Math.hypot(v,y,b)||1;v/=o,y/=o,b/=o}let x=(f+e)*20+12;l[x]=Math.round(v*127),l[x+1]=Math.round(y*127),l[x+2]=Math.round(b*127),l[x+3]=0;let S=a?a.size:4;for(let t=0;t<4;t++)u[x+4+t]=Math.round(Math.min(1,Math.max(0,a?t<S?a.array[e*S+t]:1:+(t===3)))*255)}if(t.indices)for(let e=0;e<t.indices.count;e++)d[p+e]=t.indices.array[e]+f;else for(let e=0;e<r.count;e++)d[p+e]=f+e;let s=t.indices?t.indices.count:r.count,g=/lod(\d)/i.exec(e.name??``),_=g?`lod${g[1]}`:`lod0`;o[_]?o[_].count+=s:o[_]={first:p,count:s},f+=r.count,p+=s}for(let e of[`lod1`,`lod2`])o[e]||(o[e]=o[e===`lod2`?`lod1`:`lod0`]??o.lod0);return Object.keys(o).length&&!/lod/i.test(n.map(e=>e.name).join(` `))&&(o.lod0=o.lod1=o.lod2={first:0,count:a}),{vertices:new Uint8Array(s),indices:d,count:a,lods:o,verts:i,triangles:a/3,L:h,x0:m,colours:r.every(({pr:e})=>!!e.attributes.COLOR_0)}}function ye({device:e,reg:t,frameBGL:n,frameStruct:r,sky:i,shadow:a,hdrTarget:o,msaa:s=1,depthFormat:c=`depth32float`,wake:u,errors:d=[],under:f=!1}){let p=GPUShaderStage.VERTEX,m=GPUShaderStage.FRAGMENT,h=GPUShaderStage.COMPUTE,g=new Float32Array(oe),_=e.createBuffer({label:`tessie-spine`,size:oe*4,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),v=e.createBindGroupLayout({label:`tessie`,entries:[{binding:0,visibility:p|m,buffer:{type:`uniform`}},{binding:1,visibility:m,texture:{sampleType:`depth`}},{binding:2,visibility:m,sampler:{type:`comparison`}},{binding:3,visibility:m,buffer:{type:`uniform`}}]}),y=e.createBindGroup({layout:v,entries:[{binding:0,resource:{buffer:_}},{binding:1,resource:a.view},{binding:2,resource:a.sampler},{binding:3,resource:{buffer:a.buffer}}]}),b=e.createPipelineLayout({bindGroupLayouts:[n,i.skyBGL,v]}),x=t.shader(`tessie-body`,ue(r)),S={arrayStride:20,attributes:[{shaderLocation:0,offset:0,format:`float32x3`},{shaderLocation:1,offset:12,format:`snorm8x4`},{shaderLocation:2,offset:16,format:`unorm8x4`}]};if(t.add(`tessie-body`,{layout:b,vertex:{module:x,entryPoint:`vs`,buffers:[S]},fragment:{module:x,entryPoint:`fs`,targets:[o]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:c,depthWriteEnabled:!0,depthCompare:`greater`},multisample:{count:s}}),f){let e=t.group?.(`under`),n=t.shader(`tessie-body-under`,ue(r)+q());t.add(`tessie-body-under`,{layout:b,vertex:{module:n,entryPoint:`vsUnder`,buffers:[S]},fragment:{module:n,entryPoint:`fsUnder`,targets:[o]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:c,depthWriteEnabled:!0,depthCompare:`greater`},multisample:{count:s}}),e!=null&&t.group(e)}let w={color:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`},alpha:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`}};t.add(`tessie-mirror`,{layout:b,vertex:{module:x,entryPoint:`vsMirror`,buffers:[S]},fragment:{module:x,entryPoint:`fsMirror`,targets:[{...o,blend:w}]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:{format:c,depthWriteEnabled:!1,depthCompare:`greater-equal`},multisample:{count:s}});let D=new Float32Array(me*4),ee=e.createBuffer({label:`tessie-fx`,size:D.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),O=e.createBindGroupLayout({label:`tessie-fx`,entries:[{binding:0,visibility:p|m,buffer:{type:`read-only-storage`}},{binding:1,visibility:m,texture:{sampleType:`depth`}},{binding:2,visibility:m,sampler:{type:`comparison`}},{binding:3,visibility:m,buffer:{type:`uniform`}}]}),k=e.createBindGroup({layout:O,entries:[{binding:0,resource:{buffer:ee}},{binding:1,resource:a.view},{binding:2,resource:a.sampler},{binding:3,resource:{buffer:a.buffer}}]}),A=e.createPipelineLayout({bindGroupLayouts:[n,i.skyBGL,O]}),j=t.shader(`tessie-fx`,he(r)),M={format:c,depthWriteEnabled:!1,depthCompare:`greater`};t.add(`tessie-shadow`,{layout:A,vertex:{module:j,entryPoint:`vsShadow`},fragment:{module:j,entryPoint:`fsShadow`,targets:[{...o,blend:w}]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:M,multisample:{count:s}}),t.add(`tessie-drops`,{layout:A,vertex:{module:j,entryPoint:`vsDrop`},fragment:{module:j,entryPoint:`fsDrop`,targets:[{...o,blend:w}]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:M,multisample:{count:s}}),t.add(`tessie-mist`,{layout:A,vertex:{module:j,entryPoint:`vsMist`},fragment:{module:j,entryPoint:`fsMist`,targets:[{...o,blend:w}]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:M,multisample:{count:s}});let te=new Float32Array(z.max*(z.ns-1)*(z.nq-1)*6*z.floats),ne=e.createBuffer({label:`tessie-sheet`,size:te.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});t.add(`tessie-sheet`,{layout:A,vertex:{module:j,entryPoint:`vsSheet`,buffers:[{arrayStride:z.floats*4,attributes:[{shaderLocation:0,offset:0,format:`float32x4`},{shaderLocation:1,offset:16,format:`float32x4`}]}]},fragment:{module:j,entryPoint:`fsSheet`,targets:[{...o,blend:w}]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:M,multisample:{count:s}});let N=0,P=0,F=0,I=0,L=new Float32Array(8),R=e.createBuffer({label:`tessie-gloom`,size:L.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),re=e.createBindGroupLayout({label:`tessie-gloom`,entries:[{binding:0,visibility:p|m,buffer:{type:`uniform`}}]}),ie=e.createBindGroup({layout:re,entries:[{binding:0,resource:{buffer:R}}]}),B=t.shader(`tessie-gloom`,_e(r));t.add(`tessie-gloom`,{layout:e.createPipelineLayout({bindGroupLayouts:[n,re]}),vertex:{module:B,entryPoint:`vs`},fragment:{module:B,entryPoint:`fs`,targets:[{...o,blend:w}]},primitive:{topology:`triangle-list`,cullMode:`none`},depthStencil:M,multisample:{count:s}});let V=!1,H=new Float32Array(ce*4),U=e.createBuffer({label:`tessie-water`,size:H.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),W=null;if(u&&u.sizes.creature){let n=e.createBindGroupLayout({label:`tessie-water`,entries:[{binding:0,visibility:h,buffer:{type:`uniform`}},{binding:1,visibility:h,buffer:{type:`storage`}}]});W=e.createBindGroup({layout:n,entries:[{binding:0,resource:{buffer:U}},{binding:1,resource:{buffer:u.mapsBuffer}}]}),t.add(`tessie-water`,{layout:e.createPipelineLayout({bindGroupLayouts:[n]}),compute:{module:t.shader(`tessie-water`,T({size:u.sizes.creature,offset:u.creatureOffset})),entryPoint:`main`}})}let G=null,le=null,K=null,ye=null,be=!1,xe=!1,Se=`lod0`,Y={bytes:0,loadMs:null,verts:0,triangles:0,calls:0,dispatches:0,L:null,lod:null,drops:0,mists:0,shadow:0,gloom:0,extent:64,waves:0},Ce={near:260,mid:90};return{stats:Y,get ready(){return!!G},get L(){return G?.L??null},load(t){return ye??=(async()=>{let n=performance.now(),r=await fetch(t);if(!r.ok)throw Error(`${t}: ${r.status}`);let i=await r.arrayBuffer();Y.bytes=i.byteLength;let a=ve(i);le=e.createBuffer({label:`tessie-vertices`,size:a.vertices.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}),e.queue.writeBuffer(le,0,a.vertices);let o=Math.ceil(a.indices.byteLength/4)*4;K=e.createBuffer({label:`tessie-indices`,size:o,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST});let s=new Uint8Array(o);return s.set(new Uint8Array(a.indices.buffer,a.indices.byteOffset,a.indices.byteLength)),e.queue.writeBuffer(K,0,s),G=a,Y.verts=a.verts,Y.triangles=a.triangles,Y.L=+a.L.toFixed(2),Y.loadMs=+(performance.now()-n).toFixed(1),a})().catch(e=>{throw d.push(`tessie: ${e?.message??e}`),ye=null,e}),ye},update(t,n=!0,r=null,i=0,a=30,o=0){if(be=!!(n&&G&&t?.visible),xe=be&&!!W,u&&(xe?(u.creature.on=1,u.creature.writer=`tessie`,u.creature.glow=o):(u.creature.writer===`tessie`||u.creature.writer==null)&&(u.creature.on=0,u.creature.writer=null)),!be)return;if(r&&i){let e=Math.hypot(t.centre[0]-r[0],t.centre[1]-r[2]),n=G.L*i/Math.max(1,e);Se=n>Ce.near?`lod0`:n>Ce.mid?`lod1`:`lod2`,Y.lod=Se}g.set(t.spine.subarray(0,512),0);for(let e=0;e<ae;e++)g[e*8+3]=1;if(g[512]=G.L,g[513]=ae,g[514]=t.wetAge,g[515]=t.t,g[516]=Number.isFinite(a)?Math.max(0,a):30,g[517]=+!!t.played,g[518]=t.paddle?.phase??0,g[519]=t.paddle?.amp??0,g[520]=t.gape??0,g[522]=Math.min(1,Math.abs(t.nose?.speed??0)/8),g[521]=se(t.nose?.speed),e.queue.writeBuffer(_,0,g),!xe)return;let s=C(t.water.reach??0),c=s/E.size,l=Math.round((t.centre[0]-s/2)/c)*c,d=Math.round((t.centre[1]-s/2)/c)*c;u.creature.x0=l,u.creature.z0=d,u.creature.extent=s;let f=t.water,p=f.kelvin.slice(0,E.maxK),m=f.rings.slice(-E.maxR),h=f.contacts.concat(f.boils??[]).slice(0,E.maxC),v=(f.skill??[]).slice(-E.maxS/2);H.fill(0),H.set([l,d,s,v.length,p.length,m.length,h.length,t.t],0),v.forEach((e,t)=>H.set(e,8+(E.maxK+E.maxR+E.maxC+t*2)*4)),Y.extent=s,Y.waves=v.length,p.forEach((e,t)=>H.set(e,8+t*4)),m.forEach((e,t)=>H.set(e,8+(E.maxK+t)*4)),h.forEach((e,t)=>H.set(e,8+(E.maxK+E.maxR+t)*4)),e.queue.writeBuffer(U,0,H)},runWater(e,n){if(!xe)return;e.setBindGroup(0,W),e.setPipeline(t.get(`tessie-water`));let r=Math.ceil(E.size/8);e.dispatchWorkgroups(r,r),n.dispatches++,Y.dispatches=1},draw(e,n){if(!be){Y.calls=0;return}e.setPipeline(t.get(l(t,`tessie-body`))),e.setBindGroup(1,i.skyBG),e.setBindGroup(2,y),e.setVertexBuffer(0,le),e.setIndexBuffer(K,G.indices instanceof Uint32Array?`uint32`:`uint16`);let r=G.lods[Se];e.drawIndexed(r.count,1,r.first),n.calls++,n.triangles+=r.count/3,Y.calls=1},updateFx({shadowPts:t=null,nShadow:n=0,drops:r=[],mists:i=[],focalPx:a=1e3,sheetMesh:o=null}={}){if(I=o?o(te):0,I&&e.queue.writeBuffer(ne,0,te,0,I*z.floats),Y.sheet=I,N=be&&n>=2?Math.min(J.shadow,n):0,P=Math.min(J.drops,r.length),F=Math.min(J.mists,i.length),!N&&!P&&!F)Y.drops=Y.mists=Y.shadow=0;else{D[0]=N,D[1]=P,D[2]=F,D[3]=a,N&&D.set(t.subarray(0,N*8),4);for(let e=0;e<P;e++){let t=r[e],n=(fe+e*2)*4;D[n]=t.x,D[n+1]=t.y,D[n+2]=t.z,D[n+3]=t.r,D[n+4]=t.vx??0,D[n+5]=t.vy??0,D[n+6]=t.vz??0,D[n+7]=t.life??1}for(let e=0;e<F;e++){let t=i[e],n=(pe+e*2)*4;D[n]=t.x,D[n+1]=t.y,D[n+2]=t.z,D[n+3]=t.r,D[n+4]=t.a}e.queue.writeBuffer(ee,0,D,0,(F?pe+F*2:P?fe+P*2:de+N*2)*4),Y.drops=P,Y.mists=F,Y.shadow=N}},drawFx(e,n){N&&(e.setBindGroup(1,i.skyBG),e.setBindGroup(2,k),e.setPipeline(t.get(`tessie-shadow`)),e.draw((N-1)*6),n.calls++,n.triangles+=(N-1)*2)},updateGloom(t=null){V=!!t&&t.a>=.002,Y.gloom=V?+t.a.toFixed(3):0,V&&(L[0]=t.x,L[1]=t.z,L[2]=t.heading,L[3]=t.a,L[4]=ge.r,L[5]=ge.y,e.queue.writeBuffer(R,0,L))},drawMist(e,n){V&&(e.setBindGroup(1,ie),e.setPipeline(t.get(`tessie-gloom`)),e.draw(6),n.calls++,n.triangles+=2),(F||P||I)&&(e.setBindGroup(1,i.skyBG),e.setBindGroup(2,k),I&&(e.setPipeline(t.get(`tessie-sheet`)),e.setVertexBuffer(0,ne),e.draw(I),n.calls++,n.triangles+=I/3),P&&(e.setPipeline(t.get(`tessie-drops`)),e.draw(6,P),n.calls++,n.triangles+=P*2),F&&(e.setPipeline(t.get(`tessie-mist`)),e.draw(6,F),n.calls++,n.triangles+=F*2))},drawMirror(e,n){if(!be)return;e.setPipeline(t.get(`tessie-mirror`)),e.setBindGroup(1,i.skyBG),e.setBindGroup(2,y),e.setVertexBuffer(0,le),e.setIndexBuffer(K,G.indices instanceof Uint32Array?`uint32`:`uint16`);let r=G.lods[Se];e.drawIndexed(r.count,1,r.first),n.calls++,n.triangles+=r.count/3,Y.calls++}}}var be=3,xe=e=>e<be,Se=(e,t,n)=>e*(t/e)**n,Y=Object.freeze({rush:Object.freeze({gain:.3,floor:.02,dashGain:1.35,hz:[300,1e3],dashHz:1500,pulse:.16}),world:Object.freeze({open:2e4,justUnder:800,deep:350,justM:.6,deepM:20}),ambience:Object.freeze({rumble:.22,wash:.07,washHz:420,reverb:.16,fullM:1.5,bubbleHz:5}),engines:Object.freeze({rangeM:150,max:3,near:14,gain:.07,idleHz:41,runHz:58,bladeHz:[6,22]}),surge:Object.freeze({gain:.3,from:.2}),lock:Object.freeze({gain:.1}),ready:Object.freeze({gain:.05}),gapS:Object.freeze({windup:.25,knock:.2,dash:.4,ready:1,lock:1.5})});function Ce(n,r,i=!1){if(i)return O.dash.hz;let a=t(O.surface.hz,O.under.hz,e(1.2,3,r));return t(O.drift.hz,a,e(.5,O.cruiseV,n))}function X(n,{dash:i=!1,under:a=!1,speed:o=0,nose:s=0}={}){let c=Y.rush,l=r(n||0,0,1),u=c.hz[0]+(c.hz[1]-c.hz[0])*l;return{gain:(c.gain*l*l+c.floor)*(i?c.dashGain:1)*(a?1.15:1),hz:(i?t(u,c.dashHz,.6):u)*(a?.75:1),pulse:c.pulse*e(.05,.4,l),strokeHz:Ce(o,s,i)}}function we(t){let n=Y.world;return t>0?t<n.justM?Se(n.open,n.justUnder,e(0,n.justM,t)):Se(n.justUnder,n.deep,r((t-n.justM)/(n.deepM-n.justM),0,1)):n.open}var Te=t=>e(0,Y.ambience.fullM,t||0);function Ee(t){let n=Y.ambience,r=Te(t),i=e(2,Y.world.deepM,t||0);return{rumble:n.rumble*r*(.7+.3*i),wash:n.wash*r*(1-.7*i),washHz:n.washHz*(1-.35*i),reverb:n.reverb*r,bubbles:n.bubbleHz*r}}function De(e,n,i=1){let a=Y.engines,o=[];if(!n||!(i>0))return o;for(let s of e??[]){if(!(s.kind===`glass`||(s.kind===`sail`||s.kind===`halcyon`)&&s.motoring))continue;let e=s.x-n.x,c=s.z-n.z,l=Math.hypot(e,c);if(!(l<a.rangeM))continue;let u=s.kind===`glass`?r((s.u??0)/2.06,0,1):r(s.rpm==null?.5:s.rpm/2400,0,1),d=a.gain*i*Math.min(1,1/(.4+l/a.near)**1.3)*(1-l/a.rangeM),f=Math.atan2(e*Math.cos(n.psi)+c*Math.sin(n.psi),e*Math.sin(n.psi)-c*Math.cos(n.psi));o.push({id:s.id,hz:t(a.idleHz,a.runHz,u),blade:t(a.bladeHz[0],a.bladeHz[1],u),gain:d,pan:r(Math.sin(f),-1,1)})}return o.sort((e,t)=>t.gain-e.gain),o.slice(0,a.max)}function Oe(e,t,n){if(!t||!(n>0&&n<25))return null;let i=e?.find(e=>e.kind===`halcyon`);if(!(i?.u>.6))return null;let a=(i.L??7.26)*.5,o=i.heading??0,s=i.x-a*Math.sin(o)-t.x,c=i.z+a*Math.cos(o)-t.z,l=Math.hypot(s,c,n);if(l>=25)return null;let u=r((i.u-.6)/3,0,1),d=1-l/25,f=(s*Math.cos(t.yaw)+c*Math.sin(t.yaw))/Math.max(2,l);return{gain:.19*u*d**2*Te(n),hz:270+550*u*d,pan:f}}function Z(e,t,n=20){if(!t)return null;let r=null;for(let i of e??[]){if(i.kind===`kayak`||i.kind===`sup`)continue;let e=Math.hypot(i.x-t.x,i.z-t.z);e<n&&(!r||e<r.d)&&(r={id:i.id,d:e,x:i.x,z:i.z})}return r}function ke(t){return!t||t.phase!==`rise`?0:r(Y.surge.from+(1-Y.surge.from)*e(0,2.2,t.t??0),0,1)}var Ae=e=>e===`halcyon`?`wood`:e===`kayak`||e===`sup`?`shell`:`glass`;function je(){let e=`ready`,t=`swim`,n=null,r=null,i={},a=(e,t,n)=>t-(i[e]??-1e9)<n?!1:(i[e]=t,!0);return{step(i){let o=[],s=i.t??0,c=Y.gapS;for(let e of i.events??[])e.type===`dash`&&a(`dash`,s,c.dash)&&o.push({type:`dash`});let l=i.skill?.phase??`ready`;e===`cool`&&l===`ready`&&a(`ready`,s,c.ready)&&o.push({type:`ready`}),e=l;let u=i.phase??`swim`;u===`windup`&&t!==`windup`&&a(`windup`,s,c.windup)&&o.push({type:`windup`,kind:i.bite?.kind??`snap`}),t=u;let d=i.lunge?.phase??null;d===`rise`&&n!==`rise`&&o.push({type:`riseStart`}),n=d;for(let e of i.knocks??[])a(`knock`,s,c.knock)&&o.push({...e,type:e.hit?`knock`:`miss`});for(let e of i.casts??[])o.push(e);let f=i.lockId??null;return f&&f!==r&&a(`lock`,s,c.lock)&&o.push({type:`lock`}),r=f,o},reset(){e=`ready`,t=`swim`,n=null,r=null}}}var Me=Object.freeze({gain:.9,near:40,minGap:{break:.45,under:.6}}),Ne=e=>Math.min(1,1/(.3+e/Me.near));function Pe(e,t){if(!t)return 0;let n=e.x-t.x,r=e.z-t.z,i=Math.sin(t.yaw??0),a=-Math.cos(t.yaw??0);return Math.max(-1,Math.min(1,Math.sin(Math.atan2(n*-a+r*i,n*i+r*a))))}var Fe=new WeakMap;function Ie(e){let t=Fe.get(e);if(!t){t=e.createBuffer(1,Math.round(e.sampleRate*2),e.sampleRate);let n=t.getChannelData(0),r=p(977);for(let e=0;e<n.length;e++)n[e]=r()*2-1;Fe.set(e,t)}return t}function Q(e,t,n,r,i,a=0){let o=new AudioBufferSourceNode(e,{buffer:Ie(e),loop:!0}),s=o;for(let t of r){let r=new BiquadFilterNode(e,{type:t.type,frequency:t.f,Q:t.q??.7});t.to&&(r.frequency.setValueAtTime(t.f,n),r.frequency.exponentialRampToValueAtTime(t.to,n+t.over)),s.connect(r),s=r}let c=new GainNode(e,{gain:0});c.gain.setValueAtTime(0,n);for(let[e,t]of i)c.gain.linearRampToValueAtTime(t,n+e);return s.connect(c).connect(t),o.start(n,a%1.9),o.stop(n+i[i.length-1][0]+.05),c}function $(e,t,n,r,i,a,o,s=`sine`){let c=new OscillatorNode(e,{type:s,frequency:r});c.frequency.setValueAtTime(r,n),c.frequency.exponentialRampToValueAtTime(Math.max(20,i),n+a);let l=new GainNode(e,{gain:0});l.gain.setValueAtTime(0,n),l.gain.linearRampToValueAtTime(o,n+Math.min(.01,a*.2)),l.gain.exponentialRampToValueAtTime(1e-4,n+a),c.connect(l).connect(t),c.start(n),c.stop(n+a+.02)}var Le=Object.freeze({f:Object.freeze([131,156]),bell:380,blasts:Object.freeze([[0,1.5],[1.85,.5]]),gain:.32});function Re(e,t,n,r=Le){for(let[i,a]of r.blasts){let o=n+i,s=new GainNode(e,{gain:0}),c=new BiquadFilterNode(e,{type:`bandpass`,frequency:r.bell,Q:1.3}),l=new BiquadFilterNode(e,{type:`lowpass`,frequency:1800});s.gain.setValueAtTime(0,o),s.gain.linearRampToValueAtTime(r.gain,o+.06),s.gain.setValueAtTime(r.gain,o+a-.08),s.gain.linearRampToValueAtTime(0,o+a);for(let t of r.f){let n=new OscillatorNode(e,{type:`sawtooth`,frequency:t});n.connect(c),n.start(o),n.stop(o+a+.02)}c.connect(l).connect(s).connect(t)}}function ze(e,t,n,r,{gain:i=1,pan:a=0,seed:o=1}={}){let s=p((Math.imul(o|0,2654435761)^Math.round((n.x??0)*13+(n.z??0)*7))>>>0),c=new GainNode(e,{gain:i}),l=new StereoPannerNode(e,{pan:a});c.connect(l).connect(t);let u=n.s??1,d=(t,n=0)=>{Q(e,c,r+n,[{type:`lowpass`,f:3200,to:700,over:.5+.3*t}],[[.012,.55*t],[.25+.25*t,.18*t],[.7+.5*t,0]],s()*2),$(e,c,r+n,85+30*s(),45,.25+.15*t,.35*Math.min(1.5,t))},f=(t,n)=>{let i=Q(e,c,r+.05,[{type:`highpass`,f:900},{type:`bandpass`,f:2400,q:.6}],[[.15,n],[t*.4,n*.7],[t,0]],s()*2),a=new OscillatorNode(e,{type:`triangle`,frequency:7+5*s()}),o=new GainNode(e,{gain:n*.35});a.connect(o).connect(i.gain),a.start(r),a.stop(r+t+.1)};switch(n.type){case`breath`:Q(e,c,r,[{type:`bandpass`,f:380,q:.9,to:560,over:1.2},{type:`lowpass`,f:1400}],[[.18,.75],[1,.6],[1.6,0]],s()*2),Q(e,c,r,[{type:`lowpass`,f:150}],[[.2,.9],[1.1,.6],[1.7,0]],s()*2),Q(e,c,r+1.9,[{type:`bandpass`,f:820,q:1.1,to:640,over:.9}],[[.5,.32],[.9,.2],[1.2,0]],s()*2);break;case`break`:d(.45*u),f(2.8,.22),Q(e,c,r,[{type:`bandpass`,f:1200,q:.9,to:2600,over:.14}],[[.01,.22],[.15,0]],s()*2),$(e,c,r,230,110,.14,.16);break;case`under`:d(.3*u),Q(e,c,r+.04,[{type:`lowpass`,f:420,to:160,over:.5}],[[.1,.32],[.3,.2],[.6,0]],s()*2),$(e,c,r+.02,150,70,.22,.18);for(let t=0;t<6;t++){let t=.08+.5*s(),n=300+500*s();$(e,c,r+t,n,n*1.6,.03+.03*s(),.05+.04*s())}break;case`dash`:Q(e,c,r,[{type:`bandpass`,f:260,q:.8,to:1700,over:.4},{type:`lowpass`,f:2600}],[[.07,.38],[.35,.26],[.95,0]],s()*2),Q(e,c,r,[{type:`lowpass`,f:200}],[[.1,.4],[.5,.2],[1,0]],s()*2);break;case`ready`:$(e,c,r,720,690,.16,Y.ready.gain),Q(e,c,r,[{type:`bandpass`,f:2800,q:2}],[[.004,Y.ready.gain*.6],[.03,0]],s()*2);break;case`windup`:{let t=n.kind===`rail`?1:n.kind===`dash`?.8:.6;Q(e,c,r,[{type:`bandpass`,f:300,q:1.1,to:720,over:.45*t}],[[.2*t,.3*t],[.45*t,.18*t],[.7*t,0]],s()*2),Q(e,c,r,[{type:`lowpass`,f:190}],[[.25*t,.3*t],[.7*t,0]],s()*2);break}case`knock`:{let t=Ae(n.boat),i=Math.min(1.4,n.mult??1),a=n.where===`bottom`;if(a?($(e,c,r,64,34,.55,.45*i),Q(e,c,r,[{type:`lowpass`,f:240}],[[.02,.4*i],[.4,.15],[.7,0]],s()*2)):t===`wood`?($(e,c,r,170,95,.22,.34*i),$(e,c,r,330,300,.12,.1*i),Q(e,c,r,[{type:`bandpass`,f:700,q:1.8}],[[.004,.25*i],[.08,0]],s()*2)):($(e,c,r,230,120,.2,.3*i),$(e,c,r,540,500,.16,.07*i),Q(e,c,r,[{type:`bandpass`,f:1300,q:1.2}],[[.004,.22*i],[.07,0]],s()*2)),$(e,c,r,80,45,.3,.3*i),n.boat===`paddle`&&Re(e,c,r+.55),!a&&t!==`shell`){let t=170+40*s(),n=new OscillatorNode(e,{type:`sawtooth`,frequency:t}),a=new BiquadFilterNode(e,{type:`bandpass`,frequency:620,Q:3}),o=new GainNode(e,{gain:0});n.frequency.setValueAtTime(t,r+.2),n.frequency.linearRampToValueAtTime(t*1.3,r+.85),o.gain.setValueAtTime(0,r+.2),o.gain.linearRampToValueAtTime(.06*i,r+.4),o.gain.linearRampToValueAtTime(0,r+.9),n.connect(a).connect(o).connect(c),n.start(r+.2),n.stop(r+.95);for(let t=0;t<3;t++)Q(e,c,r+.3+.13*t,[{type:`bandpass`,f:1100+500*s(),q:.9}],[[.01,.16*i*(1-.25*t)],[.12,0]],s()*2)}break}case`creak`:{Q(e,c,r,[{type:`lowpass`,f:600}],[[.01,.2],[.14,0]],s()*2);let t=150+50*s(),n=new OscillatorNode(e,{type:`sawtooth`,frequency:t}),i=new BiquadFilterNode(e,{type:`bandpass`,frequency:520,Q:3}),a=new GainNode(e,{gain:0});n.frequency.setValueAtTime(t,r+.05),n.frequency.linearRampToValueAtTime(t*1.25,r+.6),a.gain.setValueAtTime(0,r+.05),a.gain.linearRampToValueAtTime(.05,r+.25),a.gain.linearRampToValueAtTime(0,r+.65),n.connect(i).connect(a).connect(c),n.start(r+.05),n.stop(r+.7);break}case`lock`:$(e,c,r,78,58,.2,Y.lock.gain),Q(e,c,r,[{type:`lowpass`,f:170}],[[.04,Y.lock.gain*.8],[.2,0]],s()*2);break;case`riseStart`:Q(e,c,r,[{type:`lowpass`,f:140,to:320,over:1.2}],[[.5,.2],[1.2,.1],[1.6,0]],s()*2);break;case`lure`:for(let t=0;t<7;t++){let n=.05+t/7*1.6+.12*s();Q(e,c,r+n,[{type:`bandpass`,f:1800+1400*s(),q:1.4}],[[.004,.16+.08*s()],[.06,.05],[.14,0]],s()*2),$(e,c,r+n,520+260*s(),300,.05,.05)}Q(e,c,r,[{type:`highpass`,f:3500},{type:`bandpass`,f:6e3,q:.7}],[[.3,.05],[1.4,.04],[2,0]],s()*2);break;case`ping`:if($(e,c,r,150,138,1.1,.24),$(e,c,r,300,290,.6,.05),n.ticks)for(let t of n.ticks){let n=t.small?2400:1500;$(e,c,r+t.at,n,n*.92,.035,.06),Q(e,c,r+t.at,[{type:`bandpass`,f:n*1.6,q:3}],[[.003,.05],[.04,0]],s()*2)}else for(let t of n.echoes??[])$(e,c,r+(.35+t/700),190,184,.35,.07*Math.min(1,120/Math.max(60,t)));break;case`surge`:Q(e,c,r,[{type:`bandpass`,f:900,q:.8,to:2400,over:1.6}],[[.15,.14],[1,.1],[2.1,0]],s()*2),Q(e,c,r,[{type:`lowpass`,f:160}],[[.1,.22],[.8,.08],[1.5,0]],s()*2);break;case`flick`:d(.35);break;case`slap`:d(1.3);break;case`breach`:d(1),f(3.5,.3);break;case`fall`:d(2),d(.8,.18);break;case`dive`:d(.7),Q(e,c,r+.2,[{type:`lowpass`,f:320,to:180,over:1.6}],[[.5,.5],[1.2,.35],[2,0]],s()*2);for(let t=0;t<12;t++){let t=.4+1.6*s(),n=280+600*s();$(e,c,r+t,n,n*1.7,.035+.03*s(),.08+.06*s())}}return c}var Be=Object.freeze({gain:.32,f:[55,55.7,110.4,82.6],mix:[1,1,.35,.22],noise:.5,lowpass:420,idleS:4});function Ve(e,t){let n=new GainNode(e,{gain:0}),r=new BiquadFilterNode(e,{type:`lowpass`,frequency:Be.lowpass,Q:.5});r.connect(n).connect(t);let i=Be.f.map((t,n)=>{let i=new OscillatorNode(e,{type:n<2?`sawtooth`:`sine`,frequency:t}),a=new GainNode(e,{gain:.25*Be.mix[n]});return i.connect(a).connect(r),i}),a=new AudioBufferSourceNode(e,{buffer:Ie(e),loop:!0}),o=new BiquadFilterNode(e,{type:`lowpass`,frequency:140,Q:.7}),s=new GainNode(e,{gain:Be.noise});a.connect(o).connect(s).connect(r),i.push(a);for(let e of i)e.start();return{gain:n,stop(){for(let e of i)try{e.stop()}catch{}n.disconnect()}}}function He(e,t=5){let n=Math.round(e.sampleRate*t),r=e.createBuffer(2,n,e.sampleRate),i=p(4242);for(let e=0;e<2;e++){let t=r.getChannelData(e);for(let e=0;e<n;e++)t[e]=(i()*2-1)*Math.exp(-3.2*e/n)*(1-Math.exp(-e/800))}return r}function Ue(e,t,n){let r=[],i=n(e),a=(t=0)=>{let n=new AudioBufferSourceNode(e,{buffer:i,loop:!0});return r.push(n),n.start(0,t),n},o=new GainNode(e,{gain:0}),s=new ConvolverNode(e,{buffer:He(e)}),c=new GainNode(e,{gain:.8});o.connect(s).connect(c).connect(t);let l=new GainNode(e,{gain:1});l.connect(t),l.connect(o);let u={bp:new BiquadFilterNode(e,{type:`lowpass`,frequency:420,Q:.6}),g:new GainNode(e,{gain:0})};a(.3).connect(u.bp).connect(u.g).connect(t);let d=new OscillatorNode(e,{type:`sine`,frequency:.8}),f=new GainNode(e,{gain:0});d.connect(f).connect(u.g.gain),d.start(),r.push(d);let p=new GainNode(e,{gain:0}),m=new BiquadFilterNode(e,{type:`lowpass`,frequency:150,Q:.5});a(.7).connect(m).connect(p).connect(l);let h=new BiquadFilterNode(e,{type:`bandpass`,frequency:420,Q:.7}),g=new GainNode(e,{gain:0});a(1.1).connect(h).connect(g).connect(l);let _={bp:new BiquadFilterNode(e,{type:`bandpass`,frequency:400,Q:.65}),gain:new GainNode(e,{gain:0}),pan:new StereoPannerNode(e)};a(.45).connect(_.bp).connect(_.gain).connect(_.pan).connect(l);let v={lp:new BiquadFilterNode(e,{type:`lowpass`,frequency:120,Q:.7}),g:new GainNode(e,{gain:0})};return a(1.5).connect(v.lp).connect(v.g).connect(t),{rush:u,pulse:d,pulseG:f,rumble:p,wash:g,washBp:h,stern:_,send:o,surge:v,hums:[0,1,2].map(()=>{let t=new BiquadFilterNode(e,{type:`lowpass`,frequency:260,Q:.7}),n=new GainNode(e,{gain:0}),i=new StereoPannerNode(e,{pan:0}),a=new GainNode(e,{gain:.7}),o=new OscillatorNode(e,{type:`sawtooth`,frequency:41}),s=new OscillatorNode(e,{type:`sawtooth`,frequency:41.5}),c=new OscillatorNode(e,{type:`sine`,frequency:8}),u=new GainNode(e,{gain:.3});o.connect(t),s.connect(t),t.connect(a).connect(n).connect(i).connect(l),c.connect(u).connect(a.gain);for(let e of[o,s,c])e.start(),r.push(e);return{o1:o,o2:s,lfo:c,g:n,pan:i}}),bubbleBus:l,sources:r}}function We({audio:e,seed:t=1}={}){let n=null,r=null,a={};e?.ready?.then(({ctx:e,master:t,lake:i=t})=>{n=e,r=new GainNode(e,{gain:Me.gain}),r.connect(i)});let o={played:0,skipped:0,drone:0},s=null,c=0,l=0,u=null,d=null,f=0,m=0,h=je(),g=p(t*7919+13);return{stats:o,drone(e,t=1/60){return!n||n.state===`closed`||!r?!1:(e=Math.max(0,Math.min(1,e||0)),e<.002?(s&&(c+=t,l>=.002&&s.gain.gain.setTargetAtTime(0,n.currentTime,.1),c>Be.idleS&&(s.stop(),s=null)),l=e,o.drone=0,!0):(c=0,s??=Ve(n,r),Math.abs(e-l)>.004&&s.gain.gain.setTargetAtTime(Be.gain*e,n.currentTime,.08),l=e,o.drone=+e.toFixed(3),!0))},played(a={}){if(!n||n.state===`closed`||!r)return!1;let s=n.currentTime,c=a.on!==!1,l=a.dt??1/60,p=c?a.eyeDepth??(a.nose>=2?a.nose:0):0,_=c?Te(p):0;if(c&&!d&&(d=Ue(n,r,Ie)),c&&!u&&e?.master)try{let t=e.master,r=new BiquadFilterNode(n,{type:`lowpass`,frequency:2e4,Q:.5});t.disconnect(),t.connect(r).connect(n.destination),u={lp:r,m:t}}catch{u=null}let v=c?Math.max(0,Math.min(1,a.speedK||0)):0,y=X(v,{dash:!!a.dash,under:_>.5,speed:a.speed??0,nose:a.nose??0}),b=Ee(p);if(d){d.rush.g.gain.setTargetAtTime(c?y.gain:0,s,.3),i(d.rush.bp,y.hz,s,.3),d.pulse.frequency.setTargetAtTime(y.strokeHz,s,.3),d.pulseG.gain.setTargetAtTime(c?y.gain*y.pulse:0,s,.3),d.rumble.gain.setTargetAtTime(b.rumble,s,.3),d.wash.gain.setTargetAtTime(b.wash,s,.3),i(d.washBp,b.washHz,s,.3),d.send.gain.setTargetAtTime(b.reverb/Math.max(.01,Y.ambience.reverb)*.5,s,.3);let e=c?ke(a.lunge):0;d.surge.g.gain.setTargetAtTime(Y.surge.gain*e*e,s,.25),i(d.surge.lp,120+260*e,s,.25),o.surge=+e.toFixed(2)}let x=c?we(p):2e4;if(u&&i(u.lp,x,s,.8/3),o.under=Math.round(x),o.rush=+v.toFixed(2),o.rushGain=+y.gain.toFixed(3),o.depth=+p.toFixed(2),c&&d){f+=b.bubbles*l;let e=0;for(;f>=1&&e<3;){--f,e++;let t=260+520*g();$(n,d.bubbleBus,s+.01,t,t*1.6,.04+.03*g(),.06+.04*g())}f>3&&(f=0);let t=Oe(a.boats,a.cam,p);d.stern.gain.gain.setTargetAtTime(t?.gain??0,s,.12),t&&(d.stern.pan.pan.setTargetAtTime(t.pan,s,.08),i(d.stern.bp,t.hz,s,.12));let r=_>.15?De(a.boats,a.her,_):[];for(let e=0;e<d.hums.length;e++){let t=r[e],n=d.hums[e];t?(n.o1.frequency.setTargetAtTime(t.hz,s,.5),n.o2.frequency.setTargetAtTime(t.hz*1.013,s,.5),n.lfo.frequency.setTargetAtTime(t.blade,s,.5),n.pan.pan.setTargetAtTime(t.pan,s,.2),n.g.gain.setTargetAtTime(t.gain,s,.4)):n.g.gain.setTargetAtTime(0,s,.4)}o.hums=r.length;let c=_>.3?Z(a.boats,a.her):null;c&&s>=m&&(m=s+3.5+3*g(),this.play({type:`creak`,x:c.x,z:c.z,s:1},a.cam))}if(c)for(let e of h.step({...a,t:s}))e.type===`knock`||e.type===`miss`?e.type===`knock`&&ze(n,r,{...e,type:`knock`},s+.02,{gain:Ne(a.cam&&e.x!=null?Math.hypot(e.x-a.cam.x,e.z-a.cam.z):20),pan:Pe(e,a.cam),seed:t}):ze(n,r,e,s+.02,{gain:1,pan:0,seed:t}),o.cues=(o.cues??0)+1,o.lastCue=e.type;else h.reset();if(!c&&d&&v===0){let e=d;d=null,setTimeout(()=>{for(let t of e.sources)try{t.stop()}catch{}try{e.send.disconnect()}catch{}},1500)}return!0},swim(e,t,n=!0){return this.played({on:n,speedK:e,nose:t,eyeDepth:null})},play(e,i){if(!n||n.state===`closed`||!r)return!1;let s=Me.minGap[e.type];if(s&&n.currentTime-(a[e.type]??-1e9)<s)return o.skipped++,!1;a[e.type]=n.currentTime;let c=i?Math.hypot(e.x-i.x,e.z-i.z):40;return ze(n,r,e,n.currentTime+.02,{gain:Ne(c),pan:Pe(e,i),seed:t}),o.played++,!0}}}var Ge=A.margin,Ke=Object.freeze({chargeDeg:15,chargeMs:2,chargeM:40,diveMaxS:3.5,underM:-1.8,diveMs:4.2,quietS:2,fromM:45,fromDeg:[180,150,-150,110,-110,90,-90],chaseMs:20372/3600,leadS:1.2,catchM:6,escapeM:25,escapeS:30,chaseMaxS:30,waterPadM:30,strikeMaxS:6,closeLat:2.7,closeFwd:1,closeNear:2,closeMaxS:2.6,closeUpS:.8,rearM:14,biteK:.4,biteS:.3,biteMaxS:1.2,touchM:.15,holdS:.9,letGoDeg:22,postDy:-3.6,rollK:1.3,gloom:.22,dip:.45,lines:{chase:`She’s coming back. Sail!`,escape:`That was close.`},rise:.8,fall:3}),qe=Math.PI/180;function Je({sim:e,area:t=null,mode:r=()=>`sail`,reduced:i=()=>!1,depthAt:a=()=>30,R:o=Ke}={}){let s={phase:`idle`,t:0,dist:null,heldS:0,chaseT:0,result:null,why:null,gloom:0,drone:0,dip:0,from:null,count:0,inWater:!1,lee:0,sub:null,subT:0},c=[],l=!1,u=0,d=0,f=null,p=-1,m=(e,t={})=>c.push({type:e,...t}),h=e=>{s.phase=e,s.t=0},g=(e,n)=>!!t&&Math.hypot(e.x-t.x,e.z-t.z)<=t.r+n;function _(t){let n=e.state.spine,r=e.L,i=n.length/8,a=r/(i-1),o=1/0,s=0,c=0,l=-1/0,u=1/0;for(let e=0;e<i;e+=2){let i=n[e*8],d=n[e*8+1],f=n[e*8+2],p=d+k(e*a,r);l=Math.max(l,p);let m=Math.hypot(i-t.x,f-t.z);u=Math.min(u,m),p>-.3&&m<o&&(o=m,s=i,c=f)}return{d:o,x:s,z:c,top:l,nearAny:u}}function v(t){let r=e.state;if(!r.visible||r.phase===`rise`||e.hunting||e.sightings.length===p)return!1;let i=_(t);if(!(i.d<=o.chargeM))return!1;let a=Math.atan2(i.x-t.x,-(i.z-t.z)),s=Math.abs(n(a-t.heading)),c=Math.max(0,t.speed??0)*Math.cos(s);return s<=o.chargeDeg*qe&&c>o.chargeMs}function y(e,t){let r=null;for(let i of o.fromDeg){let s=e.heading+i*qe,c=e.x+Math.sin(s)*o.fromM,l=e.z-Math.cos(s)*o.fromM,u=a(c,l)>8;for(let t=1;u&&t<5;t++)u=a(e.x+(c-e.x)*t/5,e.z+(l-e.z)*t/5)>4;if(!u)continue;let d=t?Math.abs(n(Math.atan2(c-t.x,-(l-t.z))-t.yaw)):0;(!r||d<r.off-1e-6)&&(r={x:c,z:l,deg:i,off:d})}return r}let b=e=>{let t=e.heel??0;return Math.abs(t)>2*qe?Math.sign(t):s.lee||-1};function x(t,n){s.result=t,s.why=n,u=0,d=0,e.hunt(!1),h(`done`),m(`end`,{result:t,why:n})}let S={R:o,state:s,events:c,get active(){return s.phase!==`idle`&&s.phase!==`done`},cancel(t=`cancel`){return S.active?(e.state.visible&&(e.swimTo(null),e.play(`dive`,e.state.t+.3)),x(`cancel`,t),!0):!1},reset(){S.active&&S.cancel(),h(`idle`),s.result=null,s.why=null},step(t,{boat:n=null,playing:a=!0,race:l=!1,view:w=null}={}){c.length=0;let T=(e,n)=>e+(n-e)*Math.min(1,t/(n>e?o.rise:o.fall)),E=()=>{s.drone=T(s.drone,u),s.dip=s.drone,s.gloom=T(s.gloom,i()?0:d),!u&&s.drone<.001&&(s.drone=s.dip=0),s.gloom<.001&&!d&&(s.gloom=0)};if(!n&&a&&t>0)return E(),s;if(!a||!(t>0)||!n)return f=n?{x:n.x,z:n.z}:f,s;s.t+=t;let D=r();if(S.active&&(l||D!==`sail`)&&S.cancel(l?`race`:D),E(),s.phase===`done`&&s.drone<.01&&!e.state.visible&&h(`idle`),s.phase===`idle`||s.phase===`done`){if(s.phase===`idle`&&D===`sail`&&!l&&v(n)){p=e.sightings.length,s.count++,s.result=null,s.why=null,s.heldS=0,s.chaseT=0,s.inWater=g(n,o.waterPadM),s.lee=b(n);let t=e.state,r=Math.atan2(t.centre[0]-n.x,-(t.centre[1]-n.z));e.hunt(!0),e.swimTo(t.centre[0]+Math.sin(r)*60,t.centre[1]-Math.cos(r)*60,o.diveMs),e.play(`dive`,t.t+.2),u=1,d=1,h(`dive`),m(`trigger`,{dist:+_(n).d.toFixed(1)})}return f={x:n.x,z:n.z},s}let ee=e.state.visible?_(n):null;if(s.phase===`dive`)(!ee||ee.top<o.underM||s.t>=o.diveMaxS)&&(h(`quiet`),m(`quiet`));else if(s.phase===`quiet`){if(s.t>=o.quietS){let t=y(n,w);if(!t)x(`cancel`,`no water`);else{let r=Math.atan2(n.x-t.x,-(n.z-t.z));e.ambush(t.x,t.z,r,o.chaseMs*.8),e.swimTo(n.x,n.z,o.chaseMs),s.from=t.deg,h(`chase`),m(`chase`,{line:o.lines.chase,from:t.deg})}}}else if(s.phase===`chase`){s.chaseT+=t;let r=f?[(n.x-f.x)/t,(n.z-f.z)/t]:[0,0];e.swimTo(n.x+r[0]*o.leadS,n.z+r[1]*o.leadS,o.chaseMs);let i=e.state.nose,a=i?Math.hypot(i.x-n.x,i.z-n.z):1/0;s.dist=+a.toFixed(1),s.heldS=a>o.escapeM?s.heldS+t:0,a<=o.rearM&&(e.contact(!0),e.depth(0),e.rearK>0||e.rear(1,{upS:o.closeUpS})),a<=o.catchM?(s.lee=b(n),e.depth(0),e.contact(!0),e.rear(1,{upS:o.closeUpS}),s.sub=`close`,s.subT=0,h(`strike`)):s.inWater&&!g(n,o.waterPadM)?C(`water`):s.heldS>=o.escapeS?C(`distance`):s.chaseT>=o.chaseMaxS&&C(`time`)}else if(s.phase===`strike`){let r=e.state.nose;s.subT+=t;let i=f?[(n.x-f.x)/t,(n.z-f.z)/t]:[0,0],a=Math.hypot(i[0],i[1]),c=Math.sin(n.heading),l=-Math.cos(n.heading),u=Math.cos(n.heading),d=Math.sin(n.heading),p=(e,t,r=0)=>[n.x+s.lee*u*e+c*t+i[0]*r,n.z+s.lee*d*e+l*t+i[1]*r];if(!r||!e.state.visible)x(`cancel`,`lost`);else if(s.sub===`close`){let t=p(o.closeLat,o.closeFwd,.6);e.swimTo(t[0],t[1],Math.max(1.5,Math.min(o.chaseMs,a+1.6)));let n=p(o.closeLat,o.closeFwd);(Math.hypot(r.x-n[0],r.z-n[1])<=o.closeNear&&e.rearK>.85||s.subT>=o.closeMaxS)&&(s.sub=`bite`,s.subT=0,e.rear(o.biteK,{downS:o.biteS}))}else if(s.sub===`bite`){let t=p(o.closeLat,8);e.swimTo(t[0],t[1],Math.max(.6,a));let n=s.subT>=o.biteS*.8&&e.state.clear<=Ge+o.touchM;(n||s.subT>=o.biteMaxS||s.t>=o.strikeMaxS)&&(e.swimTo(null),e.play(`flick`,e.state.t),e.play(`dive`,e.state.t+5.5),e.behave(!0),e.emit(`break`,`nose`,1.4),e.emit(`breath`,`nose`,1.2),m(`strike`,{K:s.lee*o.rollK,lee:s.lee,touch:n,clear:Number.isFinite(e.state.clear)?+e.state.clear.toFixed(2):null}),s.sub=`hold`,s.subT=0,s.result=`strike`,s.why=`caught`)}else s.sub===`hold`&&(s.subT>=o.holdS||Math.abs(n.heel??0)>o.letGoDeg*qe)&&(e.rear(0,{downS:.6}),e.contact(!1),e.depth(o.postDy),x(`strike`,`caught`))}return f={x:n.x,z:n.z},s}};function C(t){e.swimTo(null),e.play(`flick`,e.state.t),e.play(`dive`,e.state.t+6.5);let n=!l;l=!0,m(`escape`,{why:t,line:n?o.lines.escape:null}),x(`escape`,t)}return S}var Ye=Object.freeze({alongside:{latM:26,aheadM:30,holdS:20,maxMs:3.5,minMs:.4,peelM:80,peelS:3,lagM:25},under:{sideM:45,swimMs:[3.2,5.5],crossDy:-4.2,deepBandM:14,outM:40,upS:6,aheadMax:90},depthMin:10});function Xe({sim:e,depthAt:t=()=>30,B:r=Ye}={}){let i={kind:null,phase:`idle`,t:0,lat:null,side:0,cross:null,alongS:0,minLat:1/0,maxDeep:0},a=null,o=e=>{i.phase=e,i.t=0},s=(e,n,i,a,o=6)=>{for(let s=0;s<=o;s++)if(t(e+(i-e)*s/o,n+(a-n)*s/o)<r.depthMin)return!1;return!0},c=e=>Number.isFinite(e.vx)&&Number.isFinite(e.vz)?[e.vx,e.vz]:[Math.sin(e.heading)*(e.speed??0),-Math.cos(e.heading)*(e.speed??0)],l=e=>({fx:Math.sin(e.heading),fz:-Math.cos(e.heading),rx:Math.cos(e.heading),rz:Math.sin(e.heading)});function u(e,i,a){let o=null;for(let e of[-1,1]){let c=a(e);if(t(c[0],c[1])<r.depthMin||!s(c[0],c[1],c[2]??c[0],c[3]??c[1]))continue;let l=i?Math.abs(n(Math.atan2(c[0]-i.x,-(c[1]-i.z))-i.yaw)):0;(!o||l<o.off)&&(o={s:e,p:c,off:l})}return o}let d={B:r,state:i,get active(){return i.phase!==`idle`&&i.phase!==`done`},start(t,{boat:n,view:s=null}={}){if(!n||d.active||e.state.visible)return!1;let{fx:f,fz:p,rx:m,rz:h}=l(n),g=c(n),_=Math.hypot(g[0],g[1]);if(t===`alongside`){let t=r.alongside,a=u(n,s,e=>{let r=n.x+m*e*t.latM+f*t.aheadM,i=n.z+h*e*t.latM+p*t.aheadM;return[r,i,r+f*60,i+p*60]});if(!a)return!1;e.ambush(a.p[0],a.p[1],n.heading,Math.min(t.maxMs,Math.max(1,_))),e.hunt(!1),e.behave(!0),i.side=a.s}else if(t===`under`){let t=r.under,a=e.L,o=Math.max(t.swimMs[0],Math.min(t.swimMs[1],.9*_)),c=(t.sideM+a/2)/o,l=Math.min(t.aheadMax,_*c),d=n.x+f*l,g=n.z+p*l,v=u(n,s,e=>[d+m*e*t.sideM,g+h*e*t.sideM,d-m*e*(t.outM+10),g-h*e*(t.outM+10)]);if(!v)return!1;let y=Math.atan2(d-v.p[0],-(g-v.p[1]));e.ambush(v.p[0],v.p[1],y,o),e.hunt(!1),e.behave(!0),e.swimTo(d-m*v.s*(t.outM+30),g-h*v.s*(t.outM+30),o),i.side=v.s,i.cross=[+d.toFixed(1),+g.toFixed(1)]}else return!1;return i.kind=t,i.alongS=0,i.minLat=1/0,i.maxDeep=0,o(`rise`),a={x:n.x,z:n.z},!0},cancel(){return d.active?(e.behave(!1),e.depth(0),e.state.visible&&(e.swimTo(null),e.play(`dive`,e.state.t+.5)),o(`done`),!0):!1},step(t,{boat:n=null}={}){if(!d.active||!(t>0)||!n)return i;if(i.t+=t,!e.state.visible)return o(`done`),i;let s=a?[(n.x-a.x)/t,(n.z-a.z)/t]:c(n);a={x:n.x,z:n.z};let u=Math.hypot(s[0],s[1]),{fx:f,fz:p,rx:m,rz:h}=l(n),g=e.state.nose,_=g.x-n.x,v=g.z-n.z,y=(_*m+v*h)*i.side;if(_*f+v*p,i.lat=+y.toFixed(1),i.maxDeep=Math.min(i.maxDeep,e.dy),i.kind===`alongside`){let a=r.alongside;if(i.phase===`rise`||i.phase===`with`){let r=n.x+m*i.side*a.latM+f*a.aheadM,s=n.z+h*i.side*a.latM+p*a.aheadM,c=(r-g.x)*f+(s-g.z)*p;e.swimTo(r+f*10,s+p*10,Math.max(a.minMs,Math.min(a.maxMs,u+.25*c))),i.phase===`rise`&&i.t>4&&(o(`with`),e.play(`arc`,e.state.t+1)),i.phase===`with`&&(i.alongS+=t,i.minLat=Math.min(i.minLat,y),(i.t>=a.holdS||c>a.lagM)&&(o(`peel`),e.swimTo(n.x+m*i.side*a.peelM+f*30,n.z+h*i.side*a.peelM+p*30,3),e.play(`dive`,e.state.t+a.peelS)))}}else if(i.kind===`under`){let t=r.under,n=(_*m+v*h)*i.side;i.phase===`rise`&&Math.abs(n)<t.deepBandM?(o(`cross`),e.depth(t.crossDy)):i.phase===`cross`&&n<-t.deepBandM?(o(`out`),e.depth(0)):i.phase===`out`&&n<-t.outM&&(o(`away`),e.play(`dive`,e.state.t+t.upS)),i.minLat=Math.min(i.minLat,Math.abs(n))}return i}};return d}var Ze=Object.freeze({rateDeg:15,accDeg:10,holdS:4,maxDeg:50,minDeg:4}),Qe=Math.PI/180;function $e({K:e=Ze}={}){let t={phase:`idle`,yaw:0,rate:0,t:0,cuts:0,want:0},n=e.rateDeg*Qe,r=e.accDeg*Qe;function i(e,i){let a=i-t.yaw,o=r*e/2,s=Math.sqrt(o*o+2*r*Math.abs(a))-o,c=Math.sign(a)*Math.min(n,s),l=Math.max(-r*e,Math.min(r*e,c-t.rate));t.rate+=l;let u=t.rate*e;(Math.abs(u)>Math.abs(a)||Math.abs(a)<2e-5&&Math.abs(t.rate)<r*e)&&(u=a,t.rate=0),t.yaw+=u}return{K:e,state:t,step(n,{cue:r=!1,angle:a=null,input:o=!1}={}){return n>0&&(t.t+=n,r&&t.phase===`idle`&&a!=null&&Math.abs(a)>e.minDeg*Qe&&!o&&(t.phase=`turn`,t.t=0,t.cuts++),o&&t.phase!==`idle`&&(t.phase=`back`),(t.phase===`turn`||t.phase===`hold`)&&(a==null?t.phase=`back`:(t.want=Math.max(-e.maxDeg*Qe,Math.min(e.maxDeg*Qe,a)),t.phase===`turn`&&(Math.abs(t.want-t.yaw)<1*Qe&&Math.abs(t.rate)<1*Qe||t.t>8)&&(t.phase=`hold`,t.t=0),t.phase===`hold`&&t.t>=e.holdS&&(t.phase=`back`))),t.phase===`back`&&(t.want=0),i(n,t.phase===`idle`?0:t.want),t.phase===`back`&&Math.abs(t.yaw)<1e-4&&Math.abs(t.rate)<1e-4&&(t.phase=`idle`,t.yaw=0,t.rate=0)),t.yaw},apply(e,n=t.yaw){if(Math.abs(n)<1e-5)return e;let r=Math.cos(n),i=Math.sin(n),a=e.target[0]-e.pos[0],o=e.target[2]-e.pos[2];return{...e,target:[e.pos[0]+a*r-o*i,e.target[1],e.pos[2]+a*i+o*r]}}}}var et=Object.freeze({max:2,maxM:260,detailPx:140,sole:.49,hipY:.84,z:1.75,looks:Object.freeze([Object.freeze({seed:9201,pfd:`#C24A2A`,hat:`#1D2433`}),Object.freeze({seed:9202,pfd:`#2D5E9E`,hat:`#E9E6DC`})])});function tt({device:e,reg:t,sky:n,shadow:r,kayakRender:i}){let a=et,o=null,c=null,l=null,u=null,d=null,f=null,p=null,m=null,h=null,g=new Float32Array(12),_=[],v=a.looks.map(e=>x(e.seed,{pfd:e.pfd,hat:`cap`,hatColour:e.hat})),y={figures:0,calls:0,triangles:0,ids:``},b=(t,n)=>!t||!n?!1:(o&&c===n&&m&&h===t.skinBGL||(o=S(i.json,n),c=n,l=new Float32Array(a.max*67*12),u=new Float32Array(a.max*13*4),d=new Uint32Array(u.buffer),f=e.createBuffer({label:`lure-crew-palette`,size:l.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),p=e.createBuffer({label:`lure-crew-instances`,size:u.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),h=t.skinBGL,m=e.createBindGroup({layout:h,entries:[{binding:0,resource:{buffer:f}},{binding:1,resource:{buffer:p}},{binding:2,resource:r.view},{binding:3,resource:r.sampler},{binding:4,resource:{buffer:r.buffer}},{binding:5,resource:{buffer:t.afloat}}]})),!0),C={hip:[0,0,0],up:[0,1,0],across:[1,0,0],hands:[[0,0,0],[0,0,0]],elbowPole:[[-.4,-.7,.3],[.5,-.5,.2]],feet:[[0,0,0],[0,0,0]],kneePole:[[0,0,-1],[0,0,-1]],headLevel:.85,armReach:1.05,footTurn:.18,headPitch:-.05};function w(e,t,n){let r=[-e[2],0,e[0]],i=a.sole,o=i+a.hipY,s=.18*n;C.hip=[s,o,a.z],C.across=r;let c=(t,n,i)=>[s+r[0]*t+e[0]*i,n,a.z+r[2]*t+e[2]*i];return C.feet=[c(-.16,i+.085*t,.04),c(.16,i+.085*t,-.04)],C.kneePole=[[e[0],0,e[2]],[e[0],0,e[2]]],C.hands=[c(-.32,o+.08,.06),c(.22,o+.62,.62)],C.elbowPole=[[-r[0]*.6,-.7,-r[2]*.6],[r[0]*.5,-.6,r[2]*.5]],C}function T(t,{eye:n=[0,0,0],focal:r=1e3}={}){_.length=0,y.figures=0,y.ids=``;let c=i?.share,m=i?.clips;if(!t?.length||!b(c,m))return;let h=t.map(e=>({b:e,d:Math.hypot(e.x-n[0],e.z-n[2])})).filter(e=>e.d<=a.maxM).sort((e,t)=>e.d-t.d).slice(0,a.max);for(let{b:e,d:t}of h){let n=_.length,i=v[n%v.length],f=o.scale(i.sex),p=n*67;s({x:e.x,y:e.heave??0,z:e.z,yaw:-e.heading,pitch:e.pitch??0,roll:-(e.heel??0)},g);let m=e.at.x-e.x,h=e.at.z-e.z,y=Math.cos(e.heading),b=Math.sin(e.heading),x=m*y+h*b,S=-m*b+h*y,C=Math.hypot(x,S)||1;x/=C,S/=C,o.pose(i.sex,w([x,0,S],f,x>=0?1:-1),l,p*12),c.writeInst(n,g,p,-1,c.colours({colour:`yellow`,look:i}),null,u,d),_.push({part:i.sex,detail:1.7*r/Math.max(1,t)>a.detailPx})}_.length&&(e.queue.writeBuffer(f,0,l,0,_.length*67*12),e.queue.writeBuffer(p,0,u,0,_.length*13*4)),y.figures=_.length,y.ids=h.map(e=>e.b.id).join()}function E(e,r){y.calls=0,y.triangles=0;let a=i?.share;if(_.length&&a){e.setPipeline(t.get(`kayak-skin`)),e.setBindGroup(1,n.skyBG),e.setBindGroup(2,m),e.setVertexBuffer(0,a.vb),e.setIndexBuffer(a.ib,`uint16`);for(let t=0;t<_.length;t++){let n=a.parts[_[t].part],r=_[t].detail?n.indexCount:n.coreIndexCount??n.indexCount;e.drawIndexed(r,1,n.firstIndex,n.firstVertex,t),y.calls++,y.triangles+=r/3}r.calls+=y.calls,r.triangles+=y.triangles}}return{update:T,draw:E,stats:y}}var nt=new URL(`https://cdn.jsdelivr.net/gh/lucid-lake/velia@1b529f5b7a6c5092804797aa32bbb6479c4b72bf/v2/assets/tessie/tessie.glb`);function rt({device:e,reg:t,frameBGL:n,frameStruct:r,sky:i,shadow:o,hdrTarget:s,msaa:c,depthFormat:l,wake:u,errors:d=[],flags:f,P:p,depthAt:m,under:h=!1,skillFx:g=`full`,kayaks:_=null}){let v=ye({device:e,reg:t,frameBGL:n,frameStruct:r,sky:i,shadow:o,hdrTarget:s,msaa:c,depthFormat:l,wake:u,errors:d,under:h}),y=_?.render?tt({device:e,reg:t,sky:i,shadow:o,kayakRender:_.render}):null,b=N(f.tessie),x=F(`tessieWaters`),S=ee({seed:p.seed,depthAt:m,area:x}),C=null,w=null,T=null,E=null,D=()=>!1,O=()=>[0,1,0],k=null,A=Xe({sim:S,depthAt:m}),I=$e(),L=ne(f.tessiem),R=()=>12,z=()=>null,re=()=>!1,ae={breach:!1,neck:!1},oe={calls:0},B=null,V=0,se=null,ce=null,H=null,U=null,W=[0,0],G=null,le=0,ue=-1/0,K=0,q=ie({seed:p.seed,bedAt:(e,t)=>-m(e,t),skillK:g===`lite`?.5:g===`none`?0:1}),J=[],de=null,fe=!1,pe=0,me=!1,he={assetMs:null,playAt:null},ge=performance.now(),_e=()=>globalThis.document?.getElementById?.(`lk-load`)?.dataset?.state,ve=()=>{if(C?.())return!1;if(p.headless)return!0;let e=_e();return e==null||e===`out`||e===`gone`||e===`menu`||e===`attract`||e===`home`},be=e=>{let t=Math.hypot(e.fwd[0],e.fwd[2])||1,n=Math.atan2(e.fwd[0]/t,-e.fwd[2]/t),r=Math.tan(e.fovDeg*Math.PI/360)*e.aspect,i=p.headless?null:_e();if((i===`home`||i===`menu`)&&e.aspect>1.2){let t=Math.atan(-.05*r),i=Math.atan(.92*r);return{x:e.eye[0],z:e.eye[2],yaw:n+(t+i)/2,hHalf:(i-t)/2/.85}}return{x:e.eye[0],z:e.eye[2],yaw:n,hHalf:Math.atan(r)}},Se=()=>{let e=w?.state;if(!e||!Number.isFinite(e.x))return null;let t=w.pose??e;return{x:e.x,z:e.z,heading:e.heading??0,speed:e.sog??e.speed??0,vx:W[0],vz:W[1],heel:t.heel??0,pitch:t.pitch??0,heave:t.heave??0,boomAngle:t.boomAngle??0,jibAngle:t.jibAngle??0}},Y=()=>de??=v.load(nt.href).then(e=>(he.assetMs=+(performance.now()-ge).toFixed(1),S.L=e.L,e)),Ce=-1e9,X=0,we=!1;if(!p.headless&&typeof addEventListener==`function`)for(let e of[`keydown`,`pointerdown`,`wheel`,`touchstart`])addEventListener(e,()=>{Ce=performance.now(),X!==0&&(we=!0)},{passive:!0,capture:!0});function Te(e,t){let n=S.state,r=S.sightings.length===1,i=(performance.now()-Ce)/1e3>3,a=0;if(!we&&r&&n.visible&&i&&n.phase!==`rise`&&n.phase!==`dive`){let e=t.target[0]-t.pos[0],r=t.target[2]-t.pos[2],i=Math.hypot(e,r)||1,o=e/i,s=r/i,c=n.centre[0]-t.pos[0],l=n.centre[1]-t.pos[2],u=Math.atan2(c*-s+l*o,c*o+l*s),d=Ee,f=d?d.yaw-Math.atan2(o,-s):0;a=Math.max(-20,Math.min(20,(e=>Math.atan2(Math.sin(e),Math.cos(e)))(u-f)*180/Math.PI*.8))*Math.PI/180}else!i&&X!==0&&(we=!0);if(we&&!i)return X=0,t;if(X+=(a-X)*(1-Math.exp(-e/1.5)),Math.abs(X)<1e-4)return t;let o=Math.cos(X),s=Math.sin(X),c=t.target[0]-t.pos[0],l=t.target[2]-t.pos[2];return{...t,target:[t.pos[0]+c*o-l*s,t.target[1],t.pos[2]+c*s+l*o]}}let Ee=null;function De(e){let t=a[e],n=T?.()?.services?.get?.(`controls`)?.hint;return!t||!n?!1:n.note?n.note(t.text,``,t.speak,{kind:`sea.${e}`}):Oe(t.text)}function Oe(e){let t=T?.()?.services?.get?.(`controls`)?.hint;return t?.flash?t.flash(e,{secs:4.5})??!0:!1}let Z={render:v,get sim(){return S},on:!0,playing:!1,boatFor:null,playDip:1,playK:1,skillFx:(e,t)=>q.skill(e,t),skillTier:g,get sound(){return k},attach(e){return w=e.B,T=e.ui??null,E=e.hold??null,C=e.calm??null,D=e.race??D,O=e.sun??O,R=e.hour??R,z=e.storm??z,re=e.cruise??re,G=Je({sim:S,area:x,depthAt:m,mode:e.mode??(()=>`sail`),reduced:e.reduced??(()=>!1)}),Z},get revenge(){return G},raceCue(e=0){K=Math.max(0,Math.min(1,e))},get behave(){return A},get camCut(){return I},get done(){return ae},get pending(){return B},moment(){return j({force:L,hour:R(),storm:!!z(),near:S.nearArea,n:S.sightings.length,done:ae,seed:p.seed})},begin(e=`sighting`){return B=null,e===`breach`?(ae.breach=!0,S.cue({kind:`breach`})):e===`neck`||e===`alongside`||e===`under`?(B={kind:e,t:0,retryAt:0},e===`neck`&&(ae.neck=!0),!0):S.cue()},cancelMoment(){B=null,A.cancel()},revengeCause(){return le-ue<6},dip(){return Math.min(Z.playDip,1-(1-Ke.dip)*(G?.state.dip??0))},setAudio(e){!p.headless&&e&&(k=We({audio:e,seed:p.seed}))},eventLog:J,fx:q,async prime(e){await Y(),b.now&&(S.now(b.breach?8:11,{boat:Se(),view:be(e)}),b.breach&&S.play(`breach`),me=!0)},step(e,t,n=0){if(pe=n,!w)return;let r=ve();if(r&&he.playAt==null&&(he.playAt=+(performance.now()-ge).toFixed(1)),!fe&&r&&!E?.()&&(fe=!0,Y().catch(()=>{})),!v.ready){S.step(e,{playing:r});return}let i=be(t),a=Se(),o=Z.playing&&Z.boatFor?Z.boatFor(a)??a:a;Ee={...i,yaw:i.yaw-X},b.now&&!me&&o&&(S.now(b.breach?8:11,{boat:o,view:i}),b.breach&&S.play(`breach`),me=!0),o&&e>0&&r&&(U&&(W[0]=(o.x-U.x)/e,W[1]=(o.z-U.z)/e,o.vx=W[0],o.vz=W[1]),U={x:o.x,z:o.z});let s=z();if(s&&Number.isFinite(s.s)&&e>0){if(ce!=null&&s.s>ce){let t=(s.s-ce)/e;se=se==null?t:se+(t-se)*.1}ce=s.s;let t=(s.strikes??[]).filter(e=>e.s>s.s),n=se??1,r=t.find(e=>e.bolt&&M((e.s-s.s)/n))??t.find(e=>M((e.s-s.s)/n))??t[0];H=r?(r.s-s.s)/n:null}else ce=null,H=null;if(B&&r&&o&&e>0&&(B.t+=e,B.kind===`neck`?M(H)?(S.cue({kind:`neck`,flashAt:S.playT+e+H}),B=null):(B.t>P.waitS||!s)&&(S.cue(),B=null):B.t>=B.retryAt&&!D()&&(A.start(B.kind,{boat:o,view:i})?B=null:(B.retryAt=B.t+2,B.t>20&&(S.cue(),B=null)))),S.step(Z.playing&&!D()&&Z.playK>0&&Z.playK<1?e*Z.playK:e,{playing:r,boat:o,view:i,race:!!D()}),e>0&&(le+=e),G?.active&&A.active&&A.cancel(),A.active&&o&&(D()?A.cancel():A.step(e,{boat:o})),G?.active&&Z.playing&&G.cancel(`play`),G&&Z.playing&&(G.state.drone>0||G.state.gloom>0)&&(G.step(e,{boat:null,playing:r}),k?.drone(Math.max(G.state.drone,K),e)),G&&o&&!Z.playing){G.step(e,{boat:{...o,heel:w.state.heel??0},playing:r,race:!!D(),view:i});for(let e of G.events)if(e.type===`chase`)De(`tessieChase`);else if(e.type===`escape`&&e.line)De(`tessieClose`);else if(e.type===`strike`){ue=le;let t=w.phys?.P;t&&w.shove?.({K:e.K*t.mass*9.81*t.gm})}k?.drone(Math.max(G.state.drone,K),e)}if(q.step(e,S.state,O()),S.state.events.length){let e={x:i.x,z:i.z,yaw:i.yaw};for(let t of S.state.events)J.length>400&&J.shift(),J.push({t:performance.now()/1e3,type:t.type,x:t.x,z:t.z,s:t.s,cam:e}),k?.play(t,e)}if(S.consumed(),S.line.pending){let e=typeof S.line.pending==`string`?S.line.pending:S.T.line;S.line.pending=!1,Oe(e)}},camera(e,t){return p.headless||!v.ready||Z.playing?t:Te(e,t)},cruiseCamera(e,t,{input:n=!1}={}){if(!v.ready||!t||Z.playing)return t;let r=S.state,i=!1,a=null;if(r.visible&&r.phase!==`rise`&&r.phase!==`dive`&&re()){let e=t.target[0]-t.pos[0],n=t.target[2]-t.pos[2],o=Math.hypot(e,n)||1,s=e/o,c=n/o,l=r.centre[0]-t.pos[0],u=r.centre[1]-t.pos[2];a=Math.atan2(l*-c+u*s,l*s+u*c),S.sightings.length!==V&&(i=!0,V=S.sightings.length)}return oe={calls:oe.calls+1,cruise:!!re(),angle:a==null?null:+(a*180/Math.PI).toFixed(1),input:!!n,cue:i},I.apply(t,I.step(e,{cue:i,angle:a,input:n}))},fill(e=!0,t=null,n=0){let r=e&&Z.on&&xe(pe),i=S.state.centre;v.update(S.state,r,t,n,r&&S.state.visible&&i?m(i[0],i[1]):30,te(O()[1],L===`glow`)),v.updateFx(r?{shadowPts:q.shadow,nShadow:q.nShadow,drops:q.drops,mists:q.mists,focalPx:n,sheetMesh:q.sheetMesh}:{}),y?.update(e?Z.lureCrew:null,{eye:t??[0,0,0],focal:n});let a=G?.state.gloom??0,o=w?.state;v.updateGloom(e&&Z.on&&a>0&&o?{x:o.x,z:o.z,heading:o.heading??0,a:a*Ke.gloom}:null)},drawFx(e,t){v.drawFx(e,t)},drawMist(e,t){v.drawMist(e,t)},runWater(e,t){v.runWater(e,t)},draw(e,t){v.draw(e,t),y?.draw(e,t)},lureCrew:null,get lureCrewStats(){return y?.stats??null},drawMirror(e,t){v.drawMirror(e,t)},stats(){return{...S.stats(),m3:{kind:S.kind,pending:B?{kind:B.kind,t:+B.t.toFixed(1)}:null,done:{...ae},force:L,behave:{...A.state,active:A.active},camCut:{...I.state,last:oe},nextStrikeS:H==null?null:+H.toFixed(2)},revenge:G?{...G.state,active:G.active}:null,render:v.stats,fx:{drops:q.drops.length,mists:q.mists.length,shadow:q.nShadow,events:{...q.stats.events}},sound:k?.stats??null,ms:he,level:pe,draws:xe(pe)}}};return Z}export{rt as createTessiePlugin};