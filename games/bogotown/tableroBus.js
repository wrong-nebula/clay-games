import{tr as n}from"./idioma.js";const c=`#viajeTM{margin-top:52px;width:max-content;max-width:min(330px,60vw);background:#0e1b20d9;border:1px solid #ffffff33;border-radius:13px;padding:9px 14px 10px 11px;font-size:14px;line-height:1.3}
#viajeTM b{display:flex;align-items:center;gap:8px;font-weight:650;margin-bottom:6px}
#viajeTM i{font-style:normal;background:#d8202c;border-radius:5px;padding:2px 7px;letter-spacing:.02em}
#viajeTM ol{list-style:none;margin:0;padding:0 0 0 5px}
#viajeTM li{position:relative;padding:2px 0 2px 17px;color:#d5dfe1}
#viajeTM li:before{content:'';position:absolute;left:0;top:7px;width:8px;height:8px;border-radius:50%;background:#fff}
#viajeTM li:not(:last-child):after{content:'';position:absolute;left:3px;top:15px;width:2px;height:calc(100% - 8px);background:#d8202c}
#viajeTM li:first-child{color:#fff;font-weight:650}#viajeTM li:first-child:before{background:#ffdd69}
#viajeTM small{display:block;color:#b9c6c9;font-size:12px;padding:3px 0 0 22px}
@media(max-width:710px){#viajeTM{font-size:12px;padding:7px 11px}#viajeTM li:nth-child(2):after,#viajeTM li:nth-child(n+3),#viajeTM small{display:none}}`;export function tableroTM(l){const a=document.createElement("div");let p=null;a.id="viajeTM",a.hidden=!0,l.append(a);const r=document.createElement("style");r.textContent=c,document.head.append(r);const o=(e,t)=>{const i=document.createElement(e);return i.textContent=t,i};return{mostrar(e){if(e===p||(p=e,a.hidden=!e,!e))return;const t=document.createElement("b"),i=document.createElement("ol");e.ruta&&t.append(o("i",e.ruta)),t.append(e.destino);for(const s of e.paradas)i.append(o("li",s));const d=e.faltan-e.paradas.length+(e.en?1:0);a.replaceChildren(t,i),d>0&&a.append(o("small",d===1?n("y 1 parada m\xE1s"):n("y {n} paradas m\xE1s",{n:d})))},titulo:e=>e?e.paradas.length?e.en?e.paradas[0]:n("Pr\xF3xima: {parada}",{parada:e.paradas[0]}):n("\xDAltima parada"):"TransMilenio"}}
