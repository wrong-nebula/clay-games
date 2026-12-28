import{A as e,H as t,R as n,U as r,b as i,c as a,d as o,h as s,j as c,k as l,m as u,p as d}from"./index-BVuaMn5s.js";var f=`leonida`,p=`leonida`,m=18e3,h=75,g=2e4,_=[16732067,3532543,16765503,10705919,5169258,16742471];function v(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return _[Math.abs(t)%_.length]}function y(e){let t=e.get(`uid`)?.trim();if(t)return t.slice(0,32);try{let e=localStorage.getItem(`clay.mp.uid`);if(e)return e;let t=`p_`+Math.random().toString(36).slice(2,10);return localStorage.setItem(`clay.mp.uid`,t),t}catch{return`p_`+Math.random().toString(36).slice(2,10)}}function b(e,t){let n=e.get(`handle`)?.trim();return n?n.slice(0,20):`Vice-${t.slice(-4).toUpperCase()}`}function x(){let e=``;for(let t=0;t<6;t++)e+=`abcdefghjkmnpqrstuvwxyz23456789`[Math.floor(Math.random()*31)];return e}function S(e,t){let n=(t-e+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),n}function C(e,t,r){let i=document.createElement(`canvas`);i.width=384,i.height=96;let a=i.getContext(`2d`);a.clearRect(0,0,i.width,i.height);let s=`#`+new d(r).getHexString(),c=t===`driving`?`CRUISER`:`ON FOOT`;a.fillStyle=`rgba(10, 12, 20, 0.84)`,a.beginPath(),a.roundRect(12,14,360,68,34),a.fill(),a.strokeStyle=s,a.lineWidth=3,a.stroke(),a.fillStyle=t===`driving`?`rgba(53, 230, 255, 0.22)`:`rgba(255, 79, 163, 0.22)`,a.beginPath(),a.roundRect(240,26,118,44,22),a.fill(),a.font=`700 24px "Helvetica Neue", Arial, sans-serif`,a.fillStyle=`#ffffff`,a.textBaseline=`middle`,a.textAlign=`left`,a.fillText(e.slice(0,12),34,49),a.font=`700 18px "SF Mono", Menlo, monospace`,a.fillStyle=t===`driving`?`#58eeff`:`#ff7ec0`,a.textAlign=`center`,a.fillText(c,299,49);let l=new o(i);return l.colorSpace=n,l.needsUpdate=!0,l}function w(n,o,d){let f=new i;f.name=`clay-peer-${n}`;let p=d.color||v(n),m=new c({color:p,roughness:.3,metalness:.45}),h=new c({color:1316640,roughness:.7,metalness:.2}),g=new c({color:2242636,roughness:.15,metalness:.7}),_=new c({color:14279663,roughness:.3,metalness:.7}),y=new e({color:16774863}),b=new e({color:16723797}),x=new e({color:16773816,transparent:!0,opacity:.18,depthWrite:!1,side:2}),S=new i,w=new l(new a(1.92,.62,4.35),m);w.position.set(0,.56,0),S.add(w);let T=new l(new a(1.78,.22,1.45),m);T.position.set(0,.88,1.15),S.add(T);let E=new l(new a(1.62,.52,1.85),g);E.position.set(0,1.1,-.15),S.add(E);let D=new l(new a(1.5,.08,1.25),m);D.position.set(0,1.37,-.2),S.add(D);let O=new l(new a(1.7,.04,3.6),new e({color:p,transparent:!0,opacity:.55}));O.position.set(0,.18,0),S.add(O);let k=[];for(let e of[-.66,.66]){let t=new l(new a(.36,.16,.08),y);t.position.set(e,.68,2.18),S.add(t);let n=new l(new u(.9,6.5,10,1,!0),x);n.rotation.x=-Math.PI/2,n.position.set(e,.55,5.4),S.add(n),k.push(n)}let A=new l(new a(1.74,.15,.08),b);A.position.set(0,.72,-2.18),S.add(A);let j=[],M=[],N=new s(.35,.35,.26,12);N.rotateZ(Math.PI/2);let P=new a(.28,.42,.1);for(let[e,t,n,r]of[[-.96,.35,1.32,!0],[.96,.35,1.32,!0],[-.96,.35,-1.32,!1],[.96,.35,-1.32,!1]]){let a=new i;a.position.set(e,t,n);let o=new l(N,h),s=new l(P,_);o.add(s),a.add(o),S.add(a),j.push(o),r&&M.push(a)}f.add(S);let F=new i,I=new c({color:15120540,roughness:.7}),L=new c({color:2238264,roughness:.8}),R=new l(new a(.46,.62,.26),m);R.position.set(0,1.15,0),F.add(R);let z=new l(new a(.28,.28,.28),I);z.position.set(0,1.62,0),F.add(z);let B=new l(new a(.29,.08,.16),h);B.position.set(0,1.65,.1),F.add(B);let V=new a(.16,.78,.18);V.translate(0,-.39,0);let H=new l(V,L);H.position.set(-.13,.82,0);let U=new l(V,L);U.position.set(.13,.82,0),F.add(H,U);let W=new a(.13,.56,.14);W.translate(0,-.26,0);let G=new l(W,m);G.position.set(-.31,1.4,0);let K=new l(W,m);K.position.set(.31,1.4,0),F.add(G,K),f.add(F);let q=`${o}:${d.mode}`,J=new r({map:C(o,d.mode,p),transparent:!0,depthTest:!1}),Y=new t(J);return Y.scale.set(3.2,.8,1),Y.position.set(0,d.mode===`driving`?2.45:2.3,0),f.add(Y),S.visible=d.mode===`driving`,F.visible=d.mode!==`driving`,f.position.set(d.x,d.y,d.z),f.rotation.y=d.h,{uid:n,handle:o,target:{...d},curX:d.x,curY:d.y,curZ:d.z,curH:d.h,wheelSpin:0,walkPhase:0,lastSeen:Date.now(),root:f,carGroup:S,walkerGroup:F,wheels:j,frontWheelPivots:M,headlightBeams:k,leftLeg:H,rightLeg:U,leftArm:G,rightArm:K,labelSprite:Y,labelText:q,bodyMat:m}}var T=class{game;peersGroup=new i;peers=new Map;uid=``;handle=``;room=`public`;customWs=null;ws=null;bc=null;wsConnected=!1;reconnectTimer=null;reconnectDelay=2e3;lastSendMs=0;lastPingMs=0;warpIndex=0;disposed=!1;barEl=null;dotEl=null;countEl=null;roomEl=null;toastEl=null;toastTimer=null;lastUiSync=0;constructor(e){this.game=e,this.peersGroup.name=`clay-mp-peers`}init(){let e=this.game.params;this.uid=y(e),this.handle=b(e,this.uid),this.room=(e.get(`room`)?.trim()||`public`).slice(0,32),this.customWs=e.get(`ws`)?.trim()||null,this.game.worldRoot.add(this.peersGroup),this.mountBar(),this.connect(),window.addEventListener(`pagehide`,this.onUnload),window.addEventListener(`beforeunload`,this.onUnload)}onUnload=()=>{this.broadcastBye(),this.disconnect()};mountBar(){if(document.getElementById(`clay-mp-bar`))return;let e=document.createElement(`style`);e.id=`clay-mp-style`,e.textContent=`
      #clay-mp-bar {
        position: fixed;
        top: 12px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 60;
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 6px 10px 6px 12px;
        border-radius: 999px;
        background: rgba(10, 12, 20, 0.78);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.14);
        box-shadow: 0 6px 22px rgba(0, 0, 0, 0.42);
        color: #f4f6fb;
        font: 600 12px/1 "Helvetica Neue", Arial, sans-serif;
        pointer-events: auto;
        user-select: none;
        white-space: nowrap;
      }
      #clay-mp-bar .cmp-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #f5b942;
        box-shadow: 0 0 8px rgba(245, 185, 66, 0.75);
        flex-shrink: 0;
      }
      #clay-mp-bar .cmp-dot.live {
        background: #4ee06a;
        box-shadow: 0 0 8px rgba(78, 224, 106, 0.85);
      }
      #clay-mp-bar .cmp-count {
        color: #f4f6fb;
        letter-spacing: 0.01em;
      }
      #clay-mp-bar .cmp-room {
        padding: 3px 7px;
        border-radius: 999px;
        background: rgba(255, 79, 163, 0.18);
        border: 1px solid rgba(255, 79, 163, 0.4);
        color: #ff99cb;
        font: 700 11px/1 "SF Mono", Menlo, monospace;
      }
      #clay-mp-bar button {
        appearance: none;
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: rgba(255, 255, 255, 0.08);
        color: #f4f6fb;
        padding: 4px 9px;
        border-radius: 999px;
        font: 600 11px/1.1 "Helvetica Neue", Arial, sans-serif;
        cursor: pointer;
        transition: background 0.15s ease, border-color 0.15s ease;
      }
      #clay-mp-bar button:hover {
        background: rgba(53, 230, 255, 0.22);
        border-color: rgba(53, 230, 255, 0.55);
      }
      #clay-mp-bar button.cmp-join {
        background: rgba(53, 230, 255, 0.16);
        border-color: rgba(53, 230, 255, 0.42);
        color: #9bf3ff;
      }
      #clay-mp-toast {
        position: fixed;
        top: 52px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 61;
        padding: 6px 12px;
        border-radius: 999px;
        background: rgba(12, 16, 28, 0.92);
        border: 1px solid rgba(53, 230, 255, 0.45);
        color: #eaf7ff;
        font: 600 12px/1.2 "Helvetica Neue", Arial, sans-serif;
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.2s ease;
      }
      #clay-mp-toast.show { opacity: 1; }
    `,document.head.appendChild(e);let t=document.createElement(`div`);t.id=`clay-mp-bar`,t.setAttribute(`data-clay-mp`,f);let n=document.createElement(`span`);n.className=`cmp-dot`;let r=document.createElement(`span`);r.className=`cmp-count`,r.textContent=`1 online`;let i=document.createElement(`span`);i.className=`cmp-room`,i.textContent=`#${this.room}`;let a=document.createElement(`button`);a.type=`button`,a.textContent=`Invite`,a.addEventListener(`click`,()=>this.copyInvite());let o=document.createElement(`button`);o.type=`button`,o.textContent=`Private`,o.addEventListener(`click`,()=>this.switchToPrivateRoom());let s=document.createElement(`button`);s.type=`button`,s.className=`cmp-join`,s.textContent=`Join friend`,s.addEventListener(`click`,()=>this.joinFriend()),t.append(n,r,i,a,o,s);for(let e of[`mousedown`,`mouseup`,`pointerdown`,`pointerup`,`click`,`wheel`,`keydown`,`keyup`])t.addEventListener(e,e=>e.stopPropagation());let c=document.createElement(`div`);c.id=`clay-mp-toast`,document.body.append(t,c),this.barEl=t,this.dotEl=n,this.countEl=r,this.roomEl=i,this.toastEl=c}showToast(e){this.toastEl&&(this.toastEl.textContent=e,this.toastEl.classList.add(`show`),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toastEl?.classList.remove(`show`),2200))}inviteUrl(){return`https://clay.now/?exp=${p}&room=${encodeURIComponent(this.room)}`}copyInvite(){let e=this.inviteUrl();navigator.clipboard?.writeText&&navigator.clipboard.writeText(e).catch(()=>{}),this.showToast(`Copied invite for #${this.room}`)}switchToPrivateRoom(){this.broadcastBye(),this.disconnect(),this.clearPeers(),this.room=x(),this.roomEl&&(this.roomEl.textContent=`#${this.room}`);try{let e=new URL(window.location.href);e.searchParams.set(`room`,this.room),window.history.replaceState(null,``,e.toString())}catch{}this.connect(),this.copyInvite(),this.showToast(`Private room #${this.room} — invite copied`)}joinFriend(){let e=Array.from(this.peers.values());if(e.length===0){this.showToast(`No friends in room yet — click Invite!`);return}let t=e[this.warpIndex%e.length];if(this.warpIndex++,this.game.systems.has(`vehicles`)&&this.game.vehicles?.playerVehicle&&this.game.vehicles.exitCurrent(),this.game.systems.has(`player`)){let e=t.target.mode===`driving`?4.2:2.2,n=t.curX+Math.cos(t.curH)*e,r=t.curZ-Math.sin(t.curH)*e;this.game.player.teleport({x:n,y:t.curY,z:r},t.curH,!0),this.showToast(`Warped to ${t.handle} (${t.target.mode===`driving`?`cruising`:`on foot`})`)}}connect(){if(this.disconnect(),this.disposed)return;try{this.bc=new BroadcastChannel(`clay-game:${f}:${this.room}`),this.bc.onmessage=e=>this.handleMessage(e.data)}catch{this.bc=null}let e=this.customWs||`wss://clay.now/ws/game/${f}/${encodeURIComponent(this.room)}?mode=owner&uid=${encodeURIComponent(this.uid)}&handle=${encodeURIComponent(this.handle)}`;try{let t=new WebSocket(e);this.ws=t,t.onopen=()=>{this.ws===t&&(this.wsConnected=!0,this.reconnectDelay=2e3,this.syncUi(),this.sendLocalState(!0))},t.onmessage=e=>{try{let t=JSON.parse(typeof e.data==`string`?e.data:``);this.handleMessage(t)}catch{}},t.onerror=()=>{},t.onclose=()=>{this.ws===t&&(this.wsConnected=!1,this.ws=null,this.syncUi(),this.disposed||(this.reconnectTimer=window.setTimeout(()=>this.connect(),this.reconnectDelay),this.reconnectDelay=Math.min(2e4,Math.round(this.reconnectDelay*1.5))))}}catch{this.wsConnected=!1}this.syncUi()}disconnect(){if(this.reconnectTimer!==null&&(window.clearTimeout(this.reconnectTimer),this.reconnectTimer=null),this.ws){let e=this.ws;this.ws=null;try{e.close()}catch{}}if(this.bc){try{this.bc.close()}catch{}this.bc=null}this.wsConnected=!1}broadcastBye(){try{this.bc?.postMessage({t:`bye`,uid:this.uid})}catch{}}handleMessage(e){if(!e||typeof e!=`object`)return;let t=e,n=t.t;if(n===`state`&&typeof t.uid==`string`&&t.uid!==this.uid&&t.state&&typeof t.state==`object`){let e=typeof t.handle==`string`&&t.handle?t.handle:`Vice-${t.uid.slice(-4).toUpperCase()}`;this.upsertPeer(t.uid,e,t.state)}else if(n===`peers`&&Array.isArray(t.peers))for(let e of t.peers){if(!e||typeof e!=`object`)continue;let t=e;if(typeof t.uid!=`string`||t.uid===this.uid)continue;let n=typeof t.handle==`string`&&t.handle?t.handle:`Vice-${t.uid.slice(-4).toUpperCase()}`;t.state&&typeof t.state==`object`&&this.upsertPeer(t.uid,n,t.state)}else(n===`leave`||n===`bye`)&&typeof t.uid==`string`&&this.removePeer(t.uid)}upsertPeer(e,t,n){let r=Number(n.x),i=Number(n.y),a=Number(n.z);if(!Number.isFinite(r)||!Number.isFinite(i)||!Number.isFinite(a))return;let o={x:r,y:i,z:a,h:Number.isFinite(Number(n.h))?Number(n.h):0,spd:Number.isFinite(Number(n.spd))?Number(n.spd):0,mode:n.mode===`driving`?`driving`:`foot`,color:typeof n.color==`number`&&Number.isFinite(n.color)?n.color:v(e),steer:Number.isFinite(Number(n.steer))?Number(n.steer):0,lights:n.lights!==!1},s=this.peers.get(e);if(!s){let n=w(e,t,o);this.peers.set(e,n),this.peersGroup.add(n.root),this.syncUi();return}s.lastSeen=Date.now(),s.target=o,s.handle!==t&&(s.handle=t),s.bodyMat.color.setHex(o.color);let c=`${s.handle}:${o.mode}`;if(s.labelText!==c){s.labelText=c;let e=s.labelSprite.material;e.map?.dispose(),e.map=C(s.handle,o.mode,o.color),e.needsUpdate=!0}}removePeer(e){let t=this.peers.get(e);if(!t)return;this.peersGroup.remove(t.root);let n=t.labelSprite.material;n.map?.dispose(),n.dispose(),this.peers.delete(e),this.syncUi()}clearPeers(){for(let e of Array.from(this.peers.keys()))this.removePeer(e)}readLocalState(){let e=this.game.state,t=this.game.vehicles?.playerVehicle;if(t&&t.position)return{x:+t.position.x.toFixed(2),y:+t.position.y.toFixed(2),z:+t.position.z.toFixed(2),h:+(t.heading??e.playerHeading).toFixed(3),spd:+(t.state?.forwardSpeed??t.state?.speedMs??0).toFixed(2),mode:`driving`,color:typeof t.color==`number`?t.color:v(this.uid),steer:Math.max(-.45,Math.min(.45,(t.hs?.yawRate??0)*.25)),lights:t.state?.lightsOn!==!1};let n=this.game.systems.has(`player`)?this.game.player.velocity:null,r=n?Math.hypot(n.x,n.z):0;return{x:+e.playerPos.x.toFixed(2),y:+e.playerPos.y.toFixed(2),z:+e.playerPos.z.toFixed(2),h:+e.playerHeading.toFixed(3),spd:+r.toFixed(2),mode:`foot`,color:v(this.uid),steer:0,lights:!1}}sendLocalState(e=!1){let t=performance.now();if(!e&&t-this.lastSendMs<h)return;this.lastSendMs=t;let n=this.readLocalState();if(this.ws&&this.ws.readyState===WebSocket.OPEN)try{this.ws.send(JSON.stringify({t:`state`,state:n}))}catch{}if(this.bc)try{this.bc.postMessage({t:`state`,uid:this.uid,handle:this.handle,state:n})}catch{}}syncUi(){let e=1+this.peers.size;if(this.countEl&&(this.countEl.textContent=`${e} online`),this.dotEl){let e=this.wsConnected||this.peers.size>0;this.dotEl.classList.toggle(`live`,e)}this.roomEl&&(this.roomEl.textContent=`#${this.room}`)}update(e){let t=Date.now(),n=performance.now();if(this.sendLocalState(!1),n-this.lastPingMs>=g&&(this.lastPingMs=n,this.ws&&this.ws.readyState===WebSocket.OPEN))try{this.ws.send(JSON.stringify({t:`ping`}))}catch{}let r=Math.min(1,Math.max(.05,e*11)),i=this.game.systems.has(`world`)?this.game.world.night01:.3;for(let[n,a]of this.peers){if(t-a.lastSeen>m){this.removePeer(n);continue}(a.target.x-a.curX)**2+(a.target.z-a.curZ)**2>1600?(a.curX=a.target.x,a.curY=a.target.y,a.curZ=a.target.z,a.curH=a.target.h):(a.curX+=(a.target.x-a.curX)*r,a.curY+=(a.target.y-a.curY)*r,a.curZ+=(a.target.z-a.curZ)*r,a.curH+=S(a.curH,a.target.h)*r),a.root.position.set(a.curX,a.curY,a.curZ),a.root.rotation.y=a.curH;let o=a.target.mode===`driving`;if(a.carGroup.visible=o,a.walkerGroup.visible=!o,a.labelSprite.position.y=o?2.45:2.3,o){a.wheelSpin+=a.target.spd*e/.35;for(let e of a.wheels)e.rotation.x=a.wheelSpin;for(let e of a.frontWheelPivots)e.rotation.y=a.target.steer;let t=a.target.lights||i>.35;for(let e of a.headlightBeams)e.visible=t}else{let t=Math.min(1,Math.abs(a.target.spd)/3.5);a.walkPhase+=e*(4+t*7);let n=Math.sin(a.walkPhase)*.6*t;a.leftLeg.rotation.x=n,a.rightLeg.rotation.x=-n,a.leftArm.rotation.x=-n*.7,a.rightArm.rotation.x=n*.7}}n-this.lastUiSync>500&&(this.lastUiSync=n,this.syncUi())}dispose(){this.disposed=!0,window.removeEventListener(`pagehide`,this.onUnload),window.removeEventListener(`beforeunload`,this.onUnload),this.broadcastBye(),this.disconnect(),this.clearPeers(),this.game.worldRoot.remove(this.peersGroup),this.barEl?.remove(),this.toastEl?.remove()}},E={id:`clay-mp`,priority:850,create:e=>new T(e)};export{E as default};