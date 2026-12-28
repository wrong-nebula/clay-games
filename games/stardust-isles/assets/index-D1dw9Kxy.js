(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Hc="186",rp=0,kh=1,op=2,Oa=1,lp=2,za=3,Ss=0,Si=1,ai=2,si=0,ka=1,Ze=2,Bh=3,Hh=4,Od=5,mn=100,cp=101,hp=102,up=103,dp=104,Na=200,fp=201,pp=202,mp=203,kd=204,Bd=205,Xl=206,gp=207,ql=208,xp=209,vp=210,yp=211,_p=212,Mp=213,bp=214,Yl=0,Kl=1,Zl=2,Za=3,Jl=4,jl=5,Ql=6,$l=7,Hd=0,Sp=1,wp=2,vn=0,Gc=1,Vc=2,Wc=3,Po=4,Xc=5,qc=6,Yc=7,Gd=300,ws=301,ra=302,Vo=303,Wo=304,Lo=306,Es=1e3,Dn=1001,tc=1002,Ve=1003,Ep=1004,ur=1005,li=1006,Xo=1007,_s=1008,Ei=1009,Vd=1010,Wd=1011,Ja=1012,Kc=1013,_n=1014,an=1015,Qe=1016,Zc=1017,Jc=1018,oa=1020,Xd=35902,qd=35899,Yd=1021,Kd=1022,Ki=1023,Un=1026,ss=1027,jc=1028,Qc=1029,Ts=1030,$c=1031,th=1033,so=33776,ao=33777,ro=33778,oo=33779,ec=35840,ic=35841,nc=35842,sc=35843,ac=36196,rc=37492,oc=37496,lc=37488,cc=37489,fo=37490,hc=37491,uc=37808,dc=37809,fc=37810,pc=37811,mc=37812,gc=37813,xc=37814,vc=37815,yc=37816,_c=37817,Mc=37818,bc=37819,Sc=37820,wc=37821,Ec=36492,Tc=36494,Ac=36495,Cc=36283,Rc=36284,po=36285,Pc=36286,Tp=3200,mo=0,Ap=1,$n="",Vi="srgb",go="srgb-linear",xo="linear",_e="srgb",qo=7680,Cp=519,Rp=512,Pp=513,Lp=514,eh=515,Dp=516,Ip=517,ih=518,zp=519,Zd=35044,Gh="300 es",xn=2e3,ja=2001;function Np(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function vo(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function Up(){const a=vo("canvas");return a.style.display="block",a}const Vh={};function yo(...a){const t="THREE."+a.shift();console.log(t,...a)}function Jd(a){const t=a[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=a[1];e&&e.isStackTrace?a[0]+=" "+e.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function Zt(...a){a=Jd(a);const t="THREE."+a.shift();{const e=a[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...a)}}function fe(...a){a=Jd(a);const t="THREE."+a.shift();{const e=a[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...a)}}function na(...a){const t=a.join(" ");t in Vh||(Vh[t]=!0,Zt(...a))}function Fp(a,t,e){return new Promise(function(i,n){function s(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:n();break;case a.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}const Op={[Yl]:Kl,[Zl]:Ql,[Jl]:$l,[Za]:jl,[Kl]:Yl,[Ql]:Zl,[$l]:Jl,[jl]:Za};class Rs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,r=n.length;s<r;s++)n[s].call(this,t);t.target=null}}}const ui=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Wh=1234567;const Ba=Math.PI/180,Qa=180/Math.PI;function yn(){const a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ui[a&255]+ui[a>>8&255]+ui[a>>16&255]+ui[a>>24&255]+"-"+ui[t&255]+ui[t>>8&255]+"-"+ui[t>>16&15|64]+ui[t>>24&255]+"-"+ui[e&63|128]+ui[e>>8&255]+"-"+ui[e>>16&255]+ui[e>>24&255]+ui[i&255]+ui[i>>8&255]+ui[i>>16&255]+ui[i>>24&255]).toLowerCase()}function le(a,t,e){return Math.max(t,Math.min(e,a))}function nh(a,t){return(a%t+t)%t}function kp(a,t,e,i,n){return i+(a-t)*(n-i)/(e-t)}function Bp(a,t,e){return a!==t?(e-a)/(t-a):0}function Ha(a,t,e){return(1-e)*a+e*t}function Hp(a,t,e,i){return Ha(a,t,1-Math.exp(-e*i))}function Gp(a,t=1){return t-Math.abs(nh(a,t*2)-t)}function Vp(a,t,e){return a<=t?0:a>=e?1:(a=(a-t)/(e-t),a*a*(3-2*a))}function Wp(a,t,e){return a<=t?0:a>=e?1:(a=(a-t)/(e-t),a*a*a*(a*(a*6-15)+10))}function Xp(a,t){return a+Math.floor(Math.random()*(t-a+1))}function qp(a,t){return a+Math.random()*(t-a)}function Yp(a){return a*(.5-Math.random())}function Kp(a){a!==void 0&&(Wh=a);let t=Wh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Zp(a){return a*Ba}function Jp(a){return a*Qa}function jp(a){return a>0&&Number.isInteger(a)&&2**Math.round(Math.log2(a))===a}function Qp(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))}function $p(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))}function t0(a,t,e,i,n){const s=Math.cos,r=Math.sin,o=s(e/2),l=r(e/2),h=s((t+i)/2),c=r((t+i)/2),u=s((t-i)/2),d=r((t-i)/2),p=s((i-t)/2),g=r((i-t)/2);switch(n){case"XYX":a.set(o*c,l*u,l*d,o*h);break;case"YZY":a.set(l*d,o*c,l*u,o*h);break;case"ZXZ":a.set(l*u,l*d,o*c,o*h);break;case"XZX":a.set(o*c,l*g,l*p,o*h);break;case"YXY":a.set(l*p,o*c,l*g,o*h);break;case"ZYZ":a.set(l*g,l*p,o*c,o*h);break;default:Zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function sn(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:case Uint8ClampedArray:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Me(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const e0={DEG2RAD:Ba,RAD2DEG:Qa,generateUUID:yn,clamp:le,euclideanModulo:nh,mapLinear:kp,inverseLerp:Bp,lerp:Ha,damp:Hp,pingpong:Gp,smoothstep:Vp,smootherstep:Wp,randInt:Xp,randFloat:qp,randFloatSpread:Yp,seededRandom:Kp,degToRad:Zp,radToDeg:Jp,isPowerOfTwo:jp,ceilPowerOfTwo:Qp,floorPowerOfTwo:$p,setQuaternionFromProperEuler:t0,normalize:Me,denormalize:sn},wh=class wh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*n+t.x,this.y=s*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wh.prototype.isVector2=!0;let at=wh;class kn{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,r,o){let l=i[n+0],h=i[n+1],c=i[n+2],u=i[n+3],d=s[r+0],p=s[r+1],g=s[r+2],y=s[r+3];if(u!==y||l!==d||h!==p||c!==g){let m=l*d+h*p+c*g+u*y;m<0&&(d=-d,p=-p,g=-g,y=-y,m=-m);let f=1-o;if(m<.9995){const x=Math.acos(m),b=Math.sin(x);f=Math.sin(f*x)/b,o=Math.sin(o*x)/b,l=l*f+d*o,h=h*f+p*o,c=c*f+g*o,u=u*f+y*o}else{l=l*f+d*o,h=h*f+p*o,c=c*f+g*o,u=u*f+y*o;const x=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=x,h*=x,c*=x,u*=x}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,r){const o=i[n],l=i[n+1],h=i[n+2],c=i[n+3],u=s[r],d=s[r+1],p=s[r+2],g=s[r+3];return t[e]=o*g+c*u+l*p-h*d,t[e+1]=l*g+c*d+h*u-o*p,t[e+2]=h*g+c*p+o*d-l*u,t[e+3]=c*g-o*u-l*d-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,r=t._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(n/2),u=o(s/2),d=l(i/2),p=l(n/2),g=l(s/2);switch(r){case"XYZ":this._x=d*c*u+h*p*g,this._y=h*p*u-d*c*g,this._z=h*c*g+d*p*u,this._w=h*c*u-d*p*g;break;case"YXZ":this._x=d*c*u+h*p*g,this._y=h*p*u-d*c*g,this._z=h*c*g-d*p*u,this._w=h*c*u+d*p*g;break;case"ZXY":this._x=d*c*u-h*p*g,this._y=h*p*u+d*c*g,this._z=h*c*g+d*p*u,this._w=h*c*u-d*p*g;break;case"ZYX":this._x=d*c*u-h*p*g,this._y=h*p*u+d*c*g,this._z=h*c*g-d*p*u,this._w=h*c*u+d*p*g;break;case"YZX":this._x=d*c*u+h*p*g,this._y=h*p*u+d*c*g,this._z=h*c*g-d*p*u,this._w=h*c*u-d*p*g;break;case"XZY":this._x=d*c*u-h*p*g,this._y=h*p*u-d*c*g,this._z=h*c*g+d*p*u,this._w=h*c*u+d*p*g;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],r=e[1],o=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=i+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-h)*p,this._z=(r-n)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(c-l)/p,this._x=.25*p,this._y=(n+r)/p,this._z=(s+h)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(s-h)/p,this._x=(n+r)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(r-n)/p,this._x=(s+h)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,r=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=i*c+r*o+n*h-s*l,this._y=n*c+r*l+s*o-i*h,this._z=s*c+r*h+i*l-n*o,this._w=r*c-i*o-n*l-s*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,s=-s,r=-r,o=-o);let l=1-e;if(o<.9995){const h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Eh=class Eh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,r=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*r,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*r,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,r=t.y,o=t.z,l=t.w,h=2*(r*n-o*i),c=2*(o*e-s*n),u=2*(s*i-r*e);return this.x=e+l*h+r*u-o*c,this.y=i+l*c+o*h-s*u,this.z=n+l*u+s*c-r*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,r=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*r-i*l,this.z=i*o-n*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Yo.copy(this).projectOnVector(t),this.sub(Yo)}reflect(t){return this.sub(Yo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Eh.prototype.isVector3=!0;let I=Eh;const Yo=new I,Xh=new kn,Th=class Th{constructor(t,e,i,n,s,r,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,o,l,h)}set(t,e,i,n,s,r,o,l,h){const c=this.elements;return c[0]=t,c[1]=n,c[2]=o,c[3]=e,c[4]=s,c[5]=l,c[6]=i,c[7]=r,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,r=i[0],o=i[3],l=i[6],h=i[1],c=i[4],u=i[7],d=i[2],p=i[5],g=i[8],y=n[0],m=n[3],f=n[6],x=n[1],b=n[4],_=n[7],S=n[2],T=n[5],A=n[8];return s[0]=r*y+o*x+l*S,s[3]=r*m+o*b+l*T,s[6]=r*f+o*_+l*A,s[1]=h*y+c*x+u*S,s[4]=h*m+c*b+u*T,s[7]=h*f+c*_+u*A,s[2]=d*y+p*x+g*S,s[5]=d*m+p*b+g*T,s[8]=d*f+p*_+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*r*c-e*o*h-i*s*c+i*o*l+n*s*h-n*r*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*r-o*h,d=o*l-c*s,p=h*s-r*l,g=e*u+i*d+n*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/g;return t[0]=u*y,t[1]=(n*h-c*i)*y,t[2]=(o*i-n*r)*y,t[3]=d*y,t[4]=(c*e-n*l)*y,t[5]=(n*s-o*e)*y,t[6]=p*y,t[7]=(i*l-h*e)*y,t[8]=(r*e-i*s)*y,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,r,o){const l=Math.cos(s),h=Math.sin(s);return this.set(i*l,i*h,-i*(l*r+h*o)+r+t,-n*h,n*l,-n*(-h*r+l*o)+o+e,0,0,1),this}scale(t,e){return na("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ko.makeScale(t,e)),this}rotate(t){return na("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ko.makeRotation(-t)),this}translate(t,e){return na("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ko.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Th.prototype.isMatrix3=!0;let Qt=Th;const Ko=new Qt,qh=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yh=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i0(){const a={enabled:!0,workingColorSpace:go,spaces:{},convert:function(n,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===_e&&(n.r=Nn(n.r),n.g=Nn(n.g),n.b=Nn(n.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===_e&&(n.r=sa(n.r),n.g=sa(n.g),n.b=sa(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===$n?xo:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,r){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,s){return na("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(n,s)},toWorkingColorSpace:function(n,s){return na("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(n,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return a.define({[go]:{primaries:t,whitePoint:i,transfer:xo,toXYZ:qh,fromXYZ:Yh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Vi},outputColorSpaceConfig:{drawingBufferColorSpace:Vi}},[Vi]:{primaries:t,whitePoint:i,transfer:_e,toXYZ:qh,fromXYZ:Yh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Vi}}}),a}const he=i0();function Nn(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function sa(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let zs;class n0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{zs===void 0&&(zs=vo("canvas")),zs.width=t.width,zs.height=t.height;const n=zs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=zs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=vo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let r=0;r<s.length;r++)s[r]=Nn(s[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Nn(e[i]/255)*255):e[i]=Nn(e[i]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let s0=0;class sh{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=yn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?s.push(Zo(n[r].image)):s.push(Zo(n[r]))}else s=Zo(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function Zo(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?n0.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}let a0=0;const Jo=new I;class ri extends Rs{constructor(t=ri.DEFAULT_IMAGE,e=ri.DEFAULT_MAPPING,i=Dn,n=Dn,s=li,r=_s,o=Ki,l=Ei,h=ri.DEFAULT_ANISOTROPY,c=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=yn(),this.name="",this.source=new sh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=r,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Jo).x}get height(){return this.source.getSize(Jo).y}get depth(){return this.source.getSize(Jo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Es:t.x=t.x-Math.floor(t.x);break;case Dn:t.x=t.x<0?0:1;break;case tc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Es:t.y=t.y-Math.floor(t.y);break;case Dn:t.y=t.y<0?0:1;break;case tc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ri.DEFAULT_IMAGE=null;ri.DEFAULT_MAPPING=Gd;ri.DEFAULT_ANISOTROPY=1;const Ah=class Ah{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*s,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*s,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*s,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s;const l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],p=l[5],g=l[9],y=l[2],m=l[6],f=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(h+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(h+1)/2,_=(p+1)/2,S=(f+1)/2,T=(c+d)/4,A=(u+y)/4,M=(g+m)/4;return b>_&&b>S?b<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(b),n=T/i,s=A/i):_>S?_<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(_),i=T/n,s=M/n):S<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(S),i=A/s,n=M/s),this.set(i,n,s,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(d-c)*(d-c));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-y)/x,this.z=(d-c)/x,this.w=Math.acos((h+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ah.prototype.isVector4=!0;let Fe=Ah;class r0 extends Rs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];const n={width:t,height:e,depth:i.depth},s=new ri(n),r=i.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:li,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new sh(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Je extends r0{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class jd extends ri{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class o0 extends ri{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Ro=class Ro{constructor(t,e,i,n,s,r,o,l,h,c,u,d,p,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,r,o,l,h,c,u,d,p,g,y,m)}set(t,e,i,n,s,r,o,l,h,c,u,d,p,g,y,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=n,f[1]=s,f[5]=r,f[9]=o,f[13]=l,f[2]=h,f[6]=c,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=y,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ro().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,n=1/Ns.setFromMatrixColumn(t,0).length(),s=1/Ns.setFromMatrixColumn(t,1).length(),r=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(n),h=Math.sin(n),c=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=r*c,p=r*u,g=o*c,y=o*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=p+g*h,e[5]=d-y*h,e[9]=-o*l,e[2]=y-d*h,e[6]=g+p*h,e[10]=r*l}else if(t.order==="YXZ"){const d=l*c,p=l*u,g=h*c,y=h*u;e[0]=d+y*o,e[4]=g*o-p,e[8]=r*h,e[1]=r*u,e[5]=r*c,e[9]=-o,e[2]=p*o-g,e[6]=y+d*o,e[10]=r*l}else if(t.order==="ZXY"){const d=l*c,p=l*u,g=h*c,y=h*u;e[0]=d-y*o,e[4]=-r*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=r*c,e[9]=y-d*o,e[2]=-r*h,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const d=r*c,p=r*u,g=o*c,y=o*u;e[0]=l*c,e[4]=g*h-p,e[8]=d*h+y,e[1]=l*u,e[5]=y*h+d,e[9]=p*h-g,e[2]=-h,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,p=r*h,g=o*l,y=o*h;e[0]=l*c,e[4]=y-d*u,e[8]=g*u+p,e[1]=u,e[5]=r*c,e[9]=-o*c,e[2]=-h*c,e[6]=p*u+g,e[10]=d-y*u}else if(t.order==="XZY"){const d=r*l,p=r*h,g=o*l,y=o*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+y,e[5]=r*c,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*c,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(l0,t,c0)}lookAt(t,e,i){const n=this.elements;return Ti.subVectors(t,e),Ti.lengthSq()===0&&(Ti.z=1),Ti.normalize(),Wn.crossVectors(i,Ti),Wn.lengthSq()===0&&(Math.abs(i.z)===1?Ti.x+=1e-4:Ti.z+=1e-4,Ti.normalize(),Wn.crossVectors(i,Ti)),Wn.normalize(),dr.crossVectors(Ti,Wn),n[0]=Wn.x,n[4]=dr.x,n[8]=Ti.x,n[1]=Wn.y,n[5]=dr.y,n[9]=Ti.y,n[2]=Wn.z,n[6]=dr.z,n[10]=Ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,r=i[0],o=i[4],l=i[8],h=i[12],c=i[1],u=i[5],d=i[9],p=i[13],g=i[2],y=i[6],m=i[10],f=i[14],x=i[3],b=i[7],_=i[11],S=i[15],T=n[0],A=n[4],M=n[8],E=n[12],R=n[1],D=n[5],z=n[9],B=n[13],N=n[2],H=n[6],G=n[10],W=n[14],it=n[3],F=n[7],K=n[11],j=n[15];return s[0]=r*T+o*R+l*N+h*it,s[4]=r*A+o*D+l*H+h*F,s[8]=r*M+o*z+l*G+h*K,s[12]=r*E+o*B+l*W+h*j,s[1]=c*T+u*R+d*N+p*it,s[5]=c*A+u*D+d*H+p*F,s[9]=c*M+u*z+d*G+p*K,s[13]=c*E+u*B+d*W+p*j,s[2]=g*T+y*R+m*N+f*it,s[6]=g*A+y*D+m*H+f*F,s[10]=g*M+y*z+m*G+f*K,s[14]=g*E+y*B+m*W+f*j,s[3]=x*T+b*R+_*N+S*it,s[7]=x*A+b*D+_*H+S*F,s[11]=x*M+b*z+_*G+S*K,s[15]=x*E+b*B+_*W+S*j,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],r=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],p=t[14],g=t[3],y=t[7],m=t[11],f=t[15],x=l*p-h*d,b=o*p-h*u,_=o*d-l*u,S=r*p-h*c,T=r*d-l*c,A=r*u-o*c;return e*(y*x-m*b+f*_)-i*(g*x-m*S+f*T)+n*(g*b-y*S+f*A)-s*(g*_-y*T+m*A)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],r=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return e*(r*c-o*h)-i*(s*c-o*l)+n*(s*h-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],r=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],p=t[11],g=t[12],y=t[13],m=t[14],f=t[15],x=e*o-i*r,b=e*l-n*r,_=e*h-s*r,S=i*l-n*o,T=i*h-s*o,A=n*h-s*l,M=c*y-u*g,E=c*m-d*g,R=c*f-p*g,D=u*m-d*y,z=u*f-p*y,B=d*f-p*m,N=x*B-b*z+_*D+S*R-T*E+A*M;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/N;return t[0]=(o*B-l*z+h*D)*H,t[1]=(n*z-i*B-s*D)*H,t[2]=(y*A-m*T+f*S)*H,t[3]=(d*T-u*A-p*S)*H,t[4]=(l*R-r*B-h*E)*H,t[5]=(e*B-n*R+s*E)*H,t[6]=(m*_-g*A-f*b)*H,t[7]=(c*A-d*_+p*b)*H,t[8]=(r*z-o*R+h*M)*H,t[9]=(i*R-e*z-s*M)*H,t[10]=(g*T-y*_+f*x)*H,t[11]=(u*_-c*T-p*x)*H,t[12]=(o*E-r*D-l*M)*H,t[13]=(e*D-i*E+n*M)*H,t[14]=(y*b-g*S-m*x)*H,t[15]=(c*S-u*b+d*x)*H,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,r=t.x,o=t.y,l=t.z,h=s*r,c=s*o;return this.set(h*r+i,h*o-n*l,h*l+n*o,0,h*o+n*l,c*o+i,c*l-n*r,0,h*l-n*o,c*l+n*r,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,r){return this.set(1,i,s,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,r=e._y,o=e._z,l=e._w,h=s+s,c=r+r,u=o+o,d=s*h,p=s*c,g=s*u,y=r*c,m=r*u,f=o*u,x=l*h,b=l*c,_=l*u,S=i.x,T=i.y,A=i.z;return n[0]=(1-(y+f))*S,n[1]=(p+_)*S,n[2]=(g-b)*S,n[3]=0,n[4]=(p-_)*T,n[5]=(1-(d+f))*T,n[6]=(m+x)*T,n[7]=0,n[8]=(g+b)*A,n[9]=(m-x)*A,n[10]=(1-(d+y))*A,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let r=Ns.set(n[0],n[1],n[2]).length();const o=Ns.set(n[4],n[5],n[6]).length(),l=Ns.set(n[8],n[9],n[10]).length();s<0&&(r=-r),ji.copy(this);const h=1/r,c=1/o,u=1/l;return ji.elements[0]*=h,ji.elements[1]*=h,ji.elements[2]*=h,ji.elements[4]*=c,ji.elements[5]*=c,ji.elements[6]*=c,ji.elements[8]*=u,ji.elements[9]*=u,ji.elements[10]*=u,e.setFromRotationMatrix(ji),i.x=r,i.y=o,i.z=l,this}makePerspective(t,e,i,n,s,r,o=xn,l=!1){const h=this.elements,c=2*s/(e-t),u=2*s/(i-n),d=(e+t)/(e-t),p=(i+n)/(i-n);let g,y;if(l)g=s/(r-s),y=r*s/(r-s);else if(o===xn)g=-(r+s)/(r-s),y=-2*r*s/(r-s);else if(o===ja)g=-r/(r-s),y=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,n,s,r,o=xn,l=!1){const h=this.elements,c=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),p=-(i+n)/(i-n);let g,y;if(l)g=1/(r-s),y=r/(r-s);else if(o===xn)g=-2/(r-s),y=-(r+s)/(r-s);else if(o===ja)g=-1/(r-s),y=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=g,h[14]=y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ro.prototype.isMatrix4=!0;let ue=Ro;const Ns=new I,ji=new ue,l0=new I(0,0,0),c0=new I(1,1,1),Wn=new I,dr=new I,Ti=new I,Kh=new ue,Zh=new kn;class Mn{constructor(t=0,e=0,i=0,n=Mn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],r=n[4],o=n[8],l=n[1],h=n[5],c=n[9],u=n[2],d=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-le(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-le(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Kh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zh.setFromEuler(this),this.setFromQuaternion(Zh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mn.DEFAULT_ORDER="XYZ";class Qd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let h0=0;const Jh=new I,Us=new kn,En=new ue,fr=new I,ga=new I,u0=new I,d0=new kn,jh=new I(1,0,0),Qh=new I(0,1,0),$h=new I(0,0,1),tu={type:"added"},f0={type:"removed"},Fs={type:"childadded",child:null},jo={type:"childremoved",child:null};class ze extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ze.DEFAULT_UP.clone();const t=new I,e=new Mn,i=new kn,n=new I(1,1,1);function s(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ue},normalMatrix:{value:new Qt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis(jh,t)}rotateY(t){return this.rotateOnAxis(Qh,t)}rotateZ(t){return this.rotateOnAxis($h,t)}translateOnAxis(t,e){return Jh.copy(t).applyQuaternion(this.quaternion),this.position.add(Jh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jh,t)}translateY(t){return this.translateOnAxis(Qh,t)}translateZ(t){return this.translateOnAxis($h,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fr.copy(t):fr.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(ga,fr,this.up):En.lookAt(fr,ga,this.up),this.quaternion.setFromRotationMatrix(En),n&&(En.extractRotation(n.matrixWorld),Us.setFromRotationMatrix(En),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tu),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(f0),jo.child=t,this.dispatchEvent(jo),jo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),En.multiply(t.parent.matrixWorld)),t.applyMatrix4(En),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tu),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,t,u0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,d0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const u=l[h];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),h=r(t.textures),c=r(t.images),u=r(t.shapes),d=r(t.skeletons),p=r(t.animations),g=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=n,i;function r(o){const l=[];for(const h in o){const c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ze.DEFAULT_UP=new I(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class jt extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const p0={type:"move"};class Qo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,r=null;const o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){r=!0;for(const y of t.hand.values()){const m=e.getJointPose(y,i),f=this._getHandJoint(h,y);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),p=.02,g=.005;h.inputState.pinching&&d>p+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=p-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(p0)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new jt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const $d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},pr={h:0,s:0,l:0};function $o(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}class St{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Vi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=he.workingColorSpace){if(t=nh(t,1),e=le(e,0,1),i=le(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,r=2*i-s;this.r=$o(r,s,t+1/3),this.g=$o(r,s,t),this.b=$o(r,s,t-1/3)}return he.colorSpaceToWorking(this,n),this}setStyle(t,e=Vi){function i(s){s!==void 0&&parseFloat(s)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=n[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Vi){const i=$d[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Nn(t.r),this.g=Nn(t.g),this.b=Nn(t.b),this}copyLinearToSRGB(t){return this.r=sa(t.r),this.g=sa(t.g),this.b=sa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Vi){return he.workingToColorSpace(di.copy(this),t),Math.round(le(di.r*255,0,255))*65536+Math.round(le(di.g*255,0,255))*256+Math.round(le(di.b*255,0,255))}getHexString(t=Vi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(di.copy(this),e);const i=di.r,n=di.g,s=di.b,r=Math.max(i,n,s),o=Math.min(i,n,s);let l,h;const c=(o+r)/2;if(o===r)l=0,h=0;else{const u=r-o;switch(h=c<=.5?u/(r+o):u/(2-r-o),r){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(di.copy(this),e),t.r=di.r,t.g=di.g,t.b=di.b,t}getStyle(t=Vi){he.workingToColorSpace(di.copy(this),t);const e=di.r,i=di.g,n=di.b;return t!==Vi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(pr);const i=Ha(Xn.h,pr.h,e),n=Ha(Xn.s,pr.s,e),s=Ha(Xn.l,pr.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const di=new St;St.NAMES=$d;class ah{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new St(t),this.near=e,this.far=i}clone(){return new ah(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class m0 extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Qi=new I,Tn=new I,tl=new I,An=new I,Os=new I,ks=new I,eu=new I,el=new I,il=new I,nl=new I,sl=new Fe,al=new Fe,rl=new Fe;class Yi{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Qi.subVectors(t,e),n.cross(Qi);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Qi.subVectors(n,e),Tn.subVectors(i,e),tl.subVectors(t,e);const r=Qi.dot(Qi),o=Qi.dot(Tn),l=Qi.dot(tl),h=Tn.dot(Tn),c=Tn.dot(tl),u=r*h-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,p=(h*l-o*c)*d,g=(r*c-o*l)*d;return s.set(1-p-g,g,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,i,n,s,r,o,l){return this.getBarycoord(t,e,i,n,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,An.x),l.addScaledVector(r,An.y),l.addScaledVector(o,An.z),l)}static getInterpolatedAttribute(t,e,i,n,s,r){return sl.setScalar(0),al.setScalar(0),rl.setScalar(0),sl.fromBufferAttribute(t,e),al.fromBufferAttribute(t,i),rl.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(sl,s.x),r.addScaledVector(al,s.y),r.addScaledVector(rl,s.z),r}static isFrontFacing(t,e,i,n){return Qi.subVectors(i,e),Tn.subVectors(t,e),Qi.cross(Tn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qi.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),Qi.cross(Tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Yi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Yi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return Yi.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return Yi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Yi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,s=this.c;let r,o;Os.subVectors(n,i),ks.subVectors(s,i),el.subVectors(t,i);const l=Os.dot(el),h=ks.dot(el);if(l<=0&&h<=0)return e.copy(i);il.subVectors(t,n);const c=Os.dot(il),u=ks.dot(il);if(c>=0&&u<=c)return e.copy(n);const d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return r=l/(l-c),e.copy(i).addScaledVector(Os,r);nl.subVectors(t,s);const p=Os.dot(nl),g=ks.dot(nl);if(g>=0&&p<=g)return e.copy(s);const y=p*h-l*g;if(y<=0&&h>=0&&g<=0)return o=h/(h-g),e.copy(i).addScaledVector(ks,o);const m=c*g-p*u;if(m<=0&&u-c>=0&&p-g>=0)return eu.subVectors(s,n),o=(u-c)/(u-c+(p-g)),e.copy(n).addScaledVector(eu,o);const f=1/(m+y+d);return r=y*f,o=d*f,e.copy(i).addScaledVector(Os,r).addScaledVector(ks,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ps{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint($i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint($i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=$i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,$i):$i.fromBufferAttribute(s,r),$i.applyMatrix4(t.matrixWorld),this.expandByPoint($i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),mr.copy(i.boundingBox)),mr.applyMatrix4(t.matrixWorld),this.union(mr)}const n=t.children;for(let s=0,r=n.length;s<r;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$i),$i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xa),gr.subVectors(this.max,xa),Bs.subVectors(t.a,xa),Hs.subVectors(t.b,xa),Gs.subVectors(t.c,xa),qn.subVectors(Hs,Bs),Yn.subVectors(Gs,Hs),us.subVectors(Bs,Gs);let e=[0,-qn.z,qn.y,0,-Yn.z,Yn.y,0,-us.z,us.y,qn.z,0,-qn.x,Yn.z,0,-Yn.x,us.z,0,-us.x,-qn.y,qn.x,0,-Yn.y,Yn.x,0,-us.y,us.x,0];return!ol(e,Bs,Hs,Gs,gr)||(e=[1,0,0,0,1,0,0,0,1],!ol(e,Bs,Hs,Gs,gr))?!1:(xr.crossVectors(qn,Yn),e=[xr.x,xr.y,xr.z],ol(e,Bs,Hs,Gs,gr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Cn=[new I,new I,new I,new I,new I,new I,new I,new I],$i=new I,mr=new Ps,Bs=new I,Hs=new I,Gs=new I,qn=new I,Yn=new I,us=new I,xa=new I,gr=new I,xr=new I,ds=new I;function ol(a,t,e,i,n){for(let s=0,r=a.length-3;s<=r;s+=3){ds.fromArray(a,s);const o=n.x*Math.abs(ds.x)+n.y*Math.abs(ds.y)+n.z*Math.abs(ds.z),l=t.dot(ds),h=e.dot(ds),c=i.dot(ds);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}const Xe=new I,vr=new at;let g0=0;class ge extends Rs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:g0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Zd,this.updateRanges=[],this.gpuType=an,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)vr.fromBufferAttribute(this,e),vr.applyMatrix3(t),this.setXY(e,vr.x,vr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=sn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=sn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=sn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=sn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=sn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),n=Me(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),n=Me(n,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}}class tf extends ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class ef extends ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ne extends ge{constructor(t,e,i){super(new Float32Array(t),e,i)}}const x0=new Ps,va=new I,ll=new I;class ls{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):x0.setFromPoints(t).getCenter(i);let n=0;for(let s=0,r=t.length;s<r;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;va.subVectors(t,this.center);const e=va.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(va,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ll.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(va.copy(t.center).add(ll)),this.expandByPoint(va.copy(t.center).sub(ll))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let v0=0;const ki=new ue,cl=new ze,Vs=new I,Ai=new Ps,ya=new Ps,ei=new I;class xe extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Np(t)?ef:tf)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Qt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ki.makeRotationFromQuaternion(t),this.applyMatrix4(ki),this}rotateX(t){return ki.makeRotationX(t),this.applyMatrix4(ki),this}rotateY(t){return ki.makeRotationY(t),this.applyMatrix4(ki),this}rotateZ(t){return ki.makeRotationZ(t),this.applyMatrix4(ki),this}translate(t,e,i){return ki.makeTranslation(t,e,i),this.applyMatrix4(ki),this}scale(t,e,i){return ki.makeScale(t,e,i),this.applyMatrix4(ki),this}lookAt(t){return cl.lookAt(t),cl.updateMatrix(),this.applyMatrix4(cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ne(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ps);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const s=e[i];Ai.setFromBufferAttribute(s),this.morphTargetsRelative?(ei.addVectors(this.boundingBox.min,Ai.min),this.boundingBox.expandByPoint(ei),ei.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(ei)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const i=this.boundingSphere.center;if(Ai.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const o=e[s];ya.setFromBufferAttribute(o),this.morphTargetsRelative?(ei.addVectors(Ai.min,ya.min),Ai.expandByPoint(ei),ei.addVectors(Ai.max,ya.max),Ai.expandByPoint(ei)):(Ai.expandByPoint(ya.min),Ai.expandByPoint(ya.max))}Ai.getCenter(i);let n=0;for(let s=0,r=t.count;s<r;s++)ei.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(ei));if(e)for(let s=0,r=e.length;s<r;s++){const o=e[s],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)ei.fromBufferAttribute(o,h),l&&(Vs.fromBufferAttribute(t,h),ei.add(Vs)),n=Math.max(n,i.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,s=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new ge(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],l=[];for(let M=0;M<i.count;M++)o[M]=new I,l[M]=new I;const h=new I,c=new I,u=new I,d=new at,p=new at,g=new at,y=new I,m=new I;function f(M,E,R){h.fromBufferAttribute(i,M),c.fromBufferAttribute(i,E),u.fromBufferAttribute(i,R),d.fromBufferAttribute(s,M),p.fromBufferAttribute(s,E),g.fromBufferAttribute(s,R),c.sub(h),u.sub(h),p.sub(d),g.sub(d);const D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(y.copy(c).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(D),m.copy(u).multiplyScalar(p.x).addScaledVector(c,-g.x).multiplyScalar(D),o[M].add(y),o[E].add(y),o[R].add(y),l[M].add(m),l[E].add(m),l[R].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let M=0,E=x.length;M<E;++M){const R=x[M],D=R.start,z=R.count;for(let B=D,N=D+z;B<N;B+=3)f(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const b=new I,_=new I,S=new I,T=new I;function A(M){S.fromBufferAttribute(n,M),T.copy(S);const E=o[M];b.copy(E),b.sub(S.multiplyScalar(S.dot(E))).normalize(),_.crossVectors(T,E);const D=_.dot(l[M])<0?-1:1;r.setXYZW(M,b.x,b.y,b.z,D)}for(let M=0,E=x.length;M<E;++M){const R=x[M],D=R.start,z=R.count;for(let B=D,N=D+z;B<N;B+=3)A(t.getX(B+0)),A(t.getX(B+1)),A(t.getX(B+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const n=new I,s=new I,r=new I,o=new I,l=new I,h=new I,c=new I,u=new I;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),y=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,g),s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,m),c.subVectors(r,s),u.subVectors(n,s),c.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),h.fromBufferAttribute(i,m),o.add(c),l.add(c),h.add(c),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,p=e.count;d<p;d+=3)n.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),c.subVectors(r,s),u.subVectors(n,s),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ei.fromBufferAttribute(t,e),ei.normalize(),t.setXYZ(e,ei.x,ei.y,ei.z)}toNonIndexed(){function t(o,l){const h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c);let p=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*c;for(let f=0;f<c;f++)d[g++]=h[p++]}return new ge(d,c,u)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new xe,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],h=t(l,i);e.setAttribute(o,h)}const s=this.morphAttributes;for(const o in s){const l=[],h=s[o];for(let c=0,u=h.length;c<u;c++){const d=h[c],p=t(d,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const h=r[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const h=i[l];t.data.attributes[l]=h.toJSON(t.data)}const n={};let s=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){const p=h[u];c.push(p.toJSON(t.data))}c.length>0&&(n[l]=c,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const n=t.attributes;for(const h in n){const c=n[h];this.setAttribute(h,c.clone(e))}const s=t.morphAttributes;for(const h in s){const c=[],u=s[h];for(let d=0,p=u.length;d<p;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let h=0,c=r.length;h<c;h++){const u=r[h];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class y0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Zd,this.updateRanges=[],this.version=0,this.uuid=yn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));const e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}}const vi=new I;class _o{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)vi.fromBufferAttribute(this,e),vi.applyMatrix4(t),this.setXYZ(e,vi.x,vi.y,vi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)vi.fromBufferAttribute(this,e),vi.applyNormalMatrix(t),this.setXYZ(e,vi.x,vi.y,vi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)vi.fromBufferAttribute(this,e),vi.transformDirection(t),this.setXYZ(e,vi.x,vi.y,vi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=sn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=sn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=sn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=sn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=sn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),n=Me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),n=Me(n,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){yo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new _o(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){yo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const hl=new I,_0=new I,M0=new Qt;class jn{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=hl.subVectors(i,e).cross(_0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const n=t.delta(hl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||M0.getNormalMatrix(t),n=this.coplanarPoint(hl).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let b0=0;class Bn extends Rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=yn(),this.name="",this.type="Material",this.blending=ka,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kd,this.blendDst=Bd,this.blendEquation=mn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=Za,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qo,this.stencilZFail=qo,this.stencilZPass=qo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(e){const s=n(t.textures),r=n(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new St().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new jn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new at().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Do extends Bn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ws;const _a=new I,Xs=new I,qs=new I,Ys=new at,Ma=new at,nf=new ue,yr=new I,ba=new I,_r=new I,iu=new at,ul=new at,nu=new at;class $a extends ze{constructor(t=new Do){if(super(),this.isSprite=!0,this.type="Sprite",Ws===void 0){Ws=new xe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new y0(e,5);Ws.setIndex([0,1,2,0,2,3]),Ws.setAttribute("position",new _o(i,3,0,!1)),Ws.setAttribute("uv",new _o(i,2,3,!1))}this.geometry=Ws,this.material=t,this.center=new at(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&fe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xs.setFromMatrixScale(this.matrixWorld),nf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),qs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xs.multiplyScalar(-qs.z);const i=this.material.rotation;let n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));const r=this.center;Mr(yr.set(-.5,-.5,0),qs,r,Xs,n,s),Mr(ba.set(.5,-.5,0),qs,r,Xs,n,s),Mr(_r.set(.5,.5,0),qs,r,Xs,n,s),iu.set(0,0),ul.set(1,0),nu.set(1,1);let o=t.ray.intersectTriangle(yr,ba,_r,!1,_a);if(o===null&&(Mr(ba.set(-.5,.5,0),qs,r,Xs,n,s),ul.set(0,1),o=t.ray.intersectTriangle(yr,_r,ba,!1,_a),o===null))return;const l=t.ray.origin.distanceTo(_a);l<t.near||l>t.far||e.push({distance:l,point:_a.clone(),uv:Yi.getInterpolation(_a,yr,ba,_r,iu,ul,nu,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Mr(a,t,e,i,n,s){Ys.subVectors(a,e).addScalar(.5).multiply(i),n!==void 0?(Ma.x=s*Ys.x-n*Ys.y,Ma.y=n*Ys.x+s*Ys.y):Ma.copy(Ys),a.copy(t),a.x+=Ma.x,a.y+=Ma.y,a.applyMatrix4(nf)}const Rn=new I,dl=new I,br=new I,Sr=new I;class rh{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rn.copy(this.origin).addScaledVector(this.direction,e),Rn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){dl.copy(t).add(e).multiplyScalar(.5),br.copy(e).sub(t).normalize(),Sr.copy(this.origin).sub(dl);const s=t.distanceTo(e)*.5,r=-this.direction.dot(br),o=Sr.dot(this.direction),l=-Sr.dot(br),h=Sr.lengthSq(),c=Math.abs(1-r*r);let u,d,p,g;if(c>0)if(u=r*l-o,d=r*o-l,g=s*c,u>=0)if(d>=-g)if(d<=g){const y=1/c;u*=y,d*=y,p=u*(u+r*d+2*o)+d*(r*u+d+2*l)+h}else d=s,u=Math.max(0,-(r*d+o)),p=-u*u+d*(d+2*l)+h;else d=-s,u=Math.max(0,-(r*d+o)),p=-u*u+d*(d+2*l)+h;else d<=-g?(u=Math.max(0,-(-r*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+h):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+h):(u=Math.max(0,-(r*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+h);else d=r>0?-s:s,u=Math.max(0,-(r*d+o)),p=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(dl).addScaledVector(br,d),p}intersectSphere(t,e){if(t.radius<0)return null;Rn.subVectors(t.center,this.origin);const i=Rn.dot(this.direction),n=Rn.dot(Rn)-i*i,s=t.radius*t.radius;if(n>s)return null;const r=Math.sqrt(s-n),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,r,o,l;const h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,n=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,n=(t.min.x-d.x)*h),c>=0?(s=(t.min.y-d.y)*c,r=(t.max.y-d.y)*c):(s=(t.max.y-d.y)*c,r=(t.min.y-d.y)*c),i>r||s>n||((s>i||isNaN(i))&&(i=s),(r<n||isNaN(n))&&(n=r),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Rn)!==null}intersectTriangle(t,e,i,n,s){const r=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,u=t.x-r.x,d=t.y-r.y,p=t.z-r.z,g=e.x-r.x,y=e.y-r.y,m=e.z-r.z,f=i.x-r.x,x=i.y-r.y,b=i.z-r.z,_=Math.abs(l),S=Math.abs(h),T=Math.abs(c);let A,M,E,R,D,z,B,N,H,G,W,it;if(_>=S&&_>=T?(E=l,z=u,H=g,it=f,l>=0?(A=h,M=c,R=d,D=p,B=y,N=m,G=x,W=b):(A=c,M=h,R=p,D=d,B=m,N=y,G=b,W=x)):S>=T?(E=h,z=d,H=y,it=x,h>=0?(A=c,M=l,R=p,D=u,B=m,N=g,G=b,W=f):(A=l,M=c,R=u,D=p,B=g,N=m,G=f,W=b)):(E=c,z=p,H=m,it=b,c>=0?(A=l,M=h,R=u,D=d,B=g,N=y,G=f,W=x):(A=h,M=l,R=d,D=u,B=y,N=g,G=x,W=f)),E===0)return null;const F=A/E,K=M/E,j=1/E,wt=R-F*z,pt=D-K*z,te=B-F*H,qt=N-K*H,Kt=G-F*it,Z=W-K*it,$=Kt*qt-Z*te,ht=wt*Z-pt*Kt,Ct=te*pt-qt*wt;if(n){if($<0||ht<0||Ct<0)return null}else if(($<0||ht<0||Ct<0)&&($>0||ht>0||Ct>0))return null;const mt=$+ht+Ct;if(mt===0)return null;const zt=j*($*z+ht*H+Ct*it);return(mt>0?zt<0:zt>0)?null:this.at(zt/mt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class mi extends Bn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Hd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const su=new ue,fs=new rh,wr=new ls,au=new I,Er=new I,Tr=new I,Ar=new I,fl=new I,Cr=new I,ru=new I,Rr=new I;class At extends ze{constructor(t=new xe,e=new mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(s&&o){Cr.set(0,0,0);for(let l=0,h=s.length;l<h;l++){const c=o[l],u=s[l];c!==0&&(fl.fromBufferAttribute(u,t),r?Cr.addScaledVector(fl,c):Cr.addScaledVector(fl.sub(e),c))}e.add(Cr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wr.copy(i.boundingSphere),wr.applyMatrix4(s),fs.copy(t.ray).recast(t.near),!(wr.containsPoint(fs.origin)===!1&&(fs.intersectSphere(wr,au)===null||fs.origin.distanceToSquared(au)>(t.far-t.near)**2))&&(su.copy(s).invert(),fs.copy(t.ray).applyMatrix4(su),!(i.boundingBox!==null&&fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,fs)))}_computeIntersections(t,e,i){let n;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,h=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,y=d.length;g<y;g++){const m=d[g],f=r[m.materialIndex],x=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=x,S=b;_<S;_+=3){const T=o.getX(_),A=o.getX(_+1),M=o.getX(_+2);n=Pr(this,f,t,i,h,c,u,T,A,M),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){const x=o.getX(m),b=o.getX(m+1),_=o.getX(m+2);n=Pr(this,r,t,i,h,c,u,x,b,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,y=d.length;g<y;g++){const m=d[g],f=r[m.materialIndex],x=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=x,S=b;_<S;_+=3){const T=_,A=_+1,M=_+2;n=Pr(this,f,t,i,h,c,u,T,A,M),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){const x=m,b=m+1,_=m+2;n=Pr(this,r,t,i,h,c,u,x,b,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function S0(a,t,e,i,n,s,r,o){let l;if(t.side===Si?l=i.intersectTriangle(r,s,n,!0,o):l=i.intersectTriangle(n,s,r,t.side===Ss,o),l===null)return null;Rr.copy(o),Rr.applyMatrix4(a.matrixWorld);const h=e.ray.origin.distanceTo(Rr);return h<e.near||h>e.far?null:{distance:h,point:Rr.clone(),object:a}}function Pr(a,t,e,i,n,s,r,o,l,h){a.getVertexPosition(o,Er),a.getVertexPosition(l,Tr),a.getVertexPosition(h,Ar);const c=S0(a,t,e,i,Er,Tr,Ar,ru);if(c){const u=new I;Yi.getBarycoord(ru,Er,Tr,Ar,u),n&&(c.uv=Yi.getInterpolatedAttribute(n,o,l,h,u,new at)),s&&(c.uv1=Yi.getInterpolatedAttribute(s,o,l,h,u,new at)),r&&(c.normal=Yi.getInterpolatedAttribute(r,o,l,h,u,new I),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a:o,b:l,c:h,normal:new I,materialIndex:0};Yi.getNormal(Er,Tr,Ar,d.normal),c.face=d,c.barycoord=u}return c}class Io extends ri{constructor(t=null,e=1,i=1,n,s,r,o,l,h=Ve,c=Ve,u,d){super(null,r,o,l,h,c,n,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ou extends ge{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ks=new ue,lu=new ue,Lr=[],cu=new Ps,w0=new ue,Sa=new At,wa=new ls;class oh extends At{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ou(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,w0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ps),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ks),cu.copy(t.boundingBox).applyMatrix4(Ks),this.boundingBox.union(cu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ls),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ks),wa.copy(t.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(wa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,r=t*s+1;for(let o=0;o<i.length;o++)i[o]=n[r+o]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wa.copy(this.boundingSphere),wa.applyMatrix4(i),t.ray.intersectsSphere(wa)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Ks),lu.multiplyMatrices(i,Ks),Sa.matrixWorld=lu,Sa.raycast(t,Lr);for(let r=0,o=Lr.length;r<o;r++){const l=Lr[r];l.instanceId=s,l.object=this,e.push(l)}Lr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ou(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Io(new Float32Array(n*this.count),n,this.count,jc,an));const s=this.morphTexture.source.data.data;let r=0;for(let h=0;h<i.length;h++)r+=i[h];const o=this.geometry.morphTargetsRelative?1:1-r,l=n*t;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ps=new ls,E0=new at(.5,.5),Dr=new I;class lh{constructor(t=new jn,e=new jn,i=new jn,n=new jn,s=new jn,r=new jn){this.planes=[t,e,i,n,s,r]}set(t,e,i,n,s,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=xn,i=!1){const n=this.planes,s=t.elements,r=s[0],o=s[1],l=s[2],h=s[3],c=s[4],u=s[5],d=s[6],p=s[7],g=s[8],y=s[9],m=s[10],f=s[11],x=s[12],b=s[13],_=s[14],S=s[15];if(n[0].setComponents(h-r,p-c,f-g,S-x).normalize(),n[1].setComponents(h+r,p+c,f+g,S+x).normalize(),n[2].setComponents(h+o,p+u,f+y,S+b).normalize(),n[3].setComponents(h-o,p-u,f-y,S-b).normalize(),i)n[4].setComponents(l,d,m,_).normalize(),n[5].setComponents(h-l,p-d,f-m,S-_).normalize();else if(n[4].setComponents(h-l,p-d,f-m,S-_).normalize(),e===xn)n[5].setComponents(h+l,p+d,f+m,S+_).normalize();else if(e===ja)n[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){ps.center.set(0,0,0);const e=E0.distanceTo(t.center);return ps.radius=.7071067811865476+e,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(Dr.x=n.normal.x>0?t.max.x:t.min.x,Dr.y=n.normal.y>0?t.max.y:t.min.y,Dr.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ch extends Bn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new St(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Mo=new I,bo=new I,hu=new ue,Ea=new rh,Ir=new ls,pl=new I,uu=new I;class sf extends ze{constructor(t=new xe,e=new ch){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)Mo.fromBufferAttribute(e,n-1),bo.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Mo.distanceTo(bo);t.setAttribute("lineDistance",new ne(i,1))}else Zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ir.copy(i.boundingSphere),Ir.applyMatrix4(n),Ir.radius+=s,t.ray.intersectsSphere(Ir)===!1)return;hu.copy(n).invert(),Ea.copy(t.ray).applyMatrix4(hu);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,c=i.index,d=i.attributes.position;if(c!==null){const p=Math.max(0,r.start),g=Math.min(c.count,r.start+r.count);for(let y=p,m=g-1;y<m;y+=h){const f=c.getX(y),x=c.getX(y+1),b=zr(this,t,Ea,l,f,x,y);b&&e.push(b)}if(this.isLineLoop){const y=c.getX(g-1),m=c.getX(p),f=zr(this,t,Ea,l,y,m,g-1);f&&e.push(f)}}else{const p=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let y=p,m=g-1;y<m;y+=h){const f=zr(this,t,Ea,l,y,y+1,y);f&&e.push(f)}if(this.isLineLoop){const y=zr(this,t,Ea,l,g-1,p,g-1);y&&e.push(y)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function zr(a,t,e,i,n,s,r){const o=a.geometry.attributes.position;if(Mo.fromBufferAttribute(o,n),bo.fromBufferAttribute(o,s),e.distanceSqToSegment(Mo,bo,pl,uu)>i)return;pl.applyMatrix4(a.matrixWorld);const h=t.ray.origin.distanceTo(pl);if(!(h<t.near||h>t.far))return{distance:h,point:uu.clone().applyMatrix4(a.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:a}}const du=new I,fu=new I;class T0 extends sf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,s=e.count;n<s;n+=2)du.fromBufferAttribute(e,n),fu.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+du.distanceTo(fu);t.setAttribute("lineDistance",new ne(i,1))}else Zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class hh extends Bn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const pu=new ue,Lc=new rh,Nr=new ls,Ur=new I;class zo extends ze{constructor(t=new xe,e=new hh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Nr.copy(i.boundingSphere),Nr.applyMatrix4(n),Nr.radius+=s,t.ray.intersectsSphere(Nr)===!1)return;pu.copy(n).invert(),Lc.copy(t.ray).applyMatrix4(pu);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=i.index,u=i.attributes.position;if(h!==null){const d=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let g=d,y=p;g<y;g++){const m=h.getX(g);Ur.fromBufferAttribute(u,m),mu(Ur,m,l,n,t,e,this)}}else{const d=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let g=d,y=p;g<y;g++)Ur.fromBufferAttribute(u,g),mu(Ur,g,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){const o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function mu(a,t,e,i,n,s,r){const o=Lc.distanceSqToPoint(a);if(o<e){const l=new I;Lc.closestPointToPoint(a,l),l.applyMatrix4(i);const h=n.ray.origin.distanceTo(l);if(h<n.near||h>n.far)return;s.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class af extends ri{constructor(t=[],e=ws,i,n,s,r,o,l,h,c){super(t,e,i,n,s,r,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class uh extends ri{constructor(t,e,i,n,s,r,o,l,h){super(t,e,i,n,s,r,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class la extends ri{constructor(t,e,i=_n,n,s,r,o=Ve,l=Ve,h,c=Un,u=1){if(c!==Un&&c!==ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,n,s,r,o,l,c,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class A0 extends la{constructor(t,e=_n,i=ws,n,s,r=Ve,o=Ve,l,h=Un){const c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,i,n,s,r,o,l,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class rf extends ri{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Mi extends xe{constructor(t=1,e=1,i=1,n=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:r};const o=this;n=Math.floor(n),s=Math.floor(s),r=Math.floor(r);const l=[],h=[],c=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,i,e,t,r,s,0),g("z","y","x",1,-1,i,e,-t,r,s,1),g("x","z","y",1,1,t,i,e,n,r,2),g("x","z","y",1,-1,t,i,-e,n,r,3),g("x","y","z",1,-1,t,e,i,n,s,4),g("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new ne(h,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(u,2));function g(y,m,f,x,b,_,S,T,A,M,E){const R=_/A,D=S/M,z=_/2,B=S/2,N=T/2,H=A+1,G=M+1;let W=0,it=0;const F=new I;for(let K=0;K<G;K++){const j=K*D-B;for(let wt=0;wt<H;wt++){const pt=wt*R-z;F[y]=pt*x,F[m]=j*b,F[f]=N,h.push(F.x,F.y,F.z),F[y]=0,F[m]=0,F[f]=T>0?1:-1,c.push(F.x,F.y,F.z),u.push(wt/A),u.push(1-K/M),W+=1}}for(let K=0;K<M;K++)for(let j=0;j<A;j++){const wt=d+j+H*K,pt=d+j+H*(K+1),te=d+(j+1)+H*(K+1),qt=d+(j+1)+H*K;l.push(wt,pt,qt),l.push(pt,te,qt),it+=6}o.addGroup(p,it,E),p+=it,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Ga extends xe{constructor(t=1,e=1,i=4,n=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:s},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),s=Math.max(1,Math.floor(s));const r=[],o=[],l=[],h=[],c=e/2,u=Math.PI/2*t,d=e,p=2*u+d,g=i*2+s,y=n+1,m=new I,f=new I;for(let x=0;x<=g;x++){let b=0,_=0,S=0,T=0;if(x<=i){const E=x/i,R=E*Math.PI/2;_=-c-t*Math.cos(R),S=t*Math.sin(R),T=-t*Math.cos(R),b=E*u}else if(x<=i+s){const E=(x-i)/s;_=-c+E*e,S=t,T=0,b=u+E*d}else{const E=(x-i-s)/i,R=E*Math.PI/2;_=c+t*Math.sin(R),S=t*Math.cos(R),T=t*Math.sin(R),b=u+d+E*u}const A=Math.max(0,Math.min(1,b/p));let M=0;x===0?M=.5/n:x===g&&(M=-.5/n);for(let E=0;E<=n;E++){const R=E/n,D=R*Math.PI*2,z=Math.sin(D),B=Math.cos(D);f.x=-S*B,f.y=_,f.z=S*z,o.push(f.x,f.y,f.z),m.set(-S*B,T,S*z),m.normalize(),l.push(m.x,m.y,m.z),h.push(R+M,A)}if(x>0){const E=(x-1)*y;for(let R=0;R<n;R++){const D=E+R,z=E+R+1,B=x*y+R,N=x*y+R+1;r.push(D,z,B),r.push(z,N,B)}}}this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ga(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class No extends xe{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const s=[],r=[],o=[],l=[],h=new I,c=new at;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const p=i+u/e*n;h.x=t*Math.cos(p),h.y=t*Math.sin(p),r.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(r[d]/t+1)/2,c.y=(r[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(o,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new No(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ui extends xe{constructor(t=1,e=1,i=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};const h=this;n=Math.floor(n),s=Math.floor(s);const c=[],u=[],d=[],p=[];let g=0;const y=[],m=i/2;let f=0;x(),r===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(c),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(p,2));function x(){const _=new I,S=new I;let T=0;const A=(e-t)/i;for(let M=0;M<=s;M++){const E=[],R=M/s,D=R*(e-t)+t;for(let z=0;z<=n;z++){const B=z/n,N=B*l+o,H=Math.sin(N),G=Math.cos(N);S.x=D*H,S.y=-R*i+m,S.z=D*G,u.push(S.x,S.y,S.z),_.set(H,A,G).normalize(),d.push(_.x,_.y,_.z),p.push(B,1-R),E.push(g++)}y.push(E)}for(let M=0;M<n;M++)for(let E=0;E<s;E++){const R=y[E][M],D=y[E+1][M],z=y[E+1][M+1],B=y[E][M+1];(t>0||E!==0)&&(c.push(R,D,B),T+=3),(e>0||E!==s-1)&&(c.push(D,z,B),T+=3)}h.addGroup(f,T,0),f+=T}function b(_){const S=g,T=new at,A=new I;let M=0;const E=_===!0?t:e,R=_===!0?1:-1;for(let z=1;z<=n;z++)u.push(0,m*R,0),d.push(0,R,0),p.push(.5,.5),g++;const D=g;for(let z=0;z<=n;z++){const N=z/n*l+o,H=Math.cos(N),G=Math.sin(N);A.x=E*G,A.y=m*R,A.z=E*H,u.push(A.x,A.y,A.z),d.push(0,R,0),T.x=H*.5+.5,T.y=G*.5*R+.5,p.push(T.x,T.y),g++}for(let z=0;z<n;z++){const B=S+z,N=D+z;_===!0?c.push(N,N+1,B):c.push(N+1,N,B),M+=3}h.addGroup(f,M,_===!0?1:2),f+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ui(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ni extends Ui{constructor(t=1,e=1,i=32,n=1,s=!1,r=0,o=Math.PI*2){super(0,t,e,i,n,s,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(t){return new Ni(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class rr extends xe{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const s=[],r=[];o(n),h(i),c(),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(s.slice(),3)),this.setAttribute("uv",new ne(r,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const b=new I,_=new I,S=new I;for(let T=0;T<e.length;T+=3)p(e[T+0],b),p(e[T+1],_),p(e[T+2],S),l(b,_,S,x)}function l(x,b,_,S){const T=S+1,A=[];for(let M=0;M<=T;M++){A[M]=[];const E=x.clone().lerp(_,M/T),R=b.clone().lerp(_,M/T),D=T-M;for(let z=0;z<=D;z++)z===0&&M===T?A[M][z]=E:A[M][z]=E.clone().lerp(R,z/D)}for(let M=0;M<T;M++)for(let E=0;E<2*(T-M)-1;E++){const R=Math.floor(E/2);E%2===0?(d(A[M][R+1]),d(A[M+1][R]),d(A[M][R])):(d(A[M][R+1]),d(A[M+1][R+1]),d(A[M+1][R]))}}function h(x){const b=new I;for(let _=0;_<s.length;_+=3)b.x=s[_+0],b.y=s[_+1],b.z=s[_+2],b.normalize().multiplyScalar(x),s[_+0]=b.x,s[_+1]=b.y,s[_+2]=b.z}function c(){const x=new I;for(let b=0;b<s.length;b+=3){x.x=s[b+0],x.y=s[b+1],x.z=s[b+2];const _=m(x)/2/Math.PI+.5,S=f(x)/Math.PI+.5;r.push(_,1-S)}g(),u()}function u(){for(let x=0;x<r.length;x+=6){const b=r[x+0],_=r[x+2],S=r[x+4],T=Math.max(b,_,S),A=Math.min(b,_,S);T>.9&&A<.1&&(b<.2&&(r[x+0]+=1),_<.2&&(r[x+2]+=1),S<.2&&(r[x+4]+=1))}}function d(x){s.push(x.x,x.y,x.z)}function p(x,b){const _=x*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function g(){const x=new I,b=new I,_=new I,S=new I,T=new at,A=new at,M=new at;for(let E=0,R=0;E<s.length;E+=9,R+=6){x.set(s[E+0],s[E+1],s[E+2]),b.set(s[E+3],s[E+4],s[E+5]),_.set(s[E+6],s[E+7],s[E+8]),T.set(r[R+0],r[R+1]),A.set(r[R+2],r[R+3]),M.set(r[R+4],r[R+5]),S.copy(x).add(b).add(_).divideScalar(3);const D=m(S);y(T,R+0,x,D),y(A,R+2,b,D),y(M,R+4,_,D)}}function y(x,b,_,S){S<0&&x.x===1&&(r[b]=x.x-1),_.x===0&&_.z===0&&(r[b]=S/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rr(t.vertices,t.indices,t.radius,t.detail)}}class ts extends rr{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ts(t.radius,t.detail)}}class wn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let n=0;const s=i.length;let r;e?r=e:r=t*i[s-1];let o=0,l=s-1,h;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),h=i[n]-r,h<0)o=n+1;else if(h>0)l=n-1;else{l=n;break}if(n=l,i[n]===r)return n/(s-1);const c=i[n],d=i[n+1]-c,p=(r-c)/d;return(n+p)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);const r=this.getPoint(n),o=this.getPoint(s),l=e||(r.isVector2?new at:new I);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new I,n=[],s=[],r=[],o=new I,l=new ue;for(let p=0;p<=t;p++){const g=p/t;n[p]=this.getTangentAt(g,new I)}s[0]=new I,r[0]=new I;let h=Number.MAX_VALUE;const c=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);c<=h&&(h=c,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),d<=h&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),r[0].crossVectors(n[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),r[p]=r[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(le(n[p-1].dot(n[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,g))}r[p].crossVectors(n[p],s[p])}if(e===!0){let p=Math.acos(le(s[0].dot(s[t]),-1,1));p/=t,n[0].dot(o.crossVectors(s[0],s[t]))>0&&(p=-p);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(n[g],p*g)),r[g].crossVectors(n[g],s[g])}return{tangents:n,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class dh extends wn{constructor(t=0,e=0,i=1,n=1,s=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new at){const i=e,n=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(r?s=0:s=n),this.aClockwise===!0&&!r&&(s===n?s=-n:s=s-n);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=h-this.aY;l=d*c-p*u+this.aX,h=d*u+p*c+this.aY}return i.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class C0 extends dh{constructor(t,e,i,n,s,r){super(t,e,i,i,n,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function fh(){let a=0,t=0,e=0,i=0;function n(s,r,o,l){a=s,t=o,e=-3*s+3*r-2*o-l,i=2*s-2*r+o+l}return{initCatmullRom:function(s,r,o,l,h){n(r,o,h*(o-s),h*(l-r))},initNonuniformCatmullRom:function(s,r,o,l,h,c,u){let d=(r-s)/h-(o-s)/(h+c)+(o-r)/c,p=(o-r)/c-(l-r)/(c+u)+(l-o)/u;d*=c,p*=c,n(r,o,d,p)},calc:function(s){const r=s*s,o=r*s;return a+t*s+e*r+i*o}}}const gu=new I,xu=new I,ml=new fh,gl=new fh,xl=new fh;class R0 extends wn{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new I){const i=e,n=this.points,s=n.length,r=(s-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let h,c;this.closed||o>0?h=n[(o-1)%s]:(xu.subVectors(n[0],n[1]).add(n[0]),h=xu);const u=n[o%s],d=n[(o+1)%s];if(this.closed||o+2<s?c=n[(o+2)%s]:(gu.subVectors(n[s-1],n[s-2]).add(n[s-1]),c=gu),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(h.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(c),p);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),ml.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,g,y,m),gl.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,g,y,m),xl.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,g,y,m)}else this.curveType==="catmullrom"&&(ml.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),gl.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),xl.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return i.set(ml.calc(l),gl.calc(l),xl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new I().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function vu(a,t,e,i,n){const s=(i-t)*.5,r=(n-e)*.5,o=a*a,l=a*o;return(2*e-2*i+s+r)*l+(-3*e+3*i-2*s-r)*o+s*a+e}function P0(a,t){const e=1-a;return e*e*t}function L0(a,t){return 2*(1-a)*a*t}function D0(a,t){return a*a*t}function Va(a,t,e,i){return P0(a,t)+L0(a,e)+D0(a,i)}function I0(a,t){const e=1-a;return e*e*e*t}function z0(a,t){const e=1-a;return 3*e*e*a*t}function N0(a,t){return 3*(1-a)*a*a*t}function U0(a,t){return a*a*a*t}function Wa(a,t,e,i,n){return I0(a,t)+z0(a,e)+N0(a,i)+U0(a,n)}class of extends wn{constructor(t=new at,e=new at,i=new at,n=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new at){const i=e,n=this.v0,s=this.v1,r=this.v2,o=this.v3;return i.set(Wa(t,n.x,s.x,r.x,o.x),Wa(t,n.y,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class F0 extends wn{constructor(t=new I,e=new I,i=new I,n=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new I){const i=e,n=this.v0,s=this.v1,r=this.v2,o=this.v3;return i.set(Wa(t,n.x,s.x,r.x,o.x),Wa(t,n.y,s.y,r.y,o.y),Wa(t,n.z,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class lf extends wn{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class O0 extends wn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cf extends wn{constructor(t=new at,e=new at,i=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new at){const i=e,n=this.v0,s=this.v1,r=this.v2;return i.set(Va(t,n.x,s.x,r.x),Va(t,n.y,s.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class k0 extends wn{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){const i=e,n=this.v0,s=this.v1,r=this.v2;return i.set(Va(t,n.x,s.x,r.x),Va(t,n.y,s.y,r.y),Va(t,n.z,s.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hf extends wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){const i=e,n=this.points,s=(n.length-1)*t,r=Math.floor(s),o=s-r,l=n[r===0?r:r-1],h=n[r],c=n[r>n.length-2?n.length-1:r+1],u=n[r>n.length-3?n.length-1:r+2];return i.set(vu(o,l.x,h.x,c.x,u.x),vu(o,l.y,h.y,c.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new at().fromArray(n))}return this}}var Dc=Object.freeze({__proto__:null,ArcCurve:C0,CatmullRomCurve3:R0,CubicBezierCurve:of,CubicBezierCurve3:F0,EllipseCurve:dh,LineCurve:lf,LineCurve3:O0,QuadraticBezierCurve:cf,QuadraticBezierCurve3:k0,SplineCurve:hf});class B0 extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dc[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),n=this.getCurveLengths();let s=0;for(;s<n.length;){if(n[s]>=i){const r=n[s]-i,o=this.curves[s],l=o.getLength(),h=l===0?0:1-r/l;return o.getPointAt(h,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let n=0,s=this.curves;n<s.length;n++){const r=s[n],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(o);for(let h=0;h<l.length;h++){const c=l[h];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(new Dc[n.type]().fromJSON(n))}return this}}class yu extends B0{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new lf(this.currentPoint.clone(),new at(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){const s=new cf(this.currentPoint.clone(),new at(t,e),new at(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,s,r){const o=new of(this.currentPoint.clone(),new at(t,e),new at(i,n),new at(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new hf(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,s,r){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,s,r),this}absarc(t,e,i,n,s,r){return this.absellipse(t,e,i,i,n,s,r),this}ellipse(t,e,i,n,s,r,o,l){const h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,i,n,s,r,o,l),this}absellipse(t,e,i,n,s,r,o,l){const h=new dh(t,e,i,n,s,r,o,l);if(this.curves.length>0){const u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);const c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class uf extends yu{constructor(t){super(t),this.uuid=yn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(new yu().fromJSON(n))}return this}}function H0(a,t,e=2){const i=t&&t.length,n=i?t[0]*e:a.length;let s=df(a,0,n,e,!0);const r=[];if(!s||s.next===s.prev)return r;let o,l,h;if(i&&(s=q0(a,t,s,e)),a.length>80*e){o=a[0],l=a[1];let c=o,u=l;for(let d=e;d<n;d+=e){const p=a[d],g=a[d+1];p<o&&(o=p),g<l&&(l=g),p>c&&(c=p),g>u&&(u=g)}h=Math.max(c-o,u-l),h=h!==0?32767/h:0}return tr(s,r,e,o,l,h,0),r}function df(a,t,e,i,n){let s;if(n===nm(a,t,e,i)>0)for(let r=t;r<e;r+=i)s=_u(r/i|0,a[r],a[r+1],s);else for(let r=e-i;r>=t;r-=i)s=_u(r/i|0,a[r],a[r+1],s);return s&&ca(s,s.next)&&(ir(s),s=s.next),s}function As(a,t){if(!a)return a;t||(t=a);let e=a,i;do if(i=!1,!e.steiner&&(ca(e,e.next)||Oe(e.prev,e,e.next)===0)){if(ir(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function tr(a,t,e,i,n,s,r){if(!a)return;!r&&s&&j0(a,i,n,s);let o=a;for(;a.prev!==a.next;){const l=a.prev,h=a.next;if(s?V0(a,i,n,s):G0(a)){t.push(l.i,a.i,h.i),ir(a),a=h.next,o=h.next;continue}if(a=h,a===o){r?r===1?(a=W0(As(a),t),tr(a,t,e,i,n,s,2)):r===2&&X0(a,t,e,i,n,s):tr(As(a),t,e,i,n,s,1);break}}}function G0(a){const t=a.prev,e=a,i=a.next;if(Oe(t,e,i)>=0)return!1;const n=t.x,s=e.x,r=i.x,o=t.y,l=e.y,h=i.y,c=Math.min(n,s,r),u=Math.min(o,l,h),d=Math.max(n,s,r),p=Math.max(o,l,h);let g=i.next;for(;g!==t;){if(g.x>=c&&g.x<=d&&g.y>=u&&g.y<=p&&Ua(n,o,s,l,r,h,g.x,g.y)&&Oe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function V0(a,t,e,i){const n=a.prev,s=a,r=a.next;if(Oe(n,s,r)>=0)return!1;const o=n.x,l=s.x,h=r.x,c=n.y,u=s.y,d=r.y,p=Math.min(o,l,h),g=Math.min(c,u,d),y=Math.max(o,l,h),m=Math.max(c,u,d),f=Ic(p,g,t,e,i),x=Ic(y,m,t,e,i);let b=a.prevZ,_=a.nextZ;for(;b&&b.z>=f&&_&&_.z<=x;){if(b.x>=p&&b.x<=y&&b.y>=g&&b.y<=m&&b!==n&&b!==r&&Ua(o,c,l,u,h,d,b.x,b.y)&&Oe(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=p&&_.x<=y&&_.y>=g&&_.y<=m&&_!==n&&_!==r&&Ua(o,c,l,u,h,d,_.x,_.y)&&Oe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=f;){if(b.x>=p&&b.x<=y&&b.y>=g&&b.y<=m&&b!==n&&b!==r&&Ua(o,c,l,u,h,d,b.x,b.y)&&Oe(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=x;){if(_.x>=p&&_.x<=y&&_.y>=g&&_.y<=m&&_!==n&&_!==r&&Ua(o,c,l,u,h,d,_.x,_.y)&&Oe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function W0(a,t){let e=a;do{const i=e.prev,n=e.next.next;!ca(i,n)&&pf(i,e,e.next,n)&&er(i,n)&&er(n,i)&&(t.push(i.i,e.i,n.i),ir(e),ir(e.next),e=a=n),e=e.next}while(e!==a);return As(e)}function X0(a,t,e,i,n,s){let r=a;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&tm(r,o)){let l=mf(r,o);r=As(r,r.next),l=As(l,l.next),tr(r,t,e,i,n,s,0),tr(l,t,e,i,n,s,0);return}o=o.next}r=r.next}while(r!==a)}function q0(a,t,e,i){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s]*i,l=s<r-1?t[s+1]*i:a.length,h=df(a,o,l,i,!1);h===h.next&&(h.steiner=!0),n.push($0(h))}n.sort(Y0);for(let s=0;s<n.length;s++)e=K0(n[s],e);return e}function Y0(a,t){let e=a.x-t.x;if(e===0&&(e=a.y-t.y,e===0)){const i=(a.next.y-a.y)/(a.next.x-a.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function K0(a,t){const e=Z0(a,t);if(!e)return t;const i=mf(e,a);return As(i,i.next),As(e,e.next)}function Z0(a,t){let e=t;const i=a.x,n=a.y;let s=-1/0,r;if(ca(a,e))return e;do{if(ca(a,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){const u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>s&&(s=u,r=e.x<e.next.x?e:e.next,u===i))return r}e=e.next}while(e!==t);if(!r)return null;const o=r,l=r.x,h=r.y;let c=1/0;e=r;do{if(i>=e.x&&e.x>=l&&i!==e.x&&ff(n<h?i:s,n,l,h,n<h?s:i,n,e.x,e.y)){const u=Math.abs(n-e.y)/(i-e.x);er(e,a)&&(u<c||u===c&&(e.x>r.x||e.x===r.x&&J0(r,e)))&&(r=e,c=u)}e=e.next}while(e!==o);return r}function J0(a,t){return Oe(a.prev,a,t.prev)<0&&Oe(t.next,a,a.next)<0}function j0(a,t,e,i){let n=a;do n.z===0&&(n.z=Ic(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==a);n.prevZ.nextZ=null,n.prevZ=null,Q0(n)}function Q0(a){let t,e=1;do{let i=a,n;a=null;let s=null;for(t=0;i;){t++;let r=i,o=0;for(let h=0;h<e&&(o++,r=r.nextZ,!!r);h++);let l=e;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||i.z<=r.z)?(n=i,i=i.nextZ,o--):(n=r,r=r.nextZ,l--),s?s.nextZ=n:a=n,n.prevZ=s,s=n;i=r}s.nextZ=null,e*=2}while(t>1);return a}function Ic(a,t,e,i,n){return a=(a-e)*n|0,t=(t-i)*n|0,a=(a|a<<8)&16711935,a=(a|a<<4)&252645135,a=(a|a<<2)&858993459,a=(a|a<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,a|t<<1}function $0(a){let t=a,e=a;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==a);return e}function ff(a,t,e,i,n,s,r,o){return(n-r)*(t-o)>=(a-r)*(s-o)&&(a-r)*(i-o)>=(e-r)*(t-o)&&(e-r)*(s-o)>=(n-r)*(i-o)}function Ua(a,t,e,i,n,s,r,o){return!(a===r&&t===o)&&ff(a,t,e,i,n,s,r,o)}function tm(a,t){return a.next.i!==t.i&&a.prev.i!==t.i&&!em(a,t)&&(er(a,t)&&er(t,a)&&im(a,t)&&(Oe(a.prev,a,t.prev)||Oe(a,t.prev,t))||ca(a,t)&&Oe(a.prev,a,a.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(a,t,e){return(t.y-a.y)*(e.x-t.x)-(t.x-a.x)*(e.y-t.y)}function ca(a,t){return a.x===t.x&&a.y===t.y}function pf(a,t,e,i){const n=Or(Oe(a,t,e)),s=Or(Oe(a,t,i)),r=Or(Oe(e,i,a)),o=Or(Oe(e,i,t));return!!(n!==s&&r!==o||n===0&&Fr(a,e,t)||s===0&&Fr(a,i,t)||r===0&&Fr(e,a,i)||o===0&&Fr(e,t,i))}function Fr(a,t,e){return t.x<=Math.max(a.x,e.x)&&t.x>=Math.min(a.x,e.x)&&t.y<=Math.max(a.y,e.y)&&t.y>=Math.min(a.y,e.y)}function Or(a){return a>0?1:a<0?-1:0}function em(a,t){let e=a;do{if(e.i!==a.i&&e.next.i!==a.i&&e.i!==t.i&&e.next.i!==t.i&&pf(e,e.next,a,t))return!0;e=e.next}while(e!==a);return!1}function er(a,t){return Oe(a.prev,a,a.next)<0?Oe(a,t,a.next)>=0&&Oe(a,a.prev,t)>=0:Oe(a,t,a.prev)<0||Oe(a,a.next,t)<0}function im(a,t){let e=a,i=!1;const n=(a.x+t.x)/2,s=(a.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&n<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==a);return i}function mf(a,t){const e=zc(a.i,a.x,a.y),i=zc(t.i,t.x,t.y),n=a.next,s=t.prev;return a.next=t,t.prev=a,e.next=n,n.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function _u(a,t,e,i){const n=zc(a,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function ir(a){a.next.prev=a.prev,a.prev.next=a.next,a.prevZ&&(a.prevZ.nextZ=a.nextZ),a.nextZ&&(a.nextZ.prevZ=a.prevZ)}function zc(a,t,e){return{i:a,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function nm(a,t,e,i){let n=0;for(let s=t,r=e-i;s<e;s+=i)n+=(a[r]-a[s])*(a[s+1]+a[r+1]),r=s;return n}class sm{static triangulate(t,e,i=2){return H0(t,e,i)}}class ea{static area(t){const e=t.length;let i=0;for(let n=e-1,s=0;s<e;n=s++)i+=t[n].x*t[s].y-t[s].x*t[n].y;return i*.5}static isClockWise(t){return ea.area(t)<0}static triangulateShape(t,e){const i=[],n=[],s=[];Mu(t),bu(i,t);let r=t.length;e.forEach(Mu);for(let l=0;l<e.length;l++)n.push(r),r+=e[l].length,bu(i,e[l]);const o=sm.triangulate(i,n);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function Mu(a){const t=a.length;t>2&&a[t-1].equals(a[0])&&a.pop()}function bu(a,t){for(let e=0;e<t.length;e++)a.push(t[e].x),a.push(t[e].y)}class ph extends xe{constructor(t=new uf([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,n=[],s=[];for(let o=0,l=t.length;o<l;o++){const h=t[o];r(h)}this.setAttribute("position",new ne(n,3)),this.setAttribute("uv",new ne(s,2)),this.computeVertexNormals();function r(o){const l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:am;let b,_=!1,S,T,A,M;if(f){b=f.getSpacedPoints(c),_=!0,d=!1;const et=f.isCatmullRomCurve3?f.closed:!1;S=f.computeFrenetFrames(c,et),T=new I,A=new I,M=new I}d||(m=0,p=0,g=0,y=0);const E=o.extractPoints(h);let R=E.shape;const D=E.holes;if(!ea.isClockWise(R)){R=R.reverse();for(let et=0,rt=D.length;et<rt;et++){const lt=D[et];ea.isClockWise(lt)&&(D[et]=lt.reverse())}}function B(et){const lt=10000000000000001e-36;let ct=et[0];for(let ft=1;ft<=et.length;ft++){const Vt=ft%et.length,ut=et[Vt],Ot=ut.x-ct.x,Yt=ut.y-ct.y,U=Ot*Ot+Yt*Yt,de=Math.max(Math.abs(ut.x),Math.abs(ut.y),Math.abs(ct.x),Math.abs(ct.y)),ie=lt*de*de;if(U<=ie){et.splice(Vt,1),ft--;continue}ct=ut}}B(R),D.forEach(B);const N=D.length,H=R;for(let et=0;et<N;et++){const rt=D[et];R=R.concat(rt)}function G(et,rt,lt){return rt||fe("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(rt,lt)}const W=R.length;function it(et,rt,lt){let ct,ft,Vt;const ut=et.x-rt.x,Ot=et.y-rt.y,Yt=lt.x-et.x,U=lt.y-et.y,de=ut*ut+Ot*Ot,ie=ut*U-Ot*Yt;if(Math.abs(ie)>Number.EPSILON){const L=Math.sqrt(de),w=Math.sqrt(Yt*Yt+U*U),V=rt.x-Ot/L,X=rt.y+ut/L,Q=lt.x-U/w,dt=lt.y+Yt/w,gt=((Q-V)*U-(dt-X)*Yt)/(ut*U-Ot*Yt);ct=V+ut*gt-et.x,ft=X+Ot*gt-et.y;const tt=ct*ct+ft*ft;if(tt<=2)return new at(ct,ft);Vt=Math.sqrt(tt/2)}else{let L=!1;ut>Number.EPSILON?Yt>Number.EPSILON&&(L=!0):ut<-Number.EPSILON?Yt<-Number.EPSILON&&(L=!0):Math.sign(Ot)===Math.sign(U)&&(L=!0),L?(ct=-Ot,ft=ut,Vt=Math.sqrt(de)):(ct=ut,ft=Ot,Vt=Math.sqrt(de/2))}return new at(ct/Vt,ft/Vt)}const F=[];for(let et=0,rt=H.length,lt=rt-1,ct=et+1;et<rt;et++,lt++,ct++)lt===rt&&(lt=0),ct===rt&&(ct=0),F[et]=it(H[et],H[lt],H[ct]);const K=[];let j,wt=F.concat();for(let et=0,rt=N;et<rt;et++){const lt=D[et];j=[];for(let ct=0,ft=lt.length,Vt=ft-1,ut=ct+1;ct<ft;ct++,Vt++,ut++)Vt===ft&&(Vt=0),ut===ft&&(ut=0),j[ct]=it(lt[ct],lt[Vt],lt[ut]);K.push(j),wt=wt.concat(j)}let pt;if(m===0)pt=ea.triangulateShape(H,D);else{const et=[],rt=[];for(let lt=0;lt<m;lt++){const ct=lt/m,ft=p*Math.cos(ct*Math.PI/2),Vt=g*Math.sin(ct*Math.PI/2)+y;for(let ut=0,Ot=H.length;ut<Ot;ut++){const Yt=G(H[ut],F[ut],Vt);ht(Yt.x,Yt.y,-ft),ct===0&&et.push(Yt)}for(let ut=0,Ot=N;ut<Ot;ut++){const Yt=D[ut];j=K[ut];const U=[];for(let de=0,ie=Yt.length;de<ie;de++){const L=G(Yt[de],j[de],Vt);ht(L.x,L.y,-ft),ct===0&&U.push(L)}ct===0&&rt.push(U)}}pt=ea.triangulateShape(et,rt)}const te=pt.length,qt=g+y;for(let et=0;et<W;et++){const rt=d?G(R[et],wt[et],qt):R[et];_?(A.copy(S.normals[0]).multiplyScalar(rt.x),T.copy(S.binormals[0]).multiplyScalar(rt.y),M.copy(b[0]).add(A).add(T),ht(M.x,M.y,M.z)):ht(rt.x,rt.y,0)}for(let et=1;et<=c;et++)for(let rt=0;rt<W;rt++){const lt=d?G(R[rt],wt[rt],qt):R[rt];_?(A.copy(S.normals[et]).multiplyScalar(lt.x),T.copy(S.binormals[et]).multiplyScalar(lt.y),M.copy(b[et]).add(A).add(T),ht(M.x,M.y,M.z)):ht(lt.x,lt.y,u/c*et)}for(let et=m-1;et>=0;et--){const rt=et/m,lt=p*Math.cos(rt*Math.PI/2),ct=g*Math.sin(rt*Math.PI/2)+y;for(let ft=0,Vt=H.length;ft<Vt;ft++){const ut=G(H[ft],F[ft],ct);ht(ut.x,ut.y,u+lt)}for(let ft=0,Vt=D.length;ft<Vt;ft++){const ut=D[ft];j=K[ft];for(let Ot=0,Yt=ut.length;Ot<Yt;Ot++){const U=G(ut[Ot],j[Ot],ct);_?ht(U.x,U.y+b[c-1].y,b[c-1].x+lt):ht(U.x,U.y,u+lt)}}}Kt(),Z();function Kt(){const et=n.length/3;if(d){let rt=0,lt=W*rt;for(let ct=0;ct<te;ct++){const ft=pt[ct];Ct(ft[2]+lt,ft[1]+lt,ft[0]+lt)}rt=c+m*2,lt=W*rt;for(let ct=0;ct<te;ct++){const ft=pt[ct];Ct(ft[0]+lt,ft[1]+lt,ft[2]+lt)}}else{for(let rt=0;rt<te;rt++){const lt=pt[rt];Ct(lt[2],lt[1],lt[0])}for(let rt=0;rt<te;rt++){const lt=pt[rt];Ct(lt[0]+W*c,lt[1]+W*c,lt[2]+W*c)}}i.addGroup(et,n.length/3-et,0)}function Z(){const et=n.length/3;let rt=0;$(H,rt),rt+=H.length;for(let lt=0,ct=D.length;lt<ct;lt++){const ft=D[lt];$(ft,rt),rt+=ft.length}i.addGroup(et,n.length/3-et,1)}function $(et,rt){let lt=et.length;for(;--lt>=0;){const ct=lt;let ft=lt-1;ft<0&&(ft=et.length-1);for(let Vt=0,ut=c+m*2;Vt<ut;Vt++){const Ot=W*Vt,Yt=W*(Vt+1),U=rt+ct+Ot,de=rt+ft+Ot,ie=rt+ft+Yt,L=rt+ct+Yt;mt(U,de,ie,L)}}}function ht(et,rt,lt){l.push(et),l.push(rt),l.push(lt)}function Ct(et,rt,lt){zt(et),zt(rt),zt(lt);const ct=n.length/3,ft=x.generateTopUV(i,n,ct-3,ct-2,ct-1);se(ft[0]),se(ft[1]),se(ft[2])}function mt(et,rt,lt,ct){zt(et),zt(rt),zt(ct),zt(rt),zt(lt),zt(ct);const ft=n.length/3,Vt=x.generateSideWallUV(i,n,ft-6,ft-3,ft-2,ft-1);se(Vt[0]),se(Vt[1]),se(Vt[3]),se(Vt[1]),se(Vt[2]),se(Vt[3])}function zt(et){n.push(l[et*3+0]),n.push(l[et*3+1]),n.push(l[et*3+2])}function se(et){s.push(et.x),s.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return rm(e,i,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];i.push(o)}const n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Dc[n.type]().fromJSON(n)),new ph(i,t.options)}}const am={generateTopUV:function(a,t,e,i,n){const s=t[e*3],r=t[e*3+1],o=t[i*3],l=t[i*3+1],h=t[n*3],c=t[n*3+1];return[new at(s,r),new at(o,l),new at(h,c)]},generateSideWallUV:function(a,t,e,i,n,s){const r=t[e*3],o=t[e*3+1],l=t[e*3+2],h=t[i*3],c=t[i*3+1],u=t[i*3+2],d=t[n*3],p=t[n*3+1],g=t[n*3+2],y=t[s*3],m=t[s*3+1],f=t[s*3+2];return Math.abs(o-c)<Math.abs(r-h)?[new at(r,1-l),new at(h,1-u),new at(d,1-g),new at(y,1-f)]:[new at(o,1-l),new at(c,1-u),new at(p,1-g),new at(m,1-f)]}};function rm(a,t,e){if(e.shapes=[],Array.isArray(a))for(let i=0,n=a.length;i<n;i++){const s=a[i];e.shapes.push(s.uuid)}else e.shapes.push(a.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Uo extends rr{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Uo(t.radius,t.detail)}}class Fo extends rr{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Fo(t.radius,t.detail)}}class or extends xe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const s=t/2,r=e/2,o=Math.floor(i),l=Math.floor(n),h=o+1,c=l+1,u=t/o,d=e/l,p=[],g=[],y=[],m=[];for(let f=0;f<c;f++){const x=f*d-r;for(let b=0;b<h;b++){const _=b*u-s;g.push(_,-x,0),y.push(0,0,1),m.push(b/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<o;x++){const b=x+h*f,_=x+h*(f+1),S=x+1+h*(f+1),T=x+1+h*f;p.push(b,_,T),p.push(_,S,T)}this.setIndex(p),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(y,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new or(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ls extends xe{constructor(t=.5,e=1,i=32,n=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:r},i=Math.max(3,i),n=Math.max(1,n);const o=[],l=[],h=[],c=[];let u=t;const d=(e-t)/n,p=new I,g=new at;for(let y=0;y<=n;y++){for(let m=0;m<=i;m++){const f=s+m/i*r;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),h.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,c.push(g.x,g.y)}u+=d}for(let y=0;y<n;y++){const m=y*(i+1);for(let f=0;f<i;f++){const x=f+m,b=x,_=x+i+1,S=x+i+2,T=x+1;o.push(b,_,T),o.push(_,S,T)}}this.setIndex(o),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ls(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class qe extends xe{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let h=0;const c=[],u=new I,d=new I,p=[],g=[],y=[],m=[];for(let f=0;f<=i;f++){const x=[],b=f/i,_=r+b*o,S=t*Math.cos(_),T=Math.sqrt(t*t-S*S);let A=0;f===0&&r===0?A=.5/e:f===i&&l===Math.PI&&(A=-.5/e);for(let M=0;M<=e;M++){const E=M/e,R=n+E*s;u.x=-T*Math.cos(R),u.y=S,u.z=T*Math.sin(R),g.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),m.push(E+A,1-b),x.push(h++)}c.push(x)}for(let f=0;f<i;f++)for(let x=0;x<e;x++){const b=c[f][x+1],_=c[f][x],S=c[f+1][x],T=c[f+1][x+1];(f!==0||r>0)&&p.push(b,_,T),(f!==i-1||l<Math.PI)&&p.push(_,S,T)}this.setIndex(p),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(y,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Pi extends xe{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s,thetaStart:r,thetaLength:o},i=Math.floor(i),n=Math.floor(n);const l=[],h=[],c=[],u=[],d=new I,p=new I,g=new I;for(let y=0;y<=i;y++){const m=r+y/i*o;for(let f=0;f<=n;f++){const x=f/n*s;p.x=(t+e*Math.cos(m))*Math.cos(x),p.y=(t+e*Math.cos(m))*Math.sin(x),p.z=e*Math.sin(m),h.push(p.x,p.y,p.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),g.subVectors(p,d).normalize(),c.push(g.x,g.y,g.z),u.push(f/n),u.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=n;m++){const f=(n+1)*y+m-1,x=(n+1)*(y-1)+m-1,b=(n+1)*(y-1)+m,_=(n+1)*y+m;l.push(f,x,_),l.push(x,b,_)}this.setIndex(l),this.setAttribute("position",new ne(h,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function ha(a){const t={};for(const e in a){t[e]={};for(const i in a[e]){const n=a[e][i];if(Su(n))n.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Su(n[0])){const s=[];for(let r=0,o=n.length;r<o;r++)s[r]=n[r].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function yi(a){const t={};for(let e=0;e<a.length;e++){const i=ha(a[e]);for(const n in i)t[n]=i[n]}return t}function Su(a){return a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)}function om(a){const t=[];for(let e=0;e<a.length;e++)t.push(a[e].clone());return t}function gf(a){const t=a.getRenderTarget();return t===null?a.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}const Di={clone:ha,merge:yi};var lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class be extends Bn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lm,this.fragmentShader=cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ha(t.uniforms),this.uniformsGroups=om(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new St().setHex(n.value);break;case"v2":this.uniforms[i].value=new at().fromArray(n.value);break;case"v3":this.uniforms[i].value=new I().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Fe().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Qt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ue().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class xf extends be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Se extends Bn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class hm extends Bn{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class um extends Bn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class dm extends Bn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class mh extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new St(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class fm extends mh{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const vl=new ue,wu=new I,Eu=new I;class vf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=Ei,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lh,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;wu.setFromMatrixPosition(t.matrixWorld),e.position.copy(wu),Eu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Eu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){vl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(vl,t.coordinateSystem,t.reversedDepth);const s=this._frameExtents,r=n?n.z/s.x:1,o=n?n.w/s.y:1,l=n?n.x/s.x:0,h=n?n.y/s.y:0;t.coordinateSystem===ja||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(vl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const kr=new I,Br=new kn,hn=new I;class yf extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(kr,Br,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kr,Br,hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(kr,Br,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kr,Br,hn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Kn=new I,Tu=new at,Au=new at;class Li extends yf{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Qa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qa*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z)}getViewSize(t,e){return this.getViewBounds(t,Tu,Au),e.subVectors(Au,Tu)}setViewOffset(t,e,i,n,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ba*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,h=r.fullHeight;s+=r.offsetX*n/l,e-=r.offsetY*i/h,n*=r.width/l,i*=r.height/h}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class pm extends vf{constructor(){super(new Li(90,1,.5,500)),this.isPointLightShadow=!0}}class mm extends mh{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new pm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Oo extends yf{constructor(t=-1,e=1,i=1,n=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-t,r=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,r=s+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class gm extends vf{constructor(){super(new Oo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xm extends mh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new gm}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Zs=-90,Js=1;class vm extends ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Li(Zs,Js,t,e);n.layers=this.layers,this.add(n);const s=new Li(Zs,Js,t,e);s.layers=this.layers,this.add(s);const r=new Li(Zs,Js,t,e);r.layers=this.layers,this.add(r);const o=new Li(Zs,Js,t,e);o.layers=this.layers,this.add(o);const l=new Li(Zs,Js,t,e);l.layers=this.layers,this.add(l);const h=new Li(Zs,Js,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,s,r,o,l]=e;for(const h of e)this.remove(h);if(t===xn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ja)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(u,d,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class ym extends Li{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class _m{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Mm.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Mm(){this._document.hidden===!1&&this.reset()}const Ch=class Ch{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){const s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=n,this}};Ch.prototype.isMatrix2=!0;let Cu=Ch;function Ru(a,t,e,i){const n=bm(i);switch(e){case Yd:return a*t;case jc:return a*t/n.components*n.byteLength;case Qc:return a*t/n.components*n.byteLength;case Ts:return a*t*2/n.components*n.byteLength;case $c:return a*t*2/n.components*n.byteLength;case Kd:return a*t*3/n.components*n.byteLength;case Ki:return a*t*4/n.components*n.byteLength;case th:return a*t*4/n.components*n.byteLength;case so:case ao:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case ro:case oo:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case ic:case sc:return Math.max(a,16)*Math.max(t,8)/4;case ec:case nc:return Math.max(a,8)*Math.max(t,8)/2;case ac:case rc:case lc:case cc:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case oc:case fo:case hc:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case dc:return Math.floor((a+4)/5)*Math.floor((t+3)/4)*16;case fc:return Math.floor((a+4)/5)*Math.floor((t+4)/5)*16;case pc:return Math.floor((a+5)/6)*Math.floor((t+4)/5)*16;case mc:return Math.floor((a+5)/6)*Math.floor((t+5)/6)*16;case gc:return Math.floor((a+7)/8)*Math.floor((t+4)/5)*16;case xc:return Math.floor((a+7)/8)*Math.floor((t+5)/6)*16;case vc:return Math.floor((a+7)/8)*Math.floor((t+7)/8)*16;case yc:return Math.floor((a+9)/10)*Math.floor((t+4)/5)*16;case _c:return Math.floor((a+9)/10)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((a+9)/10)*Math.floor((t+7)/8)*16;case bc:return Math.floor((a+9)/10)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((a+11)/12)*Math.floor((t+9)/10)*16;case wc:return Math.floor((a+11)/12)*Math.floor((t+11)/12)*16;case Ec:case Tc:case Ac:return Math.ceil(a/4)*Math.ceil(t/4)*16;case Cc:case Rc:return Math.ceil(a/4)*Math.ceil(t/4)*8;case po:case Pc:return Math.ceil(a/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bm(a){switch(a){case Ei:case Vd:return{byteLength:1,components:1};case Ja:case Wd:case Qe:return{byteLength:2,components:1};case Zc:case Jc:return{byteLength:2,components:4};case _n:case Kc:case an:return{byteLength:4,components:1};case Xd:case qd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hc}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function _f(){let a=null,t=!1,e=null,i=null;function n(s,r){i=a.requestAnimationFrame(n),e(s,r)}return{start:function(){t!==!0&&e!==null&&a!==null&&(i=a.requestAnimationFrame(n),t=!0)},stop:function(){a!==null&&a.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){a=s}}}function Sm(a){const t=new WeakMap;function e(o,l){const h=o.array,c=o.usage,u=h.byteLength,d=a.createBuffer();a.bindBuffer(l,d),a.bufferData(l,h,c),o.onUploadCallback();let p;if(h instanceof Float32Array)p=a.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=a.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?p=a.HALF_FLOAT:p=a.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=a.SHORT;else if(h instanceof Uint32Array)p=a.UNSIGNED_INT;else if(h instanceof Int32Array)p=a.INT;else if(h instanceof Int8Array)p=a.BYTE;else if(h instanceof Uint8Array)p=a.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,h){const c=l.array,u=l.updateRanges;if(a.bindBuffer(h,o),u.length===0)a.bufferSubData(h,0,c);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],y=u[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,u[d]=y)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const y=u[p];a.bufferSubData(h,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(a.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:n,remove:s,update:r}}var wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Em=`#ifdef USE_ALPHAHASH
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
#endif`,Tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pm=`#ifdef USE_AOMAP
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
#endif`,Lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dm=`#ifdef USE_BATCHING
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
#endif`,Im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Um=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fm=`#ifdef USE_IRIDESCENCE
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
#endif`,Om=`#ifdef USE_BUMPMAP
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
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ym=`#define PI 3.141592653589793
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
} // validated`,Km=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Zm=`vec3 transformedNormal = objectNormal;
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
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tg="gl_FragColor = linearToOutputTexel( gl_FragColor );",eg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ig=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ug=`#ifdef USE_GRADIENTMAP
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
}`,dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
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
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,bg=`uniform sampler2D dfgLUT;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,Sg=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,wg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tg=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zg=`#if defined( USE_POINTS_UV )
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
#endif`,Ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Og=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bg=`#ifdef USE_MORPHTARGETS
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
#endif`,Hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Yg=`#ifdef USE_NORMALMAP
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
#endif`,Kg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$g=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ex=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ix=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cx=`float getShadowMask() {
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
}`,hx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ux=`#ifdef USE_SKINNING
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
#endif`,dx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fx=`#ifdef USE_SKINNING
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
#endif`,px=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vx=`#ifdef USE_TRANSMISSION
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
#endif`,yx=`#ifdef USE_TRANSMISSION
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
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ex=`uniform sampler2D t2D;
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ax=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Px=`#include <common>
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
}`,Lx=`#if DEPTH_PACKING == 3200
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
}`,Dx=`#define DISTANCE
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
}`,Ix=`#define DISTANCE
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ux=`uniform float scale;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Ox=`#include <common>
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
}`,kx=`uniform vec3 diffuse;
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
}`,Bx=`#define LAMBERT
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
}`,Hx=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,Gx=`#define MATCAP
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
}`,Vx=`#define MATCAP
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
}`,Wx=`#define NORMAL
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
}`,Xx=`#define NORMAL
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
}`,qx=`#define PHONG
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
}`,Yx=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,Kx=`#define STANDARD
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
}`,Zx=`#define STANDARD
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
#include <cube_uv_reflection_fragment>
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
}`,Jx=`#define TOON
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
}`,jx=`#define TOON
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
}`,Qx=`uniform float size;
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
}`,$x=`uniform vec3 diffuse;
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
}`,tv=`#include <common>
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
}`,ev=`uniform vec3 color;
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
}`,iv=`uniform float rotation;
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
}`,nv=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:wm,alphahash_pars_fragment:Em,alphamap_fragment:Tm,alphamap_pars_fragment:Am,alphatest_fragment:Cm,alphatest_pars_fragment:Rm,aomap_fragment:Pm,aomap_pars_fragment:Lm,batching_pars_vertex:Dm,batching_vertex:Im,begin_vertex:zm,beginnormal_vertex:Nm,bsdfs:Um,iridescence_fragment:Fm,bumpmap_pars_fragment:Om,clipping_planes_fragment:km,clipping_planes_pars_fragment:Bm,clipping_planes_pars_vertex:Hm,clipping_planes_vertex:Gm,color_fragment:Vm,color_pars_fragment:Wm,color_pars_vertex:Xm,color_vertex:qm,common:Ym,cube_uv_reflection_fragment:Km,defaultnormal_vertex:Zm,displacementmap_pars_vertex:Jm,displacementmap_vertex:jm,emissivemap_fragment:Qm,emissivemap_pars_fragment:$m,colorspace_fragment:tg,colorspace_pars_fragment:eg,envmap_fragment:ig,envmap_common_pars_fragment:ng,envmap_pars_fragment:sg,envmap_pars_vertex:ag,envmap_physical_pars_fragment:gg,envmap_vertex:rg,fog_vertex:og,fog_pars_vertex:lg,fog_fragment:cg,fog_pars_fragment:hg,gradientmap_pars_fragment:ug,lightmap_pars_fragment:dg,lights_lambert_fragment:fg,lights_lambert_pars_fragment:pg,lights_pars_begin:mg,lights_toon_fragment:xg,lights_toon_pars_fragment:vg,lights_phong_fragment:yg,lights_phong_pars_fragment:_g,lights_physical_fragment:Mg,lights_physical_pars_fragment:bg,lights_fragment_begin:Sg,lights_fragment_maps:wg,lights_fragment_end:Eg,lightprobes_pars_fragment:Tg,logdepthbuf_fragment:Ag,logdepthbuf_pars_fragment:Cg,logdepthbuf_pars_vertex:Rg,logdepthbuf_vertex:Pg,map_fragment:Lg,map_pars_fragment:Dg,map_particle_fragment:Ig,map_particle_pars_fragment:zg,metalnessmap_fragment:Ng,metalnessmap_pars_fragment:Ug,morphinstance_vertex:Fg,morphcolor_vertex:Og,morphnormal_vertex:kg,morphtarget_pars_vertex:Bg,morphtarget_vertex:Hg,normal_fragment_begin:Gg,normal_fragment_maps:Vg,normal_pars_fragment:Wg,normal_pars_vertex:Xg,normal_vertex:qg,normalmap_pars_fragment:Yg,clearcoat_normal_fragment_begin:Kg,clearcoat_normal_fragment_maps:Zg,clearcoat_pars_fragment:Jg,iridescence_pars_fragment:jg,opaque_fragment:Qg,packing:$g,premultiplied_alpha_fragment:tx,project_vertex:ex,dithering_fragment:ix,dithering_pars_fragment:nx,roughnessmap_fragment:sx,roughnessmap_pars_fragment:ax,shadowmap_pars_fragment:rx,shadowmap_pars_vertex:ox,shadowmap_vertex:lx,shadowmask_pars_fragment:cx,skinbase_vertex:hx,skinning_pars_vertex:ux,skinning_vertex:dx,skinnormal_vertex:fx,specularmap_fragment:px,specularmap_pars_fragment:mx,tonemapping_fragment:gx,tonemapping_pars_fragment:xx,transmission_fragment:vx,transmission_pars_fragment:yx,uv_pars_fragment:_x,uv_pars_vertex:Mx,uv_vertex:bx,worldpos_vertex:Sx,background_vert:wx,background_frag:Ex,backgroundCube_vert:Tx,backgroundCube_frag:Ax,cube_vert:Cx,cube_frag:Rx,depth_vert:Px,depth_frag:Lx,distance_vert:Dx,distance_frag:Ix,equirect_vert:zx,equirect_frag:Nx,linedashed_vert:Ux,linedashed_frag:Fx,meshbasic_vert:Ox,meshbasic_frag:kx,meshlambert_vert:Bx,meshlambert_frag:Hx,meshmatcap_vert:Gx,meshmatcap_frag:Vx,meshnormal_vert:Wx,meshnormal_frag:Xx,meshphong_vert:qx,meshphong_frag:Yx,meshphysical_vert:Kx,meshphysical_frag:Zx,meshtoon_vert:Jx,meshtoon_frag:jx,points_vert:Qx,points_frag:$x,shadow_vert:tv,shadow_frag:ev,sprite_vert:iv,sprite_frag:nv},Et={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new I},probesMax:{value:new I},probesResolution:{value:new I}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},pn={basic:{uniforms:yi([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:yi([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new St(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:yi([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:yi([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:yi([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new St(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:yi([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:yi([Et.points,Et.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:yi([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:yi([Et.common,Et.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:yi([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:yi([Et.sprite,Et.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:yi([Et.common,Et.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:yi([Et.lights,Et.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};pn.physical={uniforms:yi([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};const Hr={r:0,b:0,g:0},sv=new ue,Mf=new Qt;Mf.set(-1,0,0,0,1,0,0,0,1);function av(a,t,e,i,n,s){const r=new St(0);let o=n===!0?0:1,l,h,c=null,u=0,d=null;function p(x){let b=x.isScene===!0?x.background:null;if(b&&b.isTexture){const _=x.backgroundBlurriness>0;b=t.get(b,_)}return b}function g(x){let b=!1;const _=p(x);_===null?m(r,o):_&&_.isColor&&(m(_,1),b=!0);const S=a.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(a.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function y(x,b){const _=p(b);_&&(_.isCubeTexture||_.mapping===Lo)?(h===void 0&&(h=new At(new Mi(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:ha(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(sv.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Mf),h.material.toneMapped=he.getTransfer(_.colorSpace)!==_e,(c!==_||u!==_.version||d!==a.toneMapping)&&(h.material.needsUpdate=!0,c=_,u=_.version,d=a.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new At(new or(2,2),new be({name:"BackgroundMaterial",uniforms:ha(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=he.getTransfer(_.colorSpace)!==_e,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(c!==_||u!==_.version||d!==a.toneMapping)&&(l.material.needsUpdate=!0,c=_,u=_.version,d=a.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,b){x.getRGB(Hr,gf(a)),e.buffers.color.setClear(Hr.r,Hr.g,Hr.b,b,s)}function f(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(x,b=1){r.set(x),o=b,m(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(r,o)},render:g,addToRenderList:y,dispose:f}}function rv(a,t){const e=a.getParameter(a.MAX_VERTEX_ATTRIBS),i={},n=d(null);let s=n,r=!1;function o(D,z,B,N,H){let G=!1;const W=u(D,N,B,z);s!==W&&(s=W,h(s.object)),G=p(D,N,B,H),G&&g(D,N,B,H),H!==null&&t.update(H,a.ELEMENT_ARRAY_BUFFER),(G||r)&&(r=!1,_(D,z,B,N),H!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return a.createVertexArray()}function h(D){return a.bindVertexArray(D)}function c(D){return a.deleteVertexArray(D)}function u(D,z,B,N){const H=N.wireframe===!0;let G=i[z.id];G===void 0&&(G={},i[z.id]=G);const W=D.isInstancedMesh===!0?D.id:0;let it=G[W];it===void 0&&(it={},G[W]=it);let F=it[B.id];F===void 0&&(F={},it[B.id]=F);let K=F[H];return K===void 0&&(K=d(l()),F[H]=K),K}function d(D){const z=[],B=[],N=[];for(let H=0;H<e;H++)z[H]=0,B[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:B,attributeDivisors:N,object:D,attributes:{},index:null}}function p(D,z,B,N){const H=s.attributes,G=z.attributes;let W=0;const it=B.getAttributes();for(const F in it)if(it[F].location>=0){const j=H[F];let wt=G[F];if(wt===void 0&&(F==="instanceMatrix"&&D.instanceMatrix&&(wt=D.instanceMatrix),F==="instanceColor"&&D.instanceColor&&(wt=D.instanceColor)),j===void 0||j.attribute!==wt||wt&&j.data!==wt.data)return!0;W++}return s.attributesNum!==W||s.index!==N}function g(D,z,B,N){const H={},G=z.attributes;let W=0;const it=B.getAttributes();for(const F in it)if(it[F].location>=0){let j=G[F];j===void 0&&(F==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),F==="instanceColor"&&D.instanceColor&&(j=D.instanceColor));const wt={};wt.attribute=j,j&&j.data&&(wt.data=j.data),H[F]=wt,W++}s.attributes=H,s.attributesNum=W,s.index=N}function y(){const D=s.newAttributes;for(let z=0,B=D.length;z<B;z++)D[z]=0}function m(D){f(D,0)}function f(D,z){const B=s.newAttributes,N=s.enabledAttributes,H=s.attributeDivisors;B[D]=1,N[D]===0&&(a.enableVertexAttribArray(D),N[D]=1),H[D]!==z&&(a.vertexAttribDivisor(D,z),H[D]=z)}function x(){const D=s.newAttributes,z=s.enabledAttributes;for(let B=0,N=z.length;B<N;B++)z[B]!==D[B]&&(a.disableVertexAttribArray(B),z[B]=0)}function b(D,z,B,N,H,G,W){W===!0?a.vertexAttribIPointer(D,z,B,H,G):a.vertexAttribPointer(D,z,B,N,H,G)}function _(D,z,B,N){y();const H=N.attributes,G=B.getAttributes(),W=z.defaultAttributeValues;for(const it in G){const F=G[it];if(F.location>=0){let K=H[it];if(K===void 0&&(it==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),it==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),K!==void 0){const j=K.normalized,wt=K.itemSize,pt=t.get(K);if(pt===void 0)continue;const te=pt.buffer,qt=pt.type,Kt=pt.bytesPerElement,Z=qt===a.INT||qt===a.UNSIGNED_INT||K.gpuType===Kc;if(K.isInterleavedBufferAttribute){const $=K.data,ht=$.stride,Ct=K.offset;if($.isInstancedInterleavedBuffer){for(let mt=0;mt<F.locationSize;mt++)f(F.location+mt,$.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let mt=0;mt<F.locationSize;mt++)m(F.location+mt);a.bindBuffer(a.ARRAY_BUFFER,te);for(let mt=0;mt<F.locationSize;mt++)b(F.location+mt,wt/F.locationSize,qt,j,ht*Kt,(Ct+wt/F.locationSize*mt)*Kt,Z)}else{if(K.isInstancedBufferAttribute){for(let $=0;$<F.locationSize;$++)f(F.location+$,K.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let $=0;$<F.locationSize;$++)m(F.location+$);a.bindBuffer(a.ARRAY_BUFFER,te);for(let $=0;$<F.locationSize;$++)b(F.location+$,wt/F.locationSize,qt,j,wt*Kt,wt/F.locationSize*$*Kt,Z)}}else if(W!==void 0){const j=W[it];if(j!==void 0)switch(j.length){case 2:a.vertexAttrib2fv(F.location,j);break;case 3:a.vertexAttrib3fv(F.location,j);break;case 4:a.vertexAttrib4fv(F.location,j);break;default:a.vertexAttrib1fv(F.location,j)}}}}x()}function S(){E();for(const D in i){const z=i[D];for(const B in z){const N=z[B];for(const H in N){const G=N[H];for(const W in G)c(G[W].object),delete G[W];delete N[H]}}delete i[D]}}function T(D){if(i[D.id]===void 0)return;const z=i[D.id];for(const B in z){const N=z[B];for(const H in N){const G=N[H];for(const W in G)c(G[W].object),delete G[W];delete N[H]}}delete i[D.id]}function A(D){for(const z in i){const B=i[z];for(const N in B){const H=B[N];if(H[D.id]===void 0)continue;const G=H[D.id];for(const W in G)c(G[W].object),delete G[W];delete H[D.id]}}}function M(D){for(const z in i){const B=i[z],N=D.isInstancedMesh===!0?D.id:0,H=B[N];if(H!==void 0){for(const G in H){const W=H[G];for(const it in W)c(W[it].object),delete W[it];delete H[G]}delete B[N],Object.keys(B).length===0&&delete i[z]}}}function E(){R(),r=!0,s!==n&&(s=n,h(s.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:E,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:m,disableUnusedAttributes:x}}function ov(a,t,e){let i;function n(l){i=l}function s(l,h){a.drawArrays(i,l,h),e.update(h,i,1)}function r(l,h,c){c!==0&&(a.drawArraysInstanced(i,l,h,c),e.update(h,i,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=h[p];e.update(d,i,1)}this.setMode=n,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function lv(a,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");n=a.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(A){return!(A!==Ki&&i.convert(A)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const M=A===Qe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Ei&&A!==an&&!M&&i.convert(A)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const c=l(h);c!==h&&(Zt("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),g=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=a.getParameter(a.MAX_TEXTURE_SIZE),m=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),f=a.getParameter(a.MAX_VERTEX_ATTRIBS),x=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),b=a.getParameter(a.MAX_VARYING_VECTORS),_=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),S=a.getParameter(a.MAX_SAMPLES),T=a.getParameter(a.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:_,maxSamples:S,samples:T}}function cv(a){const t=this;let e=null,i=0,n=!1,s=!1;const r=new jn,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||i!==0||n;return n=d,i=u.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,f=a.get(u);if(!n||g===null||g.length===0||s&&!m)s?c(null):h();else{const x=s?0:i,b=x*4;let _=f.clippingState||null;l.value=_,_=c(g,d,b,p);for(let S=0;S!==b;++S)_[S]=e[S];f.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,d,p,g){const y=u!==null?u.length:0;let m=null;if(y!==0){if(m=l.value,g!==!0||m===null){const f=p+y*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,_=p;b!==y;++b,_+=4)r.copy(u[b]).applyMatrix4(x,o),r.normal.toArray(m,_),m[_+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}const ia=4,hv=6,uv=20,dv=256,Ta=new Oo,Pu=new St;let yl=null,_l=0,Ml=0,bl=!1;const fv=new I,ms=new I;class Lu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){const{size:r=256,position:o=fv}=s;yl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),Ml=this._renderer.getActiveMipmapLevel(),bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,n,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(yl,_l,Ml),this._renderer.xr.enabled=bl,t.scissorTest=!1,js(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ws||t.mapping===ra?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yl=this._renderer.getRenderTarget(),_l=this._renderer.getActiveCubeFace(),Ml=this._renderer.getActiveMipmapLevel(),bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:li,minFilter:li,generateMipmaps:!1,type:Qe,format:Ki,colorSpace:go,depthBuffer:!1},n=Du(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Du(t,e,i);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=pv(s)),this._blurMaterial=gv(s,t,e),this._ggxMaterial=mv(s,t,e)}return n}_compileMaterial(t){const e=new At(new xe,t);this._renderer.compile(e,Ta)}_sceneToCubeUV(t,e,i,n,s){const l=new Li(90,1,e,i),h=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Pu),u.toneMapping=vn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new At(new Mi,new mi({name:"PMREM.Background",side:Si,depthWrite:!1,depthTest:!1})));const y=this._backgroundBox,m=y.material;let f=!1;const x=t.background;x?x.isColor&&(m.color.copy(x),t.background=null,f=!0):(m.color.copy(Pu),f=!0);for(let b=0;b<6;b++){const _=b%3;_===0?(l.up.set(0,h[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+c[b],s.y,s.z)):_===1?(l.up.set(0,0,h[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+c[b],s.z)):(l.up.set(0,h[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+c[b]));const S=this._cubeSize;js(n,_*S,b>2?S:0,S,S),u.setRenderTarget(n),f&&u.render(y,l),u.render(t,l)}u.toneMapping=p,u.autoClear=d,t.background=x}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===ws||t.mapping===ra;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=zu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Iu());const s=n?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=s;const o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;js(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,Ta)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodMeshes.length;for(let s=1;s<n;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=i}_applyGGXFilter(t,e,i){const n=this._renderer,s=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[i];o.material=r;const l=r.uniforms,h=i/(this._lodMeshes.length-1),c=e/(this._lodMeshes.length-1),u=Math.sqrt(h*h-c*c),d=h*1.25,p=u*d,{_lodMax:g}=this,y=this._sizeLods[i],m=3*y*(i>g-ia?i-g+ia:0),f=4*(this._cubeSize-y);l.envMap.value=t.texture,l.roughness.value=p,l.mipInt.value=g-e,js(s,m,f,3*y,2*y),n.setRenderTarget(s),n.render(o,Ta),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=g-i,js(t,m,f,3*y,2*y),n.setRenderTarget(t),n.render(o,Ta)}_blur(t,e,i,n){const s=this._pingPongRenderTarget,r=Math.min(n,Math.PI)/Math.SQRT2;this._blurPass(t,s,e,i,r),this._blurPass(s,t,i,i,r)}_blurPass(t,e,i,n,s){const r=this._renderer,o=this._blurMaterial,l=this._lodMeshes[n];l.material=o;const h=o.uniforms;h.envMap.value=t.texture,h.sigma.value=s,h.mipInt.value=this._lodMax-i;const c=this._sizeLods[n],u=3*c*(n>this._lodMax-ia?n-this._lodMax+ia:0),d=4*(this._cubeSize-c);js(e,u,d,3*c,2*c),r.setRenderTarget(e),r.render(l,Ta)}}function pv(a){const t=[],e=[];let i=a;const n=a-ia+1+hv;for(let s=0;s<n;s++){const r=Math.pow(2,i);t.push(r);const o=1/(r-2),l=-o,h=1+o,c=[l,l,h,l,h,h,l,l,h,h,l,h],u=6,d=6,p=3,g=new Float32Array(p*d*u),y=new Float32Array(p*d*u);for(let f=0;f<u;f++){const x=f%3*2/3-1,b=f>2?0:-1,_=[x,b,0,x+2/3,b,0,x+2/3,b+1,0,x,b,0,x+2/3,b+1,0,x,b+1,0];g.set(_,p*d*f);for(let S=0;S<d;S++){const T=c[S*2]*2-1,A=c[S*2+1]*2-1;f===0?ms.set(1,A,T):f===1?ms.set(-T,1,-A):f===2?ms.set(-T,A,1):f===3?ms.set(-1,A,-T):f===4?ms.set(-T,-1,A):ms.set(T,A,-1),ms.toArray(y,(f*d+S)*p)}}const m=new xe;m.setAttribute("position",new ge(g,p)),m.setAttribute("outputDirection",new ge(y,p)),e.push(new At(m,null)),i>ia&&i--}return{lodMeshes:e,sizeLods:t}}function Du(a,t,e){const i=new Je(a,t,e);return i.texture.mapping=Lo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function js(a,t,e,i,n){a.viewport.set(t,e,i,n),a.scissor.set(t,e,i,n)}function mv(a,t,e){return new be({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:dv,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ko(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function gv(a,t,e){return new be({name:"SphericalGaussianBlur",defines:{SAMPLES:uv,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ko(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Iu(){return new be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ko(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function zu(){return new be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ko(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function ko(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class bf extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new af(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Mi(5,5,5),s=new be({name:"CubemapFromEquirect",uniforms:ha(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Si,blending:si});s.uniforms.tEquirect.value=e;const r=new At(n,s),o=e.minFilter;return e.minFilter===_s&&(e.minFilter=li),new vm(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(s)}}function xv(a){let t=new WeakMap,e=new WeakMap,i=null;function n(d,p=!1){return d==null?null:p?r(d):s(d)}function s(d){if(d&&d.isTexture){const p=d.mapping;if(p===Vo||p===Wo)if(t.has(d)){const g=t.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const y=new bf(g.height);return y.fromEquirectangularTexture(a,d),t.set(d,y),d.addEventListener("dispose",h),o(y.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture){const p=d.mapping,g=p===Vo||p===Wo,y=p===ws||p===ra;if(g||y){let m=e.get(d);const f=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new Lu(a)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const x=d.image;return g&&x&&x.height>0||y&&x&&l(x)?(i===null&&(i=new Lu(a)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",c),m.texture):null}}}return d}function o(d,p){return p===Vo?d.mapping=ws:p===Wo&&(d.mapping=ra),d}function l(d){let p=0;const g=6;for(let y=0;y<g;y++)d[y]!==void 0&&p++;return p===g}function h(d){const p=d.target;p.removeEventListener("dispose",h);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function c(d){const p=d.target;p.removeEventListener("dispose",c);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function vv(a){const t={};function e(i){if(t[i]!==void 0)return t[i];const n=a.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&na("WebGLRenderer: "+i+" extension not supported."),n}}}function yv(a,t,e,i){const n={},s=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete n[d.id];const p=s.get(d);p&&(t.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return n[d.id]===!0||(d.addEventListener("dispose",r),n[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const p in d)t.update(d[p],a.ARRAY_BUFFER)}function h(u){const d=[],p=u.index,g=u.attributes.position;let y=0;if(g===void 0)return;if(p!==null){const x=p.array;y=p.version;for(let b=0,_=x.length;b<_;b+=3){const S=x[b+0],T=x[b+1],A=x[b+2];d.push(S,T,T,A,A,S)}}else{const x=g.array;y=g.version;for(let b=0,_=x.length/3-1;b<_;b+=3){const S=b+0,T=b+1,A=b+2;d.push(S,T,T,A,A,S)}}const m=new(g.count>=65535?ef:tf)(d,1);m.version=y;const f=s.get(u);f&&t.remove(f),s.set(u,m)}function c(u){const d=s.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&h(u)}else h(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function _v(a,t,e){let i;function n(u){i=u}let s,r;function o(u){s=u.type,r=u.bytesPerElement}function l(u,d){a.drawElements(i,d,s,u*r),e.update(d,i,1)}function h(u,d,p){p!==0&&(a.drawElementsInstanced(i,d,s,u*r,p),e.update(d,i,p))}function c(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,p);let y=0;for(let m=0;m<p;m++)y+=d[m];e.update(y,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function Mv(a){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(e.calls++,r){case a.TRIANGLES:e.triangles+=o*(s/3);break;case a.LINES:e.lines+=o*(s/2);break;case a.LINE_STRIP:e.lines+=o*(s-1);break;case a.LINE_LOOP:e.lines+=o*s;break;case a.POINTS:e.points+=o*s;break;default:fe("WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function bv(a,t,e){const i=new WeakMap,n=new Fe;function s(r,o,l){const h=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let R=function(){M.dispose(),i.delete(o),o.removeEventListener("dispose",R)};var p=R;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),y===!0&&(_=2),m===!0&&(_=3);let S=o.attributes.position.count*_,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const A=new Float32Array(S*T*4*u),M=new jd(A,S,T,u);M.type=an,M.needsUpdate=!0;const E=_*4;for(let D=0;D<u;D++){const z=f[D],B=x[D],N=b[D],H=S*T*4*D;for(let G=0;G<z.count;G++){const W=G*E;g===!0&&(n.fromBufferAttribute(z,G),A[H+W+0]=n.x,A[H+W+1]=n.y,A[H+W+2]=n.z,A[H+W+3]=0),y===!0&&(n.fromBufferAttribute(B,G),A[H+W+4]=n.x,A[H+W+5]=n.y,A[H+W+6]=n.z,A[H+W+7]=0),m===!0&&(n.fromBufferAttribute(N,G),A[H+W+8]=n.x,A[H+W+9]=n.y,A[H+W+10]=n.z,A[H+W+11]=N.itemSize===4?n.w:1)}}d={count:u,texture:M,size:new at(S,T)},i.set(o,d),o.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<h.length;m++)g+=h[m];const y=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(a,"morphTargetBaseInfluence",y),l.getUniforms().setValue(a,"morphTargetInfluences",h)}l.getUniforms().setValue(a,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(a,"morphTargetsTextureSize",d.size)}return{update:s}}function Sv(a,t,e,i,n){let s=new WeakMap;function r(h){const c=n.render.frame,u=h.geometry,d=t.get(h,u);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),s.get(h)!==c&&(e.update(h.instanceMatrix,a.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,a.ARRAY_BUFFER),s.set(h,c))),h.isSkinnedMesh){const p=h.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return d}function o(){s=new WeakMap}function l(h){const c=h.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const wv={[Gc]:"LINEAR_TONE_MAPPING",[Vc]:"REINHARD_TONE_MAPPING",[Wc]:"CINEON_TONE_MAPPING",[Po]:"ACES_FILMIC_TONE_MAPPING",[qc]:"AGX_TONE_MAPPING",[Yc]:"NEUTRAL_TONE_MAPPING",[Xc]:"CUSTOM_TONE_MAPPING"};function Ev(a,t,e,i,n,s){const r=new Je(t,e,{type:a,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null;const h=new xe;h.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ne([0,2,0,0,2,0],2));const c=new xf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new At(h,c),d=new Oo(-1,1,1,-1,0,1);let p=null,g=null,y=!1,m,f=null,x=[],b=!1;this.setSize=function(_,S){r.setSize(_,S),o!==null&&o.setSize(_,S),l!==null&&l.setSize(_,S);for(let T=0;T<x.length;T++){const A=x[T];A.setSize&&A.setSize(_,S)}},this.setEffects=function(_){x=_,b=x.length>0&&x[0].isRenderPass===!0;const S=r.width,T=r.height;x.length>0&&o===null&&(o=new Je(S,T,{type:Qe,depthBuffer:!1,stencilBuffer:!1}),l=new Je(S,T,{type:Qe,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<x.length;A++){const M=x[A];M.setSize&&M.setSize(S,T)}},this.begin=function(_,S){if(y||_.toneMapping===vn&&x.length===0)return!1;if(f=S,S!==null){const T=S.width,A=S.height;(r.width!==T||r.height!==A)&&this.setSize(T,A)}return b===!1&&_.setRenderTarget(r),m=_.toneMapping,_.toneMapping=vn,!0},this.hasRenderPass=function(){return b},this.end=function(_,S){_.toneMapping=m,y=!0;let T=r,A=o;for(let M=0;M<x.length;M++){const E=x[M];E.enabled!==!1&&(E.render(_,A,T,S),E.needsSwap!==!1&&(T=A,A=A===o?l:o))}if(p!==_.outputColorSpace||g!==_.toneMapping){p=_.outputColorSpace,g=_.toneMapping,c.defines={},he.getTransfer(p)===_e&&(c.defines.SRGB_TRANSFER="");const M=wv[g];M&&(c.defines[M]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=T.texture,_.setRenderTarget(f),_.render(u,d),f=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),c.dispose()}}const Sf=new ri,Nc=new la(1,1),wf=new jd,Ef=new o0,Tf=new af,Nu=[],Uu=[],Fu=new Float32Array(16),Ou=new Float32Array(9),ku=new Float32Array(4);function fa(a,t,e){const i=a[0];if(i<=0||i>0)return a;const n=t*e;let s=Nu[n];if(s===void 0&&(s=new Float32Array(n),Nu[n]=s),t!==0){i.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=e,a[r].toArray(s,o)}return s}function $e(a,t){if(a.length!==t.length)return!1;for(let e=0,i=a.length;e<i;e++)if(a[e]!==t[e])return!1;return!0}function ti(a,t){for(let e=0,i=t.length;e<i;e++)a[e]=t[e]}function Bo(a,t){let e=Uu[t];e===void 0&&(e=new Int32Array(t),Uu[t]=e);for(let i=0;i!==t;++i)e[i]=a.allocateTextureUnit();return e}function Tv(a,t){const e=this.cache;e[0]!==t&&(a.uniform1f(this.addr,t),e[0]=t)}function Av(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;a.uniform2fv(this.addr,t),ti(e,t)}}function Cv(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;a.uniform3fv(this.addr,t),ti(e,t)}}function Rv(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;a.uniform4fv(this.addr,t),ti(e,t)}}function Pv(a,t){const e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;a.uniformMatrix2fv(this.addr,!1,t),ti(e,t)}else{if($e(e,i))return;ku.set(i),a.uniformMatrix2fv(this.addr,!1,ku),ti(e,i)}}function Lv(a,t){const e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;a.uniformMatrix3fv(this.addr,!1,t),ti(e,t)}else{if($e(e,i))return;Ou.set(i),a.uniformMatrix3fv(this.addr,!1,Ou),ti(e,i)}}function Dv(a,t){const e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;a.uniformMatrix4fv(this.addr,!1,t),ti(e,t)}else{if($e(e,i))return;Fu.set(i),a.uniformMatrix4fv(this.addr,!1,Fu),ti(e,i)}}function Iv(a,t){const e=this.cache;e[0]!==t&&(a.uniform1i(this.addr,t),e[0]=t)}function zv(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;a.uniform2iv(this.addr,t),ti(e,t)}}function Nv(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;a.uniform3iv(this.addr,t),ti(e,t)}}function Uv(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;a.uniform4iv(this.addr,t),ti(e,t)}}function Fv(a,t){const e=this.cache;e[0]!==t&&(a.uniform1ui(this.addr,t),e[0]=t)}function Ov(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;a.uniform2uiv(this.addr,t),ti(e,t)}}function kv(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;a.uniform3uiv(this.addr,t),ti(e,t)}}function Bv(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;a.uniform4uiv(this.addr,t),ti(e,t)}}function Hv(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let s;this.type===a.SAMPLER_2D_SHADOW?(Nc.compareFunction=e.isReversedDepthBuffer()?ih:eh,s=Nc):s=Sf,e.setTexture2D(t||s,n)}function Gv(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Ef,n)}function Vv(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Tf,n)}function Wv(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||wf,n)}function Xv(a){switch(a){case 5126:return Tv;case 35664:return Av;case 35665:return Cv;case 35666:return Rv;case 35674:return Pv;case 35675:return Lv;case 35676:return Dv;case 5124:case 35670:return Iv;case 35667:case 35671:return zv;case 35668:case 35672:return Nv;case 35669:case 35673:return Uv;case 5125:return Fv;case 36294:return Ov;case 36295:return kv;case 36296:return Bv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return Gv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Wv}}function qv(a,t){a.uniform1fv(this.addr,t)}function Yv(a,t){const e=fa(t,this.size,2);a.uniform2fv(this.addr,e)}function Kv(a,t){const e=fa(t,this.size,3);a.uniform3fv(this.addr,e)}function Zv(a,t){const e=fa(t,this.size,4);a.uniform4fv(this.addr,e)}function Jv(a,t){const e=fa(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,e)}function jv(a,t){const e=fa(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,e)}function Qv(a,t){const e=fa(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,e)}function $v(a,t){a.uniform1iv(this.addr,t)}function ty(a,t){a.uniform2iv(this.addr,t)}function ey(a,t){a.uniform3iv(this.addr,t)}function iy(a,t){a.uniform4iv(this.addr,t)}function ny(a,t){a.uniform1uiv(this.addr,t)}function sy(a,t){a.uniform2uiv(this.addr,t)}function ay(a,t){a.uniform3uiv(this.addr,t)}function ry(a,t){a.uniform4uiv(this.addr,t)}function oy(a,t,e){const i=this.cache,n=t.length,s=Bo(e,n);$e(i,s)||(a.uniform1iv(this.addr,s),ti(i,s));let r;this.type===a.SAMPLER_2D_SHADOW?r=Nc:r=Sf;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||r,s[o])}function ly(a,t,e){const i=this.cache,n=t.length,s=Bo(e,n);$e(i,s)||(a.uniform1iv(this.addr,s),ti(i,s));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||Ef,s[r])}function cy(a,t,e){const i=this.cache,n=t.length,s=Bo(e,n);$e(i,s)||(a.uniform1iv(this.addr,s),ti(i,s));for(let r=0;r!==n;++r)e.setTextureCube(t[r]||Tf,s[r])}function hy(a,t,e){const i=this.cache,n=t.length,s=Bo(e,n);$e(i,s)||(a.uniform1iv(this.addr,s),ti(i,s));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||wf,s[r])}function uy(a){switch(a){case 5126:return qv;case 35664:return Yv;case 35665:return Kv;case 35666:return Zv;case 35674:return Jv;case 35675:return jv;case 35676:return Qv;case 5124:case 35670:return $v;case 35667:case 35671:return ty;case 35668:case 35672:return ey;case 35669:case 35673:return iy;case 5125:return ny;case 36294:return sy;case 36295:return ay;case 36296:return ry;case 35678:case 36198:case 36298:case 36306:case 35682:return oy;case 35679:case 36299:case 36307:return ly;case 35680:case 36300:case 36308:case 36293:return cy;case 36289:case 36303:case 36311:case 36292:return hy}}class dy{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Xv(e.type)}}class fy{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=uy(e.type)}}class py{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let s=0,r=n.length;s!==r;++s){const o=n[s];o.setValue(t,e[o.id],i)}}}const Sl=/(\w+)(\])?(\[|\.)?/g;function Bu(a,t){a.seq.push(t),a.map[t.id]=t}function my(a,t,e){const i=a.name,n=i.length;for(Sl.lastIndex=0;;){const s=Sl.exec(i),r=Sl.lastIndex;let o=s[1];const l=s[2]==="]",h=s[3];if(l&&(o=o|0),h===void 0||h==="["&&r+2===n){Bu(e,h===void 0?new dy(o,a,t):new fy(o,a,t));break}else{let u=e.map[o];u===void 0&&(u=new py(o),Bu(e,u)),e=u}}}class lo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);my(o,l,this)}const n=[],s=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(r):s.push(r);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){const s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,r=e.length;s!==r;++s){const o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,s=t.length;n!==s;++n){const r=t[n];r.id in e&&i.push(r)}return i}}function Hu(a,t,e){const i=a.createShader(t);return a.shaderSource(i,e),a.compileShader(i),i}const gy=37297;let xy=0;function vy(a,t){const e=a.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=n;r<s;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const Gu=new Qt;function yy(a){he._getMatrix(Gu,he.workingColorSpace,a);const t=`mat3( ${Gu.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(a)){case xo:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",a),[t,"LinearTransferOETF"]}}function Vu(a,t,e){const i=a.getShaderParameter(t,a.COMPILE_STATUS),s=(a.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+vy(a.getShaderSource(t),o)}else return s}function _y(a,t){const e=yy(t);return[`vec4 ${a}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const My={[Gc]:"Linear",[Vc]:"Reinhard",[Wc]:"Cineon",[Po]:"ACESFilmic",[qc]:"AgX",[Yc]:"Neutral",[Xc]:"Custom"};function by(a,t){const e=My[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+a+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+a+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Gr=new I;function Sy(){he.getLuminanceCoefficients(Gr);const a=Gr.x.toFixed(4),t=Gr.y.toFixed(4),e=Gr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wy(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}function Ey(a){const t=[];for(const e in a){const i=a[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ty(a,t){const e={},i=a.getProgramParameter(t,a.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=a.getActiveAttrib(t,n),r=s.name;let o=1;s.type===a.FLOAT_MAT2&&(o=2),s.type===a.FLOAT_MAT3&&(o=3),s.type===a.FLOAT_MAT4&&(o=4),e[r]={type:s.type,location:a.getAttribLocation(t,r),locationSize:o}}return e}function Fa(a){return a!==""}function Wu(a,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xu(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uc(a){return a.replace(Ay,Ry)}const Cy=new Map;function Ry(a,t){let e=re[t];if(e===void 0){const i=Cy.get(t);if(i!==void 0)e=re[i],Zt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Uc(e)}const Py=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qu(a){return a.replace(Py,Ly)}function Ly(a,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Yu(a){let t=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?t+=`
#define HIGH_PRECISION`:a.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const Dy={[Oa]:"SHADOWMAP_TYPE_PCF",[za]:"SHADOWMAP_TYPE_VSM"};function Iy(a){return Dy[a.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const zy={[ws]:"ENVMAP_TYPE_CUBE",[ra]:"ENVMAP_TYPE_CUBE",[Lo]:"ENVMAP_TYPE_CUBE_UV"};function Ny(a){return a.envMap===!1?"ENVMAP_TYPE_CUBE":zy[a.envMapMode]||"ENVMAP_TYPE_CUBE"}const Uy={[ra]:"ENVMAP_MODE_REFRACTION"};function Fy(a){return a.envMap===!1?"ENVMAP_MODE_REFLECTION":Uy[a.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Oy={[Hd]:"ENVMAP_BLENDING_MULTIPLY",[Sp]:"ENVMAP_BLENDING_MIX",[wp]:"ENVMAP_BLENDING_ADD"};function ky(a){return a.envMap===!1?"ENVMAP_BLENDING_NONE":Oy[a.combine]||"ENVMAP_BLENDING_NONE"}function By(a){const t=a.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Hy(a,t,e,i){const n=a.getContext(),s=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=Iy(e),h=Ny(e),c=Fy(e),u=ky(e),d=By(e),p=wy(e),g=Ey(s),y=n.createProgram();let m,f,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fa).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fa).join(`
`),f.length>0&&(f+=`
`)):(m=[Yu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),f=[Yu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vn?"#define TONE_MAPPING":"",e.toneMapping!==vn?re.tonemapping_pars_fragment:"",e.toneMapping!==vn?by("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,_y("linearToOutputTexel",e.outputColorSpace),Sy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fa).join(`
`)),r=Uc(r),r=Wu(r,e),r=Xu(r,e),o=Uc(o),o=Wu(o,e),o=Xu(o,e),r=qu(r),o=qu(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const b=x+m+r,_=x+f+o,S=Hu(n,n.VERTEX_SHADER,b),T=Hu(n,n.FRAGMENT_SHADER,_);n.attachShader(y,S),n.attachShader(y,T),e.index0AttributeName!==void 0?n.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(y,0,"position"),n.linkProgram(y);function A(D){if(a.debug.checkShaderErrors){const z=n.getProgramInfoLog(y)||"",B=n.getShaderInfoLog(S)||"",N=n.getShaderInfoLog(T)||"",H=z.trim(),G=B.trim(),W=N.trim();let it=!0,F=!0;if(n.getProgramParameter(y,n.LINK_STATUS)===!1)if(it=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(n,y,S,T);else{const K=Vu(n,S,"vertex"),j=Vu(n,T,"fragment");fe("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(y,n.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+H+`
`+K+`
`+j)}else H!==""?Zt("WebGLProgram: Program Info Log:",H):(G===""||W==="")&&(F=!1);F&&(D.diagnostics={runnable:it,programLog:H,vertexShader:{log:G,prefix:m},fragmentShader:{log:W,prefix:f}})}n.deleteShader(S),n.deleteShader(T),M=new lo(n,y),E=Ty(n,y)}let M;this.getUniforms=function(){return M===void 0&&A(this),M};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=n.getProgramParameter(y,gy)),R},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xy++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=S,this.fragmentShader=T,this}let Gy=0;class Vy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Wy(t),e.set(t,i)),i}}class Wy{constructor(t){this.id=Gy++,this.code=t,this.usedTimes=0}}function Xy(a){return a===Ts||a===fo||a===po}function qy(a,t,e,i,n,s){const r=new Qd,o=new Vy,l=new Set,h=[],c=new Map,u=i.logarithmicDepthBuffer;let d=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return l.add(M),M===0?"uv":`uv${M}`}function y(M,E,R,D,z,B){const N=D.fog,H=z.geometry,G=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?D.environment:null,W=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,it=t.get(M.envMap||G,W),F=it&&it.mapping===Lo?it.image.height:null,K=p[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&Zt("WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const j=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,wt=j!==void 0?j.length:0;let pt=0;H.morphAttributes.position!==void 0&&(pt=1),H.morphAttributes.normal!==void 0&&(pt=2),H.morphAttributes.color!==void 0&&(pt=3);let te,qt,Kt,Z;if(K){const Te=pn[K];te=Te.vertexShader,qt=Te.fragmentShader}else{te=M.vertexShader,qt=M.fragmentShader;const Te=o.getVertexShaderStage(M),ve=o.getFragmentShaderStage(M);o.update(M,Te,ve),Kt=Te.id,Z=ve.id}const $=a.getRenderTarget(),ht=a.state.buffers.depth.getReversed(),Ct=z.isInstancedMesh===!0,mt=z.isBatchedMesh===!0,zt=!!M.map,se=!!M.matcap,et=!!it,rt=!!M.aoMap,lt=!!M.lightMap,ct=!!M.bumpMap&&M.wireframe===!1,ft=!!M.normalMap,Vt=!!M.displacementMap,ut=!!M.emissiveMap,Ot=!!M.metalnessMap,Yt=!!M.roughnessMap,U=M.anisotropy>0,de=M.clearcoat>0,ie=M.dispersion>0,L=M.retroreflectivity>0,w=M.iridescence>0,V=M.sheen>0,X=M.transmission>0,Q=U&&!!M.anisotropyMap,dt=de&&!!M.clearcoatMap,gt=de&&!!M.clearcoatNormalMap,tt=de&&!!M.clearcoatRoughnessMap,st=w&&!!M.iridescenceMap,_t=w&&!!M.iridescenceThicknessMap,Bt=V&&!!M.sheenColorMap,yt=V&&!!M.sheenRoughnessMap,xt=!!M.specularMap,Nt=!!M.specularColorMap,Wt=!!M.specularIntensityMap,Jt=X&&!!M.transmissionMap,k=X&&!!M.thicknessMap,Mt=!!M.gradientMap,nt=!!M.alphaMap,bt=M.alphaTest>0,Lt=!!M.alphaHash,ot=!!M.extensions;let Xt=vn;M.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Xt=a.toneMapping);const kt={shaderID:K,shaderType:M.type,shaderName:M.name,vertexShader:te,fragmentShader:qt,defines:M.defines,customVertexShaderID:Kt,customFragmentShaderID:Z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:mt,batchingColor:mt&&z._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&z.instanceColor!==null,instancingMorph:Ct&&z.morphTexture!==null,outputColorSpace:$===null?a.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:zt,matcap:se,envMap:et,envMapMode:et&&it.mapping,envMapCubeUVHeight:F,aoMap:rt,lightMap:lt,bumpMap:ct,normalMap:ft,displacementMap:Vt,emissiveMap:ut,normalMapObjectSpace:ft&&M.normalMapType===Ap,normalMapTangentSpace:ft&&M.normalMapType===mo,packedNormalMap:ft&&M.normalMapType===mo&&Xy(M.normalMap.format),metalnessMap:Ot,roughnessMap:Yt,anisotropy:U,anisotropyMap:Q,clearcoat:de,clearcoatMap:dt,clearcoatNormalMap:gt,clearcoatRoughnessMap:tt,dispersion:ie,retroreflection:L,iridescence:w,iridescenceMap:st,iridescenceThicknessMap:_t,sheen:V,sheenColorMap:Bt,sheenRoughnessMap:yt,specularMap:xt,specularColorMap:Nt,specularIntensityMap:Wt,transmission:X,transmissionMap:Jt,thicknessMap:k,gradientMap:Mt,opaque:M.transparent===!1&&M.blending===ka&&M.alphaToCoverage===!1,alphaMap:nt,alphaTest:bt,alphaHash:Lt,combine:M.combine,mapUv:zt&&g(M.map.channel),aoMapUv:rt&&g(M.aoMap.channel),lightMapUv:lt&&g(M.lightMap.channel),bumpMapUv:ct&&g(M.bumpMap.channel),normalMapUv:ft&&g(M.normalMap.channel),displacementMapUv:Vt&&g(M.displacementMap.channel),emissiveMapUv:ut&&g(M.emissiveMap.channel),metalnessMapUv:Ot&&g(M.metalnessMap.channel),roughnessMapUv:Yt&&g(M.roughnessMap.channel),anisotropyMapUv:Q&&g(M.anisotropyMap.channel),clearcoatMapUv:dt&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:gt&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:yt&&g(M.sheenRoughnessMap.channel),specularMapUv:xt&&g(M.specularMap.channel),specularColorMapUv:Nt&&g(M.specularColorMap.channel),specularIntensityMapUv:Wt&&g(M.specularIntensityMap.channel),transmissionMapUv:Jt&&g(M.transmissionMap.channel),thicknessMapUv:k&&g(M.thicknessMap.channel),alphaMapUv:nt&&g(M.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ft||U),vertexNormals:!!H.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!H.attributes.uv&&(zt||nt),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||H.attributes.normal===void 0&&ft===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ht,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:pt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:B.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:a.shadowMap.enabled&&R.length>0,shadowMapType:a.shadowMap.type,toneMapping:Xt,decodeVideoTexture:zt&&M.map.isVideoTexture===!0&&he.getTransfer(M.map.colorSpace)===_e,decodeVideoTextureEmissive:ut&&M.emissiveMap.isVideoTexture===!0&&he.getTransfer(M.emissiveMap.colorSpace)===_e,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ai,flipSided:M.side===Si,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ot&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&M.extensions.multiDraw===!0||mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function m(M){const E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(const R in M.defines)E.push(R),E.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(f(E,M),x(E,M),E.push(a.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function f(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numSunLights),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numSunLightShadows),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function x(M,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.retroreflection&&r.enable(24),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),M.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),E.hasPositionAttribute&&r.enable(23),M.push(r.mask)}function b(M){const E=p[M.type];let R;if(E){const D=pn[E];R=Di.clone(D.uniforms)}else R=M.uniforms;return R}function _(M,E){let R=c.get(E);return R!==void 0?++R.usedTimes:(R=new Hy(a,E,M,n),h.push(R),c.set(E,R)),R}function S(M){if(--M.usedTimes===0){const E=h.indexOf(M);h[E]=h[h.length-1],h.pop(),c.delete(M.cacheKey),M.destroy()}}function T(M){o.remove(M)}function A(){o.dispose()}return{getParameters:y,getProgramCacheKey:m,getUniforms:b,acquireProgram:_,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:A}}function Yy(){let a=new WeakMap;function t(r){return a.has(r)}function e(r){let o=a.get(r);return o===void 0&&(o={},a.set(r,o)),o}function i(r){a.delete(r)}function n(r,o,l){a.get(r)[o]=l}function s(){a=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function Ky(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.materialVariant!==t.materialVariant?a.materialVariant-t.materialVariant:a.z!==t.z?a.z-t.z:a.id-t.id}function Ku(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function Zu(){const a=[];let t=0;const e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function r(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,g,y,m,f){let x=a[t];return x===void 0?(x={id:d.id,object:d,geometry:p,material:g,materialVariant:r(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:f},a[t]=x):(x.id=d.id,x.object=d,x.geometry=p,x.material=g,x.materialVariant=r(d),x.groupOrder=y,x.renderOrder=d.renderOrder,x.z=m,x.group=f),t++,x}function l(d,p,g,y,m,f,x){x.reversedDepth===!0&&(m=-m);const b=o(d,p,g,y,m,f);g.transmission>0?i.push(b):g.transparent===!0?n.push(b):e.push(b)}function h(d,p,g,y,m,f){const x=o(d,p,g,y,m,f);g.transmission>0?i.unshift(x):g.transparent===!0?n.unshift(x):e.unshift(x)}function c(d,p){e.length>1&&e.sort(d||Ky),i.length>1&&i.sort(p||Ku),n.length>1&&n.sort(p||Ku)}function u(){for(let d=t,p=a.length;d<p;d++){const g=a[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:l,unshift:h,finish:u,sort:c}}function Zy(){let a=new WeakMap;function t(i,n){const s=a.get(i);let r;return s===void 0?(r=new Zu,a.set(i,[r])):n>=s.length?(r=new Zu,s.push(r)):r=s[n],r}function e(){a=new WeakMap}return{get:t,dispose:e}}function Jy(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new St};break;case"SpotLight":e={position:new I,direction:new I,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new St,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new St,groundColor:new St};break;case"RectAreaLight":e={color:new St,position:new I,halfWidth:new I,halfHeight:new I};break}return a[t.id]=e,e}}}function jy(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=e,e}}}let Qy=0;function $y(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function t1(a){const t=new Jy,e=jy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new I);const n=new I,s=new ue,r=new ue;function o(h){let c=0,u=0,d=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let p=0,g=0,y=0,m=0,f=0,x=0,b=0,_=0,S=0,T=0,A=0,M=0,E=0,R=0;h.sort($y);for(let z=0,B=h.length;z<B;z++){const N=h[z],H=N.color,G=N.intensity,W=N.distance;let it=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ts?it=N.shadow.map.texture:it=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)c+=H.r*G,u+=H.g*G,d+=H.b*G;else if(N.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(N.sh.coefficients[F],G);R++}else if(N.isSunLight){const F=t.get(N);if(F.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const K=N.shadow,j=e.get(N);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[g]=j,i.sunShadowMap[g]=it;const wt=K.getViewportCount();for(let pt=0;pt<wt;pt++)i.sunShadowMatrix[y+pt]=K.getMatrix(pt),i.sunShadowCascade[y+pt]=K._cascadeData[pt];y+=wt,g++}i.sun[p]=F,p++}else if(N.isDirectionalLight){const F=t.get(N);if(F.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const K=N.shadow,j=e.get(N);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,i.directionalShadow[m]=j,i.directionalShadowMap[m]=it,i.directionalShadowMatrix[m]=N.shadow.matrix,S++}i.directional[m]=F,m++}else if(N.isSpotLight){const F=t.get(N);F.position.setFromMatrixPosition(N.matrixWorld),F.color.copy(H).multiplyScalar(G),F.distance=W,F.coneCos=Math.cos(N.angle),F.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),F.decay=N.decay,i.spot[x]=F;const K=N.shadow;if(N.map&&(i.spotLightMap[M]=N.map,M++,K.updateMatrices(N),N.castShadow&&E++),i.spotLightMatrix[x]=K.matrix,N.castShadow){const j=e.get(N);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,i.spotShadow[x]=j,i.spotShadowMap[x]=it,A++}x++}else if(N.isRectAreaLight){const F=t.get(N);F.color.copy(H).multiplyScalar(G),F.halfWidth.set(N.width*.5,0,0),F.halfHeight.set(0,N.height*.5,0),i.rectArea[b]=F,b++}else if(N.isPointLight){const F=t.get(N);if(F.color.copy(N.color).multiplyScalar(N.intensity),F.distance=N.distance,F.decay=N.decay,N.castShadow){const K=N.shadow,j=e.get(N);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,j.shadowCameraNear=K.camera.near,j.shadowCameraFar=K.camera.far,i.pointShadow[f]=j,i.pointShadowMap[f]=it,i.pointShadowMatrix[f]=N.shadow.matrix,T++}i.point[f]=F,f++}else if(N.isHemisphereLight){const F=t.get(N);F.skyColor.copy(N.color).multiplyScalar(G),F.groundColor.copy(N.groundColor).multiplyScalar(G),i.hemi[_]=F,_++}}b>0&&(a.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=d;const D=i.hash;(D.sunLength!==p||D.directionalLength!==m||D.pointLength!==f||D.spotLength!==x||D.rectAreaLength!==b||D.hemiLength!==_||D.numSunShadows!==g||D.numDirectionalShadows!==S||D.numPointShadows!==T||D.numSpotShadows!==A||D.numSpotMaps!==M||D.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=m,i.spot.length=x,i.rectArea.length=b,i.point.length=f,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=A,i.spotShadowMap.length=A,i.spotLightMatrix.length=A+M-E,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=R,D.sunLength=p,D.directionalLength=m,D.pointLength=f,D.spotLength=x,D.rectAreaLength=b,D.hemiLength=_,D.numSunShadows=g,D.numDirectionalShadows=S,D.numPointShadows=T,D.numSpotShadows=A,D.numSpotMaps=M,D.numLightProbes=R,i.version=Qy++)}function l(h,c){let u=0,d=0,p=0,g=0,y=0,m=0;const f=c.matrixWorldInverse;for(let x=0,b=h.length;x<b;x++){const _=h[x];if(_.isSunLight){const S=i.sun[u];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(f),u++}else if(_.isDirectionalLight){const S=i.directional[d];S.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(f),d++}else if(_.isSpotLight){const S=i.spot[g];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(f),S.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(f),g++}else if(_.isRectAreaLight){const S=i.rectArea[y];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(f),r.identity(),s.copy(_.matrixWorld),s.premultiply(f),r.extractRotation(s),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),y++}else if(_.isPointLight){const S=i.point[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(f),p++}else if(_.isHemisphereLight){const S=i.hemi[m];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:i}}function Ju(a){const t=new t1(a),e=[],i=[],n=[];function s(d){u.camera=d,e.length=0,i.length=0,n.length=0}function r(d){e.push(d)}function o(d){i.push(d)}function l(d){n.push(d)}function h(){t.setup(e)}function c(d){t.setupView(e,d)}const u={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:h,setupLightsView:c,pushLight:r,pushShadow:o,pushLightProbeGrid:l}}function e1(a){let t=new WeakMap;function e(n,s=0){const r=t.get(n);let o;return r===void 0?(o=new Ju(a),t.set(n,[o])):s>=r.length?(o=new Ju(a),r.push(o)):o=r[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const i1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n1=`uniform sampler2D shadow_pass;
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
}`,s1=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],a1=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],ju=new ue,Aa=new I,wl=new I;function r1(a,t,e){let i=new lh;const n=new at,s=new at,r=new Fe,o=new um,l=new dm,h={},c=e.maxTextureSize,u={[Ss]:Si,[Si]:Ss,[ai]:ai},d=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:i1,fragmentShader:n1}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new xe;g.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new At(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oa;let f=this.type;this.render=function(T,A,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===lp&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Oa);const E=a.getRenderTarget(),R=a.getActiveCubeFace(),D=a.getActiveMipmapLevel(),z=a.state;z.setBlending(si),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const B=f!==this.type;B&&A.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(H=>H.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,H=T.length;N<H;N++){const G=T[N],W=G.shadow;if(W===void 0){Zt("WebGLShadowMap:",G,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;n.copy(W.mapSize);const it=W.getFrameExtents();n.multiply(it),s.copy(W.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(s.x=Math.floor(c/it.x),n.x=s.x*it.x,W.mapSize.x=s.x),n.y>c&&(s.y=Math.floor(c/it.y),n.y=s.y*it.y,W.mapSize.y=s.y));const F=a.state.buffers.depth.getReversed();if(W.camera._reversedDepth=F,W.map===null||B===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===za){if(G.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Je(n.x,n.y,{format:Ts,type:Qe,minFilter:li,magFilter:li,generateMipmaps:!1}),W.map.texture.name=G.name+".shadowMap",W.map.depthTexture=new la(n.x,n.y,an),W.map.depthTexture.name=G.name+".shadowMapDepth",W.map.depthTexture.format=Un,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ve,W.map.depthTexture.magFilter=Ve}else G.isPointLight?(W.map=new bf(n.x),W.map.depthTexture=new A0(n.x,_n)):(W.map=new Je(n.x,n.y),W.map.depthTexture=new la(n.x,n.y,_n)),W.map.depthTexture.name=G.name+".shadowMap",W.map.depthTexture.format=Un,this.type===Oa?(W.map.depthTexture.compareFunction=F?ih:eh,W.map.depthTexture.minFilter=li,W.map.depthTexture.magFilter=li):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ve,W.map.depthTexture.magFilter=Ve);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==n.x||W.map.height!==n.y)&&W.map.setSize(n.x,n.y);const K=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();G.isPointLight!==!0&&W.updateMatrices(G,M);for(let j=0;j<K;j++){const wt=W.getCamera(j);if(G.isPointLight){const pt=W.camera,te=W.matrix,qt=G.distance||pt.far;qt!==pt.far&&(pt.far=qt,pt.updateProjectionMatrix()),Aa.setFromMatrixPosition(G.matrixWorld),pt.position.copy(Aa),wl.copy(pt.position),wl.add(s1[j]),pt.up.copy(a1[j]),pt.lookAt(wl),pt.updateMatrixWorld(),te.makeTranslation(-Aa.x,-Aa.y,-Aa.z),ju.multiplyMatrices(pt.projectionMatrix,pt.matrixWorldInverse),W._frustum.setFromProjectionMatrix(ju,pt.coordinateSystem,pt.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)a.setRenderTarget(W.map,j),a.clear();else{j===0&&(a.setRenderTarget(W.map),a.clear());const pt=W.getViewport(j);r.set(s.x*pt.x,s.y*pt.y,s.x*pt.z,s.y*pt.w),z.viewport(r)}i=W.getFrustum(j),_(A,M,wt,G,this.type)}W.isPointLightShadow!==!0&&this.type===za&&x(W,M),W.needsUpdate=!1}f=this.type,m.needsUpdate=!1,a.setRenderTarget(E,R,D)};function x(T,A){const M=t.update(y);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Je(n.x,n.y,{format:Ts,type:Qe}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,a.setRenderTarget(T.mapPass),a.clear(),a.renderBufferDirect(A,null,M,d,y,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,a.setRenderTarget(T.map),a.clear(),a.renderBufferDirect(A,null,M,p,y,null)}function b(T,A,M,E){let R=null;const D=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)R=D;else if(R=M.isPointLight===!0?l:o,a.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const z=R.uuid,B=A.uuid;let N=h[z];N===void 0&&(N={},h[z]=N);let H=N[B];H===void 0&&(H=R.clone(),N[B]=H,A.addEventListener("dispose",S)),R=H}if(R.visible=A.visible,R.wireframe=A.wireframe,E===za?R.side=A.shadowSide!==null?A.shadowSide:A.side:R.side=A.shadowSide!==null?A.shadowSide:u[A.side],R.alphaMap=A.alphaMap,R.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,R.map=A.map,R.clipShadows=A.clipShadows,R.clippingPlanes=A.clippingPlanes,R.clipIntersection=A.clipIntersection,R.displacementMap=A.displacementMap,R.displacementScale=A.displacementScale,R.displacementBias=A.displacementBias,R.wireframeLinewidth=A.wireframeLinewidth,R.linewidth=A.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const z=a.properties.get(R);z.light=M}return R}function _(T,A,M,E,R){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&R===za)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);const B=t.update(T),N=T.material;if(Array.isArray(N)){const H=B.groups;for(let G=0,W=H.length;G<W;G++){const it=H[G],F=N[it.materialIndex];if(F&&F.visible){const K=b(T,F,E,R);T.onBeforeShadow(a,T,A,M,B,K,it),a.renderBufferDirect(M,null,B,K,T,it),T.onAfterShadow(a,T,A,M,B,K,it)}}}else if(N.visible){const H=b(T,N,E,R);T.onBeforeShadow(a,T,A,M,B,H,null),a.renderBufferDirect(M,null,B,H,T,null),T.onAfterShadow(a,T,A,M,B,H,null)}}const z=T.children;for(let B=0,N=z.length;B<N;B++)_(z[B],A,M,E,R)}function S(T){T.target.removeEventListener("dispose",S);for(const M in h){const E=h[M],R=T.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function o1(a,t){function e(){let k=!1;const Mt=new Fe;let nt=null;const bt=new Fe(0,0,0,0);return{setMask:function(Lt){nt!==Lt&&!k&&(a.colorMask(Lt,Lt,Lt,Lt),nt=Lt)},setLocked:function(Lt){k=Lt},setClear:function(Lt,ot,Xt,kt,Te){Te===!0&&(Lt*=kt,ot*=kt,Xt*=kt),Mt.set(Lt,ot,Xt,kt),bt.equals(Mt)===!1&&(a.clearColor(Lt,ot,Xt,kt),bt.copy(Mt))},reset:function(){k=!1,nt=null,bt.set(-1,0,0,0)}}}function i(){let k=!1,Mt=!1,nt=null,bt=null,Lt=null;return{setReversed:function(ot){if(Mt!==ot){const Xt=t.get("EXT_clip_control");ot?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),Mt=ot;const kt=Lt;Lt=null,this.setClear(kt)}},getReversed:function(){return Mt},setTest:function(ot){ot?$(a.DEPTH_TEST):ht(a.DEPTH_TEST)},setMask:function(ot){nt!==ot&&!k&&(a.depthMask(ot),nt=ot)},setFunc:function(ot){if(Mt&&(ot=Op[ot]),bt!==ot){switch(ot){case Yl:a.depthFunc(a.NEVER);break;case Kl:a.depthFunc(a.ALWAYS);break;case Zl:a.depthFunc(a.LESS);break;case Za:a.depthFunc(a.LEQUAL);break;case Jl:a.depthFunc(a.EQUAL);break;case jl:a.depthFunc(a.GEQUAL);break;case Ql:a.depthFunc(a.GREATER);break;case $l:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}bt=ot}},setLocked:function(ot){k=ot},setClear:function(ot){Lt!==ot&&(Lt=ot,Mt&&(ot=1-ot),a.clearDepth(ot))},reset:function(){k=!1,nt=null,bt=null,Lt=null,Mt=!1}}}function n(){let k=!1,Mt=null,nt=null,bt=null,Lt=null,ot=null,Xt=null,kt=null,Te=null;return{setTest:function(ve){k||(ve?$(a.STENCIL_TEST):ht(a.STENCIL_TEST))},setMask:function(ve){Mt!==ve&&!k&&(a.stencilMask(ve),Mt=ve)},setFunc:function(ve,Ji,ln){(nt!==ve||bt!==Ji||Lt!==ln)&&(a.stencilFunc(ve,Ji,ln),nt=ve,bt=Ji,Lt=ln)},setOp:function(ve,Ji,ln){(ot!==ve||Xt!==Ji||kt!==ln)&&(a.stencilOp(ve,Ji,ln),ot=ve,Xt=Ji,kt=ln)},setLocked:function(ve){k=ve},setClear:function(ve){Te!==ve&&(a.clearStencil(ve),Te=ve)},reset:function(){k=!1,Mt=null,nt=null,bt=null,Lt=null,ot=null,Xt=null,kt=null,Te=null}}}const s=new e,r=new i,o=new n,l=new WeakMap,h=new WeakMap;let c={},u={},d={},p=new WeakMap,g=[],y=null,m=!1,f=null,x=null,b=null,_=null,S=null,T=null,A=null,M=new St(0,0,0),E=0,R=!1,D=null,z=null,B=null,N=null,H=null;const G=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,it=0;const F=a.getParameter(a.VERSION);F.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(F)[1]),W=it>=1):F.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),W=it>=2);let K=null,j={};const wt=a.getParameter(a.SCISSOR_BOX),pt=a.getParameter(a.VIEWPORT),te=new Fe().fromArray(wt),qt=new Fe().fromArray(pt);function Kt(k,Mt,nt,bt){const Lt=new Uint8Array(4),ot=a.createTexture();a.bindTexture(k,ot),a.texParameteri(k,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(k,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Xt=0;Xt<nt;Xt++)k===a.TEXTURE_3D||k===a.TEXTURE_2D_ARRAY?a.texImage3D(Mt,0,a.RGBA,1,1,bt,0,a.RGBA,a.UNSIGNED_BYTE,Lt):a.texImage2D(Mt+Xt,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,Lt);return ot}const Z={};Z[a.TEXTURE_2D]=Kt(a.TEXTURE_2D,a.TEXTURE_2D,1),Z[a.TEXTURE_CUBE_MAP]=Kt(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[a.TEXTURE_2D_ARRAY]=Kt(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),Z[a.TEXTURE_3D]=Kt(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),$(a.DEPTH_TEST),r.setFunc(Za),ct(!1),ft(kh),$(a.CULL_FACE),rt(si);function $(k){c[k]!==!0&&(a.enable(k),c[k]=!0)}function ht(k){c[k]!==!1&&(a.disable(k),c[k]=!1)}function Ct(k,Mt){return d[k]!==Mt?(a.bindFramebuffer(k,Mt),d[k]=Mt,k===a.DRAW_FRAMEBUFFER&&(d[a.FRAMEBUFFER]=Mt),k===a.FRAMEBUFFER&&(d[a.DRAW_FRAMEBUFFER]=Mt),!0):!1}function mt(k,Mt){let nt=g,bt=!1;if(k){nt=p.get(Mt),nt===void 0&&(nt=[],p.set(Mt,nt));const Lt=k.textures;if(nt.length!==Lt.length||nt[0]!==a.COLOR_ATTACHMENT0){for(let ot=0,Xt=Lt.length;ot<Xt;ot++)nt[ot]=a.COLOR_ATTACHMENT0+ot;nt.length=Lt.length,bt=!0}}else nt[0]!==a.BACK&&(nt[0]=a.BACK,bt=!0);bt&&a.drawBuffers(nt)}function zt(k){return y!==k?(a.useProgram(k),y=k,!0):!1}const se={[mn]:a.FUNC_ADD,[cp]:a.FUNC_SUBTRACT,[hp]:a.FUNC_REVERSE_SUBTRACT};se[up]=a.MIN,se[dp]=a.MAX;const et={[Na]:a.ZERO,[fp]:a.ONE,[pp]:a.SRC_COLOR,[kd]:a.SRC_ALPHA,[vp]:a.SRC_ALPHA_SATURATE,[ql]:a.DST_COLOR,[Xl]:a.DST_ALPHA,[mp]:a.ONE_MINUS_SRC_COLOR,[Bd]:a.ONE_MINUS_SRC_ALPHA,[xp]:a.ONE_MINUS_DST_COLOR,[gp]:a.ONE_MINUS_DST_ALPHA,[yp]:a.CONSTANT_COLOR,[_p]:a.ONE_MINUS_CONSTANT_COLOR,[Mp]:a.CONSTANT_ALPHA,[bp]:a.ONE_MINUS_CONSTANT_ALPHA};function rt(k,Mt,nt,bt,Lt,ot,Xt,kt,Te,ve){if(k===si){m===!0&&(ht(a.BLEND),m=!1);return}if(m===!1&&($(a.BLEND),m=!0),k!==Od){if(k!==f||ve!==R){if((x!==mn||S!==mn)&&(a.blendEquation(a.FUNC_ADD),x=mn,S=mn),ve)switch(k){case ka:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Ze:a.blendFunc(a.ONE,a.ONE);break;case Bh:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Hh:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:fe("WebGLState: Invalid blending: ",k);break}else switch(k){case ka:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Ze:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case Bh:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hh:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",k);break}b=null,_=null,T=null,A=null,M.set(0,0,0),E=0,f=k,R=ve}return}Lt=Lt||Mt,ot=ot||nt,Xt=Xt||bt,(Mt!==x||Lt!==S)&&(a.blendEquationSeparate(se[Mt],se[Lt]),x=Mt,S=Lt),(nt!==b||bt!==_||ot!==T||Xt!==A)&&(a.blendFuncSeparate(et[nt],et[bt],et[ot],et[Xt]),b=nt,_=bt,T=ot,A=Xt),(kt.equals(M)===!1||Te!==E)&&(a.blendColor(kt.r,kt.g,kt.b,Te),M.copy(kt),E=Te),f=k,R=!1}function lt(k,Mt){k.side===ai?ht(a.CULL_FACE):$(a.CULL_FACE);let nt=k.side===Si;Mt&&(nt=!nt),ct(nt),k.blending===ka&&k.transparent===!1?rt(si):rt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),r.setFunc(k.depthFunc),r.setTest(k.depthTest),r.setMask(k.depthWrite),s.setMask(k.colorWrite);const bt=k.stencilWrite;o.setTest(bt),bt&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ut(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?$(a.SAMPLE_ALPHA_TO_COVERAGE):ht(a.SAMPLE_ALPHA_TO_COVERAGE)}function ct(k){D!==k&&(k?a.frontFace(a.CW):a.frontFace(a.CCW),D=k)}function ft(k){k!==rp?($(a.CULL_FACE),k!==z&&(k===kh?a.cullFace(a.BACK):k===op?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):ht(a.CULL_FACE),z=k}function Vt(k){k!==B&&(W&&a.lineWidth(k),B=k)}function ut(k,Mt,nt){k?($(a.POLYGON_OFFSET_FILL),(N!==Mt||H!==nt)&&(N=Mt,H=nt,r.getReversed()&&(Mt=-Mt),a.polygonOffset(Mt,nt))):ht(a.POLYGON_OFFSET_FILL)}function Ot(k){k?$(a.SCISSOR_TEST):ht(a.SCISSOR_TEST)}function Yt(k){k===void 0&&(k=a.TEXTURE0+G-1),K!==k&&(a.activeTexture(k),K=k)}function U(k,Mt,nt){nt===void 0&&(K===null?nt=a.TEXTURE0+G-1:nt=K);let bt=j[nt];bt===void 0&&(bt={type:void 0,texture:void 0},j[nt]=bt),(bt.type!==k||bt.texture!==Mt)&&(K!==nt&&(a.activeTexture(nt),K=nt),a.bindTexture(k,Mt||Z[k]),bt.type=k,bt.texture=Mt)}function de(){const k=j[K];k!==void 0&&k.type!==void 0&&(a.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ie(){try{a.compressedTexImage2D(...arguments)}catch(k){fe("WebGLState:",k)}}function L(){try{a.compressedTexImage3D(...arguments)}catch(k){fe("WebGLState:",k)}}function w(){try{a.texSubImage2D(...arguments)}catch(k){fe("WebGLState:",k)}}function V(){try{a.texSubImage3D(...arguments)}catch(k){fe("WebGLState:",k)}}function X(){try{a.compressedTexSubImage2D(...arguments)}catch(k){fe("WebGLState:",k)}}function Q(){try{a.compressedTexSubImage3D(...arguments)}catch(k){fe("WebGLState:",k)}}function dt(){try{a.texStorage2D(...arguments)}catch(k){fe("WebGLState:",k)}}function gt(){try{a.texStorage3D(...arguments)}catch(k){fe("WebGLState:",k)}}function tt(){try{a.texImage2D(...arguments)}catch(k){fe("WebGLState:",k)}}function st(){try{a.texImage3D(...arguments)}catch(k){fe("WebGLState:",k)}}function _t(k){return u[k]!==void 0?u[k]:a.getParameter(k)}function Bt(k,Mt){u[k]!==Mt&&(a.pixelStorei(k,Mt),u[k]=Mt)}function yt(k){te.equals(k)===!1&&(a.scissor(k.x,k.y,k.z,k.w),te.copy(k))}function xt(k){qt.equals(k)===!1&&(a.viewport(k.x,k.y,k.z,k.w),qt.copy(k))}function Nt(k,Mt){let nt=h.get(Mt);nt===void 0&&(nt=new WeakMap,h.set(Mt,nt));let bt=nt.get(k);bt===void 0&&(bt=a.getUniformBlockIndex(Mt,k.name),nt.set(k,bt))}function Wt(k,Mt){const bt=h.get(Mt).get(k);l.get(Mt)!==bt&&(a.uniformBlockBinding(Mt,bt,k.__bindingPointIndex),l.set(Mt,bt))}function Jt(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),r.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),a.pixelStorei(a.PACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,a.BROWSER_DEFAULT_WEBGL),a.pixelStorei(a.PACK_ROW_LENGTH,0),a.pixelStorei(a.PACK_SKIP_PIXELS,0),a.pixelStorei(a.PACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_IMAGE_HEIGHT,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_SKIP_IMAGES,0),c={},u={},K=null,j={},d={},p=new WeakMap,g=[],y=null,m=!1,f=null,x=null,b=null,_=null,S=null,T=null,A=null,M=new St(0,0,0),E=0,R=!1,D=null,z=null,B=null,N=null,H=null,te.set(0,0,a.canvas.width,a.canvas.height),qt.set(0,0,a.canvas.width,a.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:$,disable:ht,bindFramebuffer:Ct,drawBuffers:mt,useProgram:zt,setBlending:rt,setMaterial:lt,setFlipSided:ct,setCullFace:ft,setLineWidth:Vt,setPolygonOffset:ut,setScissorTest:Ot,activeTexture:Yt,bindTexture:U,unbindTexture:de,compressedTexImage2D:ie,compressedTexImage3D:L,texImage2D:tt,texImage3D:st,pixelStorei:Bt,getParameter:_t,updateUBOMapping:Nt,uniformBlockBinding:Wt,texStorage2D:dt,texStorage3D:gt,texSubImage2D:w,texSubImage3D:V,compressedTexSubImage2D:X,compressedTexSubImage3D:Q,scissor:yt,viewport:xt,reset:Jt}}function l1(a,t,e,i,n,s,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new at,c=new WeakMap,u=new Set;let d;const p=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(L,w){return g?new OffscreenCanvas(L,w):vo("canvas")}function m(L,w,V){let X=1;const Q=ie(L);if((Q.width>V||Q.height>V)&&(X=V/Math.max(Q.width,Q.height)),X<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const dt=Math.floor(X*Q.width),gt=Math.floor(X*Q.height);d===void 0&&(d=y(dt,gt));const tt=w?y(dt,gt):d;return tt.width=dt,tt.height=gt,tt.getContext("2d").drawImage(L,0,0,dt,gt),Zt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+dt+"x"+gt+")."),tt}else return"data"in L&&Zt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function f(L){return L.generateMipmaps}function x(L){a.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?a.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function _(L,w,V,X,Q,dt=!1){if(L!==null){if(a[L]!==void 0)return a[L];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let gt;X&&(gt=t.get("EXT_texture_norm16"),gt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=w;if(w===a.RED&&(V===a.FLOAT&&(tt=a.R32F),V===a.HALF_FLOAT&&(tt=a.R16F),V===a.UNSIGNED_BYTE&&(tt=a.R8),V===a.UNSIGNED_SHORT&&gt&&(tt=gt.R16_EXT),V===a.SHORT&&gt&&(tt=gt.R16_SNORM_EXT)),w===a.RED_INTEGER&&(V===a.UNSIGNED_BYTE&&(tt=a.R8UI),V===a.UNSIGNED_SHORT&&(tt=a.R16UI),V===a.UNSIGNED_INT&&(tt=a.R32UI),V===a.BYTE&&(tt=a.R8I),V===a.SHORT&&(tt=a.R16I),V===a.INT&&(tt=a.R32I)),w===a.RG&&(V===a.FLOAT&&(tt=a.RG32F),V===a.HALF_FLOAT&&(tt=a.RG16F),V===a.UNSIGNED_BYTE&&(tt=a.RG8),V===a.UNSIGNED_SHORT&&gt&&(tt=gt.RG16_EXT),V===a.SHORT&&gt&&(tt=gt.RG16_SNORM_EXT)),w===a.RG_INTEGER&&(V===a.UNSIGNED_BYTE&&(tt=a.RG8UI),V===a.UNSIGNED_SHORT&&(tt=a.RG16UI),V===a.UNSIGNED_INT&&(tt=a.RG32UI),V===a.BYTE&&(tt=a.RG8I),V===a.SHORT&&(tt=a.RG16I),V===a.INT&&(tt=a.RG32I)),w===a.RGB_INTEGER&&(V===a.UNSIGNED_BYTE&&(tt=a.RGB8UI),V===a.UNSIGNED_SHORT&&(tt=a.RGB16UI),V===a.UNSIGNED_INT&&(tt=a.RGB32UI),V===a.BYTE&&(tt=a.RGB8I),V===a.SHORT&&(tt=a.RGB16I),V===a.INT&&(tt=a.RGB32I)),w===a.RGBA_INTEGER&&(V===a.UNSIGNED_BYTE&&(tt=a.RGBA8UI),V===a.UNSIGNED_SHORT&&(tt=a.RGBA16UI),V===a.UNSIGNED_INT&&(tt=a.RGBA32UI),V===a.BYTE&&(tt=a.RGBA8I),V===a.SHORT&&(tt=a.RGBA16I),V===a.INT&&(tt=a.RGBA32I)),w===a.RGB&&(V===a.UNSIGNED_SHORT&&gt&&(tt=gt.RGB16_EXT),V===a.SHORT&&gt&&(tt=gt.RGB16_SNORM_EXT),V===a.UNSIGNED_INT_5_9_9_9_REV&&(tt=a.RGB9_E5),V===a.UNSIGNED_INT_10F_11F_11F_REV&&(tt=a.R11F_G11F_B10F)),w===a.RGBA){const st=dt?xo:he.getTransfer(Q);V===a.FLOAT&&(tt=a.RGBA32F),V===a.HALF_FLOAT&&(tt=a.RGBA16F),V===a.UNSIGNED_BYTE&&(tt=st===_e?a.SRGB8_ALPHA8:a.RGBA8),V===a.UNSIGNED_SHORT&&gt&&(tt=gt.RGBA16_EXT),V===a.SHORT&&gt&&(tt=gt.RGBA16_SNORM_EXT),V===a.UNSIGNED_SHORT_4_4_4_4&&(tt=a.RGBA4),V===a.UNSIGNED_SHORT_5_5_5_1&&(tt=a.RGB5_A1)}return(tt===a.R16F||tt===a.R32F||tt===a.RG16F||tt===a.RG32F||tt===a.RGBA16F||tt===a.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function S(L,w){let V;return L?w===null||w===_n||w===oa?V=a.DEPTH24_STENCIL8:w===an?V=a.DEPTH32F_STENCIL8:w===Ja&&(V=a.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===_n||w===oa?V=a.DEPTH_COMPONENT24:w===an?V=a.DEPTH_COMPONENT32F:w===Ja&&(V=a.DEPTH_COMPONENT16),V}function T(L,w){return f(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ve&&L.minFilter!==li?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function A(L){const w=L.target;w.removeEventListener("dispose",A),E(w),w.isVideoTexture&&c.delete(w),w.isHTMLTexture&&u.delete(w)}function M(L){const w=L.target;w.removeEventListener("dispose",M),D(w)}function E(L){const w=i.get(L);if(w.__webglInit===void 0)return;const V=L.source,X=p.get(V);if(X){const Q=X[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&R(L),Object.keys(X).length===0&&p.delete(V)}i.remove(L)}function R(L){const w=i.get(L);a.deleteTexture(w.__webglTexture);const V=L.source,X=p.get(V);delete X[w.__cacheKey],r.memory.textures--}function D(L){const w=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(w.__webglFramebuffer[X]))for(let Q=0;Q<w.__webglFramebuffer[X].length;Q++)a.deleteFramebuffer(w.__webglFramebuffer[X][Q]);else a.deleteFramebuffer(w.__webglFramebuffer[X]);w.__webglDepthbuffer&&a.deleteRenderbuffer(w.__webglDepthbuffer[X])}else{if(Array.isArray(w.__webglFramebuffer))for(let X=0;X<w.__webglFramebuffer.length;X++)a.deleteFramebuffer(w.__webglFramebuffer[X]);else a.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&a.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&a.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let X=0;X<w.__webglColorRenderbuffer.length;X++)w.__webglColorRenderbuffer[X]&&a.deleteRenderbuffer(w.__webglColorRenderbuffer[X]);w.__webglDepthRenderbuffer&&a.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const V=L.textures;for(let X=0,Q=V.length;X<Q;X++){const dt=i.get(V[X]);dt.__webglTexture&&(a.deleteTexture(dt.__webglTexture),r.memory.textures--),i.remove(V[X])}i.remove(L)}let z=0;function B(){z=0}function N(){return z}function H(L){z=L}function G(){const L=z;return L>=n.maxTextures&&Zt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+n.maxTextures),z+=1,L}function W(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function it(L,w){const V=i.get(L);if(L.isVideoTexture&&U(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&V.__version!==L.version){const X=L.image;if(X===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(V,L,w);return}}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(a.TEXTURE_2D,V.__webglTexture,a.TEXTURE0+w)}function F(L,w){const V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){ht(V,L,w);return}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(a.TEXTURE_2D_ARRAY,V.__webglTexture,a.TEXTURE0+w)}function K(L,w){const V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){ht(V,L,w);return}e.bindTexture(a.TEXTURE_3D,V.__webglTexture,a.TEXTURE0+w)}function j(L,w){const V=i.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&V.__version!==L.version){Ct(V,L,w);return}e.bindTexture(a.TEXTURE_CUBE_MAP,V.__webglTexture,a.TEXTURE0+w)}const wt={[Es]:a.REPEAT,[Dn]:a.CLAMP_TO_EDGE,[tc]:a.MIRRORED_REPEAT},pt={[Ve]:a.NEAREST,[Ep]:a.NEAREST_MIPMAP_NEAREST,[ur]:a.NEAREST_MIPMAP_LINEAR,[li]:a.LINEAR,[Xo]:a.LINEAR_MIPMAP_NEAREST,[_s]:a.LINEAR_MIPMAP_LINEAR},te={[Rp]:a.NEVER,[zp]:a.ALWAYS,[Pp]:a.LESS,[eh]:a.LEQUAL,[Lp]:a.EQUAL,[ih]:a.GEQUAL,[Dp]:a.GREATER,[Ip]:a.NOTEQUAL};function qt(L,w){if(w.type===an&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===li||w.magFilter===Xo||w.magFilter===ur||w.magFilter===_s||w.minFilter===li||w.minFilter===Xo||w.minFilter===ur||w.minFilter===_s)&&Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(L,a.TEXTURE_WRAP_S,wt[w.wrapS]),a.texParameteri(L,a.TEXTURE_WRAP_T,wt[w.wrapT]),(L===a.TEXTURE_3D||L===a.TEXTURE_2D_ARRAY)&&a.texParameteri(L,a.TEXTURE_WRAP_R,wt[w.wrapR]),a.texParameteri(L,a.TEXTURE_MAG_FILTER,pt[w.magFilter]),a.texParameteri(L,a.TEXTURE_MIN_FILTER,pt[w.minFilter]),w.compareFunction&&(a.texParameteri(L,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(L,a.TEXTURE_COMPARE_FUNC,te[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ve||w.minFilter!==ur&&w.minFilter!==_s||w.type===an&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");a.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Kt(L,w){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",A));const X=w.source;let Q=p.get(X);Q===void 0&&(Q={},p.set(X,Q));const dt=W(w);if(dt!==L.__cacheKey){Q[dt]===void 0&&(Q[dt]={texture:a.createTexture(),usedTimes:0},r.memory.textures++,V=!0),Q[dt].usedTimes++;const gt=Q[L.__cacheKey];gt!==void 0&&(Q[L.__cacheKey].usedTimes--,gt.usedTimes===0&&R(w)),L.__cacheKey=dt,L.__webglTexture=Q[dt].texture}return V}function Z(L,w,V){return Math.floor(Math.floor(L/V)/w)}function $(L,w,V,X){const dt=L.updateRanges;if(dt.length===0)e.texSubImage2D(a.TEXTURE_2D,0,0,0,w.width,w.height,V,X,w.data);else{dt.sort((Bt,yt)=>Bt.start-yt.start);let gt=0;for(let Bt=1;Bt<dt.length;Bt++){const yt=dt[gt],xt=dt[Bt],Nt=yt.start+yt.count,Wt=Z(xt.start,w.width,4),Jt=Z(yt.start,w.width,4);xt.start<=Nt+1&&Wt===Jt&&Z(xt.start+xt.count-1,w.width,4)===Wt?yt.count=Math.max(yt.count,xt.start+xt.count-yt.start):(++gt,dt[gt]=xt)}dt.length=gt+1;const tt=e.getParameter(a.UNPACK_ROW_LENGTH),st=e.getParameter(a.UNPACK_SKIP_PIXELS),_t=e.getParameter(a.UNPACK_SKIP_ROWS);e.pixelStorei(a.UNPACK_ROW_LENGTH,w.width);for(let Bt=0,yt=dt.length;Bt<yt;Bt++){const xt=dt[Bt],Nt=Math.floor(xt.start/4),Wt=Math.ceil(xt.count/4),Jt=Nt%w.width,k=Math.floor(Nt/w.width),Mt=Wt,nt=1;e.pixelStorei(a.UNPACK_SKIP_PIXELS,Jt),e.pixelStorei(a.UNPACK_SKIP_ROWS,k),e.texSubImage2D(a.TEXTURE_2D,0,Jt,k,Mt,nt,V,X,w.data)}L.clearUpdateRanges(),e.pixelStorei(a.UNPACK_ROW_LENGTH,tt),e.pixelStorei(a.UNPACK_SKIP_PIXELS,st),e.pixelStorei(a.UNPACK_SKIP_ROWS,_t)}}function ht(L,w,V){let X=a.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(X=a.TEXTURE_2D_ARRAY),w.isData3DTexture&&(X=a.TEXTURE_3D);const Q=Kt(L,w),dt=w.source;e.bindTexture(X,L.__webglTexture,a.TEXTURE0+V);const gt=i.get(dt);if(dt.version!==gt.__version||Q===!0){if(e.activeTexture(a.TEXTURE0+V),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const nt=he.getPrimaries(he.workingColorSpace),bt=w.colorSpace===$n?null:he.getPrimaries(w.colorSpace),Lt=w.colorSpace===$n||nt===bt?a.NONE:a.BROWSER_DEFAULT_WEBGL;e.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}e.pixelStorei(a.UNPACK_ALIGNMENT,w.unpackAlignment);let st=m(w.image,!1,n.maxTextureSize);st=de(w,st);const _t=s.convert(w.format,w.colorSpace),Bt=s.convert(w.type);let yt=_(w.internalFormat,_t,Bt,w.normalized,w.colorSpace,w.isVideoTexture);qt(X,w);let xt;const Nt=w.mipmaps,Wt=w.isVideoTexture!==!0,Jt=gt.__version===void 0||Q===!0,k=dt.dataReady,Mt=T(w,st);if(w.isDepthTexture)yt=S(w.format===ss,w.type),Jt&&(Wt?e.texStorage2D(a.TEXTURE_2D,1,yt,st.width,st.height):e.texImage2D(a.TEXTURE_2D,0,yt,st.width,st.height,0,_t,Bt,null));else if(w.isDataTexture)if(Nt.length>0){Wt&&Jt&&e.texStorage2D(a.TEXTURE_2D,Mt,yt,Nt[0].width,Nt[0].height);for(let nt=0,bt=Nt.length;nt<bt;nt++)xt=Nt[nt],Wt?k&&e.texSubImage2D(a.TEXTURE_2D,nt,0,0,xt.width,xt.height,_t,Bt,xt.data):e.texImage2D(a.TEXTURE_2D,nt,yt,xt.width,xt.height,0,_t,Bt,xt.data);w.generateMipmaps=!1}else Wt?(Jt&&e.texStorage2D(a.TEXTURE_2D,Mt,yt,st.width,st.height),k&&$(w,st,_t,Bt)):e.texImage2D(a.TEXTURE_2D,0,yt,st.width,st.height,0,_t,Bt,st.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Wt&&Jt&&e.texStorage3D(a.TEXTURE_2D_ARRAY,Mt,yt,Nt[0].width,Nt[0].height,st.depth);for(let nt=0,bt=Nt.length;nt<bt;nt++)if(xt=Nt[nt],w.format!==Ki)if(_t!==null)if(Wt){if(k)if(w.layerUpdates.size>0){const Lt=Ru(xt.width,xt.height,w.format,w.type);for(const ot of w.layerUpdates){const Xt=xt.data.subarray(ot*Lt/xt.data.BYTES_PER_ELEMENT,(ot+1)*Lt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,nt,0,0,ot,xt.width,xt.height,1,_t,Xt)}}else e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,nt,0,0,0,xt.width,xt.height,st.depth,_t,xt.data)}else e.compressedTexImage3D(a.TEXTURE_2D_ARRAY,nt,yt,xt.width,xt.height,st.depth,0,xt.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?k&&e.texSubImage3D(a.TEXTURE_2D_ARRAY,nt,0,0,0,xt.width,xt.height,st.depth,_t,Bt,xt.data):e.texImage3D(a.TEXTURE_2D_ARRAY,nt,yt,xt.width,xt.height,st.depth,0,_t,Bt,xt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Wt&&Jt&&e.texStorage2D(a.TEXTURE_2D,Mt,yt,Nt[0].width,Nt[0].height);for(let nt=0,bt=Nt.length;nt<bt;nt++)xt=Nt[nt],w.format!==Ki?_t!==null?Wt?k&&e.compressedTexSubImage2D(a.TEXTURE_2D,nt,0,0,xt.width,xt.height,_t,xt.data):e.compressedTexImage2D(a.TEXTURE_2D,nt,yt,xt.width,xt.height,0,xt.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?k&&e.texSubImage2D(a.TEXTURE_2D,nt,0,0,xt.width,xt.height,_t,Bt,xt.data):e.texImage2D(a.TEXTURE_2D,nt,yt,xt.width,xt.height,0,_t,Bt,xt.data)}else if(w.isDataArrayTexture)if(Wt){if(Jt&&e.texStorage3D(a.TEXTURE_2D_ARRAY,Mt,yt,st.width,st.height,st.depth),k)if(w.layerUpdates.size>0){const nt=Ru(st.width,st.height,w.format,w.type);for(const bt of w.layerUpdates){const Lt=st.data.subarray(bt*nt/st.data.BYTES_PER_ELEMENT,(bt+1)*nt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,bt,st.width,st.height,1,_t,Bt,Lt)}w.clearLayerUpdates()}else e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,_t,Bt,st.data)}else e.texImage3D(a.TEXTURE_2D_ARRAY,0,yt,st.width,st.height,st.depth,0,_t,Bt,st.data);else if(w.isData3DTexture)Wt?(Jt&&e.texStorage3D(a.TEXTURE_3D,Mt,yt,st.width,st.height,st.depth),k&&e.texSubImage3D(a.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,_t,Bt,st.data)):e.texImage3D(a.TEXTURE_3D,0,yt,st.width,st.height,st.depth,0,_t,Bt,st.data);else if(w.isFramebufferTexture){if(Jt)if(Wt)e.texStorage2D(a.TEXTURE_2D,Mt,yt,st.width,st.height);else{let nt=st.width,bt=st.height;for(let Lt=0;Lt<Mt;Lt++)e.texImage2D(a.TEXTURE_2D,Lt,yt,nt,bt,0,_t,Bt,null),nt>>=1,bt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in a){const nt=a.canvas;if(nt.hasAttribute("layoutsubtree")||nt.setAttribute("layoutsubtree","true"),st.parentNode!==nt){nt.appendChild(st),u.add(w),nt.onpaint=bt=>{const Lt=bt.changedElements;for(const ot of u)Lt.includes(ot.image)&&(ot.needsUpdate=!0)},nt.requestPaint();return}if(a.texElementImage2D.length===3)a.texElementImage2D(a.TEXTURE_2D,a.RGBA8,st);else{const Lt=a.RGBA,ot=a.RGBA,Xt=a.UNSIGNED_BYTE;a.texElementImage2D(a.TEXTURE_2D,0,Lt,ot,Xt,st)}a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE)}}else if(Nt.length>0){if(Wt&&Jt){const nt=ie(Nt[0]);e.texStorage2D(a.TEXTURE_2D,Mt,yt,nt.width,nt.height)}for(let nt=0,bt=Nt.length;nt<bt;nt++)xt=Nt[nt],Wt?k&&e.texSubImage2D(a.TEXTURE_2D,nt,0,0,_t,Bt,xt):e.texImage2D(a.TEXTURE_2D,nt,yt,_t,Bt,xt);w.generateMipmaps=!1}else if(Wt){if(Jt){const nt=ie(st);e.texStorage2D(a.TEXTURE_2D,Mt,yt,nt.width,nt.height)}k&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,_t,Bt,st)}else e.texImage2D(a.TEXTURE_2D,0,yt,_t,Bt,st);f(w)&&x(X),gt.__version=dt.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Ct(L,w,V){if(w.image.length!==6)return;const X=Kt(L,w),Q=w.source;e.bindTexture(a.TEXTURE_CUBE_MAP,L.__webglTexture,a.TEXTURE0+V);const dt=i.get(Q);if(Q.version!==dt.__version||X===!0){e.activeTexture(a.TEXTURE0+V);const gt=he.getPrimaries(he.workingColorSpace),tt=w.colorSpace===$n?null:he.getPrimaries(w.colorSpace),st=w.colorSpace===$n||gt===tt?a.NONE:a.BROWSER_DEFAULT_WEBGL;e.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(a.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);const _t=w.isCompressedTexture||w.image[0].isCompressedTexture,Bt=w.image[0]&&w.image[0].isDataTexture,yt=[];for(let ot=0;ot<6;ot++)!_t&&!Bt?yt[ot]=m(w.image[ot],!0,n.maxCubemapSize):yt[ot]=Bt?w.image[ot].image:w.image[ot],yt[ot]=de(w,yt[ot]);const xt=yt[0],Nt=s.convert(w.format,w.colorSpace),Wt=s.convert(w.type),Jt=_(w.internalFormat,Nt,Wt,w.normalized,w.colorSpace),k=w.isVideoTexture!==!0,Mt=dt.__version===void 0||X===!0,nt=Q.dataReady;let bt=T(w,xt);qt(a.TEXTURE_CUBE_MAP,w);let Lt;if(_t){k&&Mt&&e.texStorage2D(a.TEXTURE_CUBE_MAP,bt,Jt,xt.width,xt.height);for(let ot=0;ot<6;ot++){Lt=yt[ot].mipmaps;for(let Xt=0;Xt<Lt.length;Xt++){const kt=Lt[Xt];w.format!==Ki?Nt!==null?k?nt&&e.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Xt,0,0,kt.width,kt.height,Nt,kt.data):e.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Xt,Jt,kt.width,kt.height,0,kt.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?nt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Xt,0,0,kt.width,kt.height,Nt,Wt,kt.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Xt,Jt,kt.width,kt.height,0,Nt,Wt,kt.data)}}}else{if(Lt=w.mipmaps,k&&Mt){Lt.length>0&&bt++;const ot=ie(yt[0]);e.texStorage2D(a.TEXTURE_CUBE_MAP,bt,Jt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(Bt){k?nt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,yt[ot].width,yt[ot].height,Nt,Wt,yt[ot].data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Jt,yt[ot].width,yt[ot].height,0,Nt,Wt,yt[ot].data);for(let Xt=0;Xt<Lt.length;Xt++){const Te=Lt[Xt].image[ot].image;k?nt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Xt+1,0,0,Te.width,Te.height,Nt,Wt,Te.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Xt+1,Jt,Te.width,Te.height,0,Nt,Wt,Te.data)}}else{k?nt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Nt,Wt,yt[ot]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Jt,Nt,Wt,yt[ot]);for(let Xt=0;Xt<Lt.length;Xt++){const kt=Lt[Xt];k?nt&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Xt+1,0,0,Nt,Wt,kt.image[ot]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Xt+1,Jt,Nt,Wt,kt.image[ot])}}}f(w)&&x(a.TEXTURE_CUBE_MAP),dt.__version=Q.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function mt(L,w,V,X,Q,dt){const gt=s.convert(V.format,V.colorSpace),tt=s.convert(V.type),st=_(V.internalFormat,gt,tt,V.normalized,V.colorSpace),_t=i.get(w),Bt=i.get(V);if(Bt.__renderTarget=w,!_t.__hasExternalTextures){const yt=Math.max(1,w.width>>dt),xt=Math.max(1,w.height>>dt);Q===a.TEXTURE_3D||Q===a.TEXTURE_2D_ARRAY?e.texImage3D(Q,dt,st,yt,xt,w.depth,0,gt,tt,null):e.texImage2D(Q,dt,st,yt,xt,0,gt,tt,null)}e.bindFramebuffer(a.FRAMEBUFFER,L),Yt(w)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,X,Q,Bt.__webglTexture,0,Ot(w)):(Q===a.TEXTURE_2D||Q>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,X,Q,Bt.__webglTexture,dt),e.bindFramebuffer(a.FRAMEBUFFER,null)}function zt(L,w,V){if(a.bindRenderbuffer(a.RENDERBUFFER,L),w.depthBuffer){const X=w.depthTexture,Q=X&&X.isDepthTexture?X.type:null,dt=S(w.stencilBuffer,Q),gt=w.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;Yt(w)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Ot(w),dt,w.width,w.height):V?a.renderbufferStorageMultisample(a.RENDERBUFFER,Ot(w),dt,w.width,w.height):a.renderbufferStorage(a.RENDERBUFFER,dt,w.width,w.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,gt,a.RENDERBUFFER,L)}else{const X=w.textures;for(let Q=0;Q<X.length;Q++){const dt=X[Q],gt=s.convert(dt.format,dt.colorSpace),tt=s.convert(dt.type),st=_(dt.internalFormat,gt,tt,dt.normalized,dt.colorSpace);Yt(w)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Ot(w),st,w.width,w.height):V?a.renderbufferStorageMultisample(a.RENDERBUFFER,Ot(w),st,w.width,w.height):a.renderbufferStorage(a.RENDERBUFFER,st,w.width,w.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function se(L,w,V){const X=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(a.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=i.get(w.depthTexture);if(Q.__renderTarget=w,(!Q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),X){if(Q.__webglInit===void 0&&(Q.__webglInit=!0,w.depthTexture.addEventListener("dispose",A)),Q.__webglTexture===void 0){Q.__webglTexture=a.createTexture(),e.bindTexture(a.TEXTURE_CUBE_MAP,Q.__webglTexture),qt(a.TEXTURE_CUBE_MAP,w.depthTexture);const _t=s.convert(w.depthTexture.format),Bt=s.convert(w.depthTexture.type);let yt;w.depthTexture.format===Un?yt=a.DEPTH_COMPONENT24:w.depthTexture.format===ss&&(yt=a.DEPTH24_STENCIL8);for(let xt=0;xt<6;xt++)a.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,yt,w.width,w.height,0,_t,Bt,null)}}else it(w.depthTexture,0);const dt=Q.__webglTexture,gt=Ot(w),tt=X?a.TEXTURE_CUBE_MAP_POSITIVE_X+V:a.TEXTURE_2D,st=w.depthTexture.format===ss?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;if(w.depthTexture.format===Un)Yt(w)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,st,tt,dt,0,gt):a.framebufferTexture2D(a.FRAMEBUFFER,st,tt,dt,0);else if(w.depthTexture.format===ss)Yt(w)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,st,tt,dt,0,gt):a.framebufferTexture2D(a.FRAMEBUFFER,st,tt,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(L){const w=i.get(L),V=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){const X=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),X){const Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,X.removeEventListener("dispose",Q)};X.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=X}if(L.depthTexture&&!w.__autoAllocateDepthBuffer)if(V)for(let X=0;X<6;X++)se(w.__webglFramebuffer[X],L,X);else{const X=L.texture.mipmaps;X&&X.length>0?se(w.__webglFramebuffer[0],L,0):se(w.__webglFramebuffer,L,0)}else if(V){w.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(a.FRAMEBUFFER,w.__webglFramebuffer[X]),w.__webglDepthbuffer[X]===void 0)w.__webglDepthbuffer[X]=a.createRenderbuffer(),zt(w.__webglDepthbuffer[X],L,!1);else{const Q=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,dt=w.__webglDepthbuffer[X];a.bindRenderbuffer(a.RENDERBUFFER,dt),a.framebufferRenderbuffer(a.FRAMEBUFFER,Q,a.RENDERBUFFER,dt)}}else{const X=L.texture.mipmaps;if(X&&X.length>0?e.bindFramebuffer(a.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(a.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=a.createRenderbuffer(),zt(w.__webglDepthbuffer,L,!1);else{const Q=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,dt=w.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,dt),a.framebufferRenderbuffer(a.FRAMEBUFFER,Q,a.RENDERBUFFER,dt)}}e.bindFramebuffer(a.FRAMEBUFFER,null)}function rt(L,w,V){const X=i.get(L);w!==void 0&&mt(X.__webglFramebuffer,L,L.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),V!==void 0&&et(L)}function lt(L){const w=L.texture,V=i.get(L),X=i.get(w);L.addEventListener("dispose",M);const Q=L.textures,dt=L.isWebGLCubeRenderTarget===!0,gt=Q.length>1;if(gt||(X.__webglTexture===void 0&&(X.__webglTexture=a.createTexture()),X.__version=w.version,r.memory.textures++),dt){V.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[tt]=[];for(let st=0;st<w.mipmaps.length;st++)V.__webglFramebuffer[tt][st]=a.createFramebuffer()}else V.__webglFramebuffer[tt]=a.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let tt=0;tt<w.mipmaps.length;tt++)V.__webglFramebuffer[tt]=a.createFramebuffer()}else V.__webglFramebuffer=a.createFramebuffer();if(gt)for(let tt=0,st=Q.length;tt<st;tt++){const _t=i.get(Q[tt]);_t.__webglTexture===void 0&&(_t.__webglTexture=a.createTexture(),r.memory.textures++)}if(L.samples>0&&Yt(L)===!1){V.__webglMultisampledFramebuffer=a.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(a.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let tt=0;tt<Q.length;tt++){const st=Q[tt];V.__webglColorRenderbuffer[tt]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,V.__webglColorRenderbuffer[tt]);const _t=s.convert(st.format,st.colorSpace),Bt=s.convert(st.type),yt=_(st.internalFormat,_t,Bt,st.normalized,st.colorSpace,L.isXRRenderTarget===!0),xt=Ot(L);a.renderbufferStorageMultisample(a.RENDERBUFFER,xt,yt,L.width,L.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+tt,a.RENDERBUFFER,V.__webglColorRenderbuffer[tt])}a.bindRenderbuffer(a.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=a.createRenderbuffer(),zt(V.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(a.FRAMEBUFFER,null)}}if(dt){e.bindTexture(a.TEXTURE_CUBE_MAP,X.__webglTexture),qt(a.TEXTURE_CUBE_MAP,w);for(let tt=0;tt<6;tt++)if(w.mipmaps&&w.mipmaps.length>0)for(let st=0;st<w.mipmaps.length;st++)mt(V.__webglFramebuffer[tt][st],L,w,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+tt,st);else mt(V.__webglFramebuffer[tt],L,w,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);f(w)&&x(a.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(gt){for(let tt=0,st=Q.length;tt<st;tt++){const _t=Q[tt],Bt=i.get(_t);let yt=a.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(yt=L.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(yt,Bt.__webglTexture),qt(yt,_t),mt(V.__webglFramebuffer,L,_t,a.COLOR_ATTACHMENT0+tt,yt,0),f(_t)&&x(yt)}e.unbindTexture()}else{let tt=a.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(tt=L.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(tt,X.__webglTexture),qt(tt,w),w.mipmaps&&w.mipmaps.length>0)for(let st=0;st<w.mipmaps.length;st++)mt(V.__webglFramebuffer[st],L,w,a.COLOR_ATTACHMENT0,tt,st);else mt(V.__webglFramebuffer,L,w,a.COLOR_ATTACHMENT0,tt,0);f(w)&&x(tt),e.unbindTexture()}L.depthBuffer&&et(L)}function ct(L){const w=L.textures;for(let V=0,X=w.length;V<X;V++){const Q=w[V];if(f(Q)){const dt=b(L),gt=i.get(Q).__webglTexture;e.bindTexture(dt,gt),x(dt),e.unbindTexture()}}}const ft=[],Vt=[];function ut(L){if(L.samples>0){if(Yt(L)===!1){const w=L.textures,V=L.width,X=L.height;let Q=a.COLOR_BUFFER_BIT;const dt=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,gt=i.get(L),tt=w.length>1;if(tt)for(let _t=0;_t<w.length;_t++)e.bindFramebuffer(a.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+_t,a.RENDERBUFFER,null),e.bindFramebuffer(a.FRAMEBUFFER,gt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+_t,a.TEXTURE_2D,null,0);e.bindFramebuffer(a.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer);const st=L.texture.mipmaps;st&&st.length>0?e.bindFramebuffer(a.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(a.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let _t=0;_t<w.length;_t++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=a.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=a.STENCIL_BUFFER_BIT)),tt){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,gt.__webglColorRenderbuffer[_t]);const Bt=i.get(w[_t]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,Bt,0)}a.blitFramebuffer(0,0,V,X,0,0,V,X,Q,a.NEAREST),l===!0&&(ft.length=0,Vt.length=0,ft.push(a.COLOR_ATTACHMENT0+_t),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&(ft.push(dt),Vt.push(dt),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,Vt)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(a.READ_FRAMEBUFFER,null),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),tt)for(let _t=0;_t<w.length;_t++){e.bindFramebuffer(a.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+_t,a.RENDERBUFFER,gt.__webglColorRenderbuffer[_t]);const Bt=i.get(w[_t]).__webglTexture;e.bindFramebuffer(a.FRAMEBUFFER,gt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+_t,a.TEXTURE_2D,Bt,0)}e.bindFramebuffer(a.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const w=L.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[w])}}}function Ot(L){return Math.min(n.maxSamples,L.samples)}function Yt(L){const w=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function U(L){const w=r.render.frame;c.get(L)!==w&&(c.set(L,w),L.update())}function de(L,w){const V=L.colorSpace,X=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==go&&V!==$n&&(he.getTransfer(V)===_e?(X!==Ki||Q!==Ei)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",V)),w}function ie(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=G,this.resetTextureUnits=B,this.getTextureUnits=N,this.setTextureUnits=H,this.setTexture2D=it,this.setTexture2DArray=F,this.setTexture3D=K,this.setTextureCube=j,this.rebindTextures=rt,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Yt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function c1(a,t){function e(i,n=$n){let s;const r=he.getTransfer(n);if(i===Ei)return a.UNSIGNED_BYTE;if(i===Zc)return a.UNSIGNED_SHORT_4_4_4_4;if(i===Jc)return a.UNSIGNED_SHORT_5_5_5_1;if(i===Xd)return a.UNSIGNED_INT_5_9_9_9_REV;if(i===qd)return a.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vd)return a.BYTE;if(i===Wd)return a.SHORT;if(i===Ja)return a.UNSIGNED_SHORT;if(i===Kc)return a.INT;if(i===_n)return a.UNSIGNED_INT;if(i===an)return a.FLOAT;if(i===Qe)return a.HALF_FLOAT;if(i===Yd)return a.ALPHA;if(i===Kd)return a.RGB;if(i===Ki)return a.RGBA;if(i===Un)return a.DEPTH_COMPONENT;if(i===ss)return a.DEPTH_STENCIL;if(i===jc)return a.RED;if(i===Qc)return a.RED_INTEGER;if(i===Ts)return a.RG;if(i===$c)return a.RG_INTEGER;if(i===th)return a.RGBA_INTEGER;if(i===so||i===ao||i===ro||i===oo)if(r===_e)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===so)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ao)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ro)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===so)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ao)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ro)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===oo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ec||i===ic||i===nc||i===sc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ec)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ic)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ac||i===rc||i===oc||i===lc||i===cc||i===fo||i===hc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ac||i===rc)return r===_e?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===oc)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===lc)return s.COMPRESSED_R11_EAC;if(i===cc)return s.COMPRESSED_SIGNED_R11_EAC;if(i===fo)return s.COMPRESSED_RG11_EAC;if(i===hc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===xc||i===vc||i===yc||i===_c||i===Mc||i===bc||i===Sc||i===wc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===uc)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dc)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fc)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===pc)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mc)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gc)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xc)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vc)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yc)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_c)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mc)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bc)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sc)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wc)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ec||i===Tc||i===Ac)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Ec)return r===_e?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Tc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ac)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cc||i===Rc||i===po||i===Pc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Cc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Rc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===po)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Pc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===oa?a.UNSIGNED_INT_24_8:a[i]!==void 0?a[i]:null}return{convert:e}}const h1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u1=`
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

}`;class d1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new rf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new be({vertexShader:h1,fragmentShader:u1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new At(new or(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class f1 extends Rs{constructor(t,e){super();const i=this;let n=null,s=1,r=null,o="local-floor",l=1,h=null,c=null,u=null,d=null,p=null,g=null;const y=typeof XRWebGLBinding<"u",m=new d1,f={},x=e.getContextAttributes();let b=null,_=null;const S=[],T=[],A=new at;let M=null,E=null;const R=new Li;R.viewport=new Fe;const D=new Li;D.viewport=new Fe;const z=[R,D],B=new ym;let N=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let $=S[Z];return $===void 0&&($=new Qo,S[Z]=$),$.getTargetRaySpace()},this.getControllerGrip=function(Z){let $=S[Z];return $===void 0&&($=new Qo,S[Z]=$),$.getGripSpace()},this.getHand=function(Z){let $=S[Z];return $===void 0&&($=new Qo,S[Z]=$),$.getHandSpace()};function G(Z){const $=T.indexOf(Z.inputSource);if($===-1)return;const ht=S[$];ht!==void 0&&(ht.update(Z.inputSource,Z.frame,h||r),ht.dispatchEvent({type:Z.type,data:Z.inputSource}))}function W(){n.removeEventListener("select",G),n.removeEventListener("selectstart",G),n.removeEventListener("selectend",G),n.removeEventListener("squeeze",G),n.removeEventListener("squeezestart",G),n.removeEventListener("squeezeend",G),n.removeEventListener("end",W),n.removeEventListener("inputsourceschange",it);for(let Z=0;Z<S.length;Z++){const $=T[Z];$!==null&&(T[Z]=null,S[Z].disconnect($))}N=null,H=null,m.reset();for(const Z in f)delete f[Z];if(t.setRenderTarget(b),p=null,d=null,u=null,n=null,_=null,Kt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(A.width,A.height,!1),E!==null){const Z=E.camera;Z.fov=E.fov,Z.zoom=E.zoom,Z.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||r},this.setReferenceSpace=function(Z){h=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(b=t.getRenderTarget(),n.addEventListener("select",G),n.addEventListener("selectstart",G),n.addEventListener("selectend",G),n.addEventListener("squeeze",G),n.addEventListener("squeezestart",G),n.addEventListener("squeezeend",G),n.addEventListener("end",W),n.addEventListener("inputsourceschange",it),x.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(A),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,Ct=null,mt=null;x.depth&&(mt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=x.stencil?ss:Un,Ct=x.stencil?oa:_n);const zt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(zt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Je(d.textureWidth,d.textureHeight,{format:Ki,type:Ei,depthTexture:new la(d.textureWidth,d.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ht={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,e,ht),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Je(p.framebufferWidth,p.framebufferHeight,{format:Ki,type:Ei,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,r=await n.requestReferenceSpace(o),Kt.setContext(n),Kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(Z){for(let $=0;$<Z.removed.length;$++){const ht=Z.removed[$],Ct=T.indexOf(ht);Ct>=0&&(T[Ct]=null,S[Ct].disconnect(ht))}for(let $=0;$<Z.added.length;$++){const ht=Z.added[$];let Ct=T.indexOf(ht);if(Ct===-1){for(let zt=0;zt<S.length;zt++)if(zt>=T.length){T.push(ht),Ct=zt;break}else if(T[zt]===null){T[zt]=ht,Ct=zt;break}if(Ct===-1)break}const mt=S[Ct];mt&&mt.connect(ht)}}const F=new I,K=new I;function j(Z,$,ht){F.setFromMatrixPosition($.matrixWorld),K.setFromMatrixPosition(ht.matrixWorld);const Ct=F.distanceTo(K),mt=$.projectionMatrix.elements,zt=ht.projectionMatrix.elements,se=mt[14]/(mt[10]-1),et=mt[14]/(mt[10]+1),rt=(mt[9]+1)/mt[5],lt=(mt[9]-1)/mt[5],ct=(mt[8]-1)/mt[0],ft=(zt[8]+1)/zt[0],Vt=se*ct,ut=se*ft,Ot=Ct/(-ct+ft),Yt=Ot*-ct;if($.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Yt),Z.translateZ(Ot),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),mt[10]===-1)Z.projectionMatrix.copy($.projectionMatrix),Z.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const U=se+Ot,de=et+Ot,ie=Vt-Yt,L=ut+(Ct-Yt),w=rt*et/de*U,V=lt*et/de*U;Z.projectionMatrix.makePerspective(ie,L,w,V,U,de),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function wt(Z,$){$===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices($.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let $=Z.near,ht=Z.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(ht=m.depthFar)),B.near=D.near=R.near=$,B.far=D.far=R.far=ht,(N!==B.near||H!==B.far)&&(n.updateRenderState({depthNear:B.near,depthFar:B.far}),N=B.near,H=B.far),B.layers.mask=Z.layers.mask|6,R.layers.mask=B.layers.mask&-5,D.layers.mask=B.layers.mask&-3;const Ct=Z.parent,mt=B.cameras;wt(B,Ct);for(let zt=0;zt<mt.length;zt++)wt(mt[zt],Ct);mt.length===2?j(B,R,D):B.projectionMatrix.copy(R.projectionMatrix),E===null&&Z.isPerspectiveCamera&&(E={camera:Z,fov:Z.fov,zoom:Z.zoom}),pt(Z,B,Ct)};function pt(Z,$,ht){ht===null?Z.matrix.copy($.matrixWorld):(Z.matrix.copy(ht.matrixWorld),Z.matrix.invert(),Z.matrix.multiply($.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy($.projectionMatrix),Z.projectionMatrixInverse.copy($.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Qa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(Z){return f[Z]};let te=null;function qt(Z,$){if(c=$.getViewerPose(h||r),g=$,c!==null){const ht=c.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let Ct=!1;ht.length!==B.cameras.length&&(B.cameras.length=0,Ct=!0);for(let et=0;et<ht.length;et++){const rt=ht[et];let lt=null;if(p!==null)lt=p.getViewport(rt);else{const ft=u.getViewSubImage(d,rt);lt=ft.viewport,et===0&&(t.setRenderTargetTextures(_,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(_))}let ct=z[et];ct===void 0&&(ct=new Li,ct.layers.enable(et),ct.viewport=new Fe,z[et]=ct),ct.matrix.fromArray(rt.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(rt.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(lt.x,lt.y,lt.width,lt.height),et===0&&(B.matrix.copy(ct.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ct===!0&&B.cameras.push(ct)}const mt=n.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&y){u=i.getBinding();const et=u.getDepthInformation(ht[0]);et&&et.isValid&&et.texture&&m.init(et,n.renderState)}if(mt&&mt.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let et=0;et<ht.length;et++){const rt=ht[et].camera;if(rt){let lt=f[rt];lt||(lt=new rf,f[rt]=lt);const ct=u.getCameraImage(rt);lt.sourceTexture=ct}}}}for(let ht=0;ht<S.length;ht++){const Ct=T[ht],mt=S[ht];Ct!==null&&mt!==void 0&&mt.update(Ct,$,h||r)}te&&te(Z,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),g=null}const Kt=new _f;Kt.setAnimationLoop(qt),this.setAnimationLoop=function(Z){te=Z},this.dispose=function(){}}}const p1=new ue,Af=new Qt;Af.set(-1,0,0,0,1,0,0,0,1);function m1(a,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,gf(a)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function n(m,f,x,b,_){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(m,f):f.isMeshLambertMaterial?(s(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(m,f),u(m,f)):f.isMeshPhongMaterial?(s(m,f),c(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),y(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,x,b):f.isSpriteMaterial?h(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Si&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Si&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const x=t.get(f),b=x.envMap,_=x.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(p1.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Af),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,x,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*x,m.scale.value=b*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,x){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Si&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function y(m,f){const x=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function g1(a,t,e,i){let n={},s={},r=[];const o=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,S){const T=S.program;i.uniformBlockBinding(_,T)}function h(_,S){let T=n[_.id];T===void 0&&(m(_),T=c(_),n[_.id]=T,_.addEventListener("dispose",x));const A=S.program;i.updateUBOMapping(_,A);const M=t.render.frame;s[_.id]!==M&&(d(_),s[_.id]=M)}function c(_){const S=u();_.__bindingPointIndex=S;const T=a.createBuffer(),A=_.__size,M=_.usage;return a.bindBuffer(a.UNIFORM_BUFFER,T),a.bufferData(a.UNIFORM_BUFFER,A,M),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,S,T),T}function u(){for(let _=0;_<o;_++)if(r.indexOf(_)===-1)return r.push(_),_;return fe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const S=n[_.id],T=_.uniforms,A=_.__cache;a.bindBuffer(a.UNIFORM_BUFFER,S);for(let M=0,E=T.length;M<E;M++){const R=T[M];if(Array.isArray(R))for(let D=0,z=R.length;D<z;D++)p(R[D],M,D,A);else p(R,M,0,A)}a.bindBuffer(a.UNIFORM_BUFFER,null)}function p(_,S,T,A){if(y(_,S,T,A)===!0){const M=_.__offset,E=_.value;if(Array.isArray(E)){let R=0;for(let D=0;D<E.length;D++){const z=E[D],B=f(z);g(z,_.__data,R),typeof z!="number"&&typeof z!="boolean"&&!z.isMatrix3&&!ArrayBuffer.isView(z)&&(R+=B.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(E,_.__data,0);a.bufferSubData(a.UNIFORM_BUFFER,M,_.__data)}}function g(_,S,T){typeof _=="number"||typeof _=="boolean"?S[0]=_:_.isMatrix3?(S[0]=_.elements[0],S[1]=_.elements[1],S[2]=_.elements[2],S[3]=0,S[4]=_.elements[3],S[5]=_.elements[4],S[6]=_.elements[5],S[7]=0,S[8]=_.elements[6],S[9]=_.elements[7],S[10]=_.elements[8],S[11]=0):ArrayBuffer.isView(_)?S.set(new _.constructor(_.buffer,_.byteOffset,S.length)):_.toArray(S,T)}function y(_,S,T,A){const M=_.value,E=S+"_"+T;if(A[E]===void 0)return typeof M=="number"||typeof M=="boolean"?A[E]=M:ArrayBuffer.isView(M)?A[E]=M.slice():A[E]=M.clone(),!0;{const R=A[E];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return A[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function m(_){const S=_.uniforms;let T=0;const A=16;for(let E=0,R=S.length;E<R;E++){const D=Array.isArray(S[E])?S[E]:[S[E]];for(let z=0,B=D.length;z<B;z++){const N=D[z],H=Array.isArray(N.value)?N.value:[N.value];for(let G=0,W=H.length;G<W;G++){const it=H[G],F=f(it),K=T%A,j=K%F.boundary,wt=K+j;T+=j,wt!==0&&A-wt<F.storage&&(T+=A-wt),N.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=T,T+=F.storage}}}const M=T%A;return M>0&&(T+=A-M),_.__size=T,_.__cache={},this}function f(_){const S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=48,S.storage=48):_.isMatrix4?(S.boundary=64,S.storage=64):_.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",_),S}function x(_){const S=_.target;S.removeEventListener("dispose",x);const T=r.indexOf(S.__bindingPointIndex);r.splice(T,1),a.deleteBuffer(n[S.id]),delete n[S.id],delete s[S.id]}function b(){for(const _ in n)a.deleteBuffer(n[_]);r=[],n={},s={}}return{bind:l,update:h,dispose:b}}const x1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let un=null;function v1(){return un===null&&(un=new Io(x1,16,16,Ts,Qe),un.name="DFG_LUT",un.minFilter=li,un.magFilter=li,un.wrapS=Dn,un.wrapT=Dn,un.generateMipmaps=!1,un.needsUpdate=!0),un}class y1{constructor(t={}){const{canvas:e=Up(),context:i=null,depth:n=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Ei}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=r;const y=p,m=new Set([th,$c,Qc]),f=new Set([Ei,_n,Ja,oa,Zc,Jc]),x=new Uint32Array(4),b=new Int32Array(4),_=new I;let S=null,T=null;const A=[],M=[];let E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let D=!1,z=null,B=null,N=null,H=null;this._outputColorSpace=Vi;let G=0,W=0,it=null,F=-1,K=null;const j=new Fe,wt=new Fe;let pt=null;const te=new St(0);let qt=0,Kt=e.width,Z=e.height,$=1,ht=null,Ct=null;const mt=new Fe(0,0,Kt,Z),zt=new Fe(0,0,Kt,Z);let se=!1;const et=new lh;let rt=!1,lt=!1;const ct=new ue,ft=new I,Vt=new Fe,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ot=!1;function Yt(){return it===null?$:1}let U=i;function de(C,O){return e.getContext(C,O)}let ie,L,w,V,X,Q,dt,gt,tt,st,_t,Bt,yt,xt,Nt,Wt,Jt,k,Mt,nt,bt,Lt,ot;try{const C={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Hc}`),e.addEventListener("webglcontextlost",Te,!1),e.addEventListener("webglcontextrestored",ve,!1),e.addEventListener("webglcontextcreationerror",Ji,!1),U===null){const O="webgl2";if(U=de(O,C),U===null)throw de(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(C){throw e.removeEventListener("webglcontextlost",Te,!1),e.removeEventListener("webglcontextrestored",ve,!1),e.removeEventListener("webglcontextcreationerror",Ji,!1),fe("WebGLRenderer: "+C.message),C}function Xt(){ie=new vv(U),ie.init(),bt=new c1(U,ie),L=new lv(U,ie,t,bt),w=new o1(U,ie),L.reversedDepthBuffer&&d&&w.buffers.depth.setReversed(!0),B=U.createFramebuffer(),N=U.createFramebuffer(),H=U.createFramebuffer(),V=new Mv(U),X=new Yy,Q=new l1(U,ie,w,X,L,bt,V),dt=new xv(R),gt=new Sm(U),Lt=new rv(U,gt),tt=new yv(U,gt,V,Lt),st=new Sv(U,tt,gt,Lt,V),k=new bv(U,L,Q),Nt=new cv(X),_t=new qy(R,dt,ie,L,Lt,Nt),Bt=new m1(R,X),yt=new Zy,xt=new e1(ie),Jt=new av(R,dt,w,st,g,l),Wt=new r1(R,st,L),ot=new g1(U,V,L,w),Mt=new ov(U,ie,V),nt=new _v(U,ie,V),V.programs=_t.programs,R.capabilities=L,R.extensions=ie,R.properties=X,R.renderLists=yt,R.shadowMap=Wt,R.state=w,R.info=V}y!==Ei&&(E=new Ev(y,e.width,e.height,o,n,s));const kt=new f1(R,U);this.xr=kt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const C=ie.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=ie.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(C){C!==void 0&&($=C,this.setSize(Kt,Z,!1))},this.getSize=function(C){return C.set(Kt,Z)},this.setSize=function(C,O,J=!0){if(kt.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}Kt=C,Z=O,e.width=Math.floor(C*$),e.height=Math.floor(O*$),J===!0&&(e.style.width=C+"px",e.style.height=O+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,C,O)},this.getDrawingBufferSize=function(C){return C.set(Kt*$,Z*$).floor()},this.setDrawingBufferSize=function(C,O,J){Kt=C,Z=O,$=J,e.width=Math.floor(C*J),e.height=Math.floor(O*J),this.setViewport(0,0,C,O)},this.setEffects=function(C){if(y===Ei){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let O=0;O<C.length;O++)if(C[O].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(j)},this.getViewport=function(C){return C.copy(mt)},this.setViewport=function(C,O,J,q){C.isVector4?mt.set(C.x,C.y,C.z,C.w):mt.set(C,O,J,q),w.viewport(j.copy(mt).multiplyScalar($).round())},this.getScissor=function(C){return C.copy(zt)},this.setScissor=function(C,O,J,q){C.isVector4?zt.set(C.x,C.y,C.z,C.w):zt.set(C,O,J,q),w.scissor(wt.copy(zt).multiplyScalar($).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(C){w.setScissorTest(se=C)},this.setOpaqueSort=function(C){ht=C},this.setTransparentSort=function(C){Ct=C},this.getClearColor=function(C){return C.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor(...arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha(...arguments)},this.clear=function(C=!0,O=!0,J=!0){let q=0;if(C){let Y=!1;if(it!==null){const Rt=it.texture.format;Y=m.has(Rt)}if(Y){const Rt=it.texture.type,It=f.has(Rt),Tt=Jt.getClearColor(),Ut=Jt.getClearAlpha(),Ht=Tt.r,ae=Tt.g,ce=Tt.b;It?(x[0]=Ht,x[1]=ae,x[2]=ce,x[3]=Ut,U.clearBufferuiv(U.COLOR,0,x)):(b[0]=Ht,b[1]=ae,b[2]=ce,b[3]=Ut,U.clearBufferiv(U.COLOR,0,b))}else q|=U.COLOR_BUFFER_BIT}O&&(q|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),z=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Te,!1),e.removeEventListener("webglcontextrestored",ve,!1),e.removeEventListener("webglcontextcreationerror",Ji,!1),Jt.dispose(),yt.dispose(),xt.dispose(),X.dispose(),dt.dispose(),st.dispose(),Lt.dispose(),ot.dispose(),_t.dispose(),kt.dispose(),kt.removeEventListener("sessionstart",Ph),kt.removeEventListener("sessionend",Lh),hs.stop()};function Te(C){C.preventDefault(),yo("WebGLRenderer: Context Lost."),D=!0}function ve(){yo("WebGLRenderer: Context Restored."),D=!1;const C=V.autoReset,O=Wt.enabled,J=Wt.autoUpdate,q=Wt.needsUpdate,Y=Wt.type;Xt(),V.autoReset=C,Wt.enabled=O,Wt.autoUpdate=J,Wt.needsUpdate=q,Wt.type=Y}function Ji(C){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ln(C){const O=C.target;O.removeEventListener("dispose",ln),$f(O)}function $f(C){tp(C),X.remove(C)}function tp(C){const O=X.get(C).programs;O!==void 0&&(O.forEach(function(J){_t.releaseProgram(J)}),C.isShaderMaterial&&_t.releaseShaderCache(C))}this.renderBufferDirect=function(C,O,J,q,Y,Rt){O===null&&(O=ut);const It=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Tt=np(C,O,J,q,Y);w.setMaterial(q,It);let Ut=J.index,Ht=1;if(q.wireframe===!0){if(Ut=tt.getWireframeAttribute(J),Ut===void 0)return;Ht=2}const ae=J.drawRange,ce=J.attributes.position;let Ft=ae.start*Ht,ye=(ae.start+ae.count)*Ht;Rt!==null&&(Ft=Math.max(Ft,Rt.start*Ht),ye=Math.min(ye,(Rt.start+Rt.count)*Ht)),Ut!==null?(Ft=Math.max(Ft,0),ye=Math.min(ye,Ut.count)):ce!=null&&(Ft=Math.max(Ft,0),ye=Math.min(ye,ce.count));const We=ye-Ft;if(We<0||We===1/0)return;Lt.setup(Y,q,Tt,J,Ut);let Re,Ee=Mt;if(Ut!==null&&(Re=gt.get(Ut),Ee=nt,Ee.setIndex(Re)),Y.isMesh)q.wireframe===!0?(w.setLineWidth(q.wireframeLinewidth*Yt()),Ee.setMode(U.LINES)):Ee.setMode(U.TRIANGLES);else if(Y.isLine){let hi=q.linewidth;hi===void 0&&(hi=1),w.setLineWidth(hi*Yt()),Y.isLineSegments?Ee.setMode(U.LINES):Y.isLineLoop?Ee.setMode(U.LINE_LOOP):Ee.setMode(U.LINE_STRIP)}else Y.isPoints?Ee.setMode(U.POINTS):Y.isSprite&&Ee.setMode(U.TRIANGLES);if(Y.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))Ee.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const hi=Y._multiDrawStarts,Dt=Y._multiDrawCounts,xi=Y._multiDrawCount,pe=Ut?gt.get(Ut).bytesPerElement:1,Oi=X.get(q).currentProgram.getUniforms();for(let cn=0;cn<xi;cn++)Oi.setValue(U,"_gl_DrawID",cn),Ee.render(hi[cn]/pe,Dt[cn])}else if(Y.isInstancedMesh)Ee.renderInstances(Ft,We,Y.count);else if(J.isInstancedBufferGeometry){const hi=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Dt=Math.min(J.instanceCount,hi);Ee.renderInstances(Ft,We,Dt)}else Ee.render(Ft,We)};function Rh(C,O,J,q){z!==null&&C.isNodeMaterial&&z.setObject(q,C),rt===!0&&Nt.setState(C,J,!1),C.transparent===!0&&C.side===ai&&C.forceSinglePass===!1?(C.side=Si,C.needsUpdate=!0,hr(C,O,q),C.side=Ss,C.needsUpdate=!0,hr(C,O,q),C.side=ai):hr(C,O,q)}this.compile=function(C,O,J=null){J===null&&(J=C),z!==null&&z.renderStart(C,O,J),T=xt.get(J),T.init(O),M.push(T),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),C!==J&&C.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),T.setupLights(),z!==null&&z.updateLights(T.state.lightsArray),lt=this.localClippingEnabled,rt=Nt.init(this.clippingPlanes,lt),rt===!0&&Nt.setGlobalState(this.clippingPlanes,O),z!==null&&Wt.render(T.state.shadowsArray,J,O);const q=new Set;return C.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Rt=Y.material;if(Rt)if(Array.isArray(Rt))for(let It=0;It<Rt.length;It++){const Tt=Rt[It];Rh(Tt,J,O,Y),q.add(Tt)}else Rh(Rt,J,O,Y),q.add(Rt)}),T=M.pop(),z!==null&&z.renderEnd(),q},this.compileAsync=function(C,O,J=null){const q=this.compile(C,O,J);return new Promise(Y=>{function Rt(){if(q.forEach(function(It){const Ut=X.get(It).currentProgram;(Ut===void 0||Ut.isReady())&&q.delete(It)}),q.size===0){Y(C);return}setTimeout(Rt,10)}ie.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Ho=null;function ep(C){Ho&&Ho(C)}function Ph(){hs.stop()}function Lh(){hs.start()}const hs=new _f;hs.setAnimationLoop(ep),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(C){Ho=C,kt.setAnimationLoop(C),C===null?hs.stop():hs.start()},kt.addEventListener("sessionstart",Ph),kt.addEventListener("sessionend",Lh),this.render=function(C,O){if(O!==void 0&&O.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;z!==null&&z.renderStart(C,O);const J=kt.enabled===!0&&kt.isPresenting===!0,q=E!==null&&(it===null||J)&&E.begin(R,it);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),kt.enabled===!0&&kt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(kt.cameraAutoUpdate===!0&&kt.updateCamera(O),O=kt.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,O,it),T=xt.get(C,M.length),T.init(O),T.state.textureUnits=Q.getTextureUnits(),M.push(T),ct.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),et.setFromProjectionMatrix(ct,xn,O.reversedDepth),lt=this.localClippingEnabled,rt=Nt.init(this.clippingPlanes,lt),S=yt.get(C,A.length),S.init(),A.push(S),kt.enabled===!0&&kt.isPresenting===!0){const It=R.xr.getDepthSensingMesh();It!==null&&Go(It,O,-1/0,R.sortObjects)}Go(C,O,0,R.sortObjects),S.finish(),z!==null&&z.updateLights(T.state.lightsArray),R.sortObjects===!0&&S.sort(ht,Ct),Ot=kt.enabled===!1||kt.isPresenting===!1||kt.hasDepthSensing()===!1,Ot&&Jt.addToRenderList(S,C),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),rt===!0&&Nt.beginShadows();const Y=T.state.shadowsArray;if(Wt.render(Y,C,O),rt===!0&&Nt.endShadows(),(q&&E.hasRenderPass())===!1){const It=S.opaque,Tt=S.transmissive;if(T.setupLights(),O.isArrayCamera){const Ut=O.cameras;if(Tt.length>0)for(let Ht=0,ae=Ut.length;Ht<ae;Ht++){const ce=Ut[Ht];Ih(It,Tt,C,ce)}Ot&&Jt.render(C);for(let Ht=0,ae=Ut.length;Ht<ae;Ht++){const ce=Ut[Ht];Dh(S,C,ce,ce.viewport)}}else Tt.length>0&&Ih(It,Tt,C,O),Ot&&Jt.render(C),Dh(S,C,O)}it!==null&&W===0&&(Q.updateMultisampleRenderTarget(it),Q.updateRenderTargetMipmap(it)),q&&E.end(R),C.isScene===!0&&C.onAfterRender(R,C,O),Lt.resetDefaultState(),F=-1,K=null,M.pop(),M.length>0?(T=M[M.length-1],Q.setTextureUnits(T.state.textureUnits),rt===!0&&Nt.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,A.pop(),A.length>0?S=A[A.length-1]:S=null,z!==null&&z.renderEnd()};function Go(C,O,J,q){if(C.visible===!1)return;if(C.layers.test(O.layers)){if(C.isGroup)J=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(O);else if(C.isLightProbeGrid)T.pushLightProbeGrid(C);else if(C.isLight)T.pushLight(C),C.castShadow&&T.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||C.intersectsFrustum(et)){q&&Vt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ct);const It=st.update(C),Tt=C.material;Tt.visible&&S.push(C,It,Tt,J,Vt.z,null,O)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||C.intersectsFrustum(et))){const It=st.update(C),Tt=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Vt.copy(C.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Vt.copy(It.boundingSphere.center)),Vt.applyMatrix4(C.matrixWorld).applyMatrix4(ct)),Array.isArray(Tt)){const Ut=It.groups;for(let Ht=0,ae=Ut.length;Ht<ae;Ht++){const ce=Ut[Ht],Ft=Tt[ce.materialIndex];Ft&&Ft.visible&&S.push(C,It,Ft,J,Vt.z,ce,O)}}else Tt.visible&&S.push(C,It,Tt,J,Vt.z,null,O)}}const Rt=C.children;for(let It=0,Tt=Rt.length;It<Tt;It++)Go(Rt[It],O,J,q)}function Dh(C,O,J,q){const{opaque:Y,transmissive:Rt,transparent:It}=C;T.setupLightsView(J),rt===!0&&Nt.setGlobalState(R.clippingPlanes,J),q&&w.viewport(j.copy(q)),Y.length>0&&cr(Y,O,J),Rt.length>0&&cr(Rt,O,J),It.length>0&&cr(It,O,J),w.buffers.depth.setTest(!0),w.buffers.depth.setMask(!0),w.buffers.color.setMask(!0),w.setPolygonOffset(!1)}function Ih(C,O,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[q.id]===void 0){const Ft=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[q.id]=new Je(1,1,{generateMipmaps:!0,type:Ft?Qe:Ei,minFilter:_s,samples:Math.max(4,L.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}const Rt=T.state.transmissionRenderTarget[q.id],It=q.viewport||j;Rt.setSize(It.z*R.transmissionResolutionScale,It.w*R.transmissionResolutionScale);const Tt=R.getRenderTarget(),Ut=R.getActiveCubeFace(),Ht=R.getActiveMipmapLevel();R.setRenderTarget(Rt),R.getClearColor(te),qt=R.getClearAlpha(),qt<1&&R.setClearColor(16777215,.5),R.clear(),Ot&&Jt.render(J);const ae=R.toneMapping;R.toneMapping=vn;const ce=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),T.setupLightsView(q),rt===!0&&Nt.setGlobalState(R.clippingPlanes,q),cr(C,J,q),Q.updateMultisampleRenderTarget(Rt),Q.updateRenderTargetMipmap(Rt),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let ye=0,We=O.length;ye<We;ye++){const Re=O[ye],{object:Ee,geometry:hi,material:Dt,group:xi}=Re;if(Dt.side===ai&&Ee.layers.test(q.layers)){const pe=Dt.side;Dt.side=Si,Dt.needsUpdate=!0,zh(Ee,J,q,hi,Dt,xi),Dt.side=pe,Dt.needsUpdate=!0,Ft=!0}}Ft===!0&&(Q.updateMultisampleRenderTarget(Rt),Q.updateRenderTargetMipmap(Rt))}R.setRenderTarget(Tt,Ut,Ht),R.setClearColor(te,qt),ce!==void 0&&(q.viewport=ce),R.toneMapping=ae}function cr(C,O,J){const q=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,Rt=C.length;Y<Rt;Y++){const It=C[Y],{object:Tt,geometry:Ut,group:Ht}=It;let ae=It.material;ae.allowOverride===!0&&q!==null&&(ae=q),Tt.layers.test(J.layers)&&zh(Tt,O,J,Ut,ae,Ht)}}function zh(C,O,J,q,Y,Rt){z!==null&&Y.isNodeMaterial&&z.setObject(C,Y),C.onBeforeRender(R,O,J,q,Y,Rt),C.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Y.onBeforeRender(R,O,J,q,C,Rt),Y.transparent===!0&&Y.side===ai&&Y.forceSinglePass===!1?(Y.side=Si,Y.needsUpdate=!0,R.renderBufferDirect(J,O,q,Y,C,Rt),Y.side=Ss,Y.needsUpdate=!0,R.renderBufferDirect(J,O,q,Y,C,Rt),Y.side=ai):R.renderBufferDirect(J,O,q,Y,C,Rt),C.onAfterRender(R,O,J,q,Y,Rt)}function hr(C,O,J){O.isScene!==!0&&(O=ut);const q=X.get(C),Y=T.state.lights,Rt=T.state.shadowsArray,It=Y.state.version,Tt=_t.getParameters(C,Y.state,Rt,O,J,T.state.lightProbeGridArray),Ut=_t.getProgramCacheKey(Tt);let Ht=q.programs;q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;const ae=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;q.envMap=dt.get(C.envMap||q.environment,ae),q.envMapRotation=q.environment!==null&&C.envMap===null?O.environmentRotation:C.envMapRotation,Ht===void 0&&(C.addEventListener("dispose",ln),Ht=new Map,q.programs=Ht);let ce=Ht.get(Ut);if(ce!==void 0){if(q.currentProgram===ce&&q.lightsStateVersion===It)return Uh(C,Tt),ce}else Tt.uniforms=_t.getUniforms(C),z!==null&&C.isNodeMaterial&&z.build(C,J,Tt),C.onBeforeCompile(Tt,R),ce=_t.acquireProgram(Tt,Ut),Ht.set(Ut,ce),q.uniforms=Tt.uniforms;const Ft=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ft.clippingPlanes=Nt.uniform),Uh(C,Tt),q.needsLights=ap(C),q.lightsStateVersion=It,q.needsLights&&(Ft.ambientLightColor.value=Y.state.ambient,Ft.lightProbe.value=Y.state.probe,Ft.sunLights.value=Y.state.sun,Ft.sunLightShadows.value=Y.state.sunShadow,Ft.directionalLights.value=Y.state.directional,Ft.directionalLightShadows.value=Y.state.directionalShadow,Ft.spotLights.value=Y.state.spot,Ft.spotLightShadows.value=Y.state.spotShadow,Ft.rectAreaLights.value=Y.state.rectArea,Ft.ltc_1.value=Y.state.rectAreaLTC1,Ft.ltc_2.value=Y.state.rectAreaLTC2,Ft.pointLights.value=Y.state.point,Ft.pointLightShadows.value=Y.state.pointShadow,Ft.hemisphereLights.value=Y.state.hemi,Ft.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ft.sunShadowCascade.value=Y.state.sunShadowCascade,Ft.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ft.spotLightMatrix.value=Y.state.spotLightMatrix,Ft.spotLightMap.value=Y.state.spotLightMap,Ft.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.lightProbeGrid=T.state.lightProbeGridArray.length>0,q.currentProgram=ce,q.uniformsList=null,ce}function Nh(C){if(C.uniformsList===null){const O=C.currentProgram.getUniforms();C.uniformsList=lo.seqWithValue(O.seq,C.uniforms)}return C.uniformsList}function Uh(C,O){const J=X.get(C);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function ip(C,O){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;_.setFromMatrixPosition(O.matrixWorld);for(let J=0,q=C.length;J<q;J++){const Y=C[J];if(Y.texture!==null&&Y.boundingBox.containsPoint(_))return Y}return null}function np(C,O,J,q,Y){O.isScene!==!0&&(O=ut),Q.resetTextureUnits();const Rt=O.fog,It=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,Tt=it===null?R.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:he.workingColorSpace,Ut=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ht=dt.get(q.envMap||It,Ut),ae=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ce=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ft=!!J.morphAttributes.position,ye=!!J.morphAttributes.normal,We=!!J.morphAttributes.color;let Re=vn;q.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Re=R.toneMapping);const Ee=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,hi=Ee!==void 0?Ee.length:0,Dt=X.get(q),xi=T.state.lights;if(rt===!0&&(lt===!0||C!==K)){const Ae=C===K&&q.id===F;Nt.setState(q,C,Ae)}let pe=!1;q.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==xi.state.version||Dt.outputColorSpace!==Tt||Y.isBatchedMesh&&Dt.batching===!1||!Y.isBatchedMesh&&Dt.batching===!0||Y.isBatchedMesh&&Dt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Dt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Dt.instancing===!1||!Y.isInstancedMesh&&Dt.instancing===!0||Y.isSkinnedMesh&&Dt.skinning===!1||!Y.isSkinnedMesh&&Dt.skinning===!0||Y.isInstancedMesh&&Dt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Dt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Dt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Dt.instancingMorph===!1&&Y.morphTexture!==null||Dt.envMap!==Ht||q.fog===!0&&Dt.fog!==Rt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==Nt.numPlanes||Dt.numIntersection!==Nt.numIntersection)||Dt.vertexAlphas!==ae||Dt.vertexTangents!==ce||Dt.morphTargets!==Ft||Dt.morphNormals!==ye||Dt.morphColors!==We||Dt.toneMapping!==Re||Dt.morphTargetsCount!==hi||!!Dt.lightProbeGrid!=T.state.lightProbeGridArray.length>0)&&(pe=!0):(pe=!0,Dt.__version=q.version);let Oi=Dt.currentProgram;pe===!0&&(Oi=hr(q,O,Y),z&&q.isNodeMaterial&&z.onUpdateProgram(q,Oi,Dt));let cn=!1,Hn=!1,Ds=!1;const we=Oi.getUniforms(),He=Dt.uniforms;if(w.useProgram(Oi.program)&&(cn=!0,Hn=!0,Ds=!0),q.id!==F&&(F=q.id,Hn=!0),Dt.needsLights){const Ae=ip(T.state.lightProbeGridArray,Y);Dt.lightProbeGrid!==Ae&&(Dt.lightProbeGrid=Ae,Hn=!0)}if(cn||K!==C){w.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),we.setValue(U,"projectionMatrix",C.projectionMatrix),we.setValue(U,"viewMatrix",C.matrixWorldInverse);const Vn=we.map.cameraPosition;Vn!==void 0&&Vn.setValue(U,ft.setFromMatrixPosition(C.matrixWorld)),L.logarithmicDepthBuffer&&we.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&we.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),K!==C&&(K=C,Hn=!0,Ds=!0)}if(Dt.needsLights&&(xi.state.sunShadowMap.length>0&&we.setValue(U,"sunShadowMap",xi.state.sunShadowMap,Q),xi.state.directionalShadowMap.length>0&&we.setValue(U,"directionalShadowMap",xi.state.directionalShadowMap,Q),xi.state.spotShadowMap.length>0&&we.setValue(U,"spotShadowMap",xi.state.spotShadowMap,Q),xi.state.pointShadowMap.length>0&&we.setValue(U,"pointShadowMap",xi.state.pointShadowMap,Q)),Y.isSkinnedMesh){we.setOptional(U,Y,"bindMatrix"),we.setOptional(U,Y,"bindMatrixInverse");const Ae=Y.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),we.setValue(U,"boneTexture",Ae.boneTexture,Q))}Y.isBatchedMesh&&(we.setOptional(U,Y,"batchingTexture"),we.setValue(U,"batchingTexture",Y._matricesTexture,Q),we.setOptional(U,Y,"batchingIdTexture"),we.setValue(U,"batchingIdTexture",Y._indirectTexture,Q),we.setOptional(U,Y,"batchingColorTexture"),Y._colorsTexture!==null&&we.setValue(U,"batchingColorTexture",Y._colorsTexture,Q));const Gn=J.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&k.update(Y,J,Oi),(Hn||Dt.receiveShadow!==Y.receiveShadow)&&(Dt.receiveShadow=Y.receiveShadow,we.setValue(U,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&(He.envMapIntensity.value=O.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=v1()),Hn){if(we.setValue(U,"toneMappingExposure",R.toneMappingExposure),Dt.needsLights&&sp(He,Ds),Rt&&q.fog===!0&&Bt.refreshFogUniforms(He,Rt),Bt.refreshMaterialUniforms(He,q,$,Z,T.state.transmissionRenderTarget[C.id]),Dt.needsLights&&Dt.lightProbeGrid){const Ae=Dt.lightProbeGrid;He.probesSH.value=Ae.texture,He.probesMin.value.copy(Ae.boundingBox.min),He.probesMax.value.copy(Ae.boundingBox.max),He.probesResolution.value.copy(Ae.resolution)}lo.upload(U,Nh(Dt),He,Q)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(lo.upload(U,Nh(Dt),He,Q),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&we.setValue(U,"center",Y.center),we.setValue(U,"modelViewMatrix",Y.modelViewMatrix),we.setValue(U,"normalMatrix",Y.normalMatrix),we.setValue(U,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){const Ae=q.uniformsGroups;for(let Vn=0,Is=Ae.length;Vn<Is;Vn++){const Oh=Ae[Vn];ot.update(Oh,Oi),ot.bind(Oh,Oi)}}return Oi}function sp(C,O){C.ambientLightColor.needsUpdate=O,C.lightProbe.needsUpdate=O,C.sunLights.needsUpdate=O,C.sunLightShadows.needsUpdate=O,C.directionalLights.needsUpdate=O,C.directionalLightShadows.needsUpdate=O,C.pointLights.needsUpdate=O,C.pointLightShadows.needsUpdate=O,C.spotLights.needsUpdate=O,C.spotLightShadows.needsUpdate=O,C.rectAreaLights.needsUpdate=O,C.hemisphereLights.needsUpdate=O}function ap(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(C,O,J){const q=X.get(C);q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),X.get(C.texture).__webglTexture=O,X.get(C.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,O){const J=X.get(C);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(C,O=0,J=0){it=C,G=O,W=J;let q=null,Y=!1,Rt=!1;if(C){const Tt=X.get(C);if(Tt.__useDefaultFramebuffer!==void 0){w.bindFramebuffer(U.FRAMEBUFFER,Tt.__webglFramebuffer),j.copy(C.viewport),wt.copy(C.scissor),pt=C.scissorTest,w.viewport(j),w.scissor(wt),w.setScissorTest(pt),F=-1;return}else if(Tt.__webglFramebuffer===void 0)Q.setupRenderTarget(C);else if(Tt.__hasExternalTextures)Q.rebindTextures(C,X.get(C.texture).__webglTexture,X.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const ae=C.depthTexture;if(Tt.__boundDepthTexture!==ae){if(ae!==null&&X.has(ae)&&(C.width!==ae.image.width||C.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Q.setupDepthRenderbuffer(C)}}const Ut=C.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Rt=!0);const Ht=X.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ht[O])?q=Ht[O][J]:q=Ht[O],Y=!0):C.samples>0&&Q.useMultisampledRTT(C)===!1?q=X.get(C).__webglMultisampledFramebuffer:Array.isArray(Ht)?q=Ht[J]:q=Ht,j.copy(C.viewport),wt.copy(C.scissor),pt=C.scissorTest}else j.copy(mt).multiplyScalar($).floor(),wt.copy(zt).multiplyScalar($).floor(),pt=se;if(J!==0&&(q=B),w.bindFramebuffer(U.FRAMEBUFFER,q)&&w.drawBuffers(C,q),w.viewport(j),w.scissor(wt),w.setScissorTest(pt),Y){const Tt=X.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,Tt.__webglTexture,J)}else if(Rt){const Tt=O;for(let Ut=0;Ut<C.textures.length;Ut++){const Ht=X.get(C.textures[Ut]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ut,Ht.__webglTexture,J,Tt)}}else if(C!==null&&J!==0){const Tt=X.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Tt.__webglTexture,J)}F=-1};function Fh(C){const O=X.get(C);return(O.__readFormat!==C.format||O.__readType!==C.type)&&(O.__readFormat=C.format,O.__readType=C.type,O.__formatReadable=L.textureFormatReadable(C.format),O.__typeReadable=L.textureTypeReadable(C.type)),O}this.readRenderTargetPixels=function(C,O,J,q,Y,Rt,It,Tt=0){if(!(C&&C.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=X.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&It!==void 0&&(Ut=Ut[It]),Ut){w.bindFramebuffer(U.FRAMEBUFFER,Ut);try{const Ht=C.textures[Tt],ae=Ht.format,ce=Ht.type;C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Tt);const Ft=Fh(Ht);if(Ft.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=C.width-q&&J>=0&&J<=C.height-Y&&U.readPixels(O,J,q,Y,bt.convert(ae),bt.convert(ce),Rt)}finally{const Ht=it!==null?X.get(it).__webglFramebuffer:null;w.bindFramebuffer(U.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(C,O,J,q,Y,Rt,It,Tt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=X.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&It!==void 0&&(Ut=Ut[It]),Ut)if(O>=0&&O<=C.width-q&&J>=0&&J<=C.height-Y){w.bindFramebuffer(U.FRAMEBUFFER,Ut);const Ht=C.textures[Tt],ae=Ht.format,ce=Ht.type;C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Tt);const Ft=Fh(Ht);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ye=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ye),U.bufferData(U.PIXEL_PACK_BUFFER,Rt.byteLength,U.STREAM_READ),U.readPixels(O,J,q,Y,bt.convert(ae),bt.convert(ce),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);const We=it!==null?X.get(it).__webglFramebuffer:null;w.bindFramebuffer(U.FRAMEBUFFER,We);const Re=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Fp(U,Re,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ye),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Rt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ye),U.deleteSync(Re),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,O=null,J=0){const q=Math.pow(2,-J),Y=Math.floor(C.image.width*q),Rt=Math.floor(C.image.height*q),It=O!==null?O.x:0,Tt=O!==null?O.y:0;Q.setTexture2D(C,0),U.copyTexSubImage2D(U.TEXTURE_2D,J,0,0,It,Tt,Y,Rt),w.unbindTexture()},this.copyTextureToTexture=function(C,O,J=null,q=null,Y=0,Rt=0){let It,Tt,Ut,Ht,ae,ce,Ft,ye,We;const Re=C.isCompressedTexture?C.mipmaps[Rt]:C.image;if(J!==null)It=J.max.x-J.min.x,Tt=J.max.y-J.min.y,Ut=J.isBox3?J.max.z-J.min.z:1,Ht=J.min.x,ae=J.min.y,ce=J.isBox3?J.min.z:0;else{const He=Math.pow(2,-Y);It=Math.floor(Re.width*He),Tt=Math.floor(Re.height*He),C.isDataArrayTexture?Ut=Re.depth:C.isData3DTexture?Ut=Math.floor(Re.depth*He):Ut=1,Ht=0,ae=0,ce=0}q!==null?(Ft=q.x,ye=q.y,We=q.z):(Ft=0,ye=0,We=0);const Ee=bt.convert(O.format),hi=bt.convert(O.type);let Dt;O.isData3DTexture?(Q.setTexture3D(O,0),Dt=U.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Q.setTexture2DArray(O,0),Dt=U.TEXTURE_2D_ARRAY):(Q.setTexture2D(O,0),Dt=U.TEXTURE_2D),w.activeTexture(U.TEXTURE0),w.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),w.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),w.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);const xi=w.getParameter(U.UNPACK_ROW_LENGTH),pe=w.getParameter(U.UNPACK_IMAGE_HEIGHT),Oi=w.getParameter(U.UNPACK_SKIP_PIXELS),cn=w.getParameter(U.UNPACK_SKIP_ROWS),Hn=w.getParameter(U.UNPACK_SKIP_IMAGES);w.pixelStorei(U.UNPACK_ROW_LENGTH,Re.width),w.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Re.height),w.pixelStorei(U.UNPACK_SKIP_PIXELS,Ht),w.pixelStorei(U.UNPACK_SKIP_ROWS,ae),w.pixelStorei(U.UNPACK_SKIP_IMAGES,ce);const Ds=C.isDataArrayTexture||C.isData3DTexture,we=O.isDataArrayTexture||O.isData3DTexture;if(C.isDepthTexture){const He=X.get(C),Gn=X.get(O),Ae=X.get(He.__renderTarget),Vn=X.get(Gn.__renderTarget);w.bindFramebuffer(U.READ_FRAMEBUFFER,Ae.__webglFramebuffer),w.bindFramebuffer(U.DRAW_FRAMEBUFFER,Vn.__webglFramebuffer);for(let Is=0;Is<Ut;Is++)Ds&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,X.get(C).__webglTexture,Y,ce+Is),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,X.get(O).__webglTexture,Rt,We+Is)),U.blitFramebuffer(Ht,ae,It,Tt,Ft,ye,It,Tt,U.DEPTH_BUFFER_BIT,U.NEAREST);w.bindFramebuffer(U.READ_FRAMEBUFFER,null),w.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Y!==0||C.isRenderTargetTexture||X.has(C)){const He=X.get(C),Gn=X.get(O);w.bindFramebuffer(U.READ_FRAMEBUFFER,N),w.bindFramebuffer(U.DRAW_FRAMEBUFFER,H);for(let Ae=0;Ae<Ut;Ae++)Ds?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,He.__webglTexture,Y,ce+Ae):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,He.__webglTexture,Y),we?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Gn.__webglTexture,Rt,We+Ae):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Gn.__webglTexture,Rt),Y!==0?U.blitFramebuffer(Ht,ae,It,Tt,Ft,ye,It,Tt,U.COLOR_BUFFER_BIT,U.NEAREST):we?U.copyTexSubImage3D(Dt,Rt,Ft,ye,We+Ae,Ht,ae,It,Tt):U.copyTexSubImage2D(Dt,Rt,Ft,ye,Ht,ae,It,Tt);w.bindFramebuffer(U.READ_FRAMEBUFFER,null),w.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else we?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(Dt,Rt,Ft,ye,We,It,Tt,Ut,Ee,hi,Re.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(Dt,Rt,Ft,ye,We,It,Tt,Ut,Ee,Re.data):U.texSubImage3D(Dt,Rt,Ft,ye,We,It,Tt,Ut,Ee,hi,Re):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Rt,Ft,ye,It,Tt,Ee,hi,Re.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Rt,Ft,ye,Re.width,Re.height,Ee,Re.data):U.texSubImage2D(U.TEXTURE_2D,Rt,Ft,ye,It,Tt,Ee,hi,Re);w.pixelStorei(U.UNPACK_ROW_LENGTH,xi),w.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pe),w.pixelStorei(U.UNPACK_SKIP_PIXELS,Oi),w.pixelStorei(U.UNPACK_SKIP_ROWS,cn),w.pixelStorei(U.UNPACK_SKIP_IMAGES,Hn),Rt===0&&O.generateMipmaps&&U.generateMipmap(Dt),w.unbindTexture()},this.initRenderTarget=function(C){X.get(C).__webglFramebuffer===void 0&&Q.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Q.setTextureCube(C,0):C.isData3DTexture?Q.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Q.setTexture2DArray(C,0):Q.setTexture2D(C,0),w.unbindTexture()},this.resetState=function(){G=0,W=0,it=null,w.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}}function gi(a){let t=a>>>0;return function(){t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ie(a,t,e=0){let i=Math.imul((a|0)^668265261,374761393)^Math.imul((t|0)+e*7919,2246822507);return i=Math.imul(i^i>>>15,739982445),i=Math.imul(i^i>>>12,695872825),((i^i>>>15)>>>0)/4294967296}function on(a=1){const t=gi(a),e=new Uint8Array(256);for(let l=0;l<256;l++)e[l]=l;for(let l=255;l>0;l--){const h=Math.floor(t()*(l+1)),c=e[l];e[l]=e[h],e[h]=c}const i=new Uint8Array(512);for(let l=0;l<512;l++)i[l]=e[l&255];const n=[1,-1,1,-1,1,-1,0,0],s=[1,1,-1,-1,0,0,1,-1],r=.5*(Math.sqrt(3)-1),o=(3-Math.sqrt(3))/6;return function(l,h){const c=(l+h)*r,u=Math.floor(l+c),d=Math.floor(h+c),p=(u+d)*o,g=l-(u-p),y=h-(d-p),m=g>y?1:0,f=g>y?0:1,x=g-m+o,b=y-f+o,_=g-1+2*o,S=y-1+2*o,T=u&255,A=d&255;let M=0,E=.5-g*g-y*y;if(E>0){const z=i[T+i[A]]&7;E*=E,M+=E*E*(n[z]*g+s[z]*y)}let R=.5-x*x-b*b;if(R>0){const z=i[T+m+i[A+f]]&7;R*=R,M+=R*R*(n[z]*x+s[z]*b)}let D=.5-_*_-S*S;if(D>0){const z=i[T+1+i[A+1]]&7;D*=D,M+=D*D*(n[z]*_+s[z]*S)}return 70*M}}function oi(a,t,e,i=4){let n=1,s=1,r=0,o=0;for(let l=0;l<i;l++)r+=n*a(t*s,e*s),o+=n,n*=.5,s*=2.03;return r/o}const rn=(a,t,e)=>a<t?t:a>e?e:a,bi=(a,t,e)=>a+(t-a)*e;function oe(a,t,e){const i=rn((e-a)/(t-a),0,1);return i*i*(3-2*i)}function qi(a,t,e){let i=(t-a+Math.PI)%(Math.PI*2)-Math.PI;return i<-Math.PI&&(i+=Math.PI*2),a+i*e}function ni(a,t,e,i){return bi(a,t,1-Math.exp(-e*i))}const _1={晨风草原:"Breezy Meadows",迷雾森林:"Misty Woods",红岩峡谷:"Red Rock Canyon",珊瑚海岸:"Coral Coast",水晶湖:"Crystal Lake",霜顶雪山:"Frostpeak",瞭望丘:"Lookout Hill",星野天文台:"Hoshino Observatory",古代遗迹:"Ancient Ruins",搁浅的沉船:"Stranded Shipwreck",红石拱门:"Red Stone Arch",千年古树:"Thousand-Year Tree",渔夫码头:"Fisher's Pier",羊圈:"Sheep Pen",村庄营火:"Village Campfire",森林营火:"Forest Campfire",峡谷营火:"Canyon Campfire",海岸营火:"Coast Campfire",湖畔营火:"Lakeside Campfire",山脚营火:"Foothill Campfire",峰顶营火:"Summit Campfire",翠屿草原:"Verdant Isles",雾隐林海:"Fogwood Sea",赤岩荒地:"Redrock Badlands",霜原:"Frost Plains",晶辉海滩:"Crystal Shores","藏宝图上画着一座红色的石拱门，拱门西南方向不远处画着一个叉。":"The treasure map shows a red stone arch, with an X drawn a short way southwest of it.","地图上是一片沙滩和一艘歪倒的船，叉画在船的西北方、营火附近的沙地上。":"The map shows a beach and a toppled ship. The X is on the sand northwest of the ship, near a campfire.","地图上画着一座圆顶的观星台，叉在它的东北方，靠近一块平地。":"The map shows a domed observatory. The X is to its northeast, near a patch of flat ground.",动物:"Animals",绵羊:"Sheep","草原上最常见的居民，毛茸茸的，喜欢成群结队。":"The most common residents of the meadows. Fluffy, and fond of a crowd.",团子:"Dumpling","村里的橘猫，整天在艾拉奶奶家门口晒太阳。":"The village's ginger cat. Spends all day sunbathing at Granny Aila's door.",赤狐:"Red Fox","森林里机灵的小狐狸，总在你靠近时跑开。":"A clever little forest fox that always scampers off when you get close.",星光狐:"Starlight Fox","浑身泛着微光的狐狸，据说会把人引向星屑。":"A softly glowing fox. They say it leads travelers to stardust shards.",梅花鹿:"Spotted Deer","胆小的森林居民，一有动静就会跑远。":"A timid forest dweller that bolts at the slightest sound.",寄居蟹:"Hermit Crab","在沙滩上横着走的小家伙。":"A little fellow scuttling sideways across the sand.",海鸥:"Seagull","在海岸上空盘旋，时不时发出嘎嘎的叫声。":"Circles above the coast, squawking every now and then.",花蝴蝶:"Butterfly","白天在花丛中飞舞。":"Dances among the flowers by day.",夜枭:"Night Owl","只在夜晚的森林里出现，眼睛像两盏小灯。":"Appears only in the woods at night, eyes like two little lamps.",雨蛙:"Rain Frog","下雨天会出现在水晶湖边呱呱叫。":"Croaks along the shores of Crystal Lake when it rains.",岩羊:"Mountain Goat","雪山悬崖上的攀岩高手。":"An expert climber of the snowy cliffs.",红岩蜥:"Redrock Lizard","在峡谷的岩石上晒太阳。":"Basks on the warm rocks of the canyon.",座头鲸:"Humpback Whale","偶尔在东边的海面上浮起换气，非常罕见。":"Very rare. Now and then it surfaces for air in the eastern sea.",萤火虫:"Fireflies","夜晚迷雾森林里的点点亮光。":"Tiny lights drifting through the Misty Woods at night.",植物:"Plants",橡树:"Oak","草原和森林边缘的阔叶树。":"A broadleaf tree of the meadows and forest edges.",松树:"Pine","耐寒的针叶树，长在湖边和山脚。":"A hardy conifer growing by the lake and in the foothills.",雾松:"Mist Pine","迷雾森林里高大的深色松树。":"Tall, dark pines of the Misty Woods.",雪松:"Snow Pine","枝头挂着积雪的松树，只长在雪山高处。":"Snow-laden pines that grow only high on the mountain.",椰子树:"Palm Tree","海边的标志，树顶挂着椰子。":"A seaside icon with coconuts hanging up top.",仙人掌:"Cactus","峡谷里的耐旱植物，有时会开粉色的花。":"A drought-proof canyon plant that sometimes blooms pink.",野花:"Wildflowers","草原上五颜六色的小花。":"Colorful little flowers dotting the meadows.",向日葵:"Sunflower","总是朝着太阳的方向。":"Always turned toward the sun.",红蘑菇:"Red Mushroom","森林地面上的蘑菇，别乱吃。":"Grows on the forest floor. Don't eat it!",芦苇:"Reeds","湖边浅水里的植物。":"Plants of the lake shallows.",湖晶:"Lake Crystal","水晶湖周围自然生长的发光晶体。":"Glowing crystals that grow naturally around Crystal Lake.",地标:"Landmarks",老风车:"Old Windmill","村庄的标志，阳台上能看到整片草原。":"The village landmark. Its balcony overlooks the whole meadow.",星屑灯塔:"Stardust Lighthouse","雪山顶上熄灭的灯塔，群岛的守护者。":"The dark lighthouse atop Frostpeak, the isles' guardian.","星野先生观测星空的地方。":"Where Mr. Hoshino watches the stars.","不知是谁留下的石柱和地砖。":"Stone pillars and tiles left by no one knows who.",沉船:"Shipwreck","很久以前搁浅在海岸边的帆船。":"A sailing ship that ran aground long ago.","峡谷里被风雕刻出的天然拱门。":"A natural arch carved by the canyon winds.","森林里最古老的树，树干上长满了蘑菇台阶。":"The oldest tree in the forest, its trunk ringed with mushroom steps.",鱼类:"Fish",海鲈鱼:"Sea Bass","码头边最常见的鱼。":"The most common catch at the pier.",青花鱼:"Mackerel","游得很快的海鱼。":"A fast-swimming sea fish.",河豚:"Pufferfish","被钓上来就会鼓成一个球。":"Puffs up into a ball the moment it is caught.",金鳞鱼:"Goldscale","传说中的鱼，鳞片像星屑一样闪光。":"A legendary fish whose scales shimmer like stardust.",灯笼鱼:"Lanternfish","只在夜里浮上来的发光小鱼。":"A small glowing fish that rises only at night.",虹鳟:"Rainbow Trout","水晶湖里的冷水鱼。":"A cold-water fish of Crystal Lake.",水晶鲤:"Crystal Carp","身体半透明的鲤鱼，只在水晶湖里有。":"A see-through carp found only in Crystal Lake.",鲑鱼:"Salmon","在河里逆流而上的鱼。":"Swims upstream against the river current.",鲶鱼:"Catfish","长着胡子的河底大鱼。":"A big whiskered fish of the riverbed.",相机:"Camera",滑翔翼:"Glider",提灯:"Lantern",钓竿:"Fishing Rod",脚蹼:"Flippers",小铁铲:"Little Shovel","能在藏宝图标记的地方挖宝。":"Dig up treasure where a treasure map marks the spot.",弹跳靴:"Bounce Boots","在空中再按一次空格可以二段跳。":"Press Space again in mid-air to double jump.",星屑罗盘:"Stardust Compass","指向最近的、还没找到的星屑。":"Points to the nearest stardust shard you have not found yet.",热可可:"Hot Cocoa","暖暖的一杯，适合送给怕冷的人。":"A warm mug, perfect for someone who feels the cold.",草帽:"Straw Hat","夏天必备。":"A summer essential.",花环:"Flower Crown","用草原上的野花编的。":"Woven from meadow wildflowers.",厨师帽:"Chef's Hat","戴上它感觉自己会做饭了。":"Wearing it, you feel like you can cook.",海盗帽:"Pirate Hat",巫师帽:"Wizard Hat",毛线帽:"Beanie",跑步帽:"Running Cap",星之王冠:"Star Crown"},M1={艾拉奶奶:"Granny Aila",皮普博士:"Dr. Pip",货郎阿贝:"Abe the Peddler",牧羊人米娅:"Mia the Shepherd",渔夫老海:"Old Hai",采菇人菇菇:"Kuku the Forager",跳跳:"Hops",天文学家星野:"Hoshino the Astronomer",登山者阿峰:"Feng the Climber","和{0}说话":"Talk to {0}",摸摸团子:"Pet Dumpling","团子舒服地眯起了眼睛 😺":"Dumpling squints happily 😺","（随便聊聊）":"(Just chat)",再见:"Goodbye","（想跟对方说点什么？回车发送，Esc 结束聊天）":"(What would you like to say? Enter to send, Esc to stop chatting)","哎呀，你醒啦！昨晚那场流星雨可真吓人，你就是在那时候被冲上岸的吧？":"Oh my, you're awake! That meteor shower last night was frightful. Is that when you washed ashore?","我叫艾拉，以前是雪山顶上那座灯塔的守塔人。你看——北边最高的那座山，山顶上的灯塔已经熄灭了。":"I'm Aila. I used to keep the lighthouse up on the snowy peak. Look - the tallest mountain to the north. Its light has gone out.","流星雨把灯塔里的星星打碎了，碎片变成了「星屑」，散落在群岛的各个角落。":'The meteors shattered the star inside the lighthouse. Its pieces became "stardust shards," scattered all over the isles.',"只要收集到 20 颗星屑，就能重新点亮灯塔。我老了，爬不动雪山……你愿意帮帮我吗？":"Gather 20 shards and the lighthouse can shine again. I'm too old to climb that mountain... Will you help me?","交给我吧！":"Leave it to me!","星屑长什么样？":"What do shards look like?","金灿灿的，像一颗小星星，会自己发光。靠近了就能捡起来。":"Golden, like a tiny star, and they glow on their own. Just walk up to one to pick it up.","太好了！村子附近就有几颗：一颗在老风车的阳台上，踩着木箱就能跳上去；东边还有一排石柱，最高那根的顶上也有一颗。":"Wonderful! There are a few near the village: one on the old windmill's balcony - hop up the wooden crates - and one atop the tallest of the stone pillars to the east.","先找到 3 颗星屑再回来找我，我把年轻时用的滑翔翼送给你。有了它，你就能飞过河去更远的地方了。":"Find 3 shards and come back. I will give you the glider I used when I was young. With it you can fly across the river and much farther.","对了，旁边的皮普博士在研究岛上的动植物，去跟他打个招呼吧。":"Oh, and Dr. Pip next door studies the island's plants and animals. Go say hello.","哇，已经找到 3 颗星屑了！你真能干。":"Goodness, 3 shards already! Aren't you capable.","来，这是我年轻时的滑翔翼。在空中再按一次空格就能展开，一直按住空格就会一直滑翔。":"Here, the glider from my youth. Press Space again in mid-air to open it, and hold Space to keep gliding.","去村子东边的瞭望丘试试吧，从山顶起跳能一直滑过河，去对岸的红岩峡谷。":"Try it from Lookout Hill east of the village. Jump from the top and you can glide all the way across the river to Red Rock Canyon.","哦，还有：看到营火的话记得点亮它。点亮的营火可以在地图上快速旅行，还能在旁边休息。":"And remember to light any campfire you find. You can fast-travel to lit campfires from the map, and rest beside them.","现在有 {0} 颗星屑了，还差 {1} 颗。风车阳台、东边的石柱顶，还有南边遗迹里好像也藏着一颗。":"You have {0} shards now, {1} more to go. Try the windmill balcony and the top of the eastern pillars - and I think one is hidden in the southern ruins.","灯塔又亮起来了……每天晚上看着那道光扫过海面，我就想起你。谢谢你。":"The lighthouse shines again... Every night, watching that beam sweep the sea, I think of you. Thank you.","还想到处逛逛吗？群岛上应该还有没找到的星屑呢。":"Still feel like wandering? There must be shards nobody has found yet.",讲讲灯塔的故事:"Tell me about the lighthouse","你已经找到 {0} 颗星屑了，还差 {1} 颗就能点亮灯塔。":"You have found {0} shards. {1} more and the lighthouse can be lit.","有什么建议吗？":"Any advice?","很久以前，群岛的夜晚总有迷路的船。第一代守塔人从天上请下了一颗星星，放进了雪山顶的灯塔里。":"Long ago, ships were always getting lost around the isles at night. The first keeper asked a star to come down from the sky, and set it in the lighthouse on the peak.","从那以后，灯塔的光每晚都会扫过海面，指引出海的人回家。我守了那座灯塔四十年。":"Ever since, its light has swept the sea each night, guiding sailors home. I kept that lighthouse for forty years.","直到那天晚上的流星雨……星核碎了，灯也熄了。不过只要星屑还在，光就一定能回来。":"Until the meteor shower that night... The star core broke and the light went out. But as long as the shards remain, the light will surely return.","西北边羊圈的米娅好像遇到麻烦了，去看看她吧。":"Mia at the sheep pen to the northwest seems to be in trouble. Go see her.","米娅的羊找齐了吗？她说找到就送你提灯。":"Found all of Mia's sheep yet? She said she'd give you a lantern.","南边码头的老海整天在钓鱼，他年轻时可是游泳好手。":"Old Hai fishes on the southern pier all day. He was quite the swimmer in his youth.","老海让你钓 3 种不同的鱼？海边、湖里、河里的鱼都不一样哦。":"Hai wants 3 kinds of fish? The sea, the lake and the river all have different ones.","你有藏宝图了？那得先去阿贝那里买把铲子。":"You have a treasure map? You'll need a shovel from Abe first.","雪山的悬崖很高，多收集一些金羽毛吧。高处、小岛上、森林深处都藏着羽毛。":"The cliffs on Frostpeak are tall - gather more golden feathers. They hide up high, on little islands and deep in the woods.","找不到星屑的话，阿贝那里有一个星屑罗盘，会指向最近的星屑。":"If you can't find shards, Abe sells a Stardust Compass that points to the nearest one.","去雪山看看吧！营火边可以休息，晚上天文台的星野可能也有事找你。":"Go take a look at Frostpeak! Rest by the campfires - and Hoshino at the observatory may need you at night.","哦哦！新面孔！我是皮普，研究动植物的博士。我正在编写《星屑群岛图鉴》！":"Ooh! A new face! I'm Pip, doctor of plants and animals. I'm writing the Stardust Isles Field Guide!","可惜我腿脚慢，岛上好多地方都去不了。这台相机送给你，帮我拍下你见到的动物、植物和地标吧！":"Sadly I'm slow on my feet and can't reach half the island. Take this camera and snap the animals, plants and landmarks you find!","按 C 拿出相机，对准目标点一下左键就能拍照。拍到新东西就会自动登记进图鉴。鱼就得靠钓上来才算啦。":"Press C for the camera, aim, and left-click to take a photo. New things go straight into the field guide. Fish only count once you catch them, though.","图鉴每凑满 10 条就来找我，我有奖励给你——是星屑哦！":"Come see me for every 10 entries. I have a reward for you - a stardust shard!","图鉴已经有 {0} 条了？！太棒了！这是约定好的奖励！":"{0} entries already?! Fantastic! Here is the reward I promised!","图鉴现在有 {0} 条。凑到 {1} 条的时候再来找我吧！":"The guide has {0} entries. Come back when you reach {1}!","图鉴研究已经很完整了，你真是个了不起的探险家！":"The field guide is practically complete. You're a remarkable explorer!","有什么没拍到的吗？":"Anything I still need?","嗯……比如「{0}」：{1}":'Hmm... like the "{0}": {1}',"全拍到了！你太厉害了！":"You've photographed everything! Incredible!","欢迎光临！我是货郎阿贝，岛上的东西我这里都有卖。用贝壳币付款就行——路边那些粉色的贝壳就是。":"Welcome! I'm Abe the Peddler - if it's on the island, I sell it. Pay in shell coins, those pink shells by the roadside.","{0} — {1} 贝壳币":"{0} - {1} shell coins","把鱼都卖掉（{0} 条）":"Sell all fish ({0})",不买了:"Nothing, thanks","想要点什么？（你有 {0} 枚贝壳币）":"What will it be? (You have {0} shell coins)","慢走！欢迎再来！":"Take care! Come again!","一共 {0} 枚贝壳币，拿好！":"That's {0} shell coins. Here you go!","{0}要 {1} 枚贝壳币，你的钱好像不够哦。":"The {0} costs {1} shell coins. Looks like you're a bit short.","{0}：{1}\n要买吗？":`{0}: {1}
Buy it?`,"买！":"Buy!",再想想:"Let me think","获得 热可可 ×1":"Got Hot Cocoa ×1","谢谢惠顾！":"Thanks for your business!","呜呜……你好。我是米娅，这些羊都是我养的。":"*sniff*... Hi. I'm Mia. I look after these sheep.","昨晚的流星雨把它们吓坏了，有三只跑丢了，到现在还没回来……":"The meteor shower scared them silly last night. Three ran off and haven't come back...","你能帮我把它们找回来吗？":"Could you help me find them?","好，我去找找看":"Sure, I'll look","它们往哪边跑了？":"Which way did they go?","我好像看到一只往东边的河边跑了，一只往南边的遗迹那边，还有一只钻进了西边森林的边上。":"I think one ran east to the river, one south toward the ruins, and one slipped into the edge of the western forest.","走到它身边按 E，它就会乖乖跟着你。把它带回这个羊圈就好！":"Walk up and press E and it will follow you. Just bring it back to the pen!","三只都回来了！谢谢你，谢谢你！":"All three are back! Thank you, thank you!","这盏提灯送给你。西边的迷雾森林深处特别黑，没有灯是走不进去的。":"Please take this lantern. The heart of the Misty Woods is pitch dark - you can't go in without a light.","还有这个……是我在羊圈里捡到的，亮晶晶的，应该就是你在找的东西吧？":"And this... I found it in the pen, all sparkly. It's what you're looking for, isn't it?","已经回来 {0} 只了，还差 {1} 只。东边河边、南边遗迹、西边森林边上，再找找看吧！":"{0} are back, {1} still missing. Try by the eastern river, the southern ruins and the edge of the western forest!","羊儿们今天都很乖。提灯好用吗？":"The sheep are behaving today. Is the lantern working well?","森林里有什么？":"What's in the forest?","听说森林最深处的古树下住着发光的蘑菇，晚上还有萤火虫。菇菇常在森林营火那边采蘑菇。":"They say glowing mushrooms grow under the old trees deep in the forest, and fireflies come out at night. Kuku often forages near the forest campfire.","嗯？年轻人，会钓鱼吗？不会也没关系，我老海教你。":"Hm? Can you fish, youngster? No matter - old Hai will teach you.","这根钓竿拿去。看到水面上有涟漪的地方，走过去按 E 甩竿。":"Take this rod. Find ripples on the water, walk over, and press E to cast.","等鱼咬钩了会有提示，按 E 提竿，然后在指针走到绿色区域时按 E 收线，三次成功就钓上来了。":"When a fish bites you'll know. Press E to hook it, then press E whenever the needle is in the green zone. Three good reels and it's yours.","钓到 3 种不同的鱼再来找我。到时候我送你一样好东西——没有它，你可没法在这冰冷的海里游泳。":"Catch 3 different kinds of fish and come back. I'll give you something good - without it, you won't last a minute swimming in this cold sea.","哈哈，3 种了！你是个好渔夫。":"Ha ha, three kinds! You're a fine fisher.","这双脚蹼是我年轻时用的。穿上它就能在海里和湖里游泳了，按住 Shift 还能游得更快。":"These flippers served me when I was young. With them you can swim in the sea and the lake - hold Shift to swim faster.","还有这个，是上周从一条鱼肚子里找到的。我留着也没用，给你吧。":"And this - found it in a fish's belly last week. No use to me. It's yours.","你已经钓到 {0} 种鱼了，还差 {1} 种。海边、水晶湖、河里的鱼都不一样哦。":"You've caught {0} kinds so far, {1} to go. The sea, Crystal Lake and the river each have their own.","今天的海风真舒服。":"Lovely sea breeze today.",钓鱼的诀窍:"Fishing tips","码头和海岸边能钓到海鱼，晚上还会有灯笼鱼浮上来。水晶湖有水晶鲤，河里有鲑鱼和鲶鱼。":"Sea fish bite at the pier and the coast, and lanternfish rise at night. Crystal Lake has crystal carp; the river has salmon and catfish.","传说海里还有一种金鳞鱼，鳞片像星屑一样亮……我钓了一辈子也只见过一次。":"Legend says the sea holds a goldscale, its scales bright as stardust... I have seen it only once in all my years.","嘘——小声点，你会吓跑蘑菇的。……开玩笑啦，我是菇菇。":"Shhh - quiet, you'll scare the mushrooms. ...Just kidding! I'm Kuku.","森林最深处长着一种会发蓝光的蘑菇，可好看了。可是里面太黑了，我一进去就迷路。":"Deep in the forest grows a mushroom that glows blue. So pretty! But it is so dark in there, I get lost every time.","咦，你有提灯！能帮我采 5 个发光蘑菇吗？走过去就能捡起来。":"Oh, you have a lantern! Could you gather 5 glowing mushrooms for me? Just walk over them to pick them up.","如果你有提灯的话，能帮我采 5 个回来吗？听说牧羊人米娅有一盏提灯。":"If you had a lantern, could you bring me 5? I hear Mia the shepherd has one.","哇——5 个发光蘑菇！它们在你手里一闪一闪的，真漂亮！":"Wow - 5 glowing mushrooms! Look how they twinkle in your hands!","作为谢礼，这个给你。我在蘑菇丛里找到的，它比蘑菇还亮呢。":"As thanks, have this. I found it in a mushroom patch - it shines even brighter than they do.","现在有 {0} 个，还差 {1} 个。都在森林最黑的那片地方。":"{0} so far, {1} to go. They're all in the darkest part of the forest.","森林今天也很安静呢。":"The forest is quiet today too.","附近有什么好玩的？":"Anything fun nearby?","北边那棵千年古树的树干上长满了大蘑菇，像台阶一样能一直爬到树顶！还有一只狐狸总在附近跑来跑去，好像想带人去什么地方。":"The Thousand-Year Tree up north has giant mushrooms on its trunk - you can climb them like stairs right to the top! And a fox keeps running around nearby, like it wants to lead someone somewhere.","嘿！你也是来探险的吗？我叫跳跳，是峡谷里跑得最快的人！":"Hey! You're an explorer too? I'm Hops, the fastest runner in the canyon!","上次输给你了，我每天都在练习！":"I lost to you last time, so I've been practicing every day!","峡谷里有什么？":"What's in the canyon?","峡谷的台地上有风铃柱，按 E 敲一下会出现一串光环。用滑翔翼按顺序穿过光环就能得到奖励！还有，那些旋转的风会把你往上吹哦。":"The mesas have wind-chime posts. Ring one with E and a trail of rings appears. Glide through them in order to win a prize! And those swirling winds will lift you up.","再比一次！":"Rematch!","要不要比赛？从这里出发，谁先跑到红石拱门下面谁赢！":"Wanna race? From here - first one under the Red Stone Arch wins!","来比！":"You're on!",下次吧:"Maybe later","好！对话结束就开始倒数，准备好！":"Okay! The countdown starts when we finish talking. Get ready!","胆小鬼～我随时奉陪！":"Scaredy-cat~ I'm ready anytime!","你好啊，旅人。我是星野，在这里观测星空已经三十年了。":"Greetings, traveler. I am Hoshino. I have watched the stars from here for thirty years.","那场流星雨……其实是灯塔里的「星核」碎掉了。它的碎片落到群岛各处，就是你在找的星屑。":"That meteor shower... was really the lighthouse's star core breaking apart. Its pieces fell across the isles - the shards you seek.","今晚的星星格外亮。":"The stars are especially bright tonight.",聊聊星星:"Let's talk about stars","天鹅座、猎户座、北斗七星……古人用石台记下了它们。灯塔重新亮起来的时候，星星也会更亮吧。":"Cygnus, Orion, the Big Dipper... The ancients recorded them on stone altars. When the lighthouse shines again, perhaps the stars will too.","天文台外面有三座古老的石台，分别刻着天鹅座、猎户座和北斗七星。":"Outside the observatory stand three ancient altars, carved with Cygnus, Orion and the Big Dipper.","夜晚按照「天鹅 → 猎户 → 北斗」的顺序点亮它们，星空就会回应你。顺序错了就要重来。":"Light them at night in the order Cygnus → Orion → Big Dipper, and the sky will answer. Get the order wrong and you must start over.","不过现在是白天，石台不会有反应。你可以去营火旁边休息到晚上再来。":"But it is daytime; the altars will not respond. Rest at a campfire until nightfall and come back.","哈——欠！你好……我叫阿峰，想登上霜顶雪山的山顶，结果爬到这里就冻得动不了了。":"Ah-choo! H-hi... I'm Feng. I wanted to summit Frostpeak, but I got this far and froze stiff.","这座山有四层悬崖，一层比一层高。攀爬会消耗体力，体力不够的话爬到一半就会滑下来。":"The mountain has four tiers of cliffs, each taller than the last. Climbing uses stamina - run out halfway and you slide right back down.","收集金羽毛可以提升体力上限。我估计至少要五六根才能爬到山顶。":"Golden feathers raise your max stamina. I'd guess you need five or six to reach the top.","喝了热可可，浑身都暖和了！":"That cocoa warmed me right up!","有什么攀登技巧？":"Any climbing tips?","爬到一半体力快没了的时候，可以按空格往上蹬一大步，不过会消耗很多体力。悬崖之间的平台上可以休息恢复体力。":"If you are running low mid-climb, press Space to kick up a big step - it costs a lot of stamina, though. Rest on the ledges between cliffs to recover.","那是……热可可的香味？！":"Is that... the smell of hot cocoa?!",把热可可送给阿峰:"Give Feng the hot cocoa",不给:"Keep it","啊——活过来了！太谢谢你了！":"Ahh - I'm alive again! Thank you so much!","这根金羽毛是我在悬崖上捡的，送给你。有了它你能爬得更高！":"I found this golden feather on the cliffs. Take it - it will help you climb higher!","爬悬崖时体力快没了可以按空格往上蹬一步。祝你登顶顺利！":"When your stamina runs low on a cliff, press Space to kick upward. Good luck on the summit!","呜……好吧……":"Aww... okay...","好冷啊……要是有一杯热可可就好了。村里的阿贝好像有卖……":"So cold... If only I had a cup of hot cocoa. I think Abe in the village sells some..."},b1={星屑群岛:"Stardust Isles","Stardust Isles":"— an island adventure —","正在生成群岛…":"Generating the isles…",继续旅程:"Continue Journey",新的旅程:"New Journey","一款探索收集小游戏 · 所有模型、音乐和音效均由代码生成":"An exploration & collection game · every model, tune and sound is generated in code","WASD 移动 · 空格 跳跃 · Shift 冲刺 · 左键/J 攻击 · Q 翻滚 · E 互动 · Tab 菜单 · 点击画面锁定视角":"WASD move · Space jump · Shift sprint · LMB/J attack · Q roll · E interact · Tab menu · click to lock the camera","左键 拍照 · 滚轮 变焦 · C 退出":"LMB snap · wheel zoom · C exit","想说什么？（回车发送，Esc 结束）":"Say something… (Enter to send, Esc to stop)","Tab / Esc 关闭":"Tab / Esc to close","加载失败：":"Failed to load: ","确定覆盖存档？再点一次":"Overwrite your save? Click again","第{0}天 {1}:{2}":"Day {0} {1}:{2}","{0} 米":"{0} m",'<span class="thinking">（思考中…）</span>':'<span class="thinking">(thinking…)</span>',"按 C 拍照，登记图鉴":"Press C to take photos for the field guide","在空中再按一次空格展开，按住保持滑翔":"Press Space again in mid-air to open it; hold to keep gliding",可以走进漆黑的迷雾森林深处了:"Now you can venture into the pitch-dark heart of the Misty Woods","在有涟漪的水面附近按 E 钓鱼":"Press E near rippling water to fish","现在可以在水里游泳了，按住 Shift 游得更快":"You can swim now. Hold Shift to swim faster","在藏宝图标记的地点按 E 挖宝":"Press E at the spot marked on a treasure map to dig",在空中再按一次空格可以二段跳:"Press Space again in mid-air to double jump",右上角会指向最近的星屑:"The top-right corner points to the nearest shard",流星雨过后的第一个早晨:"The first morning after the meteor shower","前面那位老奶奶好像有话要说。走到她身边按 E。":"The old lady up ahead seems to want a word. Walk up to her and press E.","欢迎回来！":"Welcome back!","获得 {0}！":"Got the {0}!","来到了 {0}":"Arrived at {0}","休息得很好，精神饱满！":"You feel well rested!","营火（休息 / 快速旅行）":"Campfire (rest / fast travel)",点亮营火:"Light the campfire","点亮了 {0}":"Lit the {0}","可以在地图上快速旅行到这里，也可以在营火旁休息":"You can fast-travel here from the map, or rest by the fire","火光暖洋洋的。要做什么？":"The fire is warm and cozy. What will you do?","休息到早晨（6:00）":"Rest until morning (6:00)","休息到中午（12:00）":"Rest until noon (12:00)","休息到黄昏（18:00）":"Rest until dusk (18:00)","休息到深夜（22:00）":"Rest until late night (22:00)","打开地图（快速旅行）":"Open the map (fast travel)",离开:"Leave",点亮灯塔:"Light the lighthouse","灯塔的大门（星屑 {0}/{1}）":"Lighthouse door (shards {0}/{1})","门上有一个星形的凹槽，还需要 {0} 颗星屑才能打开。":"There is a star-shaped hollow in the door. You need {0} more shards to open it.","灯塔重新亮起来了！":"The lighthouse shines again!",光芒再次照亮了星屑群岛:"Its light once more watches over the Stardust Isles","灯塔的光芒扫过海面，艾拉奶奶站在村口，久久地望着雪山顶。":"The lighthouse beam sweeps across the sea. Granny Aila stands at the edge of the village, gazing up at the peak for a long while.","谢谢你，旅人。群岛的夜晚再也不会迷路了。":"Thank you, traveler. No one will lose their way in the island nights again.",金羽毛:"Golden Feathers","还有没找到的星屑？群岛一直在这里等你。":"Shards still out there? The isles will be waiting for you.",继续探索:"Keep Exploring","体力耗尽了！收集金羽毛可以提升体力上限。":"Out of stamina! Golden feathers raise your max stamina.","水太冷了！没有脚蹼的话没法游泳。":"The water's too cold! You can't swim without flippers.","太黑了，前面什么都看不见……也许需要一盏提灯。":"It's too dark to see anything ahead... Maybe a lantern would help.","还没有相机。村里的皮普博士也许能帮忙。":"You don't have a camera yet. Dr. Pip in the village might help.","空格 二段跳":"Space: double jump","空格 展开滑翔翼（按住）":"Space: open glider (hold)","松开空格 收起滑翔翼 · S 减速":"Release Space to fold the glider · S to slow down","空格 向上蹬（消耗体力）· S 向下爬":"Space: kick upward (costs stamina) · S: climb down","水太冷了！快上岸":"Too cold! Get out of the water!","C 相机":"C camera","Tab 菜单":"Tab menu","M 地图":"M map","远方群岛 · {0}":"Far Isles · {0}",无尽之海:"Endless Sea",远方群岛:"The Far Isles","离家越远，蚀影越强，宝藏也越丰厚。":"The farther from home, the stronger the gloom - and the richer the treasure.","下雨了……雨天会有特别的动物出现。":"It started raining... Special animals come out in the rain.",低:"Low",中:"Medium",高:"High",极致:"Ultra",地图:"Map",任务:"Quests",收集:"Collection",图鉴:"Field Guide",装扮:"Wardrobe",设置:"Settings","你在地图之外：距离群岛中心 <b>{0} 米</b>":"You are off the map: <b>{0} m</b> from the center of the isles","走出海岸，沿着沙洲栈道就能到达。":"Walk out past the coast along a sandbar causeway to reach them.","最远到过 {0} 米":"Farthest reached: {0} m",图例:"Legend","营火：":"Campfires: ",点击已点亮的营火快速旅行:"Click a lit campfire to fast travel",现在不能快速旅行:"You can't fast travel right now",认识的居民:"Residents you have met",藏宝图标记:"Treasure map marks","已点亮营火 {0}/{1}":"Campfires lit {0}/{1}","还没有点亮任何营火。走到营火旁按 E 点亮。":"You haven't lit any campfires yet. Walk up to one and press E.","？？？":"???",进度:"Progress",星屑:"Stardust shards","金羽毛（体力上限）":"Golden feathers (max stamina)",贝壳币:"Shell coins",营火:"Campfires",钓到的鱼:"Fish caught",打开的宝箱:"Chests opened",游戏时间:"Play time","{0} 分钟":"{0} min",道具:"Tools",背包:"Bag",藏宝图:"Treasure Map",发光蘑菇:"Glowing Mushroom","按 C 打开相机，对准目标点击拍照即可登记。鱼类需要钓上来才会登记。已登记 {0} / {1}":"Press C for the camera and click to photograph a subject. Fish are recorded when caught. Recorded {0} / {1}",用钓竿钓上来:"Catch it with a rod",用相机拍下来:"Photograph it","点击切换帽子。帽子可以在商店买到，或者藏在宝箱里。已收集 {0} / {1}":"Click to change hats. Hats are sold in the shop or hidden in chests. Collected {0} / {1}",不戴帽子:"No hat","语言 / Language":"Language",切换后会保存并重新载入:"Switching saves and reloads the game",音效音量:"Sound volume",音乐音量:"Music volume",鼠标灵敏度:"Mouse sensitivity","反转 Y 轴":"Invert Y axis",画质:"Graphics","高：泛光、柔和阴影、茂密草地 · 极致：再加环境光遮蔽":"High: bloom, soft shadows, dense grass · Ultra: adds ambient occlusion",阴影:"Shadows",关闭可以提升帧率:"Turn off for a higher frame rate","AI 闲聊":"AI chat","已连接：和居民对话时可以选择“随便聊聊”":'Connected: choose "Just chat" when talking to residents',"服务器未配置 API Key，此功能不可用":"Unavailable: the server has no API key configured",操作说明:"Controls","WASD / 方向键 移动 · 鼠标 转动视角（点击画面锁定，或按住右键拖动）· 滚轮 缩放":"WASD / arrow keys move · mouse turns the camera (click to lock, or drag with the right button) · wheel zooms","空格 跳跃；在空中再按一次：二段跳（弹跳靴）或展开滑翔翼（按住保持滑翔）":"Space jumps; press again in mid-air to double jump (Bounce Boots) or open the glider (hold to keep gliding)","朝着陡坡移动就会攀爬，消耗体力；体力用完会滑下来。收集金羽毛可以提升体力上限":"Walk into a steep slope to climb it. Climbing costs stamina, and you slide down when it runs out. Golden feathers raise your max stamina","Shift 冲刺 · E 互动 · C 相机 · Tab / M 菜单和地图":"Shift sprint · E interact · C camera · Tab / M menu and map","左键 / J 攻击（连按打出三段连击，空中按下是下落重击）· Q 翻滚闪避（有无敌时间，消耗体力）":"LMB / J attack (keep pressing for a 3-hit combo; in mid-air it becomes a plunge attack) · Q dodge roll (brief invulnerability, costs stamina)","走出主岛的海岸（沙洲栈道、游泳或滑翔）就是无限延伸的远方群岛：越远越危险，宝箱也越丰厚":"Beyond the main island's coast (via sandbar causeways, swimming or gliding) lie the endless Far Isles: the farther you go, the more dangerous - and the richer the chests",保存游戏:"Save game",保存并返回标题:"Save and return to title",已保存:"Saved",点亮星屑灯塔:"Light the Stardust Lighthouse","你点亮了灯塔，群岛重新有了光。":"You lit the lighthouse, and the isles have their light back.","收集星屑（{0}/{1}），登上霜顶雪山顶，打开灯塔的门。":"Collect shards ({0}/{1}), climb to the top of Frostpeak and open the lighthouse door.",艾拉的礼物:"Aila's Gift","你得到了滑翔翼：在空中再按一次空格展开。":"You got the glider: press Space again in mid-air to open it.","先在村子附近找到 3 颗星屑，再回去找艾拉奶奶（{0}/3）。":"Find 3 shards around the village, then return to Granny Aila ({0}/3).",皮普的图鉴:"Pip's Field Guide","图鉴研究完成！":"Field guide research complete!","按 C 打开相机拍摄动植物和地标。图鉴 {0}/{1}，凑满 10 / 20 / 30 条去找皮普博士领奖励。":"Press C to photograph plants, animals and landmarks. Field guide {0}/{1}; visit Dr. Pip at 10 / 20 / 30 entries for rewards.",走失的羊:"Lost Sheep","米娅送了你一盏提灯。":"Mia gave you a lantern.","把走失的 3 只羊带回羊圈（{0}/3）。走到羊身边按 E，它就会跟着你。":"Bring the 3 lost sheep back to the pen ({0}/3). Press E next to a sheep and it will follow you.",老海的钓鱼课:"Old Hai's Fishing Lesson","老海送了你一双脚蹼，现在可以下海游泳了。":"Hai gave you flippers. Now you can swim in the sea.","钓到 3 种不同的鱼，然后回码头找老海（{0}/3）。":"Catch 3 different kinds of fish, then return to Hai at the pier ({0}/3).",传说中的金鳞鱼:"The Legendary Goldscale","你钓到了金鳞鱼！":"You caught the goldscale!","老海说海里有一种会发光的金鳞鱼，非常难钓。":"Hai says a glowing goldscale lives in the sea, and it is very hard to catch.","菇菇很开心。":"Kuku is delighted.","在迷雾森林深处找到 5 个发光蘑菇（{0}/5），需要提灯才能进去。":"Find 5 glowing mushrooms deep in the Misty Woods ({0}/5). You need a lantern to get in.","你赢了跳跳！":"You beat Hops!","和跳跳比赛，看谁先跑到红石拱门下面。":"Race Hops to see who reaches the Red Stone Arch first.",星空的秘密:"Secret of the Stars","三座石台都点亮了。":"All three altars are lit.","夜晚按照星野说的顺序点亮天文台外的三座石台：天鹅、猎户、北斗。":"At night, light the three altars outside the observatory in the order Hoshino described: Cygnus, Orion, Big Dipper.",怕冷的登山者:"The Chilly Climber","阿峰把他的金羽毛送给了你。":"Feng gave you his golden feather.","阿峰想要一杯热可可。村里的阿贝那里有卖。":"Feng wants a cup of hot cocoa. Abe sells it in the village.","宝藏已经挖出来了。":"The treasure has been dug up.","（拿着铲子在那里按 E 挖掘）":"(Press E there with a shovel to dig)","（需要先买一把铲子）":"(You need to buy a shovel first)","{0}：{1}":"{0}: {1}","峡谷光环 · 北":"Canyon Rings · North","峡谷光环 · 东":"Canyon Rings · East",海岸光环:"Coast Rings","敲响风铃（再挑战一次）":"Ring the chime (try again)",敲响风铃:"Ring the chime","光环飘在半空中……需要滑翔翼才能穿过它们。":"The rings float in mid-air... You need a glider to fly through them.","在时间内按顺序穿过所有光环！":"Fly through every ring in order before time runs out!","挑战成功！":"Challenge complete!","时间到了……回到风铃柱再试一次吧。":"Time is up... Go back to the chime post and try again.",重置石箱:"Reset the stone blocks","石箱回到了原位。":"The stone blocks slid back into place.","遗迹的祭坛亮了起来！":"The ruins altar lights up!",转动镜子:"Turn the mirror","光束点亮了水晶！":"The beam lights up the crystal!",天鹅座:"Cygnus",猎户座:"Orion",北斗七星:"the Big Dipper","触摸石台（{0}）":"Touch the altar ({0})","石台上刻着{0}。白天它没有任何反应。":"The altar is carved with {0}. It does nothing during the day.","星光熄灭了……顺序好像不对。":"The starlight fades... The order seems wrong.","三道星光连成了一线！":"Three beams of starlight join as one!","星光狐消失了，它留下了什么东西……":"The starlight fox vanished, leaving something behind...",带上走失的羊:"Lead the lost sheep","羊跟在你身后了，把它带回米娅的羊圈吧。":"The sheep is following you. Take it back to Mia's pen.","羊回到了羊圈（{0}/3）":"A sheep is back in the pen ({0}/3)","三只羊都回来了！去告诉米娅吧。":"All three sheep are back! Go tell Mia.","目标：红石拱门":"Goal: Red Stone Arch","出发！":"Go!",峡谷赛跑:"Canyon Race","你赢了！用时 {0} 秒":"You win! Time: {0}s","跳跳把他的跑步帽送给了你！":"Hops gave you his running cap!","跳跳：「哈哈，我赢啦！不服再来！」":'Hops: "Ha ha, I win! Try me again if you dare!"',打开宝箱:"Open chest",挖掘:"Dig","挖到宝藏了！":"You dug up treasure!","获得星屑！":"Stardust shard!","已经有 3 颗星屑了，回村里找艾拉奶奶吧！":"You have 3 shards. Head back to Granny Aila in the village!","星屑够了！去霜顶雪山顶点亮灯塔吧！":"You have enough shards! Go light the lighthouse atop Frostpeak!","全部星屑收集完成！":"Every shard collected!","获得了「星之王冠」，去菜单的装扮里戴上吧":"You got the Star Crown. Put it on in the Wardrobe menu","获得金羽毛！":"Golden feather!","体力上限提升 · {0} / 15":"Max stamina up · {0} / 15","获得 {0} 枚贝壳币":"Got {0} shell coins","获得帽子：{0}":"New hat: {0}","在菜单的「装扮」里可以戴上":"Wear it from the Wardrobe menu","获得藏宝图！":"Treasure map!",去地图上标记的地方挖宝吧:"Dig at the spot marked on the map","需要一把铲子才能挖宝（阿贝的店里有卖）":"You need a shovel to dig (Abe's shop sells one)","发光蘑菇 {0}/5":"Glowing mushrooms {0}/5",钓鱼:"Fish","等待鱼儿上钩……":"Waiting for a bite…","按 E 收竿":"Press E to reel in","！！！ 咬钩了！":"!!! A bite!","快按 E！":"Press E now!","鱼跑掉了……下次要快一点按 E。":"It got away... Press E faster next time.","线断了，鱼逃走了！":"The line snapped and the fish escaped!","收线！":"Reel it in!","指针在绿色区域时按 E · 成功 {0}/3 · 失误 {1}/2":"Press E while the needle is in the green · hits {0}/3 · misses {1}/2","钓到了 {0}！":"Caught a {0}!",图鉴新增一条:"New field guide entry","金鳞鱼的嘴里衔着一颗星屑！":"The goldscale has a shard in its mouth!","、":", ","图鉴新增：{0}（{1}/{2}）":"New in the field guide: {0} ({1}/{2})","这些都已经登记过了。":"All of these are already recorded.","没拍到什么特别的东西。靠近一点，对准目标试试。":"Nothing special in the shot. Get closer and aim at your subject.","击败了 Lv.{0} {1}！":"Defeated Lv.{0} {1}!",闪避:"DODGE","你倒下了……":"You collapsed…",星光会指引你回到营火旁:"Starlight will guide you back to a campfire","在{0}醒来了。{1}":"You woke up at the {0}. {1}","遗失了 {0} 枚贝壳币。":"Lost {0} shell coins.",打开远方宝箱:"Open far-isle chest","远方宝箱里有 {0} 枚贝壳币！":"The far-isle chest held {0} shell coins!",小鹿:"Deer",狐狸:"Fox",山羊:"Goat",螃蟹:"Crab",青蛙:"Frog",蜥蜴:"Lizard",蚀影史莱姆:"Gloom Slime",蚀影狼:"Shade Wolf",晶甲魔像:"Crystal Golem","{0}点":"{0}:00",海上:"at sea","（对方好像没听清你在说什么。）":"(They didn't seem to catch what you said.)"},S1={..._1,...M1,...b1},Cf="stardust-isles-lang",Rf={en:S1},w1={zh:"中文",en:"English"};function E1(){try{const a=localStorage.getItem(Cf);if(a&&(a==="zh"||Rf[a]))return a}catch{}return"en"}const Cs=E1(),Qu=Rf[Cs]||null,$u=new Set;function v(a,t){let e=a;if(Qu){const i=Qu[a];i!==void 0?e=i:$u.has(a)||($u.add(a),typeof window<"u"&&(window.__i18nMissing||(window.__i18nMissing=[])).push(a))}return(t||e.includes("{{"))&&(e=e.replace(/\{\{|\}\}|\{(\d+)\}/g,(i,n)=>i==="{{"?"{":i==="}}"?"}":String((t==null?void 0:t[+n])??""))),e}function Pf(a){try{localStorage.setItem(Cf,a)}catch{}}function T1(a=document){for(const t of a.querySelectorAll("[data-i18n]"))t.textContent=v(t.dataset.i18n);for(const t of a.querySelectorAll("[data-i18n-ph]"))t.placeholder=v(t.dataset.i18nPh);document.documentElement.lang=Cs==="en"?"en":"zh-CN"}const $t=450,A1=0,Fn={meadow:{name:v("晨风草原"),x:0,z:140,r:230},forest:{name:v("迷雾森林"),x:-240,z:10,r:170},canyon:{name:v("红岩峡谷"),x:235,z:-30,r:170},coast:{name:v("珊瑚海岸"),x:190,z:215,r:140},lake:{name:v("水晶湖"),x:-190,z:-150,r:110},mountain:{name:v("霜顶雪山"),x:0,z:-235,r:165}},Ge={x:0,z:150,r:42,h:5.5},Ye={x:-190,z:-150,r:60,level:14},Fi={x:-265,z:0,r:80},wi={x:0,z:-235,summitR:20,base:150},C1=[{r:120,h:8},{r:88,h:12},{r:58,h:15},{r:32,h:22}],Xa={x:118,amp:12,freq:.018,start:-135},Be={lookout:{x:70,z:92,r:28,h:21,name:v("瞭望丘")},observatory:{x:108,z:-142,r:22,h:8,name:v("星野天文台")},ruins:{x:-115,z:245,name:v("古代遗迹")},shipwreck:{name:v("搁浅的沉船")},arch:{x:230,z:55,name:v("红石拱门")},giantTree:{x:-175,z:95,name:v("千年古树")},dock:{name:v("渔夫码头")},pen:{x:-70,z:95,name:v("羊圈")}},R1=[{x:-115,z:245,r:14,h:4.4}],Ln=[{x:372,z:168,r:26,h:7},{x:318,z:372,r:30,h:6},{x:-300,z:335,r:24,h:6}],Qn=[{x:-215,z:-165,r:12,h:17},{x:-165,z:-175,r:10,h:16.6},{x:-185,z:-120,r:11,h:16.8},{x:-220,z:-125,r:8,h:16.4}],P1=[{id:"village",x:22,z:172,name:v("村庄营火")},{id:"forest",x:-170,z:30,name:v("森林营火")},{id:"canyon",x:180,z:-10,name:v("峡谷营火")},{id:"coast",x:195,z:215,name:v("海岸营火")},{id:"lake",x:-125,z:-135,name:v("湖畔营火")},{id:"mountain",x:55,z:-95,name:v("山脚营火")},{id:"summit",x:12,z:-228,name:v("峰顶营火")}],So={start:425,full:520,landFrom:470,landFull:660},L1=[-.5,Math.PI+.15,-2.25],gh={meadow:{name:v("翠屿草原"),bt:0,bm:-.05},forest:{name:v("雾隐林海"),bt:-.1,bm:.35},canyon:{name:v("赤岩荒地"),bt:.4,bm:-.3},snow:{name:v("霜原"),bt:-.45,bm:-.2},crystal:{name:v("晶辉海滩"),bt:.35,bm:.35}},Qs=on(1337),Lf=on(4242),td=on(99),Df=on(8081),xh=on(6262),D1=on(1717),I1=on(2929),Fc=Object.keys(gh),bn=360,ke=$t*2/bn,De=bn+1,Oc=Object.keys(Fn);function co(a,t,e,i){const n=Math.hypot(t-i.x,e-i.z);if(n>=i.r)return a;const s=1-n/i.r;return Math.max(a,i.h*oe(0,1,s*1.6))}function On(a,t){const e={};let i=0;for(const n of Oc){const s=Fn[n],r=Math.hypot(a-s.x,t-s.z);let o=oe(s.r,s.r*.75,r);n==="meadow"&&(o+=.05),e[n]=o,i+=o}for(const n of Oc)e[n]/=i;return e}function vh(a,t){const e=Math.hypot(a,t),i=Math.atan2(t,a),s=348+oi(Lf,Math.cos(i)*1.5+3,Math.sin(i)*1.5+3,3)*45;return oe(s+26,s-40,e)}function ho(a){return Xa.x+Xa.amp*Math.sin(a*Xa.freq)}function ed(a,t){const e=On(a,t),i=4.5+oi(Qs,a*.011,t*.011,4)*5.5,n=10+oi(Qs,a*.013+40,t*.013,4)*7,s=oi(td,a*.016,t*.016,3),r=7+oe(-.02,.05,s)*19+oe(.26,.32,s)*13+oi(Qs,a*.05,t*.05,2)*1.2,o=2.8+oi(Qs,a*.02,t*.02,3)*2.2,l=Math.hypot(a-Ye.x,t-Ye.z),h=bi(6,21+oi(Qs,a*.03,t*.03,2)*2.5,oe(50,72,l)),c=Math.hypot(a-wi.x,t-wi.z),u=Math.atan2(t-wi.z,a-wi.x);let d=10+Math.max(0,wi.base-c)*.075+oi(Qs,a*.04,t*.04,2)*1.2;for(const b of C1){const _=b.r+oi(Lf,Math.cos(u)*2+b.r,Math.sin(u)*2,2)*8;d+=oe(_+1.6,_-1.6,c)*b.h}c<wi.summitR&&(d=bi(d,10+wi.base*.075+57+.4,oe(wi.summitR,8,c)));let p=i*e.meadow+n*e.forest+r*e.canyon+o*e.coast+h*e.lake+d*e.mountain;const g=Math.abs(a-ho(t)),y=oe(21,8,g)*oe(Xa.start-20,Xa.start+25,t);p=bi(p,-3.5,y);const m=Math.hypot(a-Ge.x,t-Ge.z);p=bi(p,Ge.h,oe(Ge.r+18,Ge.r,m));for(const b of R1){const _=Math.hypot(a-b.x,t-b.z);_<b.r+10&&(p=bi(p,b.h,oe(b.r+10,b.r,_)))}p=co(p,a,t,Be.lookout),p=co(p,a,t,Be.observatory);for(const b of Qn)p=co(p,a,t,b);const f=vh(a,t),x=-12+oi(td,a*.01,t*.01,2)*3;return p=bi(x,p,f),p}function Sn(a,t){return oe(So.start,So.full,Math.hypot(a,t))}function pa(a,t,e={}){const i=oi(D1,a*.0011+11,t*.0011,2),n=oi(I1,a*.0013,t*.0013+7,2);let s=0;for(const r of Fc){const o=gh[r],l=(i-o.bt)**2+(n-o.bm)**2,h=Math.exp(-l*22);e[r]=h,s+=h}for(const r of Fc)e[r]/=s;return e}function kc(a,t){const e=pa(a,t);let i="meadow",n=-1;for(const s of Fc)e[s]>n&&(n=e[s],i=s);return i}const z1={};function N1(a,t){const e=Math.hypot(a,t),i=oi(Df,a*.0024,t*.0024,3),n=oi(xh,a*.011,t*.011,3);return i*1.5+n*.32+.06-(1-oe(So.landFrom,So.landFull,e))*.7}function id(a,t){const e=N1(a,t);if(e<0){let o=bi(.4,-.45,oe(0,-.06,e));return o-=oe(-.12,-.3,e)*.5,o-=oe(-.38,-.7,e)*7.5,o}const i=pa(a,t,z1),n=oe(0,.65,e),s=oi(xh,a*.03+5,t*.03,2);let r=0;if(r+=i.meadow*(n*9+s*1.6*n),r+=i.forest*(n*13+s*2.5*n),i.canyon>.01){const o=n*26+s*2,l=6.5,h=o/l,c=h-Math.floor(h);r+=i.canyon*((Math.floor(h)+oe(.55,.9,c))*l)}if(i.snow>.01){const o=1-Math.abs(oi(Df,a*.012+3,t*.012-9,3));r+=i.snow*(n*26+o*o*16*n)}return r+=i.crystal*(n*5+s*1.2*n),.4+r+oe(0,.05,e)*.3}function If(a,t){const e=Sn(a,t);let i=e>=1?id(a,t):e<=0?ed(a,t):bi(ed(a,t),id(a,t),e);for(const s of Ln)i=co(i,a,t,s);const n=Math.hypot(a,t);if(n>300&&n<900)for(const s of L1){const r=Math.cos(s),o=Math.sin(s),l=a*r+t*o;if(l<300)continue;const h=Math.abs(-a*o+t*r+Math.sin(l*.03)*6);if(h>9)continue;const c=.35+oi(xh,a*.08,t*.08,2)*.12,u=oe(9,4,h)*oe(300,330,l)*oe(900,820,l);i<c&&(i=bi(i,c,u))}return i}let Wi=null,es=null;function U1(){Wi=new Float32Array(De*De);for(let a=0;a<De;a++){const t=-$t+a*ke;for(let e=0;e<De;e++){const i=-$t+e*ke;Wi[a*De+e]=If(i,t)}}es=new Float32Array(De*De*3);for(let a=0;a<De;a++)for(let t=0;t<De;t++){const e=Wi[a*De+Math.max(0,t-1)],i=Wi[a*De+Math.min(De-1,t+1)],n=Wi[Math.max(0,a-1)*De+t],s=Wi[Math.min(De-1,a+1)*De+t];let r=e-i,o=2*ke,l=n-s;const h=Math.hypot(r,o,l);es[(a*De+t)*3]=r/h,es[(a*De+t)*3+1]=o/h,es[(a*De+t)*3+2]=l/h}return{heights:Wi,normals:es,N:De,CELL:ke}}const Ri=30,Ca=new Map;let uo=0;function F1(a,t){const e=a*65536+t,i=Ca.get(e);if(i)return i.t=uo,i.h;const n=new Float32Array(Ri*Ri);for(let s=0;s<Ri;s++){const r=-$t+(t*Ri+s)*ke;for(let o=0;o<Ri;o++)n[s*Ri+o]=If(-$t+(a*Ri+o)*ke,r)}if(Ca.set(e,{h:n,t:uo}),Ca.size>2e3)for(const[s,r]of Ca)uo-r.t>600&&Ca.delete(s);return n}function O1(){uo++}function In(a,t){if(a>=0&&t>=0&&a<=bn&&t<=bn)return Wi[t*De+a];const e=Math.floor(a/Ri),i=Math.floor(t/Ri);return F1(e,i)[(t-i*Ri)*Ri+(a-e*Ri)]}function k1(a,t){return In(a,t)}function B1(a,t,e=[0,1,0]){if(a>0&&t>0&&a<bn&&t<bn){const o=(t*De+a)*3;return e[0]=es[o],e[1]=es[o+1],e[2]=es[o+2],e}const i=In(a-1,t)-In(a+1,t),n=2*ke,s=In(a,t-1)-In(a,t+1),r=Math.hypot(i,n,s);return e[0]=i/r,e[1]=n/r,e[2]=s/r,e}function zf(a,t,e){const i=(a+$t)/ke,n=(t+$t)/ke,s=Math.floor(i),r=Math.floor(n);if(e.fx=i-s,e.fz=n-r,s>=0&&r>=0&&s<bn&&r<bn){const o=r*De+s;e.h00=Wi[o],e.h10=Wi[o+1],e.h01=Wi[o+De],e.h11=Wi[o+De+1]}else e.h00=In(s,r),e.h10=In(s+1,r),e.h01=In(s,r+1),e.h11=In(s+1,r+1);return e}const Nf={fx:0,fz:0,h00:0,h10:0,h01:0,h11:0};function vt(a,t){const{fx:e,fz:i,h00:n,h10:s,h01:r,h11:o}=zf(a,t,Nf);return i>e?n+(o-r)*e+(r-n)*i:n+(s-n)*e+(o-s)*i}function as(a,t,e={x:0,y:1,z:0}){const{fx:i,fz:n,h00:s,h10:r,h01:o,h11:l}=zf(a,t,Nf);let h,c;n>i?(h=(l-o)/ke,c=(o-s)/ke):(h=(r-s)/ke,c=(l-r)/ke);const u=Math.hypot(h,1,c);return e.x=-h/u,e.y=1/u,e.z=-c/u,e}function pi(a,t){return Math.hypot(a-Ye.x,t-Ye.z)<Ye.r+8?Ye.level:A1}function wo(a,t){if(Sn(a,t)>.5)return vt(a,t)<-.6?"farsea":"far:"+kc(a,t);const e=On(a,t);let i="meadow",n=-1;for(const s of Oc)e[s]>n&&(n=e[s],i=s);return vh(a,t)<.5&&i!=="coast"&&vt(a,t)<0?"sea":i}function ys(a,t,e,i=ke){let n={x:a,z:t,y:-1/0};for(let s=t-e;s<=t+e;s+=i)for(let r=a-e;r<=a+e;r+=i){if(Math.hypot(r-a,s-t)>e)continue;const o=vt(r,s);o>n.y&&(n={x:r,z:s,y:o})}return n}function Uf(a,t,e,i=.5){let n=null,s=-1;const r={x:0,y:1,z:0};for(let o=t-e;o<=t+e;o+=ke)for(let l=a-e;l<=a+e;l+=ke){const h=vt(l,o);if(h<i)continue;as(l,o,r);const c=r.y-Math.hypot(l-a,o-t)/(e*20);c>s&&(s=c,n={x:l,z:o,y:h})}return n||{x:a,z:t,y:vt(a,t)}}function H1(a,t=!1){const e=a[0].index!==null,i=new Set(Object.keys(a[0].attributes)),n=new Set(Object.keys(a[0].morphAttributes)),s={},r={},o=a[0].morphTargetsRelative,l=new xe;let h=0;for(let c=0;c<a.length;++c){const u=a[c];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,p,c),h+=p}}if(e){let c=0;const u=[];for(let d=0;d<a.length;++d){const p=a[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+c);c+=a[d].attributes.position.count}l.setIndex(u)}for(const c in s){const u=nd(s[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(const c in r){const u=r[c][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<u;++d){const p=[];for(let y=0;y<r[c].length;++y)p.push(r[c][y][d]);const g=nd(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}}return l}function nd(a){let t,e,i,n=-1,s=0;for(let h=0;h<a.length;++h){const c=a[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=c.gpuType),n!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*e}const r=new t(s),o=new ge(r,e,i);let l=0;for(let h=0;h<a.length;++h){const c=a[h];if(c.isInterleavedBufferAttribute){const u=l/e;for(let d=0,p=c.count;d<p;d++)for(let g=0;g<e;g++){const y=c.getComponent(d,g);o.setComponent(d+u,g,y)}}else r.set(c.array,l);l+=c.count*e}return n!==void 0&&(o.gpuType=n),o}const sd=new ue,ad=new kn,rd=new Mn,od=new I,El=new I;function G1(a){const t=a.parameters||{};return a.type==="CylinderGeometry"||a.type==="ConeGeometry"?t.radialSegments<7:a.type==="SphereGeometry"?t.widthSegments<7:!1}function P(a,t,e={}){const i=e.flat??G1(a),n=a.index?a.toNonIndexed():a;a!==n&&a.dispose(),n.attributes.uv&&n.deleteAttribute("uv"),n.attributes.uv1&&n.deleteAttribute("uv1"),rd.set(e.rx||0,e.ry||0,e.rz||0,"YXZ"),ad.setFromEuler(rd);const s=e.s??1;od.set(e.sx??s,e.sy??s,e.sz??s),El.set(e.x||0,e.y||0,e.z||0),sd.compose(El,ad,od),e.jitter&&W1(n,e.jitter,e.seed||1),n.applyMatrix4(sd),e.round?V1(n,El):(i||e.jitter||!n.attributes.normal)&&n.computeVertexNormals();const r=new St(t),o=n.attributes.position.count,l=new Float32Array(o*3);for(let h=0;h<o;h++)l[h*3]=r.r,l[h*3+1]=r.g,l[h*3+2]=r.b;return n.setAttribute("color",new ge(l,3)),n}function V1(a,t){const e=a.attributes.position,i=new Float32Array(e.count*3);for(let n=0;n<e.count;n++){const s=e.getX(n)-t.x,r=(e.getY(n)-t.y)*.8+.25,o=e.getZ(n)-t.z,l=Math.hypot(s,r,o)||1;i[n*3]=s/l,i[n*3+1]=r/l,i[n*3+2]=o/l}a.setAttribute("normal",new ge(i,3))}function W1(a,t,e){const i=a.attributes.position;for(let n=0;n<i.count;n++){const s=i.getX(n),r=i.getY(n),o=i.getZ(n),l=Math.round(s*1e3),h=Math.round(r*1e3),c=Math.round(o*1e3);i.setXYZ(n,s+(Ie(l,h+c*3,e)-.5)*t,r+(Ie(h,c+l*5,e+1)-.5)*t,o+(Ie(c,l+h*7,e+2)-.5)*t)}}function Pt(a){const t=H1(a,!1);return a.forEach(e=>e.dispose()),t.computeBoundingSphere(),t.computeBoundingBox(),t}function ma(a,t=16774364,e=.35,i=3){const n=a.onBeforeCompile;return a.onBeforeCompile=(s,r)=>{n==null||n.call(a,s,r),s.fragmentShader=s.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      { float rim = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), ${i.toFixed(2)});
        totalEmissiveRadiance += vec3(${new St(t).toArray().map(o=>o.toFixed(3)).join(",")}) * rim * ${e.toFixed(3)} * diffuseColor.rgb; }`)},a.userData.rim=`${t}/${e}/${i}`,a.customProgramCacheKey=()=>JSON.stringify(a.userData),a}const rs={uTime:{value:0},uDir:{value:new at(.8,.6)},uStrength:{value:1}};function Ff(a,t="instanced",e=1){const i=a.onBeforeCompile;return a.userData.wind=t+e,a.onBeforeCompile=(n,s)=>{i==null||i.call(a,n,s),n.uniforms.uWindTime=rs.uTime,n.uniforms.uWindDir=rs.uDir,n.uniforms.uWindStr=rs.uStrength;const r=`uniform float uWindTime; uniform vec2 uWindDir; uniform float uWindStr;${t==="attr"?" attribute float aH;":""}`,o=t==="attr"?"aH":"max(0.0, position.y - 0.25)",l=t==="attr"?"position.xz":"(instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xz";n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+r).replace("#include <begin_vertex>",`#include <begin_vertex>
        { float hh = ${o}; vec2 bp = ${l};
          float ph = dot(bp, vec2(0.11, 0.07)) + uWindTime * 1.7;
          float gust = 0.6 + 0.4 * sin(dot(bp, uWindDir) * 0.02 - uWindTime * 0.9);
          float sway = (sin(ph) * 0.6 + sin(ph * 2.3 + 1.7) * 0.25) * gust * uWindStr * ${(.035*e).toFixed(4)} * hh * hh;
          transformed.x += uWindDir.x * sway; transformed.z += uWindDir.y * sway;
          transformed.y -= abs(sway) * 0.15; }`)},a.customProgramCacheKey=()=>JSON.stringify(a.userData),a}const Ke=ma(new Se({vertexColors:!0,roughness:.82,metalness:0}),16774364,.18),os=(a,t=1.6)=>new Se({vertexColors:!0,emissive:a,emissiveIntensity:t,roughness:.5}),X1=Ff(ma(new Se({vertexColors:!0,roughness:.9,metalness:0}),15794128,.22),"instanced"),ci=(a,t,e,i=6)=>new Ui(a,t,e,i),nr=(a,t,e=6)=>new Ni(a,t,e),Zi=(a,t=0)=>new Uo(a,t),Of=a=>new ts(a,0),yh=(a,t,e)=>new Mi(a,t,e),Eo=(a,t=8,e=6)=>new qe(a,t,e),gn={Cyl:ci,Cone:nr,Ico:Zi,Dode:Of,Box:yh,Sph:Eo};function Tl(a=1,t=7122506){const e=gi(a),i=[P(ci(.22,.36,2.6,6),8017206,{y:1.3})],n=3+Math.floor(e()*2);for(let s=0;s<n;s++){const r=s/n*Math.PI*2+e(),o=new St(t).offsetHSL((e()-.5)*.03,0,(e()-.5)*.08);i.push(P(Zi(1.3+e()*.5,1),o,{x:Math.cos(r)*.9,y:3.2+e()*.8,z:Math.sin(r)*.9,jitter:.3,seed:a+s,round:!0}))}return i.push(P(Zi(1.5,1),new St(t).offsetHSL(0,.02,.05),{y:4.3,jitter:.28,seed:a+9,round:!0})),Pt(i)}function $s(a=1,t=4160842,e=!1,i=1){const n=gi(a),s=[P(ci(.18,.3,1.6*i,5),7031344,{y:.8*i})],r=3+(i>1.2?1:0);for(let o=0;o<r;o++){const l=(1.9-o*.4)*(.9+n()*.2),h=(1.4+o*1.25)*i;s.push(P(nr(l,2.2*i,9),new St(t).offsetHSL(0,0,o*.025),{y:h,ry:n()*3,round:!0})),e&&s.push(P(nr(l*.55,.9*i,7),15922938,{y:h+.75*i,ry:n()*3}))}return Pt(s)}function ld(a=1){const t=gi(a),e=[];let i=0,n=0,s=.12+t()*.12;for(let r=0;r<6;r++)e.push(P(ci(.2-r*.015,.24-r*.015,.95,6),r%2?10122832:9070404,{x:i,y:n+.45,rz:-s*r*.4})),i+=Math.sin(s*r*.4)*.95,n+=.92;for(let r=0;r<7;r++){const o=r/7*Math.PI*2;e.push(P(yh(.5,.08,2.8),r%2?5216830:6073159,{x:i+Math.cos(o)*1.2,y:n-.25,z:Math.sin(o)*1.2,ry:-o+Math.PI/2,rx:.45}))}return e.push(P(Zi(.22),7031338,{x:i+.2,y:n-.3})),e.push(P(Zi(.22),7031338,{x:i-.15,y:n-.35,z:.2})),Pt(e)}function Al(a=1){const t=gi(a),e=2+t()*1.5,i=[P(ci(.35,.4,e,7),6003542,{y:e/2}),P(Eo(.35,7,4),6003542,{y:e})],n=1+Math.floor(t()*2);for(let s=0;s<n;s++){const r=s?-1:1,o=.8+t()*.8;i.push(P(ci(.22,.22,.7,6),6003542,{x:r*.55,y:o,rz:Math.PI/2})),i.push(P(ci(.22,.22,1,6),6003542,{x:r*.85,y:o+.45})),i.push(P(Eo(.22,6,4),6003542,{x:r*.85,y:o+.95}))}return i.push(P(Zi(.14),15756443,{y:e+.32})),Pt(i)}function cd(a=1){const t=gi(a),e=[P(ci(.12,.25,2.8,5),9071180,{y:1.4,rz:(t()-.5)*.2})];for(let i=0;i<3;i++){const n=t()*6.28;e.push(P(ci(.05,.1,1.3,4),9071180,{x:Math.cos(n)*.4,y:2+i*.3,z:Math.sin(n)*.4,rx:Math.sin(n)*.8,rz:-Math.cos(n)*.8}))}return Pt(e)}function hd(a=1,t=6200901,e=!1){const i=gi(a),n=[];for(let s=0;s<3;s++)n.push(P(Zi(.6+i()*.3,1),new St(t).offsetHSL(0,0,(i()-.5)*.08),{x:(i()-.5)*.8,y:.45,z:(i()-.5)*.8,jitter:.18,seed:a+s,round:!0}));if(e)for(let s=0;s<5;s++)n.push(P(Zi(.09),14169162,{x:(i()-.5)*1.2,y:.6+i()*.4,z:(i()-.5)*1.2}));return Pt(n)}function Ra(a=1,t=10130830,e=1){return Pt([P(Of(1),t,{sy:.7*e,jitter:.45,seed:a})])}function ud(a=8372047){const t=[];for(let e=0;e<4;e++){const i=e/4*Math.PI*2;t.push(P(nr(.07,.6,3),new St(a).offsetHSL(0,0,e%2*.05),{x:Math.cos(i)*.12,y:.28,z:Math.sin(i)*.12,rx:Math.sin(i)*.25,rz:-Math.cos(i)*.25}))}return Pt(t)}function Vr(a=16242506){const t=[];for(let e=0;e<3;e++){const i=(e-1)*.25,n=e%2*.2;t.push(P(ci(.02,.02,.45,3),5147194,{x:i,y:.22,z:n})),t.push(P(Zi(.11),a,{x:i,y:.48,z:n,sy:.6})),t.push(P(Zi(.05),16777215,{x:i,y:.52,z:n}))}return Pt(t)}function q1(){return Pt([P(ci(.04,.05,1.6,4),5147194,{y:.8}),P(ci(.32,.32,.06,10),16106776,{y:1.65,rx:1.2}),P(ci(.15,.15,.08,8),7028509,{y:1.67,z:.03,rx:1.2}),P(yh(.4,.04,.15),5147194,{y:.8,x:.2,rz:.3})])}function dd(a=14172987){return Pt([P(ci(.08,.1,.35,6),15919317,{y:.17}),P(Eo(.24,7,4),a,{y:.36,sy:.6}),P(Zi(.04),16777215,{y:.47,x:.08}),P(Zi(.04),16777215,{y:.45,x:-.1,z:.05})])}function Y1(){const a=[];for(let t=0;t<5;t++){const e=Math.sin(t*2.4)*.3,i=Math.cos(t*1.7)*.3;a.push(P(ci(.025,.03,1.4,3),8034890,{x:e,y:.7,z:i,rz:(t-2)*.06})),t%2===0&&a.push(P(ci(.06,.06,.3,5),7031338,{x:e,y:1.35,z:i}))}return Pt(a)}function fd(a=1,t=11832575){const e=gi(a),i=[];for(let n=0;n<4;n++){const s=.8+e()*1.4;i.push(P(nr(.28,s,5),t,{x:(e()-.5)*.8,y:s/2,z:(e()-.5)*.8,rx:(e()-.5)*.6,rz:(e()-.5)*.6}))}return Pt(i)}function pd(a=1){const t=gi(a),e=[16744319,16755038,13855702],i=[];for(let n=0;n<4;n++)i.push(P(ci(.06,.12,.9,5),e[n%3],{x:(t()-.5)*.6,y:.4,z:(t()-.5)*.6,rx:(t()-.5)*.7,rz:(t()-.5)*.7}));return Pt(i)}const is=Ri,fi=is*ke,qa=on(777),je=a=>new St(a),Wr={meadow:je(9226586),forest:je(5147203),canyon:je(13605470),coast:je(12046195),lake:je(6797182),mountain:je(8822890)},Xr={meadow:je(8963930),forest:je(4620098),canyon:je(13209429),snow:je(10991517),crystal:je(8176804)},kf=je(15325350),K1=je(12101244),Z1=je(6130324),Bf=je(9407365),Hf=je(11821371),Gf=je(15988731),J1=je(11965542),j1=je(15261429),ua=new St,md=new St,Pa=[0,1,0],Q1={};function Vf(a,t,e,i,n,s=kf){const r=pi(a,t);n.lerp(s,oe(r+2.6,r+1.2,e)*oe(.6,.8,i)),e<r&&(ua.copy(K1).lerp(Z1,oe(r-1,r-9,e)),n.lerp(ua,oe(r,r-1.5,e)))}function gd(a,t,e,i,n){const s=On(a,t);n.setRGB(0,0,0);for(const l in Wr)n.r+=Wr[l].r*s[l],n.g+=Wr[l].g*s[l],n.b+=Wr[l].b*s[l];const r=qa(a*.03,t*.03)*.07+qa(a*.2,t*.2)*.03;n.offsetHSL(0,0,r);const o=Math.hypot(a-Ge.x,t-Ge.z);return o<Ge.r+6&&n.lerp(J1,oe(Ge.r+6,Ge.r-10,o)*(.35+qa(a*.08,t*.08)*.3)),ua.copy(Bf).lerp(Hf,Math.min(1,s.canyon*1.4)),n.lerp(ua,oe(.8,.62,i)),n.lerp(Gf,oe(47,55,e)*oe(.5,.7,i)),Vf(a,t,e,i,n),n}function xd(a,t,e,i,n){const s=pa(a,t,Q1);n.setRGB(0,0,0);for(const r in Xr)n.r+=Xr[r].r*s[r],n.g+=Xr[r].g*s[r],n.b+=Xr[r].b*s[r];return n.offsetHSL(0,0,qa(a*.03,t*.03)*.07+qa(a*.2,t*.2)*.03),ua.copy(Bf).lerp(Hf,Math.min(1,s.canyon*1.4)),n.lerp(ua,oe(.8,.62,i)),n.lerp(Gf,s.snow*oe(6,14,e)*oe(.55,.75,i)),md.copy(kf).lerp(j1,s.crystal),Vf(a,t,e,i,n,md),n}function _h(a,t,e,i,n){const s=Sn(a,t);if(s<=0)return gd(a,t,e,i,n);if(s>=1)return xd(a,t,e,i,n);gd(a,t,e,i,n);const r=n.r,o=n.g,l=n.b;return xd(a,t,e,i,n),n.setRGB(r+(n.r-r)*s,o+(n.g-o)*s,l+(n.b-l)*s),n}const $1=`
  float tHash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float tNoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(tHash(i), tHash(i + vec2(1,0)), f.x), mix(tHash(i + vec2(0,1)), tHash(i + vec2(1,1)), f.x), f.y); }
`;function t_(){const a=new Se({vertexColors:!0,roughness:.93,metalness:0});return a.onBeforeCompile=t=>{t.uniforms.uTime=rs.uTime,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWPos; varying vec3 vWN;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vWN = normalize(mat3(modelMatrix) * objectNormal);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWPos; varying vec3 vWN; uniform float uTime;
`+$1).replace("#include <color_fragment>",`#include <color_fragment>
        {
          vec2 p = vWPos.xz;
          float n1 = tNoise(p * 0.18), n2 = tNoise(p * 0.9), n3 = tNoise(p * 4.3);
          float slope = 1.0 - smoothstep(0.62, 0.86, vWN.y);
          // grass mottling and fine speckle
          vec3 c = diffuseColor.rgb;
          c *= 0.9 + n1 * 0.16 + (n2 - 0.5) * 0.08 + (n3 - 0.5) * 0.06;
          // dry patches / lush patches
          c = mix(c, c * vec3(1.08, 1.02, 0.86), smoothstep(0.62, 0.8, n1) * (1.0 - slope) * 0.6);
          // rock strata on slopes
          float strata = sin(vWPos.y * 2.6 + n1 * 3.0 + n2 * 1.2) * 0.5 + 0.5;
          c *= mix(1.0, 0.82 + strata * 0.3, slope);
          // underwater caustics in the sea shallows
          float depth = -vWPos.y;
          if (depth > 0.05 && depth < 9.0 && vWPos.y < 0.0) {
            vec2 q = p * 0.55;
            float ca = sin(q.x * 2.1 + uTime * 1.3 + sin(q.y * 1.7 + uTime)) * sin(q.y * 2.3 - uTime * 1.1 + sin(q.x * 1.3 - uTime * 0.7));
            ca = pow(abs(ca), 3.0);
            c += vec3(0.55, 0.75, 0.8) * ca * 0.45 * smoothstep(9.0, 0.5, depth);
          }
          diffuseColor.rgb = c;
        }`)},a.customProgramCacheKey=()=>"terrain-v2",a}const e_=t_();function Wf(a,t,e=1){const i=is/e,n=i+1,s=n*n+n*4,r=new Float32Array(s*3),o=new Float32Array(s*3),l=new Float32Array(s*3),h=new St,c=(m,f,x,b)=>{const _=-$t+f*ke,S=-$t+x*ke,T=k1(f,x);B1(f,x,Pa),r[m*3]=_,r[m*3+1]=T-b,r[m*3+2]=S,l[m*3]=Pa[0],l[m*3+1]=Pa[1],l[m*3+2]=Pa[2],_h(_,S,T,Pa[1],h),o[m*3]=h.r,o[m*3+1]=h.g,o[m*3+2]=h.b};for(let m=0;m<n;m++)for(let f=0;f<n;f++)c(m*n+f,a*is+f*e,t*is+m*e,0);const u=[];for(let m=0;m<i;m++)for(let f=0;f<i;f++){const x=m*n+f,b=x+1,_=x+n,S=_+1;u.push(x,_,S,x,S,b)}let d=n*n;const p=[m=>[m,0],m=>[i,m],m=>[i-m,i],m=>[0,i-m]];for(const m of p){const f=d;for(let x=0;x<n;x++){const[b,_]=m(x);c(d++,a*is+b*e,t*is+_*e,3)}for(let x=0;x<i;x++){const[b,_]=m(x),[S,T]=m(x+1),A=_*n+b,M=T*n+S,E=f+x,R=f+x+1;u.push(A,R,E,A,M,R)}}const g=new xe;g.setAttribute("position",new ge(r,3)),g.setAttribute("normal",new ge(l,3)),g.setAttribute("color",new ge(o,3)),g.setIndex(u),g.computeBoundingSphere();const y=new At(g,e_);return y.receiveShadow=!0,y.castShadow=!0,y}function i_(){const a=new jt,t=bn/is;for(let e=0;e<t;e++)for(let i=0;i<t;i++)a.add(Wf(i,e,1));return a}const Gi={uTime:{value:0},uSunDir:{value:new I(0,1,0)},uSunCol:{value:new St(1,1,1)},uSunI:{value:1},uSkyTop:{value:new St(5217256)},uSkyHor:{value:new St(12575743)},uAmb:{value:.7},uFogCol:{value:new St},uFogNear:{value:60},uFogFar:{value:520},uNight:{value:0}},n_=`
  uniform float uTime; uniform float uLevel;
  attribute float aDepth;
  varying vec3 vW; varying float vDepth;
  float wave(vec2 p){ return sin(p.x * 0.15 + uTime * 1.3) * 0.16 + cos(p.y * 0.12 + uTime * 1.1) * 0.16 + sin((p.x + p.y) * 0.31 - uTime * 1.9) * 0.05; }
  void main(){
    vec4 w = modelMatrix * vec4(position, 1.0);
    float calm = smoothstep(0.0, 3.0, aDepth);
    w.y += wave(w.xz) * (0.35 + 0.65 * calm);
    vW = w.xyz; vDepth = aDepth;
    gl_Position = projectionMatrix * viewMatrix * w;
  }`,s_=`
  uniform float uTime; uniform vec3 uSunDir; uniform vec3 uSunCol; uniform float uSunI; uniform vec3 uSkyTop; uniform vec3 uSkyHor;
  uniform float uAmb; uniform vec3 uFogCol; uniform float uFogNear; uniform float uFogFar; uniform float uNight;
  uniform vec3 uShallow; uniform vec3 uDeep; uniform vec3 uHole;
  varying vec3 vW; varying float vDepth;
  float h21(vec2 p){ p = fract(p * vec2(234.34, 435.345)); p += dot(p, p + 34.23); return fract(p.x * p.y); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
    return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
  float hgt(vec2 p){
    float t = uTime;
  #ifdef LOW
    return vn(p * 0.5 + vec2(t * 0.35, t * 0.2)) * 0.8;
  #else
    return vn(p * 0.35 + vec2(t * 0.35, t * 0.2)) * 0.5 + vn(p * 0.9 - vec2(t * 0.25, -t * 0.4)) * 0.3 + vn(p * 2.3 + vec2(t * 0.6, t * 0.5)) * 0.12;
  #endif
  }
  void main(){
    if (uHole.z > 0.0 && abs(vW.x - uHole.x) < uHole.z && abs(vW.z - uHole.y) < uHole.z) discard;
    vec2 p = vW.xz;
    float e = 0.15;
    float h0 = hgt(p);
    vec3 n = normalize(vec3((h0 - hgt(p + vec2(e, 0.0))) * 2.2, 1.0, (h0 - hgt(p + vec2(0.0, e))) * 2.2));
    vec3 V = normalize(cameraPosition - vW);
    float dist = length(cameraPosition - vW);
    n = normalize(mix(n, vec3(0.0, 1.0, 0.0), smoothstep(60.0, 400.0, dist) * 0.8));
    float fres = 0.03 + 0.97 * pow(1.0 - max(dot(n, V), 0.0), 5.0);
    vec3 R = reflect(-V, n);
    vec3 sky = mix(uSkyHor, uSkyTop, pow(clamp(R.y, 0.0, 1.0), 0.6));
    float depth = max(vDepth, 0.0);
    vec3 body = mix(uShallow, uDeep, smoothstep(0.3, 9.0, depth));
    float ndl = max(dot(n, uSunDir), 0.0);
    body *= uAmb * 0.9 + ndl * uSunI * 0.22;
    // sub-surface glow on wave flanks facing the sun
    body += uShallow * pow(max(dot(V, -uSunDir) * 0.5 + 0.5, 0.0), 4.0) * (h0 - 0.35) * 0.6 * uSunI * 0.2;
    vec3 col = mix(body, sky, fres * 0.85);
    float spec = pow(max(dot(R, uSunDir), 0.0), 380.0) * 2.2 + pow(max(dot(R, uSunDir), 0.0), 40.0) * 0.12;
    col += uSunCol * spec * uSunI * (1.0 - uNight * 0.6);
    // moon glints at night
    col += vec3(0.6, 0.7, 1.0) * pow(max(dot(R, -uSunDir), 0.0), 200.0) * uNight * 2.0;
    // shoreline foam: animated bands that roll in towards the beach
    float shore = smoothstep(0.32, 0.0, depth);
    float bands = smoothstep(0.6, 0.95, sin(depth * 11.0 - uTime * 2.2 + vn(p * 0.6) * 4.0) * 0.5 + 0.5) * smoothstep(0.9, 0.15, depth) * 0.6;
    float foamN = vn(p * 3.0 + uTime * 0.4);
    float foam = clamp(shore * (0.45 + foamN * 0.55) + bands * foamN, 0.0, 1.0) * 0.85;
    // crest foam in open water
    foam += smoothstep(0.78, 0.92, h0) * 0.25 * smoothstep(2.0, 6.0, depth);
    col = mix(col, vec3(0.92, 0.96, 1.0) * min(1.1, uAmb * 0.8 + uSunI * 0.18), clamp(foam, 0.0, 1.0));
    float alpha = mix(0.32, 0.94, smoothstep(0.0, 3.5, depth));
    alpha = max(alpha, fres);
    alpha = max(alpha, foam);
    float fogF = smoothstep(uFogNear, uFogFar, dist);
    col = min(col, vec3(3.0));
    col = mix(col, uFogCol, fogF);
    alpha = mix(alpha, 1.0, fogF);
    gl_FragColor = vec4(col, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function Cl(a,t){return new be({uniforms:{...Gi,uShallow:{value:new St(a)},uDeep:{value:new St(t)},uLevel:{value:0},uHole:{value:new I(0,0,0)}},vertexShader:n_,fragmentShader:s_,transparent:!0,depthWrite:!0})}function vd(a,t){const e=new or(a,a,t,t).rotateX(-Math.PI/2);return e.setAttribute("aDepth",new ge(new Float32Array(e.attributes.position.count),1)),e}function Rl(a,t){const e=a.geometry.attributes.position,i=a.geometry.attributes.aDepth,n=a.position.x,s=a.position.z;for(let r=0;r<e.count;r++)i.array[r]=t-vt(e.getX(r)+n,e.getZ(r)+s);i.needsUpdate=!0}function a_(a){const t=new At(vd(320,160),Cl(4641480,937850));t.position.y=-.05,t.renderOrder=1,t.frustumCulled=!1,a.add(t);const e=new At(vd(3600,90),Cl(4641480,937850));e.position.y=-.12,e.renderOrder=2,e.frustumCulled=!1,a.add(e);const i=new At(new No(Ye.r+14,96).rotateX(-Math.PI/2),Cl(6283476,1798026));i.geometry.setAttribute("aDepth",new ge(new Float32Array(i.geometry.attributes.position.count),1)),i.position.set(Ye.x,Ye.level-.05,Ye.z),i.renderOrder=1,a.add(i),Rl(i,Ye.level);const n={x:NaN,z:NaN},s={x:NaN,z:NaN};return{meshes:[t,e,i],setQuality(r){for(const o of[t,e,i])r==="low"?o.material.defines.LOW=1:delete o.material.defines.LOW,o.material.needsUpdate=!0},update(r,o,l,h){if(Gi.uTime.value=r,o){const c=Math.round(o.x/24)*24,u=Math.round(o.z/24)*24;(c!==n.x||u!==n.z)&&(n.x=c,n.z=u,t.position.x=c,t.position.z=u,Rl(t,0),e.material.uniforms.uHole.value.set(c,u,158));const d=Math.round(o.x/200)*200,p=Math.round(o.z/200)*200;(d!==s.x||p!==s.z)&&(s.x=d,s.z=p,e.position.x=d,e.position.z=p,Rl(e,0))}if(l){const c=l.uniforms;Gi.uSunDir.value.copy(c.sunDir.value),Gi.uSunCol.value.copy(c.sunCol.value),Gi.uSunI.value=l.sunIntensity??1,Gi.uSkyTop.value.copy(c.top.value),Gi.uSkyHor.value.copy(c.hor.value),Gi.uAmb.value=l.hemi.intensity,Gi.uNight.value=l.night}h&&(Gi.uFogCol.value.copy(h.color),Gi.uFogNear.value=h.near,Gi.uFogFar.value=h.far)}}}const Jn=[{t:0,top:725040,hor:1844560,fog:1317948,sun:4872858,sunI:0,amb:.32,hemiG:1712176},{t:5,top:1712976,hor:4276335,fog:3093344,sun:8425664,sunI:0,amb:.36,hemiG:2435648},{t:6.5,top:5930948,hor:16757642,fog:15185306,sun:16757370,sunI:1,amb:.5,hemiG:6969928},{t:9,top:5217256,hor:12575743,fog:12573936,sun:16773590,sunI:2.4,amb:.75,hemiG:8030810},{t:16,top:5217256,hor:13166335,fog:13033714,sun:16773328,sunI:2.4,amb:.75,hemiG:8030810},{t:18.3,top:5926840,hor:16751210,fog:14916224,sun:16751194,sunI:1.2,amb:.55,hemiG:6965824},{t:19.6,top:1909848,hor:5917306,fog:3815520,sun:7372992,sunI:0,amb:.38,hemiG:2435648},{t:24,top:725040,hor:1844560,fog:1317948,sun:4872858,sunI:0,amb:.32,hemiG:1712176}],r_=a=>new St(a);for(const a of Jn)for(const t of["top","hor","fog","sun","hemiG"])a[t]=r_(a[t]);function o_(a){let t=Jn[0],e=Jn[1];for(let n=0;n<Jn.length-1;n++)if(a>=Jn[n].t&&a<=Jn[n+1].t){t=Jn[n],e=Jn[n+1];break}const i=(a-t.t)/Math.max(1e-6,e.t-t.t);return{a:t,b:e,f:i}}class l_{constructor(t,e){this.scene=t,this.renderer=e,this.uniforms={top:{value:new St},hor:{value:new St},sunDir:{value:new I(0,1,0)},sunCol:{value:new St},night:{value:0},time:{value:0},cover:{value:0}};const i=new be({uniforms:this.uniforms,side:Si,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }",fragmentShader:`uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform vec3 sunCol; uniform float night; uniform float time; uniform float cover;
        varying vec3 vDir;
        float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
        float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
          return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
        float fbm(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++){ s += a * vn(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; } return s; }
        void main(){
          vec3 d = normalize(vDir);
          float h = clamp(d.y, -0.2, 1.0);
          vec3 c = mix(hor, top, pow(max(h,0.0), 0.55));
          if (h < 0.0) c = hor;
          float s = max(dot(d, sunDir), 0.0);
          float day = 1.0 - night;
          c += sunCol * (pow(s, 900.0) * 6.0 + pow(s, 64.0) * 0.35 + pow(s, 8.0) * 0.18) * day;
          vec3 md = -sunDir;
          float m = max(dot(d, md), 0.0);
          c += vec3(0.85,0.9,1.0) * (smoothstep(0.9993, 0.9996, m) * 1.6 + pow(m, 40.0) * 0.12) * night;
          // Cloud layer: flat plane projection, two drifting fbm layers.
          if (d.y > 0.0) {
            vec2 uv = d.xz / (d.y + 0.12) * 1.6;
            vec2 wind = vec2(time * 0.012, time * 0.006);
            float n = fbm(uv + wind) * 0.75 + fbm(uv * 2.7 - wind * 1.7) * 0.35;
            float cov = mix(0.62, 0.32, cover);
            float dens = smoothstep(cov, cov + 0.28, n);
            float thick = smoothstep(cov, cov + 0.55, n);
            float fade = smoothstep(0.0, 0.18, d.y);
            float toward = pow(s, 6.0);
            vec3 lit = mix(vec3(1.0), sunCol, 0.45) * (0.85 + toward * 0.6);
            vec3 shade = mix(hor, top, 0.35) * 0.75;
            vec3 cc = mix(lit, shade, thick * 0.75);
            cc += sunCol * pow(s, 12.0) * (1.0 - thick) * 1.2 * day;   // silver lining
            cc = mix(cc, vec3(0.13, 0.16, 0.26) + hor * 0.3, night * 0.85);
            cc = mix(cc, vec3(0.55, 0.58, 0.62), cover * 0.55 * day);
            c = mix(c, cc, dens * fade * 0.92);
          }
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});this.dome=new At(new qe(900,48,24),i),this.dome.frustumCulled=!1,this.dome.renderOrder=-10,t.add(this.dome);const n=gi(42),s=[];for(let l=0;l<1600;l++){const h=n()*2-1,c=n()*Math.PI*2,u=Math.abs(h)*.95+.05,d=Math.sqrt(1-u*u);s.push(Math.cos(c)*d*850,u*850,Math.sin(c)*d*850)}const r=new xe;r.setAttribute("position",new ne(s,3)),this.starMat=new hh({color:16777215,size:2.2,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1}),this.stars=new zo(r,this.starMat),this.stars.frustumCulled=!1,t.add(this.stars),this.sun=new xm(16777215,2),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(4096,4096);const o=this.sun.shadow.camera;o.left=-70,o.right=70,o.top=70,o.bottom=-70,o.near=1,o.far=400,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.35,this.sun.shadow.radius=3,this.sun.shadow.blurSamples=12,t.add(this.sun),t.add(this.sun.target),this.hemi=new fm(12573951,8030810,.7),t.add(this.hemi),t.fog=new ah(12573936,60,520),this.fogNear=60,this.fogFar=520,this.night=0,this.rain=0,this.rainTarget=0,this.extraFog=0,this._buildRain()}_buildRain(){const e=new Float32Array(15e3);this.rainSeeds=new Float32Array(2500*3);const i=gi(7);for(let s=0;s<2500;s++)this.rainSeeds[s*3]=i()*60-30,this.rainSeeds[s*3+1]=i()*30,this.rainSeeds[s*3+2]=i()*60-30;const n=new xe;n.setAttribute("position",new ge(e,3)),this.rainLines=new T0(n,new ch({color:11191517,transparent:!0,opacity:0,depthWrite:!1})),this.rainLines.frustumCulled=!1,this.scene.add(this.rainLines)}update(t,e,i,n,s){const{a:r,b:o,f:l}=o_(e),h=this.uniforms;h.top.value.copy(r.top).lerp(o.top,l),h.hor.value.copy(r.hor).lerp(o.hor,l);const c=r.fog.clone().lerp(o.fog,l),u=r.sun.clone().lerp(o.sun,l);let d=bi(r.sunI,o.sunI,l),p=bi(r.amb,o.amb,l);const g=(e-6)/12*Math.PI,y=new I(Math.cos(g),Math.sin(g),-.35).normalize();this.night=oe(18.8,20,e)+oe(6,5,e),this.night=Math.min(1,this.night),h.sunDir.value.copy(y),h.sunCol.value.copy(u),h.night.value=this.night,this.rain+=(this.rainTarget-this.rain)*Math.min(1,t*.3);const m=new St(9082531);h.top.value.lerp(m,this.rain*.6),h.hor.value.lerp(m,this.rain*.5),c.lerp(m.clone().multiplyScalar(bi(1,.35,this.night)),this.rain*.6),d*=1-this.rain*.65;const f=this.night>.5?y.clone().negate():y.clone();f.y<.15&&(f.y=.15),f.normalize();const x=this.night*.55;this.sun.intensity=Math.max(d,x),this.sunIntensity=d,h.time.value=s,h.cover.value=this.rain,this.sun.color.copy(this.night>.5?new St(10466559):u),this.sun.position.copy(i).addScaledVector(f,200),this.sun.target.position.copy(i),this.hemi.intensity=p,this.hemi.color.copy(h.top.value).lerp(new St(16777215),.35),this.hemi.groundColor.copy(r.hemiG).lerp(o.hemiG,l),this.scene.fog.color.copy(c),h.hor.value.lerp(c,.85);const b=bi(this.fogNear,10,this.extraFog)*(1-this.rain*.4),_=bi(this.fogFar,70,this.extraFog)*(1-this.rain*.45);this.scene.fog.near=b,this.scene.fog.far=_,this.dome.position.copy(n),this.stars.position.copy(n),this.stars.rotation.y=s*.005,this.starMat.opacity=this.night*(1-this.rain);const S=this.rain;if(this.rainLines.material.opacity=S*.55,this.rainLines.visible=S>.02,this.rainLines.visible){const T=this.rainLines.geometry.attributes.position.array,A=this.rainSeeds,M=A.length/3;for(let E=0;E<M;E++){const R=((A[E*3+1]-s*28)%30+30)%30,D=n.x+A[E*3],z=n.z+A[E*3+2],B=n.y-10+R;T[E*6]=D,T[E*6+1]=B,T[E*6+2]=z,T[E*6+3]=D+.08,T[E*6+4]=B+.9,T[E*6+5]=z}this.rainLines.geometry.attributes.position.needsUpdate=!0}}}const Bi=12;class To{constructor(){this.grid=new Map,this.dynamic=new Set,this._seen=new Set,this._out=[]}_key(t,e){return t*100003+e}_insert(t){const e=t.bound,i=Math.floor((t.x-e)/Bi),n=Math.floor((t.x+e)/Bi),s=Math.floor((t.z-e)/Bi),r=Math.floor((t.z+e)/Bi);for(let o=i;o<=n;o++)for(let l=s;l<=r;l++){const h=this._key(o,l);let c=this.grid.get(h);c||this.grid.set(h,c=[]),c.push(t)}}addCylinder(t,e,i,n,s,r={}){const o={type:"cyl",x:t,z:e,r:i,y0:n,y1:s,bound:i,walkable:!!r.walkable,tag:r.tag,enabled:!0};return r.dynamic?this.dynamic.add(o):this._insert(o),o}addBox(t,e,i,n,s,r,o=0,l={}){const h={type:"box",x:t,z:e,hx:i,hz:n,y0:s,y1:r,yaw:o,cos:Math.cos(o),sin:Math.sin(o),bound:Math.hypot(i,n),walkable:l.walkable!==!1,tag:l.tag,enabled:!0};return l.dynamic?this.dynamic.add(h):this._insert(h),h}setYaw(t,e){t.yaw=e,t.cos=Math.cos(e),t.sin=Math.sin(e)}remove(t){t.enabled=!1,this.dynamic.delete(t)}removeStatic(t){t.enabled=!1;const e=t.bound,i=Math.floor((t.x-e)/Bi),n=Math.floor((t.x+e)/Bi),s=Math.floor((t.z-e)/Bi),r=Math.floor((t.z+e)/Bi);for(let o=i;o<=n;o++)for(let l=s;l<=r;l++){const h=this._key(o,l),c=this.grid.get(h);if(!c)continue;const u=c.indexOf(t);u>=0&&c.splice(u,1),c.length||this.grid.delete(h)}}query(t,e,i){const n=this._out;n.length=0;const s=this._seen;s.clear();const r=Math.floor((t-i)/Bi),o=Math.floor((t+i)/Bi),l=Math.floor((e-i)/Bi),h=Math.floor((e+i)/Bi);for(let c=r;c<=o;c++)for(let u=l;u<=h;u++){const d=this.grid.get(this._key(c,u));if(d)for(const p of d)!p.enabled||s.has(p)||(s.add(p),Math.abs(p.x-t)<p.bound+i&&Math.abs(p.z-e)<p.bound+i&&n.push(p))}for(const c of this.dynamic)c.enabled&&Math.abs(c.x-t)<c.bound+i&&Math.abs(c.z-e)<c.bound+i&&n.push(c);return n}static local(t,e,i){const n=e-t.x,s=i-t.z;return[n*t.cos-s*t.sin,n*t.sin+s*t.cos]}supportHeight(t,e,i,n){let s=-1/0;for(const r of this.query(t,e,i)){if(!r.walkable||r.y1>n)continue;let o;if(r.type==="cyl")o=Math.hypot(t-r.x,e-r.z)<r.r+i*.5;else{const[l,h]=To.local(r,t,e);o=Math.abs(l)<r.hx+i*.5&&Math.abs(h)<r.hz+i*.5}o&&r.y1>s&&(s=r.y1)}return s}resolve(t,e,i){let n=!1;for(const s of this.query(t.x,t.z,e))if(!(t.y>=s.y1-.05||t.y+i<=s.y0))if(s.type==="cyl"){const r=t.x-s.x,o=t.z-s.z,l=Math.hypot(r,o),h=s.r+e;if(l<h){const c=l>1e-5?r/l:1,u=l>1e-5?o/l:0;t.x=s.x+c*h,t.z=s.z+u*h,n=!0}}else{const[r,o]=To.local(s,t.x,t.z),l=Math.max(-s.hx,Math.min(s.hx,r)),h=Math.max(-s.hz,Math.min(s.hz,o));let c=r-l,u=o-h,d=Math.hypot(c,u),p,g;if(d<1e-5){const y=s.hx-Math.abs(r),m=s.hz-Math.abs(o);y<m?(p=Math.sign(r)||1,g=0,d=-y):(p=0,g=Math.sign(o)||1,d=-m)}else p=c/d,g=u/d;if(d<e){const y=e-d,m=r+p*y,f=o+g*y;t.x=s.x+m*s.cos+f*s.sin,t.z=s.z-m*s.sin+f*s.cos,n=!0}}return n}}const{Cyl:me,Cone:qr,Ico:Yr,Dode:Pl,Box:ee,Sph:yd}=gn;function dn(a,t,e=2){let i=vt(a,t);for(let n=0;n<6;n++)i=Math.min(i,vt(a+Math.cos(n)*e,t+Math.sin(n)*e));return i}function Kr(a,t,e,i,n=0){return a.position.set(t,e,i),a.rotation.y=n,a.castShadow=!0,a.receiveShadow=!0,a}class c_{constructor(t,e,i){this.scene=t,this.col=e,this.excl=i,this.animated=[]}add(t,e,i,n,s=0,r=Ke){const o=Kr(new At(t,r),e,i,n,s);return this.scene.add(o),o}exclude(t,e,i){this.excl.push({x:t,z:e,r:i})}house(t,e,i,n={}){const s=n.w||6,r=n.d||5,o=n.wallH||3.2,l=n.wall||15983555,h=n.roof||13129021,c=dn(t,e,Math.max(s,r)/2),u=[P(ee(s+.4,.5,r+.4),10195850,{y:.25}),P(ee(s,o,r),l,{y:.5+o/2}),P(me(1e-4,Math.hypot(s,r)*.62,2.4,4),h,{y:.5+o+1.2,ry:Math.PI/4,sz:r/s}),P(ee(1.1,1.9,.12),8014634,{y:1.45,z:r/2+.05}),P(ee(.9,.9,.1),10474480,{x:-s/2+1.2,y:2.2,z:r/2+.05}),P(ee(.9,.9,.1),10474480,{x:s/2-1.2,y:2.2,z:r/2+.05}),P(ee(.6,1.6,.6),9076596,{x:s/4,y:.5+o+1.6,z:-r/6})];n.flowerBox&&u.push(P(ee(1.1,.25,.3),8014634,{x:-s/2+1.2,y:1.65,z:r/2+.2}),P(ee(1,.2,.2),15825574,{x:-s/2+1.2,y:1.85,z:r/2+.2}));const d=this.add(Pt(u),t,c,e,i);return this.col.addBox(t,e,s/2+.1,r/2+.1,c,c+.5+o+2.4,i,{walkable:!1}),this.exclude(t,e,Math.max(s,r)*.8+1),d}windmill(t,e){const i=dn(t,e,3.4),n=[P(me(3.4,3.4,5,10),14272419,{y:2.5}),P(me(3.6,3.6,.3,10),8017206,{y:5}),P(me(1.6,2.1,7,8),15787730,{y:8.5}),P(qr(2,2.4,8),10963509,{y:13.2}),P(ee(1.1,1.9,.2),8014634,{y:1,z:3.38})];for(let h=0;h<10;h++){const c=h/10*Math.PI*2;n.push(P(me(.06,.06,.9,4),8017206,{x:Math.cos(c)*3.5,y:5.6,z:Math.sin(c)*3.5}))}this.add(Pt(n),t,i,e);const s=new jt,r=[P(me(.35,.35,.8,8),8017206,{rx:Math.PI/2})];for(let h=0;h<4;h++){const c=h/4*Math.PI*2;r.push(P(ee(.25,5.2,.1),8017206,{x:Math.cos(c)*2.6,y:Math.sin(c)*2.6,rz:c-Math.PI/2})),r.push(P(ee(1.1,4,.06),16249315,{x:Math.cos(c)*3+Math.cos(c+Math.PI/2)*.6,y:Math.sin(c)*3+Math.sin(c+Math.PI/2)*.6,z:.08,rz:c-Math.PI/2}))}const o=new At(Pt(r),Ke);o.castShadow=!0,s.add(o),s.position.set(t,i+11,e+2.4),this.scene.add(s),this.animated.push(h=>{o.rotation.z+=h*.6}),this.col.addCylinder(t,e,3.5,i,i+5.15,{walkable:!0}),this.col.addCylinder(t,e,2.1,i+5.15,i+14,{});const l=[[5.4,0,1.1],[6.6,1.3,2.2],[6.2,3,3.3],[4.8,4.4,4.3]];for(const[h,c,u]of l)this.crate(t+h,e+c,i,u);return this.exclude(t,e,9),{x:t,y:i,z:e,top:i+5.15}}crate(t,e,i,n,s=1.2){const r=n-i,o=Pt([P(ee(s,r,s),11896655,{y:r/2}),P(ee(s+.04,.12,s+.04),9069112,{y:r-.06}),P(ee(s+.04,.12,s+.04),9069112,{y:.06})]);this.add(o,t,i,e),this.col.addBox(t,e,s/2,s/2,i,n,0,{walkable:!0})}stall(t,e,i){const n=dn(t,e,2.5),s=[P(ee(3.6,1,1.4),11039039,{y:.5})];for(const[r,o]of[[-1.7,-.6],[1.7,-.6],[-1.7,1.2],[1.7,1.2]])s.push(P(me(.08,.08,2.8,5),8017206,{x:r,y:1.4,z:o}));for(let r=0;r<6;r++)s.push(P(ee(.62,.08,2.4),r%2?16777215:4891615,{x:-1.55+r*.62,y:2.85,z:.3,rx:-.25}));s.push(P(Yr(.25),14697786,{x:-1,y:1.2,z:-.2}),P(Yr(.25),15905076,{x:-.4,y:1.2,z:-.3}),P(ee(.5,.4,.4),9069112,{x:.8,y:1.2})),this.add(Pt(s),t,n,e,i),this.col.addBox(t,e,1.9,.8,n,n+1,i,{walkable:!0}),this.exclude(t,e,4)}well(t,e){const i=dn(t,e,1.5),n=[P(me(1.3,1.4,1,10),10195850,{y:.5}),P(me(1.05,1.05,.05,10),4030118,{y:.85})];n.push(P(me(.08,.08,2.2,4),8017206,{x:-1.1,y:1.6}),P(me(.08,.08,2.2,4),8017206,{x:1.1,y:1.6})),n.push(P(me(1e-4,1.6,.8,4),13129021,{y:3,ry:Math.PI/4,sz:.6})),this.add(Pt(n),t,i,e),this.col.addCylinder(t,e,1.4,i,i+1,{walkable:!0}),this.exclude(t,e,3)}lampPost(t,e){const i=vt(t,e);this.add(Pt([P(me(.08,.1,2.6,5),3881787,{y:1.3}),P(ee(.4,.1,.4),3881787,{y:2.65})]),t,i,e);const n=new At(Pt([P(ee(.3,.35,.3),16770979,{y:2.45})]),os(16762970,.2));return Kr(n,t,i,e),this.scene.add(n),this.col.addCylinder(t,e,.15,i,i+2.7),n}fenceRing(t,e,i,n=0,s=.5){const r=Math.floor(Math.PI*2*i/2.2),o=[],l=[];for(let c=0;c<=r;c++){const u=c/r*Math.PI*2;let d=Math.abs((u-n+Math.PI*3)%(Math.PI*2)-Math.PI);l.push({a:u,skip:d<s})}const h=vt(t,e);for(let c=0;c<r;c++){const u=l[c],d=l[c+1];if(u.skip||d.skip)continue;const p=t+Math.cos(u.a)*i,g=e+Math.sin(u.a)*i,y=t+Math.cos(d.a)*i,m=e+Math.sin(d.a)*i,f=vt(p,g)-h,x=vt(y,m)-h,b=(p+y)/2-t,_=(g+m)/2-e,S=Math.hypot(y-p,m-g),T=-Math.atan2(m-g,y-p);o.push(P(ee(.15,1.1,.15),9069112,{x:p-t,y:f+.55,z:g-e})),o.push(P(ee(S,.1,.08),11039039,{x:b,y:(f+x)/2+.85,z:_,ry:T})),o.push(P(ee(S,.1,.08),11039039,{x:b,y:(f+x)/2+.45,z:_,ry:T})),this.col.addBox(t+b,e+_,S/2,.12,h+Math.min(f,x),h+Math.max(f,x)+1,T,{walkable:!1})}this.add(Pt(o),t,h,e)}campfire(t,e){const i=vt(t,e),n=[];for(let r=0;r<8;r++){const o=r/8*Math.PI*2;n.push(P(Pl(.28),9407365,{x:Math.cos(o)*.85,y:.12,z:Math.sin(o)*.85,jitter:.1,seed:r}))}for(let r=0;r<3;r++)n.push(P(me(.1,.12,1.2,5),7031338,{y:.2,ry:r/3*Math.PI,rz:Math.PI/2-.25}));n.push(P(me(.25,.28,1.8,6),8017206,{x:2,y:.25,rz:Math.PI/2,ry:.4})),this.add(Pt(n),t,i,e);const s=new At(Pt([P(qr(.45,1.1,5),16747050,{y:.6}),P(qr(.25,.8,5),16769126,{y:.55,x:.05})]),os(16742938,2.2));return Kr(s,t,i,e),s.castShadow=!1,s.visible=!1,this.scene.add(s),this.animated.push((r,o)=>{s.visible&&(s.scale.set(1+Math.sin(o*13+t)*.08,1+Math.sin(o*9.3+e)*.15,1+Math.cos(o*11+t)*.08),s.rotation.y+=r*2)}),this.exclude(t,e,3.5),{x:t,y:i,z:e,fire:s}}lighthouse(t,e){const i=dn(t,e,4),n=[P(me(4.6,5,1.2,12),10195850,{y:.6})];for(let l=0;l<6;l++)n.push(P(me(3.4-(l+1)*.15,3.4-l*.15,2.4,12),l%2?14238778:16249834,{y:1.2+l*2.4+1.2}));const s=1.2+6*2.4;n.push(P(me(3.3,3.3,.4,12),3881787,{y:s+.2}));for(let l=0;l<12;l++){const h=l/12*Math.PI*2;n.push(P(me(.05,.05,1,4),3881787,{x:Math.cos(h)*3.2,y:s+.9,z:Math.sin(h)*3.2}))}n.push(P(me(1.9,1.9,2.6,10),13625589,{y:s+1.7})),n.push(P(qr(2.3,2,10),14238778,{y:s+4})),n.push(P(yd(.35),15911244,{y:s+5.2})),n.push(P(ee(1.4,2.4,.3),5913122,{y:2.4,z:3.25})),this.add(Pt(n),t,i,e);const r=new At(Pt([P(Yr(1,1),16774064,{y:s+1.7})]),os(16769674,.15));Kr(r,t,i,e),r.castShadow=!1,this.scene.add(r);const o=new At(new Ui(.4,9,140,16,1,!0).translate(0,70,0).rotateZ(-Math.PI/2),new mi({color:16773560,transparent:!0,opacity:.18,depthWrite:!1,side:ai,blending:Ze}));return o.position.set(t,i+s+1.7,e),o.visible=!1,this.scene.add(o),this.animated.push(l=>{o.visible&&(o.rotation.y+=l*.5)}),this.col.addCylinder(t,e,4.8,i,i+1.2,{walkable:!0}),this.col.addCylinder(t,e,3.4,i+1.2,i+s+6),this.exclude(t,e,10),{x:t,y:i,z:e,lamp:r,beam:o,door:{x:t,z:e+4.4,y:i+1.2}}}observatory(t,e){const i=dn(t,e,5),n=[P(me(4.4,4.6,.6,12),10195850,{y:.3}),P(me(3.6,3.6,4.2,12),15262422,{y:2.7}),P(yd(3.8,12,6),5992360,{y:4.8,sy:.85}),P(ee(.9,4.2,.2),3095395,{y:6.2,z:2.4,rx:-.5}),P(me(.35,.45,4.2,8),13215050,{y:7.2,z:1.9,rx:-.9}),P(ee(1.2,2,.2),5913122,{y:1.6,z:3.55})];return this.add(Pt(n),t,i,e),this.col.addCylinder(t,e,3.8,i,i+8.5),this.exclude(t,e,14),{x:t,y:i,z:e}}ruins(t,e){const i=dn(t,e,8),n=gi(5),s=[P(ee(15.2,.4,15.2),12169892,{y:.2})];for(let r=0;r<8;r++){const o=r/8*Math.PI*2+.2,l=1.5+n()*4;s.push(P(me(.55,.65,l,8),13616820,{x:Math.cos(o)*10.5,y:l/2,z:Math.sin(o)*10.5})),this.col.addCylinder(t+Math.cos(o)*10.5,e+Math.sin(o)*10.5,.65,i,i+l,{walkable:!0}),n()>.5&&s.push(P(ee(1.6,.5,.8),13616820,{x:Math.cos(o)*12.3,y:.25,z:Math.sin(o)*12.3,ry:n()*3,rz:.2}))}return s.push(P(ee(2.4,1.2,2.4),10787980,{z:-10.5,y:.6})),this.add(Pt(s),t,i,e),this.col.addBox(t,e,7.6,7.6,i-2,i+.4,0,{walkable:!0}),this.col.addBox(t,e-10.5,1.2,1.2,i,i+1.2,0,{walkable:!0}),this.exclude(t,e,15),{x:t,y:i+.4,z:e,altar:{x:t,z:e-10.5,y:i+1.2}}}shipwreck(t,e,i){const n=vt(t,e),s=[];for(let c=0;c<7;c++){const u=c/6-.5,d=4.2*(1-Math.abs(u)*.9);s.push(P(ee(d,2.6,2.1),c%2?7031338:8017206,{z:u*13,y:1}))}s.push(P(ee(3.6,.2,11),10122832,{y:2.4})),s.push(P(me(.18,.24,9,6),7031338,{y:6.5,z:-1,rz:.15})),s.push(P(ee(.15,3.2,4),15327695,{y:7.5,z:-1,x:.6,rz:.15,ry:.2})),s.push(P(ee(2.6,1.2,3),8017206,{z:5,y:3}));const r=Pt(s),o=this.add(r,t,n-.6,e,i);o.rotation.z=.12,this.col.addBox(t,e,1.8,6.4,n-1,n+1.85,i,{walkable:!0});const l=t+Math.sin(i)*5,h=e+Math.cos(i)*5;return this.col.addBox(l,h,1.3,1.5,n-1,n+3,i,{walkable:!0}),this.exclude(t,e,9),{x:t,y:n+1.85,z:e,bow:{x:l,z:h,y:n+3}}}arch(t,e,i){const n=vt(t,e),s=Pt([P(new Pi(7,1.8,6,12,Math.PI),11821371,{y:0,jitter:.6,seed:3}),P(Pl(2.4),10900789,{x:-7,y:.5,jitter:.5,seed:4}),P(Pl(2.4),10900789,{x:7,y:.5,jitter:.5,seed:5})]);this.add(s,t,n,e,i);const r=Math.cos(i),o=Math.sin(i);return this.col.addCylinder(t+7*r,e-7*o,2.2,n-2,n+6),this.col.addCylinder(t-7*r,e+7*o,2.2,n-2,n+6),this.exclude(t,e,11),{x:t,y:n,z:e}}giantTree(t,e){const i=dn(t,e,3),n=[P(me(2.2,3.4,20,9),7031344,{y:10,jitter:.3,seed:11})];for(let h=0;h<6;h++){const c=h/6*Math.PI*2;n.push(P(me(.3,.9,5,5),7031344,{x:Math.cos(c)*3.2,y:.6,z:Math.sin(c)*3.2,rx:Math.sin(c)*1.2,rz:-Math.cos(c)*1.2}))}const s=gi(17);for(let h=0;h<9;h++){const c=s()*Math.PI*2,u=3+s()*6;n.push(P(Yr(4+s()*2.5,0),new St(4160826).offsetHSL(0,0,(s()-.5)*.08),{x:Math.cos(c)*u,y:21+s()*4,z:Math.sin(c)*u,jitter:1.2,seed:20+h}))}this.add(Pt(n),t,i,e),this.col.addCylinder(t,e,3,i-1,i+19.5);const r=[],o=15;for(let h=0;h<o;h++){const c=h*.75,u=1+h*1.15,d=3.9,p=t+Math.cos(c)*d,g=e+Math.sin(c)*d;r.push(P(me(1.25,1,.35,8),h%3===0?14723162:14260810,{x:Math.cos(c)*d,y:u,z:Math.sin(c)*d,sz:.85})),this.col.addCylinder(p,g,1.2,i+u-.35,i+u+.17,{walkable:!0})}const l=1+o*1.15+.6;return r.push(P(me(4.2,3.6,.6,10),8017206,{y:l})),this.col.addCylinder(t,e,4.2,i+l-.6,i+l+.3,{walkable:!0}),this.add(Pt(r),t,i,e),this.exclude(t,e,12),{x:t,y:i,z:e,top:i+l+.3}}dock(t,e,i,n=18){const r=[];for(let u=0;u<n/1.2;u++)r.push(P(ee(3,.18,1.1),u%2?11039039:10119738,{z:u*1.2,y:0}));for(let u=0;u<n/3;u++)for(const d of[-1.4,1.4])r.push(P(me(.15,.15,6,5),7031338,{x:d,z:u*3,y:-2.9}));const o=Pt(r);this.add(o,t,1.6,e,i);const l=Math.cos(i),h=Math.sin(i),c=n/2-.6;return this.col.addBox(t+h*c,e+l*c,1.5,n/2,1.6-6,1.6+.09,i,{walkable:!0}),{x:t,z:e,y:1.6+.09,end:{x:t+h*(n-1),z:e+l*(n-1)}}}flag(t,e,i=15289916){const n=vt(t,e),s=Pt([P(me(.06,.08,5,5),14540253,{y:2.5})]);this.add(s,t,n,e);const r=new At(Pt([P(ee(1.6,1,.04),i,{x:.8})]),Ke);r.position.set(t,n+4.4,e),this.scene.add(r),this.animated.push((o,l)=>{r.rotation.y=Math.sin(l*2.1+t)*.35}),this.col.addCylinder(t,e,.1,n,n+5)}bench(t,e,i){const n=vt(t,e);this.add(Pt([P(ee(2,.12,.6),11039039,{y:.5}),P(ee(2,.5,.1),11039039,{y:.85,z:-.28}),P(ee(.1,.5,.5),5913122,{x:-.85,y:.25}),P(ee(.1,.5,.5),5913122,{x:.85,y:.25})]),t,n,e,i),this.col.addBox(t,e,1,.3,n,n+.56,i,{walkable:!0})}signpost(t,e,i){const n=vt(t,e);this.add(Pt([P(me(.08,.1,2.2,5),8017206,{y:1.1}),P(ee(1.3,.35,.08),13214315,{y:1.85,x:.4}),P(ee(1.1,.35,.08),13214315,{y:1.4,x:-.35,ry:.4})]),t,n,e,i),this.col.addCylinder(t,e,.12,n,n+2.2)}pillar(t,e,i,n=1.3,s=13616820){const r=dn(t,e,n);return this.add(Pt([P(me(n,n*1.1,i,8),s,{y:i/2,jitter:.08,seed:Math.floor(t*7+e)})]),t,r,e),this.col.addCylinder(t,e,n,r-1,r+i,{walkable:!0}),this.exclude(t,e,n+1),r+i}plank(t,e,i,n,s=4,r=1.4){this.add(Pt([P(ee(r,.25,s),11039039,{}),P(ee(r+.1,.1,.2),8017206,{y:.1,z:s/2-.2}),P(ee(r+.1,.1,.2),8017206,{y:.1,z:-s/2+.2})]),t,e,i,n),this.col.addBox(t,i,r/2,s/2,e-.4,e+.125,n,{walkable:!0})}}const _d=150,h_=on(31337),u_=on(5151);let Md=null;function Xf(){return Md||(Md=d_())}function d_(){return{oak:{sway:!0,variants:[Tl(1),Tl(2),Tl(3,8239183)],col:.45,shadow:!0,codex:"oak"},pine:{sway:!0,variants:[$s(1),$s(2,3831110)],col:.35,shadow:!0,codex:"pine"},darkpine:{sway:!0,variants:[$s(3,2907717,!1,1.5),$s(4,2774336,!1,1.35)],col:.4,shadow:!0,codex:"darkpine"},snowpine:{sway:!0,variants:[$s(5,3497802,!0,1.1),$s(6,3827280,!0,.9)],col:.35,shadow:!0,codex:"snowpine"},palm:{sway:!0,variants:[ld(1),ld(2)],col:.3,shadow:!0,codex:"palm"},cactus:{variants:[Al(1),Al(2),Al(3)],col:.45,shadow:!0,codex:"cactus"},deadtree:{variants:[cd(1),cd(2)],col:.25,shadow:!0},bush:{sway:!0,variants:[hd(1),hd(2,5214014,!0)],shadow:!0},rock:{variants:[Ra(1),Ra(2),Ra(3,9078142,.6)],col:.8,shadow:!0},redrock:{variants:[Ra(4,11821371),Ra(5,10900789,.7)],col:.8,shadow:!0},grass:{sway:!0,variants:[ud(8372047),ud(6266437)],shadow:!1},flowers:{sway:!0,variants:[Vr(16242506),Vr(15825574),Vr(10139903),Vr(16777215)],shadow:!1,codex:"flower"},sunflower:{sway:!0,variants:[q1()],shadow:!1,codex:"sunflower"},mushroom:{variants:[dd(),dd(13073710)],shadow:!1,codex:"mushroom"},reeds:{sway:!0,variants:[Y1()],shadow:!1,codex:"reeds"},crystal:{variants:[fd(1),fd(2,9425919)],col:.5,shadow:!0,glow:10120191,codex:"crystal"},coral:{variants:[pd(1),pd(2)],shadow:!1,codex:"coral"}}}function f_(a,t,e,i){const n=Xf(),s=new Map,r={x:0,y:1,z:0},o=(y,m,f=0)=>{for(const x of e)if(Math.hypot(y-x.x,m-x.z)<x.r+f)return!0;return!1},l=(y,m,f,x,b,_=0)=>{const S=n[y],T=Math.floor(Ie(b,7)*S.variants.length),A=Math.floor((m+$t)/_d),M=Math.floor((f+$t)/_d),E=`${y}|${T}|${A}|${M}`;let R=s.get(E);R||s.set(E,R={type:y,v:T,items:[]});const D=vt(m,f)+_;R.items.push({x:m,y:D,z:f,s:x,r:Ie(b,13)*Math.PI*2,tint:(Ie(b,17)-.5)*.12}),S.col&&t.addCylinder(m,f,S.col*x,D-.5,D+3*x),S.codex&&i&&Ie(b,23)<.08&&i.push({id:S.codex,x:m,y:D+1.5*x,z:f})},h=3.2;let c=0;for(let y=-$t+4;y<$t-4;y+=h)for(let m=-$t+4;m<$t-4;m+=h){c++;const f=m+(Ie(c,1)-.5)*h*.9,x=y+(Ie(c,2)-.5)*h*.9;if(Sn(f,x)>=.6)continue;const b=vt(f,x),_=pi(f,x),S=Ie(c,3),T=Ie(c,4);if(b<_-.3){b>_-6&&b<_-1.2&&_===0&&S<.02&&l("coral",f,x,.8+T*.8,c);continue}as(f,x,r);const A=On(f,x),M=b<_+1.6,E=r.y<.8;if(o(f,x,1.5))continue;const R=h_(f*.02,x*.02),D=u_(f*.05,x*.05);if(M){_>0&&S<.12&&b<_+.8?l("reeds",f,x,.9+T*.5,c):A.coast+A.meadow>.5&&S<.02&&b>_+.4&&vh(f,x)>.2?l("palm",f,x,.9+T*.4,c):S>.985&&l("rock",f,x,.4+T*.8,c);continue}if(E){S<.03&&l(A.canyon>.4?"redrock":"rock",f,x,.6+T*1.2,c,-.2);continue}const z=b>47,B=A.forest*(.16+Math.max(0,R)*.18),N=A.meadow*Math.max(0,R-.25)*.12,H=A.lake*(.03+Math.max(0,D)*.06),G=A.mountain*(.02+Math.max(0,R)*.06),W=A.coast*.012,it=A.canyon*.012;let F=S;if(F<B){const K=Math.hypot(f-Fi.x,x-Fi.z)<Fi.r+10;l(K||T<.55?"darkpine":"oak",f,x,.9+T*.6,c);continue}if(F-=B,F<N){l(T<.8?"oak":"pine",f,x,.8+T*.5,c);continue}if(F-=N,F<H){l("pine",f,x,.8+T*.5,c);continue}if(F-=H,F<G){l(z?"snowpine":"pine",f,x,.8+T*.5,c);continue}if(F-=G,F<W){l("palm",f,x,.9+T*.4,c);continue}if(F-=W,F<it){l(T<.7?"cactus":"deadtree",f,x,.8+T*.5,c);continue}if(F-=it,F<.012){l(A.canyon>.5?"redrock":"rock",f,x,.3+T*.7,c,-.1);continue}if(F-=.012,F<.03*(A.meadow+A.forest+A.lake)&&!z){l("bush",f,x,.7+T*.6,c);continue}if(F-=.03,A.forest>.4&&F<.025){l("mushroom",f,x,.8+T*.8,c);continue}if(A.lake>.5&&F<.012){l("crystal",f,x,.6+T*.8,c);continue}if(A.meadow>.5&&D>.35&&F<.25){l(T<.15?"sunflower":"flowers",f,x,.9+T*.4,c);continue}!z&&A.canyon<.5&&F<.5*(1-A.canyon)&&l("grass",f,x,.8+T*.7,c)}const u=new ze,d=new St,p={},g=[];for(const y of s.values()){const m=n[y.type];let f=m.sway?X1:Ke;m.glow&&(f=p[y.type]||(p[y.type]=os(m.glow,1.6)));const x=new oh(m.variants[y.v],f,y.items.length);y.items.forEach((b,_)=>{u.position.set(b.x,b.y,b.z),u.rotation.set(0,b.r,0),u.scale.setScalar(b.s),u.updateMatrix(),x.setMatrixAt(_,u.matrix),d.setRGB(1+b.tint,1+b.tint,1+b.tint),x.setColorAt(_,d)}),x.castShadow=m.shadow,x.receiveShadow=!0,x.computeBoundingSphere(),x.userData.kind=y.type,a.add(x),g.push(x)}return{meshes:g,lib:n}}const bd=bn/is,p_=(a,t)=>a>=0&&t>=0&&a<bd&&t<bd,Zn=3.2,m_=on(4711),g_=Ff(ma(new Se({vertexColors:!0,roughness:.88,metalness:0}),15794128,.2),"attr"),x_=Ke,v_=os(10120191,1.6);function y_(a,t,e,i,n,s,r,o){if(e<.15)return null;if(i<.8)return s<.04?[n.canyon>.4?"redrock":"rock",.6+r*1.3]:null;if(e<1.1)return n.meadow+n.crystal>.4&&s<.03?["palm",.9+r*.4]:n.crystal>.5&&s>.95?["crystal",.5+r*.6]:s>.985?["rock",.4+r*.6]:null;let l=s;const h=[["forest",n.forest*(.14+Math.max(0,o)*.22),()=>r<.45?"darkpine":r<.8?"pine":"oak",.9+r*.6],["meadow",n.meadow*Math.max(0,o-.15)*.14,()=>r<.85?"oak":"pine",.85+r*.5],["snow",n.snow*(.03+Math.max(0,o)*.08),()=>"snowpine",.8+r*.6],["canyon",n.canyon*.02,()=>r<.7?"cactus":"deadtree",.8+r*.5],["crystal",n.crystal*.035,()=>r<.6?"crystal":"palm",.6+r*.8]];for(const[,c,u,d]of h){if(l<c)return[u(),d];l-=c}return l<.012?[n.canyon>.5?"redrock":"rock",.3+r*.8]:(l-=.012,l<.035*(n.meadow+n.forest+n.crystal)?["bush",.7+r*.6]:(l-=.035,n.forest>.4&&l<.02?["mushroom",.8+r*.8]:n.meadow>.4&&o>.25&&l<.12?[r<.15?"sunflower":"flowers",.9+r*.4]:null))}const Ll=new ue,Sd=new kn,__=new I,M_=new I,b_=new I(0,1,0),wd=new Qt;function S_(a,t,e){let i=0;for(const c of a)i+=t[c.type].variants[c.v].attributes.position.count;if(!i)return null;const n=new Float32Array(i*3),s=new Float32Array(i*3),r=new Float32Array(i*3),o=e?new Float32Array(i):null;let l=0;for(const c of a){const u=t[c.type],d=u.variants[c.v],p=d.attributes.position.array,g=d.attributes.normal.array,y=d.attributes.color.array,m=d.attributes.position.count;Sd.setFromAxisAngle(b_,c.r),Ll.compose(__.set(c.x,c.y,c.z),Sd,M_.setScalar(c.s)),wd.getNormalMatrix(Ll);const f=Ll.elements,x=wd.elements,b=1+c.tint;for(let _=0;_<m;_++){const S=p[_*3],T=p[_*3+1],A=p[_*3+2];n[l*3]=f[0]*S+f[4]*T+f[8]*A+f[12],n[l*3+1]=f[1]*S+f[5]*T+f[9]*A+f[13],n[l*3+2]=f[2]*S+f[6]*T+f[10]*A+f[14];const M=g[_*3],E=g[_*3+1],R=g[_*3+2];s[l*3]=x[0]*M+x[3]*E+x[6]*R,s[l*3+1]=x[1]*M+x[4]*E+x[7]*R,s[l*3+2]=x[2]*M+x[5]*E+x[8]*R,r[l*3]=y[_*3]*b,r[l*3+1]=y[_*3+1]*b,r[l*3+2]=y[_*3+2]*b,o&&(o[l]=u.sway?Math.max(0,T-.25):0),l++}}const h=new xe;return h.setAttribute("position",new ge(n,3)),h.setAttribute("normal",new ge(s,3)),h.setAttribute("color",new ge(r,3)),o&&h.setAttribute("aH",new ge(o,1)),h.computeBoundingSphere(),h}class w_{constructor(t,e){this.scene=t,this.col=e,this.chunks=new Map,this.radius=6,this.vegRadius=3,this.onEnter=null,this.onLeave=null,this.group=new jt,t.add(this.group),this.lib=Xf()}setQuality(t){this.radius={low:4,medium:5,high:6,ultra:7}[t]??6,this.vegRadius={low:2,medium:3,high:3,ultra:4}[t]??3}_coreHasFar(t,e){let i=0;for(const[n,s]of[[0,0],[1,0],[0,1],[1,1]]){const r=-$t+(t+n)*fi,o=-$t+(e+s)*fi;i=Math.max(i,Sn(r,o))}return i>.6}chunkAt(t,e){return[Math.floor((t+$t)/fi),Math.floor((e+$t)/fi)]}update(t,e,i=5,n=!1){O1();const[s,r]=this.chunkAt(t,e),o=this.radius,l=[];for(let c=-o;c<=o;c++)for(let u=-o;u<=o;u++){const d=s+u,p=r+c,g=p_(d,p);if(g&&!this._coreHasFar(d,p))continue;const y=-$t+(d+.5)*fi,m=-$t+(p+.5)*fi,f=Math.hypot(y-t,m-e)/fi;if(f>o+.5)continue;const x=g?0:f<2.2?1:f<4.2?2:3,b=f<this.vegRadius+.5,_=d*65536+p,S=this.chunks.get(_);!S||S.lod!==x||S.wantVeg!==b?l.push({key:_,ci:d,cj:p,lod:x,veg:b,d:f,c:S}):S.seen=!0}l.sort((c,u)=>c.d-u.d);const h=performance.now();for(const c of l){if(!n&&performance.now()-h>i&&c!==l[0])break;this._build(c)}for(const[c,u]of this.chunks){const d=-$t+(u.ci+.5)*fi,p=-$t+(u.cj+.5)*fi;Math.hypot(d-t,p-e)/fi>o+1.5&&this._unload(c,u)}return l.length}_build(t){let e=t.c;e||(e={ci:t.ci,cj:t.cj,lod:0,wantVeg:!1,terrain:null,veg:[],cols:[],entered:!1,data:{}},this.chunks.set(t.key,e)),e.lod!==t.lod&&t.lod>0&&(e.terrain&&(this.group.remove(e.terrain),e.terrain.geometry.dispose()),e.terrain=Wf(t.ci,t.cj,t.lod),e.terrain.castShadow=t.lod===1,this.group.add(e.terrain),e.lod=t.lod),t.veg&&!e.wantVeg?this._buildVeg(e):!t.veg&&e.wantVeg&&this._dropVeg(e),e.wantVeg=t.veg}_buildVeg(t){var g;const e=this.lib,i=-$t+t.ci*fi,n=-$t+t.cj*fi,s=[],r=[],o=[],l={x:0,y:1,z:0},h={},c=[],u=Math.ceil(i/Zn),d=Math.ceil(n/Zn);for(let y=d;y*Zn<n+fi;y++)for(let m=u;m*Zn<i+fi;m++){const f=m*Zn+(Ie(m,y,1)-.5)*Zn*.9,x=y*Zn+(Ie(m,y,2)-.5)*Zn*.9;if(Sn(f,x)<.6)continue;const b=vt(f,x);if(b<pi(f,x)+.15)continue;as(f,x,l),pa(f,x,h);const _=Ie(m,y,3),S=Ie(m,y,4),T=y_(f,x,b,l.y,h,_,S,m_(f*.02,x*.02));if(!T){l.y>.85&&b>1&&_>.93&&c.push({x:f,y:b,z:x,w:{...h}});continue}const[A,M]=T,E=e[A],R={type:A,v:Math.floor(Ie(m,y,7)*E.variants.length),x:f,y:b-(A.includes("rock")?.2:0),z:x,s:M,r:Ie(m,y,13)*Math.PI*2,tint:(Ie(m,y,17)-.5)*.12};(E.glow?o:E.sway?s:r).push(R),E.col&&t.cols.push(this.col.addCylinder(f,x,E.col*M,b-.5,b+3*M))}const p=(y,m,f)=>{const x=S_(y,e,f);if(!x)return;const b=new At(x,m);b.castShadow=!0,b.receiveShadow=!0,this.group.add(b),t.veg.push(b)};p(s,g_,!0),p(r,x_,!1),p(o,v_,!1),t.data.spots=c,t.data.rng=gi(t.ci*73856093^t.cj*19349663),t.entered||(t.entered=!0,(g=this.onEnter)==null||g.call(this,t))}_dropVeg(t){for(const e of t.veg)this.group.remove(e),e.geometry.dispose();t.veg.length=0;for(const e of t.cols)this.col.removeStatic(e);t.cols.length=0}_unload(t,e){var i;this._dropVeg(e),e.terrain&&(this.group.remove(e.terrain),e.terrain.geometry.dispose()),e.entered&&((i=this.onLeave)==null||i.call(this,e)),this.chunks.delete(t)}}const Ci=24;function E_(){const a=[.05,.042,.028,0],t=[0,.36,.7,1],e=[],i=[],n=[],s=[];for(let o=0;o<4;o++){const l=t[o]*t[o]*.18;o<3?e.push(-a[o],t[o],l,a[o],t[o],l):e.push(0,t[o],l);const h=.68+t[o]*.5,c=o<3?2:1;for(let u=0;u<c;u++)i.push(h,h,h),n.push(0,1,.25)}for(let o=0;o<2;o++){const l=o*2;s.push(l,l+1,l+3,l,l+3,l+2)}s.push(4,5,6);const r=new xe;return r.setAttribute("position",new ne(e,3)),r.setAttribute("color",new ne(i,3)),r.setAttribute("normal",new ne(n,3)),r.setIndex(s),r}const T_={};function A_(a,t,e,i){if(i<.8)return 0;const n=pi(a,t);if(e<n+.35)return 0;const s=oe(n+.35,n+1.8,e),r=Sn(a,t);let o=0,l=0;if(r<1){const h=On(a,t);o=h.meadow+h.forest*.75+h.lake*.9+h.coast*.45+h.mountain*.7*oe(42,30,e)+h.canyon*.06;const c=Math.hypot(a-Ge.x,t-Ge.z);o*=.08+.92*oe(Ge.r-10,Ge.r+6,c)}if(r>0){const h=pa(a,t,T_);l=h.meadow+h.forest*.75+h.crystal*.55+h.canyon*.08+h.snow*.7*oe(12,5,e)}return(o+(l-o)*r)*s}class C_{constructor(t,e){this.scene=t,this.col=e,this.geo=E_(),this.uPlayer={value:new I(0,-999,0)};const i=new Se({vertexColors:!0,roughness:.75,metalness:0,side:ai});i.onBeforeCompile=n=>{n.uniforms.uWindTime=rs.uTime,n.uniforms.uWindDir=rs.uDir,n.uniforms.uWindStr=rs.uStrength,n.uniforms.uPlayer=this.uPlayer,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uWindTime; uniform vec2 uWindDir; uniform float uWindStr; uniform vec3 uPlayer;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          {
            vec3 base = (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
            float hh = position.y;
            float ph = dot(base.xz, vec2(0.21, 0.13)) + uWindTime * 2.1;
            float gust = 0.55 + 0.45 * sin(dot(base.xz, uWindDir) * 0.045 - uWindTime * 1.3);
            float sway = (sin(ph) * 0.5 + sin(ph * 2.7 + 1.3) * 0.2 + 0.35) * gust * uWindStr * 0.32 * hh * hh;
            // local-space push: convert world wind into the instance frame via the inverse of its rotation
            mat3 rot = mat3(instanceMatrix);
            vec3 wl = transpose(rot) * vec3(uWindDir.x, 0.0, uWindDir.y);
            transformed.xz += wl.xz * sway / max(length(rot[0]), 0.001) * 1.0;
            vec2 away = base.xz - uPlayer.xz;
            float dp = length(away);
            float push = smoothstep(1.5, 0.2, dp) * step(abs(base.y - uPlayer.y), 1.6);
            vec3 pl = transpose(rot) * vec3(normalize(away + 1e-4).x, 0.0, normalize(away + 1e-4).y);
            transformed.xz += pl.xz * push * hh * 0.75 / max(length(rot[0]), 0.001);
            transformed.y -= (push * 0.45 + abs(sway) * 0.2) * hh;
          }`),n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal = normalize(vNormal);`)},this.mat=i,this.tiles=new Map,this.pool=[],this.rings=3,this.density=5,this.enabled=!0,this._color=new St,this._n={x:0,y:1,z:0}}setQuality(t){this.rings={low:1,medium:2,high:3,ultra:3}[t]??3,this.density={low:3,medium:5,high:7,ultra:9}[t]??7,this.enabled=t!=="low";for(const e of this.tiles.values())this._release(e);this.tiles.clear()}_acquire(t){let e=this.pool.find(i=>i.instanceMatrix.count>=t);return e?this.pool.splice(this.pool.indexOf(e),1):(e=new oh(this.geo,this.mat,Math.max(t,512)),e.receiveShadow=!0,e.castShadow=!1,e.frustumCulled=!0,e.setColorAt(0,this._color.set(1,1,1))),this.scene.add(e),e}_release(t){this.scene.remove(t.mesh),this.pool.push(t.mesh)}_buildTile(t,e,i){const n=t*Ci,s=e*Ci,r=this.density*(i<=1?1:i===2?.5:.25),o=Math.floor(Ci*Ci*r),l=this._acquire(o),h=new ue,c=new kn,u=new Mn,d=new I,p=new I,g=new Map;let y=0;const m=t*92821^e*68917;for(let f=0;f<o;f++){const x=n+Ie(f,m,1)*Ci,b=s+Ie(f,m,2)*Ci,_=vt(x,b);as(x,b,this._n);const S=A_(x,b,_,this._n.y);if(Ie(f,m,3)>S)continue;let T=!1;for(const N of this.col.query(x,b,0))if(!(N.y0>_+.6||N.y1<_)&&(N.type==="cyl"?Math.hypot(x-N.x,b-N.z)<N.r+.1:(()=>{const H=x-N.x,G=b-N.z,W=H*N.cos-G*N.sin,it=H*N.sin+G*N.cos;return Math.abs(W)<N.hx+.1&&Math.abs(it)<N.hz+.1})())){T=!0;break}if(T)continue;const A=Math.round(x/ke),M=Math.round(b/ke),E=A*100003+M;let R=g.get(E);R||(R=_h(A*ke,M*ke,_,this._n.y,new St),g.set(E,R));const D=Ie(f,m,4),z=Ie(f,m,5);u.set((z-.5)*.3,D*Math.PI*2,(Ie(f,m,6)-.5)*.3),c.setFromEuler(u);const B=.32+z*.42*(.6+S*.4);h.compose(d.set(x,_-.03,b),c,p.set(1+D*.5,B,1)),l.setMatrixAt(y,h),this._color.copy(R).offsetHSL((D-.5)*.03,.06,.04+(z-.5)*.08),l.setColorAt(y,this._color),y++}return l.count=y,l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),l.boundingSphere=new ls(new I(n+Ci/2,vt(n+Ci/2,s+Ci/2),s+Ci/2),Ci*.75+6),{mesh:l,ring:i}}update(t,e=3){if(this.uPlayer.value.copy(t),!this.enabled)return;const i=Math.floor(t.x/Ci),n=Math.floor(t.z/Ci),s=this.rings,r=new Map;for(let h=-s;h<=s;h++)for(let c=-s;c<=s;c++){const u=Math.max(Math.abs(c),Math.abs(h));r.set((i+c)*65536+(n+h),{ti:i+c,tj:n+h,ring:u})}for(const[h,c]of this.tiles){const u=r.get(h);(!u||u.ring<=1!=c.ring<=1||u.ring===2!=(c.ring===2))&&(this._release(c),this.tiles.delete(h))}const o=[...r.entries()].filter(([h])=>!this.tiles.has(h)).sort((h,c)=>h[1].ring-c[1].ring),l=performance.now();for(const[h,c]of o){if(performance.now()-l>e&&c.ring>0)break;this.tiles.set(h,this._buildTile(c.ti,c.tj,c.ring))}}}const La=420,tn=36;class R_{constructor(t){const e=gi(99);this.seed=new Float32Array(La*4);for(let n=0;n<La;n++)this.seed[n*4]=e()*tn,this.seed[n*4+1]=e()*14,this.seed[n*4+2]=e()*tn,this.seed[n*4+3]=e();this.pos=new Float32Array(La*3),this.alpha=new Float32Array(La);const i=new xe;i.setAttribute("position",new ge(this.pos,3)),i.setAttribute("alpha",new ge(this.alpha,1)),this.mat=new be({uniforms:{uCol:{value:new St},uSize:{value:1}},vertexShader:"attribute float alpha; varying float vA; uniform float uSize; void main(){ vA = alpha; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = uSize * 180.0 / max(0.5, -mv.z); gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform vec3 uCol; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard; float a = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(uCol * (0.5 + a * 1.5), a * vA); }",transparent:!0,depthWrite:!1,blending:Ze}),this.points=new zo(i,this.mat),this.points.frustumCulled=!1,t.add(this.points),this.mode="day",this._w={}}update(t,e,i){const n=i.night,s=i.rain,r=e.x,o=e.z,l=Sn(r,o),c=(l>.5?pa(r,o,this._w).snow>.5:vt(r,o)>45)?"snow":n>.5?"firefly":"day",u=l>.5?1:(()=>{const y=On(r,o);return y.meadow+y.forest+y.lake})(),d=this.mat.uniforms.uCol.value;let p;c==="snow"?(d.setRGB(.9,.95,1),this.mat.uniforms.uSize.value=.7,p=.6):c==="firefly"?(d.setRGB(.75,1,.35),this.mat.uniforms.uSize.value=.9,p=(1-s)*Math.min(1,u)):(d.setRGB(1,.92,.7),this.mat.uniforms.uSize.value=.35,p=.35*(1-s)*Math.min(1,.3+u));const g=c==="snow"?1.6:0;for(let y=0;y<La;y++){const m=this.seed[y*4],f=this.seed[y*4+1],x=this.seed[y*4+2],b=this.seed[y*4+3],_=t*(.2+b*.3)+b*40;let S=((m+Math.sin(_)*2+t*.4-r)%tn+tn)%tn+r-tn/2,T=((x+Math.cos(_*.8)*2+t*.25-o)%tn+tn)%tn+o-tn/2;const A=vt(S,T),M=c==="snow"?((f-t*g)%14+14)%14:f*(c==="firefly"?.25:.5)+Math.sin(_*1.3)*.6;this.pos[y*3]=S,this.pos[y*3+1]=A+.3+M,this.pos[y*3+2]=T;let E=p;c==="firefly"&&(E*=Math.max(0,Math.sin(t*(1.5+b*2)+b*30))**3);const R=S-r,D=T-o;E*=Math.max(0,1-Math.hypot(R,D)/(tn*.5)),this.alpha[y]=E}this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.alpha.needsUpdate=!0}}const sr=30,Mh=15,Ms=20,Ce=(a,t,e=1.2)=>({x:a,y:vt(a,t)+e,z:t}),Ed=(a,t,e,i)=>[a+Math.cos(i)*e,t+Math.sin(i)*e];function Zr(a,t,e,i,n){const s=Math.hypot(e,i);e/=s,i/=s;for(let r=0;r<500;r++)if(a+=e,t+=i,vt(a,t)<n)return{x:a,z:t};return{x:a,z:t}}function P_(){const a={},t=Ge;a.village={well:{x:t.x,z:t.z},houses:[{id:"aila",x:-20,z:130,yaw:Math.atan2(20,20),roof:13129021,flowerBox:!0},{id:"pip",x:22,z:131,yaw:Math.atan2(-22,19),roof:4882369,w:6.5},{id:"h3",x:-29,z:160,yaw:Math.PI/2+.25,roof:6989903,flowerBox:!0},{id:"h4",x:29,z:160,yaw:-Math.PI/2-.2,roof:14262330},{id:"h5",x:-10,z:180,yaw:Math.PI,roof:10247093,w:5,d:4.5}],stall:{x:9,z:141,yaw:0},windmill:{x:-36,z:108},lamps:[[-10,140],[10,160],[-14,162],[14,126],[0,170],[-30,140],[30,145]],benches:[{x:6,z:156,yaw:Math.PI},{x:-7,z:157,yaw:Math.PI+.3}]},a.pillarCourse=[[44,128,1.4],[46.5,125.5,2.8],[49.5,124,4.2],[52.5,125.5,5.6],[54.5,128.5,7]],a.pen={x:Be.pen.x,z:Be.pen.z,r:7,gap:Math.atan2(55,70)},a.lookout={x:Be.lookout.x,z:Be.lookout.z};const e=Zr(-10,150,0,1,.8);a.dock={x:e.x,z:e.z-3,yaw:0,len:18},a.ruins={x:Be.ruins.x,z:Be.ruins.z},a.giantTree={x:Be.giantTree.x,z:Be.giantTree.z},a.observatory={x:Be.observatory.x,z:Be.observatory.z},a.arch={x:Be.arch.x,z:Be.arch.z,yaw:.6};const i=Zr(205,228,.75,.66,-.6);a.shipwreck={x:i.x,z:i.z,yaw:.9};const n=Zr(i.x,i.z,.2,1,-2.5);a.seaStack={x:n.x,z:n.z,h:9},a.riverPillar={x:ho(20),z:20,h:8},a.lighthouse={x:-6,z:-242},a.campfires=P1.map(p=>{const g=Uf(p.x,p.z,10,1);return{...p,x:g.x,z:g.z}}),a.mesaS=ys(255,92,12),a.hoodooPeak={x:252,z:77,h:Math.max(8,a.mesaS.y-6-vt(252,77))},a.hoodoos=[{x:262,z:70,h:12},{x:255,z:65,h:18}];const s=[],r=(p,g,y={})=>s.push({id:p,...g,...y}),o=a.pillarCourse[a.pillarCourse.length-1];r("windmill",null,{anchor:"windmill"}),r("pillars",{x:o[0],y:vt(o[0],o[1])+o[2]+1.2,z:o[1]},{anchor:"pillarTop"}),r("giant_tree",null,{anchor:"treeTop"}),r("fox",null,{hidden:!0}),r("firefly",Ce(-292,18,1.4),{night:!0}),r("kuku",null,{reward:!0}),r("mia",null,{reward:!0});const l=ys(300,-15,15);r("mesa_top",{x:l.x,y:l.y+1.2,z:l.z}),r("ring_canyon1",null,{reward:!0}),r("ring_canyon2",null,{reward:!0}),r("race",null,{reward:!0}),r("hoodoo",null,{anchor:"hoodooPeak"}),r("ring_coast",null,{reward:!0}),r("shipwreck",null,{anchor:"wreckBow"}),r("hai_fish",null,{reward:!0}),r("golden_fish",null,{reward:!0}),r("mirror1",null,{reward:!0}),r("mirror2",null,{reward:!0}),r("lake_island",Ce(Qn[3].x,Qn[3].z,1.3)),r("stars",null,{reward:!0}),r("mtn_ledge",Ce(-6,-309,1.3)),r("summit",Ce(12,-246,1.3)),r("pip1",null,{reward:!0}),r("pip2",null,{reward:!0}),r("pip3",null,{reward:!0}),r("ruins_puzzle",null,{anchor:"ruinsAltar",hidden:!0}),r("dig1",null,{hidden:!0}),r("dig2",null,{hidden:!0}),r("dig3",null,{hidden:!0}),a.shards=s,a.feathers=[{id:"f_village",...Ce(-27,124,1)},{id:"f_ruins",anchor:"ruinsPillar"},{id:"f_tree",anchor:"treeMid"},{id:"f_dark",...Ce(-306,-18,1.2)},{id:"f_mesaW",...(()=>{const p=ys(195,-57,10);return{x:p.x+3,y:vt(p.x+3,p.z)+1.2,z:p.z}})()},{id:"f_hoodoo",anchor:"hoodoo2"},{id:"f_isletSW",...Ce(Ln[2].x+4,Ln[2].z,1.2)},{id:"f_stack",anchor:"seaStack"},{id:"f_lakeisl",...Ce(Qn[1].x,Qn[1].z,1.2)},{id:"f_lakerim",...(()=>{const p=ys(-190,-222,18);return{x:p.x,y:p.y+1.2,z:p.z}})()},{id:"f_band1",...Ce(-62,-153,1.2)},{id:"f_band2",...Ce(64,-253,1.2)},{id:"f_band3",...Ce(-38,-257,1.2)},{id:"f_feng",reward:!0},{id:"f_river",anchor:"riverPillar"}],a.chests=[{id:"c_ruins",...Ce(-131,262,0),reward:{coins:30}},{id:"c_tree",anchor:"treeTopChest",reward:{hat:"wizard"}},{id:"c_dark",...Ce(-252,-32,0),reward:{map:"map3"}},{id:"c_mesaW",...(()=>{const p=ys(195,-57,10);return{x:p.x-2,y:vt(p.x-2,p.z+2),z:p.z+2}})(),reward:{map:"map1"}},{id:"c_hoodoo",...Ce(266,64,0),reward:{coins:40}},{id:"c_wreck",anchor:"wreckDeck",reward:{hat:"pirate"}},{id:"c_isletSW",...Ce(Ln[2].x-3,Ln[2].z+2,0),reward:{map:"map2"}},{id:"c_lakeisl",...Ce(Qn[2].x,Qn[2].z,0),reward:{coins:40}},{id:"c_band3",...Ce(42,-229,0),reward:{hat:"beanie"}},{id:"c_islet",...Ce(Ln[0].x-4,Ln[0].z+3,0),reward:{coins:50}}],a.digs=[{id:"dig1",map:"map1",...Ce(222,78,0),clue:v("藏宝图上画着一座红色的石拱门，拱门西南方向不远处画着一个叉。")},{id:"dig2",map:"map2",...Ce(196,236,0),clue:v("地图上是一片沙滩和一艘歪倒的船，叉画在船的西北方、营火附近的沙地上。")},{id:"dig3",map:"map3",...Ce(122,-126,0),clue:v("地图上画着一座圆顶的观星台，叉在它的东北方，靠近一块平地。")}];const h=[[[0,160],[0,176],[10,186]],[[12,140],[40,122],[60,102],[70,92]],[[-20,140],[-50,120],[-66,103]],[[-40,150],[-90,140],[-140,110],[-165,60],[-170,30]],[[-5,190],[-10,240],[-10,320]],[[-60,200],[-100,235]],[[-170,20],[-150,-40],[-130,-100],[-125,-135]],[[-160,-165],[-145,-195],[-170,-220],[-210,-218]],[[60,40],[80,-40],[70,-90],[55,-95]],[[150,-20],[180,-10],[205,20],[230,55]],[[190,200],[210,230],[235,220],[250,205]],[[140,140],[175,180],[195,215]],[[60,-120],[95,-135]],[[-20,-130],[-45,-140],[-70,-170]],[[20,-150],[50,-170],[62,-200]],[[-25,-275],[5,-290],[30,-280]]],c=[];let u=0;for(const p of h)for(let g=0;g<p.length-1;g++){const[y,m]=p[g],[f,x]=p[g+1],b=Math.hypot(f-y,x-m),_=Math.max(1,Math.floor(b/5));for(let S=0;S<_;S++){const T=y+(f-y)*S/_,A=m+(x-m)*S/_,M=vt(T,A);M<pi(T,A)+.2||c.push({id:"k"+u++,x:T,y:M+1,z:A})}}const d=(p,g,y,m,f=1)=>{for(let x=0;x<m;x++){const[b,_]=Ed(p,g,y,x/m*Math.PI*2),S=vt(b,_);S>pi(b,_)+.2&&c.push({id:"k"+u++,x:b,y:S+f,z:_})}};return d(Be.lookout.x,Be.lookout.z,6,10),d(Be.ruins.x,Be.ruins.z,13,14),d(Ye.x,Ye.z,Ye.r+14,26),d(wi.x,wi.z,104,24),d(wi.x,wi.z,72,18),d(Fi.x,Fi.z,40,14),d(a.arch.x,a.arch.z,14,10),a.coins=c,a.npcs={aila:{x:-4,z:145,yaw:.4},pip:{x:17,z:136,yaw:-.6},abe:{x:9,z:139.2,yaw:Math.PI},mia:{x:a.pen.x+Math.cos(a.pen.gap)*9,z:a.pen.z+Math.sin(a.pen.gap)*9,yaw:a.pen.gap+Math.PI},hai:{anchor:"dockMid"},kuku:{x:a.campfires.find(p=>p.id==="forest").x-5,z:a.campfires.find(p=>p.id==="forest").z-3,yaw:1},tiao:{x:a.campfires.find(p=>p.id==="canyon").x+4,z:a.campfires.find(p=>p.id==="canyon").z+2,yaw:-1},hoshino:{x:Be.observatory.x-2,z:Be.observatory.z+7,yaw:0},feng:{x:8,z:-127,yaw:Math.PI}},a.lostSheep=[Ce(96,128,0),Ce(-150,205,0),Ce(-140,150,0)],a.foxTrail=[[-150,62],[-168,40],[-192,22],[-205,-10],[-190,-40],[-178,-62]].map(([p,g])=>Ce(p,g,0)),a.glowMushrooms=[[-250,20],[-280,-30],[-300,40],[-240,-50],[-320,0]].map(([p,g],y)=>({id:"gm"+y,...Ce(p,g,0)})),a.pedestals=["swan","hunter","dipper"].map((p,g)=>{const y=-Math.PI/2+(g-1)*.9,[m,f]=Ed(Be.observatory.x,Be.observatory.z,10,y+Math.PI);return{id:p,x:m,z:f}}),a.fishing=[{id:"sea",kind:"sea",anchor:"dockEndWater"},{id:"sea2",kind:"sea",...Zr(215,215,1,0,-1.5)},{id:"lake",kind:"lake",x:Ye.x+40,z:Ye.z+30},{id:"river",kind:"river",x:ho(-30),z:-30}],a.updrafts=[{x:a.seaStack.x-5,z:a.seaStack.z,r:3.5,top:16},{x:232,z:72,r:3.5,top:34},{x:ho(92)-4,z:92,r:4.5,top:25}],a}const Ii=[{id:"sheep",cat:v("动物"),name:v("绵羊"),desc:v("草原上最常见的居民，毛茸茸的，喜欢成群结队。")},{id:"cat",cat:v("动物"),name:v("团子"),desc:v("村里的橘猫，整天在艾拉奶奶家门口晒太阳。")},{id:"fox",cat:v("动物"),name:v("赤狐"),desc:v("森林里机灵的小狐狸，总在你靠近时跑开。")},{id:"spiritfox",cat:v("动物"),name:v("星光狐"),desc:v("浑身泛着微光的狐狸，据说会把人引向星屑。")},{id:"deer",cat:v("动物"),name:v("梅花鹿"),desc:v("胆小的森林居民，一有动静就会跑远。")},{id:"crab",cat:v("动物"),name:v("寄居蟹"),desc:v("在沙滩上横着走的小家伙。")},{id:"seagull",cat:v("动物"),name:v("海鸥"),desc:v("在海岸上空盘旋，时不时发出嘎嘎的叫声。")},{id:"butterfly",cat:v("动物"),name:v("花蝴蝶"),desc:v("白天在花丛中飞舞。")},{id:"owl",cat:v("动物"),name:v("夜枭"),desc:v("只在夜晚的森林里出现，眼睛像两盏小灯。")},{id:"frog",cat:v("动物"),name:v("雨蛙"),desc:v("下雨天会出现在水晶湖边呱呱叫。")},{id:"goat",cat:v("动物"),name:v("岩羊"),desc:v("雪山悬崖上的攀岩高手。")},{id:"lizard",cat:v("动物"),name:v("红岩蜥"),desc:v("在峡谷的岩石上晒太阳。")},{id:"whale",cat:v("动物"),name:v("座头鲸"),desc:v("偶尔在东边的海面上浮起换气，非常罕见。")},{id:"firefly",cat:v("动物"),name:v("萤火虫"),desc:v("夜晚迷雾森林里的点点亮光。")},{id:"oak",cat:v("植物"),name:v("橡树"),desc:v("草原和森林边缘的阔叶树。")},{id:"pine",cat:v("植物"),name:v("松树"),desc:v("耐寒的针叶树，长在湖边和山脚。")},{id:"darkpine",cat:v("植物"),name:v("雾松"),desc:v("迷雾森林里高大的深色松树。")},{id:"snowpine",cat:v("植物"),name:v("雪松"),desc:v("枝头挂着积雪的松树，只长在雪山高处。")},{id:"palm",cat:v("植物"),name:v("椰子树"),desc:v("海边的标志，树顶挂着椰子。")},{id:"cactus",cat:v("植物"),name:v("仙人掌"),desc:v("峡谷里的耐旱植物，有时会开粉色的花。")},{id:"flower",cat:v("植物"),name:v("野花"),desc:v("草原上五颜六色的小花。")},{id:"sunflower",cat:v("植物"),name:v("向日葵"),desc:v("总是朝着太阳的方向。")},{id:"mushroom",cat:v("植物"),name:v("红蘑菇"),desc:v("森林地面上的蘑菇，别乱吃。")},{id:"reeds",cat:v("植物"),name:v("芦苇"),desc:v("湖边浅水里的植物。")},{id:"crystal",cat:v("植物"),name:v("湖晶"),desc:v("水晶湖周围自然生长的发光晶体。")},{id:"windmill",cat:v("地标"),name:v("老风车"),desc:v("村庄的标志，阳台上能看到整片草原。")},{id:"lighthouse",cat:v("地标"),name:v("星屑灯塔"),desc:v("雪山顶上熄灭的灯塔，群岛的守护者。")},{id:"observatory",cat:v("地标"),name:v("星野天文台"),desc:v("星野先生观测星空的地方。")},{id:"ruins",cat:v("地标"),name:v("古代遗迹"),desc:v("不知是谁留下的石柱和地砖。")},{id:"shipwreck",cat:v("地标"),name:v("沉船"),desc:v("很久以前搁浅在海岸边的帆船。")},{id:"arch",cat:v("地标"),name:v("红石拱门"),desc:v("峡谷里被风雕刻出的天然拱门。")},{id:"giantTree",cat:v("地标"),name:v("千年古树"),desc:v("森林里最古老的树，树干上长满了蘑菇台阶。")},{id:"bass",cat:v("鱼类"),name:v("海鲈鱼"),desc:v("码头边最常见的鱼。"),fish:!0},{id:"mackerel",cat:v("鱼类"),name:v("青花鱼"),desc:v("游得很快的海鱼。"),fish:!0},{id:"puffer",cat:v("鱼类"),name:v("河豚"),desc:v("被钓上来就会鼓成一个球。"),fish:!0},{id:"golden",cat:v("鱼类"),name:v("金鳞鱼"),desc:v("传说中的鱼，鳞片像星屑一样闪光。"),fish:!0},{id:"lanternfish",cat:v("鱼类"),name:v("灯笼鱼"),desc:v("只在夜里浮上来的发光小鱼。"),fish:!0},{id:"trout",cat:v("鱼类"),name:v("虹鳟"),desc:v("水晶湖里的冷水鱼。"),fish:!0},{id:"crystalcarp",cat:v("鱼类"),name:v("水晶鲤"),desc:v("身体半透明的鲤鱼，只在水晶湖里有。"),fish:!0},{id:"salmon",cat:v("鱼类"),name:v("鲑鱼"),desc:v("在河里逆流而上的鱼。"),fish:!0},{id:"catfish",cat:v("鱼类"),name:v("鲶鱼"),desc:v("长着胡子的河底大鱼。"),fish:!0}],qf={sea:[{id:"bass",w:45,diff:.3,price:8},{id:"mackerel",w:35,diff:.4,price:10},{id:"puffer",w:14,diff:.55,price:18},{id:"golden",w:6,diff:.75,price:60},{id:"lanternfish",w:25,diff:.5,price:20,night:!0}],lake:[{id:"trout",w:65,diff:.4,price:12},{id:"crystalcarp",w:35,diff:.6,price:25}],river:[{id:"salmon",w:60,diff:.45,price:14},{id:"catfish",w:40,diff:.5,price:16}]},L_=[{id:"shovel",name:v("小铁铲"),price:60,desc:v("能在藏宝图标记的地方挖宝。"),ability:"shovel"},{id:"boots",name:v("弹跳靴"),price:150,desc:v("在空中再按一次空格可以二段跳。"),ability:"boots"},{id:"compass",name:v("星屑罗盘"),price:120,desc:v("指向最近的、还没找到的星屑。"),ability:"compass"},{id:"cocoa",name:v("热可可"),price:15,desc:v("暖暖的一杯，适合送给怕冷的人。"),item:"cocoa"},{id:"straw",name:v("草帽"),price:30,desc:v("夏天必备。"),hat:"straw"},{id:"flower",name:v("花环"),price:50,desc:v("用草原上的野花编的。"),hat:"flower"},{id:"chef",name:v("厨师帽"),price:80,desc:v("戴上它感觉自己会做饭了。"),hat:"chef"}],Ya={straw:v("草帽"),flower:v("花环"),chef:v("厨师帽"),pirate:v("海盗帽"),wizard:v("巫师帽"),beanie:v("毛线帽"),cap:v("跑步帽"),crown:v("星之王冠")},bh={camera:v("相机"),glider:v("滑翔翼"),lantern:v("提灯"),rod:v("钓竿"),fins:v("脚蹼"),shovel:v("小铁铲"),boots:v("弹跳靴"),compass:v("星屑罗盘")};function D_(a,t){U1();const e=P_(),i=new To,n=[],s=[],r=new l_(a,t);a.add(i_());const o=a_(a),l=new c_(a,i,n),h={},c=e.village;l.well(c.well.x,c.well.z);for(const G of c.houses)l.house(G.x,G.z,G.yaw,G);l.stall(c.stall.x,c.stall.z,c.stall.yaw);const u=l.windmill(c.windmill.x,c.windmill.z);h.windmill={x:u.x+2.6,y:u.top+1.2,z:u.z+1.6},s.push({id:"windmill",x:u.x,y:u.y+8,z:u.z,big:!0});const d=c.lamps.map(([G,W])=>l.lampPost(G,W));for(const G of c.benches)l.bench(G.x,G.z,G.yaw);n.push({x:c.well.x,z:c.well.z,r:40});for(const[G,W,it]of e.pillarCourse)l.pillar(G,W,it,1);const p=e.pillarCourse[e.pillarCourse.length-1];h.pillarTop={x:p[0],y:dn(p[0],p[1],1)+p[2]+1.2,z:p[1]},l.fenceRing(e.pen.x,e.pen.z,e.pen.r,e.pen.gap,.45),n.push({x:e.pen.x,z:e.pen.z,r:e.pen.r+3}),l.flag(e.lookout.x,e.lookout.z,15911244),l.bench(e.lookout.x+2.5,e.lookout.z+1,.8),n.push({x:e.lookout.x,z:e.lookout.z,r:6});const g=l.dock(e.dock.x,e.dock.z,e.dock.yaw,e.dock.len);h.dockEnd={x:g.end.x,y:g.y,z:g.end.z-1.5},h.dockMid={x:g.end.x-.9,y:g.y,z:g.end.z-8},h.dockEndWater={x:g.end.x+4,y:0,z:g.end.z+3},n.push({x:e.dock.x,z:e.dock.z,r:6});const y=l.ruins(e.ruins.x,e.ruins.z);h.ruins=y,h.ruinsAltar={x:y.altar.x,y:y.altar.y+1.3,z:y.altar.z},s.push({id:"ruins",x:y.x,y:y.y+2,z:y.z,big:!0});{let G=null;for(const W of i.query(y.x,y.z,12))W.type==="cyl"&&W.walkable&&(!G||W.y1>G.y1)&&(G=W);h.ruinsPillar=G?{x:G.x,y:G.y1+1.2,z:G.z}:{x:y.x,y:y.y+3,z:y.z}}const m=l.giantTree(e.giantTree.x,e.giantTree.z);h.treeTop={x:m.x+1.5,y:m.top+1.2,z:m.z},h.treeTopChest={x:m.x-1.8,y:m.top,z:m.z+1},h.treeMid={x:m.x+Math.cos(6)*3.9,y:m.y+10.2+.17+1.2,z:m.z+Math.sin(6)*3.9},s.push({id:"giantTree",x:m.x,y:m.y+10,z:m.z,big:!0});const f=l.arch(e.arch.x,e.arch.z,e.arch.yaw);s.push({id:"arch",x:f.x,y:f.y+5,z:f.z,big:!0}),h.arch=f;const x=e.hoodooPeak,b=l.pillar(x.x,x.z,x.h,1.6,11821371);h.hoodooPeak={x:x.x,y:b+1.2,z:x.z},e.hoodoos.forEach((G,W)=>{const it=l.pillar(G.x,G.z,G.h,1.5,10900789);h["hoodoo"+(W+1)]={x:G.x,y:it+1.2,z:G.z}});const _=l.shipwreck(e.shipwreck.x,e.shipwreck.z,e.shipwreck.yaw);h.wreckBow={x:_.bow.x,y:_.bow.y+1.2,z:_.bow.z},h.wreckDeck={x:_.x,y:_.y,z:_.z},s.push({id:"shipwreck",x:_.x,y:_.y,z:_.z,big:!0});const S=e.seaStack,T=l.pillar(S.x,S.z,S.h-vt(S.x,S.z),1.8,9407365);h.seaStack={x:S.x,y:T+1.2,z:S.z};const A=e.riverPillar,M=l.pillar(A.x,A.z,A.h-vt(A.x,A.z),1.6,10130830);h.riverPillar={x:A.x,y:M+1.2,z:A.z};const E=l.lighthouse(e.lighthouse.x,e.lighthouse.z);s.push({id:"lighthouse",x:E.x,y:E.y+10,z:E.z,big:!0});const R=l.observatory(e.observatory.x,e.observatory.z);s.push({id:"observatory",x:R.x,y:R.y+4,z:R.z,big:!0});const D=e.campfires.map(G=>({...G,...l.campfire(G.x,G.z)})),z=f_(a,i,n,s),B=new w_(a,i),N=new C_(a,i),H=new R_(a);return{content:e,colliders:i,sky:r,water:o,structures:l,anchors:h,lighthouse:E,campfires:D,codexSpots:s,lamps:d,scatter:z,frontier:B,grass:N,ambient:H}}function Ka(a,t){if(a.anchor){const e=t[a.anchor];if(!e)throw new Error("missing anchor "+a.anchor);return{...a,x:e.x,y:e.y,z:e.z}}return a}const bs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class cs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const I_=new Oo(-1,1,1,-1,0,1);class z_ extends xe{constructor(){super(),this.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ne([0,2,0,0,2,0],2))}}const N_=new z_;class lr{constructor(t){this._mesh=new At(N_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,I_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Yf extends cs{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Di.clone(t.uniforms),this.material=new be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new lr(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Td extends cs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,r,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}}class U_ extends cs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class F_{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new at);this._width=i.width,this._height=i.height,e=new Je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Qe}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Yf(bs),this.copyPass.material.blending=si,this.timer=new _m}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,s=this.passes.length;n<s;n++){const r=this.passes[n];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Td!==void 0&&(r instanceof Td?i=!0:r instanceof U_&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new at);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class O_ extends cs{constructor(t,e,i=null,n=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new St}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=n}}const k_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new St(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class da extends cs{constructor(t,e=1,i,n){super(),this.strength=e,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new at(t.x,t.y):new at(256,256),this.clearColor=new St(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Je(s,r,{type:Qe,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const u=new Je(s,r,{type:Qe,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+c,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new Je(s,r,{type:Qe,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),r=Math.round(r/2)}const o=k_;this.highPassUniforms=Di.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new be({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new at(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Di.clone(bs.uniforms),this.blendMaterial=new be({uniforms:this.copyUniforms,vertexShader:bs.vertexShader,fragmentShader:bs.fragmentShader,premultipliedAlpha:!0,blending:Ze,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new St,this._oldClearAlpha=1,this._basic=new mi,this._fsQuad=new lr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new at(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=da.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=da.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[],i=t/3;for(let r=0;r<t;r++)e.push(.39894*Math.exp(-.5*r*r/(i*i))/i);const n=[],s=[];for(let r=1;r<t;r+=2){const o=e[r],l=r+1<t?e[r+1]:0,h=o+l;n.push((r*o+(r+1)*l)/h),s.push(h)}return new be({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new at(.5,.5)},direction:{value:new at(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:n},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new be({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}da.BlurDirectionX=new at(1,0);da.BlurDirectionY=new at(0,1);const Jr={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new at},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ue},cameraProjectionMatrixInverse:{value:new ue},cameraWorldMatrix:{value:new ue},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new I(-1,-1,-1)},sceneBoxMax:{value:new I(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},jr={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Dl={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function B_(a=5){const t=Math.floor(a)%2===0?Math.floor(a)+1:Math.floor(a),e=H_(t),i=e.length,n=new Uint8Array(i*4);for(let r=0;r<i;++r){const o=e[r],l=2*Math.PI*o/i,h=new I(Math.cos(l),Math.sin(l),0).normalize();n[r*4]=(h.x*.5+.5)*255,n[r*4+1]=(h.y*.5+.5)*255,n[r*4+2]=127,n[r*4+3]=255}const s=new Io(n,t,t);return s.wrapS=Es,s.wrapT=Es,s.needsUpdate=!0,s}function H_(a){const t=Math.floor(a)%2===0?Math.floor(a)+1:Math.floor(a),e=t*t,i=Array(e).fill(0);let n=Math.floor(t/2),s=t-1;for(let r=1;r<=e;){if(n===-1&&s===t?(s=t-2,n=0):(s===t&&(s=0),n<0&&(n=t-1)),i[n*t+s]!==0){s-=2,n++;continue}else i[n*t+s]=r++;s++,n--}return i}const Qr={defines:{SAMPLES:16,SAMPLE_VECTORS:Kf(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new at},cameraProjectionMatrixInverse:{value:new ue},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Kf(a,t,e){const i=G_(a,t,e);let n="vec3[SAMPLES](";for(let s=0;s<a;s++){const r=i[s];n+=`vec3(${r.x}, ${r.y}, ${r.z})${s<a-1?",":")"}`}return n}function G_(a,t,e){const i=[];for(let n=0;n<a;n++){const s=2*Math.PI*t*n/a,r=Math.pow(n/(a-1),e);i.push(new I(Math.cos(s),Math.sin(s),r))}return i}class V_{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let i,n,s;const r=.5*(Math.sqrt(3)-1),o=(t+e)*r,l=Math.floor(t+o),h=Math.floor(e+o),c=(3-Math.sqrt(3))/6,u=(l+h)*c,d=l-u,p=h-u,g=t-d,y=e-p;let m,f;g>y?(m=1,f=0):(m=0,f=1);const x=g-m+c,b=y-f+c,_=g-1+2*c,S=y-1+2*c,T=l&255,A=h&255,M=this.perm[T+this.perm[A]]%12,E=this.perm[T+m+this.perm[A+f]]%12,R=this.perm[T+1+this.perm[A+1]]%12;let D=.5-g*g-y*y;D<0?i=0:(D*=D,i=D*D*this._dot(this.grad3[M],g,y));let z=.5-x*x-b*b;z<0?n=0:(z*=z,n=z*z*this._dot(this.grad3[E],x,b));let B=.5-_*_-S*S;return B<0?s=0:(B*=B,s=B*B*this._dot(this.grad3[R],_,S)),70*(i+n+s)}noise3d(t,e,i){let n,s,r,o;const h=(t+e+i)*.3333333333333333,c=Math.floor(t+h),u=Math.floor(e+h),d=Math.floor(i+h),p=1/6,g=(c+u+d)*p,y=c-g,m=u-g,f=d-g,x=t-y,b=e-m,_=i-f;let S,T,A,M,E,R;x>=b?b>=_?(S=1,T=0,A=0,M=1,E=1,R=0):x>=_?(S=1,T=0,A=0,M=1,E=0,R=1):(S=0,T=0,A=1,M=1,E=0,R=1):b<_?(S=0,T=0,A=1,M=0,E=1,R=1):x<_?(S=0,T=1,A=0,M=0,E=1,R=1):(S=0,T=1,A=0,M=1,E=1,R=0);const D=x-S+p,z=b-T+p,B=_-A+p,N=x-M+2*p,H=b-E+2*p,G=_-R+2*p,W=x-1+3*p,it=b-1+3*p,F=_-1+3*p,K=c&255,j=u&255,wt=d&255,pt=this.perm[K+this.perm[j+this.perm[wt]]]%12,te=this.perm[K+S+this.perm[j+T+this.perm[wt+A]]]%12,qt=this.perm[K+M+this.perm[j+E+this.perm[wt+R]]]%12,Kt=this.perm[K+1+this.perm[j+1+this.perm[wt+1]]]%12;let Z=.6-x*x-b*b-_*_;Z<0?n=0:(Z*=Z,n=Z*Z*this._dot3(this.grad3[pt],x,b,_));let $=.6-D*D-z*z-B*B;$<0?s=0:($*=$,s=$*$*this._dot3(this.grad3[te],D,z,B));let ht=.6-N*N-H*H-G*G;ht<0?r=0:(ht*=ht,r=ht*ht*this._dot3(this.grad3[qt],N,H,G));let Ct=.6-W*W-it*it-F*F;return Ct<0?o=0:(Ct*=Ct,o=Ct*Ct*this._dot3(this.grad3[Kt],W,it,F)),32*(n+s+r+o)}noise4d(t,e,i,n){const s=this.grad4,r=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,h=(5-Math.sqrt(5))/20;let c,u,d,p,g;const y=(t+e+i+n)*l,m=Math.floor(t+y),f=Math.floor(e+y),x=Math.floor(i+y),b=Math.floor(n+y),_=(m+f+x+b)*h,S=m-_,T=f-_,A=x-_,M=b-_,E=t-S,R=e-T,D=i-A,z=n-M,B=E>R?32:0,N=E>D?16:0,H=R>D?8:0,G=E>z?4:0,W=R>z?2:0,it=D>z?1:0,F=B+N+H+G+W+it,K=r[F][0]>=3?1:0,j=r[F][1]>=3?1:0,wt=r[F][2]>=3?1:0,pt=r[F][3]>=3?1:0,te=r[F][0]>=2?1:0,qt=r[F][1]>=2?1:0,Kt=r[F][2]>=2?1:0,Z=r[F][3]>=2?1:0,$=r[F][0]>=1?1:0,ht=r[F][1]>=1?1:0,Ct=r[F][2]>=1?1:0,mt=r[F][3]>=1?1:0,zt=E-K+h,se=R-j+h,et=D-wt+h,rt=z-pt+h,lt=E-te+2*h,ct=R-qt+2*h,ft=D-Kt+2*h,Vt=z-Z+2*h,ut=E-$+3*h,Ot=R-ht+3*h,Yt=D-Ct+3*h,U=z-mt+3*h,de=E-1+4*h,ie=R-1+4*h,L=D-1+4*h,w=z-1+4*h,V=m&255,X=f&255,Q=x&255,dt=b&255,gt=o[V+o[X+o[Q+o[dt]]]]%32,tt=o[V+K+o[X+j+o[Q+wt+o[dt+pt]]]]%32,st=o[V+te+o[X+qt+o[Q+Kt+o[dt+Z]]]]%32,_t=o[V+$+o[X+ht+o[Q+Ct+o[dt+mt]]]]%32,Bt=o[V+1+o[X+1+o[Q+1+o[dt+1]]]]%32;let yt=.6-E*E-R*R-D*D-z*z;yt<0?c=0:(yt*=yt,c=yt*yt*this._dot4(s[gt],E,R,D,z));let xt=.6-zt*zt-se*se-et*et-rt*rt;xt<0?u=0:(xt*=xt,u=xt*xt*this._dot4(s[tt],zt,se,et,rt));let Nt=.6-lt*lt-ct*ct-ft*ft-Vt*Vt;Nt<0?d=0:(Nt*=Nt,d=Nt*Nt*this._dot4(s[st],lt,ct,ft,Vt));let Wt=.6-ut*ut-Ot*Ot-Yt*Yt-U*U;Wt<0?p=0:(Wt*=Wt,p=Wt*Wt*this._dot4(s[_t],ut,Ot,Yt,U));let Jt=.6-de*de-ie*ie-L*L-w*w;return Jt<0?g=0:(Jt*=Jt,g=Jt*Jt*this._dot4(s[Bt],de,ie,L,w)),27*(c+u+d+p+g)}_dot(t,e,i){return t[0]*e+t[1]*i}_dot3(t,e,i,n){return t[0]*e+t[1]*i+t[2]*n}_dot4(t,e,i,n,s){return t[0]*e+t[1]*i+t[2]*n+t[3]*s}}class fn extends cs{constructor(t,e,i=512,n=512,s,r,o){super(),this.width=i,this.height=n,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=B_(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Je(this.width,this.height,{type:Qe,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new be({defines:Object.assign({},Jr.defines),uniforms:Di.clone(Jr.uniforms),vertexShader:Jr.vertexShader,fragmentShader:Jr.fragmentShader,blending:si,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new hm,this.normalMaterial.blending=si,this.pdMaterial=new be({defines:Object.assign({},Qr.defines),uniforms:Di.clone(Qr.uniforms),vertexShader:Qr.vertexShader,fragmentShader:Qr.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new be({defines:Object.assign({},jr.defines),uniforms:Di.clone(jr.uniforms),vertexShader:jr.vertexShader,fragmentShader:jr.fragmentShader,blending:si}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new be({uniforms:Di.clone(bs.uniforms),vertexShader:bs.vertexShader,fragmentShader:bs.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:ql,blendDst:Na,blendEquation:mn,blendSrcAlpha:Xl,blendDstAlpha:Na,blendEquationAlpha:mn}),this.blendMaterial=new be({uniforms:Di.clone(Dl.uniforms),vertexShader:Dl.vertexShader,fragmentShader:Dl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Od,blendSrc:ql,blendDst:Na,blendEquation:mn,blendSrcAlpha:Xl,blendDstAlpha:Na,blendEquationAlpha:mn}),this._fsQuad=new lr(null),this._originalClearColor=new St,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),r!==void 0&&this.updateGtaoMaterial(r),o!==void 0&&this.updatePdMaterial(o)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new la,this.depthTexture.format=ss,this.depthTexture.type=oa,this.normalRenderTarget=new Je(this.width,this.height,{minFilter:Ve,magFilter:Ve,type:Qe,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const i=this.normalTexture?1:0,n=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=n,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=n,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Kf(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case fn.OUTPUT.Off:break;case fn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=si,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case fn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=si,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case fn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=si,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case fn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case fn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=si,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case fn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=si,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,i,n,s){t.getClearColor(this._originalClearColor);const r=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,n!=null&&(t.setClearColor(n),t.setClearAlpha(s||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=o,t.setClearColor(this._originalClearColor),t.setClearAlpha(r)}_renderOverride(t,e,i,n,s){t.getClearColor(this._originalClearColor);const r=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,n=e.clearColor||n,s=e.clearAlpha||s,n!=null&&(t.setClearColor(n),t.setClearAlpha(s||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=o,t.setClearColor(this._originalClearColor),t.setClearAlpha(r)}_overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,e.push(i))})}_restoreVisibility(){const t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){const e=new V_,i=t*t*4,n=new Uint8Array(i);for(let r=0;r<t;r++)for(let o=0;o<t;o++){const l=r,h=o;n[(r*t+o)*4]=(e.noise(l,h)*.5+.5)*255,n[(r*t+o)*4+1]=(e.noise(l+t,h)*.5+.5)*255,n[(r*t+o)*4+2]=(e.noise(l,h+t)*.5+.5)*255,n[(r*t+o)*4+3]=(e.noise(l+t,h+t)*.5+.5)*255}const s=new Io(n,t,t,Ki,Ei);return s.wrapS=Es,s.wrapT=Es,s.needsUpdate=!0,s}}fn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const $r={defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new at(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		void SMAAEdgeDetectionVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0,  1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4(  1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 2 ] = texcoord.xyxy + resolution.xyxy * vec4( -2.0, 0.0, 0.0,  2.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAAEdgeDetectionVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		vec4 SMAAColorEdgeDetectionPS( vec2 texcoord, vec4 offset[3], sampler2D colorTex ) {
			vec2 threshold = vec2( SMAA_THRESHOLD, SMAA_THRESHOLD );

			// Calculate color deltas:
			vec4 delta;
			vec3 C = texture2D( colorTex, texcoord ).rgb;

			vec3 Cleft = texture2D( colorTex, offset[0].xy ).rgb;
			vec3 t = abs( C - Cleft );
			delta.x = max( max( t.r, t.g ), t.b );

			vec3 Ctop = texture2D( colorTex, offset[0].zw ).rgb;
			t = abs( C - Ctop );
			delta.y = max( max( t.r, t.g ), t.b );

			// We do the usual threshold:
			vec2 edges = step( threshold, delta.xy );

			// Then discard if there is no edge:
			if ( dot( edges, vec2( 1.0, 1.0 ) ) == 0.0 )
				discard;

			// Calculate right and bottom deltas:
			vec3 Cright = texture2D( colorTex, offset[1].xy ).rgb;
			t = abs( C - Cright );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Cbottom  = texture2D( colorTex, offset[1].zw ).rgb;
			t = abs( C - Cbottom );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the maximum delta in the direct neighborhood:
			float maxDelta = max( max( max( delta.x, delta.y ), delta.z ), delta.w );

			// Calculate left-left and top-top deltas:
			vec3 Cleftleft  = texture2D( colorTex, offset[2].xy ).rgb;
			t = abs( C - Cleftleft );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Ctoptop = texture2D( colorTex, offset[2].zw ).rgb;
			t = abs( C - Ctoptop );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the final maximum delta:
			maxDelta = max( max( maxDelta, delta.z ), delta.w );

			// Local contrast adaptation in action:
			edges.xy *= step( 0.5 * maxDelta, delta.xy );

			return vec4( edges, 0.0, 0.0 );
		}

		void main() {

			gl_FragColor = SMAAColorEdgeDetectionPS( vUv, vOffset, tDiffuse );

		}`},to={defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new at(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];
		varying vec2 vPixcoord;

		void SMAABlendingWeightCalculationVS( vec2 texcoord ) {
			vPixcoord = texcoord / resolution;

			// We will use these offsets for the searches later on (see @PSEUDO_GATHER4):
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.25, 0.125, 1.25, 0.125 ); // WebGL port note: Changed sign in Y and W components
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.125, 0.25, -0.125, -1.25 ); // WebGL port note: Changed sign in Y and W components

			// And these for the searches, they indicate the ends of the loops:
			vOffset[ 2 ] = vec4( vOffset[ 0 ].xz, vOffset[ 1 ].yw ) + vec4( -2.0, 2.0, -2.0, 2.0 ) * resolution.xxyy * float( SMAA_MAX_SEARCH_STEPS );

		}

		void main() {

			vUv = uv;

			SMAABlendingWeightCalculationVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) texture2D( tex, coord + float( offset ) * resolution, 0.0 )

		uniform sampler2D tDiffuse;
		uniform sampler2D tArea;
		uniform sampler2D tSearch;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[3];
		varying vec2 vPixcoord;

		#if __VERSION__ == 100
		vec2 round( vec2 x ) {
			return sign( x ) * floor( abs( x ) + 0.5 );
		}
		#endif

		float SMAASearchLength( sampler2D searchTex, vec2 e, float bias, float scale ) {
			// Not required if searchTex accesses are set to point:
			// float2 SEARCH_TEX_PIXEL_SIZE = 1.0 / float2(66.0, 33.0);
			// e = float2(bias, 0.0) + 0.5 * SEARCH_TEX_PIXEL_SIZE +
			//     e * float2(scale, 1.0) * float2(64.0, 32.0) * SEARCH_TEX_PIXEL_SIZE;
			e.r = bias + e.r * scale;
			return 255.0 * texture2D( searchTex, e, 0.0 ).r;
		}

		float SMAASearchXLeft( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			/**
				* @PSEUDO_GATHER4
				* This texcoord has been offset by (-0.25, -0.125) in the vertex shader to
				* sample between edge, thus fetching four edges in a row.
				* Sampling with different offsets in each direction allows to disambiguate
				* which edges are active from the four fetched ones.
				*/
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x > end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			// We correct the previous (-0.25, -0.125) offset we applied:
			texcoord.x += 0.25 * resolution.x;

			// The searches are bias by 1, so adjust the coords accordingly:
			texcoord.x += resolution.x;

			// Disambiguate the length added by the last step:
			texcoord.x += 2.0 * resolution.x; // Undo last step
			texcoord.x -= resolution.x * SMAASearchLength(searchTex, e, 0.0, 0.5);

			return texcoord.x;
		}

		float SMAASearchXRight( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x < end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			texcoord.x -= 0.25 * resolution.x;
			texcoord.x -= resolution.x;
			texcoord.x -= 2.0 * resolution.x;
			texcoord.x += resolution.x * SMAASearchLength( searchTex, e, 0.5, 0.5 );

			return texcoord.x;
		}

		float SMAASearchYUp( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y > end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y -= 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y; // WebGL port note: Changed sign
			texcoord.y -= 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y * SMAASearchLength( searchTex, e.gr, 0.0, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		float SMAASearchYDown( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y < end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y += 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y; // WebGL port note: Changed sign
			texcoord.y += 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y * SMAASearchLength( searchTex, e.gr, 0.5, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		vec2 SMAAArea( sampler2D areaTex, vec2 dist, float e1, float e2, float offset ) {
			// Rounding prevents precision errors of bilinear filtering:
			vec2 texcoord = float( SMAA_AREATEX_MAX_DISTANCE ) * round( 4.0 * vec2( e1, e2 ) ) + dist;

			// We do a scale and bias for mapping to texel space:
			texcoord = SMAA_AREATEX_PIXEL_SIZE * texcoord + ( 0.5 * SMAA_AREATEX_PIXEL_SIZE );

			// Move to proper place, according to the subpixel offset:
			texcoord.y += SMAA_AREATEX_SUBTEX_SIZE * offset;

			return texture2D( areaTex, texcoord, 0.0 ).rg;
		}

		vec4 SMAABlendingWeightCalculationPS( vec2 texcoord, vec2 pixcoord, vec4 offset[ 3 ], sampler2D edgesTex, sampler2D areaTex, sampler2D searchTex, ivec4 subsampleIndices ) {
			vec4 weights = vec4( 0.0, 0.0, 0.0, 0.0 );

			vec2 e = texture2D( edgesTex, texcoord ).rg;

			if ( e.g > 0.0 ) { // Edge at north
				vec2 d;

				// Find the distance to the left:
				vec2 coords;
				coords.x = SMAASearchXLeft( edgesTex, searchTex, offset[ 0 ].xy, offset[ 2 ].x );
				coords.y = offset[ 1 ].y; // offset[1].y = texcoord.y - 0.25 * resolution.y (@CROSSING_OFFSET)
				d.x = coords.x;

				// Now fetch the left crossing edges, two at a time using bilinear
				// filtering. Sampling at -0.25 (see @CROSSING_OFFSET) enables to
				// discern what value each edge has:
				float e1 = texture2D( edgesTex, coords, 0.0 ).r;

				// Find the distance to the right:
				coords.x = SMAASearchXRight( edgesTex, searchTex, offset[ 0 ].zw, offset[ 2 ].y );
				d.y = coords.x;

				// We want the distances to be in pixel units (doing this here allow to
				// better interleave arithmetic and memory accesses):
				d = d / resolution.x - pixcoord.x;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the right crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 1, 0 ) ).r;

				// Ok, we know how this pattern looks like, now it is time for getting
				// the actual area:
				weights.rg = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.y ) );
			}

			if ( e.r > 0.0 ) { // Edge at west
				vec2 d;

				// Find the distance to the top:
				vec2 coords;

				coords.y = SMAASearchYUp( edgesTex, searchTex, offset[ 1 ].xy, offset[ 2 ].z );
				coords.x = offset[ 0 ].x; // offset[1].x = texcoord.x - 0.25 * resolution.x;
				d.x = coords.y;

				// Fetch the top crossing edges:
				float e1 = texture2D( edgesTex, coords, 0.0 ).g;

				// Find the distance to the bottom:
				coords.y = SMAASearchYDown( edgesTex, searchTex, offset[ 1 ].zw, offset[ 2 ].w );
				d.y = coords.y;

				// We want the distances to be in pixel units:
				d = d / resolution.y - pixcoord.y;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the bottom crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 0, 1 ) ).g;

				// Get the area for this direction:
				weights.ba = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.x ) );
			}

			return weights;
		}

		void main() {

			gl_FragColor = SMAABlendingWeightCalculationPS( vUv, vPixcoord, vOffset, tDiffuse, tArea, tSearch, ivec4( 0.0 ) );

		}`},Il={uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new at(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		void SMAANeighborhoodBlendingVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0, 1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( 1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAANeighborhoodBlendingVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tColor;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		vec4 SMAANeighborhoodBlendingPS( vec2 texcoord, vec4 offset[ 2 ], sampler2D colorTex, sampler2D blendTex ) {
			// Fetch the blending weights for current pixel:
			vec4 a;
			a.xz = texture2D( blendTex, texcoord ).xz;
			a.y = texture2D( blendTex, offset[ 1 ].zw ).g;
			a.w = texture2D( blendTex, offset[ 1 ].xy ).a;

			// Is there any blending weight with a value greater than 0.0?
			if ( dot(a, vec4( 1.0, 1.0, 1.0, 1.0 )) < 1e-5 ) {
				return texture2D( colorTex, texcoord, 0.0 );
			} else {
				// Up to 4 lines can be crossing a pixel (one through each edge). We
				// favor blending by choosing the line with the maximum weight for each
				// direction:
				vec2 offset;
				offset.x = a.a > a.b ? a.a : -a.b; // left vs. right
				offset.y = a.g > a.r ? -a.g : a.r; // top vs. bottom // WebGL port note: Changed signs

				// Then we go in the direction that has the maximum weight:
				if ( abs( offset.x ) > abs( offset.y )) { // horizontal vs. vertical
					offset.y = 0.0;
				} else {
					offset.x = 0.0;
				}

				// Fetch the opposite color and lerp by hand:
				vec4 C = texture2D( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = texture2D( colorTex, texcoord, 0.0 );
				float s = abs( offset.x ) > abs( offset.y ) ? abs( offset.x ) : abs( offset.y );

				// WebGL port note: Added gamma correction
				C.xyz = pow(C.xyz, vec3(2.2));
				Cop.xyz = pow(Cop.xyz, vec3(2.2));
				vec4 mixed = mix(C, Cop, s);
				mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));

				return mixed;
			}
		}

		void main() {

			gl_FragColor = SMAANeighborhoodBlendingPS( vUv, vOffset, tColor, tDiffuse );

		}`};class W_ extends cs{constructor(){super(),this._edgesRT=new Je(1,1,{depthBuffer:!1,type:Qe}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new Je(1,1,{depthBuffer:!1,type:Qe}),this._weightsRT.texture.name="SMAAPass.weights";const t=this,e=new Image;e.src=this._getAreaTexture(),e.onload=function(){t._areaTexture.needsUpdate=!0},this._areaTexture=new ri,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=e,this._areaTexture.minFilter=li,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;const i=new Image;i.src=this._getSearchTexture(),i.onload=function(){t._searchTexture.needsUpdate=!0},this._searchTexture=new ri,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=i,this._searchTexture.magFilter=Ve,this._searchTexture.minFilter=Ve,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=Di.clone($r.uniforms),this._materialEdges=new be({defines:Object.assign({},$r.defines),uniforms:this._uniformsEdges,vertexShader:$r.vertexShader,fragmentShader:$r.fragmentShader}),this._uniformsWeights=Di.clone(to.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new be({defines:Object.assign({},to.defines),uniforms:this._uniformsWeights,vertexShader:to.vertexShader,fragmentShader:to.fragmentShader}),this._uniformsBlend=Di.clone(Il.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new be({uniforms:this._uniformsBlend,vertexShader:Il.vertexShader,fragmentShader:Il.fragmentShader}),this._fsQuad=new lr(null)}render(t,e,i){this._uniformsEdges.tDiffuse.value=i.texture,this._fsQuad.material=this._materialEdges,t.setRenderTarget(this._edgesRT),this.clear&&t.clear(),this._fsQuad.render(t),this._fsQuad.material=this._materialWeights,t.setRenderTarget(this._weightsRT),this.clear&&t.clear(),this._fsQuad.render(t),this._uniformsBlend.tColor.value=i.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(),this._fsQuad.render(t))}setSize(t,e){this._edgesRT.setSize(t,e),this._weightsRT.setSize(t,e),this._materialEdges.uniforms.resolution.value.set(1/t,1/e),this._materialWeights.uniforms.resolution.value.set(1/t,1/e),this._materialBlend.uniforms.resolution.value.set(1/t,1/e)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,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"}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}}const eo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class X_ extends cs{constructor(){super(),this.isOutputPass=!0,this.uniforms=Di.clone(eo.uniforms),this.material=new xf({name:eo.name,uniforms:this.uniforms,vertexShader:eo.vertexShader,fragmentShader:eo.fragmentShader}),this._fsQuad=new lr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},he.getTransfer(this._outputColorSpace)===_e&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Gc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Vc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Wc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Po?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===qc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Yc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Xc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Ao={low:{label:v("低"),post:!1,ao:!1,msaa:0,smaa:!1,shadow:1024,pr:1},medium:{label:v("中"),post:!0,ao:!1,msaa:0,smaa:!0,shadow:2048,pr:1.25},high:{label:v("高"),post:!0,ao:!1,msaa:4,smaa:!1,shadow:4096,pr:1.5},ultra:{label:v("极致"),post:!0,ao:!0,msaa:4,smaa:!1,shadow:4096,pr:2}};class q_ extends fn{_overrideVisibility(){super._overrideVisibility();const t=this._visibilityCache;this.scene.traverse(e=>{const i=e.material;e.visible&&(e.isSprite||i&&!Array.isArray(i)&&i.transparent&&!i.depthWrite)&&(t.push(e),e.visible=!1)})}}const Y_={uniforms:{tDiffuse:{value:null},uTime:{value:0},uVignette:{value:.32},uSat:{value:1.12},uLift:{value:new I(.006,.01,.022)},uGain:{value:new I(1.03,1,.96)},uCA:{value:.0016},uGrain:{value:.018},uHurt:{value:0},uFlash:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime; uniform float uVignette; uniform float uSat; uniform vec3 uLift; uniform vec3 uGain;
    uniform float uCA; uniform float uGrain; uniform float uHurt; uniform float uFlash;
    varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec2 c = vUv - 0.5;
      float r2 = dot(c, c);
      vec2 off = c * r2 * uCA * 8.0;
      vec3 col;
      col.r = texture2D(tDiffuse, vUv - off).r;
      col.g = texture2D(tDiffuse, vUv).g;
      col.b = texture2D(tDiffuse, vUv + off).b;
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(l), col, uSat);
      col = col * uGain + uLift * (1.0 - smoothstep(0.0, 0.6, l));
      float vig = smoothstep(0.85, 0.2, r2 * (1.0 + uVignette * 2.0));
      col *= mix(1.0, vig, uVignette * 1.6);
      col = mix(col, col * vec3(1.4, 0.35, 0.3), uHurt * smoothstep(0.05, 0.5, r2));
      col += vec3(1.0, 0.95, 0.85) * uFlash;
      col += (h(vUv * 917.0 + fract(uTime) * 31.0) - 0.5) * uGrain * (0.4 + l);
      gl_FragColor = vec4(max(col, 0.0), 1.0);
    }`};class K_{constructor(t,e,i){this.renderer=t,this.scene=e,this.camera=i,this.quality="high",this.composer=null,this.hurt=0,this.flash=0}setQuality(t,e){var l,h,c;const i=Ao[t]||Ao.high;this.quality=t;const n=this.renderer;if(n.setPixelRatio(Math.min(devicePixelRatio,i.pr)),e&&(e.shadow.mapSize.set(i.shadow,i.shadow),(l=e.shadow.map)==null||l.dispose(),e.shadow.map=null),(c=(h=this.composer)==null?void 0:h.dispose)==null||c.call(h),this.composer=null,!i.post)return;const s=n.getDrawingBufferSize(new at),r=new Je(s.x,s.y,{type:Qe,samples:i.msaa}),o=new F_(n,r);if(o.setPixelRatio(n.getPixelRatio()),o.setSize(innerWidth,innerHeight),o.addPass(new O_(this.scene,this.camera)),i.ao){const u=new q_(this.scene,this.camera,innerWidth,innerHeight);u.blendIntensity=.85,u.updateGtaoMaterial({radius:1.6,distanceExponent:1.2,thickness:1.5,scale:1,samples:12}),u.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12}),o.addPass(u)}this.bloom=new da(new at(innerWidth,innerHeight),.42,.5,1.5),o.addPass(this.bloom),this.grade=new Yf(Y_),o.addPass(this.grade),o.addPass(new X_),i.smaa&&o.addPass(new W_),this.composer=o}resize(){var t,e;(t=this.composer)==null||t.setPixelRatio(this.renderer.getPixelRatio()),(e=this.composer)==null||e.setSize(innerWidth,innerHeight)}render(t,e){if(this.hurt=Math.max(0,this.hurt-t*1.6),this.flash=Math.max(0,this.flash-t*4),!this.composer){this.renderer.render(this.scene,this.camera);return}const i=this.grade.uniforms;i.uTime.value=e,i.uHurt.value=this.hurt,i.uFlash.value=this.flash,this.composer.render(t)}}const Z_={slime:{name:v("蚀影史莱姆"),hp:40,dmg:8,speed:3.4,aggro:14,radius:.7,height:1.2,coins:3,reach:2.8,windup:.5},wolf:{name:v("蚀影狼"),hp:70,dmg:13,speed:6.6,aggro:20,radius:.8,height:1.3,coins:6,reach:6,windup:.65},golem:{name:v("晶甲魔像"),hp:280,dmg:26,speed:2.3,aggro:17,radius:1.5,height:3.6,coins:30,reach:4.2,windup:1.1,elite:!0}},Ad={meadow:{body:3877466,glow:16732120},forest:{body:2046515,glow:6160304},canyon:{body:4858904,glow:16747050},snow:{body:2768222,glow:8378623},crystal:{body:3811942,glow:11832575}},ar=a=>ma(new Se(a),14207231,.5,2.4);function Le(a,t,e,i=0,n=0,s=0){const r=new At(a,t);return r.position.set(i,n,s),r.castShadow=!0,e.add(r),r}function J_(a){const t=new jt,e=new jt;t.add(e);const i=ar({color:a.body,roughness:.12,metalness:0,transparent:!0,opacity:.86,emissive:a.glow,emissiveIntensity:.12}),n=new Se({color:0,emissive:a.glow,emissiveIntensity:3.2}),s=new Se({color:16777215,emissive:16777215,emissiveIntensity:1.4}),r=new Se({color:656914});Le(new qe(.62,28,20),i,e,0,.55,0).scale.set(1,.85,1),Le(new qe(.42,20,14),i,e,0,.98,-.05).scale.set(1,.7,1),Le(new Uo(.2,1),n,e,0,.6,0);for(const l of[-1,1])Le(new qe(.11,14,10),s,e,l*.2,.78,.5).scale.set(.9,1.2,.5),Le(new qe(.055,10,8),r,e,l*.19,.76,.56);return t.userData.anim={body:e,eyes:s,core:n},t}function j_(a){const t=new jt,e=ar({color:a.body,roughness:.65}),i=ar({color:1183516,roughness:.7}),n=new Se({color:0,emissive:a.glow,emissiveIntensity:2.4}),s=new Se({color:0,emissive:16726634,emissiveIntensity:2}),r=new jt;r.position.y=.85,t.add(r),Le(new qe(.34,20,14),e,r,0,0,0).scale.set(1,.95,2),Le(new qe(.36,18,12),i,r,0,.12,.38).scale.set(1.05,1,1);for(let c=0;c<5;c++){const u=Le(new Ni(.07,.36,8),c%2?n:i,r,0,.36-c*.02,.4-c*.2);u.rotation.x=-.6}const o=new jt;o.position.set(0,.28,.82),r.add(o),Le(new qe(.24,18,14),e,o).scale.set(1,.95,1.15),Le(new Ni(.13,.36,14),e,o,0,-.06,.3).rotation.x=Math.PI/2,Le(new qe(.05,8,6),i,o,0,-.05,.48);for(const c of[-1,1])Le(new Ni(.08,.24,10),i,o,c*.13,.22,-.02).rotation.z=-c*.25,Le(new qe(.045,10,8),s,o,c*.11,.06,.2).scale.set(1.3,.7,.6);const l=new jt;l.position.set(0,.1,-.66),r.add(l),Le(new Ni(.12,.7,12),i,l,0,0,-.3).rotation.x=-Math.PI/2-.4;const h=[];for(const[c,u]of[[-.18,.45],[.18,.45],[-.18,-.45],[.18,-.45]]){const d=new jt;d.position.set(c,-.08,u),r.add(d),Le(new Ui(.06,.08,.72,10),e,d,0,-.36,0),Le(new qe(.08,10,8),i,d,0,-.74,.04).scale.set(1,.6,1.4),h.push(d)}return t.userData.anim={body:r,head:o,tail:l,legs:h,eyes:s,glow:n},t}function Q_(a){const t=new jt,e=ar({color:6117478,roughness:.92,flatShading:!0}),i=ar({color:4867666,roughness:.95,flatShading:!0}),n=new Se({color:1714746,emissive:a.glow,emissiveIntensity:2.2,roughness:.2,metalness:.1}),s=new jt;s.position.y=1.9,t.add(s),Le(new ts(1.05,0),e,s).scale.set(1.15,1,.9),Le(new ts(.55,0),i,s,0,1.05,.15),Le(new Fo(.32,0),n,s,0,.1,.82);for(const l of[-1,1])Le(new qe(.07,8,6),n,s,l*.18,1.1,.62);for(let l=0;l<6;l++)Le(new Ni(.18+l%2*.08,.9+l%3*.3,6),n,s,(l-2.5)*.32,.75+l%2*.2,-.55).rotation.set(-.5,0,(l-2.5)*.25);const r=[];for(const l of[-1,1]){const h=new jt;h.position.set(l*1.25,.45,0),s.add(h),Le(new ts(.45,0),i,h,0,-.35,0),Le(new ts(.62,0),e,h,0,-1.15,.1),Le(new Ni(.12,.5,6),n,h,l*.25,-.1,-.1).rotation.z=-l*.8,r.push(h)}const o=[];for(const l of[-1,1]){const h=new jt;h.position.set(l*.55,-.8,0),s.add(h),Le(new ts(.5,0),i,h,0,-.55,0),o.push(h)}return t.userData.anim={body:s,arms:r,legs:o,glow:n},t}const $_={slime:J_,wolf:j_,golem:Q_},tM=new Ls(.85,1,48).rotateX(-Math.PI/2),eM=new No(1,48).rotateX(-Math.PI/2);class Cd{constructor(t,e,i,n,s=1,r="meadow"){const o=Z_[e];if(this.g=t,this.kind=e,this.def=o,this.level=s,this.maxHp=Math.round(o.hp*(1+(s-1)*.35)),this.hp=this.maxHp,this.dmg=Math.round(o.dmg*(1+(s-1)*.2)),this.name=o.name,this.radius=o.radius,this.height=o.height,this.hostile=!0,this.alive=!0,this.elite=!!o.elite,this.obj=$_[e](Ad[r]||Ad.meadow),this.obj.position.set(i,vt(i,n),n),this.obj.rotation.y=Math.random()*6.28,this.pos=this.obj.position,this.home={x:i,z:n},this.state="idle",this.t=Math.random()*3,this.k=0,this.vel=new I,this.atkDir=new I,this.hitDone=!1,this.seenT=0,this.lastHit=-99,this.wander=null,this.phase=Math.random()*10,this.anim=this.obj.userData.anim,t.scene.add(this.obj),e==="golem"){this.tele=new jt;const l=new mi({color:16726586,transparent:!0,opacity:.8,depthWrite:!1,blending:Ze,polygonOffset:!0,polygonOffsetFactor:-4}),h=new mi({color:16726586,transparent:!0,opacity:.18,depthWrite:!1,blending:Ze,polygonOffset:!0,polygonOffsetFactor:-4});this.teleRing=new At(tM,l),this.teleFill=new At(eM,h),this.tele.add(this.teleRing,this.teleFill),this.tele.visible=!1,t.scene.add(this.tele)}}get aggroed(){return this.alive&&(this.state==="chase"||this.state==="windup"||this.state==="attack"||this.state==="recover"||this.state==="hurt")}dispose(){this.g.scene.remove(this.obj),this.tele&&this.g.scene.remove(this.tele)}onHit(t,e,i){this.hp-=t,this.lastHit=this.g.clock;const n=(i.knock??6)*(this.elite?.25:1);if(this.vel.x+=e.x*n,this.vel.z+=e.z*n,this.hp<=0){this.die();return}(!this.elite||i.heavy)&&(this.state!=="attack"||!this.elite)&&(this.state="hurt",this.t=this.elite?.35:.28),this.state==="idle"&&(this.state="chase"),this.tele&&this.state==="hurt"&&(this.tele.visible=!1)}die(){this.alive=!1,this.state="dead",this.t=.7,this.tele&&(this.tele.visible=!1)}update(t){const e=this.g,i=e.player,n=i.pos,s=this.obj,r=this.anim;if(this.phase+=t,this.state==="dead"){this.t-=t;const A=Math.max(.01,this.t/.7);return s.scale.setScalar(this.kind==="slime"?A:.4+A*.6),s.position.y+=t*(this.kind==="slime"?-.5:.6),s.rotation.y+=t*4,this.t>0}const o=n.x-s.position.x,l=n.z-s.position.z,h=Math.hypot(o,l),c=this.def,u=e.combat.playerAlive&&!e.busyForCombat();this.t-=t;let d=0,p=null;switch(this.state){case"idle":{if(u&&h<c.aggro&&Math.abs(n.y-s.position.y)<8){this.state="chase",e.audio.play(this.kind==="wolf"?"growl":"gloom");break}if(this.t<=0){this.t=2+Math.random()*4;const A=Math.random()*6.28,M=Math.random()*8;this.wander=Math.random()<.6?{x:this.home.x+Math.cos(A)*M,z:this.home.z+Math.sin(A)*M}:null}if(this.wander){const A=this.wander.x-s.position.x,M=this.wander.z-s.position.z;Math.hypot(A,M)>.5?(d=c.speed*.3,p=Math.atan2(A,M)):this.wander=null}break}case"chase":{const A=Math.hypot(s.position.x-this.home.x,s.position.z-this.home.z);if(!u||h>c.aggro*2.4||A>70){this.state="idle",this.wander={x:this.home.x,z:this.home.z},this.t=6;break}if(p=Math.atan2(o,l),h<c.reach&&this.t<=0){this.state="windup",this.t=c.windup,this.atkDir.set(o/(h||1),0,l/(h||1)),e.audio.play(this.kind==="golem"?"golemCharge":"windup");break}this.kind==="wolf"&&h<4?d=-c.speed*.25:d=h>this.radius+1.1?c.speed:0;break}case"windup":{p=Math.atan2(o,l),this.kind!=="golem"&&this.atkDir.set(o/(h||1),0,l/(h||1)),this.t<=0&&(this.state="attack",this.hitDone=!1,this.kind==="slime"?(this.t=.5,this.vel.set(this.atkDir.x*8.5,0,this.atkDir.z*8.5)):this.kind==="wolf"?(this.t=.38,this.vel.set(this.atkDir.x*15,0,this.atkDir.z*15),e.audio.play("bite")):(this.t=.5,this._slam()));break}case"attack":{this.kind!=="golem"&&!this.hitDone&&h<this.radius+.75&&Math.abs(n.y-s.position.y)<1.6&&(this.hitDone=!0,e.combat.hurtPlayer(this.dmg,s.position,this.kind==="wolf"?9:7)),this.t<=0&&(this.state="recover",this.t=this.kind==="golem"?1.4:.7+Math.random()*.6);break}case"recover":this.t<=0&&(this.state="chase",this.t=.4+Math.random()*.8);break;case"hurt":this.t<=0&&(this.state="chase",this.t=.5);break}p!==null&&(s.rotation.y=qi(s.rotation.y,p,Math.min(1,t*(this.state==="windup"?3:7))));const g=Math.sin(s.rotation.y),y=Math.cos(s.rotation.y);let m=this.vel.x+g*d,f=this.vel.z+y*d;this.kind==="wolf"&&this.state==="chase"&&h<4.5&&(m+=-y*c.speed*.5*Math.sign(Math.sin(this.phase*.7)),f+=g*c.speed*.5*Math.sign(Math.sin(this.phase*.7)));const x=s.position.x+m*t,b=s.position.z+f*t,_=vt(x,b);_>pi(x,b)-.5&&_-vt(s.position.x,s.position.z)<1.2?(s.position.x=x,s.position.z=b):(this.vel.set(0,0,0),this.wander=null),e.world.colliders.resolve(s.position,this.radius*.7,this.height);const S=this.state==="attack"?1.5:7;this.vel.x*=Math.max(0,1-t*S),this.vel.z*=Math.max(0,1-t*S);let T=vt(s.position.x,s.position.z);if(this.kind==="slime"){const A=d>.5||this.state==="attack",M=this.phase*(this.state==="attack"?0:2.6)%1;let E=1,R=0;if(this.state==="windup")E=.65+Math.sin(this.phase*40)*.03;else if(this.state==="attack"){const D=1-this.t/.5;R=Math.sin(Math.min(1,D)*Math.PI)*1.5,E=1.25}else A?(R=Math.sin(M*Math.PI)*.45,E=1+Math.sin(M*Math.PI)*.18-(M<.1?.2:0)):E=1+Math.sin(this.phase*3)*.04;r.body.scale.set(1/Math.sqrt(E),E,1/Math.sqrt(E)),T+=R,r.core.emissiveIntensity=this.state==="windup"?6:3.2}else if(this.kind==="wolf"){const A=Math.hypot(m,f),M=Math.min(1,A/6);r.legs.forEach((E,R)=>{E.rotation.x=Math.sin(this.phase*(6+A*1.2)+(R%2?Math.PI:0)+(R>1?.6:0))*.7*M}),r.body.position.y=.85+Math.abs(Math.sin(this.phase*(6+A)))*.06*M-(this.state==="windup"?.22:0),r.body.rotation.x=this.state==="windup"?.15:this.state==="attack"?-.2:0,r.tail.rotation.y=Math.sin(this.phase*6)*.4,r.eyes.emissiveIntensity=this.state==="windup"?5+Math.sin(this.phase*50)*2:2,r.head.rotation.x=this.state==="idle"?Math.sin(this.phase)*.1+.15:-.05}else{const A=Math.hypot(m,f);r.legs.forEach((R,D)=>{R.rotation.x=Math.sin(this.phase*3+D*Math.PI)*.35*Math.min(1,A/2)}),r.body.position.y=1.9+Math.abs(Math.sin(this.phase*3))*.08*Math.min(1,A/2);const M=this.state==="windup"?1-Math.max(0,this.t)/this.def.windup:0,E=this.state==="attack"?1:0;if(r.arms.forEach(R=>{R.rotation.x=this.state==="windup"?-2.6*M:E?.4:Math.sin(this.phase*1.5)*.15}),r.glow.emissiveIntensity=this.state==="windup"?2.5+M*5:2.2,this.tele&&(this.tele.visible=this.state==="windup",this.tele.visible)){const R=s.position.x+this.atkDir.x*1.5,D=s.position.z+this.atkDir.z*1.5;this.tele.position.set(R,vt(R,D)+.15,D),this.teleRing.scale.setScalar(4.2),this.teleFill.scale.setScalar(Math.max(.05,M)*4.2)}}if(s.position.y=T,i.mode!=="swim"&&h<this.radius+.45&&Math.abs(n.y-T)<1.5){const A=this.radius+.45-h;n.x+=o/(h||1)*A,n.z+=l/(h||1)*A}return!0}_slam(){const t=this.g,e=this.obj,i=e.position.x+this.atkDir.x*1.5,n=e.position.z+this.atkDir.z*1.5,s=vt(i,n);t.combat.shockwave(i,s,n,4.6,16751210),t.fx.emit(i,s+.3,n,50,{color:12166282,speed:7,gravity:9,size:.7,up:1.2,life:1}),t.audio.play("slam");const r=t.player.pos;Math.hypot(r.x-i,r.z-n)<4.4&&r.y<s+1.3&&t.combat.hurtPlayer(this.dmg,{x:i,y:s,z:n},14),t.cam.shake=Math.max(t.cam.shake,Math.hypot(r.x-i,r.z-n)<20?.9:0)}}function iM(a,t){return rn(1+Math.floor(Math.max(0,Math.hypot(a,t)-460)/260),1,30)}const ta=a=>document.querySelector(a),nM={atk1:{dur:.34,hitAt:.42,dmg:14,arc:.3,reach:2.5,knock:5},atk2:{dur:.34,hitAt:.42,dmg:16,arc:.3,reach:2.5,knock:6},atk3:{dur:.56,hitAt:.5,dmg:26,arc:-1.1,reach:2.9,knock:11,heavy:!0}},zl=["atk1","atk2","atk3"],sM=new mi({color:16777215});class aM{constructor(t){this.N=18,this.base=[],this.tip=[],this.age=[];const e=new xe;this.pos=new Float32Array(this.N*2*3),this.alpha=new Float32Array(this.N*2),this.side=new Float32Array(this.N*2);for(let n=0;n<this.N;n++)this.side[n*2]=0,this.side[n*2+1]=1;e.setAttribute("position",new ge(this.pos,3)),e.setAttribute("alpha",new ge(this.alpha,1)),e.setAttribute("side",new ge(this.side,1));const i=[];for(let n=0;n<this.N-1;n++){const s=n*2;i.push(s,s+1,s+3,s,s+3,s+2)}e.setIndex(i),this.mat=new be({uniforms:{uCol:{value:new St(9430271)}},vertexShader:"attribute float alpha; attribute float side; varying float vA; varying float vS; void main(){ vA = alpha; vS = side; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform vec3 uCol; varying float vA; varying float vS; void main(){ float a = vA * smoothstep(0.0, 1.0, vS); vec3 c = mix(uCol, vec3(1.0), vS * vS) * (1.5 + vS * 2.5); gl_FragColor = vec4(c * a, a); }",transparent:!0,depthWrite:!1,blending:Ze,side:ai}),this.mesh=new At(e,this.mat),this.mesh.frustumCulled=!1,t.add(this.mesh)}push(t,e){this.base.unshift(t.clone()),this.tip.unshift(e.clone()),this.age.unshift(0),this.base.length>this.N&&(this.base.pop(),this.tip.pop(),this.age.pop())}update(t,e){e&&this.mat.uniforms.uCol.value.set(e);for(let n=0;n<this.age.length;n++)this.age[n]+=t;for(;this.age.length&&this.age[this.age.length-1]>.16;)this.base.pop(),this.tip.pop(),this.age.pop();const i=this.base.length;this.mesh.visible=i>1;for(let n=0;n<this.N;n++){const s=Math.min(n,i-1),r=this.base[s],o=this.tip[s];if(!r)continue;this.pos.set([r.x,r.y,r.z,o.x,o.y,o.z],n*6);const l=n<i?(1-this.age[s]/.16)*(1-n/this.N):0;this.alpha[n*2]=l,this.alpha[n*2+1]=l}this.mesh.geometry.attributes.position.needsUpdate=!0,this.mesh.geometry.attributes.alpha.needsUpdate=!0}}class rM{constructor(t){this.g=t,this.enemies=[],this.hp=this.maxHp,this.playerAlive=!0,this.invuln=0,this.lastHurt=-99,this.armedT=0,this.swing=null,this.queued=!1,this.comboStep=0,this.comboT=0,this.dodge=null,this.plunge=!1,this.trail=new aM(t.scene),this.rings=[],this.orbs=[],this.flashes=[],this.chests=[],this.nightT=2,this.inCombat=!1,this._v1=new I,this._v2=new I,this._v3=new I,this.hpFill=ta("#hp-fill"),this.hpGhost=ta("#hp-ghost"),this.hpText=ta("#hp-text"),this.barLayer=ta("#bars"),this.dmgLayer=ta("#dmg-layer"),this.barPool=[],this.dmgNums=[],this._ghost=1,this.ringGeo=new Ls(.82,1,64).rotateX(-Math.PI/2);const e=document.createElement("canvas");e.width=e.height=64;const i=e.getContext("2d"),n=i.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(140,255,170,0.9)"),n.addColorStop(1,"rgba(80,255,140,0)"),i.fillStyle=n,i.fillRect(0,0,64,64),this.orbMat=new Do({map:new uh(e),blending:Ze,depthWrite:!1,transparent:!0}),this.chestGeo=Pt([P(gn.Box(1.1,.6,.75),4864602,{y:.3}),P(gn.Box(1.14,.1,.79),10474495,{y:.5}),P(gn.Box(1.1,.3,.75),3811914,{y:.75}),P(gn.Box(1.14,.08,.79),10474495,{y:.88}),P(gn.Box(.15,.2,.05),15911244,{y:.62,z:.4})]);const s=t.world.frontier;s.onEnter=r=>this._chunkEnter(r),s.onLeave=r=>this._chunkLeave(r)}get maxHp(){return 100+this.g.state.data.feathers.length*6}get dmgMult(){return 1+this.g.state.data.shards.length*.045}targets(){const t=[];for(const e of this.enemies)e.alive&&t.push(e);for(const e of this.g.creatures.targets())t.push(e);return t}update(t,e){var c;const i=this.g,n=i.input,s=i.player;i.state.data;const r=this.playerAlive&&!i.busy()&&!s.frozen;if(this.invuln=Math.max(0,this.invuln-t),this.armedT=Math.max(0,this.armedT-t),r){const u=n.wasPressed("KeyJ")||n.attackClick;n.wasPressed("KeyQ")&&this._startDodge(),u&&((s.mode==="air"||s.mode==="glide")&&s.pos.y-vt(s.pos.x,s.pos.z)>1.6&&!this.plunge?this._startPlunge():s.mode==="ground"&&!this.dodge&&(this.swing?this.swing.t/this.swing.dur>.3&&(this.queued=!0):this._startSwing(zl[this.comboT>0?this.comboStep:0])))}if(this.swing){const u=this.swing;u.t+=t;const d=u.t/u.dur;if(!u.hit&&d>=u.def.hitAt&&(u.hit=!0,this._resolveSwing(u)),s.atkPose={kind:u.kind,k:Math.min(1,d)},d>=1){const p=zl.indexOf(u.kind);this.swing=null,s.moveScale=1,this.queued&&p<2&&s.mode==="ground"?(this.queued=!1,this._startSwing(zl[p+1])):(this.queued=!1,this.comboStep=p>=2?0:p+1,this.comboT=p>=2?0:.45,s.atkPose=null)}s.mode!=="ground"&&this.swing&&(this.swing=null,s.atkPose=null,s.moveScale=1)}else this.comboT>0&&(this.comboT-=t,this.comboT<=0&&(this.comboStep=0));this.dodge&&(this.dodge.t+=t,s.atkPose={kind:"roll",k:this.dodge.t/this.dodge.dur},this.dodge.t>=this.dodge.dur&&(this.dodge=null,s.atkPose=null)),this.plunge&&(s.atkPose={kind:"plunge",k:.15},(s.mode==="swim"||s.mode==="climb")&&(this.plunge=!1,s.atkPose=null)),s.char.setArmed(this.armedT>0||!!this.swing||this.plunge),(this.swing&&this.swing.t/this.swing.dur>.08&&this.swing.t/this.swing.dur<.9||this.plunge)&&(s.char.swordBase.getWorldPosition(this._v1),s.char.swordTip.getWorldPosition(this._v2),this.trail.push(this._v1,this._v2)),this.trail.update(e,((c=this.swing)==null?void 0:c.kind)==="atk3"?16767082:9430271),this.playerAlive&&i.clock-this.lastHurt>5&&this.hp<this.maxHp&&(this.hp=Math.min(this.maxHp,this.hp+t*(this.inCombat?2:7)));let l=!1;const h=s.pos;for(let u=this.enemies.length-1;u>=0;u--){const d=this.enemies[u],p=Math.hypot(d.pos.x-h.x,d.pos.z-h.z);if(p>170&&d.alive){d.obj.visible=p<400;continue}d.obj.visible=!0;const g=d.update(t);d.aggroed&&p<45&&(l=!0),g||(d.dispose(),this.enemies.splice(u,1))}this.inCombat=l,this._effects(t,e),this._nightSpawns(t),this._chestsUpdate(),this._ui(t)}_aimDir(){const t=this.g,e=t.player,i=t.input.axis(),n=t.cam.forward(),s=t.cam.right();let r=n.x*i.y+s.x*i.x,o=n.z*i.y+s.z*i.x;const l=Math.hypot(r,o);return l>.1?{x:r/l,z:o/l}:{x:Math.sin(e.yaw),z:Math.cos(e.yaw)}}_startSwing(t){const e=this.g,i=e.player,n=nM[t];this.swing={kind:t,def:n,dur:n.dur,t:0,hit:!1},this.armedT=4,i.moveScale=.12;const s=this._aimDir();let r=null,o=1/0;for(const c of this.targets()){const u=c.obj.position.x-i.pos.x,d=c.obj.position.z-i.pos.z,p=Math.hypot(u,d);if(p>6+c.radius||Math.abs(c.obj.position.y-i.pos.y)>3)continue;const g=(u*s.x+d*s.z)/(p||1);if(g<.2&&p>2)continue;const y=p-g*2-(c.hostile?1.5:0);y<o&&(o=y,r={dx:u,dz:d,d:p,t:c})}let l=s;r&&(l={x:r.dx/(r.d||1),z:r.dz/(r.d||1)}),i.yaw=Math.atan2(l.x,l.z),i.char.root.rotation.y=i.yaw;const h=r?rn(r.d-r.t.radius-1.2,0,3)*7:3.5;i.dash={vx:l.x*h,vz:l.z*h,t:.12},e.audio.play("swing",t==="atk3"?1:0)}_startPlunge(){const t=this.g,e=t.player;this.plunge=!0,this.armedT=4,e.vel.y=-34,e.vel.x*=.2,e.vel.z*=.2,e.mode==="glide"&&(e.mode="air"),t.audio.play("swing",1)}_startDodge(){const t=this.g,e=t.player;if(this.dodge||e.mode!=="ground"||e.stamina<.8)return;const i=t.input.axis();let n=this._aimDir();Math.hypot(i.x,i.y)<.1&&(n={x:-Math.sin(e.yaw),z:-Math.cos(e.yaw)}),this.swing=null,this.queued=!1,e.moveScale=1,this.dodge={t:0,dur:.42},this.invuln=Math.max(this.invuln,.34),e.stamina-=.9,e.yaw=Math.atan2(n.x,n.z),e.dash={vx:n.x*13,vz:n.z*13,t:.36},t.audio.play("dodge"),t.fx.emit(e.pos.x,e.pos.y+.2,e.pos.z,10,{color:14207144,speed:2.5,gravity:1,size:.5,up:.3})}onLand(){if(!this.plunge)return;const t=this.g,e=t.player;this.plunge=!1,e.atkPose=null;const i=e.pos;this.shockwave(i.x,i.y,i.z,4.2,9430271),t.fx.emit(i.x,i.y+.3,i.z,50,{color:10479871,speed:8,gravity:6,size:.55,up:1}),t.fx.emit(i.x,i.y+.2,i.z,30,{color:14207144,speed:5,gravity:8,size:.7,up:.8}),t.cam.shake=.8,t.audio.play("slam");for(const n of this.targets()){const s=n.obj.position.x-i.x,r=n.obj.position.z-i.z,o=Math.hypot(s,r);o>4+n.radius||Math.abs(n.obj.position.y-i.y)>2.5||this._damage(n,30,{x:s/(o||1),z:r/(o||1)},{knock:12,heavy:!0})}this.hitstop(.08)}_resolveSwing(t){const e=this.g,i=e.player,n=i.pos,s=Math.sin(i.yaw),r=Math.cos(i.yaw);let o=0;for(const l of this.targets()){const h=l.obj.position.x-n.x,c=l.obj.position.z-n.z,u=Math.hypot(h,c);u>t.def.reach+l.radius||Math.abs(l.obj.position.y-n.y)>2.2||(h*s+c*r)/(u||1)<t.def.arc&&u>l.radius+.4||(this._damage(l,t.def.dmg,{x:h/(u||1),z:c/(u||1)},t.def),o++)}o&&this.hitstop(t.kind==="atk3"?.09:.055)}_damage(t,e,i,n){const s=this.g,r=Math.random()<.15,o=Math.max(1,Math.round(e*this.dmgMult*(.9+Math.random()*.2)*(r?1.8:1))),l=t.alive;t.onHit(o,i,n);const h=t.obj.position,c=h.y+t.height*.6;s.fx.emit(h.x,c,h.z,r?26:14,{color:r?16769658:12579071,speed:r?9:6,gravity:6,size:.32,life:.45}),s.fx.emit(h.x,c,h.z,6,{color:16777215,speed:2,gravity:0,size:.9,life:.18}),this.flash(t.obj),this.number(h.x,c+.6,h.z,o,r?"crit":"hit"),s.cam.shake=Math.max(s.cam.shake,r?.45:.25),s.audio.play(r?"crit":"hit"),r&&(s.post.flash=.08),l&&!t.alive&&this._killed(t)}_killed(t){const e=this.g,i=t.obj.position;if(t instanceof Cd){const n=t.def.coins*t.level+Math.floor(Math.random()*3);e.state.addCoins(n),this.number(i.x,i.y+t.height+.6,i.z,`+${n} 🐚`,"coin"),e.fx.emit(i.x,i.y+t.height*.5,i.z,60,{color:11832575,speed:6,gravity:-1.5,size:.5,life:1.2}),e.fx.emit(i.x,i.y+t.height*.5,i.z,30,{color:16777215,speed:3,gravity:-3,size:.35,life:1.4}),e.audio.play("enemyDie"),Math.random()<(t.elite?1:.3)&&this._dropOrb(i.x,i.y+1,i.z,t.elite?40:15),t.elite&&(e.hud.toast(v("击败了 Lv.{0} {1}！",[t.level,t.name])),this.hitstop(.15))}else e.state.addCoins(1),this.number(i.x,i.y+t.height+.4,i.z,"+1 🐚","coin"),e.audio.play("poof")}hitstop(t){this.g.hitstop=Math.max(this.g.hitstop||0,t)}flash(t){const e=[];t.traverse(i=>{i.isMesh&&!i.userData.flashing&&(i.userData.flashing=!0,e.push([i,i.material]),i.material=sM)}),e.length&&this.flashes.push({list:e,t:.075})}hurtPlayer(t,e,i=6){const n=this.g,s=n.player;if(!this.playerAlive||n.cutscene)return;if(this.invuln>0){this.dodge&&(this.number(s.pos.x,s.pos.y+2.2,s.pos.z,v("闪避"),"dodge"),n.audio.play("perfect"));return}this.hp-=t,this.lastHurt=n.clock,this.invuln=.6,this.swing=null,this.queued=!1,s.moveScale=1;const r=s.pos.x-e.x,o=s.pos.z-e.z,l=Math.hypot(r,o)||1;s.dash={vx:r/l*i,vz:o/l*i,t:.18},s.hurtT=.32,n.post.hurt=1,n.cam.shake=Math.max(n.cam.shake,.55),n.audio.play("hurt"),this.number(s.pos.x,s.pos.y+2.2,s.pos.z,t,"player"),n.fx.emit(s.pos.x,s.pos.y+1.1,s.pos.z,16,{color:16738922,speed:5,gravity:6,size:.35,life:.5}),this.hp<=0&&this._die()}async _die(){const t=this.g,e=t.player,i=t.state.data;this.hp=0,this.playerAlive=!1,this.swing=null,this.dodge=null,this.plunge=!1,e.frozen=!0,e.animOverride="down",e.atkPose=null,t.audio.play("die"),t.hud.banner(v("你倒下了……"),v("星光会指引你回到营火旁"),2400),await t.wait(2.2),await t.fade(!0);const n=t.world.campfires.filter(l=>i.campfires.includes(l.id));let s=n[0]||t.world.campfires[0],r=1/0;for(const l of n){const h=Math.hypot(l.x-e.pos.x,l.z-e.pos.z);h<r&&(r=h,s=l)}const o=Math.min(i.coins,Math.min(50,Math.max(5,Math.floor(i.coins*.1))));t.state.addCoins(-o);for(const l of this.enemies)l.alive&&(l.state="idle",l.hp=l.maxHp);e.animOverride=null,await t.fastTravel(s,!0),this.hp=this.maxHp,this.playerAlive=!0,e.frozen=!1,t.hud.toast(v("在{0}醒来了。{1}",[s.name,o?v("遗失了 {0} 枚贝壳币。",[o]):""]),4e3)}shockwave(t,e,i,n,s){const r=new At(this.ringGeo,new mi({color:s,transparent:!0,opacity:1,blending:Ze,depthWrite:!1,side:ai}));r.position.set(t,e+.2,i),this.g.scene.add(r),this.rings.push({m:r,t:0,dur:.4,r:n})}_dropOrb(t,e,i,n){const s=new $a(this.orbMat);s.scale.setScalar(.9),s.position.set(t,e,i),this.g.scene.add(s),this.orbs.push({s,heal:n,t:0,vy:4})}_effects(t,e){const i=this.g,n=i.player.pos;for(let s=this.rings.length-1;s>=0;s--){const r=this.rings[s];r.t+=e;const o=r.t/r.dur;r.m.scale.setScalar(.3+o*r.r),r.m.material.opacity=1-o,o>=1&&(i.scene.remove(r.m),r.m.material.dispose(),this.rings.splice(s,1))}for(let s=this.flashes.length-1;s>=0;s--){const r=this.flashes[s];if(r.t-=e,r.t<=0){for(const[o,l]of r.list)o.material=l,o.userData.flashing=!1;this.flashes.splice(s,1)}}for(let s=this.orbs.length-1;s>=0;s--){const r=this.orbs[s],o=r.s;r.t+=t;const l=vt(o.position.x,o.position.z)+.8;r.vy-=9*t,o.position.y=Math.max(l,o.position.y+r.vy*t),o.position.y<=l&&(r.vy=Math.abs(r.vy)*.4),o.scale.setScalar(.8+Math.sin(r.t*6)*.12);const h=n.x-o.position.x,c=n.y+1-o.position.y,u=n.z-o.position.z,d=Math.hypot(h,c,u);if(d<5&&this.playerAlive){const p=Math.min(d,t*(6+(5-d)*4));o.position.x+=h/d*p,o.position.y+=c/d*p,o.position.z+=u/d*p}d<.9&&this.playerAlive?(this.hp=Math.min(this.maxHp,this.hp+r.heal),this.number(n.x,n.y+2.2,n.z,`+${r.heal}`,"heal"),i.audio.play("heal"),i.fx.emit(n.x,n.y+1,n.z,20,{color:9306032,speed:2.5,gravity:-3,size:.4,life:.9}),i.scene.remove(o),this.orbs.splice(s,1)):r.t>25&&(i.scene.remove(o),this.orbs.splice(s,1))}}spawn(t,e,i,n,s,r){const o=new Cd(this.g,t,e,i,n,s);return o.tag=r,this.enemies.push(o),o}_chunkEnter(t){const e=t.data.rng,i=t.data.spots||[],n=-$t+(t.ci+.5)*fi,s=-$t+(t.cj+.5)*fi;if(t.data.tag=`${t.ci},${t.cj}`,!i.length||Sn(n,s)<.85)return;const r=iM(n,s),o=this.g,l=()=>i.splice(Math.floor(e()*i.length),1)[0],h=e()<.45?e()<.25?2:1:0;for(let c=0;c<h&&i.length;c++){const u=l(),d=kc(u.x,u.z),p=e();if(p<.16&&r>=2||p<.08&&["canyon","crystal","snow"].includes(d))this.spawn("golem",u.x,u.z,r+1,d,t.data.tag);else if(p<.55&&d!=="crystal"){const g=1+Math.floor(e()*2.5);for(let y=0;y<g;y++)this.spawn("wolf",u.x+(e()-.5)*6,u.z+(e()-.5)*6,r,d,t.data.tag)}else{const g=2+Math.floor(e()*2);for(let y=0;y<g;y++)this.spawn("slime",u.x+(e()-.5)*7,u.z+(e()-.5)*7,r,d,t.data.tag)}}if(i.length&&e()<.6){const c=l(),u=kc(c.x,c.z),d={meadow:["sheep","deer"],forest:["deer","fox"],snow:["goat"],canyon:["lizard","goat"],crystal:["crab","frog"]}[u]||["sheep"],p=d[Math.floor(e()*d.length)],g=1+Math.floor(e()*3);for(let y=0;y<g;y++)o.creatures.spawnWild(p,c.x+(e()-.5)*8,c.z+(e()-.5)*8,t.data.tag)}if(i.length&&e()<.16){const c=l(),u=`fc${t.ci},${t.cj}`;o.state.data.farChests.includes(u)||this._addChest(u,c.x,c.y,c.z,r,t.data.tag)}}_chunkLeave(t){const e=t.data.tag;if(e){for(let i=this.enemies.length-1;i>=0;i--)this.enemies[i].tag===e&&(this.enemies[i].dispose(),this.enemies.splice(i,1));this.g.creatures.despawnTag(e);for(let i=this.chests.length-1;i>=0;i--)this.chests[i].tag===e&&this._removeChest(this.chests[i])}}_addChest(t,e,i,n,s,r){const o=this.g,l=new At(this.chestGeo,Ke);l.position.set(e,i,n),l.rotation.y=Math.random()*6.28,l.castShadow=!0,o.scene.add(l);const h=new $a(this.orbMat);h.scale.setScalar(2.2),h.position.set(e,i+1,n),h.material=this.orbMat.clone(),h.material.color.set(10474495),o.scene.add(h);const c={id:t,m:l,light:h,tag:r,lvl:s};c.it=o.interact.add({pos:{x:e,y:i,z:n},radius:2.4,label:()=>this.enemies.some(u=>u.alive&&u.aggroed&&Math.hypot(u.pos.x-e,u.pos.z-n)<25)?null:v("打开远方宝箱"),action:async()=>{const u=(25+Math.floor(Math.random()*30))*s;o.state.addCoins(u),o.state.data.farChests.push(t),o.audio.play("chest"),o.fx.emit(e,i+1,n,50,{color:10474495,speed:5,gravity:3,size:.45,life:1.2}),this.number(e,i+1.6,n,`+${u} 🐚`,"coin"),Math.random()<.5&&this._dropOrb(e,i+1.4,n,30),o.hud.toast(v("远方宝箱里有 {0} 枚贝壳币！",[u])),this._removeChest(c),o.state.save()}}),this.chests.push(c)}_removeChest(t){const e=this.g;e.scene.remove(t.m),e.scene.remove(t.light),e.interact.remove(t.it),this.chests.splice(this.chests.indexOf(t),1)}_chestsUpdate(){for(const t of this.chests)t.light.material.opacity=.55+Math.sin(this.g.clock*3+t.m.position.x)*.25}_nightSpawns(t){const e=this.g,i=e.player.pos;if(this.nightT-=t,this.nightT>0)return;this.nightT=2.5;const n=e.sky.night,s=this.enemies.filter(o=>o.tag==="night");if(n<.3){for(const o of s)o.alive&&!o.aggroed&&o.die();return}if(n<.8||s.length>=3||Sn(i.x,i.z)>.3||Math.hypot(i.x-Ge.x,i.z-Ge.z)<Ge.r+55)return;const r={x:0,y:1,z:0};for(let o=0;o<8;o++){const l=Math.random()*6.28,h=32+Math.random()*22,c=i.x+Math.cos(l)*h,u=i.z+Math.sin(l)*h;if(!(vt(c,u)<pi(c,u)+.5)&&!(as(c,u,r).y<.85)&&!(Math.hypot(c-Ge.x,u-Ge.z)<Ge.r+40)&&!(Math.hypot(c-Fi.x,u-Fi.z)<Fi.r-20&&!e.state.data.abilities.lantern)){this.spawn("slime",c,u,1,"meadow","night");break}}}number(t,e,i,n,s){const r=document.createElement("div");r.className="dmg "+s,r.textContent=n,this.dmgLayer.appendChild(r),this.dmgNums.push({el:r,x:t+(Math.random()-.5)*.6,y:e,z:i,t:0,vx:(Math.random()-.5)*30})}_ui(t){var l;const e=this.g,i=e.camera,n=this._v3,s=rn(this.hp/this.maxHp,0,1);this._ghost=Math.max(s,this._ghost-t*.35),this.hpFill.style.width=(s*100).toFixed(1)+"%",this.hpGhost.style.width=(this._ghost*100).toFixed(1)+"%",this.hpText.textContent=`${Math.ceil(this.hp)} / ${this.maxHp}`,ta("#hp-wrap").classList.toggle("low",s<.3);for(let h=this.dmgNums.length-1;h>=0;h--){const c=this.dmgNums[h];if(c.t+=t,n.set(c.x,c.y+c.t*1.4,c.z).project(i),n.z>1||c.t>.95){c.el.remove(),this.dmgNums.splice(h,1);continue}const u=(n.x*.5+.5)*innerWidth+c.vx*c.t,d=(-n.y*.5+.5)*innerHeight,p=c.t<.12?1.4-c.t*3:1;c.el.style.transform=`translate(${u}px, ${d}px) translate(-50%, -50%) scale(${p})`,c.el.style.opacity=c.t>.6?1-(c.t-.6)/.35:1}const r=e.player.pos,o=[];if(!((l=e.photo)!=null&&l.active))for(const h of this.targets()){const c=h.obj.position,u=Math.hypot(c.x-r.x,c.z-r.z),d=e.clock-(h.lastHit??-99)<6;(h.hostile?u<(h.elite?40:26):d&&u<30||u<5)&&(!h.hostile&&!d&&h.hp>=h.maxHp&&u>=5||(n.set(c.x,c.y+h.height+.55,c.z).project(i),!(n.z>1||Math.abs(n.x)>1.1||Math.abs(n.y)>1.1)&&o.push({t:h,x:(n.x*.5+.5)*innerWidth,y:(-n.y*.5+.5)*innerHeight,dd:u})))}for(o.sort((h,c)=>h.dd-c.dd);this.barPool.length<Math.min(o.length,14);){const h=document.createElement("div");h.className="tbar",h.innerHTML='<div class="tname"></div><div class="ttrack"><div class="tghost"></div><div class="tfill"></div></div>',this.barLayer.appendChild(h),this.barPool.push({el:h,name:h.querySelector(".tname"),fill:h.querySelector(".tfill"),ghost:h.querySelector(".tghost"),key:null,g:1})}for(let h=0;h<this.barPool.length;h++){const c=this.barPool[h],u=o[h];if(!u){c.el.style.display="none",c.key=null;continue}const d=u.t,p=rn(d.hp/d.maxHp,0,1);c.key!==d&&(c.key=d,c.g=p,c.name.textContent=`${d.hostile?`Lv.${d.level} `:""}${d.name}`,c.el.className="tbar "+(d.hostile?d.elite?"elite":"enemy":"animal")),c.g=Math.max(p,c.g-t*.6),c.el.style.display="";const g=rn(1.25-u.dd/40,.65,1.1);c.el.style.transform=`translate(${u.x}px, ${u.y}px) translate(-50%, -100%) scale(${g})`,c.fill.style.width=(p*100).toFixed(1)+"%",c.ghost.style.width=(c.g*100).toFixed(1)+"%"}}}const io="stardust-isles-save-v1";function Nl(){return{version:1,pos:null,yaw:0,time:8.5,day:1,playTime:0,shards:[],feathers:[],coins:0,coinsTaken:[],chests:[],abilities:{camera:!1,glider:!1,lantern:!1,rod:!1,fins:!1,shovel:!1,boots:!1,compass:!1},items:{cocoa:0,mushrooms:0,fish:{},fishSold:0},quests:{},flags:{},codex:[],campfires:[],hats:[],hat:null,maps:[],dug:[],reveal:"",met:[],farChests:[],farthest:0,ending:!1,settings:{volume:.8,music:.5,sensitivity:1,invertY:!1,shadows:!0,aiChat:!0,quality:"high"}}}class Sh{constructor(){this.data=Nl(),this.listeners=new Set}static hasSave(){try{return!!localStorage.getItem(io)}catch{return!1}}load(){try{const t=localStorage.getItem(io);if(!t)return!1;const e=JSON.parse(t),i=Nl();return this.data={...i,...e,abilities:{...i.abilities,...e.abilities},items:{...i.items,...e.items},settings:{...i.settings,...e.settings}},!0}catch{return!1}}save(){try{return localStorage.setItem(io,JSON.stringify(this.data)),!0}catch{return!1}}reset(){const t=this.data.settings;this.data=Nl(),this.data.settings=t;try{localStorage.removeItem(io)}catch{}}on(t){return this.listeners.add(t),()=>this.listeners.delete(t)}emit(t,e){for(const i of this.listeners)i(t,e)}has(t,e){return this.data[t].includes(e)}add(t,e){return this.data[t].includes(e)?!1:(this.data[t].push(e),this.emit(t,e),!0)}addCoins(t){this.data.coins=Math.max(0,this.data.coins+t),this.emit("coins",t)}grant(t){this.data.abilities[t]||(this.data.abilities[t]=!0,this.emit("ability",t))}quest(t){return this.data.quests[t]||(this.data.quests[t]={stage:0})}flag(t,e){return e===void 0?this.data.flags[t]:(this.data.flags[t]=e,this.emit("flag",t),e)}}class oM{constructor(t){this.canvas=t,this.down=new Set,this.pressed=new Set,this._pending=new Set,this.mouseDX=0,this.mouseDY=0,this.wheel=0,this.clicked=!1,this.attackClick=!1,this._atk=!1,this._dx=0,this._dy=0,this._wheel=0,this._click=!1,this.enabled=!0,this.locked=!1,this.wantLock=!0,addEventListener("keydown",e=>{e.target&&(e.target.tagName==="INPUT"||e.target.tagName==="TEXTAREA")||(["Space","Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&e.preventDefault(),e.repeat||this._pending.add(e.code),this.down.add(e.code))}),addEventListener("keyup",e=>this.down.delete(e.code)),addEventListener("blur",()=>this.down.clear()),t.addEventListener("mousedown",e=>{var i,n,s;e.button===0&&(this._click=!0),e.button===0&&this.locked&&(this._atk=!0),this.wantLock&&!this.locked&&e.button===0&&((s=(n=(i=t.requestPointerLock)==null?void 0:i.call(t))==null?void 0:n.catch)==null||s.call(n,()=>{}))}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===t}),addEventListener("mousemove",e=>{(this.locked||e.buttons&2)&&(this._dx+=e.movementX,this._dy+=e.movementY)}),t.addEventListener("contextmenu",e=>e.preventDefault()),t.addEventListener("wheel",e=>{this._wheel+=Math.sign(e.deltaY),e.preventDefault()},{passive:!1})}beginFrame(){this.pressed=this._pending,this._pending=new Set,this.mouseDX=this._dx,this.mouseDY=this._dy,this.wheel=this._wheel,this.clicked=this._click,this.attackClick=this.enabled&&this._atk,this._dx=0,this._dy=0,this._wheel=0,this._click=!1,this._atk=!1}isDown(...t){return this.enabled&&t.some(e=>this.down.has(e))}wasPressed(...t){return this.enabled&&t.some(e=>this.pressed.has(e))}hit(...t){return t.some(e=>this.pressed.has(e))}axis(){if(!this.enabled)return{x:0,y:0};let t=0,e=0;(this.down.has("KeyW")||this.down.has("ArrowUp"))&&(e+=1),(this.down.has("KeyS")||this.down.has("ArrowDown"))&&(e-=1),(this.down.has("KeyA")||this.down.has("ArrowLeft"))&&(t-=1),(this.down.has("KeyD")||this.down.has("ArrowRight"))&&(t+=1);const i=Math.hypot(t,e);return i>1?{x:t/i,y:e/i}:{x:t,y:e}}look(){return this.enabled?{dx:this.mouseDX,dy:this.mouseDY,wheel:this.wheel}:{dx:0,dy:0,wheel:0}}unlock(){document.pointerLockElement&&document.exitPointerLock()}}const en=3e3;class lM{constructor(t){this.pos=new Float32Array(en*3),this.col=new Float32Array(en*3),this.size=new Float32Array(en),this.alpha=new Float32Array(en),this.vel=new Float32Array(en*3),this.life=new Float32Array(en),this.maxLife=new Float32Array(en),this.grav=new Float32Array(en),this.baseSize=new Float32Array(en),this.cursor=0;const e=new xe;e.setAttribute("position",new ge(this.pos,3)),e.setAttribute("color",new ge(this.col,3)),e.setAttribute("size",new ge(this.size,1)),e.setAttribute("alpha",new ge(this.alpha,1));const i=new be({transparent:!0,depthWrite:!1,blending:Ze,vertexShader:`attribute float size; attribute float alpha; attribute vec3 color; varying vec3 vC; varying float vA;
        void main(){ vC = color; vA = alpha; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = size * (320.0 / max(0.1,-mv.z)); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec3 vC; varying float vA;
        void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d); if (r > 0.5) discard; float a = smoothstep(0.5, 0.0, r); gl_FragColor = vec4(vC * (0.6 + a), a * vA); }`});this.points=new zo(e,i),this.points.frustumCulled=!1,t.add(this.points)}emit(t,e,i,n,s={}){const r=new St(s.color??16773800),o=s.speed??3,l=s.life??.9,h=s.size??.35,c=s.spread??.2;for(let u=0;u<n;u++){const d=this.cursor;this.cursor=(this.cursor+1)%en,this.pos[d*3]=t+(Math.random()-.5)*c,this.pos[d*3+1]=e+(Math.random()-.5)*c,this.pos[d*3+2]=i+(Math.random()-.5)*c;const p=Math.random()*Math.PI*2,g=Math.acos(Math.random()*2-1),y=o*(.4+Math.random()*.6);this.vel[d*3]=Math.sin(g)*Math.cos(p)*y,this.vel[d*3+1]=Math.abs(Math.cos(g))*y*(s.up??1)+(s.lift??0),this.vel[d*3+2]=Math.sin(g)*Math.sin(p)*y,this.col[d*3]=r.r,this.col[d*3+1]=r.g,this.col[d*3+2]=r.b,this.life[d]=this.maxLife[d]=l*(.6+Math.random()*.4),this.grav[d]=s.gravity??2,this.baseSize[d]=h*(.6+Math.random()*.8)}}update(t){for(let i=0;i<en;i++){if(this.life[i]<=0){this.alpha[i]!==0&&(this.alpha[i]=0,this.size[i]=0);continue}this.life[i]-=t;const n=Math.max(0,this.life[i]/this.maxLife[i]);this.vel[i*3+1]-=this.grav[i]*t,this.vel[i*3]*=1-t*1.5,this.vel[i*3+2]*=1-t*1.5,this.pos[i*3]+=this.vel[i*3]*t,this.pos[i*3+1]+=this.vel[i*3+1]*t,this.pos[i*3+2]+=this.vel[i*3+2]*t,this.alpha[i]=n,this.size[i]=this.baseSize[i]*(.4+n*.6)}const e=this.points.geometry.attributes;e.position.needsUpdate=!0,e.alpha.needsUpdate=!0,e.size.needsUpdate=!0,e.color.needsUpdate=!0}}class cM{constructor(){this.ctx=null,this.musicVol=.5,this.sfxVol=.8,this.mood="day",this.ambience={sea:0,wind:.2,rain:0,night:0,birds:0}}init(){if(this.ctx){this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=1,this.master.connect(e.destination),this.sfx=e.createGain(),this.sfx.gain.value=this.sfxVol,this.sfx.connect(this.master),this.music=e.createGain(),this.music.gain.value=this.musicVol*.5,this.music.connect(this.master),this.delay=e.createDelay(1),this.delay.delayTime.value=.42,this.fb=e.createGain(),this.fb.gain.value=.32;const i=e.createBiquadFilter();i.type="lowpass",i.frequency.value=2200,this.delay.connect(i),i.connect(this.fb),this.fb.connect(this.delay),i.connect(this.music),this.noiseBuf=this._noise(2),this._ambienceInit(),this._musicStart()}setVolumes(t,e){this.sfxVol=t,this.musicVol=e,this.ctx&&(this.sfx.gain.value=t,this.music.gain.value=e*.5,this.ambGain.gain.value=t*.9)}_noise(t){const e=this.ctx.createBuffer(1,this.ctx.sampleRate*t,this.ctx.sampleRate),i=e.getChannelData(0);for(let n=0;n<i.length;n++)i[n]=Math.random()*2-1;return e}tone(t,e=.15,i={}){if(!this.ctx)return;const n=this.ctx,s=n.currentTime+(i.delay||0),r=n.createOscillator();r.type=i.type||"sine",r.frequency.setValueAtTime(t,s),i.slide&&r.frequency.exponentialRampToValueAtTime(i.slide,s+e);const o=n.createGain(),l=i.vol??.25;o.gain.setValueAtTime(1e-4,s),o.gain.exponentialRampToValueAtTime(l,s+(i.attack??.005)),o.gain.exponentialRampToValueAtTime(1e-4,s+e),r.connect(o),o.connect(i.dest||this.sfx),i.echo&&o.connect(this.delay),r.start(s),r.stop(s+e+.05)}noise(t=.2,e={}){if(!this.ctx)return;const i=this.ctx,n=i.currentTime+(e.delay||0),s=i.createBufferSource();s.buffer=this.noiseBuf,s.playbackRate.value=e.rate||1;const r=i.createBiquadFilter();r.type=e.filter||"lowpass",r.frequency.setValueAtTime(e.freq||1200,n),e.sweep&&r.frequency.exponentialRampToValueAtTime(e.sweep,n+t),r.Q.value=e.q||.7;const o=i.createGain();o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(e.vol??.2,n+(e.attack??.01)),o.gain.exponentialRampToValueAtTime(1e-4,n+t),s.connect(r),r.connect(o),o.connect(this.sfx),s.start(n,Math.random()),s.stop(n+t+.05)}play(t,e){if(!this.ctx)return;const i=n=>440*Math.pow(2,(n-69)/12);switch(t){case"coin":this.tone(i(88),.08,{type:"square",vol:.06}),this.tone(i(95),.18,{type:"square",vol:.06,delay:.06});break;case"shard":[72,76,79,84,88].forEach((n,s)=>{this.tone(i(n),.6,{type:"triangle",vol:.16,delay:s*.09,echo:!0}),this.tone(i(n+12),.4,{vol:.05,delay:s*.09})});break;case"feather":for(let n=0;n<8;n++)this.tone(i(79+n*2),.25,{vol:.07,delay:n*.035,echo:!0});break;case"jump":this.tone(330,.12,{type:"square",vol:.04,slide:620});break;case"djump":this.tone(440,.14,{type:"square",vol:.04,slide:880}),this.noise(.15,{freq:3e3,filter:"highpass",vol:.05});break;case"land":this.noise(.12,{freq:400,vol:Math.min(.35,.06+(e||0)*.012)});break;case"step":this.noise(.05,{freq:e==="water"?1800:700,vol:.035,rate:.8+Math.random()*.4});break;case"climbstep":this.noise(.06,{freq:1e3,vol:.05});break;case"stroke":this.noise(.3,{freq:900,sweep:300,vol:.06});break;case"glide":this.noise(.5,{freq:400,sweep:1600,filter:"bandpass",vol:.12,q:2});break;case"grab":this.noise(.08,{freq:1200,vol:.06});break;case"splash":this.noise(.5,{freq:3e3,sweep:300,vol:.2});break;case"exhausted":this.tone(300,.3,{type:"sawtooth",vol:.04,slide:150});break;case"click":this.tone(1200,.04,{type:"square",vol:.03});break;case"open":this.tone(i(76),.1,{vol:.08}),this.tone(i(83),.15,{vol:.08,delay:.06});break;case"close":this.tone(i(83),.1,{vol:.08}),this.tone(i(76),.15,{vol:.08,delay:.06});break;case"blip":this.tone((e||500)*(.9+Math.random()*.25),.05,{type:"triangle",vol:.05});break;case"chest":[67,71,74,79].forEach((n,s)=>this.tone(i(n),.4,{type:"triangle",vol:.12,delay:s*.07}));break;case"fanfare":[[72,0],[76,.12],[79,.24],[84,.36],[79,.54],[84,.66]].forEach(([n,s])=>{this.tone(i(n),.45,{type:"square",vol:.06,delay:s}),this.tone(i(n-12),.45,{type:"triangle",vol:.1,delay:s})});break;case"fail":[67,63,60].forEach((n,s)=>this.tone(i(n),.25,{type:"triangle",vol:.1,delay:s*.12}));break;case"shutter":this.noise(.04,{freq:5e3,filter:"highpass",vol:.2}),this.noise(.05,{freq:3e3,filter:"highpass",vol:.15,delay:.07});break;case"bite":this.tone(i(84),.12,{type:"square",vol:.08}),this.tone(i(91),.15,{type:"square",vol:.08,delay:.1}),this.noise(.2,{freq:2e3,vol:.1});break;case"reel":this.tone(i(79+(e||0)*3),.1,{type:"triangle",vol:.1});break;case"dig":this.noise(.15,{freq:600,vol:.2}),this.noise(.12,{freq:900,vol:.15,delay:.18});break;case"ring":this.tone(i(84),.3,{vol:.12,echo:!0}),this.tone(i(91),.3,{vol:.08,delay:.05});break;case"fire":this.noise(.8,{freq:300,sweep:2e3,vol:.2});break;case"sheep":this.tone(420,.35,{type:"sawtooth",vol:.04,slide:380}),this.tone(424,.35,{type:"sawtooth",vol:.03});break;case"meow":this.tone(700,.3,{type:"triangle",vol:.06,slide:500});break;case"mirror":this.tone(i(77),.2,{type:"triangle",vol:.08});break;case"tick":this.tone(i(81),.1,{type:"square",vol:.05});break;case"go":this.tone(i(88),.4,{type:"square",vol:.07});break;case"push":this.noise(.25,{freq:250,vol:.18});break;case"plate":this.tone(i(64),.3,{type:"triangle",vol:.12}),this.tone(i(71),.3,{type:"triangle",vol:.1,delay:.1});break;case"star":[84,88,91,96].forEach((n,s)=>this.tone(i(n),.8,{vol:.08,delay:s*.15,echo:!0}));break;case"ability":[60,64,67,72,76,79,84].forEach((n,s)=>this.tone(i(n),.5,{type:"triangle",vol:.11,delay:s*.08,echo:!0}));break;case"swing":this.noise(e?.3:.18,{freq:900,sweep:e?5200:4200,filter:"bandpass",q:1.4,vol:e?.22:.16,attack:.02});break;case"hit":this.noise(.09,{freq:2600,filter:"bandpass",q:.9,vol:.32}),this.tone(170,.12,{type:"square",vol:.07,slide:70}),this.tone(i(84),.08,{type:"triangle",vol:.04});break;case"crit":this.noise(.14,{freq:3500,filter:"bandpass",q:.8,vol:.36}),this.tone(220,.18,{type:"square",vol:.09,slide:60}),[88,95].forEach((n,s)=>this.tone(i(n),.25,{type:"triangle",vol:.07,delay:s*.05,echo:!0}));break;case"hurt":this.noise(.18,{freq:500,vol:.3}),this.tone(260,.22,{type:"sawtooth",vol:.06,slide:120});break;case"die":[64,60,57,52].forEach((n,s)=>this.tone(i(n),.5,{type:"triangle",vol:.1,delay:s*.18,echo:!0}));break;case"enemyDie":this.noise(.5,{freq:3e3,sweep:400,vol:.18}),[79,83,86,91].forEach((n,s)=>this.tone(i(n),.3,{vol:.05,delay:.05+s*.05,echo:!0}));break;case"poof":this.noise(.3,{freq:2500,sweep:6e3,filter:"highpass",vol:.1}),[84,88,91].forEach((n,s)=>this.tone(i(n),.25,{vol:.05,delay:s*.06,echo:!0}));break;case"heal":[72,76,79,84].forEach((n,s)=>this.tone(i(n),.35,{type:"triangle",vol:.07,delay:s*.05,echo:!0}));break;case"dodge":this.noise(.22,{freq:600,sweep:2400,filter:"bandpass",q:1.2,vol:.12});break;case"perfect":this.tone(i(91),.3,{type:"triangle",vol:.09,echo:!0}),this.tone(i(98),.3,{vol:.06,delay:.06});break;case"slam":this.noise(.5,{freq:250,sweep:60,vol:.45}),this.tone(90,.4,{type:"sine",vol:.25,slide:35});break;case"growl":this.tone(110,.6,{type:"sawtooth",vol:.05,slide:80}),this.noise(.6,{freq:300,vol:.06});break;case"gloom":this.tone(180,.4,{type:"triangle",vol:.06,slide:120}),this.tone(i(61),.4,{vol:.04,delay:.1});break;case"windup":this.tone(300,.35,{type:"triangle",vol:.05,slide:600});break;case"golemCharge":this.noise(1,{freq:120,sweep:600,vol:.2}),this.tone(70,1,{type:"sawtooth",vol:.05,slide:140});break}}_ambienceInit(){const t=this.ctx;this.ambGain=t.createGain(),this.ambGain.gain.value=this.sfxVol*.9,this.ambGain.connect(this.master);const e=(i,n,s=.7)=>{const r=t.createBufferSource();r.buffer=this.noiseBuf,r.loop=!0;const o=t.createBiquadFilter();o.type=n,o.frequency.value=i,o.Q.value=s;const l=t.createGain();return l.gain.value=0,r.connect(o),o.connect(l),l.connect(this.ambGain),r.start(),{g:l,f:o}};this.windL=e(500,"lowpass"),this.seaL=e(700,"lowpass"),this.rainL=e(4e3,"highpass"),this._chirpT=0}updateAmbience(t,e){if(!this.ctx)return;const i=this.ctx.currentTime,n=(s,r)=>s.g.gain.setTargetAtTime(r,i,.5);if(n(this.windL,.03+e.wind*.12),this.windL.f.frequency.setTargetAtTime(350+Math.sin(i*.3)*150+e.wind*300,i,.5),n(this.seaL,e.sea*(.08+Math.max(0,Math.sin(i*.7))*.08)),n(this.rainL,e.rain*.1),this._chirpT-=t,this._chirpT<=0){if(this._chirpT=.4+Math.random()*2.5,e.night>.5&&e.rain<.3)for(let s=0;s<3;s++)this.tone(4200+Math.random()*300,.04,{vol:.012,delay:s*.07,dest:this.ambGain});else if(e.birds>.2&&e.rain<.3&&Math.random()<e.birds){const s=2200+Math.random()*1500,r=2+Math.floor(Math.random()*3);for(let o=0;o<r;o++)this.tone(s*(1+(Math.random()-.5)*.2),.09,{vol:.02,delay:o*.12,slide:s*1.3,dest:this.ambGain})}}}setMood(t){this.mood=t}_musicStart(){const t=this.ctx,e=h=>440*Math.pow(2,(h-69)/12),i={day:{chords:[[60,64,67],[57,60,64],[53,57,60],[55,59,62]],scale:[72,74,76,79,81,84,86],bpm:76,density:.55},night:{chords:[[57,60,64],[53,57,60],[55,59,62],[52,55,59]],scale:[69,72,74,76,79,81],bpm:60,density:.3},rain:{chords:[[57,60,64],[55,59,62],[53,57,60],[53,57,60]],scale:[69,72,74,76,79],bpm:64,density:.25},tense:{chords:[[57,60,64],[57,60,64],[55,58,62],[55,58,62]],scale:[69,71,72,74,76,77],bpm:120,density:.9},ending:{chords:[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,65]],scale:[72,76,79,83,84,88],bpm:70,density:.8}};let n=0,s=t.currentTime+.5;const r=(h,c,u)=>{for(const d of h)for(const p of[-4,4]){const g=t.createOscillator();g.type="triangle",g.frequency.value=e(d-12),g.detune.value=p;const y=t.createGain();y.gain.setValueAtTime(1e-4,c),y.gain.linearRampToValueAtTime(.035,c+u*.3),y.gain.linearRampToValueAtTime(1e-4,c+u);const m=t.createBiquadFilter();m.type="lowpass",m.frequency.value=900,g.connect(m),m.connect(y),y.connect(this.music),g.start(c),g.stop(c+u+.1)}},o=(h,c,u=.07)=>{const d=t.createOscillator();d.type="sine",d.frequency.value=e(h);const p=t.createOscillator();p.type="triangle",p.frequency.value=e(h)*2;const g=t.createGain();g.gain.setValueAtTime(1e-4,c),g.gain.exponentialRampToValueAtTime(u,c+.01),g.gain.exponentialRampToValueAtTime(1e-4,c+1.2);const y=t.createGain();y.gain.value=.15,d.connect(g),p.connect(y),y.connect(g),g.connect(this.music),g.connect(this.delay),d.start(c),p.start(c),d.stop(c+1.3),p.stop(c+1.3)},l=()=>{if(!this.ctx)return;const h=i[this.mood]||i.day,c=60/h.bpm;for(;s<t.currentTime+.3;){const u=Math.floor(n/4)%h.chords.length;if(n%4===0&&(r(h.chords[u],s,c*4.2),o(h.chords[u][0]-12,s,.05)),Math.random()<h.density){const d=h.scale[Math.floor(Math.random()*h.scale.length)];o(d,s+(Math.random()<.3?c/2:0),.045)}n++,s+=c}};this._musicTimer=setInterval(l,100)}}const{Cyl:Ue,Cone:Ne,Ico:ns,Box:zn,Sph:Gt}=gn,Ul=new Map,hM=(a,t={})=>{const e=a+JSON.stringify(t);return Ul.has(e)||Ul.set(e,ma(new Se({color:a,roughness:t.rough??.72,metalness:t.metal??0,emissive:t.emissive??0,emissiveIntensity:t.ei??1}),16773596,t.rim??.32,2.6)),Ul.get(e)},vs=(a,t)=>new St(a).offsetHSL(0,0,t).getHex();function uM(a){let t;switch(a){case"straw":t=Pt([P(Ue(.62,.62,.06,12),15255666,{}),P(Ue(.3,.36,.3,10),15255666,{y:.17}),P(Ue(.37,.37,.07,10),13649210,{y:.06})]);break;case"flower":{const i=[P(new Pi(.34,.06,5,12),6068798,{rx:Math.PI/2})],n=[15825574,16242506,16777215,10139903];for(let s=0;s<8;s++){const r=s/8*Math.PI*2;i.push(P(ns(.09),n[s%4],{x:Math.cos(r)*.34,y:.05,z:Math.sin(r)*.34}))}t=Pt(i);break}case"pirate":t=Pt([P(Ue(.5,.5,.08,3),2829099,{ry:Math.PI/6,sx:1.2}),P(Ue(.28,.34,.38,8),2829099,{y:.2}),P(ns(.07),16777215,{y:.22,z:.33})]);break;case"beanie":t=Pt([P(Gt(.39,16,10),4159689,{y:-.02,sy:.8}),P(ns(.12),16777215,{y:.3})]);break;case"crown":{const i=[P(Ue(.32,.32,.22,10),15911244,{y:.1})];for(let n=0;n<5;n++){const s=n/5*Math.PI*2;i.push(P(Ne(.08,.22,4),15911244,{x:Math.cos(s)*.28,y:.3,z:Math.sin(s)*.28}))}i.push(P(ns(.07),8378623,{y:.15,z:.32})),t=Pt(i);break}case"chef":t=Pt([P(Ue(.34,.32,.3,16),16777215,{y:.12}),P(Gt(.4,16,10),16777215,{y:.38,sy:.7})]);break;case"cap":t=Pt([P(Gt(.39,16,10),13649210,{y:0,sy:.6}),P(zn(.5,.05,.35),13649210,{y:-.05,z:.35})]);break;case"wizard":t=Pt([P(Ue(.55,.55,.05,12),3816074,{}),P(Ne(.33,1,10),3816074,{y:.5,rz:.15}),P(ns(.08),15911244,{y:.55,x:.1,z:.3})]);break;case"helmet":t=Pt([P(Gt(.4,16,10),12169892,{y:0,sy:.75}),P(Ue(.1,.1,.1,6),15911244,{y:.3})]);break;default:return null}const e=new At(t,Ke);return e.castShadow=!0,e}function Rd(){return Pt([P(Ue(.035,.04,.26,10),5913122,{y:0}),P(Gt(.055,12,8),15911244,{y:.15}),P(zn(.34,.05,.07),15911244,{y:-.15}),P(Gt(.04,10,8),8378623,{y:-.15,z:.04}),P(zn(.085,.86,.022),14674421,{y:-.6}),P(zn(.03,.84,.03),12175578,{y:-.6}),P(Ne(.06,.16,4),14674421,{y:-1.11,rx:Math.PI,ry:Math.PI/4,sz:.4})])}const Pd=ma(new Se({vertexColors:!0,roughness:.28,metalness:.55,emissive:5224703,emissiveIntensity:0}),12577023,.6,2.2);function Zf(a={}){const t={body:a.body??4165592,skin:a.skin??16766896,scarf:a.scarf??15289916,legs:a.legs??2964058,hair:a.hair??4861984,pack:a.pack??11896655,boots:a.boots??5913122,eyes:a.eyes??3811866},e=a.scale??1,i=new jt,n=new jt;n.scale.setScalar(e),i.add(n);const s=(F,K,j,wt=0,pt=0,te=0,qt)=>{const Kt=new At(F,hM(K,qt));return Kt.position.set(wt,pt,te),Kt.castShadow=!0,j.add(Kt),Kt},r=(F,K=20,j=14)=>new qe(F,K,j),o=new jt;o.position.y=.72,n.add(o);const l=new jt;o.add(l),s(new Ga(.31,.36,8,20),t.body,l,0,.3,0),s(new Ui(.33,.37,.2,20,1,!0),vs(t.body,-.06),l,0,.02,0).material.side=ai,s(new Pi(.315,.035,8,28),4863012,l,0,.14,0).rotation.x=Math.PI/2,s(new Mi(.1,.08,.04),15911244,l,0,.14,.33,{metal:.6,rough:.35}),a.skirt&&(s(new Ni(.5,.58,20,1,!0),t.body,l,0,.04,0).material.side=ai);const h=new jt;if(h.position.y=.94,l.add(h),s(r(.36,28,20),t.skin,h,0,.05,0),s(r(.075,12,10),t.skin,h,-.35,.03,0).scale.set(.6,1,1),s(r(.075,12,10),t.skin,h,.35,.03,0).scale.set(.6,1,1),a.hairStyle!=="bald"){const F=s(new qe(.385,28,16,0,Math.PI*2,0,Math.PI*.52),t.hair,h,0,.08,-.02);F.rotation.x=-.28;for(let K=0;K<5;K++){const j=(K-2)*.32;s(new Ni(.09,.26,10),t.hair,h,Math.sin(j)*.3,.26,Math.cos(j)*.3).rotation.set(Math.PI-.5,j,0)}s(r(.12,12,10),t.hair,h,-.3,.02,-.08).scale.set(.7,1.4,1),s(r(.12,12,10),t.hair,h,.3,.02,-.08).scale.set(.7,1.4,1),s(r(.3,16,12),t.hair,h,0,0,-.13).scale.set(1.1,1.05,.9)}a.beard&&s(r(.26,16,12),a.beard,h,0,-.18,.16).scale.set(1,.9,.8);const c=[];for(const F of[-1,1]){const K=new jt;K.position.set(F*.13,.06,.305),h.add(K),s(r(.072,14,10),16777215,K).scale.set(1,1.15,.45),s(r(.05,12,10),t.eyes,K,0,-.005,.022).scale.set(1,1.2,.5),s(r(.018,8,6),16777215,K,F*-.015,.025,.045,{emissive:16777215,ei:.6}),c.push(K);const j=s(new Mi(.11,.022,.03),a.hairStyle==="bald"?7035466:vs(t.hair,-.05),h,F*.13,.17,.32);j.rotation.z=F*-.12}s(r(.03,10,8),vs(t.skin,-.06),h,0,-.02,.36);const u=s(new Pi(.04,.011,6,14,Math.PI),10107450,h,0,-.09,.335);u.rotation.z=Math.PI,s(r(.055,10,8),16751242,h,-.22,-.04,.27,{rim:0}).scale.set(1,.6,.4),s(r(.055,10,8),16751242,h,.22,-.04,.27,{rim:0}).scale.set(1,.6,.4),a.glasses&&(s(new Pi(.085,.014,8,20),3355443,h,-.13,.06,.345,{metal:.6}),s(new Pi(.085,.014,8,20),3355443,h,.13,.06,.345,{metal:.6}),s(new Mi(.08,.015,.015),3355443,h,0,.07,.35));const d=new jt;d.position.y=.36,h.add(d);const p=new jt;p.position.y=.68,l.add(p),s(new Pi(.27,.095,10,24),t.scarf,p).rotation.x=Math.PI/2;const g=s(new Mi(.17,.05,.52,1,1,4),t.scarf,p,.12,0,-.42);if(g.geometry.translate(0,0,.1),s(new Mi(.19,.06,.06),vs(t.scarf,-.1),g,0,0,-.17),a.pack!==!1){s(new Mi(.46,.5,.25,2,2,2),t.pack,l,0,.36,-.34),s(new Mi(.48,.16,.27),vs(t.pack,-.08),l,0,.55,-.34),s(new Ui(.1,.1,.56,14),13218954,l,0,.68,-.36).rotation.z=Math.PI/2;for(const F of[-1,1])s(new Mi(.06,.62,.04),4863012,l,F*.17,.38,.29).rotation.x=-.12}let y=null;if(a.sword){y=new jt;const F=new At(Rd(),Pd);F.castShadow=!0,y.add(F),y.position.set(.18,.95,-.5),y.rotation.set(.15,0,2.5),l.add(y)}const m=(F,K,j,wt,pt,te)=>{const qt=new jt;return qt.position.set(pt,te,0),wt.add(qt),s(new Ga(K,F,6,12),j,qt,0,-F/2-K*.5,0),qt},f=m(.32,.1,t.body,l,-.4,.56),x=m(.32,.1,t.body,l,.4,.56),b=a.gloves??t.skin;for(const F of[f,x])s(new Pi(.1,.03,8,16),vs(t.body,-.08),F,0,-.4,0).rotation.x=Math.PI/2,s(r(.105,14,10),b,F,0,-.52,0);const _=m(.3,.12,t.legs,o,-.16,0),S=m(.3,.12,t.legs,o,.16,0);for(const F of[_,S])s(new Ga(.115,.12,6,12),t.boots,F,0,-.5,.03).scale.set(1.05,.8,1.25),s(new Ui(.135,.135,.045,14),2759956,F,0,-.6,.06).scale.set(1,1,1.45);const T=new jt,A=new At(Rd(),Pd);A.castShadow=!0,T.add(A),T.position.set(0,-.53,.02),T.visible=!1,x.add(T);const M=new ze;M.position.set(0,-1.18,0),T.add(M);const E=new ze;E.position.set(0,-.2,0),T.add(E);const R=new jt,D=new At(Pt([P(Ne(1.6,.5,4),15911244,{ry:Math.PI/4,sx:1.4,sz:.7,y:.25}),P(Ne(1.45,.42,4),13649210,{ry:Math.PI/4,sx:1.4,sz:.7,y:.22,s:.55}),P(Ue(.03,.03,1.4,6),8017206,{y:-.45})]),Ke);D.castShadow=!0,R.add(D),R.position.y=2.35,R.visible=!1,n.add(R);const z=new jt,B=new At(Pt([P(zn(.18,.24,.18),16770979,{}),P(Ne(.14,.1,4),3881787,{y:.17,ry:Math.PI/4})]),new Se({vertexColors:!0,emissive:16762970,emissiveIntensity:2.5}));z.add(B),z.position.set(0,-.55,.12),f.add(z),z.visible=!1;const N=new jt,H=new At(Pt([P(Ue(.02,.035,2.4,6),8017206,{y:1.1})]),Ke);N.add(H),N.position.set(0,-.5,.05),N.rotation.x=1.1,x.add(N),N.visible=!1;let G=null;const W=F=>1-Math.pow(1-Math.min(1,Math.max(0,F)),3);return{root:i,rig:n,head:h,torso:l,hips:o,armL:f,armR:x,legL:_,legR:S,glider:R,lantern:z,rod:N,tail:g,sword:T,sheathed:y,swordTip:M,swordBase:E,phase:0,blink:2,setHat(F){G&&(d.remove(G),G=null),F&&(G=uM(F),G&&d.add(G))},setArmed(F){T.visible=F,y&&(y.visible=!F)},animate(F){const{mode:K,speed:j=0,dt:wt,t:pt}=F;this.phase+=wt*(j>.2?3+j*1.15:0);const te=this.phase,qt=Math.min(1,wt*14),Kt=(ut,Ot,Yt)=>{ut.rotation[Ot]+=(Yt-ut.rotation[Ot])*qt};let Z=.72,$=0,ht=0,Ct=0,mt=0,zt=0,se=.1,et=-.1,rt=0,lt=0,ct=0;switch(R.visible=K==="glide",K){case"walk":{const ut=Math.min(1,j/7)*.9;mt=Math.sin(te)*ut,zt=-mt,ht=-mt*.8,Ct=-zt*.8,Z=.72+Math.abs(Math.cos(te))*.06*ut,$=Math.min(.25,j*.02),lt=Math.sin(te)*.12*ut;break}case"air":mt=-.6,zt=.3,ht=-2.4,Ct=-2.4,se=.6,et=-.6;break;case"glide":ht=-3,Ct=-3,se=.15,et=-.15,mt=.25,zt=.35,$=.25;break;case"climb":{const ut=Math.sin(pt*7)*(j>.1?1:0);ht=-2.6+ut*.5,Ct=-2.6-ut*.5,mt=-.6-ut*.4,zt=-.6+ut*.4,$=-.2;break}case"slide":ht=-1.2,Ct=-1.2,se=.9,et=-.9,mt=.4,zt=-.2,$=-.3;break;case"swim":{const ut=Math.sin(pt*5);ht=-2.2+ut,Ct=-2.2-ut,mt=.4+ut*.4,zt=.4-ut*.4,$=1.1,Z=.9;break}case"fish":Ct=-.9,ht=-.5;break;case"wave":Ct=-2.6+Math.sin(pt*8)*.3,et=-.4;break;case"sit":mt=-1.5,zt=-1.5,Z=.45,ht=-.3,Ct=-.3;break;case"cheer":ht=-2.9,Ct=-2.9,se=.4+Math.sin(pt*10)*.2,et=-.4-Math.sin(pt*10)*.2,Z=.72+Math.abs(Math.sin(pt*6))*.25;break;case"hurt":$=-.35,ht=-.6,Ct=-.6,se=.7,et=-.7,rt=-.3;break;case"down":$=-1.4,Z=.35,ht=-2.5,Ct=-2.5,mt=-.3,zt=-.2;break;default:{const ut=Math.sin(pt*2)*.03;Z=.72+ut*.3,ht=ut,Ct=-ut,rt=Math.sin(pt*.7)*.05}}o.position.y+=(Z-o.position.y)*qt,Kt(l,"x",$),Kt(l,"y",lt),Kt(f,"x",ht),Kt(x,"x",Ct),Kt(f,"z",se),Kt(x,"z",et),Kt(_,"x",mt),Kt(S,"x",zt),Kt(h,"x",rt);const ft=F.atk;if(ft){const ut=W(ft.k);switch(ft.kind){case"atk1":x.rotation.set(-1.45,0,1.75-ut*3.1),l.rotation.y=.55-ut*1.1,f.rotation.set(-.6,0,.5),$=.15;break;case"atk2":x.rotation.set(-1.65+ut*.5,0,-1.4+ut*3),l.rotation.y=-.5+ut*1,f.rotation.set(-.4,0,.7);break;case"atk3":x.rotation.set(-1.5,0,1.5),f.rotation.set(-1.5,0,-1.5),ct=ut*Math.PI*2,_.rotation.x=.4,S.rotation.x=-.4;break;case"plunge":x.rotation.set(-2.9+ut*2.3,0,.1),f.rotation.set(-2.6+ut*2,0,-.2),_.rotation.x=-.9,S.rotation.x=-.4;break;case"roll":ct=0,l.rotation.x=0,o.position.y=.45,n.rotation.x=ut*Math.PI*2,f.rotation.set(-1.2,0,.3),x.rotation.set(-1.2,0,-.3),_.rotation.x=-1.4,S.rotation.x=-1.4;break}ft.kind!=="roll"&&(n.rotation.x=0),n.rotation.y=ct,l.rotation.x=$;const Ot=n.rotation.x,Yt=.7*e;n.position.set(0,Yt-Yt*Math.cos(Ot),-Yt*Math.sin(Ot))}else{const ut=Ot=>Ot-Math.round(Ot/(Math.PI*2))*Math.PI*2;n.rotation.x=ut(n.rotation.x),n.rotation.y=ut(n.rotation.y),n.rotation.x+=(0-n.rotation.x)*qt,n.rotation.y+=(0-n.rotation.y)*qt,n.position.multiplyScalar(1-qt)}g.rotation.x=.3+Math.sin(pt*6)*.15+Math.min(.8,j*.06),g.rotation.y=Math.sin(pt*3.3)*.2,this.blink-=wt;const Vt=this.blink<.12;for(const ut of c)ut.scale.y=Vt?.12:1;this.blink<0&&(this.blink=2+Math.random()*3)}}}function Hi(a){const t=new jt,e=new At(Pt(a),Ke);return e.castShadow=!0,t.add(e),t}const ii=(a,t,e,i=.05,n=1)=>[P(Gt(i,12,8),1447446,{x:a,y:t,z:e}),P(Gt(i*.35,8,6),16777215,{x:a+i*.25*n,y:t+i*.35,z:e+i*.6})];function aa(a){let t;const e=[],i=(n,s,r,o,l,h)=>{for(const[c,u]of s){const d=new jt;d.position.set(c,r,u);const p=[P(Ue(o*.8,o*1.15,r,10),l,{y:-r/2})];h&&p.push(P(Ue(o*.95,o*1.05,r*.12,10),h,{y:-r+r*.06}));const g=new At(Pt(p),Ke);g.castShadow=!0,d.add(g),n.add(d),e.push(d)}};switch(a){case"sheep":{const n=[];for(let s=0;s<14;s++){const r=s*2.4,o=.22+s%3*.05;n.push(P(ns(.3+s%2*.06,1),16184298,{x:Math.cos(r)*o,y:.86+Math.sin(s*1.7)*.12,z:(s/13-.5)*.85,round:!0,jitter:.05,seed:s}))}n.push(P(Gt(.2,14,10),3814192,{y:.98,z:.62,sz:1.3})),n.push(P(ns(.17,1),16184298,{y:1.13,z:.56,round:!0})),n.push(P(Gt(.08,10,8),3814192,{x:.2,y:1,z:.56,sx:1.6,sz:.6,ry:-.3}),P(Gt(.08,10,8),3814192,{x:-.2,y:1,z:.56,sx:1.6,sz:.6,ry:.3})),n.push(...ii(.1,1.03,.82,.035),...ii(-.1,1.03,.82,.035,-1)),n.push(P(Gt(.05,8,6),14262432,{y:.92,z:.87})),t=Hi(n),i(t,[[-.2,-.28],[.2,-.28],[-.2,.28],[.2,.28]],.6,.065,3814192,2235418);break}case"fox":case"spiritfox":{const n=a==="fox"?15234092:10479359,s=a==="fox"?3811872:14284543;t=Hi([P(Gt(.24,16,12),n,{y:.58,sz:1.9}),P(Gt(.17,14,10),16777215,{y:.52,z:.25,sz:1.2}),P(Gt(.2,16,12),n,{y:.8,z:.5,sx:1.05}),P(Ne(.09,.26,12),16777215,{y:.75,z:.72,rx:Math.PI/2}),P(Gt(.035,8,6),1447446,{y:.75,z:.86}),...ii(-.09,.86,.66,.035,-1),...ii(.09,.86,.66,.035),P(Ne(.08,.22,10),n,{x:-.11,y:1.04,z:.47,rz:.15}),P(Ne(.08,.22,10),n,{x:.11,y:1.04,z:.47,rz:-.15}),P(Ne(.05,.14,8),s,{x:-.11,y:1.1,z:.48,rz:.15}),P(Ne(.05,.14,8),s,{x:.11,y:1.1,z:.48,rz:-.15}),P(Gt(.17,14,10),n,{y:.66,z:-.68,sz:2.4,rx:-.5}),P(Gt(.1,12,8),16777215,{y:.86,z:-1.08,sz:1.6,rx:-.5})]),i(t,[[-.12,-.26],[.12,-.26],[-.12,.26],[.12,.26]],.42,.045,s);break}case"deer":{const s=[P(Gt(.3,18,12),11038782,{y:1.2,sz:1.9}),P(Gt(.2,14,10),15324856,{y:1.08,z:.1,sz:1.8,sx:1.2}),P(Ue(.11,.16,.62,12),11038782,{y:1.55,z:.55,rx:.45}),P(Gt(.15,14,10),11038782,{y:1.86,z:.72,sz:1.5}),P(Gt(.06,8,6),1447446,{y:1.82,z:.94}),...ii(-.1,1.9,.8,.032,-1),...ii(.1,1.9,.8,.032),P(Gt(.06,10,8),11038782,{x:-.15,y:1.98,z:.66,sx:.5,sy:1.6,rz:.9}),P(Gt(.06,10,8),11038782,{x:.15,y:1.98,z:.66,sx:.5,sy:1.6,rz:-.9}),P(Gt(.08,10,8),16777215,{y:1.32,z:-.58})];for(const r of[-1,1])s.push(P(Ue(.022,.03,.42,6),15128248,{x:r*.09,y:2.15,z:.66,rz:-r*.35})),s.push(P(Ue(.018,.022,.22,6),15128248,{x:r*.2,y:2.32,z:.72,rz:-r*.9,rx:.3})),s.push(P(Ue(.016,.02,.2,6),15128248,{x:r*.15,y:2.38,z:.6,rz:-r*.2,rx:-.5}));t=Hi(s),i(t,[[-.16,-.38],[.16,-.38],[-.16,.38],[.16,.38]],.95,.05,8016434,2759956);break}case"crab":{t=Hi([P(Gt(.3,16,10),14697786,{y:.2,sy:.5,sx:1.2}),P(Gt(.11,12,8),14697786,{x:-.4,y:.25,z:.22,sx:1.4}),P(Gt(.11,12,8),14697786,{x:.4,y:.25,z:.22,sx:1.4}),P(Ne(.06,.14,8),15755866,{x:-.52,y:.27,z:.3,rx:Math.PI/2,rz:.4}),P(Ne(.06,.14,8),15755866,{x:.52,y:.27,z:.3,rx:Math.PI/2,rz:-.4}),P(Ue(.015,.015,.15,6),2236962,{x:-.08,y:.36,z:.18}),P(Ue(.015,.015,.15,6),2236962,{x:.08,y:.36,z:.18}),P(Gt(.035,8,6),1447446,{x:-.08,y:.45,z:.18}),P(Gt(.035,8,6),1447446,{x:.08,y:.45,z:.18}),...[-1,1].flatMap(n=>[0,1,2].map(s=>P(Ue(.02,.02,.3,5),12728880,{x:n*.33,y:.12,z:-.12+s*.12,rz:n*1})))]);break}case"seagull":{t=Hi([P(Gt(.2,14,10),16777215,{sz:1.8}),P(Gt(.11,12,8),16777215,{y:.08,z:.34}),P(Ne(.04,.16,8),15905076,{y:.06,z:.5,rx:Math.PI/2}),P(Gt(.025,6,4),1447446,{x:-.07,y:.12,z:.4}),P(Gt(.025,6,4),1447446,{x:.07,y:.12,z:.4}),P(zn(.16,.03,.2),10134702,{z:-.38})]);const n=s=>{const r=new jt,o=new At(Pt([P(zn(.7,.03,.3),14541802,{x:s*.35}),P(zn(.25,.035,.28),5922920,{x:s*.6})]),Ke);r.add(o),t.add(r),e.push(r)};n(-1),n(1);break}case"owl":{t=Hi([P(Gt(.3,16,12),9071180,{y:.35,sy:1.2}),P(Gt(.22,14,10),14271648,{y:.3,z:.12,sy:1.1}),P(Gt(.1,12,8),15787728,{x:-.1,y:.5,z:.22}),P(Gt(.1,12,8),15787728,{x:.1,y:.5,z:.22}),...ii(-.1,.5,.3,.05,-1),...ii(.1,.5,.3,.05),P(Ne(.04,.1,8),15905076,{y:.42,z:.31,rx:Math.PI/2+.4}),P(Ne(.06,.15,8),9071180,{x:-.15,y:.72}),P(Ne(.06,.15,8),9071180,{x:.15,y:.72})]);break}case"frog":{t=Hi([P(Gt(.2,14,10),6076490,{y:.15,sy:.7}),P(Gt(.14,12,8),14215328,{y:.1,z:.06,sy:.5}),P(Gt(.07,10,8),6076490,{x:-.09,y:.27,z:.1}),P(Gt(.07,10,8),6076490,{x:.09,y:.27,z:.1}),...ii(-.1,.29,.14,.04,-1),...ii(.1,.29,.14,.04),P(Gt(.07,10,8),5152830,{x:-.18,y:.07,z:-.05,sz:1.6}),P(Gt(.07,10,8),5152830,{x:.18,y:.07,z:-.05,sz:1.6})]);break}case"goat":{t=Hi([P(Gt(.28,16,12),15921126,{y:.92,sz:1.75}),P(Gt(.17,14,10),15921126,{y:1.25,z:.55,sz:1.35}),P(Ne(.045,.36,8),9076596,{x:-.09,y:1.46,z:.42,rx:-.75}),P(Ne(.045,.36,8),9076596,{x:.09,y:1.46,z:.42,rx:-.75}),P(Gt(.07,10,8),15921126,{x:-.18,y:1.28,z:.5,sx:1.6,sz:.6}),P(Gt(.07,10,8),15921126,{x:.18,y:1.28,z:.5,sx:1.6,sz:.6}),...ii(-.1,1.32,.71,.03,-1),...ii(.1,1.32,.71,.03),P(Ne(.06,.2,8),14472904,{y:1,z:.7,rx:Math.PI}),P(Gt(.05,8,6),14266528,{y:1.18,z:.77})]),i(t,[[-.15,-.32],[.15,-.32],[-.15,.32],[.15,.32]],.65,.055,14472904,4866104);break}case"lizard":{t=Hi([P(Gt(.09,12,8),5222538,{y:.06,sz:3.2}),P(Ne(.05,.45,10),5222538,{y:.06,z:-.45,rx:-Math.PI/2}),P(Gt(.07,12,8),6275738,{y:.08,z:.32,sz:1.4}),...ii(-.05,.12,.36,.022,-1),...ii(.05,.12,.36,.022),...[-1,1].flatMap(n=>[-1,1].map(s=>P(Ue(.015,.015,.14,5),4168310,{x:n*.1,y:.04,z:s*.14,rz:n*1.2})))]);break}case"butterfly":{t=new jt;const n=[16228804,16242506,10139903][Math.floor(Math.random()*3)];for(const s of[-1,1]){const r=new jt,o=new At(Pt([P(Gt(.11,10,6),n,{x:s*.11,sy:.08,sz:.85}),P(Gt(.07,10,6),vs(n,-.1),{x:s*.09,z:-.1,sy:.08})]),Ke);r.add(o),t.add(r),e.push(r)}break}case"whale":{t=Hi([P(Gt(2.2,20,14),4020864,{sz:2.6,sy:.8}),P(zn(3,.2,1.2),4020864,{z:-5.8,y:.3}),P(Gt(1.6,16,10),14148591,{y:-.9,sz:2.2,sy:.4}),...ii(-1.5,.2,3.6,.18,-1),...ii(1.5,.2,3.6,.18)]);break}case"cat":{t=Hi([P(Gt(.17,14,10),15902298,{y:.36,sz:1.9}),P(Gt(.17,14,10),15902298,{y:.56,z:.34}),P(Ne(.07,.15,8),15902298,{x:-.09,y:.73,z:.33}),P(Ne(.07,.15,8),15902298,{x:.09,y:.73,z:.33}),...ii(-.07,.6,.48,.03,-1),...ii(.07,.6,.48,.03),P(Gt(.025,6,4),14252666,{y:.54,z:.51}),P(Ue(.035,.045,.5,8),15902298,{y:.6,z:-.4,rx:-.6})]),i(t,[[-.1,-.2],[.1,-.2],[-.1,.2],[.1,.2]],.22,.04,15902298);break}default:t=Hi([P(ns(.3),16711935,{})])}return t.userData.legs=e,t}const Fl=26,Ol=.62,Ld=7,Dd=10.5,no=2.6,Id=10.5;class dM{constructor(t,e,i){this.state=i,this.col=e,this.char=Zf({sword:!0,gloves:7031344}),t.add(this.char.root),this.pos=new I,this.vel=new I,this.yaw=0,this.mode="ground",this.radius=.38,this.height=1.7,this.stamina=this.maxStamina,this.lastSafe=new I,this.safeTimer=0,this.cold=0,this.jumps=0,this.frozen=!1,this.animOverride=null,this.onEvent=()=>{},this.restrict=null,this.updrafts=[],this.time=0,this.stepPhase=0,this.airTime=0,this._n={x:0,y:1,z:0},this.lanternOn=!1,this.dash=null,this.moveScale=1,this.atkPose=null,this.hurtT=0}get maxStamina(){return 4.5+this.state.data.feathers.length*1.1}teleport(t,e,i){this.pos.set(t,e??vt(t,i),i),this.vel.set(0,0,0),this.mode="ground",this.lastSafe.copy(this.pos),this.char.root.position.copy(this.pos)}floorAt(t,e,i){const n=vt(t,e),s=this.col.supportHeight(t,e,this.radius,i);return s>n?{h:s,terrain:!1}:{h:n,terrain:!0}}steepAt(t,e){return as(t,e,this._n).y<Ol}respawn(t){this.onEvent("respawn",t),this.teleport(this.lastSafe.x,this.lastSafe.y,this.lastSafe.z),this.cold=0,this.stamina=this.maxStamina}update(t,e,i,n=!0){this.time+=t;const s=this.state.data.abilities,r=this.maxStamina;if(this.frozen){this.vel.set(0,0,0),this.char.animate({mode:this.animOverride||"idle",speed:0,dt:t,t:this.time,atk:this.atkPose}),this._syncModel(t);return}const o=e.axis(),l=i.forward(),h=i.right();let c=l.x*o.y+h.x*o.x,u=l.z*o.y+h.z*o.x;const d=Math.hypot(c,u),p=n&&e.wasPressed("Space"),g=e.isDown("Space"),y=e.isDown("ShiftLeft","ShiftRight"),m=this.pos,f=this.vel,x=pi(m.x,m.z);let b="idle",_=0;switch(this.mode){case"ground":{const S=x-m.y,T=S>.55?.6:1,A=(y?Dd:Ld)*T*this.moveScale;f.x=ni(f.x,c*A,12,t),f.z=ni(f.z,u*A,12,t),this.dash&&(f.x=this.dash.vx,f.z=this.dash.vz);let M=m.x+f.x*t,E=m.z+f.z*t;const R=this.floorAt(M,E,m.y+.6);if(R.terrain&&R.h>m.y+.04&&this.steepAt(M,E)){if(d>.1&&this.stamina>.05){m.x=M,m.z=E,m.y=R.h,this.mode="climb",this.onEvent("grab");break}M=m.x,E=m.z,f.x=0,f.z=0}m.x=M,m.z=E,this.col.resolve(m,this.radius,this.height);const D=this.floorAt(m.x,m.z,m.y+.6);if(D.h<m.y-.65){this.mode="air",f.y=0,this.jumps=1,this.airTime=0;break}if(m.y=D.h,f.y=0,D.terrain&&this.steepAt(m.x,m.z)){this.mode="slide";break}d>.1&&!this.dash&&this.moveScale>.5&&(this.yaw=qi(this.yaw,Math.atan2(c,u),Math.min(1,t*12))),this.stamina=Math.min(r,this.stamina+t*3),_=Math.hypot(f.x,f.z),b=_>.4?"walk":"idle",this.stepPhase+=_*t,this.stepPhase>1.6&&(this.stepPhase=0,this.onEvent("step",S>.2?"water":"ground")),p&&!this.dash&&(f.y=9.2,this.mode="air",this.jumps=1,this.airTime=0,this.onEvent("jump")),S>1.15&&(this.mode="swim",this.onEvent("splash")),this.safeTimer+=t,this.safeTimer>.5&&S<.1&&!this.steepAt(m.x,m.z)&&(this.safeTimer=0,(!this.restrict||this.restrict(m,!0)!==!1)&&this.lastSafe.copy(m));break}case"air":case"glide":{if(this.airTime+=t,this.mode==="air"){const E=f.y>0&&g?Fl*.62:Fl;f.y-=E*t;const R=y?Dd:Ld;f.x=ni(f.x,c*R,d>.1?5:1.5,t),f.z=ni(f.z,u*R,d>.1?5:1.5,t),d>.1&&(this.yaw=qi(this.yaw,Math.atan2(c,u),Math.min(1,t*8))),p&&(s.boots&&this.jumps<2?(f.y=8.6,this.jumps=2,this.onEvent("djump")):s.glider&&(this.mode="glide",this.onEvent("glide"))),b="air"}else{if(!g){this.mode="air";break}let E=-2.4;for(const D of this.updrafts)Math.hypot(m.x-D.x,m.z-D.z)<D.r&&m.y<D.top&&(E=7.5);f.y>E?f.y=Math.max(E,f.y-Fl*t):f.y=ni(f.y,E,E>0?3:6,t),d>.1&&(this.yaw=qi(this.yaw,Math.atan2(c,u),Math.min(1,t*2.6)));const R=o.y<-.5?.55:1;f.x=ni(f.x,Math.sin(this.yaw)*Id*R,3,t),f.z=ni(f.z,Math.cos(this.yaw)*Id*R,3,t),b="glide"}let S=m.x+f.x*t,T=m.z+f.z*t;const A=vt(S,T);if(A>m.y+.3&&this.steepAt(S,T)){if(d>.1&&this.stamina>.05){m.x=S,m.z=T,m.y=Math.max(m.y,A),this.mode="climb",f.set(0,0,0),this.onEvent("grab");break}S=m.x,T=m.z,f.x=0,f.z=0}m.x=S,m.z=T,m.y+=f.y*t,this.col.resolve(m,this.radius,this.height);const M=this.floorAt(m.x,m.z,m.y+(f.y<=0?.35:.05));if(m.y<=M.h)if(f.y<=0){const E=-f.y;m.y=M.h,f.y=0,M.terrain&&this.steepAt(m.x,m.z)?this.mode=d>.1&&this.stamina>.05?"climb":"slide":this.mode="ground",this.onEvent("land",E),this.jumps=0}else m.y=M.h;this.mode!=="ground"&&m.y<x-1.15&&(this.mode="swim",f.y=0,this.onEvent("splash"));break}case"climb":{const S=as(m.x,m.z,this._n),T=this.floorAt(m.x,m.z,m.y+.3);if(S.y>=Ol||!T.terrain){this.mode="ground";break}const A=Math.hypot(S.x,S.z),M=-S.x/A,E=-S.z/A,R=A/S.y,D=-E,z=M,B=o.y,N=o.x;let H=M*(B*no/R)+D*(N*no*.8),G=E*(B*no/R)+z*(N*no*.8);const W=m.x+H*t,it=m.z+G*t,F=Math.abs(B)+Math.abs(N)>.1;m.x=W,m.z=it;const K=m.y;if(m.y=vt(m.x,m.z),this.col.resolve(m,this.radius,this.height),this.stamina-=t*(F?1:.35),this.yaw=qi(this.yaw,Math.atan2(M,E),Math.min(1,t*10)),b="climb",_=F?1:0,F&&Math.abs(m.y-K)>0&&(this.stepPhase+=t,this.stepPhase>.35&&(this.stepPhase=0,this.onEvent("climbstep"))),this.stamina<=0){this.stamina=0,this.mode="slide",this.onEvent("exhausted");break}p&&this.stamina>.6&&(this.stamina-=1.2,f.set(M*1.2,7.5,E*1.2),this.mode="air",this.jumps=2,this.airTime=0,this.onEvent("jump")),m.y<x-1.15&&(this.mode="swim");break}case"slide":{const S=as(m.x,m.z,this._n);if(S.y>=Ol){this.mode="ground";break}const T=Math.hypot(S.x,S.z)||1,A=S.x/T,M=S.z/T;f.x=ni(f.x,A*8,4,t),f.z=ni(f.z,M*8,4,t),m.x+=f.x*t,m.z+=f.z*t,this.col.resolve(m,this.radius,this.height);const E=this.floorAt(m.x,m.z,m.y+.6);if(E.h<m.y-.8){this.mode="air",f.y=0;break}m.y=E.h,b="slide",d>.1&&c*-A+u*-M>.3&&this.stamina>.5&&(this.mode="climb"),m.y<x-1.15&&(this.mode="swim",this.onEvent("splash"));break}case"swim":{const S=s.fins,T=S?y?8:6:3.2;f.x=ni(f.x,c*T,4,t),f.z=ni(f.z,u*T,4,t);let A=m.x+f.x*t,M=m.z+f.z*t;const E=vt(A,M),R=pi(A,M);if(E>R-1.1)if(this.steepAt(A,M)&&E>R-.2){if(d>.1&&this.stamina>.05){m.x=A,m.z=M,m.y=E,this.mode="climb";break}A=m.x,M=m.z}else{m.x=A,m.z=M,m.y=Math.max(E,R-1.05),this.mode="ground";break}if(m.x=A,m.z=M,this.col.resolve(m,this.radius,this.height),m.y=R-1.05+Math.sin(this.time*2.2)*.06,d>.1&&(this.yaw=qi(this.yaw,Math.atan2(c,u),Math.min(1,t*6))),b="swim",_=Math.hypot(f.x,f.z),this.stamina=Math.min(r,this.stamina+t),S)this.cold=0;else if(this.cold+=t,this.cold>1.5){this.respawn("cold");return}this.stepPhase+=_*t,this.stepPhase>2.2&&(this.stepPhase=0,this.onEvent("stroke"));break}}this.mode!=="swim"&&(this.cold=0),this.dash&&(this.dash.t-=t,this.dash.t<=0&&(this.dash=null)),this.restrict&&this.restrict(m,!1),this.hurtT>0&&(this.hurtT-=t,this.atkPose||(b="hurt")),this.animOverride&&(b=this.animOverride),this.char.animate({mode:b,speed:_,dt:t,t:this.time,atk:this.atkPose}),this._syncModel(t)}_syncModel(t){const e=this.char.root;e.position.copy(this.pos),e.rotation.y=qi(e.rotation.y,this.yaw,Math.min(1,t*20)),this.char.lantern.visible=this.lanternOn}}class fM{constructor(t){this.cam=t,this.yaw=Math.PI,this.pitch=.32,this.dist=8,this.wantDist=8,this.target=new I,this.photo=!1,this.fovBase=60,this.photoFov=45,this.shake=0,this.override=null}forward(){return{x:-Math.sin(this.yaw),z:-Math.cos(this.yaw)}}right(){return{x:Math.cos(this.yaw),z:-Math.sin(this.yaw)}}update(t,e,i,n){const s=.0025*((n==null?void 0:n.sensitivity)??1),r=i.look();if(this.yaw-=r.dx*s,this.pitch+=r.dy*s*(n!=null&&n.invertY?-1:1),this.pitch=rn(this.pitch,-.45,1.25),this.photo?this.photoFov=rn(this.photoFov+r.wheel*4,15,70):this.wantDist=rn(this.wantDist+r.wheel*.8,3.5,16),this.override){const f=this.override;this.cam.position.lerp(f.pos,1-Math.exp(-t*(f.speed||2))),this.target.lerp(f.look,1-Math.exp(-t*(f.speed||2))),this.cam.lookAt(this.target),this.cam.fov=ni(this.cam.fov,f.fov||this.fovBase,4,t),this.cam.updateProjectionMatrix();return}const o=this.photo?new I(e.x,e.y+1.7,e.z):new I(e.x,e.y+1.5,e.z);this.target.x=ni(this.target.x,o.x,14,t),this.target.y=ni(this.target.y,o.y,8,t),this.target.z=ni(this.target.z,o.z,14,t);let l=this.photo?.01:this.wantDist;const h=Math.cos(this.pitch),c=Math.sin(this.pitch),u=Math.sin(this.yaw)*h,d=c,p=Math.cos(this.yaw)*h;if(!this.photo)for(let f=.15;f<=1;f+=.08){const x=l*f,b=this.target.x+u*x,_=this.target.y+d*x,S=this.target.z+p*x;if(vt(b,S)+.35>_){l=Math.max(1.2,x-.4);break}}this.dist=l<this.dist?ni(this.dist,l,18,t):ni(this.dist,l,4,t);const g=this.cam.position;g.set(this.target.x+u*this.dist,this.target.y+d*this.dist,this.target.z+p*this.dist);const y=vt(g.x,g.z)+.4;if(g.y<y&&(g.y=y),this.shake>0&&(this.shake=Math.max(0,this.shake-t*2),g.x+=(Math.random()-.5)*this.shake*.3,g.y+=(Math.random()-.5)*this.shake*.3),this.photo){this.cam.position.set(this.target.x,this.target.y,this.target.z);const f=new I(this.target.x-u,this.target.y-d,this.target.z-p);this.cam.lookAt(f)}else this.cam.lookAt(this.target);const m=this.photo?this.photoFov:this.fovBase;Math.abs(this.cam.fov-m)>.01&&(this.cam.fov=ni(this.cam.fov,m,10,t),this.cam.updateProjectionMatrix())}}const Pe=a=>document.querySelector(a);class pM{constructor(){this.root=Pe("#hud"),this.shard=Pe("#c-shard b"),this.feather=Pe("#c-feather b"),this.coin=Pe("#c-coin b"),Pe("#c-shard i").textContent="/"+sr,Pe("#c-feather i").textContent="/"+Mh,this.clockText=Pe("#clock-text"),this.clockIcon=Pe("#clock-icon"),this.weather=Pe("#weather"),this.stamina=Pe("#stamina"),this.staminaFg=Pe("#stamina-fg"),this.prompt=Pe("#prompt"),this.promptText=Pe("#prompt span"),this.region=Pe("#region-banner"),this.toasts=Pe("#toasts"),this.big=Pe("#big-banner"),this.compass=Pe("#compass"),this.compassArrow=Pe("#compass-arrow"),this.compassDist=Pe("#compass-dist"),this.race=Pe("#race-hud"),this.raceTitle=Pe("#race-title"),this.raceTime=Pe("#race-time"),this.keysHint=Pe("#keys-hint"),this.toolsHint=Pe("#tools-hint"),this.vignette=Pe("#dark-vignette"),this._last={},this._regionTimer=null,this._bigTimer=null,this._v=new I;const t=2*Math.PI*22;this.staminaFg.style.strokeDasharray=t,this.circ=t}show(t){this.root.hidden=!t}pop(t){t.parentElement.classList.add("pop"),setTimeout(()=>t.parentElement.classList.remove("pop"),200)}update(t){const e=t.state.data,i=(d,p,g)=>{this._last[d]!==g&&(this._last[d]!==void 0&&this.pop(p),this._last[d]=g,p.textContent=g)};i("s",this.shard,e.shards.length),i("f",this.feather,e.feathers.length),i("c",this.coin,e.coins);const n=Math.floor(e.time),s=Math.floor((e.time-n)*60),r=v("第{0}天 {1}:{2}",[e.day,String(n).padStart(2,"0"),String(Math.floor(s/10)*10).padStart(2,"0")]);this._last.clock!==r&&(this._last.clock=r,this.clockText.textContent=r);const o=t.sky.night>.5?"🌙":e.time<7||e.time>18?"🌅":"☀️";this._last.icon!==o&&(this._last.icon=o,this.clockIcon.textContent=o);const l=t.sky.rainTarget>0?"🌧️":"";this._last.w!==l&&(this._last.w=l,this.weather.textContent=l);const h=t.player,c=h.stamina/h.maxStamina,u=c<.999||h.mode==="climb";if(this.stamina.hidden=!u,u){this._v.set(h.pos.x,h.pos.y+1.9,h.pos.z).project(t.camera);const d=(this._v.x*.5+.5)*innerWidth+46,p=(-this._v.y*.5+.5)*innerHeight;this.stamina.style.left=d+"px",this.stamina.style.top=p+"px",this.staminaFg.style.strokeDashoffset=this.circ*(1-c),this.stamina.classList.toggle("low",c<.25)}}setPrompt(t){this._last.prompt!==t&&(this._last.prompt=t,this.prompt.hidden=!t,t&&(this.promptText.textContent=t))}toast(t,e=2600){const i=document.createElement("div");for(i.className="toast",i.textContent=t,this.toasts.appendChild(i);this.toasts.children.length>4;)this.toasts.firstChild.remove();setTimeout(()=>i.classList.add("out"),e),setTimeout(()=>i.remove(),e+600)}banner(t,e="",i=2600){this.big.querySelector(".t1").textContent=t,this.big.querySelector(".t2").textContent=e,this.big.classList.add("show"),clearTimeout(this._bigTimer),this._bigTimer=setTimeout(()=>this.big.classList.remove("show"),i)}showRegion(t){this.region.textContent=t,this.region.classList.add("show"),clearTimeout(this._regionTimer),this._regionTimer=setTimeout(()=>this.region.classList.remove("show"),2600)}setCompass(t,e){if(t===null){this.compass.hidden=!0;return}this.compass.hidden=!1,this.compassArrow.style.transform=`rotate(${t-Math.PI/2}rad)`,this.compassDist.textContent=v("{0} 米",[Math.round(e)])}setRace(t,e){if(t===null){this.race.hidden=!0;return}this.race.hidden=!1,this.raceTitle.textContent=t,this.raceTime.textContent=e}setDarkness(t){this.vignette.style.opacity=t}setToolsHint(t){this._last.tools!==t&&(this._last.tools=t,this.toolsHint.textContent=t)}}const gs=(a,t=document)=>t.querySelector(a);class mM{constructor(t){this.audio=t,this.el=gs("#dialog"),this.nameEl=gs(".name",this.el),this.textEl=gs(".text",this.el),this.choicesEl=gs(".choices",this.el),this.nextEl=gs(".next",this.el),this.chatEl=gs(".chat",this.el),this.inputEl=gs("input",this.chatEl),this.active=!1,this._resolve=null,this._typing=null,this._choice=-1,this.voice=500,addEventListener("keydown",e=>this._key(e)),this.el.addEventListener("mousedown",e=>{e.target.classList.contains("choice")||e.target.tagName==="INPUT"||this._advance()})}open(t=500){this.active=!0,this.voice=t,this.el.hidden=!1}close(){this.active=!1,this.el.hidden=!0,this.closedAt=performance.now()}_key(t){if(this.active){if(this.chatEl.hidden===!1){if(t.code==="Enter"){t.preventDefault();const e=this.inputEl.value.trim();this.inputEl.value="",this._finish(e||null)}else t.code==="Escape"&&(t.preventDefault(),this._finish(null));return}if(this._choice>=0){const e=this.choicesEl.children.length;["ArrowUp","KeyW"].includes(t.code)?(this._select((this._choice-1+e)%e),t.preventDefault()):["ArrowDown","KeyS"].includes(t.code)?(this._select((this._choice+1)%e),t.preventDefault()):["Space","KeyE","Enter"].includes(t.code)&&(t.preventDefault(),this._typing?this._completeTyping():this._finish(this._choice));return}["Space","KeyE","Enter"].includes(t.code)&&(t.preventDefault(),this._advance())}}_advance(){if(this._typing){this._completeTyping();return}this._choice>=0||this._finish(!0)}_finish(t){var i;const e=this._resolve;this._resolve=null,this._choice=-1,this.choicesEl.innerHTML="",this.chatEl.hidden=!0,e&&((i=this.audio)==null||i.play("click"),e(t))}_type(t){this.textEl.textContent="",this.nextEl.hidden=!0;let e=0;return new Promise(i=>{const n=()=>{var s;if(this._typing){if(e+=1,this.textEl.textContent=t.slice(0,e),e%2===0&&t[e-1]!==" "&&((s=this.audio)==null||s.play("blip",this.voice)),e>=t.length){this._typing=null,this.nextEl.hidden=!1,i();return}this._typing.timer=setTimeout(n,/[，。！？…、.,!?]/.test(t[e-1])?110:28)}};this._typing={text:t,done:i,timer:setTimeout(n,30)}})}_completeTyping(){if(!this._typing)return;clearTimeout(this._typing.timer);const{text:t,done:e}=this._typing;this._typing=null,this.textEl.textContent=t,this.nextEl.hidden=this._choice>=0,e()}say(t,e){return this.nameEl.textContent=t,this.nameEl.hidden=!t,new Promise(i=>{this._resolve=i,this._type(e)})}choose(t,e,i){return this.nameEl.textContent=t,this.nameEl.hidden=!t,new Promise(n=>{this._resolve=n,this._choice=0,this._type(e).then(()=>{this.nextEl.hidden=!0}),this.choicesEl.innerHTML="",i.forEach((s,r)=>{const o=document.createElement("div");o.className="choice",o.textContent=s,o.style.pointerEvents="auto",o.onmouseenter=()=>this._select(r),o.onclick=()=>this._finish(r),this.choicesEl.appendChild(o)}),this._select(0)})}_select(t){this._choice=t,[...this.choicesEl.children].forEach((e,i)=>e.classList.toggle("sel",i===t))}chat(t,e){return this.nameEl.textContent=t,this.textEl.textContent=e,this.nextEl.hidden=!0,this.chatEl.hidden=!1,setTimeout(()=>this.inputEl.focus(),30),new Promise(i=>{this._resolve=i})}thinking(t){this.nameEl.textContent=t,this.textEl.innerHTML=v('<span class="thinking">（思考中…）</span>'),this.nextEl.hidden=!0}}function Jf(a,t){var s,r;const e=a.data,i=o=>{var l;return((l=e.quests[o])==null?void 0:l.stage)||0},n=[];if(n.push({title:v("点亮星屑灯塔"),desc:e.ending?v("你点亮了灯塔，群岛重新有了光。"):v("收集星屑（{0}/{1}），登上霜顶雪山顶，打开灯塔的门。",[e.shards.length,Ms]),done:e.ending,main:!0}),e.met.includes("aila")&&n.push({title:v("艾拉的礼物"),desc:e.abilities.glider?v("你得到了滑翔翼：在空中再按一次空格展开。"):v("先在村子附近找到 3 颗星屑，再回去找艾拉奶奶（{0}/3）。",[Math.min(3,e.shards.length)]),done:e.abilities.glider}),e.met.includes("pip")){const o=e.codex.length,l=e.shards.includes("pip3");n.push({title:v("皮普的图鉴"),desc:l?v("图鉴研究完成！"):v("按 C 打开相机拍摄动植物和地标。图鉴 {0}/{1}，凑满 10 / 20 / 30 条去找皮普博士领奖励。",[o,Ii.length]),done:l})}if(i("mia")>=1){const o=((r=(s=e.quests.mia)==null?void 0:s.penned)==null?void 0:r.length)||0;n.push({title:v("走失的羊"),desc:i("mia")>=2?v("米娅送了你一盏提灯。"):v("把走失的 3 只羊带回羊圈（{0}/3）。走到羊身边按 E，它就会跟着你。",[o]),done:i("mia")>=2})}if(i("hai")>=1){const o=Ii.filter(l=>l.fish&&e.codex.includes(l.id)).length;n.push({title:v("老海的钓鱼课"),desc:i("hai")>=2?v("老海送了你一双脚蹼，现在可以下海游泳了。"):v("钓到 3 种不同的鱼，然后回码头找老海（{0}/3）。",[Math.min(3,o)]),done:i("hai")>=2}),n.push({title:v("传说中的金鳞鱼"),desc:e.shards.includes("golden_fish")?v("你钓到了金鳞鱼！"):v("老海说海里有一种会发光的金鳞鱼，非常难钓。"),done:e.shards.includes("golden_fish")})}i("kuku")>=1&&n.push({title:v("发光蘑菇"),desc:i("kuku")>=2?v("菇菇很开心。"):v("在迷雾森林深处找到 5 个发光蘑菇（{0}/5），需要提灯才能进去。",[e.items.mushrooms]),done:i("kuku")>=2}),e.met.includes("tiao")&&n.push({title:v("峡谷赛跑"),desc:e.shards.includes("race")?v("你赢了跳跳！"):v("和跳跳比赛，看谁先跑到红石拱门下面。"),done:e.shards.includes("race")}),e.met.includes("hoshino")&&n.push({title:v("星空的秘密"),desc:e.shards.includes("stars")?v("三座石台都点亮了。"):v("夜晚按照星野说的顺序点亮天文台外的三座石台：天鹅、猎户、北斗。"),done:e.shards.includes("stars")}),e.met.includes("feng")&&n.push({title:v("怕冷的登山者"),desc:e.feathers.includes("f_feng")?v("阿峰把他的金羽毛送给了你。"):v("阿峰想要一杯热可可。村里的阿贝那里有卖。"),done:e.feathers.includes("f_feng")});for(const o of t.digs){if(!e.maps.includes(o.map))continue;const l=e.dug.includes(o.id);n.push({title:v("藏宝图"),desc:l?v("宝藏已经挖出来了。"):o.clue+(e.abilities.shovel?v("（拿着铲子在那里按 E 挖掘）"):v("（需要先买一把铲子）")),done:l})}return n}function gM(a,t){return Jf(a,t).filter(e=>!e.done).map(e=>v("{0}：{1}",[e.title,e.desc])).join(`
`)}const xs=(a,t=document)=>t.querySelector(a),xM=[["map",v("地图")],["quests",v("任务")],["collect",v("收集")],["codex",v("图鉴")],["wardrobe",v("装扮")],["settings",v("设置")]],Xi=64;function vM(a=256){const t=document.createElement("canvas");t.width=t.height=a;const e=t.getContext("2d"),i=e.createImageData(a,a),n=new St,s=$t*2/a;for(let r=0;r<a;r++)for(let o=0;o<a;o++){const l=-$t+(o+.5)*s,h=-$t+(r+.5)*s,c=vt(l,h),u=pi(l,h);if(c<u){const p=Math.min(1,(u-c)/12);n.setRGB(.38-p*.2,.72-p*.25,.85-p*.15)}else{const p=vt(l-s,h-s);_h(l,h,c,.9,n),n.convertLinearToSRGB();const g=Math.max(-.25,Math.min(.25,(c-p)*.05));n.offsetHSL(0,0,g),c>u&&c<u+.6&&n.lerp(new St(.95,.93,.8),.4)}const d=(r*a+o)*4;i.data[d]=n.r*255,i.data[d+1]=n.g*255,i.data[d+2]=n.b*255,i.data[d+3]=255}return e.putImageData(i,0,0),t}class yM{constructor(t){this.game=t,this.el=xs("#menu"),this.tabsEl=xs(".tabs",this.el),this.body=xs(".tab-body",this.el),this.tab="map",this.open_=!1,this.mapImg=null;for(const[e,i]of xM){const n=document.createElement("div");n.className="tab",n.textContent=i,n.dataset.id=e,n.onclick=()=>{this.game.audio.play("click"),this.show(e)},this.tabsEl.appendChild(n)}}get isOpen(){return this.open_}open(t=this.tab,e={}){this.open_=!0,this.travelOnly=!!e.travel,this.el.hidden=!1,this.game.input.unlock(),this.game.audio.play("open"),this.show(t)}close(){this.open_=!1,this.el.hidden=!0,this.game.audio.play("close"),this.game.state.save()}show(t){this.tab=t,[...this.tabsEl.children].forEach(e=>e.classList.toggle("active",e.dataset.id===t)),this.body.innerHTML="",this["_"+t]()}_map(){const t=this.game,e=t.state.data;this.mapImg||(this.mapImg=vM(256));const i=document.createElement("div");i.className="map-wrap";const n=document.createElement("canvas");n.width=n.height=640;const s=document.createElement("div");s.className="map-side",i.append(n,s),this.body.appendChild(i);const r=n.getContext("2d"),o=640,l=(f,x)=>[(f+$t)/($t*2)*o,(x+$t)/($t*2)*o];r.imageSmoothingEnabled=!0,r.drawImage(this.mapImg,0,0,o,o);const h=e.reveal,c=o/Xi;r.fillStyle="rgba(235, 228, 210, 0.92)";for(let f=0;f<Xi;f++)for(let x=0;x<Xi;x++)h[f*Xi+x]!=="1"&&r.fillRect(x*c-.5,f*c-.5,c+1,c+1);const u=(f,x)=>{const b=Math.floor((f+$t)/($t*2)*Xi),_=Math.floor((x+$t)/($t*2)*Xi);return h[_*Xi+b]==="1"};r.font="bold 15px sans-serif",r.textAlign="center";for(const f of Object.values(Fn)){if(!u(f.x,f.z))continue;const[x,b]=l(f.x,f.z);r.fillStyle="rgba(255,255,255,0.9)",r.strokeStyle="rgba(0,0,0,.4)",r.lineWidth=3,r.strokeText(f.name,x,b),r.fillText(f.name,x,b)}for(const f of t.content.digs){if(!e.maps.includes(f.map)||e.dug.includes(f.id))continue;const[x,b]=l(f.x+9,f.z-6);r.strokeStyle="#d0453a",r.lineWidth=3,r.setLineDash([6,5]),r.beginPath(),r.arc(x,b,22,0,Math.PI*2),r.stroke(),r.setLineDash([]),r.fillStyle="#d0453a",r.fillText("✕",x,b+5)}r.font="18px sans-serif";for(const f of t.npcs.list){if(!e.met.includes(f.id))continue;const[x,b]=l(f.pos.x,f.pos.z);r.fillText("💬",x,b+6)}{const[f,x]=l(t.world.lighthouse.x,t.world.lighthouse.z);r.fillText("🗼",f,x+6)}this._fireHit=[];for(const f of t.world.campfires){const x=e.campfires.includes(f.id);if(!x&&!u(f.x,f.z))continue;const[b,_]=l(f.x,f.z);r.beginPath(),r.arc(b,_,11,0,Math.PI*2),r.fillStyle=x?"#ff9a3c":"#9a9a9a",r.fill(),r.lineWidth=2,r.strokeStyle="#fff",r.stroke(),r.font="13px sans-serif",r.fillStyle="#fff",r.fillText("🔥",b,_+5),x&&this._fireHit.push({c:f,cx:b,cz:_})}let[d,p]=l(t.player.pos.x,t.player.pos.z);const g=d<0||p<0||d>o||p>o;d=Math.max(12,Math.min(o-12,d)),p=Math.max(12,Math.min(o-12,p)),r.save(),r.translate(d,p),r.rotate(-t.player.yaw+Math.PI),r.beginPath(),r.moveTo(0,-12),r.lineTo(8,9),r.lineTo(0,4),r.lineTo(-8,9),r.closePath(),r.fillStyle="#e94e3c",r.fill(),r.strokeStyle="#fff",r.lineWidth=2,r.stroke(),r.restore();const y=t.canTravel(),m=`<div class="sec">${v("远方群岛")}</div><div>${g?v("你在地图之外：距离群岛中心 <b>{0} 米</b>",[Math.round(Math.hypot(t.player.pos.x,t.player.pos.z))]):v("走出海岸，沿着沙洲栈道就能到达。")}<br>${v("最远到过 {0} 米",[Math.round(e.farthest||0)])}</div>`;s.innerHTML=`<div class="sec">${v("图例")}</div>
      <div>🔥 ${v("营火：")}${y?`<b>${v("点击已点亮的营火快速旅行")}</b>`:v("现在不能快速旅行")}</div>
      <div>💬 ${v("认识的居民")}</div><div>🗼 ${v("星屑灯塔")}</div><div style="color:#d0453a">✕ ${v("藏宝图标记")}</div>
      <div class="sec">${v("已点亮营火 {0}/{1}",[e.campfires.length,t.world.campfires.length])}</div>
      <div>${t.world.campfires.filter(f=>e.campfires.includes(f.id)).map(f=>f.name).join("<br>")||v("还没有点亮任何营火。走到营火旁按 E 点亮。")}</div>${m}`,n.onclick=f=>{if(!y)return;const x=n.getBoundingClientRect(),b=(f.clientX-x.left)/x.width*o,_=(f.clientY-x.top)/x.height*o;for(const S of this._fireHit)if(Math.hypot(b-S.cx,_-S.cz)<16){this.close(),t.fastTravel(S.c);return}}}_quests(){const t=Jf(this.game.state,this.game.content);t.sort((e,i)=>e.done-i.done||(i.main?1:0)-(e.main?1:0)),this.body.innerHTML=t.map(e=>`<div class="quest ${e.done?"done":""}"><div class="t">${e.done?"✔ ":""}${e.title}</div><div class="d">${e.desc}</div></div>`).join("")}_collect(){const t=this.game.state.data,e=Object.entries(bh).map(([l,h])=>`<div class="card ${t.abilities[l]?"":"locked"}"><div class="t">${t.abilities[l]?h:v("？？？")}</div></div>`).join(""),i=Object.values(t.items.fish).reduce((l,h)=>l+h,0),n=Math.floor(t.playTime/60),s=(l,h)=>`<div class="stat"><span>${l}</span><b>${h}</b></div>`,r=Object.entries(t.items.fish).map(([l,h])=>{var c;return`<div class="card"><div class="t">🐟 ${((c=Ii.find(u=>u.id===l))==null?void 0:c.name)||l} × ${h}</div></div>`}).join(""),o=t.maps.map(l=>{var h;return`<div class="card"><div class="t">🗺️ ${v("藏宝图")}</div><div class="d">${((h=this.game.content.digs.find(c=>c.map===l))==null?void 0:h.clue)||""}</div></div>`}).join("");this.body.innerHTML=`
      <div class="sec">${v("进度")}</div>
      ${s("⭐ "+v("星屑"),`${t.shards.length} / ${sr}`)}
      ${s("🪶 "+v("金羽毛（体力上限）"),`${t.feathers.length} / ${Mh}`)}
      ${s("🐚 "+v("贝壳币"),t.coins)}
      ${s("📖 "+v("图鉴"),`${t.codex.length} / ${Ii.length}`)}
      ${s("🔥 "+v("营火"),`${t.campfires.length} / ${this.game.world.campfires.length}`)}
      ${s("🎣 "+v("钓到的鱼"),i)}
      ${s("📦 "+v("打开的宝箱"),`${t.chests.length} / ${this.game.content.chests.length}`)}
      ${s("⏱ "+v("游戏时间"),v("{0} 分钟",[n]))}
      <div class="sec">${v("道具")}</div><div class="grid">${e}</div>
      <div class="sec">${v("背包")}</div>
      <div class="grid">
        <div class="card"><div class="t">☕ ${v("热可可")} × ${t.items.cocoa}</div></div>
        <div class="card"><div class="t">🍄 ${v("发光蘑菇")} × ${t.items.mushrooms}</div></div>
        ${r}
        ${o}
      </div>`}_codex(){const t=this.game.state.data,e=[...new Set(Ii.map(i=>i.cat))];this.body.innerHTML=`<div style="color:#8a7c68">${v("按 C 打开相机，对准目标点击拍照即可登记。鱼类需要钓上来才会登记。已登记 {0} / {1}",[t.codex.length,Ii.length])}</div>`+e.map(i=>`<div class="sec">${i}</div><div class="grid">${Ii.filter(n=>n.cat===i).map(n=>{const s=t.codex.includes(n.id);return`<div class="card ${s?"":"locked"}"><div class="t">${s?n.name:v("？？？")}</div><div class="d">${s?n.desc:n.fish?v("用钓竿钓上来"):v("用相机拍下来")}</div></div>`}).join("")}</div>`).join("")}_wardrobe(){const t=this.game.state.data,e=["__none",...t.hats];this.body.innerHTML=`<div style="color:#8a7c68">${v("点击切换帽子。帽子可以在商店买到，或者藏在宝箱里。已收集 {0} / {1}",[t.hats.length,Object.keys(Ya).length])}</div><div class="grid" style="margin-top:12px"></div>`;const i=xs(".grid",this.body);for(const n of e){const s=document.createElement("div");s.className="card clickable"+((t.hat||"__none")===n?" sel":""),s.style.pointerEvents="auto",s.innerHTML=`<div class="t">${n==="__none"?v("不戴帽子"):Ya[n]}</div>`,s.onclick=()=>{t.hat=n==="__none"?null:n,this.game.player.char.setHat(t.hat),this.game.audio.play("click"),this.show("wardrobe")},i.appendChild(s)}for(const n of Object.keys(Ya))if(!t.hats.includes(n)){const s=document.createElement("div");s.className="card locked",s.innerHTML=`<div class="t">${v("？？？")}</div>`,i.appendChild(s)}}_settings(){const t=this.game,e=t.state.data.settings,i=["WASD / 方向键 移动 · 鼠标 转动视角（点击画面锁定，或按住右键拖动）· 滚轮 缩放","空格 跳跃；在空中再按一次：二段跳（弹跳靴）或展开滑翔翼（按住保持滑翔）","朝着陡坡移动就会攀爬，消耗体力；体力用完会滑下来。收集金羽毛可以提升体力上限","Shift 冲刺 · E 互动 · C 相机 · Tab / M 菜单和地图","左键 / J 攻击（连按打出三段连击，空中按下是下落重击）· Q 翻滚闪避（有无敌时间，消耗体力）","走出主岛的海岸（沙洲栈道、游泳或滑翔）就是无限延伸的远方群岛：越远越危险，宝箱也越丰厚"].map(l=>v(l)).join("<br>"),n=l=>`<span style="color:#8a7c68;font-size:13px">${l}</span>`;this.body.innerHTML=`
      <div class="row"><label>${v("语言 / Language")}</label><select id="s-lang">${Object.entries(w1).map(([l,h])=>`<option value="${l}" ${Cs===l?"selected":""}>${h}</option>`).join("")}</select>${n(v("切换后会保存并重新载入"))}</div>
      <div class="row"><label>${v("音效音量")}</label><input type="range" min="0" max="1" step="0.05" id="s-vol" value="${e.volume}"></div>
      <div class="row"><label>${v("音乐音量")}</label><input type="range" min="0" max="1" step="0.05" id="s-music" value="${e.music}"></div>
      <div class="row"><label>${v("鼠标灵敏度")}</label><input type="range" min="0.3" max="2.5" step="0.1" id="s-sens" value="${e.sensitivity}"></div>
      <div class="row"><label>${v("反转 Y 轴")}</label><input type="checkbox" id="s-inv" ${e.invertY?"checked":""}></div>
      <div class="row"><label>${v("画质")}</label><select id="s-quality">${Object.entries(Ao).map(([l,h])=>`<option value="${l}" ${e.quality===l?"selected":""}>${h.label}</option>`).join("")}</select>${n(v("高：泛光、柔和阴影、茂密草地 · 极致：再加环境光遮蔽"))}</div>
      <div class="row"><label>${v("阴影")}</label><input type="checkbox" id="s-shadow" ${e.shadows?"checked":""}>${n(v("关闭可以提升帧率"))}</div>
      <div class="row"><label>${v("AI 闲聊")}</label><input type="checkbox" id="s-ai" ${e.aiChat?"checked":""}>${n(t.ai.available?v("已连接：和居民对话时可以选择“随便聊聊”"):v("服务器未配置 API Key，此功能不可用"))}</div>
      <div class="sec">${v("操作说明")}</div>
      <div class="d" style="line-height:1.9;color:#8a7c68">${i}</div>
      <div class="row" style="margin-top:20px"><button class="btn ghost" id="s-save">${v("保存游戏")}</button><button class="btn ghost" id="s-title">${v("保存并返回标题")}</button></div>`;const s=(l,h)=>{const c=xs(l,this.body);c.style.pointerEvents="auto",c.oninput=c.onchange=()=>h(c)};s("#s-lang",l=>{l.value!==Cs&&(t.state.save(),Pf(l.value),location.reload())}),s("#s-vol",l=>{e.volume=+l.value,t.applySettings()}),s("#s-music",l=>{e.music=+l.value,t.applySettings()}),s("#s-sens",l=>{e.sensitivity=+l.value}),s("#s-inv",l=>{e.invertY=l.checked}),s("#s-shadow",l=>{e.shadows=l.checked,t.applySettings()}),s("#s-quality",l=>{e.quality=l.value,t.applySettings()}),s("#s-ai",l=>{e.aiChat=l.checked});const r=xs("#s-save",this.body);r.style.pointerEvents="auto",r.onclick=()=>{t.state.save(),t.hud.toast(v("已保存"))};const o=xs("#s-title",this.body);o.style.pointerEvents="auto",o.onclick=()=>{t.state.save(),location.reload()}}}class _M{constructor(t){this.game=t,this.list=[],this.current=null,this.running=!1}add(t){return this.list.push(t),t}remove(t){const e=this.list.indexOf(t);e>=0&&this.list.splice(e,1)}update(){const t=this.game;if(this.running||t.busy()){t.hud.setPrompt(null),this.current=null;return}const e=t.player.pos;let i=null,n=1/0;for(const s of this.list){if(s.enabled===!1)continue;const r=typeof s.pos=="function"?s.pos():s.pos,o=r.x-e.x,l=r.z-e.z,h=(r.y??e.y)-e.y,c=Math.hypot(o,l);if(c>(s.radius||2.5)||Math.abs(h)>(s.height||3))continue;const u=s.label();if(!u)continue;const d=c-(s.priority||0);d<n&&(n=d,i={it:s,label:u})}this.current=(i==null?void 0:i.it)||null,t.hud.setPrompt(i?i.label:null),i&&t.input.wasPressed("KeyE")&&performance.now()-(t.dialog.closedAt||0)>250&&this.run(i.it)}async run(t){this.running=!0;try{await t.action()}catch(e){console.error(e)}this.running=!1}}const{Cyl:zd,Cone:kl,Box:Da}=gn;function MM(){const a=new uf;for(let e=0;e<10;e++){const i=e%2?.22:.5,n=e/10*Math.PI*2+Math.PI/2,s=Math.cos(n)*i,r=Math.sin(n)*i;e?a.lineTo(s,r):a.moveTo(s,r)}const t=new ph(a,{depth:.16,bevelEnabled:!0,bevelThickness:.06,bevelSize:.05,bevelSegments:1});return t.center(),t}function bM(){const a=document.createElement("canvas");a.width=a.height=64;const t=a.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,240,170,1)"),e.addColorStop(.3,"rgba(255,220,120,0.5)"),e.addColorStop(1,"rgba(255,200,80,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new uh(a)}class SM{constructor(t){this.g=t;const{scene:e,state:i,content:n,world:s}=t,r=s.anchors;this.items=[];const o=MM(),l=new Se({color:16767050,emissive:16758812,emissiveIntensity:1.2,roughness:.3,metalness:.2}),h=new Do({map:bM(),transparent:!0,depthWrite:!1,blending:Ze}),c=Pt([P(kl(.18,1,6),16769162,{sx:.5,sz:.12,y:.1}),P(zd(.02,.02,1.1,4),13212206,{y:0})]),u=new Se({vertexColors:!0,emissive:16761402,emissiveIntensity:.9,flatShading:!0}),d=f=>{const x=new jt,b=new At(o,l);b.castShadow=!0,x.add(b);const _=new $a(h);return _.scale.setScalar(2.4),x.add(_),x.position.set(f.x,f.y,f.z),e.add(x),x};for(const f of n.shards){if((f.reward||!f.x&&!f.anchor)&&!f.hidden)continue;const x=f.anchor?Ka(f,r):f,b={kind:"shard",id:x.id,def:x,mesh:null,night:!!x.night,hidden:!!x.hidden};x.x!==void 0&&(b.mesh=d(x)),this.items.push(b)}this._makeShard=d;for(const f of n.feathers){if(f.reward)continue;const x=f.anchor?Ka(f,r):f,b=new jt,_=new At(c,u);_.rotation.z=.4,_.castShadow=!0,b.add(_);const S=new $a(h);S.scale.setScalar(1.6),b.add(S),b.position.set(x.x,x.y,x.z),e.add(b),this.items.push({kind:"feather",id:x.id,def:x,mesh:b})}const p=Pt([P(kl(.32,.16,8),16757697,{rx:Math.PI/2}),P(kl(.2,.1,8),16770273,{rx:Math.PI/2,z:.05})]),g=new Se({vertexColors:!0,emissive:16748456,emissiveIntensity:.35,flatShading:!0});this.coins=n.coins.filter(f=>!i.data.coinsTaken.includes(f.id)).map(f=>({...f,alive:!0})),this.coinMesh=new oh(p,g,Math.max(1,this.coins.length)),this.coinMesh.frustumCulled=!1,e.add(this.coinMesh),this._dummy=new ze,this.chests=[];for(const f of n.chests){const x=f.anchor?Ka(f,r):f,b=i.data.chests.includes(x.id),_=new jt,S=new At(Pt([P(Da(1.1,.6,.75),10119738,{y:.3}),P(Da(1.14,.1,.79),14262330,{y:.5}),P(Da(.15,.2,.05),14262330,{y:.45,z:.4})]),Ke),T=new jt;T.position.set(0,.6,-.375);const A=new At(Pt([P(Da(1.1,.3,.75),9067054,{y:.15,z:.375}),P(Da(1.14,.08,.79),14262330,{y:.28,z:.375})]),Ke);T.add(A),S.castShadow=A.castShadow=!0,_.add(S,T);const M=x.y??vt(x.x,x.z);_.position.set(x.x,M,x.z),_.rotation.y=Math.atan2(-x.x,-x.z),b&&(T.rotation.x=-1.9),e.add(_);const E={def:x,grp:_,lid:T,opened:b};this.chests.push(E),t.interact.add({pos:{x:x.x,y:M,z:x.z},radius:2.2,label:()=>E.opened?null:v("打开宝箱"),action:()=>this.openChest(E)}),t.world.colliders.addBox(x.x,x.z,.55,.4,M,M+.9,_.rotation.y,{walkable:!0})}const y=Pt([P(zd(.06,.08,.3,5),14284543,{y:.15}),P(gn.Sph(.2,7,4),7337983,{y:.32,sy:.6})]),m=new Se({vertexColors:!0,emissive:4186367,emissiveIntensity:1.6});this.glow=n.glowMushrooms.filter(f=>!i.data.flags["gm_"+f.id]).map(f=>{const x=new At(y,m);return x.position.set(f.x,f.y,f.z),x.scale.setScalar(1.6),e.add(x),{...f,mesh:x,alive:!0}});for(const f of n.digs)t.interact.add({pos:{x:f.x,y:f.y,z:f.z},radius:3.5,priority:-1,label:()=>{const x=i.data;return x.dug.includes(f.id)||!x.maps.includes(f.map)?null:x.abilities.shovel?v("挖掘"):null},action:async()=>{i.add("dug",f.id),t.audio.play("dig"),t.fx.emit(f.x,f.y+.3,f.z,30,{color:10122832,speed:4,gravity:9,size:.4}),t.player.animOverride="cheer",await t.wait(.6),t.player.animOverride=null,this.spawnShard(f.id,{x:f.x,y:f.y+1.4,z:f.z}),t.hud.toast(v("挖到宝藏了！"))}});for(const f of this.items)if(f.kind==="shard"&&f.hidden&&i.data.flags["spawn_"+f.id]&&!i.has("shards",f.id)){const x=i.data.flags["spawn_"+f.id];this.spawnShard(f.id,x,!0)}this.syncVisibility()}syncVisibility(){const t=this.g.state.data;for(const e of this.items){if(!e.mesh)continue;const i=e.kind==="shard"?t.shards.includes(e.id):t.feathers.includes(e.id);e.taken=i,e.mesh.visible=!i&&!(e.night&&this.g.sky.night<.5)}}spawnShard(t,e,i=!1){let n=this.items.find(s=>s.id===t&&s.kind==="shard");n||(n={kind:"shard",id:t,def:{id:t}},this.items.push(n)),!this.g.state.has("shards",t)&&(n.def={...n.def,...e},n.mesh&&this.g.scene.remove(n.mesh),n.mesh=this._makeShard(n.def),n.hidden=!1,n.taken=!1,this.g.state.data.flags["spawn_"+t]={x:e.x,y:e.y,z:e.z},i||(this.g.audio.play("star"),this.g.fx.emit(e.x,e.y,e.z,50,{color:16769126,speed:6,gravity:1,life:1.4})))}awardShard(t,e){if(this.g.state.has("shards",t))return!1;const i=e||this.g.player.pos;return this.g.fx.emit(i.x,i.y+1.5,i.z,60,{color:16769126,speed:6,gravity:1,life:1.4}),this.collectShard(t),!0}collectShard(t){const e=this.g,i=e.state;if(!i.add("shards",t))return;const n=i.data.shards.length;e.audio.play("shard"),e.hud.banner(v("获得星屑！"),`${n} / ${sr}`),n===3&&!i.data.abilities.glider&&setTimeout(()=>e.hud.toast(v("已经有 3 颗星屑了，回村里找艾拉奶奶吧！"),4e3),2600),n===Ms&&setTimeout(()=>e.hud.toast(v("星屑够了！去霜顶雪山顶点亮灯塔吧！"),5e3),2600),n===sr&&!i.data.hats.includes("crown")&&(i.add("hats","crown"),setTimeout(()=>e.hud.banner(v("全部星屑收集完成！"),v("获得了「星之王冠」，去菜单的装扮里戴上吧"),4500),3e3)),i.save()}collectFeather(t){const e=this.g,i=e.state;i.add("feathers",t)&&(e.audio.play("feather"),e.player.stamina=e.player.maxStamina,e.hud.banner(v("获得金羽毛！"),v("体力上限提升 · {0} / 15",[i.data.feathers.length])),i.save())}async openChest(t){const e=this.g,i=e.state,n=t.def.reward;t.opened=!0,i.add("chests",t.def.id),e.audio.play("chest");const s=performance.now();await new Promise(o=>{const l=()=>{const h=Math.min(1,(performance.now()-s)/400);t.lid.rotation.x=-1.9*h,h<1?requestAnimationFrame(l):o()};l()});const r=t.grp.position;if(e.fx.emit(r.x,r.y+.8,r.z,40,{color:16767050,speed:4,gravity:3}),n.coins&&(i.addCoins(n.coins),e.hud.banner(v("获得 {0} 枚贝壳币",[n.coins]),""),e.audio.play("coin")),n.hat&&(i.add("hats",n.hat),e.hud.banner(v("获得帽子：{0}",[Ya[n.hat]]),v("在菜单的「装扮」里可以戴上"))),n.map){i.add("maps",n.map);const o=e.content.digs.find(l=>l.map===n.map);e.hud.banner(v("获得藏宝图！"),i.data.abilities.shovel?v("去地图上标记的地方挖宝吧"):v("需要一把铲子才能挖宝（阿贝的店里有卖）"),4e3),setTimeout(()=>e.hud.toast(o.clue,6e3),1500)}i.save()}update(t,e){const i=this.g,n=i.player.pos,s=i.state.data,r=n.y+.9,o=i.sky.night>.5;for(const c of this.items){if(!c.mesh||c.taken)continue;const u=!(c.night&&!o);if(c.mesh.visible=u,!u)continue;const d=c.mesh;d.children[0].rotation.y+=t*2,d.position.y=c.def.y+Math.sin(e*2+c.def.x)*.15;const p=d.position.x-n.x,g=d.position.y-r,y=d.position.z-n.z;p*p+y*y<2.6&&Math.abs(g)<1.8?(c.taken=!0,d.visible=!1,i.fx.emit(d.position.x,d.position.y,d.position.z,40,{color:c.kind==="shard"?16769126:16761402,speed:5,gravity:1}),c.kind==="shard"?this.collectShard(c.id):this.collectFeather(c.id)):Math.random()<t*2&&i.fx.emit(d.position.x,d.position.y,d.position.z,1,{color:16773800,speed:.6,gravity:-.5,size:.25,spread:1.2})}const l=this._dummy;let h=0;for(const c of this.coins){if(!c.alive)continue;const u=c.x-n.x,d=c.z-n.z,p=c.y-r;if(u*u+d*d<2&&Math.abs(p)<1.6){c.alive=!1,s.coinsTaken.push(c.id),i.state.addCoins(1),i.audio.play("coin"),i.fx.emit(c.x,c.y,c.z,8,{color:16757697,speed:2.5,size:.25});continue}l.position.set(c.x,c.y+Math.sin(e*3+c.x)*.1,c.z),l.rotation.set(0,e*2+c.z,0),l.updateMatrix(),this.coinMesh.setMatrixAt(h++,l.matrix)}this.coinMesh.count=h,this.coinMesh.instanceMatrix.needsUpdate=!0;for(const c of this.glow)c.alive&&(c.mesh.rotation.y+=t,Math.hypot(c.x-n.x,c.z-n.z)<1.6&&(c.alive=!1,c.mesh.visible=!1,s.flags["gm_"+c.id]=!0,s.items.mushrooms++,i.audio.play("feather"),i.fx.emit(c.x,c.y+.4,c.z,20,{color:7337983,speed:3}),i.hud.toast(v("发光蘑菇 {0}/5",[s.items.mushrooms]))));for(const c of i.content.digs)!s.maps.includes(c.map)||s.dug.includes(c.id)||Math.hypot(c.x-n.x,c.z-n.z)<14&&Math.random()<t*4&&i.fx.emit(c.x,c.y+.2,c.z,1,{color:16773800,speed:1,size:.3,spread:1.5,gravity:-1})}nearestShard(t){let e=null,i=1/0;for(const n of this.items){if(n.kind!=="shard"||!n.mesh||n.taken||!n.mesh.visible)continue;const s=Math.hypot(n.def.x-t.x,n.def.z-t.z);s<i&&(i=s,e=n)}return e?{x:e.def.x,z:e.def.z,d:i}:null}}const wM={aila:{name:v("艾拉奶奶"),voice:380,look:{body:9071541,hair:14606046,scarf:15911244,skirt:!0,legs:5917306,pack:!1,glasses:!0}},pip:{name:v("皮普博士"),voice:620,look:{body:4882369,hair:7028509,scarf:16777215,glasses:!0,pack:8017206},hat:"helmet"},abe:{name:v("货郎阿贝"),voice:470,look:{body:14262330,hair:2829099,scarf:4891615,beard:2829099},hat:"cap"},mia:{name:v("牧羊人米娅"),voice:700,look:{body:6989903,hair:13204026,scarf:15825574,skirt:!0},hat:"straw"},hai:{name:v("渔夫老海"),voice:330,look:{body:3104650,hair:10132122,scarf:16767050,beard:14606046,legs:3881787},anim:"fish",hat:"beanie"},kuku:{name:v("采菇人菇菇"),voice:760,look:{body:14172987,hair:4861984,scarf:16777215,skirt:!0,scale:.85},anim:"sit"},tiao:{name:v("跳跳"),voice:820,look:{body:15903035,hair:2829099,scarf:5222538,scale:.75}},hoshino:{name:v("天文学家星野"),voice:540,look:{body:3095395,hair:1776427,scarf:11832575,glasses:!0},hat:"wizard"},feng:{name:v("登山者阿峰"),voice:420,look:{body:13649210,hair:4861984,scarf:4159689,beard:4861984,pack:4159689},anim:"sit",hat:"beanie"}};class EM{constructor(t){this.g=t,this.list=[],this.history={};for(const[n,s]of Object.entries(wM)){const r=Ka(t.content.npcs[n],t.world.anchors),o=Zf(s.look);s.hat&&o.setHat(s.hat);const l=r.y??vt(r.x,r.z);o.root.position.set(r.x,l,r.z),o.root.rotation.y=r.yaw||0,t.scene.add(o.root);const h={id:n,...s,ch:o,pos:o.root.position,baseYaw:r.yaw||0,talking:!1,t:Math.random()*10};n==="hai"&&(o.rod.visible=!0),this.list.push(h),t.world.colliders.addCylinder(r.x,r.z,.45,l,l+1.8),t.interact.add({pos:h.pos,radius:2.8,priority:.5,label:()=>v("和{0}说话",[h.name]),action:()=>this.talk(h)})}this.cat=aa("cat");const e=-14,i=136;this.cat.position.set(e,vt(e,i),i),t.scene.add(this.cat),t.codexLive.push({id:"cat",obj:this.cat}),t.interact.add({pos:this.cat.position,radius:2,label:()=>v("摸摸团子"),action:async()=>{t.audio.play("meow");const n=this.cat.position;for(let s=0;s<5;s++)setTimeout(()=>t.fx.emit(n.x,n.y+.9,n.z,2,{color:16743080,speed:1,gravity:-1.5,size:.4}),s*120);t.hud.toast(v("团子舒服地眯起了眼睛 😺")),await t.wait(.6)}})}get(t){return this.list.find(e=>e.id===t)}update(t,e){const i=this.g.player.pos;for(const n of this.list){n.t+=t;const s=Math.hypot(i.x-n.pos.x,i.z-n.pos.z),r=n.talking||s<6&&!n.anim;if(n.override!=="walk"){const l=r?Math.atan2(i.x-n.pos.x,i.z-n.pos.z):n.baseYaw;n.ch.root.rotation.y=qi(n.ch.root.rotation.y,l,Math.min(1,t*5))}const o=n.override||(n.talking?n.anim==="sit"?"sit":"idle":n.anim||"idle");n.ch.animate({mode:o,speed:n.animSpeed||0,dt:t,t:n.t})}this.cat.rotation.y+=Math.sin(e*.3)*t*.3}async talk(t){const e=this.g;t.talking=!0,e.beginDialog(t);const i={say:s=>e.dialog.say(t.name,s),choose:(s,r)=>e.dialog.choose(t.name,s,r),menu:async(s,r)=>{const o=[...r];e.ai.enabled()&&o.push({label:v("（随便聊聊）"),fn:()=>this.chat(t)}),o.push({label:v("再见"),fn:null});const l=await e.dialog.choose(t.name,s,o.map(h=>h.label));return o[l].fn?(await o[l].fn(),!0):!1}},n=!e.state.data.met.includes(t.id);n&&e.state.add("met",t.id);try{await TM[t.id](e,t,i,n)}catch(s){console.error(s)}t.talking=!1,t.override=null,e.endDialog(),e.state.save()}async chat(t){var n,s;const e=this.g,i=(n=this.history)[s=t.id]||(n[s]=[]);for(;;){const r=await e.dialog.chat(t.name,v("（想跟对方说点什么？回车发送，Esc 结束聊天）"));if(!r)return;e.dialog.thinking(t.name);const o=await e.ai.chat(t,i,r);i.push({role:"user",content:r},{role:"assistant",content:o}),i.length>12&&i.splice(0,i.length-12),await e.dialog.say(t.name,o)}}}const TM={async aila(a,t,e,i){const n=a.state.data;if(i){await e.say(v("哎呀，你醒啦！昨晚那场流星雨可真吓人，你就是在那时候被冲上岸的吧？")),await e.say(v("我叫艾拉，以前是雪山顶上那座灯塔的守塔人。你看——北边最高的那座山，山顶上的灯塔已经熄灭了。")),await e.say(v("流星雨把灯塔里的星星打碎了，碎片变成了「星屑」，散落在群岛的各个角落。")),await e.choose(v("只要收集到 20 颗星屑，就能重新点亮灯塔。我老了，爬不动雪山……你愿意帮帮我吗？"),[v("交给我吧！"),v("星屑长什么样？")])===1&&await e.say(v("金灿灿的，像一颗小星星，会自己发光。靠近了就能捡起来。")),await e.say(v("太好了！村子附近就有几颗：一颗在老风车的阳台上，踩着木箱就能跳上去；东边还有一排石柱，最高那根的顶上也有一颗。")),await e.say(v("先找到 3 颗星屑再回来找我，我把年轻时用的滑翔翼送给你。有了它，你就能飞过河去更远的地方了。")),await e.say(v("对了，旁边的皮普博士在研究岛上的动植物，去跟他打个招呼吧。"));return}if(!n.abilities.glider){if(n.shards.length>=3){await e.say(v("哇，已经找到 3 颗星屑了！你真能干。")),await e.say(v("来，这是我年轻时的滑翔翼。在空中再按一次空格就能展开，一直按住空格就会一直滑翔。")),a.grantAbility("glider"),await e.say(v("去村子东边的瞭望丘试试吧，从山顶起跳能一直滑过河，去对岸的红岩峡谷。")),await e.say(v("哦，还有：看到营火的话记得点亮它。点亮的营火可以在地图上快速旅行，还能在旁边休息。"));return}await e.say(v("现在有 {0} 颗星屑了，还差 {1} 颗。风车阳台、东边的石柱顶，还有南边遗迹里好像也藏着一颗。",[n.shards.length,3-n.shards.length]));return}if(n.ending){await e.say(v("灯塔又亮起来了……每天晚上看着那道光扫过海面，我就想起你。谢谢你。")),await e.menu(v("还想到处逛逛吗？群岛上应该还有没找到的星屑呢。"),[{label:v("讲讲灯塔的故事"),fn:()=>Nd(e)}]);return}const s=AM(a);await e.menu(v("你已经找到 {0} 颗星屑了，还差 {1} 颗就能点亮灯塔。",[n.shards.length,Math.max(0,Ms-n.shards.length)]),[{label:v("有什么建议吗？"),fn:()=>e.say(s)},{label:v("讲讲灯塔的故事"),fn:()=>Nd(e)}])},async pip(a,t,e,i){const n=a.state.data;if(i){await e.say(v("哦哦！新面孔！我是皮普，研究动植物的博士。我正在编写《星屑群岛图鉴》！")),await e.say(v("可惜我腿脚慢，岛上好多地方都去不了。这台相机送给你，帮我拍下你见到的动物、植物和地标吧！")),a.grantAbility("camera"),await e.say(v("按 C 拿出相机，对准目标点一下左键就能拍照。拍到新东西就会自动登记进图鉴。鱼就得靠钓上来才算啦。")),await e.say(v("图鉴每凑满 10 条就来找我，我有奖励给你——是星屑哦！"));return}const s=n.codex.length,r=[[10,"pip1"],[20,"pip2"],[30,"pip3"]];for(const[c,u]of r)if(s>=c&&!n.shards.includes(u)){await e.say(v("图鉴已经有 {0} 条了？！太棒了！这是约定好的奖励！",[s])),a.collect.awardShard(u,t.pos);return}const o=r.find(([c,u])=>!n.shards.includes(u)),l=Ii.filter(c=>!c.fish&&!n.codex.includes(c.id)),h=l[Math.floor(Math.random()*l.length)];await e.menu(o?v("图鉴现在有 {0} 条。凑到 {1} 条的时候再来找我吧！",[s,o[0]]):v("图鉴研究已经很完整了，你真是个了不起的探险家！"),[{label:v("有什么没拍到的吗？"),fn:()=>e.say(h?v("嗯……比如「{0}」：{1}",[h.name,h.desc]):v("全拍到了！你太厉害了！"))}])},async abe(a,t,e,i){const n=a.state.data;for(i&&await e.say(v("欢迎光临！我是货郎阿贝，岛上的东西我这里都有卖。用贝壳币付款就行——路边那些粉色的贝壳就是。"));;){const s=L_.filter(u=>!(u.ability&&n.abilities[u.ability])&&!(u.hat&&n.hats.includes(u.hat))),r=Object.values(n.items.fish).reduce((u,d)=>u+d,0),o=s.map(u=>v("{0} — {1} 贝壳币",[u.name,u.price]));r&&o.push(v("把鱼都卖掉（{0} 条）",[r])),o.push(v("不买了"));const l=await e.choose(v("想要点什么？（你有 {0} 枚贝壳币）",[n.coins]),o);if(l===o.length-1){await e.say(v("慢走！欢迎再来！"));return}if(r&&l===o.length-2){let u=0;for(const[d,p]of Object.entries(n.items.fish)){const g=Object.values(qf).flat().find(y=>y.id===d);u+=((g==null?void 0:g.price)||8)*p}n.items.fish={},a.state.addCoins(u),a.audio.play("coin"),await e.say(v("一共 {0} 枚贝壳币，拿好！",[u]));continue}const h=s[l];if(n.coins<h.price){await e.say(v("{0}要 {1} 枚贝壳币，你的钱好像不够哦。",[h.name,h.price]));continue}await e.choose(v(`{0}：{1}
要买吗？`,[h.name,h.desc]),[v("买！"),v("再想想")])===0&&(a.state.addCoins(-h.price),a.audio.play("chest"),h.ability&&a.grantAbility(h.ability),h.hat&&(a.state.add("hats",h.hat),a.hud.toast(v("获得帽子：{0}",[Ya[h.hat]]))),h.item==="cocoa"&&(n.items.cocoa++,a.hud.toast(v("获得 热可可 ×1"))),await e.say(v("谢谢惠顾！")))}},async mia(a,t,e,i){const n=a.state.quest("mia");if(n.stage===0){await e.say(v("呜呜……你好。我是米娅，这些羊都是我养的。")),await e.say(v("昨晚的流星雨把它们吓坏了，有三只跑丢了，到现在还没回来……")),await e.choose(v("你能帮我把它们找回来吗？"),[v("好，我去找找看"),v("它们往哪边跑了？")]),await e.say(v("我好像看到一只往东边的河边跑了，一只往南边的遗迹那边，还有一只钻进了西边森林的边上。")),await e.say(v("走到它身边按 E，它就会乖乖跟着你。把它带回这个羊圈就好！")),n.stage=1,n.penned=n.penned||[];return}if(n.stage===1){const s=n.penned.length;if(s>=3){await e.say(v("三只都回来了！谢谢你，谢谢你！")),await e.say(v("这盏提灯送给你。西边的迷雾森林深处特别黑，没有灯是走不进去的。")),a.grantAbility("lantern"),await e.say(v("还有这个……是我在羊圈里捡到的，亮晶晶的，应该就是你在找的东西吧？")),a.collect.awardShard("mia",t.pos),n.stage=2;return}await e.say(v("已经回来 {0} 只了，还差 {1} 只。东边河边、南边遗迹、西边森林边上，再找找看吧！",[s,3-s]));return}await e.menu(v("羊儿们今天都很乖。提灯好用吗？"),[{label:v("森林里有什么？"),fn:()=>e.say(v("听说森林最深处的古树下住着发光的蘑菇，晚上还有萤火虫。菇菇常在森林营火那边采蘑菇。"))}])},async hai(a,t,e,i){const n=a.state.data,s=a.state.quest("hai"),r=Ii.filter(o=>o.fish&&n.codex.includes(o.id)).length;if(s.stage===0){await e.say(v("嗯？年轻人，会钓鱼吗？不会也没关系，我老海教你。")),await e.say(v("这根钓竿拿去。看到水面上有涟漪的地方，走过去按 E 甩竿。")),a.grantAbility("rod"),await e.say(v("等鱼咬钩了会有提示，按 E 提竿，然后在指针走到绿色区域时按 E 收线，三次成功就钓上来了。")),await e.say(v("钓到 3 种不同的鱼再来找我。到时候我送你一样好东西——没有它，你可没法在这冰冷的海里游泳。")),s.stage=1;return}if(s.stage===1){if(r>=3){await e.say(v("哈哈，3 种了！你是个好渔夫。")),await e.say(v("这双脚蹼是我年轻时用的。穿上它就能在海里和湖里游泳了，按住 Shift 还能游得更快。")),a.grantAbility("fins"),await e.say(v("还有这个，是上周从一条鱼肚子里找到的。我留着也没用，给你吧。")),a.collect.awardShard("hai_fish",t.pos),s.stage=2;return}await e.say(v("你已经钓到 {0} 种鱼了，还差 {1} 种。海边、水晶湖、河里的鱼都不一样哦。",[r,3-r]));return}await e.menu(v("今天的海风真舒服。"),[{label:v("钓鱼的诀窍"),fn:async()=>{await e.say(v("码头和海岸边能钓到海鱼，晚上还会有灯笼鱼浮上来。水晶湖有水晶鲤，河里有鲑鱼和鲶鱼。")),await e.say(v("传说海里还有一种金鳞鱼，鳞片像星屑一样亮……我钓了一辈子也只见过一次。"))}}])},async kuku(a,t,e,i){const n=a.state.data,s=a.state.quest("kuku");if(s.stage===0){await e.say(v("嘘——小声点，你会吓跑蘑菇的。……开玩笑啦，我是菇菇。")),await e.say(v("森林最深处长着一种会发蓝光的蘑菇，可好看了。可是里面太黑了，我一进去就迷路。")),await e.say(n.abilities.lantern?v("咦，你有提灯！能帮我采 5 个发光蘑菇吗？走过去就能捡起来。"):v("如果你有提灯的话，能帮我采 5 个回来吗？听说牧羊人米娅有一盏提灯。")),s.stage=1;return}if(s.stage===1){if(n.items.mushrooms>=5){await e.say(v("哇——5 个发光蘑菇！它们在你手里一闪一闪的，真漂亮！")),n.items.mushrooms-=5,await e.say(v("作为谢礼，这个给你。我在蘑菇丛里找到的，它比蘑菇还亮呢。")),a.collect.awardShard("kuku",t.pos),s.stage=2;return}await e.say(v("现在有 {0} 个，还差 {1} 个。都在森林最黑的那片地方。",[n.items.mushrooms,5-n.items.mushrooms]));return}await e.menu(v("森林今天也很安静呢。"),[{label:v("附近有什么好玩的？"),fn:()=>e.say(v("北边那棵千年古树的树干上长满了大蘑菇，像台阶一样能一直爬到树顶！还有一只狐狸总在附近跑来跑去，好像想带人去什么地方。"))}])},async tiao(a,t,e,i){const n=a.state.data;if(i&&await e.say(v("嘿！你也是来探险的吗？我叫跳跳，是峡谷里跑得最快的人！")),n.shards.includes("race")){await e.menu(v("上次输给你了，我每天都在练习！"),[{label:v("峡谷里有什么？"),fn:()=>e.say(v("峡谷的台地上有风铃柱，按 E 敲一下会出现一串光环。用滑翔翼按顺序穿过光环就能得到奖励！还有，那些旋转的风会把你往上吹哦。"))},{label:v("再比一次！"),fn:()=>a.challenges.startRace(t)}]);return}await e.choose(v("要不要比赛？从这里出发，谁先跑到红石拱门下面谁赢！"),[v("来比！"),v("下次吧")])===0?(await e.say(v("好！对话结束就开始倒数，准备好！")),a.challenges.startRace(t)):await e.say(v("胆小鬼～我随时奉陪！"))},async hoshino(a,t,e,i){const n=a.state.data;if(i&&(await e.say(v("你好啊，旅人。我是星野，在这里观测星空已经三十年了。")),await e.say(v("那场流星雨……其实是灯塔里的「星核」碎掉了。它的碎片落到群岛各处，就是你在找的星屑。"))),n.shards.includes("stars")){await e.menu(v("今晚的星星格外亮。"),[{label:v("聊聊星星"),fn:()=>e.say(v("天鹅座、猎户座、北斗七星……古人用石台记下了它们。灯塔重新亮起来的时候，星星也会更亮吧。"))}]);return}await e.say(v("天文台外面有三座古老的石台，分别刻着天鹅座、猎户座和北斗七星。")),await e.say(v("夜晚按照「天鹅 → 猎户 → 北斗」的顺序点亮它们，星空就会回应你。顺序错了就要重来。")),a.sky.night<.5&&await e.say(v("不过现在是白天，石台不会有反应。你可以去营火旁边休息到晚上再来。"))},async feng(a,t,e,i){const n=a.state.data;if(i&&(await e.say(v("哈——欠！你好……我叫阿峰，想登上霜顶雪山的山顶，结果爬到这里就冻得动不了了。")),await e.say(v("这座山有四层悬崖，一层比一层高。攀爬会消耗体力，体力不够的话爬到一半就会滑下来。")),await e.say(v("收集金羽毛可以提升体力上限。我估计至少要五六根才能爬到山顶。"))),n.feathers.includes("f_feng")){await e.menu(v("喝了热可可，浑身都暖和了！"),[{label:v("有什么攀登技巧？"),fn:()=>e.say(v("爬到一半体力快没了的时候，可以按空格往上蹬一大步，不过会消耗很多体力。悬崖之间的平台上可以休息恢复体力。"))}]);return}if(n.items.cocoa>0){if(await e.choose(v("那是……热可可的香味？！"),[v("把热可可送给阿峰"),v("不给")])===0){n.items.cocoa--,t.override="cheer",await e.say(v("啊——活过来了！太谢谢你了！")),await e.say(v("这根金羽毛是我在悬崖上捡的，送给你。有了它你能爬得更高！")),t.override=null,a.collect.collectFeather("f_feng"),await e.say(v("爬悬崖时体力快没了可以按空格往上蹬一步。祝你登顶顺利！"));return}await e.say(v("呜……好吧……"));return}await e.say(v("好冷啊……要是有一杯热可可就好了。村里的阿贝好像有卖……"))}};async function Nd(a){await a.say(v("很久以前，群岛的夜晚总有迷路的船。第一代守塔人从天上请下了一颗星星，放进了雪山顶的灯塔里。")),await a.say(v("从那以后，灯塔的光每晚都会扫过海面，指引出海的人回家。我守了那座灯塔四十年。")),await a.say(v("直到那天晚上的流星雨……星核碎了，灯也熄了。不过只要星屑还在，光就一定能回来。"))}function AM(a){const t=a.state.data,e=i=>{var n;return((n=t.quests[i])==null?void 0:n.stage)||0};return t.abilities.lantern?t.abilities.fins?!t.abilities.shovel&&t.maps.length?v("你有藏宝图了？那得先去阿贝那里买把铲子。"):t.feathers.length<5?v("雪山的悬崖很高，多收集一些金羽毛吧。高处、小岛上、森林深处都藏着羽毛。"):t.abilities.compass?v("去雪山看看吧！营火边可以休息，晚上天文台的星野可能也有事找你。"):v("找不到星屑的话，阿贝那里有一个星屑罗盘，会指向最近的星屑。"):e("hai")===0?v("南边码头的老海整天在钓鱼，他年轻时可是游泳好手。"):v("老海让你钓 3 种不同的鱼？海边、湖里、河里的鱼都不一样哦。"):e("mia")===0?v("西北边羊圈的米娅好像遇到麻烦了，去看看她吧。"):v("米娅的羊找齐了吗？她说找到就送你提灯。")}const{Cyl:Pn,Cone:Bl,Box:Ia,Ico:Hl}=gn,CM=(a,t,e=0)=>({x:a,y:vt(a,t)+e,z:t});class RM{constructor(t){this.g=t,this.activeCourse=null,this.race=null,this.pendingRace=null,this._buildUpdrafts(),this._buildCourses(),this._buildBoxPuzzle(),this._buildMirrors(),this._buildPedestals(),this._buildFox(),this._buildSheep()}_buildUpdrafts(){this.drafts=[];for(const t of this.g.content.updrafts)this.addUpdraft(t)}addUpdraft(t){const e=vt(t.x,t.z);t.base=Math.max(e,0);const i=t.top-t.base+4,n=new Ui(t.r,t.r*.8,i,16,1,!0),s=new mi({color:13629183,transparent:!0,opacity:.06,side:ai,depthWrite:!1,blending:Ze}),r=new At(n,s);r.position.set(t.x,t.base+i/2,t.z),this.g.scene.add(r),t.mesh=r,this.drafts.push(t),this.g.player.updrafts.push(t)}_buildCourses(){const t=this.g,e=[{id:"ring_canyon1",name:v("峡谷光环 · 北"),start:ys(212,-67,10),to:{x:262,z:10},n:6},{id:"ring_canyon2",name:v("峡谷光环 · 东"),start:ys(298,-15,10),to:{x:225,z:50},n:6},{id:"ring_coast",name:v("海岸光环"),start:t.content.mesaS,to:{x:Ln[0].x,z:Ln[0].z},n:7}];this.courses=e.map(i=>this._makeCourse(i))}_makeCourse(t){const e=this.g,i=t.start,n=t.to.x-i.x,s=t.to.z-i.z,r=Math.hypot(n,s),o=n/r,l=s/r,h=Math.min(26,(r-6)/t.n),c=[];let u=i.y+2.5;for(let _=1;_<=t.n;_++){const S=i.x+o*h*_,T=i.z+l*h*_;let A=0;for(let E=0;E<=6;E++){const R=E/6;A=Math.max(A,vt(S-o*h*(1-R),T-l*h*(1-R)))}let M=u-h*.22;if(M<A+4.5){M=A+7;const E=S-o*h*.55,R=T-l*h*.55;this.addUpdraft({x:E,z:R,r:3.5,top:M+3,course:t.id})}c.push({x:S,y:M,z:T,passed:!1}),u=M}const d=i.x-o*2.5,p=i.z-l*2.5,g=vt(d,p),y=new At(Pt([P(Pn(.18,.22,2.6,6),8017206,{y:1.3}),P(Ia(1.4,.12,.12),8017206,{y:2.5}),P(Bl(.18,.35,6),15911244,{x:-.55,y:2.2}),P(Bl(.18,.35,6),8378623,{x:0,y:2.15}),P(Bl(.18,.35,6),15911244,{x:.55,y:2.2})]),Ke);y.position.set(d,g,p),y.rotation.y=Math.atan2(o,l),y.castShadow=!0,e.scene.add(y),e.world.colliders.addCylinder(d,p,.3,g,g+2.6);const m=new Se({color:10482687,emissive:4182271,emissiveIntensity:1.4,transparent:!0,opacity:.85}),f=new Pi(2.8,.22,6,24);for(const _ of c)_.mesh=new At(f,m.clone()),_.mesh.position.set(_.x,_.y,_.z),_.mesh.rotation.y=Math.atan2(o,l),_.mesh.visible=!1,e.scene.add(_.mesh);const x=h*t.n,b={...t,rings:c,ux:o,uz:l,limit:Math.ceil(x/9+10),totem:{x:d,y:g,z:p}};return e.interact.add({pos:{x:d,y:g,z:p},radius:3,label:()=>this.activeCourse?null:e.state.has("shards",t.id)?v("敲响风铃（再挑战一次）"):v("敲响风铃"),action:async()=>this.startCourse(b)}),b}async startCourse(t){const e=this.g;if(!e.state.data.abilities.glider){e.hud.toast(v("光环飘在半空中……需要滑翔翼才能穿过它们。"));return}this.activeCourse=t,t.next=0,t.time=t.limit;for(const i of t.rings)i.passed=!1,i.mesh.visible=!0,i.mesh.material.color.set(10482687),i.prevSide=null;e.audio.play("ring"),e.audio.setMood("tense"),e.hud.toast(v("在时间内按顺序穿过所有光环！"))}_endCourse(t){const e=this.g,i=this.activeCourse;this.activeCourse=null,e.hud.setRace(null),e.audio.setMood(e.moodNow());for(const n of i.rings)n.mesh.visible=!1;if(t){e.audio.play("fanfare");const n=i.rings[i.rings.length-1];e.collect.awardShard(i.id,n)||e.hud.banner(v("挑战成功！"),"")}else e.audio.play("fail"),e.hud.toast(v("时间到了……回到风铃柱再试一次吧。"))}_updateCourse(t){const e=this.activeCourse;if(!e)return;const i=this.g,n=i.player.pos;e.time-=t,i.hud.setRace(`${e.name} · ${e.next}/${e.rings.length}`,e.time.toFixed(1));const s=e.rings[e.next],r=n.x-s.x,o=n.y+.9-s.y,l=n.z-s.z,h=r*e.ux+l*e.uz,c=Math.hypot(r-h*e.ux,o,l-h*e.uz);if(s.prevSide!==null&&s.prevSide<0&&h>=0&&c<3.4&&(s.passed=!0,s.mesh.material.color.set(16769126),i.audio.play("ring"),i.fx.emit(s.x,s.y,s.z,30,{color:10482687,speed:5,gravity:0}),e.next++,e.next>=e.rings.length)){this._endCourse(!0);return}s.prevSide=h;for(const u of e.rings)u.mesh.visible&&(u.mesh.rotation.z+=t*(u===s?1.5:.3));e.time<=0&&this._endCourse(!1)}_buildBoxPuzzle(){const t=this.g,e=t.world.anchors.ruins,i=2.4,n=6,s=(h,c)=>({x:e.x+(h-2.5)*i,z:e.z+(c-2.5)*i}),r=this.puzzle={CELL:i,N:n,cell:s,boxes:[],plates:[[4,1],[1,4]],walls:[[3,1],[1,3]],solved:!!t.state.flag("ruins_solved")},o=e.y;for(const[h,c]of r.walls){const u=s(h,c),d=new At(Pt([P(Ia(i,1.2,i),10787980,{y:.6,jitter:.05,seed:h*7+c})]),Ke);d.position.set(u.x,o,u.z),d.castShadow=d.receiveShadow=!0,t.scene.add(d),t.world.colliders.addBox(u.x,u.z,i/2,i/2,o,o+1.2,0,{walkable:!0})}r.plateMeshes=r.plates.map(([h,c])=>{const u=s(h,c),d=new At(Pt([P(Pn(1,1,.12,12),16777215,{y:.06})]),new Se({color:9417673,emissive:4169983,emissiveIntensity:.1}));return d.position.set(u.x,o,u.z),t.scene.add(d),d});const l=r.solved?r.plates:[[2,2],[3,3]];for(const[h,c]of l){const u=s(h,c),d=new At(Pt([P(Ia(2,1.6,2),13218954,{y:.8}),P(Ia(2.06,.14,2.06),9076596,{y:1.55}),P(Ia(.7,.7,2.08),14262330,{y:.8})]),Ke);d.position.set(u.x,o,u.z),d.castShadow=d.receiveShadow=!0,t.scene.add(d);const p=t.world.colliders.addBox(u.x,u.z,1,1,o,o+1.6,0,{walkable:!0,dynamic:!0});r.boxes.push({i:h,j:c,mesh:d,col:p,start:[h,c],anim:null,push:0})}r.y0=o,t.interact.add({pos:{x:e.altar.x,y:e.altar.y-1,z:e.altar.z+1.6},radius:2.6,label:()=>r.solved?null:v("重置石箱"),action:async()=>{this._resetBoxes(),t.audio.play("push"),t.hud.toast(v("石箱回到了原位。"))}}),this._checkPlates(!0)}_resetBoxes(){const t=this.puzzle;for(const e of t.boxes){[e.i,e.j]=e.start;const i=t.cell(e.i,e.j);e.mesh.position.x=e.col.x=i.x,e.mesh.position.z=e.col.z=i.z,e.anim=null}this._checkPlates(!0)}_checkPlates(t){const e=this.puzzle,i=this.g;let n=!0;e.plates.forEach(([s,r],o)=>{const l=e.boxes.some(c=>c.i===s&&c.j===r),h=e.plateMeshes[o].material;l&&h.emissiveIntensity<1&&!t&&i.audio.play("plate"),h.emissiveIntensity=l?1.6:.1,n=n&&l}),n&&!e.solved&&(e.solved=!0,i.state.flag("ruins_solved",!0),i.audio.play("fanfare"),i.hud.toast(v("遗迹的祭坛亮了起来！")),i.collect.spawnShard("ruins_puzzle",i.world.anchors.ruinsAltar))}_updateBoxes(t){const e=this.puzzle,i=this.g,n=i.player;if(e.solved)return;const s=n.pos;if(!(Math.hypot(s.x-i.world.anchors.ruins.x,s.z-i.world.anchors.ruins.z)>16))for(const r of e.boxes){if(r.anim){r.anim.t+=t/.3;const b=Math.min(1,r.anim.t),_=r.anim.fx+(r.anim.tx-r.anim.fx)*b,S=r.anim.fz+(r.anim.tz-r.anim.fz)*b;r.mesh.position.x=r.col.x=_,r.mesh.position.z=r.col.z=S,b>=1&&(r.anim=null,this._checkPlates(!1));continue}if(n.mode!=="ground"||Math.abs(s.y-e.y0)>.6){r.push=0;continue}const o=n.vel.x,l=n.vel.z;if(Math.hypot(o,l)<1.5){r.push=0;continue}const c=r.mesh.position.x-s.x,u=r.mesh.position.z-s.z;let d=0,p=0;if(Math.abs(o)>Math.abs(l)*1.5&&Math.abs(u)<.9&&Math.abs(c)<1.6&&Math.sign(c)===Math.sign(o)?d=Math.sign(o):Math.abs(l)>Math.abs(o)*1.5&&Math.abs(c)<.9&&Math.abs(u)<1.6&&Math.sign(u)===Math.sign(l)&&(p=Math.sign(l)),!d&&!p){r.push=0;continue}if(r.push+=t,r.push<.3)continue;r.push=0;const g=r.i+d,y=r.j+p;if(g<0||y<0||g>=e.N||y>=e.N||e.walls.some(([b,_])=>b===g&&_===y)||e.boxes.some(b=>b!==r&&b.i===g&&b.j===y))continue;const f=e.cell(r.i,r.j),x=e.cell(g,y);r.i=g,r.j=y,r.anim={t:0,fx:f.x,fz:f.z,tx:x.x,tz:x.z},i.audio.play("push"),i.fx.emit(f.x,e.y0+.2,f.z,10,{color:13218954,speed:2,size:.5,gravity:1})}}_buildMirrors(){var o;const t=this.g,e=Ye,i=Qn,n=(l,h,c,u)=>({id:l,kind:u,...CM(h,c,0)}),s=[{id:"mirror1",nodes:[n("S",e.x,e.z+62,"source"),n("A",i[2].x,i[2].z,"mirror"),n("B",i[3].x,i[3].z,"mirror"),n("T",e.x-64,e.z+4,"target")],src:"A",opts:{A:["B","D:north","D:east","D:west"],B:["D:south","T","A","D:north"]}},{id:"mirror2",nodes:[n("S",e.x-4,e.z-63,"source"),n("C",i[0].x,i[0].z,"mirror"),n("D",i[1].x,i[1].z,"mirror"),n("E",e.x+64,e.z-2,"mirror"),n("T",e.x+46,e.z+44,"target")],src:"C",opts:{C:["D:west","D","D:south","D:north"],D:["C","D:south","E","D:north"],E:["D:north","D","D:east","T"]}}];this.mirrorSets=[];const r=new mi({color:16773544,transparent:!0,opacity:.75,blending:Ze,depthWrite:!1});for(const l of s){const h=t.state.has("shards",l.id)||t.state.flag(l.id+"_solved"),c={...l,sel:{},beams:[],solved:h},u=d=>c.nodes.find(p=>p.id===d);for(const d of c.nodes){d.headY=d.y+1.8;let p;if(d.kind==="source")p=new At(Pt([P(Pn(.5,.7,1.2,6),10195850,{y:.6}),P(Hl(.45),16773544,{y:1.8})]),os(16767050,.9));else if(d.kind==="target")p=new At(Pt([P(Pn(.5,.7,1.2,6),10195850,{y:.6}),P(Hl(.6,1),11832575,{y:1.9})]),os(10120191,h?2:.1));else{p=new jt;const g=new At(Pt([P(Pn(.15,.4,1.4,6),8017206,{y:.7})]),Ke),y=new At(Pt([P(Pn(.75,.75,.08,16),14674418,{rx:Math.PI/2}),P(Pn(.85,.85,.06,16),13215050,{rx:Math.PI/2,z:-.05})]),new Se({vertexColors:!0,metalness:.6,roughness:.2}));y.position.y=1.8,p.add(g,y),d.disc=y,c.sel[d.id]=h?c.opts[d.id].findIndex(m=>!m.startsWith("D:")&&this._isSolution(c,d.id,m)):0,c.sel[d.id]<0&&(c.sel[d.id]=0),t.interact.add({pos:{x:d.x,y:d.y,z:d.z},radius:2.4,label:()=>c.solved?null:v("转动镜子"),action:async()=>{c.sel[d.id]=(c.sel[d.id]+1)%c.opts[d.id].length,t.audio.play("mirror"),this._traceMirrors(c)}})}p.position.set(d.x,d.y,d.z),(o=p.traverse)==null||o.call(p,g=>{g.castShadow=!0}),t.scene.add(p),d.mesh=p,t.world.colliders.addCylinder(d.x,d.z,.5,d.y,d.y+2.2)}for(let d=0;d<8;d++){const p=new At(new Ui(.09,.09,1,6,1,!0).rotateX(Math.PI/2),r);p.visible=!1,t.scene.add(p),c.beams.push(p)}c.byId=u,this.mirrorSets.push(c),this._traceMirrors(c,!0)}}_isSolution(t,e,i){return{mirror1:{A:"B",B:"T"},mirror2:{C:"D",D:"E",E:"T"}}[t.id][e]===i}_dirOf(t,e,i){if(i.startsWith("D:")){const l={north:[0,-1],south:[0,1],east:[1,0],west:[-1,0]}[i.slice(2)];return{dx:l[0],dz:l[1],to:null}}const n=t.byId(i),s=n.x-e.x,r=n.z-e.z,o=Math.hypot(s,r);return{dx:s/o,dz:r/o,to:n}}_traceMirrors(t,e=!1){const i=this.g;let n=t.nodes.find(u=>u.kind==="source"),s=t.byId(t.src),r=0;const o=new Set;let l=!1;const h=(u,d,p,g)=>{const y=t.beams[r++];if(!y)return;const m=u.x,f=u.headY,x=u.z,b=Math.hypot(d-m,p-f,g-x);y.visible=!0,y.position.set((m+d)/2,(f+p)/2,(x+g)/2),y.scale.set(1,1,b),y.lookAt(d,p,g)};for(let u=0;u<8&&s;u++){if(h(n,s.x,s.headY,s.z),s.kind==="target"){l=!0;break}if(o.has(s.id))break;o.add(s.id);const d=t.opts[s.id][t.sel[s.id]],p=this._dirOf(t,s,d);if(s.disc&&(s.disc.rotation.y=Math.atan2(p.dx,p.dz)+(n?Math.atan2(n.x-s.x,n.z-s.z)-Math.atan2(p.dx,p.dz):0)/2),!p.to){h(s,s.x+p.dx*45,s.headY,s.z+p.dz*45);break}n=s,s=p.to}for(let u=r;u<t.beams.length;u++)t.beams[u].visible=!1;const c=t.nodes.find(u=>u.kind==="target");c.mesh.material.emissiveIntensity=l?2.2:.1,l&&!t.solved&&(t.solved=!0,i.state.flag(t.id+"_solved",!0),e||(i.audio.play("fanfare"),i.hud.toast(v("光束点亮了水晶！")),this.g.collect.awardShard(t.id,{x:c.x,y:c.y+2,z:c.z})))}_buildPedestals(){const t=this.g,e={swan:v("天鹅座"),hunter:v("猎户座"),dipper:v("北斗七星")},i=["swan","hunter","dipper"];this.ped={seq:[],list:[]};for(const n of t.content.pedestals){const s=vt(n.x,n.z),r=new At(Pt([P(Hl(.45,0),14674431,{y:1.75})]),os(9419007,.1)),o=new At(Pt([P(Pn(.8,1,1.3,8),10195850,{y:.65}),P(Pn(.9,.9,.15,8),8024680,{y:1.35})]),Ke);o.castShadow=!0;const l=new At(new Ui(.25,.25,120,8,1,!0),new mi({color:12572927,transparent:!0,opacity:.35,blending:Ze,depthWrite:!1}));l.position.y=62,l.visible=!1;const h=new jt;h.add(o,r,l),h.position.set(n.x,s,n.z),t.scene.add(h),t.world.colliders.addCylinder(n.x,n.z,.9,s,s+1.4,{walkable:!0});const c={...n,y:s,top:r,beam:l,on:!1};this.ped.list.push(c),t.interact.add({pos:{x:n.x,y:s,z:n.z},radius:2.4,label:()=>t.state.has("shards","stars")?null:v("触摸石台（{0}）",[e[n.id]]),action:async()=>{if(t.sky.night<.5){t.hud.toast(v("石台上刻着{0}。白天它没有任何反应。",[e[n.id]]));return}if(c.on)return;const u=i[this.ped.seq.length];if(n.id!==u){t.audio.play("fail"),t.hud.toast(v("星光熄灭了……顺序好像不对。")),this.ped.seq=[];for(const d of this.ped.list)d.on=!1,d.top.material.emissiveIntensity=.1,d.beam.visible=!1;return}if(c.on=!0,this.ped.seq.push(n.id),c.top.material.emissiveIntensity=2.4,c.beam.visible=!0,t.audio.play("star"),this.ped.seq.length===3){t.hud.toast(v("三道星光连成了一线！"));const d=t.content.observatory;await t.wait(.8),t.collect.awardShard("stars",{x:d.x,y:vt(d.x,d.z)+9,z:d.z})}}})}}_buildFox(){const t=this.g,e=t.content.foxTrail;this.fox={obj:aa("spiritfox"),i:0,moving:!1,done:!!t.state.flag("fox_done"),t:0};const i=this.fox;i.obj.position.set(e[0].x,e[0].y,e[0].z),i.obj.visible=!i.done,t.scene.add(i.obj),t.codexLive.push({id:"spiritfox",obj:i.obj})}_updateFox(t,e){const i=this.fox,n=this.g;if(i.done)return;const s=n.content.foxTrail,r=n.player.pos,o=i.obj;if(Math.random()<t*6&&n.fx.emit(o.position.x,o.position.y+.6,o.position.z,1,{color:10479359,speed:.5,gravity:-.5,size:.3}),!i.moving){if(o.position.y=vt(o.position.x,o.position.z),Math.hypot(r.x-o.position.x,r.z-o.position.z)<7){if(i.i>=s.length-1){i.done=!0,n.state.flag("fox_done",!0),n.fx.emit(o.position.x,o.position.y+.5,o.position.z,40,{color:10479359,speed:4}),o.visible=!1,n.hud.toast(v("星光狐消失了，它留下了什么东西……")),n.collect.spawnShard("fox",{x:o.position.x,y:o.position.y+1.3,z:o.position.z});return}i.moving=!0,i.i++}else o.rotation.y=qi(o.rotation.y,Math.atan2(r.x-o.position.x,r.z-o.position.z),t*3);return}const l=s[i.i],h=l.x-o.position.x,c=l.z-o.position.z,u=Math.hypot(h,c);if(u<.5){i.moving=!1;return}const d=8.5*t;o.position.x+=h/u*Math.min(d,u),o.position.z+=c/u*Math.min(d,u),o.position.y=vt(o.position.x,o.position.z),o.rotation.y=Math.atan2(h,c);for(const[p,g]of(o.userData.legs||[]).entries())g.rotation.x=Math.sin(e*18+p*Math.PI)*.7}_buildSheep(){const t=this.g,e=t.state.quest("mia");e.penned=e.penned||[];const i=t.content.pen;this.sheep=t.content.lostSheep.map((n,s)=>{const r=aa("sheep"),o=e.penned.includes(s),l=s*2.1,h=o?{x:i.x+Math.cos(l)*3,z:i.z+Math.sin(l)*3}:{x:n.x,z:n.z};r.position.set(h.x,vt(h.x,h.z),h.z),t.scene.add(r);const c={i:s,obj:r,penned:o,following:!1,home:h};return t.interact.add({pos:r.position,radius:2.4,label:()=>c.penned||c.following?null:v("带上走失的羊"),action:async()=>{c.following=!0,t.audio.play("sheep"),t.hud.toast(v("羊跟在你身后了，把它带回米娅的羊圈吧。"))}}),c})}_updateSheep(t,e){const i=this.g,n=i.player.pos,s=i.content.pen;let r=0;for(const o of this.sheep){const l=o.obj;if(o.following){r++;const h=2.5+r*1.6,c=n.x-Math.sin(i.player.yaw)*h,u=n.z-Math.cos(i.player.yaw)*h,d=c-l.position.x,p=u-l.position.z,g=Math.hypot(d,p);if(g>45)l.position.x=c,l.position.z=u;else if(g>.6){const y=Math.min(g*2.2,11)*t;l.position.x+=d/g*y,l.position.z+=p/g*y,l.rotation.y=qi(l.rotation.y,Math.atan2(d,p),t*6);for(const[m,f]of(l.userData.legs||[]).entries())f.rotation.x=Math.sin(e*14+m*Math.PI)*.6}if(l.position.y=Math.max(vt(l.position.x,l.position.z),0),Math.hypot(l.position.x-s.x,l.position.z-s.z)<s.r-1){o.following=!1,o.penned=!0;const y=i.state.quest("mia");y.penned.includes(o.i)||y.penned.push(o.i),i.audio.play("sheep"),i.hud.toast(v("羊回到了羊圈（{0}/3）",[y.penned.length])),y.penned.length===3&&i.hud.toast(v("三只羊都回来了！去告诉米娅吧。"),4e3),i.state.save()}}else o.penned&&(l.rotation.y+=Math.sin(e*.5+o.i)*t*.5)}}startRace(t){this.pendingRace=t}async _runRace(t){const e=this.g;e.world.anchors.arch;const i={x:t.pos.x,z:t.pos.z};e.player,this.race={npc:t,start:i,t:0,phase:"count"},e.audio.setMood("tense");for(const n of["3","2","1"])e.hud.banner(n,v("目标：红石拱门"),900),e.audio.play("tick"),await e.wait(1);e.hud.banner(v("出发！"),"",800),e.audio.play("go"),this.race.phase="run",this.race.t=0}_updateRace(t,e){const i=this.race,n=this.g;if(!i){if(this.pendingRace&&!n.busy()){const p=this.pendingRace;this.pendingRace=null,this._runRace(p)}return}if(i.phase!=="run")return;i.t+=t;const s=n.world.anchors.arch,r=i.npc;n.hud.setRace(v("峡谷赛跑"),i.t.toFixed(1));const o=s.x-r.pos.x,l=s.z-r.pos.z,h=Math.hypot(o,l),c=9*t;h>2&&(r.pos.x+=o/h*c,r.pos.z+=l/h*c,r.pos.y=Math.max(0,vt(r.pos.x,r.pos.z)),r.override="walk",r.animSpeed=9,r.ch.root.rotation.y=Math.atan2(o,l));const u=Math.hypot(s.x-n.player.pos.x,s.z-n.player.pos.z),d=async p=>{i.phase="done",n.hud.setRace(null),n.audio.setMood(n.moodNow()),r.animSpeed=0,r.override=p?"idle":"cheer",p?(n.audio.play("fanfare"),n.hud.toast(v("你赢了！用时 {0} 秒",[i.t.toFixed(1)])),n.collect.awardShard("race",n.player.pos)&&(n.state.add("hats","cap"),setTimeout(()=>n.hud.toast(v("跳跳把他的跑步帽送给了你！")),2500))):(n.audio.play("fail"),n.hud.toast(v("跳跳：「哈哈，我赢啦！不服再来！」"))),await n.wait(3);const g=i.start;r.pos.set(g.x,vt(g.x,g.z),g.z),r.override=null,this.race=null};u<7?d(!0):h<3&&d(!1)}busy(){return!!(this.race&&this.race.phase==="count")}update(t,e){this._updateCourse(t),this._updateBoxes(t),this._updateFox(t,e),this._updateSheep(t,e),this._updateRace(t,e);for(const i of this.drafts)i.mesh.rotation.y+=t*1.5,Math.random()<t*10&&this.g.fx.emit(i.x+(Math.random()-.5)*i.r*1.6,i.base+Math.random()*3,i.z+(Math.random()-.5)*i.r*1.6,1,{color:16777215,speed:.3,gravity:-9,size:.35,life:1.6})}}const nn=a=>document.querySelector(a);class PM{constructor(t){this.g=t,this.active=!1,this.ui=nn("#fishing"),this.spots=t.content.fishing.map(i=>{const n=i.anchor?Ka(i,t.world.anchors):i,s=n.kind==="lake"?14:0,r=new At(new Ls(.6,.9,24).rotateX(-Math.PI/2),new mi({color:16777215,transparent:!0,opacity:.6,depthWrite:!1}));r.position.set(n.x,s+.12,n.z),t.scene.add(r);const o={...n,level:s,rip:r};return t.interact.add({pos:{x:n.x,y:s,z:n.z},radius:8,height:6,priority:1,label:()=>t.state.data.abilities.rod&&t.player.mode==="ground"?v("钓鱼"):null,action:()=>this.fish(o)}),o});const e=new xe().setFromPoints([new I,new I]);this.line=new sf(e,new ch({color:16777215})),this.line.visible=!1,this.bobber=new At(new qe(.15,8,6),new Se({color:14697786})),this.bobber.visible=!1,t.scene.add(this.line,this.bobber)}update(t,e){for(const i of this.spots){const n=(e*.6+i.x)%1;i.rip.scale.setScalar(1+n*2.5),i.rip.material.opacity=.6*(1-n)}if(this.line.visible){const i=new I;this.g.player.char.rod.children[0].localToWorld(i.set(0,2.3,0));const n=this.line.geometry.attributes.position;n.setXYZ(0,i.x,i.y,i.z),n.setXYZ(1,this.bobber.position.x,this.bobber.position.y,this.bobber.position.z),n.needsUpdate=!0}}pick(t){const e=this.g.sky.night>.5,i=qf[t].filter(r=>!r.night||e);let n=i.reduce((r,o)=>r+o.w,0),s=Math.random()*n;for(const r of i)if(s-=r.w,s<=0)return r;return i[0]}async fish(t){const e=this.g,i=e.player;this.active=!0,i.frozen=!0,i.animOverride="fish",i.yaw=Math.atan2(t.x-i.pos.x,t.z-i.pos.z),i.char.rod.visible=!0,this.bobber.position.set(t.x+(Math.random()-.5)*2,t.level+.1,t.z+(Math.random()-.5)*2),this.bobber.visible=!0,this.line.visible=!0,e.audio.play("splash"),this.ui.hidden=!1,nn(".bar",this.ui).hidden=!0,nn(".fish-title",this.ui).textContent=v("等待鱼儿上钩……"),nn(".fish-hint",this.ui).textContent=v("按 E 收竿");let n="cancel";try{const s=1.8+Math.random()*3.5;let r=0;for(;r<s;){const c=await e.frame();if(r+=c,this.bobber.position.y=t.level+.1+Math.sin(r*3)*.05,e.input.hit("KeyE","Escape"))throw new Error("cancel")}e.audio.play("bite"),nn(".fish-title",this.ui).textContent=v("！！！ 咬钩了！"),nn(".fish-hint",this.ui).textContent=v("快按 E！"),this.bobber.position.y=t.level-.2,r=0;let o=!1;for(;r<1.1;){const c=await e.frame();if(r+=c,e.input.hit("KeyE","Space")){o=!0;break}}if(!o)throw n="miss",new Error("miss");const l=this.pick(t.kind);if(!await this.minigame(l))throw n="escape",new Error("escape");n="catch",this.caught(l)}catch{n==="miss"&&e.hud.toast(v("鱼跑掉了……下次要快一点按 E。")),n==="escape"&&(e.audio.play("fail"),e.hud.toast(v("线断了，鱼逃走了！")))}this.ui.hidden=!0,this.bobber.visible=!1,this.line.visible=!1,i.char.rod.visible=!1,i.animOverride=null,i.frozen=!1,this.active=!1}async minigame(t){const e=this.g,i=nn(".bar",this.ui),n=nn(".zone",this.ui),s=nn(".cursor",this.ui);i.hidden=!1,nn(".fish-title",this.ui).textContent=v("收线！");let r=0,o=0;const l=.42-t.diff*.38,h=.8+t.diff*1.6;let c=0,u=1,d=Math.random()*(1-l);const p=()=>{n.style.left=d*100+"%",n.style.width=l*100+"%",nn(".fish-hint",this.ui).textContent=v("指针在绿色区域时按 E · 成功 {0}/3 · 失误 {1}/2",[r,o])};for(p();r<3&&o<2;){const g=await e.frame();c+=u*h*g*(1+r*.25),c>1?(c=1,u=-1):c<0&&(c=0,u=1),s.style.left=`calc(${c*100}% - 3px)`,this.mg={x:c,dir:u,zx:d,width:l,speed:h*(1+r*.25)},e.input.hit("KeyE","Space")&&(c>=d&&c<=d+l?(r++,e.audio.play("reel",r),d=Math.random()*(1-l)):(o++,e.audio.play("exhausted")),p())}return this.mg=null,r>=3}caught(t){const e=this.g,i=e.state.data,n=Ii.find(r=>r.id===t.id);i.items.fish[t.id]=(i.items.fish[t.id]||0)+1;const s=e.state.add("codex",t.id);e.audio.play("fanfare"),e.hud.banner(v("钓到了 {0}！",[n.name]),s?v("图鉴新增一条"):n.desc,3e3),e.fx.emit(this.bobber.position.x,this.bobber.position.y+.5,this.bobber.position.z,30,{color:10474495,speed:4,gravity:6}),t.id==="golden"&&setTimeout(()=>{e.hud.toast(v("金鳞鱼的嘴里衔着一颗星屑！")),e.collect.awardShard("golden_fish")},1800),e.state.save()}}const Ud=a=>document.querySelector(a);class LM{constructor(t){this.g=t,this.active=!1,this.vf=Ud("#viewfinder"),this.flash=Ud("#flash"),this._v=new I}toggle(){const t=this.g;t.state.data.abilities.camera&&(this.active=!this.active,t.cam.photo=this.active,this.vf.hidden=!this.active,t.player.frozen=this.active,t.player.char.root.visible=!this.active,t.hud.setPrompt(null),t.audio.play(this.active?"open":"close"))}update(){const t=this.g;if(this.active){if(t.input.hit("KeyC","Escape")){this.toggle();return}(t.input.clicked||t.input.hit("Space"))&&this.snap()}}visible(t,e,i,n){const s=this.g.camera,r=this._v.set(t,e,i).sub(s.position),o=r.length();if(o>n||o<.5)return!1;r.normalize();const l=new I;s.getWorldDirection(l);const h=Math.acos(Math.min(1,r.dot(l))),c=e0.degToRad(s.fov/2)*.85;if(h>c)return!1;const u=Math.ceil(o/2);for(let p=1;p<u;p++){const g=p/u,y=s.position.x+(t-s.position.x)*g,m=s.position.y+(e-s.position.y)*g,f=s.position.z+(i-s.position.z)*g;if(vt(y,f)>m+.3)return!1}const d=60/s.fov;return o<n*Math.min(1.6,.55+d*.45)}snap(){const t=this.g,e=t.state.data;t.audio.play("shutter"),this.flash.style.transition="none",this.flash.style.opacity=.85,requestAnimationFrame(()=>{this.flash.style.transition="opacity .35s",this.flash.style.opacity=0});const i=new Set;for(const s of t.world.codexSpots)!i.has(s.id)&&this.visible(s.x,s.y,s.z,s.big?220:40)&&i.add(s.id);for(const s of t.codexLive){if(i.has(s.id)||!s.obj.visible)continue;const r=s.obj.position;this.visible(r.x,r.y+(s.dy??.6),r.z,s.range||35)&&i.add(s.id)}const n=[...i].filter(s=>!e.codex.includes(s));for(const s of n)t.state.add("codex",s);if(n.length){t.audio.play("feather");const s=n.map(r=>{var o;return((o=Ii.find(l=>l.id===r))==null?void 0:o.name)||r}).join(v("、"));t.hud.toast(v("图鉴新增：{0}（{1}/{2}）",[s,e.codex.length,Ii.length]),3500),t.state.save()}else i.size?t.hud.toast(v("这些都已经登记过了。")):t.hud.toast(v("没拍到什么特别的东西。靠近一点，对准目标试试。"))}}const _i=gi(2024),DM={sheep:{name:v("绵羊"),hp:30,radius:.6,height:1.3},deer:{name:v("小鹿"),hp:45,radius:.6,height:2.2},fox:{name:v("狐狸"),hp:35,radius:.5,height:1.1},goat:{name:v("山羊"),hp:50,radius:.55,height:1.5},crab:{name:v("螃蟹"),hp:15,radius:.45,height:.5},frog:{name:v("青蛙"),hp:10,radius:.3,height:.4},lizard:{name:v("蜥蜴"),hp:12,radius:.3,height:.3}},IM={sheep:{wander:10,speed:.9},deer:{flee:14,speed:1.6,wander:18},fox:{flee:9,speed:2.4,wander:20},goat:{wander:8,speed:1},crab:{mode:"crab",speed:1.2,wander:5},frog:{mode:"hop",wander:4,speed:1.2},lizard:{mode:"dart",wander:6,speed:3}};function zM(a,t,e,i,n=60){for(let s=0;s<n;s++){const r=_i()*Math.PI*2,o=Math.sqrt(_i())*e,l=a+Math.cos(r)*o,h=t+Math.sin(r)*o;if(i(l,h,vt(l,h)))return{x:l,z:h}}return null}class NM{constructor(t){this.g=t,this.list=[];const e=(h,c,u)=>u>pi(h,c)+.6,i=(h,c,u,d,p,g={})=>{for(let y=0;y<c;y++){const m=zM(u,d,p,g.ok||e);if(!m)continue;const f=aa(h);f.position.set(m.x,vt(m.x,m.z),m.z),f.rotation.y=_i()*6.28,t.scene.add(f),this._make(h,f,m,g)}},n=t.content.pen;i("sheep",4,n.x,n.z,4,{wander:3.5,speed:.8}),i("sheep",6,-40,70,30,{wander:10,speed:.9}),i("deer",5,-190,60,60,{flee:14,speed:1.6,wander:18,ok:(h,c,u)=>e(h,c,u)&&Math.hypot(h-Fi.x,c-Fi.z)>Fi.r}),i("fox",3,-160,-20,50,{flee:9,speed:2.4,wander:20}),i("crab",6,205,235,40,{mode:"crab",speed:1.2,wander:5,ok:(h,c,u)=>u>.3&&u<2.2}),i("crab",4,-20,320,40,{mode:"crab",speed:1.2,wander:5,ok:(h,c,u)=>u>.3&&u<2.2}),i("seagull",4,230,260,30,{mode:"circle",ok:()=>!0,range:45}),i("seagull",2,-10,330,20,{mode:"circle",ok:()=>!0,range:45}),i("butterfly",10,0,110,70,{mode:"flutter",when:"day",range:18,dy:0}),i("owl",3,-230,30,70,{mode:"perch",when:"night",ok:(h,c,u)=>e(h,c,u)&&On(h,c).forest>.6,range:40}),i("frog",5,Ye.x,Ye.z,Ye.r+8,{mode:"hop",when:"rain",ok:(h,c,u)=>u>14.2&&u<16,wander:4,range:20,dy:.1}),i("goat",5,wi.x,wi.z,110,{wander:6,speed:1,ok:(h,c,u)=>u>20&&u<70}),i("lizard",5,Fn.canyon.x,Fn.canyon.z,90,{mode:"dart",wander:6,speed:3,ok:(h,c,u)=>e(h,c,u)&&On(h,c).canyon>.6,range:18,dy:.1});const s=aa("whale");s.position.set(400,-6,120),t.scene.add(s),this.whale={obj:s,t:0,cycle:40},t.codexLive.push({id:"whale",obj:s,range:200,dy:1}),this.swarms=[];const r=new xe,o=[];for(let h=0;h<30;h++)o.push((_i()-.5)*6,_i()*3+.5,(_i()-.5)*6);r.setAttribute("position",new ne(o,3));const l=new hh({color:14286714,size:.25,transparent:!0,opacity:.9,blending:Ze,depthWrite:!1});for(const[h,c]of[[-280,10],[-292,18],[-250,-10],[-225,40],[-200,70],[-300,-30]]){const u=new zo(r,l);u.position.set(h,vt(h,c),c),t.scene.add(u),this.swarms.push(u),t.codexLive.push({id:"firefly",obj:u,range:25,dy:1.5})}}_make(t,e,i,n){const s={kind:t,obj:e,home:{x:i.x,z:i.z},r:n.wander??12,speed:n.speed??1.5,t:_i()*5,target:null,mode:n.mode||"wander",when:n.when,phase:_i()*10,flee:n.flee},r=DM[t];return r&&s.mode!=="perch"&&(Object.assign(s,{name:r.name,maxHp:r.hp,hp:r.hp,radius:r.radius,height:r.height,level:1,hostile:!1,alive:!0,targetable:!0,fleeT:0,lastHit:-99,kx:0,kz:0}),s.onHit=(o,l,h)=>this._hit(s,o,l,h)),s.codex={id:n.codex||t,obj:e,range:n.range,dy:n.dy},this.list.push(s),this.g.codexLive.push(s.codex),s}spawnWild(t,e,i,n){const s=vt(e,i);if(s<pi(e,i)+.4)return null;const r=aa(t);r.position.set(e,s,i),r.rotation.y=_i()*6.28,this.g.scene.add(r);const o=this._make(t,r,{x:e,z:i},IM[t]||{});return o.tag=n,o}despawnTag(t){for(let e=this.list.length-1;e>=0;e--){const i=this.list[e];if(i.tag!==t)continue;this.g.scene.remove(i.obj);const n=this.g.codexLive.indexOf(i.codex);n>=0&&this.g.codexLive.splice(n,1),this.list.splice(e,1)}}targets(){const t=[];for(const e of this.list)e.targetable&&e.alive&&e.obj.visible&&t.push(e);return t}_hit(t,e,i,n){const s=this.g;if(t.hp-=e,t.lastHit=s.clock,t.fleeT=6,t.kx+=i.x*(n.knock??5)*1.3,t.kz+=i.z*(n.knock??5)*1.3,t.kind==="sheep"&&s.audio.play("sheep"),t.hp<=0){t.alive=!1,t.obj.visible=!1,t.respawnT=t.tag?1/0:45;const r=t.obj.position;s.fx.emit(r.x,r.y+t.height*.5,r.z,40,{color:16773800,speed:4,gravity:-2.5,size:.4,life:1.3}),s.fx.emit(r.x,r.y+t.height*.5,r.z,16,{color:16777215,speed:2,gravity:-4,size:.6,life:1})}}update(t,e){const i=this.g,n=i.player.pos,s=i.sky.night>.5,r=i.sky.rain>.4;for(const c of this.list){const u=c.obj;if(c.targetable&&!c.alive)if(c.respawnT-=t,c.respawnT<=0)c.alive=!0,c.hp=c.maxHp,c.fleeT=0,u.position.set(c.home.x,vt(c.home.x,c.home.z),c.home.z);else{u.visible=!1;continue}const d=c.when==="day"?!s&&!r:c.when==="night"?s:c.when==="rain"?r:!0;if(u.visible=d,!d)continue;const p=Math.hypot(n.x-u.position.x,n.z-u.position.z);if(p>220)continue;c.t-=t;const g=u.userData.legs||[];switch(c.mode){case"circle":{c.phase+=t*.4;const x=14+Math.sin(c.phase*.3)*4;u.position.set(c.home.x+Math.cos(c.phase)*x,14+Math.sin(c.phase*.7)*3,c.home.z+Math.sin(c.phase)*x),u.rotation.y=-c.phase,u.rotation.z=.3,g.forEach((b,_)=>{b.rotation.z=Math.sin(e*8)*.5*(_?-1:1)});continue}case"flutter":{c.phase+=t,u.position.set(c.home.x+Math.sin(c.phase*.7)*4,vt(c.home.x,c.home.z)+1.2+Math.sin(c.phase*2.3)*.6,c.home.z+Math.cos(c.phase*.5)*4),u.rotation.y=c.phase,g.forEach((x,b)=>{x.rotation.z=Math.sin(e*25+c.phase)*.9*(b?-1:1)});continue}case"perch":{u.position.y=vt(c.home.x,c.home.z)+4.5,u.rotation.y=qi(u.rotation.y,Math.atan2(n.x-u.position.x,n.z-u.position.z),t);continue}}let y=c.speed;if(c.targetable){if(c.fleeT>0&&(c.fleeT-=t),Math.abs(c.kx)+Math.abs(c.kz)>.05){const x=u.position.x+c.kx*t,b=u.position.z+c.kz*t;vt(x,b)>pi(x,b)+.1&&(u.position.x=x,u.position.z=b),c.kx*=Math.max(0,1-t*6),c.kz*=Math.max(0,1-t*6)}c.hp<c.maxHp&&c.fleeT<=0&&i.clock-c.lastHit>20&&(c.hp=c.maxHp)}if(c.flee&&p<c.flee||c.fleeT>0){const x=u.position.x-n.x,b=u.position.z-n.z,_=Math.hypot(x,b)||1;c.target={x:u.position.x+x/_*10,z:u.position.z+b/_*10},y=Math.max(c.speed*4,c.fleeT>0?5.5:0),c.t=2}else if(c.t<=0||!c.target)if(c.t=2+_i()*5,_i()<.5)c.target=null;else{const x=_i()*6.28,b=_i()*c.r;c.target={x:c.home.x+Math.cos(x)*b,z:c.home.z+Math.sin(x)*b}}let m=!1;if(c.target){const x=c.target.x-u.position.x,b=c.target.z-u.position.z,_=Math.hypot(x,b);if(_>.3){const S=u.position.x+x/_*y*t,T=u.position.z+b/_*y*t;if(vt(S,T)>pi(S,T)+.2||c.mode==="crab"){u.position.x=S,u.position.z=T,m=!0;const M=Math.atan2(x,b)+(c.mode==="crab"?Math.PI/2:0);u.rotation.y=qi(u.rotation.y,M,Math.min(1,t*5))}else c.target=null}else c.target=null}let f=vt(u.position.x,u.position.z);c.mode==="hop"&&m&&(f+=Math.abs(Math.sin(e*8+c.phase))*.4),u.position.y=f,g.forEach((x,b)=>{x.rotation.x=m?Math.sin(e*y*5+b*Math.PI)*.6:0})}const o=this.whale;o.t+=t;const l=o.t%o.cycle/o.cycle;if(l<.01&&!o.moved){const c=_i()*1.4-.2;o.obj.position.x=Math.cos(c)*395,o.obj.position.z=Math.sin(c)*395,o.obj.rotation.y=_i()*6.28,o.moved=!0}else l>.5&&(o.moved=!1);const h=l>.1&&l<.35?Math.sin((l-.1)/.25*Math.PI):0;o.obj.position.y=-6+h*6.2,o.obj.visible=h>.05,h>.9&&Math.random()<t*4&&i.fx.emit(o.obj.position.x,2,o.obj.position.z,6,{color:16777215,speed:6,gravity:8,size:.6,up:2});for(const c of this.swarms)c.visible=s,s&&(c.rotation.y+=t*.3,c.position.y+=Math.sin(e+c.position.x)*t*.2)}}class UM{constructor(t){this.g=t,this.available=!1}enabled(){return this.available&&this.g.state.data.settings.aiChat}context(){var n;const t=this.g,e=t.state.data,i=wo(t.player.pos.x,t.player.pos.z);return{shards:e.shards.length,feathers:e.feathers.length,coins:e.coins,time:v("{0}点",[Math.floor(e.time)]),night:t.sky.night>.5,region:((n=Fn[i])==null?void 0:n.name)||v("海上"),abilities:Object.entries(e.abilities).filter(([,s])=>s).map(([s])=>bh[s]),objectives:gM(t.state,t.content),ending:e.ending}}async chat(){return v("（对方好像没听清你在说什么。）")}}const Gl="stardust-isles",FM="stardust_isles",OM=18e3,kM=72,BM=2e4,Fd=[16762967,7136767,16748459,9370016,13213951,16752738];function HM(){const a=new URLSearchParams(location.search);let t=a.get("uid")||"",e=a.get("handle")||"";try{t||(t=localStorage.getItem("clay_uid")||""),t||(t="si_"+Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4),localStorage.setItem("clay_uid",t)),e||(e=localStorage.getItem("clay_handle")||""),e||(e="Star-"+(100+Math.floor(Math.random()*899)),localStorage.setItem("clay_handle",e))}catch{t||(t="si_"+Math.random().toString(36).slice(2,10)),e||(e="Star-"+(100+Math.floor(Math.random()*899)))}return{uid:t,handle:e.slice(0,20)}}function GM(a){let t=0;for(let e=0;e<a.length;e++)t=t*31+a.charCodeAt(e)|0;return Fd[Math.abs(t)%Fd.length]}function VM(){const a="abcdefghjkmnpqrstuvwxyz23456789";let t="";for(let e=0;e<6;e++)t+=a[Math.floor(Math.random()*a.length)];return t}function Vl(a=1){try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;window.__clayChimeCtx||(window.__clayChimeCtx=new t);const e=window.__clayChimeCtx;e.state==="suspended"&&e.resume().catch(()=>{});const i=e.currentTime;[587.33,880,1174.66,1567.98].forEach((s,r)=>{const o=e.createOscillator(),l=e.createGain();o.type="sine",o.frequency.setValueAtTime(s*a,i+r*.055),l.gain.setValueAtTime(1e-4,i+r*.055),l.gain.exponentialRampToValueAtTime(.06,i+r*.055+.02),l.gain.exponentialRampToValueAtTime(1e-4,i+r*.055+.65),o.connect(l),l.connect(e.destination),o.start(i+r*.055),o.stop(i+r*.055+.7)})}catch{}}function jf(a,t,e,i,n){const s=a.getContext("2d");if(!s)return;const r=a.width,o=a.height;s.clearRect(0,0,r,o),s.fillStyle="rgba(26, 22, 46, 0.86)",s.strokeStyle="rgba(255, 224, 130, 0.85)",s.lineWidth=4,s.beginPath(),s.roundRect(8,8,r-16,o-16,22),s.fill(),s.stroke(),s.textAlign="center",s.textBaseline="middle",s.fillStyle="#fff8dc",s.font="700 28px system-ui, -apple-system, sans-serif",s.fillText(`${e}  ★ ${i}`,r/2,40),s.fillStyle="#a8dcff",s.font="600 20px system-ui, -apple-system, sans-serif",s.fillText(n||"Stardust Isles",r/2,74),t.needsUpdate=!0}function Wl(a,t,e){const i=GM(a),n=new jt;n.name=`clay-explorer-${a}`;const s=new jt;n.add(s);const r=new Se({color:i,roughness:.45,metalness:.1}),o=new Se({color:16772052,roughness:.6}),l=new Se({color:16774592,emissive:16762967,emissiveIntensity:.55,roughness:.3}),h=new Se({color:3878755,roughness:.5}),c=new At(new Ni(.46,1.15,10),r);c.position.y=.65,s.add(c);const u=new At(new Pi(.26,.08,8,16),l);u.rotation.x=Math.PI/2,u.position.y=1.12,s.add(u);const d=new At(new qe(.28,14,12),o);d.position.y=1.38,s.add(d);const p=new At(new Ui(.45,.45,.05,14),h);p.position.y=1.58,s.add(p);const g=new At(new Ni(.28,.52,12),h);g.position.y=1.85,s.add(g);const y=new At(new Fo(.11,0),l);y.position.y=2.16,s.add(y);const m=new jt,f=new Mi(2.1,.05,.68),x=new Se({color:16774097,emissive:i,emissiveIntensity:.25,roughness:.4}),b=new At(f,x);b.position.set(0,1.95,0),m.add(b),m.visible=!1,s.add(m);const _=new At(new Ls(.35,.62,20),new mi({color:i,transparent:!0,opacity:.42,side:ai,depthWrite:!1,blending:Ze}));_.rotation.x=-Math.PI/2,_.position.y=.06,n.add(_);const S=document.createElement("canvas");S.width=448,S.height=108;const T=new uh(S);jf(S,T,t,e.shards,e.region);const A=new $a(new Do({map:T,transparent:!0,depthTest:!1}));A.scale.set(2.9,.72,1),A.position.set(0,2.75,0),n.add(A);const M=new jt,E=14,R=[],D=new qe(.11,8,8);for(let B=0;B<E;B++){const N=B/(E-1),H=new mi({color:B%2===0?16771476:i,transparent:!0,opacity:(1-N)*.72,blending:Ze,depthWrite:!1}),G=new At(D,H);G.scale.setScalar(1-N*.68),G.position.set(e.x,e.y+.8,e.z),M.add(G),R.push(G)}const z=Array.from({length:E},()=>new I(e.x,e.y+.85,e.z));return n.position.set(e.x,e.y,e.z),{root:n,bodyGroup:s,starOrb:y,glider:m,aura:_,trailGroup:M,trailMotes:R,trailHistory:z,trailAccum:0,tagCanvas:S,tagTex:T,lastTagKey:"",curPos:new I(e.x,e.y,e.z),curYaw:e.yaw||0,accent:i}}class WM{constructor(){this.identity=HM();const t=new URLSearchParams(location.search);this.room=(t.get("room")||"public").replace(/[^a-zA-Z0-9_-]/g,"").slice(0,24)||"public",this.wsOverride=t.get("ws"),this.ws=null,this.bc=null,this.wsOpen=!1,this.reconnectTimer=null,this.reconnectDelay=1200,this.pingTimer=null,this.lastSendAt=0,this.lastListRender=0,this.game=null,this.peers=new Map,this.chimeRings=[],this.panelOpen=!1,this.uiMounted=!1,this.clock=0}mountUI(){if(this.uiMounted)return;this.uiMounted=!0;const t=document.createElement("style");t.textContent=`
      #clay-mp-bar {
        position: fixed;
        top: 12px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 95;
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 5px 10px;
        border-radius: 999px;
        background: rgba(24, 21, 44, 0.84);
        border: 1px solid rgba(255, 221, 133, 0.42);
        box-shadow: 0 8px 24px rgba(18, 14, 42, 0.36);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        color: #fff9ea;
        font: 600 12px/1 system-ui, -apple-system, sans-serif;
        pointer-events: auto;
        user-select: none;
        white-space: nowrap;
      }
      #clay-mp-bar .cmp-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #f59e0b;
        box-shadow: 0 0 8px #f59e0b;
        flex-shrink: 0;
      }
      #clay-mp-bar .cmp-dot.live {
        background: #4ade80;
        box-shadow: 0 0 8px #4ade80;
      }
      #clay-mp-bar .cmp-room {
        padding: 3px 7px;
        border-radius: 999px;
        background: rgba(255, 200, 87, 0.18);
        border: 1px solid rgba(255, 221, 133, 0.35);
        color: #ffe294;
        font-size: 11px;
        font-family: ui-monospace, SFMono-Regular, monospace;
      }
      #clay-mp-bar button {
        appearance: none;
        border: 1px solid rgba(255, 240, 195, 0.22);
        background: rgba(255, 255, 255, 0.09);
        color: #fff9ea;
        border-radius: 999px;
        padding: 5px 9px;
        font: 600 11px/1 system-ui, -apple-system, sans-serif;
        cursor: pointer;
        transition: background 0.15s ease, border-color 0.15s ease;
      }
      #clay-mp-bar button:hover {
        background: rgba(255, 200, 87, 0.34);
        border-color: rgba(255, 224, 138, 0.65);
      }
      #clay-mp-bar button.cmp-primary {
        background: rgba(242, 169, 59, 0.72);
        border-color: rgba(255, 232, 163, 0.65);
        color: #241908;
      }
      #clay-mp-panel {
        position: fixed;
        top: 52px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 94;
        width: min(340px, calc(100vw - 24px));
        border-radius: 14px;
        background: rgba(24, 21, 44, 0.92);
        border: 1px solid rgba(255, 221, 133, 0.35);
        box-shadow: 0 12px 32px rgba(15, 10, 35, 0.5);
        backdrop-filter: blur(12px);
        color: #fff9ea;
        font: 500 12px/1.35 system-ui, -apple-system, sans-serif;
        pointer-events: auto;
        overflow: hidden;
      }
      #clay-mp-panel[hidden] { display: none; }
      .cmp-p-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 9px 12px;
        background: linear-gradient(90deg, rgba(130, 85, 214, 0.45), rgba(242, 169, 59, 0.3));
        border-bottom: 1px solid rgba(255, 240, 195, 0.14);
        font-weight: 700;
      }
      .cmp-p-list {
        max-height: 210px;
        overflow-y: auto;
        padding: 6px;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .cmp-p-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 6px 8px;
        border-radius: 8px;
        background: rgba(255, 255, 255, 0.06);
      }
      .cmp-p-row.is-me {
        background: rgba(255, 200, 87, 0.16);
        border: 1px solid rgba(255, 221, 133, 0.28);
      }
      .cmp-p-meta { display: flex; flex-direction: column; min-width: 0; }
      .cmp-p-name { font-weight: 700; color: #fff8dc; }
      .cmp-p-sub { font-size: 11px; color: #c9d8ff; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .cmp-p-btn {
        border: 1px solid rgba(255, 224, 138, 0.45);
        background: rgba(242, 169, 59, 0.35);
        color: #fff8dc;
        border-radius: 7px;
        padding: 4px 8px;
        font: 600 11px/1 system-ui, sans-serif;
        cursor: pointer;
        flex-shrink: 0;
      }
      .cmp-p-btn:hover { background: rgba(242, 169, 59, 0.6); }
      .cmp-p-foot {
        padding: 7px 12px;
        border-top: 1px solid rgba(255, 240, 195, 0.1);
        font-size: 11px;
        color: #c5bee0;
        display: flex;
        justify-content: space-between;
      }
      #clay-mp-toast {
        position: fixed;
        top: 56px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 96;
        padding: 7px 14px;
        border-radius: 999px;
        background: rgba(48, 36, 94, 0.94);
        border: 1px solid rgba(255, 224, 138, 0.55);
        color: #fff8dc;
        font: 600 12px/1.2 system-ui, sans-serif;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.18s ease;
      }
      #clay-mp-toast.show { opacity: 1; }
    `,document.head.appendChild(t);const e=document.createElement("div");e.id="clay-mp-bar",e.setAttribute("data-clay-mp",Gl),e.innerHTML=`
      <span class="cmp-dot" title="Connection status"></span>
      <span class="cmp-count">1 online</span>
      <span class="cmp-room">#${this.room}</span>
      <button type="button" class="cmp-invite">Invite</button>
      <button type="button" class="cmp-private">Private</button>
      <button type="button" class="cmp-join cmp-primary">Join friend</button>
      <button type="button" class="cmp-chime" title="Sparkle chime (G)">✦ Chime</button>
      <button type="button" class="cmp-roster">Isles</button>
    `;const i=r=>r.stopPropagation();for(const r of["pointerdown","pointerup","mousedown","mouseup","click","touchstart","keydown","keyup"])e.addEventListener(r,i);this.dotEl=e.querySelector(".cmp-dot"),this.countEl=e.querySelector(".cmp-count"),this.roomEl=e.querySelector(".cmp-room"),e.querySelector(".cmp-invite").addEventListener("click",()=>this.copyInvite()),e.querySelector(".cmp-private").addEventListener("click",()=>this.switchPrivate()),e.querySelector(".cmp-join").addEventListener("click",()=>this.joinFriend()),e.querySelector(".cmp-chime").addEventListener("click",()=>this.triggerChime()),e.querySelector(".cmp-roster").addEventListener("click",()=>this.togglePanel());const n=document.createElement("div");n.id="clay-mp-panel",n.hidden=!0,n.innerHTML=`
      <div class="cmp-p-head">
        <span>✦ Sky-Island Explorers</span>
        <button type="button" class="cmp-p-btn cmp-p-chime">Sparkle (G)</button>
      </div>
      <div class="cmp-p-list"></div>
      <div class="cmp-p-foot">
        <span>Press G for sparkle chime</span>
        <span>Co-op Sync</span>
      </div>
    `;for(const r of["pointerdown","pointerup","mousedown","mouseup","click","touchstart","keydown","keyup"])n.addEventListener(r,i);n.querySelector(".cmp-p-chime").addEventListener("click",()=>this.triggerChime()),this.panelEl=n,this.listEl=n.querySelector(".cmp-p-list");const s=document.createElement("div");s.id="clay-mp-toast",this.toastEl=s,document.body.appendChild(e),document.body.appendChild(n),document.body.appendChild(s),window.addEventListener("keydown",r=>{r.code==="KeyG"&&!r.repeat&&!(document.activeElement instanceof HTMLInputElement)&&this.triggerChime()}),window.addEventListener("beforeunload",()=>this.sendRaw({t:"bye",uid:this.identity.uid})),this.connect(),this.refreshBar()}attach(t){this.game=t;for(const e of this.peers.values())e.vis||(e.vis=Wl(e.uid,e.handle,e.state),t.scene.add(e.vis.root),t.scene.add(e.vis.trailGroup));this.renderPanel()}toast(t){this.toastEl&&(this.toastEl.textContent=t,this.toastEl.classList.add("show"),this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{var e;return(e=this.toastEl)==null?void 0:e.classList.remove("show")},2500))}inviteUrl(){return`https://clay.now/?exp=${FM}&room=${encodeURIComponent(this.room)}`}copyInvite(){var e;const t=this.inviteUrl();(e=navigator.clipboard)!=null&&e.writeText?navigator.clipboard.writeText(t).then(()=>this.toast(`Invite copied: #${this.room}`),()=>this.toast(`Room #${this.room} ready`)):this.toast(`Invite: ${t}`)}switchPrivate(){this.sendRaw({t:"bye",uid:this.identity.uid}),this.clearPeers(),this.room=VM();try{const t=new URL(location.href);t.searchParams.set("room",this.room),history.replaceState(null,"",t.toString())}catch{}this.connect(),this.refreshBar(),this.copyInvite()}togglePanel(){this.panelOpen=!this.panelOpen,this.panelEl&&(this.panelEl.hidden=!this.panelOpen),this.panelOpen&&this.renderPanel()}spawnChimeRing(t,e,i,n=16769149){var o;if(!((o=this.game)!=null&&o.scene))return;const s=new At(new Ls(.45,.72,32),new mi({color:n,transparent:!0,opacity:.9,side:ai,blending:Ze,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.set(t,e+.9,i),this.game.scene.add(s);const r=new At(new Pi(.6,.05,8,28),new mi({color:11069695,transparent:!0,opacity:.8,blending:Ze,depthWrite:!1}));r.rotation.x=Math.PI/2,r.position.set(t,e+1.35,i),this.game.scene.add(r),this.chimeRings.push({ring:s,halo:r,age:0,maxAge:1.45}),this.game.fx&&this.game.fx.emit(t,e+1.2,i,18,{color:n,speed:3.4,gravity:-1.4})}triggerChime(){var s,r;const t=(r=(s=this.game)==null?void 0:s.player)==null?void 0:r.pos,e=t?t.x:4,i=t?t.y:10,n=t?t.z:168;Vl(1),this.spawnChimeRing(e,i,n,16769149),this.sendRaw({t:"event",kind:"chime",x:Math.round(e*100)/100,y:Math.round(i*100)/100,z:Math.round(n*100)/100}),this.toast("✦ Sparkle chime sent!")}joinFriend(t){var r,o,l,h;if(!((r=this.game)!=null&&r.player))return;const e=t?this.peers.get(t):[...this.peers.values()][0];if(!e){this.toast("No other islanders yet — share Invite!");return}const i=e.state.x+2.2,n=e.state.z+2.2,s=Math.max(e.state.y,vt(i,n)+.4);if(!this.game.running){const c=document.querySelector("#title");c&&(c.classList.add("hide"),c.hidden=!0),(o=this.game.audio)==null||o.init(),this.game.start(!0)}this.game.player.teleport(i,s,n),this.game.cam.target.set(i,s+1.5,n),(h=(l=this.game.world)==null?void 0:l.frontier)==null||h.update(i,n,0,!0),this.spawnChimeRing(i,s,n,8055039),Vl(1.18),this.toast(`Warped to ${e.handle}!`)}connect(){if(this.reconnectTimer&&(clearTimeout(this.reconnectTimer),this.reconnectTimer=null),this.pingTimer&&(clearInterval(this.pingTimer),this.pingTimer=null),this.ws){try{this.ws.onclose=null,this.ws.close()}catch{}this.ws=null}if(this.bc){try{this.bc.close()}catch{}this.bc=null}if(this.wsOpen=!1,this.refreshBar(),typeof BroadcastChannel<"u")try{this.bc=new BroadcastChannel(`clay-game:${Gl}:${this.room}`),this.bc.onmessage=e=>this.handleMessage(e.data)}catch{}const t=this.wsOverride?this.wsOverride:`wss://clay.now/ws/game/${Gl}/${encodeURIComponent(this.room)}?mode=owner&uid=${encodeURIComponent(this.identity.uid)}&handle=${encodeURIComponent(this.identity.handle)}`;try{const e=new WebSocket(t);this.ws=e,e.onopen=()=>{this.ws===e&&(this.wsOpen=!0,this.reconnectDelay=1200,this.refreshBar(),this.pingTimer=setInterval(()=>{var i;if(((i=this.ws)==null?void 0:i.readyState)===WebSocket.OPEN)try{this.ws.send(JSON.stringify({t:"ping"}))}catch{}},BM))},e.onmessage=i=>{try{this.handleMessage(JSON.parse(String(i.data)))}catch{}},e.onerror=()=>{},e.onclose=()=>{if(this.ws!==e)return;this.wsOpen=!1,this.refreshBar(),this.pingTimer&&(clearInterval(this.pingTimer),this.pingTimer=null);const i=this.reconnectDelay;this.reconnectDelay=Math.min(15e3,Math.round(this.reconnectDelay*1.6)),this.reconnectTimer=setTimeout(()=>this.connect(),i)}}catch{this.wsOpen=!1,this.refreshBar()}}sendRaw(t){var e;if(this.bc)try{this.bc.postMessage({...t,uid:this.identity.uid,handle:this.identity.handle})}catch{}if(((e=this.ws)==null?void 0:e.readyState)===WebSocket.OPEN)try{this.ws.send(JSON.stringify(t))}catch{}}handleMessage(t){var e;if(!(!t||typeof t!="object")){if(t.t==="peers"&&Array.isArray(t.peers)){for(const i of t.peers)i&&i.uid&&i.uid!==this.identity.uid&&i.state&&this.upsertPeer(String(i.uid),String(i.handle||i.uid.slice(0,8)),i.state);this.refreshBar();return}if(t.t==="state"&&t.uid&&t.uid!==this.identity.uid&&t.state){this.upsertPeer(String(t.uid),String(t.handle||t.uid.slice(0,8)),t.state),this.refreshBar();return}if(t.t==="event"&&t.uid&&t.uid!==this.identity.uid){if(t.kind==="chime"){const i=this.peers.get(String(t.uid)),n=Number(t.x??(i==null?void 0:i.state.x)??4),s=Number(t.y??(i==null?void 0:i.state.y)??10),r=Number(t.z??(i==null?void 0:i.state.z)??168);this.spawnChimeRing(n,s,r,((e=i==null?void 0:i.vis)==null?void 0:e.accent)||16769149),Vl(1.12),this.toast(`✦ ${(i==null?void 0:i.handle)||t.handle||"Explorer"} chimed!`)}return}(t.t==="leave"||t.t==="bye")&&t.uid&&(this.removePeer(String(t.uid)),this.refreshBar())}}upsertPeer(t,e,i){var r;const n={x:Number(i.x)||4,y:Number(i.y)||8,z:Number(i.z)||168,yaw:Number(i.yaw)||0,mode:String(i.mode||"ground"),shards:Number(i.shards)||0,region:String(i.region||"Stardust Isles")},s=this.peers.get(t);if(s)s.handle=e,s.state=n,s.lastSeen=performance.now();else{const o={uid:t,handle:e,state:n,lastSeen:performance.now(),vis:null};(r=this.game)!=null&&r.scene&&(o.vis=Wl(t,e,n),this.game.scene.add(o.vis.root),this.game.scene.add(o.vis.trailGroup)),this.peers.set(t,o)}}removePeer(t){var i;const e=this.peers.get(t);e&&(e.vis&&((i=this.game)!=null&&i.scene)&&(this.game.scene.remove(e.vis.root),this.game.scene.remove(e.vis.trailGroup)),this.peers.delete(t))}clearPeers(){for(const t of[...this.peers.keys()])this.removePeer(t)}refreshBar(){this.dotEl&&this.dotEl.classList.toggle("live",this.wsOpen),this.countEl&&(this.countEl.textContent=`${this.peers.size+1} online`),this.roomEl&&(this.roomEl.textContent=`#${this.room}`)}escapeHtml(t){return String(t).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]||e)}renderPanel(){var r,o,l,h,c,u;if(!this.panelOpen||!this.listEl)return;const t=(o=(r=this.game)==null?void 0:r.state)==null?void 0:o.data,e=((l=t==null?void 0:t.shards)==null?void 0:l.length)||0,i=(c=(h=this.game)==null?void 0:h.player)==null?void 0:c.pos,n=i&&((u=Fn[wo(i.x,i.z)])==null?void 0:u.name)||"Stardust Isles",s=[`
      <div class="cmp-p-row is-me">
        <div class="cmp-p-meta">
          <span class="cmp-p-name">${this.escapeHtml(this.identity.handle)} (You)</span>
          <span class="cmp-p-sub">★ ${e} stardust · ${this.escapeHtml(n)}</span>
        </div>
      </div>
    `];for(const d of this.peers.values())s.push(`
        <div class="cmp-p-row">
          <div class="cmp-p-meta">
            <span class="cmp-p-name">${this.escapeHtml(d.handle)}</span>
            <span class="cmp-p-sub">★ ${d.state.shards} stardust · ${this.escapeHtml(d.state.region)}</span>
          </div>
          <button type="button" class="cmp-p-btn" data-warp="${this.escapeHtml(d.uid)}">Warp</button>
        </div>
      `);this.peers.size===0&&s.push('<div class="cmp-p-row"><span class="cmp-p-sub">Exploring solo — click Invite to bring friends!</span></div>'),this.listEl.innerHTML=s.join("");for(const d of this.listEl.querySelectorAll("[data-warp]"))d.addEventListener("click",p=>{p.stopPropagation(),this.joinFriend(d.dataset.warp)})}update(t){var s,r,o,l;if(!this.game)return;this.clock+=t;const e=performance.now();if(this.game.running&&e-this.lastSendAt>=kM){this.lastSendAt=e;const h=this.game.player.pos,c=wo(h.x,h.z),u=((s=Fn[c])==null?void 0:s.name)||"Sky Isles";this.sendRaw({t:"state",state:{x:Math.round(h.x*100)/100,y:Math.round(h.y*100)/100,z:Math.round(h.z*100)/100,yaw:Math.round((this.game.player.yaw||0)*1e3)/1e3,mode:this.game.player.mode||"ground",shards:((l=(o=(r=this.game.state)==null?void 0:r.data)==null?void 0:o.shards)==null?void 0:l.length)||0,region:u}})}for(let h=this.chimeRings.length-1;h>=0;h--){const c=this.chimeRings[h];c.age+=t;const u=c.age/c.maxAge;if(u>=1){this.game.scene.remove(c.ring),this.game.scene.remove(c.halo),this.chimeRings.splice(h,1);continue}const d=1+u*11;c.ring.scale.set(d,d,1),c.ring.material.opacity=(1-u)*.85,c.halo.scale.set(1+u*7.5,1+u*7.5,1),c.halo.position.y+=t*2.1,c.halo.material.opacity=(1-u)*.7}const i=1-Math.exp(-Math.min(.2,t)*11);let n=!1;for(const[h,c]of this.peers){if(e-c.lastSeen>OM){this.removePeer(h),n=!0;continue}c.vis||(c.vis=Wl(h,c.handle,c.state),this.game.scene.add(c.vis.root),this.game.scene.add(c.vis.trailGroup));const u=c.vis;u.curPos.x+=(c.state.x-u.curPos.x)*i,u.curPos.y+=(c.state.y-u.curPos.y)*i,u.curPos.z+=(c.state.z-u.curPos.z)*i;let d=c.state.yaw-u.curYaw;for(;d>Math.PI;)d-=Math.PI*2;for(;d<-Math.PI;)d+=Math.PI*2;u.curYaw+=d*i,u.root.position.copy(u.curPos),u.bodyGroup.rotation.y=u.curYaw;const p=Math.sin(this.clock*4.5+h.length)*.12;u.bodyGroup.position.y=p,u.starOrb.rotation.y+=t*2.5,u.glider.visible=c.state.mode==="glide",u.aura.rotation.z+=t*1.1,u.trailAccum+=t,u.trailAccum>=.04&&(u.trailAccum=0,u.trailHistory.pop(),u.trailHistory.unshift(new I(u.curPos.x,u.curPos.y+.9+p,u.curPos.z)));for(let y=0;y<u.trailMotes.length;y++){const m=u.trailHistory[y];u.trailMotes[y].position.set(m.x+Math.sin(this.clock*3+y)*.08,m.y+Math.cos(this.clock*2.6+y)*.08,m.z+Math.cos(this.clock*3+y)*.08)}const g=`${c.handle}|${c.state.shards}|${c.state.region}`;g!==u.lastTagKey&&(u.lastTagKey=g,jf(u.tagCanvas,u.tagTex,c.handle,c.state.shards,c.state.region))}n&&this.refreshBar(),this.panelOpen&&e-this.lastListRender>700&&(this.lastListRender=e,this.renderPanel())}}const Bc=new WM,XM={camera:v("按 C 拍照，登记图鉴"),glider:v("在空中再按一次空格展开，按住保持滑翔"),lantern:v("可以走进漆黑的迷雾森林深处了"),rod:v("在有涟漪的水面附近按 E 钓鱼"),fins:v("现在可以在水里游泳了，按住 Shift 游得更快"),shovel:v("在藏宝图标记的地点按 E 挖宝"),boots:v("在空中再按一次空格可以二段跳"),compass:v("右上角会指向最近的星屑")};class qM{constructor(t){this.canvas=t;const e=this.renderer=new y1({canvas:t,antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(devicePixelRatio,1.75)),e.setSize(innerWidth,innerHeight),e.shadowMap.enabled=!0,e.shadowMap.type=Oa,e.toneMapping=Po,e.toneMappingExposure=1,this.scene=new m0,this.camera=new Li(60,innerWidth/innerHeight,.1,1600),this.post=new K_(e,this.scene,this.camera),this.hitstop=0,this.state=new Sh,this.input=new oM(t),this.audio=new cM,this.hud=new pM,this.dialog=new mM(this.audio),this.cam=new fM(this.camera),this.codexLive=[],this.clock=0,this.running=!1,this.cutscene=!1,this._frameWaiters=[],this._timers={slow:0,save:0,weather:150},this._regionCur=null,this._regionCand=null,this._regionT=0,this._toastGate={},addEventListener("resize",()=>{this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(innerWidth,innerHeight),this.post.resize()})}async load(t){const e=async i=>{t(i),await new Promise(n=>setTimeout(n,16))};await e(5),this.world=D_(this.scene,this.renderer),this.content=this.world.content,this.sky=this.world.sky,await e(70),this.fx=new lM(this.scene),this.interact=new _M(this),this.player=new dM(this.scene,this.world.colliders,this.state),this.player.onEvent=(i,n)=>this.onPlayerEvent(i,n),this.player.restrict=(i,n)=>this.restrict(i,n),this.player.char.root.visible=!1,this.lanternLight=new mm(16761975,0,26,1.4),this.scene.add(this.lanternLight),await e(85),this.titleAngle=0,this.camera.position.set(60,60,260),this.camera.lookAt(0,10,120),this.sky.update(.016,8.5,new I(0,0,150),this.camera.position,0),this.applyQuality(this.state.data.settings.quality);try{const i=JSON.parse(localStorage.getItem("stardust-isles-save-v1")||"{}").settings;i!=null&&i.quality&&this.applyQuality(i.quality)}catch{}this.renderer.compile(this.scene,this.camera),Bc.attach(this),await e(100),requestAnimationFrame(i=>{this._last=i,this._tick(i)})}start(t){t?this.state.reset():this.state.load();const e=this.state.data;t&&e.campfires.push("village"),this.collect=new SM(this),this.npcs=new EM(this),this.challenges=new RM(this),this.fishing=new PM(this),this.photo=new LM(this),this.creatures=new NM(this),this.combat=new rM(this),this.menu=new yM(this),this.ai=new UM(this),this._setupCampfires(),this._setupLighthouse(),(!e.reveal||e.reveal.length!==Xi*Xi)&&(e.reveal="0".repeat(Xi*Xi)),this._reveal=e.reveal.split(""),this.player.char.root.visible=!0,this.player.char.setHat(e.hat),e.pos?(this.player.teleport(e.pos.x,e.pos.y,e.pos.z),this.player.yaw=e.yaw||0):(this.player.teleport(4,vt(4,168),168),this.player.yaw=Math.PI),this.cam.yaw=this.player.yaw+Math.PI,this.cam.target.set(this.player.pos.x,this.player.pos.y+1.5,this.player.pos.z),this.world.frontier.update(this.player.pos.x,this.player.pos.z,0,!0),this.applySettings(),this.hud.show(!0),this.running=!0,this.collect.syncVisibility(),e.ending&&(this.world.lighthouse.lamp.material.emissiveIntensity=3,this.world.lighthouse.beam.visible=!0),t?(this.hud.banner(v("星屑群岛"),v("流星雨过后的第一个早晨"),3500),setTimeout(()=>this.hud.toast(v("前面那位老奶奶好像有话要说。走到她身边按 E。"),5e3),3800)):this.hud.toast(v("欢迎回来！"))}applySettings(){const t=this.state.data.settings;this.audio.setVolumes(t.volume,t.music),this._quality!==t.quality&&this.applyQuality(t.quality),this.renderer.shadowMap.enabled=t.shadows,this.world.sky.sun.castShadow=t.shadows,this.scene.traverse(e=>{e.material&&(e.material.needsUpdate=!0)})}applyQuality(t){var e,i,n,s;Ao[t]||(t="high"),this._quality=t,this.post.setQuality(t,(e=this.world)==null?void 0:e.sky.sun),(i=this.world)==null||i.grass.setQuality(t),(n=this.world)==null||n.frontier.setQuality(t),(s=this.world)==null||s.water.setQuality(t)}busyForCombat(){var t,e;return this.dialog.active||this.cutscene||((t=this.menu)==null?void 0:t.isOpen)||((e=this.fishing)==null?void 0:e.active)}wait(t){return new Promise(e=>setTimeout(e,t*1e3))}frame(){return new Promise(t=>this._frameWaiters.push(t))}busy(){var t,e,i,n;return this.dialog.active||((t=this.fishing)==null?void 0:t.active)||((e=this.photo)==null?void 0:e.active)||this.cutscene||((i=this.menu)==null?void 0:i.isOpen)||((n=this.challenges)==null?void 0:n.busy())}canTravel(){var t,e,i;return!(this.dialog.active||(t=this.fishing)!=null&&t.active||this.cutscene||(e=this.challenges)!=null&&e.activeCourse||(i=this.challenges)!=null&&i.race)}moodNow(){var t;return(t=this.combat)!=null&&t.inCombat?"tense":this.sky.rainTarget>0?"rain":this.sky.night>.5?"night":"day"}toastOnce(t,e,i=5){const n=this.clock;this._toastGate[t]&&n-this._toastGate[t]<i||(this._toastGate[t]=n,this.hud.toast(e))}beginDialog(t){this.player.frozen=!0,this.dialog.open(t.voice||500)}endDialog(){this.dialog.close(),this.player.frozen=!1}grantAbility(t){this.state.grant(t),this.audio.play("ability"),this.hud.banner(v("获得 {0}！",[bh[t]]),XM[t]||"",4e3),this.state.save()}async fade(t){const e=document.querySelector("#fade");e.style.opacity=t?1:0,await this.wait(.65)}async fastTravel(t,e=!1){if(!e&&!this.canTravel())return;await this.fade(!0);const i=Uf(t.x+2.5,t.z+2.5,3,.5);this.player.teleport(i.x,i.y,i.z),this.player.yaw=Math.atan2(t.x-i.x,t.z-i.z),this.cam.yaw=this.player.yaw+Math.PI,this.cam.target.set(i.x,i.y+1.5,i.z),this.world.frontier.update(i.x,i.z,0,!0),await this.fade(!1),e||this.hud.toast(v("来到了 {0}",[t.name]))}async restUntil(t){const e=this.state.data;await this.fade(!0),t<=e.time&&e.day++,e.time=t,this.player.stamina=this.player.maxStamina,this.combat.hp=this.combat.maxHp,this.sky.rain=this.sky.rainTarget=0,this.collect.syncVisibility(),await this.wait(.3),await this.fade(!1),this.hud.toast(v("休息得很好，精神饱满！")),this.state.save()}_setupCampfires(){const t=this.state.data;for(const e of this.world.campfires)e.fire.visible=t.campfires.includes(e.id),this.interact.add({pos:{x:e.x,y:e.y,z:e.z},radius:3.2,label:()=>t.campfires.includes(e.id)?v("营火（休息 / 快速旅行）"):v("点亮营火"),action:async()=>{t.campfires.includes(e.id)||(this.state.add("campfires",e.id),e.fire.visible=!0,this.audio.play("fire"),this.fx.emit(e.x,e.y+.8,e.z,40,{color:16752704,speed:4,gravity:-2}),this.hud.banner(v("点亮了 {0}",[e.name]),v("可以在地图上快速旅行到这里，也可以在营火旁休息")),this.state.save(),await this.wait(.8)),this.beginDialog({voice:300});const i=await this.dialog.choose(e.name,v("火光暖洋洋的。要做什么？"),[v("休息到早晨（6:00）"),v("休息到中午（12:00）"),v("休息到黄昏（18:00）"),v("休息到深夜（22:00）"),v("打开地图（快速旅行）"),v("离开")]);this.endDialog(),i<4?await this.restUntil([6,12,18,22][i]):i===4&&this.menu.open("map")}})}_setupLighthouse(){const t=this.world.lighthouse,e=this.state.data;this.interact.add({pos:{x:t.door.x,y:t.door.y,z:t.door.z},radius:3,height:4,label:()=>e.ending?null:e.shards.length>=Ms?v("点亮灯塔"):v("灯塔的大门（星屑 {0}/{1}）",[e.shards.length,Ms]),action:async()=>{if(e.shards.length<Ms){this.hud.toast(v("门上有一个星形的凹槽，还需要 {0} 颗星屑才能打开。",[Ms-e.shards.length]),4e3);return}await this.ending()}})}async ending(){const t=this.world.lighthouse,e=this.state.data;this.cutscene=!0,this.player.frozen=!0,this.hud.show(!1),this.input.unlock(),this.audio.setMood("ending"),await this.fade(!0),e.time=20.6;const i=t.y+16.8;let n=.6;const s=this.cam.override={pos:new I,look:new I(t.x,i,t.z),speed:1.5,fov:55};this._cutsceneTick=h=>{n+=h*.12,s.pos.set(t.x+Math.cos(n)*46,i+10,t.z+Math.sin(n)*46)},this._cutsceneTick(0),this.camera.position.copy(s.pos),await this.fade(!1),await this.wait(2);for(let h=0;h<=30;h++)t.lamp.material.emissiveIntensity=h/30*3,await this.wait(.05);t.beam.visible=!0,this.audio.play("fanfare");for(let h=0;h<6;h++)setTimeout(()=>this.fx.emit(t.x,i+2,t.z,80,{color:16769126,speed:12,gravity:2,life:2.2,size:.8}),h*300);this.hud.show(!0),this.hud.banner(v("灯塔重新亮起来了！"),v("光芒再次照亮了星屑群岛"),5e3),this.hud.show(!1),document.querySelector("#hud").hidden=!0,await this.wait(6);const r=document.querySelector("#ending"),o=Math.floor(e.playTime/60),l=(h,c)=>`<div class="stat"><span>${h}</span><b>${c}</b></div>`;r.innerHTML=`<div class="ending-box"><h1>${v("星屑群岛")}</h1>
      <p>${v("灯塔的光芒扫过海面，艾拉奶奶站在村口，久久地望着雪山顶。")}<br>${v("谢谢你，旅人。群岛的夜晚再也不会迷路了。")}</p>
      ${l("⭐ "+v("星屑"),`${e.shards.length} / ${sr}`)}
      ${l("🪶 "+v("金羽毛"),`${e.feathers.length} / ${Mh}`)}
      ${l("📖 "+v("图鉴"),`${e.codex.length} / ${Ii.length}`)}
      ${l("⏱ "+v("游戏时间"),v("{0} 分钟",[o]))}
      <p style="font-size:14px;opacity:.75">${v("还有没找到的星屑？群岛一直在这里等你。")}</p>
      <button class="btn" id="end-continue">${v("继续探索")}</button></div>`,r.hidden=!1,await new Promise(h=>{document.querySelector("#end-continue").onclick=h}),r.hidden=!0,e.ending=!0,this.cam.override=null,this._cutsceneTick=null,this.cutscene=!1,this.player.frozen=!1,this.hud.show(!0),this.audio.setMood(this.moodNow()),this.state.save()}onPlayerEvent(t,e){var s;const i=this.player.pos,n=this.audio;switch(t){case"jump":n.play("jump");break;case"djump":n.play("djump"),this.fx.emit(i.x,i.y+.2,i.z,14,{color:16777215,speed:3,gravity:0,size:.4});break;case"land":n.play("land",e),e>7&&this.fx.emit(i.x,i.y+.1,i.z,Math.min(30,e*1.2),{color:14207144,speed:3,gravity:2,size:.5,up:.4}),e>22&&(this.cam.shake=.6),(s=this.combat)==null||s.onLand();break;case"splash":n.play("splash"),this.fx.emit(i.x,pi(i.x,i.z)+.2,i.z,30,{color:14677759,speed:5,gravity:9,size:.45,up:1.5});break;case"step":n.play("step",e);break;case"climbstep":n.play("climbstep");break;case"stroke":n.play("stroke");break;case"glide":n.play("glide");break;case"grab":n.play("grab");break;case"exhausted":n.play("exhausted"),this.toastOnce("exhaust",v("体力耗尽了！收集金羽毛可以提升体力上限。"),8);break;case"respawn":e==="cold"&&this.toastOnce("cold",this.state.data.abilities.fins?"":v("水太冷了！没有脚蹼的话没法游泳。"),3);{const r=document.querySelector("#fade");r.style.transition="none",r.style.opacity=.8,requestAnimationFrame(()=>{r.style.transition="opacity .6s",r.style.opacity=0})}break}}restrict(t,e){if(this.state.data.abilities.lantern)return!0;const i=Fi,n=Math.hypot(t.x-i.x,t.z-i.z),s=i.r-24;if(n<s){if(e)return!1;const r=s/Math.max(n,.01);t.x=i.x+(t.x-i.x)*r,t.z=i.z+(t.z-i.z)*r,this.toastOnce("dark",v("太黑了，前面什么都看不见……也许需要一盏提灯。"),5)}return!0}_tick(t){requestAnimationFrame(n=>this._tick(n));const e=Math.min(.1,Math.max(.001,(t-this._last)/1e3));this._last=t,this.input.beginFrame(),this.clock+=e;const i=this._frameWaiters;this._frameWaiters=[];for(const n of i)n(e);rs.uTime.value=this.clock,this.running?this.update(e):this._titleUpdate(e),Bc.update(e),this.post.render(e,this.clock)}_titleUpdate(t){this.titleAngle+=t*.04;const e=this.titleAngle;this.camera.position.set(Math.cos(e)*140,70,120+Math.sin(e)*140),this.camera.lookAt(0,8,90);const i=new I(0,0,120);this.sky.update(t,17.4,i,this.camera.position,this.clock),this.world.water.update(this.clock,i,this.sky,this.scene.fog);for(const n of this.world.structures.animated)n(t,this.clock)}update(t){const e=this.state.data,i=this.input;if(this.menu.isOpen?(i.hit("Tab","Escape")||i.hit("KeyM")&&this.menu.tab==="map")&&this.menu.close():this.photo.active?this.photo.update():this.busy()||(i.hit("Tab")?this.menu.open(this.menu.tab):i.hit("KeyM")?this.menu.open("map"):i.hit("Escape")?this.menu.open(this.menu.tab):i.hit("KeyC")&&(e.abilities.camera?this.photo.toggle():this.toastOnce("nocam",v("还没有相机。村里的皮普博士也许能帮忙。")))),i.enabled=!(this.dialog.active||this.menu.isOpen||this.fishing.active||this.cutscene),i.wantLock=!this.menu.isOpen&&!this.dialog.active&&!this.cutscene,this.menu.isOpen){this.hud.update(this);return}!this.dialog.active&&!this.cutscene&&(e.time+=t/20,e.time>=24&&(e.time-=24,e.day++)),e.playTime+=t,e.playTime>180&&!this._keysHidden&&(this._keysHidden=!0,this.hud.keysHint.hidden=!0);let n=t;this.hitstop>0&&(this.hitstop-=t,n=t*.06);const s=Math.ceil(n/(1/60));for(let r=0;r<s;r++)this.player.update(n/s,i,this.cam,r===0);this._cutsceneTick&&this._cutsceneTick(t),this.cam.update(t,this.player.pos,i,e.settings),this.sky.update(t,e.time,this.player.pos,this.camera.position,this.clock),this.world.water.update(this.clock,this.player.pos,this.sky,this.scene.fog),this.world.frontier.update(this.player.pos.x,this.player.pos.z,4),this.world.grass.update(this.player.pos,3),this.world.ambient.update(this.clock,this.camera.position,this.sky);for(const r of this.world.structures.animated)r(t,this.clock);this.collect.update(t,this.clock),this.npcs.update(t,this.clock),this.challenges.update(t,this.clock),this.fishing.update(t,this.clock),this.creatures.update(n,this.clock),this.combat.update(n,t),this.fx.update(t),this.interact.update(),this._zones(t),this._slowUpdate(t),this.hud.update(this)}_zones(t){const e=this.player.pos,i=this.state.data,n=Fi,s=Math.hypot(e.x-n.x,e.z-n.z),r=rn((n.r+10-s)/45,0,1),o=this.sky.night,l=i.abilities.lantern;this.hud.setDarkness(l?r*.3+o*.15:r*.85),this.sky.extraFog+=(r*.65-this.sky.extraFog)*Math.min(1,t*2);const h=l&&(o>.3||r>.15);this.player.lanternOn=h,this.lanternLight.intensity+=((h?28:0)-this.lanternLight.intensity)*Math.min(1,t*4),this.lanternLight.position.set(e.x,e.y+2.2,e.z);const c=this.player,u=i.abilities;let d="";if(c.mode==="air"&&u.glider?d=u.boots&&c.jumps<2?v("空格 二段跳"):v("空格 展开滑翔翼（按住）"):c.mode==="glide"?d=v("松开空格 收起滑翔翼 · S 减速"):c.mode==="climb"?d=v("空格 向上蹬（消耗体力）· S 向下爬"):c.mode==="swim"&&!u.fins?d=v("水太冷了！快上岸"):d=[u.camera?v("C 相机"):"",v("Tab 菜单"),v("M 地图")].filter(Boolean).join(" · "),this.hud.setToolsHint(d),u.compass){const p=this.collect.nearestShard(e);if(p){const g=this.cam.forward(),y=this.cam.right(),m=p.x-e.x,f=p.z-e.z;this.hud.setCompass(Math.atan2(m*y.x+f*y.z,m*g.x+f*g.z),p.d)}else this.hud.setCompass(null)}}_slowUpdate(t){var s;const e=this._timers,i=this.state.data,n=this.player.pos;if(e.slow-=t,e.save-=t,e.weather-=t,e.slow<=0){e.slow=.5;const r=wo(n.x,n.z);if(r!==this._regionCur&&(r===this._regionCand?this._regionT+=.5:(this._regionCand=r,this._regionT=0),this._regionT>=1)){this._regionCur=r;const x=r.startsWith("far:"),b=((s=Fn[r])==null?void 0:s.name)||(x?v("远方群岛 · {0}",[gh[r.slice(4)].name]):r==="farsea"?v("无尽之海"):null);b&&this.hud.showRegion(b),x&&!this.state.flag("farVisited")&&(this.state.flag("farVisited",!0),this.hud.banner(v("远方群岛"),v("离家越远，蚀影越强，宝藏也越丰厚。"),4500))}const o=Math.hypot(n.x,n.z);o>i.farthest&&(i.farthest=o);const l=Xi,h=$t*2/l,c=75,u=Math.floor((n.x-c+$t)/h),d=Math.floor((n.x+c+$t)/h),p=Math.floor((n.z-c+$t)/h),g=Math.floor((n.z+c+$t)/h);let y=!1;for(let x=Math.max(0,p);x<=Math.min(l-1,g);x++)for(let b=Math.max(0,u);b<=Math.min(l-1,d);b++){const _=-$t+(b+.5)*h,S=-$t+(x+.5)*h;Math.hypot(_-n.x,S-n.z)<c&&this._reveal[x*l+b]!=="1"&&(this._reveal[x*l+b]="1",y=!0)}y&&(i.reveal=this._reveal.join("")),!this.challenges.activeCourse&&!this.challenges.race&&!this.cutscene&&this.audio.setMood(this.moodNow());let m=0;for(let x=0;x<8;x++){const b=x/8*Math.PI*2;vt(n.x+Math.cos(b)*30,n.z+Math.sin(b)*30)<0&&m++}const f=On(n.x,n.z);this.audio.updateAmbience(.5,{sea:m/8,wind:rn((n.y-15)/50,0,1),rain:this.sky.rain,night:this.sky.night,birds:(1-this.sky.night)*(f.meadow+f.forest+f.lake)*.5});for(const x of this.world.lamps)x.material.emissiveIntensity=.2+this.sky.night*2.2}e.weather<=0&&(this.sky.rainTarget>0?(this.sky.rainTarget=0,e.weather=200+Math.random()*200):Math.random()<.4?(this.sky.rainTarget=1,e.weather=70+Math.random()*60,this.hud.toast(v("下雨了……雨天会有特别的动物出现。"))):e.weather=120+Math.random()*120),e.save<=0&&(e.save=20,i.pos={x:n.x,y:n.y,z:n.z},i.yaw=this.player.yaw,this.player.mode==="ground"&&this.state.save())}}Bc.mountUI();const zi=a=>document.querySelector(a);T1();document.title=Cs==="en"?"Stardust Isles":"星屑群岛 Stardust Isles";for(const a of document.querySelectorAll(".lang-switch button"))a.classList.toggle("on",a.dataset.lang===Cs),a.onclick=()=>{a.dataset.lang!==Cs&&(Pf(a.dataset.lang),location.reload())};const Co=new qM(zi("#game"));window.__game=Co;Co.load(a=>{zi("#load-pct").textContent=a+"%"}).then(()=>{zi("#loading").hidden=!0,zi(".buttons").hidden=!1,zi("#btn-continue").hidden=!Sh.hasSave()}).catch(a=>{console.error(a),zi("#loading").textContent=v("加载失败：")+a.message});function Qf(a){Co.audio.init(),zi("#title").classList.add("hide"),setTimeout(()=>{zi("#title").hidden=!0},1e3),Co.start(a)}zi("#btn-new").onclick=()=>{if(Sh.hasSave()&&!zi("#btn-new").dataset.confirm){zi("#btn-new").dataset.confirm="1",zi("#btn-new").textContent=v("确定覆盖存档？再点一次");return}Qf(!0)};zi("#btn-continue").onclick=()=>Qf(!1);
