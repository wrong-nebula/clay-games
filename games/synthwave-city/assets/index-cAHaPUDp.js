const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./airtraffic-0nvm8zaq.js","./glsl-D42mjVMz.js","./beams-CSvUdgvs.js","./buildings-L4XAOEbt.js","./ground-BpTLDFhz.js","./holograms-DkJU_fcd.js","./sky-BizpbunM.js","./streetlife-Lx8WYZql.js"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Mt=6400,Et=160,_t=Mt/Et,He=4,Cc={corridorHalf:12,roadHalf:8,lanes:[2,6],median:0,sidewalk:4},Yu={corridorHalf:20,roadHalf:14,lanes:[4,8,12],median:2,sidewalk:6};function zn(n){return(n%_t+_t)%_t%He===0}function Hs(n){return zn(n)?Yu:Cc}const Ro=[90,170,260,360],Co=[130,215,310,410],Mf=9,fS=6,rn=4096,xa=105,Sf=rn*xa/60,yf=1,Ef=14e3,Oi=62,dS={opaque:0,sky:50,beams:100,holograms:200,sprites:300},Lo=1;function qu(n){let t=n|0;return t=Math.imul(t^t>>>16,2146121005),t=Math.imul(t^t>>>15,2221713035),(t^t>>>16)>>>0}function ci(...n){let t=2654435769;for(let e=0;e<n.length;e++)t=qu(t^(n[e]|0));return t}function gi(...n){return ci(...n)/4294967296}function Ti(n){let t=qu(n)||1;const e=t,i=()=>{t=t+1831565813|0;let s=Math.imul(t^t>>>15,1|t);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296};return{next:i,range:(s,r)=>s+(r-s)*i(),int:(s,r)=>s+Math.floor(i()*(r-s+1)),chance:s=>i()<s,pick:s=>s[Math.floor(i()*s.length)],fork:s=>Ti(ci(e,s))}}const Tf=.49,ar=.36,bf=64,qn={pad:.72,bass:.5,arp:.4,attack:.006,hold:.035,recover:.09,minGap:.2},As={bpm:xa,kick:{from:180,to:54,tail:45,drop:.09,length:.33,click:.22},kickDrive:2.2,snare:"gated",bass:"saw",bassDrive:0,pad:"saw",arp:"pluck",lead:"saw",reverbSeconds:2.6,delayBeats:.75,delayFeedback:.42,chorusDepth:1,tape:0,wow:0,duck:1,level:{}},Me={kick:.56,snare:.38,gatedReturn:7.5,hats:.2,perc:.3,bass:.3,pad:.165,padChorusWet:.9,arp:.32,lead:.25,delayReturn:.5,reverbReturn:.3,padToReverb:.3,arpToDelay:.5,arpToReverb:.2,leadToDelay:.42,leadToReverb:.35,snareToReverb:.1,bedRumble:.06,bedAir:.016,sum:.7,trim:.58};function Af(n,t,e){const i=Math.floor(t*n.sampleRate),s=n.createBuffer(1,i,n.sampleRate),r=s.getChannelData(0);let a=0;for(let u=0;u<i;u++){const c=e.next()*2-1;r[u]=c,a+=c}const o=a/i;for(let u=0;u<i;u++)r[u]=r[u]-o;return s}function wf(n,t,e){const i=n.sampleRate,s=Math.floor(t*i),r=Math.floor(.5*i),a=n.createBuffer(2,s,i),o=new Float32Array(s+r);for(let u=0;u<2;u++){let c=0,l=0;for(let d=0;d<o.length;d++){c=.998*c+(e.next()*2-1),o[d]=c;const h=Math.abs(c);h>l&&(l=h)}const f=a.getChannelData(u);for(let d=0;d<s;d++){let h=o[d];if(d<r){const p=d/r;h=h*Math.sin(p*Math.PI*.5)+o[s+d]*Math.cos(p*Math.PI*.5)}f[d]=h/l}}return a}function Ku(n){for(let t=0;t<n.numberOfChannels;t++){const e=n.getChannelData(t);let i=0;for(let r=0;r<e.length;r++)i+=e[r]*e[r];const s=i>0?1/Math.sqrt(i):0;for(let r=0;r<e.length;r++)e[r]=e[r]*s}return n}function Rf(n,t,e){const i=n.sampleRate,s=Math.floor(t*i),r=Math.floor(.012*i),a=n.createBuffer(2,s,i);for(let o=0;o<2;o++){const u=a.getChannelData(o);let c=0;for(let l=r;l<s;l++){const f=(l-r)/i,d=1500+7500*Math.exp(-f*2.2),h=1-Math.exp(-2*Math.PI*d/i);c+=h*(e.next()*2-1-c);const p=Math.min(1,f/.004);u[l]=c*p*Math.exp(-6.9*f/t)}}return Ku(a)}function Cf(n,t,e){const i=n.sampleRate,s=Math.floor(t*i),r=Math.floor(.014*i),a=n.createBuffer(2,s,i);for(let o=0;o<2;o++){const u=a.getChannelData(o);for(let c=0;c<s;c++){const l=c/i,f=Math.min(1,l/.004),d=s-1-c,h=d<r?.5-.5*Math.cos(Math.PI*d/r):1;u[c]=(e.next()*2-1)*f*h*Math.exp(-l/.45)}}return Ku(a)}function La(n){const e=new Float32Array(4097);for(let i=0;i<4097;i++){const s=i/4096*2-1;e[i]=Math.sign(s)*n(Math.abs(s))}return e}function Lf(n){if(n<=ar)return n;const t=Tf-ar;return ar+t*Math.tanh((n-ar)/t)}function sl(n,t={}){const e=Ti(ci(t.seed??1,658704)),i=t.output??n.destination,s=[],r=t.sound??As,a=Pt=>r.level[Pt]??1,o=Pt=>{const Bt=n.createGain();return Bt.gain.value=Pt,Bt},u=Pt=>{const Bt=o(Pt);return Bt.channelCount=2,Bt.channelCountMode="explicit",Bt},c=(Pt,Bt,oe=.707,ct=0)=>{const jt=n.createBiquadFilter();return jt.type=Pt,jt.frequency.value=Bt,jt.Q.value=oe,jt.gain.value=ct,jt},l=(Pt,Bt,oe)=>{const ct=n.createOscillator();ct.frequency.value=Pt;const jt=o(Bt);ct.connect(jt).connect(oe),ct.start(),s.push(ct)},f=u(Me.sum*a("sum")),d=c("highshelf",9e3,.707,-1.5),h=c("highpass",28),p=n.createDynamicsCompressor();p.threshold.value=-14,p.knee.value=10,p.ratio.value=2.5,p.attack.value=.015,p.release.value=.25;const v=u(Me.trim),m=n.createWaveShaper();m.curve=La(Lf);const g=o(1),x=o(0);let y=f;if(r.wow>0){const Pt=n.createDelay(.1);Pt.delayTime.value=.004+r.wow*1.2,y.connect(Pt),y=Pt,l(.31,r.wow,Pt.delayTime),l(4.7,r.wow*.025,Pt.delayTime)}y.connect(d);let M=d;if(r.tape>0){const Pt=c("lowpass",r.tape,.6);M.connect(Pt),M=Pt}M.connect(h).connect(p).connect(v).connect(m).connect(g).connect(x).connect(i);const A=o(1),b=n.createConvolver();b.normalize=!1,b.buffer=Rf(n,r.reverbSeconds,e.fork(1)),A.connect(b).connect(o(Me.reverbReturn*a("reverb"))).connect(f);const _=o(1),T=r.delayBeats*60/r.bpm,N=n.createDelay(1),w=n.createDelay(1);N.delayTime.value=T,w.delayTime.value=T;const R=c("lowpass",3200),C=c("highpass",300),O=o(r.delayFeedback),P=o(r.delayFeedback);_.connect(R).connect(C).connect(N),N.connect(O).connect(w),w.connect(P).connect(R);const z=n.createChannelMerger(2);N.connect(z,0,0),w.connect(z,0,1);const W=o(Me.delayReturn*a("delay"));z.connect(W).connect(f),W.connect(o(.25)).connect(A);const V=o(1);V.connect(f);const j=o(Me.kick*a("kick")),I=n.createWaveShaper(),D=r.kickDrive;I.curve=La(Pt=>Math.tanh(D*Pt)/Math.tanh(D)),j.connect(I).connect(V);const G=o(Me.snare*a("snare"));G.connect(V),G.connect(o(Me.snareToReverb)).connect(A);const nt=o(Me.snare*a("snare")),yt=n.createConvolver();yt.normalize=!1,yt.buffer=Cf(n,.3,e.fork(2)),nt.connect(yt).connect(c("highpass",280)).connect(c("lowpass",4800)).connect(o(Me.gatedReturn)).connect(V);const U=o(Me.hats*a("hats"));U.connect(V);const H=o(Me.perc*a("perc"));H.connect(V);const it=o(Me.bass*a("bass")),dt=o(1);if(r.bassDrive>0){const Pt=n.createWaveShaper(),Bt=r.bassDrive;Pt.curve=La(oe=>Math.tanh(Bt*oe)/Math.tanh(Bt)),Pt.oversample="2x",it.connect(o(1.6)).connect(Pt).connect(c("lowpass",2600,.8)).connect(o(.55)).connect(dt)}else it.connect(dt);dt.connect(f);const st=o(Me.pad*a("pad")),Tt=c("highpass",150),Xt=u(1);st.connect(Tt).connect(o(.6)).connect(Xt);const Ct=n.createChannelMerger(2),Gt=n.createDelay(.05),Qt=n.createDelay(.05);Gt.delayTime.value=.017,Qt.delayTime.value=.023,l(.31,.0035*r.chorusDepth,Gt.delayTime),l(.47,.0042*r.chorusDepth,Qt.delayTime),Tt.connect(Gt).connect(Ct,0,0),Tt.connect(Qt).connect(Ct,0,1),Ct.connect(o(Me.padChorusWet)).connect(Xt),Xt.connect(f),Xt.connect(o(Me.padToReverb)).connect(A);const Ut=o(Me.arp*a("arp")),$t=o(1);Ut.connect($t).connect(f),Ut.connect(o(Me.arpToDelay)).connect(_),Ut.connect(o(Me.arpToReverb)).connect(A);const Ft=o(Me.lead*a("lead"));Ft.connect(f),Ft.connect(o(Me.leadToDelay)).connect(_),Ft.connect(o(Me.leadToReverb)).connect(A);const pe=o(1);pe.connect(f);const ee=n.createBufferSource();ee.buffer=wf(n,8,e.fork(3)),ee.loop=!0;const Ve=c("lowpass",240,.5),Re=c("bandpass",850,.35),je=o(Me.bedAir);ee.connect(Ve).connect(o(Me.bedRumble)).connect(pe),ee.connect(Re).connect(je).connect(pe),l(.045,90,Ve.frequency),l(.071,Me.bedAir*.5,je.gain),t.bed!==!1&&(ee.start(),s.push(ee));const ke=o(1),We=Pt=>Math.min(.9,Pt*r.duck);ke.connect(o(We(qn.pad))).connect(Xt.gain),ke.connect(o(We(qn.bass))).connect(dt.gain),ke.connect(o(We(qn.arp))).connect($t.gain);let k=Number.NEGATIVE_INFINITY;return{ctx:n,sound:r,kick:j,snare:G,gated:nt,hats:U,perc:H,bass:it,pad:st,arp:Ut,lead:Ft,ambience:pe,noise:Af(n,2,e.fork(4)),voices:{active:0,started:0,dropped:0},maxVoices:t.maxVoices??bf,duck(Pt,Bt){if(Pt-k<qn.minGap)return;k=Pt;const oe=Bt<0?0:Bt>1?1:Bt,ct=Pt+qn.hold+qn.recover*7,jt=n.createConstantSource();jt.offset.value=0,jt.offset.setValueAtTime(0,Pt),jt.offset.setTargetAtTime(-oe,Pt,qn.attack),jt.offset.setTargetAtTime(0,Pt+qn.hold,qn.recover),jt.connect(ke),jt.onended=()=>jt.disconnect(),jt.start(Pt),jt.stop(ct)},setLevel(Pt,Bt){g.gain.setTargetAtTime(Pt<0?0:Pt>1?1:Pt,Bt,.03)},fadeIn(Pt,Bt){x.gain.setTargetAtTime(1,Pt,Bt)},fadeOut(Pt){x.gain.setTargetAtTime(0,Pt,.012)},taps:{preMaster:f,preClamp:v},dispose(){for(const Pt of s)try{Pt.stop()}catch{}x.disconnect()}}}const Ma=[0,2,3,5,7,8,10],Pf=[0,1,3,5,7,8,10],Df=[0,2,3,5,7,9,10],Zu=[0,2,4,5,7,9,11],yi=7;function Je(n){return 440*Math.pow(2,(n-69)/12)}function Ms(n,t){return(n%t+t)%t}function Bi(n,t=Ma){const e=Math.floor(n/yi);return e*12+t[n-e*yi]}function Ys(n,t,e=Ma){return Bi(n+t,e)-Bi(n,e)}function Ks(n,t){return t+Ms(n-t,12)}function rl(n,t,e){for(let i=0;i<yi;i++){if(e.includes(Ms(n-i-t,yi)))return n-i;if(e.includes(Ms(n+i-t,yi)))return n+i}return n}const Ei=4,on=16,sa=Ei/on,Rn=8,If=8,Rt={kick:0,snare:1,hat:2,openHat:3,tom:4,crash:5,riser:6,bass:7,pad:8,arp:9,lead:10,whoosh:11};function Nf(n){return n===Rt.bass||n===Rt.pad||n===Rt.arp||n===Rt.lead}const Uf=[9,2,4,6,11,0,7],Ff=[5,7,3,-3,2,-2,-4],Of=["intro","verse","verse","chorus","break","verse","chorus","chorus"],Bf=[["break","verse","chorus","verse","chorus","chorus"],["intro","verse","verse","chorus","break","chorus","chorus"],["break","verse","verse","chorus","break","verse","chorus"],["intro","verse","chorus","break","verse","chorus","chorus"]],zf=[[0,5,2,6],[0,6,5,6],[0,2,6,3],[0,4,5,3],[0,5,3,6],[0,0,5,6],[0,3,5,6]],kf=[[5,6,0,0],[5,2,6,0],[3,5,0,6],[5,6,4,0],[5,6,0,2],[3,6,2,5]],Gf=[[0,0,7,0,0,0,7,0,0,0,7,0,0,0,7,7],[0,7,0,7,0,7,0,7,0,7,0,7,0,7,0,7],[0,0,0,0,0,0,0,7,0,0,0,0,0,0,7,4],[0,4,7,4,0,4,7,9,0,4,7,4,0,7,4,7],[0,-1,0,0,7,-1,0,0,0,-1,0,0,7,0,4,7],[0,0,7,0,4,0,7,0,0,0,7,0,9,7,4,7]],Hf=[[0,1,2,3,0,1,2,3,0,1,2,3,0,1,2,3],[0,1,2,3,4,3,2,1,0,1,2,3,4,3,2,1],[0,2,3,2,4,2,3,2,0,2,3,2,4,2,3,2],[0,2,1,3,2,4,3,5,0,2,1,3,2,4,3,2],[0,1,2,0,1,2,0,1,3,4,5,3,4,5,3,4],[3,2,1,0,3,2,1,0,4,3,2,1,4,3,2,1]],ws={scale:Ma,homeKeys:Uf,homeProgressions:zf,liftProgressions:kf,turnarounds:[6,4],colour:"rich",avoidDominant:!0,bassPatterns:Gf,bassLegato:!1,arpPatterns:Hf,arpEvery:1,groove:"four",swing:0},Vf=[[0,3,6,8,12],[0,4,6,10,12],[0,6,8,14],[2,4,6,8,12],[0,3,6,10,12,14],[0,2,4,8,11,14],[0,4,8,10,12]],Wf=[[0,3,6],[0,4,8],[0,2,4,8],[0,6,8],[0,3,6,8],[2,4,8]],Xf=[1,1,1,1,2,2,3],Yf=6,qf=.14,Kf=.68,Zf=-3,$u=7,$f=33,Jf=57,Qf=65,jf=55,td=65,Yi=50,Pa=45,al=41,ol=[-.45,.45,-.2,.2],ed=2,Po=[0,2,4],nd=[0,4];function qr(n){return n.kinds.length*Rn}function cl(n,t,e){return t.map(i=>({root:i,colour:Do(n,i,e.chance(.5))}))}function Do(n,t,e){return n.colour==="plain"?yi:Ys(t,8,n.scale)===13?6:n.avoidDominant&&Ys(t,2,n.scale)===4&&Ys(t,6,n.scale)===10||e?8:6}function ll(n,t){let e=t,i=n.chance(.5)?1:-1,s=!0;const r=(u,c)=>u.map((l,f)=>{if(!s&&!n.chance(qf)){n.chance(Kf)||(i=-i);const h=n.pick(Xf);(e+i*h>$u||e+i*h<Zf)&&(i=-i),e+=i*h}s=!1;const d=f+1<u.length?u[f+1]:c;return{step:l,length:Math.min(d-l,8),degree:e}}),a=r(n.pick(Vf),on);e!==t&&(i=e>t?-1:1);const o=r(n.pick(Wf),on-1);return[a,o]}function id(n,t,e,i){const s=Ti(ci(t,24301,e)),r=i?Ms(i.tonic+s.pick(Ff),12):s.pick(n.homeKeys),a=i?s.pick(Bf):Of,o={intro:0,verse:0,chorus:0,break:0},u=a.map(A=>o[A]++),c=n.homeProgressions,l=n.liftProgressions,f=s.pick(c);let d=s.chance(.75)?s.pick(l):s.pick(c);d===f&&(d=l[e%l.length]);const h=n.bassPatterns,p=s.pick(h);let v=s.pick(h);v===p&&(v=h[(h.indexOf(p)+3)%h.length]);const m=s.pick([0,2,4,7]),g=ll(s.fork(1),m),x=ll(s.fork(2),Math.min($u,m+s.int(2,4))),[y,M]=n.turnarounds;return{style:n,index:e,startBar:i?i.startBar+qr(i):0,firstSection:i?i.firstSection+i.kinds.length:0,kinds:a,variants:u,tonic:r,verse:cl(n,f,s),chorus:cl(n,d,s),turnaround:s.chance(.6)?{root:y,colour:Do(n,y,!0)}:{root:M,colour:Do(n,M,!0)},bassVerse:p,bassChorus:v,arp:s.pick(n.arpPatterns),motifA:g,motifB:x,answerShift:s.pick([-2,-1,1,2]),leadTone:s.range(.5,.8)}}function Io(n,t,e){const i=n.kinds[t];if(i==="break")return n.verse[(e>>1)%4];const s=(i==="chorus"?n.chorus:n.verse)[e%4];return e===Rn-1&&s.root===0?n.turnaround:s}function ul(n,t){return n.root===t.root&&n.colour===t.colour}function hl(n,t,e){switch(n){case"intro":return e<4?.3:.5;case"verse":return t===0?.65:.72;case"chorus":return t===0?.92:1;case"break":return e<6?.35:e===6?.45:.6}}function fl(n){return n<0?0:n>1?1:n}function Kt(n,t,e,i,s,r,a=.5,o=0,u=0){n.push({voice:t,beat:e*sa,duration:i*sa,midi:s,velocity:fl(r),tone:fl(a),pan:o,glide:u})}function sd(n,t,e){return e!==Rn-1||n==="break"?"none":t==="break"||t==="intro"?"drop":n==="intro"||n==="verse"&&t==="chorus"?"lift":"turn"}const rd={four:[0,4,8,12],drive:[0,4,8,12],disco:[0,4,8,12],half:[0,10],lazy:[0,6,10]},ad={four:[4,12],drive:[4,12],disco:[4,12],half:[8],lazy:[4,12]};function od(n,t,e,i,s){const{kind:r,variant:a,nextKind:o,prevKind:u}=e,c=t.groove,l=r==="verse"||r==="chorus",f=r==="intro"&&i>=4,d=r==="break"&&i>=4,h=sd(r,o,i);if(l||f){const p=r==="chorus"?1:r==="verse"?.86:.72,v=rd[c];for(let m=0;m<v.length;m++)Kt(n,Rt.kick,v[m],1,0,m===0?p:p*(c==="lazy"||c==="half"?.85:1))}if(r==="chorus"&&(i===1||i===5)&&s.chance(.4)&&Kt(n,Rt.kick,14,1,0,.7),c==="drive"&&l&&(i&1)===1&&i!==Rn-1&&Kt(n,Rt.kick,14,1,0,.62),l){const p=r==="chorus"?1:.88;for(const v of ad[c])Kt(n,Rt.snare,v,2,0,p,.9)}if(r==="intro"&&i===7&&Kt(n,Rt.snare,12,1,0,.9,.9),r==="break"&&i===6)for(let p=0;p<on;p+=4)Kt(n,Rt.snare,p,1,0,.42+p*.008,.45);if(r==="break"&&i===7){for(let p=0;p<8;p+=2)Kt(n,Rt.snare,p,1,0,.5+p*.02,.45);for(let p=8;p<on;p++)Kt(n,Rt.snare,p,1,0,.45+(p-8)*.055,.35)}if(h==="lift"?(Kt(n,Rt.tom,13,1,Yi,.8,.6),Kt(n,Rt.tom,14,1,Pa,.9,.6),Kt(n,Rt.tom,15,1,al,1,.6)):h==="drop"?(Kt(n,Rt.tom,8,2,Yi,.85,.6),Kt(n,Rt.tom,10,2,Yi-2,.85,.6),Kt(n,Rt.tom,14,1,Pa,.9,.6),Kt(n,Rt.tom,15,1,al,1,.6)):h==="turn"&&(r==="chorus"&&(Kt(n,Rt.tom,10,1,Yi,.8,.6),Kt(n,Rt.tom,11,1,Pa,.8,.6),Kt(n,Rt.snare,14,1,0,.5,.5)),Kt(n,Rt.snare,15,1,0,r==="chorus"?.72:.55,.5)),c==="disco"&&l&&h==="none"&&(i&3)===3&&(Kt(n,Rt.tom,14,1,Yi+2,.55,.4),Kt(n,Rt.tom,15,1,Yi,.65,.4)),l||f||d){const p=c==="half"||c==="lazy"?!1:c==="drive"?r!=="intro":r==="chorus"||r==="verse"&&a>=1&&i>=4,v=h==="lift"?12:h==="drop"?8:on,m=(r==="intro"?.7:r==="break"?.55:1)*(c==="half"?.75:1);for(let g=0;g<v;g++){const x=g%4===2;let y;c==="disco"?y=x&&r!=="break":c==="half"?y=g===14&&(i&3)===3:c==="lazy"?y=g===14&&(i&1)===1&&r!=="break":y=r==="chorus"?x&&(a>=1||g===6||g===14):r==="verse"&&g===14&&(i&1)===1;const M=.94+.12*s.next();if(y)Kt(n,Rt.openHat,g,2,0,.7*m*M,.5,-.18);else if(p){const A=g%4===0?.62:x?.88:g%4===1?.3:.36;Kt(n,Rt.hat,g,1,0,A*m*M,.5,.18)}else g%2===0&&Kt(n,Rt.hat,g,1,0,(x?.85:.5)*m*M,.5,.18)}}i===4&&r==="chorus"&&a>=1&&Kt(n,Rt.crash,0,12,0,.5),i===0&&(r==="chorus"?Kt(n,Rt.crash,0,12,0,.85):r==="verse"&&u!=="verse"?Kt(n,Rt.crash,0,12,0,.6):r==="break"&&Kt(n,Rt.crash,0,12,0,.45)),r==="break"&&i===6?Kt(n,Rt.riser,0,2*on,0,.85):r==="verse"&&o==="chorus"&&i===7?Kt(n,Rt.riser,0,on,0,.6):r==="intro"&&i===7&&Kt(n,Rt.riser,0,on,0,.5)}function cd(n,t,e,i,s){const{kind:r,variant:a}=e,{scale:o,bassLegato:u}=t.style,c=Ks(t.tonic+Bi(s.root,o),$f);if(r==="break"){Kt(n,Rt.bass,0,15.5,c,.8,.1+.04*i);return}if(r==="intro"){if(i<4)return;if(u){Kt(n,Rt.bass,0,7.6,c,.72,.25),Kt(n,Rt.bass,8,7.6,c,.6,.25);return}for(let h=0;h<on;h+=2)Kt(n,Rt.bass,h,1.6,c,h%4===0?.72:.56,.25);return}const l=r==="chorus"?t.bassChorus:t.bassVerse,f=r==="chorus"?.72:.45+.06*Math.min(a,2),d=r==="chorus"?1:.82;for(let h=0;h<on;h++){const p=l[h];if(p<0)continue;const v=h%4===0?1:h%4===2?.86:.74;let m=.8;if(u){let g=h+1;for(;g<on&&l[g]<0;)g++;m=g-h-.3}Kt(n,Rt.bass,h,m,c+Ys(s.root,p,o),v*d,f)}}function ld(n,t,e=Ma){const i=Po.map(r=>Ks(n+Bi(t.root+r,e),Jf));let s=Ks(n+Bi(t.root+t.colour,e),Qf);return i.some(r=>Math.abs(r-s)===1)&&(s+=12),i.push(s),i.sort((r,a)=>r-a)}function ud(n,t,e,i,s,r){const{kind:a,variant:o}=e,u=(s&1)===1;if(u&&ul(Io(t,i,s-1),r))return;const l=(!u&&ul(Io(t,i,s+1),r)?2:1)*on-.5;let f,d;a==="intro"?(f=.2+.04*s,d=.8):a==="verse"?(f=.42+.06*Math.min(o,2),d=.8):a==="chorus"?(f=.75,d=1):(f=.3+.05*s,d=.9);const h=ld(t.tonic,r,t.style.scale);for(let p=0;p<h.length;p++)Kt(n,Rt.pad,0,l,h[p],d,f,ol[p%ol.length])}function hd(n,t,e,i,s,r){const{kind:a,variant:o}=e;let u,c,l;if(a==="intro")u=i<4?2:1,c=i<4?.5:.6,l=.3+.05*i;else if(a==="verse"){if(o===0&&i<4)return;u=o===0?2:1,c=o===0?.45:.5,l=.4}else a==="chorus"?(u=1,c=.62,l=.6):(u=1,c=.8,l=.25+.09*i);const f=t.style.scale;u*=t.style.arpEvery;const d=Ks(t.tonic+Bi(s.root,f),jf);for(let h=0;h<on;h+=u){const p=t.arp[h],v=2*(p%3)+yi*Math.floor(p/3),m=h%4===0?1:.8,g=.94+.12*r.next(),x=t.style.arpEvery;Kt(n,Rt.arp,h,x,d+Ys(s.root,v,f),c*m*g,l,(h/x&1)===1?.45:-.45)}}function dl(n,t,e,i,s,r,a,o){const c=(e===2?t.motifB:t.motifA)[i===0?0:1],l=Ks(t.tonic,td);let f=-1,d=0,h=Number.NaN,p=Number.NaN;for(let v=0;v<c.length;v++){const m=c[v],x=v===c.length-1&&i===1,y=m.degree+(e===2?o:0)+(e===1&&x?t.answerShift:0);let M=y;if(e===3&&x)M=rl(M,s.root,nd);else if((m.step%8===0||m.length>=Yf||x)&&(M=rl(M,s.root,Po),M===h&&y!==p)){const _=y>p?1:-1;do M+=_;while(!Po.includes(Ms(M-s.root,yi)))}const A=l+Bi(M,t.style.scale),b=f===m.step&&Math.abs(d-A)<=7;Kt(n,Rt.lead,m.step,m.length*.94,A,r*(m.step%4===0?1:.88),a,0,b?d-A:0),f=m.step+m.length,d=A,h=M,p=y}}function fd(n,t,e){const i=Math.floor(e/4),s=Ti(ci(t,3867,i));if(!s.chance(.35)||s.int(0,3)!==e-i*4)return;const r=s.int(0,on-1);Kt(n,Rt.whoosh,r,s.int(20,34),0,s.range(.5,1),s.next(),s.chance(.5)?1:-1)}const dd=16;function pd(n,t){const e=t*sa;for(let i=0;i<n.length;i++){const s=n[i],r=s.beat/sa;Number.isInteger(r)&&r%4===2&&(n[i]={...s,beat:s.beat+e})}}function pl(n=1,t=ws){const e=[],i=new Map;function s(l){let f=e[e.length-1];for(;!f||f.startBar+qr(f)<=l;)f=id(t,n,e.length,f),e.push(f);let d=Math.floor(l/(If*Rn));for(;e[d].startBar+qr(e[d])<=l;)d++;return e[d]}function r(l,f){const h=f+1===l.kinds.length?s(l.startBar+qr(l)).kinds[0]:l.kinds[f+1];let p=null;if(f>0)p=l.kinds[f-1];else if(l.index>0){const m=e[l.index-1];p=m.kinds[m.kinds.length-1]}const v=l.kinds[f]==="chorus"&&l.variants[f]>=2?ed:0;return{index:l.firstSection+f,kind:l.kinds[f],variant:l.variants[f],movement:l.index,startBar:l.startBar+f*Rn,tonic:Ms(l.tonic+v,12),transpose:v,nextKind:h,prevKind:p}}function a(l){return l>0?Math.floor(l):0}function o(l){const f=s(l),d=Math.floor((l-f.startBar)/Rn),h=l-f.startBar-d*Rn,p=r(f,d),v=Io(f,d,h),m=Ti(ci(n,2981,l)),g=[];if(od(g,t,p,h,m.fork(1)),cd(g,f,p,h,v),ud(g,f,p,d,h,v),hd(g,f,p,h,v,m.fork(2)),p.kind==="chorus"?dl(g,f,h>>1,h&1,v,.9,f.leadTone,p.variant>=1?2:0):p.kind==="verse"&&p.variant>=1&&h>=4&&dl(g,f,h<6?0:3,h&1,v,.6,f.leadTone-.2,0),p.transpose!==0)for(let x=0;x<g.length;x++){const y=g[x];Nf(y.voice)&&(g[x]={...y,midi:y.midi+p.transpose})}return fd(g,n,l),t.swing>0&&pd(g,t.swing),g.sort((x,y)=>x.beat-y.beat||x.voice-y.voice),{index:l,section:p,barInSection:h,chord:v,energy:hl(p.kind,p.variant,h),events:g}}function u(l){const f=a(l),d=i.get(f);if(d)return d;const h=o(f);return i.size>=dd&&i.delete(i.keys().next().value),i.set(f,h),h}function c(l){const f=a(l),d=s(f),h=Math.floor((f-d.startBar)/Rn);return hl(d.kinds[h],d.variants[h],f-d.startBar-h*Rn)}return{seed:n,style:t,bar:u,sectionAt(l){const f=a(l),d=s(f);return r(d,Math.floor((f-d.startBar)/Rn))},energyAt(l){const f=l>0?l/Ei:0,d=Math.floor(f),h=c(d);if(d===0)return h;const p=Math.min(1,(f-d)*Ei),v=c(d-1);return v+(h-v)*p}}}const _s=["sunset","obsidian","velvet","starport","plaza"],Ju="sunset",md={id:"sunset",name:"Sunset FM",frequency:"88.8",genre:"Outrun",song:ws,sound:As},gd={id:"obsidian",name:"Obsidian",frequency:"93.3",genre:"Darksynth",song:{...ws,scale:Pf,homeKeys:[9,10,11,0],homeProgressions:[[0,0,5,1],[0,5,6,1],[0,1,0,5],[0,3,5,1],[0,6,5,1]],liftProgressions:[[5,1,0,0],[5,6,1,0],[3,5,1,1],[5,2,1,0],[1,5,0,6]],turnarounds:[1,5],colour:"plain",bassPatterns:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,-1,0,0,0,-1,0,0,0,-1,0,0,0,-1,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,7,7,1,0],[0,0,7,0,0,0,0,0,0,0,7,0,0,0,4,0]],groove:"drive"},sound:{...As,bpm:112,kick:{from:200,to:47,tail:38,drop:.075,length:.4,click:.24},kickDrive:3.4,bass:"grit",bassDrive:3,pad:"dark",reverbSeconds:1.9,delayBeats:.5,delayFeedback:.32,chorusDepth:.6,duck:1.1,level:{kick:.7,bass:.55,sum:.9}}},_d={id:"velvet",name:"Velvet",frequency:"97.1",genre:"Chillwave",song:{...ws,scale:Zu,homeKeys:[2,4,5,7],homeProgressions:[[0,3,5,3],[0,5,3,4],[0,2,3,3],[0,0,3,3],[0,3,0,4]],liftProgressions:[[3,4,2,5],[5,3,0,4],[3,4,0,0],[5,4,3,3]],turnarounds:[4,3],bassPatterns:[[0,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,-1,-1,-1,-1,-1],[0,-1,-1,-1,-1,-1,-1,0,-1,-1,-1,-1,4,-1,-1,-1],[0,-1,-1,-1,-1,-1,-1,-1,4,-1,-1,-1,7,-1,-1,-1],[0,-1,-1,7,-1,-1,-1,-1,0,-1,-1,-1,-1,-1,4,-1]],bassLegato:!0,arpEvery:2,groove:"half"},sound:{...As,bpm:84,kick:{from:150,to:55,tail:50,drop:.08,length:.3,click:.08},kickDrive:1.4,snare:"soft",bass:"round",pad:"glass",arp:"bell",lead:"flute",reverbSeconds:3.8,delayBeats:.75,delayFeedback:.5,chorusDepth:2,tape:9500,wow:.0015,duck:.6,level:{kick:1.4,snare:1.8,bass:.6,pad:.4,lead:.8,sum:1.25}}},vd={id:"starport",name:"Starport",frequency:"101.5",genre:"Spacesynth",song:{...ws,scale:Df,homeProgressions:[[0,6,3,6],[0,3,6,0],[0,2,6,3],[0,0,6,3],[0,4,6,3]],liftProgressions:[[3,6,0,0],[2,6,3,0],[6,3,0,6],[3,4,6,0]],turnarounds:[6,3],bassPatterns:[[0,7,0,7,0,7,0,7,0,7,0,7,0,7,0,7],[0,7,0,7,0,7,0,7,0,7,0,7,4,11,4,11],[0,0,7,0,0,0,7,0,0,0,7,0,0,0,7,7],[0,7,0,7,0,7,0,7,2,9,2,9,4,11,4,11]],groove:"disco"},sound:{...As,bpm:120,kick:{from:175,to:52,tail:46,drop:.085,length:.3,click:.25},snare:"clap",bass:"pluck",arp:"square",lead:"square",reverbSeconds:2.2,delayBeats:.5,delayFeedback:.38,chorusDepth:1.2,level:{snare:2.5,lead:.8}}},xd={id:"plaza",name:"Plaza",frequency:"104.3",genre:"Mallsoft",song:{...ws,scale:Zu,homeKeys:[5,7,0,2],homeProgressions:[[0,5,1,4],[0,2,3,4],[0,3,2,5],[0,0,3,3],[0,5,3,4]],liftProgressions:[[3,4,2,5],[1,4,0,5],[3,2,1,4],[3,4,0,0]],turnarounds:[4,1],avoidDominant:!1,bassPatterns:[[0,-1,-1,4,-1,-1,7,-1,0,-1,-1,-1,4,-1,5,-1],[0,-1,-1,-1,-1,-1,7,-1,-1,-1,4,-1,-1,-1,2,-1],[0,-1,-1,0,-1,-1,-1,-1,4,-1,-1,4,-1,-1,6,-1],[0,-1,-1,-1,4,-1,-1,-1,7,-1,-1,-1,4,-1,-1,-1]],bassLegato:!0,arpEvery:2,groove:"lazy",swing:.33},sound:{...As,bpm:78,kick:{from:140,to:58,tail:52,drop:.08,length:.26,click:.05},kickDrive:1.2,snare:"soft",bass:"round",pad:"keys",arp:"mallet",lead:"muted",reverbSeconds:2.2,delayBeats:.75,delayFeedback:.3,chorusDepth:1.4,tape:5200,wow:.0042,duck:.5,level:{kick:1.4,snare:1.8,bass:.55,arp:1.4,lead:.75,sum:1.25}}},xi={sunset:md,obsidian:gd,velvet:_d,starport:vd,plaza:xd};function No(n){return typeof n=="string"&&_s.includes(n)}function Md(n){return _s[(_s.indexOf(n)+1)%_s.length]}function ml(n,t){return n==="sunset"?t:ci(t,503056,_s.indexOf(n))>>>0}function or(n,t,e=xa){return(n-t)*e/60}function Sd(n,t,e=xa){return t+n*60/e}const yd=1;function Da(n,t=0){let e=t;const i={emitted:0,late:0,dropped:0};return{get cursor(){return e},stats:i,advance(s,r,a){if(!(r>e))return;const o=Math.max(0,Math.floor(e/Ei)),u=Math.floor(r/Ei);for(let c=o;c<=u;c++){const l=c*Ei;if(l>=r)break;const f=n.bar(c).events;for(let d=0;d<f.length;d++){const h=f[d],p=l+h.beat;p<e||p>=r||(p>=s?(a(h,p,h.duration),i.emitted++):h.voice===Rt.pad&&p+h.duration-s>=yd?(a(h,s,p+h.duration-s),i.late++):i.dropped++)}}e=r}}}function Ed(n=.05){let t=Number.NaN,e=0,i=Number.NEGATIVE_INFINITY;return{read(s,r){s!==t&&(t=s,e=r);const a=r-e,o=s+(a>0?Math.min(a,n):0);return o>i&&(i=o),i}}}function we(n,t,e){n.voices.active++,n.voices.started++,t.onended=()=>{n.voices.active--;for(const i of e)i.disconnect()}}function te(n,t,e,i,s,r){const a=n.ctx.createOscillator();return a.type=t,a.frequency.value=e,a.detune.value=i,a.start(s),a.stop(r),a}function Un(n,t,e){const i=n.ctx.createBufferSource();return i.buffer=n.noise,i.loop=!0,i.start(t,n.voices.started*.2371%(n.noise.duration-.01)),i.stop(e),i}function Xn(n,t){const e=n.ctx.createBiquadFilter();return e.type="lowpass",e.Q.value=t,e}function Qe(n,t,e,i){const s=n.ctx.createBiquadFilter();return s.type=t,s.frequency.value=e,s.Q.value=i,s}function Jt(n){const t=n.ctx.createGain();return t.gain.value=0,t}function ze(n,t,e,i,s,r=.001){n.setValueAtTime(0,t),n.linearRampToValueAtTime(e,t+i),n.exponentialRampToValueAtTime(e*r,s-Lc),n.linearRampToValueAtTime(0,s)}const Lc=.006;function Vi(n,t,e,i){if(i===0)return t.connect(e),t;const s=n.ctx.createStereoPanner();return s.pan.value=i,t.connect(s).connect(e),s}function Td(n,t,e){const i=n.sound.kick,s=t+i.length,r=te(n,"sine",i.from,0,t,s);r.frequency.setValueAtTime(i.from,t),r.frequency.exponentialRampToValueAtTime(i.to,t+i.drop),r.frequency.exponentialRampToValueAtTime(i.tail,s);const a=Jt(n);a.gain.setValueAtTime(0,t),a.gain.linearRampToValueAtTime(e,t+.0015),a.gain.setValueAtTime(e,t+.02),a.gain.exponentialRampToValueAtTime(e*.012,s-Lc),a.gain.linearRampToValueAtTime(0,s),r.connect(a).connect(n.kick);const o=Un(n,t,t+.02),u=Jt(n);ze(u.gain,t,e*i.click,5e-4,t+.018),o.connect(Qe(n,"bandpass",3200,.8)).connect(u).connect(n.kick),we(n,r,[a,u]),n.duck(t,e)}function bd(n,t,e,i){const s=t+.22,r=n.ctx.createGain(),a=Un(n,t,s),o=Qe(n,"lowpass",7500,.6);a.connect(Qe(n,"highpass",900,.6)).connect(o);const u=Jt(n);ze(u.gain,t,e*.9,.001,s,.02),o.connect(u).connect(r);const c=te(n,"triangle",215,0,t,t+.16);c.frequency.setValueAtTime(215,t),c.frequency.exponentialRampToValueAtTime(165,t+.06);const l=Jt(n);ze(l.gain,t,e*.7,.001,t+.15),c.connect(l).connect(r);const f=te(n,"sine",345,0,t,t+.1);f.frequency.setValueAtTime(345,t),f.frequency.exponentialRampToValueAtTime(250,t+.04);const d=Jt(n);ze(d.gain,t,e*.35,.001,t+.09),f.connect(d).connect(r),r.connect(n.snare);const h=Jt(n);ze(h.gain,t,e*i,.001,t+Zs),o.connect(h).connect(n.gated),we(n,a,[r,h])}const Zs=.07;function Ad(n,t,e,i){const s=t+.21,r=Un(n,t,s),a=Qe(n,"bandpass",1150,1.1);r.connect(Qe(n,"highpass",600,.7)).connect(a);const o=Jt(n),u=o.gain;u.setValueAtTime(0,t);for(let l=0;l<3;l++){const f=t+l*.011;u.linearRampToValueAtTime(e*1.1,f+.001),u.exponentialRampToValueAtTime(e*.22,f+.0095)}u.linearRampToValueAtTime(e*.85,t+.034),u.exponentialRampToValueAtTime(e*.004,s-Lc),u.linearRampToValueAtTime(0,s),a.connect(o).connect(n.snare);const c=Jt(n);ze(c.gain,t,e*i*.45,.001,t+Zs),a.connect(c).connect(n.gated),we(n,r,[o,c])}function wd(n,t,e,i){const s=t+.17,r=n.ctx.createGain(),a=Un(n,t,s),o=Qe(n,"lowpass",6e3,.5);a.connect(Qe(n,"highpass",1700,.6)).connect(o);const u=Jt(n);ze(u.gain,t,e*.8,.003,s,.015),o.connect(u).connect(r);const c=te(n,"triangle",190,0,t,t+.1),l=Jt(n);ze(l.gain,t,e*.3,.002,t+.09),c.connect(l).connect(r),r.connect(n.snare);const f=Jt(n);ze(f.gain,t,e*i*.2,.001,t+Zs),o.connect(f).connect(n.gated),we(n,a,[r,f])}function Rd(n,t,e,i,s){const r=t+.34,a=Je(e),o=te(n,"sine",a,0,t,r);o.frequency.setValueAtTime(a*1.55,t),o.frequency.exponentialRampToValueAtTime(a,t+.07);const u=Jt(n);ze(u.gain,t,i,.002,r,.01);const c=n.ctx.createGain();o.connect(u).connect(c);const l=Un(n,t,t+Zs),f=Qe(n,"bandpass",2400,.7);l.connect(f);const d=Jt(n);ze(d.gain,t,i*.25,.001,t+.045),f.connect(d).connect(c),c.connect(n.perc);const h=Jt(n);ze(h.gain,t,i*s,.001,t+Zs),f.connect(h).connect(n.gated),we(n,o,[c,h])}function gl(n,t,e,i,s){const r=t+s,a=Un(n,t,r),o=Jt(n);ze(o.gain,t,e,.001,r),a.connect(Qe(n,"highpass",7200,.7)).connect(Qe(n,"lowpass",12500,.5)).connect(o),we(n,a,[Vi(n,o,n.hats,i)])}function Cd(n,t,e){const i=t+1.7,s=Un(n,t,i),r=Jt(n);ze(r.gain,t,e*.5,.003,i),s.connect(Qe(n,"highpass",3800,.6)).connect(Qe(n,"lowpass",11e3,.5)).connect(r).connect(n.perc),we(n,s,[r])}function Ld(n,t,e,i){const s=t+e,r=s+.06,a=Un(n,t,r),o=Qe(n,"bandpass",400,1.6);o.frequency.setValueAtTime(400,t),o.frequency.exponentialRampToValueAtTime(6500,s);const u=Jt(n);u.gain.setValueAtTime(0,t),u.gain.linearRampToValueAtTime(i*.02,t+.05),u.gain.exponentialRampToValueAtTime(i*.45,s),u.gain.linearRampToValueAtTime(0,r),a.connect(o).connect(u).connect(n.perc),we(n,a,[u])}function Pd(n,t,e,i,s,r){const a=t+e,o=Un(n,t,a),u=320+700*s,c=Qe(n,"bandpass",u,1.1);c.frequency.setValueAtTime(u,t),c.frequency.exponentialRampToValueAtTime(u*1.5,t+e*.45),c.frequency.exponentialRampToValueAtTime(u*.6,a);const l=Jt(n);l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(i*.13,t+e*.5),l.gain.linearRampToValueAtTime(0,a);const f=n.ctx.createStereoPanner();f.pan.setValueAtTime(-.85*r,t),f.pan.linearRampToValueAtTime(.85*r,a),o.connect(c).connect(l).connect(f).connect(n.ambience),we(n,o,[f])}const Dd={saw:{second:"sawtooth",detune:7,q:n=>2+2.5*n,floor:n=>170+420*n,sweep:n=>600+3600*n,fall:.05,sub:.55},grit:{second:"sawtooth",detune:11,q:n=>3+3*n,floor:n=>240+520*n,sweep:n=>900+3800*n,fall:.07,sub:.5},pluck:{second:"square",detune:4,q:n=>2+1.5*n,floor:n=>140+300*n,sweep:n=>1e3+2800*n,fall:.035,sub:.45}};function Id(n,t,e,i,s,r,a){const o=Je(i),u=t+e,c=u+.08,l=n.ctx.createGain();l.gain.value=.42;const f=te(n,"sawtooth",o,-a.detune,t,c),d=te(n,a.second,o,a.detune,t,c);f.connect(l),d.connect(l);const h=Xn(n,a.q(r)),p=a.floor(r),v=p+a.sweep(r)*(.45+.55*s);h.frequency.setValueAtTime(v,t),h.frequency.setTargetAtTime(p,t+.004,a.fall);const m=Jt(n);m.gain.setValueAtTime(0,t),m.gain.setTargetAtTime(s,t,.003),m.gain.setTargetAtTime(0,u,.009),l.connect(h).connect(m);const g=te(n,"sine",o,0,t,c),x=n.ctx.createGain();x.gain.value=a.sub,g.connect(x).connect(m),m.connect(n.bass),we(n,g,[m])}function Nd(n,t,e,i,s,r){const a=Je(i),o=t+e,u=o+.2,c=te(n,"triangle",a,0,t,u),l=te(n,"sine",a,0,t,u),f=Xn(n,.9),d=420+650*r;f.frequency.setValueAtTime(d*1.8,t),f.frequency.setTargetAtTime(d,t+.005,.12);const h=n.ctx.createGain();h.gain.value=.7;const p=Jt(n);p.gain.setValueAtTime(0,t),p.gain.setTargetAtTime(s*.95,t,.008),p.gain.setTargetAtTime(s*.75,t+.08,.3),p.gain.setTargetAtTime(0,o,.035),c.connect(f).connect(p),l.connect(h).connect(p),p.connect(n.bass),we(n,l,[p])}function Ud(n,t,e,i,s,r,a,o){const u=Je(i),c=t+e,l=c+1.9,f=7+i%5,d=te(n,"sawtooth",u,-f,t,l),h=te(n,"sawtooth",u,f,t,l),p=Xn(n,o?1.3:.6),v=o?380+1400*r:650+2700*r;p.frequency.setValueAtTime(v*.45,t),p.frequency.setTargetAtTime(v,t,.5);const m=Jt(n);m.gain.setValueAtTime(0,t),m.gain.setTargetAtTime(s*.5,t,.13),m.gain.setTargetAtTime(0,c,.27),d.connect(p),h.connect(p),p.connect(m),we(n,d,[Vi(n,m,n.pad,a)])}function Fd(n,t,e,i,s,r,a){const o=Je(i),u=t+e,c=u+2.8,l=9+i%4,f=te(n,"triangle",o,-l,t,c),d=te(n,"triangle",o,l,t,c),h=te(n,"sine",o*2,3,t,c),p=n.ctx.createGain();p.gain.value=.22;const v=Xn(n,.5);v.frequency.value=1500+3e3*r;const m=Jt(n);m.gain.setValueAtTime(0,t),m.gain.setTargetAtTime(s*.9,t,.32),m.gain.setTargetAtTime(0,u,.55),f.connect(v),d.connect(v),h.connect(p).connect(v),v.connect(m),we(n,f,[Vi(n,m,n.pad,a)])}function Od(n,t,e,i,s,r,a){const o=Je(i),u=t+e,c=u+.6,l=te(n,"sine",o,0,t,c),f=te(n,"sine",o,0,t,c),d=Jt(n),h=o*(1.2+1.6*r)*(.5+.5*s);d.gain.setValueAtTime(0,t),d.gain.linearRampToValueAtTime(h,t+.002),d.gain.setTargetAtTime(o*.18,t+.003,.22),f.connect(d).connect(l.frequency);const p=te(n,"sine",o*7.1,0,t,t+.3),v=Jt(n);ze(v.gain,t,s*.05,.001,t+.28);const m=Jt(n);m.gain.setValueAtTime(0,t),m.gain.linearRampToValueAtTime(s*.8,t+.004),m.gain.setTargetAtTime(s*.22,t+.01,.7),m.gain.setTargetAtTime(0,u,.14),l.connect(m),p.connect(v).connect(m),we(n,l,[Vi(n,m,n.pad,a)])}function Bd(n,t,e,i,s,r){const a=Je(e),o=t+.42,u=te(n,"sawtooth",a,-5,t,o),c=te(n,"square",a,5,t,o),l=n.ctx.createGain();l.gain.value=.45;const f=Xn(n,2.2),d=500+500*s;f.frequency.setValueAtTime(d+1200+5200*s,t),f.frequency.setTargetAtTime(d,t+.003,.05);const h=Jt(n);ze(h.gain,t,i*.7,.002,o),u.connect(f),c.connect(l).connect(f),f.connect(h),we(n,u,[Vi(n,h,n.arp,r)])}function zd(n,t,e,i,s,r){const a=Je(e),o=t+.32,u=te(n,"square",a,-4,t,o),c=te(n,"square",a*2,4,t,o),l=n.ctx.createGain();l.gain.value=.3;const f=Xn(n,3),d=900+700*s;f.frequency.setValueAtTime(d+2400+4800*s,t),f.frequency.setTargetAtTime(d,t+.003,.04);const h=Jt(n);ze(h.gain,t,i*.5,.002,o),u.connect(f),c.connect(l).connect(f),f.connect(h),we(n,u,[Vi(n,h,n.arp,r)])}function _l(n,t,e,i,s,r,a,o){const u=Je(e),c=t+o,l=te(n,"sine",u,0,t,c),f=te(n,"sine",u*a,0,t,c),d=Jt(n);d.gain.setValueAtTime(0,t),d.gain.linearRampToValueAtTime(u*(.8+1.4*s),t+.001),d.gain.setTargetAtTime(0,t+.002,o*.12),f.connect(d).connect(l.frequency);const h=Jt(n);ze(h.gain,t,i*.75,.0015,c,.003),l.connect(h),we(n,l,[Vi(n,h,n.arp,r)])}function kd(n,t,e,i,s,r,a){const o=Je(i),u=t+e,c=u+.35,l=[te(n,"sawtooth",o,-8,t,c),te(n,"sawtooth",o,8,t,c),te(n,"square",o,0,t,c)],f=n.ctx.createGain();f.gain.value=.4;const d=Xn(n,1.3),h=Math.min(7e3,o*2.2+700+2600*r);if(d.frequency.setValueAtTime(h*1.7,t),d.frequency.setTargetAtTime(h,t+.01,.09),l[0].connect(d),l[1].connect(d),l[2].connect(f).connect(d),a!==0){const m=Je(i+a);for(const g of l)g.frequency.setValueAtTime(m,t),g.frequency.exponentialRampToValueAtTime(o,t+.05)}let p=null;if(e>.3){p=te(n,"sine",5.6,0,t,c);const m=Jt(n);m.gain.setValueAtTime(0,t+.16),m.gain.linearRampToValueAtTime(13,t+.5),p.connect(m);for(const g of l)m.connect(g.detune)}const v=Jt(n);v.gain.setValueAtTime(0,t),v.gain.setTargetAtTime(s*.5,t,.006),e>.08&&v.gain.setTargetAtTime(s*.4,t+.05,.12),v.gain.setTargetAtTime(0,u,.045),d.connect(v).connect(n.lead),we(n,l[0],[v])}function Pc(n,t,e,i,s,r,a,o){const u=te(n,"sine",i,0,t,e),c=Jt(n);c.gain.setValueAtTime(0,t+r),c.gain.linearRampToValueAtTime(s,t+r+a),u.connect(c);for(const l of o)c.connect(l.detune)}function Dc(n,t,e,i,s){if(i===0)return;const r=Je(e+i),a=Je(e);for(const o of n)o.frequency.setValueAtTime(r,t),o.frequency.exponentialRampToValueAtTime(a,t+s)}function Gd(n,t,e,i,s,r,a){const o=Je(i),u=t+e,c=u+.3,l=[te(n,"square",o,-6,t,c),te(n,"square",o,6,t,c),te(n,"sawtooth",o,0,t,c)],f=n.ctx.createGain();f.gain.value=.3;const d=Xn(n,1.6);d.frequency.value=Math.min(8e3,o*3+1400+2200*r),l[0].connect(d),l[1].connect(d),l[2].connect(f).connect(d),Dc(l,t,i,a,.07),e>.25&&Pc(n,t,c,6.3,16,.1,.25,l);const h=Jt(n);h.gain.setValueAtTime(0,t),h.gain.setTargetAtTime(s*.42,t,.005),h.gain.setTargetAtTime(s*.34,t+.04,.1),h.gain.setTargetAtTime(0,u,.04),d.connect(h).connect(n.lead),we(n,l[0],[h])}function Hd(n,t,e,i,s,r,a){const o=Je(i),u=t+e,c=u+.45,l=[te(n,"triangle",o,0,t,c),te(n,"sine",o*2,0,t,c)],f=n.ctx.createGain();f.gain.value=.16;const d=Xn(n,.7);d.frequency.value=Math.min(6e3,o*3+900+1200*r),l[0].connect(d),l[1].connect(f).connect(d);const h=Un(n,t,c),p=Qe(n,"bandpass",Math.min(9e3,o*2),2.5),v=Jt(n);v.gain.setValueAtTime(0,t),v.gain.setTargetAtTime(s*.05,t,.02),v.gain.setTargetAtTime(s*.02,t+.08,.1),v.gain.setTargetAtTime(0,u,.06),h.connect(p).connect(v),Dc(l,t,i,a,.09),e>.3&&Pc(n,t,c,4.9,20,.18,.4,l);const m=Jt(n);m.gain.setValueAtTime(0,t),m.gain.setTargetAtTime(s*.75,t,.03),m.gain.setTargetAtTime(0,u,.09),d.connect(m).connect(n.lead),v.connect(n.lead),we(n,l[0],[m,v])}function Vd(n,t,e,i,s,r,a){const o=Je(i),u=t+e,c=u+.35,l=[te(n,"square",o,-4,t,c),te(n,"sawtooth",o,4,t,c)],f=n.ctx.createGain();f.gain.value=.5;const d=Xn(n,2.6);d.frequency.setValueAtTime(o*1.3,t),d.frequency.setTargetAtTime(Math.min(5e3,o*3.5+500+900*r),t+.01,.14),l[0].connect(d),l[1].connect(f).connect(d),Dc(l,t,i,a,.1),e>.3&&Pc(n,t,c,4.4,12,.2,.4,l);const h=Jt(n);h.gain.setValueAtTime(0,t),h.gain.setTargetAtTime(s*.5,t,.025),h.gain.setTargetAtTime(0,u,.07),d.connect(h).connect(n.lead),we(n,l[0],[h])}function Wd(n,t,e){const i=t+e,s=Un(n,t,i),r=Qe(n,"bandpass",700,3.5);r.frequency.setValueAtTime(700,t),r.frequency.exponentialRampToValueAtTime(2900,t+e*.55),r.frequency.exponentialRampToValueAtTime(1100,i);const a=Jt(n);a.gain.setValueAtTime(0,t),a.gain.linearRampToValueAtTime(.5,t+.04),a.gain.setValueAtTime(.5,i-.12),a.gain.linearRampToValueAtTime(0,i),s.connect(r).connect(a).connect(n.ambience);const o=te(n,"sine",1700,0,t,i);o.frequency.setValueAtTime(1700,t),o.frequency.exponentialRampToValueAtTime(2500,t+e*.7),o.frequency.exponentialRampToValueAtTime(1500,i);const u=Jt(n);u.gain.setValueAtTime(0,t),u.gain.linearRampToValueAtTime(.012,t+e*.3),u.gain.linearRampToValueAtTime(0,i),o.connect(u).connect(n.ambience),we(n,s,[a,u])}function Xd(n){return n===Rt.hat||n===Rt.openHat||n===Rt.arp||n===Rt.whoosh}const Yd=24;function qd(n,t,e,i){const{voice:s,velocity:r}=t;if(!(r>.001)||!(i>0))return!1;const a=n.voices.active;if(a>=n.maxVoices&&(Xd(s)||a>=n.maxVoices+Yd&&s!==Rt.kick&&s!==Rt.snare))return n.voices.dropped++,!1;switch(s){case Rt.kick:Td(n,e,r);break;case Rt.snare:{const o=n.sound.snare;o==="clap"?Ad(n,e,r,t.tone):o==="soft"?wd(n,e,r,t.tone):bd(n,e,r,t.tone);break}case Rt.hat:gl(n,e,r,t.pan,.05);break;case Rt.openHat:gl(n,e,r,t.pan,Math.min(.32,Math.max(.12,i)));break;case Rt.tom:Rd(n,e,t.midi,r,t.tone);break;case Rt.crash:Cd(n,e,r);break;case Rt.riser:Ld(n,e,i,r);break;case Rt.bass:{const o=n.sound.bass;o==="round"?Nd(n,e,i,t.midi,r,t.tone):Id(n,e,i,t.midi,r,t.tone,Dd[o]);break}case Rt.pad:{const o=n.sound.pad;o==="glass"?Fd(n,e,i,t.midi,r,t.tone,t.pan):o==="keys"?Od(n,e,i,t.midi,r,t.tone,t.pan):Ud(n,e,i,t.midi,r,t.tone,t.pan,o==="dark");break}case Rt.arp:{const o=n.sound.arp;o==="square"?zd(n,e,t.midi,r,t.tone,t.pan):o==="bell"?_l(n,e,t.midi,r,t.tone,t.pan,3.5,.9):o==="mallet"?_l(n,e,t.midi,r,t.tone,t.pan,4,.34):Bd(n,e,t.midi,r,t.tone,t.pan);break}case Rt.lead:{const o=n.sound.lead;o==="square"?Gd(n,e,i,t.midi,r,t.tone,t.glide):o==="flute"?Hd(n,e,i,t.midi,r,t.tone,t.glide):o==="muted"?Vd(n,e,i,t.midi,r,t.tone,t.glide):kd(n,e,i,t.midi,r,t.tone,t.glide);break}case Rt.whoosh:Pd(n,e,i,r,t.tone,t.pan);break}return!0}const Kd=.8,Zd=25,$d=.2,Jd=.15,Qd=.6,jd=.08,tp=70,ep=400,np=.3,vl=.45,ip=600;function sp(n){try{const t=n?.audioSession;t&&t.type!=="playback"&&(t.type="playback")}catch{}}function xl(n){return n<0?0:n>1?1:n}function rp(n={}){const t=n.seed??1;let e=No(n.station)?n.station:Ju,i=pl(ml(e,t),xi[e].song),s=xi[e].sound.bpm,r=Da(i);const a=Ed();let o=xl(n.volume??Kd),u=n.muted??!1,c=null,l=null,f=0,d=0;const h=[];let p=0,v=0,m=!1,g=!1,x=!1,y=!1,M=!1,A=!1,b=null,_=null;const T=()=>c!==null&&!g&&!x&&!y,N=()=>T()&&c!==null&&c.state==="running",w=()=>u?0:o*o,R=(H,it,dt)=>{l&&qd(l,H,Sd(it,f,s),dt*60/s)};function C(){if(!c||!N())return;v++;const H=Math.max(c.currentTime,d);r.advance(or(H,f,s),or(H+$d,f,s),R)}function O(H,it){H.fadeOut(it);const dt={mix:H,timer:setTimeout(()=>{H.dispose(),h.splice(h.indexOf(dt),1)},ip)};h.push(dt)}function P(H){e=H;const it=xi[H];if(i=pl(ml(H,t),it.song),s=it.sound.bpm,!c||!l){r=Da(i);return}const dt=c.currentTime,st=N();d=st?dt+vl:dt;const Tt=or(Math.max(d,f),f,s);r=Da(i,Math.floor(Tt/Ei)*Ei),O(l,dt),l=sl(c,{seed:t,sound:it.sound}),l.setLevel(w(),dt),st?(l.fadeIn(dt,.02),Wd(l,dt,vl),A=!0,C()):A=!1}function z(){b!==null&&clearInterval(b),b=null}function W(){_!==null&&clearTimeout(_),_=null}function V(){if(!c||!l||!N())return;const H=c.outputLatency;p=Number.isFinite(H)&&H>0?Math.min(H,np):0,A||(l.fadeIn(M?c.currentTime:Math.max(c.currentTime,f),M?jd:Qd),M=!0,A=!0),b===null&&(b=setInterval(C,Zd)),C()}function j(H,it){return new Promise(dt=>{const st=()=>{clearTimeout(Tt),dt()},Tt=setTimeout(st,it);H.then(st,st)})}async function I(){const H=c;if(!(!H||!l||g)){if(T()){W(),H.state!=="running"&&await j(H.resume(),ep),V();return}z(),l.fadeOut(H.currentTime),A=!1,W(),_=setTimeout(()=>{_=null,!T()&&!g&&H.state==="running"&&H.suspend().catch(()=>{})},tp)}}function D(){y=document.visibilityState==="hidden",I()}function G(){N()?V():z()}function nt(){if(typeof AudioContext>"u")return!1;sp(globalThis.navigator);try{c=new AudioContext({latencyHint:"interactive"}),l=sl(c,{seed:t,sound:xi[e].sound})}catch(H){return console.warn("audio is unavailable:",H),c&&c.close().catch(()=>{}),c=null,l=null,!1}return l.setLevel(w(),0),f=c.currentTime+Jd,c.addEventListener("statechange",G),typeof document<"u"&&(y=document.visibilityState==="hidden",document.addEventListener("visibilitychange",D)),!0}const yt={beatPosition(){if(!c||!N())return null;const H=a.read(c.currentTime,performance.now()/1e3)-p,it=or(H,f,s);return it>0?it:0},energy(){const H=yt.beatPosition();return H===null?1:i.energyAt(H)}};return{system:{start(){return g||m?Promise.resolve():!c&&!nt()?(m=!0,Promise.resolve()):(x=!1,I())},suspend(){return x=!0,I()},resume(){return x=!1,I()},setVolume(H){o=Number.isFinite(H)?xl(H):o,c&&l&&l.setLevel(w(),c.currentTime)},setMuted(H){u=H,c&&l&&l.setLevel(w(),c.currentTime)},setStation(H){g||!No(H)||H===e||P(H)},get station(){return e},beat:yt,get state(){return g?"closed":m?"unavailable":c?N()?"running":"suspended":"idle"},dispose(){if(!g){g=!0,z(),W();for(const H of h)clearTimeout(H.timer),H.mix.dispose();h.length=0,typeof document<"u"&&document.removeEventListener("visibilitychange",D),c&&(c.removeEventListener("statechange",G),l&&l.dispose(),c.close().catch(()=>{})),c=null,l=null}}},debug(){return!c||!l?null:{contextState:c.state,currentTime:c.currentTime,startTime:f,sampleRate:c.sampleRate,latency:p,activeVoices:l.voices.active,startedVoices:l.voices.started,droppedVoices:l.voices.dropped,emitted:r.stats.emitted,late:r.stats.late,dropped:r.stats.dropped,ticks:v,station:e,bpm:s}}}}function ap(n={}){return rp(n).system}const be={lowrise:0,midtown:1,downtown:2,plaza:3,mega:4},Vn=4,Pn={district:0,palette:1,height:2,seed:3},Sa=4,er=12,Te={cx:0,y0:1,cz:2,sx:3,sy:4,sz:5,style:6,colorA:7,colorB:8,seed:9,flags:10,building:11},Ze={podium:0,shaft:1,glass:2,slab:3,strip:4,crown:5,spire:6,mega:7,kiosk:8},Be={roof:1,street:2,round:4,landmark:8};function le(n,t,e){return n<t?t:n>e?e:n}function Ss(n,t,e){const i=le((e-n)/(t-n),0,1);return i*i*(3-2*i)}function gn(n,t){const e=n%t;if(e>=0)return e;const i=e+t;return i>=t?0:i}function kt(n,t,e){const i=n-t;return i-e*Math.floor(i/e+.5)}function Fi(n,t){return 1-Math.exp(-n*t)}function gs(n,t){return kt(t,n,Math.PI*2)}const cr=.0022,lr=.0045,Ia=.16,op=300,Ml=12,cp=350,lp=40,up=.0015,hp=.01,Sl=8,Qu={Space:"toggle",Escape:"menu",KeyM:"mute",KeyH:"stats",KeyT:"mood",KeyP:"photo",KeyR:"station",Digit1:"viewpoint:0",Digit2:"viewpoint:1",Digit3:"viewpoint:2",Digit4:"viewpoint:3",Digit5:"viewpoint:4",Digit6:"viewpoint:5",Numpad1:"viewpoint:0",Numpad2:"viewpoint:1",Numpad3:"viewpoint:2",Numpad4:"viewpoint:3",Numpad5:"viewpoint:4",Numpad6:"viewpoint:5"},ju=new Set(["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight"]);function fp(n){return ju.has(n)||n in Qu}function ur(n){const t=Math.abs(n);return t>Ia?Math.sign(n)*((t-Ia)/(1-Ia)):0}class dp{state={forward:0,right:0,up:0,boost:!1,lookYaw:0,lookPitch:0,turn:0,tilt:0,panYaw:0,panPitch:0,zoom:1};keys=new Set;touches=[];touchXs=[];touchYs=[];look=!1;tapId=-1;tapValid=!1;tapMouse=!1;tapStart=0;tapX=0;tapY=0;lastTapEnd=-1/0;lastTapMouse=!1;lastTapX=0;lastTapY=0;anchorId=-1;touchX=0;touchY=0;mouseDown=!1;padForward=0;padRight=0;padUp=0;padTurn=0;padTilt=0;padBoost=!1;keyDown(t){if(t.ctrlKey||t.metaKey||t.altKey)return null;const e=Qu[t.code];return e!==void 0?t.repeat?null:e:(ju.has(t.code)&&(this.keys.add(t.code),this.refresh()),null)}keyUp(t){this.keys.delete(t.code)&&this.refresh()}get tourLook(){return this.look}setTourLook(t){t!==this.look&&(this.look=t,this.tapValid=!1,this.lastTapEnd=-1/0,this.state.panYaw=0,this.state.panPitch=0,this.state.zoom=1,this.refresh())}pointerDown(t){if(t.pointerType==="mouse"){if((t.button??0)!==0)return;this.mouseDown=!0,this.tapBegin(t,!0);return}this.touches.includes(t.pointerId)||(this.touches.push(t.pointerId),this.touchXs.push(t.clientX),this.touchYs.push(t.clientY),this.touches.length===1?(this.anchor(t),this.tapBegin(t,!1)):this.tapValid=!1,this.refresh())}pointerMove(t,e){const i=this.state;if(t.pointerType==="mouse"){if(this.look){if(!this.mouseDown)return;this.tapTrack(t),i.panYaw-=(t.movementX??0)*cr,i.panPitch-=(t.movementY??0)*cr;return}if(!e&&!this.mouseDown)return;i.lookYaw-=(t.movementX??0)*cr,i.lookPitch-=(t.movementY??0)*cr;return}const s=this.touches.indexOf(t.pointerId);if(s<0)return;const r=this.touchXs[s],a=this.touchYs[s];if(this.touchXs[s]=t.clientX,this.touchYs[s]=t.clientY,this.look){if(this.tapTrack(t),this.touches.length===1)i.panYaw-=(t.clientX-r)*lr,i.panPitch-=(t.clientY-a)*lr;else if(s<2){const o=1-s,u=this.touchXs[o],c=this.touchYs[o],l=Math.hypot(r-u,a-c),f=Math.hypot(t.clientX-u,t.clientY-c);l>Sl&&f>Sl&&(i.zoom*=l/f)}s===0&&this.anchor(t);return}if(s===0){if(this.anchorId!==t.pointerId){this.anchor(t);return}i.lookYaw-=(t.clientX-this.touchX)*lr,i.lookPitch-=(t.clientY-this.touchY)*lr,this.touchX=t.clientX,this.touchY=t.clientY}}anchor(t){this.anchorId=t.pointerId,this.touchX=t.clientX,this.touchY=t.clientY}pointerUp(t,e=!1){if(t.pointerType==="mouse")return(t.button??0)!==0?null:(this.mouseDown=!1,this.tapEnd(t,e));const i=this.touches.indexOf(t.pointerId);if(i<0)return null;this.touches.splice(i,1),this.touchXs.splice(i,1),this.touchYs.splice(i,1);const s=this.tapEnd(t,e);return this.refresh(),s}wheel(t){if(!this.look)return!1;const e=t.deltaMode??0,i=t.deltaY*(e===1?16:e===2?400:1),s=t.ctrlKey?hp:up;return this.state.zoom*=Math.exp(le(i*s,-1,1)),!0}tapBegin(t,e){this.tapId=t.pointerId,this.tapMouse=e,this.tapValid=this.look&&t.timeStamp!==void 0,this.tapStart=t.timeStamp??0,this.tapX=t.clientX,this.tapY=t.clientY,(!this.tapValid||e!==this.lastTapMouse||this.tapStart-this.lastTapEnd>cp||Math.hypot(this.tapX-this.lastTapX,this.tapY-this.lastTapY)>lp)&&(this.lastTapEnd=-1/0)}tapTrack(t){this.tapValid&&t.pointerId===this.tapId&&Math.hypot(t.clientX-this.tapX,t.clientY-this.tapY)>Ml&&(this.tapValid=!1)}tapEnd(t,e){if(t.pointerId!==this.tapId)return null;const i=t.timeStamp,s=this.tapValid&&!e&&this.look&&i!==void 0&&i-this.tapStart<=op&&Math.hypot(t.clientX-this.tapX,t.clientY-this.tapY)<=Ml;return this.tapValid=!1,this.tapId=-1,s?this.lastTapEnd>-1/0?(this.lastTapEnd=-1/0,"takeover"):(this.lastTapEnd=i,this.lastTapMouse=this.tapMouse,this.lastTapX=this.tapX,this.lastTapY=this.tapY,null):(this.lastTapEnd=-1/0,null)}gamepad(t,e,i,s,r,a,o){this.padRight=ur(t),this.padForward=-ur(e),this.padTurn=-ur(i),this.padTilt=-ur(s),this.padUp=le(a,0,1)-le(r,0,1),this.padBoost=o,this.refresh()}reset(){this.keys.clear(),this.touches.length=0,this.touchXs.length=0,this.touchYs.length=0,this.mouseDown=!1,this.anchorId=-1,this.tapId=-1,this.tapValid=!1,this.lastTapEnd=-1/0,this.padForward=this.padRight=this.padUp=this.padTurn=this.padTilt=0,this.padBoost=!1,this.state.lookYaw=0,this.state.lookPitch=0,this.state.panYaw=0,this.state.panPitch=0,this.state.zoom=1,this.refresh()}get active(){const t=this.state;return t.forward!==0||t.right!==0||t.up!==0||t.turn!==0||t.tilt!==0||t.lookYaw!==0||t.lookPitch!==0}axis(t,e){return(this.keys.has(t)?1:0)-(this.keys.has(e)?1:0)}refresh(){const t=this.state,e=this.keys,i=this.look?0:this.touches.length,s=i>0?1:0;t.forward=le(this.axis("KeyW","KeyS")+this.axis("ArrowUp","ArrowDown")+s+this.padForward,-1,1),t.right=le(this.axis("KeyD","KeyA")+this.padRight,-1,1),t.up=le(this.axis("KeyE","KeyQ")+this.padUp,-1,1),t.turn=le(this.axis("ArrowLeft","ArrowRight")+this.padTurn,-1,1),t.tilt=le(this.padTilt,-1,1),t.boost=e.has("ShiftLeft")||e.has("ShiftRight")||i>1||this.padBoost}}const pp=350;function mp(n){const t=n;return!t||typeof t.tagName!="string"?!1:t.isContentEditable===!0||/^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test(t.tagName)}function gp(n,t,e){const i=n.ownerDocument,s=i.defaultView??window;let r=0,a=i.pointerLockElement===n,o=!1,u=-1/0;const c=()=>{const w=performance.now();w-u<pp||(u=w,e("menu"))},l=w=>{if(!fp(w.code)||w.ctrlKey||w.metaKey||w.altKey)return;if(w.code==="Escape"){w.repeat||c();return}if(mp(w.target))return;w.preventDefault();const R=t.keyDown(w);R!==null&&e(R)},f=w=>t.keyUp(w),d=()=>t.reset(),h=()=>{i.visibilityState==="hidden"&&t.reset()},p=()=>{if(i.pointerLockElement!==n)try{const w=n.requestPointerLock();w instanceof Promise&&w.catch(()=>{})}catch{}},v=w=>{w.pointerType==="mouse"?w.button===0&&!t.tourLook&&p():w.preventDefault();try{n.setPointerCapture(w.pointerId)}catch{}t.pointerDown(w)},m=w=>t.pointerMove(w,i.pointerLockElement===n),g=(w,R)=>{const C=t.pointerUp(w,R);C!==null&&(w.pointerType==="mouse"&&p(),e(C))},x=w=>g(w,!1),y=w=>g(w,!0),M=w=>{t.wheel(w)&&w.preventDefault()},A=()=>{const w=i.pointerLockElement===n;a&&!w&&!o&&c(),o=!1,a=w},b=()=>{r++},_=()=>{r=Math.max(0,r-1),r===0&&t.gamepad(0,0,0,0,0,0,!1)},T=n.style.touchAction;n.style.touchAction="none",s.addEventListener("keydown",l),s.addEventListener("keyup",f),s.addEventListener("blur",d),i.addEventListener("visibilitychange",h),i.addEventListener("pointerlockchange",A),n.addEventListener("pointerdown",v),n.addEventListener("pointermove",m),n.addEventListener("pointerup",x),n.addEventListener("pointercancel",y),n.addEventListener("wheel",M,{passive:!1}),s.addEventListener("gamepadconnected",b),s.addEventListener("gamepaddisconnected",_);const N=()=>{i.pointerLockElement===n&&(o=!0,i.exitPointerLock())};return{detach(){N(),s.removeEventListener("keydown",l),s.removeEventListener("keyup",f),s.removeEventListener("blur",d),i.removeEventListener("visibilitychange",h),i.removeEventListener("pointerlockchange",A),n.removeEventListener("pointerdown",v),n.removeEventListener("pointermove",m),n.removeEventListener("pointerup",x),n.removeEventListener("pointercancel",y),n.removeEventListener("wheel",M),s.removeEventListener("gamepadconnected",b),s.removeEventListener("gamepaddisconnected",_),n.style.touchAction=T,t.reset()},poll(){if(r===0)return;const w=s.navigator.getGamepads();for(let R=0;R<w.length;R++){const C=w[R];if(!C||!C.connected||C.axes.length<4)continue;const O=C.buttons;t.gamepad(C.axes[0],C.axes[1],C.axes[2],C.axes[3],O[6]?.value??0,O[7]?.value??0,(O[0]?.pressed??!1)||(O[5]?.pressed??!1));return}},release:N}}function Pe(n){const t=gn(n,Mt);return t>=Mt?0:t}const Ic=1.8,$s=1500,_p=45,vp=300,xp=3.5,yl=3,un=1.5,Mp=1/120,Sp=1.5,yp=96;function Ep(){return{x:Mt/2,y:200,z:Mt/2,vx:0,vy:0,vz:0,yaw:0,pitch:0}}const Fn={x:0,y:0,z:0};function Tp(n,t){return _p*(1+le(n,0,$s)/vp)*(t?xp:1)}function th(n,t,e,i,s){const r=Math.hypot(e,i,s),a=Math.min(yp,Math.max(1,Math.ceil(r/Sp)));let o=e/a,u=i/a,c=s/a,l=!1;for(let f=0;f<a;f++){const d=t.x+o,h=t.y+u,p=t.z+c;if(Fn.x=d,Fn.y=h,Fn.z=p,n.collide(Fn,Ic)){const v=Fn.x-d,m=Fn.y-h,g=Fn.z-p,x=Math.hypot(v,m,g);if(x>1e-9){const y=v/x,M=m/x,A=g/x,b=t.vx*y+t.vy*M+t.vz*A;b<0&&(t.vx-=b*y,t.vy-=b*M,t.vz-=b*A);const _=o*y+u*M+c*A;_<0&&(o-=_*y,u-=_*M,c-=_*A)}l=!0}t.x=Fn.x,t.y=Fn.y,t.z=Fn.z}return t.y>$s&&(t.y=$s,t.vy>0&&(t.vy=0)),t.x=Pe(t.x),t.z=Pe(t.z),l}function bp(n,t,e,i,s,r,a){if(!(a>0))return!1;const o=Math.cos(t.pitch),u=Math.sin(t.pitch),c=Math.sin(t.yaw),l=Math.cos(t.yaw);let f=-c*o*e+l*i,d=u*e+s*.7,h=-l*o*e-c*i;const p=Math.hypot(f,d,h);p>1&&(f/=p,d/=p,h/=p);const v=Math.max(1,Math.ceil(a/Mp-1e-9)),m=a/v,g=Math.exp(-yl*m),x=(1-g)/yl;let y=!1;for(let M=0;M<v;M++){const A=Tp(t.y+t.vy*m*.5,r),b=f*A,_=d*A,T=h*A,N=t.vx-b,w=t.vy-_,R=t.vz-T;t.vx=b+N*g,t.vy=_+w*g,t.vz=T+R*g,th(n,t,b*m+N*x,_*m+w*x,T*m+R*x)&&(y=!0)}return y}function Na(n,t,e,i,s,r,a,o){if(!(o>0))return!1;let u=t.x-e,c=t.y-i,l=t.z-s;u-=Mt*Math.floor(u/Mt+.5),l-=Mt*Math.floor(l/Mt+.5);const f=Math.hypot(u,c,l);if(f>a){const y=a/f;u*=y,c*=y,l*=y}const d=Math.exp(-r*o),h=t.vx+r*u,p=t.vy+r*c,v=t.vz+r*l,m=(u+h*o)*d-u,g=(c+p*o)*d-c,x=(l+v*o)*d-l;return t.vx=(h-r*(u+h*o))*d,t.vy=(p-r*(c+p*o))*d,t.vz=(v-r*(l+v*o))*d,th(n,t,m,g,x)}function hr(n,t,e,i,s){const r=Math.exp(-i*s),a=t.v+i*e,o=(e+a*s)*r;return t.v=(a-i*(e+a*s))*r,n+(o-e)}const Js=2.6,Ua=1.4,eh=3.5,Ap=3.5,wp=6,Fa=6,Rp=.24,Cp=11,Lp=.05,Oa=Js*1.06,qi=.26,Pp=.45,Dp=.3,Ds=20,nh=1.5,Ip=[1/9,2/9,0,2/9,1/9],Np=nh+eh+.1,Up=8,Fp=7,Kn=0,Ki=1,Zi=2,fr=3,$i=4,dr=5,pr=6,mr=7,Ba=8,za=9,ka=10,Ga=11,Ha=12,en=13,El=256,Ji=0,Op=1,Tl=2,hn=[0,-1,0,1],fn=[-1,0,1,0],ge={canyon:0,skim:1,high:2,mega:3},Va=0,Bp=1;function ih(){return{x:0,y:0,z:0,yaw:0,pitch:0,roll:0,vx:0,vy:0,vz:0,speed:0}}function bl(n){const t=Js;if(n<=-t)return 0;if(n>=t)return n;const e=(t-Math.abs(n))**3/(6*t*t);return n<=0?e:n+e}function Nc(n,t){let e=0,i=200;for(let s=0;s<40;s++){const r=(e+i)/2;let a=!1;for(let o=-200;o<=200&&!a;o++){const u=o/200*Js;a=r*bl(u)<=n&&r*bl(-u)<=t}a?e=r:i=r}return e}const Uo=Cc.corridorHalf-Ap,Fo=Yu.corridorHalf-wp,zp=Nc(Uo,Uo)*.97,kp=Nc(Uo,Fo)*.97,Gp=Nc(Fo,Fo)*.97,Hp=[zp,kp,Gp];function Qi(n){return n-_t*Math.floor(n/_t+.5)}function Vp(n){return 1-Ss(.9,Math.PI,Math.abs(n))}class Wp{plan;seg=new Float64Array(El*en);count=0;cursor=0;dropped=!1;megaCount;megaX;megaZ;megaH;megaCellX;megaCellZ;start={x:0,y:0,z:0,heading:0};startSeed=0;canonical=!0;rng;gx=0;gy=0;gz=0;gt=0;pH=0;pLen=0;pY1=0;pV=0;pCorner=0;pLook=Ji;pLookX=0;pLookZ=0;pLookH=0;pLookS=0;nTurn=0;nLen=0;nY1=0;nV=0;nLook=Ji;nLookX=0;nLookZ=0;nLookH=0;nLookS=0;scene=ge.canyon;legsLeft=0;legsMax=0;sceneY=0;megaIndex=-1;megaPhase=Va;megaDone=!1;orbitLeft=0;orbitTop=0;ring=0;targetIx=0;targetIz=0;lastMega=-1;olderMega=-1;nearD=0;ox=0;oy=0;oz=0;ovx=0;ovy=0;ovz=0;bx=0;bz=0;tap=ih();constructor(t,e){this.plan=t;const i=t.landmarks.filter(s=>s.kind==="megatower");this.megaCount=i.length,this.megaX=Float64Array.from(i,s=>s.x),this.megaZ=Float64Array.from(i,s=>s.z),this.megaH=Float64Array.from(i,s=>s.height),this.megaCellX=Int32Array.from(i,s=>s.cellX),this.megaCellZ=Int32Array.from(i,s=>s.cellZ),this.rng=Ti(e),this.restart(null,e)}restart(t,e){if(t===null){const i=this.plan.landmarks.find(a=>a.kind==="downtown"),s=i?i.cellX:_t/2,r=i?i.cellZ:_t/2;this.canonical=!0,this.start.x=Math.round(s/He)*He*Et,this.start.y=150,this.start.z=Math.ceil((r+4)/He)*He*Et,this.start.heading=0}else this.canonical=!1,this.start.x=t.x,this.start.y=t.y,this.start.z=t.z,this.start.heading=t.heading&3;this.startSeed=e,this.rewind()}rewind(){const t=this.start;this.rng=Ti(this.startSeed),this.count=0,this.cursor=0,this.dropped=!1,this.megaIndex=-1,this.megaDone=!1,this.lastMega=-1,this.olderMega=-1;const e=t.heading,i=(e&1)===0;this.gx=i?Math.round(t.x/Et)*Et:t.x,this.gz=i?t.z:Math.round(t.z/Et)*Et,this.gy=t.y,this.gt=0,this.pH=e;const s=i?this.gz:this.gx,a=e>=2?Math.ceil(s/Et-1e-9)*Et:Math.floor(s/Et+1e-9)*Et,o=Math.abs(a-s);if(this.pCorner=0,this.pLook=Ji,this.pLookS=0,this.canonical)this.scene=ge.canyon,this.sceneY=125,this.legsLeft=2,this.legsMax=4,this.pLen=o+2*He*Et,this.pY1=115,this.pV=38;else{const f=zn(Math.round((i?this.gx:this.gz)/Et));t.y<40?(this.scene=ge.skim,this.sceneY=Math.max(Fa,Math.min(t.y,9)),this.pV=32):t.y<330?(this.scene=ge.canyon,this.sceneY=le(t.y,55,185),this.pV=f?36:29):(this.scene=ge.high,this.sceneY=le(t.y,520,680),this.pV=46),this.legsLeft=2,this.legsMax=6,this.pLen=o+Et*this.rng.int(1,3),this.pY1=t.y+le(this.sceneY-t.y,-qi*this.pLen,qi*this.pLen)}const u=this.count*en,c=this.seg,l=(this.pY1-this.gy)/this.pLen*this.pV;c[u+Kn]=-Ds,c[u+Ki]=Ds,c[u+Zi]=this.gx-hn[e]*this.pV*Ds,c[u+fr]=this.gy-l*Ds,c[u+$i]=this.gz-fn[e]*this.pV*Ds,c[u+dr]=hn[e]*this.pV,c[u+pr]=l,c[u+mr]=fn[e]*this.pV,c[u+Ba]=Ji,c[u+za]=0,c[u+ka]=0,c[u+Ga]=0,c[u+Ha]=0,this.count=1}cellHeight(t,e){const i=(t%_t+_t)%_t,s=(e%_t+_t)%_t;return this.plan.cells[(s*_t+i)*Vn+Pn.height]}interest(t,e,i){let s=0;for(let r=3;r<=6;r+=3){const a=t+hn[i]*r,o=e+fn[i]*r;s+=this.cellHeight(a-1,o-1)+this.cellHeight(a,o-1)+this.cellHeight(a-1,o)+this.cellHeight(a,o)}return s/8}cellsToAvenue(t,e,i){const s=(((i&1)===0?e:t)%He+He)%He;return i>=2?He-s:s===0?He:s}nearestMega(t,e){let i=-1,s=1/0;for(let r=0;r<this.megaCount;r++){const a=Math.hypot(kt(this.megaX[r],t,Mt),kt(this.megaZ[r],e,Mt));a<s&&(s=a,i=r)}return this.nearD=s,i}lookAtMega(t,e){this.nLook=Tl,this.nLookX=this.megaX[t],this.nLookZ=this.megaZ[t],this.nLookH=this.megaH[t],this.nLookS=e}pickScene(t,e,i,s){const r=this.rng,a=this.megaDone?ge.mega:this.scene;this.megaDone=!1;let o=a===ge.canyon?0:3.5,u=a===ge.skim?0:3,c=a===ge.high?0:1.5;const l=a===ge.mega||this.megaCount===0?0:2.5;a===ge.mega&&(c=2.5,u=3,o=2.5);const f=r.next()*(o+u+c+l);f<o?(this.scene=ge.canyon,this.sceneY=r.range(60,180),this.legsLeft=r.int(3,5),this.legsMax=this.legsLeft):f<o+u?(this.scene=ge.skim,this.sceneY=r.range(Fa,9),this.legsLeft=r.int(2,3),this.legsMax=this.legsLeft+6):f<o+u+c?(this.scene=ge.high,this.sceneY=r.range(520,680),this.legsLeft=r.int(2,4),this.legsMax=this.legsLeft+5):(this.scene=ge.mega,this.megaPhase=Va,this.sceneY=s>350?s:r.range(120,220),this.legsLeft=1,this.legsMax=1,this.ring=r.chance(.7)?1:0,this.pickMega(t,e,i))}pickMega(t,e,i){const s=i+1&3;let r=1/0;for(let a=0;a<this.megaCount;a++)if(!(a===this.lastMega&&this.megaCount>1||a===this.olderMega&&this.megaCount>2))for(let o=0;o<4;o++){const u=2*this.ring+1,c=this.megaCellX[a]-this.ring+(o&1)*u,l=this.megaCellZ[a]-this.ring+(o>>1)*u,f=Qi(c-t),d=Qi(l-e),h=f*hn[i]+d*fn[i],p=f*hn[s]+d*fn[s];let v=Math.abs(h)+Math.abs(p)+this.rng.next()*1.5;h<0?v+=8:h===0&&(v+=3),p!==0&&(v+=2),Math.abs(h)+Math.abs(p)<3&&(v+=20),v<r&&(r=v,this.megaIndex=a,this.targetIx=c,this.targetIz=l)}}decide(){const t=this.pH,e=this.gx+hn[t]*this.pLen,i=this.gz+fn[t]*this.pLen,s=this.pY1,r=Math.round(e/Et),a=Math.round(i/Et);if(this.nLook=Ji,this.nLookS=0,this.scene!==ge.mega&&(this.legsLeft<=0||this.legsMax<=0)&&this.pickScene(r,a,t,s),this.scene===ge.mega){this.decideMega(r,a,t,e,s,i);return}const o=this.rng,u=this.scene,c=(t&1)===0,l=zn(c?r:a),f=zn(c?a:r);let d;u===ge.canyon?d=f?l?.65:.8:l?.2:.1:l?d=f?u===ge.skim?.3:.45:.03:d=f?.85:.04;const h=(1-d)*(30+this.interest(r,a,t)),p=.5*d*(30+this.interest(r,a,t+1&3)),v=.5*d*(30+this.interest(r,a,t+3&3)),m=o.next()*(h+p+v),g=m<h?0:m<h+p?1:-1,x=t+g+4&3,y=g===0?l:f,M=this.cellsToAvenue(r,a,x);let A;u===ge.canyon?A=o.chance(.7)?M>=2?M:M+He:o.int(2,4):y?A=M+(M<He||o.chance(.5)?He:0):A=M;const b=A*Et,_=u===ge.canyon?le(this.sceneY+o.range(-25,25),45,200):this.sceneY,T=s+le(_-s,-qi*b,qi*b);(u===ge.canyon||Math.abs(s-this.sceneY)<25)&&this.legsLeft--,this.legsMax--;const N=(s+T)/2;let w;u===ge.canyon?w=y?o.range(34,40):o.range(27,31):u===ge.skim?w=N<40?o.range(30,36):o.range(40,46):w=N>250?o.range(50,60):o.range(40,46);const R=e+hn[x]*b*.5,C=i+fn[x]*b*.5,O=this.nearestMega(R,C),P=u===ge.canyon?.45:u===ge.high?.55:.3;O>=0&&this.nearD<1100&&o.chance(P)?this.lookAtMega(O,o.range(.45,.7)):N>300&&(x&1)===1&&o.chance(.6)&&(this.nLook=Op,this.nLookS=.6),this.nTurn=g,this.nLen=b,this.nY1=T,this.nV=w}decideMega(t,e,i,s,r,a){const o=this.rng,u=this.megaIndex,c=i+1&3;if(this.megaPhase===Va){const x=Qi(this.targetIx-t),y=Qi(this.targetIz-e),M=x*hn[i]+y*fn[i],A=x*hn[c]+y*fn[c];if(M!==0||A!==0){let b=0,_=1;M>0?_=M:A!==0?(b=A>0?1:-1,_=Math.abs(A)):b=o.chance(.5)?1:-1;const T=i+b+4&3,N=_*Et,w=zn((T&1)===0?t:e);this.nTurn=b,this.nLen=N,this.nY1=r+le(this.sceneY-r,-qi*N,qi*N),this.nV=w?o.range(36,42):o.range(28,32);const R=s+hn[T]*N*.5,C=a+fn[T]*N*.5,O=Math.hypot(kt(this.megaX[u],R,Mt),kt(this.megaZ[u],C,Mt));O<1300&&this.lookAtMega(u,O<500?.75:.55);return}this.megaPhase=Bp,this.orbitLeft=this.ring>0?o.int(2,4):o.int(3,4),this.orbitTop=this.megaH[u]*o.range(.42,.58),r>this.orbitTop-100&&(this.orbitTop=Math.min(this.megaH[u]*.85,r+120))}if(this.orbitLeft<=0){const x=this.cellsToAvenue(t,e,i),y=(x<2?x+He:x)*Et;this.nTurn=0,this.nLen=y,this.nY1=r+Math.min(30,.1*y),this.nV=o.range(38,44),this.lastMegaVisited(u),this.scene=ge.canyon,this.megaDone=!0,this.legsLeft=0;return}const l=(2*this.ring+1)*Et,f=Qi(t-this.megaCellX[u]+this.ring),d=Qi(e-this.megaCellZ[u]+this.ring),h=f===0?3:1,p=d===0?2:0;let v;i===h||i===p?v=i:v=(i+2&3)===h?p:h;const m=v-i+4&3;this.nTurn=m===0?0:m===1?1:-1;const g=(this.ring>0?Dp:Pp)*l;this.nLen=l,this.nY1=r+le((this.orbitTop-r)/this.orbitLeft,-g,g),this.nV=this.ring>0?o.range(36,42):32,this.lookAtMega(u,.9),this.orbitLeft--}lastMegaVisited(t){this.olderMega=this.lastMega,this.lastMega=t}push(t,e,i,s){const r=this.count*en,a=this.seg,o=this.pH;a[r+Kn]=this.gt,a[r+Ki]=t/e,a[r+Zi]=this.gx+hn[o]*i,a[r+fr]=this.gy+s*i,a[r+$i]=this.gz+fn[o]*i,a[r+dr]=hn[o]*e,a[r+pr]=s*e,a[r+mr]=fn[o]*e,a[r+Ba]=this.pLook,a[r+za]=this.pLookX,a[r+ka]=this.pLookZ,a[r+Ga]=this.pLookH,a[r+Ha]=this.pLookS,this.gt+=t/e,this.count++}step(){this.decide();const t=this.pH;let e=0;if(this.nTurn!==0){const o=this.gx+hn[t]*this.pLen,u=this.gz+fn[t]*this.pLen,c=Math.round(o/Et),l=Math.round(u/Et),f=(t&1)===0,d=(zn(f?c:l)?1:0)+(zn(f?l:c)?1:0);e=Math.min(Hp[d],.5*(this.pV+this.nV))}const i=this.pLen,s=(this.pY1-this.gy)/i,r=this.pCorner>0?this.pCorner*Oa:0,a=e>0?e*Oa:0;if(r+a>i){let o=i/(2*Oa);this.pCorner>0&&(o=Math.min(o,this.pCorner)),e>0&&(o=Math.min(o,e)),this.push(i,o,0,s)}else if(i-r-a<12)if(r>0&&a>0){const o=i*r/(r+a);this.push(o,this.pCorner,0,s),this.push(i-o,e,o,s)}else this.push(i,r>0?this.pCorner:e,0,s);else r>0&&this.push(r,this.pCorner,0,s),this.push(i-r-a,this.pV,r,s),a>0&&this.push(a,e,i-a,s);this.gx+=hn[t]*i,this.gz+=fn[t]*i,this.gy=this.pY1,this.pH=t+this.nTurn+4&3,this.pLen=this.nLen,this.pY1=this.nY1,this.pV=this.nV,this.pCorner=e,this.pLook=this.nLook,this.pLookX=this.nLookX,this.pLookZ=this.nLookZ,this.pLookH=this.nLookH,this.pLookS=this.nLookS,Math.abs(this.gx)>2*Mt&&this.rebase(Zi,Math.round(this.gx/Mt)*Mt,!0),Math.abs(this.gz)>2*Mt&&this.rebase($i,Math.round(this.gz/Mt)*Mt,!1)}rebase(t,e,i){for(let s=0;s<this.count;s++)this.seg[s*en+t]-=e;i?this.gx-=e:this.gz-=e}ensure(t){const e=this.seg;for(this.dropped&&t-Np<e[Kn]&&this.rewind();this.gt<t+Fp;){if(this.count>El-4){let i=0;for(;i<this.count-1&&e[i*en+Kn]+e[i*en+Ki]<t-Up;)i++;if(i===0)return;e.copyWithin(0,i*en,this.count*en),this.count-=i,this.cursor=Math.max(0,this.cursor-i),this.dropped=!0}this.step()}}find(t){const e=this.seg;let i=Math.min(this.cursor,this.count-1);for(;i>0&&e[i*en+Kn]>t;)i--;for(;i<this.count-1&&e[i*en+Kn]+e[i*en+Ki]<=t;)i++;return this.cursor=i,i}raw(t){const e=this.find(t)*en,i=this.seg,s=t-i[e+Kn];this.ox=i[e+Zi]-this.bx+i[e+dr]*s,this.oy=i[e+fr]+i[e+pr]*s,this.oz=i[e+$i]-this.bz+i[e+mr]*s}smooth(t){const e=this.seg,i=Js,s=t+i;let r=t-i,a=this.find(r),o=0,u=0,c=0,l=0,f=0,d=0;for(;r<s;){const h=a*en,p=e[h+Kn],v=a<this.count-1?p+e[h+Ki]:1/0;let m=Math.min(s,v);r<t&&m>t&&(m=t);const g=m-r,x=(1-Math.abs(r-t)/i)/i,y=(1-Math.abs(m-t)/i)/i,M=(x+y)/2,A=r-p,b=m-p,_=(A+b)/2,T=e[h+Zi]-this.bx,N=e[h+fr],w=e[h+$i]-this.bz,R=e[h+dr],C=e[h+pr],O=e[h+mr],P=g/6;o+=P*(x*(T+R*A)+4*M*(T+R*_)+y*(T+R*b)),u+=P*(x*(N+C*A)+4*M*(N+C*_)+y*(N+C*b)),c+=P*(x*(w+O*A)+4*M*(w+O*_)+y*(w+O*b));const z=g*M;l+=z*R,f+=z*C,d+=z*O,r=m,r>=v&&a++}this.ox=o,this.oy=u,this.oz=c,this.ovx=l,this.ovy=f,this.ovz=d}leftAccel(t,e,i){const s=Js;this.raw(t-s);let r=this.ox,a=this.oz;return this.raw(t),r-=2*this.ox,a-=2*this.oz,this.raw(t+s),r+=this.ox,a+=this.oz,-(r*e+a*i)/(s*s)}sample(t,e){this.ensure(t),this.pose(t,e);const i=this.tap;let s=0,r=e.pitch/3,a=e.roll/3;for(let o=0;o<5;o++){const u=Ip[o];u!==0&&(this.pose(t+(o-2)*.5*nh,i),s+=u*gs(e.yaw,i.yaw),r+=u*i.pitch,a+=u*i.roll)}e.yaw=kt(e.yaw+s,0,Math.PI*2),e.pitch=r,e.roll=a}pose(t,e){const i=this.seg,s=this.find(t)*en;this.bx=i[s+Zi],this.bz=i[s+$i],this.smooth(t+Ua);const r=this.ox,a=this.oy,o=this.oz;this.smooth(t);const u=this.ox,c=this.oy,l=this.oz,f=this.ovx,d=this.ovy,h=this.ovz,p=r-u,v=a-c,m=o-l,g=Math.atan2(-p,-m),y=.55*Math.atan2(v,Math.hypot(p,m))-.17*Ss(150,600,c)+.05*(1-Ss(Fa,50,c)),M=Math.hypot(f,h),A=M>1e-6?-h/M:1,b=M>1e-6?f/M:0,_=.25*this.leftAccel(t,A,b)+.5*this.leftAccel(t+Ua/2,A,b)+.25*this.leftAccel(t+Ua,A,b),T=Rp*Math.tanh(_/Cp),N=eh,w=Pe(Pe(this.bx)+u),R=Pe(Pe(this.bz)+l);let C=0,O=0;const P=t+N;let z=t-N,W=this.find(z);for(;z<P;){const V=W*en,j=W<this.count-1?i[V+Kn]+i[V+Ki]:1/0;let I=Math.min(P,j);z<t&&I>t&&(I=t);const D=i[V+Ba];if(D!==Ji){const G=(1-Math.abs(z-t)/N)/N,nt=(1-Math.abs(I-t)/N)/N,yt=(I-z)*.5*(G+nt)*i[V+Ha];let U=0,H=Lp;if(D===Tl){const st=kt(i[V+za],w,Mt),Tt=kt(i[V+ka],R,Mt),Xt=Math.hypot(st,Tt);U=Math.atan2(-st,-Tt),H=Math.atan2(le(.35*(.85*i[V+Ga]-c),-.3*Xt,.42*Xt),Math.max(Xt,1))}const it=gs(g,U),dt=Vp(it);C+=yt*dt*it,O+=yt*dt*(H-y)}z=I,z>=j&&W++}e.x=w,e.y=c,e.z=R,e.yaw=kt(g+C,0,Math.PI*2),e.pitch=le(y+O,-1.2,1.2),e.roll=T,e.vx=f,e.vy=d,e.vz=h,e.speed=Math.hypot(f,d,h)}}function Al(n,t,e,i){return Math.atan2(-kt(e,n,Mt),-kt(i,t,Mt))}function Li(n,t,e,i,s){return{x:Pe(n),y:t,z:Pe(e),yaw:i,pitch:s,roll:0,fov:Oi}}function Xp(n,t,e){const i=t*Et,s=e*Et;let r=0,a=0,o=0;for(let c=6;c<Et;c+=6)for(let l=6;l<Et;l+=6){const f=i+l,d=s+c,h=n.heightAt(f,d);h<=r||n.heightAt(f-5,d)!==h||n.heightAt(f+5,d)!==h||n.heightAt(f,d-5)!==h||n.heightAt(f,d+5)!==h||(r=h,a=f,o=d)}if(r<=0)return null;let u=o;for(;u>s&&n.heightAt(a,u-1)===r;)u-=1;return{x:a,y:r+2.4,z:Math.min(o,u+3)}}function Yp(n){const t={x:Mt/2,z:Mt/2,height:300,cellX:_t/2,cellZ:_t/2},e=n.landmarks.find(p=>p.kind==="downtown")??t,i=n.landmarks.find(p=>p.kind==="megatower")??e;let s=e,r=1/0;for(const p of n.landmarks){if(p.kind!=="plaza")continue;const v=Math.hypot(kt(p.x,e.x,Mt),kt(p.z,e.z,Mt));v<r&&(r=v,s=p)}const a=Math.round(e.cellX/He)*He*Et,o=Xp(n,e.cellX,e.cellZ),u=(i.cellX+1)*Et,c=i.z+1.5*Et,l=(s.cellX+1)*Et,f=(s.cellZ+1)*Et,d=[{name:"Sunset Avenue",pose:Li(a,2.4,(e.cellZ+1.5)*Et,0,.07)},{name:"Downtown Canyon",pose:Li(a,120,(e.cellZ+3.5)*Et,0,.02)},{name:"Rooftop",pose:o?Li(o.x,o.y,o.z,.25,-.1):Li(a,Math.max(60,e.height+4),(e.cellZ+.5)*Et,.5,-.14)},{name:"Panorama",pose:Li(a,900,e.z+1500,0,-.3)},{name:"Megatower",pose:Li(u,Math.max(120,i.height*.5),c,.35*Al(u,c,i.x,i.z),.12)},{name:"Plaza",pose:Li(l,70,f,Al(l,f,s.x,s.z),-.5)}],h={x:0,y:0,z:0};for(const p of d){h.x=p.pose.x,h.y=p.pose.y,h.z=p.pose.z;for(let v=0;v<4&&n.collide(h,Ic+.2);v++);p.pose.x=Pe(h.x),p.pose.y=h.y,p.pose.z=Pe(h.z)}return d}const qp=30,Wa=1,wl=2.5,Rl=.6,Cl=1.3,Kp=5,Zp=25,$p=85,Ll=1.6,Jp=14,Qp=3,Pl=Math.PI/180,Xa=1.6,Ya=120,jp=1.1,tm=.8,qa=9,Pi=Math.PI*2,ve={tour:0,free:1,join:2,blend:3,ease:4};function Dl(n){const t=le(n,0,1);return t*t*t*(t*(t*6-15)+10)}class em{viewpoints;input=new dp;plan;seed;tour;onAction;sample=ih();free=Ep();probe={x:0,y:0,z:0};joinStart={x:0,y:0,z:0,heading:0};yawRate={v:0};pitchRate={v:0};binding=null;phase;reduced;rate;bank;started=!1;lastTime=NaN;tourT=0;epoch=0;idle=0;freeRoll=0;fovKick=0;lookYawRate={v:0};lookPitchRate={v:0};lookYaw=0;lookPitch=0;lookIdle=0;tourFov=Oi;lens=Oi;ox=0;oy=0;oz=0;oYaw=0;oPitch=0;oRoll=0;ovx=0;ovy=0;ovz=0;joinX=0;joinY=0;joinZ=0;joinYaw=0;joinPitch=0;joinT=0;blendT=0;joinLimit=qa;viaActive=!1;viaY=0;easeT=0;easeIndex=0;fromX=0;fromY=0;fromZ=0;fromYaw=0;fromPitch=0;fromRoll=0;constructor(t,e){this.plan=t,this.seed=e.seed??t.seed,this.onAction=e.onAction,this.reduced=e.reducedMotion??!1,this.rate=this.reduced?Rl:1,this.bank=this.reduced?0:1,this.phase=e.mode==="free"?ve.free:ve.tour,this.tour=new Wp(t,this.seed),this.viewpoints=Yp(t),this.input.setTourLook(this.mode==="tour"),this.writeTour()}get mode(){return this.phase===ve.free||this.phase===ve.ease?"free":"tour"}get speed(){return Math.hypot(this.ovx,this.ovy,this.ovz)}get reducedMotion(){return this.reduced}get resumeSuggested(){return this.phase===ve.free&&this.idle>=qp}setReducedMotion(t){this.reduced=t}setMode(t){t!==this.mode&&(t==="free"?this.takeOver():this.startJoin())}warpTo(t,e,i,s,r){const a=this.mode,o=this.free;o.x=Pe(t),o.y=le(e,8,$s-10),o.z=Pe(i),o.vx=o.vy=o.vz=0,o.yaw=s,o.pitch=le(r,-un,un),this.freeRoll=0,this.phase=ve.free,this.idle=0,this.dropLook(),this.writeFree(),a!=="free"&&this.emit("mode")}goToViewpoint(t){if(!this.viewpoints[t]||!Number.isInteger(t))return;const i=this.mode;this.fromX=this.ox,this.fromY=this.oy,this.fromZ=this.oz,this.fromYaw=this.oYaw,this.fromPitch=this.oPitch,this.fromRoll=this.oRoll,this.easeIndex=t,this.easeT=0,this.idle=0,this.phase=ve.ease,this.dropLook(),this.reduced&&this.arrive(),i!=="free"&&this.emit("mode"),this.emit(`viewpoint:${t}`)}attachInput(t){this.binding?.detach();const e=gp(t,this.input,i=>this.handleKey(i));return this.binding=e,()=>{e.detach(),this.binding===e&&(this.binding=null)}}handleKey(t){t==="toggle"?this.setMode(this.mode==="tour"?"free":"tour"):t==="takeover"?this.setMode("free"):t.startsWith("viewpoint:")?this.goToViewpoint(Number(t.slice(10))):this.emit(t)}emit(t){this.onAction&&this.onAction(t)}takeOver(){const t=this.free;this.phase!==ve.join?(t.x=this.ox,t.y=this.oy,t.z=this.oz,t.vx=this.ovx,t.vy=this.ovy,t.vz=this.ovz,t.yaw=this.oYaw,t.pitch=le(this.oPitch,-un,un),this.freeRoll=this.oRoll):(t.yaw=kt(t.yaw+this.lookYaw,0,Pi),t.pitch=le(t.pitch+this.lookPitch,-un,un)),this.phase=ve.free,this.idle=0,this.dropLook(),this.emit("mode")}dropLook(){this.lookYaw=this.lookPitch=0,this.lookYawRate.v=this.lookPitchRate.v=0,this.lookIdle=0,this.tourFov=Oi,this.input.setTourLook(this.mode==="tour")}applyLook(t){const e=this.input.state;if(e.panYaw!==0||e.panPitch!==0?(this.lookYaw=kt(this.lookYaw+e.panYaw,0,Pi),this.lookPitch+=e.panPitch,this.lookIdle=0,this.lookYawRate.v=this.lookPitchRate.v=0):(this.lookIdle+=t,this.lookIdle>Kp&&(this.lookYaw=hr(this.lookYaw,this.lookYawRate,this.lookYaw,Ll,t),this.lookPitch=hr(this.lookPitch,this.lookPitchRate,this.lookPitch,Ll,t))),this.lookPitch=le(this.lookPitch,-un-this.oPitch,un-this.oPitch),this.oYaw=kt(this.oYaw+this.lookYaw,0,Pi),this.oPitch+=this.lookPitch,e.zoom!==1&&e.zoom>0){const i=Math.atan(Math.tan(this.tourFov*Pl*.5)*e.zoom);this.tourFov=le(2*i/Pl,Zp,$p)}}clearTo(t,e,i){const s=this.free,r=kt(t,s.x,Mt),a=e-s.y,o=kt(i,s.z,Mt),u=Math.max(1,Math.ceil(Math.hypot(r,a,o)/1.5)),c=this.probe;for(let l=1;l<=u;l++){const f=l/u;if(c.x=s.x+r*f,c.y=s.y+a*f,c.z=s.z+o*f,this.plan.collide(c,1))return!1}return!0}startJoin(){const t=this.free;this.phase===ve.ease&&(t.x=this.ox,t.y=this.oy,t.z=this.oz,t.vx=t.vy=t.vz=0,t.yaw=this.oYaw,t.pitch=le(this.oPitch,-un,un),this.freeRoll=this.oRoll);const e=Pe(t.x),i=Pe(t.z),s=Math.floor(e/Et),r=Math.floor(i/Et),a=e-s*Et,o=i-r*Et;let u=Math.max(t.y,3),c=-1,l=1/0,f=0,d=1/0;for(let M=0;M<4;M++){const A=M===0?a:M===1?Et-a:M===2?o:Et-o;if(A<d&&(d=A,f=M),A>=l)continue;const b=M===0?s*Et:M===1?(s+1)*Et:e,_=M===2?r*Et:M===3?(r+1)*Et:i;this.clearTo(b,u,_)&&(c=M,l=A)}if(this.viaActive=!1,this.joinLimit=qa,c<0){c=f;const M=this.plan.cells[(r*_t+s)*Vn+Pn.height]*Sa;u=Math.min($s-20,Math.max(u,M+25)),this.viaActive=!0,this.viaY=u,this.joinLimit=qa+(u-t.y)/50}const h=c<2,p=c===0?s*Et:c===1?(s+1)*Et:e,v=c===2?r*Et:c===3?(r+1)*Et:i,m=Math.hypot(t.vx,t.vz)>3,g=m?t.vx:-Math.sin(t.yaw),x=m?t.vz:-Math.cos(t.yaw),y=this.joinStart;y.x=p,y.y=u,y.z=v,y.heading=h?x<=0?0:2:g<=0?1:3,this.epoch++,this.tour.restart(y,ci(this.seed,this.epoch)),this.tour.sample(0,this.sample),this.joinX=this.sample.x,this.joinY=this.sample.y,this.joinZ=this.sample.z,this.joinYaw=this.sample.yaw,this.joinPitch=this.sample.pitch,this.joinT=0,this.tourT=0,this.yawRate.v=0,this.pitchRate.v=0,this.phase=ve.join,this.input.setTourLook(!0),this.binding?.release(),this.emit("mode")}arrive(){const t=this.viewpoints[this.easeIndex].pose,e=this.free;e.x=t.x,e.y=t.y,e.z=t.z,e.vx=e.vy=e.vz=0,e.yaw=t.yaw,e.pitch=t.pitch,this.freeRoll=0,this.phase=ve.free,this.writeFree()}update(t,e){const i=t.dt>0?t.dt:0,s=i===0&&t.time!==this.lastTime;this.lastTime=t.time,this.binding?.poll();const r=this.input.state;if(!this.started&&(this.started=!0,this.phase===ve.free)){const c=this.free;c.x=Pe(e.x),c.y=e.y,c.z=Pe(e.z),c.yaw=e.yaw,c.pitch=le(e.pitch,-un,un),this.writeFree()}switch(this.rate+=((this.reduced?Rl:1)-this.rate)*Fi(2,i),this.bank+=((this.reduced?0:1)-this.bank)*Fi(2,i),this.phase!==ve.free&&this.phase!==ve.ease&&this.input.active&&this.takeOver(),s&&(this.phase===ve.join||this.phase===ve.blend)&&(this.phase=ve.tour),this.phase){case ve.tour:this.tourT=s?t.time:this.tourT+i*this.rate,this.writeTour();break;case ve.free:this.updateFree(i);break;case ve.join:this.updateJoin(i);break;case ve.blend:this.updateBlend(i);break;default:this.updateEase(i)}const a=this.mode==="tour";a&&this.applyLook(i),r.lookYaw=0,r.lookPitch=0,r.panYaw=0,r.panPitch=0,r.zoom=1;const o=this.phase===ve.free&&!this.reduced?7*Ss(90,420,this.speed):0;this.fovKick+=(o-this.fovKick)*Fi(3,i);const u=a?this.tourFov:Oi;this.lens+=(u-this.lens)*Fi(a?Jp:Qp,i),Math.abs(u-this.lens)<.01&&(this.lens=u),e.x=this.ox,e.y=this.oy,e.z=this.oz,e.yaw=this.oYaw,e.pitch=this.oPitch,e.roll=this.oRoll,e.fov=Math.round((this.lens+this.fovKick)*20)/20}writeTour(){const t=this.sample;this.tour.sample(this.tourT,t),this.ox=t.x,this.oy=t.y,this.oz=t.z,this.oYaw=t.yaw,this.oPitch=t.pitch,this.oRoll=t.roll*this.bank,this.ovx=t.vx*this.rate,this.ovy=t.vy*this.rate,this.ovz=t.vz*this.rate}writeFree(){const t=this.free;this.ox=t.x,this.oy=t.y,this.oz=t.z,this.oYaw=t.yaw,this.oPitch=t.pitch,this.oRoll=this.freeRoll,this.ovx=t.vx,this.ovy=t.vy,this.ovz=t.vz}updateFree(t){const e=this.free,i=this.input.state;e.yaw=kt(e.yaw+i.lookYaw+i.turn*Cl*t,0,Pi),e.pitch=le(e.pitch+i.lookPitch+i.tilt*Cl*t,-un,un),bp(this.plan,e,i.forward,i.right,i.up,i.boost,t);const s=e.vx*Math.cos(e.yaw)-e.vz*Math.sin(e.yaw),r=-.07*this.bank*le(s/70,-1,1);this.freeRoll+=(r-this.freeRoll)*Fi(4,t),this.idle=this.input.active?0:this.idle+t,this.writeFree()}turnTowards(t,e,i){const s=this.free,r=jp*(this.reduced?.7:1);s.yaw=kt(hr(s.yaw,this.yawRate,gs(t,s.yaw),r,i),0,Pi),s.pitch=hr(s.pitch,this.pitchRate,s.pitch-e,r,i),this.freeRoll-=this.freeRoll*Fi(4,i)}updateJoin(t){const e=this.free;this.joinT+=t,this.viaActive?(Na(this.plan,e,e.x,this.viaY,e.z,Xa,Ya,t),Math.abs(e.y-this.viaY)<6&&(this.viaActive=!1)):Na(this.plan,e,this.joinX,this.joinY,this.joinZ,Xa,Ya,t),this.turnTowards(this.joinYaw,this.joinPitch,t),this.writeFree();const i=Math.hypot(kt(this.joinX,e.x,Mt),this.joinY-e.y,kt(this.joinZ,e.z,Mt));(!this.viaActive&&i<2.5&&Math.hypot(e.vx,e.vy,e.vz)<6&&Math.abs(gs(this.joinYaw,e.yaw))<.6&&this.joinT>=tm||this.joinT>this.joinLimit)&&(this.phase=ve.blend,this.blendT=0,this.tourT=0)}updateBlend(t){const e=this.free,i=this.sample;this.blendT+=t,this.tourT+=t*this.rate,this.tour.sample(this.tourT,i),Na(this.plan,e,this.joinX,this.joinY,this.joinZ,Xa,Ya,t),this.turnTowards(i.yaw,i.pitch,t);const s=Dl(this.blendT/wl),r=this.probe;r.x=e.x+kt(i.x,e.x,Mt)*s,r.y=e.y+(i.y-e.y)*s,r.z=e.z+kt(i.z,e.z,Mt)*s,this.plan.collide(r,Ic),this.ox=Pe(r.x),this.oy=r.y,this.oz=Pe(r.z),this.oYaw=kt(e.yaw+gs(e.yaw,i.yaw)*s,0,Pi),this.oPitch=e.pitch+(i.pitch-e.pitch)*s,this.oRoll=this.freeRoll*(1-s)+i.roll*this.bank*s,this.ovx=e.vx+(i.vx*this.rate-e.vx)*s,this.ovy=e.vy+(i.vy*this.rate-e.vy)*s,this.ovz=e.vz+(i.vz*this.rate-e.vz)*s,this.blendT>=wl&&(this.phase=ve.tour)}updateEase(t){if(this.easeT=t>0?this.easeT+t:Wa,this.easeT>=Wa){this.arrive();return}const e=this.viewpoints[this.easeIndex].pose,i=Dl(this.easeT/Wa),s=kt(e.x,this.fromX,Mt),r=kt(e.z,this.fromZ,Mt),a=this.ox,o=this.oy,u=this.oz;this.ox=Pe(this.fromX+s*i),this.oy=this.fromY+(e.y-this.fromY)*i,this.oz=Pe(this.fromZ+r*i),this.oYaw=kt(this.fromYaw+gs(this.fromYaw,e.yaw)*i,0,Pi),this.oPitch=this.fromPitch+(e.pitch-this.fromPitch)*i,this.oRoll=this.fromRoll*(1-i),this.ovx=kt(this.ox,a,Mt)/t,this.ovy=(this.oy-o)/t,this.ovz=kt(this.oz,u,Mt)/t}}function nm(n,t={}){return new em(n,t)}const ni=(n,t)=>(t+_t)%_t*_t+(n+_t)%_t;function im(n,t){const e=Math.abs(kt(n%_t,t%_t,_t)),i=Math.abs(kt(Math.floor(n/_t),Math.floor(t/_t),_t));return Math.max(e,i)}function Il(n,t,e,i){const s=_t/i,r=t/i,a=e/i,o=Math.floor(r),u=Math.floor(a),c=Ss(0,1,r-o),l=Ss(0,1,a-u),f=(m,g)=>gi(n,(m%s+s)%s,(g%s+s)%s),d=f(o,u),h=f(o+1,u),p=f(o,u+1),v=f(o+1,u+1);return d+(h-d)*c+(p-d)*l+(d-h-p+v)*c*l}const sm=[[0,.28],[1,.28],[2,.18],[3,.12],[4,.08],[5,.04],[6,.02]];function rm(n){let t=0;for(const[e,i]of sm)if(t+=i,n<t)return e;return 0}function am(n,t){const e=[];for(let h=0;e.length<3&&h<200;h++){const p=t.range(0,_t),v=t.range(0,_t);e.every(g=>Math.hypot(kt(p,g.x,_t),kt(v,g.z,_t))>13)&&e.push({x:p,z:v,sigma:t.range(3.2,4.6),gain:e.length===0?1:t.range(.78,.95)})}const i=new Float32Array(_t*_t);let s=0;for(let h=0;h<_t;h++)for(let p=0;p<_t;p++){let v=0;for(const g of e){const x=kt(p+.5,g.x,_t),y=kt(h+.5,g.z,_t);v=Math.max(v,g.gain*Math.exp(-(x*x+y*y)/(2*g.sigma*g.sigma)))}v=v*.82+.3*Il(n^81,p+.5,h+.5,5)*(.35+v)+.06*gi(n,p,h,11);const m=ni(p,h);i[m]=Math.min(1,v),i[m]>i[s]&&(s=m)}const r=new Uint8Array(_t*_t);for(let h=0;h<r.length;h++){const p=i[h];r[h]=p>.6?be.downtown:p>.3?be.midtown:be.lowrise}const a=[],o=Array.from({length:_t*_t},(h,p)=>p).sort((h,p)=>gi(n,h,21)-gi(n,p,21));for(const h of o){if(a.length>=12)break;const p=i[h];p<.18||p>.85||h===s||a.every(v=>im(h,v)>=7)&&a.push(h)}for(const h of a)r[h]=be.mega;const u=[],c=h=>r[h]===be.plaza||r[h]===be.mega,l=h=>{const p=h%_t,v=Math.floor(h/_t);return[ni(p+1,v),ni(p-1,v),ni(p,v+1),ni(p,v-1)]},f=h=>c(h)||h===s||l(h).some(p=>r[p]===be.plaza)?!1:(r[h]=be.plaza,u.push(h),!0);for(const h of a){const p=l(h),v=Math.floor(gi(n,h,31)*4);for(let m=0;m<4&&!f(p[(v+m)%4]);m++);}for(const h of o){if(u.length>=80)break;gi(n,h,41)<.06&&f(h)}const d=new Uint8Array(_t*_t*Vn);for(let h=0;h<_t;h++)for(let p=0;p<_t;p++){const v=ni(p,h),m=v*Vn;d[m+Pn.district]=r[v];const g=(Il(n^119,p+.5,h+.5,4)*.75+gi(n,p,h,51)*.25)%1;d[m+Pn.palette]=rm(g),d[m+Pn.seed]=Math.floor(gi(n,p,h,61)*256)}return{cells:d,field:i,megaCells:a,plazaCells:u,peakCell:s}}function om(n,t){return n[t*Vn+Pn.district]}function Nl(n,t,e,i){const s=n===0?e:-e;return gn(t*Et+s*i,Mt)}function cm(){const n=[];for(const t of[0,1])for(let e=0;e<_t;e++){const i=Hs(e),s=zn(e)?"avenue":"street";for(let a=0;a<i.lanes.length;a++)for(const o of[1,-1])n.push({kind:s,axis:t,fixed:Nl(t,e,o,i.lanes[a]),y:0,dir:o,line:e,slot:a});if(!zn(e))continue;const r=t===0?Ro:Co;for(let a=0;a<r.length;a++)for(const o of[1,-1])n.push({kind:"sky",axis:t,fixed:Nl(t,e,o,Mf),y:r[a],dir:o,line:e,slot:a})}return n}function Uc(n,t){return{x0:n*Et+Hs(n).corridorHalf,x1:(n+1)*Et-Hs(n+1).corridorHalf,z0:t*Et+Hs(t).corridorHalf,z1:(t+1)*Et-Hs(t+1).corridorHalf}}function Ul(n,t,e,i){const s=[];let r=0;for(let c=0;c<t;c++){const l=i.range(.8,1.25);s.push(l),r+=l}const a=n-e*(t-1),o=[];let u=0;for(let c=0;c<t;c++){const l=a*s[c]/r;o.push([u,l]),u+=l+e}return o}const lm=[Ze.shaft,Ze.glass,Ze.slab,Ze.strip],Fl=[Ze.podium,Ze.slab,Ze.shaft,Ze.podium];function um(n,t){const e=[],i=[],s=t.cells;for(let a=0;a<_t;a++)for(let o=0;o<_t;o++){const u=a*_t+o,c=om(s,u),l=t.field[u],f=s[u*Vn+Pn.palette],d=Uc(o,a),h=d.x1-d.x0,p=d.z1-d.z0;let v=0;const m=(x,y,M,A,b,_,T,N,w,R,C)=>{e.push(x,y,M,A,b,_,T,N,w,n.next(),R,C),v=Math.max(v,y+b)},g=()=>{const x=n.chance(.65)?f:n.int(0,4);let y=n.int(0,5);return y===x&&(y=(y+1)%5),[x,y]};if(c===be.plaza){if(n.chance(.6)){const[x,y]=g();for(const M of[-1,1])for(const A of[-1,1]){if(n.chance(.3))continue;const b=n.range(8,14),_=i.length,T=(d.x0+d.x1)/2+M*(h/2-b/2-n.range(3,9)),N=(d.z0+d.z1)/2+A*(p/2-b/2-n.range(3,9)),w=n.range(4,8);m(T,0,N,b,w,b,Ze.kiosk,x,y,Be.roof|Be.street,_),i.push({id:_,cell:u,district:c,x:T,z:N,baseX:b,baseZ:b,topX:b,topZ:b,top:w,spireTop:0,hasCrown:!1,round:!1,colorA:x,colorB:y,segments:[]})}}}else if(c===be.mega){const x=i.length,[y,M]=g(),A=(d.x0+d.x1)/2,b=(d.z0+d.z1)/2,_=n.range(600,900),T=n.int(5,7);let N=h-8,w=p-8;const R=N,C=w;let O=0;const P=[],z=.8,W=_*(1-z)/(1-Math.pow(z,T));for(let D=0;D<T;D++){const G=W*Math.pow(z,D),nt=Be.landmark|(D===0?Be.street:0);m(A,O,b,N,G,w,Ze.mega,y,M,nt,x),P.push({y0:O,h:G,sx:N,sz:w}),O+=G,N*=n.range(.78,.88),w*=n.range(.78,.88)}const V=n.range(10,18);m(A,O,b,N,V,w,Ze.crown,y,M,Be.landmark|Be.roof,x);const j=O+V,I=n.range(90,160);m(A,j,b,6,I,6,Ze.spire,y,M,Be.landmark,x),i.push({id:x,cell:u,district:c,x:A,z:b,baseX:R,baseZ:C,topX:N,topZ:w,top:j,spireTop:j+I,hasCrown:!0,round:!1,colorA:y,colorB:M,segments:P})}else{let x,y,M;if(c===be.lowrise)x=n.int(2,4),y=n.int(2,4),M=n.range(4,8);else if(c===be.midtown)x=n.int(1,3),y=n.int(1,3),M=n.range(5,10),x===1&&y===1&&(x=2);else{const _=n.next();x=_<.2?1:2,y=_<.2||_<.6?1:2,_>=.2&&_<.6&&n.chance(.5)&&(x=1,y=2),M=n.range(8,14)}const A=Ul(h,x,M,n),b=Ul(p,y,M,n);for(const[_,T]of A)for(const[N,w]of b){if(c===be.lowrise&&n.chance(.04))continue;const R=n.range(.5,3);let C=T-R*2,O=w-R*2;if(C<10||O<10)continue;const P=d.x0+_+T/2,z=d.z0+N+w/2,W=i.length,[V,j]=g(),I=C,D=O;let G=0,nt=!1,yt=!1,U=0;if(c===be.lowrise){const H=12+Math.pow(n.next(),1.6)*50;if(n.chance(.7))m(P,0,z,C,H,O,n.pick(Fl),V,j,Be.roof|Be.street,W),G=H;else{const it=H*n.range(.35,.55);m(P,0,z,C,it,O,Ze.podium,V,j,Be.street,W),C*=n.range(.6,.85),O*=n.range(.6,.85),m(P,it,z,C,H-it,O,n.pick(Fl),V,j,Be.roof,W),G=H}}else{const H=c===be.downtown,it=le(H?(l-.6)/.4:(l-.3)/.3,0,1),dt=H?170+(.5*it+.5*Math.pow(n.next(),1.2))*320:55+(.35*it+.65*Math.pow(n.next(),1.3))*150,st=n.pick(lm);nt=n.chance(H?.12:.06);let Tt=Be.street;if(n.chance(H?.7:.6)){const $t=H?n.range(12,24):n.range(8,18);m(P,0,z,C,$t,O,Ze.podium,V,j,Be.street,W),G=$t,Tt=0;const Ft=H?n.range(4,10):n.range(3,8);C=Math.max(10,C-Ft*2),O=Math.max(10,O-Ft*2)}nt&&(C=Math.min(C,O),O=C);const Xt=nt?Be.round:0,Ct=n.chance(H?.7:.35),Gt=Ct?n.range(4,8):0,Qt=H?n.int(0,3):n.chance(.3)?1:0;let Ut=dt-G-Gt;for(let $t=0;$t<=Qt;$t++){const Ft=$t===Qt,pe=Ft?Ut:Ut*n.range(.45,.65),ee=Xt|($t===0?Tt:0)|(Ft&&!Ct?Be.roof:0);if(m(P,G,z,C,pe,O,st,V,j,ee,W),G+=pe,Ut-=pe,!Ft){const Ve=n.range(.74,.88);C=Math.max(8,C*Ve),O=Math.max(8,O*Ve)}}if(Ct){const $t=Math.max(6,C-3),Ft=Math.max(6,O-3);m(P,G,z,$t,Gt,Ft,Ze.crown,V,j,Xt|Be.roof,W),G+=Gt,yt=!0,C=$t,O=Ft}if(n.chance(H?.3:.1)){const $t=n.range(2.5,4),Ft=n.range(30,90);m(P,G,z,$t,Ft,$t,Ze.spire,V,j,0,W),U=G+Ft}}i.push({id:W,cell:u,district:c,x:P,z,baseX:I,baseZ:D,topX:C,topZ:O,top:G,spireTop:U,hasCrown:yt,round:nt,colorA:V,colorB:j,segments:[]})}}s[u*Vn+Pn.height]=Math.min(255,Math.round(v/Sa))}const r=new Float32Array(e);return{boxes:r,boxCount:r.length/er,buildings:i}}function hm(n,t){const e=new Int32Array(_t*_t+1),i=new Int32Array(t);for(let a=0;a<t;a++){const o=a*er,u=Math.floor(gn(n[o+Te.cx],Mt)/Et),c=Math.floor(gn(n[o+Te.cz],Mt)/Et);i[a]=c*_t+u,e[i[a]+1]++}for(let a=0;a<_t*_t;a++)e[a+1]+=e[a];const s=e.slice(0,_t*_t),r=new Int32Array(t);for(let a=0;a<t;a++)r[s[i[a]]++]=a;return{start:e,list:r}}const fm=Cc.corridorHalf-1;function dm(n,t,e,i){const s=gn(e,Mt),r=gn(i,Mt),a=Math.floor(r/Et)*_t+Math.floor(s/Et);let o=0;for(let u=t.start[a];u<t.start[a+1];u++){const c=t.list[u]*er,l=s-n[c+Te.cx],f=r-n[c+Te.cz],d=n[c+Te.sx]/2,h=n[c+Te.sz]/2;(n[c+Te.flags]&Be.round?l*l+f*f<=Math.min(d,h)*Math.min(d,h):Math.abs(l)<=d&&Math.abs(f)<=h)&&(o=Math.max(o,n[c+Te.y0]+n[c+Te.sy]))}return o}function pm(n,t,e,i,s,r,a,o){const u=gn(e,Mt),c=gn(s,Mt),l=Math.floor((u-r)/Et),f=Math.floor((u+r)/Et),d=Math.floor((c-o)/Et),h=Math.floor((c+o)/Et);for(let p=d;p<=h;p++)for(let v=l;v<=f;v++){const m=(p+_t)%_t*_t+(v+_t)%_t,g=u-Math.floor(v/_t)*Mt,x=c-Math.floor(p/_t)*Mt;for(let y=t.start[m];y<t.start[m+1];y++){const M=t.list[y]*er;if(Math.abs(g-n[M+Te.cx])>r+n[M+Te.sx]/2||Math.abs(x-n[M+Te.cz])>o+n[M+Te.sz]/2)continue;const A=n[M+Te.y0]+n[M+Te.sy]/2;if(!(Math.abs(i-A)>a+n[M+Te.sy]/2))return!0}}return!1}function mm(n,t,e,i){const s=Math.min(i,fm);let r=!1;e.y<s&&(e.y=s,r=!0);const a=gn(e.x,Mt),o=gn(e.z,Mt),u=Math.floor(o/Et)*_t+Math.floor(a/Et);let c=a,l=e.y,f=o;for(let d=t.start[u];d<t.start[u+1];d++){const h=t.list[d]*er,p=n[h+Te.cx],v=n[h+Te.cz],m=n[h+Te.sx]/2,g=n[h+Te.sz]/2,x=n[h+Te.y0],y=x+n[h+Te.sy];if(l-s>=y||l+s<=x)continue;if(n[h+Te.flags]&Be.round){const R=Math.min(m,g),C=c-p,O=f-v,P=Math.hypot(C,O);if(P>=R+s)continue;if(l>=y){P<=R&&(l=y+s,r=!0);continue}const z=y-l,W=R+s-P;l>x&&z+s<W?l=y+s:P>1e-6?(c=p+C/P*(R+s),f=v+O/P*(R+s)):c=p+R+s,r=!0;continue}const M=Math.max(p-m,Math.min(c,p+m)),A=Math.max(x,Math.min(l,y)),b=Math.max(v-g,Math.min(f,v+g)),_=c-M,T=l-A,N=f-b,w=_*_+T*T+N*N;if(!(w>=s*s)){if(w>1e-10){const R=Math.sqrt(w),C=(s-R)/R;c+=_*C,l+=T*C,f+=N*C}else{const R=c-(p-m),C=p+m-c,O=f-(v-g),P=v+g-f,z=y-l,W=Math.min(R,C,O,P,z);W===z?l=y+s:W===R?c=p-m-s:W===C?c=p+m+s:W===O?f=v-g-s:f=v+g+s}r=!0}}return r&&(e.x+=c-a,e.y=l,e.z+=f-o),r}function gm(n){const t=n===0?Ro:Co,e=[];for(const i of[55,...Ro,...Co,470])t.every(s=>Math.abs(s-i)>=38)&&e.push(i);return e}function _m(n,t,e,i,s){const r=[],a=(l,f,d,h,p,v,m,g,x)=>{r.push({kind:l,x:gn(f,Mt),y:d,z:gn(h,Mt),w:p,h:v,d:m,yaw:g,color:x,seed:n.next()})},o=(l,f,d,h,p,v)=>{const m=Math.abs(Math.sin(v))<.5;return!pm(i,s,l,f,d,m?h/2+1:2.5,p/2+1,m?2.5:h/2+1)},u=l=>t.cells[l*Vn+Pn.height]*Sa,c=l=>t.cells[l*Vn+Pn.palette];for(const l of e){if(l.district===be.plaza)continue;const f=l.district===be.mega;if(l.spireTop>0?a("roofLight",l.x,l.spireTop+.8,l.z,f?3:1.6,0,0,0,6):l.top>=140&&a("roofLight",l.x,l.top+1.5,l.z,1.2,0,0,0,6),f){a("pillar",l.x,l.spireTop,l.z,n.range(7,10),2600,0,0,l.colorA);for(let p=1;p<l.segments.length;p+=2){const v=l.segments[p];a("ticker",l.x,v.y0+v.h*.6,l.z,v.sx/2+2,n.range(9,14),v.sz/2+2,0,p%4===1?l.colorA:l.colorB)}continue}(l.district===be.midtown||l.district===be.downtown)&&l.spireTop===0&&l.top>=60&&n.chance(.07)&&a("searchlight",l.x,l.top+.5,l.z,n.range(700,1400),n.int(1,3),0,n.range(0,Math.PI*2),n.chance(.5)?7:l.colorA),l.district===be.downtown&&l.hasCrown&&l.spireTop===0&&n.chance(.1)&&a("laser",l.x,l.top+1,l.z,n.range(1400,2400),n.int(5,9),0,n.range(0,Math.PI*2),n.chance(.5)?l.colorA:5);const h=Math.min(l.baseX,l.baseZ);if(h>=24&&n.chance(l.top<=130?.08:.2)){const p=Math.min(70,Math.max(24,h*n.range(.9,1.5))),v=p*n.range(.4,.6),m=l.top+8+v/2+n.range(0,20),g=n.int(0,3)*(Math.PI/2);o(l.x,m,l.z,p,v,g)&&a("holoPanel",l.x,m,l.z,p,v,0,g,n.chance(.6)?l.colorA:l.colorB)}}for(const l of t.plazaCells){const f=Uc(l%_t,Math.floor(l/_t)),d=(f.x0+f.x1)/2,h=(f.z0+f.z1)/2,p=c(l);if(n.chance(.75)&&a("holoObject",d,n.range(55,110),h,n.range(20,38),0,0,0,p),n.chance(.55)&&a("pillar",d,0,h,n.range(3.5,6),n.range(1600,2200),0,0,p),n.chance(.5)){const v=n.int(2,4),m=n.range(0,Math.PI*2);for(let g=0;g<v;g++){const x=m+g/v*Math.PI*2;a("searchlight",d+Math.cos(x)*18,.5,h+Math.sin(x)*18,n.range(900,1500),1,0,x,7)}}}for(const l of[0,1])for(let f=0;f<_t;f++){const d=zn(f),h=d?gm(l):[];for(let p=0;p<_t;p++){const v=l===0?ni(p,f):ni(f,p),m=1+2.5*t.field[v];if(!n.chance((d?.09:.04)*m))continue;const g=(p+.5)*Et,x=f*Et,y=l===0?g:x,M=l===0?x:g,A=(l===0?Math.PI/2:0)+(n.chance(.5)?Math.PI:0),b=d?34:18,_=d?15:n.range(28,46),T=d?n.pick(h):n.range(30+_/2,260);o(y,T,M,b,_,A)&&a("holoPanel",y,T,M,b,_,0,A,n.chance(.5)?c(v):n.int(0,4))}}for(const l of e){if(l.district!==be.mega)continue;const f=l.cell%_t,d=Math.floor(l.cell/_t),h=[[1,0],[-1,0],[0,1],[0,-1]],p=n.int(0,3);for(let v=0;v<2;v++){const[m,g]=h[(p+v*2+(v===1?1:0))%4],x=ni(f+m,d+g),y=n.range(90,120),M=n.range(40,52),A=(f+m+.5)*Et,b=(d+g+.5)*Et,_=u(x)+45+M/2,T=m!==0?Math.PI/2:0;o(A,_,b,y,M,T)&&a("holoPanel",A,_,b,y,M,0,T,v===0?l.colorA:l.colorB)}}return r}function vm(n){const t=Ti(n),e=am(n,t.fork(1)),i=um(t.fork(2),e),s=hm(i.boxes,i.boxCount),r=_m(t.fork(3),e,i.buildings,i.boxes,s),a=cm(),o=h=>{const p=h%_t,v=Math.floor(h/_t);return{x:(p+.5)*Et,z:(v+.5)*Et,cellX:p,cellZ:v}},u=i.buildings.filter(h=>h.district===be.mega).map(h=>({kind:"megatower",...o(h.cell),x:h.x,z:h.z,height:h.spireTop})).sort((h,p)=>p.height-h.height),c=e.plazaCells.map(h=>{const p=o(h),v=Uc(p.cellX,p.cellZ);return{kind:"plaza",...p,x:(v.x0+v.x1)/2,z:(v.z0+v.z1)/2,height:0}}),l={kind:"downtown",...o(e.peakCell),height:e.cells[e.peakCell*Vn+Pn.height]*Sa},{boxes:f,boxCount:d}=i;return{seed:n,cells:e.cells,boxCount:d,boxes:f,buildingCount:i.buildings.length,lanes:a,sites:r,landmarks:[...u,...c,l],heightAt:(h,p)=>dm(f,s,h,p),collide:(h,p)=>mm(f,s,h,p)}}function Ka(n){const t=n/255;return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function xe(n,t=1){const e=parseInt(n.slice(1),16);return[Ka(e>>16&255)*t,Ka(e>>8&255)*t,Ka(e&255)*t]}const pS={magenta:0,cyan:1,violet:2,orange:3,yellow:4,green:5,white:7},sh=8,xm=["#ff2bd6","#19f0ff","#9b4dff","#ff7a1a","#ffe14d","#49ff7a","#ff2740","#dff4ff"],rh=xm.map(n=>xe(n));function Za(n,t,e){const i=Math.hypot(n,t,e);return[n/i,t/i,e/i]}const zi={sunset:{id:"sunset",name:"Sunset",skyTop:xe("#06021c"),skyMid:xe("#3a0d6e",.9),skyHorizon:xe("#ff3f8e",1.1),sunTop:xe("#ffe85a",6),sunBottom:xe("#ff2f8a",4),sunDir:Za(0,.075,-1),fogWarm:xe("#a8247c",.3),fogCool:xe("#2c1670",.45),fog:[11e-5,55e-5,1/260,.96],ambient:xe("#20104a",.5),stars:.8,exposure:1,glow:1,tint:[1,1,1]},midnight:{id:"midnight",name:"Midnight",skyTop:xe("#010210"),skyMid:xe("#07103a",.9),skyHorizon:xe("#2a2a9c",.9),sunTop:xe("#e8f4ff",3),sunBottom:xe("#56c8ff",2.4),sunDir:Za(.35,.16,-1),fogWarm:xe("#2c3aa8",.4),fogCool:xe("#100e40",.5),fog:[9e-5,45e-5,1/300,.95],ambient:xe("#0a0c38",.5),stars:1.6,exposure:1.1,glow:1.1,tint:[.9,1,1.15]},miami:{id:"miami",name:"Miami",skyTop:xe("#1b0a52"),skyMid:xe("#b03aa8",.9),skyHorizon:xe("#ffb07a",1.2),sunTop:xe("#fff3a0",6),sunBottom:xe("#ff5a5a",4.5),sunDir:Za(-.25,.11,-1),fogWarm:xe("#d0607a",.5),fogCool:xe("#46309a",.5),fog:[13e-5,6e-4,1/240,.96],ambient:xe("#3a1a66",.6),stars:.35,exposure:.92,glow:.95,tint:[1.05,1,.95]}},Kr=["sunset","midnight","miami"],ah={low:{tier:"low",maxPixelRatio:1,msaa:0,reflectionScale:0,density:.35,fadeStart:1300,fadeEnd:1800,crowds:!1,sunShafts:!1,minRenderScale:.5,maxRenderScale:.85},medium:{tier:"medium",maxPixelRatio:1.5,msaa:0,reflectionScale:.5,density:.6,fadeStart:1900,fadeEnd:2400,crowds:!0,sunShafts:!1,minRenderScale:.6,maxRenderScale:1},high:{tier:"high",maxPixelRatio:2,msaa:4,reflectionScale:.5,density:1,fadeStart:2500,fadeEnd:3100,crowds:!0,sunShafts:!0,minRenderScale:.7,maxRenderScale:1}},Oo=["low","medium","high"],Mm="modulepreload",Sm=function(n,t){return new URL(n,t).href},Ol={},_i=function(t,e,i){let s=Promise.resolve();if(e&&e.length>0){let a=function(l){return Promise.all(l.map(f=>Promise.resolve(f).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const o=document.getElementsByTagName("link"),u=document.querySelector("meta[property=csp-nonce]"),c=u?.nonce||u?.getAttribute("nonce");s=a(e.map(l=>{if(l=Sm(l,i),l in Ol)return;Ol[l]=!0;const f=l.endsWith(".css"),d=f?'[rel="stylesheet"]':"";if(!!i)for(let v=o.length-1;v>=0;v--){const m=o[v];if(m.href===l&&(!f||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${d}`))return;const p=document.createElement("link");if(p.rel=f?"stylesheet":Mm,f||(p.as="script"),p.crossOrigin="",p.href=l,c&&p.setAttribute("nonce",c),document.head.appendChild(p),f)return new Promise((v,m)=>{p.addEventListener("load",v),p.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${l}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return t().catch(r)})};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fc="187",ym=0,Bl=1,Em=2,Zr=1,Tm=2,Vs=3,ki=0,mn=1,ii=2,vs=0,qs=1,zl=2,kl=3,Gl=4,bm=5,ms=100,Am=101,wm=102,Rm=103,Cm=104,Lm=200,Pm=201,Dm=202,Im=203,oh=204,ch=205,Nm=206,Um=207,Fm=208,Om=209,Bm=210,zm=211,km=212,Gm=213,Hm=214,Bo=0,zo=1,ko=2,Qs=3,Go=4,Ho=5,Vo=6,Wo=7,lh=0,Vm=1,Wm=2,ai=0,uh=1,hh=2,fh=3,dh=4,ph=5,mh=6,gh=7,_h=300,ys=301,js=302,$a=303,Ja=304,Xo=1e3,si=1001,Yo=1002,De=1003,Xm=1004,gr=1005,pn=1006,Qa=1007,Mi=1008,dn=1009,vh=1010,xh=1011,tr=1012,Oc=1013,Wn=1014,Hn=1015,Nn=1016,Bc=1017,zc=1018,Es=1020,Mh=35902,Sh=35899,yh=1021,Eh=1022,En=1023,bi=1026,Si=1027,Th=1028,kc=1029,Gi=1030,Gc=1031,Hc=1033,$r=33776,Jr=33777,Qr=33778,jr=33779,qo=35840,Ko=35841,Zo=35842,$o=35843,Jo=36196,Qo=37492,jo=37496,tc=37488,ec=37489,ra=37490,nc=37491,ic=37808,sc=37809,rc=37810,ac=37811,oc=37812,cc=37813,lc=37814,uc=37815,hc=37816,fc=37817,dc=37818,pc=37819,mc=37820,gc=37821,_c=36492,vc=36494,xc=36495,Mc=36283,Sc=36284,aa=36285,yc=36286,Ym=3200,Hl=0,qm=1,Gn="",yn="srgb",oa="srgb-linear",ca="linear",de="srgb",ja=7680,Km=519,Zm=512,$m=513,Jm=514,bh=515,Qm=516,jm=517,Ah=518,wh=519,Rh=35044,Vl="300 es",Ln=2e3,la=2001;function t0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ua(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function e0(){const n=ua("canvas");return n.style.display="block",n}const Wl={};function ha(...n){const t="THREE."+n.shift();console.log(t,...n)}function Ch(n){const t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ot(...n){n=Ch(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ce(...n){n=Ch(n);const t="THREE."+n.shift();{const e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ta(...n){const t=n.join(" ");t in Wl||(Wl[t]=!0,Ot(...n))}function n0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const i0={[Bo]:Bo,[ko]:Vo,[Go]:Go,[Qs]:Ho,[zo]:zo,[Vo]:ko,[Wo]:Wo,[Ho]:Qs};class Wi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ea=Math.PI/180,Ec=180/Math.PI;function Xi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]).toLowerCase()}function re(n,t,e){return Math.max(t,Math.min(e,n))}function s0(n,t){return(n%t+t)%t}function to(n,t,e){return(1-e)*n+e*t}function r0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ya(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lh(n,t){if(t.constructor===Float32Array)return n;const e=ya(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Ph(n,t){if(t.constructor===Float32Array)return n;const e=ya(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}class Zt{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Rs{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let u=i[s+0],c=i[s+1],l=i[s+2],f=i[s+3],d=r[a+0],h=r[a+1],p=r[a+2],v=r[a+3];if(f!==v||u!==d||c!==h||l!==p){let m=u*d+c*h+l*p+f*v;m<0&&(d=-d,h=-h,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){const x=Math.acos(m),y=Math.sin(x);g=Math.sin(g*x)/y,o=Math.sin(o*x)/y,u=u*g+d*o,c=c*g+h*o,l=l*g+p*o,f=f*g+v*o}else{u=u*g+d*o,c=c*g+h*o,l=l*g+p*o,f=f*g+v*o;const x=1/Math.sqrt(u*u+c*c+l*l+f*f);u*=x,c*=x,l*=x,f*=x}}t[e]=u,t[e+1]=c,t[e+2]=l,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],u=i[s+1],c=i[s+2],l=i[s+3],f=r[a],d=r[a+1],h=r[a+2],p=r[a+3];return t[e]=o*p+l*f+u*h-c*d,t[e+1]=u*p+l*d+c*f-o*h,t[e+2]=c*p+l*h+o*d-u*f,t[e+3]=l*p-o*f-u*d-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,u=Math.sin,c=o(i/2),l=o(s/2),f=o(r/2),d=u(i/2),h=u(s/2),p=u(r/2);switch(a){case"XYZ":this._x=d*l*f+c*h*p,this._y=c*h*f-d*l*p,this._z=c*l*p+d*h*f,this._w=c*l*f-d*h*p;break;case"YXZ":this._x=d*l*f+c*h*p,this._y=c*h*f-d*l*p,this._z=c*l*p-d*h*f,this._w=c*l*f+d*h*p;break;case"ZXY":this._x=d*l*f-c*h*p,this._y=c*h*f+d*l*p,this._z=c*l*p+d*h*f,this._w=c*l*f-d*h*p;break;case"ZYX":this._x=d*l*f-c*h*p,this._y=c*h*f+d*l*p,this._z=c*l*p-d*h*f,this._w=c*l*f+d*h*p;break;case"YZX":this._x=d*l*f+c*h*p,this._y=c*h*f+d*l*p,this._z=c*l*p-d*h*f,this._w=c*l*f-d*h*p;break;case"XZY":this._x=d*l*f-c*h*p,this._y=c*h*f-d*l*p,this._z=c*l*p+d*h*f,this._w=c*l*f+d*h*p;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],u=e[9],c=e[2],l=e[6],f=e[10],d=i+o+f;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(l-u)*h,this._y=(r-c)*h,this._z=(a-s)*h}else if(i>o&&i>f){const h=2*Math.sqrt(1+i-o-f);this._w=(l-u)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+c)/h}else if(o>f){const h=2*Math.sqrt(1+o-i-f);this._w=(r-c)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(u+l)/h}else{const h=2*Math.sqrt(1+f-i-o);this._w=(a-s)/h,this._x=(r+c)/h,this._y=(u+l)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,u=e._y,c=e._z,l=e._w;return this._x=i*l+a*o+s*c-r*u,this._y=s*l+a*u+r*o-i*c,this._z=r*l+a*c+i*u-s*o,this._w=a*l-i*o-s*u-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let u=1-e;if(o<.9995){const c=Math.acos(o),l=Math.sin(c);u=Math.sin(u*c)/l,e=Math.sin(e*c)/l,this._x=this._x*u+i*e,this._y=this._y*u+s*e,this._z=this._z*u+r*e,this._w=this._w*u+a*e,this._onChangeCallback()}else this._x=this._x*u+i*e,this._y=this._y*u+s*e,this._z=this._z*u+r*e,this._w=this._w*u+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,u=t.w,c=2*(a*s-o*i),l=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+u*c+a*f-o*l,this.y=i+u*l+o*c-r*f,this.z=s+u*f+r*l-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,u=e.z;return this.x=s*u-r*o,this.y=r*a-i*u,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return eo.copy(this).projectOnVector(t),this.sub(eo)}reflect(t){return this.sub(eo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const eo=new q,Xl=new Rs;class Vt{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,u,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,u,c)}set(t,e,i,s,r,a,o,u,c){const l=this.elements;return l[0]=t,l[1]=s,l[2]=o,l[3]=e,l[4]=r,l[5]=u,l[6]=i,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],u=i[6],c=i[1],l=i[4],f=i[7],d=i[2],h=i[5],p=i[8],v=s[0],m=s[3],g=s[6],x=s[1],y=s[4],M=s[7],A=s[2],b=s[5],_=s[8];return r[0]=a*v+o*x+u*A,r[3]=a*m+o*y+u*b,r[6]=a*g+o*M+u*_,r[1]=c*v+l*x+f*A,r[4]=c*m+l*y+f*b,r[7]=c*g+l*M+f*_,r[2]=d*v+h*x+p*A,r[5]=d*m+h*y+p*b,r[8]=d*g+h*M+p*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],u=t[6],c=t[7],l=t[8];return e*a*l-e*o*c-i*r*l+i*o*u+s*r*c-s*a*u}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],u=t[6],c=t[7],l=t[8],f=l*a-o*c,d=o*u-l*r,h=c*r-a*u,p=e*f+i*d+s*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=f*v,t[1]=(s*c-l*i)*v,t[2]=(o*i-s*a)*v,t[3]=d*v,t[4]=(l*e-s*u)*v,t[5]=(s*r-o*e)*v,t[6]=h*v,t[7]=(i*u-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const u=Math.cos(r),c=Math.sin(r);return this.set(i*u,i*c,-i*(u*a+c*o)+a+t,-s*c,s*u,-s*(-c*a+u*o)+o+e,0,0,1),this}scale(t,e){return ta("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(no.makeScale(t,e)),this}rotate(t){return ta("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(no.makeRotation(-t)),this}translate(t,e){return ta("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(no.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const no=new Vt,Yl=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ql=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function a0(){const n={enabled:!0,workingColorSpace:oa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===de&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===de&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gn?ca:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[oa]:{primaries:t,whitePoint:i,transfer:ca,toXYZ:Yl,fromXYZ:ql,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:t,whitePoint:i,transfer:de,toXYZ:Yl,fromXYZ:ql,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),n}const se=a0();function oi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ji;class o0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ji===void 0&&(ji=ua("canvas")),ji.width=t.width,ji.height=t.height;const s=ji.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ji}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ua("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=oi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(oi(e[i]/255)*255):e[i]=oi(e[i]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let c0=0;class Vc{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=Xi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(io(s[a].image)):r.push(io(s[a]))}else r=io(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function io(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?o0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}let l0=0;const so=new q;class $e extends Wi{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,i=si,s=si,r=pn,a=Mi,o=En,u=dn,c=$e.DEFAULT_ANISOTROPY,l=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=Xi(),this.name="",this.source=new Vc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=u,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(so).x}get height(){return this.source.getSize(so).y}get depth(){return this.source.getSize(so).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_h)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xo:t.x=t.x-Math.floor(t.x);break;case si:t.x=t.x<0?0:1;break;case Yo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xo:t.y=t.y-Math.floor(t.y);break;case si:t.y=t.y<0?0:1;break;case Yo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=_h;$e.DEFAULT_ANISOTROPY=1;class Ae{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const u=t.elements,c=u[0],l=u[4],f=u[8],d=u[1],h=u[5],p=u[9],v=u[2],m=u[6],g=u[10];if(Math.abs(l-d)<.01&&Math.abs(f-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(l+d)<.1&&Math.abs(f+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,M=(h+1)/2,A=(g+1)/2,b=(l+d)/4,_=(f+v)/4,T=(p+m)/4;return y>M&&y>A?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=b/i,r=_/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=b/s,r=T/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=_/r,s=T/r),this.set(i,s,r,e),this}let x=Math.sqrt((m-p)*(m-p)+(f-v)*(f-v)+(d-l)*(d-l));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(f-v)/x,this.z=(d-l)/x,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class u0 extends Wi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new $e({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vc(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dn extends u0{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Dh extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class h0 extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Se{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,u,c,l,f,d,h,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,u,c,l,f,d,h,p,v,m)}set(t,e,i,s,r,a,o,u,c,l,f,d,h,p,v,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=u,g[2]=c,g[6]=l,g[10]=f,g[14]=d,g[3]=h,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Se().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,s=1/ts.setFromMatrixColumn(t,0).length(),r=1/ts.setFromMatrixColumn(t,1).length(),a=1/ts.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),u=Math.cos(s),c=Math.sin(s),l=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const d=a*l,h=a*f,p=o*l,v=o*f;e[0]=u*l,e[4]=-u*f,e[8]=c,e[1]=h+p*c,e[5]=d-v*c,e[9]=-o*u,e[2]=v-d*c,e[6]=p+h*c,e[10]=a*u}else if(t.order==="YXZ"){const d=u*l,h=u*f,p=c*l,v=c*f;e[0]=d+v*o,e[4]=p*o-h,e[8]=a*c,e[1]=a*f,e[5]=a*l,e[9]=-o,e[2]=h*o-p,e[6]=v+d*o,e[10]=a*u}else if(t.order==="ZXY"){const d=u*l,h=u*f,p=c*l,v=c*f;e[0]=d-v*o,e[4]=-a*f,e[8]=p+h*o,e[1]=h+p*o,e[5]=a*l,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*u}else if(t.order==="ZYX"){const d=a*l,h=a*f,p=o*l,v=o*f;e[0]=u*l,e[4]=p*c-h,e[8]=d*c+v,e[1]=u*f,e[5]=v*c+d,e[9]=h*c-p,e[2]=-c,e[6]=o*u,e[10]=a*u}else if(t.order==="YZX"){const d=a*u,h=a*c,p=o*u,v=o*c;e[0]=u*l,e[4]=v-d*f,e[8]=p*f+h,e[1]=f,e[5]=a*l,e[9]=-o*l,e[2]=-c*l,e[6]=h*f+p,e[10]=d-v*f}else if(t.order==="XZY"){const d=a*u,h=a*c,p=o*u,v=o*c;e[0]=u*l,e[4]=-f,e[8]=c*l,e[1]=d*f+v,e[5]=a*l,e[9]=h*f-p,e[2]=p*f-h,e[6]=o*l,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(f0,t,d0)}lookAt(t,e,i){const s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),hi.crossVectors(i,vn),hi.lengthSq()===0&&(Math.abs(i.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),hi.crossVectors(i,vn)),hi.normalize(),_r.crossVectors(vn,hi),s[0]=hi.x,s[4]=_r.x,s[8]=vn.x,s[1]=hi.y,s[5]=_r.y,s[9]=vn.y,s[2]=hi.z,s[6]=_r.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],u=i[8],c=i[12],l=i[1],f=i[5],d=i[9],h=i[13],p=i[2],v=i[6],m=i[10],g=i[14],x=i[3],y=i[7],M=i[11],A=i[15],b=s[0],_=s[4],T=s[8],N=s[12],w=s[1],R=s[5],C=s[9],O=s[13],P=s[2],z=s[6],W=s[10],V=s[14],j=s[3],I=s[7],D=s[11],G=s[15];return r[0]=a*b+o*w+u*P+c*j,r[4]=a*_+o*R+u*z+c*I,r[8]=a*T+o*C+u*W+c*D,r[12]=a*N+o*O+u*V+c*G,r[1]=l*b+f*w+d*P+h*j,r[5]=l*_+f*R+d*z+h*I,r[9]=l*T+f*C+d*W+h*D,r[13]=l*N+f*O+d*V+h*G,r[2]=p*b+v*w+m*P+g*j,r[6]=p*_+v*R+m*z+g*I,r[10]=p*T+v*C+m*W+g*D,r[14]=p*N+v*O+m*V+g*G,r[3]=x*b+y*w+M*P+A*j,r[7]=x*_+y*R+M*z+A*I,r[11]=x*T+y*C+M*W+A*D,r[15]=x*N+y*O+M*V+A*G,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],u=t[9],c=t[13],l=t[2],f=t[6],d=t[10],h=t[14],p=t[3],v=t[7],m=t[11],g=t[15],x=u*h-c*d,y=o*h-c*f,M=o*d-u*f,A=a*h-c*l,b=a*d-u*l,_=a*f-o*l;return e*(v*x-m*y+g*M)-i*(p*x-m*A+g*b)+s*(p*y-v*A+g*_)-r*(p*M-v*b+m*_)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],u=t[2],c=t[6],l=t[10];return e*(a*l-o*c)-i*(r*l-o*u)+s*(r*c-a*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],u=t[6],c=t[7],l=t[8],f=t[9],d=t[10],h=t[11],p=t[12],v=t[13],m=t[14],g=t[15],x=e*o-i*a,y=e*u-s*a,M=e*c-r*a,A=i*u-s*o,b=i*c-r*o,_=s*c-r*u,T=l*v-f*p,N=l*m-d*p,w=l*g-h*p,R=f*m-d*v,C=f*g-h*v,O=d*g-h*m,P=x*O-y*C+M*R+A*w-b*N+_*T;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/P;return t[0]=(o*O-u*C+c*R)*z,t[1]=(s*C-i*O-r*R)*z,t[2]=(v*_-m*b+g*A)*z,t[3]=(d*b-f*_-h*A)*z,t[4]=(u*w-a*O-c*N)*z,t[5]=(e*O-s*w+r*N)*z,t[6]=(m*M-p*_-g*y)*z,t[7]=(l*_-d*M+h*y)*z,t[8]=(a*C-o*w+c*T)*z,t[9]=(i*w-e*C-r*T)*z,t[10]=(p*b-v*M+g*x)*z,t[11]=(f*M-l*b-h*x)*z,t[12]=(o*N-a*R-u*T)*z,t[13]=(e*R-i*N+s*T)*z,t[14]=(v*y-p*A-m*x)*z,t[15]=(l*A-f*y+d*x)*z,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,u=t.z,c=r*a,l=r*o;return this.set(c*a+i,c*o-s*u,c*u+s*o,0,c*o+s*u,l*o+i,l*u-s*a,0,c*u-s*o,l*u+s*a,r*u*u+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,u=e._w,c=r+r,l=a+a,f=o+o,d=r*c,h=r*l,p=r*f,v=a*l,m=a*f,g=o*f,x=u*c,y=u*l,M=u*f,A=i.x,b=i.y,_=i.z;return s[0]=(1-(v+g))*A,s[1]=(h+M)*A,s[2]=(p-y)*A,s[3]=0,s[4]=(h-M)*b,s[5]=(1-(d+g))*b,s[6]=(m+x)*b,s[7]=0,s[8]=(p+y)*_,s[9]=(m-x)*_,s[10]=(1-(d+v))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ts.set(s[0],s[1],s[2]).length();const o=ts.set(s[4],s[5],s[6]).length(),u=ts.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bn.copy(this);const c=1/a,l=1/o,f=1/u;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=l,bn.elements[5]*=l,bn.elements[6]*=l,bn.elements[8]*=f,bn.elements[9]*=f,bn.elements[10]*=f,e.setFromRotationMatrix(bn),i.x=a,i.y=o,i.z=u,this}makePerspective(t,e,i,s,r,a,o=Ln,u=!1){const c=this.elements,l=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),h=(i+s)/(i-s);let p,v;if(u)p=r/(a-r),v=a*r/(a-r);else if(o===Ln)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===la)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ln,u=!1){const c=this.elements,l=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),h=-(i+s)/(i-s);let p,v;if(u)p=1/(a-r),v=a/(a-r);else if(o===Ln)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===la)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const ts=new q,bn=new Se,f0=new q(0,0,0),d0=new q(1,1,1),hi=new q,_r=new q,vn=new q,Kl=new Se,Zl=new Rs;class Hi{constructor(t=0,e=0,i=0,s=Hi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],u=s[1],c=s[5],l=s[9],f=s[2],d=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(u,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(u,r));break;case"ZYX":this._y=Math.asin(-re(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(u,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,h),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Kl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zl.setFromEuler(this),this.setFromQuaternion(Zl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hi.DEFAULT_ORDER="XYZ";class Ih{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let p0=0;const $l=new q,es=new Rs,Zn=new Se,vr=new q,Is=new q,m0=new q,g0=new Rs,Jl=new q(1,0,0),Ql=new q(0,1,0),jl=new q(0,0,1),tu={type:"added"},_0={type:"removed"},ns={type:"childadded",child:null},ro={type:"childremoved",child:null};class cn extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=cn.DEFAULT_UP.clone();const t=new q,e=new Hi,i=new Rs,s=new q(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new Vt}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ih,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.multiply(es),this}rotateOnWorldAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.premultiply(es),this}rotateX(t){return this.rotateOnAxis(Jl,t)}rotateY(t){return this.rotateOnAxis(Ql,t)}rotateZ(t){return this.rotateOnAxis(jl,t)}translateOnAxis(t,e){return $l.copy(t).applyQuaternion(this.quaternion),this.position.add($l.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jl,t)}translateY(t){return this.translateOnAxis(Ql,t)}translateZ(t){return this.translateOnAxis(jl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?vr.copy(t):vr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(Is,vr,this.up):Zn.lookAt(vr,Is,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),es.setFromRotationMatrix(Zn),this.quaternion.premultiply(es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tu),ns.child=t,this.dispatchEvent(ns),ns.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_0),ro.child=t,this.dispatchEvent(ro),ro.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tu),ns.child=t,this.dispatchEvent(ns),ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,t,m0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,g0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,u){return o[u.uuid]===void 0&&(o[u.uuid]=u.toJSON(t)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const u=o.shapes;if(Array.isArray(u))for(let c=0,l=u.length;c<l;c++){const f=u[c];r(t.shapes,f)}else r(t.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let u=0,c=this.material.length;u<c;u++)o.push(r(t.materials,this.material[u]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const u=this.animations[o];s.animations.push(r(t.animations,u))}}if(e){const o=a(t.geometries),u=a(t.materials),c=a(t.textures),l=a(t.images),f=a(t.shapes),d=a(t.skeletons),h=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),u.length>0&&(i.materials=u),c.length>0&&(i.textures=c),l.length>0&&(i.images=l),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){const u=[];for(const c in o){const l=o[c];delete l.metadata,u.push(l)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}cn.DEFAULT_UP=new q(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ws extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const v0={type:"move"};class ao{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ws,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ws,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ws,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,u=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const l=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=l.position.distanceTo(f.position),h=.02,p=.005;c.inputState.pinching&&d>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else u!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(v0)))}return o!==null&&(o.visible=s!==null),u!==null&&(u.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ws;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},xr={h:0,s:0,l:0};function oo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class ue{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=se.workingColorSpace){if(t=s0(t,1),e=re(e,0,1),i=re(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=oo(a,r,t+1/3),this.g=oo(a,r,t),this.b=oo(a,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=yn){function i(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yn){const i=Nh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yn){return se.workingToColorSpace(Ke.copy(this),t),Math.round(re(Ke.r*255,0,255))*65536+Math.round(re(Ke.g*255,0,255))*256+Math.round(re(Ke.b*255,0,255))}getHexString(t=yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(Ke.copy(this),e);const i=Ke.r,s=Ke.g,r=Ke.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let u,c;const l=(o+a)/2;if(o===a)u=0,c=0;else{const f=a-o;switch(c=l<=.5?f/(a+o):f/(2-a-o),a){case i:u=(s-r)/f+(s<r?6:0);break;case s:u=(r-i)/f+2;break;case r:u=(i-s)/f+4;break}u/=6}return t.h=u,t.s=c,t.l=l,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=yn){se.workingToColorSpace(Ke.copy(this),t);const e=Ke.r,i=Ke.g,s=Ke.b;return t!==yn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(xr);const i=to(fi.h,xr.h,e),s=to(fi.s,xr.s,e),r=to(fi.l,xr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ke=new ue;ue.NAMES=Nh;class Uh extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const An=new q,$n=new q,co=new q,Jn=new q,is=new q,ss=new q,eu=new q,lo=new q,uo=new q,ho=new q,fo=new Ae,po=new Ae,mo=new Ae;class Mn{constructor(t=new q,e=new q,i=new q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),An.subVectors(t,e),s.cross(An);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){An.subVectors(s,e),$n.subVectors(i,e),co.subVectors(t,e);const a=An.dot(An),o=An.dot($n),u=An.dot(co),c=$n.dot($n),l=$n.dot(co),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const d=1/f,h=(c*u-o*l)*d,p=(a*l-o*u)*d;return r.set(1-h-p,p,h)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,i,s,r,a,o,u){return this.getBarycoord(t,e,i,s,Jn)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(r,Jn.x),u.addScaledVector(a,Jn.y),u.addScaledVector(o,Jn.z),u)}static getInterpolatedAttribute(t,e,i,s,r,a){return fo.setScalar(0),po.setScalar(0),mo.setScalar(0),fo.fromBufferAttribute(t,e),po.fromBufferAttribute(t,i),mo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(fo,r.x),a.addScaledVector(po,r.y),a.addScaledVector(mo,r.z),a}static isFrontFacing(t,e,i,s){return An.subVectors(i,e),$n.subVectors(t,e),An.cross($n).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),An.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Mn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Mn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Mn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Mn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Mn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;is.subVectors(s,i),ss.subVectors(r,i),lo.subVectors(t,i);const u=is.dot(lo),c=ss.dot(lo);if(u<=0&&c<=0)return e.copy(i);uo.subVectors(t,s);const l=is.dot(uo),f=ss.dot(uo);if(l>=0&&f<=l)return e.copy(s);const d=u*f-l*c;if(d<=0&&u>=0&&l<=0&&u-l>0)return a=u/(u-l),e.copy(i).addScaledVector(is,a);ho.subVectors(t,r);const h=is.dot(ho),p=ss.dot(ho);if(p>=0&&h<=p)return e.copy(r);const v=h*c-u*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(ss,o);const m=l*p-h*f;if(m<=0&&f-l>=0&&h-p>=0)return eu.subVectors(r,s),o=(f-l)/(f-l+(h-p)),e.copy(s).addScaledVector(eu,o);const g=1/(m+v+d);return a=v*g,o=d*g,e.copy(i).addScaledVector(is,a).addScaledVector(ss,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class nr{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,wn):wn.fromBufferAttribute(r,a),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mr.copy(i.boundingBox)),Mr.applyMatrix4(t.matrixWorld),this.union(Mr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ns),Sr.subVectors(this.max,Ns),rs.subVectors(t.a,Ns),as.subVectors(t.b,Ns),os.subVectors(t.c,Ns),di.subVectors(as,rs),pi.subVectors(os,as),Di.subVectors(rs,os);let e=[0,-di.z,di.y,0,-pi.z,pi.y,0,-Di.z,Di.y,di.z,0,-di.x,pi.z,0,-pi.x,Di.z,0,-Di.x,-di.y,di.x,0,-pi.y,pi.x,0,-Di.y,Di.x,0];return!go(e,rs,as,os,Sr)||(e=[1,0,0,0,1,0,0,0,1],!go(e,rs,as,os,Sr))?!1:(yr.crossVectors(di,pi),e=[yr.x,yr.y,yr.z],go(e,rs,as,os,Sr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Qn=[new q,new q,new q,new q,new q,new q,new q,new q],wn=new q,Mr=new nr,rs=new q,as=new q,os=new q,di=new q,pi=new q,Di=new q,Ns=new q,Sr=new q,yr=new q,Ii=new q;function go(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ii.fromArray(n,r);const o=s.x*Math.abs(Ii.x)+s.y*Math.abs(Ii.y)+s.z*Math.abs(Ii.z),u=t.dot(Ii),c=e.dot(Ii),l=i.dot(Ii);if(Math.max(-Math.max(u,c,l),Math.min(u,c,l))>o)return!1}return!0}const Le=new q,Er=new Zt;let x0=0;class In extends Wi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:x0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Rh,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=t!==void 0?ya(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Er.fromBufferAttribute(this,e),Er.applyMatrix3(t),this.setXY(e,Er.x,Er.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lh(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ph(t,this.array)}}class Fh extends In{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Oh extends In{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ln extends In{constructor(t,e,i){super(new Float32Array(t),e,i)}}const M0=new nr,Us=new q,_o=new q;class Ea{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):M0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Us.subVectors(t,this.center);const e=Us.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Us,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_o.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Us.copy(t.center).add(_o)),this.expandByPoint(Us.copy(t.center).sub(_o))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let S0=0;const Sn=new Se,vo=new cn,cs=new q,xn=new nr,Fs=new nr,Oe=new q;class _n extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(t0(t)?Oh:Fh)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Vt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,i){return Sn.makeTranslation(t,e,i),this.applyMatrix4(Sn),this}scale(t,e,i){return Sn.makeScale(t,e,i),this.applyMatrix4(Sn),this}lookAt(t){return vo.lookAt(t),vo.updateMatrix(),this.applyMatrix4(vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ln(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ea);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){const i=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Fs.setFromBufferAttribute(o),this.morphTargetsRelative?(Oe.addVectors(xn.min,Fs.min),xn.expandByPoint(Oe),Oe.addVectors(xn.max,Fs.max),xn.expandByPoint(Oe)):(xn.expandByPoint(Fs.min),xn.expandByPoint(Fs.max))}xn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Oe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Oe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],u=this.morphTargetsRelative;for(let c=0,l=o.count;c<l;c++)Oe.fromBufferAttribute(o,c),u&&(cs.fromBufferAttribute(t,c),Oe.add(cs)),s=Math.max(s,i.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new In(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],u=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new q,u[N]=new q;const l=new q,f=new q,d=new q,h=new Zt,p=new Zt,v=new Zt,m=new q,g=new q;function x(N,w,R){c[N]=c[w]=c[R]=1,l.fromBufferAttribute(i,N),f.fromBufferAttribute(i,w),d.fromBufferAttribute(i,R),h.fromBufferAttribute(r,N),p.fromBufferAttribute(r,w),v.fromBufferAttribute(r,R),f.sub(l),d.sub(l),p.sub(h),v.sub(h);const C=1/(p.x*v.y-v.x*p.y);isFinite(C)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(C),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(C),o[N].add(m),o[w].add(m),o[R].add(m),u[N].add(g),u[w].add(g),u[R].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let N=0,w=y.length;N<w;++N){const R=y[N],C=R.start,O=R.count;for(let P=C,z=C+O;P<z;P+=3)x(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const M=new q,A=new q,b=new q,_=new q;function T(N){b.fromBufferAttribute(s,N),_.copy(b);const w=o[N];M.copy(w),M.sub(b.multiplyScalar(b.dot(w))).normalize(),A.crossVectors(_,w);const C=A.dot(u[N])<0?-1:1;a.setXYZW(N,M.x,M.y,M.z,C)}for(let N=0,w=i.count;N<w;++N)c[N]&&T(N);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new In(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);const s=new q,r=new q,a=new q,o=new q,u=new q,c=new q,l=new q,f=new q;if(t)for(let d=0,h=t.count;d<h;d+=3){const p=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),l.subVectors(a,r),f.subVectors(s,r),l.cross(f),o.fromBufferAttribute(i,p),u.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(l),u.add(l),c.add(l),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,u.x,u.y,u.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,h=e.count;d<h;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),l.subVectors(a,r),f.subVectors(s,r),l.cross(f),i.setXYZ(d+0,l.x,l.y,l.z),i.setXYZ(d+1,l.x,l.y,l.z),i.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(o,u){const c=o.array,l=o.itemSize,f=o.normalized,d=new c.constructor(u.length*l);let h=0,p=0;for(let v=0,m=u.length;v<m;v++){o.isInterleavedBufferAttribute?h=u[v]*o.data.stride+o.offset:h=u[v]*l;for(let g=0;g<l;g++)d[p++]=c[h++]}return new In(d,l,f)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _n,i=this.index.array,s=this.attributes;for(const o in s){const u=s[o],c=t(u,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const u=[],c=r[o];for(let l=0,f=c.length;l<f;l++){const d=c[l],h=t(d,i);u.push(h)}e.morphAttributes[o]=u}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,u=a.length;o<u;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const u=this.parameters;for(const c in u)u[c]!==void 0&&(t[c]=u[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const u in i){const c=i[u];t.data.attributes[u]=c.toJSON(t.data)}const s={};let r=!1;for(const u in this.morphAttributes){const c=this.morphAttributes[u],l=[];for(let f=0,d=c.length;f<d;f++){const h=c[f];l.push(h.toJSON(t.data))}l.length>0&&(s[u]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const l=s[c];this.setAttribute(c,l.clone(e))}const r=t.morphAttributes;for(const c in r){const l=[],f=r[c];for(let d=0,h=f.length;d<h;d++)l.push(f[d].clone(e));this.morphAttributes[c]=l}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,l=a.length;c<l;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Rh,this.updateRanges=[],this.version=0,this.uuid=Xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=nu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=nu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function nu(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Xi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const nn=new q;class fa{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?ya(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ha("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new In(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new fa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ha("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lh(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ph(t,this.data.array)}}const xo=new q,y0=new q,E0=new Vt;class vi{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=xo.subVectors(i,e).cross(y0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const s=t.delta(xo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||E0.getNormalMatrix(t),s=this.coplanarPoint(xo).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let T0=0;class Cs extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=qs,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oh,this.blendDst=ch,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Km,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ja,this.stencilZFail=ja,this.stencilZPass=ja,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const u=r[o];delete u.metadata,a.push(u)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new vi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Zt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class zh extends Cs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ls;const Os=new q,us=new q,hs=new q,fs=new Zt,Bs=new Zt,kh=new Se,Tr=new q,zs=new q,br=new q,iu=new Zt,Mo=new Zt,su=new Zt;class b0 extends cn{constructor(t=new zh){if(super(),this.isSprite=!0,this.type="Sprite",ls===void 0){ls=new _n;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Bh(e,5);ls.setIndex([0,1,2,0,2,3]),ls.setAttribute("position",new fa(i,3,0,!1)),ls.setAttribute("uv",new fa(i,2,3,!1))}this.geometry=ls,this.material=t,this.center=new Zt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ce('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),us.setFromMatrixScale(this.matrixWorld),kh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),hs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&us.multiplyScalar(-hs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;Ar(Tr.set(-.5,-.5,0),hs,a,us,s,r),Ar(zs.set(.5,-.5,0),hs,a,us,s,r),Ar(br.set(.5,.5,0),hs,a,us,s,r),iu.set(0,0),Mo.set(1,0),su.set(1,1);let o=t.ray.intersectTriangle(Tr,zs,br,!1,Os);if(o===null&&(Ar(zs.set(-.5,.5,0),hs,a,us,s,r),Mo.set(0,1),o=t.ray.intersectTriangle(Tr,br,zs,!1,Os),o===null))return;const u=t.ray.origin.distanceTo(Os);u<t.near||u>t.far||e.push({distance:u,point:Os.clone(),uv:Mn.getInterpolation(Os,Tr,zs,br,iu,Mo,su,new Zt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function Ar(n,t,e,i,s,r){fs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Bs.x=r*fs.x-s*fs.y,Bs.y=s*fs.x+r*fs.y):Bs.copy(fs),n.copy(t),n.x+=Bs.x,n.y+=Bs.y,n.applyMatrix4(kh)}const jn=new q,So=new q,wr=new q,Rr=new q;class Gh{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(jn.copy(this.origin).addScaledVector(this.direction,e),jn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){So.copy(t).add(e).multiplyScalar(.5),wr.copy(e).sub(t).normalize(),Rr.copy(this.origin).sub(So);const r=t.distanceTo(e)*.5,a=-this.direction.dot(wr),o=Rr.dot(this.direction),u=-Rr.dot(wr),c=Rr.lengthSq(),l=Math.abs(1-a*a);let f,d,h,p;if(l>0)if(f=a*u-o,d=a*o-u,p=r*l,f>=0)if(d>=-p)if(d<=p){const v=1/l;f*=v,d*=v,h=f*(f+a*d+2*o)+d*(a*f+d+2*u)+c}else d=r,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*u)+c;else d=-r,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*u)+c;else d<=-p?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-u),r),h=-f*f+d*(d+2*u)+c):d<=p?(f=0,d=Math.min(Math.max(-r,-u),r),h=d*(d+2*u)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-u),r),h=-f*f+d*(d+2*u)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*u)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(So).addScaledVector(wr,d),h}intersectSphere(t,e){if(t.radius<0)return null;jn.subVectors(t.center,this.origin);const i=jn.dot(this.direction),s=jn.dot(jn)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,u=i+a;return u<0?null:o<0?this.at(u,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,u;const c=1/this.direction.x,l=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),l>=0?(r=(t.min.y-d.y)*l,a=(t.max.y-d.y)*l):(r=(t.max.y-d.y)*l,a=(t.min.y-d.y)*l),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,u=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,u=(t.min.z-d.z)*f),i>u||o>s)||((o>i||i!==i)&&(i=o),(u<s||s!==s)&&(s=u),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,jn)!==null}intersectTriangle(t,e,i,s,r){const a=this.origin,o=this.direction,u=o.x,c=o.y,l=o.z,f=t.x-a.x,d=t.y-a.y,h=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=i.x-a.x,x=i.y-a.y,y=i.z-a.z,M=Math.abs(u),A=Math.abs(c),b=Math.abs(l);let _,T,N,w,R,C,O,P,z,W,V,j;if(M>=A&&M>=b?(N=u,C=f,z=p,j=g,u>=0?(_=c,T=l,w=d,R=h,O=v,P=m,W=x,V=y):(_=l,T=c,w=h,R=d,O=m,P=v,W=y,V=x)):A>=b?(N=c,C=d,z=v,j=x,c>=0?(_=l,T=u,w=h,R=f,O=m,P=p,W=y,V=g):(_=u,T=l,w=f,R=h,O=p,P=m,W=g,V=y)):(N=l,C=h,z=m,j=y,l>=0?(_=u,T=c,w=f,R=d,O=p,P=v,W=g,V=x):(_=c,T=u,w=d,R=f,O=v,P=p,W=x,V=g)),N===0)return null;const I=_/N,D=T/N,G=1/N,nt=w-I*C,yt=R-D*C,U=O-I*z,H=P-D*z,it=W-I*j,dt=V-D*j,st=it*H-dt*U,Tt=nt*dt-yt*it,Xt=U*yt-H*nt;if(s){if(st<0||Tt<0||Xt<0)return null}else if((st<0||Tt<0||Xt<0)&&(st>0||Tt>0||Xt>0))return null;const Ct=st+Tt+Xt;if(Ct===0)return null;const Gt=G*(st*C+Tt*z+Xt*j);return(Ct>0?Gt<0:Gt>0)?null:this.at(Gt/Ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class na extends Cs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ru=new Se,Ni=new Gh,Cr=new Ea,au=new q,Lr=new q,Pr=new q,Dr=new q,yo=new q,Ir=new q,ou=new q,Nr=new q;class an extends cn{constructor(t=new _n,e=new na){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Ir.set(0,0,0);for(let u=0,c=r.length;u<c;u++){const l=o[u],f=r[u];l!==0&&(yo.fromBufferAttribute(f,t),a?Ir.addScaledVector(yo,l):Ir.addScaledVector(yo.sub(e),l))}e.add(Ir)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Cr.copy(i.boundingSphere),Cr.applyMatrix4(r),Ni.copy(t.ray).recast(t.near),!(Cr.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(Cr,au)===null||Ni.origin.distanceToSquared(au)>(t.far-t.near)**2))&&(ru.copy(r).invert(),Ni.copy(t.ray).applyMatrix4(ru),!(i.boundingBox!==null&&Ni.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ni)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,u=r.attributes.position,c=r.attributes.uv,l=r.attributes.uv1,f=r.attributes.normal,d=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){const m=d[p],g=a[m.materialIndex],x=Math.max(m.start,h.start),y=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let M=x,A=y;M<A;M+=3){const b=o.getX(M),_=o.getX(M+1),T=o.getX(M+2);s=Ur(this,g,t,i,c,l,f,b,_,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,h.start),v=Math.min(o.count,h.start+h.count);for(let m=p,g=v;m<g;m+=3){const x=o.getX(m),y=o.getX(m+1),M=o.getX(m+2);s=Ur(this,a,t,i,c,l,f,x,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(u!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){const m=d[p],g=a[m.materialIndex],x=Math.max(m.start,h.start),y=Math.min(u.count,Math.min(m.start+m.count,h.start+h.count));for(let M=x,A=y;M<A;M+=3){const b=M,_=M+1,T=M+2;s=Ur(this,g,t,i,c,l,f,b,_,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,h.start),v=Math.min(u.count,h.start+h.count);for(let m=p,g=v;m<g;m+=3){const x=m,y=m+1,M=m+2;s=Ur(this,a,t,i,c,l,f,x,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function A0(n,t,e,i,s,r,a,o){let u;if(t.side===mn?u=i.intersectTriangle(a,r,s,!0,o):u=i.intersectTriangle(s,r,a,t.side===ki,o),u===null)return null;Nr.copy(o),Nr.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Nr);return c<e.near||c>e.far?null:{distance:c,point:Nr.clone(),object:n}}function Ur(n,t,e,i,s,r,a,o,u,c){n.getVertexPosition(o,Lr),n.getVertexPosition(u,Pr),n.getVertexPosition(c,Dr);const l=A0(n,t,e,i,Lr,Pr,Dr,ou);if(l){const f=new q;Mn.getBarycoord(ou,Lr,Pr,Dr,f),s&&(l.uv=Mn.getInterpolatedAttribute(s,o,u,c,f,new Zt)),r&&(l.uv1=Mn.getInterpolatedAttribute(r,o,u,c,f,new Zt)),a&&(l.normal=Mn.getInterpolatedAttribute(a,o,u,c,f,new q),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));const d={a:o,b:u,c,normal:new q,materialIndex:0};Mn.getNormal(Lr,Pr,Dr,d.normal),l.face=d,l.barycoord=f}return l}class Wc extends $e{constructor(t=null,e=1,i=1,s,r,a,o,u,c=De,l=De,f,d){super(null,a,o,u,c,l,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mS extends In{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ui=new Ea,w0=new Zt(.5,.5),Fr=new q;class da{constructor(t=new vi,e=new vi,i=new vi,s=new vi,r=new vi,a=new vi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ln,i=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],u=r[2],c=r[3],l=r[4],f=r[5],d=r[6],h=r[7],p=r[8],v=r[9],m=r[10],g=r[11],x=r[12],y=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,h-l,g-p,A-x).normalize(),s[1].setComponents(c+a,h+l,g+p,A+x).normalize(),s[2].setComponents(c+o,h+f,g+v,A+y).normalize(),s[3].setComponents(c-o,h-f,g-v,A-y).normalize(),i)s[4].setComponents(u,d,m,M).normalize(),s[5].setComponents(c-u,h-d,g-m,A-M).normalize();else if(s[4].setComponents(c-u,h-d,g-m,A-M).normalize(),e===Ln)s[5].setComponents(c+u,h+d,g+m,A+M).normalize();else if(e===la)s[5].setComponents(u,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){Ui.center.set(0,0,0);const e=w0.distanceTo(t.center);return Ui.radius=.7071067811865476+e,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Fr.x=s.normal.x>0?t.max.x:t.min.x,Fr.y=s.normal.y>0?t.max.y:t.min.y,Fr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const cu=new Se;class Xc{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];cu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new da),i[s].setFromProjectionMatrix(cu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new da),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new Xc().copy(this)}}class pa extends Cs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ma=new q,ga=new q,lu=new Se,ks=new Gh,Or=new Ea,Eo=new q,uu=new q;class Hh extends cn{constructor(t=new _n,e=new pa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ma.fromBufferAttribute(e,s-1),ga.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ma.distanceTo(ga);t.setAttribute("lineDistance",new ln(i,1))}else Ot("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Or.copy(i.boundingSphere),Or.applyMatrix4(s),Or.radius+=r,t.ray.intersectsSphere(Or)===!1)return;lu.copy(s).invert(),ks.copy(t.ray).applyMatrix4(lu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),u=o*o,c=this.isLineSegments?2:1,l=i.index,d=i.attributes.position;if(l!==null){const h=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let v=h,m=p-1;v<m;v+=c){const g=l.getX(v),x=l.getX(v+1),y=Br(this,t,ks,u,g,x,v);y&&e.push(y)}if(this.isLineLoop){const v=l.getX(p-1),m=l.getX(h),g=Br(this,t,ks,u,v,m,p-1);g&&e.push(g)}}else{const h=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let v=h,m=p-1;v<m;v+=c){const g=Br(this,t,ks,u,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){const v=Br(this,t,ks,u,p-1,h,p-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Br(n,t,e,i,s,r,a){const o=n.geometry.attributes.position;if(ma.fromBufferAttribute(o,s),ga.fromBufferAttribute(o,r),e.distanceSqToSegment(ma,ga,Eo,uu)>i)return;Eo.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Eo);if(!(c<t.near||c>t.far))return{distance:c,point:uu.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const hu=new q,fu=new q;class du extends Hh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)hu.fromBufferAttribute(e,s),fu.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+hu.distanceTo(fu);t.setAttribute("lineDistance",new ln(i,1))}else Ot("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Vh extends $e{constructor(t=[],e=ys,i,s,r,a,o,u,c,l){super(t,e,i,s,r,a,o,u,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class R0 extends $e{constructor(t,e,i,s,r,a,o,u,c){super(t,e,i,s,r,a,o,u,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ts extends $e{constructor(t,e,i=Wn,s,r,a,o=De,u=De,c,l=bi,f=1){if(l!==bi&&l!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:f};super(d,s,r,a,o,u,l,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Wh extends Ts{constructor(t,e=Wn,i=ys,s,r,a=De,o=De,u,c=bi){const l={width:t,height:t,depth:1},f=[l,l,l,l,l,l];super(t,t,e,i,s,r,a,o,u,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Xh extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ri extends _n{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const u=[],c=[],l=[],f=[];let d=0,h=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(u),this.setAttribute("position",new ln(c,3)),this.setAttribute("normal",new ln(l,3)),this.setAttribute("uv",new ln(f,2));function p(v,m,g,x,y,M,A,b,_,T,N){const w=M/_,R=A/T,C=M/2,O=A/2,P=b/2,z=_+1,W=T+1;let V=0,j=0;const I=new q;for(let D=0;D<W;D++){const G=D*R-O;for(let nt=0;nt<z;nt++){const yt=nt*w-C;I[v]=yt*x,I[m]=G*y,I[g]=P,c.push(I.x,I.y,I.z),I[v]=0,I[m]=0,I[g]=b>0?1:-1,l.push(I.x,I.y,I.z),f.push(nt/_),f.push(1-D/T),V+=1}}for(let D=0;D<T;D++)for(let G=0;G<_;G++){const nt=d+G+z*D,yt=d+G+z*(D+1),U=d+(G+1)+z*(D+1),H=d+(G+1)+z*D;u.push(nt,yt,H),u.push(yt,U,H),j+=6}o.addGroup(h,j,N),h+=j,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ri(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Ta extends _n{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:u};const c=this;s=Math.floor(s),r=Math.floor(r);const l=[],f=[],d=[],h=[];let p=0;const v=[],m=i/2;let g=0;x(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(l),this.setAttribute("position",new ln(f,3)),this.setAttribute("normal",new ln(d,3)),this.setAttribute("uv",new ln(h,2));function x(){const M=new q,A=new q;let b=0;const _=(e-t)/i;for(let T=0;T<=r;T++){const N=[],w=T/r,R=w*(e-t)+t;for(let C=0;C<=s;C++){const O=C/s,P=O*u+o,z=Math.sin(P),W=Math.cos(P);A.x=R*z,A.y=-w*i+m,A.z=R*W,f.push(A.x,A.y,A.z),M.set(z,_,W).normalize(),d.push(M.x,M.y,M.z),h.push(O,1-w),N.push(p++)}v.push(N)}for(let T=0;T<s;T++)for(let N=0;N<r;N++){const w=v[N][T],R=v[N+1][T],C=v[N+1][T+1],O=v[N][T+1];(t>0||N!==0)&&(l.push(w,R,O),b+=3),(e>0||N!==r-1)&&(l.push(R,C,O),b+=3)}c.addGroup(g,b,0),g+=b}function y(M){const A=p,b=new Zt,_=new q;let T=0;const N=M===!0?t:e,w=M===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,m*w,0),d.push(0,w,0),h.push(.5,.5),p++;const R=p;for(let C=0;C<=s;C++){const P=C/s*u+o,z=Math.cos(P),W=Math.sin(P);_.x=N*W,_.y=m*w,_.z=N*z,f.push(_.x,_.y,_.z),d.push(0,w,0),b.x=z*.5+.5,b.y=W*.5*w+.5,h.push(b.x,b.y),p++}for(let C=0;C<s;C++){const O=A+C,P=R+C;M===!0?l.push(P,P+1,O):l.push(P+1,P,O),T+=3}c.addGroup(g,T,M===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ta(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class _a extends Ta{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new _a(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}const zr=new q,kr=new q,To=new q,Gr=new Mn;class pu extends _n{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(ea*e),a=t.getIndex(),o=t.getAttribute("position"),u=a?a.count:o.count,c=[0,0,0],l=["a","b","c"],f=new Array(3),d=new Map,h=[];for(let p=0;p<u;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);const{a:v,b:m,c:g}=Gr;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Gr.getNormal(To),f[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,f[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,f[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let x=0;x<3;x++){const y=(x+1)%3,M=f[x],A=f[y],b=Gr[l[x]],_=Gr[l[y]],T=`${M}_${A}`,N=`${A}_${M}`,w=d.get(N);w?(To.dot(w.normal)<=r&&(h.push(b.x,b.y,b.z),h.push(_.x,_.y,_.z)),d.set(N,null)):d.has(T)||d.set(T,{index0:c[x],index1:c[y],normal:To.clone()})}}for(const p of d.values())if(p){const{index0:v,index1:m}=p;zr.fromBufferAttribute(o,v),kr.fromBufferAttribute(o,m),h.push(zr.x,zr.y,zr.z),h.push(kr.x,kr.y,kr.z)}this.setAttribute("position",new ln(h,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class ba extends _n{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),u=Math.floor(s),c=o+1,l=u+1,f=t/o,d=e/u,h=[],p=[],v=[],m=[];for(let g=0;g<l;g++){const x=g*d-a;for(let y=0;y<c;y++){const M=y*f-r;p.push(M,-x,0),v.push(0,0,1),m.push(y/o),m.push(1-g/u)}}for(let g=0;g<u;g++)for(let x=0;x<o;x++){const y=x+c*g,M=x+c*(g+1),A=x+1+c*(g+1),b=x+1+c*g;h.push(y,M,b),h.push(M,A,b)}this.setIndex(h),this.setAttribute("position",new ln(p,3)),this.setAttribute("normal",new ln(v,3)),this.setAttribute("uv",new ln(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ba(t.width,t.height,t.widthSegments,t.heightSegments)}}function bs(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];if(mu(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(mu(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function sn(n){const t={};for(let e=0;e<n.length;e++){const i=bs(n[e]);for(const s in i)t[s]=i[s]}return t}function mu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function C0(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Yh(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const L0={clone:bs,merge:sn};var P0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,D0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ai extends Cs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=P0,this.fragmentShader=D0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bs(t.uniforms),this.uniformsGroups=C0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ue().setHex(s.value);break;case"v2":this.uniforms[i].value=new Zt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Se().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class I0 extends Ai{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class N0 extends Cs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ym,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class U0 extends Cs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Hr=new q,Vr=new Rs,On=new q;class qh extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Hr,Vr,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hr,Vr,On.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Hr,Vr,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hr,Vr,On.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const mi=new q,gu=new Zt,_u=new Zt;class Cn extends qh{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ec*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ea*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ec*2*Math.atan(Math.tan(ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,gu,_u),e.subVectors(_u,gu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ea*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const u=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/u,e-=a.offsetY*i/c,s*=a.width/u,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Kh extends qh{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,u=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=l*this.view.offsetY,u=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class gS extends _n{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const ds=-90,ps=1;class Tc extends cn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Cn(ds,ps,t,e);s.layers=this.layers,this.add(s);const r=new Cn(ds,ps,t,e);r.layers=this.layers,this.add(r);const a=new Cn(ds,ps,t,e);a.layers=this.layers,this.add(a);const o=new Cn(ds,ps,t,e);o.layers=this.layers,this.add(o);const u=new Cn(ds,ps,t,e);u.layers=this.layers,this.add(u);const c=new Cn(ds,ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,u]=e;for(const c of e)this.remove(c);if(t===Ln)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(t===la)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,u,c,l]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(f,d,h),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class F0 extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class Zh{constructor(t){this.value=t}clone(){return new Zh(this.value.clone===void 0?this.value:this.value.clone())}}class _S extends Bh{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}function vu(n,t,e,i){const s=O0(i);switch(e){case yh:return n*t;case Th:return n*t/s.components*s.byteLength;case kc:return n*t/s.components*s.byteLength;case Gi:return n*t*2/s.components*s.byteLength;case Gc:return n*t*2/s.components*s.byteLength;case Eh:return n*t*3/s.components*s.byteLength;case En:return n*t*4/s.components*s.byteLength;case Hc:return n*t*4/s.components*s.byteLength;case $r:case Jr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Qr:case jr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ko:case $o:return Math.max(n,16)*Math.max(t,8)/4;case qo:case Zo:return Math.max(n,8)*Math.max(t,8)/2;case Jo:case Qo:case tc:case ec:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case jo:case ra:case nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case rc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ac:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case oc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case cc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case uc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case hc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case fc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case dc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case pc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case mc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case gc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case _c:case vc:case xc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Mc:case Sc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case aa:case yc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function O0(n){switch(n){case dn:case vh:return{byteLength:1,components:1};case tr:case xh:case Nn:return{byteLength:2,components:1};case Bc:case zc:return{byteLength:2,components:4};case Wn:case Oc:case Hn:return{byteLength:4,components:1};case Mh:case Sh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fc}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function $h(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function B0(n){const t=new WeakMap;function e(o,u){const c=o.array,l=o.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(u,d),n.bufferData(u,c,l),o.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,u,c){const l=u.array,f=u.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,l);else{f.sort((h,p)=>h.start-p.start);let d=0;for(let h=1;h<f.length;h++){const p=f[d],v=f[h];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,f[d]=v)}f.length=d+1;for(let h=0,p=f.length;h<p;h++){const v=f[h];n.bufferSubData(c,v.start*l.BYTES_PER_ELEMENT,l,v.start,v.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const u=t.get(o);u&&(n.deleteBuffer(u.buffer),t.delete(o))}function a(o,u){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const l=t.get(o);(!l||l.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,u));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,u),c.version=o.version}}return{get:s,remove:r,update:a}}var z0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,k0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,G0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,H0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,W0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,X0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,q0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,K0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Z0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,J0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Q0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,j0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,cg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,lg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pg="gl_FragColor = linearToOutputTexel( gl_FragColor );",mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,_g=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Lg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ng=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ug=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Fg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Og=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,zg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Kg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,e_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,i_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,s_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,o_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,c_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,l_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,p_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,__=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,S_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,y_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,E_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,T_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,A_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,R_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,D_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,I_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,U_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,F_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,O_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const B_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,X_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Y_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,q_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,J_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Q_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,j_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ev=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,iv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,rv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,av=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ov=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,lv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,dv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,pv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_v=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qt={alphahash_fragment:z0,alphahash_pars_fragment:k0,alphamap_fragment:G0,alphamap_pars_fragment:H0,alphatest_fragment:V0,alphatest_pars_fragment:W0,aomap_fragment:X0,aomap_pars_fragment:Y0,batching_pars_vertex:q0,batching_vertex:K0,begin_vertex:Z0,beginnormal_vertex:$0,bsdfs:J0,iridescence_fragment:Q0,bumpmap_pars_fragment:j0,clipping_planes_fragment:tg,clipping_planes_pars_fragment:eg,clipping_planes_pars_vertex:ng,clipping_planes_vertex:ig,color_fragment:sg,color_pars_fragment:rg,color_pars_vertex:ag,color_vertex:og,common:cg,defaultnormal_vertex:lg,displacementmap_pars_vertex:ug,displacementmap_vertex:hg,emissivemap_fragment:fg,emissivemap_pars_fragment:dg,colorspace_fragment:pg,colorspace_pars_fragment:mg,envmap_fragment:gg,envmap_common_pars_fragment:_g,envmap_pars_fragment:vg,envmap_pars_vertex:xg,envmap_physical_pars_fragment:Lg,envmap_vertex:Mg,fog_vertex:Sg,fog_pars_vertex:yg,fog_fragment:Eg,fog_pars_fragment:Tg,gradientmap_pars_fragment:bg,lightmap_pars_fragment:Ag,lights_lambert_fragment:wg,lights_lambert_pars_fragment:Rg,lights_pars_begin:Cg,lights_toon_fragment:Pg,lights_toon_pars_fragment:Dg,lights_phong_fragment:Ig,lights_phong_pars_fragment:Ng,lights_physical_fragment:Ug,lights_physical_pars_fragment:Fg,lights_fragment_begin:Og,lights_fragment_maps:Bg,lights_fragment_end:zg,lightprobes_pars_fragment:kg,logdepthbuf_fragment:Gg,logdepthbuf_pars_fragment:Hg,logdepthbuf_pars_vertex:Vg,logdepthbuf_vertex:Wg,map_fragment:Xg,map_pars_fragment:Yg,map_particle_fragment:qg,map_particle_pars_fragment:Kg,metalnessmap_fragment:Zg,metalnessmap_pars_fragment:$g,morphinstance_vertex:Jg,morphcolor_vertex:Qg,morphnormal_vertex:jg,morphtarget_pars_vertex:t_,morphtarget_vertex:e_,normal_fragment_begin:n_,normal_fragment_maps:i_,normal_pars_fragment:s_,normal_pars_vertex:r_,normal_vertex:a_,normalmap_pars_fragment:o_,clearcoat_normal_fragment_begin:c_,clearcoat_normal_fragment_maps:l_,clearcoat_pars_fragment:u_,iridescence_pars_fragment:h_,opaque_fragment:f_,packing:d_,premultiplied_alpha_fragment:p_,project_vertex:m_,dithering_fragment:g_,dithering_pars_fragment:__,roughnessmap_fragment:v_,roughnessmap_pars_fragment:x_,shadowmap_pars_fragment:M_,shadowmap_pars_vertex:S_,shadowmap_vertex:y_,shadowmask_pars_fragment:E_,skinbase_vertex:T_,skinning_pars_vertex:b_,skinning_vertex:A_,skinnormal_vertex:w_,specularmap_fragment:R_,specularmap_pars_fragment:C_,tonemapping_fragment:L_,tonemapping_pars_fragment:P_,transmission_fragment:D_,transmission_pars_fragment:I_,uv_pars_fragment:N_,uv_pars_vertex:U_,uv_vertex:F_,worldpos_vertex:O_,background_vert:B_,background_frag:z_,backgroundCube_vert:k_,backgroundCube_frag:G_,cube_vert:H_,cube_frag:V_,depth_vert:W_,depth_frag:X_,distance_vert:Y_,distance_frag:q_,equirect_vert:K_,equirect_frag:Z_,linedashed_vert:$_,linedashed_frag:J_,meshbasic_vert:Q_,meshbasic_frag:j_,meshlambert_vert:tv,meshlambert_frag:ev,meshmatcap_vert:nv,meshmatcap_frag:iv,meshnormal_vert:sv,meshnormal_frag:rv,meshphong_vert:av,meshphong_frag:ov,meshphysical_vert:cv,meshphysical_frag:lv,meshtoon_vert:uv,meshtoon_frag:hv,points_vert:fv,points_frag:dv,shadow_vert:pv,shadow_frag:mv,sprite_vert:gv,sprite_frag:_v},xt={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},kn={basic:{uniforms:sn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:sn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:sn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:sn([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:sn([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new ue(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:sn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:sn([xt.points,xt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:sn([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:sn([xt.common,xt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:sn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:sn([xt.sprite,xt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:sn([xt.common,xt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:sn([xt.lights,xt.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};kn.physical={uniforms:sn([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const Wr={r:0,b:0,g:0},vv=new Se,Jh=new Vt;Jh.set(-1,0,0,0,1,0,0,0,1);function xv(n,t,e,i,s,r){const a=new ue(0);let o=s===!0?0:1,u,c,l=null,f=0,d=null;function h(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){const M=x.backgroundBlurriness>0;y=t.get(y,M)}return y}function p(x){let y=!1;const M=h(x);M===null?m(a,o):M&&M.isColor&&(m(M,1),y=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(x,y){const M=h(y);M&&M.isCubeTexture?(c===void 0&&(c=new an(new ri(1,1,1),new Ai({name:"BackgroundCubeMaterial",uniforms:bs(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,b,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(vv.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jh),c.material.toneMapped=se.getTransfer(M.colorSpace)!==de,(l!==M||f!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,l=M,f=M.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(u===void 0&&(u=new an(new ba(2,2),new Ai({name:"BackgroundMaterial",uniforms:bs(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(u)),u.material.uniforms.t2D.value=M,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=se.getTransfer(M.colorSpace)!==de,M.matrixAutoUpdate===!0&&M.updateMatrix(),u.material.uniforms.uvTransform.value.copy(M.matrix),(l!==M||f!==M.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,l=M,f=M.version,d=n.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null))}function m(x,y){x.getRGB(Wr,Yh(n)),e.buffers.color.setClear(Wr.r,Wr.g,Wr.b,y,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:p,addToRenderList:v,dispose:g}}function Mv(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(R,C,O,P,z){let W=!1;const V=f(R,P,O,C);r!==V&&(r=V,c(r.object)),W=h(R,P,O,z),W&&p(R,P,O,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,M(R,C,O,P),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function u(){return n.createVertexArray()}function c(R){return n.bindVertexArray(R)}function l(R){return n.deleteVertexArray(R)}function f(R,C,O,P){const z=P.wireframe===!0;let W=i[C.id];W===void 0&&(W={},i[C.id]=W);const V=R.isInstancedMesh===!0?R.id:0;let j=W[V];j===void 0&&(j={},W[V]=j);let I=j[O.id];I===void 0&&(I={},j[O.id]=I);let D=I[z];return D===void 0&&(D=d(u()),I[z]=D),D}function d(R){const C=[],O=[],P=[];for(let z=0;z<e;z++)C[z]=0,O[z]=0,P[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:O,attributeDivisors:P,object:R,attributes:{},index:null}}function h(R,C,O,P){const z=r.attributes,W=C.attributes;let V=0;const j=O.getAttributes();for(const I in j)if(j[I].location>=0){const G=z[I];let nt=W[I];if(nt===void 0&&(I==="instanceMatrix"&&R.instanceMatrix&&(nt=R.instanceMatrix),I==="instanceColor"&&R.instanceColor&&(nt=R.instanceColor)),G===void 0||G.attribute!==nt||nt&&G.data!==nt.data)return!0;V++}return r.attributesNum!==V||r.index!==P}function p(R,C,O,P){const z={},W=C.attributes;let V=0;const j=O.getAttributes();for(const I in j)if(j[I].location>=0){let G=W[I];G===void 0&&(I==="instanceMatrix"&&R.instanceMatrix&&(G=R.instanceMatrix),I==="instanceColor"&&R.instanceColor&&(G=R.instanceColor));const nt={};nt.attribute=G,G&&G.data&&(nt.data=G.data),z[I]=nt,V++}r.attributes=z,r.attributesNum=V,r.index=P}function v(){const R=r.newAttributes;for(let C=0,O=R.length;C<O;C++)R[C]=0}function m(R){g(R,0)}function g(R,C){const O=r.newAttributes,P=r.enabledAttributes,z=r.attributeDivisors;O[R]=1,P[R]===0&&(n.enableVertexAttribArray(R),P[R]=1),z[R]!==C&&(n.vertexAttribDivisor(R,C),z[R]=C)}function x(){const R=r.newAttributes,C=r.enabledAttributes;for(let O=0,P=C.length;O<P;O++)C[O]!==R[O]&&(n.disableVertexAttribArray(O),C[O]=0)}function y(R,C,O,P,z,W,V){V===!0?n.vertexAttribIPointer(R,C,O,z,W):n.vertexAttribPointer(R,C,O,P,z,W)}function M(R,C,O,P){v();const z=P.attributes,W=O.getAttributes(),V=C.defaultAttributeValues;for(const j in W){const I=W[j];if(I.location>=0){let D=z[j];if(D===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(D=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(D=R.instanceColor)),D!==void 0){const G=D.normalized,nt=D.itemSize,yt=t.get(D);if(yt===void 0)continue;const U=yt.buffer,H=yt.type,it=yt.bytesPerElement,dt=H===n.INT||H===n.UNSIGNED_INT||D.gpuType===Oc;if(D.isInterleavedBufferAttribute){const st=D.data,Tt=st.isInterleavedBuffer===!0?st.stride:st.itemSize,Xt=D.offset;if(st.isInstancedInterleavedBuffer||st.isInstancedBufferAttribute){for(let Ct=0;Ct<I.locationSize;Ct++)g(I.location+Ct,st.meshPerAttribute);R.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Ct=0;Ct<I.locationSize;Ct++)m(I.location+Ct);n.bindBuffer(n.ARRAY_BUFFER,U);for(let Ct=0;Ct<I.locationSize;Ct++)y(I.location+Ct,nt/I.locationSize,H,G,Tt*it,(Xt+nt/I.locationSize*Ct)*it,dt)}else{if(D.isInstancedBufferAttribute){for(let st=0;st<I.locationSize;st++)g(I.location+st,D.meshPerAttribute);R.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let st=0;st<I.locationSize;st++)m(I.location+st);n.bindBuffer(n.ARRAY_BUFFER,U);for(let st=0;st<I.locationSize;st++)y(I.location+st,nt/I.locationSize,H,G,nt*it,nt/I.locationSize*st*it,dt)}}else if(V!==void 0){const G=V[j];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(I.location,G);break;case 3:n.vertexAttrib3fv(I.location,G);break;case 4:n.vertexAttrib4fv(I.location,G);break;default:n.vertexAttrib1fv(I.location,G)}}}}x()}function A(){N();for(const R in i){const C=i[R];for(const O in C){const P=C[O];for(const z in P){const W=P[z];for(const V in W)l(W[V].object),delete W[V];delete P[z]}}delete i[R]}}function b(R){if(i[R.id]===void 0)return;const C=i[R.id];for(const O in C){const P=C[O];for(const z in P){const W=P[z];for(const V in W)l(W[V].object),delete W[V];delete P[z]}}delete i[R.id]}function _(R){for(const C in i){const O=i[C];for(const P in O){const z=O[P];if(z[R.id]===void 0)continue;const W=z[R.id];for(const V in W)l(W[V].object),delete W[V];delete z[R.id]}}}function T(R){for(const C in i){const O=i[C],P=R.isInstancedMesh===!0?R.id:0,z=O[P];if(z!==void 0){for(const W in z){const V=z[W];for(const j in V)l(V[j].object),delete V[j];delete z[W]}delete O[P],Object.keys(O).length===0&&delete i[C]}}}function N(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function Sv(n,t,e){let i;function s(u){i=u}function r(u,c){n.drawArrays(i,u,c),e.update(c,i,1)}function a(u,c,l){l!==0&&(n.drawArraysInstanced(i,u,c,l),e.update(c,i,l))}function o(u,c,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,c,0,l);let d=0;for(let h=0;h<l;h++)d+=c[h];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function yv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==En&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const T=_===Nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==dn&&_!==Hn&&!T&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function u(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const l=u(c);l!==c&&(Ot("WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:M,maxSamples:A,samples:b}}function Ev(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new vi,o=new Vt,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const h=f.length!==0||d||i!==0||s;return s=d,i=f.length,h},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=l(f,d,0)},this.setState=function(f,d,h){const p=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!s||p===null||p.length===0||r&&!m)r?l(null):c();else{const x=r?0:i,y=x*4;let M=g.clippingState||null;u.value=M,M=l(p,d,y,h);for(let A=0;A!==y;++A)M[A]=e[A];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){u.value!==e&&(u.value=e,u.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function l(f,d,h,p){const v=f!==null?f.length:0;let m=null;if(v!==0){if(m=u.value,p!==!0||m===null){const g=h+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,M=h;y!==v;++y,M+=4)a.copy(f[y]).applyMatrix4(x,o),a.normal.toArray(m,M),m[M+3]=a.constant}u.value=m,u.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}class Yc extends Dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Vh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ri(5,5,5),r=new Ai({name:"CubemapFromEquirect",uniforms:bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:vs});r.uniforms.tEquirect.value=e;const a=new an(s,r),o=e.minFilter;return e.minFilter===Mi&&(e.minFilter=pn),new Tc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}const xu=256,Tv=3,bv=20,Qh=256,jh=16,Av=3,wv=new q,Rv=new ue;class va{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Tc(1,10,null),this._boxMesh=new an(new ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){const{size:a=256,position:o=wv}=r,u=this._renderer;this._setSize(a);const c=this._allocateTarget(),l=this._getSourceTarget(!0);e>0&&(l.texture.mipmapsAutoUpdate=!1);const f=u.autoClear,d=u.autoClearColor,h=u.autoClearDepth,p=u.autoClearStencil,v=t.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,v===null&&(t.background=u.getClearColor(Rv));const m=new Tc(i,s,l);return m.position.copy(o),m.update(u,t),u.autoClear=f,u.autoClearColor=d,u.autoClearDepth=h,u.autoClearStencil=p,t.background=v,e>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(xu,r0(t))}_fromTexture(t,e){t.mapping===ys||t.mapping===js?this._setSize(t.image.length===0?xu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=Mu(t,!1,!1),i=Math.log2(t)-Tv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Mu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ys||t.mapping===js?(this._cubemapMaterial===null&&(this._cubemapMaterial=yu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Su()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Cv(),this._integrationMaterial=Lv());const e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/jh);for(let a=0;a<=i;a++){const o=va.lodToRoughness(a,i);if(a>i-Av)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const u=o>0?Math.log2(e)+.5*Math.log2(6/(Qh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=u,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Pv());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}}function Mu(n,t,e){return new Yc(n,{minFilter:Mi,generateMipmaps:t,type:Nn,colorSpace:oa,depthBuffer:e})}function ir(n,t,e){return new Ai({name:n,uniforms:t,vertexShader:qt.cube_vert,fragmentShader:e,side:mn,blending:vs,depthTest:!1,depthWrite:!1})}function Cv(){return ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Lv(){return ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Pv(){return ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Su(){return ir("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function yu(){return ir("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Dv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,h=!1){return d==null?null:h?a(d):r(d)}function r(d){if(d&&d.isTexture){const h=d.mapping;if(h===$a||h===Ja)if(t.has(d)){const p=t.get(d).texture;return o(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const v=new Yc(p.height);return v.fromEquirectangularTexture(n,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const h=d.mapping,p=h===$a||h===Ja,v=h===ys||h===js;if(p||v){let m=e.get(d);const g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new va(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const x=d.image;return p&&x&&x.height>0||v&&x&&u(x)?(i===null&&(i=new va(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",l),m.texture):null}}}return d}function o(d,h){return h===$a?d.mapping=ys:h===Ja&&(d.mapping=js),d}function u(d){let h=0;const p=6;for(let v=0;v<p;v++)d[v]!==void 0&&h++;return h===p}function c(d){const h=d.target;h.removeEventListener("dispose",c);const p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function l(d){const h=d.target;h.removeEventListener("dispose",l);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Iv(n){const t={};function e(i){if(t[i]!==void 0)return t[i];const s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&ta("WebGLRenderer: "+i+" extension not supported."),s}}}function Nv(n,t,e,i){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){u(p.target)}function u(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);const v=r.get(p);v&&(t.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function l(p){const v=p.attributes;for(const m in v)t.update(v[m],n.ARRAY_BUFFER)}function f(p){const v=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const x=v!==null?v.array.length:m.array.length/3-1,y=m.count>=65535?Oh:Fh,M=new y(Math.ceil(x/3)*6,1),A=M.array;if(v!==null){const _=v.array;g=v.version;for(let T=0,N=0;T<x;T+=3){const w=_[T+0],R=_[T+1],C=_[T+2];A[N++]=w,A[N++]=R,A[N++]=R,A[N++]=C,A[N++]=C,A[N++]=w}}else{g=m.version;for(let _=0,T=0;_<x;_+=3){const N=_+0,w=_+1,R=_+2;A[T++]=N,A[T++]=w,A[T++]=w,A[T++]=R,A[T++]=R,A[T++]=N}}M.version=g;const b=r.get(p);b&&t.remove(b),r.set(p,M)}function d(p){const v=r.get(p);if(v){const m=p.index;m!==null&&v.version<m.version&&f(p)}else f(p);return r.get(p)}function h(){for(const p in s){const v=s[p].deref();v!==void 0&&u(v)}}return{get:c,update:l,getWireframeAttribute:d,dispose:h}}function Uv(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function u(f,d){n.drawElements(i,d,r,f*a),e.update(d,i,1)}function c(f,d,h){h!==0&&(n.drawElementsInstanced(i,d,r,f*a,h),e.update(d,i,h))}function l(f,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,h);let v=0;for(let m=0;m<h;m++)v+=d[m];e.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=u,this.renderInstances=c,this.renderMultiDraw=l}function Fv(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:ce("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Ov(n,t,e){const i=new WeakMap,s=new Ae;function r(a,o,u){const c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=l!==void 0?l.length:0;let d=i.get(o);if(d===void 0||d.count!==f){let N=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();const h=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let y=0;h===!0&&(y=1),p===!0&&(y=2),v===!0&&(y=3);let M=o.attributes.position.count*y,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const b=new Float32Array(M*A*4*f),_=new Dh(b,M,A,f);_.type=Hn,_.needsUpdate=!0;const T=y*4;for(let w=0;w<f;w++){const R=m[w],C=g[w],O=x[w],P=M*A*4*w;for(let z=0;z<R.count;z++){const W=z*T;h===!0&&(s.fromBufferAttribute(R,z),b[P+W+0]=s.x,b[P+W+1]=s.y,b[P+W+2]=s.z,b[P+W+3]=0),p===!0&&(s.fromBufferAttribute(C,z),b[P+W+4]=s.x,b[P+W+5]=s.y,b[P+W+6]=s.z,b[P+W+7]=0),v===!0&&(s.fromBufferAttribute(O,z),b[P+W+8]=s.x,b[P+W+9]=s.y,b[P+W+10]=s.z,b[P+W+11]=O.itemSize===4?s.w:1)}}d={count:f,texture:_,size:new Zt(M,A)},i.set(o,d),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let h=0;for(let v=0;v<c.length;v++)h+=c[v];const p=o.morphTargetsRelative?1:1-h;u.getUniforms().setValue(n,"morphTargetBaseInfluence",p),u.getUniforms().setValue(n,"morphTargetInfluences",c)}u.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Bv(n,t,e,i,s){let r=new WeakMap;function a(c){const l=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==l&&(t.update(d),r.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",u)===!1&&c.addEventListener("dispose",u),r.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==l&&(h.update(),r.set(h,l))}return d}function o(){r=new WeakMap}function u(c){const l=c.target;l.removeEventListener("dispose",u),i.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:a,dispose:o}}const zv={[uh]:"LINEAR_TONE_MAPPING",[hh]:"REINHARD_TONE_MAPPING",[fh]:"CINEON_TONE_MAPPING",[dh]:"ACES_FILMIC_TONE_MAPPING",[mh]:"AGX_TONE_MAPPING",[gh]:"NEUTRAL_TONE_MAPPING",[ph]:"CUSTOM_TONE_MAPPING"};function kv(n,t,e,i,s,r){const a=new Dn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,u=null,c=null;const l=new _n;l.setAttribute("position",new ln([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new ln([0,2,0,0,2,0],2));const f=new I0({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new an(l,f),h=new Kh(-1,1,1,-1,0,1);let p=null,v=null,m=!1,g,x=null,y=[],M=!1;this.setSize=function(A,b){a.setSize(A,b),o!==null&&o.setSize(A,b),u!==null&&u.setSize(A,b);for(let _=0;_<y.length;_++){const T=y[_];T.setSize&&T.setSize(A,b)}},this.setEffects=function(A){y=A,M=y.length>0&&y[0].isRenderPass===!0;const b=a.width,_=a.height;y.length>0&&o===null&&(o=new Dn(b,_,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),u=new Dn(b,_,{type:Nn,depthBuffer:!1,stencilBuffer:!1}));const T=s===!0&&y.some(N=>N.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new Ts(b,_),r===!0&&(c.format=Si,c.type=Es)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let N=0;N<y.length;N++){const w=y[N];w.setSize&&w.setSize(b,_),T&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(A,b){if(m||A.toneMapping===ai&&y.length===0)return!1;if(x=b,b!==null){const _=b.width,T=b.height;(a.width!==_||a.height!==T)&&this.setSize(_,T)}return M===!1&&A.setRenderTarget(a),g=A.toneMapping,A.toneMapping=ai,!0},this.hasRenderPass=function(){return M},this.end=function(A,b){A.toneMapping=g,m=!0;let _=a,T=o;for(let N=0;N<y.length;N++){const w=y[N];w.enabled!==!1&&(w.render(A,T,_,b),w.needsSwap!==!1&&(_=T,T=T===o?u:o))}if(p!==A.outputColorSpace||v!==A.toneMapping){p=A.outputColorSpace,v=A.toneMapping,f.defines={},se.getTransfer(p)===de&&(f.defines.SRGB_TRANSFER="");const N=zv[v];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(x),A.render(d,h),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),u!==null&&u.dispose(),l.dispose(),f.dispose()}}const tf=new $e,ef=new Ts(1,1),nf=new Wh(1),sf=new Dh,rf=new h0,af=new Vh,Eu=[],Tu=[],bu=new Float32Array(16),Au=new Float32Array(9),wu=new Float32Array(4);function Ls(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Eu[s];if(r===void 0&&(r=new Float32Array(s),Eu[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ie(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ne(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Aa(n,t){let e=Tu[t];e===void 0&&(e=new Int32Array(t),Tu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Gv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Hv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2fv(this.addr,t),Ne(e,t)}}function Vv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;n.uniform3fv(this.addr,t),Ne(e,t)}}function Wv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4fv(this.addr,t),Ne(e,t)}}function Xv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ie(e,i))return;wu.set(i),n.uniformMatrix2fv(this.addr,!1,wu),Ne(e,i)}}function Yv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ie(e,i))return;Au.set(i),n.uniformMatrix3fv(this.addr,!1,Au),Ne(e,i)}}function qv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ie(e,i))return;bu.set(i),n.uniformMatrix4fv(this.addr,!1,bu),Ne(e,i)}}function Kv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Zv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2iv(this.addr,t),Ne(e,t)}}function $v(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3iv(this.addr,t),Ne(e,t)}}function Jv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4iv(this.addr,t),Ne(e,t)}}function Qv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function jv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2uiv(this.addr,t),Ne(e,t)}}function tx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3uiv(this.addr,t),Ne(e,t)}}function ex(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4uiv(this.addr,t),Ne(e,t)}}function wa(n){return n.version===0&&(n.compareFunction=wh,n.needsUpdate=!0),n}function nx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=wa(ef):r=tf,e.setTexture2D(t||r,s)}function ix(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||rf,s)}function sx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=wa(nf):r=af,e.setTextureCube(t||r,s)}function rx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||sf,s)}function ax(n){switch(n){case 5126:return Gv;case 35664:return Hv;case 35665:return Vv;case 35666:return Wv;case 35674:return Xv;case 35675:return Yv;case 35676:return qv;case 5124:case 35670:return Kv;case 35667:case 35671:return Zv;case 35668:case 35672:return $v;case 35669:case 35673:return Jv;case 5125:return Qv;case 36294:return jv;case 36295:return tx;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return nx;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return sx;case 36289:case 36303:case 36311:case 36292:return rx}}function ox(n,t){n.uniform1fv(this.addr,t)}function cx(n,t){const e=Ls(t,this.size,2);n.uniform2fv(this.addr,e)}function lx(n,t){const e=Ls(t,this.size,3);n.uniform3fv(this.addr,e)}function ux(n,t){const e=Ls(t,this.size,4);n.uniform4fv(this.addr,e)}function hx(n,t){const e=Ls(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function fx(n,t){const e=Ls(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function dx(n,t){const e=Ls(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function px(n,t){n.uniform1iv(this.addr,t)}function mx(n,t){n.uniform2iv(this.addr,t)}function gx(n,t){n.uniform3iv(this.addr,t)}function _x(n,t){n.uniform4iv(this.addr,t)}function vx(n,t){n.uniform1uiv(this.addr,t)}function xx(n,t){n.uniform2uiv(this.addr,t)}function Mx(n,t){n.uniform3uiv(this.addr,t)}function Sx(n,t){n.uniform4uiv(this.addr,t)}function yx(n,t,e){const i=this.cache,s=t.length,r=Aa(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=wa(ef):a=tf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Ex(n,t,e){const i=this.cache,s=t.length,r=Aa(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||rf,r[a])}function Tx(n,t,e){const i=this.cache,s=t.length,r=Aa(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=wa(nf):a=af;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function bx(n,t,e){const i=this.cache,s=t.length,r=Aa(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||sf,r[a])}function Ax(n){switch(n){case 5126:return ox;case 35664:return cx;case 35665:return lx;case 35666:return ux;case 35674:return hx;case 35675:return fx;case 35676:return dx;case 5124:case 35670:return px;case 35667:case 35671:return mx;case 35668:case 35672:return gx;case 35669:case 35673:return _x;case 5125:return vx;case 36294:return xx;case 36295:return Mx;case 36296:return Sx;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return Ex;case 35680:case 36300:case 36308:case 36293:return Tx;case 36289:case 36303:case 36311:case 36292:return bx}}class wx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ax(e.type)}}class Rx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ax(e.type)}}class Cx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const bo=/(\w+)(\])?(\[|\.)?/g;function Ru(n,t){n.seq.push(t),n.map[t.id]=t}function Lx(n,t,e){const i=n.name,s=i.length;for(bo.lastIndex=0;;){const r=bo.exec(i),a=bo.lastIndex;let o=r[1];const u=r[2]==="]",c=r[3];if(u&&(o=o|0),c===void 0||c==="["&&a+2===s){Ru(e,c===void 0?new wx(o,n,t):new Rx(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new Cx(o),Ru(e,f)),e=f}}}class ia{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=t.getActiveUniform(e,a),u=t.getUniformLocation(e,o.name);Lx(o,u,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],u=i[o.id];u.needsUpdate!==!1&&o.setValue(t,u.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function Cu(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Px=37297;let Dx=0;function Ix(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Lu=new Vt;function Nx(n){se._getMatrix(Lu,se.workingColorSpace,n);const t=`mat3( ${Lu.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(n)){case ca:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Pu(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ix(n.getShaderSource(t),o)}else return r}function Ux(n,t){const e=Nx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Fx={[uh]:"Linear",[hh]:"Reinhard",[fh]:"Cineon",[dh]:"ACESFilmic",[mh]:"AgX",[gh]:"Neutral",[ph]:"Custom"};function Ox(n,t){const e=Fx[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Xr=new q;function Bx(){se.getLuminanceCoefficients(Xr);const n=Xr.x.toFixed(4),t=Xr.y.toFixed(4),e=Xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xs).join(`
`)}function kx(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Gx(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Xs(n){return n!==""}function Du(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Iu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Hx=/^[ \t]*#include +<([\w\d./]+)>/gm;function bc(n){return n.replace(Hx,Vx)}function Vx(n,t){const e=qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bc(e)}const Wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nu(n){return n.replace(Wx,Xx)}function Xx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uu(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const Yx={[Zr]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function qx(n){return Yx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Kx={[js]:"ENVMAP_MODE_REFRACTION"};function Zx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Kx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const $x={[lh]:"ENVMAP_BLENDING_MULTIPLY",[Vm]:"ENVMAP_BLENDING_MIX",[Wm]:"ENVMAP_BLENDING_ADD"};function Jx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":$x[n.combine]||"ENVMAP_BLENDING_NONE"}function Qx(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const u=qx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=Zx(e),f=Jx(e),d=zx(e),h=kx(r),p=s.createProgram();let v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Xs).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Xs).join(`
`),m.length>0&&(m+=`
`)):(v=[Uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),m=[Uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?qt.tonemapping_pars_fragment:"",e.toneMapping!==ai?Ox("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,Ux("linearToOutputTexel",e.outputColorSpace),Bx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xs).join(`
`)),a=bc(a),a=Du(a,e),a=Iu(a,e),o=bc(o),o=Du(o,e),o=Iu(o,e),a=Nu(a),o=Nu(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=g+v+a,y=g+m+o,M=Cu(s,s.VERTEX_SHADER,x),A=Cu(s,s.FRAGMENT_SHADER,y);s.attachShader(p,M),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(w){if(n.debug.checkShaderErrors){const R=s.getProgramInfoLog(p)||"",C=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(A)||"",P=R.trim(),z=C.trim(),W=O.trim();let V=!0,j=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,M,A);else{const I=Pu(s,M,"vertex"),D=Pu(s,A,"fragment");ce("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+P+`
`+I+`
`+D)}else P!==""?Ot("WebGLProgram: Program Info Log:",P):(z===""||W==="")&&(j=!1);j&&(w.diagnostics={runnable:V,programLog:P,vertexShader:{log:z,prefix:v},fragmentShader:{log:W,prefix:m}})}s.deleteShader(M),s.deleteShader(A),_=new ia(s,p),T=Gx(s,p)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,Px)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=A,this}let jx=0;class tM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new eM(t),e.set(t,i)),i}}class eM{constructor(t){this.id=jx++,this.code=t,this.usedTimes=0}}function nM(n){return n===Gi||n===ra||n===aa}function iM(n,t,e,i,s,r){const a=new Ih,o=new tM,u=new Set,c=[],l=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(_){return u.add(_),_===0?"uv":`uv${_}`}function p(_,T,N,w,R,C){const O=w.fog,P=R.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?w.environment:null,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=t.get(_.envMap||z,W),j=d[_.type];let I=i.precision;_.precision!==null&&(I=i.getMaxPrecision(_.precision),I!==_.precision&&Ot("WebGLProgram.getParameters:",_.precision,"not supported, using",I,"instead."));const D=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,G=D!==void 0?D.length:0;let nt=0;P.morphAttributes.position!==void 0&&(nt=1),P.morphAttributes.normal!==void 0&&(nt=2),P.morphAttributes.color!==void 0&&(nt=3);let yt,U,H,it;if(j){const vt=kn[j];yt=vt.vertexShader,U=vt.fragmentShader}else{yt=_.vertexShader,U=_.fragmentShader;const vt=o.getVertexShaderStage(_),fe=o.getFragmentShaderStage(_);o.update(_,vt,fe),H=vt.id,it=fe.id}const dt=n.getRenderTarget(),st=n.state.buffers.depth.getReversed(),Tt=R.isInstancedMesh===!0,Xt=R.isBatchedMesh===!0,Ct=!!_.map,Gt=!!_.matcap,Qt=!!V,Ut=Qt&&V.isPMREMTexture===!0,$t=!!_.aoMap,Ft=!!_.lightMap,pe=!!_.bumpMap&&_.wireframe===!1,ee=!!_.normalMap,Ve=!!_.displacementMap,Re=!!_.emissiveMap,je=!!_.metalnessMap,ke=!!_.roughnessMap,We=_.anisotropy>0,k=_.clearcoat>0,Pt=_.diffuseRoughness>0,Bt=_.dispersion>0,oe=_.retroreflectivity>0,ct=_.iridescence>0,jt=_.sheen>0,Nt=_.transmission>0,zt=We&&!!_.anisotropyMap,L=k&&!!_.clearcoatMap,S=k&&!!_.clearcoatNormalMap,Y=k&&!!_.clearcoatRoughnessMap,rt=Pt&&!!_.diffuseRoughnessMap,et=ct&&!!_.iridescenceMap,lt=ct&&!!_.iridescenceThicknessMap,mt=jt&&!!_.sheenColorMap,J=jt&&!!_.sheenRoughnessMap,Q=!!_.specularMap,ht=!!_.specularColorMap,F=!!_.specularIntensityMap,tt=Nt&&!!_.transmissionMap,$=Nt&&!!_.thicknessMap,ft=!!_.gradientMap,ot=!!_.alphaMap,ut=_.alphaTest>0,Dt=!!_.alphaHash,Yt=!!_.extensions;let at=ai;_.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(at=n.toneMapping);const It=Ut?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Wt={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:yt,fragmentShader:U,defines:_.defines,customVertexShaderID:H,customFragmentShaderID:it,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:I,batching:Xt,batchingColor:Xt&&R._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&R.instanceColor!==null,instancingMorph:Tt&&R.morphTexture!==null,outputColorSpace:dt===null?n.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ct,matcap:Gt,envMap:Qt,envMapMode:Qt&&V.mapping,envMapPMREM:Ut,envMapMaxLod:Ut?It.length-1:null,envMapSize:Ut?It[0].width:null,aoMap:$t,lightMap:Ft,bumpMap:pe,normalMap:ee,displacementMap:Ve,emissiveMap:Re,normalMapObjectSpace:ee&&_.normalMapType===qm,normalMapTangentSpace:ee&&_.normalMapType===Hl,packedNormalMap:ee&&_.normalMapType===Hl&&nM(_.normalMap.format),metalnessMap:je,roughnessMap:ke,anisotropy:We,anisotropyMap:zt,clearcoat:k,clearcoatMap:L,clearcoatNormalMap:S,clearcoatRoughnessMap:Y,diffuseRoughness:Pt,diffuseRoughnessMap:rt,dispersion:Bt,retroreflection:oe,iridescence:ct,iridescenceMap:et,iridescenceThicknessMap:lt,sheen:jt,sheenColorMap:mt,sheenRoughnessMap:J,specularMap:Q,specularColorMap:ht,specularIntensityMap:F,transmission:Nt,transmissionMap:tt,thicknessMap:$,gradientMap:ft,opaque:_.transparent===!1&&_.blending===qs&&_.alphaToCoverage===!1,alphaMap:ot,alphaTest:ut,alphaHash:Dt,combine:_.combine,mapUv:Ct&&h(_.map.channel),aoMapUv:$t&&h(_.aoMap.channel),lightMapUv:Ft&&h(_.lightMap.channel),bumpMapUv:pe&&h(_.bumpMap.channel),normalMapUv:ee&&h(_.normalMap.channel),displacementMapUv:Ve&&h(_.displacementMap.channel),emissiveMapUv:Re&&h(_.emissiveMap.channel),metalnessMapUv:je&&h(_.metalnessMap.channel),roughnessMapUv:ke&&h(_.roughnessMap.channel),anisotropyMapUv:zt&&h(_.anisotropyMap.channel),clearcoatMapUv:L&&h(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&h(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&h(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&h(_.diffuseRoughnessMap.channel),iridescenceMapUv:et&&h(_.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&h(_.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&h(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&h(_.sheenRoughnessMap.channel),specularMapUv:Q&&h(_.specularMap.channel),specularColorMapUv:ht&&h(_.specularColorMap.channel),specularIntensityMapUv:F&&h(_.specularIntensityMap.channel),transmissionMapUv:tt&&h(_.transmissionMap.channel),thicknessMapUv:$&&h(_.thicknessMap.channel),alphaMapUv:ot&&h(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ee||We),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!P.attributes.uv&&(Ct||ot),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&ee===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:st,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:nt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:C.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:at,decodeVideoTexture:Ct&&_.map.isVideoTexture===!0&&se.getTransfer(_.map.colorSpace)===de,decodeVideoTextureEmissive:Re&&_.emissiveMap.isVideoTexture===!0&&se.getTransfer(_.emissiveMap.colorSpace)===de,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ii,flipSided:_.side===mn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Yt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&_.extensions.multiDraw===!0||Xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Wt.vertexUv1s=u.has(1),Wt.vertexUv2s=u.has(2),Wt.vertexUv3s=u.has(3),u.clear(),Wt}function v(_){const T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(const N in _.defines)T.push(N),T.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(m(T,_),g(T,_),T.push(n.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function m(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function g(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){const T=d[_.type];let N;if(T){const w=kn[T];N=L0.clone(w.uniforms)}else N=_.uniforms;return N}function y(_,T){let N=l.get(T);return N!==void 0?++N.usedTimes:(N=new Qx(n,T,_,s),c.push(N),l.set(T,N)),N}function M(_){if(--_.usedTimes===0){const T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),l.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:y,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:b}}function sM(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,u){n.get(a)[o]=u}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function rM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Fu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ou(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,p,v,m,g){let x=n[t];return x===void 0?(x={id:d.id,object:d,geometry:h,material:p,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},n[t]=x):(x.id=d.id,x.object=d,x.geometry=h,x.material=p,x.materialVariant=a(d),x.groupOrder=v,x.renderOrder=d.renderOrder,x.z=m,x.group=g),t++,x}function u(d,h,p,v,m,g,x){x.reversedDepth===!0&&(m=-m);const y=o(d,h,p,v,m,g);p.transmission>0?i.push(y):p.transparent===!0?s.push(y):e.push(y)}function c(d,h,p,v,m,g){const x=o(d,h,p,v,m,g);p.transmission>0?i.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function l(d,h){e.length>1&&e.sort(d||rM),i.length>1&&i.sort(h||Fu),s.length>1&&s.sort(h||Fu)}function f(){for(let d=t,h=n.length;d<h;d++){const p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:u,unshift:c,finish:f,sort:l}}function aM(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new Ou,n.set(i,[a])):s>=r.length?(a=new Ou,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function oM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new ue};break;case"SpotLight":e={position:new q,direction:new q,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new q,halfWidth:new q,halfHeight:new q};break}return n[t.id]=e,e}}}function cM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let lM=0;function uM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function hM(n){const t=new oM,e=cM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);const s=new q,r=new Se,a=new Se;function o(c){let l=0,f=0,d=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let h=0,p=0,v=0,m=0,g=0,x=0,y=0,M=0,A=0,b=0,_=0,T=0,N=0,w=0;c.sort(uM);for(let C=0,O=c.length;C<O;C++){const P=c[C],z=P.color,W=P.intensity,V=P.distance;let j=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Gi?j=P.shadow.map.texture:j=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)l+=z.r*W,f+=z.g*W,d+=z.b*W;else if(P.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(P.sh.coefficients[I],W);w++}else if(P.isSunLight){const I=t.get(P);if(I.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const D=P.shadow,G=e.get(P);G.shadowIntensity=D.intensity,G.shadowBias=D.bias,G.shadowNormalBias=D.normalBias,G.shadowRadius=D.radius,G.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),i.sunShadow[p]=G,i.sunShadowMap[p]=j;const nt=D.getViewportCount();for(let yt=0;yt<nt;yt++)i.sunShadowMatrix[v+yt]=D.getMatrix(yt),i.sunShadowCascade[v+yt]=D._cascadeData[yt];v+=nt,p++}i.sun[h]=I,h++}else if(P.isDirectionalLight){const I=t.get(P);if(I.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const D=P.shadow,G=e.get(P);G.shadowIntensity=D.intensity,G.shadowBias=D.bias,G.shadowNormalBias=D.normalBias,G.shadowRadius=D.radius,G.shadowMapSize=D.mapSize,i.directionalShadow[m]=G,i.directionalShadowMap[m]=j,i.directionalShadowMatrix[m]=P.shadow.matrix,A++}i.directional[m]=I,m++}else if(P.isSpotLight){const I=t.get(P);I.position.setFromMatrixPosition(P.matrixWorld),I.color.copy(z).multiplyScalar(W),I.distance=V,I.coneCos=Math.cos(P.angle),I.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),I.decay=P.decay,i.spot[x]=I;const D=P.shadow;if(P.map&&(i.spotLightMap[T]=P.map,T++,D.updateMatrices(P),P.castShadow&&N++),i.spotLightMatrix[x]=D.matrix,P.castShadow){const G=e.get(P);G.shadowIntensity=D.intensity,G.shadowBias=D.bias,G.shadowNormalBias=D.normalBias,G.shadowRadius=D.radius,G.shadowMapSize=D.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=j,_++}x++}else if(P.isRectAreaLight){const I=t.get(P);I.color.copy(z).multiplyScalar(W),I.halfWidth.set(P.width*.5,0,0),I.halfHeight.set(0,P.height*.5,0),i.rectArea[y]=I,y++}else if(P.isPointLight){const I=t.get(P);if(I.color.copy(P.color).multiplyScalar(P.intensity),I.distance=P.distance,I.decay=P.decay,P.castShadow){const D=P.shadow,G=e.get(P);G.shadowIntensity=D.intensity,G.shadowBias=D.bias,G.shadowNormalBias=D.normalBias,G.shadowRadius=D.radius,G.shadowMapSize=D.mapSize,G.shadowCameraNear=D.camera.near,G.shadowCameraFar=D.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=j,i.pointShadowMatrix[g]=P.shadow.matrix,b++}i.point[g]=I,g++}else if(P.isHemisphereLight){const I=t.get(P);I.skyColor.copy(P.color).multiplyScalar(W),I.groundColor.copy(P.groundColor).multiplyScalar(W),i.hemi[M]=I,M++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=f,i.ambient[2]=d;const R=i.hash;(R.sunLength!==h||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==y||R.hemiLength!==M||R.numSunShadows!==p||R.numDirectionalShadows!==A||R.numPointShadows!==b||R.numSpotShadows!==_||R.numSpotMaps!==T||R.numLightProbes!==w)&&(i.sun.length=h,i.directional.length=m,i.spot.length=x,i.rectArea.length=y,i.point.length=g,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+T-N,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=w,R.sunLength=h,R.directionalLength=m,R.pointLength=g,R.spotLength=x,R.rectAreaLength=y,R.hemiLength=M,R.numSunShadows=p,R.numDirectionalShadows=A,R.numPointShadows=b,R.numSpotShadows=_,R.numSpotMaps=T,R.numLightProbes=w,i.version=lM++)}function u(c,l){let f=0,d=0,h=0,p=0,v=0,m=0;const g=l.matrixWorldInverse;for(let x=0,y=c.length;x<y;x++){const M=c[x];if(M.isSunLight){const A=i.sun[f];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),f++}else if(M.isDirectionalLight){const A=i.directional[d];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(M.isSpotLight){const A=i.spot[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(M.isRectAreaLight){const A=i.rectArea[v];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){const A=i.point[h];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),h++}else if(M.isHemisphereLight){const A=i.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:u,state:i}}function Bu(n){const t=new hM(n),e=[],i=[],s=[];function r(f){l.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){i.push(f)}function u(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}const l={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:l,setupLights:u,setupLightsView:c,pushLight:a,pushShadow:o}}function fM(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Bu(n),t.set(s,[o])):r>=a.length?(o=new Bu(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const dM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,mM=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],gM=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],zu=new Se,Gs=new q,Ao=new q;function _M(n,t,e){let i=new da;const s=new Zt,r=new Zt,a=new Ae,o=new N0,u=new U0,c={},l=e.maxTextureSize,f={[ki]:mn,[mn]:ki,[ii]:ii},d=new Ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:dM,fragmentShader:pM}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const p=new _n;p.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new an(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zr;let g=this.type;this.render=function(b,_,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Tm&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zr);const N=n.getRenderTarget(),w=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),C=n.state;C.setBlending(vs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const O=g!==this.type;O&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(z=>z.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,z=b.length;P<z;P++){const W=b[P],V=W.shadow;if(V===void 0){Ot("WebGLShadowMap:",W,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const j=V.getFrameExtents();s.multiply(j),r.copy(V.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/j.x),s.x=r.x*j.x,V.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/j.y),s.y=r.y*j.y,V.mapSize.y=r.y));const I=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=I,V.map===null||O===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Vs){if(W.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Dn(s.x,s.y,{format:Gi,type:Nn,minFilter:pn,magFilter:pn,generateMipmaps:!1}),V.map.texture.name=W.name+".shadowMap",V.map.depthTexture=new Ts(s.x,s.y,Hn),V.map.depthTexture.name=W.name+".shadowMapDepth",V.map.depthTexture.format=bi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=De,V.map.depthTexture.magFilter=De}else W.isPointLight?(V.map=new Yc(s.x),V.map.depthTexture=new Wh(s.x,Wn)):(V.map=new Dn(s.x,s.y),V.map.depthTexture=new Ts(s.x,s.y,Wn)),V.map.depthTexture.name=W.name+".shadowMap",V.map.depthTexture.format=bi,this.type===Zr?(V.map.depthTexture.compareFunction=I?Ah:bh,V.map.depthTexture.minFilter=pn,V.map.depthTexture.magFilter=pn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=De,V.map.depthTexture.magFilter=De);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);const D=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();W.isPointLight!==!0&&V.updateMatrices(W,T);const G=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:T.layers;for(let nt=0;nt<D;nt++){const yt=V.getCamera(nt);if(W.isPointLight){const U=V.camera,H=V.matrix,it=W.distance||U.far;it!==U.far&&(U.far=it,U.updateProjectionMatrix()),Gs.setFromMatrixPosition(W.matrixWorld),U.position.copy(Gs),Ao.copy(U.position),Ao.add(mM[nt]),U.up.copy(gM[nt]),U.lookAt(Ao),U.updateMatrixWorld(),H.makeTranslation(-Gs.x,-Gs.y,-Gs.z),zu.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),V._frustum.setFromProjectionMatrix(zu,U.coordinateSystem,U.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,nt),n.clear();else{nt===0&&(n.setRenderTarget(V.map),n.clear());const U=V.getViewport(nt);a.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),C.viewport(a)}i=V.getFrustum(nt),M(_,T,yt,W,G,this.type)}V.isPointLightShadow!==!0&&this.type===Vs&&x(V,T),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(N,w,R)};function x(b,_){const T=t.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,h.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),b.mapPass===null?b.mapPass=new Dn(s.x,s.y,{format:Gi,type:Nn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(_,null,T,d,v,null),h.uniforms.shadow_pass.value=b.mapPass.texture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(_,null,T,h,v,null)}function y(b,_,T,N){let w=null;const R=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)w=R;else if(w=T.isPointLight===!0?u:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const C=w.uuid,O=_.uuid;let P=c[C];P===void 0&&(P={},c[C]=P);let z=P[O];z===void 0&&(z=w.clone(),P[O]=z,_.addEventListener("dispose",A)),w=z}if(w.visible=_.visible,w.wireframe=_.wireframe,N===Vs?w.side=_.shadowSide!==null?_.shadowSide:_.side:w.side=_.shadowSide!==null?_.shadowSide:f[_.side],w.alphaMap=_.alphaMap,w.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,w.map=_.map,w.clipShadows=_.clipShadows,w.clippingPlanes=_.clippingPlanes,w.clipIntersection=_.clipIntersection,w.displacementMap=_.displacementMap,w.displacementScale=_.displacementScale,w.displacementBias=_.displacementBias,w.wireframeLinewidth=_.wireframeLinewidth,w.linewidth=_.linewidth,T.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const C=n.properties.get(w);C.light=T}return w}function M(b,_,T,N,w,R){if(b.visible===!1)return;if(b.layers.test(w)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===Vs)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);const P=t.update(b),z=b.material;if(Array.isArray(z)){const W=P.groups;for(let V=0,j=W.length;V<j;V++){const I=W[V],D=z[I.materialIndex];if(D&&D.visible){const G=y(b,D,N,R);b.onBeforeShadow(n,b,_,T,P,G,I),n.renderBufferDirect(T,null,P,G,b,I),b.onAfterShadow(n,b,_,T,P,G,I)}}}else if(z.visible){const W=y(b,z,N,R);b.onBeforeShadow(n,b,_,T,P,W,null),n.renderBufferDirect(T,null,P,W,b,null),b.onAfterShadow(n,b,_,T,P,W,null)}}const O=b.children;for(let P=0,z=O.length;P<z;P++)M(O[P],_,T,N,w,R)}function A(b){b.target.removeEventListener("dispose",A);for(const T in c){const N=c[T],w=b.target.uuid;w in N&&(N[w].dispose(),delete N[w])}}}function vM(n,t){function e(){let F=!1;const tt=new Ae;let $=null;const ft=new Ae(0,0,0,0);return{setMask:function(ot){$!==ot&&!F&&(n.colorMask(ot,ot,ot,ot),$=ot)},setLocked:function(ot){F=ot},setClear:function(ot,ut,Dt,Yt,at){at===!0&&(ot*=Yt,ut*=Yt,Dt*=Yt),tt.set(ot,ut,Dt,Yt),ft.equals(tt)===!1&&(n.clearColor(ot,ut,Dt,Yt),ft.copy(tt))},reset:function(){F=!1,$=null,ft.set(-1,0,0,0)}}}function i(){let F=!1,tt=!1,$=null,ft=null,ot=null;return{setReversed:function(ut){if(tt!==ut){const Dt=t.get("EXT_clip_control");ut?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),tt=ut;const Yt=ot;ot=null,this.setClear(Yt)}},getReversed:function(){return tt},setTest:function(ut){ut?st(n.DEPTH_TEST):Tt(n.DEPTH_TEST)},setMask:function(ut){$!==ut&&!F&&(n.depthMask(ut),$=ut)},setFunc:function(ut){if(tt&&(ut=i0[ut]),ft!==ut){switch(ut){case Bo:n.depthFunc(n.NEVER);break;case zo:n.depthFunc(n.ALWAYS);break;case ko:n.depthFunc(n.LESS);break;case Qs:n.depthFunc(n.LEQUAL);break;case Go:n.depthFunc(n.EQUAL);break;case Ho:n.depthFunc(n.GEQUAL);break;case Vo:n.depthFunc(n.GREATER);break;case Wo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ft=ut}},setLocked:function(ut){F=ut},setClear:function(ut){ot!==ut&&(ot=ut,tt&&(ut=1-ut),n.clearDepth(ut))},reset:function(){F=!1,$=null,ft=null,ot=null,tt=!1}}}function s(){let F=!1,tt=null,$=null,ft=null,ot=null,ut=null,Dt=null,Yt=null,at=null;return{setTest:function(It){F||(It?st(n.STENCIL_TEST):Tt(n.STENCIL_TEST))},setMask:function(It){tt!==It&&!F&&(n.stencilMask(It),tt=It)},setFunc:function(It,Wt,vt){($!==It||ft!==Wt||ot!==vt)&&(n.stencilFunc(It,Wt,vt),$=It,ft=Wt,ot=vt)},setOp:function(It,Wt,vt){(ut!==It||Dt!==Wt||Yt!==vt)&&(n.stencilOp(It,Wt,vt),ut=It,Dt=Wt,Yt=vt)},setLocked:function(It){F=It},setClear:function(It){at!==It&&(n.clearStencil(It),at=It)},reset:function(){F=!1,tt=null,$=null,ft=null,ot=null,ut=null,Dt=null,Yt=null,at=null}}}const r=new e,a=new i,o=new s;let u={};const c=new WeakMap;let l={},f={},d={},h=new WeakMap,p=[],v=null,m=!1,g=null,x=null,y=null,M=null,A=null,b=null,_=null,T=new ue(0,0,0),N=0,w=!1,R=null,C=null,O=null,P=null,z=null;const W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,j=0;const I=n.getParameter(n.VERSION);I.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(I)[1]),V=j>=1):I.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),V=j>=2);let D=null,G={};const nt=n.getParameter(n.SCISSOR_BOX),yt=n.getParameter(n.VIEWPORT),U=new Ae().fromArray(nt),H=new Ae().fromArray(yt);function it(F,tt,$,ft){const ot=new Uint8Array(4),ut=n.createTexture();n.bindTexture(F,ut),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Dt=0;Dt<$;Dt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(tt,0,n.RGBA,1,1,ft,0,n.RGBA,n.UNSIGNED_BYTE,ot):n.texImage2D(tt+Dt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ot);return ut}const dt={};dt[n.TEXTURE_2D]=it(n.TEXTURE_2D,n.TEXTURE_2D,1),dt[n.TEXTURE_CUBE_MAP]=it(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[n.TEXTURE_2D_ARRAY]=it(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),dt[n.TEXTURE_3D]=it(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(n.DEPTH_TEST),a.setFunc(Qs),pe(!1),ee(Bl),st(n.CULL_FACE),$t(vs);function st(F){l[F]!==!0&&(n.enable(F),l[F]=!0)}function Tt(F){l[F]!==!1&&(n.disable(F),l[F]=!1)}function Xt(F,tt){return d[F]!==tt?(n.bindFramebuffer(F,tt),d[F]=tt,F===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=tt),F===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=tt),!0):!1}function Ct(F,tt){let $=p,ft=!1;if(F){$=h.get(tt),$===void 0&&($=[],h.set(tt,$));const ot=F.textures;if($.length!==ot.length||$[0]!==n.COLOR_ATTACHMENT0){for(let ut=0,Dt=ot.length;ut<Dt;ut++)$[ut]=n.COLOR_ATTACHMENT0+ut;$.length=ot.length,ft=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,ft=!0);ft&&n.drawBuffers($)}function Gt(F){return v!==F?(n.useProgram(F),v=F,!0):!1}const Qt={[ms]:n.FUNC_ADD,[Am]:n.FUNC_SUBTRACT,[wm]:n.FUNC_REVERSE_SUBTRACT};Qt[Rm]=n.MIN,Qt[Cm]=n.MAX;const Ut={[Lm]:n.ZERO,[Pm]:n.ONE,[Dm]:n.SRC_COLOR,[oh]:n.SRC_ALPHA,[Bm]:n.SRC_ALPHA_SATURATE,[Fm]:n.DST_COLOR,[Nm]:n.DST_ALPHA,[Im]:n.ONE_MINUS_SRC_COLOR,[ch]:n.ONE_MINUS_SRC_ALPHA,[Om]:n.ONE_MINUS_DST_COLOR,[Um]:n.ONE_MINUS_DST_ALPHA,[zm]:n.CONSTANT_COLOR,[km]:n.ONE_MINUS_CONSTANT_COLOR,[Gm]:n.CONSTANT_ALPHA,[Hm]:n.ONE_MINUS_CONSTANT_ALPHA};function $t(F,tt,$,ft,ot,ut,Dt,Yt,at,It){if(F===vs){m===!0&&(Tt(n.BLEND),m=!1);return}if(m===!1&&(st(n.BLEND),m=!0),F!==bm){if(F!==g||It!==w){if((x!==ms||A!==ms)&&(n.blendEquation(n.FUNC_ADD),x=ms,A=ms),It)switch(F){case qs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zl:n.blendFunc(n.ONE,n.ONE);break;case kl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ce("WebGLState: Invalid blending: ",F);break}else switch(F){case qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case kl:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gl:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",F);break}y=null,M=null,b=null,_=null,T.set(0,0,0),N=0,g=F,w=It}return}ot=ot||tt,ut=ut||$,Dt=Dt||ft,(tt!==x||ot!==A)&&(n.blendEquationSeparate(Qt[tt],Qt[ot]),x=tt,A=ot),($!==y||ft!==M||ut!==b||Dt!==_)&&(n.blendFuncSeparate(Ut[$],Ut[ft],Ut[ut],Ut[Dt]),y=$,M=ft,b=ut,_=Dt),(Yt.equals(T)===!1||at!==N)&&(n.blendColor(Yt.r,Yt.g,Yt.b,at),T.copy(Yt),N=at),g=F,w=!1}function Ft(F,tt){F.side===ii?Tt(n.CULL_FACE):st(n.CULL_FACE);let $=F.side===mn;tt&&($=!$),pe($),F.blending===qs&&F.transparent===!1?$t(vs):$t(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const ft=F.stencilWrite;o.setTest(ft),ft&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Re(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?st(n.SAMPLE_ALPHA_TO_COVERAGE):Tt(n.SAMPLE_ALPHA_TO_COVERAGE)}function pe(F){R!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),R=F)}function ee(F){F!==ym?(st(n.CULL_FACE),F!==C&&(F===Bl?n.cullFace(n.BACK):F===Em?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Tt(n.CULL_FACE),C=F}function Ve(F){F!==O&&(V&&n.lineWidth(F),O=F)}function Re(F,tt,$){F?(st(n.POLYGON_OFFSET_FILL),(P!==tt||z!==$)&&(P=tt,z=$,a.getReversed()&&(tt=-tt,$=-$),n.polygonOffset(tt,$))):Tt(n.POLYGON_OFFSET_FILL)}function je(F){F?st(n.SCISSOR_TEST):Tt(n.SCISSOR_TEST)}function ke(F){F===void 0&&(F=n.TEXTURE0+W-1),D!==F&&(n.activeTexture(F),D=F)}function We(F,tt,$){$===void 0&&(D===null?$=n.TEXTURE0+W-1:$=D);let ft=G[$];ft===void 0&&(ft={type:void 0,texture:void 0},G[$]=ft),(ft.type!==F||ft.texture!==tt)&&(D!==$&&(n.activeTexture($),D=$),n.bindTexture(F,tt||dt[F]),ft.type=F,ft.texture=tt)}function k(){const F=G[D];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Pt(){try{n.compressedTexImage2D(...arguments)}catch(F){ce("WebGLState:",F)}}function Bt(){try{n.compressedTexImage3D(...arguments)}catch(F){ce("WebGLState:",F)}}function oe(){try{n.texSubImage2D(...arguments)}catch(F){ce("WebGLState:",F)}}function ct(){try{n.texSubImage3D(...arguments)}catch(F){ce("WebGLState:",F)}}function jt(){try{n.compressedTexSubImage2D(...arguments)}catch(F){ce("WebGLState:",F)}}function Nt(){try{n.compressedTexSubImage3D(...arguments)}catch(F){ce("WebGLState:",F)}}function zt(){try{n.texStorage2D(...arguments)}catch(F){ce("WebGLState:",F)}}function L(){try{n.texStorage3D(...arguments)}catch(F){ce("WebGLState:",F)}}function S(){try{n.texImage2D(...arguments)}catch(F){ce("WebGLState:",F)}}function Y(){try{n.texImage3D(...arguments)}catch(F){ce("WebGLState:",F)}}function rt(F){return f[F]!==void 0?f[F]:n.getParameter(F)}function et(F,tt){f[F]!==tt&&(n.pixelStorei(F,tt),f[F]=tt)}function lt(F){U.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),U.copy(F))}function mt(F){H.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),H.copy(F))}function J(F,tt){let $=c.get(tt);$===void 0&&($=new WeakMap,c.set(tt,$));let ft=$.get(F);ft===void 0&&(ft=n.getUniformBlockIndex(tt,F.name),n.uniformBlockBinding(tt,ft,ft),$.set(F,ft))}function Q(F,tt,$){const ot=c.get(tt).get(F);u[ot]!==$&&(n.bindBufferBase(n.UNIFORM_BUFFER,ot,$),u[ot]=$)}function ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),l={},f={},D=null,G={},d={},u={},h=new WeakMap,p=[],v=null,m=!1,g=null,x=null,y=null,M=null,A=null,b=null,_=null,T=new ue(0,0,0),N=0,w=!1,R=null,C=null,O=null,P=null,z=null,U.set(0,0,n.canvas.width,n.canvas.height),H.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:Tt,bindFramebuffer:Xt,drawBuffers:Ct,useProgram:Gt,setBlending:$t,setMaterial:Ft,setFlipSided:pe,setCullFace:ee,setLineWidth:Ve,setPolygonOffset:Re,setScissorTest:je,activeTexture:ke,bindTexture:We,unbindTexture:k,compressedTexImage2D:Pt,compressedTexImage3D:Bt,texImage2D:S,texImage3D:Y,pixelStorei:et,getParameter:rt,updateUBOMapping:J,uniformBlockBinding:Q,texStorage2D:zt,texStorage3D:L,texSubImage2D:oe,texSubImage3D:ct,compressedTexSubImage2D:jt,compressedTexSubImage3D:Nt,scissor:lt,viewport:mt,reset:ht}}function xM(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Zt,l=new WeakMap,f=new Set;let d;const h=new WeakMap,p=new Set,v=new FinalizationRegistry(L=>p.delete(L));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,S){return m?new OffscreenCanvas(L,S):ua("canvas")}function x(L,S,Y){let rt=1;const et=zt(L);if((et.width>Y||et.height>Y)&&(rt=Y/Math.max(et.width,et.height)),rt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const lt=Math.floor(rt*et.width),mt=Math.floor(rt*et.height);d===void 0&&(d=g(lt,mt));const J=S?g(lt,mt):d;return J.width=lt,J.height=mt,J.getContext("2d").drawImage(L,0,0,lt,mt),Ot("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+lt+"x"+mt+")."),J}else return"data"in L&&Ot("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),L;return L}function y(L){return L.generateMipmaps}function M(L){n.generateMipmap(L)}function A(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(L,S,Y,rt,et,lt=!1){if(L!==null){if(n[L]!==void 0)return n[L];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let mt;rt&&(mt=t.get("EXT_texture_norm16"),mt||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=S;if(S===n.RED&&(Y===n.FLOAT&&(J=n.R32F),Y===n.HALF_FLOAT&&(J=n.R16F),Y===n.UNSIGNED_BYTE&&(J=n.R8),Y===n.UNSIGNED_SHORT&&mt&&(J=mt.R16_EXT),Y===n.SHORT&&mt&&(J=mt.R16_SNORM_EXT)),S===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(J=n.R8UI),Y===n.UNSIGNED_SHORT&&(J=n.R16UI),Y===n.UNSIGNED_INT&&(J=n.R32UI),Y===n.BYTE&&(J=n.R8I),Y===n.SHORT&&(J=n.R16I),Y===n.INT&&(J=n.R32I)),S===n.RG&&(Y===n.FLOAT&&(J=n.RG32F),Y===n.HALF_FLOAT&&(J=n.RG16F),Y===n.UNSIGNED_BYTE&&(J=n.RG8),Y===n.UNSIGNED_SHORT&&mt&&(J=mt.RG16_EXT),Y===n.SHORT&&mt&&(J=mt.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(J=n.RG8UI),Y===n.UNSIGNED_SHORT&&(J=n.RG16UI),Y===n.UNSIGNED_INT&&(J=n.RG32UI),Y===n.BYTE&&(J=n.RG8I),Y===n.SHORT&&(J=n.RG16I),Y===n.INT&&(J=n.RG32I)),S===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(J=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(J=n.RGB16UI),Y===n.UNSIGNED_INT&&(J=n.RGB32UI),Y===n.BYTE&&(J=n.RGB8I),Y===n.SHORT&&(J=n.RGB16I),Y===n.INT&&(J=n.RGB32I)),S===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),Y===n.UNSIGNED_INT&&(J=n.RGBA32UI),Y===n.BYTE&&(J=n.RGBA8I),Y===n.SHORT&&(J=n.RGBA16I),Y===n.INT&&(J=n.RGBA32I)),S===n.RGB&&(Y===n.UNSIGNED_SHORT&&mt&&(J=mt.RGB16_EXT),Y===n.SHORT&&mt&&(J=mt.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),S===n.RGBA){const Q=lt?ca:se.getTransfer(et);Y===n.FLOAT&&(J=n.RGBA32F),Y===n.HALF_FLOAT&&(J=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(J=Q===de?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&mt&&(J=mt.RGBA16_EXT),Y===n.SHORT&&mt&&(J=mt.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(L,S){let Y;return L?S===null||S===Wn||S===Es?Y=n.DEPTH24_STENCIL8:S===Hn?Y=n.DEPTH32F_STENCIL8:S===tr&&(Y=n.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Wn||S===Es?Y=n.DEPTH_COMPONENT24:S===Hn?Y=n.DEPTH_COMPONENT32F:S===tr&&(Y=n.DEPTH_COMPONENT16),Y}function T(L,S){return y(L)===!0||L.isFramebufferTexture&&L.minFilter!==De&&L.minFilter!==pn?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function N(L){const S=new WeakRef(L);i.get(L).__ref=S,p.add(S),v.register(L,S,S)}function w(L){const S=i.get(L).__ref;S!==void 0&&(p.delete(S),v.unregister(S))}function R(L){O(L.target)}function C(L){P(L.target)}function O(L){L.removeEventListener("dispose",R),w(L),W(L),L.isVideoTexture&&l.delete(L),L.isHTMLTexture&&f.delete(L)}function P(L){L.removeEventListener("dispose",C),w(L),j(L)}function z(){for(const L of p){const S=L.deref();S!==void 0&&(S.isRenderTarget===!0?P(S):O(S))}p.clear(),f.clear()}function W(L){const S=i.get(L);if(S.__webglInit===void 0)return;const Y=L.source,rt=h.get(Y);if(rt){const et=rt[S.__cacheKey];et.usedTimes--,et.usedTimes===0&&V(L),Object.keys(rt).length===0&&h.delete(Y)}i.remove(L)}function V(L){const S=i.get(L);n.deleteTexture(S.__webglTexture);const Y=L.source,rt=h.get(Y);delete rt[S.__cacheKey],a.memory.textures--}function j(L){const S=i.get(L);S.__depthDisposeCallback&&S.__depthDisposeCallback();const Y=L.depthTexture;if(Y&&Y.renderTarget===L&&O(Y),L.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(S.__webglFramebuffer[et]))for(let lt=0;lt<S.__webglFramebuffer[et].length;lt++)n.deleteFramebuffer(S.__webglFramebuffer[et][lt]);else n.deleteFramebuffer(S.__webglFramebuffer[et]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[et])}else{if(Array.isArray(S.__webglFramebuffer))for(let et=0;et<S.__webglFramebuffer.length;et++)n.deleteFramebuffer(S.__webglFramebuffer[et]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let et=0;et<S.__webglColorRenderbuffer.length;et++)S.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[et]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const rt=L.textures;for(let et=0,lt=rt.length;et<lt;et++){const mt=i.get(rt[et]);mt.__webglTexture&&(n.deleteTexture(mt.__webglTexture),a.memory.textures--),i.remove(rt[et])}i.remove(L)}let I=0;function D(){I=0}function G(){return I}function nt(L){I=L}function yt(){const L=I;return L>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,L}function U(L){const S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.mipmapsAutoUpdate),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function H(L,S){const Y=i.get(L);if(L.isVideoTexture&&jt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Y.__version!==L.version){const rt=L.image;if(rt===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{Ft(Y,L,S);return}}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+S)}function it(L,S){const Y=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){Ft(Y,L,S);return}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+S)}function dt(L,S){const Y=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){Ft(Y,L,S);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+S)}function st(L,S){const Y=i.get(L);if(L.version>0&&Y.__version!==L.version){pe(Y,L,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+S)}const Tt={[Xo]:n.REPEAT,[si]:n.CLAMP_TO_EDGE,[Yo]:n.MIRRORED_REPEAT},Xt={[De]:n.NEAREST,[Xm]:n.NEAREST_MIPMAP_NEAREST,[gr]:n.NEAREST_MIPMAP_LINEAR,[pn]:n.LINEAR,[Qa]:n.LINEAR_MIPMAP_NEAREST,[Mi]:n.LINEAR_MIPMAP_LINEAR},Ct={[Zm]:n.NEVER,[wh]:n.ALWAYS,[$m]:n.LESS,[bh]:n.LEQUAL,[Jm]:n.EQUAL,[Ah]:n.GEQUAL,[Qm]:n.GREATER,[jm]:n.NOTEQUAL};function Gt(L,S){if(S.type===Hn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===pn||S.magFilter===Qa||S.magFilter===gr||S.magFilter===Mi||S.minFilter===pn||S.minFilter===Qa||S.minFilter===gr||S.minFilter===Mi)&&Ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,Tt[S.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Tt[S.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Tt[S.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Xt[S.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Xt[S.minFilter]),S.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Ct[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===De||S.minFilter!==gr&&S.minFilter!==Mi||S.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Qt(L,S){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",R),N(S));const rt=S.source;let et=h.get(rt);et===void 0&&(et={},h.set(rt,et));const lt=U(S);if(lt!==L.__cacheKey){et[lt]===void 0&&(et[lt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),et[lt].usedTimes++;const mt=et[L.__cacheKey];mt!==void 0&&(et[L.__cacheKey].usedTimes--,mt.usedTimes===0&&V(S)),L.__cacheKey=lt,L.__webglTexture=et[lt].texture}return Y}function Ut(L,S,Y){return Math.floor(Math.floor(L/Y)/S)}function $t(L,S,Y,rt){const lt=L.updateRanges;if(lt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,Y,rt,S.data);else{lt.sort((F,tt)=>F.start-tt.start);let mt=0;for(let F=1;F<lt.length;F++){const tt=lt[mt],$=lt[F],ft=tt.start+tt.count,ot=Ut($.start,S.width,4),ut=Ut(tt.start,S.width,4);$.start<=ft+1&&ot===ut&&Ut($.start+$.count-1,S.width,4)===ot?tt.count=Math.max(tt.count,$.start+$.count-tt.start):(++mt,lt[mt]=$)}lt.length=mt+1;const J=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),ht=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let F=0,tt=lt.length;F<tt;F++){const $=lt[F],ft=Math.floor($.start/4),ot=Math.ceil($.count/4),ut=ft%S.width,Dt=Math.floor(ft/S.width),Yt=ot,at=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(n.TEXTURE_2D,0,ut,Dt,Yt,at,Y,rt,S.data)}L.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,ht)}}function Ft(L,S,Y){let rt=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(rt=n.TEXTURE_3D);const et=Qt(L,S),lt=S.source;e.bindTexture(rt,L.__webglTexture,n.TEXTURE0+Y);const mt=i.get(lt);if(lt.version!==mt.__version||et===!0){if(e.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const at=se.getPrimaries(se.workingColorSpace),It=S.colorSpace===Gn?null:se.getPrimaries(S.colorSpace),Wt=S.colorSpace===Gn||at===It?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let Q=x(S.image,!1,s.maxTextureSize);Q=Nt(S,Q);const ht=r.convert(S.format,S.colorSpace),F=r.convert(S.type);let tt=b(S.internalFormat,ht,F,S.normalized,S.colorSpace,S.isVideoTexture);Gt(rt,S);let $;const ft=S.mipmaps,ot=S.isVideoTexture!==!0,ut=mt.__version===void 0||et===!0,Dt=lt.dataReady,Yt=T(S,Q);if(S.isDepthTexture)tt=_(S.format===Si,S.type),ut&&(ot?e.texStorage2D(n.TEXTURE_2D,1,tt,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,tt,Q.width,Q.height,0,ht,F,null));else if(S.isDataTexture)if(ft.length>0){ot&&ut&&e.texStorage2D(n.TEXTURE_2D,Yt,tt,ft[0].width,ft[0].height);for(let at=0,It=ft.length;at<It;at++)$=ft[at],ot?Dt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,$.width,$.height,ht,F,$.data):e.texImage2D(n.TEXTURE_2D,at,tt,$.width,$.height,0,ht,F,$.data);S.generateMipmaps=!1}else ot?(ut&&e.texStorage2D(n.TEXTURE_2D,Yt,tt,Q.width,Q.height),Dt&&$t(S,Q,ht,F)):e.texImage2D(n.TEXTURE_2D,0,tt,Q.width,Q.height,0,ht,F,Q.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ot&&ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Yt,tt,ft[0].width,ft[0].height,Q.depth);for(let at=0,It=ft.length;at<It;at++)if($=ft[at],S.format!==En)if(ht!==null)if(ot){if(Dt)if(S.layerUpdates.size>0){const Wt=vu($.width,$.height,S.format,S.type);for(const vt of S.layerUpdates){const fe=$.data.subarray(vt*Wt/$.data.BYTES_PER_ELEMENT,(vt+1)*Wt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,vt,$.width,$.height,1,ht,fe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,$.width,$.height,Q.depth,ht,$.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,tt,$.width,$.height,Q.depth,0,$.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Dt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,$.width,$.height,Q.depth,ht,F,$.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,tt,$.width,$.height,Q.depth,0,ht,F,$.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ot&&ut&&e.texStorage2D(n.TEXTURE_2D,Yt,tt,ft[0].width,ft[0].height);for(let at=0,It=ft.length;at<It;at++)$=ft[at],S.format!==En?ht!==null?ot?Dt&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,$.width,$.height,ht,$.data):e.compressedTexImage2D(n.TEXTURE_2D,at,tt,$.width,$.height,0,$.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Dt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,$.width,$.height,ht,F,$.data):e.texImage2D(n.TEXTURE_2D,at,tt,$.width,$.height,0,ht,F,$.data)}else if(S.isDataArrayTexture)if(ot){if(ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Yt,tt,Q.width,Q.height,Q.depth),Dt)if(S.layerUpdates.size>0){const at=vu(Q.width,Q.height,S.format,S.type);for(const It of S.layerUpdates){const Wt=Q.data.subarray(It*at/Q.data.BYTES_PER_ELEMENT,(It+1)*at/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,It,Q.width,Q.height,1,ht,F,Wt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ht,F,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,tt,Q.width,Q.height,Q.depth,0,ht,F,Q.data);else if(S.isData3DTexture)ot?(ut&&e.texStorage3D(n.TEXTURE_3D,Yt,tt,Q.width,Q.height,Q.depth),Dt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ht,F,Q.data)):e.texImage3D(n.TEXTURE_3D,0,tt,Q.width,Q.height,Q.depth,0,ht,F,Q.data);else if(S.isFramebufferTexture){if(ut)if(ot)e.texStorage2D(n.TEXTURE_2D,Yt,tt,Q.width,Q.height);else{let at=Q.width,It=Q.height;for(let Wt=0;Wt<Yt;Wt++)e.texImage2D(n.TEXTURE_2D,Wt,tt,at,It,0,ht,F,null),at>>=1,It>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){const at=n.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),Q.parentNode!==at){at.appendChild(Q),f.add(S),at.onpaint=It=>{const Wt=It.changedElements;for(const vt of f)Wt.includes(vt.image)&&(vt.needsUpdate=!0)},at.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Q);else{const Wt=n.RGBA,vt=n.RGBA,fe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Wt,vt,fe,Q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ft.length>0){if(ot&&ut){const at=zt(ft[0]);e.texStorage2D(n.TEXTURE_2D,Yt,tt,at.width,at.height)}for(let at=0,It=ft.length;at<It;at++)$=ft[at],ot?Dt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,ht,F,$):e.texImage2D(n.TEXTURE_2D,at,tt,ht,F,$);S.generateMipmaps=!1}else if(ot){if(ut){const at=zt(Q);e.texStorage2D(n.TEXTURE_2D,Yt,tt,at.width,at.height)}Dt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht,F,Q)}else e.texImage2D(n.TEXTURE_2D,0,tt,ht,F,Q);y(S)&&S.mipmapsAutoUpdate===!0&&M(rt),mt.__version=lt.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function pe(L,S,Y){if(S.image.length!==6)return;const rt=Qt(L,S),et=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+Y);const lt=i.get(et);if(et.version!==lt.__version||rt===!0){e.activeTexture(n.TEXTURE0+Y);const mt=se.getPrimaries(se.workingColorSpace),J=S.colorSpace===Gn?null:se.getPrimaries(S.colorSpace),Q=S.colorSpace===Gn||mt===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const ht=S.isCompressedTexture||S.image[0].isCompressedTexture,F=S.image[0]&&S.image[0].isDataTexture,tt=[];for(let vt=0;vt<6;vt++)!ht&&!F?tt[vt]=x(S.image[vt],!0,s.maxCubemapSize):tt[vt]=F?S.image[vt].image:S.image[vt],tt[vt]=Nt(S,tt[vt]);const $=tt[0],ft=r.convert(S.format,S.colorSpace),ot=r.convert(S.type);let ut=b(S.internalFormat,ft,ot,S.normalized,S.colorSpace);const Dt=S.isVideoTexture!==!0,Yt=lt.__version===void 0||rt===!0,at=et.dataReady;let It=T(S,$);Gt(n.TEXTURE_CUBE_MAP,S);let Wt;if(S.isDepthTexture){if(ut=_(S.format===Si,S.type),Yt)if(Dt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ut,$.width,$.height);else for(let vt=0;vt<6;vt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,$.width,$.height,0,ft,ot,null)}else if(ht){Dt&&Yt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,It,ut,$.width,$.height);for(let vt=0;vt<6;vt++){Wt=tt[vt].mipmaps;for(let fe=0;fe<Wt.length;fe++){const Ue=Wt[fe];S.format!==En?ft!==null?Dt?at&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,fe,0,0,Ue.width,Ue.height,ft,Ue.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,fe,ut,Ue.width,Ue.height,0,Ue.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,fe,0,0,Ue.width,Ue.height,ft,ot,Ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,fe,ut,Ue.width,Ue.height,0,ft,ot,Ue.data)}}}else{if(Wt=S.mipmaps,Dt&&Yt){Wt.length>0&&It++;const vt=zt(tt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,It,ut,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(F){Dt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,tt[vt].width,tt[vt].height,ft,ot,tt[vt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,tt[vt].width,tt[vt].height,0,ft,ot,tt[vt].data);for(let fe=0;fe<Wt.length;fe++){const li=Wt[fe].image[vt].image;Dt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,fe+1,0,0,li.width,li.height,ft,ot,li.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,fe+1,ut,li.width,li.height,0,ft,ot,li.data)}}else{Dt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ft,ot,tt[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,ft,ot,tt[vt]);for(let fe=0;fe<Wt.length;fe++){const Ue=Wt[fe];Dt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,fe+1,0,0,ft,ot,Ue.image[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,fe+1,ut,ft,ot,Ue.image[vt])}}}y(S)&&S.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),lt.__version=et.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function ee(L,S,Y,rt,et,lt){const mt=r.convert(Y.format,Y.colorSpace),J=r.convert(Y.type),Q=b(Y.internalFormat,mt,J,Y.normalized,Y.colorSpace),ht=i.get(S),F=i.get(Y);if(F.__renderTarget=S,!ht.__hasExternalTextures){const tt=Math.max(1,S.width>>lt),$=Math.max(1,S.height>>lt);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,lt,Q,tt,$,S.depth,0,mt,J,null):e.texImage2D(et,lt,Q,tt,$,0,mt,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),ct(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,et,F.__webglTexture,0,oe(S)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,et,F.__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(L,S,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,L),S.depthBuffer){const rt=S.depthTexture,et=rt&&rt.isDepthTexture?rt.type:null,lt=_(S.stencilBuffer,et),mt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ct(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe(S),lt,S.width,S.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe(S),lt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,lt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,L)}else{const rt=S.textures;for(let et=0;et<rt.length;et++){const lt=rt[et],mt=r.convert(lt.format,lt.colorSpace),J=r.convert(lt.type),Q=b(lt.internalFormat,mt,J,lt.normalized,lt.colorSpace);ct(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe(S),Q,S.width,S.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe(S),Q,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Q,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Re(L,S,Y){const rt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const et=i.get(S.depthTexture);et.__renderTarget=S;const lt=rt?S.depthTexture.image[0]:S.depthTexture.image;(!et.__webglTexture||lt.width!==S.width||lt.height!==S.height)&&(lt.width=S.width,lt.height=S.height,S.depthTexture.needsUpdate=!0),rt?st(S.depthTexture,0):H(S.depthTexture,0);const mt=et.__webglTexture,J=oe(S),Q=rt?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,ht=S.depthTexture.format===Si?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===bi)ct(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,Q,mt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ht,Q,mt,0);else if(S.depthTexture.format===Si)ct(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,Q,mt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ht,Q,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(L){const S=i.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){const rt=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),rt){const et=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,rt.removeEventListener("dispose",et)};rt.addEventListener("dispose",et),S.__depthDisposeCallback=et}S.__boundDepthTexture=rt}if(L.depthTexture&&!S.__autoAllocateDepthBuffer)if(Y)for(let rt=0;rt<6;rt++)Re(S.__webglFramebuffer[rt],L,rt);else L.texture.mipmaps.length>0?Re(S.__webglFramebuffer[0],L,0):Re(S.__webglFramebuffer,L,0);else if(Y){S.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[rt]),S.__webglDepthbuffer[rt]===void 0)S.__webglDepthbuffer[rt]=n.createRenderbuffer(),Ve(S.__webglDepthbuffer[rt],L,!1);else{const et=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=S.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,lt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Ve(S.__webglDepthbuffer,L,!1);else{const et=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(L,S,Y){const rt=i.get(L);S!==void 0&&ee(rt.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&je(L)}function We(L){const S=L.texture,Y=i.get(L),rt=i.get(S);L.addEventListener("dispose",C),N(L);const et=L.textures,lt=L.isWebGLCubeRenderTarget===!0,mt=et.length>1;if(mt||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=S.version,a.memory.textures++),lt){Y.__webglFramebuffer=[];for(let J=0;J<6;J++)if(S.mipmaps.length>0){Y.__webglFramebuffer[J]=[];for(let Q=0;Q<S.mipmaps.length;Q++)Y.__webglFramebuffer[J][Q]=n.createFramebuffer()}else Y.__webglFramebuffer[J]=n.createFramebuffer()}else{if(S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let J=0;J<S.mipmaps.length;J++)Y.__webglFramebuffer[J]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(mt)for(let J=0,Q=et.length;J<Q;J++){const ht=i.get(et[J]);ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&ct(L)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let J=0;J<et.length;J++){const Q=et[J];Y.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[J]);const ht=r.convert(Q.format,Q.colorSpace),F=r.convert(Q.type),tt=b(Q.internalFormat,ht,F,Q.normalized,Q.colorSpace,L.isXRRenderTarget===!0),$=oe(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,tt,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,Y.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),Ve(Y.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(lt){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),Gt(n.TEXTURE_CUBE_MAP,S);for(let J=0;J<6;J++)if(S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)ee(Y.__webglFramebuffer[J][Q],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else ee(Y.__webglFramebuffer[J],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);y(S)?M(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let J=0,Q=et.length;J<Q;J++){const ht=et[J],F=i.get(ht);let tt=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(tt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,F.__webglTexture),Gt(tt,ht),ee(Y.__webglFramebuffer,L,ht,n.COLOR_ATTACHMENT0+J,tt,0),y(ht)&&M(tt)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(J=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,rt.__webglTexture),Gt(J,S),S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)ee(Y.__webglFramebuffer[Q],L,S,n.COLOR_ATTACHMENT0,J,Q);else ee(Y.__webglFramebuffer,L,S,n.COLOR_ATTACHMENT0,J,0);y(S)?M(J):S.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&je(L)}function k(L){const S=L.textures;for(let Y=0,rt=S.length;Y<rt;Y++){const et=S[Y];if(y(et)&&et.mipmapsAutoUpdate===!0){const lt=A(L),mt=i.get(et).__webglTexture;e.bindTexture(lt,mt),M(lt),e.unbindTexture()}}}const Pt=[];function Bt(L){if(L.samples>0){if(ct(L)===!1){const S=L.textures,Y=L.width,rt=L.height;let et=n.COLOR_BUFFER_BIT;const lt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=i.get(L),J=S.length>1;if(J)for(let ht=0;ht<S.length;ht++)e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let ht=0;ht<S.length;ht++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,mt.__webglColorRenderbuffer[ht]);const F=i.get(S[ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,F,0)}n.blitFramebuffer(0,0,Y,rt,0,0,Y,rt,et,n.NEAREST),u===!0&&(Pt.length=0,Pt.push(n.COLOR_ATTACHMENT0+ht),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Pt.push(lt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let ht=0;ht<S.length;ht++){e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,mt.__webglColorRenderbuffer[ht]);const F=i.get(S[ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,F,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&u){const S=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function oe(L){return Math.min(s.maxSamples,L.samples)}function ct(L){const S=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function jt(L){const S=a.render.frame;l.get(L)!==S&&(l.set(L,S),L.update())}function Nt(L,S){const Y=L.colorSpace,rt=L.format,et=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==oa&&Y!==Gn&&(se.getTransfer(Y)===de?(rt!==En||et!==dn)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",Y)),S}function zt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=yt,this.resetTextureUnits=D,this.getTextureUnits=G,this.setTextureUnits=nt,this.setTexture2D=H,this.setTexture2DArray=it,this.setTexture3D=dt,this.setTextureCube=st,this.rebindTextures=ke,this.setupRenderTarget=We,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=ct,this.dispose=z}function MM(n,t){function e(i,s=Gn){let r;const a=se.getTransfer(s);if(i===dn)return n.UNSIGNED_BYTE;if(i===Bc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===zc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Mh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===vh)return n.BYTE;if(i===xh)return n.SHORT;if(i===tr)return n.UNSIGNED_SHORT;if(i===Oc)return n.INT;if(i===Wn)return n.UNSIGNED_INT;if(i===Hn)return n.FLOAT;if(i===Nn)return n.HALF_FLOAT;if(i===yh)return n.ALPHA;if(i===Eh)return n.RGB;if(i===En)return n.RGBA;if(i===bi)return n.DEPTH_COMPONENT;if(i===Si)return n.DEPTH_STENCIL;if(i===Th)return n.RED;if(i===kc)return n.RED_INTEGER;if(i===Gi)return n.RG;if(i===Gc)return n.RG_INTEGER;if(i===Hc)return n.RGBA_INTEGER;if(i===$r||i===Jr||i===Qr||i===jr)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===$r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===$r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qo||i===Ko||i===Zo||i===$o)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===qo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$o)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Jo||i===Qo||i===jo||i===tc||i===ec||i===ra||i===nc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Jo||i===Qo)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===jo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===tc)return r.COMPRESSED_R11_EAC;if(i===ec)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ra)return r.COMPRESSED_RG11_EAC;if(i===nc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ic||i===sc||i===rc||i===ac||i===oc||i===cc||i===lc||i===uc||i===hc||i===fc||i===dc||i===pc||i===mc||i===gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ic)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===sc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===rc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ac)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===oc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===uc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===pc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_c||i===vc||i===xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===_c)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Mc||i===Sc||i===aa||i===yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Mc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Es?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const SM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class EM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Xh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ai({vertexShader:SM,fragmentShader:yM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new an(new ba(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class TM extends Wi{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",u=1,c=null,l=null,f=null,d=null,h=null,p=null;const v=typeof XRWebGLBinding<"u",m=new EM,g={},x=e.getContextAttributes();let y=null,M=null;const A=[],b=[],_=new Zt;let T=null,N=null;const w=new Cn;w.viewport=new Ae;const R=new Cn;R.viewport=new Ae;const C=[w,R],O=new F0;let P=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let H=A[U];return H===void 0&&(H=new ao,A[U]=H),H.getTargetRaySpace()},this.getControllerGrip=function(U){let H=A[U];return H===void 0&&(H=new ao,A[U]=H),H.getGripSpace()},this.getHand=function(U){let H=A[U];return H===void 0&&(H=new ao,A[U]=H),H.getHandSpace()};function W(U){const H=b.indexOf(U.inputSource);if(H===-1)return;const it=A[H];it!==void 0&&(it.update(U.inputSource,U.frame,c||a),it.dispatchEvent({type:U.type,data:U.inputSource}))}function V(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",j);for(let U=0;U<A.length;U++){const H=b[U];H!==null&&(b[U]=null,A[U].disconnect(H))}P=null,z=null,m.reset();for(const U in g)delete g[U];if(t.setRenderTarget(y),h=null,d=null,f=null,s=null,M=null,yt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(_.width,_.height,!1),N!==null){const U=N.camera;U.fov=N.fov,U.zoom=N.zoom,U.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,i.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,i.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",V),s.addEventListener("inputsourceschange",j),x.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,dt=null,st=null;x.depth&&(st=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=x.stencil?Si:bi,dt=x.stencil?Es:Wn);const Tt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Tt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Dn(d.textureWidth,d.textureHeight,{format:En,type:dn,depthTexture:new Ts(d.textureWidth,d.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const it={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new Dn(h.framebufferWidth,h.framebufferHeight,{format:En,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(u),c=null,a=await s.requestReferenceSpace(o),yt.setContext(s),yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(U){for(let H=0;H<U.removed.length;H++){const it=U.removed[H],dt=b.indexOf(it);dt>=0&&(b[dt]=null,A[dt].disconnect(it))}for(let H=0;H<U.added.length;H++){const it=U.added[H];let dt=b.indexOf(it);if(dt===-1){for(let Tt=0;Tt<A.length;Tt++)if(Tt>=b.length){b.push(it),dt=Tt;break}else if(b[Tt]===null){b[Tt]=it,dt=Tt;break}if(dt===-1)break}const st=A[dt];st&&st.connect(it)}}function I(U,H){H===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(H.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let H=U.near,it=U.far;m.texture!==null&&(m.depthNear>0&&(H=m.depthNear),m.depthFar>0&&(it=m.depthFar)),O.near=R.near=w.near=H,O.far=R.far=w.far=it,(P!==O.near||z!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),P=O.near,z=O.far),O.layers.mask=U.layers.mask|6,w.layers.mask=O.layers.mask&-5,R.layers.mask=O.layers.mask&-3;const dt=U.parent,st=O.cameras;I(O,dt);for(let Tt=0;Tt<st.length;Tt++)I(st[Tt],dt);O.projectionMatrix.copy(w.projectionMatrix),O.projectionMatrixInverse.copy(w.projectionMatrixInverse),N===null&&U.isPerspectiveCamera&&(N={camera:U,fov:U.fov,zoom:U.zoom}),D(U,O,dt)};function D(U,H,it){it===null?U.matrix.copy(H.matrixWorld):(U.matrix.copy(it.matrixWorld),U.matrix.invert(),U.matrix.multiply(H.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(H.projectionMatrix),U.projectionMatrixInverse.copy(H.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Ec*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&h===null))return u},this.setFoveation=function(U){u=U,d!==null&&(d.fixedFoveation=U),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=U)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(U){return g[U]};let G=null;function nt(U,H){if(l=H.getViewerPose(c||a),p=H,l!==null){const it=l.views;h!==null&&(t.setRenderTargetFramebuffer(M,h.framebuffer),t.setRenderTarget(M));let dt=!1;it.length!==O.cameras.length&&(O.cameras.length=0,dt=!0);for(let Ct=0;Ct<it.length;Ct++){const Gt=it[Ct];let Qt=null;if(h!==null)Qt=h.getViewport(Gt);else{const $t=f.getViewSubImage(d,Gt);Qt=$t.viewport,Ct===0&&(t.setRenderTargetTextures(M,$t.colorTexture,$t.depthStencilTexture),t.setRenderTarget(M))}let Ut=C[Ct];Ut===void 0&&(Ut=new Cn,Ut.layers.enable(Ct),Ut.viewport=new Ae,C[Ct]=Ut),Ut.matrix.fromArray(Gt.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(Gt.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),Ct===0&&(O.matrix.copy(Ut.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),dt===!0&&O.cameras.push(Ut)}const st=s.enabledFeatures;if(st&&st.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();const Ct=f.getDepthInformation(it[0]);Ct&&Ct.isValid&&Ct.texture&&m.init(Ct,s.renderState)}if(st&&st.includes("camera-access")&&v){t.state.unbindTexture(),f=i.getBinding();for(let Ct=0;Ct<it.length;Ct++){const Gt=it[Ct].camera;if(Gt){let Qt=g[Gt];Qt||(Qt=new Xh,g[Gt]=Qt);const Ut=f.getCameraImage(Gt);Qt.sourceTexture=Ut}}}}for(let it=0;it<A.length;it++){const dt=b[it],st=A[it];dt!==null&&st!==void 0&&st.update(dt,H,c||a)}G&&G(U,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),p=null}const yt=new $h;yt.setAnimationLoop(nt),this.setAnimationLoop=function(U){G=U},this.dispose=function(){}}}const bM=new Se,of=new Vt;of.set(-1,0,0,0,1,0,0,0,1);function AM(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Yh(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,y,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),l(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&h(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?u(m,g,x,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===mn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===mn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const x=t.get(g),y=x.envMap,M=x.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(bM.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(of),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function u(m,g,x,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=y*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function h(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===mn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function wM(n,t,e,i){let s={},r={};function a(x,y){const M=y.program;i.uniformBlockBinding(x,M,s[x.id])}function o(x,y){let M=s[x.id];M===void 0&&(p(x),M=u(x),s[x.id]=M,x.addEventListener("dispose",m));const A=y.program;i.updateUBOMapping(x,A);const b=t.render.frame;r[x.id]!==b&&(c(x),r[x.id]=b)}function u(x){const y=n.createBuffer(),M=x.__size,A=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,A),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(x){const y=s[x.id],M=x.uniforms,A=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let b=0,_=M.length;b<_;b++){const T=M[b];if(Array.isArray(T))for(let N=0,w=T.length;N<w;N++)l(T[N],b,N,A);else l(T,b,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function l(x,y,M,A){if(d(x,y,M,A)===!0){const b=x.__offset,_=x.value;if(Array.isArray(_)){let T=0;for(let N=0;N<_.length;N++){const w=_[N],R=v(w,!0);f(w,x.__data,T),T+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,x.__data)}}function f(x,y,M){typeof x=="number"||typeof x=="boolean"?y[M]=x:x.isMatrix3?(y[M]=x.elements[0],y[M+1]=x.elements[1],y[M+2]=x.elements[2],y[M+3]=0,y[M+4]=x.elements[3],y[M+5]=x.elements[4],y[M+6]=x.elements[5],y[M+7]=0,y[M+8]=x.elements[6],y[M+9]=x.elements[7],y[M+10]=x.elements[8],y[M+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-M),M):x.toArray(y,M)}function d(x,y,M,A){const b=x.value,_=y+"_"+M;if(Array.isArray(b)){A[_]===void 0&&(A[_]=[]);const T=A[_];let N=!1;for(let w=0;w<b.length;w++)h(b[w],T,w)===!0&&(N=!0);return N}return h(b,A,_)}function h(x,y,M){if(y[M]===void 0)return typeof x=="number"||typeof x=="boolean"?y[M]=x:ArrayBuffer.isView(x)?y[M]=x.slice():y[M]=x.clone(),!0;{const A=y[M];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return y[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function p(x){const y=x.uniforms;let M=0;const A=16;for(let _=0,T=y.length;_<T;_++){const N=Array.isArray(y[_])?y[_]:[y[_]];for(let w=0,R=N.length;w<R;w++){const C=N[w],O=Array.isArray(C.value)?C.value:[C.value],P=Array.isArray(y[_])||Array.isArray(C.value);let z=M;for(let V=0,j=O.length;V<j;V++){const I=O[V],D=v(I,P),G=M%A,nt=G%D.boundary,yt=G+nt;M+=nt,yt!==0&&A-yt<D.storage&&(M+=A-yt),V===0&&(z=M),M+=D.storage}const W=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new W((M-z)/Float32Array.BYTES_PER_ELEMENT),C.__offset=z}}const b=M%A;return b>0&&(M+=A-b),x.__size=M,x.__cache={},this}function v(x,y){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(x){const y=x.target;y.removeEventListener("dispose",m),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(const x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}const RM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Bn=null;function CM(){return Bn===null&&(Bn=new Wc(RM,16,16,Gi,Nn),Bn.name="DFG_LUT",Bn.minFilter=pn,Bn.magFilter=pn,Bn.wrapS=si,Bn.wrapT=si,Bn.generateMipmaps=!1,Bn.needsUpdate=!0),Bn}class LM{constructor(t={}){const{canvas:e=e0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=dn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const v=h,m=new Set([Hc,Gc,kc]),g=new Set([dn,Wn,tr,Es,Bc,zc]),x=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let A=null,b=null;const _=[],T=[];let N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let R=!1,C=null,O=null,P=null,z=null;this._outputColorSpace=yn;let W=0,V=0,j=null,I=-1,D=null;const G=new Ae,nt=new Ae;let yt=null;const U=new ue(0);let H=0,it=e.width,dt=e.height,st=1,Tt=null,Xt=null;const Ct=new Ae(0,0,it,dt),Gt=new Ae(0,0,it,dt);let Qt=!1;const Ut=new da,$t=new Xc;let Ft=!1,pe=!1;const ee=new Se,Ve=new q,Re=new Ae,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ke=!1;function We(){return j===null?st:1}let k=i;function Pt(E,B){return e.getContext(E,B)}let Bt,oe,ct,jt,Nt,zt,L,S,Y,rt,et,lt,mt,J,Q,ht,F,tt,$,ft,ot,ut,Dt;try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:u,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Fc}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),k===null){const B="webgl2";if(k=Pt(B,E),k===null)throw Pt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(E){throw e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),ce("WebGLRenderer: "+E.message),E}function Yt(){Bt=new Iv(k),Bt.init(),ot=new MM(k,Bt),oe=new yv(k,Bt,t,ot),ct=new vM(k,Bt),oe.reversedDepthBuffer&&d&&ct.buffers.depth.setReversed(!0),O=k.createFramebuffer(),P=k.createFramebuffer(),z=k.createFramebuffer(),jt=new Fv(k),Nt=new sM,zt=new xM(k,Bt,ct,Nt,oe,ot,jt),L=new Dv(w),S=new B0(k),ut=new Mv(k,S),Y=new Nv(k,S,jt,ut),rt=new Bv(k,Y,S,ut,jt),tt=new Ov(k,oe,zt),Q=new Ev(Nt),et=new iM(w,L,Bt,oe,ut,Q),lt=new AM(w,Nt),mt=new aM,J=new fM(Bt),F=new xv(w,L,ct,rt,p,u),ht=new _M(w,rt,oe),Dt=new wM(k,jt,oe,ct),$=new Sv(k,Bt,jt),ft=new Uv(k,Bt,jt),jt.programs=et.programs,w.capabilities=oe,w.extensions=Bt,w.properties=Nt,w.renderLists=mt,w.shadowMap=ht,w.state=ct,w.info=jt}v!==dn&&(N=new kv(v,e.width,e.height,o,s,r));const at=new TM(w,k);this.xr=at,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const E=Bt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Bt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(E){E!==void 0&&(st=E,this.setSize(it,dt,!1))},this.getSize=function(E){return E.set(it,dt)},this.setSize=function(E,B,Z=!0){if(at.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}it=E,dt=B,e.width=Math.floor(E*st),e.height=Math.floor(B*st),Z===!0&&(e.style.width=E+"px",e.style.height=B+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(it*st,dt*st).floor()},this.setDrawingBufferSize=function(E,B,Z){it=E,dt=B,st=Z,e.width=Math.floor(E*Z),e.height=Math.floor(B*Z),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(v===dn){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(G)},this.getViewport=function(E){return E.copy(Ct)},this.setViewport=function(E,B,Z,X){E.isVector4?Ct.set(E.x,E.y,E.z,E.w):Ct.set(E,B,Z,X),ct.viewport(G.copy(Ct).multiplyScalar(We()).round())},this.getScissor=function(E){return E.copy(Gt)},this.setScissor=function(E,B,Z,X){E.isVector4?Gt.set(E.x,E.y,E.z,E.w):Gt.set(E,B,Z,X),ct.scissor(nt.copy(Gt).multiplyScalar(We()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(E){ct.setScissorTest(Qt=E)},this.setOpaqueSort=function(E){Tt=E},this.setTransparentSort=function(E){Xt=E},this.getClearColor=function(E){return E.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,Z=!0){let X=0;if(E){let K=!1;if(j!==null){const gt=j.texture.format;K=m.has(gt)}if(K){const gt=j.texture.type,bt=g.has(gt),pt=F.getClearColor(),St=F.getClearAlpha(),Lt=pt.r,Ht=pt.g,ne=pt.b;bt?(x[0]=Lt,x[1]=Ht,x[2]=ne,x[3]=St,k.clearBufferuiv(k.COLOR,0,x)):(y[0]=Lt,y[1]=Ht,y[2]=ne,y[3]=St,k.clearBufferiv(k.COLOR,0,y))}else X|=k.COLOR_BUFFER_BIT}B&&(X|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&k.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),C=E},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),F.dispose(),mt.dispose(),J.dispose(),zt.dispose(),Nt.dispose(),L.dispose(),rt.dispose(),Y.dispose(),ut.dispose(),Dt.dispose(),et.dispose(),at.dispose(),at.removeEventListener("sessionstart",Kc),at.removeEventListener("sessionend",Zc),wi.stop()};function It(E){E.preventDefault(),ha("WebGLRenderer: Context Lost."),R=!0}function Wt(){ha("WebGLRenderer: Context Restored."),R=!1;const E=jt.autoReset,B=ht.enabled,Z=ht.autoUpdate,X=ht.needsUpdate,K=ht.type;Yt(),jt.autoReset=E,ht.enabled=B,ht.autoUpdate=Z,ht.needsUpdate=X,ht.type=K}function vt(E){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function fe(E){const B=E.target;B.removeEventListener("dispose",fe),Ue(B)}function Ue(E){li(E),Nt.remove(E)}function li(E){const B=Nt.get(E).programs;B!==void 0&&(B.forEach(function(Z){et.releaseProgram(Z)}),E.isShaderMaterial&&et.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,Z,X,K,gt){B===null&&(B=je);const bt=K.isMesh&&K.matrixWorld.determinantAffine()<0,pt=_f(E,B,Z,X,K);ct.setMaterial(X,bt);let St=Z.index,Lt=1;if(X.wireframe===!0){if(St=Y.getWireframeAttribute(Z),St===void 0)return;Lt=2}const Ht=Z.drawRange,ne=Z.attributes.position;let At=Ht.start*Lt,ie=(Ht.start+Ht.count)*Lt;gt!==null&&(At=Math.max(At,gt.start*Lt),ie=Math.min(ie,(gt.start+gt.count)*Lt)),St!==null?(At=Math.max(At,0),ie=Math.min(ie,St.count)):ne!=null&&(At=Math.max(At,0),ie=Math.min(ie,ne.count));const Ce=ie-At;if(Ce<0||Ce===1/0)return;ut.setup(K,X,pt,Z,St);let _e,me=$;if(St!==null&&(_e=S.get(St),me=ft,me.setIndex(_e)),K.isMesh)X.wireframe===!0?(ct.setLineWidth(X.wireframeLinewidth*We()),me.setMode(k.LINES)):me.setMode(k.TRIANGLES);else if(K.isLine){let Xe=X.linewidth;Xe===void 0&&(Xe=1),ct.setLineWidth(Xe*We()),K.isLineSegments?me.setMode(k.LINES):K.isLineLoop?me.setMode(k.LINE_LOOP):me.setMode(k.LINE_STRIP)}else K.isPoints?me.setMode(k.POINTS):K.isSprite&&me.setMode(k.TRIANGLES);if(K.isBatchedMesh)if(Bt.get("WEBGL_multi_draw"))me.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Xe=K._multiDrawStarts,wt=K._multiDrawCounts,tn=K._multiDrawCount,he=St?S.get(St).bytesPerElement:1,Ri=Nt.get(X).currentProgram.getUniforms();for(let Ye=0;Ye<tn;Ye++)Ri.setValue(k,"_gl_DrawID",Ye),me.render(Xe[Ye]/he,wt[Ye])}else if(K.isInstancedMesh)me.renderInstances(At,Ce,K.count);else if(Z.isInstancedBufferGeometry){const Xe=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,wt=Math.min(Z.instanceCount,Xe);me.renderInstances(At,Ce,wt)}else me.render(At,Ce)};function qc(E,B,Z,X){C!==null&&E.isNodeMaterial&&C.setObject(X,E),Ft===!0&&Q.setState(E,Z,!1),E.transparent===!0&&E.side===ii&&E.forceSinglePass===!1?(E.side=mn,E.needsUpdate=!0,Ps(E,B,X),E.side=ki,E.needsUpdate=!0,Ps(E,B,X),E.side=ii):Ps(E,B,X)}this.compile=function(E,B,Z=null){Z===null&&(Z=E),C!==null&&C.renderStart(E,B,Z),b=J.get(Z),b.init(B),T.push(b),Z.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),E!==Z&&E.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),b.setupLights(),C!==null&&C.updateLights(b.state.lightsArray),pe=this.localClippingEnabled,Ft=Q.init(this.clippingPlanes,pe),Ft===!0&&Q.setGlobalState(this.clippingPlanes,B),C!==null&&ht.render(b.state.shadowsArray,Z,B);const X=new Set;return E.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const gt=K.material;if(gt)if(Array.isArray(gt))for(let bt=0;bt<gt.length;bt++){const pt=gt[bt];qc(pt,Z,B,K),X.add(pt)}else qc(gt,Z,B,K),X.add(gt)}),b=T.pop(),C!==null&&C.renderEnd(),X},this.compileAsync=function(E,B,Z=null){const X=this.compile(E,B,Z);return new Promise(K=>{function gt(){if(X.forEach(function(bt){const St=Nt.get(bt).currentProgram;(St===void 0||St.isReady())&&X.delete(bt)}),X.size===0){K(E);return}setTimeout(gt,10)}Bt.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Ra=null;function mf(E){Ra&&Ra(E)}function Kc(){wi.stop()}function Zc(){wi.start()}const wi=new $h;wi.setAnimationLoop(mf),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(E){Ra=E,at.setAnimationLoop(E),E===null?wi.stop():wi.start()},at.addEventListener("sessionstart",Kc),at.addEventListener("sessionend",Zc),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;C!==null&&C.renderStart(E,B);const Z=at.enabled===!0&&at.isPresenting===!0,X=N!==null&&(j===null||Z)&&N.begin(w,j);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(B),B=at.getCamera()),E.isScene===!0&&E.onBeforeRender(w,E,B,j),b=J.get(E,T.length),b.init(B),b.state.textureUnits=zt.getTextureUnits(),T.push(b),ee.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?$t.setFromArrayCamera(B):Ut.setFromProjectionMatrix(ee,Ln,B.reversedDepth),pe=this.localClippingEnabled,Ft=Q.init(this.clippingPlanes,pe),A=mt.get(E,_.length),A.init(),_.push(A),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){const bt=w.xr.getDepthSensingMesh();bt!==null&&Ca(bt,B,-1/0,w.sortObjects)}Ca(E,B,0,w.sortObjects),A.finish(),C!==null&&C.updateLights(b.state.lightsArray),w.sortObjects===!0&&A.sort(Tt,Xt),ke=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,ke&&F.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),Ft===!0&&Q.beginShadows();const K=b.state.shadowsArray;if(ht.render(K,E,B),Ft===!0&&Q.endShadows(),(X&&N.hasRenderPass())===!1){const bt=A.opaque,pt=A.transmissive;if(b.setupLights(),B.isArrayCamera){const St=B.cameras;if(pt.length>0)for(let Lt=0,Ht=St.length;Lt<Ht;Lt++){const ne=St[Lt];Jc(bt,pt,E,ne)}ke&&F.render(E);for(let Lt=0,Ht=St.length;Lt<Ht;Lt++){const ne=St[Lt];$c(A,E,ne,ne.viewport)}}else pt.length>0&&Jc(bt,pt,E,B),ke&&F.render(E),$c(A,E,B)}j!==null&&V===0&&(zt.updateMultisampleRenderTarget(j),zt.updateRenderTargetMipmap(j)),X&&N.end(w),E.isScene===!0&&E.onAfterRender(w,E,B),ut.resetDefaultState(),I=-1,D=null,T.pop(),T.length>0?(b=T[T.length-1],zt.setTextureUnits(b.state.textureUnits),Ft===!0&&Q.setGlobalState(w.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,C!==null&&C.renderEnd()};function Ca(E,B,Z,X){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){const bt=B.isArrayCamera?$t:Ut;if(!E.frustumCulled||E.intersectsFrustum(bt)){X&&Re.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ee);const pt=rt.update(E),St=E.material;St.visible&&A.push(E,pt,St,Z,Re.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){const bt=B.isArrayCamera?$t:Ut;if(!E.frustumCulled||E.intersectsFrustum(bt)){const pt=rt.update(E),St=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Re.copy(E.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Re.copy(pt.boundingSphere.center)),Re.applyMatrix4(E.matrixWorld).applyMatrix4(ee)),Array.isArray(St)){const Lt=pt.groups;for(let Ht=0,ne=Lt.length;Ht<ne;Ht++){const At=Lt[Ht],ie=St[At.materialIndex];ie&&ie.visible&&A.push(E,pt,ie,Z,Re.z,At,B)}}else St.visible&&A.push(E,pt,St,Z,Re.z,null,B)}}}const gt=E.children;for(let bt=0,pt=gt.length;bt<pt;bt++)Ca(gt[bt],B,Z,X)}function $c(E,B,Z,X){const{opaque:K,transmissive:gt,transparent:bt}=E;b.setupLightsView(Z),Ft===!0&&Q.setGlobalState(w.clippingPlanes,Z),X&&ct.viewport(G.copy(X)),K.length>0&&sr(K,B,Z),gt.length>0&&sr(gt,B,Z),bt.length>0&&sr(bt,B,Z),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Jc(E,B,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[X.id]===void 0){const At=Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[X.id]=new Dn(1,1,{generateMipmaps:!0,type:At?Nn:dn,minFilter:Mi,samples:Math.max(4,oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}const gt=b.state.transmissionRenderTarget[X.id],bt=X.viewport||G;gt.setSize(bt.z*w.transmissionResolutionScale,bt.w*w.transmissionResolutionScale);const pt=w.getRenderTarget(),St=w.getActiveCubeFace(),Lt=w.getActiveMipmapLevel();w.setRenderTarget(gt),w.getClearColor(U),H=w.getClearAlpha(),H<1&&w.setClearColor(16777215,.5),w.clear(),ke&&F.render(Z);const Ht=w.toneMapping;w.toneMapping=ai;const ne=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),b.setupLightsView(X),Ft===!0&&Q.setGlobalState(w.clippingPlanes,X),sr(E,Z,X),zt.updateMultisampleRenderTarget(gt),zt.updateRenderTargetMipmap(gt),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let ie=0,Ce=B.length;ie<Ce;ie++){const _e=B[ie],{object:me,geometry:Xe,material:wt,group:tn}=_e;if(wt.side===ii&&me.layers.test(X.layers)){const he=wt.side;wt.side=mn,wt.needsUpdate=!0,Qc(me,Z,X,Xe,wt,tn),wt.side=he,wt.needsUpdate=!0,At=!0}}At===!0&&(zt.updateMultisampleRenderTarget(gt),zt.updateRenderTargetMipmap(gt))}w.setRenderTarget(pt,St,Lt),w.setClearColor(U,H),ne!==void 0&&(X.viewport=ne),w.toneMapping=Ht}function sr(E,B,Z){const X=B.isScene===!0?B.overrideMaterial:null;for(let K=0,gt=E.length;K<gt;K++){const bt=E[K],{object:pt,geometry:St,group:Lt}=bt;let Ht=bt.material;Ht.allowOverride===!0&&X!==null&&(Ht=X),pt.layers.test(Z.layers)&&Qc(pt,B,Z,St,Ht,Lt)}}function Qc(E,B,Z,X,K,gt){C!==null&&K.isNodeMaterial&&C.setObject(E,K),E.onBeforeRender(w,B,Z,X,K,gt),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),K.onBeforeRender(w,B,Z,X,E,gt),K.transparent===!0&&K.side===ii&&K.forceSinglePass===!1?(K.side=mn,K.needsUpdate=!0,w.renderBufferDirect(Z,B,X,K,E,gt),K.side=ki,K.needsUpdate=!0,w.renderBufferDirect(Z,B,X,K,E,gt),K.side=ii):w.renderBufferDirect(Z,B,X,K,E,gt),E.onAfterRender(w,B,Z,X,K,gt)}function jc(E){let B=0;for(const Z of E)Z.texture!==null&&B++;return B}function Ps(E,B,Z){B.isScene!==!0&&(B=je);const X=Nt.get(E),K=b.state.lights,gt=b.state.shadowsArray,bt=K.state.version,pt=et.getParameters(E,K.state,gt,B,Z,b.state.lightProbeGridArray),St=et.getProgramCacheKey(pt);let Lt=X.programs;X.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;const Ht=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;X.envMap=L.get(E.envMap||X.environment,Ht),X.envMapRotation=X.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Lt===void 0&&(E.addEventListener("dispose",fe),Lt=new Map,X.programs=Lt,X.programVariants=new Map);let ne=Lt.get(St);if(ne!==void 0){if(X.currentProgram===ne&&X.lightsStateVersion===bt)return el(E,pt),ne}else pt.uniforms=et.getUniforms(E),C!==null&&E.isNodeMaterial&&C.build(E,Z,pt),E.onBeforeCompile(pt,w),ne=et.acquireProgram(pt,St),Lt.set(St,ne),X.uniforms=pt.uniforms;const At=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(At.clippingPlanes=Q.uniform),el(E,pt),X.needsLights=xf(E),X.lightsStateVersion=bt,X.needsLights&&(At.ambientLightColor.value=K.state.ambient,At.lightProbe.value=K.state.probe,At.sunLights.value=K.state.sun,At.sunLightShadows.value=K.state.sunShadow,At.directionalLights.value=K.state.directional,At.directionalLightShadows.value=K.state.directionalShadow,At.spotLights.value=K.state.spot,At.spotLightShadows.value=K.state.spotShadow,At.rectAreaLights.value=K.state.rectArea,At.ltc_1.value=K.state.rectAreaLTC1,At.ltc_2.value=K.state.rectAreaLTC2,At.pointLights.value=K.state.point,At.pointLightShadows.value=K.state.pointShadow,At.hemisphereLights.value=K.state.hemi,At.sunShadowMatrix.value=K.state.sunShadowMatrix,At.sunShadowCascade.value=K.state.sunShadowCascade,At.directionalShadowMatrix.value=K.state.directionalShadowMatrix,At.spotLightMatrix.value=K.state.spotLightMatrix,At.spotLightMap.value=K.state.spotLightMap,At.pointShadowMatrix.value=K.state.pointShadowMatrix),X.numLightProbeGrids=jc(b.state.lightProbeGridArray),X.currentProgram=ne,X.uniformsList=null,ne}function gf(E,B,Z,X,K){const gt=Nt.get(E),bt=gt.currentProgram.id+","+X+","+K;let pt=gt.programVariants.get(bt);return pt===void 0?(pt=Ps(E,B,Z),gt.programVariants.set(bt,pt)):(gt.currentProgram=pt,gt.uniformsList=null,gt.outputColorSpace=X,gt.toneMapping=K),pt}function tl(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=ia.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function el(E,B){const Z=Nt.get(E);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function _f(E,B,Z,X,K){B.isScene!==!0&&(B=je),zt.resetTextureUnits();const gt=B.fog,bt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,pt=j===null?w.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:se.workingColorSpace,St=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Lt=L.get(X.envMap||bt,St),Ht=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ne=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),At=!!Z.morphAttributes.position,ie=!!Z.morphAttributes.normal,Ce=!!Z.morphAttributes.color;let _e=ai;X.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(_e=w.toneMapping);const me=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Xe=me!==void 0?me.length:0,wt=Nt.get(X),tn=b.state.lights;if(Ft===!0&&(pe===!0||E!==D)){const ye=E===D&&X.id===I;Q.setState(X,E,ye)}let he=!1,Ri=!1;X.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==tn.state.version||K.isBatchedMesh&&wt.batching===!1||!K.isBatchedMesh&&wt.batching===!0||K.isBatchedMesh&&wt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&wt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&wt.instancing===!1||!K.isInstancedMesh&&wt.instancing===!0||K.isSkinnedMesh&&wt.skinning===!1||!K.isSkinnedMesh&&wt.skinning===!0||K.isInstancedMesh&&wt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&wt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&wt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&wt.instancingMorph===!1&&K.morphTexture!==null||wt.envMap!==Lt||X.fog===!0&&wt.fog!==gt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==Q.numPlanes||wt.numIntersection!==Q.numIntersection)||wt.vertexAlphas!==Ht||wt.vertexTangents!==ne||wt.morphTargets!==At||wt.morphNormals!==ie||wt.morphColors!==Ce||wt.morphTargetsCount!==Xe||wt.numLightProbeGrids!==jc(b.state.lightProbeGridArray)?he=!0:(wt.outputColorSpace!==pt||wt.toneMapping!==_e)&&(Ri=!0):(he=!0,wt.__version=X.version);let Ye=wt.currentProgram;(he===!0||Ri===!0)&&(Ye=Ri===!0?gf(X,B,K,pt,_e):Ps(X,B,K),C&&X.isNodeMaterial&&C.onUpdateProgram(X,Ye,wt));let rr=!1,ui=!1,Ci=!1;const ae=Ye.getUniforms(),Ge=wt.uniforms;if(ct.useProgram(Ye.program)&&(rr=!0,ui=!0,Ci=!0),X.id!==I&&(I=X.id,ui=!0),rr||D!==E){ct.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ae.setValue(k,"projectionMatrix",E.projectionMatrix),ae.setValue(k,"viewMatrix",E.matrixWorldInverse);const Fe=ae.map.cameraPosition;Fe!==void 0&&Fe.setValue(k,Ve.setFromMatrixPosition(E.matrixWorld)),oe.logarithmicDepthBuffer&&ae.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ae.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),D!==E&&(D=E,ui=!0,Ci=!0)}if(wt.needsLights&&(tn.state.sunShadowMap.length>0&&ae.setValue(k,"sunShadowMap",tn.state.sunShadowMap,zt),tn.state.directionalShadowMap.length>0&&ae.setValue(k,"directionalShadowMap",tn.state.directionalShadowMap,zt),tn.state.spotShadowMap.length>0&&ae.setValue(k,"spotShadowMap",tn.state.spotShadowMap,zt),tn.state.pointShadowMap.length>0&&ae.setValue(k,"pointShadowMap",tn.state.pointShadowMap,zt)),K.isSkinnedMesh){ae.setOptional(k,K,"bindMatrix"),ae.setOptional(k,K,"bindMatrixInverse");const ye=K.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),ae.setValue(k,"boneTexture",ye.boneTexture,zt))}K.isBatchedMesh&&(ae.setOptional(k,K,"batchingTexture"),ae.setValue(k,"batchingTexture",K._matricesTexture,zt),ae.setOptional(k,K,"batchingIdTexture"),ae.setValue(k,"batchingIdTexture",K._indirectTexture,zt),ae.setOptional(k,K,"batchingColorTexture"),K._colorsTexture!==null&&ae.setValue(k,"batchingColorTexture",K._colorsTexture,zt));const Tn=Z.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&tt.update(K,Z,Ye),(ui||wt.receiveShadow!==K.receiveShadow)&&(wt.receiveShadow=K.receiveShadow,ae.setValue(k,"receiveShadow",K.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(Ge.envMapIntensity.value=B.environmentIntensity),Ge.dfgLUT!==void 0&&(Ge.dfgLUT.value=CM()),ui){if(ae.setValue(k,"toneMappingExposure",w.toneMappingExposure),wt.needsLights&&vf(Ge,Ci),gt&&X.fog===!0&&lt.refreshFogUniforms(Ge,gt),lt.refreshMaterialUniforms(Ge,X,st,dt,b.state.transmissionRenderTarget[E.id]),wt.needsLights&&wt.numLightProbeGrids>0){const ye=M;let Fe=0;for(const Yn of b.state.lightProbeGridArray)Yn.texture!==null&&(ye.textures[Fe]=Yn.texture,ye.min[Fe]=Yn.boundingBox.min,ye.max[Fe]=Yn.boundingBox.max,ye.resolution[Fe]=Yn.resolution,Fe++);for(const Yn in ye)ye[Yn].length=Fe;Ge.probesSH.value=ye.textures,Ge.probesMin.value=ye.min,Ge.probesMax.value=ye.max,Ge.probesResolution.value=ye.resolution}ia.upload(k,tl(wt),Ge,zt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ia.upload(k,tl(wt),Ge,zt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ae.setValue(k,"center",K.center),ae.setValue(k,"modelViewMatrix",K.modelViewMatrix),ae.setValue(k,"normalMatrix",K.normalMatrix),ae.setValue(k,"modelMatrix",K.matrixWorld),X.uniformsGroups!==void 0){const ye=X.uniformsGroups;for(let Fe=0,Yn=ye.length;Fe<Yn;Fe++){const il=ye[Fe];Dt.update(il,Ye),Dt.bind(il,Ye)}}return Ye}function vf(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function xf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(E,B,Z){const X=Nt.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Nt.get(E.texture).__webglTexture=B,Nt.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){const Z=Nt.get(E);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,Z=0){j=E,W=B,V=Z;let X=null,K=!1,gt=!1;if(E){const pt=Nt.get(E);if(pt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(k.FRAMEBUFFER,pt.__webglFramebuffer),G.copy(E.viewport),nt.copy(E.scissor),yt=E.scissorTest,ct.viewport(G),ct.scissor(nt),ct.setScissorTest(yt),I=-1;return}else if(pt.__webglFramebuffer===void 0)zt.setupRenderTarget(E);else if(pt.__hasExternalTextures)zt.rebindTextures(E,Nt.get(E.texture).__webglTexture,Nt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ht=E.depthTexture;if(pt.__boundDepthTexture!==Ht){if(Ht!==null&&Nt.has(Ht)&&(E.width!==Ht.image.width||E.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(E)}}const St=E.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(gt=!0);const Lt=Nt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Lt[B])?X=Lt[B][Z]:X=Lt[B],K=!0):E.samples>0&&zt.useMultisampledRTT(E)===!1?X=Nt.get(E).__webglMultisampledFramebuffer:Array.isArray(Lt)?X=Lt[Z]:X=Lt,G.copy(E.viewport),nt.copy(E.scissor),yt=E.scissorTest}else G.copy(Ct).multiplyScalar(st).floor(),nt.copy(Gt).multiplyScalar(st).floor(),yt=Qt;if(Z!==0&&(X=O),ct.bindFramebuffer(k.FRAMEBUFFER,X)&&ct.drawBuffers(E,X),ct.viewport(G),ct.scissor(nt),ct.setScissorTest(yt),K){const pt=Nt.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,pt.__webglTexture,Z)}else if(gt){const pt=B;for(let St=0;St<E.textures.length;St++){const Lt=Nt.get(E.textures[St]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+St,Lt.__webglTexture,Z,pt)}}else if(E!==null&&Z!==0){const pt=Nt.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,pt.__webglTexture,Z)}I=-1};function nl(E){const B=Nt.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=oe.textureFormatReadable(E.format),B.__typeReadable=oe.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,Z,X,K,gt,bt,pt=0){if(!(E&&E.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Nt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&bt!==void 0&&(St=St[bt],Array.isArray(St)&&(St=St[0])),St){ct.bindFramebuffer(k.FRAMEBUFFER,St);try{const Lt=E.textures[pt],Ht=Lt.format,ne=Lt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+pt);const At=nl(Lt);if(At.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(At.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-X&&Z>=0&&Z<=E.height-K&&k.readPixels(B,Z,X,K,ot.convert(Ht),ot.convert(ne),gt)}finally{const Lt=j!==null?Nt.get(j).__webglFramebuffer:null;ct.bindFramebuffer(k.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(E,B,Z,X,K,gt,bt,pt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Nt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&bt!==void 0&&(St=St[bt],Array.isArray(St)&&(St=St[0])),St)if(B>=0&&B<=E.width-X&&Z>=0&&Z<=E.height-K){ct.bindFramebuffer(k.FRAMEBUFFER,St);const Lt=E.textures[pt],Ht=Lt.format,ne=Lt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+pt);const At=nl(Lt);if(At.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(At.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ie=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ie),k.bufferData(k.PIXEL_PACK_BUFFER,gt.byteLength,k.STREAM_READ),k.readPixels(B,Z,X,K,ot.convert(Ht),ot.convert(ne),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);const Ce=j!==null?Nt.get(j).__webglFramebuffer:null;ct.bindFramebuffer(k.FRAMEBUFFER,Ce);const _e=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await n0(k,_e,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ie),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,gt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ie),k.deleteSync(_e),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,Z=0){const X=Math.pow(2,-Z),K=Math.floor(E.image.width*X),gt=Math.floor(E.image.height*X),bt=B!==null?B.x:0,pt=B!==null?B.y:0;zt.setTexture2D(E,0),k.copyTexSubImage2D(k.TEXTURE_2D,Z,0,0,bt,pt,K,gt),ct.unbindTexture()},this.copyTextureToTexture=function(E,B,Z=null,X=null,K=0,gt=0){let bt,pt,St,Lt,Ht,ne,At,ie,Ce;const _e=E.isCompressedTexture?E.mipmaps[gt]:E.image;if(Z!==null)bt=Z.max.x-Z.min.x,pt=Z.max.y-Z.min.y,St=Z.isBox3?Z.max.z-Z.min.z:1,Lt=Z.min.x,Ht=Z.min.y,ne=Z.isBox3?Z.min.z:0;else{const ae=Math.pow(2,-K);bt=Math.floor(_e.width*ae),pt=Math.floor(_e.height*ae),E.isDataArrayTexture?St=_e.depth:E.isData3DTexture?St=Math.floor(_e.depth*ae):St=1,Lt=0,Ht=0,ne=0}X!==null?(At=X.x,ie=X.y,Ce=X.z):(At=0,ie=0,Ce=0);const me=ot.convert(B.format),Xe=ot.convert(B.type);let wt;B.isData3DTexture?(zt.setTexture3D(B,0),wt=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(zt.setTexture2DArray(B,0),wt=k.TEXTURE_2D_ARRAY):(zt.setTexture2D(B,0),wt=k.TEXTURE_2D),ct.activeTexture(k.TEXTURE0),ct.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),ct.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ct.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);const tn=ct.getParameter(k.UNPACK_ROW_LENGTH),he=ct.getParameter(k.UNPACK_IMAGE_HEIGHT),Ri=ct.getParameter(k.UNPACK_SKIP_PIXELS),Ye=ct.getParameter(k.UNPACK_SKIP_ROWS),rr=ct.getParameter(k.UNPACK_SKIP_IMAGES);ct.pixelStorei(k.UNPACK_ROW_LENGTH,_e.width),ct.pixelStorei(k.UNPACK_IMAGE_HEIGHT,_e.height),ct.pixelStorei(k.UNPACK_SKIP_PIXELS,Lt),ct.pixelStorei(k.UNPACK_SKIP_ROWS,Ht),ct.pixelStorei(k.UNPACK_SKIP_IMAGES,ne);const ui=E.isDataArrayTexture||E.isData3DTexture,Ci=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){const ae=Nt.get(E),Ge=Nt.get(B),Tn=Nt.get(ae.__renderTarget),ye=Nt.get(Ge.__renderTarget);ct.bindFramebuffer(k.READ_FRAMEBUFFER,Tn.__webglFramebuffer),ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Fe=0;Fe<St;Fe++)ui&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Nt.get(E).__webglTexture,K,ne+Fe),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Nt.get(B).__webglTexture,gt,Ce+Fe)),k.blitFramebuffer(Lt,Ht,Lt+bt,Ht+pt,At,ie,At+bt,ie+pt,k.DEPTH_BUFFER_BIT,k.NEAREST);ct.bindFramebuffer(k.READ_FRAMEBUFFER,null),ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(K!==0||E.isRenderTargetTexture||Nt.has(E)){const ae=Nt.get(E),Ge=Nt.get(B);ct.bindFramebuffer(k.READ_FRAMEBUFFER,P),ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,z);for(let Tn=0;Tn<St;Tn++)ui?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ae.__webglTexture,K,ne+Tn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ae.__webglTexture,K),Ci?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ge.__webglTexture,gt,Ce+Tn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ge.__webglTexture,gt),K!==0?k.blitFramebuffer(Lt,Ht,Lt+bt,Ht+pt,At,ie,At+bt,ie+pt,k.COLOR_BUFFER_BIT,k.NEAREST):Ci?k.copyTexSubImage3D(wt,gt,At,ie,Ce+Tn,Lt,Ht,bt,pt):k.copyTexSubImage2D(wt,gt,At,ie,Lt,Ht,bt,pt);ct.bindFramebuffer(k.READ_FRAMEBUFFER,null),ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ci?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(wt,gt,At,ie,Ce,bt,pt,St,me,Xe,_e.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(wt,gt,At,ie,Ce,bt,pt,St,me,_e.data):k.texSubImage3D(wt,gt,At,ie,Ce,bt,pt,St,me,Xe,_e):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,gt,At,ie,bt,pt,me,Xe,_e.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,gt,At,ie,_e.width,_e.height,me,_e.data):k.texSubImage2D(k.TEXTURE_2D,gt,At,ie,bt,pt,me,Xe,_e);ct.pixelStorei(k.UNPACK_ROW_LENGTH,tn),ct.pixelStorei(k.UNPACK_IMAGE_HEIGHT,he),ct.pixelStorei(k.UNPACK_SKIP_PIXELS,Ri),ct.pixelStorei(k.UNPACK_SKIP_ROWS,Ye),ct.pixelStorei(k.UNPACK_SKIP_IMAGES,rr),gt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&k.generateMipmap(wt),ct.unbindTexture()},this.initRenderTarget=function(E){Nt.get(E).__webglFramebuffer===void 0&&zt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?zt.setTextureCube(E,0):E.isData3DTexture?zt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?zt.setTexture2DArray(E,0):zt.setTexture2D(E,0),ct.unbindTexture()},this.resetState=function(){W=0,V=0,j=null,ct.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}const PM=["sky","ground","buildings","streetlife","airtraffic","beams","holograms"],ku=.1;class DM{time=0;dt=0;last=null;frozen=!1;constructor(t=0){this.time=(t%rn+rn)%rn}advance(t){if(this.frozen){this.dt=0,this.last=t;return}let e=this.last===null?0:(t-this.last)/1e3;this.last=t,e>0||(e=0),e>ku&&(e=ku),this.step(e)}step(t){this.dt=t;let e=this.time+t;e>=rn&&(e-=rn*Math.floor(e/rn)),this.time=e}freezeAt(t){this.time=(t%rn+rn)%rn,this.dt=0,this.frozen=!0}unfreeze(){this.frozen=!1,this.last=null}resync(){this.last=null}get isFrozen(){return this.frozen}get loop(){return this.time/rn}get beat(){return this.time/rn*Sf}}const IM=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,NM=`
uniform sampler2D tScene;
uniform float uExposure;
varying vec2 vUv;
// Narkowicz ACES fit.
vec3 aces(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}
void main() {
  vec3 c = texture2D(tScene, vUv).rgb * uExposure;
  c = aces(c);
  gl_FragColor = vec4(pow(c, vec3(1.0 / 2.2)), 1.0);
}
`;function UM(n){const{renderer:t,scene:e,camera:i,uniforms:s,quality:r}=n,a=new Dn(1,1,{type:Nn,depthBuffer:!0,samples:r.msaa}),o=new _n;o.setAttribute("position",new In(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));const u=new Ai({vertexShader:IM,fragmentShader:NM,uniforms:{tScene:{value:a.texture},uExposure:s.uExposure},depthTest:!1,depthWrite:!1}),c=new an(o,u);c.frustumCulled=!1;const l=new Uh;l.add(c);const f=new Kh(-1,1,1,-1,0,1);return{renderScale:1,render(d){t.setRenderTarget(a),t.render(e,i),t.setRenderTarget(null),t.render(l,f)},setSize(d,h,p){t.setPixelRatio(p),t.setSize(d,h,!1);const v=Math.max(1,Math.floor(d*p)),m=Math.max(1,Math.floor(h*p));a.setSize(v,m),s.uResolution.value.set(v,m)},dispose(){a.dispose(),o.dispose(),u.dispose()}}}function ti(n){return new q(n[0],n[1],n[2])}function FM(n){const t=new Wc(n.cells,_t,_t,En,dn);return t.magFilter=De,t.minFilter=De,t.colorSpace=Gn,t.generateMipmaps=!1,t.needsUpdate=!0,t}function OM(){const n=new Wc(new Uint8Array([0,0,0,255]),1,1,En,dn);return n.colorSpace=Gn,n.needsUpdate=!0,n}function BM(n,t,e){const i=[];for(let s=0;s<sh;s++){const r=rh[s];i.push(new q(r[0]*e.tint[0],r[1]*e.tint[1],r[2]*e.tint[2]))}return{uTime:{value:0},uLoop:{value:0},uBeat:{value:new Ae(0,0,0,1)},uCam:{value:new q(0,100,0)},uFar:{value:new Zt(t.fadeStart,t.fadeEnd)},uFog:{value:new Ae(e.fog[0],e.fog[1],e.fog[2],e.fog[3])},uFogWarm:{value:ti(e.fogWarm)},uFogCool:{value:ti(e.fogCool)},uSunDir:{value:ti(e.sunDir)},uSkyTop:{value:ti(e.skyTop)},uSkyMid:{value:ti(e.skyMid)},uSkyHorizon:{value:ti(e.skyHorizon)},uSunTop:{value:ti(e.sunTop)},uSunBottom:{value:ti(e.sunBottom)},uAmbient:{value:ti(e.ambient)},uPalette:{value:i},uGlow:{value:e.glow},uStars:{value:e.stars},uWet:{value:1},uMotion:{value:1},uResolution:{value:new Zt(1,1)},uCellTex:{value:FM(n)},uReflTex:{value:OM()},uReflMatrix:{value:new Se},uReflAmount:{value:0},uExposure:{value:e.exposure},uCrt:{value:0}}}function ei(n,t,e){n.x+=(t[0]-n.x)*e,n.y+=(t[1]-n.y)*e,n.z+=(t[2]-n.z)*e}class zM{constructor(t,e){this.uniforms=t,this.target=zi[e]}target;set(t,e){this.target=zi[t],e&&this.update(1e6)}update(t){const e=this.uniforms,i=this.target,s=t>=1e5?1:Fi(1.2,t);if(s<=0)return;ei(e.uFogWarm.value,i.fogWarm,s),ei(e.uFogCool.value,i.fogCool,s),ei(e.uSkyTop.value,i.skyTop,s),ei(e.uSkyMid.value,i.skyMid,s),ei(e.uSkyHorizon.value,i.skyHorizon,s),ei(e.uSunTop.value,i.sunTop,s),ei(e.uSunBottom.value,i.sunBottom,s),ei(e.uAmbient.value,i.ambient,s),ei(e.uSunDir.value,i.sunDir,s),e.uSunDir.value.normalize();const r=e.uFog.value;r.x+=(i.fog[0]-r.x)*s,r.y+=(i.fog[1]-r.y)*s,r.z+=(i.fog[2]-r.z)*s,r.w+=(i.fog[3]-r.w)*s,e.uGlow.value+=(i.glow-e.uGlow.value)*s,e.uStars.value+=(i.stars-e.uStars.value)*s,e.uExposure.value+=(i.exposure-e.uExposure.value)*s;const a=e.uPalette.value;for(let o=0;o<sh;o++){const u=rh[o],c=a[o];c.x+=(u[0]*i.tint[0]-c.x)*s,c.y+=(u[1]*i.tint[1]-c.y)*s,c.z+=(u[2]*i.tint[2]-c.z)*s}}}const cf=Object.assign({"../layers/airtraffic/index.ts":()=>_i(()=>import("./airtraffic-0nvm8zaq.js"),__vite__mapDeps([0,1]),import.meta.url),"../layers/beams/index.ts":()=>_i(()=>import("./beams-CSvUdgvs.js"),__vite__mapDeps([2,1]),import.meta.url),"../layers/buildings/index.ts":()=>_i(()=>import("./buildings-L4XAOEbt.js"),__vite__mapDeps([3,1]),import.meta.url),"../layers/ground/index.ts":()=>_i(()=>import("./ground-BpTLDFhz.js"),__vite__mapDeps([4,1]),import.meta.url),"../layers/holograms/index.ts":()=>_i(()=>import("./holograms-DkJU_fcd.js"),__vite__mapDeps([5,1]),import.meta.url),"../layers/sky/index.ts":()=>_i(()=>import("./sky-BizpbunM.js"),__vite__mapDeps([6,1]),import.meta.url),"../layers/streetlife/index.ts":()=>_i(()=>import("./streetlife-Lx8WYZql.js"),__vite__mapDeps([7,1]),import.meta.url)}),kM=Object.assign({"../post/index.ts":()=>_i(()=>import("./post-BkYFJ5NT.js"),[],import.meta.url)});function GM(){const n=Object.keys(cf).map(e=>e.split("/")[2]),t=PM.filter(e=>n.includes(e));return[...t,...n.filter(e=>!t.includes(e)).sort()]}function HM(n){let t=0;for(let e=0;e<n.length;e++)t=Math.imul(t,31)+n.charCodeAt(e)|0;return t}function Yr(n){return n instanceof Error?n.message:String(n)}async function VM(n){const{canvas:t,plan:e,quality:i}=n,s=n.onProgress??(()=>{}),r=[];globalThis.__SC_ERRORS=r;const a=U=>{r.push(U),console.error(`[synthwave-city] ${U}`)},o=new LM({canvas:t,antialias:!1,alpha:!1,depth:!0,stencil:!1,powerPreference:"high-performance"});o.info.autoReset=!1,o.setClearColor(0,1),o.debug.onShaderError=(U,H,it,dt)=>{const st=[U.getProgramInfoLog(H),U.getShaderInfoLog(it),U.getShaderInfoLog(dt)].filter(Tt=>!!Tt&&Tt.trim().length>0);a(`shader error: ${st.join(" | ").slice(0,1200)}`)};const u=new Uh;u.matrixAutoUpdate=!1;const c=new Cn(Oi,1,yf,Ef);c.rotation.order="YXZ",c.layers.enable(Lo);let l=n.mood??"sunset";const f=BM(e,i,zi[l]),d=new zM(f,l),h=f.uReflTex.value,p=new DM,v={x:Mt/2,y:200,z:Mt/2,yaw:0,pitch:0,roll:0,fov:Oi},m={time:0,dt:0,loop:0,beat:0,frame:0,camX:0,camY:0,camZ:0,camYaw:0,camPitch:0,width:1,height:1},g={fps:0,frameMs:0,cpuMs:0,drawCalls:0,triangles:0,renderScale:1,frames:0};s(.05,"Starting renderer");const x={renderer:o,scene:u,camera:c,uniforms:f,quality:i};let y=null,M="basic";const A=kM["../post/index.ts"];if(n.usePipeline!==!1&&A)try{y=(await A()).createPipeline(x),M="post"}catch(U){a(`pipeline failed, using the fallback: ${Yr(U)}`)}y||(y=UM(x));const b=n.layers===void 0||n.layers==="all"?GM():[...n.layers],_=[],T=[],N=n.seed??e.seed,w=[];for(const U of b){const H=cf[`../layers/${U}/index.ts`];if(!H){a(`layer "${U}" does not exist`);continue}try{w.push((await H()).createLayer())}catch(it){a(`layer "${U}" failed to load: ${Yr(it)}`)}}n.extraLayers&&w.push(...n.extraLayers);for(let U=0;U<w.length;U++){const H=w[U];s(.1+.75*U/w.length,`Building ${H.id}`);try{await H.init({scene:u,renderer:o,camera:c,plan:e,uniforms:f,quality:i,seed:ci(N,HM(H.id))}),_.push(H),T.push(H.id)}catch(it){a(`layer "${H.id}" failed in init: ${Yr(it)}`)}}function R(){const U=Math.max(1,t.clientWidth||t.width),H=Math.max(1,t.clientHeight||t.height),it=Math.min(globalThis.devicePixelRatio||1,i.maxPixelRatio);m.width=U,m.height=H,c.aspect=U/H,c.updateProjectionMatrix(),y.setSize(U,H,it)}R();let C=null,O=null,P=c.fov;function z(){const U=performance.now();m.time=p.time,m.dt=p.dt,m.loop=p.loop;const H=C?C.beatPosition():null;m.beat=H===null?p.beat:H,O&&O.update(m,v);const it=gn(v.x,Mt),dt=gn(v.z,Mt);m.camX=it,m.camY=v.y,m.camZ=dt,m.camYaw=v.yaw,m.camPitch=v.pitch,c.position.set(0,v.y,0),c.rotation.set(v.pitch,v.yaw,v.roll),v.fov!==P&&(c.fov=v.fov,P=v.fov,c.updateProjectionMatrix()),c.updateMatrixWorld(!0),d.update(m.dt),f.uTime.value=m.time,f.uLoop.value=m.loop,f.uCam.value.set(it,v.y,dt);const st=m.beat,Xt=1-(st-Math.floor(st));f.uBeat.value.set(Xt*Xt*Xt,st/4-Math.floor(st/4),Math.floor(st)%16,C&&C.energy?C.energy():1);for(let Gt=0;Gt<_.length;Gt++)_[Gt].update(m);o.info.reset(),y.render(m),m.frame++,g.frames=m.frame,g.drawCalls=o.info.render.calls,g.triangles=o.info.render.triangles,g.renderScale=y.renderScale;const Ct=performance.now()-U;g.cpuMs+=(Ct-g.cpuMs)*.1}let W=!1,V=0,j=0,I=!1;function D(U){if(W&&(V=requestAnimationFrame(D),!I)){if(j>0){const H=U-j;H>0&&H<1e3&&(g.frameMs+=(H-g.frameMs)*.1,g.fps=g.frameMs>0?1e3/g.frameMs:0)}j=U,p.advance(U),z()}}const G=U=>{U.preventDefault(),I=!0,a("WebGL context lost"),n.onContextLost?.()},nt=()=>{I=!1,p.resync(),R(),n.onContextRestored?.()};if(t.addEventListener("webglcontextlost",G),t.addEventListener("webglcontextrestored",nt),y.warmUp){s(.9,"Compiling shaders");try{await y.warmUp()}catch(U){a(`warm-up failed: ${Yr(U)}`)}}return s(1,"Ready"),{renderer:o,scene:u,camera:c,uniforms:f,plan:e,quality:i,pose:v,clock:p,stats:g,layerIds:T,errors:r,get pipelineKind(){return M},get running(){return W},get mood(){return l},start(){W||(W=!0,j=0,p.resync(),V=requestAnimationFrame(D))},stop(){W=!1,cancelAnimationFrame(V)},renderAt(U){p.freezeAt((U%rn+rn)%rn),z()},renderNow(){z()},resize:R,setMood(U,H=!1){l=U,d.set(U,H)},setBeatSource(U){C=U},setCameraDriver(U){O=U},setReducedMotion(U){f.uMotion.value=U?.25:1},dispose(){W=!1,cancelAnimationFrame(V),t.removeEventListener("webglcontextlost",G),t.removeEventListener("webglcontextrestored",nt);for(const U of _)U.dispose();y.dispose(),f.uCellTex.value.dispose(),h.dispose(),o.dispose()}}}function WM(n,t,e,i){const s=document.createElement("canvas");s.width=256,s.height=144;const r=s.getContext("2d",{willReadFrequently:!0}),a={engine:n,measure(){n.renderNow(),r.drawImage(e,0,0,s.width,s.height);const o=r.getImageData(0,0,s.width,s.height).data;let u=0,c=0,l=0;const f=o.length/4;for(let d=0;d<o.length;d+=4){const h=o[d],p=o[d+1],v=o[d+2];u+=.2126*h+.7152*p+.0722*v,h>=250&&p>=250&&v>=250&&c++,h<=3&&p<=3&&v<=3&&l++}return{mean:u/f,clipped:c/f,black:l/f}},info(){const o=n.renderer.getContext(),u=o.getExtension("WEBGL_debug_renderer_info");return{renderer:u?o.getParameter(u.UNMASKED_RENDERER_WEBGL):o.getParameter(o.RENDERER),layers:n.layerIds,pipeline:n.pipelineKind,boxes:t.boxCount,lanes:t.lanes.length,sites:t.sites.length,planMs:Math.round(i),drawCalls:n.stats.drawCalls,triangles:n.stats.triangles,fps:Math.round(n.stats.fps),cpuMs:Number(n.stats.cpuMs.toFixed(2)),renderScale:n.stats.renderScale,tier:n.quality.tier,errors:[...n.errors]}}};window.__sc=a}const lf=1984,uf=4294967295,Gu=999999;function hf(n){if(typeof n!="string")return null;const t=n.trim();if(!/^\d{1,10}$/.test(t))return null;const e=Number(t);return e>=1&&e<=uf?e:null}function ff(n){return typeof n=="number"&&Number.isInteger(n)&&n>=1&&n<=uf}function XM(n,t){for(let e=0;e<8;e++){const i=1+Math.min(Gu-1,Math.floor(n()*Gu));if(i!==t)return i}return t===1?2:1}function YM(n,t){return hf(n)??(ff(t)?t:lf)}function qM(n){const t=n.documentElement;return n.fullscreenEnabled===!0&&typeof t.requestFullscreen=="function"?!0:n.webkitFullscreenEnabled===!0&&typeof t.webkitRequestFullscreen=="function"}function Ac(n){return(n.fullscreenElement??n.webkitFullscreenElement??null)!==null}async function KM(n,t){if(t!==Ac(n))try{if(t){const e=n.documentElement;n.fullscreenEnabled===!0&&typeof e.requestFullscreen=="function"?await e.requestFullscreen({navigationUI:"hide"}):typeof e.webkitRequestFullscreen=="function"&&e.webkitRequestFullscreen()}else typeof n.exitFullscreen=="function"?await n.exitFullscreen():typeof n.webkitExitFullscreen=="function"&&n.webkitExitFullscreen()}catch(e){console.warn("full screen refused:",e instanceof Error?e.message:String(e))}}function ZM(n,t){n.addEventListener("fullscreenchange",t),n.addEventListener("webkitfullscreenchange",t)}function $M(n,t){return t.standalone===!0||n("(display-mode: fullscreen)").matches||n("(display-mode: standalone)").matches}const df="synthwave-city/v1",wc={tier:null,mood:"sunset",muted:!1,volume:.7,crt:!1,seed:lf,station:Ju,pending:null};function Rc(n){return typeof n=="string"&&n in ah?n:null}function JM(n){const t={...wc};if(typeof n!="object"||n===null)return t;const e=n;return t.tier=Rc(e.tier),t.pending=Rc(e.pending),typeof e.mood=="string"&&e.mood in zi&&(t.mood=e.mood),typeof e.muted=="boolean"&&(t.muted=e.muted),typeof e.crt=="boolean"&&(t.crt=e.crt),ff(e.seed)&&(t.seed=e.seed),No(e.station)&&(t.station=e.station),typeof e.volume=="number"&&Number.isFinite(e.volume)&&(t.volume=Math.min(1,Math.max(0,e.volume))),t}function QM(n){if(!n)return{...wc};try{const t=n.getItem(df);return JM(t===null?null:JSON.parse(t))}catch{return{...wc}}}function jM(n,t){if(!n)return!1;try{return n.setItem(df,JSON.stringify(t)),!0}catch{return!1}}function tS(){try{return globalThis.localStorage??null}catch{return null}}function eS(n){const t=n.memory??8,e=n.cores??8;return n.coarsePointer?t>=8&&e>=8?"medium":"low":t<=4||e<=4?"low":t>=8&&e>=8?"high":"medium"}function nS(n,t,e){const i=Rc(e);if(i)return{tier:i,steppedDown:!1};let s=n.tier??eS(t),r=!1;if(n.pending===s){const a=Oo.indexOf(s);a>0&&(s=Oo[a-1],r=!0)}return{tier:s,steppedDown:r}}function Ee(n){const t=document.getElementById(n);if(!t)throw new Error(`index.html is missing #${n}`);return t}const iS={low:"Low",medium:"Medium",high:"High"};function sS(n){const t=document.body,e=Ee("view"),i=Ee("bar").firstElementChild,s=Ee("status"),r=Ee("message"),a=Ee("enter"),o=Ee("moods"),u=Ee("tiers"),c=Ee("sound"),l=Ee("stations"),f=Ee("stationNote"),d=Ee("look"),h=Ee("fsChoice"),p=Ee("fsButton"),v=Ee("tourButton"),m=Ee("cityRow"),g=Ee("cityForm"),x=Ee("seedInput"),y=Ee("mode"),M=Ee("hint"),A=Ee("toast"),b=Ee("stats");let _="loading";const T=(R,C)=>{for(const O of Array.from(R.querySelectorAll("button")))O.setAttribute("aria-pressed",String(C(O)))};for(const R of Kr){const C=document.createElement("button");C.type="button",C.textContent=zi[R].name,C.dataset.mood=R,C.addEventListener("click",()=>n.onMood(R)),o.appendChild(C)}for(const R of Oo){const C=document.createElement("button");C.type="button",C.textContent=iS[R],C.dataset.tier=R,C.addEventListener("click",()=>n.onTier(R)),u.appendChild(C)}for(const R of _s){const C=xi[R],O=document.createElement("button");O.type="button",O.textContent=C.frequency,O.dataset.station=R,O.setAttribute("aria-label",`${C.name} ${C.frequency}, ${C.genre}`),O.title=`${C.name} · ${C.genre}`,O.addEventListener("click",()=>n.onStation(R)),l.appendChild(O)}for(const R of Array.from(c.querySelectorAll("button")))R.addEventListener("click",()=>n.onSound(R.dataset.sound==="on"));for(const R of Array.from(d.querySelectorAll("button")))R.addEventListener("click",()=>n.onCrt(R.dataset.crt==="on"));for(const R of Array.from(h.querySelectorAll("button")))R.addEventListener("click",()=>n.onFullscreen(R.dataset.fs==="on"));p.addEventListener("click",()=>{p.blur(),n.onFullscreen(!t.classList.contains("fs-on"))}),g.addEventListener("submit",R=>{R.preventDefault(),n.onSeed(x.value)}),x.addEventListener("input",()=>m.classList.remove("bad")),Ee("newCity").addEventListener("click",()=>n.onNewCity()),v.addEventListener("click",()=>{v.blur(),n.onTour()}),a.addEventListener("click",()=>n.onEnter()),Ee("menuButton").addEventListener("click",()=>n.onMenu());let N=0,w=0;return{canvas:e,get state(){return _},setState(R){_=R,t.dataset.state=R,R==="title"&&a.focus({preventScroll:!0})},setProgress(R,C){i.style.transform=`scaleX(${Math.min(1,Math.max(0,R)).toFixed(3)})`,C&&(s.textContent=C)},showError(R){r.innerHTML=R,_="error",t.dataset.state="error"},setMood(R){T(o,C=>C.dataset.mood===R)},setTier(R){T(u,C=>C.dataset.tier===R)},setSound(R){T(c,C=>C.dataset.sound==="on"===R)},setStation(R){T(l,O=>O.dataset.station===R);const C=xi[R];f.textContent=`${C.name} ${C.frequency} · ${C.genre}`},setCrt(R){T(d,C=>C.dataset.crt==="on"===R)},setFullscreenOffer(R){t.classList.toggle("fs-api",R==="api"),t.classList.toggle("fs-hint",R==="hint")},setSeed(R){x.value=String(R)},setSeedInvalid(R){m.classList.toggle("bad",R),x.setAttribute("aria-invalid",String(R)),R&&x.focus({preventScroll:!0})},setFullscreen(R){t.classList.toggle("fs-on",R),T(h,C=>C.dataset.fs==="on"===R),p.setAttribute("aria-pressed",String(R)),p.setAttribute("aria-label",R?"Leave full screen":"Full screen")},setMode(R){y.textContent=R},setFree(R){t.classList.toggle("free",R)},setHint(R){M.textContent=R,M.classList.remove("faded"),clearTimeout(w),w=window.setTimeout(()=>M.classList.add("faded"),7e3)},toast(R){A.textContent=R,A.classList.add("on"),clearTimeout(N),N=window.setTimeout(()=>A.classList.remove("on"),1800)},setStats(R){b.textContent=R},toggle(R,C){return t.classList.toggle(R,C)},setEntered(){a.textContent="Resume"}}}const Hu="synthwave-city",Vu=[1700095,16722902,16769357,16742938,10178047,3462041,3718648,16020150];function rS(n){let t=2166136261;for(let e=0;e<n.length;e++)t=Math.imul(t^n.charCodeAt(e),16777619);return Vu[Math.abs(t)%Vu.length]}function aS(n,t){const e=document.createElement("canvas");e.width=420,e.height=84;const i=e.getContext("2d"),s=new R0(e),r={canvas:e,ctx:i,tex:s,lastText:""};return pf(r,n,t),r}function pf(n,t,e){if(n.lastText===t)return;n.lastText=t;const{canvas:i,ctx:s,tex:r}=n;s.clearRect(0,0,i.width,i.height),s.fillStyle="rgba(6, 2, 28, 0.84)",s.strokeStyle="#"+e.toString(16).padStart(6,"0"),s.lineWidth=3,s.beginPath(),s.roundRect(8,10,i.width-16,i.height-20,14),s.fill(),s.stroke(),s.fillStyle="#f3e9ff",s.font="700 24px ui-monospace, Menlo, monospace",s.textAlign="center",s.textBaseline="middle",s.fillText(t,i.width/2,i.height/2+1),r.needsUpdate=!0}function oS(n){const t=new Ws;t.rotation.order="YXZ";const e=new na({color:722216}),i=new na({color:n}),s=new na({color:16777215}),r=new _a(1.1,7.2,4);r.rotateX(-Math.PI/2);const a=new an(r,e);a.scale.set(1.2,.52,1),t.add(a);const o=new du(new pu(r),new pa({color:n}));o.scale.copy(a.scale).multiplyScalar(1.03),t.add(o);const u=new ri(8.6,.16,2.8),c=new an(u,e);c.position.set(0,-.08,1.3),t.add(c);const l=new du(new pu(u),new pa({color:n}));l.position.copy(c.position),t.add(l);for(const d of[-1,1]){const h=new an(new ri(.18,.18,3.2),i);h.position.set(d*4.35,-.04,1.4),t.add(h);const p=new an(new ri(.14,1.5,2.1),e);p.position.set(d*1.45,.62,2.1),p.rotation.z=-d*.25,t.add(p);const v=new an(new Ta(.32,.45,.9,8),i);v.rotation.x=Math.PI/2,v.position.set(d*.95,-.05,3.6),t.add(v);const m=new an(new _a(.36,2.6,8),s);m.rotation.x=Math.PI/2,m.position.set(d*.95,-.05,5.2),t.add(m)}const f=new an(new ri(.95,.42,2.2),i);return f.position.set(0,.32,-.2),t.add(f),t.traverse(d=>{d.frustumCulled=!1}),t}function cS(){const n=new URLSearchParams(location.search);let t=(n.get("room")||"public").trim().slice(0,32)||"public";const e=n.get("uid")||"sw-"+Math.random().toString(36).slice(2,10),i=(n.get("handle")||"Pilot-"+e.slice(-4).toUpperCase()).slice(0,20),s=n.get("ws")||"",r=new Map;let a=null,o=null,u=null,c=!1,l=null,f=null,d=0,h=!1,p=null,v=()=>({speed:0,mode:"tour"}),m=null,g={x:0,y:120,z:0,yaw:0,pitch:0,roll:0,speed:0,mode:"tour"};const x=document.createElement("style");x.textContent=`
    #clay-mp-bar {
      position: fixed;
      left: 14px;
      bottom: 14px;
      z-index: 60;
      pointer-events: auto;
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      padding: 7px 12px;
      border-radius: 999px;
      background: rgba(6, 2, 28, 0.86);
      border: 1px solid rgba(25, 240, 255, 0.48);
      backdrop-filter: blur(8px);
      color: #f3e9ff;
      font: 700 11px/1 ui-monospace, Menlo, monospace;
      letter-spacing: 0.08em;
      box-shadow: 0 0 18px rgba(255, 43, 214, 0.25), 0 8px 24px rgba(0, 0, 0, 0.5);
    }
    #clay-mp-bar .mp-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #fbbf24;
      box-shadow: 0 0 8px #fbbf24;
      flex-shrink: 0;
    }
    #clay-mp-bar .mp-dot.live { background: #34d399; box-shadow: 0 0 8px #34d399; }
    #clay-mp-bar .mp-dot.local { background: #19f0ff; box-shadow: 0 0 8px #19f0ff; }
    #clay-mp-bar .mp-label { color: #19f0ff; text-transform: uppercase; }
    #clay-mp-bar .mp-room { color: #ff2bd6; }
    #clay-mp-bar button {
      all: unset;
      cursor: pointer;
      padding: 4px 9px;
      border-radius: 999px;
      background: rgba(155, 77, 255, 0.2);
      border: 1px solid rgba(25, 240, 255, 0.35);
      color: #f3e9ff;
      font: 700 10.5px/1 ui-monospace, Menlo, monospace;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      transition: background 0.15s, color 0.15s;
    }
    #clay-mp-bar button:hover { background: #19f0ff; color: #06021c; }
    #clay-mp-bar button.accent {
      background: rgba(255, 43, 214, 0.26);
      border-color: rgba(255, 43, 214, 0.8);
      color: #ffd9f6;
    }
    #clay-mp-bar button.accent:hover { background: #ff2bd6; color: #06021c; }
    #clay-mp-roster {
      position: fixed;
      left: 14px;
      bottom: 58px;
      z-index: 59;
      pointer-events: auto;
      min-width: 260px;
      padding: 10px 12px;
      border-radius: 10px;
      background: rgba(6, 2, 28, 0.9);
      border: 1px solid rgba(255, 43, 214, 0.45);
      color: #f3e9ff;
      font: 600 11px/1.45 ui-monospace, Menlo, monospace;
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.55);
    }
    #clay-mp-roster[hidden] { display: none !important; }
    #clay-mp-roster .hdr {
      display: flex;
      justify-content: space-between;
      color: #19f0ff;
      font-weight: 800;
      text-transform: uppercase;
      border-bottom: 1px solid rgba(25, 240, 255, 0.25);
      padding-bottom: 4px;
      margin-bottom: 6px;
    }
    #clay-mp-roster .row-p {
      display: grid;
      grid-template-columns: 1fr auto auto;
      gap: 10px;
      padding: 2px 0;
    }
    #clay-mp-roster .me { color: #ffe14d; }
    #clay-mp-toast {
      position: fixed;
      left: 14px;
      bottom: 58px;
      z-index: 61;
      pointer-events: none;
      padding: 6px 12px;
      border-radius: 8px;
      background: rgba(255, 43, 214, 0.92);
      color: #06021c;
      font: 800 11px/1.2 ui-monospace, Menlo, monospace;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      opacity: 0;
      transition: opacity 0.2s;
    }
    #clay-mp-toast.show { opacity: 1; }
  `,document.head.appendChild(x);const y=document.createElement("div");y.id="clay-mp-bar",y.innerHTML=`
    <span class="mp-dot" id="mp-dot"></span>
    <span class="mp-label">Clay MP</span>
    <span id="mp-count">1 online</span>
    <span class="mp-room" id="mp-room">#${t}</span>
    <button type="button" id="mp-invite">Invite</button>
    <button type="button" id="mp-private">Private</button>
    <button type="button" id="mp-roster-btn">Wingmen</button>
    <button type="button" class="accent" id="mp-join-btn">Join friend</button>
  `,document.body.appendChild(y);const M=document.createElement("div");M.id="clay-mp-roster",M.hidden=!0,document.body.appendChild(M);const A=document.createElement("div");A.id="clay-mp-toast",document.body.appendChild(A);for(const I of[y,M])for(const D of["pointerdown","pointerup","mousedown","mouseup","click","dblclick","keydown","keyup","wheel"])I.addEventListener(D,G=>G.stopPropagation());function b(I){A.textContent=I,A.style.bottom=h?"195px":"58px",A.classList.add("show"),p&&clearTimeout(p),p=setTimeout(()=>A.classList.remove("show"),2600)}function _(){const I=[{handle:`${i} (You)`,speed:g.speed,alt:g.y,me:!0},...Array.from(r.values()).map(D=>({handle:D.handle,speed:D.target?.speed??0,alt:D.target?.y??D.y,me:!1}))];M.innerHTML=`
      <div class="hdr"><span>Squadron Radar</span><span>#${t.replace(/</g,"&lt;")}</span></div>
      ${I.map(D=>`<div class="row-p ${D.me?"me":""}"><span>${D.handle.replace(/</g,"&lt;")}</span><span>${Math.round(D.speed)} m/s</span><span>ALT ${Math.round(D.alt)}m</span></div>`).join("")}
    `}function T(){const I=y.querySelector("#mp-dot");I.className="mp-dot "+(c?"live":"local"),y.querySelector("#mp-count").textContent=`${1+r.size} online`,y.querySelector("#mp-room").textContent=`#${t}`,y.querySelector("#mp-private").textContent=t==="public"?"Private":"Public",h&&_()}const N=36;function w(I){const D=new Float32Array(N*3),G=new _n;G.setAttribute("position",new In(D,3));const nt=new pa({color:I,transparent:!0,opacity:.85}),yt=new Hh(G,nt);return yt.frustumCulled=!1,yt.matrixAutoUpdate=!1,yt.layers.set(Lo),yt}function R(I,D){const G=rS(I),nt=oS(G),yt=aS(`${D} · 0 m/s`,G),U=new b0(new zh({map:yt.tex,transparent:!0,depthTest:!1}));U.position.set(0,4.4,0),U.scale.set(14,2.8,1),U.frustumCulled=!1,U.layers.set(Lo),nt.add(U);const H=w(G),it=w(G);return a&&(a.add(nt),a.add(H),a.add(it)),{uid:I,handle:D,color:G,root:nt,tag:yt,trailLeft:H,trailRight:it,trailPtsL:[],trailPtsR:[],x:0,y:120,z:0,yaw:0,pitch:0,roll:0,hasPose:!1,target:null,lastSeen:performance.now()}}function C(I){const D=r.get(I);D&&(a&&(a.remove(D.root),a.remove(D.trailLeft),a.remove(D.trailRight)),D.tag.tex.dispose(),D.trailLeft.geometry.dispose(),D.trailRight.geometry.dispose(),r.delete(I),T())}function O(I,D,G){if(!I||I===e)return;let nt=r.get(I);nt||(nt=R(I,(D||"Wingman").slice(0,18)),r.set(I,nt),T()),D&&(nt.handle=D.slice(0,18)),nt.lastSeen=performance.now(),G&&typeof G.x=="number"&&(nt.target=G,nt.hasPose||(nt.x=G.x,nt.y=G.y,nt.z=G.z,nt.yaw=G.yaw||0,nt.pitch=G.pitch||0,nt.roll=G.roll||0,nt.hasPose=!0))}function P(I){if(!(!I||typeof I!="object"))if(I.t==="state")O(String(I.uid||""),I.handle?String(I.handle):void 0,I.state);else if(I.t==="peers"&&Array.isArray(I.peers)){for(const D of I.peers)D&&D.uid&&D.uid!==e&&O(String(D.uid),D.handle?String(D.handle):void 0,D.state);T()}else(I.t==="leave"||I.t==="bye")&&I.uid&&C(String(I.uid))}function z(I){const D=JSON.stringify(I);if(o&&o.readyState===1)try{o.send(D)}catch{}if(u)try{u.postMessage({...I,uid:e,handle:i})}catch{}}function W(){if(l&&clearTimeout(l),f&&clearInterval(f),o){try{o.onclose=null,o.close()}catch{}o=null}if(c=!1,u){try{u.postMessage({t:"leave",uid:e}),u.close()}catch{}u=null}for(const I of Array.from(r.keys()))C(I)}function V(){W();try{u=new BroadcastChannel(`clay-game:${Hu}:${t}`),u.onmessage=nt=>P(nt.data)}catch{}const I=s||`wss://clay.now/ws/game/${Hu}/${encodeURIComponent(t)}`,D=I.includes("?")?"&":"?",G=`${I}${D}mode=owner&uid=${encodeURIComponent(e)}&handle=${encodeURIComponent(i)}`;try{o=new WebSocket(G),o.onopen=()=>{c=!0,T()},o.onmessage=nt=>{try{P(JSON.parse(String(nt.data)))}catch{}},o.onclose=()=>{c=!1,T(),l=setTimeout(V,4e3)},o.onerror=()=>{}}catch{}f=setInterval(()=>{if(o&&o.readyState===1)try{o.send(JSON.stringify({t:"ping"}))}catch{}},2e4),T()}return y.querySelector("#mp-invite").addEventListener("click",()=>{const I=new URL(location.href);I.searchParams.set("room",t),navigator.clipboard?.writeText(I.toString()).catch(()=>{}),b(`Invite link copied (#${t})`)}),y.querySelector("#mp-private").addEventListener("click",()=>{t=t==="public"?"p-"+Math.random().toString(36).slice(2,8):"public";const I=new URL(location.href);t==="public"?I.searchParams.delete("room"):I.searchParams.set("room",t),history.replaceState(null,"",I.toString()),V(),navigator.clipboard?.writeText(I.toString()).catch(()=>{}),b(t==="public"?"Joined #public airspace":`Private room #${t} copied`)}),y.querySelector("#mp-roster-btn").addEventListener("click",()=>{h=!h,M.hidden=!h,h&&_()}),y.querySelector("#mp-join-btn").addEventListener("click",()=>{const I=Array.from(r.values()).find(D=>D.hasPose);if(!I){b("No wingmen online yet — share Invite!");return}if(m){const D=Math.sin(I.yaw)*28,G=Math.cos(I.yaw)*28;m({x:I.x+D,y:Math.max(12,I.y+4),z:I.z+G,yaw:I.yaw,pitch:I.pitch,handle:I.handle}),b(`Warped onto ${I.handle}'s wing!`)}}),addEventListener("beforeunload",()=>{if(u)try{u.postMessage({t:"leave",uid:e})}catch{}}),V(),{layer:{id:"clay-mp",init(I){a=I.scene;for(const D of r.values())a.add(D.root),a.add(D.trailLeft),a.add(D.trailRight)},update(I){const D=performance.now(),G=v();g={x:Math.round(I.camX*10)/10,y:Math.round(I.camY*10)/10,z:Math.round(I.camZ*10)/10,yaw:Math.round(I.camYaw*1e3)/1e3,pitch:Math.round(I.camPitch*1e3)/1e3,roll:0,speed:Math.round(G.speed),mode:G.mode},D-d>66&&(d=D,z({t:"state",state:g}),h&&_());const nt=1-Math.exp(-Math.min(.1,I.dt||.016)*12);for(const[yt,U]of r.entries()){if(D-U.lastSeen>18e3){C(yt);continue}const H=U.target;if(!H)continue;U.x=(U.x+kt(H.x,U.x,Mt)*nt+Mt)%Mt,U.y+=(H.y-U.y)*nt,U.z=(U.z+kt(H.z,U.z,Mt)*nt+Mt)%Mt,U.yaw+=kt(H.yaw,U.yaw,Math.PI*2)*nt,U.pitch+=(H.pitch-U.pitch)*nt,U.roll+=((H.roll||0)-U.roll)*nt;const it=kt(U.x,I.camX,Mt),dt=kt(U.z,I.camZ,Mt);U.root.position.set(it,U.y,dt),U.root.rotation.set(U.pitch,U.yaw,U.roll),U.root.updateMatrix(),U.root.updateMatrixWorld(!0);const st=Math.cos(U.yaw),Tt=Math.sin(U.yaw),Xt=Tt*3.8,Ct=st*3.8,Gt=st*1.1,Qt=-Tt*1.1;U.trailPtsL.push({x:(U.x+Xt-Gt+Mt)%Mt,y:U.y-.1,z:(U.z+Ct-Qt+Mt)%Mt}),U.trailPtsR.push({x:(U.x+Xt+Gt+Mt)%Mt,y:U.y-.1,z:(U.z+Ct+Qt+Mt)%Mt}),U.trailPtsL.length>N&&U.trailPtsL.shift(),U.trailPtsR.length>N&&U.trailPtsR.shift();const Ut=U.trailLeft.geometry.attributes.position.array,$t=U.trailRight.geometry.attributes.position.array;for(let Ft=0;Ft<N;Ft++){const pe=U.trailPtsL[Math.min(Ft,U.trailPtsL.length-1)],ee=U.trailPtsR[Math.min(Ft,U.trailPtsR.length-1)];Ut[Ft*3]=kt(pe.x,I.camX,Mt),Ut[Ft*3+1]=pe.y,Ut[Ft*3+2]=kt(pe.z,I.camZ,Mt),$t[Ft*3]=kt(ee.x,I.camX,Mt),$t[Ft*3+1]=ee.y,$t[Ft*3+2]=kt(ee.z,I.camZ,Mt)}U.trailLeft.geometry.attributes.position.needsUpdate=!0,U.trailRight.geometry.attributes.position.needsUpdate=!0,pf(U.tag,`${U.handle} · ${Math.round(H.speed||0)} m/s`,U.color)}},dispose(){W(),y.remove(),M.remove(),A.remove()}},setLocalProvider(I){v=I},setWarpHandler(I){m=I}}}const Wu=.7;function lS(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}}function Xu(){return new Promise(n=>requestAnimationFrame(()=>setTimeout(n,0)))}function wo(n){return n instanceof Error?n.message:String(n)}function uS(n){return n.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t])}async function hS(){const n=window,t=new URLSearchParams(location.search),e=tS(),i=QM(e),s=()=>{jM(e,i)},r=matchMedia("(pointer: coarse)").matches,a=YM(t.get("seed"),i.seed),o=D=>{if(D===a)return;i.seed=D,s();const G=new URL(location.href);G.searchParams.set("seed",String(D)),location.replace(G.toString())},u=matchMedia("(prefers-reduced-motion: reduce)");let c=null,l=null,f=null,d=null,h=!1,p=!1;const v=(D,G)=>{i.mood=D,s(),c?.setMood(D),_.setMood(D),G&&_.toast(zi[D].name)},m=(D,G)=>{i.muted=D,s(),f?.setMuted(D),_.setSound(!D),G&&_.toast(D?"Sound off":"Sound on")},g=(D,G)=>{if(i.station=D,s(),f?.setStation(D),_.setStation(D),G){const nt=xi[D];_.toast(`${nt.frequency} ${nt.name}`)}},x=()=>l&&l.mode==="free"?"Free flight":"Tour",y=()=>r?l&&l.mode==="free"?"Hold to fly · Back to tour to ride along":"Drag to look · pinch to zoom · double tap to fly · ≡ for the menu":l&&l.mode==="free"?"W A S D to fly · Shift to boost · Space returns to the tour":"Drag to look · wheel to zoom · double-click or W A S D to fly · Esc for the menu",M=D=>{if(!(!c||!l||!f||_.state==="error")){if(p=!0,_.setEntered(),_.setState("running"),D)try{h?Promise.resolve(f.resume()).catch(()=>{}):(Promise.resolve(f.start()).catch(G=>console.warn("audio did not start:",wo(G))),h=!0,c.setBeatSource(f.beat)),f.setMuted(i.muted)}catch(G){console.warn("audio did not start:",wo(G))}d||(d=l.attachInput(_.canvas)),_.setMode(x()),_.setFree(l.mode==="free"),_.setHint(y())}},A=()=>{_.state==="running"&&(d?.(),d=null,document.pointerLockElement&&document.exitPointerLock(),_.toggle("photo",!1),_.setState("title"))},b=D=>{if(D==="menu")A();else if(D==="mute")m(!i.muted,!0);else if(D==="stats")_.toggle("stats");else if(D==="photo")_.toggle("photo");else if(D==="station")g(Md(i.station),!0);else if(D==="mood")v(Kr[(Kr.indexOf(i.mood)+1)%Kr.length],!0);else if(D==="mode")_.setFree(l?.mode==="free"),_.setMode(x()),_.toast(x()),_.setHint(y());else if(D.startsWith("viewpoint:")&&l){const G=l.viewpoints[Number(D.slice(10))];G&&_.toast(G.name),_.setFree(l.mode==="free"),_.setMode(x())}},_=sS({onEnter:()=>M(!0),onMood:D=>v(D,!1),onTier:D=>{if(D===(c?.quality.tier??null))return;i.tier=D,i.pending=null,s();const G=new URL(location.href);G.searchParams.delete("q"),location.replace(G.toString())},onSound:D=>m(!D,!1),onStation:D=>g(D,!1),onCrt:D=>{i.crt=D,s(),c&&(c.uniforms.uCrt.value=D?Wu:0),_.setCrt(D)},onSeed:D=>{const G=hf(D);if(G===null){_.setSeedInvalid(!0);return}_.setSeedInvalid(!1),_.setSeed(G),o(G)},onNewCity:()=>o(XM(Math.random,a)),onTour:()=>{_.state==="running"&&l?.setMode("tour")},onFullscreen:D=>{KM(document,D)},onMenu:A}),T=$M(D=>matchMedia(D),navigator);_.setFullscreenOffer(qM(document)?"api":T?"none":"hint"),_.setFullscreen(Ac(document)),ZM(document,()=>_.setFullscreen(Ac(document)));const N=(D,G)=>{_.showError(D+(G?`<br><br><code>${uS(G)}</code>`:"")),(n.__SC_ERRORS??=[]).push(`boot: ${G??D}`),n.__SC_READY=!0};if(!lS()){N("Synthwave City needs <b>WebGL2</b>, and this browser or device is not offering it. Try a current Chrome, Edge, Firefox or Safari, and check that hardware acceleration is switched on.");return}const w=navigator,R={coarsePointer:r};typeof w.deviceMemory=="number"&&(R.memory=w.deviceMemory),typeof w.hardwareConcurrency=="number"&&(R.cores=w.hardwareConcurrency);const{tier:C,steppedDown:O}=nS(i,R,t.get("q"));O&&(i.tier=C),i.pending=C,s();const P=t.get("mood");P&&P in zi&&(i.mood=P),_.setTier(C),_.setMood(i.mood),_.setSound(!i.muted),_.setStation(i.station),_.setCrt(i.crt),_.setSeed(a);try{_.setProgress(.03,"Surveying the city"),await Xu();const D=performance.now(),G=vm(a),nt=performance.now()-D;_.setProgress(.08,"Raising the towers"),await Xu();const yt=cS();if(c=await VM({canvas:_.canvas,plan:G,quality:ah[C],mood:i.mood,seed:a,extraLayers:[yt.layer],onProgress:(H,it)=>_.setProgress(.08+H*.9,it),onContextLost:()=>_.toggle("lost",!0),onContextRestored:()=>_.toggle("lost",!1)}),c.uniforms.uCrt.value=i.crt?Wu:0,c.layerIds.length===0)throw new Error("no layer could be started");l=nm(G,{onAction:b,seed:a}),yt.setLocalProvider(()=>({speed:l?l.speed:0,mode:l?l.mode:"tour"})),yt.setWarpHandler(H=>{_.state!=="running"&&M(!1),l?.warpTo(H.x,H.y,H.z,H.yaw,H.pitch)}),l.setReducedMotion(u.matches),c.setReducedMotion(u.matches),c.setCameraDriver(l),f=ap({seed:a,volume:i.volume,muted:i.muted,station:i.station}),WM(c,G,_.canvas,nt);const U=t.get("t");U!==null&&U!==""&&c.clock.freezeAt(Number(U))}catch(D){console.error(D),N("The city could not be started on this device.",wo(D));return}const z=c,W=l,V=f;addEventListener("resize",()=>z.resize()),u.addEventListener("change",()=>{W.setReducedMotion(u.matches),z.setReducedMotion(u.matches)}),document.addEventListener("visibilitychange",()=>{document.hidden?(z.stop(),h&&Promise.resolve(V.suspend()).catch(()=>{})):(z.start(),h&&Promise.resolve(V.resume()).catch(()=>{}))}),addEventListener("keydown",D=>{_.state!=="title"||D.repeat||D.code==="Escape"&&p&&M(!0)}),setInterval(()=>{if(!document.body.classList.contains("stats"))return;const D=z.stats;_.setStats([`${D.fps.toFixed(0)} fps   ${D.frameMs.toFixed(1)} ms   cpu ${D.cpuMs.toFixed(2)} ms`,`${D.drawCalls} draws   ${(D.triangles/1e6).toFixed(2)} M tris`,`scale ${D.renderScale.toFixed(2)}   ${z.quality.tier}   ${z.pipelineKind}   city ${a}`,`radio ${xi[V.station].frequency} ${V.station}   audio ${V.state}`,`speed ${W.speed.toFixed(0)} m/s   alt ${z.pose.y.toFixed(0)} m`,`layers ${z.layerIds.join(" ")}`,...z.errors.slice(0,4)].join(`
`))},400),z.start();let j=0;const I=()=>{if(++j<4){requestAnimationFrame(I);return}i.pending=null,s(),_.setProgress(1,"Ready"),_.setState("title"),t.get("autostart")==="1"&&M(!1),n.__SC_READY=!0};requestAnimationFrame(I)}hS().catch(n=>{console.error(n);const t=document.getElementById("message");t&&(t.textContent=`The city could not be started: ${n instanceof Error?n.message:String(n)}`),document.body.dataset.state="error";const e=window;(e.__SC_ERRORS??=[]).push("boot failed"),e.__SC_READY=!0});export{Hn as $,zl as A,In as B,Et as C,ii as D,R0 as E,yn as F,Xo as G,si as H,gS as I,Mi as J,pn as K,rn as L,an as M,pS as N,Pm as O,ba as P,ri as Q,dS as R,fS as S,Mt as T,be as U,Zt as V,Cc as W,Yu as X,Wc as Y,Lm as Z,En as _,_t as a,De as a0,Gn as a1,Ae as a2,ki as a3,dn as a4,Ts as a5,Si as a6,Es as a7,Dn as a8,Zh as a9,Ym as aa,Uh as ab,Kh as ac,ue as ad,mn as ae,Wi as af,oa as ag,vs as ah,Fc as ai,Cn as aj,zo as ak,Cs as al,$e as am,Nn as an,q as ao,Se as ap,Ro as b,Co as c,Vn as d,Pn as e,Sa as f,Ai as g,gi as h,zn as i,_S as j,fa as k,Ti as l,ci as m,le as n,bm as o,mS as p,Lo as q,Te as r,Be as s,Ze as t,er as u,He as v,kt as w,Hs as x,_n as y,Ef as z};
