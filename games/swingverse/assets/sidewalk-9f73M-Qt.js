import{ag as Dt,t as m1,an as n0,R as v1,l as g1,ae as x1,ad as y1,am as Ut,aT as Ft,af as We,e as qe,a6 as s0,ak as w1,aK as b1,B as ft,bl as a0,bv as i0,aM as r0,aN as M1,aL as Lt,u as l0,f as $e,aG as c0,K as f0,aI as h0,I as d0,aO as p0,bt as u0,bn as de,ah as m0,ax as Mt,bS as k1,aU as Ie,a0 as Wt,a9 as mt,b4 as z1,d as L1,b8 as v0,y as Zt,ay as g0,bm as Ye,bT as x0,aV as y0,aj as w0,bw as b0,ar as M0,h as S1,w as k0}from"./chunks-BQVkLRsr.js";import{fv as ie,bB as Nt,fw as Gt,fx as z0,ah as L0,ab as S0,fy as T0,af as Q0,ag as P0,a8 as A0,aa as C0,a7 as H0,ac as j0,fz as I0,ad as R0,fA as V0,a6 as E0,fB as B0,fC as O0,ae as q0,eJ as D0,e as Rt,fD as T1,fE as U0,fF as F0,fG as Jt,fH as W0,fI as Z0,fJ as Q1,fh as N0,t as G0,fK as vt,fl as Ee,fL as $0,fM as Ae,fN as _0,fO as me,fp as X0,fP as le,fQ as Qe,fR as E,fS as Y0,fT as X,fU as q,fV as ee,fW as ce,fX as oe,fY as K,fZ as ve,f_ as Z,f$ as F,g0 as pe,g1 as Ce,g2 as St,g3 as Ze,g4 as ue,g5 as Ke,g6 as P1,g7 as $t,g8 as K0,g9 as J0,fo as kt,ga as nt,fn as eo,gb as A1,gc as to,gd as Je,ge as oo,gf as no,gg as so}from"./dock-CrbO3qOT.js";function Hs(e,o,t,n,s){const{x0:i,w:r,y0:l,h:a,wh:c,sill:h}=Nt(o),d=l+t*a+h-(a-c)*.5,f=a-c-.46,m={kind:o.m.kind,ao:.94};e.face(o,1/0,u=>{s.forEach((y,w)=>Gt(u,y,i+r*(n+w),d,.014,r-1.18,f,m))},"fresco")}function js(e,o){const{x0:t,w:n,ww:s,h:i,y0:r}=Nt(o);e.face(o,1/0,l=>Gt(l,"starling",t+n*.5,r+i*4.4,.014,n-s-.3,4.36*i,{kind:"glass"}),"fresco")}function Is(e,o){const{x0:t,w:n,y0:s,h:i,ww:r,wh:l,shaft:a,sill:c}=Nt(o);if(a<0)return;const h=t+a*n,d=s+2*i+c+l*.5;e.face(o,1/0,f=>Gt(f,"booth",h,d,.014,r-.29,1.63,{kind:"paper"}),"fresco")}const xe="#fff0bd",it="#f6d493",Re="#ffb855",_t="#a8372b",Xt="#f45536",gt="#194957",ao="#69c7b5",io="#374571",De="#241f38";function ro(e){const{slab:o,path:t,line:n,wash:s,type:i,star:r}=ie(e);o(s(0,0,28,0,"#356878","#10263c","#184653"),0,0,28,504),n("#be7c4f",1.6,"M1 0V504M27 0V504");for(const a of[4,10,16,486,492,498])o(Re,5,a,18,2);r(xe,18,33,13,.54),t(Re,"M3 32Q9 47 15 45L19 42L25 43L19 46Q18 51 12 53L5 63L8 53L4 54L8 50Q4 48 3 32"),t(xe,"M4 54Q15 49 23 30Q23 49 4 54");const l="STARLING";for(let a=0;a<l.length;a++){const c=l[a],h=c==="I"?6:19,d=(28-h)/2,f=75+51*a;i("#227683",c,d+1,f+3,h,38),i("#ffdb92",c,d,f,h,38)}r(xe,14,479,6)}function C1(e,o){const{type:t,path:n}=ie(e);n(gt,"M0 1H160V27H0"),t(_t,o,12,5,140,22,4),t(xe,o,10,3,140,22,4)}function lo(e){C1(e,"GULL")}function co(e){C1(e,"PRESS")}function fo(e){const{daub:o,line:t,path:n,slab:s}=ie(e);s(gt,0,1,160,26),o(Xt,80,14,13),t(Re,2,"M2 10H25M2 15H34M2 20H48M135 10H158M126 15H158M112 20H158"),n(it,"M24 6L72 15L80 23L88 15L136 6Q113 23 80 25Q47 23 24 6"),n(gt,"M34 8Q72 8 80 17Q88 8 126 8L118 14Q93 13 80 22Q67 13 42 14"),n(xe,"M32 2Q71 1 80 18Q89 1 128 2L114 10Q92 10 80 20Q68 10 46 10")}function ho(e){const{daub:o,type:t,slab:n,line:s,star:i,path:r,turn:l}=ie(e);r(Xt,"M2 5L152 1L149 62L0 64"),r(_t,"M1 44L143 3L149 62L0 64"),l(32,32,-.27),e.translate(-32,-32),o(xe,32,32,27),e.beginPath(),e.roundRect(21,10,22,31,10),e.fillStyle=De,e.fill();for(let a=0;a<5;a++)n(xe,25,15+a*5,14,2);s(De,3,"M17 26V33C17 52 47 52 47 33V26M32 47V54M21 54H43"),e.restore(),t(De,"OPEN",66,9,75,17,3,.07),t(De,"MIC",67,30,71,29,2,.09),t(xe,"MIC",65,28,71,29,2,.09),i(it,61,12,7),i(it,143,49,8)}function po(e){const{type:o,turn:t,path:n,line:s,star:i}=ie(e);n(gt,"M1 6L167 1L166 59L2 64"),t(6,10,-.038),s(ao,2,"M2 8H33M120 8H152"),i(Re,24,8,8),i(Re,130,8,8),o(it,"YOUR",40,0,72,15,4),o(De,"VOICE",4,21,148,29,2,.09),o(xe,"VOICE",2,19,148,29,2,.09),e.restore()}function uo(e){const{daub:o,path:t,type:n,turn:s,arc:i,star:r,write:l,line:a}=ie(e);o(De,32,32,32);for(let c=0;c<4;c++)i(io,32,32,16+c*4,1.8);t("#94dacf99","M21 3L30 2L31 22M34 61L45 58L34 42"),o(Xt,32,32,13),o(xe,32,32,3),r(xe,18,18,8),s(50,11,-.082),t(_t,"M-6 15H108L113 49L-4 48"),n(it,"ON",12,-4,36,16,3,.08),n(De,"WAX",2,21,104,29,2,.16),n(xe,"WAX",0,18,104,29,2,.16),n(Re,"25",65,-2,23,14),l(Re,"C",91,1,6,9,2.8),a(Re,1.2,"M95 -2L93 13"),e.restore()}const _="#2d283b",Y="#ffeac2",ze="#d8bb83",ye="#b04935",rt="#df6042",mo="#91ceae",xt="#32595a",yt="#364261",vo="#9c7f6d",lt="#f2ae50",se="#fff6df";function go(e){const{type:o,path:t,line:n,turn:s}=ie(e);o(Y,"A. BELL & SONS",3,2,141,12,1.92),t(xt,"M3 19H145V91L7 113"),s(8,49,-.122),o(_,"CANVAS",2,3,130,37,1.3),o(se,"CANVAS",0,0,130,37,1.3),o(ze,"DUCK   SAILS   BUNTING",0,42,131,12),e.restore(),n(ye,4,"M4 117L145 94");for(let i=0;i<8;i++)s(10+i*18,22+3*Math.sin(i*.65),.32-i*.056),t(i%2?rt:Y,"M-7 0H7L2 11"),e.restore();o(ye,"CUT TO",5,126,98,29),o(Y,"CUT TO",3,124,98,29),o(Y,"SIZE",107,123,37,30,1.42),n(Y,1.8,"M3 159H143")}function xo(e){const{slab:o,ring:t,type:n,write:s,daub:i,arc:r,line:l,star:a,path:c}=ie(e);o(ye,1,1,146,162),t(Y,4,4,140,156,1.7),n(Y,"PRAIRIE",11,11,126,20,3),i(lt,74,73,35),r(Y,74,73,38,1.35),c(_,"M64 97L68 65L73 57L81 68L86 102M50 90Q75 79 99 90L96 99L71 108L52 100"),l(_,4,"M73 65L88 41M73 65L48 55M73 65L95 78M73 65L59 84"),c(_,"M81 55L90 41L96 46M86 71L98 75L92 82M64 79L56 85L51 82M60 55L47 53L49 46"),c(se,"M68 85L70 68H74V87M65 99L84 93L76 98");for(const h of[21,126])a(Y,h,73,13,.66);n(_,"FLOUR",11,117,130,26,1.36),n(se,"FLOUR",9,115,130,26,1.36),s(Y,"SPRING WHEAT",19,146,111,8,2,4)}function yo(e){const{path:o,line:t,daub:n,type:s,arc:i,write:r}=ie(e);s(xt,"BIG EYE",6,4,137,40,1.4,.06),s(se,"BIG EYE",4,2,137,40,1.4,.06),o(yt,"M2 78Q35 33 108 66L137 47L131 72L144 90L111 81L74 111L77 100Q27 111 2 78"),o(mo,"M8 75Q42 38 104 69L71 64L52 72L71 66L108 73L83 79L104 78L73 94L60 93L41 99L17 86L30 87L17 76"),n(Y,43,73,22),i(yt,43,73,22,2.3),n(ye,43,73,17),n(_,43,73,12),n(se,47,68,4),t(xt,3,"M8 111H141M7 144H140"),s(se,"COD LIVER OIL",3,115,142,25,1),r(ze,"A SPOON A DAY",26,150,99,9,1.84)}function wo(e){const{path:o,ring:t,slab:n,type:s,write:i}=ie(e);n("#f5dab1ad",2,1,143,161),t(_,4,4,139,155,2),s(_,"TURNBULL",8,10,130,19,2.7);for(const[r,l]of[[43,42],[105,85]])o(ye,"M"+r+" "+l+"l-33 15v-9l33-15l33 15v9Z");s(_,"LIFT",10,62,126,42,1.45),n(ye,8,110,131,26),s(Y,"FREIGHT CO.",11,115,126,16,1.8),i(_,"BONDED STORAGE",11,140,125,12,1.96)}function bo(e){const{path:o,type:t,turn:n,line:s,daub:i}=ie(e);o(yt,"M8 8L142 1L145 136L1 159"),o(ye,"M6 8L141 1L142 42L4 45"),t(Y,"MELTON",11,11,123,26,2.18),n(7,72,-.1),i(Y,57,9,34),o(rt,"M34-17L53-22L61 12L41 28L32 25L45 11M63-21L80-18L85 15L63 31L54 25L70 10"),o(_,"M35-9L38-2L53-6L55-13M65-14L67-6L82-3L80-12"),t(ze,"SILK",96,-6,35,15),t(ze,"RAYON",90,12,42,9),s(Y,1.18,"M94-11H132M92 25H131"),t(rt,"HOSIERY",2,46,128,27),t(se,"HOSIERY",0,44,128,27),e.restore()}function Mo(e){const{ring:o,type:t,path:n,write:s,line:i}=ie(e);o(lt,4,4,140,156,3),o(Y,8,8,132,148),s(se,"LISTER",15,15,119,16,1.53,7),t(ze,"ASSAYERS",13,37,122,23),n(lt,"M75 65L82 84L106 81L77 88L76 108L89 112H56L70 108L71 88L42 81L66 84"),n(Y,"M24 99H51Q39 115 24 99M96 99H125Q111 115 96 99"),i(ze,1.44,"M24 98L38 80L51 98M96 98L111 80L125 98M39 80H110"),t(se,"GOLD",14,119,120,20,2.02),s(ze,"SILVER",18,144,112,8,1.67,8)}function ko(e){const{type:o,slab:t,write:n,ring:s}=ie(e);t(Y,4,3,139,156),t(_,5,4,136,34),o(se,"LOFTS",11,7,125,27,2.4),o(ye,"TO",6,41,31,17),o(ye,"LET",39,41,100,38,1),o(_,"BY",7,60,29,17),t(_,10,83,127,2),o(_,"MERRILL",11,89,126,17,2.2),n(ye,"WO 4-2201",14,111,120,19,2.11),s(_,9,138,129,17,1.72),o(_,"FREIGHT LIFT",14,142,118,9,2.6)}function zo(e){const{path:o,daub:t,turn:n,type:s,write:i,arc:r}=ie(e);t(_,75,83,70),r(Y,75,83,68,2),t(ye,75,83,57),o(Y,"M26 8H47L76 71L95 72L103 66Q116 69 105 77Q89 84 65 88L59 79M108 8L99 43L109 57L124 61L121 65L93 65L83 51L80 11"),o(_,"M49 54L66 49L75 69L96 70L110 66L106 78L70 89L68 97L55 96L57 86M85 28L104 30L100 49L110 56L124 58L124 65L91 64L84 61L78 64L75 52"),n(6,97,-.125),s(_,"DANCE",2,2,129,34,1.78,.1),s(se,"DANCE",0,0,129,34,1.78,.1),e.restore(),i(se,"FIRST LESSON",18,138,112,9,2.2),s(ze,"FREE",45,150,56,12,4)}function Lo(e){const{path:o,type:t,write:n,slab:s}=ie(e);t(Y,"MARLOW",4,4,140,29,1.58),o(_,"M8 39L139 37L145 77L11 91"),e.save(),e.transform(1,-.105,.047,1,10,50);for(let i=0;i<16;i++)s(Y,i*8,0,7.2,35);for(let i=0;i<16;i++)i%7!==2&&i%7!==6&&s(_,i*8+5,0,5,22);e.restore(),t(_,"PIANOS",6,94,138,43,1.66),t(se,"PIANOS",3,91,138,43,1.66),n(ze,"TUNING   REPAIR",8,143,130,13,2.16)}function So(e){const{path:o,daub:t,arc:n,star:s,type:i,write:r,turn:l}=ie(e);t(_,75,64,62);for(let a=0;a<6;a++)n(a%2?yt:vo,75,64,33+a*5,1.24);t(rt,75,64,26),t(_,75,64,4),o("#ffddae69","M78 88L106 112L89 119M75 34L43 14L62 6M100 54L126 35L129 42");for(let a=0;a<3;a++)s(se,53+a*22,35+(a%2?-13:1),10.5);l(5,88,-.09),i(rt,"STAR",2,3,134,32,2.2,.12),i(Y,"STAR",0,0,134,32,2.2,.12),i(se,"RECORDS",0,37,134,20,2.23,.15),e.restore(),r(lt,"SHELLAC TO WAX",10,149,127,10,2.44)}function To(e){const{arc:o,turn:t,slab:n,type:s,write:i,path:r}=ie(e);o(ze,74,58,53.8,6);for(let l=0;l<12;l++)t(74,58,l*Math.PI/6),n(se,-2,-48,4,11),e.restore();r(se,"M39 39L74 54L111 42L75 65"),s(ye,"ON TIME",5,105,141,30),s(se,"ON TIME",2,102,141,30),i(Y,"WATCH REPAIRS",8,139,130,16,1.87)}function Qo(e){const{write:o,type:t,slab:n,turn:s,path:i}=ie(e);n(xt,3,2,143,158),t(se,"DOWD",7,7,133,31,3),i(lt,"M39 43H101L54 85L111 61L92 122L118 92L128 62L111 75L97 105L56 121L70 91L22 120"),s(9,56,-.08),t(_,"CABLE",1,4,127,42,2.33),t(Y,"CABLE",0,0,126,42,2.33),e.restore(),t(se,"ELECTRIC",10,114,128,21,3),o(Y,"POWER  AND  LIGHT",9,141,129,10,1.89)}const Po=Object.freeze(Object.defineProperty({__proto__:null,alto:z0,assay:Mo,avery:L0,book:fo,booth:ho,cable:Qo,canvas:go,claw:S0,coral:T0,courier:Q0,dancer:P0,disc:uo,encore:A0,eye:yo,flour:xo,gull:lo,heron:C0,hose:bo,ink:H0,keys:Lo,lift:wo,liner:j0,luna:I0,pearl:R0,press:co,rent:ko,rio:V0,salt:E0,starling:ro,steps:zo,sway:B0,time:To,valse:O0,vigil:q0,voice:po,wax:So},Symbol.toStringTag,{value:"Module"})),Ao=`
  vec3 afterglow(vec2 dir,float haze){
    float warm=pow(clamp(dot(dir,normalize(sun.xz))*.5+.5,0.,1.),3.);
    float evening=smoothstep(-.82,.88,dir.x);
    vec3 blue=mix(vec3(.409,.538,.747),vec3(.555,.419,.672),evening);
    blue=mix(blue,vec3(.781,.581,.724),haze);
    vec3 peach=mix(vec3(.917,.518,.489),vec3(1.067,.786,.583),haze);
    vec3 violet=mix(vec3(.117,.133,.298),vec3(.248,.232,.421),haze);
    violet+=vec3(.161,.069,.032)*warm;
    return mix(mix(blue,peach,warm),violet,night);
  }
  vec3 dissolve(vec3 color,vec3 p){
    vec2 ray=p.xz-cameraPosition.xz;
    float d=max(1.,length(ray));
    float haze=smoothstep(1100.,8300.,d);
    vec3 distant=afterglow(ray/d,haze);
    float floorAir=1.-smoothstep(-28.,84.,p.y);
    float wash=smoothstep(1200.,3700.,d)*.65+.30*smoothstep(3150.,7010.,d);
    vec3 shade=color*(1.-vec3(.094,.13,.078)*smoothstep(731.,1930.,d)*(.68+.32*floorAir));
    return mix(shade,distant-vec3(.092,.076,.065)*floorAir*(1.-haze)*(1.-.74*night),wash);
  }
`,e1=0,Co=1,Tt=2,Qt=3,Pt=4,t1=5,At=6,o1=7,n1=8,Ho=9,s1=10,a1=11,Rs=-1,Vs=-2,Es=-3,Bs=-4,Os=-5,H1=[[2.8,3.7],[2.72,4.1],[3.2,4],[2.14,3.88],[2.8,3.82],[3.3,4.17],[2.2,4],[3.6,4.25],[2.4,3.72],[2.3,2.6],[2.65,5.9],[3.9,3.71]];function j1(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function ht(){const e=j1(35425),o=256,t=512,n=H1.length,s=new Uint8Array(o*t*n*4);let i;function r(a,c,h,d,f,m=0,u=0,y=0){for(let w=0;w<d;w++){let z=i+4*(a+(w+c)*o);for(let k=0;k<h;k++)s[z++]=f,s[z++]=m,s[z++]=u,s[z++]=y}}for(let a=0;a<n;a++){i=o*t*4*a;const c=a===Co||a===At,h=a===Pt||a===Qt||a===t1||a===a1,d=a===n1||a===o1,f=a===Tt||a===t1,m=Array.from({length:32},()=>e()-.5);let u=[],y=[];for(let w=0;w<64;w++){const z=e()-.5,k=h&&e()<.145,T=e()<.085,v=h?4:2;w%6||(y=Array.from({length:8},()=>e())),w%2||(u=Array.from({length:8},()=>e()));let p,g,L;for(let M=0;M<32;M++){M%v===0&&(p=e()<(k?.44:.036),g=e()<(T?.48:.135),L=e()+(h?.029:.13));const b=M*8,x=w*8,S=y[M>>2],P=u[M>>2],j=133+z*(h?45:12)+m[M]*(c?38:12),R=87+z*(h?50:15)+m[M]*(c?60:13)+(e()-.5)*38+(S-.5)*38+(P-.5)*28;if(r(b,x,8,8,j),a===Ho){r(b,x,8,4,73+z*13),r(b,x+6,8,1,173);continue}const I=c&&M%4===0,B=f&&w%9===0;if(I){r(b+1,x,6,8,151+S*25),r(b,x,1,8,81);continue}if(B){r(b,x+1,8,4,102),r(b,x+5,8,2,169);continue}const A=a===e1?2:h?0:1,Q=h?8:c?5:8-2*A,C=a===s1||a===Qt||a===At?7:a===Pt||d?4:5,H=C>6?0:1;c&&r(b,x,6,8,81+S*18),h||r(b+A-1,x+H,Q+1,C,69);const O=p&&e()>.25||e()<.055+(P>.78?.062:0),N=O||g||e()<(S>.66?.33:.09),$=O||N?58+Math.pow(e(),1.35)*195:0,ae=Math.max(0,Math.min(255,255*(L+e()*.4-.19))),be=h&&e()<.1?51:0,J=$?Math.ceil(C*(.164+.518*e())):C,G=x+H+(e()<.5?C-J:0);r(b+A,x+H,Q,C,R),r(b+A,G,Q,J,R+be,O?$:0,$,ae*$/255),h&&(r(b,x+H,1,C,j+24),r(b,x+H+C,8,1,j+12),(a===Pt||a===a1)&&(r(b,x+6,8,1,80),r(b,x+7,8,1,j+67))),(a===Tt||a===o1||a===s1)&&(r(b+3,x+H,1,C,j-26),r(b+1,x+H+2,6,1,j-33)),(a===e1||a===Tt)&&r(b+1,x+6,6,1,174),a===n1&&r(b+1,x+6,5,1,190),a===At&&r(b+6,x,1,8,193),a===Qt&&r(b+1,x+7,7,1,74)}}}const l=new n0(s,o,t,n);return l.wrapS=l.wrapT=v1,l.magFilter=g1,l.minFilter=x1,l.generateMipmaps=l.needsUpdate=!0,l}function qs(e,o,t,n){if(e<0)return[0,0];const[s,i]=H1[e];return[Math.max(1,Math.round(o/(s*(.9+.23*n))))/32,Math.max(1,Math.round(t/i))/64]}function jo(){const e=j1(509),o=128,t=new y1(Uint8Array.from({length:o*o*4},()=>e()*256),o,o);return t.wrapS=t.wrapT=v1,t.magFilter=g1,t.minFilter=x1,t.generateMipmaps=t.needsUpdate=!0,t}function I1(e){const o=e.plates??=new Map;return o.has(ht)||o.set(ht,{glass:{value:ht()},stipple:{value:jo()}}),o.get(ht)}const R1=`
vec3 inlandAir(vec3 wash,vec3 ink,vec3 p){
  vec2 ray=p.xz-cameraPosition.xz;
  float d=max(1.,length(ray));
  vec2 view=ray/d;
  float inland=paint*(1.-night)*smoothstep(620.,884.,-cameraPosition.z);
  inland*=1.-smoothstep(88.,246.,cameraPosition.y);
  inland*=smoothstep(.38,.84,-view.y)*smoothstep(42.,259.,d);
  inland*=1.-smoothstep(764.,1870.,d);
  float west=smoothstep(.64,.995,dot(view,normalize(sun.xz)));
  float rise=smoothstep(-29.,152.,p.y);
  vec3 air=mix(vec3(.49,.416,.695),vec3(.851,.498,.598),west);
  air+=vec3(.104,.068,.043)*rise;
  float depth=.53*d/(d+134.)+.148*smoothstep(275.,776.,d);
  float glint=smoothstep(.54,1.1,max(ink.r,max(ink.g,ink.b)));
  return mix(wash,mix(ink,air,depth*(1.-.56*glint)),inland);
}
`,V1=`
      uniform highp sampler2DArray glass;
      uniform sampler2D stipple;
      float undercoat(float x){return clamp(x,0.,1.);}
      vec4 scuff(vec2 p){return texture2D(stipple,p*(1./128.));}
      vec3 windowInk(vec3 vPos,vec3 vPigment,vec4 vDesign,vec4 vSpan){
        float finish=vDesign.x, facing=vDesign.y, seed=vDesign.z, intensity=vDesign.w;
        vec2 plane=vec2(vPos.x+.465*vPos.z,vPos.y);
        vec2 pt=vSpan.zw;
        vec2 offset=vPos.xz-cameraPosition.xz;
        float d=length(vPos.xz);
        float drift=mix(vPos.x/max(-vPos.z,1.),offset.x/max(-offset.y,1.),.63);
        #ifdef CROSS_RIVER
          float journey=smoothstep(100.,1120.,length(cameraPosition.xz));
          float separation=length(offset);
          d=mix(d,max(380.,separation),journey*.83);
          drift=mix(drift,offset.x/max(-offset.y,1.),journey);
        #endif
        float sky=smoothstep(.01,.23,vPos.y/d);
        float high=smoothstep(13.,155.,vPos.y);
        float range=.52*smoothstep(810.,1680.,d)+.48*smoothstep(845.,2640.,d);
        float gap=abs(drift-.276);
        float west=1./(1.+12.*gap*gap);
        float blaze=1./(1.+63.*gap*gap);
        float above=smoothstep(-17.,40.,vPos.y);

        vec4 large=scuff(plane*vec2(.022,.046));
        vec4 bristle=scuff(plane*vec2(.64,.11));
        float stain=dot(large-.5,vec4(.073,.029,.046,.022));
        float grain=(bristle.x-.5)*.05;
        // Glazed faces catch a band of sky between stepped reflections.
        float windowWall=step(2.5,finish)*step(finish,5.5)+step(10.5,finish);
        float elevation=vPos.y/d;
        float low=mix(.022,.126,fract(seed*53.57));
        low+=.021*floor(pt.x*6.+seed*.64)*.16+.019*step(.6,pt.x);
        float slice=smoothstep(low-.011,low+.009,elevation+.009*(bristle.y-.5));
        float lit=min(.974,facing*1.39)*mix(.06+.26*high,1.,slice);
        float power=mix(.3,1.,slice);
        vec3 ink=vPigment*(.82+.17*above+.12*sky);
        vec3 honey=mix(vec3(1.01,.33,.337),vec3(1.23,.72,.411),sky);
        vec3 warm=mix(honey,vec3(1.11,.77,.55),.48*west+.12*bristle.z);
        vec3 base=mix(ink,warm,lit);
        if(finish>=0.){
          vec2 t=vSpan.xy+floor(vec2(109.,357.)*seed)/vec2(32.,64.);
          t+=paint*vec2(.00251,.00131)*(vec2(bristle.g,large.r)-.5);
          vec4 panes=texture(glass,vec3(t,finish));
          float bands=scuff(vec2(3.7*seed+.018*plane.x,(plane.y-.12*plane.x)*.18)).x;
          float mica=(large.y-.5)*.127+(bands-.48)*.122;
          vec4 torn=scuff(plane*vec2(.146,.84));
          vec3 skyColour=mix(vec3(.245,.29,.54),vec3(.93,.484,.585),high*.32+sky*.56);
          float echo=windowWall*power*(.14+undercoat(mica*8.)*.29);
          base=mix(base,skyColour,echo*(1.-.83*lit));
          base+=windowWall*mica*vec3(.71,.6,.84);
          // Cloud strokes in glass. Their ledges shear across the bays.
          float slash=plane.y+.14*plane.x+seed*600.;
          vec4 skyMark=scuff(vec2(.048*plane.x,.23*slash));
          float highlight=smoothstep(.65,.894,skyMark.y+.127*torn.x);
          vec3 shell=mix(vec3(.94,.275,.498),vec3(1.14,.79,.562),lit);
          float glint=paint*windowWall*(.15+.19*sky+.655*lit)*power;
          base+=glint*shell*(.365*highlight+.083*skyMark.w);
          float ridge=scuff(vec2(.071*plane.x,.009*slash)).g;
          float tower=step(elevation,.045+.086*floor(4.*ridge)/4.);
          base-=windowWall*paint*tower*vec3(.067,.056,.03);
          base+=paint*(.07+lit*.115)*(torn.r-.5)*vec3(1.,.86,.66);
          // Pen hatching breaks away over the high lights. The direction
          // changes on a few facades and runs continuously over the rest.
          vec2 strokeAt=vec2(vPos.x+.48*vPos.z,plane.y);
          float shape=dot(strokeAt,vec2(.23,.19*mix(-1.,1.,step(.22,seed))));
          float grainSize=fwidth(shape);
          float stroke=abs(fract(shape+.093*bristle.x)-.5);
          float crosscut=1.-smoothstep(.064,.065+grainSize,stroke);
          float rate=.79*paint*(1.-smoothstep(.349,.56,grainSize))*(1.-lit);
          float crossHatch=rate*smoothstep(.15,.77,large.z)*(.4+torn.b);
          float print=smoothstep(.63,.82,large.z);
          vec2 plate=mat2(.65,.776,-.776,.65)*strokeAt*.234;
          float dotInk=1.-smoothstep(.18,.34,length(fract(plate)-.5));
          crossHatch*=1.-.76*print;
          base+=(dotInk-.18)*print*rate*vec3(.099,.057,.12);
          base-=(crosscut-.23)*crossHatch*vec3(.066,.046,.074);
          vec3 warmLine=vec3(1.,.52,.42)*smoothstep(.38,.91,sky);
          float top=pow(undercoat(pt.y),5.);
          float side=pow(undercoat(mix(pt.x,1.-pt.x,step(.276,drift))),8.);
          base+=warmLine*(.034*top+.079*side)*(.24+facing+.48*windowWall);
          // A quiet, uneven keyline. More light on the capping course.
          float w=max(.002,fwidth(pt.x)), h=max(.002,fwidth(pt.y));
          float rim=undercoat(1.-(1.-pt.y)/h)*undercoat(1.3*bristle.z-.06);
          float edge=undercoat(1.-min(1.-pt.x,pt.x)/w);
          base+=paint*(rim*.19+edge*.144)*mix(.49,1.,slice)*vec3(1.,.48,.38);
          float pane=(panes.r-.48)*(.93-.37*range);
          float lightbar=lit*smoothstep(.475,.65,panes.r);
          base+=.215*lightbar*vec3(1.,.767,.428);
          base+=pane*mix(vec3(.39,.42,.49),vec3(.58,.64,.77),lit);
          base*=1.-.1*(1.-lit)*step(pt.y,.026);
          vec3 cold=vec3(.087,.123,.253)+vPigment*vec3(.157,.19,.25)+.041*sky+.27*pane;
          cold+=vec3(.068,.028,.063)*large.b*above;
          cold+=vec3(.013,.061,.128)*step(.66,seed)*windowWall;
          cold+=vec3(.066,.026,.12)*step(seed,.21)*high;
          cold+=windowWall*mica*.61;
          cold-=(crosscut-.25)*crossHatch*.03;
          float temp=panes.a/max(.015,panes.b);
          vec3 bulb=mix(vec3(.274,.671,1.),vec3(1.23,.677,.39),smoothstep(.46,.86,temp));
          float occupancy=mix(panes.g,panes.b,night);
          float glow=.962-.067*night+.153*(1.-high);
          glow*=.87+.13*sin(large.b*17.+time*.42+seed*29.);
          #ifdef CROSS_RIVER
            // Leave late shifts and banks of blinds as connected bands
            // after individual windows have shrunk below pixel size.
            float office=step(2.5,finish)*step(finish,7.5);
            vec2 row=vec2(floor(t.x*7.),floor(t.y*58.));
            vec4 litRoom=textureLod(stipple,(row+.5+floor(vec2(3.,13.)*seed))/128.,0.);
            float desk=smoothstep(.78,.92,litRoom.a+.055*office+.103*night);
            glow*=1.23+.56*litRoom.b+.31*desk;
            float brightSide=smoothstep(.37,.81,facing);
            base*=.73+.22*sky+.24*brightSide;
            base+=desk*litRoom.g*.16*bulb;
            base+=vec3(.14,.044,-.044)*desk*(1.-night);
            float late=smoothstep(.441,.905,fract(seed*59.783));
            float floorTone=fract(seed*49.416+litRoom.b*.095);
            vec3 neon=mix(vec3(1.94,.344,.046),vec3(2.1,1.32,.614),floorTone*1.3);
            if(floorTone>.795)neon=vec3(.193,.914,1.5);
            if(floorTone<.122)neon=vec3(2.221,.13,.235);
            float opening=undercoat((panes.b-.019)*2.16);
            float group=.037+.78*late+.66*desk;
            float firelight=group*opening*opening*(.63+1.11*litRoom.r);
            float strip=smoothstep(.898,.968,litRoom.a+office*.04);
            // Some offices keep an entire floor lit. On the western
            // towers this reads as a gold line across deep blue glass.
            float hall=smoothstep(.629,.85,large.a)*(.54+.38*windowWall);
            firelight+=strip*(.087+.248*hall+.421*late)*(.27+opening);
            cold*=.39+.26*seed;
            cold+=neon*firelight;
            cold+=vec3(.018,.013,.079)*large.r;
            cold+=vec3(.171,.051,.006)*hall*desk;
            occupancy=mix(occupancy,panes.b*.53,night);
          #endif
          base=mix(base,cold,night)+glow*occupancy*bulb*(1.-.56*lit*(1.-night));
        } else {
          base=mix(base,ink*.59+vec3(.033,.038,.087),night);
          if(finish< -4.5){
            float head=step(.55,intensity);
            float u=mix(pt.x,1.-pt.x,head);
            vec3 lamps=mix(vec3(.935,.193,.127),vec3(1.3,.94,.611),head);
            base+=smoothstep(.31,.61,u)*lamps*step(pt.y,.66)*(.76+.49*night);
          }else if(finish< -3.5){
            vec2 tar=vec2(vPos.x-.18*vPos.z,vPos.z);
            vec4 pitch=scuff(tar*vec2(.43,.11));
            base=.59*base+vec3(.111,.084,.139)+.109*pitch.r;
            base+=.033*step(.42,abs(fract(tar.x*.29)-.5));
            base+=vec3(.093,.041,.035)*smoothstep(.56,.9,pitch.g);
          }else if(finish< -1.5){
            float blink=finish< -2.5?.26+.74*pow(.5+.5*cos(time*3.73+seed*27.),4.):1.;
            base=vPigment*blink*intensity*(.91+.26*night);
          }
        }

        // Indigo riverfront, a rose middle distance, apricot opening to the west.
        vec3 veil=mix(vec3(.63,.485,.78),vec3(1.,.596,.634),west);
        veil=mix(veil,vec3(1.06,.768,.545),blaze*.74);
        float haze=.073+.089*high+.082*sky+.075*west+.603*range;
        haze+=.34*blaze*(.52+.48*above);
        float waterfront=1.-smoothstep(-4.,87.,vPos.y);
        haze+=.153*waterfront+.062*smoothstep(875.,1670.,d)*(1.-above);
        haze+=.05*above*(1.-range);
        haze+=paint*stain;
        haze*=1.-.53*lit*(1.-range);
        veil=mix(veil,vec3(.67,.431,.736)+west*vec3(.236,.052,-.145),.47*waterfront);
        vec3 air=mix(veil,vec3(.286,.297,.542)+west*vec3(.251,.07,.016),night);
        float pinnacle=smoothstep(.147,.266,elevation)*(1.-smoothstep(996.,1710.,d));
        haze-=.136*pinnacle;
        float mist=clamp(haze*(1.-.19*night),.0,.888);
        #ifdef CROSS_RIVER
          // At the foot of the skyline a continuous, dark riverbank,
          // with rose light in the cross-streets and on the upper glass.
          // Overhead the same haze follows depth rather than the eye.
          float wall=smoothstep(780.,2320.,-vPos.z);
          float capital=smoothstep(48.,278.,vPos.y);
          float spine=smoothstep(1380.,3020.,-vPos.z);
          float bank=(1.-smoothstep(3.,106.,vPos.y))*(1.-wall);
          float streetSun=blaze*(.19+.58*wall+.23*above);
          float climb=.063+.188*high+.147*wall+.24*range+.096*spine;
          float gleam=streetSun*(.26+.12*sky)+.082*west;
          float hazeD=climb+gleam+stain*.81-.118*capital*(1.-wall);
          hazeD+=.11*smoothstep(1200.,2450.,abs(vPos.x));
          hazeD*=1.-.61*lit*(1.-range);
          hazeD*=1.-.54*bank;
          mist=clamp(hazeD*(1.-.18*night),.018,.855);
          if(finish< -1.5 && finish> -3.5)mist*=.6+.23*range;
          vec3 eastShade=mix(vec3(.33,.312,.619),vec3(.71,.392,.61),west);
          eastShade+=streetSun*vec3(.277,.151,.055);
          air=mix(air,eastShade,bank*.79*(1.-night));
          air+=vec3(.041,.016,.018)*wall*(1.-night);
          vec3 dusk=mix(vec3(.101,.108,.309),vec3(.348,.157,.259),west*.88);
          dusk+=vec3(.103,.042,.009)*wall;
          dusk=mix(dusk,vec3(.292,.168,.312),spine*.86);
          air=mix(air,dusk,night);
          // Beyond the last streets the backlit shapes resolve into
          // separate buildings. Keep the glow above their dark bases.
          float local=journey*(1.-smoothstep(124.,934.,separation));

          // Towers seen over the river keep a purple back plane in front of
          // the apricot haze. Keep the last silhouette darker than the horizon.
          float highAir=smoothstep(82.,348.,cameraPosition.y)*paint*(1.-night);
          float inland=highAir*smoothstep(1170.,2210.,separation);
          float hold=.857*inland*(.36+.64*west);
          mist*=1.-hold*(.136+.22*blaze);
          air=mix(air,vec3(.629,.441,.674)+vec3(.212,.018,-.090)*west,hold*.48);
          float stepUp=smoothstep(36.,156.,vPos.y);
          air+=vec3(.103,.048,.004)*hold*blaze*stepUp;

          mist*=1.-local*(.51-.18*above);
          air=mix(air,mix(vec3(.43,.342,.62),vec3(.17,.19,.38),night),
            local*(.62-.39*above));
          // Streets of sodium light from the ferry sheds to the exchange.
          // Keep the upper office windows and the quays on different keys.
          float sodium=night*(1.-smoothstep(29.,132.,vPos.y))*(1.-local);
          float amber=smoothstep(-832.,-175.,vPos.x)*(1.-smoothstep(528.,1009.,vPos.x));
          sodium*=.28+.72*amber;
          air+=vec3(.271,.084,-.052)*sodium;
          base+=max(vec3(0.),base-.224)*vec3(.72,.25,-.31)*sodium;
        #endif
        air=mix(air,mix(vec3(.716,.548,.734),vec3(.245,.238,.457),night),smoothstep(1940.,3660.,d)*(1.-.97*west));
        if(finish< -1.5&&finish> -3.5)mist*=mix(.73,1.08,smoothstep(980.,2150.,d));
        vec3 colour=mix(base,air,mist);
        #ifdef CROSS_RIVER
          colour=inlandAir(colour,base,vPos);
          float lift=1.-smoothstep(1100.,2150.,d);
          float warmLight=lit*lift*(1.-night);
          float sparkle=smoothstep(.56,.82,large.z+.17*bristle.y);
          colour+=warmLight*vec3(.127,.048,.026)*(.27+sparkle);
          if(finish>=0.)colour+=vec3(.05,.017,.075)*paint*(bristle.x-.48);
        #endif
        if(finish>= -1.5){
          colour+=paint*(grain+stain*.38)*vec3(1.,.79,.83);
          colour+=paint*vec3(.059,.02,.041)*(1.-sky)*above*(1.-range)*large.z;
          colour+=.026*sky*vec3(.012,.35,.86);
          colour-=paint*vec3(.056,.037,.021)*pinnacle*(1.-lit)*(1.-night);
        }
        // Basic preview retains the architectural material and window layout.
        vec3 plain=mix(base,mix(vec3(.687,.626,.76),vec3(.24,.29,.39),night),.09+.57*range);
        return mix(plain,colour,paint);
      }
    `;function Ds(e){return new Dt({defines:e.crossing?{CROSS_RIVER:1}:{},uniforms:{time:e.u.time,night:e.u.night,paint:e.u.paint,sun:e.u.sun,...I1(e)},side:m1,vertexShader:`
      uniform float time;
      attribute vec4 design;
      attribute vec2 span;
      attribute vec3 pigment;
      varying vec4 vDesign,vSpan;
      varying vec3 vPos,vPigment;
      void main(){
        vDesign=design; vPigment=pigment; vPos=position;
        vSpan=vec4(uv,span.xy);
        // Keep both ends of an expressway vehicle on the same phase.
        if(design.x < -4.5){
          vPos.x+=mod(4600.*design.z+time*design.y,4600.)-2300.;
          vDesign.y=.024;
        }
        gl_Position=projectionMatrix*modelViewMatrix*vec4(vPos,1.);
      }
    `,fragmentShader:`
      uniform float time,night,paint;
      uniform vec3 sun;
      varying vec4 vDesign,vSpan;
      varying vec3 vPos,vPigment;
      ${e.crossing?Ao+R1:""}
      ${V1}
      void main(){
        vec3 colour=windowInk(vPos,vPigment,vDesign,vSpan);
        #ifdef CROSS_RIVER
          // Continue the colour of the opposite bank around each bend
          // without veiling the red and gold silhouettes at the centre.
          float bend=smoothstep(1160.,2490.,abs(vPos.x));
          colour=mix(colour,dissolve(colour,vPos),bend);
        #endif
        gl_FragColor=vec4(colour,1.);
      }
    `})}const Io=`
vec3 acrossTheWater(){
  vec3 N=normalize(vForm);
  int kind=int(vStone.w)&15;
  bool crystal=kind==6 || kind==7;
  float seed=fract(vSash.w*.258321+.3761);
  float light=fract(vSash.w*.461713+.8231);
  float width=vBays.x, levels=vBays.y;
  float finish=-1.;
  if(kind==1)finish=seed<.6?0.:8.;
  if(kind==2)finish=seed<.5?2.:7.;
  if(kind==3)finish=seed<.36?6.:1.;
  if(kind==4)finish=8.;
  if(kind==5)finish=seed<.6?5.:1.;
  if(kind==6)finish=seed<.35?5.:4.;
  if(kind==7)finish=seed<.52?3.:11.;
  if(kind==8)finish=seed<.5?10.:2.;
  float side=clamp(N.x+.145*N.z,0.,1.);
  float facing=.014+pow(light,4.)*.173;
  facing=mix(facing,.16+.69*seed,smoothstep(.13,.89,side));
  if(light>.904)facing=max(facing,.21+.45*seed);
  vec3 pigment=crystal ? vec3(.158,.189,.339) : vec3(.192,.139,.251);
  pigment+=vTint*vec3(.192,.205,.265)+.118*(seed-.51);
  // The gilt shaft of the exchange and fluted silver metal on the
  // radio hall can catch the sky even on the cool riverward faces.
  float crown=smoothstep(154.,245.,vPoint.y);
  pigment+=vec3(.064,.058,.093)*crown;
  facing+=.092*crown;
  vec2 span=clamp(vCard/max(vec2(1.),vec2(width,levels)),0.,1.);
  vec4 ink=vec4(finish,facing,seed,1.);
  vec4 sheet=vec4(vCard/vec2(32.,64.),span);
  vec3 colour=windowInk(vPoint,pigment,ink,sheet);
  // Narrow tubes of light down the sides of a few stair halls and
  // signs at penthouse level give a different rhythm to each corner.
  float jambNear=min(span.x,1.-span.x)*width;
  float jamb=1.-smoothstep(.1,1.01,jambNear);
  float windowCount=smoothstep(3.,7.,width)*smoothstep(4.,8.,levels);
  float tag=windowCount*smoothstep(.702,.857,fract(seed*13.38));
  float run=smoothstep(.21,.65,span.y);
  float lightbox=1.-smoothstep(.34,1.03,abs((1.-span.y)*levels-1.));
  vec3 cornice=seed<.26 ? vec3(.191,.844,1.41) :
       (seed>.71 ? vec3(1.6,.338,.325) : vec3(1.66,.907,.479));
  float start=.02+.51*fract(seed*3.31);
  float end=start+.21+.27*fract(seed*11.34);
  float bar=lightbox*smoothstep(start,start+.083,span.x)*(1.-smoothstep(end,end+.067,span.x));
  colour+=cornice*tag*(.462*run*jamb+.483*bar)*(.41+night);
  return colour;
}
`,Ro=`
vec3 acrossTheWater(){
  vec3 norm=normalize(vForm);
  float seed=fract(dot(vTint,vec3(2.161,1.913,.571)));
  float light=.022+.07*seed;
  light+=.34*max(.0,norm.x)+.27*max(.0,-norm.z)+.194*max(.0,norm.y);
  vec3 ink=vec3(.134,.105,.216)+vTint*vec3(.322,.308,.351);
  float fire=abs(vSurface.y);
  if(vSurface.x>14.5 && fire==0.)fire=1.;
  float coat=-1.;
  if(fire>0.){
    coat=-2.;
    ink=vTint;
    if(vSurface.y<0.)fire*=mix(.35,1.,night);
  }
  return windowInk(vPoint,ink,vec4(coat,light,seed,fire),vec4(.5));
}
`,Vo=`
uniform sampler2D skylineHeights;
uniform vec4 skylineBounds;

// Reuse the window-reflection plate as a plan of high roofs. Cast
// long, oblique shapes across several blocks of streets in one pass.
float shield(vec3 p,float travel){
  vec3 q=p+sun*travel;
  vec2 st=(q.xz+skylineBounds.xy)*skylineBounds.zw;
  if(min(st.x,st.y)<.0 || max(st.x,st.y)>1.)return 0.;
  float top=texture2D(skylineHeights,st).w*510.-22.;
  return smoothstep(1.1,7.,top-q.y);
}
float boulevardShade(vec3 p){
  float a=max(shield(p,19.),shield(p,52.));
  float b=max(shield(p,107.),shield(p,185.));
  return max(a,max(.85*b,.69*shield(p,281.)));
}
vec3 ribbons(vec2 xz){
  vec2 edge=mod(xz+vec2(932.,691.)+vec2(59.,48.),vec2(118.,96.))-vec2(59.,48.);
  bool alongX=abs(edge.y)<abs(edge.x);
  float u=alongX?xz.x:xz.y, crossway=alongX?edge.y:edge.x;
  float lane=abs(crossway);
  float turn=crossway>.0?1.:-1.;
  float phase=alongX?xz.y-edge.y:xz.x-edge.x;
  float random=fract(phase*.1587);
  float speed=(4.7+random*3.8)*turn;
  float t=(u+phase*4.-time*speed)/(11.+random*18.);
  vec4 bulb=textureLod(stipple,(vec2(floor(t),phase)+.5)/128.,0.);
  float bead=1.-smoothstep(.014,.146,abs(fract(t)-.5));
  float laneLine=1.-smoothstep(.56,2.1,abs(lane-2.1));
  vec3 gas=turn<.0 ? vec3(1.86,.185,.078) : vec3(1.64,1.154,.69);
  float shoulder=1.-smoothstep(.24,1.7,abs(lane-8.16));
  float gleam=1.-smoothstep(.01,.136,abs(fract(u/24.3+random)-.5));
  vec3 lanterns=vec3(1.61,.716,.325)*(.075+.71*gleam)*shoulder;
  float through=1.-smoothstep(2.,8.,lane);
  lanterns+=through*vec3(.168,.066,.037)*(.48+random);
  return (.503+night)*(gas*bead*laneLine*(.21+bulb.r)+lanterns);
}

vec3 acrossTheWater(){
  vec3 norm=normalize(vForm);
  bool street=vPoint.y< -18.5;
  float seed=fract(dot(vTint,vec3(2.161,1.913,.571)));
  float light=.02+.052*seed;
  light+=.37*max(.0,norm.x)+.39*max(.0,-norm.z);
  light+=.028*max(.0,norm.y);
  vec3 ink=vec3(.132,.105,.217)+vTint*vec3(.286,.268,.298);
  if(street){
    float tone=texture2D(stipple,vPoint.xz*vec2(.0018,.0033)).x;
    ink=vec3(.067,.057,.153)+vTint*.151+.06*tone;
    light=.004;
  }
  float coat=!street && norm.y>.96?-4.:-1.;
  vec3 colour=windowInk(vPoint,ink,vec4(coat,light,seed,1.),vec4(.5));
  if(norm.y>.82){
    float shade=boulevardShade(vPoint);
    if(street){
      colour*=.62+.085*night+.31*(1.-shade);
      colour+=ribbons(vPoint.xz);
      float block=smoothstep(.29,.68,scuff(vPoint.xz*vec2(.003,.018)).a);
      colour+=vec3(.161,.082,.079)*block*(.68+.562*night);
    }else{
      // The grain of the roof and a second, thinner tile of roof lights
      // are offset on successive terraces. Metal flashes catch the west.
      float id=fract(seed*13.594+vPoint.y*.16342);
      vec3 tone;
      if(id<.122)tone=vec3(.045,.228,.236);
      else if(id<.35)tone=vec3(.419,.155,.183);
      else if(id<.79)tone=vec3(.131,.121,.273);
      else tone=vec3(.541,.392,.316);
      float y=step(128.,vPoint.y);
      vec2 q=vPoint.xz+id*141.;
      vec4 brush=scuff(q*vec2(.056,.183));
      vec4 vents=textureLod(stipple,(floor(q*vec2(.137,.23))+.5)/128.,0.);
      float flash=smoothstep(.78,.95,vents.x);
      float cut=step(.84,vents.b);
      vec3 metal=mix(tone*.576,tone*(1.14+.53*brush.r),1.-shade);
      metal+=vec3(1.3,.75,.376)*flash*(.51+.37*y)*(1.-shade);
      metal*=1.-.512*cut;
      colour=mix(colour,metal,mix(.617,.43,y)*(1.-night));
      colour*=1.-night*.58;
      colour+=night*vec3(.652,.256,.102)*flash*step(.63,vents.g);
    }
  }
  return colour;
}
`,E1=`
#define air streetAir
${Ut}
#undef air
${R1}
vec3 air(vec3 rgb,vec3 p){
  vec3 wash=streetAir(rgb,p);
  float river=smoothstep(-698.,-474.,cameraPosition.z);
  float nearPier=1.-smoothstep(695.,1000.,-p.z);
  float distanceToEye=length(p-cameraPosition);
  float depth=smoothstep(68.,209.,distanceToEye)*(1.-smoothstep(336.,630.,distanceToEye));
  float transparent=depth*nearPier*river;
  return inlandAir(mix(wash,rgb,.53*transparent),rgb,p);
}
`,Eo=`
void main(){
  float reach=length(vPoint.xz-cameraPosition.xz);
  float west=smoothstep(.085,.62,(cameraPosition.z-vPoint.z)/max(.1,reach));
  float openWater=smoothstep(-790.,-534.,cameraPosition.z);
  float glaze=smoothstep(235.,627.,reach)*west*mix(.35,1.,openWater);
  if(glaze<1.)nearElevation();
  if(glaze>0.){
    vec4 farView=vec4(acrossTheWater(),1.);
    gl_FragColor=glaze>=1.?farView:mix(gl_FragColor,farView,glaze);
  }
}
`;function Yt(e,o,t){Object.assign(o.uniforms,I1(e)),o.defines.CROSS_RIVER=1,o.fragmentShader=o.fragmentShader.replace(Ut,E1),o.fragmentShader=`#define main nearElevation
`+o.fragmentShader+`
#undef main
`+V1+t+Eo}function Us(e){const o=e.material({name:"Fittings along the river"});return o.uniforms.strokeSheet&&Yt(e,o,Ro),o}function Fs(e,o){if(o.uniforms.strokeSheet){const{map:t,grid:n}=Rt(e,T1);o.uniforms.skylineHeights={value:t},o.uniforms.skylineBounds={value:n},Yt(e,o,Vo)}return o}function Ws(e){const o=D0(e),t=o.material;return t.uniforms.avenueMap&&Yt(e,t,Io),o}const Vt={A:"M0 10L3.35 0H3.65L7 10M1.4 6.4H5.6",B:"M0 0H3Q6.3 0 6.3 2.3Q6.3 4.6 3 4.6H0M3 4.6Q7 4.6 7 7.2Q7 10 3.4 10H0 M0 0V10",C:"M6.6 2Q5.7 0 3.6 0Q0 0 0 5T3.55 10Q5.7 10 6.8 7.7",D:"M0 0H2Q6.7 0 6.7 5T2 10H0Z",E:"M6.1 0H0V10H6.2M0 4.6H4.9",F:"M6 0H0V10M0 4.6H4.8",G:"M6.5 2Q5 0 3.7 0Q0 0 0 4.8Q0 10 3.4 10Q5.7 10 6.55 8V5.8H3.8",H:"M0 0V10M6.7 0V10M0 4.65H6.7",I:"M0 0H3.4M1.7 0V10M0 10H3.4",J:"M1.9 0H6.5M5.1 0V6.7Q5.1 10 2.6 10Q.5 10 0 7.5",K:"M0 0V10M6.3 0L0 6.5M2.5 4L6.7 10",L:"M0 0V10H5.8",M:"M0 10L.4 0L4.2 7.4L7.9 0L8.5 10",N:"M0 10V0L6.7 10V0",O:"M3.6 0Q7.1 0 7.1 5T3.6 10T0 5T3.6 0Z",P:"M0 10V0H2.7Q6.5 0 6.5 2.9T2.7 5.8H0",Q:"M3.6 0Q7.1 0 7.1 5T3.6 10T0 5T3.6 0ZM4 7.5L7.6 10.8",R:"M0 10V0H2.7Q6.4 0 6.4 2.5T2.7 5H0M2.8 5L6.9 10",S:"M6.1 1.6Q5.3 0 3.2 0Q.25 0 .25 2.3Q.25 4 3.2 4.8T6.6 7.5Q6.6 10 3 10Q1 10 0 8.1",T:"M0 0H7M3.5 0V10",U:"M0 0V6.35Q0 10 3.4 10T6.7 6.35V0",V:"M0 0L3.65 10L7.2 0",W:"M0 0L2.1 10L4.8 2L7.55 10L9.65 0",X:"M0 0L6.9 10M6.85 0L0 10",Y:"M0 0L3.55 5.15L7 0M3.55 5.15V10",Z:"M0 0H6.5L0 10H6.7","&":"M7.8 10L2.6 4Q.95 2.1 2 1Q2.8 -.15 4.3 0T6 1.7Q6 3.1 2.7 4.8Q0 6.1 0 7.6Q0 10 3.1 10Q5.8 10 7.4 5.8M6.25 5.7H8.6",0:"M3 0Q6 0 6 5T3 10T0 5T3 0Z",1:"M0 2.55L2.4 0V10M0 10H5",2:"M0 2.1Q.65 0 3 0Q6 0 6 2.6Q6 4.1 4.1 5.9L0 10H6.1",3:"M0 1.2Q1.5 0 2.95 0Q6 0 6 2.2T2.6 4.7Q6.3 4.7 6.3 7.3Q6.3 10 2.8 10Q1 10 0 8.4",4:"M4.8 10V0L0 6.75H6.85",5:"M5.9 0H.9L.4 4.5Q1.9 4 3.3 4Q6 4 6 6.7T3 10Q1 10 0 8.4",6:"M5.6 1Q4.3 0 3.5 0Q.1 0 .1 6Q.1 10 3 10Q6 10 6 6.9Q6 4 3.3 4Q1.2 4 .15 6",7:"M0 0H6.2L1.8 10",8:"M3 4.6Q.2 4.6 .2 2.3Q.2 0 3 0T5.8 2.3Q5.8 4.6 3 4.6Q0 4.6 0 7.4Q0 10 3 10T6 7.4Q6 4.6 3 4.6",9:"M.5 9Q1.5 10 2.4 10Q6 10 6 4Q6 0 3 0Q0 0 0 3T3 6Q5.5 6 6 4"},Et={I:3.5,M:8.7,W:9.7," ":3.8,"&":8.7,L:5.7,F:6,E:6,T:7,1:5},Ct={a:"M5 5Q4 2 1.7 4.4T.6 9Q2 10.9 5.1 4Q4 11 7.1 8",b:"M0 9Q2 4 2 1Q1 -1 .4 2Q.1 4 0 9Q1.8 2 4 4Q6.3 6 3 9Q.9 10.5 0 8.2M4 8.1Q5.8 9 7.5 7.5",c:"M4.8 5.6Q4.5 2 1.7 4.5T1 9Q3.1 10.5 6.9 7.8",d:"M4.6 5.6Q4 2.4 1.6 4.6T.6 9Q2 10.5 5 4L6 0Q3.6 11.4 7.7 7.8",e:"M.2 7Q5.6 6.4 4 4.1Q2 2.9 .5 5.6T1.6 9.1Q4 9.9 7 7.8",f:"M5 1Q4 -1 2.7 1.5Q1 4 .2 11.3Q-.1 13.3 1.6 12Q2.7 10 1 8Q4 9 6 7.2M.3 4.1H5.4",g:"M4.8 5.6Q4 2 1.4 4.4T.6 9Q2 10.4 5 4Q4 12.7 1.2 12.7T3 10L7.3 7.3",h:"M.6 0Q1.6 1 0 9Q2.2 2.6 4.4 4Q5 4.5 4.4 7.7T7.5 7.5",i:"M1.7 4Q-.3 12 5.5 7.6M2.3 .7V1.1",j:"M2.8 4Q3 14 0 12.4Q-1.1 11.8 1 10L6 7.7M3.1 .7V1.1",k:"M1 0Q1.1 5 .1 9M.4 7L5 3.7M2.5 5.7Q4 11.5 7.4 7.6",l:"M.5 7Q4 4 2 0Q1 0 .3 5T5.1 7.7",m:"M0 4.1V9Q3 1.1 3.6 4.7Q4 7 3.5 9Q6.1 1.9 7.2 4.5Q7.5 5 7 7.5T10 7.5",n:"M0 4V9Q3.6 1 4.5 4.7Q4.9 5.9 4.5 7.8T7.5 7.7",o:"M3.1 3.9Q.4 3.3 .3 6.8Q0 10 2.4 9.4Q5 8.8 4.8 5.9T2.7 4Q2.9 6.9 7 6",p:"M.7 4L0 12M.6 7.1Q3 2.2 4.5 4T3.9 8.8Q2 10.3 .9 8.4Q4 9.5 7.3 7.7",q:"M4.8 5Q3.2 2.3 1.2 5T1.5 9Q3 9.5 5 4.4L4.6 12.1M4.8 10L7.6 7.5",r:"M-.7 7Q2 5 1 3.5Q-1 4 2.7 4.9L4.2 5Q2 11.5 7.2 7.6",s:"M-.3 6.7L3.7 3.1Q2.3 4.2 4.1 6.1T4 9Q1.5 10.3 .6 8.5Q4 9.4 7 7.5",t:"M2.4 .7L1 7.3Q.6 11 6 7.9M0 4H4.7",u:"M.8 4Q-1.2 10 1.5 9T5 4Q4 11.6 7.5 7.5",v:"M.6 4Q.6 7.4 2 9Q5.6 6.2 4.8 4Q4.6 6 7.4 5",w:"M.5 4Q-1 11.2 2.5 8.6Q4 7 3.9 4Q3.8 10.5 6 9Q8.6 7.3 7.5 4Q7.7 5.6 10 5",x:"M0 4L5.1 9M5 4L0 9",y:"M.5 4Q-.4 9 1.1 9T5 4Q5 12.7 1.7 12.7T2.9 10.4L7.4 7.7",z:"M0 4H5L0 9Q5 8 4.5 10T1.8 12.5Q.5 12.3 2.6 10.6L7.8 7.7"},B1={};function Bt(e,o,t,n,s,i,r,l=1.52,a=2.9,c=0){let h=-a;for(const d of o)h+=(Et[d]??6.83)+a;e.save(),e.translate(t,n-i*.5),e.scale(s/h,i/10),e.transform(1,0,-c,1,5*c-h*.5,0),e.strokeStyle=r,e.lineWidth=l,e.lineJoin=l>1.7?"round":"bevel",e.lineCap="square";for(const d of o)Vt[d]&&e.stroke(B1[d]??=new Path2D(Vt[d])),e.translate((Et[d]??6.83)+a,0);e.restore()}function Bo(e,o,t){const n=o.toLowerCase().replace(/(?:^| )[a-z]/g,l=>l.toUpperCase()),s=l=>l===" "?5.4:Ct[l]?"ilj".includes(l)?4.5:l==="m"||l==="w"?9.4:6.85:(Et[l]??6.83)+2.4;let i=0;for(const l of n)i+=s(l);const r=Math.min(202,i*3.5);e.save(),e.translate(129-r*.5,12),e.scale(r/i,2.92),e.transform(1,-.035,-.27,1,1,0),e.strokeStyle=t,e.lineJoin=e.lineCap="round";for(const l of n)l!==" "&&(e.lineWidth=Ct[l]?1.29:1.36,e.stroke(B1[l]??=new Path2D(Ct[l]||Vt[l]))),e.translate(s(l),0);e.restore(),/[gjpqy]/.test(n)||(e.beginPath(),e.moveTo(121-r*.48,43),e.quadraticCurveTo(104,38,137+r*.49,39),e.quadraticCurveTo(103,40,121-r*.48,43),e.fillStyle=t,e.fill())}function Oo(e){e.fillStyle="#000",e.fillRect(0,768,1024,384),e.save(),e.globalCompositeOperation="lighter";for(let o=0;o<96;o++){const t=o%32,n=["#f00","#0f0","#00f"][Math.floor(o/32)],s=Math.floor(o/6),i=U0[s][1+o%6],r=s===7||s===9||s===11||s===13||s===15,l=(o%7===1||o%7===5)&&!r?.166:0,a=r?1.12:[1.55,2.12,1.51,1.87,2.03,1.74][o%6],c=r?4.4:a+.96,h=Math.min(213,i.length*(r?22:23));e.save(),e.translate(256*(t%4),768+48*Math.floor(t/4));const d=(s<5||s===12||s===15)&&o%3!==1;if(d)Bo(e,i,n);else if(s===6||s===5||s===14){Bt(e,i,128,24,h*.88,31,n,2.1,3.5,l),e.fillStyle=n;for(let f=0;f<3;f++)e.fillRect(10,17+f*6,13+f*1.5,2.4),e.fillRect(246,17+f*6,-13-f*1.5,2.4)}else Bt(e,i,128,24,h,r?24:28,n,a,c,l);if(!d&&h<196&&s!==6&&s!==5&&s!==14){e.fillStyle=n;for(const f of[21,235])e.save(),e.translate(f,24),e.rotate(Math.PI*.25),e.fillRect(-3,-3,6,6),e.restore()}e.restore()}e.restore()}const V="#211929",te="#453247",D="#ce8455",W="#ffcb78",U="#fff2bb",Se="#529792",fe="#922f48",i1=[Se,"#a65546","#506584","#9b883f","#d7a665",te,"#ee7647","#ceb898","#83473d",fe];function qo(e,o){function t(v,p,g,L,M){e.fillStyle=M,e.fillRect(v,p,g,L)}function n(v,p,g,L,M,b,x=!1){const S=e.createLinearGradient(v,p,v+(x?g:0),p+(x?0:L));S.addColorStop(0,M),S.addColorStop(1,b),t(v,p,g,L,S)}function s(v,p,g,L,M,b=0){e.beginPath(),e.ellipse(v,p,g,L,b,0,Math.PI*2),e.fillStyle=M,e.fill()}function i(v,...p){e.beginPath(),e.moveTo(p[0],p[1]);for(let g=2;g<p.length;g+=2)e.lineTo(p[g],p[g+1]);e.closePath(),e.fillStyle=v,e.fill()}function r(v,p,...g){e.beginPath(),e.moveTo(g[0],g[1]);for(let L=2;L<g.length;L+=2)e.lineTo(g[L],g[L+1]);e.lineWidth=p,e.strokeStyle=v,e.stroke()}function l(v,p,g,L){const M=e.createRadialGradient(v,p,0,v,p,g);M.addColorStop(0,L),M.addColorStop(1,L.slice(0,7)+"00"),t(v-g,p-g,g*2,g*2,M)}function a(){return i1[Math.floor(o()*i1.length)]}function c(v,p,g,L,M,b=U,x=1.48){Bt(e,v,p,g,L,M,b,x)}function h(v,p,g,L,M){t(v-2,p-2,g+4,L+4,V),t(v,p,g,L,M),t(v+2,p+2,g-4,L-4,a()),s(v+g*.6,p+L*.42,g*.245,L*.28,a()),i(W,v+2,p+L*.7,v+g*.46,p+L*.42,v+g-2,p+L*.69,v+g-2,p+L-2,v+2,p+L-2),t(v+2,p+2,g*.55,2,U)}function d(v,p,g,L=V){t(v-.65,0,1.3,p,V),i(L,v-g*.3,p-5,v+g*.3,p-5,v+g,p,v-g,p),l(v,p+2,g*2.8,"#ff9d40aa"),s(v,p+.7,g,1.4,U),s(v,p+2,g*.28,2.5,U),i("#ffcc681d",v-g,p+2,v+g,p+2,v+2.7*g,92,v-2.7*g,92)}function f(v,p,g,L){e.save(),e.translate(v,p),e.scale(L*g,g);const M=o()<.5?V:"#382436";i(M,-9,58,-9,22,-12,18,-11,11,-4,7,-3,0,3,0,3,7,10,11,12,17,7,33,11,58),s(0,-4,5,7.2,M,-.17),s(-1.7,-7,4.4,4.9,M),o()<.64&&s(-6,-8,3.6,3.6,M),i(M,2,-6,6.9,-2.5,4.4,-1.75,3,-1),i(M,6,11,11,13,16,26,27,29,28,32,13,31,6,22),r("#d2794e",1,-11,16,-10,11,-5,8),r("#e98b5c",.8,2,-10,4,-7,4.3,-5),e.restore()}function m(v,p,g,L,M){for(let b=0;b<L;b++){const x=a(),S=v+(b+.5)*g/L,P=g/L*.71,j=M*(.56+.45*o());t(S-P*.17,p-j,P*.34,j*.54,x),t(S-P*.5,p-j*.68,P,j*.68,x),t(S-P*.5,p-j*.51,P*.62,j*.26,U),t(S-P*.37,p-j*.7,.75,j*.61,W),t(S-P*.17,p-j,P*.48,1.26,D)}}function u(v,p,g,L=!1){e.save(),e.translate(v,p),e.scale(g,g);const M=[Se,"#30565a","#264247","#80a65a","#aec080","#3d694f"];for(let b=0;b<19;b++){const x=(o()-.5)*2.5,S=12+o()*25,P=Math.sin(x)*S,j=-S*Math.cos(x);if(r("#397166",.9,0,1,P,j),s(P,j,2.65+o()*2,6+o()*5,M[b%6],x),L&&b%3!==1){const R=[fe,"#d95f4f",W,"#f6a6a1",U][b%5];s(P,j-5,6,4,R),s(P-1,j-6,4.5,4,R),s(P+.5,j-5,2.5,2,D),s(P-3,j-7,1.5,1.3,U)}}i(V,-11,-1,11,-1,8,16,-7,16),t(-12,-2,24,3,te),t(-10,-2,9,1,D),e.restore()}function y(v,p=te){t(3,v,122,7,p),t(3,v,122,1.5,W),t(3,v+6,122,2,V),t(7,v+2,52,1,D)}function w(v,p,g,L){let M=v;for(;M<v+g-3;){const b=L*(.65+.32*o()),x=o()*5+2;t(M,p-b,x,b,a()),t(M,p-b+2,x,1,U),t(M,p-b+4,1,b*.34,W),t(M,p-3,x,1,te),M+=x+.9}}function z(v){const p=v===7||v===13,g=v===6,L=v===14||v===9||v===2,M=L?"#c0e7e4":g?"#ff6a5a":"#ffe69f",b=L?"#507b85":g?"#70233e":p?"#a2725f":"#995139";n(0,0,128,128,V,b),n(0,20,128,57,te,b),n(0,78,128,50,b,V);for(let x=9;x<135;x+=36)t(x,8,1.3,85,"#1f192957"),t(x+1.3,9,.7,86,"#ffce803c");if(p){for(const x of[11,47,83])n(x,22,31,64,V,"#8c6552"),t(x+1,24,29,57,D),n(x+2,25,27,56,"#4d3346","#b2714f",!0),t(x+15,25,1.18,56,te),t(x+5,23,19,1,U);for(const x of[5,42,78,114])t(x,14,7,79,"#362737"),t(x,18,1.3,72,W),t(x+1.8,27,3.5,18,U),l(x,36,18,"#ffb45e88");n(0,85,128,43,"#3d2b3d","#926044");for(let x=-5;x<=5;x++)r(V,.75,64+x*11,84,64+x*30,128);t(0,91,128,1,D),t(0,105,128,2,V),v===13&&u(103,87,.77)}else if(v===0){for(let x=30;x<86;x+=6)for(let S=x%12?-3:4;S<130;S+=14)t(S,x,13,5.35,o()>.54?"#88453c":"#6b3839");s(60,69,35,31,D),s(60,69,32,28,V),l(58,73,44,"#ff8538ce");for(let x=33;x<87;x+=4)s(x,73,3+o()*3,3+o()*8,o()>.5?W:"#d8512d",o()*.6);t(22,74,75,5,V),t(25,74,52,1,U);for(let x=0;x<6;x++){const S=95+x*4.5;r(D,4,S,83,S+3,59-7*o())}f(22,52,.83,1),y(83),t(0,90,128,16,te)}else if(v===1){for(let x=12;x<115;x+=34){t(x-1,28,33,34,D),t(x,29,31,32,"#283643"),t(x+5,33,19,2,U);for(let S=39;S<57;S+=4)t(x+3,S,10+o()*7,.85,"#bfbdab"),t(x+23,S,5,.85,W)}t(54,63,47,24,V),n(55,64,43,11,U,"#8b6561");for(let x=57;x<92;x+=7)t(x,57,6,5,U),t(x,61,6,1,D),t(x,.5+66,3,3,x%2?fe:Se);for(let x=63;x<103;x+=14)t(x,77,6,7,W),t(x-1,76,8,2,U);t(35,70,11,16,Se),i(V,32,58,50,58,46,69,36,69),f(25,52,.78,1),y(85),n(0,92,128,37,"#614043",V);for(let x=0;x<128;x+=8)t(x,93,1.6,29,"#352234")}else if(v===2){n(0,26,128,44,"#789dad","#3b475f");for(let x=10;x<128;x+=16)t(x,26,.8,49,"#93cbd1");for(let x=30;x<74;x+=6)t(4,x,119,.8,"#3a5861");for(const x of[29,63,97])t(x,16,1.5,31,V),s(x,41,10,10,V),s(x,41,8,8,U),r(fe,1.6,x,43,x-4,36),r(V,.8,x-11,58,x,49,x+11,58),t(x-11,58,22,3,Se);f(78,62,.76,1);for(let x=0;x<83;x++)s(7+o()*116,72+o()*15,4,2.2,o()<.51?"#a2cfd3":"#818da0",o()*1.3);y(84),n(0,92,128,30,Se,V)}else if(v===4||v===15){if(n(4,24,120,74,"#2a273b","#7d4242"),t(9,35,110,2,D),v===4)for(let x=14;x<118;x+=9)t(x,37,1,7,D),i(a(),x-3,42,x+5,42,x+8,53,x+5,79-o()*12,x-5,80-o()*12,x-6,50),t(x-3,46,1.5,27,"#ffcf902b");else for(let x=57;x<97;x+=22){for(let S=13;S<121;S+=13){const P=a(),j=12+7*o();t(S-2,x-j,5,j,P),s(S,x-6,o()*2+4,6,P),t(S-3,x-j,6,1.5,U),s(S-2,x-9,1,2,W)}t(7,x,114,2,D)}f(83,63,.72,-1),y(94)}else if(g){for(let x=0;x<128;x+=10)n(x,19,10,81,"#551831","#bc3836",!0);l(57,61,45,"#fda850b5");for(let x=0;x<4;x++){const S=12+x*35;f(S,54+o()*8,.72,x%2?1:-1),s(S+8,78,8,10,V),r(D,1.5,S+9,77,S+23,66)}t(0,95,128,17,V);for(let x=6;x<124;x+=9)s(x,97,1.6,1.5,U)}else if(v===8||v===11){n(5,24,118,66,"#4c2834","#a57548");for(let x=0;x<4;x++){const S=18+x*30,P=43+16*o();v===8?(t(S-1,26,2,42,V),s(S,P+10,6,9,"#532538"),s(S,P+19,8,8,"#703144"),r(W,1,S-2,P+18,S-2,28),s(S-4,P+20,2,3,"#aa7251")):(t(S-12,28,23,46,"#2d2030"),s(S,42,8,8,"#b49c7a"),r(V,1.6,S-2,38,S,42,S+5,43),r(D,1,S,57,S-2,68),s(S-2,68,2.6,2.6,W))}y(75),f(30,60,.71,1),y(98)}else if(v===9){for(let x=7;x<112;x+=39)h(x,35+o()*12,31,37,a());n(0,84,128,44,D,te),f(96,54,.93,-1)}else if(v===14){for(let x=6;x<124;x+=24)n(x,22,21,39,"#82969b","#516581"),t(x+10,22,1.4,40,te),t(x,39,21,1.4,te);for(let x=0;x<38;x++)t(6+o()*109,60+o()*21,3+o()*8,8+o()*18,a());y(86),f(35,55,.82,1)}else{t(7,30,114,58,V);for(let x=0;x<3;x++){const S=44+x*17;if(v===10||v===5)w(10,S,108,14);else if(v===3)for(let P=15;P<100;P+=31)u(P+8,S-4,.38,!0);else m(9,S,110,16,13);t(8,S,112,2.6,"#96563e"),t(8,S,112,.85,W)}v!==10&&f(52+o()*30,53,.93,-1),v%3!==2&&f(16,61,.84,1),n(0,85,128,24,V,te),t(0,85,128,2.8,D),t(28,85,66,.9,W)}if(p)t(0,13,128,2,M),l(74,14,55,"#ffbe676e");else for(let x=0;x<3;x++)d(16+x*47,20+o()*16,6+o()*6,v%2?V:D);for(let x=6;x<121;x+=27)s(x,13,4,1,M);for(let x=0;x<62;x++)t(4+o()*117,10+o()*105,1+o()*8,.7,x%2?"#ffd8b749":"#281d393d");n(0,0,128,17,"#241731ab","#24173100"),n(0,104,128,24,"#24173100","#241731ad")}function k(v){if([0,3,4,5,7,10,13,14,15,19].includes(v)&&(n(5,108,118,20,te,V),t(5,108,118,2.5,D)),v===0){i("#734138",7,82,117,78,123,117,3,117);for(let p=0;p<2;p++){const g=84+20*p;for(let L=0;L<7;L++){const M=12+17*L;s(M,g,8,6,"#a84a31",-.32),s(M-1,g-2,7,4.9,p?D:W,-.37);for(let b=-3;b<4;b+=3)r(U,.94,M+b-2,g-4,M+b+1,g-1)}y(g+6),t(31+p*42,g+5,15,8,U),t(34+p*42,g+7,8,1.5,fe)}for(let p=8;p<60;p+=8){const g=(p-30)*.37;r(D,7,p,81,p+g,43-o()*14),r(W,3,p-1,78,p+g-1,42)}t(3,66,58,7,"#d39243"),t(3,69,58,2,te)}else if(v===1||v===20||v===12){v!==20&&f(96,59,.99,-1),v!==1&&f(24,63,.92,1);for(const p of[11,113])t(p-4,78,8,41,V),t(p-2,78,2,30,"#975649");s(64,94,38,5,"#492a31"),t(58,95,11,33,"#302532"),t(59,96,1.7,31,D),t(25,92,78,2,D);for(const p of[45,81])s(p,91,10,1.5,U),s(p+5,86,3.5,2.9,W),t(p-5,83,11,7,U),t(p-5,88,9,2,"#d1977a");v===12&&(t(60,80,7,12,te),t(62,73,3,11,te),t(60,85,6,4,D)),v!==1&&d(51,32,13,fe)}else if(v===2){for(const p of[25,60,95])r(V,.78,p,0,p,46),i(p===60?fe:Se,p-9,32,p+9,32,p+3,42,p+11,53,p+7,62,p,69,p-7,62,p-10,56,p-3,42),s(p+3,60,1.7,1.7,W),r(U,1.4,p-2,43,p-6,53,p-5,57);i(Se,7,78,122,78,114,111,14,111);for(let p=0;p<52;p++)s(10+o()*108,80+o()*13,5,2.6,a(),o()-.7);t(7,93,116,6,te),c("FRESH",64,104,51,8,U)}else if(v===3){for(let p=0;p<3;p++)u(23+p*39,103-p*5,1.08+o()*.38,!0);y(117)}else if(v===4){for(const p of[36,89]){const g=p===36?fe:"#4e767e";t(p-2,36,4,72,D),s(p,29,6.5,9,te),i(g,p-6,40,p-18,46,p-22,75,p-14,75,p-11,56,p-7,69,p-16,95,p+17,95,p+9,67,p+12,52,p+18,74,p+22,74,p+19,47,p+6,39),i(U,p-5,39,p+6,39,p,58),r(D,1.7,p-9,43,p,59,p+10,42),t(p-12,66,24,2,V)}y(109);for(const p of[17,58,99])h(p,94,17,12,a())}else if(v===5){for(let p=0;p<3;p++){const g=7+p*39,L=p===1?57:65;t(g,L,33,40,a()),s(g+16,L+16,15,15,V),s(g+16,L+16,5.4,5.4,p%2?W:fe),s(g+16,L+16,1.2,1.2,U),r("#94c4bf",1.2,g+5,L+13,g+11,L+8),t(g+2,L+33,20,2,U)}y(97),w(7,119,112,17)}else if(v===6||v===8)e.save(),e.translate(v===6?79:55,81),e.rotate(v===6?.37:-.21),t(-2,-61,4,68,V),s(0,-63,4,5,D),r(W,1,-1,-62,-1,20),s(0,-13,14,13,D),s(0,7,18,19,"#a04332"),s(-2,5,14,14,D),t(-2.7,-48,5.4,51,V),r(V,1.4,-10,4,-7,-3,-8,-5),r(V,1.4,7,3,9,-3,8,-6),r(W,.72,0,-51,0,12),t(-6,10,12,2,te),i(V,-4,15,5,15,2,26,-1,26),t(-1,24,2,12,V),e.restore(),r(W,1.6,21,106,33,41),r(V,1.2,24,111,34,39),v===6&&(f(38,44,1.17,1),r(V,2,60,38,59,120),s(58,39,5,3.3,V));else if(v===7){for(const p of[25,64,103]){const g=p===64?59:76;t(p-15,g+24,30,111-g-24,"#533141"),i(V,p-5,g-7,p+6,g-7,p+17,g+3,p+8,g+25,p-8,g+25,p-15,g+4),r(D,1.3,p-10,g-3,p-6,g+7,p,g+12,p+7,g+7,p+10,g-3),i(W,p,g+10,p+3,g+14,p,g+18,p-3,g+14),s(p-1,g+13,1.3,1.3,U),l(p,g+13,8,"#fff5a885")}y(111)}else if(v===9)for(const p of[34,83])r(V,2,p,30,p-15,119),r(V,2,p,30,p+14,119),r(D,1,p,30,p-15,119),r(D,1,p,30,p+14,119),h(p-19,p<40?44:63,43,45,D);else if(v===10){t(3,69,122,43,te);for(let p=0;p<2;p++){const g=79+28*p;w(6,g,114,28),y(g)}h(19,50,21,34,U),h(39,58,20,27,U)}else if(v===11)for(let p=0;p<3;p++){const g=24+p*40,L=p===1?51:68;t(g-2,0,4,L+28,V),s(g,L,19,19,D),s(g,L,17,17,V),s(g,L,15.5,15.5,p%2?U:W);for(let M=0;M<12;M++)s(g+13*Math.cos(M*Math.PI/6),L+13*Math.sin(M*Math.PI/6),1,1,V);r(V,1.6,g-6+p*6,L-6,g,L,g+10,L+4-p*4),s(g,L,1.6,1.6,V),s(g,L+31,5,5,W)}else if(v===13||v===19){f(30,56,.76,1),n(4,80,120,36,"#b57647",V,!0),y(78);for(let p=0;p<4;p++)t(24+p*26,88,1.5,27,D);t(79,59,2,21,D),i(W,68,60,73,47,86,47,91,60),l(80,58,21,"#ffad506a"),t(66,59,27,1.6,U),s(56,76,6,3,D),t(55,71,2,4,V)}else if(v===14){t(4,43,120,79,te);for(let p=10;p<116;p+=9){const g=46+o()*6;t(p,g,4,24,a()),t(p-1,g,6,9,D)}m(7,99,76,7,22),t(84,81,33,20,fe),t(84,84,33,3,W),y(101)}else if(v===15){for(let p=0;p<5;p++){const g=17+p*23,L=83-o()*29,M=[U,Se,fe,W,"#c79387"][p];i(M,g-6,L,g+5,L,g+3,L+8,g+9,L+17,g+7,99,g-6,99,g-9,L+18,g-3,L+7),r(V,1.3,g-7,L+16,g+7,L+16),r(U,1,g-5,L+15,g-6,L+24)}y(100)}else if(v===16)u(61,88,1.73);else if(v===17){for(let p=6;p<123;p+=11)n(p,10,11,110,"#734233da","#ffd299f2",!0);for(let p=6;p<123;p+=11)s(p+5,117,5,3,D)}else if(v===18)f(62,43,1.39,1),u(100,102,.71);else if(v===21){for(let p=3;p<82;p+=6)t(0,p,128,4.4,"#ad886eef");for(const p of[18,108])t(p,0,1.5,82,te)}else if(v===22)for(let p=-16;p<=16;p++)r("#282232cf",1.54,p*10,0,p*10+124,128),r("#282232cf",1.54,p*10,0,p*10-124,128);else if(v===23){t(0,0,128,128,V);for(let p=0;p<128;p+=8)n(0,p,128,6,"#ad8971","#483244"),t(2,p+3,45,1,D)}}function T(v){if(v===6)return Do(e);if(v===7){for(let g=0;g<10;g++)c(String(g),12.8+g%5*25.6,32+64*Math.floor(g/5),17,37,U,1.7);return}t(0,0,128,128,v===3?fe:v===4||v===5?"#d9bf97":V);for(let g=0;g<120;g++)t(o()*127,o()*127,o()*10,.7,"#ffbe8b22");if(v===0){s(63,56,36,36,fe);for(let g=0;g<6;g++)t(28,53+g*4,72,1.5,V);f(56,40,.97,1),c("LATE SET",61,19,96,12),c("FRI   SAT",64,96,68,12,W)}else if(v===3)c("OPEN",64,47,86,26),c("TILL LATE",64,83,80,9,W);else if(v===5)c("SALE",64,46,94,26,fe,2),c("LAST DAY",64,78,78,11,V);else if(v===4)t(6,13,114,21,V),c("NOTICE",64,24,74,11,U),c("DELIVERIES",64,56,101,12,V),c("8 TO 4",64,86,80,18,fe);else{c(v===1?"HOURS":"TODAY",64,24,82,17,W);for(let g=47;g<100;g+=11)t(21,g,35+o()*26,1.6,U),t(87,g,20,2,U)}t(12,109,104,2,v===4||v===5?V:W),t(19,114,90,1,v===4||v===5?V:W)}return{room:z,front:k,paper:T}}function Do(e){const o=["M4 19Q4 8 16 8T28 19L25 22H7ZM9 11L13 15M14 9L18 14M20 9L23 13M6 25H26","M5 13H22V17Q22 23 14 23T5 17ZM22 14Q29 12 28 17T21 20M6 26H24M12 10Q9 7 12 5M17 10Q20 8 17 5","M5 16Q13 5 22 15L27 11V22L22 18Q12 27 5 16ZM10 15L11 15M14 12Q17 16 14 21M7 25Q10 23 14 25T23 25","M13 12C9 1 23 3 19 12C31 6 30 21 19 17C25 24 9 25 13 17C2 22 1 7 13 12ZM16 22V28L23 24","M8 7L24 24M24 7L8 24M6 6A4 4 0 1 0 12 12A4 4 0 1 0 6 6M26 6A4 4 0 1 1 20 12A4 4 0 1 1 26 6","M5 16A11 11 0 1 1 27 16A11 11 0 1 1 5 16M12 16A4 4 0 1 1 20 16A4 4 0 1 1 12 16M9 14L13 9M19 23L23 18","M12 21V10L25 6V18M12 14L25 10M12 21Q11 17 6 21T9 26Q12 25 12 21ZM25 18Q24 15 20 18T21 23Q25 23 25 18Z","M5 12L10 6H22L27 12L16 26ZM5 12H27M16 26L12 12L16 6L20 12L16 26","M5 21Q7 12 15 13Q20 11 19 17Q18 26 11 27Q5 28 5 21ZM14 18L26 6M21 6L26 11M7 20L12 25","M5 6H27V23H5ZM6 20L13 13L21 22M17 17L21 14L27 20M15 23V27M11 27H20M19 10H21","M5 8Q13 7 16 10Q23 7 27 8V23Q20 21 16 25Q10 22 5 23ZM16 10V25M8 12H12M8 16H12M20 13L24 12","M6 16A10 10 0 1 1 26 16A10 10 0 1 1 6 16M16 10V16L22 18M12 4H20M12 28H20","M4 20Q4 9 16 9T28 20ZM5 24H27M15 6H17M10 17Q10 14 14 13","M7 6H14M18 6H25M11 7V25M21 7V25M11 16H21M7 26H14M18 26H25","M7 5Q3 15 12 14L22 26L26 22L15 12Q17 4 9 5L12 9L9 11L7 5ZM7 25L12 19M18 11L25 5","M12 6H20L18 10Q17 13 23 17Q26 20 21 26H11Q6 21 9 17Q15 13 14 10ZM10 18H22M13 22H19"];e.lineCap=e.lineJoin="round",e.strokeStyle="#fff",e.lineWidth=1.84;for(let t=0;t<o.length;t++)e.save(),e.translate(32*(t%4),32*Math.floor(t/4)),e.stroke(new Path2D(o[t])),e.restore()}function Uo(e){const o=document.createElement("canvas");o.width=1024,o.height=1152;const t=o.getContext("2d",{willReadFrequently:!0});for(let s=0;s<48;s++){t.save(),t.translate(128*(s%8),128*Math.floor(s/8)),t.beginPath(),t.rect(0,0,128,128),t.clip();const i=qo(t,We(91711+s*51679));s<16?i.room(s):s<40?i.front(s-16):i.paper(s-40),t.restore()}Oo(t);const n=new Ft(o);return n.name="Shop windows and gold lettering",n.anisotropy=e.low?2:4,n}const Fo=[16507594,16371115,14148863,16177597,15719875,11782637,16758677,16772313,16762520,15330559,16702126,16768951,16761239,16768957,12110827,16768219],r1=e=>new qe(e>>16,e>>8&255,e&255).multiplyScalar(1/255),Wo=`
uniform sampler2D shopSheet, cityPlan;
uniform vec4 cityGrid;
uniform vec3 signInks[16],glassTones[16];

float stroke(float delta,float width,float pixel) {
  return clamp(.5+(.5*width-abs(delta))/pixel,0.,min(1.,width/pixel));
}

vec4 samplePanel(int id,vec2 uv,vec2 gx,vec2 gy) {
  vec2 slot=vec2(id&7,8-(id>>3));
  vec2 size=vec2(.125,1./9.);
  vec2 scale=.9375*size;
  vec2 p=(slot+.03125)*size+clamp(uv,0.,1.)*scale;
  return textureGrad(shopSheet,p,scale*clamp(gx,-.072,.072),scale*clamp(gy,-.072,.072));
}

vec3 reflection(vec3 eye,vec3 n,vec3 p,float shine,float grain) {
  vec3 ray=reflect(-eye,n);
  float west=max(.0,dot(sun,ray));
  float w=west*west;
  vec3 sky=mix(vec3(.55,.41,.56),vec3(.28,.48,.83),smoothstep(.03,.91,ray.y));
  sky+=vec3(.53,.26,.083)*w;
  sky=mix(sky,vec3(.11,.17,.38),night);
  vec3 plane=p+ray*(28./max(.23,dot(ray,n)));
  vec4 block=textureLod(cityPlan,(plane.xz+cityGrid.xy)*cityGrid.zw,0.);
  float roof=block.w*510.-22.;
  float edge=smoothstep(-.84,.54,roof-plane.y);
  float away=max(0.,-dot(n,sun));
  vec3 wall=vec3(.117,.106,.243)+block.rgb*vec3(.22,.23,.27);
  float band=abs(fract(plane.y*.254+grain*.06)-.42);
  float pier=abs(fract(dot(plane.xz,vec2(.339,.295)))-.49);
  float opening=(1.-smoothstep(.197,.32,pier))*(1.-smoothstep(.26,.37,band));
  wall+=block.rgb*vec3(.55,.21,.074)*away*(1.-night);
  wall*=1.-.31*opening;
  wall+=vec3(.16,.09,.03)*smoothstep(.46,.5,band)*(1.-opening);
  vec3 street=mix(sky,wall*(1.-night*.44),edge);
  float stripe=fract(dot(plane.xz,vec2(.079,.136))+.05*grain);
  float stripeLight=smoothstep(.782,.859,stripe)*(1.-smoothstep(.887,.93,stripe));
  street+=vec3(.29,.172,.083)*stripeLight*(1.-smoothstep(-14.,-4.,plane.y));
  street=mix(vec3(.105,.117,.211),street,smoothstep(-25.,-16.,plane.y));
  float flash=w*w*w*w;
  street+=vec3(1.25,.68,.22)*shine*flash*(.32+flash*flash);
  return street;
}

vec3 displayWindow(int id,vec2 uv,vec2 gx,vec2 gy,vec2 pixel,vec3 size,vec3 eye,
                   vec3 N,vec3 glints,float shine,float light,float grit,float dist) {
  int room=id&15, shelf=(id>>4)&31, frame=id>>9;
  vec2 paneSize=max(size.xy,vec2(.125));
  vec3 tint=glassTones[room];
  bool door=frame==1;
  bool domestic=frame==2;
  bool lobby=frame==3;
  vec3 tangent=vec3(N.z,0.,-N.x);
  float cosine=clamp(dot(eye,N),.11,1.);
  float edge=1.-cosine;
  vec2 slope=vec2(dot(eye,tangent),eye.y)/cosine;
  vec2 cell=vec2(fract(uv.x),uv.y);
  float seed=fract(floor(uv.x)*.478+float(room)*.107+float(shelf)*.123);
  // The shop sign can be read from across the street. The view through
  // the glass changes as a passer-by moves along the pavement.
  // All the panes and brass doors of a business share a metre grid. A
  // shelf behind a narrow entry continues at full scale into its windows.
  vec2 roomSize=vec2(4.54+float(room%3)*.36,max(size.z,1.));
  vec2 wall=(vec2(dot(vPoint,tangent),vPoint.y+19.05)-slope*1.37)/roomSize;
  float side=smoothstep(.48,.98,abs(wall.y-.5));
  vec2 wallUV=vec2(fract(wall.x),clamp(wall.y,.01,.99));
  if (fract(floor(wall.x)*.5)>.25) wallUV.x=1.-wallUV.x;
  vec2 backScale=paneSize/roomSize;
  vec3 roomTone=samplePanel(room,wallUV,gx*backScale,gy*backScale).rgb;
  roomTone=mix(roomTone,vec3(.144,.074,.126),side*.85);
  if (shelf<24) {
    vec2 plane=uv-.244*slope/max(vec2(.6),paneSize);
    int tile=shelf;
    int bay=int(mod(floor(plane.x),4.));
    if (bay==1 && !domestic) {
      if (room==1) tile=16;
      else if (room==12) tile=20;
      else if (room==7 && shelf==7) tile=11;
      else if (room==7 || room==13 || room==9) tile=16;
      else if (room==14) tile=22;
      else if (room==6 || room==10 || room==15) tile=18;
      else if (room==5 || room==8) tile=10;
      else if (room==11 || room==4) tile=7;
      else if (room==3) tile=15;
      else tile=31;
    } else if (bay==2 && !domestic) {
      if (room==7 || room==13) tile=31;
      else if (room==3) tile=16;
      else if (room==0 || room==1 || room==12 || room==2) tile=20;
      else tile=9;
    } else if (bay==3 && !domestic) {
      tile=room==14?22:31;
    }
    if (tile<24) {
      vec2 itemUV=vec2(fract(plane.x),plane.y);
      vec2 fit=vec2(1.);
      if (!domestic && tile<22) {
        float size=tile==18?2.06:tile==19?2.54:tile==7?2.13:2.42;
        fit=clamp(paneSize/min(size,min(paneSize.x,paneSize.y)),vec2(1.),vec2(1.93));
        itemUV=(itemUV-vec2(.5,.0))*fit+vec2(.5,.0);
      }
      vec4 item=samplePanel(16+tile,itemUV,gx*fit,gy*fit);
      vec2 extent=min(itemUV,1.-itemUV);
      float inside=smoothstep(.0,.033,min(extent.x,extent.y));
      roomTone=mix(roomTone,item.rgb,item.a*inside);
    }
  }
  float lightness=max(roomTone.r,max(roomTone.g,roomTone.b));
  float hot=smoothstep(.61,.98,lightness);
  float intensity=light*(.78+.23*seed)*(1.+.29*hot);
  vec3 scene=roomTone*(vec3(.096,.131,.271)+tint*intensity);
  scene+=vec3(.021,.016,.041)+vec3(.083,.018,.004)*shine;
  scene*=1.-.34*smoothstep(.69,1.,edge);
  vec3 reflectColor=reflection(eye,N,vPoint,shine,grit);
  float silver=clamp(.42+.43*edge*edge-.237*light,.12,.81);
  silver+=.083*smoothstep(.44,.57,cell.y);
  float streak=fract((uv.x*.6-uv.y*.46)*1.8+grit*.037);
  float swath=smoothstep(.18,.24,streak)*(1.-smoothstep(.41,.46,streak));
  vec3 col=mix(scene,reflectColor,silver+swath*.075);
  col+=vec3(.081,.067,.12)*(grit+.56*swath)*paint+glints*.51;
  col*=1.-.28*smoothstep(.78,.97,uv.y+grit*.023);
  vec2 d=min(cell,1.-cell);
  col*=.67+.33*smoothstep(.0,.089,min(d.x,d.y));
  vec3 metal=mix(vec3(.104,.074,.139),vec3(.34,.225,.18),shine);
  vec3 line=mix(vec3(.39,.228,.145),vec3(.98,.61,.313),shine);
  float post=stroke(d.x,door?.117:domestic?.085:.039,pixel.x);
  float joints=stroke(d.y,door?.05:.031,pixel.y);
  float rail=door?.91:lobby?.83:domestic?.57:.817;
  float bar=stroke(cell.y-rail,door?.037:.025,pixel.y);
  if (domestic) bar=max(bar,stroke(cell.x-.5,.026,pixel.x));
  if (door) {
    col=mix(col,metal*.81,1.-smoothstep(.052,.059,cell.y));
    bar=max(bar,stroke(cell.y-.401,.033,pixel.y));
  } else if (!domestic) {
    float top=smoothstep(rail-.008,rail+.008,cell.y);
    col=mix(col,col.bgr*vec3(.69,.93,1.07),.46*top);
    float brace=stroke(fract(cell.x*3.)-.5,.037,pixel.x*3.);
    bar=max(bar,brace*top);
  }
  col=mix(col,metal,max(max(post,joints),bar));
  float bevel=stroke(cell.x-(door?.057:.021),.007,pixel.x);
  bevel=max(bevel,stroke(cell.y-(rail+.011),.006,pixel.y));
  return mix(col,line,bevel*.84);
}
`,Zo=`
{
  int code=int(grip+.5)-1;
  vec2 uv=vCard;
  vec2 gx=dFdx(uv), gy=dFdy(uv);
  vec2 pixel=max(vec2(.0001),abs(gx)+abs(gy));
  vec2 edgeUV=min(uv,1.-uv);
  float grit=(b.b-.5)*.86+(s.g-.5)*.71+(b.r-.5)*.38;
  float shine=solid*bright;
  lit/=max(1.,grip);
  if (k==1) {
    vec2 u=abs(uv-.5);
    float d=max(max(u.x,u.y),.7071068*(u.x+u.y));
    float edge=max(u.x,u.y);
    if (d>.5 && edge<.453) discard;
    vec2 emblem=vec2(float(code%4),3.-float(code/4))+uv;
    vec2 scale=vec2(1./32.,1./36.);
    vec2 point=vec2(.75,1./3.)+emblem*scale;
    float line=textureGrad(shopSheet,point,gx*scale,gy*scale).a;
    float rim=stroke(d-.447,.023,max(pixel.x,pixel.y));
    float tone=dot(base,vec3(.25,.63,.12));
    vec3 pigment=tone>.58?vec3(.26,.087,.147):vec3(1.,.783,.484);
    vec3 icon=pigment*(irradiance+sunColor*brightness+.294+night*(glow>.0?.851:.21));
    lit=mix(lit*(1.15-d*.71),icon,max(rim,smoothstep(.13,.89,line)));
    lit=mix(lit,vec3(.31,.213,.192)*(irradiance+sunColor*brightness+.18),step(.466,edge));
    lit+=vec3(.41,.27,.13)*stroke(edge-.482,.013,max(pixel.x,pixel.y));
  } else if (k==8) {
    lit=displayWindow(code,uv,gx,gy,pixel,vTint*8.,eye,N,glints,shine,glow,grit,dist);
  } else if (k==3) {
    int label=code%96, slot=label%32;
    vec3 pigment=signInks[code/96];
    vec2 offset=vec2(slot%4,7-slot/4);
    vec2 size=vec2(.25,1./24.);
    vec2 point=(offset+vec2(clamp(uv.x,.012,.988),uv.y))*size;
    vec2 ddx=clamp(gx,-.138,.138)*size, ddy=clamp(gy,-.138,.138)*size;
    float letter=textureGrad(shopSheet,point,ddx,ddy)[label/32];
    float shade=textureGrad(shopSheet,point+size*vec2(-.004,.037),ddx,ddy)[label/32];
    float trim=stroke(edgeUV.y-.054,.019,pixel.y);
    float wing=max(stroke(uv.y-.49,.026,pixel.y),stroke(uv.y-.57,.008,pixel.y));
    trim=max(trim,wing*smoothstep(.006,.035,-edgeUV.x));
    float lamp=glow>.0?.37+.68*night:0.;
    float soil=grit*.4+smoothstep(.05,.39,uv.y)*.14;
    vec3 ground=lit*(.86+soil*paint);
    vec3 text=pigment*(irradiance+vec3(.17,.114,.054)+sunColor*brightness+lamp);
    text*=1.+grit*.12*paint;
    ground=mix(ground,text,.58*trim);
    ground*=1.-.51*shade;
    lit=mix(ground,text,letter);
  } else if (k==9) {
    float fold=abs(fract(uv.x)-.5);
    float stripe=1.-smoothstep(.128,.14+pixel.x,fold);
    if ((code&1)==1) {
      vec3 pale=vec3(1.,.836,.656)*(irradiance+brightness*sunColor);
      lit=mix(lit,pale,stripe*.85);
    }
    float selvedge=stroke(uv.y-.14,.053,pixel.y);
    lit*=.9+.10*fold+.15*smoothstep(.02,.35,uv.y)+grit*.18;
    lit+=vec3(.29,.215,.158)*selvedge;
    if ((code&2)==2) {
      float cusp=.087+.31*fold*fold;
      if(uv.y<cusp) discard;
    }
  } else if (k==14) {
    vec2 bulb=vec2(fract(uv.x)-.5,uv.y-.5);
    float d=length(bulb*vec2(.63,1.));
    float shine=1.-smoothstep(.092,.125+pixel.y,d);
    float line=stroke(edgeUV.y-.09,.047,pixel.y);
    lit+=vec3(.56,.35,.21)*line;
    lit+=vec3(1.,.6,.21)*(.09*(1.-smoothstep(.08,.47,d))+shine*(1.26+.81*night));
  } else if (k==5 || k==4) {
    float dust=(b.g-.5)*1.12+(s.b-.5)*.72;
    float bottom=1.-smoothstep(.0,.42,uv.y+dust*.178);
    float y=uv.y*(k==5?33.:17.);
    float roll=fract(y);
    float aa=pixel.y*(k==5?33.:17.);
    float groove=stroke(roll-.14,.24,aa);
    float lip=stroke(roll-.39,.114,aa);
    float band=1.-smoothstep(.2,.57,aa);
    if (k==4) band*=step(.61,uv.y)*step(uv.y,.85)*step(.18,edgeUV.x);
    lit*=.84-.24*bottom+.26*dust-.37*groove*band+.21*lip*band;
    lit+=vec3(.143,.032,.023)*smoothstep(.07,.34,dust)*bottom;
    lit*=.68+.32*smoothstep(.0,.09,min(edgeUV.x,edgeUV.y));
  } else if(k==6) {
    vec2 q=vec2(fract(uv.x),uv.y);
    vec2 edge=min(q,1.-q);
    vec2 width=vec2(.12,.215);
    float bevel=stroke(edge.x-width.x,.025,pixel.x)*step(width.y,edge.y);
    bevel=max(bevel,stroke(edge.y-width.y,.081,pixel.y)*step(width.x,edge.x));
    lit*=.65+.3*smoothstep(.0,.07,min(edge.x,edge.y));
    lit*=1.+.28*bevel*sign(.67-q.y);
    lit+=vec3(.14,.059,.044)*bevel;
  } else if(k==11) {
    vec4 placard=samplePanel(40+code,uv,gx,gy);
    lit=placard.rgb*(irradiance+sunColor*brightness+.21)*(1.+.21*grit);
  } else if(k==2) {
    int count=code>99?3:code>9?2:1;
    float pen=uv.x*float(count);
    int place=count-1-min(count-1,int(pen));
    int digit=code/(place==2?100:place==1?10:1)%10;
    vec2 cell=vec2((float(digit%5)+fract(pen))*.2,(1.-float(digit/5)+uv.y)*.5);
    vec2 point=vec2(.875,1./3.)+vec2(.125,1./9.)*cell;
    vec2 scale=vec2(float(count)/40.,1./18.);
    float gilt=textureGrad(shopSheet,point,gx*scale,gy*scale).a;
    lit=mix(lit,vec3(1.,.79,.49)*(irradiance+sunColor*brightness+.39),gilt);
  } else if(k==13) {
    vec2 pane=vec2(uv.x-.5,uv.y*.5);
    float r=length(pane), a=atan(pane.y,pane.x);
    float rib=abs(fract(a*2.864789)-.5)*r;
    float aa=max(pixel.x,pixel.y*.5);
    float arch=stroke(r-.44,.022,aa);
    float spokes=stroke(rib,.027,aa*2.85);
    float shade=smoothstep(.434,.449,r);
    lit=mix(vec3(.128,.183,.255)+vec3(.5,.23,.05)*(1.-r*2.),lit,shade);
    lit=mix(lit,vec3(.78,.563,.284)*(irradiance+.34+shine),max(arch,spokes*(1.-shade)));
  }
}
`;function Zs(e){const o=Rt(e,T1);return e.material({name:"Shops by the river",uniforms:{shopSheet:{value:Rt(e,Uo)},cityPlan:{value:o.map},cityGrid:{value:o.grid},signInks:{value:F0.map(([,t])=>r1(t))},glassTones:{value:Fo.map(r1)}},aerial:E1+Wo,finish:Zo})}function No(e,o,t,n,s){const i=We(n),r=i()<.5?-1:1;e.globalCompositeOperation="destination-out";for(let l=0;l<3;l++){e.beginPath(),e.fillStyle=s?["#0005","#0003","#0007"][l]:"#0002";for(let a=0;a<(s?88:36);a++){const c=i()*o,h=i()*t,f=i()**2*o*(l===1?.31:.072)+.52,m=l===1?i()*8:.46+i()**3*3,u=f*(i()-.34)*r*.46;e.moveTo(c,h),e.lineTo(c-f*.8,h-u*.72+m*.28),e.lineTo(c-f,h-u),e.lineTo(c-f*.6,h-u*.66-m*.29),e.lineTo(c-f*.67,h-u*.68-m),e.closePath(),s&&l===2&&e.rect(c-f*.81,h+m*2,1.6,1.16)}e.fill()}}function Go(){const e=document.createElement("canvas");e.width=Jt*7/8,e.height=896;const o=e.getContext("2d",{willReadFrequently:!0});o.scale(e.width/Jt,e.height/1024);for(const[t,{x:n,y:s,w:i,h:r,turn:l}]of Object.entries(W0)){o.save(),o.translate(n,s),o.beginPath(),o.rect(0,0,i,r),o.clip(),l&&(o.translate(0,r),o.rotate(-Math.PI/2));const a=l?r:i,c=l?i:r;o.save(),Po[t](o,a,c),o.restore(),a>60&&No(o,a,c,n*613+s*103,!l&&a<180),o.restore()}return o.fillStyle="#fff",o.fillRect(0,0,5,5),e}const O1="varying float tubeWidth;",$o=`
${O1}
#define air plateAtmosphere
${Ut}
#undef air
vec3 air(vec3 rgb, vec3 p){
  vec3 colour=plateAtmosphere(rgb,p);
  float d=length(p-cameraPosition);
  if(vSurface.x>14.5) {
    float shine=smoothstep(103.,442.,d)*(1.-smoothstep(1140.,1950.,d));
    vec3 emitted=vTint*(.83+.26*night);
    colour=mix(colour,emitted,.647*shine);
  }
  return colour;
}`,_o=`
if(k==15) {
  // Smooth ink keyline down each return. At distance the broad strip
  // becomes a single light, stable even when only one pixel across.
  float radius=abs(tubeWidth-.5)*2.;
  float soft=clamp(1.25*fwidth(radius),.008,.24);
  float stripe=smoothstep(.401-soft,.401+soft,radius)-smoothstep(.648-soft,.648+soft,radius);
  float core=1.-smoothstep(.109-soft,.109+soft,radius);
  float near=1.-smoothstep(48.,145.,dist);
  vec3 channel=mix(lit,vec3(.071,.123,.222),stripe*.87);
  lit=mix(lit,channel+core*vec3(.48,.32,.23),near);
} else if(k!=8) {
  float mortar=(w.r-.512)*.51+(w.b-.45)*.21+(b.a-.512)*.58;
  float rollers=(b.r-.46)*.53+(s.g-.51)*.54;
  float rake=texture2D(strokeSheet,page*vec2(.076,.286)).b;
  float flake=smoothstep(.062,.315,mortar+rollers+(rake-.52)*.41);
  bool faded=vCard.y<.5 && vCard.y>.15625;
  float patina=clamp(4.7*(1.-grip),0.,1.);
  alpha*=faded?(.894-.23*patina)*(1.-.97*flake):(.972-.353*flake);
  lit*=.877+.25*rake;
  alpha*=1.-smoothstep(241.,501.,dist);
} else if(k==8) {
  float tube=max(mark.r,max(mark.g,mark.b));
  lit=mix(lit,mark.rgb*(1.17+.35*night),smoothstep(.28,.72,tube));
}
`;function Ns(e){const o=new Ft(Go()),n=e.material({bend:"tubeWidth=vUv.x; if(surface.x>14.5) vUv=vec2(.002,.998);",bendDecl:O1,name:"Signwriters and neon",map:o,aerial:$o,finish:_o,side:s0,transparent:!0,depthWrite:!1,alphaTest:.035});return Object.assign(n,w1(e,.53,1)),n}function Xo(e,o,t){if(!e.isMesh||e.isSkinnedMesh||e.userData.dynamic||e.customDepthMaterial||e.customDistanceMaterial)return!1;const n=e.material;if(!n?.isShaderMaterial||!n.vertexColors||n.defines.IN_MOTION||n.vertexShader!==o.vertexShader||!t&&(n.fragmentShader!==o.fragmentShader||n.onBeforeCompile!==o.onBeforeCompile))return!1;const s=e.geometry;if(!s.index||Object.keys(s.morphAttributes).length)return!1;const{position:i,normal:r,color:l,surface:a,uv:c}=s.attributes;return i?.array instanceof Float32Array&&r?.array instanceof Int16Array&&r.normalized&&l?.array instanceof Float32Array&&a?.array instanceof Float32Array&&c?.array instanceof Float32Array&&Object.keys(s.attributes).length===5&&Object.values(s.attributes).every(h=>h.usage===b1&&!h.version&&!h.isInterleavedBufferAttribute&&!h.isInstancedBufferAttribute&&h.count===i.count&&h.itemSize===(h===c?2:3))}function Yo(e,o){for(let n=0;n<o.length;n++)if(!(o[n]>=0&&o[n]<=1))return;const t=new Uint8Array(o.length);for(let n=0;n<o.length;n++)t[n]=Math.round(o[n]*255);e.setAttribute("color",new ft(t,3,!0))}function Ko(e,o){for(let n=0;n<o.length;n+=3){const s=o[n],i=o[n+1],r=o[n+2];if(!(Number.isInteger(s)&&s>=0&&s<=15&&Math.abs(i)<=8&&r>=0&&r<=2)||s===15&&i!==0&&Math.abs(i)<2**-14)return}const t=new a0(o.length,3);if(typeof Float16Array=="function")new Float16Array(t.array.buffer).set(o);else for(let n=0;n<o.length;n++)t.array[n]=i0.toHalfFloat(o[n]);e.setAttribute("surface",t)}function Gs(e,{loose:o=!1,meshes:t=null}={}){const n=new Map,s=r=>{r.geometry&&n.set(r.geometry,n.has(r.geometry)?null:r)};t?t.forEach(s):e.scene.traverse(s);const i=e.material();for(const[r,l]of n){if(!l||!Xo(l,i,o))continue;const a=l.material;!o&&!("CARD"in a.defines)&&!a.userData.cutoutMap&&!a.uniforms.card?.value&&!a.map&&r.deleteAttribute("uv"),Yo(r,r.attributes.color.array),Ko(r,r.attributes.surface.array)}i.dispose()}const q1=e=>(e.isMesh||e.isLine||e.isPoints)&&e.geometry&&e.material;function Jo(e){let o=Object.values(e);if(e.isShaderMaterial){const t=e.vertexShader+`
`+e.fragmentShader;o=Object.entries(e.uniforms??{}).filter(([n])=>new RegExp("\\b"+n+"\\b").test(t)).flatMap(([,n])=>[n?.value].flat())}return o.filter(t=>t?.isTexture&&!t.isRenderTargetTexture)}function en(e,o,t){let n=0;const s=e.geometry;if(!o.has(s)){o.add(s),n+=(s.index?.array?.byteLength??0)+u0(s);for(const i of new Set(Object.values(s.attributes).map(M1)))n+=i.array?.byteLength??0}for(const i of[e.material].flat())for(const r of t(i)){if(o.has(r))continue;o.add(r);const l=r.image;n+=l?.data?.byteLength??(l?.width??0)*(l?.height??0)*4}return n}function tn(){this.isInterleavedBuffer?p0.call(this):this.array=null}const dt=e=>[...Object.values(e.attributes),...e.index?[e.index]:[]];function $s(e,{keep:o=()=>!1}={}){const t=[];e.traverse(a=>{q1(a)&&t.push(a)});const n=a=>{const c=a.geometry;return a.isInstancedMesh||a.isSkinnedMesh||a.userData.dynamic||o(a)||c.isInstancedBufferGeometry||Object.keys(c.morphAttributes).length?!1:!dt(c).some(h=>!(h===c.index&&Lt(h))&&(!h.array||h.usage!==b1||h.version||h.isInterleavedBufferAttribute||h.isInstancedBufferAttribute||Object.hasOwn(h,"onUploadCallback")||Lt(h)))},s=new Map;for(const a of t){const c=n(a);for(const h of dt(a.geometry))s.set(h,(s.get(h)??!0)&&c)}let i=0;const r=new Set,l=new Map;for(const a of t){const c=a.geometry;if(dt(c).every(d=>s.get(d))){c.boundingSphere||c.computeBoundingSphere(),c.boundingBox||c.computeBoundingBox(),r0(c,l);for(const d of dt(c).map(M1))!r.has(d)&&!Lt(d)&&(r.add(d),i+=d.array.byteLength,d.onUpload(tn))}}return i}const _s={bytes:12e6,count:200};async function Xs({renderer:e,scene:o},{bytes:t,count:n},s){const i=[],r=new Map;o.traverse(T=>{q1(T)&&i.push(T)});const l=T=>r.get(T)??r.set(T,Jo(T)).get(T),a=new Set,c=[];let h=[],d=0;for(const T of i){const v=en(T,a,l);h.length&&(d+v>t||h.length>=n)&&(c.push(h),h=[],d=0),h.push(T),d+=v}h.length&&c.push(h);const f=new l0({colorWrite:!1,depthWrite:!1,depthTest:!1}),m=new $e(new Float32Array(16),16),u=new c0,y=new f0,w=new Set;u.matrixWorldAutoUpdate=!1;let z=0,k=null;try{for(const T of c){for(const L of T)for(const M of[...[L.material].flat().flatMap(l),h0(L.geometry)])!M||w.has(M)||(w.add(M),e.initTexture(M));for(const L of T){const M=new d0(L.geometry,f,0);L.isInstancedMesh?(M.instanceMatrix=L.instanceMatrix,M.instanceColor=L.instanceColor):(M.instanceMatrix=m,k??=M),M.frustumCulled=!1,u.add(M)}const v=e.getRenderTarget(),p=e.sortObjects,g=e.autoClear;try{e.setRenderTarget(null),e.sortObjects=e.autoClear=!1,e.render(u,y)}finally{e.sortObjects=p,e.autoClear=g,e.setRenderTarget(v),u.clear()}await new Promise(L=>setTimeout(L,0)),await s?.(++z/c.length)}}finally{k?.dispose(),f.dispose()}return c.length}const on=[["#261938","#542d4c","#8c4c54","#523353","#dfa478"],["#242840","#365e76","#49828a","#283658","#f8b673"],["#56314c","#cb5356","#f68c51","#923346","#ffe28b"],["#773553","#ef8241","#ffcb79","#b8544e","#ffe9af"],["#402341","#975071","#c18081","#70455c","#ffcf88"],["#202540","#2c334d","#735361","#4d374d","#e1846b"],["#6f324b","#cd5c57","#ffa466","#ac5253","#fff4c8"],["#4e2345","#a84e52","#f38261","#7e374d","#ffd397"]];function nn(e,o){const t=We(1577+o*661),[n,s,i,r,l]=on[o];function a(u,y,w,z,k){e.fillStyle=k,e.fillRect(u,y,w,z)}function c(u,y,w,z){const k=new Path2D(u);y&&(e.fillStyle=y,e.fill(k)),w&&(e.lineJoin="round",e.lineWidth=z,e.strokeStyle=w,e.stroke(k))}const h=e.createLinearGradient(4,0,33,256);for(const[u,y]of[[0,n],[.17,s],[.33,i],[.62,s],[.86,r],[1,n]])h.addColorStop(u,y);a(0,0,64,256,h);const d=o%2?40:21,f=e.createRadialGradient(d,53,1,d,53,59);if(f.addColorStop(0,l),f.addColorStop(.29,l+"9a"),f.addColorStop(1,l+"00"),a(0,0,64,116,f),(o===3||o===6||o===2)&&(a(d-1.3,0,2.6,45,n),a(d-.44,8,.65,25,"#ffa674"),a(d-4,45,8,6,r),a(d-5.3,51,10.6,27,"#ffedbd"),a(d-3,50,5,36,"#fffedb"),a(d-6,78,12,2,s)),o!==1&&o!==5){e.save(),e.translate(0,57+o*23%106),e.transform(1,.485,0,1,0,0);for(let u=0;u<6;u++)a(5+u*11,4,2,74,"#291c3988"),a(6+u*11,5,1,61,"#c7796e91");a(-5,0,79,6,"#311f3aa8"),a(-5,1,79,1,l+"b5"),a(-5,64,79,10,"#2217338b"),e.restore()}o===6&&(c("M64 221 L25 221 26 192 17 205 7 196 18 161 Q15 151 26 144 L39 140 37 134 Q21 128 28 113 C33 98 50 104 52 119 L47 129 44 139 55 146 Q66 172 64 221","#34203bba"),c("M23 113 Q26 92 44 101 L53 114 51 121 45 110 25 122Z","#211a33cd"));for(let u=0;u<30;u++){const y=t()*90+15;a(t()*64,t()*245,.3+t()*2,y,t()>.4?"#ffd6aa46":"#44305344")}for(let u=0;u<8;u++){a(4+7*u,4,2,248,"#20173531"),a(6+7*u,4,.8,248,"#fff0b35f");const y=t()*194+18;a(6+7*u,y,1,t()*46,"#ffefb8a5")}c("M0 108 L63 63 63 84 0 123Z M0 126 L64 87 64 89 0 129Z","#a4d6f437");const m="#261b35";c("M6 1 H61 V17 L32 55 5 18 Z","#633555c1",m,2),c("M7 9 L32 48 19 7 Z M56 10 L33 47 46 7 Z",l,m,1.6),c("M23 9 L32 42 42 9 Z",i,m,2),c("M-4 236 L32 198 70 236 V270 H-4 Z",n,m,2),c("M9 234 L32 204 19 243 Z M56 234 L32 204 44 243 Z",s,m,2),c("M32 184 L45 204 32 226 19 204 Z",l,m,3),c("M32 190 L41 204 32 214 Z",s);for(const u of[5,57])a(u,0,2.4,252,m),a(u+1,29,.83,199,"#ffc063a2"),a(u+2,53,1,25,"#e7f9e4");for(const u of[2,249,184])a(3,u,58,2.5,m),a(3,u+.3,31,.8,l);for(let u=0;u<127;u++){const y=3+t()*58,w=11+t()*230;a(y,w,1+t(),1.1,t()<.5?"#30203651":"#ffcaa970")}}function sn(e){const o=[];for(let t=0;t<8;t++){const n=768+t%4*64,s=(t>>2)*256;e.save(),e.translate(n,s),e.beginPath(),e.rect(0,0,64,256),e.clip(),nn(e,t),e.restore();const i=(n+4)/2048,r=(n+60)/2048,l=1-(s+5)/1024,a=1-(s+251)/1024;o.push([[i,a],[r,a],[r,l],[i,l]])}return(t,n=!1)=>{const s=o[t];return n?[s[1],s[0],s[3],s[2]]:s}}function Ys(e=!1){const o=document.createElement("canvas"),t=e?.5:1;o.width=2048*t,o.height=1024*t;const n=o.getContext("2d",{willReadFrequently:!0});n.scale(t,t);const s=We(218731),i=(f,m,u,y,w)=>{n.fillStyle=w,n.fillRect(f,m,u,y)};function r(f,m,u,y,w){n.beginPath(),n.moveTo(f,m),n.lineTo(f+u*.37,m+s()*y*.1),n.lineTo(f+u,m-y*.07),n.lineTo(f+u*(.7+.33*s()),m+y*.75),n.lineTo(f+u*.89,m+y*.61),n.lineTo(f+u*.55,m+y),n.lineTo(f+u*.49,m+y*.32),n.lineTo(f+u*.19,m+y*.89),n.closePath(),n.fillStyle=w,n.fill()}function l(f){const m=n.createLinearGradient(0,0,0,512);for(const[y,w]of[[0,"#888298"],[.043,"#f4f2fa"],[.24,"#fffcfb"],[.7,"#e4deee"],[.945,"#bfb8d0"],[1,"#827995"]])m.addColorStop(y,w);i(0,0,512,512,m);for(let y=0;y<21;y++){const w=s()*530-20,z=s()*510,k=18+s()*105;r(w,z,k,21+120*s(),s()<.5?"#ffffff25":"#71596c12")}for(let y=0;y<125;y++){const w=s()*520,z=s()*512,k=2+s()*35,T=5+s()*66,v=s()<.5?"#5135530c":"#fffff625";r(w,z,k,T,v);for(let p=0;p<4;p++)i(w+s()*k,z+s()*T*.6,.2+s()*1.6,s()*T,v)}for(let y=0;y<37;y++){const w=s()*504,z=13+84*s(),k=2+s()*12;r(w,1,k,z,"#4040641b"),i(w,1,.92,z*.69,"#49374f23"),s()<.3&&i(w+k,25,2,z*.8,"#fffef320")}if(f===5)for(let y=0;y<21;y++){const w=y*25;i(0,w,512,1,"#65516168"),i(0,w+1,512,1,"#ffffecd4");for(let z=25*(y%2);z<512;z+=50)i(z,w,.96,25,"#73677562")}else for(let y=0;y<19;y++){const w=s()*512,z=s()*512,k=n.createRadialGradient(w,z,4,w,z,56);k.addColorStop(0,"#51325819"),k.addColorStop(1,"#5a415b00"),i(w-56,z-56,112,112,k);for(let T=0;T<33;T++){const v=Math.floor(z*.5+(s()-.5)*14),p=5.75*Math.floor(w/5.75+(s()+s()-1)*5)+v%2*2.87;i(p,v*2,5.33,1.82,s()<.48?"#fff8df4a":"#58405730")}}const u=n.createLinearGradient(0,0,512,0);u.addColorStop(0,"#48395236"),u.addColorStop(.06,"#5c475e00"),u.addColorStop(.92,"#ffffff01"),u.addColorStop(1,"#fff9df46"),i(0,0,512,512,u)}function a(){i(0,0,512,512,"#e5e0ed");for(let f=0;f<512;f+=26){i(f,0,26,512,s()<.5?"#72567e19":"#fff7ef27"),i(f+.15,0,1.2,512,"#463a5f77"),i(f+1.5,0,.83,512,"#fffcef9a");for(let m=32+s()*125;m<512;m+=163)i(f,m,26,1,"#462e476b")}for(let f=0;f<20;f++){const m=f*26-1.5,u=s()*396;i(m,u,2,78,"#65495c82"),i(m+2,u+1,.99,78,"#fff5dcb5");for(let w=0;w<8;w++){const z=u+s()*80;i(m-.8,z,.9+s()*3,1.2+s()*7,"#5030519c")}const y=17+Math.floor(s()*6)*71;f%3===1&&(i(m+2,y,25,43,"#67597493"),i(m+3,y+1,23,39,"#dfd9e7bb"),i(m+2,y+35,24,.7,"#fff7e2d8"))}for(let f=0;f<180;f++){const m=s()*512,u=s()*512;if(f<14){const y=17+s()*24,w=11+s()*57;i(m,u,y,w,"#594d644a"),i(m+1,u+1,y-2,w-3,"#d7c7d292")}r(m,u,s()*44,s()*67,s()<.5?"#fffdf92b":"#80576c17")}for(let f=0;f<4;f++){const m=n.createLinearGradient(0,0,0,47);m.addColorStop(0,"#261933db"),m.addColorStop(.33,"#3623423a"),m.addColorStop(1,"#40304a00"),i(0,0,512,48,m);for(let u=0;u<128;u++){const y=s()*512,w=s()**3*33,z=s()**2*7,k=s()**2*4;i(y-z,w,z,k,"#38224877"),i(y-z*.6,w-k*.2,z*.41,k*.51,"#f8efe28e")}n.translate(512,0),n.rotate(Math.PI*.5)}}const c=[];for(let f=0;f<8;f++){if(f===2||f===3){const[T,v,p,g]=c[f-2];c.push([v,T,g,p]);continue}const m=f%4*512,u=Math.floor(f/4)*512;n.save(),n.translate(m,u),f===1&&n.scale(.5,1),n.beginPath(),n.rect(0,0,512,512),n.clip(),f<6?l(f):a(),n.restore();const y=(m+3)/2048,w=1-(u+509)/1024,z=(m+(f===1?253:509))/2048,k=1-(u+3)/1024;c.push([[y,w],[z,w],[z,k],[y,k]])}n.save(),n.translate(1024,0),n.beginPath(),n.rect(0,0,1024,512),n.clip(),Z0(n),n.restore();const h=sn(n),d=new Ft(o);return d.anisotropy=4,{map:d,tiles:c,opal:h}}const wt=e=>-932+e*118,bt=e=>-691-e*96,et=1.65,Ue=13.4,Pe=15.7,D1=(e,o)=>e-o*Math.floor(e/o),Ge=e=>Math.min(1,Math.max(0,e)),U1=e=>e*e*(3-2*e),st=(e,o)=>o[Math.floor(o.length*e())],an={coach:10.24,brougham:5.12,taxi:4.6,sedan:4.6,wagon:4.6,truck:6.55,van:5.5},l1={coach:[2455417,2778989,3438457,4090755],taxi:[16755236,16237394,15705897],brougham:[16232233,16761148,15833633,16298526,16761941],van:[14145746,5008259,9778761,14531977,8758942],truck:[4485507,8007239,14856833,2970206],auto:[5399671,6567242,3485510,3228499,3299939,8221022,4469576,11617600,9085349,11310702,5798036,12762033,13743516,15591129,13029324,5734e3]};function F1(e,o,t){const n=o==="brougham"&&(t||e()<.28);return st(e,!n&&l1[o]||l1.auto)}function rn(e){const o=[],t=["sedan","wagon","brougham","sedan","van","sedan","wagon","sedan"];function n(s,i,r,l,a,c,h){if(r===1&&!h||r===-1&&(h===6||h===4&&Q1.includes(c)))return;const f=(c>4&&c<10&&h>1?.2:.11)+e()*.32;for(let m=-a;m<=a;m+=7.5){if(e()>f)continue;const u=m+(e()-.5)*.74,y=5.12+.29*e(),w=s+u*r-y*l,z=i+u*l+y*r;if(z>-929&&Math.abs(w+z+252)<31)continue;const k=!h&&e()<.09?"truck":st(e,t),T=Math.atan2(r,l)+.054*(e()-.5);o.push({x:w,z,dx:Math.sin(T),dz:Math.cos(T),type:k,paint:F1(e,k,!0)})}}for(let s=0;s<=6;s++)for(let i=1;i<=15;i++)for(const r of[-1,1])i!==15&&(s!==2||i!==13)&&n(wt(i)+59,bt(s),r,0,37.5,i,s),s!==6&&n(wt(i),bt(s)-48,0,r,26.25,i,s);return o}function Ht(e,o,t){return 6.9+.78*Math.sin(.014*e+.021*o)-(t?15:0)}const jt=[[1,0],[0,1],[-1,0],[0,-1]],Le=128,_e=.146,W1=Math.PI*.5,Z1=W1/(1-_e);function N1(e){const o=Math.min(e,1-e),t=Z1*(o<_e?o*o/(2*_e):o-.5*_e);return e<.5?t:W1-t}const Ve=new Float64Array(Le+1);for(let e=0;e<Le;e++)Ve[e+1]=Ve[e]+Math.cos(N1((e+.5)/Le));const ln=Le/Ve[Le];for(let e=1;e<=Le;e++)Ve[e]/=Ve[Le];function c1(e){const o=Math.min(Le-1,Math.floor(e*Le));return Ve[o]+(e*Le-o)*(Ve[o+1]-Ve[o])}function f1(e,o){return o>=0&&o<=6&&(o>4?e>=2&&e<=14:e>=1&&e<=15)}function cn(){const e=new Map,o=[];for(let t=0;t<=6;t++)for(let n=1;n<=15;n++)if(f1(n,t)){const s=[];for(let r=0;r<4;r++){const[l,a]=jt[r];s[r]=f1(n+l,t-a)&&!(t===2&&(n===13&&l>0||n===14&&l<0))}const i=s.filter(Boolean).length<4||n===5&&t===2||n===8&&t===1||n===11&&t===3;for(let r=0;r<4;r++)if(s[(r+2)%4]){const l=i&&s[(r+1)%4]?1:s[r]?0:-1,a=(r+l+4)%4,[c,h]=jt[r],[d,f]=jt[a],m=wt(n),u=bt(t),y=d?118:96,w=Pe-l*et,z=l?w*ln:0,k=l?y-2*Pe+z:y,T=Ht(m,u,!1),v=Ht(wt(n+d),bt(t-f),!1),p=t===0&&d===1,L=(p||t===4&&d===-1)&&Q1.includes(d>0?n:n-1),M=l===-1&&L,b=(l?M?45:15:30)+T-v,x={x:m,z:u,dx:c,dz:h,gx:d,gz:f,radius:w,turn:l,bend:z,len:k,span:b,terminal:M,phase:Ht(m,u,!!h),stop:L?p?.48:3.82:0,bus:p,mx:m+d*y*.41,mz:u+f*y*.41,to:((t-f)*16+n+d)*4+a};e.set((t*16+n)*4+r,x)}}for(const[t,n]of e){const s=[];let i=n,r=-i.phase,l=0,a=t;do e.delete(a),i.start=r,i.odometer=l,r+=i.span,l+=i.len,s.push(i),a=i.to,i=e.get(a);while(i);const c=Math.round((r+n.phase)/30);for(let h=0;h<s.length;h++)s[h].nextTurn=s[(h+1)%s.length].turn,s[h].loop=l;o.push({tour:s,slots:c,service:s.some(h=>h.bus)})}return o}const fn=["sedan","brougham","taxi","van","sedan","wagon","brougham","wagon","van","sedan","brougham","truck","taxi","sedan","wagon","sedan","brougham"];function hn(e,o,t){const n=t?st(e,[1,1,2,2,3]):st(e,[0,1,1,1,2,2,2,2,3,3,4]),s={members:[],pace:7.7+1.95*e(),wait:4.75+e()*1.6};let i=.62+e()*.69,r=.25+1.54*e();for(let l=0;l<n;l++){const a=t&&!l?"coach":st(e,fn),c=an[a]/2,h=i+c,d={id:o.length,type:a,offset:h,lag:r,paint:F1(e,a,!1),curve:0};o.push(d),s.members.push(d),r+=.32+.29*e(),i+=2*c+1.69+e()*1.95}return s.bus=t,s}function dn(e,o,t,n,s){const i=o.id*4;let r=t.dx,l=t.dz,a=t.x-et*l,c=t.z+et*r;const h=n-Ue+Pe;if(o.curve=0,!t.turn||h<=0)a+=(n-Ue)*r,c+=(n-Ue)*l;else if(h<t.bend){const d=h/t.bend,f=N1(d),m=Math.cos(f),u=Math.sin(f),y=t.radius*c1(d)-Pe,w=t.turn*t.radius*(1-c1(1-d));a+=y*r-w*l,c+=y*l+w*r,r=t.dx*m+t.gx*u,l=t.dz*m+t.gz*u,o.curve=-t.turn*Z1*Math.min(1,d/_e,(1-d)/_e)/t.bend}else r=t.gx,l=t.gz,a=t.x+r*(Pe+h-t.bend)-et*l,c=t.z+l*(Pe+h-t.bend)+et*r;if(s){const d=(a-t.x)*r-55.5,f=Ge((36-Math.abs(d))/32);if(f){c+=r*t.stop*U1(f);const m=-Math.sign(d)*6*f*(1-f)*t.stop/32;r/=Math.sqrt(1+m*m),l=r*m,f<1&&(o.curve=-6*(1-2*f)*t.stop*Math.abs(r)**3/1024)}}e[i]=a,e[i+1]=c,e[i+2]=r,e[i+3]=l}function pn(e,o,t,n,s,i,r,l,a,c,h){if(!o.members.length)return;const d=e.stop&&o.bus,f=e.turn&&!e.terminal;let m,u,y,w;const z=2.61,k=1.98,T=3.31;if(f){const v=o.members[o.members.length-1].offset;m=e.bend+Ue-Pe+v,y=Math.min(7.09+v*.055,e.len/(e.span-3.71)),u=m/y+z*.5,w=(e.len-m-y*k*.5)/(e.span-.34-u-(k+T)*.5)}for(let v=0;v<o.members.length;v++){const p=o.members[v],g=p.id,L=p.offset;let M=t-p.lag;if(M<0||M>=e.span)continue;let b=0,x=e.len,S=0,P=3.8,j;if(d){const Q=e.terminal?16:12.8,C=e.terminal?13:o.wait,H=e.len-118+Ue+55.5+o.members[0].offset;M<Q+C?(j=Q,x=H,v||(S=U1(Ge(Math.min(M-Q-.26,Q+C-M-.26)*1.46)))):(M-=Q+C,b=H,x-=H,j=9.4,P=3)}else e.turn?(j=e.terminal?28.8:e.span-.34,P=T):j=e.len/o.pace+P;const R=Math.max(0,j-M);let I,B;if(f&&M<u)I=y*(M<z?.5*M*M/z:M-z*.5),B=y*Ge(M/z);else if(f&&M<u+k){const Q=M-u;B=y+(w-y)*Q/k,I=m+(y+B)*Q*.5}else{const Q=f?w:x/(j-P),C=R<P?.5*R*R/P:R-P*.5;I=!f&&M<P?.5*Q*M*M/P:x-Q*C,B=Q*Ge(Math.min(M,R)/P)}const A=b+I-L;if(dn(s,p,e,A,d&&!v),h){if(a&&(s[g*4]-a.x)**2+(s[g*4+1]-a.z)**2>c)continue;h.push(g)}if(i&&(i[g]=n*e.loop+e.odometer+A),r){const Q=d&&!v&&A>Ue-Pe+e.bend?Math.abs(s[g*4+2]):1;r[g]=B/Q}if(l){const Q=D1(t+e.start+g*.37,.8571428571428571)<.45;let C=e.turn&&A<Ue-Pe+e.bend+1?-e.turn:A>e.len-29?-e.nextTurn:0;d&&!v&&A>30&&A<e.len-26&&(C=b?1:-1),l[g*2]=Math.max(Ge(1-3*M),Ge(4*(P+.21-R)));let H=Q?C:0;p.curve&&(p.type==="coach"||p.type==="brougham")&&(H=(H||.285)+p.curve*.625),l[g*2+1]=S?S*.125:H}}}function Ks(){const e=We(310758),o=[],t=[];for(const{tour:s,slots:i,service:r}of cn()){const l=[];for(let a=0;a<i;a++)l.push(hn(e,o,r&&a%4===1));for(const a of s)a.queues=l,t.push(a)}function n(s,i,r,l,a,c,h=120,d){const f=(h+92)**2,m=h*h;for(const u of t){if(c&&(u.mx-c.x)**2+(u.mz-c.z)**2>f)continue;const y=i-u.start,w=Math.floor(y/30),z=y-30*w,k=u.queues.length;for(let T=0;T<=1&&z+30*T<u.span+4;T++){const v=w-T,p=u.queues[D1(v,k)];pn(u,p,z+30*T,Math.floor(v/k),s,r,l,a,c,m,d)}}}return{cars:o,positions:n,parked:rn(e)}}const Oe=e=>{const o=Math.max(0,Math.min(1,e));return o*o*(3-2*o)};function un(e,o,t,n){const{lantern:s,flare:i,lightCount:r}=e.u;if(!s||!i||!r||!o)return null;const{active:l,poses:a,onBridge:c}=o,h=s.value,d=i.value,f=Array.from({length:3},()=>({gain:0,x:0,y:0,z:0,r:0,g:0,b:0,reach:0}));function m(y,w,z,k,T,v,p,g){if(g<=f[2].gain)return;const L=f[2];let M=2;for(;M>0&&g>f[M-1].gain;)f[M]=f[M-1],M--;f[M]=L,L.gain=g,L.x=y,L.y=w,L.z=z,L.reach=k,L.r=T,L.g=v,L.b=p}function u(y,w,z){z<=0||(h[y].set(w.x,w.y,w.z,1/(w.reach*w.reach)),d[y].set(w.r,w.g,w.b,w.gain*z),y>=r.value&&(r.value=y+1))}return function(w,z,k){if(!k||k.y>-7.4&&(!e.roadVehicles||Math.abs(k.x+k.z+252)>45))return;let T=-1,v=-1,p=0,g=0;for(let P=0;P<h.length;P++){let j=1;if(P<r.value){const R=h[P],I=1/Math.sqrt(R.w),B=Math.sqrt((k.x-R.x)**2+(k.y-R.y)**2+(k.z-R.z)**2)-I;if(B<=13)continue;let A=Math.sqrt((z.x-R.x)**2+(z.y-R.y)**2+(z.z-R.z)**2)-45;for(const Q of w.planes)A=Math.max(A,-Q.distanceToPoint(R)-2);j=Oe((A-I)/9)*Oe((B-13)/9)}j>p?(g=p,v=T,p=j,T=P):j>g&&(g=j,v=P)}if(!p)return;for(const P of f)P.gain=0;for(let P=0;P<l.length;P++){const j=l[P];if(j>=t.length)break;const R=a[4*j],I=a[4*j+1];if((R-k.x)**2+(I-k.z)**2>400)continue;const B=a[4*j+2],A=a[4*j+3],Q=c(j),C=Q?.rise??0,H=t[j],O=H.d,N=(Q?.y??-19.2)+H.h+.23,$=R+B*(O+1.64),ae=I+A*(O+1.64),be=R-B*(O+.78),J=I-A*(O+.78),G=($-k.x)**2+(N-k.y)**2+(ae-k.z)**2,Me=(be-k.x)**2+(N-k.y)**2+(J-k.z)**2,ge=O>2.6||j*.618034%1>.83;m($,N+C*(O+1.64),ae,5.8,ge?.75:1,ge?.9:.81,ge?1:.61,.63*Oe(1-G/121)),m(be,N-C*(O+.78),J,4.2,1,.065,.036,(.46+.89*n[j*2])*Oe(1-Me/121))}const L=f[0],M=f[1],b=f[2];if(!L.gain)return;const x=(p-g)*Oe((L.gain-M.gain)/.19)+g*Oe((L.gain-b.gain)/.19),S=g*Oe((M.gain-b.gain)/.19);u(T,L,x),u(v,M,S)}}const mn=`
  uniform float time,night;
  #ifdef VEHICLE
  attribute vec4 car;
  attribute vec4 chassis;
  attribute vec2 state;
  attribute vec2 grade;
  attribute vec2 corner;
  #else
  attribute vec3 source;
  #endif
  attribute vec4 lamp;
  attribute vec3 shape;
  attribute vec3 tint;
  varying vec3 radiance;
  varying vec2 uvLamp,street;
  varying float mode;
  void main(){
    float style=shape.z;
    mode=style;
    vec2 size=shape.xy;
    #ifdef VEHICLE
    vec3 center=position;
    #else
    vec3 center=source;
    vec2 corner=position.xy;
    #endif
    vec2 aim=lamp.xy;
    float deck=${de};
    vec2 slope=vec2(0.);
    float power=lamp.w;
    vec3 rgb=tint;
    bool moving=false;
    bool mirror=style>=9.;
    bool trafficSignal=(style>=4. && style<=6.) || style==10.;
    bool floorLight=mirror || style==2. || style==3. || style==6. || style==7.;
    #ifdef VEHICLE
    moving=true;
    center.x*=chassis.x;
    center.y+=style==2. ? 0. : chassis.y;
    center.z+=chassis.z*lamp.y;
    center.y+=grade.x+grade.y*center.z;
    slope=grade.y*car.zw;
    center.xz=car.xy+mat2(car.w,-car.z,car.z,car.w)*center.xz;
    aim=car.zw*lamp.y;
    if(lamp.y<0.) power*=.53+.72*state.x;
    if(lamp.y>0.) {
      float tone=fract(chassis.w*.618034);
      if(chassis.z>2.6 || tone>.83) rgb=vec3(.77,.919,1.);
      else if(tone<.33) rgb=vec3(1.,.79,.49);
    }
    if(state.y*position.x>.5){
      rgb=mix(rgb,vec3(1.,.34,.025),style==2. ? .41 : .83);
      power*=1.46;
    }
    #endif
    if(trafficSignal){
      float cycle=mod(time+lamp.z,30.);
      float lit=cycle<10.7 ? -1. : cycle<12.9 ? 0. : 1.;
      rgb=lit<0. ? vec3(.12,1.,.45) : lit==0. ? vec3(1.,.57,.055) : vec3(1.,.04,.10);
      if(!floorLight){
        center.y+=.32*lit;
        center.xz+=aim*.04;
      }
    }
    vec3 ray=cameraPosition-center;
    float range=length(ray);
    #ifdef VEHICLE
    deck+=grade.x+dot(slope,center.xz-car.xy);
    // Resolve the reflector facets up close, then let the two lenses
    // merge into the warm glow of a moving car farther down the road.
    if(style==1.){
      float soft=smoothstep(4.,29.,range);
      power*=mix(lamp.y>0. ? .235 : .49,1.,soft);
      size*=mix(.63,1.,soft);
    }
    #endif
    float incidence=dot(ray.xz,aim)/max(1.,range);
    if((!floorLight||mirror) && (moving||trafficSignal))
      power*=trafficSignal ? smoothstep(.04,.71,incidence) : smoothstep(-.12,.49,incidence);
    if(mirror){
      float h=center.y-deck;
      float eye=max(.06,cameraPosition.y-deck-dot(slope,ray.xz));
      // Image of the lamp under the road. Project onto the street exactly
      // until it reaches the edge of its pool, then let the glaze break up.
      vec2 throwVec=ray.xz*h/(eye+h);
      float reach=length(throwVec);
      power*=(1.-smoothstep(6.,20.,eye))*(1.-smoothstep(7.,21.,reach));
      power*=smoothstep(.45,1.38,reach);
      center.xz+=throwVec;
      center.y=deck+.044+dot(slope,throwVec);
      aim=throwVec/max(reach,.01);
      size.y*=.67+.081*reach;
    }
    if(range>305. || (floorLight && range>152.) || power<.001){
      gl_Position=vec4(2.,2.,2.,1.);
      return;
    }
    if(style==5. || style==0. || style==1.) center+=ray*min(.39/max(range,.1),.08);
    vec2 side=vec2(aim.y,-aim.x);
    vec2 p=corner*size;
    vec3 world=center;
    if(floorLight){
      world.xz+=p.y*aim+p.x*side;
      world.y+=dot(slope,world.xz-center.xz);
    }else if(style==4.){
      world.xz+=p.x*side;
      world.y+=p.y;
    }else if(style==8.){
      world.y-=p.y+size.y;
      world.xz+=normalize(vec2(ray.z,-ray.x)+.00001)*p.x;
    }else{
      world+=vec3(vec4(p,.0,.0)*viewMatrix);
    }
    float fade=1.-smoothstep(35.,floorLight ? 152. : 303.,range);
    radiance=rgb*power*(.49+.51*fade)*fade*(1.+.51*night);
    street=world.xz;
    uvLamp=corner;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }
`,vn=`
  #ifdef BRUSH
  uniform sampler2D strokeSheet;
  #endif
  varying vec3 radiance;
  varying vec2 uvLamp,street;
  varying float mode;
  float broken(vec2 p){
    vec3 h=fract(vec3(p.xyx)*.1093);
    h+=dot(h,h.yzx+29.37);
    return fract((h.x+h.y)*h.z);
  }
  void main(){
    vec2 p=uvLamp;
    float k=floor(mode+.5);
    float r=dot(p,p);
    float f=1.-min(r,1.);
    float v;
    if(k>=9.){
      #ifdef BRUSH
      vec4 dry=clamp((texture2D(strokeSheet,street*vec2(.126,.337))-.5)*2.57+.5,0.,1.);
      float rough=dry.r;
      float stroke=dry.a;
      float sparkle=dry.g;
      #else
      float rough=broken(floor(street*vec2(5.,13.)));
      float stroke=broken(floor(street*vec2(7.5,2.8)));
      float sparkle=broken(floor(street*vec2(24.,33.)));
      #endif
      float hit=abs(p.x+.42*(rough-.5));
      float reflected=1.-smoothstep(.04,.68,hit);
      v=(.6*reflected+.11*f)*f*(.14+.38*stroke+.63*rough+.81*sparkle);
    }else if(k==4.){
      v=1.-smoothstep(.48,1.,r);
    }else if(k==8.){
      p.x/=.075+.925*(.5+.5*p.y);
      v=max(0.,1.-p.x*p.x);
      v=v*v*(1.-smoothstep(-.67,1.,p.y));
    }else if(k==2.||k==3.||k==6.||k==7.){
      #ifdef BRUSH
      vec4 dry=texture2D(strokeSheet,street*vec2(.135,.309));
      float wet=clamp(.97+(dry.r-.5)*.74+(dry.a-.5)*.87,.57,1.33);
      #else
      float flakes=broken(floor(street*vec2(6.,12.)));
      float band=broken(floor(street*vec2(1.4,5.7)));
      float wet=.68+flakes*.4+band*.18;
      #endif
      v=f*f*wet;
      if(k==2.) {
        // A little fan of light broadens and pales in front of each car.
        float s=p.x/(.64+.38*p.y);
        float flare=s*s+(p.y+.38)*(p.y+.38);
        v=(.21*v+.79*max(0.,1.-flare)*f*wet);
      }
    }else{
      v=.21*f*f*f+.37*exp(-18.*r)+.44*exp(-138.*r);
      v+=.074*f*exp(-190.*p.y*p.y);
    }
    gl_FragColor=vec4(radiance*v,0.);
  }
`;function G1(e,o,t){const{time:n,night:s,strokeSheet:i}=e.u,r=t?{VEHICLE:1}:{};i&&(r.BRUSH=1);const l=new Dt({uniforms:{time:n,night:s,strokeSheet:i??{value:null}},defines:r,vertexShader:mn,fragmentShader:vn,transparent:!0,depthWrite:!1,side:m1,blending:v0,premultipliedAlpha:!0});l.forceSinglePass=!0;const a=new Zt(o,l);a.name=t?"Passing light":"Street glow",a.frustumCulled=!1,a.userData.dynamic=!0,e.scene.add(a)}function gn(){const e=[],o=[],t=[],n=[],s=[],i=[];function r(a,c,h,d,f,m,u,y,w=0,z=1){const k=e.length/3;for(let T=0;T<4;T++)e.push(c,h,d),o.push(f,m,a),t.push(w,z,0,y),n.push((u>>16)/255,(u>>8&255)/255,(u&255)/255);i.push(-1,-1,1,-1,1,1,-1,1),s.push(k,k+1,k+2,k,k+2,k+3)}function l(a){const c=new Mt().setIndex(s);for(const[h,d,f]of[["position",e,3],["shape",o,3],["lamp",t,4],["tint",n,3],["corner",i,2]])c.setAttribute(h,new g0(d,f));return G1(a,c,!0),c}return{patch:r,build:l}}function xn(e,o,t,n){const{patch:s,build:i}=gn();for(const u of[-1,1])s(1,u,de,.04,1.42,1.06,16771519,.77),s(1,u,de,-.04,1.12,1.03,16716837,.97,0,-1),s(9,u,de,.04,.38,2.34,16771519,.39),s(9,u,de,-.04,.33,1.72,16716837,.39,0,-1),s(2,u,de+.048,2.72,1.32,3.49,16771519,.22),s(2,u,de+.049,-1.02,.87,1.62,16716837,.29,0,-1);const r=i(e),{poses:l,active:a,onBridge:c}=t,h=new $e(new Float32Array(4*o.length),4),d=new $e(new Float32Array(4*o.length),4);r.setAttribute("car",d.setUsage(Ie));const f=new $e(new Float32Array(2*o.length),2),m=new $e(new Float32Array(2*o.length),2);return r.setAttribute("grade",m.setUsage(Ie)),r.setAttribute("chassis",h.setUsage(Ie)),r.setAttribute("state",f.setUsage(Ie)),r.instanceCount=0,function(y,w,z){let k=0;for(let T=0;T<a.length;T++){const v=a[T];if(v>=o.length)break;const p=c(v),g=p?.y??de;w.center.set(l[v*4],g+1,l[v*4+1]);const L=z.distanceToSquared(w.center);if(L>310**2||(w.radius=o[v].d+(L<165**2?7.5:2.1),!y.intersectsSphere(w)))continue;const{w:M,h:b,d:x}=o[v];d.setXYZW(k,l[v*4],l[v*4+1],l[v*4+2],l[v*4+3]),h.setXYZW(k,M,b,x,v),m.setXY(k,g-de,p?.rise??0),f.setXY(k,n[v*2],n[v*2+1]),k++}if(r.instanceCount=k,k)for(const T of[h,d,f,m])T.clearUpdateRanges(),T.addUpdateRange(0,k*T.itemSize),T.needsUpdate=!0}}function Js(){const e=N0(310,14),o=[],t=13;let n=new Float32Array(t*4096),s=0;function i(a,c,h,d,f,m,u,y,w=0,z=1,k=0){if(s===n.length){const T=new Float32Array(Math.max(t*1024,n.length*2));T.set(n),n=T}n[s++]=c,n[s++]=h,n[s++]=d,n[s++]=f,n[s++]=m,n[s++]=a,n[s++]=w,n[s++]=z,n[s++]=k,n[s++]=y,n[s++]=(u>>16)/255,n[s++]=(u>>8&255)/255,n[s++]=(u&255)/255}let r=0;function l(a,c,h){e.add({x:a,y:c,z:h,start:r,end:s}),r=s}return{auto(a,c,h,d){o[a]={w:c,h,d}},lamp(a,c,h,d){i(0,a,c,h,2.1,2.07,d,.63),i(3,a,de+.06,h,6.6,6.6,d,.126),i(9,a,c,h,.64,3.6,d,.226),i(8,a,c,h,2.15,.45*(c-de),d,.054),l(a,c,h)},signal(a,c,h,d,f,m,u,y){const w=y??G0(m,u,Math.abs(f)>.5);i(4,a,c,h,.154,.154,0,1.56,d,f,w),i(5,a,c,h,2.32,2.05,0,.98,d,f,w),i(10,a,c,h,.44,3.16,0,.27,d,f,w),i(6,a+d,de+.067,h+f,1.32,3.1,0,.18,d,f,w),l(a,c,h)},shop(a,c,h,d,f,m){const u=m!==de;i(7,a,m+.034,c,u?2.46:1.9,u?1.43:5.2,d,f,Math.sin(h),Math.cos(h)),l(a,m,c)},build(a,{reserve:c=0}={}){if(n=n.slice(0,s),a.glow)for(let T=0;T<s;T+=t){const v=n[T+5];if(v!==0&&v!==7)continue;const[p,g,L]=[n[T],n[T+1],n[T+2]];if(v===7&&g<de+.1)continue;const M=Math.round(n[T+10]*255)*65536+Math.round(n[T+11]*255)*256+Math.round(n[T+12]*255);v===0?a.glow(p,g-1.62,L,17.7,M,.87):a.glow(p,g+2.21,L,11.25,M,1.06)}const h=new m0(2,2),d=new Mt;d.setAttribute("position",h.attributes.position),d.setIndex(h.index);const f=new k1(new Float32Array(Math.max(s,c)),t);f.setUsage(Ie);for(const[T,v,p]of[["source",3,0],["shape",3,3],["lamp",4,6],["tint",3,10]])d.setAttribute(T,new Wt(f,v,p));d.instanceCount=0,G1(a,d,!1);const m=o.length&&xn(a,o,this.traffic,this.motion),u=un(a,this.traffic,o,this.motion),y=new mt,w=new z1,z=new L1,k=[];a.tick((T,v,p,g)=>{w.setFromProjectionMatrix(z.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse));const L=p.position;m&&m(w,y,L),u&&u(w,L,g);let M=0,b=-1,x=0;for(const S of e.visible(L,w))for(const P of S){const{x:j,y:R,z:I,start:B,end:A}=P;y.center.set(j,R,I);const Q=L.distanceToSquared(y.center);if(y.radius=Q<165**2?14:5,!(Q>=310**2||!w.intersectsSphere(y))){if(M+A-B>f.array.length)break;if(b<0&&k[x]!==P&&(b=M),b<0)M+=A-B;else for(let C=B;C<A;C++)f.array[M++]=n[C];k[x++]=P}}k.length=x,d.instanceCount=M/t,b>=0&&(f.updateRanges.length&&(b=Math.min(b,f.updateRanges[0].start)),f.clearUpdateRanges(),f.addUpdateRange(b,M-b),f.needsUpdate=!0)})}}}function yn(e){const o=[],t=e.length;let n=0,s,i;function r(a,c){o.length&&(n+=Math.hypot(a-s,c-i)),o.push(n,a,c,0,0,-.743,.743),s=a,i=c}const l=e.map(([a,c],h)=>{const[d,f]=e[(h+t-1)%t],[m,u]=e[(h+1)%t],y=Math.hypot(d-a,f-c),w=Math.hypot(m-a,u-c),z=Math.min(1.68,y*.29,w*.29);return{x:a,z:c,a:a+(d-a)*z/y,b:c+(f-c)*z/y,c:a+(m-a)*z/w,d:c+(u-c)*z/w}});for(let a=0;a<t;a++){const{a:c,b:h,c:d,d:f,x:m,z:u}=l[a],y=l[(a+1)%t];for(let z=0;z<8;z++){const k=z/8,T=1-k;r(c*T*T+2*T*k*m+d*k*k,h*T*T+2*T*k*u+f*k*k)}const w=Math.ceil(Math.hypot(d-y.a,f-y.b));for(let z=0;z<w;z++)r(d+(y.a-d)*z/w,f+(y.b-f)*z/w)}n+=Math.hypot(o[1]-s,o[2]-i);for(let a=0;a<o.length;a+=7){const c=(a+o.length-7)%o.length,h=(a+7)%o.length,d=o[h+1]-o[c+1],f=o[h+2]-o[c+2],m=Math.hypot(d,f);o[a+3]=-f/m,o[a+4]=d/m}return{path:new Float32Array(o),length:n}}const $1=[14,2,18,20,11,6,17,23],tt=[11,13,7,9,8,17,4,0];function wn(e,o,t,n){const{x:s,y:i,z:r,yaw:l=0,role:a,seatHeight:c=.46,loop:h,spacing:d=.67,count:f=1}=e;if(h){const m=yn(h),u=a==="jog",y=m.length*t(),w=u?2.494:1.14;for(let z=0;z<f;z++){const k=u?z%2?19:16:n(tt),T=o(k,u?"jog":"walk",0,0,0);T.y=i,T.dir=1,T.route=m,T.speed=w,T.offset=y+z*m.length/f,T.stride=u?1.917+.077*t():1.178+.121*t()}}else if(a==="newsstand"){const m=o(n([11,15,22,23,24,25]),"cart",s,r,l);m.y=i}else if(a==="busker"){const m=o(s<0||s===584?26:27,a,s,r,l);m.y=i,m.minZ=e.minZ,m.maxZ=e.maxZ}else if(a==="piano"){const m=o(n([11,23,24,25]),a,s,r,l);m.y=i,m.seatHeight=c}else if(a==="florist"){const m=o(21,"wait",s,r,l);m.y=i}else if(a==="line"){const m=e.island?[28,29,30,32,33,0,2,4,7,17,24]:[0,2,4,7,17,24];for(let u=0;u<f;u++){const y=(u-(f-1)*.5)*.97,w=u%2?-1:1,z=u%2===1||u+1<f,k=m.splice(Math.floor(t()*m.length),1)[0]??n(tt),T=z?w*(.707+t()*.464):-.446+.516*t(),v=o(k,z?"talk":"wait",s+y*Math.cos(l),r-y*Math.sin(l),l+T,w);v.y=i,z&&(v.partner=w*(Math.PI/2-Math.abs(T)),v.conversation=s*.76+r*.845+Math.floor(u*.5)*2.19,v.habit=Math.floor(v.seed*5)%4)}}else if(a==="football"){const m=o(e.design??16,a,s,r,l,e.side??1);m.y=i}else if(a==="spectators"){const m=[11,19,9,16,23,24,25],u=Math.floor(t()*6);for(let y=0;y<f;y++){const w=(y-(f-1)*.5)*d,z=m.splice(Math.floor(t()*m.length),1)[0]??n(tt),k=o(z,"watch",s+w*Math.cos(l),r-w*Math.sin(l),l,y%2?-1:1);k.y=i,k.seatHeight=c,k.posture=(u+y)%6,k.conversation=(s+r)*.524+Math.floor(y*.5)*2.931}}else{const m=a==="sit",u=o(n(m?$1:tt),a,s,r,l,t()<.5?-1:1);u.y=i,m&&(u.seatHeight=c)}}function bn(e,o){const{k:t,j:n,island:s}=e.S,i=We((s?622872:8747)+t*7723+n*5572),r=c=>c[Math.floor(i()*c.length)];for(const[c,h,d,f]of e.carts){const m=i()>.52&&e.S.outer,u=Math.sin(f),y=Math.cos(f),w=o(m?22:15,"cart",c+.17*y+.813*u,d-.17*u+.813*y,f+Math.PI);w.y=h}for(const[c,h,d,f,m]of e.benches){if(i()<(s?.219:.384))continue;const u=o(r($1),"sit",c,d,f);u.y=h,u.seatHeight=m}const l=new Set;for(let c=0;c<e.cafe.length;c+=2){const h=c%4===0;h&&l.clear();const d=i();if(d<.181)continue;const f=d>.411,m=f?2:1,u=+(!f&&i()<.5&&c+1<e.cafe.length);for(let y=0;y<m&&c+y<e.cafe.length;y++){const[w,z,k,T,v]=e.cafe[c+y+u],p=f?y?[9,11,23,24,25]:h?[24,16,25,11]:[7,17,18]:h?[2,6,14,20]:[7,17,18,6],g=p.filter(b=>!l.has(b)),L=r(g.length?g:p);l.add(L),L===6&&l.add(18),(L===20||L===2)&&l.add(17);const M=o(L,"cafe",w,k,T,y?1:-1);M.y=z,M.seatHeight=v,M.pair=f}}for(const c of e.park)wn(s?{...c,island:!0}:c,o,i,r);const a=[2,3,4,5,7,10,14,17,20,21,23,24,25];for(const{x:c,y:h,z:d,yaw:f,minZ:m,maxZ:u}of e.platform){const y=a.splice(Math.floor(i()*a.length),1)[0]??r(tt),w=o(y,"wait",c,d,f,i()>.5?-1:1);w.y=h,w.minZ=m,w.maxZ=u,w.anchor={x:c,z:d},w.dir=1,w.nx=1,w.nz=0,w.inner=-.52,w.outer=.52;for(const z of e.platform)Math.abs(z.z-d)>.8||(z.x<c&&(w.inner=Math.max(w.inner,Math.min(0,(z.x-c+.74)*.5))),z.x>c&&(w.outer=Math.min(w.outer,Math.max(0,(z.x-c-.74)*.5))))}}function _1({solo:e,pair:o}){e(136.62,.8,30,3,-151),o([135.57,.8,29,0,2],[134.54,1.07,28,1,1]),e(133.52,.84,12,2,-62),o([132.43,1.09,7,0,3],[131.23,.87,23,2,0]),o([129.57,.76,32,1,2],[128.43,.84,1,0,1]),e(128.96,1.54,20,1,-19),o([141.64,3.28,11,3,2],[142.84,3.02,24,3,3]),o([149.67,.55,25,0,3],[150.69,1.31,13,3,2]),e(151.57,.74,33,0,35),o([154.59,1.03,8,1,2],[155.68,.8,0,0,1]),e(161.97,3.17,21,0,-29)}function Mn({solo:e,pair:o}){e(129.13,1.06,10,1,166),o([137.01,3.22,18,2,1],[138.21,3.03,1,3,2]),o([141.26,.92,33,3,3],[142.42,1.28,4,1,0]),e(143.93,1.58,2,1,123),o([144.63,.78,24,1,2],[145.8,1.09,25,2,0]),o([149.69,.88,28,3,3],[150.9,1.18,29,3,1]),e(154.21,3.29,6,0,98),o([163.23,.91,11,1,0],[164.45,1.24,17,1,2])}function kn({solo:e,pair:o}){e(48.23,.81,32,2,168),o([49.34,.79,30,1,3],[50.4,.99,13,0,1]),e(51.31,.73,24,0,53),o([62.08,3.23,7,1,1],[63.24,3.07,23,0,3]),o([78.98,.91,1,2,2],[80.09,1.18,25,0,0])}function zn({solo:e,pair:o}){o([73.6,1.17,29,2,1],[74.78,.93,11,3,3]),e(75.96,.85,32,1,75),o([79.62,1.08,30,2,3],[80.79,.8,17,0,1]),o([93.45,3.14,18,3,2],[94.57,3.29,2,0,3])}function Ln({solo:e,pair:o}){e(202.54,.76,12,0,-41),o([216.49,.64,33,2,1],[217.64,1.09,28,0,3]),o([223.29,.76,8,3,2],[224.43,.59,4,2,0]),e(225.04,1.48,24,2,111),e(231.35,3.19,0,2,-17)}function Sn({solo:e,pair:o}){o([200.23,3.29,9,2,1],[201.37,3.05,7,2,2]),e(230.09,1.14,21,3,163),o([235.04,1.14,13,3,0],[233.89,.89,25,1,2]),o([238.39,.92,29,0,1],[239.62,1.31,23,0,3])}function X1({solo:e,pair:o}){e(-24.82,1.41,12,2,172),e(-25.91,1.07,1,2,46),o([-17.93,.78,30,0,1],[-16.86,1.08,13,1,0]),e(-15.79,.81,32,2,-74),o([-14.67,.92,7,1,3],[-13.55,.84,23,3,2])}const Tn=[null,[X1,kn,_1,Ln],[null,zn,Mn,Sn]],Qn=[18,30,6,33,17,3,23,25,31,5,21,24,11,1,12,7,9,16],Pn=[4,13,5,3,12,1];function An(e,o,t,n){const s=n?6:3,i=n===_1?.23:.36,r=[];for(const a of[-1,1]){const c=e.filter(h=>h.route?.clearance!==void 0&&h.dir===a);for(const[h,d]of c.entries()){const f=c[h+1]?.offset??c[0].offset+d.route.length;r.push({a:d,gap:f-d.offset})}}r.sort((a,c)=>c.gap-a.gap);let l=0;for(const a of Qn){if(l>=s||l>=r.length)break;if(!t&&a>=vt||e.some(f=>f.design===a))continue;const{a:c,gap:h}=r[l++],d=o(a,"walk",0,0,0);d.arriving=!0,d.route=c.route,d.speed=c.speed,d.dir=c.dir,d.offset=c.offset+h*(i+.28*d.phase),d.stride=1.19+.139*(d.seed%1)}}function Cn(e){const{k:o,j:t,island:n}=e.S;if(n||t<0||t>3)return;const s=Tn[o]?.[t],i=o===0&&t<3||o===-1&&t===1;if(!s&&!i)return;const r=o===1&&s!==X1?e.E:e.W,l=[];function a(d,f,m,u,y){const w={x:r.x+r.s*f,z:d,design:m,tint:u,habit:y};l.push(w);const z=(r.z-d)*r.s,{prop:k,girth:T}=Ee[m],v=k==="phone"||T>1.1,p=k==="paper"?.57:k==="case"?.49:v?.44:.38;return r.obstacles.push({u:z,w:.12,min:f<2?0:f-p,max:f<2?f+p:4}),w}function c(d,f,m,u,y){a(d,f,m,u).yaw=r.yaw+y*Math.PI/180}function h(d,f){const m=a(...d),u=a(...f),y=m.x*.688+m.z*2.317;for(const[w,z]of[[m,u],[u,m]]){const k=Math.sign((w.z-z.z)*r.s),T=k*(.35+.36*Math.abs(Math.sin(w.z*1.34)))*(d[1]>2?-1:1);w.yaw=Math.atan2(z.x-w.x,z.z-w.z)-T,w.talk={partner:T,habit:w.habit,conversation:y,side:k}}}return s?.({solo:c,pair:h}),(d,f,m)=>{for(const{x:u,z:y,design:w,tint:z,yaw:k,talk:T}of l){const v=m||w<vt?w:Pn[w-vt],p=f(v,T?"talk":"wait",u,y,k,1,z);T&&Object.assign(p,T),p.audience=!0}An(d,f,m,s)}}const ct=e=>Math.floor((e+932)/118),Xe=e=>Math.floor((-691-e)/96);function Hn(e){for(let o=0;o<16;o++)for(let t=-1;t<6;t++){let r=function(l,a,c,h){return{x:l,z:a,yaw:c,length:h,k:o,j:t,outer:!0,borough:!0,island:!0,trees:[]}};const n=-873+o*118,s=t<0?-670:-739-t*96,i=e(o,t,!0);i.S=r(n,s+36,0,94),i.E=r(n+47,s,Ae*.5,72),i.N=r(n,s-36,Ae,94),i.W=r(n-47,s,-Ae*.5,72),i.skip=t<0||o===13&&(t===1||t===2),t<0&&jn(i,o,n)}for(const[o,t]of $0())e(ct(o),Xe(t),!0).props.push({x:o,z:t,w:.921,d:.921})}function jn(e,o,t){const n=t-46,s=t+46;if(s>365&&n<477)return;const i=-670.5;e.park.push({role:o%4===2?"jog":"stroll",y:Ye,count:o%4===2?2:3+o*773%4,loop:[[n,i-1.034],[s,i-1.034],[s+1,i],[s,i+1.028],[n,i+1.028],[n-1,i]]});for(const r of[-471,164,584,851])ct(r)===o&&e.park.push({role:"busker",x:r,y:Ye,z:-667.959,yaw:Ae+.171})}const we=Math.sin,Be=Math.cos,ne=e=>(e=me(e),e*e*(3-2*e)),Y1=(e,o,t)=>e.x+e.c*o+e.s*t,K1=(e,o,t)=>e.z-e.s*o+e.c*t;function In(e){const o=[];for(const t of e){const n=.5*(t.h+Math.abs(t.slope||0)*t.d);if(t.y-n>Ye+1.995||t.y+n<Ye+.018)continue;const s=Math.abs(we(t.yaw||0)),i=Math.abs(Be(t.yaw||0));o.push({x:t.x,z:t.z,w:(s*t.d+i*t.w)/2,d:(i*t.d+s*t.w)/2})}return o}function Rn(e,o){const t=e.c=e.free?Be(e.yaw):Math.round(Be(e.yaw)),n=e.s=e.free?we(e.yaw):Math.round(we(e.yaw));e.obstacles=[];for(const s of o){const i=n*(s.x-e.x)+t*(s.z-e.z),r=e.free?Math.abs(n)*s.w+Math.abs(t)*s.d:t?s.d:s.w;if(i+r<.22||i-r>(e.island?4.97:3.91))continue;const l=t*(s.x-e.x)-n*(s.z-e.z),a=e.free?Math.abs(t)*s.w+Math.abs(n)*s.d:t?s.w:s.d;Math.abs(l)>e.length/2+a||e.obstacles.push({u:l,w:a,min:i-r,max:i+r})}for(const s of e.trees)e.obstacles.push({u:s,w:.96,min:2.231,max:4})}function pt(e,o){let t=e.island?.874:.675,n=e.island?4.336:3.355;e.room!==void 0&&(n=Math.min(n,e.room));for(const s of e.obstacles){const i=Math.max(0,Math.abs(s.u-o)-s.w-.57);if(i>5.6)continue;const r=.365*i*(.48+.52*ne(i/1.36));s.min<(e.island?1.5:.65)?t=Math.max(t,s.max+.434-r):n=Math.min(n,s.min-.451+r)}return n<t&&(n=t=.5*(n+t)),[t,n]}const Te=7;function h1(e,o,t){const s=e.reduce((v,p)=>v+Math.ceil(p.length/.43)+(p.turn<=0?1:9),0),i=new Float32Array(s*Te);let r,l,a=0,c=0,h=1;function d(v,p,g,L,M){const b=Y1(v,p,g),x=K1(v,p,g);a&&(c+=Math.hypot(b-r,x-l)),i[a]=c,i[a+1]=b,i[a+2]=x,i[a+5]=L,i[a+6]=M,a+=Te,r=b,l=x}const f=e[0].island,m=f?1.345:1.091,u=f?2.431:1.914,y=u+.049,w=f?2.067:1.577,z=o<0?m:o>0?u:w-.039,k=e.map((v,p)=>{const g=e[(p+1)%e.length],[L,M]=pt(v,v.length/2),[b,x]=pt(g,-g.length/2);return me(z,Math.max(L,b),Math.min(M,x,y))});for(const[v,p]of e.entries()){const g=p.length/2,L=Math.ceil(p.length/.43),M=k[(v+e.length-1)%e.length],b=k[v];for(let x=0;x<=L;x++){const S=x*p.length/L-g,P=g-Math.abs(S),[j,R]=pt(p,S);h=Math.min(h,Math.min(R,P<1.5?y-.003:R)-j);const I=Math.min(f?.581:.478,(R-j)*.5),B=.114*we(t+S*.336)+.072*we(t*4.13-S*.71),Q=me(w+B,j+I,R-I)+I*o,C=S<0?M:b,H=me(C+(Q-C)*ne(P*.51),j,R);d(p,S,H,Math.min(0,j-H),Math.max(0,Math.min(R,P<1.3?y-.009:R)-H))}for(let x=1;x<9&&!(p.turn<=0);x++){const S=p.turn===void 0?x*Ae/18:x*p.turn/9;d(p,g+b*we(S),b*Be(S),(f?.874:.719)-b,y+.005-b)}}c+=Math.hypot(i[1]-r,i[2]-l);const T=i.length;for(let v=0;v<T;v+=Te){const p=(v+Te)%T,g=(v+T-Te)%T,L=i[p+1]-i[g+1],M=i[p+2]-i[g+2],b=1/Math.hypot(L,M);i[v+3]=-M*b,i[v+4]=L*b}return{path:i,length:c,clearance:h}}function Vn(e,o){const{path:t,length:n}=e.route,s=o*e.speed+e.offset+.739*we(e.seed+o*.173)+.46*we(e.seed*2+o*.131);e.phase=s/(e.stride*e.scale)+e.seed,e.phase-=Math.floor(e.phase);let i=s%n;i<0&&(i+=n),e.dir<0&&(i=n-i),i>=n&&(i-=n);let r=0,l=t.length/Te;for(;l-r>1;){const f=r+l>>1;t[f*Te]<=i?r=f:l=f}const a=r*Te,c=l*Te%t.length,h=(i-t[a])/((c===0?n:t[c])-t[a]),d=1-h;e.x=d*t[a+1]+h*t[c+1],e.z=d*t[a+2]+h*t[c+2],e.nx=d*t[a+3]+h*t[c+3],e.nz=d*t[a+4]+h*t[c+4],e.yaw=Math.atan2(e.nz*e.dir,-e.nx*e.dir),e.inner=d*t[a+5]+h*t[c+5],e.outer=d*t[a+6]+h*t[c+6]}function ut(e,o){const t=o-e.shift;e.x+=e.nx*t,e.z+=e.nz*t,e.aside=o*e.dir,e.shift=o,e.route&&(e.yaw-=t*e.turn)}function En(e,o,t,n,s,i){let r=0;if(n>1.84&&n<8.9&&Math.abs(o)<6.46&&Math.abs(t)<6.46){const l=Math.hypot(o,t),a=we(e.yaw),c=Be(e.yaw),h=o*a+t*c;if(r=ne((n-1.84)*.68)*ne((8.9-n)*.44)*ne((6.46-l)*.56)*ne((h+1.36)*.62),r>0){const d=me(Math.atan2(o*c-t*a,Math.max(.95,h)),-.916,.916),f=Math.min(.68,.737*Math.atan2(n-.93,Math.max(.53,l))),m=i||!e.notice?1:1-Math.exp(-s*10.31);e.lookSide+=m*(d-e.lookSide),e.lookHeight+=m*(f-e.lookHeight)}}!e.notice&&!r||(e.notice+=(r-e.notice)*(i?1:1-Math.exp(-s*(r>e.notice?7.53:3.61))),e.notice<.002&&(e.notice=0))}function Bn(e,o,t,n,s){const i=o.x-e.x,r=o.z-e.z,l=o.y-e.y;if(e.aside=0,e.glance=0,(n||e.lastFrame===void 0)&&(e.yield=0),e.curious&&En(e,i,r,l,t,n),Math.abs(i)>3.3||Math.abs(r)>3.3||l>2.16||l<-1.61){e.yield=0;return}e.unshiftedX=e.x,e.unshiftedZ=e.z,e.shift=0,s.push(e);const a=Math.hypot(i,r),c=i*Be(e.yaw)-r*we(e.yaw),h=ne((2.16-l)*1.24)*ne((1.61+l)*1.57);if(e.glance=me(c,-1,1)*.56*ne((3.16-a)*.67)*h,!e.route&&!e.anchor)return;const d=i*e.nx+r*e.nz,f=i*e.nz-r*e.nx;if(!e.yield){const y=d-e.inner,w=e.outer-d;e.yield=d>0?y<.693&&w>y?1:-1:w<.693&&y>w?-1:1}const m=me(.87+e.yield*d,0,1.31)*ne((2.31-Math.abs(f))*.631);e.turn=.28*me(f,-1,1);const u=h*ne((3.23-a)*.986);ut(e,u*me(m*e.yield,e.inner,e.outer))}const d1=e=>.704*ne((1.63-e)*.83);function On(e,o){if(e.length>2&&e.some(t=>t.arriving)){for(const t of e)if(t.anchor)for(const n of e){if(!n.route||Math.abs(n.y-t.y)>.5)continue;const s=t.x-n.unshiftedX,i=t.z-n.unshiftedZ,r=d1(Math.abs(s*n.nz-i*n.nx));if(!r)continue;const l=s*n.nx+i*n.nz;l>0?n.outer=Math.min(n.outer,Math.max(0,l-r)):n.inner=Math.max(n.inner,Math.min(0,l+r)),(n.shift>n.outer||n.shift<n.inner)&&ut(n,me(n.shift,n.inner,n.outer))}}for(let t=0;t<e.length;t++){const n=e[t];if(n.route)for(let s=0;s<e.length;s++){const i=e[s];if(i.route&&s<=t||Math.abs(n.y-i.y)>.5)continue;const r=i.x-n.x,l=i.z-n.z,a=Math.abs(r*n.nz-l*n.nx);if(a>1.63)continue;const c=i.unshiftedX-n.unshiftedX,h=i.unshiftedZ-n.unshiftedZ,d=c*n.nx+h*n.nz<0?-1:1,f=d*(r*n.nx+l*n.nz),m=d1(a)-f;if(m<=0)continue;const u=i.route?d*(i.nx*n.nx+i.nz*n.nz):0,y=d>0?n.shift-n.inner:n.outer-n.shift,w=Math.abs(u)<.62?0:u>0?u*(i.outer-i.shift):-u*(i.shift-i.inner),z=o.x-n.unshiftedX-.5*c,k=o.z-n.unshiftedZ-.5*h,T=ne(.5+d*(z*n.nx+k*n.nz)),v=Math.min(y,Math.max(m-w,m*T));v>0&&ut(n,n.shift-d*v),w>0&&m>v&&ut(i,i.shift+Math.min(w,m-v)/u)}}}function It(e,o,t){const n=e.x-o.x,s=e.z-o.z,i=e.y-o.y,r=i+(e.seatHeight??0)+(e.seatHeight===void 0?1.79:.952)*e.scale,l=n*n+s*s+Math.max(0,i,-r)**2,a=t.x-o.x,c=t.z-o.z,h=a*a+c*c,d=(n-a)**2+(s-c)**2+Math.max(0,Math.abs(t.y-e.y)-1.027)**2,f=d<.412;if(!f&&l>1.2&&l>h+3.6)return 1;const m=f?e.audience?ne((Math.sqrt(d)-.372)*3.75):ne((Math.sqrt(d)-.158)*2.16):1,u=Math.min(m,ne((Math.sqrt(l)-.34)*3.42));if(!u||h<.16||h>196)return u;const y=(n*a+s*c)/h;if(y<=0||y>=1.12)return u;const w=(t.y-o.y)*y,z=Math.max(0,i-w-1.505*y,w+.316*y-r),k=(n-a*y)**2+(s-c*y)**2+z**2;if(k>.43)return u;const T=ne((Math.sqrt(k)-.116)*2.38);return Math.min(u,1-.918*(1-T)*ne((1.06-y)*7.5))}function qn(e,o,t,n,s){const i=[],r=()=>Math.floor(o()*4);function l(b,x,S,P,j,R=1,I){const B=Ee[b].height*(.974+.049*o()),A=o(),Q=o()*16,C=r(),H={design:b,role:x,x:S,y:Ye,z:P,yaw:j,scale:B,side:R,phase:A,seed:Q,dyes:X0(b,I??C),yield:0,aside:0,glance:0,distance:0};return H.curious=H.seed%1<.42&&["walk","wait","talk","sit","cafe"].includes(x),H.notice=H.lookSide=H.lookHeight=0,i.push(H),H}if(s)return{people:i,build:l};const a=e[0].island,c=e[0].crowd,h=c!==void 0?e[0].busy:a?n>1&&t>=5&&t<=9:Math.abs(t)<=1&&n<=1,d=o()*6.28,f=h1(e,-1,d),m=f.clearance>.749,u=e[0].borough,y=n<8&&t<-4,w=n>=8&&t>=-2&&t<=4,z=n>=8&&t>4,T=(c??(a?h?22:n<=1?17:t>=10?19:15:u?w?13:y?6:z?9:10:h?11:6))+Math.floor(o()*5),v=c!==void 0?e[0].cast.slice():a?n<=1?[0,1,2,3,5,6,7,9,10,11,13,17,18,21,23,24,25,28,31,31,33]:t>=10?[0,1,2,4,5,7,8,10,12,13,17,18,21,23,24,25,28,29,29,30,32,33]:[0,1,2,4,5,7,8,9,11,12,13,17,18,23,24,25,28,28,29,30,32,33]:u?y?[3,6,9,11,23,1,10,18,21,2,4,17,7]:w?[0,1,2,4,5,7,8,11,12,13,17,18,23,3,21,9]:z?[1,2,3,6,7,9,10,11,12,13,17,18,21,23]:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,17,18,21,23]:Array.from({length:14},(b,x)=>x);for(let b=v.length-1;b>0;b--){const x=Math.floor(o()*(b+1)),S=v[b];v[b]=v[x],v[x]=S}let p=0;for(const b of m?[-1,1]:[0]){const x=b===-1?f:h1(e,b,d+o()*.17),S=b||((t+n)%2?1:-1),P=(h&&a?1.241:1.133)+o()*.302,j=m?Math.round(T*.5+b*.13):T,R=x.length/j,I=x.length*o(),B=Math.min(.42,.5-1.714/R);for(let A=0;A<j;A++){const Q=v[p++%v.length],C=l(Q,"walk",0,0,0);C.dir=S,C.speed=P,C.route=x,C.offset=I+R*(A+(2*B*o()-B)),C.stride=1.194+.133*o()+.21*(P-1.13)}}function g(b,x,S,P,j,R,I){const B=l(j,R,Y1(b,x,S),K1(b,x,S),b.yaw+P,I);if(R==="sit"){B.seatHeight=.618;return}B.anchor={x:B.x,z:B.z},B.dir=1,B.nx=b.c,B.nz=-b.s;function A(Q){if(R==="talk"&&Q===I)return 0;let C=0;for(;C<.88&&L(b,x+Q*(C+.11),S,.459);)C+=.11;return C*Q}B.inner=A(-1),B.outer=A(1)}function L(b,x,S,P){return b.obstacles.every(j=>Math.abs(x-j.u)>j.w+P||S<j.min-P||S>j.max+P)}const M=h||o()>(w?.384:.58)?1:0;for(let b=0;b<M;b++){const x=e[r()%e.length],S=o()>.5?1:-1,P=a?3.932:3.103;for(const j of[22.34,8.09,18.72,2.853,25.63,31.57])if(!(j>x.length*.5-.81||!L(x,j*S,P,1.34)||pt(x,j*S)[0]>.943)){g(x,j*S-.581,P-.007,1.865,[9,11,0,4][r()],"talk",1),g(x,j*S+.623,P+.014,-1.891,[8,13,1,7][r()],"talk",-1);break}}for(const b of e){if(!b.shelter)continue;const x=b.face==="E"?1:-1,S=u?[20,2,14,6,17,23][Math.floor(o()*6)]:h||o()>.45?14:[2,6,11][Math.floor(o()*3)];g(b,15+.466*x,2.383,.082*x,S,"sit",x),L(b,12.492,2.969,.469)&&g(b,12.492,2.969,-.366,[2,3,5,12][r()],"wait",-1),(h||o()>.56)&&L(b,17.521,3.06,.56)&&g(b,17.521,3.06,.232,[9,8,10,11][r()],"wait",1)}return{people:i,build:l}}const Ot=e=>Math.floor((e+29)/82),at=e=>Math.max(-1,Math.floor((e+39)/74)),ot=(e,o,t=!1)=>o*64+e+(t?2048:0);function Dn(e,o){const t=new Map,n=e.borough===!0,s=e.crossing===!0;function i(a,c,h){const d=ot(a,c,h);return t.has(d)||t.set(d,{props:[],carts:[],benches:[],cafe:[],park:[],platform:[]}),t.get(d)}for(const a of x0(n))i(a.k,a.j)[a.face]=a;s&&Hn(i);const{park:r}=y0;if(n)for(let a=r.west;a<=r.east;a++)for(let c=r.north;c<=r.south;c++){const h=i(a,c),d=82*a+12,f=74*c-2,m=(u,y,w,z)=>({x:u,z:y,yaw:w,length:z,k:a,j:c,outer:!0,borough:!0,trees:[]});h.S=m(d,f+27,0,56),h.E=m(d+28,f,Math.PI*.5,54),h.N=m(d,f-27,Math.PI,56),h.W=m(d-28,f,-Math.PI*.5,54),h.skip=!0}for(const a of t.values()){a.sphere=new mt;const c=a.S.island&&a.S.j===-1;a.sphere.center.set(a.S.x,Ye+.907,c?-644:a.E.z),a.sphere.radius=c?81:a.S.island?67.5:46.7}for(const a of In(e.shapes??[])){const c=s&&a.z<-340;if(!c&&a.z+a.d<-119)continue;const h=c?ct:Ot,d=h(a.x-a.w),f=h(a.x+a.w),m=c?Xe(a.z+a.d):at(a.z-a.d),u=c?Xe(a.z-a.d):at(a.z+a.d);for(let y=d;y<=f;y++)for(let w=m;w<=u;w++)t.get(ot(y,w,c))?.props.push(a)}const l=(a,c)=>c<-340?t.get(ot(ct(a),Xe(c),!0)):t.get(ot(Ot(a),at(c)));for(const a of["carts","benches","cafe"])for(const c of e[a]??[]){const[h,,d,f]=c,m=l(h,d);m&&(m[a].push(c),a==="benches"?m.props.push({x:h+.299*we(f),z:d+.299*Be(f),w:.428,d:.428}):a==="cafe"&&m.props.push({x:h,z:d,w:.389,d:.389}))}if(n)for(const a of e.parkLife??[]){const[c,h]=a.loop?.[0]??[a.x,a.z],d=l(c,h);if(d&&(d.park.push(o?.get(a)??a),d.S.island&&!a.loop)){const f=a.role==="line"?(a.count-1)*.485:0,m=.415+Math.abs(Be(a.yaw||0))*f,u=.415+Math.abs(we(a.yaw||0))*f;d.props.push({x:c,z:h,w:m,d:u})}}if(n)for(const a of e.platformLife??[])l(a.x,a.z)?.platform.push(a);return t}function Un(e,o){const{k:t,j:n}=e.S,s=e.edges??[e.S,e.E,e.N,e.W];for(const a of s)Rn(a,e.props);const i=Cn(e),{people:r,build:l}=qn(s,We((e.S.island?842298:40073)+t*10935+n*241),t,n,e.skip);bn(e,l),i?.(r,l,o),_0(r,o);for(const a of s)a.obstacles=null;return r}function Fn(e,o,t){const n=e.mapBlocks,s=n?null:Dn(e,o),i=new Set,r=e.sidewalkGuests??=[],l=[],a=[],c=new z1,h=new L1,d=new mt,f=[],m=e.low?91:128;let u=m,y=u*u;const w=new mt(void 0,5.31),z=e.u?.sun?.value;let k=0;d.radius=1.21;function T(v,p,g,L,M,b,x){v.people||(v.people=Un(v,e.crossing===!0),i.add(v)),v.frame=k,a.length=0;for(const S of v.people)S.route?Vn(S,p):S.anchor&&(S.x=S.anchor.x,S.z=S.anchor.z),Bn(S,M,g,b||S.lastFrame!==k-1,a),S.lastFrame=k;a.length>1&&On(a,M);for(const S of v.people)if(d.center.set(S.x,S.y+.9,S.z),S.distance=d.center.distanceToSquared(L),!(S.distance>y)){if(c.intersectsSphere(d))S.coverage=It(S,L,M)*ne((y-S.distance)/(y*.247)),S.coverage>.001&&f.push(S);else if(x&&S.distance<73**2){if(w.center.set(S.x-4.17*z.x,S.y,S.z-4.17*z.z),!c.intersectsSphere(w))continue;S.coverage=It(S,L,M),S.coverage>.001&&t.push(S)}}}return(v,p,g,L)=>{u=m*(e.quality?.crowd??1),y=u*u,k++,f.length=0,t&&(t.length=0);const M=t&&z&&(e.u.night?.value??0)<.995;c.setFromProjectionMatrix(h.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse));const b=g.position,x=v===0||p===0;if(n)for(const S of n.near(b.x,b.z,u))S.sphere.center.distanceToSquared(b)>(u+S.sphere.radius)**2||!c.intersectsSphere(S.sphere)||T(S,v,p,b,L,x,M);else{const S=e.crossing===!0&&b.z<-340,P=u+(S?b.z>-861?81:68:47),j=S?ct:Ot,R=j(b.x-P),I=j(b.x+P),B=S?Xe(b.z+P):at(b.z-P),A=S?Xe(b.z-P):at(b.z+P);for(let Q=R;Q<=I;Q++)for(let C=B;C<=A;C++){const H=s.get(ot(Q,C,S));!H||H.sphere.center.distanceToSquared(b)>P**2||!c.intersectsSphere(H.sphere)||T(H,v,p,b,L,x,M)}}if(i.size>(e.low?20:32))for(const S of i)S.frame<k-1&&(S.people=null,i.delete(S));if(r.length){l.length=0;for(const S of r)S(v,p,g,L,l);d.radius=1.41;for(const S of l)d.center.set(S.x,S.y+.9,S.z),S.distance=d.center.distanceToSquared(b),!(S.distance>y||!c.intersectsSphere(d))&&(S.coverage=It(S,b,L)*(S.alpha??1)*ne((y-S.distance)/(y*.247)),S.coverage>.001&&f.push(S));d.radius=1.21}return f.sort((S,P)=>S.distance-P.distance)}}function Wn(e){for(const n of[-1,1]){const s=(r,l,a)=>[n*r,1.627+l,a],i=[s(.008,.013,.132),s(.034,.018,.13),s(.065,.014,.104),s(.061,-.012,.108),s(.053,-.02,.116),s(.028,-.021,.13),s(.015,-.015,.134),s(.008,.013,.132)];e.ribbon(ee,E,i.slice(0,3),[0,.0028,0],4),e.ribbon(4925497,E,i.slice(2,5),[n*.0017,0,.0014],4),e.ribbon(4925497,E,i.slice(4,7),[0,.00175,0],4),e.ribbon(ee,E,i.slice(6),[n*.002,0,7e-4],4),e.ribbon(ee,E,[i[2],s(.077,.009,.084),s(.089,.009,.023)],[0,.0024,0],4),e.patch(15848124,E,[s(.023,.012,.135),s(.037,.013,.131),s(.017,-.006,.135)],null,1,5,.21)}e.ribbon(ee,E,[[-.011,1.631,.135],[0,1.635,.137],[.011,1.631,.135]],[0,.0022,0],4)}function Fe(e,o){const t=o==="swept",n=o==="fade",s=e.near?o==="part"?12:18:8,i=[[1.556,.076,.077,.018,0,.61],[1.578,.088,.107,.011,0,.72],[1.616,.093,.113,.013,0,.91],[1.662,.095,.116,.016,0,.83],[1.709,.092,.112,.016,0,.99],[1.75,.067,.085,.016,-.004,1.19],[1.769,.027,.026,.018,-.006,1.22]];if(n&&(i[4]=[1.727,.094,.109,.015],i[5]=[1.759,.079,.089,.013,0,1.2],i[6]=[1.767,.064,.074,.017,0,1.08],i.push([1.776,.039,.045,.015,0,1.17],[1.779,.009,.012,.017,0,1.13])),e.loft(ce,E,s,i,{bottom:!1,tile:"hair",shape(r,l,a,c,h){const d=Math.max(0,c);l<3?(r.y+=[.121,.102,.076][l]*d**.47+[.041,.025,.013][l]*a*a+.006*a+.003*Math.cos(6*h+l),r.z+=[.027,.017,.012][l]*d):l===3&&(r.y+=.044*d,r.z+=.009*d),l>3&&n&&(r.y+=.0037*Math.sin(7*h+l*.48)+.006*c-.003*a,r.shade*=.94+.119*Math.cos(5*h+l*1.17)),r.shade*=.97+.14*Math.cos(8*h+l)}}),!(!e.near||!t)){e.loft(ce,E,14,[[1.694,.068,.047,.071,-.005,.71],[1.721,.092,.082,.063,.002],[1.761,.087,.102,.038,.014,1.22],[1.792,.047,.062,.024,.035,1.39],[1.8,.018,.022,.019,.04,1.23]],{tile:"hair",shape(r,l,a,c){r.y-=a*.017+(1-c)*.019,l===0&&(r.y-=.021*Math.max(-a,0))}});for(const r of[-1,1])e.patch(ce,E,[[.076*r,1.695,.076],[.083*r,1.629,.066],[.091*r,1.689,.042]]),e.patch(10844514,E,[[.08*r,1.697,.071],[.087*r,1.651,.06],[.086*r,1.69,.061]],null,.68)}}function Kt(e,o){e.loft(ce,E,e.near?18:8,[[1.55,.078,.076,.021,0,.61],[1.575,.091,.109,.015,0,.89],[1.619,.092,.111,.015],[1.646,.087,.105,.014,0,.71]],{top:!1,tile:"hair",shape(t,n,s,i,r){const l=o==="felt"?1.648+.019*i-.018*s:o==="cap"?1.639+.026*i+.008*s:1.64+.024*i+.007*s,a=.057*(1-Math.max(0,i))+.004*Math.sin(r*7);t.y=l+[-a,-a*.63,.002,.039][n],t.shade*=1+.18*Math.cos(7*r+n)}})}function re(e,o,t=ce,n=7){if(e.near){const l=[];for(let a=0;a<o.length-1;a++){const c=o[Math.max(0,a-1)],h=o[a],d=o[a+1],f=o[Math.min(a+2,o.length-1)];l.push(h,Array.from({length:5},(m,u)=>(9*((h[u]??h[3])+(d[u]??d[3]))-(c[u]??c[3])-(f[u]??f[3]))/16))}o=l.concat([o.at(-1)]),n=Math.min(n,8)}const s=o.map(([l,a,c])=>new qe(l,a,c)),i=new qe(0,1.641,.017),r=s.map((l,a)=>{const c=new qe().subVectors(s[Math.min(a+1,s.length-1)],s[Math.max(0,a-1)]).normalize(),h=new qe().crossVectors(c,new qe().subVectors(l,i)).normalize(),d=new qe().crossVectors(h,c);return{side:h,out:d}});e.loft(t,E,e.near?n:4,s.map((l,a)=>[a,1]),{top:!1,bottom:!1,tile:t===ce?"hair":"knitBand",shape(l,a,c,h,d){const{side:f,out:m}=r[a],[,,,u,y=u]=o[a];l.copy(s[a]).addScaledVector(f,u*c).addScaledVector(m,y*h),l.shade=.912+.176*h+.094*Math.cos(d*4+a*.62)}})}function Zn(e,o,t,n,s=1){for(let i=0;i<3;i++){const r=t+i*.011;e.ribbon(X,E,[[o,r,n],[o-s*.014,r+.003,n-.028],[o-s*.022,r+.008,n-.041]],[0,.0017,.0012],5)}}function Nn(e,o){const t=o.style;if(t==="professor"){if(Fe(e,t),!e.near)return;re(e,[[-.091,1.64,.053,.006],[-.087,1.687,.073,.018],[-.066,1.722,.083,.032,.024],[-.016,1.751,.064,.048,.031],[.039,1.756,.03,.048,.022],[.081,1.721,-.004,.024,.014],[.09,1.684,-.016,.006]]),re(e,[[.091,1.662,.059,.004],[.081,1.713,.069,.022,.012],[.056,1.733,.084,.029,.021],[.019,1.726,.111,.014,.009],[-.006,1.701,.134,.001]]);return}if(t==="crest"){Fe(e,t),re(e,[[.087,1.651,.065,.006],[.074,1.708,.093,.029,.015],[.026,1.755,.092,.062,.039],[-.039,1.765,.063,.072,.035],[-.076,1.73,.024,.04,.027],[-.09,1.671,-.003,.007]],ce,10),e.near&&re(e,[[.069,1.735,.063,.006],[.043,1.732,.111,.026],[-.017,1.722,.133,.017,.014],[-.039,1.703,.138,.013,.007],[-.03,1.679,.137,.001]]);return}if(t==="roll"){if(Fe(e,t),re(e,[[-.087,1.632,.052,.008],[-.085,1.704,.073,.029,.023],[-.054,1.741,.082,.052,.036],[-.006,1.737,.101,.051,.037],[.038,1.713,.111,.042,.031],[.082,1.724,.081,.043,.046],[.085,1.761,.014,.048,.055],[.042,1.786,-.043,.054,.051],[-.024,1.763,-.051,.048,.034],[-.056,1.73,-.022,.018]],ce,10),re(e,[[.088,1.67,.028,.012],[.093,1.658,-.038,.026,.031],[.062,1.615,-.078,.043,.045],[.006,1.588,-.091,.057,.049],[-.054,1.596,-.083,.053,.047],[-.085,1.631,-.051,.041,.026],[-.088,1.684,-.024,.031,.021],[-.082,1.709,.003,.011]],ce,10),!e.near)return;re(e,[[.084,1.677,.039,.013],[.091,1.697,-.026,.046,.026],[.061,1.662,-.093,.04,.024],[-.011,1.642,-.109,.041,.025],[-.08,1.664,-.067,.034,.028],[-.098,1.697,-.019,.038,.028],[-.098,1.689,.051,.026,.022],[-.082,1.644,.069,.012,.012],[-.09,1.612,.059,.002]]),re(e,[[.086,1.746,.078,.013],[.085,1.696,.096,.02,.014],[.09,1.656,.082,.014,.013],[.087,1.636,.061,.011,.01],[.092,1.625,.049,.001]]),Zn(e,.101,1.624,-.074);return}Fe(e,t),re(e,[[-.086,1.677,.023,.009],[-.091,1.666,-.043,.026,.021],[-.057,1.618,-.095,.037,.042],[.015,1.605,-.108,.056,.052],[.071,1.612,-.085,.044,.038],[.096,1.643,-.037,.033,.026],[.086,1.691,.011,.009]],ce,10),e.near&&(re(e,[[.074,1.62,-.086,.004],[.044,1.651,-.104,.036,.028],[-.024,1.644,-.107,.032,.036],[-.057,1.614,-.115,.026,.021],[-.041,1.58,-.144,.003]]),e.ribbon(13997651,E,[[-.107,1.577,-.091],[.007,1.636,-.12],[.092,1.71,-.076]],[.0022,-.002,.0023],5),e.oval(X,E,.095,1.713,-.074,.009,.009,.009,7,3,{kind:5}))}function Gn(e){if(Kt(e,"beanie"),e.near&&re(e,[[-.083,1.638,.067,.005],[-.056,1.674,.108,.023,.014],[.007,1.677,.124,.019,.014],[.074,1.662,.085,.022,.017],[.089,1.628,.064,.003]]),re(e,[[.085,1.661,.049,.01],[.097,1.624,-.014,.033,.021],[.066,1.568,-.062,.041,.032],[.007,1.561,-.081,.044,.031],[-.067,1.576,-.064,.043,.036],[-.09,1.607,-.006,.037,.029],[-.089,1.644,.046,.011]],ce,9),e.near){re(e,[[-.017,1.643,-.068,.017],[-.06,1.656,-.081,.038,.024],[-.102,1.623,-.078,.032,.041],[-.104,1.573,-.077,.03,.039],[-.074,1.554,-.081,.03,.023],[-.046,1.58,-.088,.018,.01],[-.048,1.594,-.091,.002]]);for(const n of[-1,1])re(e,[[.051*n,1.696,.081,.019],[.079*n,1.664,.08,.024,.016],[.087*n,1.622,.069,.011,.009],[.083*n,1.604,.057,.002]])}function o(n,s,i,r){n.y+=.041*r-.026*i}if(e.loft(q,E,e.near?20:8,[[1.639,.099,.113,.018,0,.72],[1.661,.108,.126,.016,0,.97],[1.697,.133,.149,.007,.019,1.08],[1.735,.138,.148,-.002,.032,1.17],[1.77,.102,.108,-.011,.03,1.08],[1.792,.056,.061,-.018,.028,1.19],[1.795,.013,.017,-.015,.022]],{tile:"knitBand",bottom:!1,shape(n,s,i,r,l){s<3?o(n,s,i,r):n.y+=(.041*r-.026*i)*(6-s)/4+.004*Math.sin(5*l+s),n.shade*=1+.067*Math.sin(4*l+s)}}),!e.near)return;e.loft(ee,E,18,[[1.636,.099,.117,.018,0,.68],[1.65,.107,.126,.017]],{top:!1,bottom:!1,shape:o}),e.oval(q,E,.022,1.805,-.021,.008,.018,.008,7,3),e.oval(X,E,-.11,1.697,-.022,.012,.016,.016,7,3,{kind:5});const t=[-.113,1.696,-.022];for(let n=0;n<3;n++){const s=[-.119,1.741+.019*n,-.114+n*.026];e.patch(oe,E,[t,[-.123,1.73+.009*n,-.073+n*.013],s],null,.97,5),e.ribbon(X,E,[t,s],[0,.0013,.0012],5)}}function $n(e,o){Fe(e,"kerchief");const t=o.coat==="mac",n=t?oe:q,s=t?1:-1;if(e.loft(n,E,e.near?16:8,[[1.629,.097,.117,.014,0,.74],[1.656,.103,.129,.011],[1.702,.111,.127,-.001,0,1.09],[1.753,.097,.118,-.008],[1.783,.063,.071,-.024,s*.013,1.23],[1.794,.024,.029,-.027,s*.012]],{bottom:!1,tile:t?"knitBand":"quilt",shape(i,r,l,a){r<4&&(i.y+=(.049-.009*r)*a+.016*l*s),i.x+=s*.005*a}}),!!e.near){e.oval(n,E,s*.058,1.633,-.093,.037,.033,.039,8,4);for(const i of[-1,1])re(e,[[s*.063,1.639,-.092,.021,.012],[s*(.061+.033*i),1.584,-.097,.037,.009],[s*(.058+.039*i),1.541,-.111,.023,.011],[s*(.067+.041*i),1.481-.029*i,-.097,.002,.002]],n,6);e.ribbon(q,E,[[-.078,1.665-.013*s,.092],[-.046,1.684-.01*s,.134],[0,1.685,.143],[.047,1.681+.01*s,.128],[.078,1.664+.013*s,.091]],[0,.003,.001])}}function _n(e,o){Kt(e,"cap");const t=o.finish==="vest"?q:K;e.loft(t,E,e.near?18:8,[[1.643,.099,.114,.015,0,.72],[1.65,.113,.155,.031],[1.699,.122,.147,.019,0,1.13],[1.743,.094,.105,-.01,0,1.16],[1.762,.04,.044,-.031]],{bottom:!1,tile:"knitBand",shape(n,s,i,r){n.y+=.014*i+r*(s<2?.023:-.011)}}),e.near&&(e.loft(ve,E,16,[[1.648,.093,.07,.122,0,.67],[1.656,.096,.074,.122]],{shape(n,s,i,r){n.y+=.012*i+.022*(1-r*.5)}}),e.oval(q,E,0,1.766,-.027,.012,.009,.014,6,3))}function Xn(e,o){const t=o==="watch",n=o==="pompom",s=n?K:q;if(e.loft(s,E,e.near?16:8,[[1.643,.095,.109,.019,0,.72],[1.684,.106,.126,.014],[1.764,.101,.11,-.005,-.005],[1.803,.079,.084,-.028,-.017,1.12],[1.82,.047,.05,-.061,-.024,.94],[1.821,.018,.03,-.08,-.037]],{tile:"knitBand",shape(r,l,a,c){r.y+=.007*a+(l<2?.022*c:.009*c),t&&l>1&&(r.y-=.017*(l-1),r.z+=.015*(l-1),r.x+=.007*(l-1))}}),!e.near||(e.loft(q,E,18,[[1.64,.096,.114,.016,0,.68],[1.644,.106,.125,.014],[1.687,.112,.128,.015],[1.694,.103,.121,.014,0,1.13]],{tile:"knitBand",top:!1,bottom:!1,shape(r,l,a,c){r.y+=.007*a+.024*c}}),t))return;const i=n?.046:.031;e.oval(K,E,-.031,1.822,-.071,i,i,i,8,4,{tile:"knitBand",shape(r,l,a,c,h){r.y+=.004*Math.sin(5*h+l)}}),e.patch(16767658,E,[[-.055,1.673,.128],[-.024,1.674,.141],[-.024,1.702,.141],[-.055,1.701,.128]]),e.patch(ee,E,[[-.052,1.683,.131],[-.036,1.696,.139],[-.029,1.68,.141]])}function Yn(e,o){const t=o.finish==="deck",n=o.coat==="apron";e.loft(K,E,e.near?16:8,[[1.639,.099,.119,.018,0,.71],[1.706,.099,.119,.018],[1.762,.079,.096,.016],[1.789,.036,.042,.021,0,1.16]],{bottom:!1,shape(r,l,a,c){r.y+=(l<2?.026:.012)*c+.008*a,l>0&&t&&(r.z+=.021*c,r.x+=.018*a,r.y+=.014*c),l>0&&n&&(r.z+=.014*c,r.x+=.023*a)}});const s=e.near?13:4;function i(r,l){const a=(r/s-.5)*2.2;return[.099*Math.sin(a)*(1+.25*l),1.668-.016*Math.abs(Math.sin(a))-.012*l,.021+(.111+(t?.051:.075)*l)*Math.cos(a)]}for(let r=0;r<s;r++)if(e.patch(K,E,[i(r,1),i(r+1,1),i(r+1,0),i(r,0)]),e.near){const l=i(r,1),a=i(r+1,1);e.patch(q,E,[[l[0],l[1]-.006,l[2]],[a[0],a[1]-.006,a[2]],a,l])}if(e.near){if(t||n){e.loft(t?ve:oe,E,18,[[1.643,.106,.124,.017,0,.78],[1.676,.117,.136,.017]],{top:!1,bottom:!1,shape(r,l,a,c){r.y+=.026*c+.008*a}}),e.oval(X,E,0,1.689,.154,.014,.014,.006,6,3,{kind:5});return}e.oval(q,E,0,1.794,.022,.014,.01,.015,6,3),e.patch(oe,E,[[0,1.685,.14],[.022,1.709,.137],[0,1.728,.139],[-.022,1.709,.137]]),e.patch(q,E,[[-.009,1.709,.142],[.007,1.699,.144],[.013,1.712,.142]])}}function Kn(e,o){const t=o.finish==="slim",n=e.near?20:8;function s(i,r,l,a){i.x+=.015*(i.y-1.66)*5-.009*a,i.y+=t?-.009*a+.022*l:.019*a-.018*l}e.loft(K,E,n,[[1.648,.093,.112,.017,0,.61],[1.687,.104,.123,.017],[1.764,.096,.114,.007],[1.791,.084,.092,0,0,1.14],[1.779,.047,.06,.004,0,.71]],{bottom:!1,shape:s}),e.loft(K,E,n,[[1.648,.143,.17,.019,0,.71],[1.657,.149,.176,.019],[1.66,.098,.122,.017]],{top:!1,shape(i,r,l,a){s(i,r,l,a),t&&r<2?(i.x*=.868,i.z*=.886,i.y+=.019):i.y+=r===2?0:.019*l*l-.021*Math.max(0,a)}}),e.near&&(e.loft(q,E,n,[[1.665,.104,.127,.017,0,.81],[1.693,.107,.127,.017]],{bottom:!1,top:!1,shape:s}),e.patch(X,E,[[-.077,1.698,.112],[-.053,1.698,.133],[-.053,1.718,.129],[-.079,1.712,.11]]))}function Jn(e,o){const t=o.style==="wave",n=o.style==="shag";e.near&&(t||n)&&Fe(e,"part");const s=e.near?28:8,i=n?-.083:t?o.finish==="sash"?.094:.052:0;if(e.loft(ce,E,s,[[1.499-i,.112,.111,-.012,-.011,.72],[1.547-i,.128,.128,-.002,-.008,.86],[1.644,.115,.128,.005,-.003,.9],[1.719,.101,.121,.009,-.001,1.19],[1.773,.069,.081,.011,.008,1.29],[1.787,.012,.017,.02,.008,1.23]],{tile:"hair",bottom:!1,shape(r,l,a,c,h){const d=me((c-.26+a*.15)*2.27);l<3?(r.y+=(1.671-r.y)*d+.016*a+.009*Math.sin(4*h),r.x+=a*.007*Math.cos(l*1.5+h*5),r.z+=.023*d-.028*Math.max(0,-c)):r.y+=a*.009,n&&l<3&&(r.x+=.017*a,r.z-=.013*c,r.y+=.021*Math.cos(5*h)),t&&l<2&&(r.x+=.015*Math.sin(h*2+l)+.018*a,r.y+=.028*a+.012*Math.sin(4*h+l)),r.shade*=.91+.21*Math.sin(h*9+.5*l)}}),!!e.near){if(n||t){const r=t?-1:1;re(e,[[-.082*r,1.629,.052,.005],[-.071*r,1.673,.092,.026,.012],[-.023*r,1.689,.118,.028,.019],[.021*r,1.713,.116,.029,.018],[.062*r,1.72,.078,.009]]),re(e,[[.081*r,1.664,.062,.004],[.069*r,1.723,.088,.024,.015],[.011*r,1.753,.085,.042,.021],[-.049*r,1.71,.119,.031,.019],[-.089*r,1.66,.091,.019,.012],[-.104*r,1.626,.058,.003]])}for(const r of[-1,1])e.loft(ce,E,7,[[1.49-i+.021*r,.004,.005,.068,r*.079,.74],[1.535-i+.021*r,.017,.023,.072,r*.096],[1.617,.019,.038,.078,r*.088,.83],[1.664,.021,.034,.088,r*.075,1.08],[1.703,.029,.031,.102,r*.061,1.12],[1.755,.031,.035,.075,.012+r*.026,1.24]],{tile:"hair",bottom:!1,top:!1})}}function es(e,o){const t=o.style,n=t==="ringlets",s=t==="cloud",i=t==="knots",r=i?1.803:s?1.737:n?1.652:o.finish==="mountain"?1.728:1.681,l=i?-.042:s?-.04:n?-.034:-.118,a=i?-.023:0,c=n?.128:s?.159:i?.107:.076;if(e.oval(ce,E,a,r,l,c,c*(s?1.02:.86),c,e.near?16:8,e.near?7:4,{tile:"hair",shape(d,f,m,u,y){s&&(d.y+=Math.max(0,u)*.031),d.x+=.007*Math.sin(3*y+f),d.z+=.007*Math.cos(6*y+f),d.shade*=1.03+.31*Math.sin(y*6+2*f)}}),!e.near)return;const h=s?18:n?16:10;for(let d=0;d<h;d++){const f=2*Ae*d/h,m=Math.sin(f),u=Math.cos(f),y=c*(.29+.083*Math.sin(d*12.9));e.oval(ce,E,a+m*c*.82,r+Math.sin(d*4.271)*c*.29+(s?.035*u:n?.05*u:0),l+u*c*.81,y,y*1.3,y,6,3,{tile:"hair"})}!s&&!n&&e.ribbon(q,E,[[-.081,1.707,-.064],[-.012,1.741,-.107],[.062,1.721,-.06]],[0,.008,.006])}function ts(e,o,t){const n=e.near;e.loft(le,a=>Qe(Z,E,(a-1.495)/.055),n?10:6,[[1.412,.068,.069,0,0,.68],[1.509,.053,.06,.01,0,.79],[1.586,.054,.06,.025,0,.55]],{top:!1,bottom:!1});const s=o.head;e.origin={x:0,y:1.55*(1-s),z:0,sx:s,sy:s,sz:s};const i=(o.lip?.92:1.09)*(t%3?.99:.94),r=[[1.51,.026*i,.029,.063,0,.61],[1.522,.047*i,.056,.048,0,.82],[1.554,.064*i,.079,.033],[1.586,.076,.096,.017],[1.599,.08,.098,.017],[1.615,.082,.097,.016],[1.641,.083,.099,.015],[1.649,.084,.103,.016],[1.684,.084,.102,.016],[1.719,.078,.088,.014],[1.743,.059,.072,.013],[1.758,.023,.032,.014]];if(n&&r.splice(3,0,[1.5605,.068*i,.084,.029],[1.5636,.069*i,.086,.028]),e.loft(16777215,E,n?24:8,n?r:[r[0],r[2],r[5],r[8],r[11]],{tile:t,kind:11,glow:.06,uv:(a,c)=>Y0(t,me((c-.5)*2+.5),me((a.y-1.506)/.27)),shape(a,c,h,d){if(n){if(c===3||c===4){a.z+=.007*Math.max(0,d);return}c>4&&(c-=2),Math.abs(h)<.02&&d>0?(a.z+=[0,0,.005,.028,.022,.012,.009,.004,0,0,0,0][c],c===3&&(a.y+=.004)):d>.7&&(a.z+=c===5||c===6?-.001:.006,c===3&&d>.95&&(a.x*=.71)),c===2&&o.beard&&(a.y-=.004)}}}),n){for(const a of[-1,1])if(e.oval(le,E,a*.081,1.608,.014,.016,.032,.023,7,4),e.patch(7944006,E,[[a*.093,1.589,.018],[a*.098,1.617,.012],[a*.089,1.629,.028]]),o.hoops){const c=[];for(let h=0;h<=10;h++){const d=h*Ae/5;c.push([a*(.092+.018*Math.sin(d)),1.556+.027*Math.cos(d),.02-.008*Math.sin(d)])}for(let h=1;h<c.length;h++){const d=Math.cos((h-.5)*Ae/5),f=Math.sin((h-.5)*Ae/5);e.ribbon(X,E,[c[h-1],c[h]],[a*f*.0025,d*.0025,0],5)}}}const l=o.style;if(l==="wave"||l==="bob"||l==="shag")Jn(e,o);else if(l==="roll"||l==="professor"||l==="chignon"||l==="crest")Nn(e,o);else if(l==="beret")Gn(e);else if(l==="kerchief")$n(e,o);else if(l==="flat")_n(e,o);else{const a=l==="beanie"||l==="watch"||l==="pompom";l==="cap"||l==="felt"||a?Kt(e,l):Fe(e,l),l==="cap"&&Yn(e,o),l==="felt"&&Kn(e,o),a&&Xn(e,l),(l==="cloud"||l==="knots"||l==="bun"||l==="ringlets")&&es(e,o)}if(o.coat==="track"&&(e.loft(q,E,n?18:8,[[1.644,.094,.113,.019,0,.81],[1.676,.101,.123,.019,0,1.16]],{tile:"knitBand",bottom:!1,top:!1,shape(a,c,h,d){a.y+=.026*d-.008*h}}),n))for(const a of[-1,1])e.oval(15982277,E,a*.094,1.608,.028,.012,.014,.014,7,3,{kind:4}),e.oval(ee,E,a*.104,1.609,.029,.003,.007,.007,5,2,{kind:4});n&&o.specs&&Wn(e),e.origin=null}const os=14981714,je=8667195,Ne=4662838;function ns(e){const o=e.near?18:8,t=[[-.255,0],[-.249,.068],[-.225,.123],[-.193,.154],[-.154,.172],[-.117,.176],[-.077,.17],[-.043,.155],[-.009,.132],[.018,.111],[.053,.102],[.082,.106],[.123,.127],[.157,.133],[.194,.121],[.222,.097],[.241,.063],[.251,.036],[.253,0]],n=(l,a,c,h)=>{const[d,f]=t[Math.round(18*l/o)];return[c*d,c*a*f,h]};for(const l of[-1,1])for(let a=0;a<o;a++){let d=function(f,m,u,y,w){e.patch(f,F,[c(m,u),h(m,u),h(y,w),c(y,w)])};const c=(f,m)=>n(a,l,f,m),h=(f,m)=>n(a+1,l,f,m);e.patch(os,F,[c(.966,.054),h(.966,.054),[0,0,.054]]),e.patch(je,F,[c(.971,-.048),[0,0,-.048],h(.971,-.048)]),e.near?(d(pe,.966,.054,.983,.054),d(ee,.983,.054,1,.048),d(je,1,.048,1,-.041),d(Ne,1,-.041,.971,-.048)):d(je,.966,.054,.971,-.048)}function s(l,a,c,h,d,f){e.patch(l,F,[[a,-h,d],[c,-h,d],[c,h,d],[a,h,d]],null,1,f)}function i(l,a,c,h,d,f){const m=u=>[l+c*Math.sin(St*u/f),a+c*Math.cos(St*u/f),h];for(let u=0;u<f;u++)e.patch(d,F,[[l,a,h],m(u),m(u+1)])}if(i(.024,0,.062,.055,ee,e.near?20:8),s(Ne,.104,.676,.032,.061),s(je,.676,.796,.039,.057),!e.near)return;for(const l of[-1,1])for(let a=0;a<12;a++){const c=l*(.071+.007*a),h=-.218+.005*a+.004*Math.sin(a*3.84),d=a<4?.184-.004*a:-.033+.022*Math.cos(a*2.11);e.patch(a%3?15708257:13401416,F,[[h,c,.0546],[d,c+.001,.0546],[h+.021,c+l*(.002+a%2*.001),.0546]],null,.906+.114*Math.sin(a*6.109))}for(let l=0;l<20;l++){let c=function(h,d){return[.024+d*Math.sin(a+h),d*Math.cos(a+h),.0557]};const a=l*St/20;e.patch(l%2?je:pe,F,[c(-.153,.062),c(.153,.062),c(0,.073)])}i(.024,0,.058,.056,X,20),i(.024,0,.052,.057,Ne,20),i(.024,0,.048,.058,ee,20),s(Ne,-.126,-.09,.073,.057),s(pe,-.106,-.097,.037,.059);for(const l of[-1,1]){const a=l*.032;e.patch(je,F,[[.212,a,.061],[.674,a,.061],[.674,a,.029],[.233,a,-.023]]),e.patch(Ne,F,[[.676,a,.057],[.796,l*.039,.057],[.796,l*.038,.035],[.676,a,.031]])}s(je,.252,.674,.032,.027);for(let l=0;l<14;l++){const a=.133+l*.023+.00122*l*l;s(l===13?pe:X,a,a+.002,.032,.063,5),l%3===1&&i(a-.014,.009,.003,.064,pe,6)}for(let l=0;l<6;l++){const a=(l-2.5)*.008;e.ribbon(l<3?16302995:pe,F,[[-.099,a,.067],[.668,a*.79,.066]],[0,64e-5,0],5),i(-.117,a,.00296,.058,pe,5);const c=l<3?-1:1,h=.697+l%3*.036;e.patch(X,F,[[h-.009,c*.036,.049],[h+.009,c*.036,.049],[h+.011,c*.056,.049],[h-.011,c*.056,.049]],null,1,5)}const r=[[-.062,-.073],[-.033,-.061],[.023,-.079],[.072,-.061],[.099,-.039],[.16,-.086],[.146,-.117],[.084,-.11],[.012,-.094],[-.038,-.104]];for(let l=0;l<r.length;l++){const a=r[l],c=r[(l+1)%r.length];e.patch(l%2?je:7680823,F,[[.072,-.091,.0555],[...a,.0555],[...c,.0555]]),e.ribbon(l%2?12808518:Ne,F,[[...a,.0562],[...c,.0562]],[.001,.001,0])}for(let l=0;l<4;l++){const a=.017*l+.063;e.patch(13932131,F,[[a,-.091,.056],[a+.016,-.075,.056],[a+.004,-.094,.056]],null,.88)}e.ribbon(Ce,Z,[[.129,1.174,.205],[.139,1.366,.17],[.148,1.445,.088],[.111,1.471,-.037],[.081,1.41,-.128],[-.126,1.195,-.153],[-.216,1.105,-.062],[-.319,1.013,.088],[-.378,.977,.172]],[.018,0,0])}function ss(e,o,t,n){const s=t*o.shoulder,i=Ke(t)+2,r=Ze,l=o.coat!=="track";if(e.loft(le,i,e.near?8:5,[[r-.112,.025,.031,.007,s-t*.009,.67],[r-.093,.028,.041,.001,s-t*.003,.84],[r-.055,.027,.045,.002,s],[r+.029,.027,.034,0,s,.66]]),!!e.near){e.oval(le,i,s-t*.026,r-.056,.032,.017,.041,.019,6,3);for(let a=0;a<4;a++){const c=(a-1.5)*.019,h=l?n?.04:.056-.015*Math.abs(1.4-a):.014;e.loft(le,i,5,[[r-.101-h,.008,.008,c+.007,s-t*(l?n?.044:.032:.052),.73],[r-.097-h*.5,.013,.011,c+.005,s-t*.016],[r-.089,.012,.011,c,s,.95]],{top:!1})}}}function as(e,o,t){const n=Ke(t)+2,s=t*o.shoulder,i=Ze;if(e.loft(le,n,e.near?8:5,[[i-.098,.029,.022,-.006,s+.019*t,.79],[i-.066,.042,.026,-.002,s+.016*t],[i-.034,.039,.024,0,s+.01*t],[i+.019,.026,.027,0,s,.77]]),!!e.near){e.oval(le,n,s+.014*t,i-.094,-.016,.034,.017,.017,7,4,{shape(r,l,a,c){r.y-=a*t*.009,r.z-=a*t*.005}});for(let r=0;r<4;r++){const l=i-.045-.015*r;e.oval(le,n,s+.045*t,l,-.009,.034,.01,.015,7,4,{shape(a,c,h,d){a.z-=h*t*.024,a.y+=h*t*.003,a.shade*=1+.19*d}})}}}function is(e,o){const t=Ke(1)+2,n=o.shoulder,s=Ze;if(e.loft(le,t,e.near?8:5,[[s-.013,.023,.028,.004,n,.81],[s+.017,.031,.026,-.012,n],[s+.048,.046,.019,-.02,n]]),!!e.near){e.oval(le,t,n-.017,s+.077,-.022,.017,.047,.016,7,4);for(let i=0;i<4;i++){const r=s+.098-.006*i,l=n+(i-1.5)*.021;e.loft(le,t,6,[[s+.021,.011,.014,.008,l,.77],[s+.036,.013,.016,.039,l+.004],[r-.014,.012,.013,.057,l+.001],[r,.009,.009,.043,l-.012]])}}}function rs(e,o,t){const n=Ke(t)+2,s=t*o.shoulder,i=Ze;e.loft(le,n,e.near?8:5,[[i-.032,.022,.055,.039,s,.72],[i-.012,.027,.072,.047,s],[i+.021,.026,.075,.048,s],[i+.046,.015,.046,.061,s]]);const r=o.prop==="coffee",l=s-.049*t;if(r&&(e.near&&e.oval(le,n,s,i,.007,.031,.036,.034,7,3),e.loft(pe,n,e.near?12:7,[[i-.048,.036,.036,.092,l,.69],[i+.088,.049,.049,.092,l]],{top:!1}),e.loft(ee,n,e.near?12:7,[[i+.082,.052,.052,.092,l],[i+.096,.053,.053,.092,l],[i+.104,.046,.046,.092,l]],{bottom:!1}),e.near&&(e.loft(q,n,12,[[i-.016,.042,.042,.092,l,.83],[i+.055,.048,.048,.092,l]],{top:!1,bottom:!1}),e.patch(oe,n,[[l,i+.005,.139],[l+.019,i+.019,.135],[l,i+.038,.141],[l-.019,i+.018,.135]]))),!e.near)return;e.oval(le,n,l+t*.022,i+.023,.037,.017,.029,.038,6,3);const a=r?.135:o.prop==="paper"?.097:.084;for(let c=0;c<4;c++){const h=c-1.5;e.oval(le,n,s-t*(.017-.002*h*h),i-.013+.016*c,a-(r?.014:.008),.034-.001*h*h,.01,.016,7,4,{shape(d,f,m,u){d.y+=.005*m*t,d.z-=t*m*.014}})}if(o.prop==="ticket")for(const c of[1,-1]){const h=l+c*.008,d=.093+c*.003,f=(m,u,y,w,z,k)=>{const T=(v,p)=>[h+v+p*.147*c,i+p,k+p*.18];e.patch(m,n,[T(u,y),T(u+w,y),T(u+w,y+z),T(u,y+z)])};f(c>0?15433301:pe,-.041,-.037,.082,.18,d),f(q,-.041,.119,.082,.022,d+.001);for(let m=0;m<3;m++)f(ee,-.033,.066+m*.012,.061-m*.008,.005,d+.001);f(ee,-.031,-.026,.067,.004,d+.001)}if(o.prop==="phone"){e.loft(ee,n,8,[[i-.037,.043,.012,.058,l],[i+.121,.044,.012,.109,l]],{kind:4});const c=l-.035,h=l+.035;e.patch(15728639,n,[[h,i-.021,.048],[c,i-.021,.048],[c,i+.108,.089],[h,i+.108,.089]],"phone",1,8,1.18),e.patch(q,n,[[c,i-.03,.075],[h,i-.03,.075],[h,i+.116,.125],[c,i+.116,.125]]),e.oval(ee,n,l-.021,i+.086,.119,.008,.008,.009,6,3)}}function ls(e,o,t){e.loft(14593136,F,e.near?9:5,[[t-.037,.043,.048,.061,o+.025,.73],[t+.127,.047,.056,.121,o+.063],[t+.217,.094,.096,.166,o+.091,1.18]],{bottom:!1,top:!1,shape(n,s,i,r,l){s===2&&(n.y+=.018*Math.sin(4*l)+.021*r)}});for(let n=0;n<6;n++){const s=4.61*n,i=Math.sin(s),r=Math.cos(s),l=o+.102+i*.066,a=t+.258+.034*Math.sin(n*7.16),c=.216+r*.059,h=[16289361,13712457,16038969,15483757,15877941,16771003][n];if(!e.near){e.patch(h,F,[[l-.037,a-.049,c-.046],[l+.023,a-.027,c-.028],[l+.038,a+.029,c+.024],[l-.039,a+.043,c]]);continue}e.ribbon(4281667,F,[[o+.054,t+.098,.103],[l,a,c]],[.005,0,.002]),e.patch(n%2?7244871:3366474,F,[[l-.037*i,a-.085,c-.051*r],[l-.013*r,a-.032,c+.023*i],[l+.063*i,a+.042,c+.061*r],[l+.024*r,a,c-.021*i]]);const d=(f,m,u)=>[l+Math.cos(f)*m,a+Math.sin(f)*m*.713+u,c+Math.sin(f)*m*.695-u];for(let f=0;f<7;f++){const m=f*.898,u=.043+.009*Math.sin(4.72*f+s);e.patch(h,F,[[l,a-.01,c],d(m-.646,.021,.003),d(m,u,.017),d(m+.62,.024,.004)])}e.oval(16764519,F,l,a+.01,c-.002,.015,.013,.016,5,3)}}function cs(e,o,t){const n=o.shoulder+.052,s=Ze-.107,i=t?.072:.091,r=t?.232:.177,l=t?s-.06:s-.175,a=t?l-.31:l-.36,c=t?Ce:pe;function h(d,f,m,u){d.x=n+Math.sign(m)*i*Math.abs(m)**.38,d.z=Math.sign(u)*r*Math.abs(u)**.38,t||(d.y+=.014*m-.012*u)}e.loft(c,F,e.near?12:8,[[a,i,r,0,n,.76],[l,i,r,0,n]],{shape:h,top:t});for(const d of[-1,1]){const f=t?.073:.096,m=n+d*i*.972;e.ribbon(Ce,F,[[m,l,f],[n+d*.01,s,.028],[n+d*.01,s,-.028],[m,l,-f]],[.002,0,.011])}if(o.flowers&&ls(e,n,l),!!e.near)if(t)for(const d of[-1,1]){const f=n+i*d;e.patch(ve,F,[[f,l-.131,-.183],[f,l-.131,.19],[f,l-.023,.19],[f,l-.023,-.183]],null,.82);for(const m of[-1,1]){const u=m*.112;e.patch(X,F,[[f+.006*d,l-.15,u-.017],[f+.006*d,l-.15,u+.017],[f+.006*d,l-.093,u+.017],[f+.006*d,l-.093,u-.017]],null,1,5)}}else{for(const d of[-1,1]){const f=n+d*(i+.004);e.patch(16777215,F,[[f,a+.068,.124],[f,a+.068,-.11],[f,l-.037,-.11],[f,l-.037,.124]],"canvas")}if(o.flowers)return;e.loft(Ce,F,8,[[l-.119,.053,.111,.037,n],[l+.054,.056,.092,.041,n]],{tile:"paper"}),e.patch(q,F,[[n-.059,l-.109,.148],[n-.056,l-.131,-.121],[n-.069,l+.097,-.152],[n-.057,l+.078,.093]])}}function fs(e,o){const t=o.shoulder+.052,n=Ze-.17;e.loft(Ce,F,e.near?12:6,[[n-.112,.054,.113,0,t,.61],[n-.102,.063,.14,0,t],[n+.025,.046,.124,0,t],[n+.033,.037,.117,0,t]],{shape(s,i,r,l){s.y+=.007*l}});for(const s of[-1,1]){if(e.ribbon(X,F,[[t,n+.032,.072*s],[t,n+.075,.028*s],[t,n+.076,0]],[.005,0,.003],5),!e.near)continue;const i=(r,l)=>[t+(.056-l*.128)*s,n+l,r];e.patch(q,F,[i(-.114,.021),i(0,-.062),i(.116,.024)]),e.patch(X,F,[i(-.018,-.041),i(.014,-.041),i(.014,-.021),i(-.018,-.021)],null,1,5)}}function hs(e){const o=Ze;for(const t of[-1,1]){const n=[0,o-.079,.094],s=[t*.193,o-.069,.067],i=[t*.201,o+.228,.199],r=[0,o+.256,.237];e.patch(16777215,F,[n,s,i,r],["paper",.5,t>0?1:0],.95,11),e.near&&(e.patch(pe,F,[[0,n[1]+.018,.092],[t*.187,s[1]+.003,.063],[t*.184,i[1]+.009,.183],[0,r[1]+.004,.219]],"paper",.92,11),e.patch(ee,F,[i,[t*.147,i[1]+.009,i[2]+.01],[t*.192,i[1]-.039,.186]],null,.91,11))}}function ds(e,o){const t=-.135*o.depth-.104;if(e.loft(Ce,Z,e.near?12:6,[[.997,.111,.061,t,0,.67],[1.037,.153,.089,t,0,.88],[1.297,.159,.111,t],[1.393,.139,.079,t+.007,0,1.18],[1.43,.08,.044,t+.023]],{shape(n,s,i,r){n.z+=s>2?.026:0,n.x+=i*.014*r*r}}),!!e.near){e.ribbon(ve,Z,[[-.041,1.421,t],[-.026,1.465,t+.008],[.024,1.465,t+.014],[.043,1.421,t]],[.009,.003,.001]);for(const n of[-1,1]){e.ribbon(ve,Z,[[n*.11,1.027,t-.067],[n*.137,1.082,t-.073],[n*.141,1.269,t-.077],[n*.117,1.367,t-.039]],[.006,0,.003]);const s=[[n*.141,1.104,-.231],[n*(.19*o.girth+.027),1.171,-.057],[n*(.18*o.girth+.014),1.204,.08],[n*(.155*o.girth+.011),1.272,.131*o.depth],[n*.129,1.338,.169*o.depth],[n*.128,1.389,.158*o.depth],[n*.116,1.439,.133*o.depth],[n*.113,1.46,.056],[n*.114,1.464,-.05],[n*.128,1.422,-.142*o.depth],[n*.084,1.382,t+.028]];e.ribbon(Ce,ue,s,[.023,0,0]);for(const i of[-1,1]){const r=s.slice(3,8).map(([l,a,c])=>[l+.019*i,a+.002,c+.002]);e.ribbon(ve,ue,r,[.00145,0,0])}e.patch(X,Z,[[n*.119,1.328,.168*o.depth],[n*.161,1.328,.168*o.depth],[n*.149,1.35,.174*o.depth],[n*.108,1.35,.174*o.depth]],null,1,4)}e.loft(q,Z,10,[[1.038,.111,.039,t-.069,0,.77],[1.068,.133,.053,t-.082],[1.222,.108,.055,t-.088]],{tile:"denim",shape(n,s,i,r){n.z-=r*.02}}),e.ribbon(ee,Z,[[-.096,1.22,t-.117],[0,1.234,t-.135],[.103,1.218,t-.117]],[0,.007,0]),e.patch(X,Z,[[.082,1.214,t-.127],[.096,1.215,t-.123],[.093,1.177,t-.132],[.081,1.179,t-.136]],null,1,4);for(let n=0;n<2;n++)for(let s=0;s<2;s++){const i=(r,l)=>[(1-r)*.073,[1.253,1.297,1.351][l],t-[.112,.116,.078][l]+.011*Math.abs(1-r)];e.patch(16777215,Z,[i(n,s),i(n+1,s),i(n+1,s+1),i(n,s+1)],["pack",n*.5,.5+n*.5,s*.45,.45+.55*s])}e.patch(pe,Z,[[.049,1.117,t-.132],[-.049,1.11,t-.132],[-.045,1.143,t-.132],[.047,1.148,t-.132]]),e.patch(ee,Z,[[.019,1.131,t-.134],[-.039,1.124,t-.134],[-.021,1.138,t-.134]]),e.oval(X,Z,-.071,1.201,t-.124,.014,.014,.012,7,3,{kind:5}),e.ribbon(ve,Z,[[.088,1.356,t-.074],[.024,1.401,t-.045],[-.067,1.388,t-.044],[-.091,1.37,t-.059]],[0,.008,.003])}}function ps(e,o){const t=o.prop,n=t==="tote"||t==="case"||t==="clutch",s=t==="coffee"?o.cupSide??1:t==="phone"||t==="ticket"?1:0;for(const i of[-1,1])t==="guitar"&&i>0?is(e,o):t==="pack"&&i===(o.hip>.09?1:-1)?as(e,o,i):t==="paper"||i===s?rs(e,o,i):ss(e,o,i,i===1&&n);t==="clutch"?fs(e,o):n&&cs(e,o,t==="case"),t==="guitar"&&ns(e),t==="pack"&&ds(e,o),t==="paper"&&hs(e)}const J1=e=>e.finish==="peacoat"?"coat":e.coat;function us(e,o,t){const n=kt(t),s=t*o.hip,i=o.pants==="wide",r=o.pants==="tucked",l=o.pants==="rolled",a=o.pants==="slim",c=r?.81:i?1.15:a?.77:1,h=c*(.68+.32*o.girth),d=r?.19:l?.201:i?.094:a?.157:.125,f=[[d,.073,.074,.006,s,.86],[d+.021,.075,.077,.004,s,1.06],[.235,.068,.074,0,s,.96],[.311,.072,.076,-.009,s],[.405,.078,.08,-.009,s,.98],[.492,.07,.072,.003,s,.86],[.515,.067,.074,0,s,.91],[.543,.077,.08,.008,s,1.07],[.608,.079,.083,.002,s,.94],[.773,.093,.104,0,s,1],[.905,.102,.12,-.005,s,.83],[.99,.105,.118,-.008,s*.96,.51],[1.044,.096,.104,0,s*.94,.61]];for(let z=0;z<f.length;z++){const k=z>8?Math.min(1.1,o.girth):h;f[z][1]*=k,f[z][2]*=k,a&&z<4&&(f[z][1]*=.84+z*.053,f[z][2]*=.84+z*.053),i&&z<6&&(f[z][1]+=.022*(6-z)/6,f[z][2]+=.016*(6-z)/6)}const m=J1(o),u=m==="wrap"||m==="mac"||o.finish==="evening";u?(f[9]=[.709,.069,.075,0,s,.87],f[10]=[.781,.052,.057,0,s,.58],f[11]=[.816,.041,.044,0,s,.52],f.length=12):m==="coat"?(f[10]=[.839,.073,.081,0,s,.77],f[11]=[.917,.049,.057,0,s,.56],f.length=12):(f[10][1]*=.87,f[10][2]*=.88,f[11][1]*=.72,f[11][2]*=.72,f[12][1]*=.69,f[12][2]*=.69);function y(z){return u&&z>.619?Qe(n,nt,(z-.619)*3.4):m==="coat"&&z>.779?Qe(n,nt,(z-.779)*4.38):z>.855?Qe(n,nt,(z-.855)/.144):Qe(n+1,n,(z-.459)/.146)}const w=e.loft($t,y,e.near?10:6,e.near?f:[f[0],f[3],f[7],f[9],f[11]],{tile:o.pants==="tailored"?"crease":"denim",top:!1,shape(z,k,T,v,p){z.shade*=.97+.089*T*t+.07*Math.cos(p*3),e.near&&((k===5||k===6)&&(z.y+=(k===5?.014:-.012)*T-.009*v),(k===1||k===2)&&(z.y+=(k===1?-.007:.011)*T+.008*t*v),k<7&&(z.x+=.004*Math.sin(k*3+p*4),z.z+=.006*Math.sin(k*2-p*4)))}});if(e.near&&a){let k=function(T,v){const p=w[T][z],g=w[T][z+1];return[p.x+(g.x-p.x)*v+t*.002,p.y+(g.y-p.y)*v,p.z+(g.z-p.z)*v]};const z=t>0?7:2;for(let T=1;T<10;T++)e.patch(T===4?pe:q,y,[k(T,.17),k(T,.71),k(T+1,.71),k(T+1,.17)]);e.loft(oe,n+1,9,[[.128,.048,.051,0,s,.83],[.152,.05,.053,0,s],[.206,.045,.05,0,s]],{top:!1,bottom:!1,tile:"knitBand"})}e.near&&l&&e.loft(oe,n+1,10,[[.174,.08*h,.083*h,0,s,.76],[.179,.081*h,.085*h,0,s],[.224,.078*h,.084*h,0,s],[.229,.073*h,.079*h,0,s,.58]],{bottom:!1,top:!1,shape(z,k,T,v){z.y+=.009*v*t}})}function ms(e,o,t){const n=kt(t),s=n+2,i=t*o.hip,r=o.pants==="tucked",l=o.pants==="tailored",a=r||l,c=e.near?12:6,h=r?.297:.176;function d(f,m,u,y){f.x+=.01*t*y+.005*t,f.y+=Math.max(0,y-.74)*.026,f.shade*=1+.075*u*t}if(e.near&&e.loft(K0,s,c,[[.003,.057,.137,.066,i,.69],[.009,.064,.142,.067,i,.91],[a?.027:.037,.064,.143,.067,i,1.12]],{top:!1,shape:d}),e.loft(o.pants==="slim"?q:ve,s,c,e.near?[[a?.024:.033,.064,.143,.067,i,.78],[.054,.064,.138,.065,i],[.079,.062,.127,.061,i,1.12],[.097,.057,.094,.032,i],[.132,.054,.07,.003,i],[.151,.055,.067,.002,i,.84]]:[[.003,.065,.14,.066,i,.83],[.078,.063,.124,.056,i],[.161,.052,.057,.002,i]],{top:!1,shape:d,tile:a?void 0:"laces"}),!!e.near){if(r||!a){const f=r?.066:.055;e.loft(ve,m=>Qe(s,n+1,(m-eo)/.081),10,[[.091,.051,.069,0,i,.88],[.129,.055,.07,0,i],[h-.017,f,f+.012,0,i],[h-.012,f+.006,f+.016,0,i,1.27],[h,f+.006,f+.015,0,i,.79]],{bottom:!1}),e.patch(r?X:oe,s,[[i+t*.064,.074,.081],[i+t*.057,.059,-.019],[i+t*.059,.113,-.009]])}for(let f=0;f<3;f++){const m=.126-f*.009,u=.078+f*.021;e.patch(a?2432813:pe,s,[[i-.021,m,u],[i+.031,m+.004,u-.003],[i+.031,m-.001,u+.005],[i-.019,m-.005,u+.008]])}}}function vs(e,o){const t=J1(o),n=o.finish,s=n==="peacoat",i=t==="quilt",r=t==="varsity",l=t==="track",a=t==="wrap"||t==="mac",c=t==="apron",h=t==="coat",d=n==="swing",f=n==="sailor",m=n==="evening",u=a||m,y=d||f,w=i?.038:h?.023:r?.021:a?.012:.002,z=o.girth,k=o.depth,T=s?.865:m?.716:d?.662:a?.698:f?.829:h?.837:n==="cropped"?.953:i?.893:c?.922:.938,v=w+.186*z,p=.135*k+.8*w,g=d?.066:m?.061:a?.041:f?.032:0,L=Math.max(v-.004,.205*z)+g,M=p+(u?.063:f?.036:.014),b=s?1.027:y?.956:u?.819:i?.998:h?.925:.986,x=[[T,L-.005,M-.002,-.011,0,.77],[T+.013,L+.001,M,-.009,0,.98],[u?.853:T+.049,u?v+g*.513:L-.006,u?p+.032:p+.022,-.01,0,1.04],[u?.946:T+.094,v+g*.27,p+.009,-.006,0,.97],[1.085,v*(.203+.797*b),.118*k+w,-.005,0,.89],[1.135,v*b,.114*k+w,-.001,0,.98],[1.215,.161*z+w,.12*k+w,.003,0,1],[1.319,.177*z+w,.138*k+w,.008],[1.375,.192*z+w,.13*k+w,.003],[1.414,o.shoulder+.011+w*.561,.11*k+w,.001,0,1.12],[1.452,o.shoulder*.815,.094*k+w,-.004,0,1.09],[1.487,.086,.074,.003,0,.96]];function S(A,Q){return A<.942?Qe(nt,kt(Q>0?1:-1),(.942-A)*Math.min(2.74,Math.abs(Q)*23.1)):ue(A)}function P(A,Q,C,H,O){const N=u||f,$=N?Math.max(0,1.05-A.y)*3.65:0,ae=Math.cos(5*O+.511*C+A.y*1.87)*Math.cos(3*O);A.y+=C*(N?.012:.007)+(.003+.008*$)*Math.sin(3*O+A.y*4),A.y+=$*(.014*H+.019*(n==="sash"?-C:0)),A.y-=.013*C*C*Math.max(0,1-Math.abs(1.427-A.y)*15),A.x+=.004*Math.sin(2*O+17*A.y)+$*C*.013*ae,A.z+=.004*Math.cos(5*O+13*A.y)+$*H*(.011+.017*ae),A.shade*=.972+.059*Math.sin(6*O+7*A.y)+.041*Math.sin(4*O+13*A.y)+.105*ae*$,r&&A.y>1.411&&(A.x*=.959)}const j=a||h?"mac":i?"quilt":r||l?"varsity":n==="cable"||n==="rib"?"knitBand":"knit",R=e.loft(K,S,e.near?16:8,e.near?x:[x[0],x[2],x[5],x[7],x[9],x[11]],{tile:j,shape:P,facing:e.near,bottom:!e.near||!u});if(!e.near)return;function I(A,Q,C=.004){const H=Math.floor(A),O=Math.floor(Q)+16,N=Q-Math.floor(Q),$=A-H,ae=R[H],be=R[Math.min(11,H+1)],J=(he,ke)=>he[O%16][ke]*(1-N)+he[(O+1)%16][ke]*N,G=he=>(1-$)*J(ae,he)+$*J(be,he),Me=(Q-8)*Math.PI/8,ge=[G("x")+C*Math.sin(Me),G("y"),G("z")+C*Math.cos(Me)],He=he=>he[O%16].normal.clone().lerp(he[(O+1)%16].normal,N);return ge.normal=He(ae).lerp(He(be),$).normalize(),ge}function B(A,Q,C=1){for(let H=1;H<Q.length;H++){const[O,N]=Q[H-1],[$,ae]=Q[H];e.patch(A,S,[O,N,ae,$],null,C)}}if(a&&n!=="cape"||h||n==="vest"||n==="elbow"){const A=m,Q=n==="vest"||n==="elbow";for(const C of[-1,1]){const H=(J,G,Me)=>I(J,8+G*C,Me),O=Q?oe:m?q:oe,N=[.04,.276,.58,.813,.751,1.06],$=A?[.06,.686,1.066,1.44,1.561,1.45]:Q?[.089,.396,.752,.951,1.003,1.42]:[.087,.676,1.134,1.44,1.294,1.381],ae=Q?q:K;if(B(O,N.map((J,G)=>[H(G+6,0,.006),H(G+6,J,.009)])),B(ae,N.map((J,G)=>[H(G+6,J,.021),H(G+6,(J+$[G])*.5,.025)]),1.23),B(ae,N.map((J,G)=>[H(G+6,(J+$[G])*.5,.025),H(G+6,$[G],.011)]),1.07),!Q&&!A&&(e.patch(K,ue,[H(8.373,.68,.029),H(8.895,1.788,.019),H(10.071,1.147,.031)],null,1.26),e.patch(ee,ue,[H(8.455,.66,.027),H(8.76,1.542,.019),H(8.526,.761,.031)],null,.73)),s){const J=(G,Me,ge)=>[[2.4,.56],[3,.44],[4,.15],[4.61,0]].map(([He,he])=>[H(He,G+he,ge),H(He,Me+he,ge)]);B(ee,J(1.54,1.71,.006),.85),B(K,J(1.71,2.02,.011),1.32)}const be=s||n==="double"||n==="trench"||m;if(!Q&&(be||C>0)){const J=s?.852:be?.681:.354;for(const G of[3,4,5,6]){if(s&&G===5||G===4&&a&&!d)continue;const[Me,ge,He]=H(G,J,.006),he=ke=>{const zt=ke*Math.PI/3;return[Me+.009*Math.cos(zt),ge+.009*Math.sin(zt),He-C*.002*Math.cos(zt)]};for(let ke=0;ke<6;ke++)e.patch(be?X:ve,S,[[Me,ge,He+.004],he(ke),he(ke+1)],null,ke<3?1.08:.69,5)}}}}if(u)for(let A=0;A<16;A++){const Q=C=>{const H=I(0,C,-.027);return H[1]+=.011,H};B(K,[[I(0,A,0),I(0,A+1,0)],[Q(A),Q(A+1)]],.64)}if(u||h){if(s||n==="trench"||f||d||n==="double")for(let Q=-3;Q<3;Q++){const C=O=>7+.212*Math.abs(O);B(f?q:K,[[I(C(Q),Q,.013),I(C(Q+1),Q+1,.013)],[I(8,Q,.016),I(8,Q+1,.016)],[I(9,Q,.011),I(9,Q+1,.011)],[I(10,Q,.009),I(10,Q+1,.009)]],f?.95:1.12),B(f?oe:K,[[I(C(Q)-.08,Q,.013),I(C(Q+1)-.08,Q+1,.013)],[I(C(Q),Q,.017),I(C(Q+1),Q+1,.017)]],f?1.08:.71)}if(m){for(const Q of[-1,1]){const C=(H,O,N)=>[0,.64,1.06,1.44,1.7].map(($,ae)=>[I(6+ae,($+H)*Q,N),I(6+ae,($+H+O)*Q,N)]);B(q,C(0,.33,.009),.96),B(oe,C(.33,.075,.011),.87)}e.patch(X,S,[I(5.35,0,.01),I(6,-.18,.014),I(6.28,0,.019),I(6,.18,.014)],null,1,5)}for(const Q of[-1,1]){const C=[];for(let H=0;H<=5;H++){const O=Q*(.052+.324*Math.max(0,3-H)/3);C.push([I(H,O,.006),I(H,O+.062,.006)])}B(K,C,Q>0?1.292:.67)}if(m||n==="sash"||f)for(let Q=0;Q<16;Q++)B(m?q:K,[[I(.45,Q),I(.45,Q+1)],[I(1,Q),I(1,Q+1)]],1.12)}if(n==="deck"||n==="mountain")for(let A=0;A<16;A++){const Q=C=>7.33+.515*Math.cos(C*Math.PI*.36);B(n==="deck"?q:oe,[[I(Q(A),A),I(Q(A+1),A+1)],[I(8,A),I(8,A+1)],[I(9,A),I(9,A+1)],[I(10,A),I(10,A+1)]],n==="deck"?1:.69)}if(l){const A=(Q,C,H)=>{const O=R[Q][C],N=R[Q+1][C];return[O.x+(N.x-O.x)*H,O.y+(N.y-O.y)*H,O.z+(N.z-O.z)*H+.004]};for(const Q of[-1,1]){const C=(H,O)=>A(6+H,8+H*Q,O);for(let H=0;H<3;H++)e.patch(q,ue,[C(H,.15),C(H+1,.15),C(H+1,.78),C(H,.78)]),e.patch(oe,ue,[C(H,.81),C(H+1,.81),C(H+1,.969),C(H,.969)])}e.ribbon(ee,ue,Array.from({length:11},(Q,C)=>A(C,8,.13)),[.005,0,0]),e.patch(X,Z,[[.002,1.331,p+.02],[.011,1.35,p+.018],[0,1.36,p+.015],[-.008,1.337,p+.018]],null,1,5)}if(r&&(e.patch(oe,Z,[[.052,1.292,p+.01],[.113,1.31,p-.006],[.112,1.372,p-.017],[.048,1.369,p+.008]]),e.patch(q,Z,[[.061,1.305,p+.011],[.103,1.344,p-.001],[.08,1.36,p+.006]]),e.patch(X,Z,[[-.016,1.322,p+.027],[.018,1.33,p+.027],[.011,1.36,p+.021]],null,1,5)),a&&!d){const A=v*.89,Q=.12*k+w;e.loft(t==="wrap"?q:K,ue,16,[[1.065,A+.011,Q+.01,0,0,.57],[1.07,A+.011,Q+.01],[1.106,A,Q+.007]],{top:!1,bottom:!1,shape(C,H,O){C.y+=.012*O}}),e.patch(X,ue,[[.036,1.073,Q+.013],[.084,1.074,Q],[.085,1.104,Q],[.037,1.102,Q+.013]],null,.86,5)}if(c){for(let A=3;A<10;A++){const Q=x[A],C=x[A+1],H=Q[2]+Q[3]+.021,O=C[2]+C[3]+.021,N=A===9?.087:.121;e.patch(oe,ue,[[-.124,Q[0],H],[.124,Q[0],H],[N,C[0],O],[-N,C[0],O]])}e.patch(16777215,ue,[[-.13,.823,.192],[.13,.823,.192],[.104,1.367,.206],[-.104,1.367,.206]],"apron");for(const A of[-1,1])e.ribbon(Ce,Z,[[A*.101,1.347,.206],[A*.11,1.431,.12],[A*.083,1.48,.039]],[.014,0,0])}return I}function gs(e,o){const t=o.coat==="wrap"||o.coat==="mac",n=o.coat==="quilt",s=o.finish==="sailor",i=o.finish==="evening",r=t||n||s||o.finish==="turtle",l=s?.113:t?.123:n?.137:o.coat==="coat"?.093:o.coat==="track"?.084:.109,a=[[1.416,l*.71,l*.76,.015,0,.63],[1.434,l,l*.96,.011,0,.84],[1.462,l*1.07,l,-.001],[r?1.505:1.49,l*.95,l*.89,.003,0,1.14],[r?1.531:1.51,l*.89,l*.89,.003,0,.94],[r?1.533:1.511,.053,.062,.009,0,.48]];if(e.loft(n?K:q,Z,e.near?16:8,e.near?a:[a[1],a[4],a[5]],{tile:"knitBand",top:!1,bottom:!1,shape(c,h,d,f){c.y-=(r?.021:.004)*f+d*.009+.006*Math.cos(2*h+d),r&&(c.z+=.022*f)}}),!!e.near){if(s){e.oval(q,Z,-.071,1.453,.122,.037,.029,.029,9,4,{tile:"knitBand"});for(const c of[-1,1]){const h=c>0?.079:.021;e.loft(q,Z,7,[[1.221+h,.012,.008,.182,-.041+c*.041,.81],[1.277+h,.037,.013,.181,-.055+c*.029],[1.387,.029,.013,.166,-.061+c*.014],[1.462,.017,.012,.121,-.071]],{tile:"knitBand",top:!1,bottom:!1,shape(d,f,m){d.y+=.026*m*c}})}return}if(i){for(const c of[-1,1])e.ribbon(X,Z,[[0,1.308,.188],[c*.045,1.382,.174],[c*.071,1.444,.112],[c*.069,1.488,.052]],[.0018,.001,0],5);e.oval(X,Z,0,1.308,.191,.011,.016,.009,7,4,{kind:5});return}if(o.finish==="cape"){e.loft(q,Z,20,[[1.323,.249,.236,.004,0,.69],[1.336,.245,.232,.004],[1.349,.235,.224,.004],[1.361,.222,.218,.004],[1.394,.203,.199,.004,0,1.19],[1.466,.134,.165,.003]],{tile:"knitBand",top:!1,bottom:!1,shape(c,h,d,f){const m=1-h*.2;c.y+=(.062*d*d-.013*d-.019*f-.009)*m,c.z+=.009*f*d*d-.063*Math.min(f,0)*m,(h===1||h===2)&&(c.dye=oe)}}),e.oval(X,Z,.081,1.374,.194,.026,.026,.014,8,4,{kind:5}),e.patch(K,Z,[[.069,1.374,.21],[.081,1.361,.214],[.093,1.374,.207],[.081,1.388,.205]]);return}if(o.coat==="coat"){for(const c of[-1,1])e.patch(oe,Z,[[.015*c,1.461,.117],[.047*c,1.422,.153],[.083*c,1.486,.084]]);e.patch(q,Z,[[0,1.431,.149],[.018,1.455,.129],[0,1.469,.124],[-.018,1.455,.129]]);return}if(!(!t||o.hoops)){e.loft(q,Z,10,[[1.19,.039,.012,.158*o.depth,-.081,.74],[1.207,.045,.012,.161*o.depth,-.074],[1.31,.041,.018,.174*o.depth,-.061],[1.409,.046,.022,.158*o.depth,-.062],[1.48,.049,.028,.097,-.044]],{tile:"knitBand",top:!1,shape(c,h,d){c.y+=.012*d}});for(let c=0;c<6;c++){const h=-.116+.013*c;e.patch(q,ue,[[h,1.2,.162*o.depth],[h+.004,1.2,.163*o.depth],[h+.001,1.148+.025*(c%2),.146*o.depth]])}}}}function xs(e,o,t,n){const s=Ke(t),i=t*o.shoulder,r=o.finish,l=o.coat==="varsity",a=o.coat==="quilt",c=o.coat==="apron",h=o.coat==="track",d=r==="evening",f=r==="sailor",m=o.coat==="jumper",u=a||l||d,y=o.sleeve*(a?1.104:h?.84:d?.925:l?.971:.892),w=r==="vest"||l&&r!=="raglan"?oe:K,z=[[.808,.046,.049,.001,i,.72],[.83,.051,.052,.001,i],[.858,.051,.054,0,i,.79],[.869,.063,.066,.001,i,1.07],[.914,.065,.07,.002,i],[.975,.061,.07,.003,i,1.02],[1.021,.06,.07,0,i,.98],[1.055,.061,.072,-.005,i,.86],[1.076,.068,.077,-.006,i,1.06],[J0,.069,.079,-.006,i],[1.113,.065,.074,-.003,i,.89],[1.127,.069,.079,-.001,i,.99],[1.177,.065,.073,.002,i,.94],[1.25,.071,.084,.001,i,1.01],[1.324,.076,.092,-.002,i,1.07],[1.363,.078,.095,-.002,i*.993,1.1],[1.396,.076,.094,-.002,i*.97,1.13],[1.422,.065,.083,-.001,i*.927,1.14],[1.444,.05,.069,0,i*.812,1.11],[1.454,.03,.047,-.003,i*.67,1.06]];z.forEach((g,L)=>{const M=L>2&&L<8&&u?1+.196*Math.sin((8-L)*.301):1,b=L>=13&&f?.932:1;g[1]*=y*M*b,g[2]*=y*M*b});function k(g,L){if(g>1.305){const M=Math.max(0,o.shoulder-Math.abs(L));return Qe(s,Z,(g-1.305)*(6.87+M*128))}return Qe(s+1,s,(g-1.016)/.144)}const T=e.near?14:5;if(e.loft(w,k,T,e.near?z:[z[0],z[4],z[9],z[14],z[17]],{tile:a?"quilt":c||r==="rib"?"knitBand":"sleeve",top:!1,bottom:!1,shape(g,L,M,b,x){const S=M*t;if(g.shade*=.905+.139*S+.05*Math.sin(4*x+L*1.07),!!e.near){if(L>=14){const P=(L-14)/5,j=Math.sin(P*Math.PI*.5),R=1-Math.cos(P*Math.PI*.5),I=n(8.467+1.797*S,8+t*(4-2.061*b),-.012),B=Math.max(0,-S),A=i+z[14][1]*M,Q=Math.max(1.351,I[1]);g.x=A+(I[0]-t*.11*B-A)*R,g.y=1.324+(Q-1.324)*j,g.z=(z[14][2]*b-.002)*(1-R)+I[2]*R+.012*b*Math.sin(P*Math.PI),g.fit={normal:I.normal,weight:P*P},g.shade+=(1.067-g.shade)*P*P}if(L>=6&&L<=12){g.y+=.01*b+.005*S;const j=(L===11||L===8?1:L===10||L===7?-.78:0)*(.5+.5*Math.sin(x*2+L*.93));if(g.shade*=1+.122*j,g.x+=.004*j*t,g.z+=.003*j,r==="elbow"||r==="raglan"){const R=.854*-b+.521*S-.665-.028*(L-9)**2;R>0&&(g.dye=r==="elbow"?Ce:q),Math.abs(R)<.19&&(g.shade*=.84)}}if(L===3||L===4||L===6){g.y-=.012*S+.005*b*t;const P=.006*Math.sin(x*4+.76*L);g.x+=P*M,g.z+=P*b}}}}),!e.near)return;if(h&&(e.loft(q,s,10,[[1.235,.073*y,.079*y,0,i],[1.279,.074*y,.086*y,0,i]],{bottom:!1,top:!1,shape(g,L,M,b){g.y+=.042*b}}),t<0)){e.loft(ee,s+1,10,[[.827,.052,.057,0,i],[.868,.054,.057,0,i]],{top:!1,bottom:!1}),e.oval(8569028,s+1,i-.052,.846,.004,.009,.019,.022,7,3,{kind:4,glow:.47});return}(l&&r!=="raglan"||c)&&e.loft(q,s,T,[[1.227,.081*y,.091*y,0,i,.79],[1.232,.081*y,.091*y,0,i],[1.277,.081*y,.094*y,0,i]],{tile:"knitBand",top:!1,bottom:!1});const v=(d?.077:f?.071:.055)*y,p=l||h||d?q:c||r==="vest"?oe:K;if(e.loft(p,s+1,T,[[.802,v,v+.009,0,i,.68],[.811,v+.004,v+.011,0,i,1.08],[.86,v+.003,v+.011,0,i],[.866,v+.005,v+.013,0,i,1.13]],{tile:m||u?"knitBand":"sleeve",bottom:!1,shape(g,L,M,b){g.y+=.004*b+.005*t*M,(d||f)&&(g.x+=t*.004,L>1&&(g.y+=(d?.042:.019)-.014*b))}}),!l&&!h&&!c&&!a&&!m&&!d){const g=i+t*(v+.005+(f?.005:0));e.patch(r==="peacoat"?ve:q,s+1,[[g-t*.011,.81,-.042],[g,.815,-.01],[g,.858,-.01],[g-t*.011,.853,-.042]]);for(let L=0;L<2;L++){const M=.821+.024*L,b=g+t*.001;e.patch(X,s+1,[[b,M-.006,-.014],[b,M,-.005],[b,M+.007,-.014],[b,M,-.021]],null,.91,5)}}}function ys(e,o){const t=new P1(o),n=Ee[e],s=vs(t,n);for(const i of[-1,1])us(t,n,i),ms(t,n,i),xs(t,n,i,s);return gs(t,n),ts(t,n,n.portrait??e),ps(t,n),t.finish()}const qt=`
vec2 paving(vec2 p){
  vec2 offset=mod(p+vec2(29.,39.),vec2(82.,74.))-vec2(41.,37.);
  vec2 extent=vec2(28.,27.);
  if(p.y< -42.){
    offset.y=p.y+82.5;
    extent.y=27.5;
  }
  if(p.y< -580.){
    offset=mod(p+vec2(932.,691.),vec2(118.,96.))-vec2(59.,48.);
    extent=vec2(47.,36.);
  }
  return sign(offset)*max(abs(offset)-extent,0.);
}
vec2 toStreet(vec2 p){
  vec2 outwards=paving(p);
  return outwards*inversesqrt(.059+dot(outwards,outwards));
}
`,p1=`
uniform vec3 sun;
uniform float night;
varying vec3 point;
varying vec4 toes, knees, torso, crown, shoulders, elbows, palms, base, parcel;
// Pack the projection data into the WebGL2 minimum of 15 varying vectors.
varying vec4 pavement, contacts, verge, spill, shins;
`,ws=`
uniform vec4 lantern[6], flare[6];
uniform int lightCount;
attribute vec4 actor, soles, bent, spine, head, joints, arms, hands, level, lift, stance, carry;
void main(){
  float s=sin(actor.w),c=cos(actor.w);
  mat2 turn=mat2(c,-s,s,c);
  vec2 d=normalize(-sun.xz);
  float height=length(sun.xz)/max(.18,sun.y);
  float reach=night<.995 ? 1.96*height : 1.;
  vec2 offset=mat2(-d.y,d.x,d)*vec2(position.x,mix(-.95,reach,position.y))*actor.z;
  point=vec3(actor.x+offset.x,level.x+.006,actor.y+offset.y);
  pavement=vec4(offset*turn/actor.z,stance.zw);
  contacts=soles;
  vec2 direction=d*turn*height;
  toes=soles+direction.xyxy*lift.xxyy;
  knees=bent;
  torso=spine;
  crown=head;
  shoulders=joints;
  elbows=arms;
  palms=hands;
  parcel=carry;
  verge=vec4(level.zw,d*turn);
  // The shop window is an area source. Bend its throw away from nearby
  // lamps and passing headlights, weighting them as in the street wash.
  vec2 throwDir=toStreet(actor.xy)*.62;
  float heat=.14,gain=0.;
  if(night>.001){
    for(int i=0;i<6;i++){
      if(i>=lightCount)break;
      vec3 ray=vec3(actor.x,level.x,actor.y)-lantern[i].xyz;
      float falloff=max(0.,1.-dot(ray,ray)*lantern[i].w);
      float weight=falloff*falloff*flare[i].w;
      vec2 tilt=ray.xz*inversesqrt(.8+dot(ray.xz,ray.xz)+ray.y*ray.y*.22);
      throwDir+=tilt*weight*1.87;
      heat+=weight*(flare[i].r-flare[i].b);
      gain+=weight;
    }
  }
  spill=vec4((throwDir/(1.+gain*1.59))*turn,min(1.,gain*1.8),heat/(.20+gain));
  // Reproject the posed knees from sunlight into the window light.
  shins=bent+(spill.xy/.536-direction).xyxy*stance.xxyy;
  base=vec4(lift.zw,level.yz);
  gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
}
`,bs=`
#define local pavement.xy
float contact(vec2 q,vec2 r){
  q/=r;
  float a=1.-smoothstep(.016,1.,dot(q,q));
  return a*a;
}
float limb(vec2 a,vec2 b,float ra,float rb){
  vec2 segment=b-a;
  float t=clamp(dot(local-a,segment)/max(.0001,dot(segment,segment)),0.,1.);
  return mix(ra,rb,t)-length(local-a-segment*t);
}
// Keep a hard edge against the leather. Let it widen as the leg rises,
// so the shadow splits at the ankles and joins up towards the waist.
vec2 tread(vec2 sole,vec2 knee,float weight,float pivot){
  vec2 axis=vec2(.16*sign(sole.x),.988);
  // A rolling shoe touches down at the heel or toe alone.
  float flatness=1.-smoothstep(.009,.11,abs(pivot));
  vec2 r=local-sole;
  r-=axis*clamp(dot(r,axis),-.074*flatness,.082*flatness);
  float core=(1.-smoothstep(.0024,.0098,dot(r,r)))*weight*(.57+.43*flatness);
  vec2 heel=sole-axis*(.062+.68*pivot);
  vec2 leg=knee-heel;
  vec2 q=local-heel;
  float t=clamp(dot(q,leg)/max(.001,dot(leg,leg)),0.,1.);
  float blur=.013+.106*t+.073*(1.-weight)+.38*abs(pivot);
  float ink=.061+.037*t-length(q-t*leg);
  return vec2(core,smoothstep(-blur,blur,ink)*(.29+.71*weight));
}
void main(){
  vec2 limits=verge.xy,castAxis=verge.zw;
  vec2 contactA=contacts.xy,contactB=contacts.zw,roll=pavement.zw;
  bool platform=limits.x<limits.y;
  if(platform?(point.z<limits.x||point.z>limits.y):abs(local.y)>base.w)discard;
  vec2 a=local-contactA,b=local-contactB;
  float foot=max(base.x*contact(a,vec2(.165,.292)),base.y*contact(b,vec2(.165,.292)));
  float f=contact(local,vec2(.536,.423))*.46;
  vec3 inkColor=vec3(.042,.024,.106);
  if(night>.001&&dot(local,local)<.90){
    vec2 pair=max(tread(contactA,shins.xy,base.x,roll.x),
                  tread(contactB,shins.zw,base.y,roll.y));
    float coat=contact(local-1.08*spill.xy,vec2(.384));
    float shade=(.71+.17*spill.z)*pair.y+.39*coat*(1.-pair.y);
    shade*=1.-smoothstep(.62,.90,dot(local,local));
    f*=1.-.43*night;
    f+=night*shade*(1.-f);
    foot=mix(foot,max(pair.x,.53*foot),night);
    // Blocking a warm window leaves blue sky in the shadow, and vice versa.
    vec3 fill=mix(vec3(.091,.021,.084),vec3(.002,.009,.213),.5+.5*spill.w);
    inkColor=mix(inkColor,mix(fill,vec3(.002,.001,.008),foot),night);
  }
  f+=.97*foot*(1.-f);
  float shadow=0.;
  float dist=length(point-cameraPosition);
  if(night<.995){
    float ink=max(limb(toes.xy,knees.xy,.055,.078),limb(toes.zw,knees.zw,.055,.078));
    ink=max(ink,limb(knees.xy,torso.xy,.077,.138));
    ink=max(ink,limb(knees.zw,torso.xy,.077,.138));
    ink=max(ink,limb(torso.xy,torso.zw,.183,.196));
    ink=max(ink,limb(torso.zw,crown.xy,.093,.074));
    ink=max(ink,limb(crown.xy,crown.zw,.104,.096));
    if(dist<28.){
      ink=max(ink,limb(shoulders.xy,shoulders.zw,.074,.074));
      ink=max(ink,limb(shoulders.xy,elbows.xy,.084,.072));
      ink=max(ink,limb(shoulders.zw,elbows.zw,.084,.072));
      ink=max(ink,limb(elbows.xy,palms.xy,.071,.049));
      ink=max(ink,limb(elbows.zw,palms.zw,.071,.049));
      if(parcel.w>0.){
        vec2 p=local-parcel.xy;
        vec2 q=abs(vec2(dot(p,vec2(castAxis.y,-castAxis.x)),dot(p,castAxis)))-parcel.zw;
        ink=max(ink,-max(q.x,q.y));
        ink=max(ink,limb(palms.xy,parcel.xy,.029,.035));
      }
    }
    float edge=.012+.007*length(local);
    shadow=smoothstep(-edge,edge,ink)*.53*(1.-night);
    if(shadow>.002)shadow*=sunlit(point,vec3(0.,1.,0.));
  }
  if(max(f,shadow)<.003)discard;
  // Stop the projected silhouette at the lip of this row of flags.
  vec2 side=abs(paving(point.xz));
  float curb=platform?1.:1.-smoothstep(1.86,1.98,length(max(side-2.,0.)));
  if(point.z< -580.){
    curb=point.z>=-678.?1.:1.-smoothstep(2.21,2.43,length(max(side-2.5,0.)));
  }
  float alpha=(f+shadow*(1.-f))*curb*(1.-smoothstep(30.,73.,dist))*base.z;
  gl_FragColor=vec4(inkColor,alpha);
}
`;function Ms(e,o){const t=new Mt;t.setAttribute("position",new ft(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),t.setIndex([0,1,2,0,2,3]);const n=["actor","soles","bent","spine","head","joints","arms","hands","level","lift","stance","carry"],s=n.length*4,i=o+(e.low?8:12),r=new k1(new Float32Array(i*s),s);r.setUsage(Ie);for(const[w,z]of n.entries())t.setAttribute(z,new Wt(r,4,w*4));const l=new Dt({uniforms:e.u,transparent:!0,depthWrite:!1,...w1(e,.62),vertexShader:p1+qt+ws,fragmentShader:p1+qt+w0+bs}),a=new Zt(t,l);a.name="Sidewalk • footfalls",a.frustumCulled=!1,a.visible=!1,a.renderOrder=-1,a.userData.dynamic=!0,e.scene.add(a);const{x:c,y:h,z:d}=e.u.sun.value,f=-1/Math.max(.18,h),m=-f*Math.hypot(c,d);function u(w,z){if(w.noShadow||w.distance>73**2)return;const k=z[0],T=z[1],v=Math.sin(w.yaw),p=Math.cos(w.yaw),g=(p*c-v*d)*f,L=(v*c+p*d)*f;let M=t.instanceCount*s;const b=r.array;b[M++]=w.x,b[M++]=w.z,b[M++]=w.scale,b[M++]=w.yaw,b[M++]=k.x,b[M++]=k.z,b[M++]=T.x,b[M++]=T.z,b[M++]=k.kx+g*k.ky,b[M++]=k.kz+L*k.ky,b[M++]=T.kx+g*T.ky,b[M++]=T.kz+L*T.ky,b[M++]=k.hx+g*k.hy,b[M++]=L*k.hy,b[M++]=.5*(k.sx+T.sx+g*(k.sy+T.sy)),b[M++]=.5*(k.sz+T.sz+L*(k.sy+T.sy)),b[M++]=k.cx+g*k.cy,b[M++]=k.cz+L*k.cy,b[M++]=k.ax+g*k.ay,b[M++]=k.az+L*k.ay,b[M++]=k.sx+g*k.sy,b[M++]=k.sz+L*k.sy,b[M++]=T.sx+g*T.sy,b[M++]=T.sz+L*T.sy,b[M++]=k.ex+g*k.ey,b[M++]=k.ez+L*k.ey,b[M++]=T.ex+g*T.ey,b[M++]=T.ez+L*T.ey,b[M++]=k.px+g*k.py,b[M++]=k.pz+L*k.py,b[M++]=T.px+g*T.py,b[M++]=T.pz+L*T.py,b[M++]=w.y,b[M++]=w.coverage??1,b[M++]=w.minZ??(w.role==="watch"?.439/w.scale:14),b[M++]=w.maxZ??-14,b[M++]=k.lift,b[M++]=T.lift,b[M++]=k.weight,b[M++]=T.weight,b[M++]=k.ky,b[M++]=T.ky,b[M++]=k.roll,b[M++]=T.roll;const x=Ee[w.design].prop;if(x==="case"||x==="tote"||x==="clutch"){const S=x==="case",P=x==="clutch",j=S?.072:P?.058:.091,R=S?.232:P?.127:.177,I=S?.155:P?.068:.18,B=k.wy-I-(S?.167:P?.137:.282);b[M++]=k.wx+g*B,b[M++]=k.wz+L*B;const A=Math.abs(g)/m,Q=Math.abs(L)/m;b[M++]=j*Q+R*A,b[M++]=I*m+j*A+R*Q}else b[M+3]=0;t.instanceCount++}function y(w,z,k,T){if(t.instanceCount=0,k.update(w,z,u),T?.length){t.instanceCount+T.length>i&&T.sort((v,p)=>v.distance-p.distance);for(const v of T){if(t.instanceCount===i)break;u(v,A1(v,w))}}a.visible=t.instanceCount>0,r.needsUpdate=a.visible}return y}const e0=`
varying float pedestrian, dye, sleeve, eyeLine;
varying vec2 street;
varying vec2 mouth;
`,ks=e0+qt+`
attribute vec4 stitch;
attribute float seat;
uniform highp sampler2D castSheet;
mat3x4 pose(float joint){
  ivec2 p=ivec2(int(joint)*3,int(seat));
  return mat3x4(texelFetch(castSheet,p,0),
                texelFetch(castSheet,p+ivec2(1,0),0),
                texelFetch(castSheet,p+ivec2(2,0),0));
}
`,zs=`
mat3x4 skinPose=pose(stitch.x);
if(stitch.z>.0001)skinPose=skinPose*(1.-stitch.z)+pose(stitch.y)*stitch.z;
vec3 bindPoint=position;
vec4 lids=texelFetch(castSheet,ivec2(58,int(seat)),0);
pedestrian=lids.w;
eyeLine=(position.y-lids.y)/lids.z;
mouth=vec2(0.);
if(surface.x==11.&&surface.y>.05&&surface.y<.07&&position.z>.044){
  vec4 expression=texelFetch(castSheet,ivec2(59,int(seat)),0);
  float x=abs(position.x)/lids.z;
  if(x>.53&&x<3.94){
    // Lead a glance with the eyes. Leave the frames and cheeks still.
    if(abs(eyeLine)<1.){
      bindPoint.y=mix(position.y,lids.y,lids.x);
      vUv.x-=.0031*expression.z;
    }else if(eyeLine>1.&&eyeLine<2.42){
      bindPoint.y+=.0041*expression.w*(1.+.29*sign(position.x));
    }
  }
  if(eyeLine< -2.184){
    float corner=smoothstep(.16,1.63,x)*(1.-smoothstep(1.73,2.92,x));
    float smile=corner*expression.y;
    float jaw=expression.x*(1.-smoothstep(1.06,3.01,x));
    float lower=step(eyeLine,-3.82);
    bindPoint.y+=.005*smile+jaw*(.001-.013*lower);
    bindPoint.z-=.003*jaw*lower;
    mouth=vec2(expression.x,x);
  }
}
bool elbow=(stitch.x==10.||stitch.x==13.)&&stitch.z>.009&&stitch.z<.991;
if(stitch.x==0.&&position.y<.939){
  // Let the lower corners of the coat lag behind the hips.
  vec4 motion=texelFetch(castSheet,ivec2(60,int(seat)),0);
  float ease=1.-smoothstep(.66,.933,position.y);
  bindPoint.x+=motion.z*ease;
  bindPoint.z+=motion.w*ease*position.x;
}
wp=vec4(bindPoint,1.)*skinPose;
if(elbow){
  // Two blended joint matrices shorten the radius across a tight bend.
  // Restore a little volume at the elbow, keeping a crease on the inside.
  vec2 arm=texelFetch(castSheet,ivec2(60,int(seat)),0).xy;
  vec3 v=vec3(position.x-sign(position.x)*arm.x,0.,position.z);
  vec3 radial=vec4(v,0.)*skinPose;
  float ease=length(v)*arm.y/max(.001,length(radial))-1.;
  wp+=radial*clamp(ease,0.,.614)*(.57-.33*sign(v.z));
}
norm=normalize(vec4(normal,0.)*skinPose);
street=toStreet(wp.xz);
dye=stitch.w;
sleeve=(stitch.x>=9.&&stitch.x<=13.&&stitch.x!=11.)?1.:0.;
pigment*=texelFetch(castSheet,ivec2(48+int(stitch.w),int(seat)),0).rgb;
`,Ls=e0+`
uniform highp sampler3D boroughLight;
vec3 shop(vec3 p){
  vec2 a=p.xz-vec2(12.,84.)-street*1.51;
  vec2 pos=.5+(.1*a+.2125*clamp(a,-224.,224.))/vec2(304.,384.);
  float y=log(1.+max(0.,p.y+29.2)/17.)*(8.25/29.);
  return texture(boroughLight,vec3(pos,y)).rgb;
}
// A fold opens into two tapered planes. Draw in the unposed cutting
// pattern, so the marks bend and turn with the cloth.
vec2 tuck(vec2 q,float nib){
  float taper=smoothstep(-.048,.048,q.x);
  float fold=max(q.y-.48*q.x,-q.y-.238*q.x)-.012+.042*nib;
  float crease=1.-smoothstep(-.019,.007,fold);
  float ridge=1.-smoothstep(.001,.013,abs(fold-.011));
  return vec2(crease,ridge*(.61+.28*sign(q.y)))*taper;
}
`,Ss=`
if((k==9||k==11)&&paint>.001&&dist<35.){
  int fabric=int(dye+.5);
  bool skin=k==11||fabric==${le};
  bool hair=fabric==${ce};
  float nib=(b.r-.5)*.25+chisel*.23+(b.g-.5)*.11;
  float across=dot(street,n.xz);
  float along=dot(vec2(street.y,-street.x),n.xz);
  float up=n.y+nib;
  vec2 pleat=vec2(0.);
  if(fabric==${$t} || sleeve>.5){
    vec2 joint=sleeve>.5 ? vec2(vBoard.z,vBoard.y-1.09) : vec2(-vBoard.z,vBoard.y-.516);
    joint.y+=.031*vBoard.x+.254*(abs(vBoard.x)-(sleeve>.5?.186:.092));
    pleat=tuck(joint,nib)*.78+tuck(vec2(joint.x-.019,joint.y+.029+.191*joint.x),-nib)*.43;
  }else if(fabric==${K}&&vBoard.y<1.44){
    // Diagonal pull of the coat from the armhole to the side seam.
    vec2 side=vec2(abs(vBoard.x)-.119,vBoard.y-1.233+.042*vBoard.x);
    pleat=tuck(vec2(side.x,side.y-.66*side.x),nib)*.68;
  }
  up+=dot(pleat,vec2(-.19,.31));
  // Two broken planes, one under the awning and one facing the street.
  // A narrow band of lost colour between them describes the arm turn.
  float glassLight=-.82*across+.48*up+.29*along+nib;
  float blueLight=.53*across+.83*up-.31*along;
  float window=smoothstep(.39,.59,glassLight);
  float sky=smoothstep(.33,.63,blueLight);
  float turn=smoothstep(.32,.86,edge+.74*nib);
  float crest=smoothstep(.56,.86,edge+.53*nib);
  float spark=smoothstep(.72,.89,blueLight+.19*turn);
  float sunSide=bright*smoothstep(-.12,.27,sunDot+nib);
  float high=smoothstep(.035,1.35,vBoard.y);
  float value=dot(base,vec3(.28,.56,.16));
  float key=.58+.42*high;
  vec3 ink=lit*(.56+high*.10+.17*sky+.18*window+.28*sunSide);
  ink+=.15*(lit-vec3(dot(lit,vec3(.28,.56,.16))));
  ink-=vec3(.024,.017,.017)*night;
  vec3 signLight=shop(p);
  vec3 amber=vec3(.495,.221,.092)+signLight*vec3(.82,.88,.82);
  vec3 cobalt=mix(vec3(.41,.52,.82),vec3(.23,.42,.906),night);
  float glaze=hair?1.28:skin?.62:1.;
  vec3 shade=amber*window*(.068+.217*base+.083*turn)*(.37+.63*night);
  shade+=cobalt*sky*(.054+.169*base+.074*turn);
  // Slivers of sky skip across knuckles, upturned cuffs and hair.
  vec3 scuff=cobalt*spark*(.046+.116*turn);
  float warmEdge=crest*smoothstep(-.38,.47,glassLight+.22*up);
  scuff+=amber*warmEdge*(.24+.07*value)*(.49+.51*night);
  scuff+=vec3(.28,.14,.055)*sunSide*(crest+.19*turn);
  scuff+=(.092*cobalt+.062*base)*pleat.y*(.43+.57*sky);
  if(hair){
    // The lighter printed locks catch a streak of reflected glass.
    float comb=smoothstep(.59,.95,mark.r+nib);
    float flash=1.-smoothstep(.034,.193,abs(up+.27*across-.52));
    scuff+=mix(cobalt,amber,window)*(.038+.093*comb)*flash;
  }
  if(fabric==${ve}&&vBoard.y<.16){
    // Worn leather holds a short reflection across the toe.
    float polish=1.-smoothstep(.029,.161,abs(up+.31*across-.62));
    scuff+=polish*smoothstep(.064,.164,vBoard.z)*(.157*cobalt+.059*amber);
  }
  if(skin){
    // Lift the cheek and bridge of the nose while keeping the eyes
    // and painted mouth in shadow.
    float cheek=smoothstep(-.24,.11,up+.21*across);
    ink+=base*vec3(.123,.078,.06)*(.63+cheek);
    shade*=.35+.85*value;
    if(k==11){
      float socket=smoothstep(.011,.021,abs(vBoard.x))*(1.-smoothstep(.051,.069,abs(vBoard.x)));
      float blush=1.-smoothstep(.15,1.22,abs(eyeLine+1.86-6.1*abs(vBoard.x)));
      ink+=base*vec3(.103,.049,.027)*blush*socket;
      scuff+=vec3(.273,.205,.149)*smoothstep(.657,.86,mark.g)*socket;
      // The drop of the jaw reveals a narrow warm sliver behind the lip.
      if(mouth.x>.07&&mouth.y<1.47){
        float line=eyeLine+3.811;
        float voice=smoothstep(.069,.54,mouth.x)*(1.-smoothstep(.44,1.38,mouth.y));
        float inside=1.-smoothstep(.039,.096,abs(line+.021));
        ink=mix(ink,vec3(.118,.058,.131),voice*inside);
        float teeth=1.-smoothstep(.008,.038,abs(line-.044));
        ink+=vec3(.572,.394,.296)*voice*teeth;
      }
    }
  }
  vec3 result=ink+(shade+scuff*glaze)*key*grip*(1.-.49*sunSide);
  result*=1.-.21*pleat.x;
  lit=mix(lit,result,paint*(1.-smoothstep(10.,35.,dist)));
}
// A sliver of reflected sky along the top of the spectacles. Leave
// the pupil visible even as the head turns towards the camera.
if(k==5&&glow>.2&&glow<.22&&paint>.001){
  if(eyeLine<mix(-.5,.33,paint))discard;
  lit=mix(lit,vec3(.59,.67,.89),.41*paint);
}
// Keep the opaque pass when the camera passes through a figure.
if(pedestrian<.999){
  float stipple=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.005837))));
  if(pedestrian<stipple)discard;
}
`;function Ts(){const e=new P1(!1);for(const o of[-1,1]){const t=kt(o),n=Ke(o),s=o*.094,i=o*.178;e.loft($t,r=>r<.55?t+1:t,4,[[.103,.064,.078,0,s],[.528,.082,.091,.013,s],[.82,.105,.111,0,s],[.98,.116,.127,0,s]],{bottom:!1,top:!1}),e.loft(ve,t+2,4,[[.012,.07,.158,.067,s],[.136,.066,.091,.011,s]],{bottom:!1}),e.loft(K,r=>r<1.12?n+1:n,4,[[.77,.047,.058,0,i],[1.09,.072,.078,0,i],[1.405,.088,.088,0,i]],{bottom:!1})}return e.loft(K,o=>o<1?nt:Z,6,[[.866,.205,.156],[1.15,.183,.132],[1.378,.218,.156],[1.491,.102,.085]],{bottom:!1}),e.loft(le,E,6,[[1.47,.06,.058],[1.55,.082,.098,.023],[1.69,.092,.112,.012]],{bottom:!1,top:!1}),e.loft(ce,E,6,[[1.642,.101,.118,.008],[1.734,.104,.12],[1.786,.063,.073]],{bottom:!1,shape(o,t,n,s){t===0&&(o.y+=s*.064)}}),e.finish()}function t0(e,o,t,n,s,i,r){const l=r?$e:ft;n.setAttribute("seat",new l(s,1));for(const[c,h,d]of no)n.setAttribute(c,new Wt(i,h,d));const a=new Zt(n,o);return a.name="Sidewalk • "+t,a.frustumCulled=!1,a.userData.dynamic=!0,a.visible=!1,e.scene.add(a),a}function o0(e,o,t,n){const s=o*256;for(let u=0;u<e.dyes.length;u++){const y=e.dyes[u],w=s+192+u*4;t[w]=(y>>16&255)/255,t[w+1]=(y>>8&255)/255,t[w+2]=(y&255)/255}const i=Ee[e.design].head,r=1-Math.min(1,Math.abs((n+e.seed*.93)%(3.05+e.seed%16*.104)-.122)*9.75);t[s+232]=.955*r,t[s+233]=1.55+.077*i,t[s+234]=.017*i,t[s+235]=e.coverage??1;const l=A1(e,n,t,s),a=e.voice??0,c=e.seed,h=Math.sin,d=n*(12.712+c%3)+c*3.47,f=h(c*1.41+n*1.739);t[s+236]=a*Math.max(0,.419+.338*h(d)+.239*h(d*1.551)),t[s+237]=.329+.4*f+.279*a,t[s+238]=.51*f+.381*h(n*2.93+c)+(e.notice||0)*(e.lookSide||0),t[s+239]=.36*h(n*2.11+c)+.56*a+.295*(e.notice||0),t[s+240]=Ee[e.design].shoulder,t[s+241]=e.scale;const m=e.role==="walk"?h(6.283185*e.phase-.768):0;return t[s+242]=.022*m+.009*f,t[s+243]=.125*m+.046*h(n*2.763+c),l}function u1(e,o,t,n,s){const r=(e.crossing===!0?Ee:Ee.slice(0,vt)).map((y,w)=>ys(w,t)),l=Math.max(...r.map(y=>y.data.length/Je)),a=s*Math.max(...r.map(y=>y.index.length)),c=Array.from({length:s},(y,w)=>({seat:n+w,design:-1,current:null})),h=new Uint8Array(s*l);c.forEach((y,w)=>h.fill(y.seat,w*l,(w+1)*l));const d=new S1(new oo(s*l*Je),Je).setUsage(Ie),f=new k0,m=new ft(new Uint16Array(a),1).setUsage(Ie);f.setIndex(m),f.setDrawRange(0,0);const u=t0(e,o,t?"Pedestrians":"Passers-by",f,h,d,!1);return function(w,z,k,T,v,p){if(u.visible=v>T,!u.visible)return;let g=!1,L=!1;for(const M of c){if(!M.current)continue;const b=k.indexOf(M.current,T);(b<0||b>=v)&&(M.current=null,g=!0)}for(let M=T;M<v;M++){const b=k[M];let x=c.find(S=>S.current===b);if(x||(x=c.find(S=>!S.current&&S.design===b.design)??c.find(S=>!S.current),x.current=b,g=!0),x.design!==b.design){const S=(x.seat-n)*l*Je,P=r[b.design].data;d.array.set(P,S),d.addUpdateRange(S,P.length),x.design=b.design,L=!0}p(b,o0(b,x.seat,w,z),M)}if(L&&(d.needsUpdate=!0),g||L){let M=0;for(const b of c){if(!b.current)continue;const x=r[b.design].index,S=(b.seat-n)*l;for(let P=0;P<x.length;P++)m.array[M++]=x[P]+S}f.setDrawRange(0,M),m.addUpdateRange(0,M),m.needsUpdate=!0}}}function Qs(e,o,t,n){const s=Ts(),i=new Mt,r=Uint8Array.from({length:n},(c,h)=>t+h),l=new S1(s.data,Je);i.setIndex(new ft(s.index,1)),i.instanceCount=0;const a=t0(e,o,"Down the avenue",i,r,l,!0);return function(h,d,f,m,u,y){i.instanceCount=u-m,a.visible=u>m;for(let w=m;w<u;w++){const z=f[w];y(z,o0(z,t+w-m,h,d),w)}}}function Ps(e){const[o,t,n]=e.crowdTiers?.(e.low)??(e.low?[4,13,28]:[6,21,40]),s=o+t+n,i=new Float32Array(256*s),r=new y1(i,64,s,b0,M0);r.name="Sidewalk • gestures and dyes";const l=e.material({name:"Walking colours",map:to(),dynamic:!0,uniforms:{castSheet:{value:r}},alphaTest:0,bendDecl:ks,bend:zs,finish:Ss});l.fragmentShader=Ls+l.fragmentShader;const a=u1(e,l,!0,0,o),c=u1(e,l,!1,o,t),h=Qs(e,l,o+t,n),d=(e.low?9:14)**2,f=(e.low?32:49)**2;function m(u,y,w){let z=0,k=0;for(;z<o&&z<y.length&&y[z].distance<d;)z++;for(k=z;k<z+t&&k<y.length&&y[k].distance<f;)k++;const T=Math.min(k+n,y.length);return a(i,u,y,0,z,w),c(i,u,y,z,k,w),h(i,u,y,k,T,w),T&&(r.needsUpdate=!0),T}return{count:s,update:m}}function ea(e){const o=[],t=Fn(e,so(e),o),n=Ps(e),s=Ms(e,n.count);e.tick((i,r,l,a)=>s(i,t(i,r,l,a),n,o))}export{Ds as A,_s as B,n1 as C,Ao as D,Vs as G,s1 as L,Qt as M,Rs as P,Bs as R,e1 as S,a1 as T,Ho as V,o1 as W,ea as a,qs as b,Zs as c,At as d,Pt as e,Ns as f,j1 as g,Os as h,Ht as i,Es as j,Co as k,t1 as l,Tt as m,Us as n,Js as o,Gs as p,Fs as q,Ws as r,$s as s,Xs as t,Yt as u,Is as v,Ys as w,js as x,Hs as y,Ks as z};
