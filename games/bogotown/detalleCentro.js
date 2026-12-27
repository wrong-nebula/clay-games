import{rasgosChapinero as f2}from"./fichasChapinero.js";const{min:F,max:U,floor:$,round:Y,PI:O}=Math,t2=u=>{const c=parseInt(u.slice(1),16);return(.3*(c>>16)+.59*(c>>8&255)+.11*(c&255))/255};export function estiloFachada(u,c){const[,d,C,j,,,,,,,g]=u;return!["casa","bloque","torre"].includes(d)||g!==""&&g!=="ladrillo"?"":C>9?g==="ladrillo"?"pilares":j<=1?"losas":"":g==="ladrillo"?"ladrillo":C<=3&&j!==2&&j!==6&&c<.55?"republicana":"moderna"}export function vestirFachada(u,c,d,C){const{estilo:j,nb:g,ancho:E,y0:p,yTop:I,color:n,piso:X,r:J,tono:b}=C,{n:V}=u,{L:r}=c;if(!j||r<2.5)return;const h=t2(n)>.72?b(n,.86):"#e6e0d1",R=I-p,D=[];for(let P=d.base+d.pb;P<I-1;P+=d.paso)P>=p-.01&&D.push(P);if(j==="pilares"){const P=J<.5?2:3,w=b(n,.93);for(let S=0;S<=g;S+=P){const N=F(r-.24,U(.24,S*E));c.caja(N-.24,N+.24,p,R,.26,"solid",w,b(n,.72),V===2)}c.caja(-.05,r+.05,I-.42,.42,.36,"solid",b(n,1.08),b(n,.8),!0,V===2),V===2&&c.caja(0,r,p-.12,.3,.32,"solid","#cfc7b6","#a9a192",!0,!0);return}if(j==="losas"){for(const[P,w]of D.entries())(V===2||P%2===0)&&c.caja(0,r,w-.14,.2,.2,"cement",h,b(h,.8),V===2);V===2&&c.caja(-.05,r+.05,I-.3,.3,.42,"cement",h,b(h,.8),!0,!0);return}if(V<2)return;if(j==="republicana"){const P=I-.62;for(let S=0;S<=g;S+=g>5?2:1){const N=F(r-.17,U(.17,S*E));c.caja(N-.15,N+.15,p,P-p,.08,"solid",h,b(h,.78),!1),c.caja(N-.21,N+.21,P-.2,.2,.13,"solid",h,b(h,.78))}for(const S of D)c.caja(0,r,S-.1,.16,.12,"solid",h,b(h,.8));c.caja(-.06,r+.06,P,.16,.16,"solid",h,b(h,.8),!1),c.caja(-.12,r+.12,P+.32,.16,.38,"solid",h,b(h,.8),!0,!0);const w=U(.42,r/40);for(let S=.1;S<r-.2;S+=w)c.caja(S,S+.18,P+.16,.16,.28,"solid",h,b(h,.7),!1);return}if(j==="ladrillo"){const P=b(n,.78);for(const w of D){c.caja(0,r,w-.13,.24,.05,"solid",P,P);for(let S=.4;S<r&&r<34;S+=.8)c.franja(S,S+.03,w-.13,.24,"solid",b(n,.55),.055)}for(const w of[.2,r-.2])c.caja(w-.2,w+.2,p,R-.1,.14,"solid",b(n,.94),b(n,.7));c.caja(-.04,r+.04,I-.02,.12,.2,"cement","#c9c3b5","#a49e91",!0,!0);return}for(const P of D)c.caja(0,r,P-.08,.13,.28,"cement",h,b(h,.78),!0,!0);const t=J*7%1<.5,s=F(.7,r*.09),G=J*13%1<.5?"#8d4f38":b(n,.62);c.caja(t?0:r-s,t?s:r,p,R,.34,"solid",G,b(G,.75)),c.caja(-.05,r+.05,I-.1,.14,.36,"cement",h,b(h,.78),!0,!0)}export function instalaciones(u,c,d,{y0:C,yTop:j,r:g,suelo:E,inicio:p,ancho:I,uso:n,color:X,tono:J,muro:b}){if(u.n<2||c.L<4)return;const V=g<.5?.12:c.L-.22,r=E(V),h=J(X,.84);c.caja(V,V+.08,r+.1,j-r-.5,.13,"steel",h,J(h,.7),!1);for(let R=r+2.2;R<j-1;R+=2.9)c.caja(V-.03,V+.13,R,.05,.15,"steel","#77756e",void 0,!1);if(p>=0&&b){const R=(p+1)*I-.2;if(R+.95<c.L){const D=E(R+.4);c.caja(R,R+.42,D+.75,.5,.17,"solid","#c9c4b2","#98937f"),c.caja(R+.03,R+.37,D+1.4,.4,.14,"steel","#8d9290","#5f6462")}}if(n===2||n===3)for(let R=0,D=C+d.paso*.12;D<j-1.2;R++,D+=d.paso){if(g*(R+3)*17%1>.2)continue;const t=.5+g*(R+5)*29%1*(c.L-1.9);c.caja(t,t+.85,D,.6,.42,"solid","#dcdad2","#aaa89f",!0,!0),c.franja(t+.08,t+.56,D+.07,.46,"steel","#5d6262",.43)}}export function azotea(u,c,d,{pisos:C,uso:j,or:g,dentro:E,azar:p}){if(u.n<2)return;const I=(V,r,h,R)=>[[-h,-R],[h,-R],[h,R],[-h,R]].every(([D,t])=>E(c,V+D,r+t)),n=(V,r,h,R,D,t,s,G=s)=>{const P=[[V-h,r-R],[V+h,r-R],[V+h,r+R],[V-h,r+R]];for(let w=0;w<4;w++){const S=u.borde(P[w],P[(w+1)%4]);S.franja(0,S.L,d,D,t,s)}u.piso(P,d+D,t,G)},X=(V,r,h)=>{for(let R=0;R<4;R++){const D=g[0]+(p(V,R)-.5)*15,t=g[1]+(p(V+20,R)-.5)*15;if(Math.hypot(D-g[0],t-g[1])>3.6&&I(D,t,r+.4,h+.4))return[D,t]}};if(j===2||j===3||C>9)for(let V=0;V<(C>9?4:2);V++){const r=X(100+V,.75,.5);r&&(n(...r,.75,.5,1.05,"solid","#b9bab4","#8c8e89"),u.piso([[r[0]-.4,r[1]-.4],[r[0]+.4,r[1]-.4],[r[0]+.4,r[1]+.4],[r[0]-.4,r[1]+.4]],d+1.07,"solid","#3b4041"))}else if(C<=5){const V=X(130,1.4,1.1);V&&n(...V,1.4,1.1,2.1,"solid","#c4b8a4","#8b9290")}const J=X(150,.7,.7);J&&p(160,0)<.5&&n(...J,.7,.7,.4,"glass","#5b6c74");const b=X(170,.2,.2);if(b){const V=u.borde([b[0]-.5,b[1]],[b[0]+.5,b[1]]);V.franja(.48,.52,d,2.4,"steel","#6f7472");for(const[r,h]of[[2.35,.34],[2.1,.42],[1.85,.5]])V.franja(.5-h,.5+h,d+r,.03,"steel","#8a8f8d",.01)}}const o2=`
2220103190 S222
2220103193 S222
2220103195 Ibdb8ae
2220103197 Vrf2f0ea
2220107265 Jb03a2e
2220107266 h Vre8dcb8 Vae8dcb8@2 De8dcb8 R2a2a2a
2220107267 Fe6dcc6 Ce6dcc6
2220111361 Id9c89a
2220115456 L8d8c88
2220115457 La85b40
2220115459 Cf2efe6
2220115463 Xa8523a
2220115464 Xa8523a
2220115467 Lc9bfa8 R333
2220115468 Le8e6df
2220115469 Ua33a2c
2220115472 R2b2b2b
2220115474 A5a3020
2220115475 h Rf0eee6
2220115476 h R555
2220115484 Vo3c8c50
2220115485 k2b2b2b
2220115489 G3a3d42
2220115490 Cb03428 Vr3566a8
2220119587 Le9dfc4
2220119588 Vaf4f1e8@1 Df4f1e8 Pf4f1e8
2220119589 K20292b Ddfeae5 Vrdfeae5
2220119590 h R2b2b2b k2b2b2b
2220119591 Sb8322c
2220119595 Icfc8ba
2220119597 h Vrf0e2d4 Cf0e2d4 R222
2220119598 Hb0573c
2220119631 K4a2c1c Vr4a2c1c A4a2c1c
2220119632 h R333 A5a3020
2220119633 Qa8503a
2220353078 Lb5b4b0 T3a3d40
2220353080 Nd8ccb4
2220353081 X9a9a96
2220353084 T9fb4bc
2220353085 Ib9b6ae
2220353086 Jb8322c
2220353096 h R333 Sf2efe4
2220353097 h Vrf2f0ea
2220353111 La8533a
2220353112 La8533a
2220353113 Nd8ccb4
2220353114 h Vrb0362c
2220353124 K6b4a30
2220357123 La9573d T2b2b2b
2220357125 Vrb0362c
2220357126 h Rf2f0ea
2220357127 h Vr2347a8 A5a3020
2220357130 Le9e9e5
2220357131 h Vr2f62b0
2220357132 h R333
2220357133 h Vr9cc4e0 R333 A5a3020
2220357135 Le6e5e0
2220357136 Vr5b3a28
2220357137 h Vra5302a R333
2220357138 h Vr8f2f28 A6b2f26
2220357140 Pa44a34 Ba44a34
2220357142 k2b2b2b
2220357146 h Vrb0362c
2220357147 h Vrf2f0ea R333
2220357149 h Vr6b3a8c S6b3a8c A5a3020
2220357150 h J2f62b0 Vre8b92e
2220357151 La8533a
2220357153 h Vrd09a2c A5a3020
2220357154 h E R5a3a24
2220357155 h E R5a3a24
2220357158 Ib5633f
2220357159 h Vre0b02c Rf2f0ea A6b4a30
2220357160 h Vra5302a R222 A5a3020
2220357162 h A5a3020
2220361224 Le2d8c0
2220361226 Lb9b8b3
2220361231 If0eee8
2220361235 Ba2533a
2220361236 Ia2533a
2220361237 Lcfc3ab
2220361239 H9a4a35 T3a3d40
2220361240 Qb7aea0 Lc4c3be
2220361250 J9a9a96
2220361252 A8f8c86
2220361253 K5b2c2a Vr3c7a52 Ce8dcc0
2220365314 Le9e6dd U7a2430
2220365316 Ld2a03c
2220365317 h Vrf4f1e8 Pf4f1e8 Df4f1e8 R3c7a52
2220365318 Ib98a34 Bb98a34
2220365321 Xe6e4dc
2220365322 Leceae4
2220365323 L8a3a2c
2220369414 I2f62b0
2220369415 h R333
2220369459 Ld8ccb0
2220369460 B3c8c50
2220369461 Vrd9702c
2220369462 Lcfcec8
2220369500 Hb0573c
2220369501 Vr55585a Va55585a@1 D55585a
2220369504 I*
200421439 h Vrf2f0ea Df2f0ea R222
2102580995 h S2f62b0 R2f62b0
427031495 Ib9b6ae
438848383 h Vre39aa6 R2f62b0 A5a3020
466454957 S2f62b0
483680659 h Vra5302a R333 A5a3020
603724748 k2b2b2b Ub0302a
702287906 T2b2b2b Ub0302a
820172945 S2350b8
200530943 Vr26406f T9fb4bc
2016654208 h E
2032492370 h Fa5302a Vab0362c
2050515976 h Vrf2f0ea
2110081848 h R333
2126715386 h R333 A5a3020
21725508 h Rf2f0ea
34738174 Sf2f0ea
349503868 h Rf2f0ea k7a4a30
383702708 h Vrb0362c R333
49479595 h Pe3b23c De3b23c R222
59029481 h Vad09a2c A5a3020
615171946 Sf2f0ea k3a3d40
68784700 h Va8f2f28 A5a3020
713093314 h Vab0362c Ab0362c
756315230 h H8f4030 R333
866595939 h R333
897762249 Vr2f5a3c D2f5a3c
141942365 Icfc8ba
176010843 h A5a3020
2042465358 Vrb0362c Jb0362c
2091447515 h Rf2f0ea A5a3020
262668199 R222
267428169 Vaf2efe6@1 k222222 Cb0362c
304438120 Hb0573c T2b2b2b
330918836 h Vre59a82 A5a3020
339337088 h R333
852275050 h Rf0eee8
859087290 Vr5a3a24@1
895479277 If0eee8
2220606983 h Vra5302a A5a3020
2220606984 k222222 De9e2c8 We9e2c8 U2f6b45
`,r2=u=>"#"+(u.length===3?[...u].map(c=>c+c).join(""):u),z=new Map((o2+f2.trim()).trim().split(`
`).map(u=>{const[c,...d]=u.split(" ");return[+c,d.map(C=>{const j=/^([a-zA-Z])([rao](?=[0-9a-f]{3,6}(?:@|$)))?([0-9a-f]*|\*)(?:@(\d))?$/.exec(C);return{t:j[1],forma:j[1]==="V"?j[2]:"",c:j[3]==="*"?"*":j[3]?r2(j[1]==="V"?j[3]:(j[2]??"")+j[3]):"",q:j[4]===void 0?-1:+j[4]}})]}));export const rasgos=u=>z.get(u),esVivienda=u=>z.get(u)?.some(c=>c.t==="h")??!1;export function hueco(u,c,d,C,j,g){const E=(V,r)=>(V%r+r)%r,p=u>>2,I=u%4,n=p<2||p===5;if(C===0&&(d===0||p===2||p===3||g&&d===1&&(n||p===6))||p<2&&C>0&&(d+12+I)%3===0)return null;let X=p===2?.015:p===7?.3:I===0?.18:I===1?.095:.145,J=p===7?.17:I===1?.22:.31,b=p===7?.89:.806+c%3*.024;return n&&((c===1||c===5)&&(X+=.063),(c===6||c===3)&&(X=.05,J=.24),c%2===0&&E(d+8,3)===1&&(X+=.05,J+=.081),C===0&&(J=U(J,.34))),n&&j&&C>1&&c!==1&&E(d+c,4)===0?[.296,.157,.863]:p===6?[X,.59,.8]:p===2&&c!==1||p===4&&I===2?null:[X,J,b]}const s2=["#e2b32c","#c23a2e","#2f62b0","#3c8c50"];export function fachadaVista(u,c,d,{id:C,nb:j,ancho:g,inicio:E,pisos:p,yb:I,yTop:n,grupos:X,tono:J,azar:b,lado:V,calle:r,garaje:h}){const R=z.get(C),{n:D}=u,{L:t,P:s}=c;if(!R||t<1.5)return;const G=(i,M)=>{if(M)return[I+d.pb+(M-1)*d.paso,d.paso];const o=(i+.5)*g,q=X?.find(l=>o>=l.u0&&o<l.u1)?.s??d;return[q.base,q.pb]},P=(i,M=-1)=>{if(r){for(let o=0;o<F(7,p);o++)if(!(M>=0&&o!==M))for(let q=0;q<j;q++){const l=hueco(d.tipo,d.serie,q-E,o,d.pisos>=5,h);if(!l)continue;const[a,e]=G(q,o);a+e>n+.2||i((q+l[0])*g,(q+1-l[0])*g,a+l[1]*e,a+l[2]*e,q,o)}}},w=(i,M,o,q)=>{for(let l=1;l+1<i.length;l+=2){const a=[i[0],i[l],i[l+1],...l+2<i.length?[i[l+2]]:[]];u.cara(o,q,a.map(([e,f])=>s(e,f,M)),a.flatMap(([e,f])=>[e*.52,f*.58]))}},S=(i,M,o,q,l=O)=>{const a=(i+M)/2,e=(M-i)/2,f=l>4?16:9;return Array.from({length:f+(l>4?0:1)},(v,L)=>[a+e*Math.cos(l*L/f),o+q*Math.sin(l*L/f)]).reverse()},N=(i,M,o,q,l,a,e=.14)=>{for(let f=i;f<=M;f+=e)c.franja(f-.011,f+.011,o,q,"steel",a,l);for(const f of[.06,q*.5,q-.08])c.franja(i,M,o+f,.03,"steel",a,l+.004)},W=Array.from({length:U(0,p-1)},(i,M)=>I+d.pb+M*d.paso).filter(i=>i<n-1);for(const{t:i,forma:M,c:o,q}of R){const l=o&&o!=="*"?J(o,.72):"";if(i==="L")for(const a of W)c.caja(-.02,t+.02,a-.3,d.paso*.42,.16,"solid",o,l,D===2,D===2);else if(i==="I")for(const[a,e]of W.entries())for(let f=(a+V)%2;f<j;f+=j>3?3:2){const v=f*g+.1,L=F(t-.1,(f+(j>3?2:1))*g-.1),m=o==="*"?s2[$(b(C,a,f)*4)]:o;L-v<1||c.caja(v,L,e-.14,1.02,o==="*"?.9:1.05,"solid",m,J(m,.74),D===2,!0)}else if(i==="Z"||i==="m"){const a=p>1?I+d.pb-.5:I+d.pb*.7,e=n+.04-a;if(i==="Z"){if(c.caja(-.02,t+.02,a,e,.14,"solid",o,l,!0,!0),D===2)for(let f=1.6;f<t-.6;f+=1.6)c.franja(f,f+.02,a,e,"solid",l,.145)}else{const f=["#d8322c","#f0b428","#2f7fc1","#3a9d5d","#8f2f6d","#1d1f26","#e8763a","#f0ece0"],v=U(1,Y(t/2.6)),L=U(1,Y(e/2.2));for(let m=0;m<v;m++)for(let A=0;A<L;A++){const x=m*t/v,H=(m+1)*t/v,B=a+A*e/L,k=a+(A+1)*e/L,y=b(C,m,A);if(u.cara("solid",f[$(y*8)],[s(H,B,.12),s(x,B,.12),s(x,k,.12),s(H,k,.12)]),D<2)continue;const a2=H-x,T=k-B,K=Z=>b(C+m*31+A,Z,7),Q=Z=>x+a2*Z,_=Z=>B+T*Z,e2=K(1)*.5,c2=.5+K(2)*.5;if(u.cara("solid",f[$(K(3)*8)],[s(Q(c2),_(K(4)*.4),.135),s(Q(e2),_(.1+K(5)*.4),.135),s(Q(K(6)*.4),_(.6+K(7)*.4),.135),s(Q(.6+K(8)*.4),_(.5+K(9)*.5),.135)]),K(10)<.45){const Z=.18+.2*K(11);w(S(Q(.5-Z),Q(.5+Z*.8),_(.3+.4*K(12)),T*Z*.8,2*O),.15,"solid",f[$(K(13)*8)])}}}}else if(i==="N")for(let a=0;a<=j;a++){const e=F(t-.2,U(.2,a*g));c.caja(e-.2,e+.2,I+d.pb,n-I-d.pb,.38,"solid",o,l,!1)}else if(i==="X"){const a=U(1,Y(2.6/g)),e=I+d.pb,f=n-e-.3;for(let v=0;v+a<=j;v+=a){const L=v*g+.12,m=(v+a)*g-.12,A=(L+m)/2,x=.95;u.cara("glass","#38454d",[s(A,e,x),s(L,e,0),s(L,e+f,0),s(A,e+f,x)]),u.cara("glass","#38454d",[s(m,e,0),s(A,e,x),s(A,e+f,x),s(m,e+f,0)]);for(const H of[...W,e+f-.55]){const B=H===e+f-.55?.55:d.paso*.36;u.cara("solid",o,[s(A,H,x+.05),s(L,H,.05),s(L,H+B,.05),s(A,H+B,x+.05)]),u.cara("solid",J(o,.88),[s(m,H,.05),s(A,H,x+.05),s(A,H+B,x+.05),s(m,H+B,.05)])}u.cara("solid",o,[s(L,e+f,0),s(m,e+f,0),s(A,e+f,x)]),u.cara("solid",l,[s(m,e,0),s(L,e,0),s(A,e,x)])}}else if(i==="G"){if(c.franja(-.02,t+.02,n-.15,1.9,"solid",o,.12,-.8),D)for(let a=0;a<j;a++)c.caja((a+.3)*g,(a+.7)*g,n+.2,1.15,.02,"solid","#d8d3c6","#b5b0a4",!0,!1,-.7)}else if(i==="F"){const a=F(t*.8,6),e=t/2,f=F(1.3,a*.24),v=S(e-a/2,e+a/2,n-.05,f);w(v,.06,"solid",o),w(S(e-a/2+.25,e+a/2-.25,n-.05,f-.22),.09,"solid",d.color),w(v.slice().reverse(),-.12,"solid",l)}else{if(D<2)continue;if(i==="V")P((a,e,f,v)=>{if(M==="o"){const m=F(.5,(e-a)/2,(v-f)/2),A=(a+e)/2,x=(f+v)/2;c.franja(a-.04,e+.04,f-.04,v-f+.08,"solid",d.color,.03),w(S(A-m-.13,A+m+.13,x,m+.13,2*O),.05,"solid",o),w(S(A-m,A+m,x,m,2*O),.07,"glass","#38464e");return}const L=.11;if(c.caja(a-L,a,f,v-f,.06,"solid",o,l,!1),c.caja(e,e+L,f,v-f,.06,"solid",o,l,!1),c.caja(a-L-.04,e+L+.04,f-.13,.13,.13,"solid",o,l,!0,!0),M==="a"){const m=F(.42,(e-a)*.24);w(S(a-L,e+L,v-.02,m+L),.05,"solid",o),w(S(a+.02,e-.02,v-.03,m),.065,"glass","#3a4850")}else c.caja(a-L,e+L,v,L+.02,.09,"solid",o,l,!0,!0)},q);else if(i==="R")P((a,e,f,v)=>N(a+.03,e-.03,f,v-f,.12,o),0);else if(i==="k")P((a,e,f,v,L,m)=>{if(m!==1&&(m+L)%2)return;const A=G(L,m)[0]-.02,x=(a+e)/2,H=F(.95,(e-a)/2+.15);c.caja(x-H,x+H,A,.1,.62,"cement","#cfcabe","#a9a498",!0,!0),N(x-H+.03,x+H-.03,A+.1,.95,.6,o,.13);for(const B of[x-H,x+H])u.cara("steel",o,[s(B,A+.95,.6),s(B,A+.95,0),s(B,A+1.05,0),s(B,A+1.05,.6)])},-1);else if(i==="K"&&p>1){const a=I+d.pb-.12;c.caja(.15,t-.15,a,.14,.85,"solid",l,l,!0,!0),N(.2,t-.2,a+.14,.95,.82,o,U(.14,t/90));for(let e=.4;e<t-.2;e+=1.6)c.caja(e-.05,e+.05,a-.22,.22,.6,"solid",l)}else if(i==="C"||i==="D"){if(c.caja(-.06,t+.06,n-.34,.14,.2,"solid",o,l,!0,!0),c.caja(-.12,t+.12,n-.1,.16,.36,"solid",o,l,!0,!0),i==="D")for(let a=.12,e=U(.36,t/50);a<t-.2;a+=e)c.caja(a,a+.16,n-.22,.12,.26,"solid",o,l,!1)}else if(i==="W"){for(let a=.1,e=U(.28,t/50);a<t-.1;a+=e)c.franja(a,a+.12,n+.02,.55,"solid",o,.02);c.caja(0,t,n+.57,.12,.12,"solid",o,l,!0,!0,-.1)}else if(i==="S")c.caja(0,t,n-.62,.55,.04,"solid",o,l);else if(i==="J")c.caja(0,t,I+d.pb-.2,.36,.07,"solid",o,l);else if(i==="B")for(const a of W)c.caja(0,t,a-.16,.34,.06,"solid",o,l);else if(i==="P"||i==="Q")for(let a=0;a<=j;a++){const e=F(t-.16,U(.16,a*g)),[f]=G(F(j-1,a),0);c.caja(e-.16,e+.16,f,(i==="P"?n-.3:I+d.pb-.15)-f,.1,"solid",o,l,!1)}else if(i==="H")for(const a of[...W,n-.3]){c.caja(0,t,a+.1,.1,.14,"solid",o,l,!0,!0);for(let e=.05,f=U(.3,t/60);e<t-.1;e+=f)c.caja(e,e+.13,a-.02,.12,.1,"solid",o,l,!1)}else if(i==="A"){c.caja(-.1,t+.1,n-.02,.09,.62,"solid",l,l,!0,!0);for(let a=.15,e=U(.6,t/34);a<t;a+=e)c.caja(a,a+.09,n-.15,.13,.5,"solid",o,l,!1,!0)}else if(i==="T"){const a=parseInt(o.slice(1,3),16)>100;for(let e=.05;e<=t;e+=U(1.4,t/14))c.franja(e-.025,e+.025,n,1,"steel","#4a4e50",-.08);if(c.franja(0,t,n+.97,.05,"steel","#4a4e50",-.07),a)c.franja(.05,t-.05,n+.06,.86,"glass",o,-.09);else for(const e of[.3,.6])c.franja(0,t,n+e,.03,"steel",o,-.08)}else if(i==="U"){const a=t*.12,e=t*.88,f=I+d.pb-.55;u.cara("solid",o,[s(e,f,.05),s(a,f,.05),s(a,f-.5,1.15),s(e,f-.5,1.15)]),u.cara("solid",l,[s(a,f-.5,1.15),s(a,f,.05),s(e,f,.05),s(e,f-.5,1.15)]),c.franja(a,e,f-.68,.18,"solid",l,1.15)}else if(i==="E"){const a=F(700,Y(t*(n-I)*9)),e=["#3f6b34","#56803c","#2f5529","#6b8f45"];for(let f=0;f<a;f++){const v=.2+b(C,V*50+f,1)*(t-.4),L=I+.7+b(C,V*50+f,2)**.62*(n-I-.8),m=.13+.15*b(C,f,3),A=.04+.12*b(C,f,5),x=.09*(b(C,f,6)-.5);u.cara("solid",e[$(b(C,f,4)*4)],[s(v+x,L-m,A),s(v-m*.8,L+x,A+.05),s(v-x,L+m,A),s(v+m*.8,L-x,A+.02)])}}}}}
