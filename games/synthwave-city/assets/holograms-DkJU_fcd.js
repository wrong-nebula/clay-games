import{l as At,m as Lt,h as Kt,L as Gt,E as jt,F as $t,G as Jt,H as Zt,J as Qt,K as gt,p as H,y as te,B as Y,I as Xt,g as ee,D as ie,A as oe,M as ae,R as le}from"./index-cAHaPUDp.js";import{S as et,a as Rt}from"./glsl-D42mjVMz.js";const G=2048,V={w:512,h:256,count:16},at={w:256,h:512,count:8},ct={w:2048,h:128,count:4},Z=10;function ne(){const t=[],o=G/V.w;for(let a=0;a<V.count;a++)t.push({kind:"wide",index:a,x:a%o*V.w,y:Math.floor(a/o)*V.h,w:V.w,h:V.h});const i=V.count/o*V.h;for(let a=0;a<at.count;a++)t.push({kind:"tall",index:a,x:a*at.w,y:i,w:at.w,h:at.h});const e=i+at.h;for(let a=0;a<ct.count;a++)t.push({kind:"strip",index:a,x:0,y:e+a*ct.h,w:ct.w,h:ct.h});return t}function bt(t,o){return t.filter(i=>i.kind===o)}function Tt(t,o=1){return[(t.x+o)/G,1-(t.y+t.h-o)/G,(t.w-2*o)/G,(t.h-2*o)/G]}const v="#ff0000",m="#00ff00",h="#0000ff",X="#ff00ff",C="#ff0078",U="#00ffff",j="#00ff80",T="#ffff00",y="#000000",b="#c00000",z="#00c000",F="#800000",q="#008000",se="system-ui, sans-serif",re="ui-monospace, monospace",L=Math.PI*2;function u(t,o,i,e,a){t.save(),t.font=`${a.italic?"italic ":""}${a.weight??800} ${a.size}px ${a.mono?re:se}`;const l=(a.track??0)*a.size;t.letterSpacing=`${l}px`,t.textBaseline="alphabetic",t.textAlign="left";const n=Math.max(1,t.measureText(o).width-l);let s=a.stretch??1;a.maxWidth!==void 0&&n*s>a.maxWidth&&(s=a.maxWidth/n);const r=n*s;if(!a.dry){const c=a.align??"left";if(t.translate(c==="center"?i-r/2:c==="right"?i-r:i,e+a.size*.36),t.scale(s,1),t.lineJoin="round",a.stroke!==void 0&&(t.strokeStyle=a.stroke,t.lineWidth=a.strokeWidth??a.size*.09,t.strokeText(o,0,0)),a.grad){const f=t.createLinearGradient(0,-a.size*.74,0,0),d=a.grad.length-1;for(let p=0;p<=d;p++)f.addColorStop(d>0?p/d:0,a.grad[p]);t.fillStyle=f,t.fillText(o,0,0)}else a.fill!==null&&(t.fillStyle=a.fill??h,t.fillText(o,0,0))}return t.restore(),r}function pt(t,o,i,e,a,l){for(let n=0;n<o.length;n++)u(t,o[n],i,e+n*a,{...l,align:"center"})}function $(t,o,i,e,a,l){const n=Math.min(l,e/2,a/2);t.beginPath(),t.moveTo(o+n,i),t.arcTo(o+e,i,o+e,i+a,n),t.arcTo(o+e,i+a,o,i+a,n),t.arcTo(o,i+a,o,i,n),t.arcTo(o,i,o+e,i,n),t.closePath()}function M(t,o){t.beginPath(),t.moveTo(o[0],o[1]);for(let i=2;i<o.length;i+=2)t.lineTo(o[i],o[i+1]);t.closePath()}function w(t,o,i,e,a,l,n){t.strokeStyle=l,t.lineWidth=n,t.beginPath(),t.moveTo(o,i),t.lineTo(e,a),t.stroke()}function E(t,o,i,e,a){t.fillStyle=a,t.beginPath(),t.arc(o,i,e,0,L),t.fill()}function D(t,o,i,e,a,l){t.strokeStyle=a,t.lineWidth=l,t.beginPath(),t.arc(o,i,e,0,L),t.stroke()}function J(t,o,i,e,a){const l=t.createLinearGradient(0,o,0,i);return l.addColorStop(0,e),l.addColorStop(1,a),l}function K(t,o,i,e,a){const l=t.createLinearGradient(o,0,i,0);return l.addColorStop(0,e),l.addColorStop(1,a),l}function Wt(t,o,i,e,a,l,n=6){t.save(),t.beginPath(),t.arc(o,i,e,0,L),t.clip(),t.fillStyle=J(t,i-e,i+e,a,l),t.fillRect(o-e,i-e,e*2,e*2),t.fillStyle=y;for(let s=0;s<n;s++){const r=s/(n-1);t.fillRect(o-e,i+e*(.02+.86*r),e*2,e*(.035+.085*r))}t.restore()}function ce(t,o,i,e,a,l,n){t.save(),t.beginPath(),t.rect(o,e,i-o,a-e),t.clip();const s=(o+i)/2;for(let r=-14;r<=14;r++)w(t,s+r*12,e,s+r*70,a,l,n);for(let r=0;r<7;r++){const c=Math.pow((r+.35)/7,1.9);w(t,o,e+(a-e)*c,i,e+(a-e)*c,l,n)}t.restore()}function st(t,o,i,e,a,l,n=.62){t.fillStyle=l;const s=e*.34;for(let r=0;r<a;r++){const c=o+r*e*n;M(t,[c,i-e/2,c+s,i-e/2,c+s+e*.42,i,c+s,i+e/2,c,i+e/2,c+e*.42,i]),t.fill()}}function g(t,o,i,e,a,l){const n=o+a*e*.3,s=i-e;t.strokeStyle=l,t.fillStyle=l,t.lineCap="round",t.lineWidth=e*.05,t.beginPath(),t.moveTo(o,i),t.quadraticCurveTo(o+a*e*.02,i-e*.55,n,s),t.stroke();for(let r=0;r<7;r++){const c=-Math.PI*(.03+.94*r/6),f=e*(.5+.08*Math.cos(r*2.4)),d=n+Math.cos(c)*f,p=s+Math.sin(c)*f*.5+f*.34,k=n+Math.cos(c)*f*.5,S=s+Math.sin(c)*f*.62;t.beginPath(),t.moveTo(n,s),t.quadraticCurveTo(k,S-f*.16,d,p),t.quadraticCurveTo(k,S+f*.1,n,s),t.fill()}t.lineCap="butt"}function fe(t,o,i,e,a,l,n){let s=o;for(;s<i;){const r=l.range(14,34),c=a*l.range(.25,1);t.fillStyle=n,t.fillRect(s,e-c,Math.min(r,i-s),c),l.chance(.4)&&t.fillRect(s+r/2-1,e-c-l.range(6,18),2,18),t.fillStyle=y;for(let f=e-c+5;f<e-4;f+=7)for(let d=s+4;d<s+r-5;d+=6)l.chance(.45)&&t.fillRect(d,f,3,3);s+=r+l.range(1,4)}}function lt(t,o,i,e,a,l){t.fillStyle=l,t.beginPath();for(let n=0;n<a*2;n++){const s=n/(a*2)*L-Math.PI/2,r=n%2===0?e:e*.74;t.lineTo(o+Math.cos(s)*r,i+Math.sin(s)*r)}t.closePath(),t.fill()}function tt(t,o,i,e,a,l,n,s){$(t,o,i,e,a,a*.28),t.fillStyle=n,t.fill(),u(t,l,o+e/2,i+a/2,{size:a*.56,weight:900,track:.12,align:"center",fill:y,maxWidth:e*.84})}function Mt(t,o,i,e,a,l,n,s,r){const c=e/l;t.fillStyle=J(t,i-a,i,s,r);for(let f=0;f<l;f++){const d=a*(.2+.8*Math.abs(Math.sin(f*.9+n.range(0,1.2))));for(let p=0;p<d;p+=7)t.fillRect(o+f*c,i-p-5,c*.68,5)}}const mt=[[0,2],[3,5],[6,8],[0,1],[4,5],[7,8],[0,6],[1,7],[2,8],[1,4],[5,8],[3,6],[2,4],[4,6],[0,4],[4,8]];function he(t,o,i,e,a,l){t.strokeStyle=l,t.lineWidth=e*.15,t.lineCap="square";const n=a.int(3,4),s=a.int(0,mt.length-1);t.beginPath();for(let r=0;r<n;r++){const[c,f]=mt[(s+r*a.int(2,5))%mt.length];t.moveTo(o+c%3*e*.5,i+Math.floor(c/3)*e*.5),t.lineTo(o+f%3*e*.5,i+Math.floor(f/3)*e*.5)}t.stroke(),t.lineCap="butt"}function rt(t,o,i,e,a,l,n,s=!1){for(let r=0;r<a;r++)he(t,s?o:o+r*e*1.5,s?i+r*e*1.5:i,e,l,n)}function kt(t,o,i,e,a,l,n=9){t.fillStyle=l;for(let s=0;s*n<a;s++)for(let r=0;r*n<e;r++){const c=n*.46*(1-r*n/e);c<.5||(t.beginPath(),t.arc(o+r*n+s%2*n*.5,i+s*n,c,0,L),t.fill())}}function de(t,o,i,e,a,l,n,s){const r=Math.round(e/l),c=Math.round(a/l);let f=0;const d=(p,k)=>E(t,p,k,l*.24,f++%2===0?n:s);for(let p=0;p<r;p++)d(o+p*e/r,i);for(let p=0;p<c;p++)d(o+e,i+p*a/c);for(let p=0;p<r;p++)d(o+e-p*e/r,i+a);for(let p=0;p<c;p++)d(o,i+a-p*a/c)}const ue=[".XX.XX.","XXXXXXX","XXXXXXX",".XXXXX.","..XXX..","...X..."];function ve(t,o,i,e,a,l){t.fillStyle=l;for(let n=0;n<o.length;n++){const s=o[n];for(let r=0;r<s.length;r++)s[r]==="X"&&t.fillRect(i+r*a,e+n*a,a-1,a-1)}}function pe(t,o,i,e,a,l){t.save(),t.translate(o,i),t.rotate(l);const n=t.createLinearGradient(-e/2,0,e/2,0);n.addColorStop(0,b),n.addColorStop(.3,C),n.addColorStop(.55,v),n.addColorStop(1,F),$(t,-e/2,-a/2,e,a,e*.16),t.fillStyle=n,t.fill(),t.fillStyle=h,t.fillRect(-e*.42,-a/2,e*.84,a*.03),t.fillRect(-e*.42,a/2-a*.03,e*.84,a*.03),t.fillStyle=y,t.beginPath(),t.moveTo(-e/2,a*.02),t.bezierCurveTo(-e*.15,-a*.2,e*.15,a*.22,e/2,-a*.06),t.lineTo(e/2,a*.14),t.bezierCurveTo(e*.15,a*.42,-e*.15,0,-e/2,a*.22),t.closePath(),t.fill(),t.strokeStyle=m,t.lineWidth=e*.07,t.beginPath(),t.moveTo(-e/2,a*.12),t.bezierCurveTo(-e*.15,-a*.1,e*.15,a*.32,e/2,a*.04),t.stroke(),t.restore()}function me(t,o,i,e){t.strokeStyle=h,t.lineWidth=e*.07,t.lineCap="round";for(let a=-1;a<=1;a++){const l=o+a*e*.42;t.beginPath(),t.moveTo(l,i-e*.3),t.bezierCurveTo(l-e*.25,i-e*.62,l+e*.25,i-e*.86,l,i-e*1.2),t.stroke()}t.strokeStyle=T,t.lineWidth=e*.06;for(let a=0;a<5;a++)t.beginPath(),t.arc(o-e*.6+a*e*.3,i-e*.02,e*.2,Math.PI,L),t.stroke();w(t,o+e*.1,i-e*.05,o+e*1.15,i-e*.85,h,e*.06),w(t,o+e*.3,i-e*.02,o+e*1.25,i-e*.68,h,e*.06),t.lineCap="butt",t.fillStyle=J(t,i,i+e*.8,v,b),t.beginPath(),t.moveTo(o-e,i),t.lineTo(o+e,i),t.bezierCurveTo(o+e*.95,i+e*.62,o+e*.5,i+e*.78,o+e*.36,i+e*.78),t.lineTo(o-e*.36,i+e*.78),t.bezierCurveTo(o-e*.5,i+e*.78,o-e*.95,i+e*.62,o-e,i),t.fill(),t.fillStyle=m,t.fillRect(o-e*.86,i+e*.22,e*1.72,e*.1),t.fillStyle=v,t.fillRect(o-e*.42,i+e*.8,e*.84,e*.12)}function ke(t,o,i,e){const a=e*.3,l=s=>o+s*e,n=s=>i-a+s*a;t.fillStyle=K(t,o,o+e,v,C),t.beginPath(),t.moveTo(l(0),n(.78)),t.lineTo(l(.03),n(.5)),t.lineTo(l(.27),n(.4)),t.lineTo(l(.43),n(.06)),t.lineTo(l(.66),n(.04)),t.lineTo(l(.8),n(.36)),t.lineTo(l(.97),n(.46)),t.lineTo(l(1),n(.78)),t.closePath(),t.fill(),t.fillStyle=y,M(t,[l(.45),n(.13),l(.64),n(.11),l(.74),n(.36),l(.33),n(.4)]),t.fill(),t.fillRect(l(.555),n(.1),e*.012,a*.3),w(t,l(.05),n(.6),l(.96),n(.6),y,a*.035);for(const s of[.2,.78])E(t,l(s),n(.8),a*.25,y),D(t,l(s),n(.8),a*.18,h,a*.05),E(t,l(s),n(.8),a*.05,h);t.fillStyle=h,t.fillRect(l(.005),n(.5),e*.03,a*.07),t.fillStyle=K(t,l(.97),l(1.22),U,y),M(t,[l(.98),n(.48),l(1.22),n(.34),l(1.22),n(.78),l(.98),n(.56)]),t.fill()}function we(t,o,i,e){const a=e*.62;$(t,o,i,e,a,e*.04),t.strokeStyle=h,t.lineWidth=e*.022,t.stroke(),$(t,o+e*.08,i+a*.12,e*.84,a*.54,e*.03),t.fillStyle=b,t.fill(),t.fillStyle=v,t.fillRect(o+e*.08,i+a*.12,e*.84,a*.1),t.fillStyle=T,t.fillRect(o+e*.08,i+a*.22,e*.84,a*.035),$(t,o+e*.2,i+a*.32,e*.6,a*.26,a*.13),t.fillStyle=y,t.fill();for(const l of[.32,.68]){D(t,o+e*l,i+a*.45,a*.085,m,e*.02);for(let n=0;n<3;n++){const s=n/3*L+l*5;w(t,o+e*l,i+a*.45,o+e*l+Math.cos(s)*a*.075,i+a*.45+Math.sin(s)*a*.075,m,e*.012)}}t.fillStyle=z,t.fillRect(o+e*.41,i+a*.4,e*.18,a*.1),t.strokeStyle=h,t.lineWidth=e*.016,M(t,[o+e*.2,i+a,o+e*.26,i+a*.78,o+e*.74,i+a*.78,o+e*.8,i+a]),t.stroke();for(const l of[.34,.44,.56,.66])E(t,o+e*l,i+a*.89,e*.014,h)}function ye(t,o,i,e){const l=(n,s)=>{t.strokeStyle=m,t.lineWidth=e*.13,t.beginPath(),t.ellipse(o,i,e*1.75,e*.42,-.32,n,s),t.stroke(),t.strokeStyle=h,t.lineWidth=e*.03,t.beginPath(),t.ellipse(o,i,e*1.52,e*.34,-.32,n,s),t.stroke()};l(Math.PI,L),t.save(),t.beginPath(),t.arc(o,i,e,0,L),t.clip(),t.fillStyle=J(t,i-e,i+e,C,b),t.fillRect(o-e,i-e,e*2,e*2),t.fillStyle=y;for(let n=0;n<4;n++)t.fillRect(o-e,i-e*.5+n*e*.42,e*2,e*(.04+n*.025));t.restore(),l(0,Math.PI)}function xe(t,o,i,e){const a=(n,s)=>[o+n*e,i+s*e],l=[...a(.1,-.5),...a(-.26,.06),...a(-.04,.06),...a(-.14,.5),...a(.28,-.1),...a(.05,-.1),...a(.2,-.5)];M(t,l),t.fillStyle=J(t,i-e/2,i+e/2,C,v),t.fill(),t.strokeStyle=m,t.lineWidth=e*.03,t.lineJoin="miter",t.stroke()}function Se(t,o,i,e){const a=e*.3;t.beginPath(),t.moveTo(o-e/2,i),t.quadraticCurveTo(o,i-a*1.9,o+e/2,i),t.quadraticCurveTo(o,i+a*1.9,o-e/2,i),t.closePath(),t.strokeStyle=h,t.lineWidth=e*.03,t.stroke(),t.save(),t.clip(),E(t,o,i,a*.92,b);for(let l=0;l<3;l++)D(t,o,i,a*(.92-l*.24),l===1?X:v,e*.022);E(t,o,i,a*.3,y),E(t,o-a*.28,i-a*.3,a*.13,h),t.restore();for(let l=0;l<4;l++){const n=l/4*L;w(t,o+Math.cos(n)*e*.56,i+Math.sin(n)*a*1.4,o+Math.cos(n)*e*.63,i+Math.sin(n)*a*1.75,m,e*.02)}}function Ae(t,o,i,e,a){t.save(),t.beginPath(),t.arc(o,i,e,0,L),t.arc(o+e*.45,i-e*.2,e*.86,0,L,!0),t.clip("evenodd"),E(t,o,i,e,a),t.restore()}function be(t,o,i,e,a,l,n){for(let s=e;s<a;s+=9){const r=l.range(o,o+(i-o)*.6),c=l.range(30,(i-o)*.5);w(t,r,s,Math.min(i,r+c),s,n,l.range(1.5,4))}}function It(t,o,i,e,a,l,n){const s=r=>o+(r-88)/20*e;w(t,o,i,o+e,i,l,2);for(let r=88;r<=108;r++){const c=r%4===0;w(t,s(r),i,s(r),i-(c?9:5),l,c?2:1.2),c&&u(t,String(r),s(r),i+10,{size:10,weight:700,align:"center",fill:l,mono:!0})}w(t,s(a),i-16,s(a),i+4,n,3),E(t,s(a),i-17,3.5,n)}function ft(t,o,i,e,a,l,n,s){const r={size:a,weight:900,italic:!0,maxWidth:l,...n},c=u(t,o,i,e,r);return u(t,"FM",i+c+8,e+a*.18,{size:a*.28,weight:900,italic:!0,track:.1,fill:s}),i+c}function wt(t,o,i,e,a,l){const n=t.getTransform(),s=Math.round(n.e+o),r=Math.round(n.f+i),c=t.getImageData(s,r,Math.round(e),Math.round(a));t.putImageData(c,s+Math.round(l),r)}function Te(t,o,i,e){const a=o.length/2;for(let l=0;l<a;l++){const n=(l+1)%a;M(t,[i[0],i[1],o[l*2],o[l*2+1],o[n*2],o[n*2+1]]),t.fillStyle=e[l%e.length],t.fill()}t.lineJoin="miter",M(t,o),t.strokeStyle=h,t.lineWidth=2.5,t.stroke();for(let l=0;l<a;l++)w(t,i[0],i[1],o[l*2],o[l*2+1],l%2===0?X:v,1.4)}function Ct(t,o,i,e,a,l,n){t.fillStyle=n,t.fillRect(o-a*.8,i-e,a*1.6,e*.05),t.fillRect(o-a*.66,i-e*.95,a*1.32,e*.035),D(t,o-a*.62,i-e*.9,a*.17,n,2),D(t,o+a*.62,i-e*.9,a*.17,n,2),t.fillStyle=l,t.fillRect(o-a/2,i-e*.9,a,e*.84),t.fillStyle=y;for(let s=1;s<4;s++)t.fillRect(o-a/2+s*a/4-1,i-e*.86,2,e*.76);t.fillStyle=n,t.fillRect(o-a*.68,i-e*.06,a*1.36,e*.03),t.fillRect(o-a*.8,i-e*.03,a*1.6,e*.03)}function We(t,o,i,e,a,l,n,s){t.save(),t.beginPath(),t.rect(o,e,i-o,a-e),t.clip();const r=(o+i)/2,c=6,f=k=>e+(a-e)*Math.pow(k,1.7),d=k=>.18+.82*((k-e)/(a-e)),p=Math.ceil((i-o)/2/(l*.18))+1;for(let k=0;k<c;k++){const S=f(k/c),A=f((k+1)/c),P=d(S),I=d(A);for(let O=-p;O<p;O++)M(t,[r+O*l*P,S,r+(O+1)*l*P,S,r+(O+1)*l*I,A,r+O*l*I,A]),t.fillStyle=(O+k&1)===0?n:s,t.fill()}t.restore()}const Nt=[(t,o)=>{for(let i=22;i<236;i+=11){if(!o.chance(.55))continue;const e=o.range(14,120);w(t,e,i,e+o.range(20,90),i,o.chance(.3)?X:F,o.range(2,5))}Te(t,[92,16,150,74,140,186,84,244,34,166,50,62],[96,122],[F,y,b,y,F,b]),M(t,[158,150,182,176,160,214]),t.fillStyle=b,t.fill(),M(t,[24,32,44,44,30,70]),t.fillStyle=F,t.fill(),u(t,"OBSIDIAN",194,40,{size:50,weight:900,italic:!0,track:.04,fill:v,stroke:h,strokeWidth:2.5,stretch:.86,maxWidth:300}),u(t,"93.3",186,116,{size:108,weight:900,italic:!0,fill:z,maxWidth:236}),ft(t,"93.3",190,116,108,236,{grad:[X,v,b],stroke:y,strokeWidth:4},h),w(t,194,172,498,172,v,3),It(t,194,210,236,93.3,v,h),tt(t,442,188,56,28,"LIVE",v),u(t,"DARKSYNTH ALL NIGHT",194,236,{size:13,weight:800,track:.34,fill:h,mono:!0,maxWidth:304}),wt(t,186,88,312,7,9),wt(t,186,132,312,4,-7),wt(t,20,104,160,6,8)},(t,o)=>{be(t,14,330,20,76,o,b),st(t,340,48,54,4,m,.7),u(t,"HYPERLINE",256,112,{size:74,weight:900,italic:!0,track:.04,align:"center",fill:h,stroke:v,strokeWidth:9,maxWidth:470}),t.fillStyle=K(t,20,492,v,m),t.fillRect(20,152,472,5),t.fillStyle=K(t,20,400,F,C),t.beginPath(),t.moveTo(14,178),t.lineTo(330,178),t.quadraticCurveTo(388,180,412,206),t.lineTo(14,206),t.closePath(),t.fill(),t.fillStyle=y;for(let i=26;i<320;i+=22)t.fillRect(i,184,15,7);M(t,[334,184,362,186,384,198,334,198]),t.fill(),w(t,14,212,500,212,m,2),u(t,"MAGLEV",498,182,{size:15,weight:800,track:.2,align:"right",fill:m,maxWidth:76}),u(t,"EXPRESS",498,200,{size:15,weight:800,track:.2,align:"right",fill:m,maxWidth:76}),u(t,"DOWNTOWN IN 4 MIN",256,232,{size:17,weight:700,track:.3,align:"center",fill:h,mono:!0,maxWidth:470})},(t,o)=>{const i=t.createRadialGradient(112,86,30,112,100,118);i.addColorStop(0,F),i.addColorStop(1,y),t.fillStyle=i,t.fillRect(14,14,208,144);for(let e=0;e<16;e++)E(t,o.range(20,216),o.range(20,120),o.range(.8,1.8),e%3===0?U:h);for(let e=0;e<4;e++)D(t,112,86,50+e*9,e%2===0?F:q,2);t.save(),t.beginPath(),t.arc(112,86,46,0,L),t.clip(),t.beginPath(),t.rect(60,36,104,104),t.arc(132,74,40,0,L),t.clip("evenodd"),t.fillStyle=J(t,40,132,h,C),t.fillRect(60,36,104,104),t.restore(),w(t,16,158,220,158,m,2);for(let e=0;e<9;e++){const a=166+e*8.5,l=40-e*3.6,n=Math.sin(e*1.7)*6;w(t,112-l+n,a,112+l*.3+n,a,e%2===0?C:b,3-e*.2),w(t,112+l*.45+n,a,112+l+n,a,b,2.5-e*.2)}for(let e=0;e<5;e++)w(t,18+e*9,170+e*15,70+e*4,170+e*15,q,2);for(let e=0;e<5;e++)w(t,160-e*4,176+e*14,216-e*6,176+e*14,q,2);u(t,"velvet",362,44,{size:54,weight:400,track:.32,align:"center",fill:h,maxWidth:262}),w(t,244,82,480,82,z,1.5),ft(t,"97.1",246,132,96,196,{weight:600,italic:!1,grad:[j,m,z]},v),u(t,"CHILLWAVE / LATE HOURS",362,190,{size:14,weight:600,track:.36,align:"center",fill:C,maxWidth:252}),$(t,300,210,124,28,14),t.strokeStyle=m,t.lineWidth=2,t.stroke(),E(t,318,224,5,v),u(t,"ON AIR",372,224,{size:15,weight:600,track:.3,align:"center",fill:h,maxWidth:80})},(t,o)=>{Wt(t,118,118,92,C,v,6),w(t,14,214,226,214,m,2),u(t,"SUNSET FM",240,46,{size:46,weight:900,italic:!0,fill:h,maxWidth:258}),u(t,"88.8",236,122,{size:112,weight:900,italic:!0,grad:[j,m],stroke:y,maxWidth:262}),tt(t,242,188,104,40,"ON AIR",v),Mt(t,362,230,136,46,12,o,T,v),u(t,"ALL NIGHT SYNTH",120,234,{size:13,weight:700,track:.28,align:"center",fill:m,maxWidth:210})},t=>{ce(t,12,500,168,244,z,1.6),w(t,12,168,500,168,m,2.5),ke(t,70,190,300),u(t,"ZEPHYRA",256,42,{size:52,weight:900,track:.3,align:"center",fill:h,maxWidth:440}),u(t,"MOTORS",256,82,{size:17,weight:700,track:.9,align:"center",fill:m,maxWidth:300}),w(t,60,82,150,82,v,2),w(t,362,82,452,82,v,2),u(t,"VECTOR GT",498,208,{size:24,weight:900,italic:!0,align:"right",fill:v,stroke:y,strokeWidth:6,maxWidth:120}),u(t,"TWIN TURBO",498,232,{size:13,weight:700,track:.2,align:"right",fill:h,stroke:y,strokeWidth:5,mono:!0,maxWidth:120})},(t,o)=>{for(let a=0;a<70;a++){const l=o.range(14,498),n=o.range(14,242);l>200&&n>40&&n<200||E(t,l,n,o.range(.7,1.7),o.chance(.25)?U:h)}for(let a=0;a<16;a++){const l=a/16*L+.1,n=112+Math.cos(l)*420,s=120+Math.sin(l)*420;t.strokeStyle=K(t,112,n,a%2===0?v:m,y),t.lineWidth=a%4===0?3:1.6,t.beginPath(),t.moveTo(112,120),t.lineTo(n,s),t.stroke()}for(let a=0;a<4;a++)D(t,112,120,30*Math.pow(1.6,a),a%2===0?q:F,1.6);lt(t,112,120,52,8,b),lt(t,112,120,40,16,T),lt(t,112,120,22,4,h),E(t,112,120,9,h),st(t,152,214,26,3,m,.7),u(t,"STARPORT",206,48,{size:56,weight:900,italic:!0,grad:[h,U,q,m,j],stroke:h,strokeWidth:1.5,maxWidth:292}),ft(t,"101.5",208,124,96,236,{grad:[C,v,b],stroke:h,strokeWidth:2.5},m),u(t,"SPACESYNTH NONSTOP",210,180,{size:17,weight:800,italic:!0,track:.22,fill:h,maxWidth:288}),It(t,210,216,220,101.5,m,X),tt(t,446,196,52,28,"ON",v)},t=>{We(t,12,500,196,246,46,F,q),w(t,12,196,500,196,m,2),Ct(t,48,196,176,26,q,h),Ct(t,464,196,176,26,q,h),t.strokeStyle=b,t.lineWidth=3,t.beginPath(),t.ellipse(256,34,196,18,0,Math.PI,L),t.stroke(),w(t,60,34,452,34,b,3),u(t,"P L A Z A",256,62,{size:34,weight:400,track:.3,align:"center",fill:h,maxWidth:330}),ft(t,"104.3",104,128,86,220,{grad:[C,v],stroke:h,strokeWidth:2},m),g(t,410,142,62,.2,z),M(t,[390,140,428,140,422,158,396,158]),t.fillStyle=b,t.fill(),w(t,388,140,430,140,h,2),u(t,"MALLSOFT / OPEN TIL CLOSE",256,180,{size:14,weight:700,track:.3,align:"center",fill:C,mono:!0,maxWidth:330})},t=>{ye(t,112,138,56),t.strokeStyle=K(t,150,480,b,X),t.lineWidth=5,t.beginPath(),t.moveTo(206,212),t.quadraticCurveTo(452,214,480,48),t.stroke(),M(t,[488,26,486,66,470,50,448,46]),t.fillStyle=h,t.fill(),u(t,"ORBIT",216,84,{size:96,weight:900,italic:!0,fill:h,stroke:v,strokeWidth:8,maxWidth:226}),u(t,"AIRLINES",220,146,{size:26,weight:800,track:.5,fill:m,maxWidth:200}),u(t,"FLY THE NEON SKY",222,178,{size:14,weight:700,track:.24,fill:h,maxWidth:170}),u(t,"GATE 88 / NOW BOARDING",498,234,{size:13,weight:700,track:.12,align:"right",fill:T,mono:!0,maxWidth:230})},t=>{Wt(t,132,132,70,T,v,5);for(let o=0;o<6;o++){const i=208+o*6,e=108-o*15;w(t,132-e,i,132+e,i,o%2===0?m:z,2.5)}g(t,62,206,150,.5,y),g(t,62,206,150,.5,z),g(t,204,206,112,-.45,z),u(t,"COSTA",250,76,{size:92,weight:900,italic:!0,fill:v,stroke:h,strokeWidth:5,maxWidth:250}),u(t,"NEON",262,150,{size:86,weight:900,italic:!0,fill:null,stroke:U,strokeWidth:5,track:.08,maxWidth:236}),u(t,"BEACH CLUB / SUBLEVEL 3",252,216,{size:15,weight:700,track:.2,fill:h,maxWidth:246})},(t,o)=>{fe(t,14,498,244,92,o,b),t.fillStyle=J(t,70,244,U,z),M(t,[392,244,392,96,410,70,428,96,428,244]),t.fill(),t.fillStyle=y;for(let i=104;i<240;i+=9)t.fillRect(397,i,26,3);w(t,410,70,410,40,h,2),E(t,410,38,4,h),u(t,"LIVE ABOVE",20,50,{size:50,weight:900,italic:!0,fill:h,maxWidth:330}),u(t,"IT ALL",20,100,{size:50,weight:900,italic:!0,fill:v,stroke:h,strokeWidth:4,maxWidth:250}),u(t,"STRATA TOWERS",22,142,{size:20,weight:800,track:.34,fill:m,stroke:y,strokeWidth:6,maxWidth:300}),lt(t,462,54,40,14,T),u(t,"LEVEL",462,44,{size:13,weight:900,align:"center",fill:y,maxWidth:52}),u(t,"400",462,62,{size:22,weight:900,align:"center",fill:y,maxWidth:52})},t=>{for(let o=0;o<5;o++)D(t,112,128,22+o*17,o%2===0?v:z,o===0?6:2.5);E(t,112,128,11,h),t.strokeStyle=U,t.lineWidth=3,t.beginPath();for(let o=14;o<=210;o+=4){const i=Math.exp(-Math.pow((o-112)/52,2));t.lineTo(o,128+Math.sin(o*.42)*28*i)}t.stroke(),u(t,"MIRA",228,78,{size:104,weight:900,fill:h,stroke:v,strokeWidth:8,stretch:1.1,maxWidth:216}),u(t,"9",456,62,{size:60,weight:900,italic:!0,fill:T,maxWidth:44}),u(t,"PERSONAL A.I. COMPANION",230,148,{size:16,weight:800,track:.2,fill:m,maxWidth:268}),w(t,230,168,498,168,b,2),u(t,"SHE REMEMBERS EVERYTHING",230,192,{size:17,weight:700,italic:!0,fill:h,maxWidth:268}),u(t,"NOW IN EVERY HOME",230,222,{size:12,weight:700,track:.3,fill:v,mono:!0,maxWidth:268})},t=>{st(t,16,70,96,3,b,.5),st(t,148,70,96,1,v,.5),u(t,"MEGAMALL",244,62,{size:60,weight:900,italic:!0,fill:h,stroke:v,strokeWidth:7,maxWidth:254}),u(t,"LEVEL 88",246,110,{size:24,weight:800,track:.4,fill:m,maxWidth:250}),lt(t,88,184,56,16,T),u(t,"SALE",88,170,{size:22,weight:900,align:"center",fill:y,maxWidth:80}),u(t,"-50%",88,196,{size:30,weight:900,align:"center",fill:y,maxWidth:84}),t.fillStyle=K(t,170,498,m,v),t.fillRect(170,150,328,5),u(t,"EVERYTHING.",172,186,{size:30,weight:900,fill:v,maxWidth:200}),u(t,"ALWAYS.",380,186,{size:30,weight:900,fill:m,maxWidth:118}),u(t,"4000 SHOPS / 9 FOOD COURTS / 1 SKY",172,224,{size:13,weight:700,track:.1,fill:h,mono:!0,maxWidth:326})},t=>{for(let o=0;o<18;o++){const i=o/18*L;w(t,104+Math.cos(i)*62,128+Math.sin(i)*62,104+Math.cos(i)*(o%2===0?106:84),128+Math.sin(i)*(o%2===0?106:84),z,3)}xe(t,104,128,196),kt(t,384,24,118,60,b,10),u(t,"KILOVOLT",206,96,{size:88,weight:900,italic:!0,fill:T,stroke:y,strokeWidth:4,maxWidth:290}),u(t,"ENERGY DRINK",210,152,{size:26,weight:800,track:.3,fill:h,maxWidth:284}),t.fillStyle=K(t,210,498,v,m),t.fillRect(210,176,288,5),u(t,"STAY UP FOREVER",210,208,{size:22,weight:900,italic:!0,fill:m,maxWidth:284})},t=>{t.save(),t.beginPath(),t.rect(12,12,488,232),t.clip();const o=[v,T,m];for(let i=0;i<3;i++)t.fillStyle=o[i],M(t,[300+i*26,12,322+i*26,12,142+i*26,244,120+i*26,244]),t.fill();t.restore(),t.fillStyle=y,t.fillRect(24,50,220,152),we(t,30,60,208),u(t,"MAGNETA",498,66,{size:54,weight:900,align:"right",fill:h,stroke:y,strokeWidth:12,maxWidth:226}),u(t,"CHROME C-90",498,112,{size:22,weight:800,track:.2,align:"right",fill:m,stroke:y,strokeWidth:8,maxWidth:200}),u(t,"RECORD",498,176,{size:34,weight:900,italic:!0,align:"right",fill:v,stroke:y,strokeWidth:8,maxWidth:170}),u(t,"THE NIGHT",498,214,{size:34,weight:900,italic:!0,align:"right",fill:h,stroke:y,strokeWidth:8,maxWidth:170})},(t,o)=>{Se(t,120,118,196),u(t,"OKU",250,86,{size:124,weight:900,fill:v,stroke:h,strokeWidth:5,stretch:1.1,maxWidth:244}),u(t,"OPTICS",254,160,{size:30,weight:800,track:.62,fill:m,maxWidth:240}),u(t,"SEE IN NEON",120,220,{size:18,weight:800,track:.3,align:"center",fill:h,maxWidth:196}),rt(t,258,196,18,9,o,T);for(const[i,e]of[[20,20],[492,20],[20,236],[492,236]])w(t,i-6,e,i+6,e,h,2),w(t,i,e-6,i,e+6,h,2)},t=>{kt(t,14,62,150,120,F,11),t.save(),t.translate(498,0),t.scale(-1,1),kt(t,0,62,150,120,q,11),t.restore(),u(t,"GRAVBALL FINALS",256,34,{size:26,weight:900,track:.34,align:"center",fill:h,maxWidth:460}),w(t,24,56,488,56,T,2),u(t,"CRIMSON",20,122,{size:60,weight:900,italic:!0,fill:v,stroke:h,strokeWidth:4,maxWidth:188}),u(t,"COBALT",492,122,{size:60,weight:900,italic:!0,align:"right",fill:m,stroke:h,strokeWidth:4,maxWidth:188}),M(t,[256,76,302,122,256,168,210,122]),t.fillStyle=y,t.fill(),t.strokeStyle=T,t.lineWidth=4,t.stroke(),u(t,"VS",256,122,{size:44,weight:900,italic:!0,align:"center",fill:h,maxWidth:62}),tt(t,108,192,84,38,"LIVE",v),u(t,"TONIGHT / CHANNEL 404",204,211,{size:22,weight:800,track:.14,fill:h,maxWidth:290})}];function Me(t,o,i,e,a){t.fillStyle=a,M(t,[o-e*.2,i,o+e*.2,i,o+e*.2,i+e*.5,o+e*.5,i+e*.5,o,i+e,o-e*.5,i+e*.5,o-e*.2,i+e*.5]),t.fill()}const Ot=[(t,o)=>{pt(t,"KIRO",112,62,78,{size:92,weight:900,fill:v,stroke:h,strokeWidth:5,maxWidth:130}),rt(t,206,34,20,9,o,T,!0),w(t,190,26,190,304,b,2),me(t,124,424,58),u(t,"NOODLE BAR",128,488,{size:20,weight:800,track:.2,align:"center",fill:m,maxWidth:220})},t=>{Ae(t,128,50,24,h),pt(t,"HOTEL",128,128,60,{size:70,weight:900,grad:[j,m],maxWidth:110}),w(t,44,96,44,396,v,3),w(t,212,96,212,396,v,3),tt(t,38,404,180,40,"VACANCY",v),Me(t,128,452,46,T)},t=>{de(t,24,24,208,464,18,h,b),pt(t,"ARCADE",128,72,54,{size:62,weight:900,fill:v,stroke:h,strokeWidth:4,maxWidth:110}),ve(t,ue,93,392,10,X),u(t,"OPEN ALL NIGHT",128,474,{size:13,weight:700,track:.16,align:"center",fill:m,mono:!0,maxWidth:180})},t=>{u(t,"NOVA",128,56,{size:76,weight:900,italic:!0,align:"center",fill:v,stroke:h,strokeWidth:4,maxWidth:216}),pe(t,128,262,116,268,.12);for(const[o,i,e]of[[40,150,8],[222,190,6],[34,300,5],[226,330,10],[48,392,7],[212,120,4]])D(t,o,i,e,m,2.5);u(t,"COLA",128,444,{size:76,weight:900,italic:!0,align:"center",grad:[j,m],maxWidth:216}),u(t,"ICE COLD",128,492,{size:14,weight:700,track:.4,align:"center",fill:h,maxWidth:200})},t=>{u(t,"OPEN",128,50,{size:50,weight:900,track:.2,align:"center",fill:h,maxWidth:210}),D(t,128,176,84,v,7),D(t,128,176,68,z,2.5);for(let o=0;o<12;o++){const i=o/12*L;w(t,128+Math.cos(i)*56,176+Math.sin(i)*56,128+Math.cos(i)*64,176+Math.sin(i)*64,h,o%3===0?4:2)}w(t,128,176,128,128,h,5),w(t,128,176,162,196,T,5),E(t,128,176,6,h),u(t,"25",128,338,{size:150,weight:900,italic:!0,align:"center",fill:v,stroke:h,strokeWidth:5,maxWidth:216}),u(t,"HRS",128,436,{size:56,weight:900,track:.3,align:"center",grad:[j,m],maxWidth:200}),u(t,"WE NEVER CLOSE",128,488,{size:13,weight:700,track:.2,align:"center",fill:h,mono:!0,maxWidth:210})},(t,o)=>{Wt(t,128,122,92,C,v,6),g(t,62,256,150,.4,y),g(t,62,256,150,.4,z),w(t,20,256,236,256,m,2.5),u(t,"88.8",128,310,{size:96,weight:900,italic:!0,align:"center",grad:[j,m],maxWidth:212}),u(t,"SUNSET FM",128,374,{size:30,weight:900,italic:!0,align:"center",fill:h,maxWidth:212}),Mt(t,30,452,196,44,14,o,T,v),tt(t,68,462,120,34,"ON AIR",v)},(t,o)=>{$(t,26,26,204,460,14),t.strokeStyle=b,t.lineWidth=3,t.stroke(),rt(t,52,52,56,5,o,v,!0),rt(t,150,52,56,5,o,U,!0),w(t,128,44,128,440,z,2),u(t,"LEVEL 88",128,466,{size:18,weight:800,track:.3,align:"center",fill:h,maxWidth:180})},(t,o)=>{u(t,"CLUB",128,44,{size:34,weight:800,track:.6,align:"center",fill:h,maxWidth:200});for(let i=0;i<5;i++){const e=96-i*19;M(t,[128,170-e,128+e*.92,170+e*.6,128-e*.92,170+e*.6]),t.strokeStyle=i%2===0?v:m,t.lineWidth=i===0?6:3,t.stroke()}t.save(),t.translate(128,318),u(t,"PARALLAX",0,0,{size:50,weight:900,italic:!0,align:"center",fill:X,stroke:h,strokeWidth:3,maxWidth:216}),t.restore(),Mt(t,26,440,204,76,13,o,m,v),u(t,"DANCE TIL DAWN",128,476,{size:17,weight:800,track:.22,align:"center",fill:h,maxWidth:210})}],N=64,_=(t,o,i={})=>(e,a,l)=>u(e,t,a,N,{size:78,weight:800,fill:o,...i,dry:l})+30,Le=t=>()=>t,Re=(t,o)=>(i,e,a)=>(a||(i.fillStyle=o,M(i,t?[e,N+24,e+26,N-26,e+52,N+24]:[e,N-24,e+26,N+26,e+52,N-24]),i.fill()),70),Q=(t,o)=>(i,e,a)=>(a||st(i,e,N,62,t,o,.62),t*62*.62+50),ht=t=>(o,i,e)=>(e||(o.fillStyle=t,M(o,[i+22,N-22,i+44,N,i+22,N+22,i,N]),o.fill()),76),_t=(t,o,i)=>(e,a,l)=>(l||rt(e,a,N-26,52,t,i,o),t*78+20),nt=(t,o,i)=>[_(t,h,{mono:!0,weight:700}),Re(o,o?m:v),_(i,o?m:v,{mono:!0,weight:700}),Le(50)];function Bt(t,o){switch(t){case 0:return[...nt("NVC",!0,"88.08"),...nt("HYPR",!1,"12.40"),...nt("KIRO",!0,"3.33"),...nt("ORBT",!1,"4.10"),...nt("KVLT",!0,"125.0")];case 1:return[_("GRAVBALL FINALS TONIGHT",h),ht(v),_("SKYLANE 4 DELAYS",T),ht(v),_("RAIN OF LIGHT AT MIDNIGHT",m),ht(v),_("OBSIDIAN 93.3 FM",X,{italic:!0,weight:900}),ht(v)];case 2:return[Q(3,v),_("NOVA COLA",v,{italic:!0,weight:900}),Q(3,m),_("HYPERLINE",h,{italic:!0,weight:900}),Q(3,v),_("KIRO NOODLE BAR",m,{weight:900}),Q(3,m),_("KILOVOLT",T,{italic:!0,weight:900})];default:return[_t(4,v,o),_("WELCOME TO THE CITY THAT NEVER DIMS",h,{track:.06}),_t(4,m,o),Q(4,T),_("LEVEL 400 SKY DECK",m),Q(4,T)]}}function Ee(t,o,i,e){let a=0;for(const n of Bt(o,At(i)))a+=n(t,0,!0);t.scale(e/a,1);let l=0;for(const n of Bt(o,At(i)))l+=n(t,l,!1)}function ze(t,o,i){t.width=G,t.height=G;const e=t.getContext("2d",{willReadFrequently:!0});if(!e)throw new Error("holograms: no 2D canvas context for the ad atlas");e.fillStyle=y,e.fillRect(0,0,G,G);for(const a of o){const l=At(i+a.x*31+a.y*17);e.save(),e.translate(a.x,a.y),e.beginPath(),a.kind==="strip"?e.rect(0,Z,a.w,a.h-2*Z):e.rect(Z,Z,a.w-2*Z,a.h-2*Z),e.clip(),a.kind==="wide"?Nt[a.index%Nt.length](e,l):a.kind==="tall"?Ot[a.index%Ot.length](e,l):Ee(e,a.index,i+a.index,a.w),e.restore()}}const Ft=[[255,43,214,25,240,255],[25,240,255,255,43,214],[155,77,255,255,122,26],[255,122,26,255,225,77],[255,225,77,255,43,214]];function Pe(t,o){const i=document.createElement("canvas");i.width=t.width,i.height=t.height;const e=t.getContext("2d"),a=i.getContext("2d");if(!e||!a)return i;const l=e.getImageData(0,0,t.width,t.height),n=l.data,s=new Uint8Array(t.width*t.height);for(let r=0;r<o.length;r++){const c=o[r];for(let f=c.y;f<c.y+c.h;f++)s.fill(r%Ft.length,f*t.width+c.x,f*t.width+c.x+c.w)}for(let r=0,c=0;r<n.length;r+=4,c++){const f=Ft[s[c]],d=n[r]/255,p=n[r+1]/255,k=n[r+2]/255;n[r]=Math.min(255,d*f[0]+p*f[3]+k*235),n[r+1]=Math.min(255,d*f[1]+p*f[4]+k*245),n[r+2]=Math.min(255,d*f[2]+p*f[5]+k*255)}return a.putImageData(l,0,0),i}const Ie=[[1,4,2],[0,2,3],[1,3,0],[0,4,1],[0,3,1],[2,1,4],[4,3,1],[1,0,2]];function Et(t,o){const i=Ie[Math.min(7,Math.max(0,Math.round(t)))];return i[o%i.length]}const Ce=80,Dt=1.12,Ht=.93;function Ne(t,o){let i=1,e=1;return t>o?i=Math.min(1,o/t*Dt):e=Math.min(1,t/o*Dt),[1/(i*Ht),1/(e*Ht)]}function zt(t,o,i){return i>=1||o.kind==="holoPanel"&&o.w>=Ce?!0:Kt(t,20903)<i}function Oe(t,o,i){const e=bt(o,"wide"),a=bt(o,"tall"),l=[];for(let f=0;f<t.length;f++){const d=t[f];d.kind==="holoPanel"&&zt(f,d,i)&&l.push(d)}const n=l.length,s={count:n,pos:new Float32Array(n*3),size:new Float32Array(n*4),look:new Float32Array(n*4),fit:new Float32Array(n*2),rectA:new Float32Array(n*4),rectB:new Float32Array(n*4),cellA:new Int32Array(n),cellB:new Int32Array(n)};let r=0,c=0;for(let f=0;f<n;f++){const d=l[f],p=d.w<d.h,k=p?a:e,S=(p?c++:r++)%k.length,A=Lt(f,Math.floor(d.seed*65536)),P=(S+1+A%(k.length-1))%k.length,I=k[S],O=k[P];s.cellA[f]=S,s.cellB[f]=P,s.pos.set([d.x,d.y,d.z],f*3),s.size.set([d.w,d.h,d.yaw,d.seed],f*4);const it=(A>>>8)%100<55,x=20+(A>>>16)%2e3/100,B=it?Math.round(Gt/x):0;s.look.set([d.color,Et(d.color,(A>>>4)%3),B,(A>>>12)%4],f*4),s.fit.set(Ne(d.w/d.h,I.w/I.h),f*2),s.rectA.set(Tt(I),f*4),s.rectB.set(Tt(O),f*4)}return s}const _e=11;function Be(t,o,i){const e=bt(o,"strip"),a=[];for(let s=0;s<t.length;s++){const r=t[s];r.kind==="ticker"&&zt(s,r,Math.max(i,.6))&&a.push(r)}const l=a.length,n={count:l,pos:new Float32Array(l*3),ext:new Float32Array(l*4),look:new Float32Array(l*4),rect:new Float32Array(l*4)};for(let s=0;s<l;s++){const r=a[s],c=e[s%e.length],f=4*(r.w+r.d),d=r.h*(c.w/c.h),p=Math.max(1,Math.round(f/d)),k=Math.max(1,Math.round(_e*Gt/f)),S=Lt(s,Math.floor(r.seed*65536)),A=Tt(c,2);n.pos.set([r.x,r.y,r.z],s*3),n.ext.set([r.w,r.d,r.h,r.seed],s*4),n.look.set([r.color,Et(r.color,S%3),p,k],s*4),n.rect.set([0,A[1],1,A[3]],s*4)}return n}function Fe(t,o){const i=[];for(let e=0;e<t.length;e++){const a=t[e];a.kind==="holoObject"&&zt(e,a,Math.max(o,.5))&&i.push(a)}return i}const Vt=`
vec3 holo_ink(vec3 t, vec3 inkA, vec3 inkB) {
  return inkA * t.r + inkB * t.g + vec3(0.86, 0.95, 1.0) * (t.b * 1.3);
}
`,De=et+Rt+`
attribute vec3 aPos;
attribute vec4 aSize;   // width, height, yaw, seed
attribute vec4 aLook;   // ink A, ink B, wipe cycles per loop, wipe style
attribute vec2 aFit;    // panel uv -> ad uv scale
attribute vec4 aRectA;
attribute vec4 aRectB;
varying vec2 vUv;
varying vec3 vP;
flat varying vec4 vRectA;
flat varying vec4 vRectB;
flat varying vec4 vLook;   // ink A, ink B, share of the panel showing the second ad, wipe style
flat varying vec4 vDim;    // width, height, quantised seed, part
flat varying vec4 vFit;    // fit x, fit y, brightness of this side, projector half-width
flat varying vec3 vNormal;

void main() {
  float part = position.z;
  float w = aSize.x, h = aSize.y;
  float ph = aSize.w;
  // Bob and sway: whole cycles per loop, so the motion closes exactly when time wraps.
  float bob = sin(SC_TAU * fract(uLoop * 585.0 + ph)) * (0.7 + 0.7 * fract(ph * 7.0)) * uMotion;
  float sway = 0.035 * sin(SC_TAU * fract(uLoop * 372.0 + ph * 3.0)) * uMotion;
  float lean = 0.022 * sin(SC_TAU * fract(uLoop * 455.0 + ph * 5.0)) * uMotion;
  float a = aSize.z + sway;
  vec3 n = vec3(-sin(a), 0.0, -cos(a));
  vec3 r = vec3(-cos(a), 0.0, sin(a));
  vec3 up = normalize(vec3(0.0, 1.0, 0.0) + n * lean);
  // The image is flipped for a viewer behind the panel, so the ad reads from both sides.
  vec2 d = sc_wrap(aPos.xz);
  float side = dot(vec2(-d.x, -d.y), n.xz) >= 0.0 ? 1.0 : -1.0;

  float gap = clamp(h * 0.2, 3.0, 9.0);
  float lampHalf = 0.5 * clamp(w * 0.16, 2.5, 12.0);
  vec3 foot = vec3(0.0, -0.5 * h - gap, 0.0);
  vec3 local;
  if (part < 0.5) {
    local = r * (position.x * w) + up * (position.y * h) + vec3(0.0, bob, 0.0);
    vUv = vec2(0.5 + position.x * side, 0.5 + position.y);
  } else if (part < 1.5) {
    float t = position.y + 0.5;
    float across = position.x * 2.0 * mix(lampHalf, 0.5 * w, t);
    local = r * across + mix(foot, up * (-0.5 * h) + vec3(0.0, bob, 0.0), t);
    vUv = vec2(across, t);
  } else {
    local = r * (position.x * lampHalf * 3.2) + foot + vec3(0.0, position.y * 2.6, 0.0);
    vUv = position.xy * 2.0;
  }
  vec3 p = sc_place(aPos, local);
  vP = p;

  float k = 0.0;
  if (aLook.z > 0.5) {
    float cycle = fract(uLoop * aLook.z + ph);
    float wipe = 1.1 * aLook.z / SC_LOOP_SECONDS;
    k = cycle < 0.5 ? 1.0 - clamp(cycle / wipe, 0.0, 1.0) : clamp((cycle - 0.5) / wipe, 0.0, 1.0);
  }
  vRectA = aRectA;
  vRectB = aRectB;
  vLook = vec4(aLook.x, aLook.y, k, aLook.w);
  vDim = vec4(w, h, floor(ph * 4096.0), part);
  vFit = vec4(aFit, side > 0.0 ? 1.0 : 0.82, lampHalf);
  vNormal = n;
  gl_Position = sc_project(p);
}
`,He=et+Vt+`
uniform sampler2D uAtlas;
varying vec2 vUv;
varying vec3 vP;
flat varying vec4 vRectA;
flat varying vec4 vRectB;
flat varying vec4 vLook;
flat varying vec4 vDim;
flat varying vec4 vFit;
flat varying vec3 vNormal;

void main() {
  float part = vDim.w;
  float seed = vDim.z;
  vec3 view = vec3(0.0, cameraPosition.y, 0.0) - vP;
  float dist = length(view);
  vec3 inkA = sc_neon(vLook.x), inkB = sc_neon(vLook.y);

  // Every derivative is taken here, before anything branches.
  vec2 uv = vUv;
  vec2 m = uv * vDim.xy;
  vec2 fwm = max(fwidth(m), vec2(1e-5));
  vec2 cuv = (uv - 0.5) * vFit.xy + 0.5;
  vec2 gx = dFdx(cuv) * vRectA.zw, gy = dFdy(cuv) * vRectA.zw;

  float flick = 1.0 - uMotion * (0.07 * sc_noise(vec2(uTime * 9.0, seed))
    + 0.3 * step(0.972, sc_hash21(vec2(seed + 5.0, floor(uTime * 12.0)))));
  float graze = smoothstep(0.04, 0.32, abs(dot(view / max(dist, 1e-3), vNormal)));
  // Flying through a panel should be a wash of light, not a white-out.
  float near = mix(0.14, 1.0, smoothstep(3.0, 44.0, dist));

  vec3 col;
  if (part < 0.5) {
    // ---- glitch: now and then a band of the image slips sideways
    float tq = floor(uTime * 6.0);
    float glitch = step(0.94, sc_hash21(vec2(seed, tq))) * uMotion;
    float bandY = sc_hash21(vec2(seed + 11.0, tq));
    float bandH = 0.03 + 0.1 * sc_hash21(vec2(seed + 23.0, tq));
    float inBand = glitch * (1.0 - smoothstep(bandH * 0.8, bandH, abs(uv.y - bandY)));
    cuv.x += (sc_hash21(vec2(seed + 37.0, tq)) - 0.5) * 0.3 * inBand;

    // ---- wipe between the two ads
    float style = vLook.w;
    float wc = style < 0.5 ? uv.x : style < 1.5 ? 1.0 - uv.y : style < 2.5 ? 0.5 * (uv.x + uv.y) : abs(uv.x - 0.5) * 2.0;
    float kk = vLook.z * 1.3 - 0.15;
    float showB = step(wc, kk);
    float wipeEdge = exp(-abs(wc - kk) * 38.0);
    vec4 rect = mix(vRectA, vRectB, showB);
    cuv.x += wipeEdge * 0.06 * (sc_hash21(vec2(floor(uv.y * 48.0), tq)) - 0.5);

    // ---- the ad, sampled twice for a red/cyan fringe that grows towards the edges
    vec2 off = abs(uv - 0.5) * 2.0;
    float fr = 0.0012 + 0.003 * pow(max(off.x, off.y), 3.0) + 0.03 * inBand + 0.02 * wipeEdge;
    vec2 ua = cuv + vec2(fr, 0.0), ub = cuv - vec2(fr, 0.0);
    float ma = step(0.0, ua.x) * step(ua.x, 1.0) * step(0.0, ua.y) * step(ua.y, 1.0);
    float mb = step(0.0, ub.x) * step(ub.x, 1.0) * step(0.0, ub.y) * step(ub.y, 1.0);
    vec3 ta = textureGrad(uAtlas, rect.xy + clamp(ua, 0.0, 1.0) * rect.zw, gx, gy).rgb * ma;
    vec3 tb = textureGrad(uAtlas, rect.xy + clamp(ub, 0.0, 1.0) * rect.zw, gx, gy).rgb * mb;
    vec3 ca = holo_ink(ta, inkA, inkB), cb = holo_ink(tb, inkA, inkB);
    vec3 img = vec3(ca.r, 0.5 * (ca.g + cb.g), cb.b);

    // ---- raster lines in panel space, box-filtered so they melt into their average far away
    float period = vDim.y / clamp(floor(vDim.y / 0.42), 24.0, 110.0);
    float scan = sc_pulse((m.y + uTime * 0.35) / period, 0.62, fwm.y / period);
    // Gone by the time a line is two pixels: the box filter alone still beats against the pixel grid there.
    scan = mix(0.62, scan, 1.0 - smoothstep(0.22, 0.5, fwm.y / period));
    float scanK = mix(0.42, 1.2, scan);
    // ---- a soft bar of brightness rolling up the image
    float roll = fract(uv.y * 0.7 - uTime * 0.09 + seed * 0.37);
    float bar = smoothstep(0.0, 0.05, roll) * (1.0 - smoothstep(0.05, 0.3, roll));

    // ---- frame, corner brackets, and the fade to nothing at the quad's edge
    float ex = min(m.x, vDim.x - m.x), ey = min(m.y, vDim.y - m.y);
    float e = min(ex, ey);
    float fe = max(fwm.x, fwm.y);
    float inset = clamp(0.022 * min(vDim.x, vDim.y), 0.4, 1.2);
    float lw = inset * 0.15;
    float frame = sc_line(e - inset, lw, fe);
    float reach = 0.17 * min(vDim.x, vDim.y);
    float corner = 1.0 - smoothstep(reach, reach + fe, max(ex, ey));
    float bracket = sc_line(e - inset, lw * 3.2, fe) * corner;
    float inside = smoothstep(inset - fe, inset + fe, e);
    float halo = exp(-abs(e - inset) / (inset * 0.8)) * 0.1;
    float edgeFade = smoothstep(0.0, inset * 0.6, e);

    // Far away a panel is only a few pixels: lift it so it still reads as a card of coloured light.
    float far = smoothstep(150.0, 1500.0, dist);
    vec3 veil = inkA * (0.03 + 0.035 * uv.y) * (1.0 + 4.0 * far);
    vec3 body = (img * 3.1 * (1.0 + 0.45 * bar + 0.7 * far) + veil * (1.0 + 2.5 * bar)) * scanK;
    body += (inkA + inkB + 0.6) * wipeEdge * 0.9;
    vec3 trim = (inkA * (frame * 1.7 + bracket * 2.4 + halo) + bracket * 0.7) * (1.0 + 0.4 * uBeat.x);
    col = (body * inside + trim) * edgeFade * vFit.z;
  } else if (part < 1.5) {
    // ---- the fan of light from the projector: brightest at the lamp, gone at the image
    // Clamped: under MSAA a varying can be extrapolated past the quad, and pow of a negative is NaN.
    float t = clamp(uv.y, 0.0, 1.0);
    float halfW = mix(vFit.w, 0.5 * vDim.x, t);
    float ax = abs(uv.x) / halfW;
    float across = 1.0 - smoothstep(0.35, 1.0, ax);
    float streak = 0.55 + 0.45 * sc_noise(vec2(uv.x / halfW * 9.0 + seed, uTime * 0.7));
    float fall = (0.06 + 0.6 * pow(1.0 - t, 2.2)) * smoothstep(0.0, 0.04, t) * (1.0 - smoothstep(0.85, 1.0, t));
    col = inkA * (across * streak * fall * 0.55);
  } else {
    // ---- the lamp: a slim bar with a white-hot middle
    float bar = exp(-abs(uv.y) * 7.0) * (1.0 - smoothstep(0.5, 0.62, abs(uv.x)));
    float hot = exp(-length(uv * vec2(2.4, 5.0)) * 3.2);
    float glow = exp(-length(uv * vec2(1.0, 2.0)) * 3.0) * 0.35 * (1.0 - smoothstep(0.6, 1.0, length(uv)));
    col = inkA * (bar * 2.2 + glow) + vec3(0.9, 0.97, 1.0) * hot * 5.0 * (1.0 + 0.3 * uBeat.x);
    near = 1.0;
  }
  col *= flick * graze * near * uGlow * (1.0 - sc_fogAmount(vP));
  gl_FragColor = vec4(col, 1.0);
}
`,qe=et+Rt+`
attribute vec3 aBary;
attribute vec3 aAnchor;
attribute vec4 aSpin;   // spin laps, phase, tilt, precession laps
attribute vec4 aLook;   // palette index, brightness, kind, quantised seed
attribute vec4 aStyle;  // line half-width (m), face fill, radius, bob weight
varying vec3 vBary;
varying vec3 vP;
varying vec3 vLocal;
varying float vMpp;
flat varying vec4 vLook;
flat varying vec4 vStyle;

vec3 holo_rotY(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(c * p.x + s * p.z, p.y, c * p.z - s * p.x); }
vec3 holo_rotX(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z); }

void main() {
  float kind = aLook.z;
  float ph = aSpin.y;
  vec3 anchor = aAnchor;
  anchor.y += aStyle.w * 1.6 * sin(SC_TAU * fract(uLoop * 512.0 + ph)) * uMotion;
  vec3 p;
  if (kind > 0.5 && kind < 1.5) {
    vec3 centre = sc_place(anchor, vec3(0.0));
    p = sc_sprite(centre, position.xy, position.z * sc_farFade(sc_wrap(anchor.xz)));
    vLocal = vec3(position.xy, 0.0);
  } else {
    vec3 q = holo_rotY(position, SC_TAU * fract(uLoop * aSpin.x + ph));
    q = holo_rotX(q, aSpin.z);
    q = holo_rotY(q, SC_TAU * fract(uLoop * aSpin.w + ph * 1.7));
    vLocal = q;
    p = sc_place(anchor, q);
  }
  vP = p;
  vBary = aBary;
  vLook = aLook;
  vStyle = aStyle;
  gl_Position = sc_project(p);
  vMpp = 2.0 * max(gl_Position.w, 0.1) / (uResolution.y * projectionMatrix[1][1]);
}
`,Ge=et+`
varying vec3 vBary;
varying vec3 vP;
varying vec3 vLocal;
varying float vMpp;
flat varying vec4 vLook;
flat varying vec4 vStyle;

void main() {
  float kind = vLook.z;
  float seed = vLook.w;
  float radius = vStyle.z;
  vec3 ink = sc_neon(vLook.x);
  vec3 fwb = fwidth(vBary);
  float fwy = max(fwidth(vP.y), 1e-5);
  float flick = 1.0 - uMotion * 0.1 * sc_noise(vec2(uTime * 7.0, seed));
  vec3 col;
  if (kind < 0.5) {
    // Distance to the nearest drawn edge, in pixels.
    vec3 px = vBary / max(fwb, vec3(1e-6));
    float dpx = min(px.x, min(px.y, px.z));
    float wpx = vStyle.x / max(vMpp, 1e-4);
    float edge = sc_line(dpx, wpx, 1.0);
    float halo = exp(-dpx / (wpx * 2.5 + 2.0)) * 0.2;
    // A plane of light sweeping up through the solid.
    float sweepY = mix(-1.25, 1.25, fract(uTime * 0.11 + seed * 0.173)) * radius;
    float sweep = exp(-abs(vLocal.y - sweepY) / (0.06 * radius));
    // Faces carry a little light, cut by raster lines.
    float period = max(0.9, radius * 0.045);
    float raster = sc_pulse(vP.y / period, 0.5, fwy / period);
    float face = vStyle.y * (0.25 + 0.75 * raster) * 0.42;
    col = ink * (edge * 2.8 + halo + face) * (1.0 + 2.2 * sweep) + vec3(0.8, 0.93, 1.0) * edge * (0.6 + 2.0 * sweep);
    col *= vLook.y * (1.0 + 0.25 * uBeat.x);
  } else if (kind < 1.5) {
    float r = length(vLocal.xy);
    float g = max(1.0 - r, 0.0);
    col = ink * (g * g * 0.11 + pow(g, 6.0) * 0.25) * (0.8 + 0.4 * uBeat.x);
  } else {
    // The projector cone: x is 0 at the plaza floor and 1 at the solid, y runs round it.
    float t = clamp(vBary.x, 0.0, 1.0);
    float streak = 0.5 + 0.5 * sc_noise(vec2(vBary.y * 60.0 + seed, uTime * 0.6 - t * 3.0));
    col = ink * streak * (0.07 + 0.5 * pow(1.0 - t, 3.0)) * (1.0 - smoothstep(0.8, 1.0, t)) * 0.6;
  }
  col *= flick * uGlow * (1.0 - sc_fogAmount(vP));
  gl_FragColor = vec4(col, 1.0);
}
`,Xe=et+Rt+`
attribute vec3 aPos;
attribute vec4 aExt;    // half-extent x, half-extent z, band height, seed
attribute vec4 aLook;   // ink A, ink B, strip repeats round the ring, laps per loop
attribute vec4 aRect;
varying vec3 vP;
varying vec3 vBand;     // strip coordinate (in strips), metres round the ring, 0..1 up the band (-0.5..1.5 over the quad)
flat varying vec4 vRect;
flat varying vec4 vLook;   // ink A, ink B, quantised seed, band height
flat varying vec3 vNormal;

void main() {
  float side = position.x, t = position.y;
  float w = aExt.x, d = aExt.y, h = aExt.z;
  // Walk the ring so that the text runs left to right for a viewer outside it.
  vec2 xz;
  vec2 nrm;
  float s0;
  float len;
  if (side < 0.5) { xz = vec2(mix(w, -w, t), -d); nrm = vec2(0.0, -1.0); s0 = 0.0; len = 2.0 * w; }
  else if (side < 1.5) { xz = vec2(-w, mix(-d, d, t)); nrm = vec2(-1.0, 0.0); s0 = 2.0 * w; len = 2.0 * d; }
  else if (side < 2.5) { xz = vec2(mix(-w, w, t), d); nrm = vec2(0.0, 1.0); s0 = 2.0 * w + 2.0 * d; len = 2.0 * w; }
  else { xz = vec2(w, mix(d, -d, t)); nrm = vec2(1.0, 0.0); s0 = 4.0 * w + 2.0 * d; len = 2.0 * d; }
  float perimeter = 4.0 * (w + d);
  float metres = s0 + t * len;
  // Whole laps per loop: the scroll closes exactly when time wraps (architecture.md 4.3).
  float scroll = fract(uLoop * aLook.w + aExt.w);
  vec3 p = sc_place(aPos, vec3(xz.x, (position.z - 0.5) * 2.0 * h, xz.y));
  vP = p;
  vBand = vec3((metres / perimeter + scroll) * aLook.z, metres, position.z * 2.0 - 0.5);
  vRect = aRect;
  vLook = vec4(aLook.x, aLook.y, floor(aExt.w * 4096.0), h);
  vNormal = vec3(nrm.x, 0.0, nrm.y);
  gl_Position = sc_project(p);
}
`,Ve=et+Vt+`
uniform sampler2D uAtlas;
varying vec3 vP;
varying vec3 vBand;
flat varying vec4 vRect;
flat varying vec4 vLook;
flat varying vec3 vNormal;

void main() {
  float h = vLook.w;
  float seed = vLook.z;
  vec3 inkA = sc_neon(vLook.x), inkB = sc_neon(vLook.y);
  vec2 metres = vec2(vBand.y, vBand.z * h);
  vec2 fwm = max(fwidth(metres), vec2(1e-5));
  float fe = max(fwm.x, fwm.y);
  // The text fills the middle of the band; rules run along its top and bottom.
  float tv = (vBand.z - 0.14) / 0.72;
  vec2 tuv = vec2(vBand.x, tv * vRect.w);
  vec2 gx = dFdx(tuv), gy = dFdy(tuv);
  float inText = step(0.0, tv) * step(tv, 1.0);
  vec3 t = textureGrad(uAtlas, vec2(vBand.x, vRect.y + clamp(tv, 0.0, 1.0) * vRect.w), gx, gy).rgb * inText;
  // LED dots, fading to their average once they are too small to resolve.
  float pitch = h / 26.0;
  vec2 cellUv = fract(metres / pitch) - 0.5;
  float dotMask = 1.0 - smoothstep(0.2, 0.47, length(cellUv));
  float led = mix(1.0, dotMask * 2.3, sc_detail(pitch, fe));
  float ey = min(vBand.z, 1.0 - vBand.z) * h;   // metres inside the band; negative in the halo
  float rule = sc_line(ey - 0.07 * h, 0.012 * h, fwm.y);
  float edgeFade = smoothstep(0.0, 0.03 * h, ey);
  float halo = exp(min(ey, 0.0) / (0.2 * h)) * smoothstep(-0.5 * h, -0.25 * h, ey) * (1.0 - edgeFade);
  float flick = 1.0 - uMotion * 0.08 * sc_noise(vec2(uTime * 8.0, seed));
  vec3 view = vec3(0.0, cameraPosition.y, 0.0) - vP;
  float graze = smoothstep(0.03, 0.25, abs(dot(normalize(view), vNormal)));
  // The band sits in front of lit megatower facades, so its text is pushed towards white-hot.
  vec3 lit = holo_ink(t, inkA, inkB);
  lit = lit * 3.4 + sc_luma(lit) * vec3(1.6);
  vec3 col = (lit * led + inkA * (0.1 + rule * 2.6)) * edgeFade + inkA * halo * 0.45;
  col *= (0.85 + 0.35 * uBeat.x) * flick * graze * uGlow * (1.0 - sc_fogAmount(vP));
  gl_FragColor = vec4(col, 1.0);
}
`,ut={edges:0,glow:1,cone:2},qt=["icosphere","torus","globe","pyramid","rings","gyro"];class Ye{position=[];bary=[];anchor=[];spin=[];look=[];style=[];site=[0,0,0];seed=0;radius=1;part={spin:[0,0,0,0],color:0,gain:1,kind:0,line:.1,fill:0,bob:1};begin(o,i,e){this.site=o,this.seed=i,this.radius=e}use(o){this.part={...this.part,...o}}vertex(o,i){const e=this.part;this.position.push(o[0],o[1],o[2]),this.bary.push(i[0],i[1],i[2]),this.anchor.push(this.site[0],this.site[1],this.site[2]),this.spin.push(e.spin[0],e.spin[1],e.spin[2],e.spin[3]),this.look.push(e.color,e.gain,e.kind,this.seed),this.style.push(e.line,e.fill,this.radius,e.bob)}tri(o,i,e,a=!0,l=!0,n=!0){const s=a?0:1,r=l?0:1,c=n?0:1;this.vertex(o,[1,r,c]),this.vertex(i,[s,1,c]),this.vertex(e,[s,r,1])}quad(o,i,e,a,l=!0,n=!0,s=!0,r=!0){this.tri(o,i,e,n,!1,l),this.tri(o,e,a,s,r,!1)}raw(o,i,e,a,l,n){this.vertex(o,a),this.vertex(i,l),this.vertex(e,n)}}const R=(t,o)=>[t[0]*o,t[1]*o,t[2]*o],Yt=t=>R(t,1/Math.hypot(t[0],t[1],t[2])),yt=(t,o)=>Yt([t[0]+o[0],t[1]+o[1],t[2]+o[2]]);function Ue(){const t=(1+Math.sqrt(5))/2;return{verts:[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]].map(Yt),faces:[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]]}}function xt(t,o,i){const{verts:e,faces:a}=Ue();for(const[l,n,s]of a){const r=e[l],c=e[n],f=e[s];if(!i){t.tri(R(r,o),R(c,o),R(f,o));continue}const d=yt(r,c),p=yt(c,f),k=yt(f,r);t.tri(R(r,o),R(d,o),R(k,o)),t.tri(R(c,o),R(p,o),R(d,o)),t.tri(R(f,o),R(k,o),R(p,o)),t.tri(R(d,o),R(p,o),R(k,o))}}function St(t,o,i,e=[0,0,0]){const a=(n,s,r)=>[e[0]+n,e[1]+s,e[2]+r],l=[a(o,0,0),a(0,0,o),a(-o,0,0),a(0,0,-o)];for(let n=0;n<4;n++){const s=l[n],r=l[(n+1)%4];t.tri(a(0,i,0),s,r),t.tri(a(0,-i,0),r,s)}}function Ke(t,o,i,e,a){const l=(n,s)=>{const r=n/e*Math.PI*2,c=s/a*Math.PI*2,f=o+i*Math.cos(c);return[f*Math.cos(r),i*Math.sin(c),f*Math.sin(r)]};for(let n=0;n<e;n++)for(let s=0;s<a;s++)t.quad(l(n,s),l(n+1,s),l(n+1,s+1),l(n,s+1))}function je(t,o,i,e){const a=(l,n)=>{const s=l/i*Math.PI*2,r=n/e*Math.PI;return[o*Math.sin(r)*Math.cos(s),o*Math.cos(r),o*Math.sin(r)*Math.sin(s)]};for(let l=0;l<i;l++)for(let n=0;n<e;n++)n===0?t.tri(a(l,0),a(l+1,1),a(l,1)):n===e-1?t.tri(a(l,n),a(l+1,n),a(l,e)):t.quad(a(l,n),a(l+1,n),a(l+1,n+1),a(l,n+1))}function vt(t,o,i,e,a,l){const n=(s,r)=>{const c=s/a*Math.PI*2;return[r*Math.cos(c),e,r*Math.sin(c)]};for(let s=0;s<a;s++)t.quad(n(s,o),n(s+1,o),n(s+1,i),n(s,i),!0,(s+1)%l===0,!0,s%l===0)}function $e(t,o,i,e,a){const l=(n,s)=>{const r=n/e*Math.PI*2;return[o*Math.cos(r),s,o*Math.sin(r)]};for(let n=0;n<e;n++)t.quad(l(n,-i),l(n+1,-i),l(n+1,i),l(n,i),!0,(n+1)%a===0,!0,n%a===0)}function dt(t,o,i,e,a,l,n){const s=(r,c,f)=>{const d=r===0||r===3?-1:1,p=r<2?-1:1,k=o*(1-c);return[d*k,i+(e-i)*c+f,p*k]};for(let r=0;r<4;r++){const c=(r+1)%4;for(let f=0;f<a;f++){const d=f===a-1;if(d!==n)continue;const p=f/a,k=(f+1)/a,S=d?l:0;d?t.tri(s(r,p,S),s(c,p,S),s(r,1,S)):t.quad(s(r,p,S),s(c,p,S),s(c,k,S),s(r,k,S))}}n||t.quad(s(0,0,0),s(1,0,0),s(2,0,0),s(3,0,0))}function W(t,o){return o*Math.max(1,Math.round(4096/t))}function Je(t,o,i,e,a,l,n){const s=n&1?1:-1,r=Math.max(.12,i*.006),c={kind:ut.edges,line:r,bob:1,gain:1};switch(o){case"icosphere":t.use({...c,color:e,fill:.05,spin:[W(46,s),l,.35,W(120,-s)]}),xt(t,i*.96,!0),t.use({...c,color:a,fill:.16,gain:1.15,spin:[W(17,-s),l,.9,W(40,s)]}),xt(t,i*.4,!1);break;case"torus":t.use({...c,color:e,fill:.045,spin:[W(30,s),l,1.05,W(75,s)]}),Ke(t,i*.7,i*.27,30,12),t.use({...c,color:a,fill:.2,gain:1.15,spin:[W(12,-s),l,.6,W(31,-s)]}),St(t,i*.2,i*.3);break;case"globe":t.use({...c,color:e,fill:.04,spin:[W(50,s),l,.41,0]}),je(t,i*.86,24,12),t.use({...c,color:a,fill:.12,gain:1.2,spin:[W(21,-s),l,.5,W(160,s)]}),vt(t,i*1.08,i*1.2,0,60,5),St(t,i*.07,i*.07,[i*1.14,0,0]);break;case"pyramid":t.use({...c,color:e,fill:.06,spin:[W(38,s),l,0,0]}),dt(t,i*.82,-i*.5,i*.82,5,i*.09,!1),t.use({...c,color:7,fill:.3,gain:1.1,spin:[W(38,s),l,0,0]}),dt(t,i*.82,-i*.5,i*.82,5,i*.09,!0),t.use({...c,color:a,fill:.08,spin:[W(26,-s),l,0,0]}),dt(t,i*.5,-i*.6,-i*1,3,0,!1),dt(t,i*.5,-i*.6,-i*1,3,0,!0);break;case"rings":{for(let d=0;d<7;d++){const p=(-.84+1.68*d/6)*i,k=Math.sqrt(Math.max(i*i-p*p,0)),S=d%2===0?s:-s;t.use({...c,color:d%2===0?e:a,fill:.22,spin:[W(24+5*d,S),l+d*.13,0,0]}),vt(t,k*.8,k,p,40,4)}t.use({...c,color:7,fill:.3,spin:[W(9,s),l,0,0]}),St(t,i*.12,i*.9);break}case"gyro":{const f=[[1,1.5708,36,90],[.8,1,22,47],[.6,.55,14,29]];for(let d=0;d<f.length;d++){const[p,k,S,A]=f[d],P=d%2===0?s:-s;t.use({...c,color:d===1?a:e,fill:.4,gain:1.3,spin:[W(S,P),l+d*.21,k,W(A,-P)]}),$e(t,i*p,i*.085,48,4)}t.use({...c,color:a,fill:.2,gain:1.2,spin:[W(10,s),l,.7,W(23,s)]}),xt(t,i*.26,!1);break}}}function Ze(t,o,i,e){const a=o.w;t.use({kind:ut.glow,color:i,gain:1,fill:0,line:0,bob:1,spin:[0,0,0,0]});const l=a*1.9;t.raw([-1,-1,l],[1,-1,l],[1,1,l],[-1,-1,0],[1,-1,0],[1,1,0]),t.raw([-1,-1,l],[1,1,l],[-1,1,l],[-1,-1,0],[1,1,0],[-1,1,0]);const n=24,s=.6-o.y,r=-a*.3,c=(f,d,p)=>{const k=f/n*Math.PI*2;return[d*Math.cos(k),p,d*Math.sin(k)]};t.use({kind:ut.cone,color:i,gain:1,fill:0,line:0,bob:0,spin:[0,0,0,0]});for(let f=0;f<n;f++){const d=f/n,p=(f+1)/n,k=c(f,a*.1,s),S=c(f+1,a*.1,s),A=c(f+1,a*.78,r),P=c(f,a*.78,r);t.raw(k,S,A,[0,d,0],[0,p,0],[1,p,0]),t.raw(k,A,P,[0,d,0],[1,p,0],[1,d,0])}t.use({kind:ut.edges,color:i,gain:1.3,fill:.5,line:.12,bob:0,spin:[W(40,1),e,0,0]}),vt(t,a*.42,a*.5,s,48,4),vt(t,a*.1,a*.14,s,24,24)}function Qe(t){return qt[t%qt.length]}function ge(t){const o=new Ye,i=[];for(let e=0;e<t.length;e++){const a=t[e],l=Lt(e,Math.floor(a.seed*65536)),n=Qe(e);i.push(n);const s=Et(a.color,(l>>>4)%3);o.begin([a.x,a.y,a.z],Math.floor(a.seed*4096),a.w),Je(o,n,a.w,a.color,s,a.seed,l),Ze(o,a,a.color,a.seed)}return{vertexCount:o.position.length/3,position:new Float32Array(o.position),bary:new Float32Array(o.bary),anchor:new Float32Array(o.anchor),spin:new Float32Array(o.spin),look:new Float32Array(o.look),style:new Float32Array(o.style),shapes:i}}function t0(){const t=[],o=[];for(let e=0;e<3;e++){t.push(-.5,-.5,e,.5,-.5,e,.5,.5,e,-.5,.5,e);const a=e*4;o.push(a,a+1,a+2,a,a+2,a+3)}const i=new Xt;return i.setAttribute("position",new Y(new Float32Array(t),3)),i.setIndex(o),i}function e0(){const t=[],o=[];for(let e=0;e<4;e++){t.push(e,0,0,e,1,0,e,1,1,e,0,1);const a=e*4;o.push(a,a+1,a+2,a,a+2,a+3)}const i=new Xt;return i.setAttribute("position",new Y(new Float32Array(t),3)),i.setIndex(o),i}function i0(){try{return new URLSearchParams(location.search).get("holoAtlas")}catch{return null}}function o0(t,o,i,e){const a=document.createElement("div");a.style.cssText="position:fixed;inset:0;z-index:99999;background:#05030c;overflow:hidden";const l=t==="raw"?o:i;t==="top"||t==="bottom"?l.style.cssText=`position:absolute;left:0;width:100vw;height:100vw;${t==="top"?"top:0":"bottom:0"}`:l.style.cssText="position:absolute;left:50%;top:0;height:100vh;width:100vh;transform:translateX(-50%)";const n=document.createElement("div");return n.textContent=e,n.style.cssText="position:absolute;right:8px;bottom:6px;font:12px ui-monospace,monospace;color:#9fe;background:#000a;padding:2px 6px",a.append(l,n),document.body.append(a),a}function n0(){let t=null;return{id:"holograms",init(o){const{plan:i,uniforms:e,scene:a,renderer:l,quality:n}=o,s=[],r=[],c=ne(),f=performance.now(),d=document.createElement("canvas");ze(d,c,o.seed);const p=performance.now()-f;console.info(`holograms: ad atlas drawn in ${p.toFixed(0)} ms`);const k=new jt(d);k.colorSpace=$t,k.wrapS=Jt,k.wrapT=Zt,k.generateMipmaps=!0,k.minFilter=Qt,k.magFilter=gt,k.anisotropy=l.capabilities.getMaxAnisotropy(),s.push(k);const S=(x,B,Ut)=>{const Pt=new ee({vertexShader:B,fragmentShader:Ut,uniforms:{...e,uAtlas:{value:k}},transparent:!0,blending:oe,depthTest:!0,depthWrite:!1,side:ie}),ot=new ae(x,Pt);ot.frustumCulled=!1,ot.matrixAutoUpdate=!1,ot.renderOrder=le.holograms,a.add(ot),r.push(ot),s.push(x,Pt)},A=Oe(i.sites,c,n.density);if(A.count>0){const x=t0();x.setAttribute("aPos",new H(A.pos,3)),x.setAttribute("aSize",new H(A.size,4)),x.setAttribute("aLook",new H(A.look,4)),x.setAttribute("aFit",new H(A.fit,2)),x.setAttribute("aRectA",new H(A.rectA,4)),x.setAttribute("aRectB",new H(A.rectB,4)),x.instanceCount=A.count,S(x,De,He)}const P=Fe(i.sites,n.density);if(P.length>0){const x=ge(P),B=new te;B.setAttribute("position",new Y(x.position,3)),B.setAttribute("aBary",new Y(x.bary,3)),B.setAttribute("aAnchor",new Y(x.anchor,3)),B.setAttribute("aSpin",new Y(x.spin,4)),B.setAttribute("aLook",new Y(x.look,4)),B.setAttribute("aStyle",new Y(x.style,4)),S(B,qe,Ge)}const I=Be(i.sites,c,n.density);if(I.count>0){const x=e0();x.setAttribute("aPos",new H(I.pos,3)),x.setAttribute("aExt",new H(I.ext,4)),x.setAttribute("aLook",new H(I.look,4)),x.setAttribute("aRect",new H(I.rect,4)),x.instanceCount=I.count,S(x,Xe,Ve)}let O=null;const it=i0();if(it!==null&&it!=="0"){const x=`ad atlas ${d.width} x ${d.height}, drawn in ${p.toFixed(0)} ms; ${A.count} panels, ${P.length} solids, ${I.count} tickers`;O=o0(it,d,Pe(d,c),x)}t=()=>{for(const x of r)a.remove(x);for(const x of s)x.dispose();O?.remove()}},update(o){},dispose(){t?.(),t=null}}}export{n0 as createLayer};
