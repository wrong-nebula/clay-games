import{A as e,G as t,Kt as n,Mr as r,Wr as i,ai as a,at as o,d as s,qt as c,tn as l,v as u}from"./three.core-BaU5V-Uv.js";var d=[{body:3718648,accent:0xfef08a,aura:2282478},{body:0xf472b6,accent:0xfde68a,aura:0xe879f9},{body:4906624,accent:0xffffff,aura:3462041},{body:0xfb923c,accent:0xfef9c3,aura:0xfbbf24},{body:0xa78bfa,accent:0xe0f2fe,aura:0xc084fc},{body:0xf87171,accent:0xffedd5,aura:0xfb7185}];function f(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return Math.abs(t)}function p(e,t,n){let r=(t-e+Math.PI)%(Math.PI*2)-Math.PI;return r<-Math.PI&&(r+=Math.PI*2),e+r*n}var m=class{renderer;player;eventBus;onEnsureInLevel;id=`clay-mp`;slug=`kinema`;expId=`kinema`;room=`public`;customWs=``;uid=``;handle=``;peers=new Map;ws=null;bc=null;pingTimer=null;reconnectTimer=null;sendAccum=0;localPortalGlow=0;lastPos=new a;lastPosInit=!1;localSpeed=0;joinIdx=0;unsubs=[];dotEl;countEl;roomEl;labelLayer;toastBox;wrapEl;_proj=new a;constructor(e,t,n,r){this.renderer=e,this.player=t,this.eventBus=n,this.onEnsureInLevel=r;let i=new URLSearchParams(location.search);this.room=(i.get(`room`)||`public`).trim().slice(0,32)||`public`,this.customWs=i.get(`ws`)||``;let a=`clay_mp_uid_v1`,o=`clay_mp_handle_v1`,s=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4),c=[`Hop`,`Kine`,`Portal`,`Bounce`,`Pip`,`Nova`,`Zest`,`Bop`,`Jumper`,`Vibe`],l=()=>c[Math.floor(Math.random()*c.length)]+(10+Math.floor(Math.random()*89));this.uid=i.get(`uid`)||localStorage.getItem(a)||s(),this.handle=i.get(`handle`)||localStorage.getItem(o)||l();try{localStorage.setItem(a,this.uid),localStorage.setItem(o,this.handle)}catch{}this.mountUI(),this.unsubs.push(this.eventBus.on(`portal:warped`,({player:e})=>{e&&(this.localPortalGlow=1,this.send({t:`event`,kind:`portal`}))})),this.connect(),window.addEventListener(`beforeunload`,()=>this.send({t:`bye`}))}mountUI(){let e=document.createElement(`style`);e.textContent=`
      #clay-mp-bar {
        position: fixed;
        top: 12px;
        left: 12px;
        z-index: 2000;
        pointer-events: auto;
        display: inline-flex;
        align-items: center;
        gap: 7px;
        padding: 6px 10px;
        border-radius: 999px;
        background: rgba(14, 24, 44, 0.78);
        border: 1px solid rgba(125, 211, 252, 0.35);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        color: #f0f9ff;
        font: 600 12px/1 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        white-space: nowrap;
        box-shadow: 0 8px 24px rgba(8, 20, 48, 0.36);
        user-select: none;
      }
      #clay-mp-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #f59e0b;
        box-shadow: 0 0 8px #f59e0b;
        flex-shrink: 0;
      }
      #clay-mp-dot.live {
        background: #34d399;
        box-shadow: 0 0 8px #34d399;
      }
      #clay-mp-room {
        padding: 2px 7px;
        border-radius: 999px;
        background: rgba(56, 189, 248, 0.22);
        color: #bae6fd;
        font-weight: 700;
        font-size: 11px;
        max-width: 92px;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .clay-mp-btn {
        appearance: none;
        border: 1px solid rgba(255, 255, 255, 0.2);
        background: rgba(255, 255, 255, 0.1);
        color: #ffffff;
        border-radius: 999px;
        padding: 4px 9px;
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
        transition: background 120ms ease;
      }
      .clay-mp-btn:hover {
        background: rgba(56, 189, 248, 0.36);
      }
      #clay-kinema-labels {
        position: fixed;
        inset: 0;
        pointer-events: none;
        z-index: 15;
        overflow: hidden;
      }
      .clay-kinema-tag {
        position: absolute;
        left: 0;
        top: 0;
        transform: translate(-50%, -100%);
        padding: 3px 8px;
        border-radius: 999px;
        background: rgba(12, 22, 42, 0.78);
        border: 1px solid rgba(125, 211, 252, 0.45);
        color: #f8fafc;
        font: 700 11px/1.2 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        white-space: nowrap;
        display: none;
      }
      #clay-mp-toasts {
        position: fixed;
        top: 52px;
        left: 12px;
        z-index: 2010;
        display: flex;
        flex-direction: column;
        gap: 6px;
        pointer-events: none;
      }
      .clay-mp-toast {
        background: rgba(14, 24, 44, 0.9);
        border: 1px solid rgba(125, 211, 252, 0.4);
        color: #f0f9ff;
        padding: 7px 12px;
        border-radius: 10px;
        font: 600 12px/1.3 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        box-shadow: 0 8px 22px rgba(0, 0, 0, 0.35);
      }
    `,document.head.appendChild(e),this.labelLayer=document.createElement(`div`),this.labelLayer.id=`clay-kinema-labels`,document.body.appendChild(this.labelLayer),this.wrapEl=document.createElement(`div`),this.wrapEl.id=`clay-mp-bar`,this.wrapEl.dataset.clayMp=this.slug,this.wrapEl.innerHTML=`
      <span id="clay-mp-dot"></span>
      <span id="clay-mp-count">1 explorer</span>
      <span id="clay-mp-room">#${this.room}</span>
      <button class="clay-mp-btn" id="clay-btn-join" type="button">Join friend</button>
      <button class="clay-mp-btn" id="clay-btn-invite" type="button">Invite</button>
      <button class="clay-mp-btn" id="clay-btn-private" type="button">Private</button>
    `,document.body.appendChild(this.wrapEl),this.toastBox=document.createElement(`div`),this.toastBox.id=`clay-mp-toasts`,document.body.appendChild(this.toastBox);let t=e=>e.stopPropagation();for(let e of[`pointerdown`,`pointerup`,`mousedown`,`mouseup`,`click`,`touchstart`,`keydown`,`keyup`])this.wrapEl.addEventListener(e,t);this.dotEl=this.wrapEl.querySelector(`#clay-mp-dot`),this.countEl=this.wrapEl.querySelector(`#clay-mp-count`),this.roomEl=this.wrapEl.querySelector(`#clay-mp-room`),this.wrapEl.querySelector(`#clay-btn-join`).addEventListener(`click`,()=>this.joinFriend()),this.wrapEl.querySelector(`#clay-btn-invite`).addEventListener(`click`,()=>void this.copyInvite(`Invite link copied`)),this.wrapEl.querySelector(`#clay-btn-private`).addEventListener(`click`,()=>{let e=`warp-`+Math.random().toString(36).slice(2,6);this.switchRoom(e),this.copyInvite(`Private room copied`)})}showToast(e){let t=document.createElement(`div`);t.className=`clay-mp-toast`,t.textContent=e,this.toastBox.appendChild(t),setTimeout(()=>{t.style.transition=`opacity 240ms ease`,t.style.opacity=`0`,setTimeout(()=>t.remove(),260)},2800)}inviteUrl(){if(location.hostname.endsWith(`clay.now`)||location.hostname.endsWith(`github.io`))return`https://clay.now/?exp=${encodeURIComponent(this.expId)}&room=${encodeURIComponent(this.room)}`;let e=new URL(location.href);return e.searchParams.set(`room`,this.room),e.toString()}async copyInvite(e=`Invite copied`){try{await navigator.clipboard.writeText(this.inviteUrl()),this.showToast(`${e}: #${this.room}`)}catch{this.showToast(`Room #${this.room} ready`)}}createCoopAvatar(t,a){let p=d[f(t)%d.length],m=new l({color:p.body,roughness:.35,metalness:.15}),h=new l({color:p.accent,roughness:.25,metalness:.3}),g=new l({color:1976635,roughness:.45,metalness:.2}),_=new c({color:0xe0f2fe}),v=new o,y=new o;v.add(y);let b=new n(new u(.26,.34,6,12),m);b.position.y=.88,b.castShadow=!0,y.add(b);let x=new n(new s(.32,.34,.16),g);x.position.set(0,.9,-.24),y.add(x);let S=new n(new r(.24,14,12),m);S.position.set(0,1.38,0),S.castShadow=!0,y.add(S);let C=new n(new s(.34,.14,.12),g);C.position.set(0,1.4,.18),y.add(C);for(let e of[-.08,.08]){let t=new n(new r(.036,8,8),_);t.position.set(e,1.4,.24),y.add(t)}let w=new n(new e(.015,.015,.18,6),h);w.position.set(0,1.68,0),y.add(w);let T=new n(new r(.055,8,8),new c({color:p.aura}));T.position.set(0,1.78,0),y.add(T);let E=new u(.075,.26,4,8),D=new n(E,h);D.position.set(-.34,.9,0),y.add(D);let O=new n(E,h);O.position.set(.34,.9,0),y.add(O);let k=new u(.085,.28,4,8),A=new n(k,g);A.position.set(-.14,.34,0),y.add(A);let j=new n(k,g);j.position.set(.14,.34,0),y.add(j);let M=new n(new i(.62,.045,8,28),new c({color:p.aura,transparent:!0,opacity:.45}));M.rotation.x=Math.PI/2,M.position.y=.08,v.add(M);let N=new n(new r(.95,16,12),new c({color:p.aura,transparent:!0,opacity:.08,depthWrite:!1}));N.position.y=.95,v.add(N);let P=document.createElement(`div`);return P.className=`clay-kinema-tag`,P.textContent=a,this.labelLayer.appendChild(P),{root:v,bodyGroup:y,leftArm:D,rightArm:O,leftLeg:A,rightLeg:j,auraRing:M,auraShell:N,labelEl:P}}getLocalState(){let e=this.player.mesh.position;return{x:e.x,y:e.y,z:e.z,yaw:this.player.mesh.rotation.y,speed:this.localSpeed,vy:this.player.verticalVelocity,grounded:this.player.isGrounded,portalGlow:this.localPortalGlow}}updateCount(){let e=this.peers.size+1;this.countEl.textContent=e===1?`1 explorer`:`${e} explorers`}removePeer(e){let t=this.peers.get(e);t&&(this.renderer.scene.remove(t.avatar.root),t.avatar.labelEl.remove(),this.peers.delete(e),this.updateCount())}upsertPeer(e,t,n){if(!e||e===this.uid)return;let r=Date.now(),i={x:typeof n.x==`number`?n.x:0,y:typeof n.y==`number`?n.y:1,z:typeof n.z==`number`?n.z:0,yaw:typeof n.yaw==`number`?n.yaw:0,speed:typeof n.speed==`number`?n.speed:0,vy:typeof n.vy==`number`?n.vy:0,grounded:n.grounded!==!1,portalGlow:typeof n.portalGlow==`number`?n.portalGlow:0},o=this.peers.get(e);if(o)(o.targetPos.distanceTo(new a(i.x,i.y,i.z))>5||i.portalGlow>.35)&&(o.portalFlash=1),o.handle=t||o.handle,o.state=i,o.targetPos.set(i.x,i.y,i.z),o.seenAt=r;else{let n=t||`Explorer`,o=this.createCoopAvatar(e,n),s=new a(i.x,i.y,i.z);o.root.position.copy(s),o.root.rotation.y=i.yaw,this.renderer.scene.add(o.root),this.peers.set(e,{uid:e,handle:n,state:i,curPos:s.clone(),targetPos:s,curYaw:i.yaw,walkPhase:0,portalFlash:.85,seenAt:r,avatar:o}),this.updateCount()}}handleIncoming(e){if(e&&typeof e==`object`){if(e.t===`peers`&&Array.isArray(e.peers))for(let t of e.peers)t&&t.uid&&t.uid!==this.uid&&this.upsertPeer(t.uid,t.handle,t.state||{});else if(e.t===`state`&&e.uid&&e.uid!==this.uid)this.upsertPeer(e.uid,e.handle,e.state||{});else if(e.t===`event`&&e.uid&&e.uid!==this.uid){let t=this.peers.get(e.uid);t&&e.kind===`portal`&&(t.portalFlash=1,this.showToast(`🌀 ${t.handle} warped through a portal!`))}else(e.t===`leave`||e.t===`bye`)&&e.uid&&this.removePeer(e.uid)}}send(e){let t={...e,uid:this.uid,handle:this.handle};if(this.ws&&this.ws.readyState===WebSocket.OPEN)try{this.ws.send(JSON.stringify(t))}catch{}if(this.bc)try{this.bc.postMessage(t)}catch{}}connect(){if(this.reconnectTimer!==null&&(clearTimeout(this.reconnectTimer),this.reconnectTimer=null),this.pingTimer!==null&&(clearInterval(this.pingTimer),this.pingTimer=null),this.ws){try{this.ws.close()}catch{}this.ws=null}if(this.bc){try{this.bc.close()}catch{}this.bc=null}this.dotEl.classList.remove(`live`),this.roomEl.textContent=`#`+this.room;try{this.bc=new BroadcastChannel(`clay-game:${this.slug}:${this.room}`),this.bc.onmessage=e=>this.handleIncoming(e.data)}catch{}let e=this.customWs||`wss://clay.now/ws/game/${this.slug}/${encodeURIComponent(this.room)}?mode=owner&uid=${encodeURIComponent(this.uid)}&handle=${encodeURIComponent(this.handle)}`;try{let t=new WebSocket(e);this.ws=t,t.onopen=()=>{this.ws===t&&(this.dotEl.classList.add(`live`),this.send({t:`state`,state:this.getLocalState()}),this.pingTimer=window.setInterval(()=>{if(this.ws&&this.ws.readyState===WebSocket.OPEN)try{this.ws.send(JSON.stringify({t:`ping`}))}catch{}},2e4))},t.onmessage=e=>{try{this.handleIncoming(JSON.parse(e.data))}catch{}},t.onclose=()=>{this.ws===t&&(this.dotEl.classList.remove(`live`),this.pingTimer!==null&&(clearInterval(this.pingTimer),this.pingTimer=null),this.reconnectTimer=window.setTimeout(()=>this.connect(),4500))},t.onerror=()=>{}}catch{}}switchRoom(e){this.send({t:`bye`});for(let e of Array.from(this.peers.keys()))this.removePeer(e);this.room=e;try{let e=new URL(location.href);e.searchParams.set(`room`,this.room),history.replaceState(null,``,e.toString())}catch{}this.connect()}joinFriend(){let e=Array.from(this.peers.values());if(!e.length){this.showToast(`No friends in #${this.room} yet — tap Invite!`);return}this.onEnsureInLevel?.();let n=e[this.joinIdx%e.length];this.joinIdx++;let r=n.curYaw+Math.PI*.5,i=new a(n.curPos.x+Math.cos(r)*2.1,n.curPos.y+1.1,n.curPos.z+Math.sin(r)*2.1);this.player.spawn({position:i,rotation:new t(0,n.curYaw,0)}),this.localPortalGlow=1,this.send({t:`event`,kind:`portal`}),this.showToast(`🌀 Warped beside ${n.handle}`)}setupLevel(){for(let e of this.peers.values())e.avatar.root.parent||this.renderer.scene.add(e.avatar.root)}setupStation(){this.setupLevel()}setupCustomLevel(){this.setupLevel()}update(e){let t=Date.now(),n=this.player.mesh.position;if(this.lastPosInit&&e>1e-4){let t=n.x-this.lastPos.x,r=n.z-this.lastPos.z;this.localSpeed=Math.hypot(t,r)/e}this.lastPos.copy(n),this.lastPosInit=!0,this.localPortalGlow=Math.max(0,this.localPortalGlow-e*1.4),this.sendAccum+=e,this.sendAccum>=.072&&(this.sendAccum=0,this.send({t:`state`,state:this.getLocalState()}));let r=Math.min(1,e*12),i=t*.001,a=this.renderer.camera;for(let[n,o]of this.peers){if(t-o.seenAt>18e3){this.removePeer(n);continue}o.avatar.root.parent||this.renderer.scene.add(o.avatar.root),o.curPos.distanceToSquared(o.targetPos)>100?o.curPos.copy(o.targetPos):o.curPos.lerp(o.targetPos,r),o.curYaw=p(o.curYaw,o.state.yaw,r),o.portalFlash=Math.max(0,o.portalFlash-e*1.25);let s=o.avatar;s.root.position.copy(o.curPos),s.root.rotation.y=o.curYaw;let c=Math.min(1,o.state.speed/6.5);if(o.walkPhase+=e*(3.5+c*9.5),!o.state.grounded)s.bodyGroup.position.y=.08,s.bodyGroup.scale.set(.95,1.07,.95),s.leftArm.rotation.x=-.9,s.rightArm.rotation.x=-.9,s.leftLeg.rotation.x=.45,s.rightLeg.rotation.x=-.3;else if(c>.08){let e=Math.sin(o.walkPhase)*.65*c;s.bodyGroup.position.y=Math.abs(Math.sin(o.walkPhase))*.11*c,s.bodyGroup.scale.set(1,1,1),s.leftLeg.rotation.x=e,s.rightLeg.rotation.x=-e,s.leftArm.rotation.x=-e*.85,s.rightArm.rotation.x=e*.85}else s.bodyGroup.position.y=Math.sin(i*2.6)*.03,s.bodyGroup.scale.set(1,1,1),s.leftLeg.rotation.x*=.85,s.rightLeg.rotation.x*=.85,s.leftArm.rotation.x*=.85,s.rightArm.rotation.x*=.85;let l=Math.max(o.portalFlash,o.state.portalGlow||0),u=1+l*.65+Math.sin(i*3.5)*.05;s.auraRing.scale.set(u,u,1),s.auraRing.rotation.z=i*(1.2+l*5),s.auraRing.material.opacity=.35+l*.6;let d=1+l*.45;s.auraShell.scale.set(d,d,d),s.auraShell.material.opacity=.07+l*.32,this._proj.set(o.curPos.x,o.curPos.y+2.05,o.curPos.z).project(a);let f=a.position.distanceTo(o.curPos);if(this._proj.z>-1&&this._proj.z<1&&f<120){let e=(this._proj.x*.5+.5)*innerWidth,t=(-this._proj.y*.5+.5)*innerHeight,n=l>.2?`🌀 `:o.state.grounded?``:`⬆ `;s.labelEl.textContent=`${n}${o.handle}`,s.labelEl.style.display=`block`,s.labelEl.style.left=`${e.toFixed(1)}px`,s.labelEl.style.top=`${t.toFixed(1)}px`}else s.labelEl.style.display=`none`}}dispose(){this.send({t:`bye`});for(let e of this.unsubs)e();this.unsubs=[];for(let e of Array.from(this.peers.keys()))this.removePeer(e);if(this.pingTimer!==null&&clearInterval(this.pingTimer),this.reconnectTimer!==null&&clearTimeout(this.reconnectTimer),this.ws)try{this.ws.close()}catch{}if(this.bc)try{this.bc.close()}catch{}this.wrapEl.remove(),this.labelLayer.remove(),this.toastBox.remove()}};export{m as ClayKinemaMpSystem};