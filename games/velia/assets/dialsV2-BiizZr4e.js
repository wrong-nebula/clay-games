var e=Object.freeze([{id:`irons`,label:`In irons`,from:0,to:40},{id:`close`,label:`Close-hauled`,from:40,to:55},{id:`closeReach`,label:`Close reach`,from:55,to:80},{id:`beam`,label:`Beam reach`,from:80,to:100},{id:`broad`,label:`Broad reach`,from:100,to:150},{id:`run`,label:`Running`,from:150,to:180}]),t=Object.fromEntries(e.map(e=>[e.id,e])),n=e=>t[e]?.label??``;function r(n,r=null,i=3){let a=Math.min(180,Math.abs(n)),o=r&&t[r];if(o&&a>=o.from-i&&a<=o.to+i)return o.id;for(let t of e)if(a<t.to)return t.id;return`run`}var i=Object.freeze({offKn:.5,onKn:.6}),a=(e,t=!1)=>t?e>=i.offKn:e>=i.onKn,o=Object.freeze({k:.8,dim:.45,lift:12,gap:12}),s=`
:root.lk-dm{--lk-dmd:round(calc(var(--lk-d) * ${o.k}),1px)}
:root.lk-dm[data-lk-view=helm]{--lk-dm:1}
:root.lk-dm.lk-dm:not(.lk-flat){--lk-edge-foot:calc(var(--lk-by) + ${o.lift}px + var(--lk-dmd) + ${o.gap}px)}
:root.lk-dm.lk-dm:not(.lk-flat):not(.lk-flat) .lk-chart .small{left:calc(var(--lk-dm-cx,calc(var(--lk-mx) + var(--lk-sal,0px) + var(--lk-dmd) / 2)) - var(--lk-dmd) / 2);bottom:calc(var(--lk-by) + ${o.lift}px);top:auto;right:auto;width:var(--lk-dmd);height:var(--lk-dmd);transform:none;
  box-shadow:0 0 0 3px #2A2E34,0 0 0 4.5px #9AA1A8,0 10px 20px rgb(0 0 0 / .4)}
:root.lk-dm.lk-dm:not(.lk-flat):not(.lk-flat) .lk-cv{--d:var(--lk-dmd);left:calc(var(--lk-dm-wx,calc(100vw - var(--lk-mx) - var(--lk-sar,0px) - var(--lk-dmd) / 2)) - var(--lk-dmd) / 2);bottom:calc(var(--lk-by) + ${o.lift}px);top:auto;right:auto;transform:none;
  box-shadow:0 0 0 3.5px #2A2E34,0 0 0 5px #9AA1A8,0 10px 20px rgb(0 0 0 / .4)}
:root.lk-dm :is(.lk-cv,.lk-chart .small){visibility:visible!important;opacity:1!important;transition:opacity var(--lk-calm-fade,.6s) ease}
/* Calm's dash rule hides the chart's whole layer (calmHud.js DASH): the module keeps it (the enlarged chart's own pane is not affected) */
html.lk-dm.lk-dm.lk-dm:is(.lk-calm-dash,.lk-puck-chart):not(.lk-dm-off):not(.v2-rg-hub):not(.lk-bino-up) .lk-chart{opacity:1!important;visibility:visible!important}
:root.lk-dm.lk-dm-dim :is(.lk-cv,.lk-chart .small){opacity:${o.dim}!important}
:root.lk-dm.lk-dm-off :is(.lk-cv,.lk-chart .small){opacity:0!important;visibility:hidden!important;pointer-events:none!important}
/* the pages and moments that clear the screen keep doing so: Regatta's hub, the binoculars, the
   home card over the live lake (their own rules hid .lk-cv and .lk-chart; the modules' visible rule above would outrank them) */
:root.lk-dm.lk-dm.lk-dm:is(.v2-rg-hub,.lk-bino-up) :is(.lk-cv,.lk-chart .small),
:root.lk-dm:has(#lk-load[data-reel-end=live][data-state=home]) :is(.lk-cv,.lk-chart .small){opacity:0!important;visibility:hidden!important;pointer-events:none!important}
:root.lk-dm button.lk-puck{display:none!important}

:root.lk-dm:not(.lk-flat):not(.lk-dm-off) .lk-cv .dial{pointer-events:auto;cursor:pointer}
:root.lk-dm:not(.lk-flat):not(.lk-dm-off) .lk-chart .small{cursor:pointer}
/* a phone's compact wind dial (flat.js): the readings as before; the point of sail and the sector ring only once a tap enlarges it */
:root.lk-dm.lk-flat:not(.lk-fl-wup) .lk-cv :is(.rw.pos,.sect){display:none}
:root.lk-dm.lk-flat:not(.lk-fl-wup) .lk-cv.pos .inr{bottom:12%}
/* the enlarged wind dial covers the "⋯" button under it: the button steps out while the dial is up (a second tap on the dial brings it back) */
:root.lk-dm.lk-flat.lk-fl-wup .lk-flat .b.more{opacity:0!important;pointer-events:none!important}
`;function c({inMode:e=!0,preset:t=`calm`,dash:n=!0,played:r=!1}={}){let i=!e||t===`clear`||r;return{off:i,dim:!i&&(t===`calm`||t===`auto`)&&!n}}function l({calm:e=null,inMode:t=()=>!0,played:n=()=>!1,open:r=null,doc:i=document}={}){if(!i.getElementById(`lk-dm-css`)){let e=i.createElement(`style`);e.id=`lk-dm-css`,e.textContent=s,i.head.appendChild(e)}let a=i.documentElement;a.classList.add(`lk-dm`);let o={off:!1,dim:!1},l=()=>!a.classList.contains(`lk-flat`)&&!o.off,u=!1,d=e=>{if(!r||!l()||e.button>0)return;let t=e.target;t?.closest?.(`.lk-chart .small`)&&!t.closest(`button`)?(e.stopPropagation(),e.preventDefault(),r.chart?.()):u=!!t?.closest?.(`.lk-cv .dial`)&&!t.closest(`.hit`)},f=e=>{r&&u&&l()&&e.target?.closest?.(`.lk-cv .dial`)&&!e.target.closest(`.hit`)&&r.log?.(),u=!1};return i.defaultView?.addEventListener(`pointerdown`,d,{capture:!0}),i.defaultView?.addEventListener(`click`,f,{capture:!0}),{update(){let r=e?.view??{},i=c({inMode:!!t(),preset:e?.mode??`calm`,dash:r.dash!==!1,played:!!n()});i.off!==o.off&&a.classList.toggle(`lk-dm-off`,i.off),i.dim!==o.dim&&a.classList.toggle(`lk-dm-dim`,i.dim),o=i},get state(){return{...o}},dispose(){a.classList.remove(`lk-dm`,`lk-dm-off`,`lk-dm-dim`),i.defaultView?.removeEventListener(`pointerdown`,d,{capture:!0}),i.defaultView?.removeEventListener(`click`,f,{capture:!0})}}}var u=Math.PI/180,d=Object.freeze({boatK:1,liftPx:26,overHeelDeg:20,luffFill:.5,stallAt:.6,hereM:200,poiShort:Object.freeze({mark:`Mark`,anchorage:`Anch`,race:`Mark`,birthplace:`Harbour`}),poiKinds:Object.freeze({mark:`Mark`,birthplace:`Harbour`,anchorage:`Anchorage`,race:`Next mark`}),shoreReachM:240,shoreStepM:30,shoreDepthM:2.2});function f(e,t=`main`){if(!e)return{state:`draw`};let n=t===`jib`?e.jibFill??1:e.mainFill??1,r=t===`jib`?e.jibStall??0:e.mainStall??0,i=Math.abs(e.apparentWind?.angle??0);return n<d.luffFill?{state:`luff`}:r>d.stallAt&&i<80*u?{state:`stall`}:{state:`draw`}}var p=e=>Math.abs(e)>d.overHeelDeg;function m(e,t=[]){if(!e||!t.length)return null;let n=t.find(e=>e.kind===`mark`||e.kind===`race`)??null,r=1/0;if(!n)for(let i of t){let t=Math.hypot(i.x-e.x,i.z-e.z);t>=d.hereM&&t<r&&(r=t,n=i)}if(!n)return null;let i=n.x-e.x,a=n.z-e.z;return{...n,dM:Math.hypot(i,a),brgDeg:(Math.atan2(i,-a)/u%360+360)%360}}var h=e=>{let t=e/1852;return t<1?t.toFixed(2):t.toFixed(1)},g=`
:root.lk-dm.lk-dv2:not(.lk-flat):not(.lk-flat):not(.lk-flat){--lk-dmw:round(calc(var(--lk-d) * ${d.boatK}),1px);--lk-edge-foot:calc(var(--lk-by) + ${d.liftPx}px + var(--lk-dmw) + ${o.gap}px)}
:root.lk-dm.lk-dv2:not(.lk-flat):not(.lk-flat):not(.lk-flat) .lk-chart .small{width:var(--lk-dmw);height:var(--lk-dmw);left:calc(var(--lk-dm-cx,calc(var(--lk-mx) + var(--lk-sal,0px) + var(--lk-dmw) / 2)) - var(--lk-dmw) / 2);bottom:calc(var(--lk-by) + ${d.liftPx}px)}
:root.lk-dv2 .lk-chart .small .poi i{text-transform:none;letter-spacing:.02em}
:root.lk-dv2 .lk-chart .small .cogr[hidden]{display:none}
:root.lk-dm.lk-dv2:not(.lk-flat):not(.lk-flat):not(.lk-flat) .lk-cv{--d:var(--lk-dmw);left:calc(var(--lk-dm-wx,calc(100vw - var(--lk-mx) - var(--lk-sar,0px) - var(--lk-dmw) / 2)) - var(--lk-dmw) / 2);bottom:calc(var(--lk-by) + ${d.liftPx}px)}
:root.lk-dm.lk-dv2.lk-flat:not(.lk-fl-wup) .lk-cv.coach :is(.cg,.rw.c1,.rw.c3){display:none}
/* a phone's enlarged Coach is still small: the point of sail; windward, leeward and PRO's layer stay off */
:root.lk-dm.lk-dv2.lk-flat .lk-cv.coach :is(.cg .ww,.cg .lw,.cg .aw,.lk-bz,.rw.c1 .tw){display:none}
/* PRO's bezel (src/ui/proBezel.js, 20 px round each face) grows outward: the face never moves; at the screen's side its outer lip may
   be cut by a few px (no numeral stands there). The chart's pane lets its ring out and clips its own canvas round; the perf panel
   beside the Coach steps clear of the ring */
:root.lk-dm.lk-dv2:not(.lk-flat) .lk-chart .small.pro{overflow:visible}
:root.lk-dm.lk-dv2:not(.lk-flat) .lk-chart .small.pro canvas{clip-path:circle(50%)}
:root.lk-flat .lk-bz{display:none}
/* the Coach's face (round 3): the boat the hero; SPEED (label over number) at the lower left beside the stern, WIND at the lower
   right, on a navy halo, no scrim band; the point of sail one small word at the foot (PRO drops it); windward and leeward by the rim */
:root.lk-dm.lk-dv2:not(.lk-flat) .lk-cv.coach .dial::after{display:none}
:root.lk-dm.lk-dv2:not(.lk-flat) .lk-cv.coach .inr{top:0;bottom:0;display:block}
:root.lk-dm.lk-dv2:not(.lk-flat) .lk-cv.coach .rw{position:absolute;line-height:1;text-shadow:0 0 3px rgb(var(--lk-brand-navy) / .95),0 0 7px rgb(var(--lk-brand-navy) / .8)}
:root.lk-dm.lk-dv2:not(.lk-flat) .lk-cv.coach :is(.rw.c2,.rw.c3){top:61%;display:grid;grid-template-columns:auto auto;align-items:baseline;column-gap:.12em;row-gap:.08em}
:root.lk-dm.lk-dv2:not(.lk-flat) .lk-cv.coach :is(.rw.c2,.rw.c3) i{grid-column:1 / -1;font-size:var(--lk-fs-caption);letter-spacing:.06em;color:rgb(var(--lk-cream) / .82)}
:root.lk-dm.lk-dv2:not(.lk-flat) .lk-cv.coach .rw.c2{left:12%;justify-items:start}
:root.lk-dm.lk-dv2:not(.lk-flat) .lk-cv.coach .rw.c3{right:12%;justify-items:end}
:root.lk-dm.lk-dv2:not(.lk-flat) .lk-cv.coach .rw.c3 i{text-align:right}
:root.lk-dm.lk-dv2:not(.lk-flat) .lk-cv.coach .rw.c2 b{font-size:var(--lk-fs-num)}
:root.lk-dm.lk-dv2:not(.lk-flat) .lk-cv.coach .rw.c1{left:0;right:0;bottom:7%;display:flex;justify-content:center}
:root.lk-dm.lk-dv2:not(.lk-flat) .lk-cv.coach .rw.c1 b{font-size:var(--lk-fs-caption)}
:root.lk-dm.lk-dv2.lk-flat .lk-chart .small :is(.poi,.cogr){display:none}
/* the glance (ui/chart/chartGlance.js): lighter, shorter scrims inside the compass band (the amber N stays bright) so the map shows; the place line in the foot, over a small depth or
   mark row; a phone's compact dial keeps the map, north and the boat (its place line would be under 8 px) */
.lk-chart.glance .small .sc.t{top:10%;height:22%;background:linear-gradient(rgb(var(--lk-brand-navy) / .82) 0 45%,transparent)}
.lk-chart.glance .small .sc.b{bottom:10%;height:30%;background:linear-gradient(0deg,rgb(var(--lk-brand-navy) / .82) 0 55%,transparent)}
.lk-chart.glance .small .inr.t{top:9%}
.lk-chart.glance .small .inr.b{bottom:10%;gap:.18em}
.lk-chart.glance .small .rw.pl b{font-size:var(--lk-fs-label);font-weight:var(--lk-semibold,600);color:var(--lk-ink);letter-spacing:.01em}
.lk-chart.glance .small .rw.s b{font-size:var(--lk-fs-caption)}
.lk-chart.glance .small .rw[hidden]{display:none}
:root.lk-flat .lk-chart.glance .small .rw.pl{display:none}
:root.lk-flat .lk-chart.glance .small .inr.t{top:15%}
`;function _(e=globalThis.document){if(!e.getElementById(`lk-dv2-css`)){let t=e.createElement(`style`);t.id=`lk-dv2-css`,t.textContent=g,e.head.appendChild(t)}return e.documentElement.classList.add(`lk-dv2`),{dispose(){e.getElementById(`lk-dv2-css`)?.remove(),e.documentElement.classList.remove(`lk-dv2`)}}}function v(e,t,n,{n:r=24,reach:i=d.shoreReachM,step:a=d.shoreStepM,depth:o=d.shoreDepthM}={}){let s=[];for(let c=0;c<r;c++){let l=c*2*Math.PI/r,u=Math.sin(l),d=-Math.cos(l),f=0;for(let r=a;r<=i;r+=a)if(e(t+u*r,n+d*r)>-o){f=r;break}s.push(f)}return s}function y(e,t=!1){if(!e)return null;if(e.leg)return{...e,name:``,label:`Leg ${e.leg}`,dText:h(e.dM),bText:` ${String(Math.round(e.brgDeg)%360).padStart(3,`0`)}°T`};let n=e.kind===`birthplace`&&e.name&&e.name.length<=14,r=n?e.name:d.poiKinds[e.kind];return{...e,name:n?``:e.name,label:t&&!n?d.poiShort[e.kind]??r:r,dText:h(e.dM),bText:t?` ${String(Math.round(e.brgDeg)%360).padStart(3,`0`)}°`:``}}export{y as a,l as c,r as d,a as f,m as i,e as l,p as n,v as o,_ as r,f as s,d as t,n as u};